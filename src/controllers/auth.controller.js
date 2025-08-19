import Users from "../models/User.model.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { signToken } from "../utils/jwt.js";

const register = async (req, res) => {
    try {
        const { name, email, password, role, department } = req.body;
        const existing = await Users.findOne({ email });
        if (existing) return res.status(400).json({ message: "Email already used" });

        const passwordHash = await hashPassword(password);
        const user = await Users.create({ name, email, passwordHash, role, department });
        res.status(201).json({ message: "User created", user: { id: user._id, email: user.email } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await Users.findOne({ email });
        if (!user) return res.status(400).json({ message: "Invalid credentials" });

        const isMatch = await comparePassword(password, user.passwordHash);
        if (!isMatch) return res.status(400).json({ message: "Invalid credentials" });

        const token = signToken(user);
        res.json({ token, user: { id: user._id, email: user.email, role: user.role } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const me = async (req, res) => {
    res.json({ user: req.user });
};


export {
    register,login,me
}