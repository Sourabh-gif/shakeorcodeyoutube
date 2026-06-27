import mongoose from "mongoose";
import {DB_NAME} from "../constants.js";

const connectDB = async () => {
    try {
        const connection = await mongoose.connect(`${process.env.MONGO_URI}/${DB_NAME}`);
        console.log(`Database connected successfully to host ${connection}`);
    } catch (err) {
        console.error("Error while connecting to the database:", err);
        throw new Error("Error while connecting to the database");
        process.exit(1);
    }
};

export default connectDB;