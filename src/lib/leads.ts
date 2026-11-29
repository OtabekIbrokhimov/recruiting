import { sql } from "./db";

export type DriverLead = {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email?: string;
  cdlExperience: string;
  region?: string;
  status: "new" | "read" | "archived";
};

type LeadRow = {
  id: string;
  created_at: string | Date;
  full_name: string;
  phone: string;
  email: string | null;
  cdl_experience: string;
  region: string | null;
  status: string;
};

function mapLead(row: LeadRow): DriverLead {
  return {
    id: row.id,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
    fullName: row.full_name,
    phone: row.phone,
    email: row.email || undefined,
    cdlExperience: row.cdl_experience,
    region: row.region || undefined,
    status: (row.status as DriverLead["status"]) || "new",
  };
}

export async function listLeads(): Promise<DriverLead[]> {
  const rows = await sql<LeadRow>(
    `select id, created_at, full_name, phone, email, cdl_experience, region, status
     from leads
     order by created_at desc
     limit 500`,
  );
  return rows.map(mapLead);
}

export async function appendLead(
  lead: Omit<DriverLead, "id" | "createdAt" | "status">,
): Promise<DriverLead> {
  const id = `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const rows = await sql<LeadRow>(
    `insert into leads (id, full_name, phone, email, cdl_experience, region, status)
     values ($1, $2, $3, $4, $5, $6, 'new')
     returning id, created_at, full_name, phone, email, cdl_experience, region, status`,
    [
      id,
      lead.fullName,
      lead.phone,
      lead.email ?? null,
      lead.cdlExperience,
      lead.region ?? null,
    ],
  );
  const entry = mapLead(rows[0]!);
  console.log("[lead] saved", { id: entry.id });
  return entry;
}

export async function updateLeadStatus(
  id: string,
  status: DriverLead["status"],
): Promise<DriverLead | null> {
  const rows = await sql<LeadRow>(
    `update leads set status = $2
     where id = $1
     returning id, created_at, full_name, phone, email, cdl_experience, region, status`,
    [id, status],
  );
  return rows[0] ? mapLead(rows[0]) : null;
}

export async function countNewLeads(): Promise<number> {
  const rows = await sql<{ count: string | number }>(
    `select count(*)::int as count from leads where status = 'new'`,
  );
  return Number(rows[0]?.count ?? 0);
}
