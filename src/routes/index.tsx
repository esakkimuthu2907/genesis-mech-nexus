import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { ArrowRight, Cog, Cpu, Rocket, Wrench, Zap, Trophy, ChevronDown } from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Countdown } from "@/components/site/Countdown";
import hero from "@/assets/hero-engine.jpg";
import gears from "@/assets/bg-gears.jpg";
import robot from "@/assets/bg-robot.jpg";
import turbine from "@/assets/bg-turbine.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mechnovate 2026 — National Mechanical Engineering Symposium" },
      { name: "description", content: "Innovate. Engineer. Inspire. A national-level mechanical engineering symposium — 29 & 30 August 2026." },
      { property: "og:title", content: "Mechnovate 2026 — Innovate. Engineer. Inspire." },
      { property: "og:description", content: "Two days of workshops, robotics, CAD, hackathons and paper presentations." },
      { property: "og:type", content: "website" },
    ],
  }),
  component: Home,
});

const highlights = [
  { icon: Trophy, label: "10+", sub: "TECHNICAL EVENTS" },
  { icon: Cpu, label: "25+", sub: "GUEST SPEAKERS" },
  { icon: Rocket, label: "1000+", sub: "PARTICIPANTS" },
  { icon: Wrench, label: "50+", sub: "COLLEGES" },
];

const whyItems = [
  { icon: Zap, t: "LEARN", d: "Gain knowledge from industry experts" },
  { icon: Trophy, t: "COMPETE", d: "Showcase your skills in challenging events" },
  { icon: Cpu, t: "NETWORK", d: "Connect with peers and professionals" },
  { icon: Rocket, t: "INNOVATE", d: "Build innovative solutions" },
  { icon: Cog, t: "WIN", d: "Exciting prizes and opportunities" },
];

const events = [
  { t: "Paper Presentation", d: "Present your innovative ideas", img: turbine },
  { t: "CAD Modelling", d: "Design the future with CAD", img: gears },
  { t: "Robo Challenge", d: "Where robots meet intelligence", img: robot },
  { t: "Concept Design", d: "Ideas that inspire", img: turbine },
  { t: "Quiz Competition", d: "Test your knowledge", img: gears },
  { t: "Hackathon", d: "Build in 24 hours", img: robot },
];

