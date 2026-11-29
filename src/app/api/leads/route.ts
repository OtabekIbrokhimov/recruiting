import { NextResponse } from "next/server";
import { appendLead } from "@/lib/leads";

type LeadBody = {
  fullName?: unknown;
  phone?: unknown;
  email?: unknown;
  cdlExperience?: unknown;
  region?: unknown;
};

function asTrimmedString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

function isValidPhone(phone: string): boolean {
  const digits = phone.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export async function POST(request: Request) {
  let body: LeadBody;
  try {
    body = (await request.json()) as LeadBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  const fullName = asTrimmedString(body.fullName);
  const phone = asTrimmedString(body.phone);
  const email = asTrimmedString(body.email);
  const cdlExperience = asTrimmedString(body.cdlExperience);
  const region = asTrimmedString(body.region);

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
