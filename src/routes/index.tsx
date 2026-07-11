import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import {
  ArrowRight, Cog, ChevronDown, FileText, Users2, Presentation,
  Wrench, Cpu, Bell, Radio,
} from "lucide-react";
import { SiteLayout } from "@/components/site/Layout";
import { Countdown } from "@/components/site/Countdown";
import { FooterBanner } from "@/components/site/FooterBanner";
import { SplashScreen } from "@/components/site/SplashScreen";
import hero from "@/assets/hero-engine.jpg";
import gears from "@/assets/bg-gears.jpg";
import robot from "@/assets/bg-robot.jpg";
import turbine from "@/assets/bg-turbine.jpg";


export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Mech Symposium 2026 — National Mechanical Engineering Symposium" },
      { name: "description", content: "Innovate. Design. Inspire. Shaping the future through engineering excellence — 29 August 2026." },
      { property: "og:title", content: "Mech Symposium 2026" },
      { property: "og:description", content: "National Level Mechanical Engineering Symposium." },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
  component: Home,
});

const highlights = [
  { i: Wrench, l: "TECHNICAL EVENTS" },
  { i: Users2, l: "WORKSHOPS" },
  { i: Presentation, l: "EXPERT TALKS" },
  { i: FileText, l: "PAPER PRESENTATION" },
  { i: Cpu, l: "PROJECT EXPO" },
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
  const [showSplash, setShowSplash] = useState(false);
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!sessionStorage.getItem("mech-splash-seen")) {
      setShowSplash(true);
    }
  }, []);
  useEffect(() => {
    if (!showSplash) return;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, [showSplash]);


  return (
    <>
      {showSplash && (
        <SplashScreen
          onDone={() => {
            sessionStorage.setItem("mech-splash-seen", "1");
            setShowSplash(false);
          }}
        />
      )}
    <SiteLayout>
      {/* HERO */}
      <section className="relative min-h-screen overflow-hidden">
        <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
        <img
          src={hero}
          alt=""
          className="pointer-events-none absolute right-[-10%] top-[8%] w-[70%] max-w-[900px] opacity-90 select-none"
          width={1920}
          height={1280}
        />
        <div className="pointer-events-none absolute left-[-100px] bottom-[-100px] h-[380px] w-[380px] rounded-full border border-primary/30 animate-spin-slow" />
        <div className="pointer-events-none absolute left-[40px] bottom-[40px] h-[200px] w-[200px] rounded-full border border-accent/30 animate-spin-slower" />
        {[...Array(24)].map((_, i) => (
          <span
            key={i}
            className="absolute h-1 w-1 rounded-full animate-pulse-glow"
            style={{
              left: `${(i * 53) % 100}%`,
              top: `${(i * 37) % 100}%`,
              animationDelay: `${(i % 5) * 0.4}s`,
              background: i % 3 === 0 ? "var(--accent)" : "var(--primary)",
              boxShadow: `0 0 12px ${i % 3 === 0 ? "var(--accent)" : "var(--primary)"}`,
            }}
          />
        ))}

        {/* Live updates vertical badge */}
        <div className="hidden md:flex fixed right-0 top-1/2 -translate-y-1/2 z-20">
          <div className="glass neon-border rounded-l-lg px-2 py-6 text-[10px] tracking-[0.35em] [writing-mode:vertical-rl] rotate-180 flex items-center gap-2">
            <Radio className="h-3 w-3 text-primary animate-pulse" />
            LIVE UPDATES
          </div>
        </div>

        <div className="relative max-w-7xl mx-auto px-6 pt-24 pb-16 lg:pt-28">
          <div className="text-center max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-1.5 text-[10px] tracking-[0.4em] text-muted-foreground"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-primary shadow-[0_0_10px_var(--primary)]" />
              VELAMMAL ENGINEERING COLLEGE · DEPT. OF MECHANICAL ENGINEERING
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
              className="mt-6 font-display font-black text-5xl md:text-7xl lg:text-8xl leading-[0.95]"
            >
              MECHANICAL<br />
              <span className="text-gradient-neon">ENGINEERING</span>
            </motion.h1>
            <div className="mt-3 font-display text-2xl md:text-3xl tracking-[0.35em] text-foreground/90">
              SYMPOSIUM 2026
            </div>

            <p className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto">
              INNOVATE. DESIGN. INSPIRE.<br />
              <span className="text-sm">Shaping the future through engineering excellence.</span>
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/register"
                className="group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-widest text-primary-foreground glow-orange"
                style={{ background: "var(--gradient-orange)" }}
              >
                REGISTER NOW <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/events"
                className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-widest glass neon-border hover:bg-primary/10"
              >
                EXPLORE MORE
              </Link>
            </div>
          </div>

          {/* Info strip: Countdown / Highlights / Announcement */}
          <div className="mt-14 grid lg:grid-cols-3 gap-4">
            <div className="glass neon-border rounded-2xl p-5">
              <div className="text-[10px] tracking-[0.35em] text-primary mb-3">COUNTDOWN</div>
              <Countdown />
            </div>

            <div className="glass neon-border rounded-2xl p-5">
              <div className="text-[10px] tracking-[0.35em] text-accent mb-3">HIGHLIGHTS</div>
              <div className="grid grid-cols-5 gap-2">
                {highlights.map((h) => (
                  <div key={h.l} className="text-center">
                    <div className="mx-auto h-9 w-9 rounded-lg grid place-items-center bg-primary/10 text-primary">
                      <h.i className="h-4 w-4" />
                    </div>
                    <div className="mt-2 text-[9px] tracking-widest text-muted-foreground leading-tight">{h.l}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass neon-border rounded-2xl p-5 flex flex-col">
              <div className="flex items-center gap-2 text-[10px] tracking-[0.35em] text-accent mb-3">
                <Bell className="h-3 w-3" /> LATEST ANNOUNCEMENT
              </div>
              <p className="text-sm text-muted-foreground flex-1">
                Registrations are now open! Grab your early bird passes and be part of the innovation.
              </p>
              <Link
                to="/register"
                className="mt-3 inline-flex items-center justify-center gap-1 text-xs font-bold tracking-widest rounded-full py-2 text-primary-foreground glow-orange"
                style={{ background: "var(--gradient-orange)" }}
              >
                REGISTER NOW
              </Link>
            </div>
          </div>

          <div className="mt-12 flex justify-center text-muted-foreground">
            <ChevronDown className="h-6 w-6 animate-float" />
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-[11px] tracking-[0.4em] text-primary">ABOUT</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-black">
              MECH SYMPOSIUM <span className="text-gradient-neon">2026</span>
            </h2>
            <p className="mt-4 text-muted-foreground">
              The Department of Mechanical Engineering is dedicated to nurturing
              innovative minds and future leaders. Our symposium provides a
              platform for students, researchers and professionals to showcase
              ideas, exchange knowledge, and explore the latest advancements
              in mechanical engineering.
            </p>
            <Link
              to="/about"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold tracking-widest text-primary hover:gap-3 transition-all"
            >
              KNOW MORE <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 rounded-2xl blur-2xl opacity-40" style={{ background: "var(--gradient-neon)" }} />
            <img src={gears} alt="Engine" className="relative rounded-2xl border border-primary/40" loading="lazy" />
          </div>
        </div>
      </section>

      {/* EVENTS PREVIEW */}
      <section className="relative py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center">
            <div className="text-[11px] tracking-[0.4em] text-accent">EVENTS</div>
            <h2 className="mt-3 font-display text-4xl md:text-5xl font-black">
              EXPLORE. COMPETE. <span className="text-gradient-neon">EXCEL.</span>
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
                  <Link to="/events" className="mt-4 inline-flex items-center gap-1 text-xs font-bold tracking-widest text-primary">
                    VIEW DETAILS <ArrowRight className="h-3 w-3" />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Link to="/events" className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-bold tracking-widest neon-border hover:bg-primary/10">
              VIEW ALL EVENTS <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-24 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-6xl font-black">
            READY TO <span className="text-gradient-neon">ENGINEER</span> THE FUTURE?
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

      <FooterBanner />
    </SiteLayout>
    </>
  );
}

export { FooterBanner as SiteFooter } from "@/components/site/FooterBanner";

