import mongoose from "mongoose";
let connectionPromise;

export default async function connectDB() {
  const uri=process.env.MONGODB_URI;
  if(!uri) {
    const error=new Error("MONGODB_URI is required.");
    error.statusCode=503;
    throw error;
  }
  if(mongoose.connection.readyState===1)return mongoose.connection;
  if(connectionPromise)return connectionPromise;

  const pending=mongoose.connect(uri,{serverSelectionTimeoutMS:5000})
    .then(({connection})=>{
      console.log(`MongoDB connected: ${connection.host}`);
      return connection;
    })
    .catch(error=>{
      error.statusCode=503;
      throw error;
    });

  connectionPromise=pending;
  try{
    return await pending;
  }finally{
    if(connectionPromise===pending)connectionPromise=undefined;
  }
}
