import dotenv from "dotenv";
dotenv.config();
const port = process.env.PORT;
import express from "express";
import { connectToDB } from "./config/connectDB.js";

const app = express();
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
app.listen(port, () => {
  console.log(`Server is running on ${port}`);
  connectToDB();
});
