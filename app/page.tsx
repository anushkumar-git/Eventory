import EventoryLanding from "@/components/EventoryLanding";
import { getHomeEvents } from "@/lib/events";

export default async function Home() {
  const events = await getHomeEvents();
  return <EventoryLanding events={events} />;
}
