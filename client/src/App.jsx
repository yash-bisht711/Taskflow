import React,{useEffect,useState} from "react";import {Navigate,Route,Routes} from "react-router-dom";import api from "./services/api";import Auth from "./pages/Auth";import Dashboard from "./pages/Dashboard";
import {clearCache} from "./services/cache";
export default function App(){
 const [user,setUser]=useState(null),[loading,setLoading]=useState(true);
 useEffect(()=>{let alive=true;api.get("/auth/me").then(r=>{if(alive)setUser(r.data.user)}).catch(()=>{if(alive)setUser(null)}).finally(()=>{if(alive)setLoading(false)});return()=>{alive=false}},[]);
 async function auth(mode,data){const r=await api.post(mode==="signup"?"/auth/register":"/auth/login",data);setUser(r.data.user);}
 async function logout(){try{await api.post("/auth/logout");}finally{clearCache();setUser(null);}}
 if(loading)return <div className="loading">Loading TaskFlow...</div>;
 return <Routes><Route path="/login" element={user?<Navigate to="/"/>:<Auth mode="login" onAuth={auth}/>}/><Route path="/signup" element={user?<Navigate to="/"/>:<Auth mode="signup" onAuth={auth}/>}/><Route path="/" element={user?<Dashboard user={user} api={api} onLogout={logout}/>:<Navigate to="/login"/>}/><Route path="*" element={<Navigate to={user?"/":"/login"}/>}/></Routes>;
}
