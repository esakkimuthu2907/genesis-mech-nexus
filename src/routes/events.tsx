import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFooter } from "./index";
import { motion } from "framer-motion";
import gears from "@/assets/bg-gears.jpg";
import robot from "@/assets/bg-robot.jpg";
import turbine from "@/assets/bg-turbine.jpg";
import { ArrowRight } from "lucide-react";

export const Route = createFileRoute("/events")({
  head: () => ({
    meta: [
      { title: "Events — Mechnovate 2026" },
      { name: "description", content: "Explore Mechnovate 2026 events: paper presentation, robotics, CAD, hackathon, quiz and more." },
      { property: "og:title", content: "Events — Mechnovate 2026" },
      { property: "og:description", content: "10+ technical & non-technical events with cash prizes." },
    ],
  }),
  component: EventsPage,
});

const events = [
  { t: "Paper Presentation", d: "Present research & novel ideas", img: turbine, tag: "TECH" },
  { t: "CAD Modelling", d: "Design mechanical systems in real-time", img: gears, tag: "DESIGN" },
  { t: "Robo Challenge", d: "Robotics arena — build, battle, win", img: robot, tag: "ROBOTICS" },
  { t: "Project Expo", d: "Showcase your final year projects", img: gears, tag: "EXPO" },
  { t: "Technical Quiz", d: "Rapid-fire on all things mechanical", img: turbine, tag: "QUIZ" },
  { t: "Hackathon", d: "24 hours of pure engineering caffeine", img: robot, tag: "HACK" },
  { t: "RC Car Race", d: "Speed meets steering precision", img: gears, tag: "MOTORSPORT" },
  { t: "Line Follower", d: "Autonomous robotic navigation", img: robot, tag: "ROBOTICS" },
  { t: "Idea Pitch", d: "Startup ideas judged by industry", img: turbine, tag: "STARTUP" },
];

function EventsPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="EVENTS" title="UNLEASH YOUR POTENTIAL" subtitle="A curated slate of technical, design and innovation challenges." />
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {events.map((e, i) => (
            <motion.div
              key={e.t}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.04 }}
              className="group glass rounded-xl overflow-hidden hover:neon-border transition-all"
            >
              <div className="relative h-44 overflow-hidden">
                <img src={e.img} alt={e.t} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/30 to-transparent" />
                <span className="absolute top-3 left-3 text-[10px] tracking-[0.3em] glass px-2 py-1 rounded">{e.tag}</span>
              </div>
              <div className="p-5">
                <div className="font-display text-lg tracking-wide">{e.t}</div>
                <div className="mt-1 text-sm text-muted-foreground">{e.d}</div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-muted-foreground">Team 2–4 · ₹300</span>
                  <button className="inline-flex items-center gap-1 text-xs font-bold tracking-widest text-neon-orange">
                    REGISTER <ArrowRight className="h-3 w-3" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </SiteLayout>
  );
}
