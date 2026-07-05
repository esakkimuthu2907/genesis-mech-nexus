import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFooter } from "./index";
import { useState } from "react";
import gears from "@/assets/bg-gears.jpg";
import robot from "@/assets/bg-robot.jpg";
import turbine from "@/assets/bg-turbine.jpg";
import hero from "@/assets/hero-engine.jpg";
import { X } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Mechnovate 2026" },
      { name: "description", content: "Photos and highlights from Mechnovate — workshops, events and behind the scenes." },
      { property: "og:title", content: "Gallery — Mechnovate 2026" },
      { property: "og:description", content: "A visual journey through past editions." },
    ],
  }),
  component: GalleryPage,
});

const cats = ["ALL", "EVENTS", "WORKSHOPS", "MEMORIES"] as const;
const items = [
  { c: "EVENTS", img: turbine }, { c: "WORKSHOPS", img: robot },
  { c: "MEMORIES", img: gears }, { c: "EVENTS", img: hero },
  { c: "WORKSHOPS", img: turbine }, { c: "MEMORIES", img: robot },
  { c: "EVENTS", img: gears }, { c: "MEMORIES", img: hero },
  { c: "WORKSHOPS", img: turbine },
];

function GalleryPage() {
  const [cat, setCat] = useState<(typeof cats)[number]>("ALL");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const filtered = cat === "ALL" ? items : items.filter((i) => i.c === cat);

  return (
    <SiteLayout>
      <PageHeader eyebrow="GALLERY" title="MOMENTS THAT MATTER" subtitle="Highlights from past editions." />
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-full text-xs font-bold tracking-widest transition-all ${
                cat === c ? "text-primary-foreground glow-orange" : "glass hover:bg-white/10"
              }`}
              style={cat === c ? { background: "var(--gradient-orange)" } : undefined}
            >
              {c}
            </button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((it, i) => (
            <button
              key={i}
              onClick={() => setLightbox(it.img)}
              className="group relative overflow-hidden rounded-xl glass"
            >
              <img src={it.img} alt="" className="h-56 w-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="absolute bottom-3 left-3 text-[10px] tracking-[0.3em] glass px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">{it.c}</span>
            </button>
          ))}
        </div>
      </section>

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 grid place-items-center p-6" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 glass rounded-full p-2"><X className="h-5 w-5" /></button>
          <img src={lightbox} alt="" className="max-h-[90vh] max-w-full rounded-xl" />
        </div>
      )}

      <SiteFooter />
    </SiteLayout>
  );
}
