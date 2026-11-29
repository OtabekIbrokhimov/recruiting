import { NextResponse } from "next/server";
import { appendLead } from "@/lib/leads";
import {
  allowRequest,
  clientIp,
  MAX_BODY_BYTES,
  MAX_PUBLIC_POSTS_PER_WINDOW,
} from "@/lib/rate-limit";
import { canAcceptLead } from "@/lib/submission-caps";

export const runtime = "nodejs";

type LeadBody = {
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  cdlExperience?: unknown;
  region?: unknown;
};

const LIMITS = {
  fullName: 120,
  phone: 40,
  email: 254,
  cdlExperience: 500,
  region: 200,
} as const;

function asTrimmedString(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

async function readJsonBody(request: Request): Promise<LeadBody | null> {
  const lengthHeader = request.headers.get("content-length");
  if (lengthHeader) {
    const length = Number(lengthHeader);
    if (Number.isFinite(length) && length > MAX_BODY_BYTES) {
      return null;
    }
  }
  const buf = await request.arrayBuffer();
  if (buf.byteLength > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(new TextDecoder().decode(buf)) as LeadBody;
  } catch {
    throw new Error("invalid_json");
  }
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!allowRequest(`leads:${ip}`, MAX_PUBLIC_POSTS_PER_WINDOW)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }
  if (!(await canAcceptLead())) {
    return NextResponse.json(
      { error: "Applications are temporarily closed. Please try again tomorrow." },
      { status: 503 },
    );
  }

  let body: LeadBody | null;
  try {
    body = await readJsonBody(request);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  if (body === null) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  const fullName = asTrimmedString(body.fullName, LIMITS.fullName);
  const phone = asTrimmedString(body.phone, LIMITS.phone);
  const email = asTrimmedString(body.email, LIMITS.email);
  const cdlExperience = asTrimmedString(
    body.cdlExperience,
    LIMITS.cdlExperience,
  );
  const region = asTrimmedString(body.region, LIMITS.region);

  const errors: Record<string, string> = {};

  if (fullName.length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  if (!isValidPhone(phone)) {
    errors.phone = "Enter a valid phone number (at least 10 digits).";
  }
  if (email && !isValidEmail(email)) {
    errors.email = "Enter a valid email address.";
  }
  if (cdlExperience.length < 2) {
    errors.cdlExperience = "Tell us your CDL type or experience.";
  }

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
  }

  try {
    const lead = await appendLead({
      fullName,
      phone,
      email: email || undefined,
      cdlExperience,
      region: region || undefined,
    });
    return NextResponse.json({ ok: true, id: lead.id });
  } catch (err) {
    console.error("[lead] write failed", err);
    return NextResponse.json(
      { error: "Could not save your application. Please try again." },
      { status: 500 },
    );
  }
}
