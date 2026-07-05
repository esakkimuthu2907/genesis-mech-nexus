import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFooter } from "./index";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors — Mech Symposium 2026" },
      { name: "description", content: "Our proud sponsors and partners powering Mech Symposium 2026." },
      { property: "og:title", content: "Sponsors — Mech Symposium 2026" },
      { property: "og:url", content: "/sponsors" },
    ],
    links: [{ rel: "canonical", href: "/sponsors" }],
  }),
  component: SponsorsPage,
});

const tiers = [
  { tier: "TITLE SPONSOR", size: "text-3xl", items: [{ n: "SIEMENS", t: "Ingenuity for life" }] },
  { tier: "PLATINUM SPONSORS", size: "text-2xl", items: [{ n: "AUTODESK" }, { n: "TATA TECHNOLOGIES" }] },
  { tier: "SILVER SPONSORS", size: "text-xl", items: [{ n: "ANSYS" }, { n: "ALTAIR" }, { n: "AWS" }] },
  { tier: "BRONZE SPONSORS", size: "text-lg", items: [{ n: "MATHWORKS" }, { n: "ROUTE 66" }, { n: "SANDVIK" }] },
];

function SponsorsPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="THANK YOU FOR SUPPORTING INNOVATION" title="OUR SPONSORS" subtitle="Global engineering leaders powering the future with us." />
      <section className="max-w-4xl mx-auto px-6 pb-16 space-y-8">
        {tiers.map((t) => (
          <div key={t.tier}>
            <div className="text-center text-[11px] tracking-[0.4em] text-accent mb-4">{t.tier}</div>
            <div className={`grid gap-4 ${t.items.length === 1 ? "grid-cols-1" : t.items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
              {t.items.map((it) => (
                <div key={it.n} className="glass neon-border rounded-2xl p-8 grid place-items-center text-center hover:bg-primary/5 transition-all">
                  <div className={`font-display tracking-widest text-foreground ${t.size}`}>{it.n}</div>
                  {"t" in it && it.t && <div className="mt-2 text-xs italic text-muted-foreground">{it.t}</div>}
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="mt-16 glass neon-border rounded-2xl p-8 text-center">
          <h3 className="font-display text-2xl">Become a sponsor</h3>
          <p className="mt-2 text-muted-foreground">Reach 1000+ engineering students & industry professionals.</p>
          <a href="mailto:sponsors@mechsymposium.in" className="mt-4 inline-block rounded-full px-6 py-3 font-bold tracking-widest text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>PARTNER WITH US</a>
        </div>
      </section>
      <SiteFooter />
    </SiteLayout>
  );
}
