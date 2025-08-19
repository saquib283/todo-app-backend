import mongoose, { Schema, model } from "mongoose";

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ["USER", "ADMIN", "SUPER_ADMIN"], default: "USER" },
    department: { type: String, default: "general" }
}, { timestamps: true });


const Users = mongoose.model("User", userSchema);

export default Users;