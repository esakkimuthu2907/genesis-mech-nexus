import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { FooterBanner } from "@/components/site/FooterBanner";
import { useState } from "react";
import gears from "@/assets/bg-gears.jpg";
import robot from "@/assets/bg-robot.jpg";
import turbine from "@/assets/bg-turbine.jpg";
import hero from "@/assets/hero-engine.jpg";
import { X } from "lucide-react";

export const Route = createFileRoute("/gallery")({
  head: () => ({
    meta: [
      { title: "Gallery — Mech Symposium 2026" },
      { name: "description", content: "Moments of innovation — photos from Mech Symposium." },
      { property: "og:title", content: "Gallery — Mech Symposium 2026" },
      { property: "og:description", content: "A visual journey through past editions." },
    ],
  }),
  component: GalleryPage,
});

const cats = ["HIGHLIGHTS", "EVENTS", "WORKSHOPS", "CAMPUS"] as const;
const items = [
  { c: "HIGHLIGHTS", img: turbine }, { c: "EVENTS", img: robot }, { c: "WORKSHOPS", img: gears },
  { c: "HIGHLIGHTS", img: hero }, { c: "CAMPUS", img: turbine }, { c: "EVENTS", img: robot },
  { c: "WORKSHOPS", img: gears }, { c: "CAMPUS", img: hero }, { c: "HIGHLIGHTS", img: turbine },
];

function GalleryPage() {
  const [cat, setCat] = useState<(typeof cats)[number]>("HIGHLIGHTS");
  const [lightbox, setLightbox] = useState<string | null>(null);
  const filtered = items.filter((i) => i.c === cat);

  return (
    <SiteLayout>
      <PageHeader eyebrow="HOME / GALLERY" title="GALLERY" subtitle="MOMENTS OF INNOVATION" />
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {cats.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-5 py-2 rounded-full text-[11px] font-bold tracking-[0.3em] transition-all ${
                cat === c ? "text-primary-foreground glow-orange" : "glass hover:bg-white/10 text-muted-foreground"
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
              className="group relative overflow-hidden rounded-xl glass neon-border"
            >
              <img src={it.img} alt="" className="h-56 w-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </button>
          ))}
        </div>
        <div className="mt-12 text-center">
          <button className="rounded-full px-8 py-3 text-xs font-bold tracking-[0.3em] text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>
            VIEW ALL PHOTOS
          </button>
        </div>
      </section>

      {lightbox && (
        <div className="fixed inset-0 z-50 bg-black/90 grid place-items-center p-6" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 glass rounded-full p-2"><X className="h-5 w-5" /></button>
          <img src={lightbox} alt="" className="max-h-[90vh] max-w-full rounded-xl" />
        </div>
      )}

      <FooterBanner />
    </SiteLayout>
  );
}
