import React from "react";
import {formatDate} from "../utils/formatDate";
export default function TaskCard({task,onEdit,onDelete,onToggle,onUpload}){
 const apiUrl=import.meta.env.VITE_API_URL||"http://localhost:5000/api";
 const serverUrl=apiUrl.replace(/\/api\/?$/,"");
 return <article className="task"><button className={`check ${task.status==="Completed"?"done":""}`} onClick={()=>onToggle(task)} aria-label={task.status==="Completed"?"Mark as pending":"Mark as completed"}>✓</button><div className="taskbody"><div className="tasktitle"><b className={task.status==="Completed"?"strike":""}>{task.title}</b><span className={`pill ${task.priority.toLowerCase()}`}>{task.priority}</span></div>{task.description&&<p>{task.description}</p>}<small>{task.category} · {task.status} · Due: {formatDate(task.dueDate)}</small>{task.image&&<a href={`${serverUrl}${task.image}`} target="_blank" rel="noreferrer">View image</a>}<label className="upload">＋ Attach image<input type="file" accept="image/*" onChange={e=>{if(e.target.files[0]){onUpload(task,e.target.files[0]);e.target.value="";}}}/></label></div><div className="taskactions"><button className="ghost" onClick={()=>onEdit(task)}>Edit</button><button className="ghost" onClick={()=>onDelete(task)}>Delete</button></div></article>;
}
