export function notFound(req,res){res.status(404).json({message:`Route not found: ${req.originalUrl}`});}
export function errorHandler(err,_req,res,_next){
 const isUploadError=err.name==="MulterError"||err.message?.startsWith("Only ");
 const status=err.statusCode||(isUploadError?400:(err.name==="ValidationError"?400:500));
 console.error(err);
 res.status(status).json({message:err.message||"Server error."});
}
