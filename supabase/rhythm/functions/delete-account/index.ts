// Rhythm: permanently delete the signed-in user's account and data.
//
// Deployed to Rhythm's Supabase project (ystftyadfwzalrnrydmi) as `delete-account`.
// Called by moduslabs.co/rhythm/delete-account with the user's own access token.
// The service role key exists only here, as the function's built-in secret.
//
// POST { "confirm": "DELETE" } with Authorization: Bearer <user access token>
// -> 200 { deleted: true } once the auth user is gone (every user table cascades
//    from auth.users or profiles, except the ones cleared by hand below).
import { createClient } from "jsr:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

function json(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: { ...cors, "Content-Type": "application/json" } });
}

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  if (req.method !== "POST") return json(405, { error: "Use POST." });

  const token = (req.headers.get("Authorization") ?? "").replace(/^Bearer\s+/i, "").trim();
  if (!token) return json(401, { error: "Sign in first." });

  let body: { confirm?: string } = {};
  try { body = await req.json(); } catch { /* empty body */ }
  if (body.confirm !== "DELETE") return json(400, { error: "Confirmation missing." });

  const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { data: who, error: whoError } = await admin.auth.getUser(token);
  if (whoError || !who?.user) return json(401, { error: "Your sign-in has expired. Sign in again." });
  const userId = who.user.id;

  try {
    // 1. Files. Storage refuses to delete a user who still owns objects, and
    //    storage rows can only be removed through the Storage API.
    const { data: files, error: listError } = await admin.storage.from("avatars").list(userId, { limit: 1000 });
    if (listError) throw listError;
    if (files?.length) {
      const { error } = await admin.storage.from("avatars").remove(files.map((f) => `${userId}/${f.name}`));
      if (error) throw error;
    }

    // 2. Rows whose foreign keys do not cascade from the auth user.
    //    daily_insights.user_id has ON DELETE NO ACTION and would block step 3.
    //    partner_support_cards.partner_id is SET NULL; cards written for this
    //    user as a partner are theirs, so they go too.
    for (const [table, column] of [
      ["daily_insights", "user_id"],
      ["partner_support_cards", "partner_id"],
      ["partner_links", "partner_id"],
    ] as const) {
      const { error } = await admin.from(table).delete().eq(column, userId);
      if (error) throw error;
    }

    // 3. The auth user. Everything else cascades from it: profiles, cycles,
    //    cycle_configurations, symptom_logs, tasks, energy data, partner links,
    //    sharing preferences, partner support cards, shared plans, subscriptions,
    //    notification devices and events, sessions and identities.
    const { error: deleteError } = await admin.auth.admin.deleteUser(userId, false);
    if (deleteError) throw deleteError;

    const { data: check } = await admin.auth.admin.getUserById(userId);
    if (check?.user) throw new Error("User still present after delete.");

    return json(200, { deleted: true });
  } catch (e) {
    console.error("[delete-account] failed", userId, e instanceof Error ? e.message : e);
    return json(500, { error: "We couldn’t finish deleting your account. Please try again, or write to hello@moduslabs.co." });
  }
});
