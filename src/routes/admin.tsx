import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { LogOut, Plus, Pencil, Trash2, Save, X } from "lucide-react";

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Admin Dashboard · Mech Symposium 2026" }] }),
  component: AdminPage,
});

type TableKey = "events" | "schedule_items" | "team_members" | "participants" | "sponsors" | "gallery_items";

type FieldDef = { key: string; label: string; type?: "text" | "textarea" | "number" | "url" };

const SCHEMA: Record<TableKey, { label: string; fields: FieldDef[] }> = {
  events: {
    label: "Events",
    fields: [
      { key: "title", label: "Title" },
      { key: "category", label: "Category" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "image_url", label: "Image URL", type: "url" },
      { key: "fee", label: "Fee" },
      { key: "rules", label: "Rules", type: "textarea" },
      { key: "sort_order", label: "Order", type: "number" },
    ],
  },
  schedule_items: {
    label: "Schedule",
    fields: [
      { key: "day_label", label: "Day (e.g. Day 1)" },
      { key: "time_label", label: "Time (e.g. 10:00 AM)" },
      { key: "title", label: "Session Title" },
      { key: "venue", label: "Venue" },
      { key: "description", label: "Description", type: "textarea" },
      { key: "sort_order", label: "Order", type: "number" },
    ],
  },
  team_members: {
    label: "Team",
    fields: [
      { key: "name", label: "Name" },
      { key: "role", label: "Role" },
      { key: "category", label: "Category (Faculty/Coordinator/Student)" },
      { key: "photo_url", label: "Photo URL", type: "url" },
      { key: "contact", label: "Contact" },
      { key: "sort_order", label: "Order", type: "number" },
    ],
  },
  participants: {
    label: "Participants",
    fields: [
      { key: "name", label: "Name" },
      { key: "college", label: "College" },
      { key: "event", label: "Event" },
      { key: "email", label: "Email" },
      { key: "phone", label: "Phone" },
    ],
  },
  sponsors: {
    label: "Sponsors",
    fields: [
      { key: "name", label: "Name" },
      { key: "tier", label: "Tier (Platinum/Gold/Silver)" },
      { key: "logo_url", label: "Logo URL", type: "url" },
      { key: "website", label: "Website", type: "url" },
      { key: "sort_order", label: "Order", type: "number" },
    ],
  },
  gallery_items: {
    label: "Gallery",
    fields: [
      { key: "title", label: "Title" },
      { key: "image_url", label: "Image URL", type: "url" },
      { key: "caption", label: "Caption", type: "textarea" },
      { key: "sort_order", label: "Order", type: "number" },
    ],
  },
};

const TABLES = Object.keys(SCHEMA) as TableKey[];

