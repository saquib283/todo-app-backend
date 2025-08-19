import express from "express";

const router = express.Router();

import { createTask,getTasks,deleteTask,updateTask,superAdminGetAllTasks } from "../controllers/task.controller.js";
import auth from "../middlewares/auth.js";


//User - Only
router.post("/",auth(["USER"]),createTask);
router.get("/",auth(["USER"]),getTasks);
router.patch("/:id",auth(["USER"]),updateTask);
router.delete("/:id",auth(["USER"]),deleteTask);

//Admin (department scope)

router.get("/admin/department",auth(["ADMIN"]))


// Super Admin
router.get("/superadmin/all", auth(["SUPER_ADMIN"]), superAdminGetAllTasks);


export default router;