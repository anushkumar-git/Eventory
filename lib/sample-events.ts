import type { PublicEvent } from "./types";

export const sampleEvents: PublicEvent[] = [
  {
    id: "sample-1",
    title: "Midnight Product Sprint",
    category: "Launch",
    date: new Date(Date.now() + 86400000 * 3).toISOString(),
    location: "Mumbai Design Loft",
    price: 299,
    capacity: 120,
    attendees: 86,
    featured: true,
    accent: "from-amberGlow/80 via-orange-400 to-coral",
    description: "A fast-moving launch showcase with live demos, creator stories, and a glowing after-hours social room."
  },
  {
    id: "sample-2",
    title: "Builders & Brews Forum",
    category: "Networking",
    date: new Date(Date.now() + 86400000 * 7).toISOString(),
    location: "Bengaluru Foundry House",
    price: 149,
    capacity: 80,
    attendees: 52,
    featured: true,
    accent: "from-mint/80 via-emerald-400 to-sky-400",
    description: "A warm, high-energy networking night for founders, operators, and people building practical things."
  },
  {
    id: "sample-3",
    title: "Motion Design Workshop",
    category: "Workshop",
    date: new Date(Date.now() + 86400000 * 11).toISOString(),
    location: "Hyderabad Studio Nine",
    price: 199,
    capacity: 60,
    attendees: 38,
    featured: false,
    accent: "from-cyan-400 via-sky-500 to-teal-500",
    description: "Hands-on session exploring motion systems, interaction polish, and product-level storytelling."
  },
  {
    id: "sample-4",
    title: "Community Pulse Night",
    category: "Community",
    date: new Date(Date.now() + 86400000 * 14).toISOString(),
    location: "Pune Riverside Hall",
    price: 0,
    capacity: 160,
    attendees: 104,
    featured: false,
    accent: "from-sky-400 via-cyan-400 to-teal-400",
    description: "A free evening featuring quick talks, peer feedback, and a relaxed open mic for community ideas."
  }
];
