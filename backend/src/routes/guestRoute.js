import express from "express";
import GuestController from "../controller/guestController.js";
import upload from "../middleware/uploadFile.js";

const guestRouter = express.Router();
const guestController = new GuestController();

guestRouter.post("/import-guestList", upload.single("file"), (req, res) => {
  guestController.importGuest(req, res);
});
guestRouter.post("/add", (req, res) => {
  guestController.addGuest(req, res);
});
guestRouter.get("/", (req, res) => {
  guestController.getAllGuests(req, res);
});

export default guestRouter;
