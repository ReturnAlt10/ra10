// RA10's AI has moved to ProRevise. Set the secret AI_FEATURES_OFF to "true" to stop every AI call on the server,
// and unset it to bring them back. No redeploy is needed either way.
// The website's own switch is in moving/move.js. This one also covers old pages a browser has cached.
// community-moderate is left on: it keeps the community safe and is not a study feature.

export const AI_OFF_TEXT = "AI features are now on ProRevise.co.uk.";

export function aiOff(): boolean {
  return (Deno.env.get("AI_FEATURES_OFF") || "").trim().toLowerCase() === "true";
}

export function aiOffResponse(headers: Record<string, string>): Response | null {
  if (!aiOff()) return null;
  return new Response(JSON.stringify({ ok: false, code: "ai_moved", error: AI_OFF_TEXT }), {
    status: 410,
    headers: { ...headers, "Content-Type": "application/json" },
  });
}
