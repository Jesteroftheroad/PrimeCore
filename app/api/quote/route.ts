import { NextResponse } from "next/server";
import { validate, emptyQuote, type QuoteData } from "@/lib/quote";

/**
 * Quote enquiry endpoint — INTEGRATION POINT.
 *
 * Delivery targets (configure via environment variables, see .env.example):
 *   QUOTE_WEBHOOK_URL  — receives a JSON POST of the enquiry (Zapier, Make, CRM, Slack workflow…)
 *   RESEND_API_KEY + QUOTE_TO_EMAIL (+ QUOTE_FROM_EMAIL) — sends a notification email via Resend.
 *
 * If no target is configured: in development the enquiry is logged and accepted;
 * in production the request fails with 503 so leads are never silently dropped
 * (the form then shows the phone number as a fallback).
 */

export const runtime = "nodejs";

const hits = new Map<string, number[]>();
function rateLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 10 * 60_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > 5;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

function toText(d: QuoteData) {
  return [
    ["Business", d.businessName], ["Facility address", d.address], ["Industry", d.industry], ["Approx. size", d.squareFootage],
    ["Services", d.services.join(", ")], ["Frequency", d.frequency], ["Preferred hours", d.hours], ["Start", d.startDate],
    ["Contact", d.name], ["Email", d.email], ["Phone", d.phone], ["Additional requirements", d.notes || "—"],
  ];
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (rateLimited(ip)) return NextResponse.json({ ok: false, error: "Too many requests. Please call us instead." }, { status: 429 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const raw = (body ?? {}) as Record<string, unknown>;
  const data: QuoteData = { ...emptyQuote };
  for (const k of Object.keys(emptyQuote) as (keyof QuoteData)[]) {
    const v = raw[k];
    if (k === "services") data.services = Array.isArray(v) ? v.filter((x): x is string => typeof x === "string").slice(0, 10) : [];
    else if (typeof v === "string") (data as Record<string, unknown>)[k] = v.trim();
  }

  // Honeypot: pretend success for bots.
  if (data.company_website) return NextResponse.json({ ok: true });

  const errors = validate(data);
  if (Object.keys(errors).length) return NextResponse.json({ ok: false, errors }, { status: 422 });

  const payload = { type: "quote_request", submittedAt: new Date().toISOString(), ...data, company_website: undefined };
  const { QUOTE_WEBHOOK_URL, RESEND_API_KEY, QUOTE_TO_EMAIL, QUOTE_FROM_EMAIL } = process.env;
  const tasks: Promise<Response>[] = [];

  if (QUOTE_WEBHOOK_URL) {
    tasks.push(fetch(QUOTE_WEBHOOK_URL, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }));
  }
  if (RESEND_API_KEY && QUOTE_TO_EMAIL) {
    const rows = toText(data);
    tasks.push(
      fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({
          from: QUOTE_FROM_EMAIL || "PrimeCore Website <onboarding@resend.dev>",
          to: [QUOTE_TO_EMAIL],
          reply_to: data.email,
          subject: `Quote request — ${data.businessName} (${data.industry})`,
          text: rows.map(([k, v]) => `${k}: ${v}`).join("\n"),
          html: `<table cellpadding="6" style="font-family:sans-serif;font-size:14px">${rows.map(([k, v]) => `<tr><td style="color:#5d6b77">${esc(k)}</td><td>${esc(v)}</td></tr>`).join("")}</table>`,
        }),
      }),
    );
  }

  if (tasks.length === 0) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[quote] No delivery target configured — enquiry logged (dev only):", payload);
      return NextResponse.json({ ok: true, delivered: false });
    }
    console.error("[quote] No delivery target configured. Set QUOTE_WEBHOOK_URL or RESEND_API_KEY + QUOTE_TO_EMAIL.");
    return NextResponse.json({ ok: false, error: "Online enquiries are temporarily unavailable." }, { status: 503 });
  }

  const results = await Promise.allSettled(tasks);
  const delivered = results.some((r) => r.status === "fulfilled" && r.value.ok);
  if (!delivered) {
    console.error("[quote] Delivery failed", results);
    return NextResponse.json({ ok: false, error: "We couldn't send your request." }, { status: 502 });
  }
  return NextResponse.json({ ok: true, delivered: true });
}
