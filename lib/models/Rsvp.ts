import mongoose, { Schema } from "mongoose";

const rsvpSchema = new Schema(
  {
    eventId: { type: String, required: true },
    eventTitle: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    message: { type: String, default: "" }
  },
  { timestamps: true }
);

export const RsvpModel = mongoose.models.Rsvp ?? mongoose.model("Rsvp", rsvpSchema);
