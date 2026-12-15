export function notFound(req,res){res.status(404).json({message:`Route not found: ${req.originalUrl}`});}
export function errorHandler(err,_req,res,_next){
 const status=err.statusCode||(err.name==="ValidationError"?400:500);
 console.error(err);
 res.status(status).json({message:err.message||"Server error."});
}
