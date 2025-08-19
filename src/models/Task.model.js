import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: String,
    status: { type: String, enum: ["PENDING", "COMPLETED"], default: "PENDING" },
    dueDate: Date,
    owner: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    department: { type: String, required: true }
}, { timestamps: true });

const Tasks = mongoose.model("Task", taskSchema);
export default Tasks;