import express from "express";

const router = express.Router();

import { getAllUsers,createUser,updateUser,deleteUser } from "../controllers/user.controller.js";
import auth from "../middlewares/auth.js";



router.get("/", auth(["SUPER_ADMIN"]), getAllUsers);
router.post("/", auth(["SUPER_ADMIN"]), createUser);
router.patch("/:id", auth(["SUPER_ADMIN"]), updateUser);
router.delete("/:id", auth(["SUPER_ADMIN"]), deleteUser);



export default router;