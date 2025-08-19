import Tasks from "../models/Task.model.js";
import Users from "../models/User.model.js";

const createTask = async (req, res) => {
    try {
        const { title, description, dueDate } = req.body;
        const task = await Tasks.create({
            title, description, dueDate,
            owner: req.user.id,
            department: req.user.department
        })
        res.status(201).json({
            task,
            message: "Task created successfully"
        })
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
}


const getTasks = async(req,res)=>{
    try {
        const { status, q } = req.query;
        let filter = { owner: req.user.id };

        if (status) filter.status = status;
        if (q) filter.title = { $regex: q, $options: "i" };

        const tasks = await Tasks.find(filter);
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

const updateTask = async (req,res)=>{
    try {
        const task = await Tasks.findOneAndUpdate(
            { _id: req.params.id, owner: req.user.id },
            req.body,
            { new: true }
        );
        if (!task) return res.status(404).json({ message: "Not found" });
        res.json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

const deleteTask = async (req,res)=>{
    try {
        const task = await Tasks.findOneAndDelete({ _id: req.params.id, owner: req.user.id });
        if (!task) return res.status(404).json({ message: "Not found" });
        res.json({ message: "Deleted" });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
}

const adminGetDeptTasks = async (req, res) => {
    try {
        const tasks = await Tasks.find({ department: req.user.department }).populate("owner", "name email");
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};



const adminCreateTaskForUser = async (req, res) => {
    try {
        const { title, description, dueDate, userId } = req.body;
        const user = await Users.findById(userId);

        if (!user || user.department !== req.user.department) {
            return res.status(400).json({ message: "User not found in your department" });
        }

        const task = await Tasks.create({
            title,
            description,
            dueDate,
            owner: user._id,
            department: req.user.department
        });

        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


const superAdminGetAllTasks = async (req, res) => {
    try {
        const tasks = await Task.find().populate("owner", "name email role department");
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};


export {
    createTask,getTasks,updateTask,deleteTask,adminGetDeptTasks,adminCreateTaskForUser,superAdminGetAllTasks
}