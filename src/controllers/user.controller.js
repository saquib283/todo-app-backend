import Users from "../models/User.model.js";

import { hashPassword } from "../utils/hash.js";

const getAllUsers = async (req, res) => {
    try {
        const users = await Users.find().select("-passwordHash");
        res.json(users);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

const createUser = async (req, res) => {
    try {
        const { name, email, password, role, department } = req.body;
        const passwordHash = await hashPassword(password);
        const user = await User.create({ name, email, passwordHash, role, department });
        res.status(201).json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

const updateUser = async (req, res) => {
    try {
        const { role, department } = req.body;
        const user = await User.findByIdAndUpdate(
            req.params.id,
            { role, department },
            { new: true }
        ).select("-passwordHash");

        if (!user) return res.status(404).json({ message: "User not found" });
        res.json(user);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}


const deleteUser = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        if (!user) return res.status(404).json({ message: "User not found" });
        res.json({ message: "User deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

export {
    getAllUsers, createUser, updateUser, deleteUser
}