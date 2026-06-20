import { NextResponse } from "next/server";
import { connectMongo } from "@/lib/mongodb";
import { RsvpModel } from "@/lib/models/Rsvp";

export async function POST(request: Request) {
  try {
    if (!process.env.MONGODB_URI) {
      return NextResponse.json(
        { error: "Set MONGODB_URI to save RSVPs to MongoDB." },
        { status: 503 }
      );
    }

    const payload = await request.json();
    await connectMongo();
    const saved = await RsvpModel.create(payload);

    return NextResponse.json({ rsvp: saved }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to save RSVP" },
      { status: 400 }
    );
  }
}
