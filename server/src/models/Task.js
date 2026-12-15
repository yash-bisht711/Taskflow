import mongoose from "mongoose";
const schema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
  title:{type:String,required:true,trim:true,maxlength:140},
  description:{type:String,trim:true,maxlength:2000,default:""},
  category:{type:String,trim:true,default:"Personal"},
  priority:{type:String,enum:["Low","Medium","High"],default:"Medium"},
  status:{type:String,enum:["Pending","In Progress","Completed"],default:"Pending"},
  dueDate:{type:Date,default:null}, image:{type:String,default:""}
},{timestamps:true});
schema.index({user:1,createdAt:-1});
export default mongoose.model("Task",schema);
