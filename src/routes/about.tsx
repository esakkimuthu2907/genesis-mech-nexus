import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFooter } from "./index";
import robot from "@/assets/bg-robot.jpg";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About — Mechnovate 2026" },
      { name: "description", content: "Learn about the National Level Mechanical Engineering Symposium — Mechnovate 2026." },
      { property: "og:title", content: "About Mechnovate 2026" },
      { property: "og:description", content: "About the department, the symposium, and the mission." },
    ],
  }),
  component: About,
});

function About() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="ABOUT US" title="ABOUT MECHNOVATE" subtitle="A national platform for the next wave of mechanical engineers." />
      <section className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-2 gap-10 items-center">
        <img src={robot} alt="Robot" className="rounded-2xl border border-border" loading="lazy" />
        <div className="space-y-4 text-muted-foreground">
          <p>The Department of Mechanical Engineering is dedicated to imparting quality education and fostering innovation. Mechnovate 2026 brings together students from across the country to share knowledge, compete, and celebrate the spirit of engineering.</p>
          <ul className="space-y-2">
            {["Experienced Faculty","State-of-the-art Infrastructure","Industry Collaborations","Holistic Development"].map((x) => (
              <li key={x} className="flex items-center gap-3"><span className="h-2 w-2 rounded-full bg-neon-orange shadow-[0_0_10px_var(--neon-orange)]" /> {x}</li>
            ))}
          </ul>
        </div>
      </section>
      <SiteFooter />
    </SiteLayout>
  );
}
