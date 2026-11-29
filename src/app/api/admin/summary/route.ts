import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { countNewLeads } from "@/lib/leads";
import { countNewMessages } from "@/lib/messages";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const [leadsNew, messagesNew] = await Promise.all([
    countNewLeads(),
    countNewMessages(),
  ]);
  return NextResponse.json(
    { leadsNew, messagesNew },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
