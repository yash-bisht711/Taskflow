import React,{useEffect,useState} from "react";
import {Check,Trash2} from "lucide-react";
import {formatDate} from "../utils/formatDate";

export default function TaskCard({task,onToggle,onDelete,onEdit}){
 const [editing,setEditing]=useState(false);
 const [title,setTitle]=useState(task.title);
 const [error,setError]=useState("");

 useEffect(()=>{setTitle(task.title);},[task.title]);

 async function save(event){
  event.preventDefault();
  const nextTitle=title.trim();
  if(!nextTitle){setError("A task needs a title.");return;}
  setError("");
  try{await onEdit(task,nextTitle);setEditing(false);}
  catch{setError("Could not save this task.");}
 }

 return <li className={`task-row ${task.status==="Completed"?"completed":""}`}>
  <button className="check-button" onClick={()=>onToggle(task)} aria-label={task.status==="Completed"?"Mark as active":"Mark as completed"}>
   {task.status==="Completed"&&<Check size={17}/>}
  </button>
  {editing
   ?<form className="edit-form" onSubmit={save}>
     <input aria-label="Task title" maxLength="140" autoFocus value={title} onChange={event=>setTitle(event.target.value)}/>
     <button type="submit" className="text-button">Save</button>
     <button type="button" className="text-button" onClick={()=>{setEditing(false);setTitle(task.title);setError("");}}>Cancel</button>
     {error&&<small className="error-text">{error}</small>}
    </form>
   :<div className="task-copy">
     <span className="task-title">{task.title}</span>
     <small>Added {formatDate(task.createdAt)}</small>
    </div>}
  {!editing&&<div className="task-actions">
   <button className="text-button" onClick={()=>setEditing(true)}>Edit</button>
   <button className="icon-button" onClick={()=>onDelete(task)} aria-label={`Delete ${task.title}`}><Trash2 size={17}/></button>
  </div>}
 </li>;
}
