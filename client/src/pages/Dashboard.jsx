import React,{useEffect,useMemo,useRef,useState} from "react";import {Plus,Search,CheckCircle2,Clock3,ListTodo,Activity,LogOut} from "lucide-react";
import TaskCard from "../components/TaskCard";import TaskForm from "../components/TaskForm";import useDebounce from "../hooks/useDebounce";
export default function Dashboard({user,api,onLogout}){
 const [tasks,setTasks]=useState([]),[stats,setStats]=useState({total:0,completed:0,pending:0,inProgress:0}),[page,setPage]=useState(1),[more,setMore]=useState(false);
 const [search,setSearch]=useState(""),[status,setStatus]=useState("All"),[priority,setPriority]=useState("All"),[open,setOpen]=useState(false),[editing,setEditing]=useState(null),[error,setError]=useState("");
 const query=useDebounce(search,350);
 const requestId=useRef(0);
 async function load(p=1,append=false){
  const id=++requestId.current;
  setError("");
  const [a,b]=await Promise.all([api.get("/tasks",{params:{page:p,limit:8,search:query,status,priority}}),api.get("/tasks/stats")]);
  if(id!==requestId.current)return;
  setTasks(old=>append?[...old,...a.data.tasks]:a.data.tasks);setMore(a.data.pagination.hasMore);setPage(p);setStats(b.data.stats);
 }
 useEffect(()=>{load().catch(e=>setError(e.response?.data?.message||"Could not load tasks"));},[query,status,priority]);
 const percent=useMemo(()=>stats.total?Math.round(stats.completed/stats.total*100):0,[stats]);
 async function save(data){if(editing)await api.patch(`/tasks/${editing._id}`,data);else await api.post("/tasks",data);setOpen(false);setEditing(null);await load();}
 async function toggle(t){try{await api.patch(`/tasks/${t._id}`,{status:t.status==="Completed"?"Pending":"Completed"});await load();}catch(e){setError(e.response?.data?.message||"Could not update the task.");}}
 async function remove(t){if(window.confirm(`Delete "${t.title}"?`)){try{await api.delete(`/tasks/${t._id}`);await load();}catch(e){setError(e.response?.data?.message||"Could not delete the task.");}}}
 async function upload(t,file){try{const body=new FormData();body.append("image",file);await api.post(`/tasks/${t._id}/image`,body);await load();}catch(e){setError(e.response?.data?.message||"Could not upload the image.");}}
 return <div className="layout"><aside className="sidebar"><a className="brand" href="/">◈ taskflow</a><p className="navlabel">WORKSPACE</p><div className="navactive">▦　Overview</div><div className="sidebottom"><div className="avatar">{user.name[0].toUpperCase()}</div><b>{user.name}</b><small>{user.email}</small><button className="ghost signout" onClick={onLogout}><LogOut size={16}/> Sign out</button></div></aside>
 <main className="main"><header>Workspace　/　Overview <span>● Personal workspace</span></header><section className="welcome"><div><span className="kicker">YOUR DAY, YOUR PACE</span><h1>Let's make today count, {user.name.split(" ")[0]}.</h1><p>One thing at a time. You've got this.</p></div><button className="primary" onClick={()=>{setEditing(null);setOpen(true)}}><Plus size={17}/> New task</button></section>
 <section className="stats">{[[ListTodo,"Total tasks",stats.total,"blue"],[CheckCircle2,"Completed",stats.completed,"green"],[Clock3,"Pending",stats.pending,"amber"],[Activity,"In progress",stats.inProgress,"purple"]].map(([Icon,label,value,tone])=><div className="stat" key={label}><span className={tone}><Icon size={20}/></span><small>{label}</small><b>{value}</b></div>)}</section>
 <section className="progress"><div><b>✦ Your progress</b><strong>{percent}%</strong></div><div className="bar"><i style={{width:`${percent}%`}}/></div><small>{stats.completed} of {stats.total} tasks completed.</small></section>
 <section className="tasks"><div className="sectiontitle"><div><span className="kicker">YOUR WORK, ORGANIZED</span><h2>My tasks</h2></div><small>{stats.total} total</small></div><div className="toolbar"><div className="search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Search tasks..."/></div><select value={status} onChange={e=>setStatus(e.target.value)}>{["All","Pending","In Progress","Completed"].map(x=><option key={x}>{x}</option>)}</select><select value={priority} onChange={e=>setPriority(e.target.value)}>{["All","Low","Medium","High"].map(x=><option key={x}>{x}</option>)}</select></div>{error&&<p className="error">{error}</p>}
 <div className="tasklist">{tasks.map(t=><TaskCard key={t._id} task={t} onEdit={x=>{setEditing(x);setOpen(true)}} onDelete={remove} onToggle={toggle} onUpload={upload}/>)}</div>
 {!tasks.length&&<div className="empty"><h3>No tasks found</h3><p>Create a task or change your filters.</p><button className="primary" onClick={()=>setOpen(true)}>＋ Create your first task</button></div>}
 {more&&<button className="ghost loadmore" onClick={()=>load(page+1,true)}>Load more tasks ↓</button>}</section><footer>Made for focused days. <span>TaskFlow © {new Date().getFullYear()}</span></footer></main>
 <TaskForm open={open} task={editing} onClose={()=>{setOpen(false);setEditing(null)}} onSave={save}/></div>;
}
