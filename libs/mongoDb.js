import mongoose from "mongoose";

let isConnected = false;

const connect = async () => {
  if (isConnected) return;
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI, {
      dbName: process.env.DB_NAME,
    });
    isConnected = conn.connections[0].readyState === 1;
    console.log("Connected to MongoDB");
  } catch (e) {
    console.error("Error connecting to MongoDB:", e.message);
    throw new Error("Error is connecting");e
  }
};

export default connect;