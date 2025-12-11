import mongoose from "mongoose";
import { ENV } from "./env.js";

export const connectDB = async () => {
  try {
    const { MONGO_URI } = ENV;
    if (!MONGO_URI) {
      console.warn("Warning: MONGO_URI is not set. Skipping database connection.");
      return;
    }

    const conn = await mongoose.connect(ENV.MONGO_URI);
    console.log("MONGODB CONNECTED:", conn.connection.host);
  } catch (error) {
    console.error("Error connection to MONGODB:", error);
    // Don't exit the process to allow the server to run in development
    // environments where a database is not configured. Upstream code
    // should handle missing DB connection where necessary.
  }
};
