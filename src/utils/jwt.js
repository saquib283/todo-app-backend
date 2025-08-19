import jwt from "jsonwebtoken";
const signToken = (user) => {
    return jwt.sign(
        { id: user._id, role: user.role, department: user.department },
        process.env.JWT_SECRET,
        { expiresIn: "1d" }
    );
};

const verifyToken = (token) => jwt.verify(token, process.env.JWT_SECRET);

export {
    verifyToken,signToken
}
