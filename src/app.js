import express from "express";
import morgan from "morgan";
import cors from "cors";


import authRoutes from "./routes/auth.routes.js";
import taskRoutes from "./routes/task.routes.js";
import userRoutes from "./routes/user.routes.js";

const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.use("/auth", authRoutes);
app.use("/tasks", taskRoutes);
app.use("/users", userRoutes);
app.use(express.json({
    limit:"50kb"
}))

app.use(morgan("dev"));
app.use(cors({
    origin:"*"
}))


export default app;