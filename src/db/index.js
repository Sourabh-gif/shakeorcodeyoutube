import mongoose from "mongoose";
import dns from "node:dns";
import {DB_NAME} from "../constants.js";

const connectDB = async () => {
    try {
        const mongoUri = process.env.MONGODB_URI;
        const dnsServers = (process.env.DNS_SERVERS || "1.1.1.1,8.8.8.8")
            .split(",")
            .map((server) => server.trim())
            .filter(Boolean);

        if (!mongoUri) {
            throw new Error("MONGODB_URI is not defined in the environment");
        }

        dns.setServers(dnsServers);

        const connection = await mongoose.connect(`${mongoUri}/${DB_NAME}`, {
            serverSelectionTimeoutMS: 10000,
        });
        console.log(`Database connected successfully to host ${connection}`);
    } catch (err) {
        console.error("Error while connecting to the database:", err);
        process.exit(1);
    }
};

export default connectDB;
