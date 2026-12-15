import mongoose from "mongoose";
import Task from "../models/Task.js";
import {asyncHandler} from "../utils/asyncHandler.js";
const valid=id=>mongoose.Types.ObjectId.isValid(id);
export const list=asyncHandler(async(req,res)=>{
 const page=Math.max(1,parseInt(req.query.page)||1),limit=Math.min(50,Math.max(1,parseInt(req.query.limit)||10));
 const {search="",status,priority,category}=req.query,filter={user:req.user._id};
 if(status&&status!=="All")filter.status=status;
 if(priority&&priority!=="All")filter.priority=priority;
 if(category&&category!=="All")filter.category=category;
 if(search.trim())filter.$or=[{title:{$regex:search.trim(),$options:"i"}},{description:{$regex:search.trim(),$options:"i"}}];
 const field=["createdAt","dueDate","title","priority"].includes(req.query.sort)?req.query.sort:"createdAt";
 const sort={[field]:req.query.order==="asc"?1:-1};
 const [tasks,total]=await Promise.all([Task.find(filter).sort(sort).skip((page-1)*limit).limit(limit),Task.countDocuments(filter)]);
 res.json({tasks,pagination:{page,limit,total,pages:Math.ceil(total/limit),hasMore:page*limit<total}});
});
export const create=asyncHandler(async(req,res)=>{
 const {title,description,category,priority,status,dueDate}=req.body;
 if(typeof title!=="string"||!title.trim())return res.status(400).json({message:"Title is required."});
 if(title.trim().length>140)return res.status(400).json({message:"Title must be 140 characters or fewer."});
 const task=await Task.create({user:req.user._id,title:title.trim(),description,category,priority,status,dueDate:dueDate||null});
 res.status(201).json({task});
});
export const getOne=asyncHandler(async(req,res)=>{
 if(!valid(req.params.id))return res.status(400).json({message:"Invalid task ID."});
 const task=await Task.findOne({_id:req.params.id,user:req.user._id});
 if(!task)return res.status(404).json({message:"Task not found."});res.json({task});
});
export const update=asyncHandler(async(req,res)=>{
 if(!valid(req.params.id))return res.status(400).json({message:"Invalid task ID."});
 const allowed=["title","description","category","priority","status","dueDate"];
 const changes=Object.fromEntries(Object.entries(req.body).filter(([k])=>allowed.includes(k)));
 if(changes.title!==undefined&&(typeof changes.title!=="string"||!changes.title.trim()))return res.status(400).json({message:"Title cannot be empty."});
 if(typeof changes.title==="string"){
  if(changes.title.trim().length>140)return res.status(400).json({message:"Title must be 140 characters or fewer."});
  changes.title=changes.title.trim();
 }
 const task=await Task.findOneAndUpdate({_id:req.params.id,user:req.user._id},{$set:changes},{new:true,runValidators:true});
 if(!task)return res.status(404).json({message:"Task not found."});res.json({task});
});
export const remove=asyncHandler(async(req,res)=>{
 if(!valid(req.params.id))return res.status(400).json({message:"Invalid task ID."});
 const task=await Task.findOneAndDelete({_id:req.params.id,user:req.user._id});
 if(!task)return res.status(404).json({message:"Task not found."});res.json({message:"Task deleted."});
});
export const image=asyncHandler(async(req,res)=>{
 if(!valid(req.params.id))return res.status(400).json({message:"Invalid task ID."});
 if(!req.file)return res.status(400).json({message:"Select an image."});
 const task=await Task.findOneAndUpdate({_id:req.params.id,user:req.user._id},{image:`/uploads/${req.file.filename}`},{new:true});
 if(!task)return res.status(404).json({message:"Task not found."});res.json({task});
});
export const stats=asyncHandler(async(req,res)=>{
 const rows=await Task.aggregate([{$match:{user:req.user._id}},{$group:{_id:null,total:{$sum:1},completed:{$sum:{$cond:[{$eq:["$status","Completed"]},1,0]}},pending:{$sum:{$cond:[{$eq:["$status","Pending"]},1,0]}},inProgress:{$sum:{$cond:[{$eq:["$status","In Progress"]},1,0]}}}}]);
 res.json({stats:rows[0]||{total:0,completed:0,pending:0,inProgress:0}});
});
