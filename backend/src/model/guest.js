import mongoose from "mongoose";

const guestSchema = new mongoose.Schema({
  name: {
    type: String,
  },
  phone: {
    type: String,
    required: true,
  },
});

export const Guest = mongoose.model("Guest", guestSchema);
