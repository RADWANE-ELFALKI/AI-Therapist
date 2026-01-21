import mongoose from "mongoose"
import {logger} from "./logger"

export const connectDB = async () => {
    try {
        const MONGODB_URI = process.env.MONGODB_URI;
        if (!MONGODB_URI) {
            throw new Error('MONGODB_URI environment variable is not set');
        }
        await mongoose.connect(MONGODB_URI);
        logger.info("Connected to MongoDB");
    } catch (error) {
        logger.error("MongoDB connection error:", error);
        process.exit(1);
    }
}