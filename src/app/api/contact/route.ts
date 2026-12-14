import { NextResponse } from "next/server";

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // Honeypot field for spam protection
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[0-9+\-\s()]{7,20}$/;

const MAX_BODY_BYTES = 16 * 1024; // 16 KB
const RATE_LIMIT_WINDOW_MS = 60 * 1000; // 1 minute
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipHits = new Map<string, number[]>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);

  // Prevent unbounded map growth across long-lived instances
  if (ipHits.size > 1000) {
    for (const [key, timestamps] of ipHits.entries()) {
      if (timestamps.every((ts) => now - ts >= RATE_LIMIT_WINDOW_MS)) {
        ipHits.delete(key);
      }
    }
  }
  return false;
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) return true; // Non-browser or same-origin tools without Origin
  try {
    const originHost = new URL(origin).host;
    const requestHost = request.headers.get("host");
    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL;
    const configuredHost = configuredUrl ? new URL(configuredUrl).host : null;
    return originHost === requestHost || (configuredHost !== null && originHost === configuredHost);
  } catch {
    return false;
  }
}

function sanitizeField(value: unknown): string {
  if (typeof value !== "string") return "";
  // Strip ASCII control characters except newlines/tabs
  return value.replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, "").trim();
}

export async function POST(request: Request) {
  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        { error: "Cross-origin request rejected." },
        { status: 403 }
      );
    }

    const contentType = request.headers.get("content-type") || "";
    if (!contentType.toLowerCase().includes("application/json")) {
      return NextResponse.json(
        { error: "Unsupported content type." },
        { status: 415 }
      );
    }

    const ip = getClientIp(request);
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Too many enquiries sent. Please wait a minute and try again." },
        { status: 429, headers: { "Retry-After": "60" } }
      );
    }

    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { error: "Request payload is too large." },
        { status: 413 }
      );
    }

    let body: ContactPayload;
    try {
      body = JSON.parse(rawBody) as ContactPayload;
    } catch {
      return NextResponse.json(
        { error: "Invalid request format." },
        { status: 400 }
      );
    }

    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json(
        { error: "Invalid request format." },
        { status: 400 }
      );
    }

    // Honeypot check: silently succeed for bots without processing
    const honeypot = sanitizeField(body.website);
    if (honeypot.length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const name = sanitizeField(body.name);
    const email = sanitizeField(body.email);
    const phone = sanitizeField(body.phone);
    const subject = sanitizeField(body.subject);
    const message = sanitizeField(body.message);

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { error: "Please enter a valid name (2–120 characters)." },
        { status: 400 }
      );
    }

    if (email.length > 254 || !EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (phone.length > 0 && (phone.length > 30 || !PHONE_REGEX.test(phone))) {
      return NextResponse.json(
        { error: "Please enter a valid phone number." },
        { status: 400 }
      );
    }

    if (subject.length < 2 || subject.length > 150) {
      return NextResponse.json(
        { error: "Please enter a valid subject (2–150 characters)." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { error: "Please enter a message (10–3000 characters)." },
        { status: 400 }
      );
    }

    // Optional webhook / email relay configured via environment variables
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL?.trim();
    if (webhookUrl) {
      let parsedWebhook: URL;
      try {
        parsedWebhook = new URL(webhookUrl);
      } catch {
        return NextResponse.json(
          { error: "Enquiry service is temporarily misconfigured." },
          { status: 500 }
        );
      }

      if (parsedWebhook.protocol !== "https:") {
        return NextResponse.json(
          { error: "Enquiry service requires a secure HTTPS relay." },
          { status: 500 }
        );
      }

      const relayRes = await fetch(parsedWebhook.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        signal: AbortSignal.timeout(5000),
        body: JSON.stringify({
          name,
          email,
          phone,
          subject,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!relayRes.ok) {
        return NextResponse.json(
          { error: "Unable to deliver your enquiry right now. Please try again." },
          { status: 502 }
        );
      }
    }

    return NextResponse.json(
      {
        ok: true,
        message: "Thank you for reaching out. We have received your enquiry.",
      },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Unable to process your request right now. Please try again." },
      { status: 500 }
    );
  }
}
