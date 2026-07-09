import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFooter } from "./index";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors — Mechnovate 2026" },
      { name: "description", content: "Our proud sponsors — Autodesk, Ansys, Siemens, SolidWorks, MathWorks, Festo." },
      { property: "og:title", content: "Sponsors — Mechnovate 2026" },
      { property: "og:description", content: "Industry partners powering Mechnovate 2026." },
    ],
  }),
  component: SponsorsPage,
});

const sponsors = ["AUTODESK", "ANSYS", "SIEMENS", "SOLIDWORKS", "MATHWORKS", "FESTO", "BOSCH", "TATA"];

function SponsorsPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="PARTNERSHIPS" title="OUR PROUD SPONSORS" subtitle="Global engineering leaders powering the future with us." />
      <section className="max-w-5xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {sponsors.map((s) => (
            <div key={s} className="glass rounded-xl h-28 grid place-items-center hover:neon-border transition-all">
              <div className="font-display text-lg tracking-widest text-muted-foreground hover:text-neon-orange transition-colors">{s}</div>
            </div>
          ))}
        </div>
        <div className="mt-16 glass neon-border rounded-2xl p-8 text-center">
          <h3 className="font-display text-2xl">Become a sponsor</h3>
          <p className="mt-2 text-muted-foreground">Reach 1000+ engineering students & industry professionals.</p>
          <a href="mailto:sponsors@mechnovate.in" className="mt-4 inline-block rounded-full px-6 py-3 font-bold tracking-widest text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>PARTNER WITH US</a>
        </div>
      </section>
      <SiteFooter />
    </SiteLayout>
  );
}
