import bcrypt from "bcryptjs";
import User from "../models/User.js";
import {asyncHandler} from "../utils/asyncHandler.js";
import {makeToken,setCookie} from "../utils/token.js";
const safe=u=>({id:u._id,name:u.name,email:u.email});
export const register=asyncHandler(async(req,res)=>{
 const {name,email,password}=req.body;
 if(!name?.trim()||!email?.trim()||!password) return res.status(400).json({message:"Name, email and password are required."});
 if(!/^\S+@\S+\.\S+$/.test(email.trim())) return res.status(400).json({message:"Enter a valid email."});
 if(password.length<8) return res.status(400).json({message:"Password must be at least 8 characters."});
 const normalized=email.toLowerCase().trim();
 if(await User.findOne({email:normalized})) return res.status(409).json({message:"Email already registered."});
 const user=await User.create({name:name.trim(),email:normalized,password:await bcrypt.hash(password,12)});
 setCookie(res,makeToken(user._id)); res.status(201).json({message:"Account created.",user:safe(user)});
});
export const login=asyncHandler(async(req,res)=>{
 const {email,password}=req.body;
 if(!email||!password) return res.status(400).json({message:"Email and password required."});
 const user=await User.findOne({email:email.toLowerCase().trim()}).select("+password");
 if(!user||!(await bcrypt.compare(password,user.password))) return res.status(401).json({message:"Invalid email or password."});
 setCookie(res,makeToken(user._id)); res.json({message:"Logged in.",user:safe(user)});
});
export const logout=(_req,res)=>{res.clearCookie("taskflow_token",{httpOnly:true,secure:process.env.NODE_ENV==="production",sameSite:process.env.NODE_ENV==="production"?"none":"lax",path:"/"});res.json({message:"Logged out."});};
export const me=(req,res)=>res.json({user:safe(req.user)});
