import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout } from "@/components/site/Layout";
import { PageHeader } from "@/components/site/PageHeader";
import { FooterBanner } from "@/components/site/FooterBanner";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Team — Mech Symposium 2026" },
      { name: "description", content: "Meet the team behind Mech Symposium 2026." },
    ],
  }),
  component: TeamPage,
});

type Member = { id: string; name: string; role: string | null; category: string | null; photo_url: string | null };

function TeamPage() {
  const [rows, setRows] = useState<Member[]>([]);
  useEffect(() => {
    supabase.from("team_members").select("*").order("sort_order", { ascending: true }).then(({ data }) => setRows((data as Member[]) ?? []));
  }, []);

  const tabs = useMemo(
    () => Array.from(new Set(rows.map((r) => r.category).filter(Boolean) as string[])),
    [rows]
  );
  const [tab, setTab] = useState<string>("");
  useEffect(() => { if (!tab && tabs.length) setTab(tabs[0]); }, [tabs, tab]);

  const list = rows.filter((r) => r.category === tab);

  return (
    <SiteLayout>
      <PageHeader eyebrow="HOME / TEAM" title="OUR TEAM" subtitle="THE MINDS BEHIND THE MOVEMENT" />
      <section className="max-w-6xl mx-auto px-6 pb-16">
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map((t) => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 rounded-full text-[11px] font-bold tracking-[0.3em] transition-all ${tab === t ? "text-primary-foreground glow-orange" : "glass hover:bg-white/10 text-muted-foreground"}`}
              style={tab === t ? { background: "var(--gradient-orange)" } : undefined}
            >{t}</button>
          ))}
        </div>
        {list.length === 0 ? (
          <div className="text-center text-muted-foreground text-sm py-16">No members yet.</div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-5">
            {list.map((p) => (
              <div key={p.id} className="glass neon-border rounded-xl p-5 text-center hover:bg-primary/5 transition-all">
                {p.photo_url ? (
                  <img src={p.photo_url} alt={p.name} className="mx-auto h-24 w-24 rounded-full object-cover border border-primary/30" />
                ) : (
                  <div className="mx-auto h-24 w-24 rounded-full grid place-items-center font-display text-2xl font-black text-primary-foreground glow-orange" style={{ background: "var(--gradient-orange)" }}>
                    {p.name.split(" ").map((x) => x[0]).join("").slice(0, 2)}
                  </div>
                )}
                <div className="mt-4 font-display tracking-wide">{p.name}</div>
                <div className="text-xs text-muted-foreground">{p.role}</div>
              </div>
            ))}
          </div>
        )}
      </section>
      <FooterBanner />
    </SiteLayout>
  );
}
