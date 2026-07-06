import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { FooterBanner } from "@/components/site/FooterBanner";
import robot from "@/assets/bg-robot.jpg";


export const Route = createFileRoute("/participants")({
  head: () => ({
    meta: [
      { title: "Participants — Mech Symposium 2026" },
      { name: "description", content: "Be part of something bigger — participants, colleges, events and workshops at Mech Symposium 2026." },
      { property: "og:title", content: "Participants — Mech Symposium 2026" },
      { property: "og:url", content: "/participants" },
    ],
    links: [{ rel: "canonical", href: "/participants" }],
  }),
  component: ParticipantsPage,
});

const stats = [
  { v: "1200+", l: "PARTICIPANTS" },
  { v: "300+", l: "COLLEGES" },
  { v: "25+", l: "EVENTS" },
  { v: "50+", l: "WORKSHOPS" },
];

function ParticipantsPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="HOME / PARTICIPANTS" title="PARTICIPANTS" subtitle="BE PART OF SOMETHING BIGGER" />
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.l} className="glass neon-border rounded-2xl p-6 text-center">
              <div className="font-display text-4xl md:text-5xl font-black text-gradient-neon">{s.v}</div>
              <div className="mt-2 text-[11px] tracking-[0.3em] text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
        <div className="mt-12 grid md:grid-cols-2 gap-6 items-center">
          <img src={robot} alt="" className="rounded-2xl border border-primary/30" loading="lazy" />
          <div className="space-y-4 text-muted-foreground">
            <h3 className="font-display text-2xl text-foreground">Why participate?</h3>
            <p>Compete against the best. Network with industry leaders. Learn from experts. Walk away with certificates, prizes, and a story worth telling.</p>
            <ul className="space-y-2">
              {["National-level recognition","Certificates for all","Cash prizes worth ₹5,00,000","Industry mentorship"].map((x) => (
                <li key={x} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" /> {x}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <FooterBanner />
    </SiteLayout>
  );
}
