import React,{useCallback,useEffect,useMemo,useRef,useState} from "react";
import {LogOut,Plus} from "lucide-react";
import TaskCard from "../components/TaskCard";
import useDebounce from "../hooks/useDebounce";
import {clearCache,getCached,setCached} from "../services/cache";

const pageSize=10;

export default function Dashboard({user,api,onLogout}){
 const [tasks,setTasks]=useState([]);
 const [stats,setStats]=useState({total:0,completed:0,pending:0});
 const [search,setSearch]=useState("");
 const [filter,setFilter]=useState("All");
 const [newTitle,setNewTitle]=useState("");
 const [page,setPage]=useState(1);
 const [hasMore,setHasMore]=useState(false);
 const [loading,setLoading]=useState(true);
 const [loadingMore,setLoadingMore]=useState(false);
 const [error,setError]=useState("");
 const query=useDebounce(search,300);
 const requestId=useRef(0);
 const loadMoreRef=useRef(null);
 const status=filter==="Active"?"Pending":filter;

 const load=useCallback(async(nextPage=1,append=false)=>{
  const id=++requestId.current;
  const listKey=JSON.stringify(["tasks",user.id,query,status,nextPage]);
  const statsKey=JSON.stringify(["task-stats",user.id]);
  const cachedList=getCached(listKey);
  const cachedStats=getCached(statsKey);
  setError("");
  if(nextPage===1)setLoading(true);
  else setLoadingMore(true);
  try{
   const [listData,statsData]=await Promise.all([
    cachedList?Promise.resolve(cachedList):api.get("/tasks",{params:{page:nextPage,limit:pageSize,search:query,status}}).then(response=>response.data),
    cachedStats?Promise.resolve(cachedStats):api.get("/tasks/stats").then(response=>response.data.stats)
   ]);
   if(id!==requestId.current)return;
   if(!cachedList)setCached(listKey,listData);
   if(!cachedStats)setCached(statsKey,statsData);
   setTasks(current=>append?[...current,...listData.tasks]:listData.tasks);
   setStats(statsData);
   setPage(nextPage);
   setHasMore(listData.pagination.hasMore);
  }catch(err){
   if(id===requestId.current)setError(err.response?.data?.message||"Could not load tasks.");
  }finally{
   if(id===requestId.current){setLoading(false);setLoadingMore(false);}
  }
 },[api,query,status,user.id]);

 useEffect(()=>{
  load();
  return()=>{requestId.current+=1;};
 },[load]);

 useEffect(()=>{
  const target=loadMoreRef.current;
  if(!target||!hasMore||loading||loadingMore||error)return;
  const observer=new IntersectionObserver(entries=>{
   if(entries[0].isIntersecting)load(page+1,true);
  },{rootMargin:"120px"});
  observer.observe(target);
  return()=>observer.disconnect();
 },[error,hasMore,loading,loadingMore,load,page]);

 const summary=useMemo(()=>`${stats.completed} of ${stats.total} tasks completed`,[stats]);

 async function addTask(event){
  event.preventDefault();
  const title=newTitle.trim();
  if(!title)return;
  try{
   await api.post("/tasks",{title});
   setNewTitle("");
   clearCache();
   await load();
  }catch(err){setError(err.response?.data?.message||"Could not add the task.");}
 }

 async function editTask(task,title){
  try{
   await api.put(`/tasks/${task._id}`,{title,status:task.status==="Completed"?"Completed":"Pending"});
   clearCache();
   await load();
  }catch(err){setError(err.response?.data?.message||"Could not edit the task.");throw err;}
 }

 async function toggleTask(task){
  try{
   await api.patch(`/tasks/${task._id}`,{status:task.status==="Completed"?"Pending":"Completed"});
   clearCache();
   await load();
  }catch(err){setError(err.response?.data?.message||"Could not update the task.");}
 }

 async function deleteTask(task){
  try{
   await api.delete(`/tasks/${task._id}`);
   clearCache();
   await load();
  }catch(err){setError(err.response?.data?.message||"Could not delete the task.");}
 }

 return <div className="app-shell">
  <header className="topbar">
   <a className="brand" href="/">TaskFlow</a>
   <div className="account"><span>{user.name}</span><button className="text-button" onClick={onLogout}><LogOut size={16}/> Sign out</button></div>
  </header>
  <main className="todo-page">
   <section className="intro">
    <h1>My to-dos</h1>
    <p>Keep it simple. Get one thing done at a time.</p>
   </section>
   <p className="summary">{summary}</p>
   <form className="add-form" onSubmit={addTask}>
    <input aria-label="New task" maxLength="140" placeholder="What needs to get done?" value={newTitle} onChange={event=>setNewTitle(event.target.value)}/>
    <button className="primary" disabled={!newTitle.trim()}><Plus size={18}/> Add task</button>
   </form>
   <div className="task-tools">
    <input aria-label="Search tasks" placeholder="Search tasks" value={search} onChange={event=>setSearch(event.target.value)}/>
    <div className="filters" aria-label="Filter tasks">
     {["All","Active","Completed"].map(value=><button key={value} className={filter===value?"selected":""} aria-pressed={filter===value} onClick={()=>setFilter(value)}>{value}</button>)}
    </div>
   </div>
   {error&&<p className="error" role="alert">{error}</p>}
   {loading&&!tasks.length?<p className="status-message">Loading tasks...</p>:null}
   {!loading&&!error&&!tasks.length?<div className="empty"><p>{query||filter!=="All"?"No matching tasks.":"Your list is empty."}</p><small>Add a task above to get started.</small></div>:null}
   <ul className="task-list">
    {tasks.map(task=><TaskCard key={task._id} task={task} onToggle={toggleTask} onDelete={deleteTask} onEdit={editTask}/>)}
   </ul>
   {loadingMore&&<p className="status-message">Loading more...</p>}
   {hasMore&&<button className="load-more" onClick={()=>load(page+1,true)} disabled={loadingMore}>Load more</button>}
   <div className="scroll-sentinel" ref={loadMoreRef} aria-hidden="true"/>
  </main>
 </div>;
}
