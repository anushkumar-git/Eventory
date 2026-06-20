"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CalendarDays, Coins, ExternalLink, MapPin, Sparkles, Ticket, Users } from "lucide-react";
import type { PublicEvent } from "@/lib/types";

type Props = {
  events: PublicEvent[];
};

const filters = ["All", "Conference", "Workshop", "Networking", "Launch", "Community"] as const;
const panels = [
  { id: "overview", label: "Overview", description: "Hero and featured event" },
  { id: "events", label: "Events", description: "Browse and filter cards" },
  { id: "booking", label: "RSVP", description: "Reserve a seat" }
] as const;

function formatDate(dateValue: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(
    new Date(dateValue)
  );
}

function currencyLabel(amount: number) {
  return amount === 0 ? "Free" : `₹${amount.toLocaleString()}`;
}

export default function EventoryLanding({ events }: Props) {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("All");
  const [activePanel, setActivePanel] = useState<(typeof panels)[number]["id"]>("overview");
  const [selectedEvent, setSelectedEvent] = useState<PublicEvent>(events[0]);
  const [successMessage, setSuccessMessage] = useState("");
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const visibleEvents = useMemo(
    () => events.filter((event) => activeFilter === "All" || event.category === activeFilter),
    [activeFilter, events]
  );

  const stats = useMemo(() => {
    const totalSeats = events.reduce((sum, event) => sum + event.capacity, 0);
    const totalAttendees = events.reduce((sum, event) => sum + event.attendees, 0);
    const occupancy = Math.round((totalAttendees / Math.max(totalSeats, 1)) * 100);

    return [
      { label: "Live events", value: String(events.length), icon: Sparkles },
      { label: "Seats filled", value: `${occupancy}%`, icon: Users },
      { label: "Avg. ticket", value: `₹${Math.round(events.reduce((sum, event) => sum + event.price, 0) / Math.max(events.length, 1))}`, icon: Coins }
    ];
  }, [events]);

  async function submitRsvp(event: PublicEvent) {
    setSuccessMessage("");
    const response = await fetch("/api/rsvps", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        eventId: event.id,
        eventTitle: event.title,
        name: form.name,
        email: form.email,
        message: form.message
      })
    });

    if (!response.ok) {
      const payload = (await response.json().catch(() => ({}))) as { error?: string };
      throw new Error(payload.error ?? "Could not save RSVP");
    }

    setSuccessMessage(`RSVP sent for ${event.title}.`);
    setForm({ name: "", email: "", message: "" });
  }

  return (
    <main className="relative overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-[42rem] bg-sunrise-radial" />
      <div className="absolute left-1/2 top-24 h-64 w-64 -translate-x-1/2 rounded-full bg-amberGlow/20 blur-3xl" />
      <div className="relative z-10 mx-auto max-w-7xl px-4 pb-20 pt-6 sm:px-6 lg:px-8">
        <motion.header
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col gap-4 rounded-[2rem] border border-white/15 bg-white/8 px-5 py-4 text-paper shadow-panel backdrop-blur sm:flex-row sm:items-center sm:justify-between"
        >
          <div>
            <p className="font-display text-2xl tracking-tight">Eventory</p>
            <p className="text-sm text-paper/70">A cinematic event management experience</p>
          </div>
          <div className="flex flex-wrap items-center gap-3 text-sm text-paper/85">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2">
              <Ticket size={16} />
              Event-driven UI
            </span>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-4 py-2">
              <Sparkles size={16} />
              Motion-rich sections
            </span>
          </div>
        </motion.header>

        <section className="mt-8 flex flex-wrap gap-2 rounded-[2rem] border border-white/10 bg-white/8 p-2 text-paper shadow-panel backdrop-blur">
          {panels.map((panel) => (
            <button
              key={panel.id}
              type="button"
              onClick={() => setActivePanel(panel.id)}
              className={`flex min-w-0 flex-1 flex-col rounded-[1.2rem] px-4 py-3 text-left transition-all duration-300 ${
                activePanel === panel.id
                  ? "bg-amberGlow text-ink shadow-glow"
                  : "bg-white/5 text-paper/80 hover:bg-white/10"
              }`}
            >
              <span className="text-sm font-semibold uppercase tracking-[0.22em]">{panel.label}</span>
              <span className="mt-1 text-xs opacity-75">{panel.description}</span>
            </button>
          ))}
        </section>

        {activePanel === "overview" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="space-y-6 rounded-[2rem] border border-slate-200 bg-white p-8 text-slate-900 shadow-[0_20px_60px_rgba(15,23,36,0.08)]"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-slate-700">
                <Sparkles size={16} />
                Built for beautiful bookings, RSVPs, and community momentum
              </span>
              <div className="space-y-5">
                <h1 className="max-w-3xl font-display text-5xl leading-none tracking-tight text-balance sm:text-6xl lg:text-7xl">
                  Turn every event into a premium digital experience.
                </h1>
                <p className="max-w-2xl text-lg leading-8 text-slate-600 sm:text-xl">
                  Eventory brings live events, clear actions, and motion-rich cards into separate focused sections instead of one long wall of content.
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActivePanel("events")}
                  className="inline-flex items-center gap-2 rounded-full bg-amberGlow px-5 py-3 font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-glow"
                >
                  Browse events
                  <ArrowRight size={18} />
                </button>
                <button
                  type="button"
                  onClick={() => setActivePanel("booking")}
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 transition-colors duration-300 hover:bg-slate-50"
                >
                  Open RSVP
                </button>
                <a
                  href="/api/events"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3 font-semibold text-slate-700 transition-colors duration-300 hover:bg-slate-50"
                >
                  View API
                  <ExternalLink size={18} />
                </a>
              </div>
              <div className="grid gap-4 sm:grid-cols-3">
                {stats.map((item) => (
                  <motion.div
                    key={item.label}
                    whileHover={{ y: -4 }}
                    className="rounded-3xl border border-slate-200 bg-slate-50 p-4 shadow-[0_20px_60px_rgba(15,23,36,0.05)]"
                  >
                    <item.icon size={18} className="mb-3 text-amberGlow" />
                    <p className="text-3xl font-semibold text-slate-900">{item.value}</p>
                    <p className="mt-1 text-sm text-slate-600">{item.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.94, rotate: 3 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="relative rounded-[2rem] border border-white/10 bg-[#0d1520]/90 p-6 text-paper shadow-[0_30px_100px_rgba(0,0,0,0.28)] backdrop-blur-xl"
            >
              <div className="absolute inset-0 -z-10 rounded-[2rem] bg-gradient-to-br from-amberGlow/25 via-transparent to-mint/20 blur-2xl" />
              <div className="mb-5 flex items-center justify-between rounded-2xl border border-white/10 bg-white/6 p-4">
                <div>
                  <p className="text-sm text-paper/65">Featured event</p>
                  <p className="font-display text-2xl">{selectedEvent.title}</p>
                </div>
                <div className={`rounded-full bg-gradient-to-r ${selectedEvent.accent} px-4 py-2 text-sm font-semibold text-ink`}>
                  Live
                </div>
              </div>
              <div className="space-y-4 text-paper/80">
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 p-4">
                  <CalendarDays size={18} className="text-amberGlow" />
                  <span>{formatDate(selectedEvent.date)}</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 p-4">
                  <MapPin size={18} className="text-mint" />
                  <span>{selectedEvent.location}</span>
                </div>
                <div className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/6 p-4">
                  <Users size={18} className="text-coral" />
                  <span>{selectedEvent.attendees} / {selectedEvent.capacity} seats filled</span>
                </div>
              </div>
              <div className="mt-6 rounded-2xl bg-white p-5 text-ink">
                <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Ticket price</p>
                <p className="mt-2 text-4xl font-bold">{currencyLabel(selectedEvent.price)}</p>
                <p className="mt-2 text-sm text-slate-600">Use the switches below to move between browsing, detail, and RSVP views.</p>
              </div>
            </motion.div>
          </section>
        )}

        {activePanel === "events" && (
          <section id="explore" className="mt-8 space-y-6 rounded-[2rem] border border-white/10 bg-white/8 p-6 text-paper shadow-panel backdrop-blur">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-paper/60">Browse</p>
                <h2 className="font-display text-4xl text-paper">Pick a category, then jump into a card.</h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {filters.map((filter) => (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-300 ${
                      activeFilter === filter
                        ? "border-ink bg-amberGlow text-ink"
                        : "border-white/15 bg-white/8 text-paper/75 hover:border-white/30 hover:text-paper"
                    }`}
                  >
                    {filter}
                  </button>
                ))}
              </div>
            </div>

            <motion.div layout className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {visibleEvents.map((event) => (
                  <motion.article
                    layout
                    key={event.id}
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 18 }}
                    transition={{ duration: 0.35 }}
                    whileHover={{ y: -8 }}
                    className="group rounded-[1.75rem] border border-white/10 bg-[#0f1724]/75 p-5 text-paper shadow-[0_20px_60px_rgba(15,23,36,0.08)] backdrop-blur"
                    onMouseEnter={() => setSelectedEvent(event)}
                  >
                    <div className={`h-40 rounded-[1.35rem] bg-gradient-to-br ${event.accent} p-5 text-ink`}>
                      <div className="flex items-start justify-between">
                        <span className="rounded-full bg-white/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.22em]">
                          {event.category}
                        </span>
                        <span className="rounded-full bg-ink/10 px-3 py-1 text-xs font-semibold">{currencyLabel(event.price)}</span>
                      </div>
                      <div className="mt-14 flex items-end justify-between gap-4">
                        <p className="font-display text-2xl leading-tight">{event.title}</p>
                        <div className="rounded-2xl bg-white/70 px-3 py-2 text-right text-xs font-semibold uppercase tracking-[0.25em]">
                          {Math.round((event.attendees / event.capacity) * 100)}% full
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4 pt-5">
                      <p className="min-h-12 text-sm leading-6 text-paper/70">{event.description}</p>
                      <div className="flex flex-wrap items-center gap-3 text-sm text-paper/60">
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-2">
                          <CalendarDays size={14} />
                          {formatDate(event.date)}
                        </span>
                        <span className="inline-flex items-center gap-2 rounded-full bg-white/8 px-3 py-2">
                          <MapPin size={14} />
                          {event.location}
                        </span>
                      </div>
                      <div className="flex items-center justify-between border-t border-white/10 pt-4">
                        <div>
                          <p className="text-xs uppercase tracking-[0.22em] text-paper/45">Spots remaining</p>
                          <p className="text-lg font-semibold text-paper">{event.capacity - event.attendees}</p>
                        </div>
                        <button
                          id="rsvp"
                          onClick={() => {
                            setSelectedEvent(event);
                            setActivePanel("booking");
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-amberGlow px-4 py-2 text-sm font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
                        >
                          RSVP now
                          <ArrowRight size={16} />
                        </button>
                      </div>
                    </div>
                  </motion.article>
                ))}
              </AnimatePresence>
            </motion.div>
          </section>
        )}

        {activePanel === "booking" && (
          <section className="mt-8 grid gap-6 lg:grid-cols-[0.9fr_1.1fr]" id="booking">
            <div className="rounded-[2rem] border border-white/10 bg-white/8 p-8 text-paper shadow-panel backdrop-blur">
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-paper/60">Selected event</p>
              <h3 className="mt-3 font-display text-3xl">{selectedEvent.title}</h3>
              <p className="mt-4 text-paper/75">{selectedEvent.description}</p>
              <div className="mt-6 space-y-3 text-sm text-paper/75">
                <div className="rounded-2xl border border-white/10 bg-white/6 p-4">Date: {formatDate(selectedEvent.date)}</div>
                <div className="rounded-2xl border border-white/10 bg-white/6 p-4">Location: {selectedEvent.location}</div>
                <div className="rounded-2xl border border-white/10 bg-white/6 p-4">Price: {currencyLabel(selectedEvent.price)}</div>
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => setActivePanel("events")}
                  className="inline-flex items-center gap-2 rounded-full bg-amberGlow px-4 py-2 text-sm font-semibold text-ink transition-transform duration-300 hover:-translate-y-0.5"
                >
                  Back to events
                </button>
                <a
                  href="/api/events"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/8 px-4 py-2 text-sm font-semibold text-paper transition-colors duration-300 hover:bg-white/12"
                >
                  Inspect events API
                  <ExternalLink size={16} />
                </a>
              </div>
            </div>

            <div className="rounded-[2rem] bg-white p-6 shadow-[0_20px_60px_rgba(15,23,36,0.08)]">
              <div className="flex flex-col gap-2 border-b border-slate-100 pb-5">
                <p className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-500">Fast RSVP</p>
                <h3 className="font-display text-3xl text-ink">Reserve a seat for the highlighted event</h3>
              </div>
              <form
                className="mt-6 grid gap-4 md:grid-cols-2"
                onSubmit={async (event) => {
                  event.preventDefault();
                  try {
                    await submitRsvp(selectedEvent);
                  } catch (error) {
                    setSuccessMessage(error instanceof Error ? error.message : "Could not save RSVP");
                  }
                }}
              >
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  Name
                  <input
                    required
                    value={form.name}
                    onChange={(event) => setForm((current) => ({ ...current, name: event.target.value }))}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-amberGlow"
                    placeholder="Your name"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700">
                  Email
                  <input
                    required
                    type="email"
                    value={form.email}
                    onChange={(event) => setForm((current) => ({ ...current, email: event.target.value }))}
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-amberGlow"
                    placeholder="you@example.com"
                  />
                </label>
                <label className="space-y-2 text-sm font-medium text-slate-700 md:col-span-2">
                  Message
                  <textarea
                    value={form.message}
                    onChange={(event) => setForm((current) => ({ ...current, message: event.target.value }))}
                    className="min-h-28 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none transition focus:border-amberGlow"
                    placeholder="Anything the host should know?"
                  />
                </label>
                <div className="flex flex-wrap items-center gap-3 md:col-span-2">
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-ink px-5 py-3 font-semibold text-paper transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    Send RSVP
                    <ArrowRight size={16} />
                  </button>
                  <p className={`text-sm ${successMessage ? "text-emerald-600" : "text-slate-500"}`}>
                    {successMessage || "Saved RSVPs will land in MongoDB when configured."}
                  </p>
                </div>
              </form>
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
