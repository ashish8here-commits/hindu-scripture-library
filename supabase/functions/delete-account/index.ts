import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-supabase-api-version",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  const json = (status: number, body: Record<string, unknown>) =>
    new Response(JSON.stringify(body), {
      status,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });

  if (req.method !== "POST") return json(405, { error: "Method not allowed" });

  const authorization = req.headers.get("Authorization") || "";
  const jwt = authorization.startsWith("Bearer ") ? authorization.slice(7) : "";
  if (!jwt) return json(401, { error: "Authentication required" });

  const url = Deno.env.get("SUPABASE_URL");
  const anonKey = Deno.env.get("SUPABASE_ANON_KEY");
  const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !anonKey || !serviceKey) {
    return json(500, { error: "Server configuration is incomplete" });
  }

  const body = await req.json().catch(() => ({}));
  const userClient = createClient(url, anonKey, {
    global: { headers: { Authorization: "Bearer " + jwt } },
  });
  const { data: { user: caller }, error: callerError } = await userClient.auth.getUser(jwt);
  if (callerError || !caller) return json(401, { error: "Session is invalid. Sign in again." });

  const admin = createClient(url, serviceKey);
  const targetUserId = typeof body.target_user_id === "string" ? body.target_user_id.trim() : "";

  // Verify the caller through the existing SECURITY DEFINER admin policy function.
  // This avoids a direct opinion_admins lookup while keeping server-side authorization.
  if (targetUserId && targetUserId !== caller.id) {
    const { data: callerIsAdmin, error: callerAdminError } = await userClient.rpc("is_opinion_admin");

    if (callerAdminError) {
      return json(500, { error: "Could not verify administrator permissions: " + callerAdminError.message });
    }
    if (callerIsAdmin !== true) {
      return json(403, { error: "You can only delete your own account." });
    }
  }

  // Administrators may delete regular users without that user's OTP.
  // An administrator cannot use this endpoint to delete another administrator.
  if (targetUserId && targetUserId !== caller.id) {
    const { data: targetIsAdmin, error: targetAdminError } =
      await userClient.rpc("is_opinion_admin_user", {
        check_user_id: targetUserId,
      });

    if (targetAdminError) {
      console.error("TARGET ADMIN CHECK FAILED:", {
        message: targetAdminError.message,
        code: targetAdminError.code,
        details: targetAdminError.details,
        hint: targetAdminError.hint,
      });
      return json(500, {
        error: "Could not verify target account permissions.",
        details: targetAdminError.message,
        code: targetAdminError.code,
      });
    }
    if (targetIsAdmin === true) {
      return json(403, {
        error: "Administrators cannot delete other administrator accounts.",
      });
    }

    const { data: target, error: targetError } = await admin.auth.admin.getUserById(targetUserId);
    if (targetError || !target.user) return json(404, { error: "The selected user account was not found." });

    const { data: objects, error: listError } = await admin.storage.from("reader-avatars").list(targetUserId);
    if (listError) return json(500, { error: "Could not inspect profile photo storage. Account was not deleted." });

    if (objects?.length) {
      const paths = objects.map((object) => targetUserId + "/" + object.name);
      const { error: storageError } = await admin.storage.from("reader-avatars").remove(paths);
      if (storageError) return json(500, { error: "Could not remove profile photo. Account was not deleted." });
    }

    const { error: deleteError } = await admin.auth.admin.deleteUser(targetUserId);
    if (deleteError) return json(500, { error: "Account deletion failed: " + deleteError.message });
    const { error: activityError } = await admin.from("admin_activity_logs").insert({
      admin_user_id: caller.id,
      action: "delete",
      target_type: "auth.users",
      target_id: targetUserId,
    });
    if (activityError) console.error("ADMIN ACTIVITY LOG INSERT FAILED:", activityError.message);
    return json(200, { success: true, deleted_user_id: targetUserId, deleted_by_admin: true, activity_log_recorded: !activityError });
  }

  // Regular users may delete only their own account after OTP verification.
  if (targetUserId && targetUserId !== caller.id) {
    return json(403, { error: "You can only delete your own account." });
  }
  if (body.confirmation !== "DELETE") {
    return json(400, { error: "Deletion confirmation is required." });
  }

  const contact = typeof body.contact === "string" ? body.contact.trim() : "";
  const contactType = body.contact_type;
  const otp = typeof body.otp === "string" ? body.otp.trim() : "";

  if (!contact || !/^\\d{6}$/.test(otp) || (contactType !== "email" && contactType !== "phone")) {
    return json(400, { error: "A valid contact and six-digit verification code are required." });
  }

  const expectedContact = contactType === "email" ? caller.email : caller.phone;
  if (!expectedContact || expectedContact.toLowerCase() !== contact.toLowerCase()) {
    return json(403, { error: "Choose a contact method verified on this account." });
  }

  const verifier = createClient(url, anonKey);
  const verified = contactType === "email"
    ? await verifier.auth.verifyOtp({ email: contact, token: otp, type: "email" })
    : await verifier.auth.verifyOtp({ phone: contact, token: otp, type: "sms" });

  if (verified.error || !verified.data.user || verified.data.user.id !== caller.id) {
    return json(401, { error: "The verification code is invalid, expired, or belongs to another account." });
  }

  const { data: objects, error: listError } = await admin.storage.from("reader-avatars").list(caller.id);
  if (listError) return json(500, { error: "Could not inspect profile photo storage. Account was not deleted." });

  if (objects?.length) {
    const paths = objects.map((object) => caller.id + "/" + object.name);
    const { error: storageError } = await admin.storage.from("reader-avatars").remove(paths);
    if (storageError) return json(500, { error: "Could not remove profile photo. Account was not deleted." });
  }

  const { data: callerIsAdmin } = await userClient.rpc("is_opinion_admin");
  const { error: deleteError } = await admin.auth.admin.deleteUser(caller.id);
  if (deleteError) return json(500, { error: "Account deletion failed: " + deleteError.message });
  if (callerIsAdmin === true) {
    const { error: activityError } = await admin.from("admin_activity_logs").insert({
      admin_user_id: caller.id,
      action: "delete",
      target_type: "auth.users",
      target_id: caller.id,
    });
    if (activityError) console.error("ADMIN SELF-DELETION LOG INSERT FAILED:", activityError.message);
  }

  return json(200, { success: true, deleted_by_admin: false });
});