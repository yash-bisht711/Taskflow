import mongoose from "mongoose";
import Task from "../models/Task.js";
import {asyncHandler} from "../utils/asyncHandler.js";
const valid=id=>mongoose.Types.ObjectId.isValid(id);
export const list=asyncHandler(async(req,res)=>{
 const page=Math.max(1,parseInt(req.query.page)||1),limit=Math.min(50,Math.max(1,parseInt(req.query.limit)||10));
 const search=typeof req.query.search==="string"?req.query.search.trim().slice(0,100):"",status=req.query.status,filter={user:req.user._id};
 if(status==="Pending")filter.status={$in:["Pending","In Progress"]};
 else if(status&&status!=="All")filter.status=status;
 if(search)filter.title={$regex:search.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),$options:"i"};
 const [tasks,total]=await Promise.all([Task.find(filter).sort({createdAt:-1}).skip((page-1)*limit).limit(limit),Task.countDocuments(filter)]);
 res.json({tasks,pagination:{page,limit,total,pages:Math.ceil(total/limit),hasMore:page*limit<total}});
});
export const create=asyncHandler(async(req,res)=>{
 const {title}=req.body;
 if(typeof title!=="string"||!title.trim())return res.status(400).json({message:"Title is required."});
 if(title.trim().length>140)return res.status(400).json({message:"Title must be 140 characters or fewer."});
 const task=await Task.create({user:req.user._id,title:title.trim()});
 res.status(201).json({task});
});
export const getOne=asyncHandler(async(req,res)=>{
 if(!valid(req.params.id))return res.status(400).json({message:"Invalid task ID."});
 const task=await Task.findOne({_id:req.params.id,user:req.user._id});
 if(!task)return res.status(404).json({message:"Task not found."});res.json({task});
});
export const replace=asyncHandler(async(req,res)=>{
 if(!valid(req.params.id))return res.status(400).json({message:"Invalid task ID."});
 const {title,status}=req.body;
 if(typeof title!=="string"||!title.trim())return res.status(400).json({message:"Title cannot be empty."});
 if(title.trim().length>140)return res.status(400).json({message:"Title must be 140 characters or fewer."});
 if(status!==undefined&&!["Pending","Completed"].includes(status))return res.status(400).json({message:"Status must be Pending or Completed."});
 const changes={title:title.trim()};
 if(status!==undefined)changes.status=status;
 const task=await Task.findOneAndUpdate({_id:req.params.id,user:req.user._id},{$set:changes},{new:true,runValidators:true});
 if(!task)return res.status(404).json({message:"Task not found."});res.json({task});
});
export const update=asyncHandler(async(req,res)=>{
 if(!valid(req.params.id))return res.status(400).json({message:"Invalid task ID."});
 const {status}=req.body;
 if(!["Pending","Completed"].includes(status))return res.status(400).json({message:"Status must be Pending or Completed."});
 const task=await Task.findOneAndUpdate({_id:req.params.id,user:req.user._id},{$set:{status}},{new:true,runValidators:true});
 if(!task)return res.status(404).json({message:"Task not found."});res.json({task});
});
export const remove=asyncHandler(async(req,res)=>{
 if(!valid(req.params.id))return res.status(400).json({message:"Invalid task ID."});
 const task=await Task.findOneAndDelete({_id:req.params.id,user:req.user._id});
 if(!task)return res.status(404).json({message:"Task not found."});res.json({message:"Task deleted."});
});
export const stats=asyncHandler(async(req,res)=>{
 const rows=await Task.aggregate([{$match:{user:req.user._id}},{$group:{_id:null,total:{$sum:1},completed:{$sum:{$cond:[{$eq:["$status","Completed"]},1,0]}},pending:{$sum:{$cond:[{$eq:["$status","Completed"]},0,1]}}}}]);
 res.json({stats:rows[0]||{total:0,completed:0,pending:0}});
});
