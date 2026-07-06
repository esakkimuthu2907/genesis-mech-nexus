import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { FooterBanner } from "@/components/site/FooterBanner";
import { useState } from "react";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Mech Symposium 2026" },
      { name: "description", content: "Meet the team behind Mech Symposium 2026." },
      { property: "og:title", content: "Our Team — Mech Symposium 2026" },
      { property: "og:description", content: "The minds behind the movement." },
    ],
  }),
  component: TeamPage,
});

const tabs = ["FACULTY COORDINATORS", "STUDENT COORDINATORS", "CORE TEAM"] as const;
const people = {
  "FACULTY COORDINATORS": [
    { n: "Dr. R. Karthikeyan", r: "HOD / Mechanical" },
    { n: "Mr. S. Pradeep", r: "Faculty Coordinator" },
    { n: "Mr. Esakkimuthu S", r: "Student Coordinator" },
    { n: "Mr. Aravind K", r: "Technical Head" },
  ],
  "STUDENT COORDINATORS": [
    { n: "R. Karthik", r: "Convener" },
    { n: "S. Keerthana", r: "Co-Convener" },
    { n: "M. Vishal", r: "Technical Head" },
    { n: "P. Harini", r: "Design Head" },
  ],
  "CORE TEAM": [
    { n: "T. Naveen", r: "Event Head" },
    { n: "K. Monisha", r: "Publicity Head" },
    { n: "A. Praveen", r: "Sponsorship Head" },
    { n: "V. Divya", r: "Hospitality Head" },
  ],
} as const;

function TeamPage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>(tabs[0]);
  return (
    <SiteLayout>
      <PageHeader eyebrow="HOME / TEAM" title="OUR TEAM" subtitle="THE MINDS BEHIND THE MOVEMENT" />
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-full text-[11px] font-bold tracking-[0.3em] transition-all ${
                tab === t ? "text-primary-foreground glow-orange" : "glass hover:bg-white/10 text-muted-foreground"
              }`}
              style={tab === t ? { background: "var(--gradient-orange)" } : undefined}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {people[tab].map((p) => (
            <div key={p.n} className="glass neon-border rounded-xl p-5 text-center hover:bg-primary/5 transition-all">
              <div className="mx-auto h-24 w-24 rounded-full grid place-items-center font-display text-2xl font-black text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>
                {p.n.split(" ").map((x) => x[0]).join("").slice(0, 2)}
              </div>
              <div className="mt-4 font-display tracking-wide">{p.n}</div>
              <div className="text-xs text-muted-foreground">{p.r}</div>
            </div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button className="rounded-full px-8 py-3 text-xs font-bold tracking-[0.3em] neon-border hover:bg-primary/10">
            VIEW ALL TEAM
          </button>
        </div>
      </section>
      <FooterBanner />
    </SiteLayout>
  );
}
