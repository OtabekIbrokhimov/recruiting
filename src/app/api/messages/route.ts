import { NextResponse } from "next/server";
import { appendMessage } from "@/lib/messages";
import {
  allowRequest,
  clientIp,
  MAX_BODY_BYTES,
  MAX_PUBLIC_POSTS_PER_WINDOW,
} from "@/lib/rate-limit";
import { canAcceptMessage } from "@/lib/submission-caps";

export const runtime = "nodejs";

type MessageBody = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  company?: unknown;
  body?: unknown;
};

const LIMITS = {
  name: 120,
  email: 254,
  phone: 40,
  company: 160,
  body: 4000,
} as const;

function asTrimmedString(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isValidPhone(phone: string): boolean {
  if (!phone) return true;
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

async function readJsonBody(request: Request): Promise<MessageBody | null> {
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
    return JSON.parse(new TextDecoder().decode(buf)) as MessageBody;
  } catch {
    throw new Error("invalid_json");
  }
}

export async function POST(request: Request) {
  const ip = clientIp(request);
  if (!allowRequest(`messages:${ip}`, MAX_PUBLIC_POSTS_PER_WINDOW)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }
  if (!(await canAcceptMessage())) {
    return NextResponse.json(
      { error: "Messages are temporarily closed. Please try again tomorrow." },
      { status: 503 },
    );
  }

  let body: MessageBody | null;
  try {
    body = await readJsonBody(request);
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }
  if (body === null) {
    return NextResponse.json({ error: "Request body too large." }, { status: 413 });
  }

  const name = asTrimmedString(body.name, LIMITS.name);
  const email = asTrimmedString(body.email, LIMITS.email);
  const phone = asTrimmedString(body.phone, LIMITS.phone);
  const company = asTrimmedString(body.company, LIMITS.company);
  const message = asTrimmedString(body.body, LIMITS.body);

  const errors: Record<string, string> = {};
  if (name.length < 2) errors.name = "Please enter your name.";
  if (!isValidEmail(email)) errors.email = "Enter a valid email address.";
  if (!isValidPhone(phone)) errors.phone = "Enter a valid phone number.";
  if (message.length < 5) errors.body = "Please write a short message.";

  if (Object.keys(errors).length > 0) {
    return NextResponse.json({ error: "Validation failed.", errors }, { status: 400 });
  }

  try {
    const saved = await appendMessage({
      name,
      email,
      phone: phone || undefined,
      company: company || undefined,
      body: message,
    });
    return NextResponse.json({ ok: true, id: saved.id });
  } catch (err) {
    console.error("[message] write failed", err);
    return NextResponse.json(
      { error: "Could not send your message. Please try again." },
      { status: 500 },
    );
  }
}
