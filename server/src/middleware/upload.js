import multer from "multer";
import fs from "fs"; import path from "path";
const dir=path.resolve("uploads"); fs.mkdirSync(dir,{recursive:true});
const storage=multer.diskStorage({destination:(_r,_f,cb)=>cb(null,dir),filename:(_r,f,cb)=>cb(null,`${Date.now()}-${Math.round(Math.random()*1e9)}${path.extname(f.originalname).toLowerCase()}`)});
const filter=(_r,f,cb)=>["image/jpeg","image/png","image/webp","image/gif"].includes(f.mimetype)?cb(null,true):cb(new Error("Only JPG, PNG, WEBP or GIF images are allowed."));
export const uploadImage=multer({storage,fileFilter:filter,limits:{fileSize:5*1024*1024}}).single("image");
