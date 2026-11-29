import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/admin-auth";
import { listLeads, updateLeadStatus, type DriverLead } from "@/lib/leads";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const leads = await listLeads();
  return NextResponse.json(
    { leads },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest(request))) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }

  let id = "";
  let status: DriverLead["status"] | "" = "";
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

  const lead = await updateLeadStatus(id, status);
  if (!lead) {
    return NextResponse.json({ error: "Lead not found." }, { status: 404 });
  }
  return NextResponse.json(
    { lead },
    { headers: { "Cache-Control": "private, no-store" } },
  );
}
