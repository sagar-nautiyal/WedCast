import dotenv from "dotenv";
dotenv.config();
import mongoose from "mongoose";

const URL = process.env.DB_URL;

export const connectToDB = async () => {
  try {
    await mongoose.connect(URL);
    console.log("Connect to DB");
  } catch (err) {
    console.log("Error connecting to DB: ", err);
  }
};
