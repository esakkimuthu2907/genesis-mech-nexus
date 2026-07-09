import { Link, useRouterState } from "@tanstack/react-router";
import {
  Home, Calendar, Trophy, Users, Image as ImageIcon, Award,
  Phone, Info, ClipboardList, Menu, X, Cog
} from "lucide-react";
import { useState } from "react";
import logo from "@/assets/logo.png";

const nav = [
  { to: "/", label: "Home", icon: Home },
  { to: "/about", label: "About", icon: Info },
  { to: "/events", label: "Events", icon: Trophy },
  { to: "/schedule", label: "Schedule", icon: Calendar },
  { to: "/gallery", label: "Gallery", icon: ImageIcon },
  { to: "/sponsors", label: "Sponsors", icon: Award },
  { to: "/team", label: "Team", icon: Users },
  { to: "/register", label: "Register", icon: ClipboardList },
  { to: "/contact", label: "Contact", icon: Phone },
] as const;

export function SiteSidebar() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setOpen((v) => !v)}
        className="fixed top-4 left-4 z-50 lg:hidden glass rounded-lg p-2.5 text-foreground"
        aria-label="Toggle menu"
      >
        {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
      </button>

      {/* Backdrop mobile */}
      {open && (
        <div className="fixed inset-0 z-30 bg-black/60 lg:hidden" onClick={() => setOpen(false)} />
      )}

      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 glass border-r border-border/60 transform transition-transform duration-300 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        <div className="flex h-full flex-col">
          <div className="flex items-center gap-3 px-5 pt-6 pb-4 border-b border-border/40">
            <div className="relative h-10 w-10 shrink-0">
              <img src={logo} alt="Mechnovate 2026" className="h-10 w-10 rounded-md object-cover" />
              <Cog className="absolute -top-1 -right-1 h-4 w-4 text-neon-orange animate-spin-slow" />
            </div>
            <div className="min-w-0">
              <div className="font-display text-lg leading-none text-gradient-orange">MECHNOVATE</div>
              <div className="text-[11px] tracking-[0.3em] text-muted-foreground">2 0 2 6</div>
            </div>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
            {nav.map(({ to, label, icon: Icon }) => {
              const active = pathname === to;
              return (
                <Link
                  key={to}
                  to={to}
                  onClick={() => setOpen(false)}
                  className={`group flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                    active
                      ? "bg-primary/15 text-foreground neon-border"
                      : "text-muted-foreground hover:text-foreground hover:bg-white/5"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${active ? "text-neon-orange" : ""}`} />
                  <span className="tracking-wide">{label}</span>
                  {active && <span className="ml-auto h-1.5 w-1.5 rounded-full bg-neon-orange shadow-[0_0_10px_var(--neon-orange)]" />}
                </Link>
              );
            })}
          </nav>

          <div className="px-4 py-4 border-t border-border/40">
            <div className="glass rounded-lg p-3 text-xs">
              <div className="text-neon-orange font-display tracking-widest">SYMPOSIUM</div>
              <div className="mt-1 text-muted-foreground">29 & 30 AUG 2026</div>
              <div className="mt-2 text-[11px] text-muted-foreground">Dept. of Mechanical Engineering</div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
