import dotenv from "dotenv";
dotenv.config();
const port = process.env.PORT;
import cors from "cors";
import express from "express";
import { connectToDB } from "./config/connectDB.js";
import guestRouter from "./src/routes/guestRoute.js";

const app = express();
app.use(express.json());
app.use(cors());
//routes
app.use("/api/guest", guestRouter);

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});
app.listen(port, () => {
  console.log(`Server is running on ${port}`);
  connectToDB();
});
