import mongoose from "mongoose";
const schema = new mongoose.Schema({
  user:{type:mongoose.Schema.Types.ObjectId,ref:"User",required:true,index:true},
  title:{type:String,required:true,trim:true,maxlength:140},
  status:{type:String,enum:["Pending","In Progress","Completed"],default:"Pending"}
},{timestamps:true});
schema.index({user:1,createdAt:-1});
export default mongoose.model("Task",schema);
