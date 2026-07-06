import { Facebook, Instagram, Linkedin, Youtube } from "lucide-react";
import hero from "@/assets/hero-engine.jpg";

export function FooterBanner() {
  return (
    <footer className="relative mt-10 overflow-hidden border-t border-primary/30">
      <img src={hero} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" loading="lazy" />
      <div className="absolute inset-0" style={{ background: "var(--gradient-hero)" }} />
      <div className="relative max-w-6xl mx-auto px-6 py-16 text-center">
        <h2 className="font-display text-3xl md:text-5xl font-black text-gradient-neon">
          MECHANICAL ENGINEERING SYMPOSIUM 2026
        </h2>
        <p className="mt-4 tracking-[0.5em] text-sm text-foreground/90">INNOVATE. DESIGN. INSPIRE.</p>
        <p className="mt-6 text-xs tracking-[0.4em] text-muted-foreground">THANK YOU FOR VISITING</p>
        <div className="mt-6 flex justify-center gap-3">
          {[Facebook, Instagram, Linkedin, Youtube].map((I, i) => (
            <a key={i} href="#" onClick={(e) => e.preventDefault()} className="h-10 w-10 rounded-full grid place-items-center glass neon-border text-muted-foreground hover:text-primary transition-colors">
              <I className="h-4 w-4" />
            </a>
          ))}
        </div>
        <div className="mt-8 text-[10px] tracking-[0.3em] text-muted-foreground">© 2026 MECH SYMPOSIUM · ALL RIGHTS RESERVED</div>
      </div>
    </footer>
  );
}
