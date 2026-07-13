import { createFileRoute, useNavigate, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { supabase } from "@/integrations/supabase/client";
import { ensureAdminSeed } from "@/lib/bootstrap-admin.functions";
import { Lock, LogIn, ArrowLeft } from "lucide-react";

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
    <div className="min-h-screen grid place-items-center px-6 bg-white text-slate-900">
      <Link
        to="/"
        className="absolute top-6 left-6 inline-flex items-center gap-2 text-xs font-semibold tracking-widest text-slate-500 hover:text-orange-600"
      >
        <ArrowLeft className="h-4 w-4" /> BACK TO SITE
      </Link>

      <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 shadow-xl p-8">
        <div className="flex items-center gap-3 mb-6">
          <div
            className="h-11 w-11 rounded-xl grid place-items-center text-white"
            style={{ background: "linear-gradient(135deg, #ff6a00, #ee0979)" }}
          >
            <Lock className="h-5 w-5" />
          </div>
          <div>
            <div className="text-[10px] tracking-[0.4em] text-orange-600">ADMIN ACCESS</div>
            <div className="font-display text-xl text-slate-900">MECH SYMPOSIUM</div>
          </div>
        </div>

        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block">
            <span className="text-[10px] tracking-[0.35em] text-slate-500">EMAIL</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 w-full rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-orange-500 focus:bg-white outline-none transition"
              required
            />
          </label>
          <label className="block">
            <span className="text-[10px] tracking-[0.35em] text-slate-500">PASSWORD</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full rounded-lg bg-slate-50 border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-orange-500 focus:bg-white outline-none transition"
              required
            />
          </label>
          {error && (
            <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-md px-3 py-2">
              {error}
            </div>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-bold tracking-widest text-white shadow-md hover:shadow-lg disabled:opacity-60 transition"
            style={{ background: "linear-gradient(135deg, #ff6a00, #ee0979)" }}
          >
            <LogIn className="h-4 w-4" /> {loading ? "SIGNING IN..." : "SIGN IN"}
          </button>
        </form>
        <p className="mt-6 text-[10px] tracking-widest text-slate-400 text-center">
          RESTRICTED · ADMIN ONLY
        </p>
      </div>
    </div>
  );
}
