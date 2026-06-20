export type EventCategory = "Conference" | "Workshop" | "Networking" | "Launch" | "Community";

export type PublicEvent = {
  id: string;
  title: string;
  category: EventCategory;
  date: string;
  location: string;
  price: number;
  capacity: number;
  attendees: number;
  featured: boolean;
  accent: string;
  description: string;
};

export type EventInput = Omit<PublicEvent, "id" | "attendees"> & {
  attendees?: number;
};

export type RsvpInput = {
  eventId: string;
  eventTitle: string;
  name: string;
  email: string;
  message?: string;
};
