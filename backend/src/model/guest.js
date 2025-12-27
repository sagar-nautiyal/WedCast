import mongoose from "mongoose";

const guestSchema = new mongoose.Schema(
  {
    name: {
      type: String,
    },
    phone: {
      type: String,
      required: true,
    },
    city: {
      type: String,
    },
    digitalinvite: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export const Guest = mongoose.model("Guest", guestSchema);
