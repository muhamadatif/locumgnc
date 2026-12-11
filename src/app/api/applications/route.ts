import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import { createApplication } from "@/lib/applications";
import { cvRoot, removeCv, saveCv } from "@/lib/cv-storage";
import { dbConfigured } from "@/lib/db";
import { getPublicVacancy } from "@/lib/public-jobs";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const MAX_FIELD_LENGTH = 5000;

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
  return entry.count > MAX_REQUESTS;
}

function clean(value: FormDataEntryValue | null) {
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
  if (!dbConfigured) {
    return NextResponse.json(
      {
        message:
          "Applications are not open yet. Please call us on 0203 697 6800 or email info@locumgnc.co.uk.",
      },
      { status: 503 },
    );
  }

  if (isRateLimited(clientKey(request))) {
    return NextResponse.json(
      {
        message:
          "Too many applications have been sent from this connection. Please try again later or call us on 0203 697 6800.",
      },
      { status: 429 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      { message: "The application could not be read. Please try again." },
      { status: 400 },
    );
  }

  // Honeypot: silently accept bot submissions without storing anything.
  if (clean(form.get("website"))) {
    return NextResponse.json({ ok: true, message: "Thank you for your application." });
  }

  const jobId = Number(form.get("jobId"));
  if (!Number.isFinite(jobId) || jobId <= 0) {
    return NextResponse.json(
      { message: "Choose a vacancy before applying." },
      { status: 400 },
    );
  }

  const job = await getPublicVacancy(jobId);
  if (!job) {
    return NextResponse.json(
      { message: "This vacancy is no longer available." },
      { status: 404 },
    );
  }

  const name = clean(form.get("name"));
  const email = clean(form.get("email"));
  const phone = clean(form.get("phone"));
  const message = clean(form.get("message"));
  const cv = form.get("cv");

  const errors: Record<string, string> = {};
  if (!name) errors.name = "Enter your full name";
  if (!email) errors.email = "Enter your email address";
  if (email && !emailPattern.test(email)) {
    errors.email = "Enter a valid email address";
  }
  if (!phone) errors.phone = "Enter your telephone number";
  if (!(cv instanceof File) || cv.size === 0) {
    errors.cv = "Attach your CV";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { message: "Please check the highlighted fields.", errors },
      { status: 422 },
    );
  }

  let savedCv;
  try {
    savedCv = await saveCv(cv as File);
  } catch (error) {
    return NextResponse.json(
      {
        message:
          error instanceof Error
            ? error.message
            : "The CV could not be uploaded. Please try again.",
      },
      { status: 422 },
    );
  }

  try {
    const applicationId = await createApplication({
      name,
      email,
      phone,
      position: job.title,
      message,
      type: "apply",
      jobId: job.jobId ?? jobId,
      cvKey: savedCv.key,
    });

    if (!applicationId) {
      await removeCv(savedCv.key);
      return NextResponse.json(
        { message: "The application could not be saved. Please try again." },
        { status: 500 },
      );
    }

    console.info(
      `[application] ${applicationId} stored for job ${jobId} (cv ${savedCv.key})`,
    );

    return NextResponse.json({
      ok: true,
      id: applicationId,
      message:
        "Thank you — your application has been received. Our team will be in touch.",
    });
  } catch (error) {
    await removeCv(savedCv.key);
    console.error("[application] Could not store the application", {
      error,
      cvRoot: cvRoot(),
      requestId: randomUUID(),
    });
    return NextResponse.json(
      {
        message:
          "Sorry, your application could not be saved. Please call us on 0203 697 6800 or email info@locumgnc.co.uk.",
      },
      { status: 500 },
    );
  }
}
