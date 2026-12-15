import React,{useEffect,useState} from "react";
const blank={title:"",description:"",category:"Personal",priority:"Medium",status:"Pending",dueDate:""};
export default function TaskForm({open,task,onClose,onSave}){
 const [form,setForm]=useState(blank);
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState("");
 useEffect(()=>{setForm(task?{...blank,...task,dueDate:task.dueDate?new Date(task.dueDate).toISOString().slice(0,10):""}:blank);},[task,open]);
 if(!open)return null;
 const change=e=>setForm(old=>({...old,[e.target.name]:e.target.value}));
 async function submit(e){
  e.preventDefault();
  setError("");
  if(!form.title.trim()){setError("Title is required.");return;}
  setBusy(true);
  try{await onSave({...form,title:form.title.trim(),description:form.description.trim(),dueDate:form.dueDate||null});}
  catch(err){setError(err.response?.data?.message||"Could not save the task.");}
  finally{setBusy(false);}
 }
 return <div className="overlay" onMouseDown={busy?undefined:onClose}><form className="modal" onMouseDown={e=>e.stopPropagation()} onSubmit={submit}>
 <div className="modalhead"><h2>{task?"Edit task":"Create a task"}</h2><button type="button" className="ghost" onClick={onClose}>×</button></div>
 <label>Title<input name="title" required maxLength="140" value={form.title} onChange={change} placeholder="What needs to get done?"/></label>
 <label>Description<textarea name="description" rows="3" value={form.description} onChange={change}/></label>
 <div className="twocol"><label>Category<select name="category" value={form.category} onChange={change}>{["Personal","Work","Learning","Health","Other"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Priority<select name="priority" value={form.priority} onChange={change}>{["Low","Medium","High"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Status<select name="status" value={form.status} onChange={change}>{["Pending","In Progress","Completed"].map(x=><option key={x}>{x}</option>)}</select></label>
 <label>Due date<input type="date" name="dueDate" value={form.dueDate} onChange={change}/></label></div>
 {error&&<p className="error">{error}</p>}
 <div className="actions"><button type="button" className="ghost" onClick={onClose} disabled={busy}>Cancel</button><button className="primary" disabled={busy}>{busy?"Saving...":"Save task"}</button></div>
 </form></div>;
}
