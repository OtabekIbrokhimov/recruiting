import { sql } from "./db";

const DAILY_LEAD_CAP = 250;
const DAILY_MESSAGE_CAP = 250;

export async function canAcceptLead(): Promise<boolean> {
  const rows = await sql<{ count: string | number }>(
    `select count(*)::int as count from leads where created_at > now() - interval '1 day'`,
  );
  return Number(rows[0]?.count ?? 0) < DAILY_LEAD_CAP;
}

export async function canAcceptMessage(): Promise<boolean> {
  const rows = await sql<{ count: string | number }>(
    `select count(*)::int as count from messages where created_at > now() - interval '1 day'`,
  );
  return Number(rows[0]?.count ?? 0) < DAILY_MESSAGE_CAP;
}
