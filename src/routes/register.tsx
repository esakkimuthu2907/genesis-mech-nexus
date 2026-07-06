import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { FooterBanner } from "@/components/site/FooterBanner";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register — Mech Symposium 2026" },
      { name: "description", content: "Secure your spot today — register for Mech Symposium 2026." },
      { property: "og:title", content: "Register — Mech Symposium 2026" },
      { property: "og:description", content: "Secure your spot at the symposium." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const [done, setDone] = useState(false);
  return (
    <SiteLayout>
      <PageHeader eyebrow="HOME / REGISTRATION" title="REGISTRATION" subtitle="SECURE YOUR SPOT TODAY!" />
      <section className="max-w-2xl mx-auto px-6 pb-16">
        {done ? (
          <div className="glass neon-border rounded-2xl p-10 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-neon-green" />
            <h3 className="mt-4 font-display text-2xl">Registration received!</h3>
            <p className="mt-2 text-muted-foreground">Check your email for your QR pass.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setDone(true); }}
            className="glass neon-border rounded-2xl p-6 md:p-8 space-y-4"
          >
            <input required placeholder="Full Name" className="w-full glass rounded-lg px-4 py-3 bg-transparent focus:outline-none focus:neon-border" />
            <input required type="email" placeholder="Email Address" className="w-full glass rounded-lg px-4 py-3 bg-transparent focus:outline-none focus:neon-border" />
            <input required placeholder="College / Institution" className="w-full glass rounded-lg px-4 py-3 bg-transparent focus:outline-none focus:neon-border" />
            <input required placeholder="Phone Number" className="w-full glass rounded-lg px-4 py-3 bg-transparent focus:outline-none focus:neon-border" />
            <select required className="w-full glass rounded-lg px-4 py-3 bg-transparent focus:outline-none focus:neon-border">
              <option className="bg-background" value="">Select Event</option>
              {["Paper Presentation", "CAD Modelling", "Robotics Challenge", "Hackathon", "Tech Quiz", "Project Expo"].map((o) => (
                <option key={o} className="bg-background">{o}</option>
              ))}
            </select>
            <button type="submit" className="w-full rounded-full py-3 font-bold tracking-[0.3em] text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>
              REGISTER NOW
            </button>
          </form>
        )}
      </section>
      <FooterBanner />
    </SiteLayout>
  );
}