function Home() {
  return (
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden bg-blueprint">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <img
          src={hero}
          alt=""
          className="pointer-events-none absolute right-[-10%] top-[8%] w-[70%] max-w-[900px] opacity-90 select-none"
          width={1920}
          height={1280}
        />
        {/* Floating rings */}
        <div className="pointer-events-none absolute left-[-100px] bottom-[-100px] h-[380px] w-[380px] rounded-full border border-neon-orange/30 animate-spin-slow" />
        <div className="pointer-events-none absolute left-[40px] bottom-[40px] h-[200px] w-[200px] rounded-full border border-neon-blue/30 animate-spin-slower" />
        {/* Sparks */}
        {[...Array(20)].map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-neon-orange animate-pulse-glow"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 5) * 0.4}s`,
              boxShadow: "0 0 10px var(--neon-orange)",
            }}
          />
        ))}

        <div className="relative max-w-7xl mx-auto px-6 pt-28 pb-24 lg:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <div className="text-[11px] tracking-[0.5em] text-muted-foreground">
              DEPARTMENT OF MECHANICAL ENGINEERING PRESENTS
            </div>
            <h1 className="mt-4 font-display font-black text-6xl md:text-8xl leading-[0.95]">
              INNOVATE<br />
              <span className="text-gradient-orange">ENGINEER</span><br />
              <span className="text-foreground/80">INSPIRE</span>
            </h1>
            <p className="mt-5 text-lg text-muted-foreground max-w-lg">
              A National Level Technical Symposium — two days of engineering,
              robotics, design & discovery.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 glass rounded-full px-4 py-2 text-sm">
              <Cog className="h-4 w-4 text-neon-orange animate-spin-slow" />
              <span className="tracking-widest">29 & 30 AUGUST 2026</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-widest text-primary-foreground glow-orange"
                style={{ background: "var(--gradient-orange)" }}
              >
                REGISTER NOW <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-widest glass hover:bg-white/10"
              >
                EXPLORE EVENTS
              </Link>
            </div>
          </motion.div>

          <div className="mt-16">
            <div className="text-center text-[11px] tracking-[0.4em] text-muted-foreground mb-4">
              THE COUNTDOWN BEGINS
            </div>
            <Countdown />
          </div>

          <div className="mt-20 flex justify-center text-muted-foreground">
            <ChevronDown className="h-6 w-6 animate-float" />
          </div>
        </div>
      </section>

      {/* WHY */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <div className="text-[11px] tracking-[0.4em] text-neon-blue">WHY MECHNOVATE?</div>
          <h2 className="mt-3 font-display text-4xl md:text-5xl font-black">
            Built for the <span className="text-gradient-orange">next generation</span> of engineers
          </h2>

          <div className="mt-12 grid grid-cols-2 md:grid-cols-5 gap-4">
            {whyItems.map((it, i) => (
              <motion.div
                key={it.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass rounded-xl p-5 hover:neon-border transition-all group"
              >
                <div className="mx-auto h-12 w-12 rounded-lg grid place-items-center bg-primary/10 text-neon-orange group-hover:scale-110 transition-transform">
                  <it.icon className="h-6 w-6" />
                </div>
                <div className="mt-3 font-display tracking-widest text-neon-orange">{it.t}</div>
                <div className="mt-1 text-xs text-muted-foreground">{it.d}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[11px] tracking-[0.4em] text-neon-orange">ABOUT</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-black">
              MECHNOVATE <span className="text-gradient-orange">2026</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              Mechnovate 2026 is a National Level Technical Symposium organized by
              the Department of Mechanical Engineering — a platform for budding
              engineers to showcase their talents, exchange ideas, and explore
              innovations shaping the future of technology.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold tracking-widest text-neon-orange hover:gap-3 transition-all"
            >
              KNOW MORE <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl blur-2xl opacity-40" style={{ background: "var(--gradient-orange)" }} />
            <img src={gears} alt="Engine" className="relative rounded-2xl border border-border" loading="lazy" />
          </div>
        </div>
      </section>

      {/* EVENTS PREVIEW */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="text-[11px] tracking-[0.4em] text-neon-blue">EVENTS</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-black">
              UNLEASH YOUR <span className="text-gradient-orange">POTENTIAL</span>
            </h2>
          </div>
          <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {events.map((e, i) => (
              <motion.div
                key={e.t}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="group glass rounded-xl overflow-hidden hover:neon-border transition-all"
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={e.img} alt={e.t} className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-700" loading="lazy" />
                  <div className="absolute inset-0 bg-gradient-to-t from-background to-transparent" />
                </div>
                <div className="p-5">
                  <div className="font-display text-lg tracking-wide">{e.t}</div>
                  <div className="mt-1 text-sm text-muted-foreground">{e.d}</div>
                  <Link to="/events" className="mt-4 inline-flex items-center gap-1 text-xs font-bold tracking-widest text-neon-orange">
                    VIEW DETAILS <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto glass neon-border rounded-2xl p-8 md:p-12">
          <div className="text-center">
            <div className="text-[11px] tracking-[0.4em] text-neon-pink">OUR JOURNEY</div>
            <h2 className="mt-3 font-display text-3xl md:text-4xl font-black">Milestones & impact</h2>
          </div>
          <div className="mt-10 grid grid-cols-2 md:grid-cols-4 gap-6">
            {highlights.map((h) => (
              <div key={h.sub} className="text-center">
                <div className="mx-auto h-14 w-14 rounded-xl grid place-items-center bg-primary/10 text-neon-orange">
                  <h.icon className="h-7 w-7" />
                </div>
                <div className="mt-4 font-display text-4xl font-black text-gradient-orange">{h.label}</div>
                <div className="mt-1 text-[11px] tracking-[0.3em] text-muted-foreground">{h.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-black">
            READY TO <span className="text-gradient-orange">ENGINEER</span> THE FUTURE?
          </h2>
          <p className="mt-4 text-muted-foreground">Register today. Limited seats.</p>
          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-full px-8 py-4 font-bold tracking-widest text-primary-foreground glow-orange"
            style={{ background: "var(--gradient-orange)" }}
          >
            REGISTER NOW <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <SiteFooter />
    </SiteLayout>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-10 border-t border-border/40 px-6 py-10 text-sm text-muted-foreground">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-4">
        <div>© 2026 Mechnovate. All Rights Reserved.</div>
        <div className="tracking-widest">Dept. of Mechanical Engineering</div>
      </div>
    </footer>
  );
}
