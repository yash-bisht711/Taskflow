import jwt from "jsonwebtoken";
import User from "../models/User.js";
import {asyncHandler} from "../utils/asyncHandler.js";
export const protect = asyncHandler(async(req,res,next)=>{
  const token=req.cookies.taskflow_token;
  if(!token) return res.status(401).json({message:"Please log in first."});
  let data;
  try{data=jwt.verify(token,process.env.JWT_SECRET);}
  catch{return res.status(401).json({message:"Session expired. Please log in again."});}
  const user=await User.findById(data.userId);
  if(!user) return res.status(401).json({message:"User not found."});
  req.user=user; next();
});
