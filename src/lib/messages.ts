import { sql } from "./db";

export type ContactMessage = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  body: string;
  status: "new" | "read" | "archived";
};

type MessageRow = {
  id: string;
  created_at: string | Date;
  name: string;
  email: string;
  phone: string | null;
  company: string | null;
  body: string;
  status: string;
};

function mapMessage(row: MessageRow): ContactMessage {
  return {
    id: row.id,
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at),
    name: row.name,
    email: row.email,
    phone: row.phone || undefined,
    company: row.company || undefined,
    body: row.body,
    status: (row.status as ContactMessage["status"]) || "new",
  };
}

export async function listMessages(): Promise<ContactMessage[]> {
  const rows = await sql<MessageRow>(
    `select id, created_at, name, email, phone, company, body, status
     from messages
     order by created_at desc
     limit 500`,
  );
  return rows.map(mapMessage);
}

export async function appendMessage(
  message: Omit<ContactMessage, "id" | "createdAt" | "status">,
): Promise<ContactMessage> {
  const id = `msg_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  const rows = await sql<MessageRow>(
    `insert into messages (id, name, email, phone, company, body, status)
     values ($1, $2, $3, $4, $5, $6, 'new')
     returning id, created_at, name, email, phone, company, body, status`,
    [
      id,
      message.name,
      message.email,
      message.phone ?? null,
      message.company ?? null,
      message.body,
    ],
  );
  const entry = mapMessage(rows[0]!);
  console.log("[message] saved", { id: entry.id });
  return entry;
}

export async function updateMessageStatus(
  id: string,
  status: ContactMessage["status"],
): Promise<ContactMessage | null> {
  const rows = await sql<MessageRow>(
    `update messages set status = $2
     where id = $1
     returning id, created_at, name, email, phone, company, body, status`,
    [id, status],
  );
  return rows[0] ? mapMessage(rows[0]) : null;
}

export async function countNewMessages(): Promise<number> {
  const rows = await sql<{ count: string | number }>(
    `select count(*)::int as count from messages where status = 'new'`,
  );
  return Number(rows[0]?.count ?? 0);
}
