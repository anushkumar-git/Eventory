import { connectMongo } from "./mongodb";
import { EventModel } from "./models/Event";
import { sampleEvents } from "./sample-events";
import type { EventInput, PublicEvent } from "./types";

function toPublicEvent(record: any): PublicEvent {
  return {
    id: String(record._id ?? record.id),
    title: record.title,
    category: record.category,
    date: new Date(record.date).toISOString(),
    location: record.location,
    price: record.price,
    capacity: record.capacity,
    attendees: record.attendees ?? 0,
    featured: Boolean(record.featured),
    accent: record.accent,
    description: record.description
  };
}

export async function getHomeEvents() {
  if (!process.env.MONGODB_URI) {
    return sampleEvents;
  }

  try {
    await connectMongo();
    const docs = await EventModel.find().sort({ featured: -1, date: 1 }).limit(8).lean();
    return docs.length ? docs.map(toPublicEvent) : sampleEvents;
  } catch {
    return sampleEvents;
  }
}

export async function createEvent(input: EventInput) {
  await connectMongo();
  const created = await EventModel.create({
    ...input,
    date: new Date(input.date),
    attendees: input.attendees ?? 0
  });
  return toPublicEvent(created.toObject());
}
