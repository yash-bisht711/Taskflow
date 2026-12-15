export function notFound(req,res){res.status(404).json({message:`Route not found: ${req.originalUrl}`});}
export function errorHandler(err,_req,res,_next){
 const status=err.statusCode||(err.name==="ValidationError"?400:500);
 console.error(err);
 const message=status===503
  ?"Database unavailable. Check the server MongoDB configuration and network access."
  :err.message||"Server error.";
 res.status(status).json({message});
}
