import mongoose from "mongoose";

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to mongoDB server", connection.connection.name);

    } catch (error) {
        console.error("MongoDB Error:", err.message);
        process.exit(1);
    }
}


export default connectDB;