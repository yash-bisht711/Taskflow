import {Router} from "express";
import {list,create,getOne,update,remove,image,stats} from "../controllers/tasks.js";
import {protect} from "../middleware/auth.js";import {uploadImage} from "../middleware/upload.js";
const r=Router();r.use(protect);r.get("/stats",stats);r.route("/").get(list).post(create);r.post("/:id/image",uploadImage,image);r.route("/:id").get(getOne).patch(update).delete(remove);export default r;
