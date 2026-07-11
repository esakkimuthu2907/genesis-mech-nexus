import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { ensureAdminSeed } from "@/lib/bootstrap-admin.functions";
import { Lock, LogIn } from "lucide-react";

export const Route = createFileRoute("/auth")({
  head: () => ({ meta: [{ title: "Admin Sign In · Mech Symposium 2026" }] }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const seed = useServerFn(ensureAdminSeed);
  const [email, setEmail] = useState("esakkimuthu2907@gmail.com");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Ensure the seeded admin exists on first visit (idempotent).
    seed().catch(() => {});
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
    });
  }, []);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) return setError(error.message);
    navigate({ to: "/admin" });
  }

  return (
    <div
      className="min-h-screen grid place-items-center px-6"
      style={{ background: "radial-gradient(ellipse at center, #0a1224 0%, #05070d 55%, #000 100%)" }}
    >
      <div className="w-full max-w-md rounded-2xl border border-primary/30 bg-black/60 backdrop-blur-xl p-8 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="h-11 w-11 rounded-xl grid place-items-center" style={{ background: "var(--gradient-orange)" }}>
            <Lock className="h-5 w-5 text-black" />
          </div>
          <div>
            <div className="text-[10px] tracking-[0.4em] text-primary">ADMIN ACCESS</div>
            <div className="font-display text-xl">MECH SYMPOSIUM</div>
          </div>
        </div>
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block">
            <span className="text-[10px] tracking-[0.35em] text-muted-foreground">EMAIL</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg bg-black/60 border border-white/10 px-3 py-2 text-sm focus:border-primary outline-none"
              required
            />
          </label>
          <label className="block">
            <span className="text-[10px] tracking-[0.35em] text-muted-foreground">PASSWORD</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg bg-black/60 border border-white/10 px-3 py-2 text-sm focus:border-primary outline-none"
              required
            />
          </label>
          {error && <div className="text-xs text-red-400">{error}</div>}
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold tracking-widest text-black glow-orange disabled:opacity-60"
            style={{ background: "var(--gradient-orange)" }}
          >
            <LogIn className="h-4 w-4" /> {loading ? "SIGNING IN..." : "SIGN IN"}
          </button>
        </form>
        <p className="mt-6 text-[10px] tracking-widest text-muted-foreground text-center">
          RESTRICTED · ADMIN ONLY
        </p>
      </div>
    </div>
  );
}
