import { Resend } from "resend";

/**
 * Contact form endpoint. Sends the request to the studio inbox through Resend.
 * Env: RESEND_API_KEY (required), CONTACT_TO, CONTACT_FROM (a sender on a domain verified in Resend).
 */

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
/** Single-line fields (used in the subject and headers): no line breaks or control characters. */
const line = (v: unknown, max: number) => clean(v, max).replace(/[\u0000-\u001f\u007f]+/g, " ").trim();

/** Only accept posts sent from this site's own pages (production, www and Vercel previews). */
function sameSite(request: Request) {
  const origin = request.headers.get("origin");
  if (!origin) return false;
  try {
    const host = new URL(origin).hostname;
    return (
      host === new URL(request.url).hostname ||
      host === "madebyac.art" ||
      host === "www.madebyac.art" ||
      /^acwebstudio[a-z0-9-]*\.vercel\.app$/.test(host) ||
      host === "localhost"
    );
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!sameSite(request)) return Response.json({ ok: false, error: "forbidden" }, { status: 403 });
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return Response.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  // Honeypot: bots fill the hidden field; pretend success and drop it.
  if (clean(body.website, 200)) return Response.json({ ok: true });

  const name = line(body.name, 120);
  const company = line(body.company, 160);
  const email = line(body.email, 200);
  const message = clean(body.message, 5000);
  const lang = body.lang === "en" ? "en" : "it";

  const errors: string[] = [];
  if (!name) errors.push("name");
  if (!EMAIL.test(email)) errors.push("email");
  if (message.length < 20) errors.push("message");
  if (errors.length) return Response.json({ ok: false, error: "validation", fields: errors }, { status: 422 });

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (limited(ip)) return Response.json({ ok: false, error: "rate" }, { status: 429 });

  const key = process.env.RESEND_API_KEY;
  if (!key) {
    console.error("[contact] RESEND_API_KEY is not set");
    return Response.json({ ok: false, error: "unconfigured" }, { status: 503 });
  }

  const resend = new Resend(key);
  const { error } = await resend.emails.send({
    from: process.env.CONTACT_FROM ?? "AC Web Studio <onboarding@resend.dev>",
    to: (process.env.CONTACT_TO ?? "acwebstudio.ita@gmail.com").split(",").map((s) => s.trim()),
    replyTo: email,
    subject: `Nuova richiesta dal sito — ${name}${company ? ` (${company})` : ""}`,
    text: [
      `Nome: ${name}`,
      `Azienda: ${company || "—"}`,
      `Email: ${email}`,
      `Lingua del sito: ${lang.toUpperCase()}`,
      "",
      message,
    ].join("\n"),
  });

  if (error) {
    console.error("[contact] Resend error", error);
    return Response.json({ ok: false, error: "send" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
