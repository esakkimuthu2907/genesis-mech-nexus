import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { FooterBanner } from "@/components/site/FooterBanner";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/sponsors")({
  head: () => ({
    meta: [
      { title: "Sponsors — Mech Symposium 2026" },
      { name: "description", content: "Our proud sponsors and partners powering Mech Symposium 2026." },
    ],
  }),
  component: SponsorsPage,
});

type Sponsor = { id: string; name: string; tier: string | null; logo_url: string | null; website: string | null };

const TIER_ORDER = ["TITLE SPONSOR", "PLATINUM SPONSORS", "GOLD SPONSORS", "SILVER SPONSORS", "BRONZE SPONSORS"];
const TIER_SIZE: Record<string, string> = {
  "TITLE SPONSOR": "text-3xl",
  "PLATINUM SPONSORS": "text-2xl",
  "GOLD SPONSORS": "text-2xl",
  "SILVER SPONSORS": "text-xl",
  "BRONZE SPONSORS": "text-lg",
};

function SponsorsPage() {
  const [rows, setRows] = useState<Sponsor[]>([]);
  useEffect(() => {
    supabase.from("sponsors").select("*").order("sort_order", { ascending: true }).then(({ data }) => setRows((data as Sponsor[]) ?? []));
  }, []);

  const tiers = useMemo(() => {
    const groups = new Map<string, Sponsor[]>();
    rows.forEach((r) => {
      const t = r.tier || "SPONSORS";
      if (!groups.has(t)) groups.set(t, []);
      groups.get(t)!.push(r);
    });
    const known = TIER_ORDER.filter((t) => groups.has(t));
    const extras = Array.from(groups.keys()).filter((t) => !TIER_ORDER.includes(t));
    return [...known, ...extras].map((t) => ({ tier: t, items: groups.get(t)! }));
  }, [rows]);

  return (
    <SiteLayout>
      <PageHeader eyebrow="HOME / SPONSORS" title="OUR SPONSORS" subtitle="THANK YOU FOR SUPPORTING INNOVATION" />
      <section className="max-w-4xl mx-auto px-6 pb-16 space-y-8">
        {tiers.length === 0 && (
          <div className="text-center text-muted-foreground text-sm py-16">No sponsors yet.</div>
        )}
        {tiers.map((t) => (
          <div key={t.tier}>
            <div className="text-center text-[11px] tracking-[0.4em] text-accent mb-4">{t.tier}</div>
            <div className={`grid gap-4 ${t.items.length === 1 ? "grid-cols-1" : t.items.length === 2 ? "sm:grid-cols-2" : "sm:grid-cols-3"}`}>
              {t.items.map((it) => (
                <a
                  key={it.id}
                  href={it.website ?? undefined}
                  target={it.website ? "_blank" : undefined}
                  rel="noreferrer"
                  className="glass neon-border rounded-2xl p-8 grid place-items-center text-center hover:bg-primary/5 transition-all"
                >
                  {it.logo_url ? (
                    <img src={it.logo_url} alt={it.name} className="max-h-16 object-contain" />
                  ) : (
                    <div className={`font-display tracking-widest text-foreground ${TIER_SIZE[t.tier] ?? "text-xl"}`}>{it.name}</div>
                  )}
                </a>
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
      <FooterBanner />
    </SiteLayout>
  );
}
