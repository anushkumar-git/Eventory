import { NextResponse } from "next/server";
import { createEvent, getHomeEvents } from "@/lib/events";

export async function GET() {
  const events = await getHomeEvents();
  return NextResponse.json({ events });
}

export async function POST(request: Request) {
  try {
    const payload = await request.json();
    const created = await createEvent(payload);
    return NextResponse.json({ event: created }, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Unable to create event" },
      { status: 400 }
    );
  }
}
