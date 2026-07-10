import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { FooterBanner } from "@/components/site/FooterBanner";
import { useState } from "react";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Schedule — Mech Symposium 2026" },
      { name: "description", content: "Full three-day schedule for Mech Symposium 2026." },
      { property: "og:title", content: "Event Schedule — Mech Symposium 2026" },
      { property: "og:description", content: "Timeline of the symposium." },
    ],
  }),
  component: SchedulePage,
});

const days = {
  "29 AUG": [
    { t: "09:00 AM", n: "Inauguration Ceremony" },
    { t: "10:30 AM", n: "Expert Talk" },
    { t: "12:00 PM", n: "Technical Events" },
    { t: "02:00 PM", n: "Lunch Break" },
    { t: "03:00 PM", n: "Workshops" },
    { t: "05:00 PM", n: "Project Expo" },
    { t: "06:30 PM", n: "Valedictory Ceremony" },
  ],
  "30 AUG": [
    { t: "09:00 AM", n: "Paper Presentation" },
    { t: "11:00 AM", n: "Robotics Challenge" },
    { t: "01:00 PM", n: "Lunch Break" },
    { t: "02:00 PM", n: "CAD Competition" },
    { t: "04:00 PM", n: "Hackathon Kickoff" },
    { t: "07:00 PM", n: "Cultural Evening" },
  ],
  "31 AUG": [
    { t: "09:00 AM", n: "Hackathon Finals" },
    { t: "11:00 AM", n: "Tech Quiz" },
    { t: "01:00 PM", n: "Lunch Break" },
    { t: "02:00 PM", n: "Poster Presentation" },
    { t: "04:00 PM", n: "Prize Distribution" },
    { t: "06:00 PM", n: "Closing Ceremony" },
  ],
} as const;
const tabs = Object.keys(days) as (keyof typeof days)[];

function SchedulePage() {
  const [day, setDay] = useState<keyof typeof days>(tabs[0]);
  return (
    <SiteLayout>
      <PageHeader eyebrow="HOME / SCHEDULE" title="SCHEDULE" subtitle="TIMELINE" />
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <div className="flex justify-center gap-2 mb-10">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setDay(t)}
              className={`px-5 py-2 rounded-full text-[11px] font-bold tracking-[0.3em] transition-all ${
                day === t ? "text-primary-foreground glow-orange" : "glass hover:bg-white/10 text-muted-foreground"
              }`}
              style={day === t ? { background: "var(--gradient-orange)" } : undefined}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="glass neon-border rounded-2xl p-6 md:p-8 space-y-4">
          {days[day].map((it) => (
            <div key={it.n} className="flex items-center gap-4 border-b border-primary/10 pb-4 last:border-0 last:pb-0">
              <div className="text-sm tabular-nums text-neon-orange font-bold tracking-wider min-w-[90px]">{it.t}</div>
              <span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_var(--primary)] shrink-0" />
              <div className="font-display tracking-wide uppercase text-sm">{it.n}</div>
            </div>
          ))}
        </div>
      </section>
      <FooterBanner />
    </SiteLayout>
  );
}
