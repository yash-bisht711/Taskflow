import {Router} from "express";
import {list,create,getOne,replace,update,remove,stats} from "../controllers/tasks.js";
import {protect} from "../middleware/auth.js";
const r=Router();r.use(protect);r.get("/stats",stats);r.route("/").get(list).post(create);r.route("/:id").get(getOne).put(replace).patch(update).delete(remove);export default r;
