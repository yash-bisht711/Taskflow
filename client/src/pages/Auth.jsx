import React,{useState} from "react";
import {Link,useNavigate} from "react-router-dom";

export default function Auth({mode,onAuth}){
 const signup=mode==="signup";
 const navigate=useNavigate();
 const [form,setForm]=useState({name:"",email:"",password:""});
 const [error,setError]=useState("");
 const [busy,setBusy]=useState(false);

 function change(event){
  setForm(current=>({...current,[event.target.name]:event.target.value}));
 }

 async function submit(event){
  event.preventDefault();
  setError("");
  setBusy(true);
  try{
   await onAuth(mode,form);
   navigate("/");
  }catch(err){
   setError(err.response?.data?.message||"Could not sign in.");
  }finally{
   setBusy(false);
  }
 }

 return <main className="auth-page">
  <form className="auth-card" onSubmit={submit}>
   <Link className="brand" to="/">TaskFlow</Link>
   <h1>{signup?"Create your account":"Sign in"}</h1>
   <p>{signup?"Create an account to save your to-dos.":"Sign in to see your to-dos."}</p>
   {signup&&<label>Name<input name="name" autoComplete="name" required value={form.name} onChange={change}/></label>}
   <label>Email<input type="email" name="email" autoComplete="email" required value={form.email} onChange={change}/></label>
   <label>Password<input type="password" name="password" autoComplete={signup?"new-password":"current-password"} minLength="8" required value={form.password} onChange={change}/></label>
   {error&&<p className="error" role="alert">{error}</p>}
   <button className="primary full-width" disabled={busy}>{busy?"Please wait...":signup?"Create account":"Sign in"}</button>
   <p className="auth-switch">{signup?"Already have an account?":"New here?"} <Link to={signup?"/login":"/signup"}>{signup?"Sign in":"Create an account"}</Link></p>
  </form>
 </main>;
}
