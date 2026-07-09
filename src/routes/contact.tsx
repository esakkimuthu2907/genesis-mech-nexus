import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { SiteFooter } from "./index";
import { Mail, MapPin, Phone } from "lucide-react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — Mechnovate 2026" },
      { name: "description", content: "Reach out to the Mechnovate 2026 organizing team." },
      { property: "og:title", content: "Contact — Mechnovate 2026" },
      { property: "og:description", content: "Email, phone, address and a message form." },
    ],
  }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <SiteLayout>
      <PageHeader eyebrow="GET IN TOUCH" title="CONTACT US" subtitle="We're here to help — questions, sponsorships or partnerships." />
      <section className="max-w-5xl mx-auto px-6 pb-16 grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          {[
            { i: Mail, l: "mechnovate2026@gmail.com" },
            { i: Phone, l: "+91 12345 67890" },
            { i: MapPin, l: "Velammal Engineering College, Chennai, Tamil Nadu" },
          ].map(({ i: I, l }) => (
            <div key={l} className="glass rounded-xl p-4 flex items-center gap-4">
              <div className="h-11 w-11 rounded-lg grid place-items-center bg-primary/10 text-neon-orange shrink-0">
                <I className="h-5 w-5" />
              </div>
              <div className="min-w-0 break-words">{l}</div>
            </div>
          ))}
        </div>
        <form onSubmit={(e) => e.preventDefault()} className="glass rounded-2xl p-6 space-y-4">
          <input placeholder="Your Name" className="w-full glass rounded-lg px-4 py-3 bg-transparent" />
          <input placeholder="Your Email" className="w-full glass rounded-lg px-4 py-3 bg-transparent" />
          <input placeholder="Subject" className="w-full glass rounded-lg px-4 py-3 bg-transparent" />
          <textarea placeholder="Message" rows={5} className="w-full glass rounded-lg px-4 py-3 bg-transparent" />
          <button className="w-full rounded-full py-3 font-bold tracking-widest text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>
            SEND MESSAGE
          </button>
        </form>
      </section>
      <SiteFooter />
    </SiteLayout>
  );
}
