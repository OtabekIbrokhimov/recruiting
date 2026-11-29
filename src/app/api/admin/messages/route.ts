import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import {
  listMessages,
  updateMessageStatus,
  type ContactMessage,
} from "@/lib/messages";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const messages = await listMessages();
  return NextResponse.json(
    { messages },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let id = "";
  let status: ContactMessage["status"] | "" = "";
  try {
    const json = (await request.json()) as { id?: unknown; status?: unknown };
    id = typeof json.id === "string" ? json.id.trim() : "";
    status =
      json.status === "new" || json.status === "read" || json.status === "archived"
        ? json.status
        : "";
  } catch {
    return NextResponse.json({ error: "Invalid JSON body." }, { status: 400 });
  }

  if (!id || !status) {
    return NextResponse.json({ error: "id and status required." }, { status: 400 });
  }

  const message = await updateMessageStatus(id, status);
  if (!message) {
    return NextResponse.json({ error: "Message not found." }, { status: 404 });
  }
  return NextResponse.json(
    { message },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
