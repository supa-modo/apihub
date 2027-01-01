import { createHash } from "node:crypto";

/**
 * POST /api/contact: emails a consultation request to the team through Resend.
 * Runs as a Vercel Function. Settings are described in .env.example.
 */

const LIMITS = { name: 120, contact: 200, service: 120, notes: 4000 } as const;
type Field = keyof typeof LIMITS;

const EMAIL = /[^\s@,;<>"()]+@[^\s@,;<>"()]+\.[a-z]{2,}/i;

const reply = (status: number, body: { ok: boolean; error?: string }) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store" } });

export async function POST(request: Request): Promise<Response> {
  // JSON only: browsers then refuse to submit here from other websites
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply(415, { ok: false, error: "Expected JSON" });

  let input: Record<string, unknown>;
  try {
    const parsed: unknown = await request.json();
    if (typeof parsed !== "object" || parsed === null) throw new Error();
    input = parsed as Record<string, unknown>;
  } catch {
    return reply(400, { ok: false, error: "Invalid request" });
  }

  // Hidden field that people never see. Answer normally so bots learn nothing.
  if (input.website) return reply(200, { ok: true });

  const values = {} as Record<Field, string>;
  for (const field of Object.keys(LIMITS) as Field[]) {
    const raw = input[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    if ((!value && field !== "notes") || value.length > LIMITS[field])
      return reply(400, { ok: false, error: `Check the ${field} field` });
    // Only notes may span lines; the rest can end up in email headers
    values[field] = field === "notes" ? value : value.replace(/\s+/g, " ");
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    console.error("Contact form: RESEND_API_KEY is not set");
    return reply(500, { ok: false, error: "Email is not configured" });
  }

  const { name, contact, service, notes } = values;
  const visitorEmail = contact.match(EMAIL)?.[0];
  const message = JSON.stringify({
    from: process.env.CONTACT_FROM || "APIHub website <website@apihub.co.ke>",
    to: [process.env.CONTACT_TO || "hello@apihub.co.ke"],
    ...(visitorEmail && { reply_to: visitorEmail }),
    subject: `Consultation request: ${service} (${name})`,
    text: [
      `Name: ${name}`,
      `Email or phone: ${contact}`,
      `Service: ${service}`,
      "",
      notes || "No additional notes.",
      "",
      "Sent from the consultation form on the APIHub website.",
    ].join("\n"),
  });

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        // A retry of the same request is delivered once, not twice
        "Idempotency-Key": createHash("sha256").update(message).digest("hex"),
      },
      body: message,
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) {
      console.error("Contact form: Resend refused", res.status, await res.text());
      return reply(502, { ok: false, error: "Could not send" });
    }
  } catch (err) {
    console.error("Contact form: could not reach Resend", err);
    return reply(502, { ok: false, error: "Could not send" });
  }

  return reply(200, { ok: true });
}
