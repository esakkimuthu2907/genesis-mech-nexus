import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { FooterBanner } from "@/components/site/FooterBanner";
import { MediaBackdrop } from "@/components/site/MediaBackdrop";
import { ArrowRight } from "lucide-react";
import robot from "@/assets/bg-robot.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Mech Symposium 2026" },
      { name: "description", content: "About the National Level Mechanical Engineering Symposium — Mech Symposium 2026." },
      { property: "og:title", content: "About Mech Symposium 2026" },
      { property: "og:description", content: "About the department, the symposium, and the mission." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="HOME / ABOUT" title="ABOUT US" />
      <section className="relative max-w-5xl mx-auto px-6 pb-16 pt-10 grid md:grid-cols-2 gap-10 items-center">
        <MediaBackdrop variant="image" />
        <img src={robot} alt="Robot" className="rounded-2xl border border-primary/40 glow-pink" loading="lazy" />
        <div className="space-y-4 text-muted-foreground">
          <p>The Department of Mechanical Engineering is dedicated to nurturing innovative minds and future leaders. Our symposium provides a platform for students, researchers, and professionals to showcase ideas, exchange knowledge, and explore the latest advancements in mechanical engineering.</p>
          <ul className="space-y-2">
            {["Experienced Faculty","State-of-the-art Infrastructure","Industry Collaborations","Holistic Development"].map((x) => (
              <li key={x} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-neon-orange shadow-[0_0_10px_var(--neon-orange)]" /> {x}</li>
            ))}
          </ul>
          <button className="mt-4 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-bold tracking-[0.3em] text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>
            KNOW MORE <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </section>
      <FooterBanner />
    </SiteLayout>
  );
}

