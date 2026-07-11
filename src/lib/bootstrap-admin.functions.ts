import { createServerFn } from "@tanstack/react-start";

const ADMIN_EMAIL = "esakkimuthu2907@gmail.com";
const ADMIN_PASSWORD = "Esakki@123";

// Idempotent: creates the seeded admin user + role if missing. Safe to call from /auth mount.
export const ensureAdminSeed = createServerFn({ method: "POST" }).handler(async () => {
  const { supabaseAdmin } = await import("@/integrations/supabase/client.server");

  // Look for existing user
  const { data: list, error: listErr } = await supabaseAdmin.auth.admin.listUsers({
    page: 1,
    perPage: 200,
  });
  if (listErr) throw listErr;

  let userId = list.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL)?.id;

  if (!userId) {
    const { data: created, error: createErr } = await supabaseAdmin.auth.admin.createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      email_confirm: true,
    });
    if (createErr) throw createErr;
    userId = created.user!.id;
  }

  // Ensure admin role
  await supabaseAdmin
    .from("user_roles")
    .upsert({ user_id: userId, role: "admin" }, { onConflict: "user_id,role" });

  return { ok: true };
});
