import { NextResponse } from "next/server";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type FormName = "organisations" | "professionals" | "contact";

const forms: Record<
  FormName,
  { fields: readonly string[]; required: readonly string[] }
> = {
  organisations: {
    fields: ["name", "organisation", "email", "phone", "specialty", "message"],
    required: ["name", "organisation", "email", "message"],
  },
  professionals: {
    fields: ["name", "email", "phone", "role", "specialty", "location", "message"],
    required: ["name", "email", "phone", "role"],
  },
  contact: {
    fields: ["name", "email", "phone", "enquiryType", "message"],
    required: ["name", "email", "enquiryType", "message"],
  },
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_FIELD_LENGTH = 5000;

// Lightweight in-memory rate limit. Good enough for a single Node process;
// move to a shared store if the site is scaled across several instances.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 6;
const attempts = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string) {
  const now = Date.now();
  const entry = attempts.get(key);

  if (!entry || entry.resetAt < now) {
    attempts.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  entry.count += 1;

  if (attempts.size > 500) {
    for (const [attemptKey, attempt] of attempts) {
      if (attempt.resetAt < now) attempts.delete(attemptKey);
    }
  }

  return entry.count > MAX_REQUESTS;
}

function clean(value: unknown) {
  if (typeof value !== "string") return "";
  return value
    .replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "")
    .trim()
    .slice(0, MAX_FIELD_LENGTH);
}

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "unknown";
}

export async function POST(request: Request) {
  const key = clientKey(request);

  if (isRateLimited(key)) {
    return NextResponse.json(
      {
        message:
          "Too many enquiries have been sent from this connection. Please try again later or call us on 0203 697 6800.",
      },
      { status: 429 },
    );
  }

  let body: { form?: unknown; fields?: unknown; website?: unknown };

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { message: "The enquiry could not be read. Please try again." },
      { status: 400 },
    );
  }

  // Honeypot: silently accept bot submissions without storing anything.
  if (clean(body.website)) {
    return NextResponse.json({ ok: true, message: "Thank you for your enquiry." });
  }

  const formName = body.form as FormName;

  if (!formName || !(formName in forms)) {
    return NextResponse.json(
      { message: "Unknown enquiry form." },
      { status: 400 },
    );
  }

  const rawFields =
    body.fields && typeof body.fields === "object"
      ? (body.fields as Record<string, unknown>)
      : {};

  const schema = forms[formName];
  const fields: Record<string, string> = {};
  const errors: Record<string, string> = {};

  for (const field of schema.fields) {
    fields[field] = clean(rawFields[field]);
  }

  for (const field of schema.required) {
    if (!fields[field]) {
      errors[field] =
        field === "email"
          ? "An email address is required"
          : `${field.charAt(0).toUpperCase()}${field.slice(1)} is required`;
    }
  }

  if (fields.email && !emailPattern.test(fields.email)) {
    errors.email = "Enter a valid email address";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { message: "Please check the highlighted fields.", errors },
      { status: 422 },
    );
  }

  const record = {
    id: randomUUID(),
    createdAt: new Date().toISOString(),
    form: formName,
    fields,
  };

  try {
    const storeDir =
      process.env.ENQUIRY_STORE_DIR ?? path.join(process.cwd(), "data");
    await mkdir(storeDir, { recursive: true });
    await appendFile(
      path.join(storeDir, "enquiries.jsonl"),
      `${JSON.stringify(record)}\n`,
      "utf8",
    );
  } catch (error) {
    console.error("[enquiry] Could not write the enquiry to disk", error);
    return NextResponse.json(
      {
        message:
          "Sorry, your enquiry could not be saved. Please call us on 0203 697 6800 or email info@locumgnc.co.uk.",
      },
      { status: 500 },
    );
  }

  // Optional: forward the enquiry to an email/automation service such as Zapier,
  // Make, n8n or a transactional-email API. Storage above still applies.
  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (webhook) {
    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      await fetch(webhook, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        signal: controller.signal,
      });
      clearTimeout(timeout);
    } catch (error) {
      console.error("[enquiry] Webhook delivery failed", error);
    }
  }

  return NextResponse.json({
    ok: true,
    message:
      "Thank you — your enquiry has been received. Our team will be in touch shortly.",
  });
}
