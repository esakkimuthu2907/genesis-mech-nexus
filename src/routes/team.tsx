import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFooter } from "./index";
import { Instagram, Linkedin, Youtube } from "lucide-react";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Mechnovate 2026" },
      { name: "description", content: "Meet the student team behind Mechnovate 2026." },
      { property: "og:title", content: "Team — Mechnovate 2026" },
      { property: "og:description", content: "The organizers and coordinators." },
    ],
  }),
  component: TeamPage,
});

const team = [
  { n: "R. Karthik", r: "Convener" },
  { n: "S. Keerthana", r: "Co-Convener" },
  { n: "M. Vishal", r: "Technical Head" },
  { n: "P. Harini", r: "Design Head" },
  { n: "T. Naveen", r: "Event Head" },
  { n: "K. Monisha", r: "Publicity Head" },
  { n: "A. Praveen", r: "Sponsorship Head" },
  { n: "V. Divya", r: "Hospitality Head" },
];

function TeamPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="THE CREW" title="OUR TEAM" subtitle="The people building Mechnovate 2026." />
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
          {team.map((p) => (
            <div key={p.n} className="glass rounded-xl p-5 text-center hover:neon-border transition-all">
              <div className="mx-auto h-24 w-24 rounded-full grid place-items-center font-display text-3xl font-black text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>
                {p.n.split(" ").map((x) => x[0]).join("")}
              </div>
              <div className="mt-4 font-display tracking-wide">{p.n}</div>
              <div className="text-xs text-muted-foreground">{p.r}</div>
              <div className="mt-3 flex justify-center gap-2 text-muted-foreground">
                <Linkedin className="h-4 w-4 hover:text-neon-blue" />
                <Instagram className="h-4 w-4 hover:text-neon-pink" />
                <Youtube className="h-4 w-4 hover:text-neon-red" />
              </div>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </SiteLayout>
  );
}
