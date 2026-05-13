import mongoose from "mongoose";

let isConnected = false;

export async function connectDB() {
  if (isConnected) return;

  try {
    await mongoose.connect("mongodb://127.0.0.1:27017/notes_app");
    isConnected = true;
    console.log("DB CONNECTED");
  } catch (error) {
    console.error(error);
    throw new Error("DB connection failed");
  }
}