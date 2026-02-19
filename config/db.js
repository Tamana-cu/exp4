import mongoose from "mongoose";

export const connectDB = async () => {
    try {
        await mongoose.connect(
            "mongodb+srv://Tamana:Nishu1218@cluster0.anhawxh.mongodb.net/?appName=Cluster0"
        );

        console.log("MongoDB connected");
    } catch (error) {
        console.error("connection failed", error.message);
        process.exit(1);
    }
};