function AdminPage() {
  const navigate = useNavigate();
  const [ready, setReady] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [tab, setTab] = useState<TableKey>("events");

  useEffect(() => {
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) {
        navigate({ to: "/auth" });
        return;
      }
      const { data: roles } = await supabase
        .from("user_roles")
        .select("role")
        .eq("user_id", sess.session.user.id);
      const admin = !!roles?.some((r) => r.role === "admin");
      setIsAdmin(admin);
      setReady(true);
      if (!admin) navigate({ to: "/auth" });
    })();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  if (!ready) {
    return <div className="min-h-screen grid place-items-center text-muted-foreground">Loading…</div>;
  }
  if (!isAdmin) return null;

  return (
    <div className="min-h-screen" style={{ background: "radial-gradient(ellipse at top, #0a1224 0%, #05070d 60%, #000 100%)" }}>
      <header className="border-b border-primary/20 bg-black/40 backdrop-blur sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="text-[10px] tracking-[0.4em] text-primary">ADMIN DASHBOARD</div>
            <div className="font-display text-xl">MECH SYMPOSIUM 2026</div>
          </div>
          <button
            onClick={signOut}
            className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold tracking-widest border border-white/10 hover:bg-white/5"
          >
            <LogOut className="h-4 w-4" /> SIGN OUT
          </button>
        </div>
        <div className="max-w-7xl mx-auto px-6 pb-3 flex flex-wrap gap-2">
          {TABLES.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-1.5 rounded-full text-xs font-bold tracking-widest transition ${
                tab === t ? "text-black" : "text-muted-foreground border border-white/10 hover:bg-white/5"
              }`}
              style={tab === t ? { background: "var(--gradient-orange)" } : {}}
            >
              {SCHEMA[t].label.toUpperCase()}
            </button>
          ))}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <CrudSection key={tab} table={tab} />
      </main>
    </div>
  );
}

function CrudSection({ table }: { table: TableKey }) {
  const def = SCHEMA[table];
  const [rows, setRows] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<any | null>(null);
  const [saving, setSaving] = useState(false);

  async function load() {
    setLoading(true);
    const { data } = await supabase.from(table).select("*").order("created_at", { ascending: false });
    setRows(data ?? []);
    setLoading(false);
  }
  useEffect(() => {
    load();
  }, [table]);

  const blank = useMemo(() => {
    const o: any = {};
    def.fields.forEach((f) => (o[f.key] = f.type === "number" ? 0 : ""));
    return o;
  }, [table]);

  async function save() {
    setSaving(true);
    const payload: any = {};
    def.fields.forEach((f) => {
      const v = editing[f.key];
      payload[f.key] = f.type === "number" ? Number(v) || 0 : v || null;
    });
    let res;
    if (editing.id) {
      res = await supabase.from(table).update(payload).eq("id", editing.id);
    } else {
      res = await supabase.from(table).insert(payload);
    }
    setSaving(false);
    if (res.error) {
      alert(res.error.message);
      return;
    }
    setEditing(null);
    load();
  }

  async function remove(id: string) {
    if (!confirm("Delete this item?")) return;
    const { error } = await supabase.from(table).delete().eq("id", id);
    if (error) return alert(error.message);
    load();
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="font-display text-2xl">{def.label}</h2>
        <button
          onClick={() => setEditing({ ...blank })}
          className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold tracking-widest text-black glow-orange"
          style={{ background: "var(--gradient-orange)" }}
        >
          <Plus className="h-4 w-4" /> ADD NEW
        </button>
      </div>

      {loading ? (
        <div className="text-muted-foreground text-sm">Loading…</div>
      ) : rows.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-black/40 p-8 text-center text-muted-foreground text-sm">
          No entries yet. Click ADD NEW to create one.
        </div>
      ) : (
        <div className="grid gap-3">
          {rows.map((r) => (
            <div key={r.id} className="rounded-xl border border-white/10 bg-black/40 p-4 flex items-start gap-4">
              {r.image_url || r.photo_url || r.logo_url ? (
                <img
                  src={r.image_url || r.photo_url || r.logo_url}
                  alt=""
                  className="h-16 w-16 rounded-lg object-cover border border-white/10"
                />
              ) : null}
              <div className="flex-1 min-w-0">
                <div className="font-display text-lg truncate">
                  {r.title || r.name || r.day_label || "Untitled"}
                </div>
                <div className="text-xs text-muted-foreground line-clamp-2">
                  {r.description || r.caption || r.role || r.time_label || r.email || r.tier || ""}
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setEditing({ ...r })}
                  className="p-2 rounded-lg border border-white/10 hover:bg-white/5"
                  aria-label="Edit"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  onClick={() => remove(r.id)}
                  className="p-2 rounded-lg border border-red-500/30 text-red-400 hover:bg-red-500/10"
                  aria-label="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur grid place-items-center p-4">
          <div className="w-full max-w-2xl rounded-2xl border border-primary/30 bg-[#0a0e1a] p-6 max-h-[90vh] overflow-auto">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-display text-xl">
                {editing.id ? "Edit" : "New"} {def.label}
              </h3>
              <button onClick={() => setEditing(null)} className="p-1 rounded hover:bg-white/5">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="space-y-3">
              {def.fields.map((f) => (
                <label key={f.key} className="block">
                  <span className="text-[10px] tracking-[0.3em] text-muted-foreground">{f.label.toUpperCase()}</span>
                  {f.type === "textarea" ? (
                    <textarea
                      rows={3}
                      value={editing[f.key] ?? ""}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      className="mt-1 w-full rounded-lg bg-black/60 border border-white/10 px-3 py-2 text-sm focus:border-primary outline-none"
                    />
                  ) : (
                    <input
                      type={f.type === "number" ? "number" : f.type === "url" ? "url" : "text"}
                      value={editing[f.key] ?? ""}
                      onChange={(e) => setEditing({ ...editing, [f.key]: e.target.value })}
                      className="mt-1 w-full rounded-lg bg-black/60 border border-white/10 px-3 py-2 text-sm focus:border-primary outline-none"
                    />
                  )}
                </label>
              ))}
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button
                onClick={() => setEditing(null)}
                className="rounded-lg px-4 py-2 text-xs font-bold tracking-widest border border-white/10 hover:bg-white/5"
              >
                CANCEL
              </button>
              <button
                onClick={save}
                disabled={saving}
                className="inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-bold tracking-widest text-black glow-orange disabled:opacity-60"
                style={{ background: "var(--gradient-orange)" }}
              >
                <Save className="h-4 w-4" /> {saving ? "SAVING…" : "SAVE"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
