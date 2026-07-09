import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFooter } from "./index";
import { useState } from "react";
import { CheckCircle2 } from "lucide-react";

export const Route = createFileRoute("/register")({
  head: () => ({
    meta: [
      { title: "Register — Mechnovate 2026" },
      { name: "description", content: "Register for Mechnovate 2026 — the National Level Mechanical Engineering Symposium." },
      { property: "og:title", content: "Register — Mechnovate 2026" },
      { property: "og:description", content: "Secure your spot at the symposium." },
    ],
  }),
  component: RegisterPage,
});

function RegisterPage() {
  const [done, setDone] = useState(false);
  return (
    <SiteLayout>
      <PageHeader eyebrow="JOIN US" title="REGISTER NOW" subtitle="Multi-step registration — takes less than 2 minutes." />
      <section className="max-w-3xl mx-auto px-6 pb-16">
        <div className="grid md:grid-cols-3 gap-4 mb-8">
          {[
            { l: "Participant", p: "₹300" },
            { l: "Team (Max 3)", p: "₹750" },
            { l: "Add-on Member", p: "₹200" },
          ].map((x) => (
            <div key={x.l} className="glass rounded-xl p-4 text-center">
              <div className="text-xs tracking-widest text-muted-foreground">{x.l}</div>
              <div className="mt-1 font-display text-2xl text-gradient-orange">{x.p}</div>
            </div>
          ))}
        </div>
        {done ? (
          <div className="glass neon-border rounded-2xl p-10 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-neon-green" />
            <h3 className="mt-4 font-display text-2xl">Registration received!</h3>
            <p className="mt-2 text-muted-foreground">Check your email for your QR pass.</p>
          </div>
        ) : (
          <form
            onSubmit={(e) => { e.preventDefault(); setDone(true); }}
            className="glass rounded-2xl p-6 md:p-8 space-y-5"
          >
            <div className="grid md:grid-cols-2 gap-4">
              <Field label="Full Name" />
              <Field label="Email Address" type="email" />
              <Field label="Phone Number" />
              <Field label="College Name" />
              <Field label="Department" />
              <Field label="Year" />
            </div>
            <div>
              <label className="text-xs tracking-widest text-muted-foreground">Event</label>
              <select className="mt-1 w-full glass rounded-lg px-4 py-3 bg-transparent">
                {["Paper Presentation", "CAD Modelling", "Robo Challenge", "Hackathon", "Quiz"].map((o) => <option key={o} className="bg-background">{o}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs tracking-widest text-muted-foreground">Team Members (optional)</label>
              <textarea rows={3} className="mt-1 w-full glass rounded-lg px-4 py-3 bg-transparent" />
            </div>
            <button type="submit" className="w-full rounded-full py-3 font-bold tracking-widest text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>
              SUBMIT REGISTRATION
            </button>
            <p className="text-center text-xs text-muted-foreground">Spot registrations also available at the venue.</p>
          </form>
        )}
      </section>
      <SiteFooter />
    </SiteLayout>
  );
}

function Field({ label, type = "text" }: { label: string; type?: string }) {
  return (
    <div>
      <label className="text-xs tracking-widest text-muted-foreground">{label}</label>
      <input required type={type} className="mt-1 w-full glass rounded-lg px-4 py-3 bg-transparent focus:outline-none focus:neon-border" />
    </div>
  );
}
