const SPECIALTIES = [
  "Dental Clinic",
  "Aesthetic / Dermatology",
  "Hair Transplant",
  "Multi-Specialty / Other",
];
const PLANS = ["pilot", "growth", "multi"];

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";

// Best-effort, per-instance rate limit: 5 requests per IP per 10 minutes.
// Serverless instances do not share memory, so this only slows casual abuse.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

function limited(ip: string): boolean {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (times.every((t) => now - t >= WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > MAX_HITS;
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (limited(ip)) {
    return Response.json(
      { ok: false, saved: false, error: "Too many requests" },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { ok: false, saved: false, error: "Invalid JSON" },
      { status: 400 }
    );
  }

  const data = (body ?? {}) as Record<string, unknown>;

  // Honeypot: real visitors never fill this hidden field.
  if (clean(data.website, 200)) {
    return Response.json({ ok: true, saved: false });
  }

  const lead = {
    clinicName: clean(data.clinicName, 120),
    city: clean(data.city, 80),
    specialty: clean(data.specialty, 60),
    whatsapp: clean(data.whatsapp, 20),
    plan: clean(data.plan, 20) || "pilot",
    receivedAt: new Date().toISOString(),
  };

  const digits = lead.whatsapp.replace(/[\s\-()]/g, "");
  if (
    lead.clinicName.length < 2 ||
    lead.city.length < 2 ||
    !SPECIALTIES.includes(lead.specialty) ||
    !PLANS.includes(lead.plan) ||
    !/^(\+?92|0)3\d{9}$/.test(digits)
  ) {
    return Response.json(
      { ok: false, saved: false, error: "Invalid lead" },
      { status: 422 }
    );
  }

  console.log("[pilot-lead]", JSON.stringify(lead));

  // "saved" is true only when a durable destination accepted the lead.
  // With no PILOT_WEBHOOK_URL the lead is only written to the server log.
  let saved = false;
  const webhook = process.env.PILOT_WEBHOOK_URL;
  if (webhook) {
    try {
      const res = await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(5000),
      });
      saved = res.ok;
    } catch (err) {
      console.error("[pilot-lead] webhook failed", err);
    }
  }

  return Response.json({ ok: true, saved });
}
