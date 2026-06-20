import mongoose, { Schema } from "mongoose";

const eventSchema = new Schema(
  {
    title: { type: String, required: true },
    category: { type: String, required: true },
    date: { type: Date, required: true },
    location: { type: String, required: true },
    price: { type: Number, required: true },
    capacity: { type: Number, required: true },
    attendees: { type: Number, default: 0 },
    featured: { type: Boolean, default: false },
    accent: { type: String, default: "from-amberGlow via-orange-400 to-coral" },
    description: { type: String, required: true }
  },
  { timestamps: true }
);

export const EventModel = mongoose.models.Event ?? mongoose.model("Event", eventSchema);
