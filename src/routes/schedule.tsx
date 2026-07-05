import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFooter } from "./index";

export const Route = createFileRoute("/schedule")({
  head: () => ({
    meta: [
      { title: "Schedule — Mechnovate 2026" },
      { name: "description", content: "Two-day schedule for Mechnovate 2026 — inauguration, technical events, workshops and valedictory." },
      { property: "og:title", content: "Event Schedule — Mechnovate 2026" },
      { property: "og:description", content: "The full two-day agenda." },
    ],
  }),
  component: SchedulePage,
});

const days = [
  {
    date: "29 AUG",
    day: "Day 1",
    items: [
      { t: "09:00", n: "Inauguration Ceremony", v: "Main Auditorium" },
      { t: "10:00", n: "Paper Presentation — Round 1", v: "Seminar Hall A" },
      { t: "11:30", n: "CAD Modelling Competition", v: "CAD Lab" },
      { t: "13:00", n: "Lunch Break", v: "Central Court" },
      { t: "14:00", n: "Robo Challenge Prelims", v: "Robotics Arena" },
      { t: "17:00", n: "Cultural Evening", v: "Open Air Theatre" },
    ],
  },
  {
    date: "30 AUG",
    day: "Day 2",
    items: [
      { t: "09:00", n: "Workshops (parallel tracks)", v: "Labs 1–4" },
      { t: "11:00", n: "Hackathon Kickoff", v: "Innovation Center" },
      { t: "14:00", n: "Project Expo", v: "Mechanical Block" },
      { t: "16:00", n: "Finals — Robo & Quiz", v: "Main Arena" },
      { t: "18:00", n: "Valedictory & Prize Distribution", v: "Main Auditorium" },
    ],
  },
];

function SchedulePage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="AGENDA" title="EVENT SCHEDULE" subtitle="Two packed days of engineering, competition and celebration." />
      <section className="max-w-4xl mx-auto px-6 pb-16 space-y-10">
        {days.map((d) => (
          <div key={d.date} className="glass rounded-2xl p-6 md:p-8">
            <div className="flex items-baseline gap-4">
              <div className="font-display text-4xl font-black text-gradient-orange">{d.date}</div>
              <div className="text-sm tracking-widest text-muted-foreground">{d.day}</div>
            </div>
            <ol className="mt-6 relative border-l border-border/60 pl-6 space-y-6">
              {d.items.map((it) => (
                <li key={it.n} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full bg-neon-orange shadow-[0_0_12px_var(--neon-orange)]" />
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                    <div>
                      <div className="font-display tracking-wide">{it.n}</div>
                      <div className="text-xs text-muted-foreground">{it.v}</div>
                    </div>
                    <div className="text-sm tabular-nums text-neon-blue">{it.t}</div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </section>
      <SiteFooter />
    </SiteLayout>
  );
}
