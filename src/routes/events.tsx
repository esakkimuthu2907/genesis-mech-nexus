import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { FooterBanner } from "@/components/site/FooterBanner";
import { MediaBackdrop } from "@/components/site/MediaBackdrop";
import { AnimatedPiston } from "@/components/site/AnimatedPiston";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { resolveImage } from "@/lib/image-resolver";
import { ArrowRight, Cog, Flame, Zap } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Mech Symposium 2026" },
      { name: "description", content: "Explore Mech Symposium 2026 events: paper presentation, robotics, CAD, hackathon, quiz and more." },
      { property: "og:title", content: "Events — Mech Symposium 2026" },
      { property: "og:description", content: "10+ technical & non-technical events with cash prizes." },
    ],
  }),
  component: EventsPage,
});

type EventRow = {
  id: string; title: string; description: string | null; category: string | null;
  image_url: string | null; fee: string | null; sort_order: number | null;
};

function EventsPage() {
  const [rows, setRows] = useState<EventRow[]>([]);
  const [cat, setCat] = useState<string>("ALL");

  useEffect(() => {
    supabase.from("events").select("*").order("sort_order", { ascending: true }).then(({ data }) => {
      setRows((data as EventRow[]) ?? []);
    });
  }, []);

  const cats = ["ALL", ...Array.from(new Set(rows.map((r) => r.category).filter(Boolean) as string[]))];
  const filtered = cat === "ALL" ? rows : rows.filter((e) => e.category === cat);

  return (
    <SiteLayout>
      <PageHeader eyebrow="HOME / EVENTS" title="EVENTS" subtitle="EXPLORE. COMPETE. EXCEL." />

      <section className="relative max-w-6xl mx-auto px-6 pb-14">
        <div className="relative grid md:grid-cols-[320px_1fr] gap-8 items-center glass neon-border rounded-2xl p-6 md:p-10 overflow-hidden">
          <MediaBackdrop variant="dual" />
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }} className="relative flex justify-center">
            <AnimatedPiston className="h-[280px] w-auto drop-glow-pink" />
            <motion.div className="absolute inset-0 pointer-events-none" animate={{ rotate: 360 }} transition={{ duration: 24, repeat: Infinity, ease: "linear" }}>
              <span className="absolute left-1/2 -top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-neon-orange shadow-[0_0_10px_var(--neon-orange)]" />
              <span className="absolute -left-2 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-neon-orange/70" />
              <span className="absolute right-0 top-1/2 h-2 w-2 -translate-y-1/2 rounded-full bg-neon-orange/70" />
            </motion.div>
          </motion.div>

          <div>
            <div className="text-[11px] tracking-[0.4em] text-neon-orange">FOUR-STROKE / EXPLODED VIEW</div>
            <h2 className="mt-2 font-display text-3xl md:text-4xl font-black"><span className="text-gradient-orange">ENGINEERED FOR IMPACT</span></h2>
            <p className="mt-3 text-sm md:text-base text-muted-foreground max-w-xl">
              From combustion cycles to robotic actuators — every event is a working machine. Watch the piston fire, the crank spin, the sparks ignite. Then build your own.
            </p>
            <div className="mt-6 grid grid-cols-3 gap-3">
              {[
                { i: Flame, l: "IGNITION", v: `${rows.length}+ Events` },
                { i: Cog, l: "TRANSMISSION", v: `${rows.filter((r) => r.category === "WORKSHOPS").length} Workshops` },
                { i: Zap, l: "OUTPUT", v: "₹1L Prizes" },
              ].map((s, i) => (
                <motion.div key={s.l} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 + i * 0.08 }} className="glass rounded-lg p-3 text-center">
                  <s.i className="mx-auto h-5 w-5 text-neon-orange" />
                  <div className="mt-2 text-[9px] tracking-[0.3em] text-muted-foreground">{s.l}</div>
                  <div className="text-sm font-display">{s.v}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {cats.map((c) => (
            <button key={c} onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-[11px] font-bold tracking-[0.25em] transition-all ${cat === c ? "text-primary-foreground glow-orange" : "glass hover:bg-white/10 text-muted-foreground"}`}
              style={cat === c ? { background: "var(--gradient-orange)" } : undefined}
            >{c}</button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center text-muted-foreground text-sm py-16">No events yet.</div>
        ) : (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((e, i) => (
              <motion.div key={e.id}
                initial={{ opacity: 0, y: 30, rotateX: -8 }}
                whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, type: "spring", stiffness: 120, damping: 14 }}
                className="group glass rounded-xl overflow-hidden hover:neon-border transition-all"
              >
                <div className="relative h-44 overflow-hidden">
                  <img src={resolveImage(e.image_url)} alt={e.title} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                  {e.category && <span className="absolute top-3 left-3 text-[10px] tracking-[0.3em] glass px-2 py-1 rounded">{e.category}</span>}
                  <Cog className="absolute bottom-3 right-3 h-8 w-8 text-neon-orange/80 drop-glow-pink animate-gear-cw-med opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-neon-orange to-transparent opacity-0 group-hover:opacity-100 group-hover:translate-y-44 transition-all duration-[1200ms]" />
                </div>
                <div className="p-5">
                  <div className="font-display text-lg tracking-wide uppercase">{e.title}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{e.description}</div>
                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{e.fee ?? "Free"}</span>
                    <button className="inline-flex items-center gap-1 text-xs font-bold tracking-widest text-neon-orange">
                      REGISTER <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </section>
      <FooterBanner />
    </SiteLayout>
  );
}
