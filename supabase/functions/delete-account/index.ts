// Supabase Edge Function: delete-account
// Deploy with: supabase functions deploy delete-account
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });
  if (req.method !== "POST") return json(405, { error: "Method not allowed" });

  const authorization = req.headers.get("Authorization") || "";
  const token = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!token) return json(401, { error: "Authentication required" });

  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceKey) return json(500, { error: "Server configuration is incomplete" });

  const userClient = createClient(url, anonKey, { global: { headers: { Authorization: `Bearer ${token}` } } });
  const { data: { user }, error: userError } = await userClient.auth.getUser(token);
  if (userError || !user) return json(401, { error: "Session is invalid. Sign in again." });

  const { confirmation } = await req.json().catch(() => ({}));
  if (confirmation !== "DELETE") return json(400, { error: "Deletion confirmation is required" });

  const admin = createClient(url, serviceKey);
  const { data: adminRecord, error: adminError } = await admin.from("opinion_admins").select("user_id").eq("user_id", user.id).maybeSingle();
  if (adminError) return json(500, { error: "Could not verify account permissions" });
  if (adminRecord) return json(403, { error: "Administrator accounts cannot be deleted through this page. Transfer administrator access first." });

  const { data: objects, error: listError } = await admin.storage.from("reader-avatars").list(user.id);
  if (!listError && objects?.length) {
    const paths = objects.map((object) => `${user.id}/${object.name}`);
    const { error: storageError } = await admin.storage.from("reader-avatars").remove(paths);
    if (storageError) return json(500, { error: "Could not remove profile photo. Account was not deleted." });
  }

  const { error: deleteError } = await admin.auth.admin.deleteUser(user.id);
  if (deleteError) return json(500, { error: "Account deletion failed: " + deleteError.message });
  return json(200, { success: true });
});
