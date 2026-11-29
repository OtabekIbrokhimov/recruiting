import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";

export type DriverLead = {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email?: string;
  cdlExperience: string;
  region?: string;
};

const DATA_DIR = path.join(process.cwd(), "data");
const LEADS_FILE = path.join(DATA_DIR, "leads.json");

async function ensureStore(): Promise<void> {
  await mkdir(DATA_DIR, { recursive: true });
  try {
    await readFile(LEADS_FILE, "utf8");
  } catch {
    await writeFile(LEADS_FILE, "[]\n", "utf8");
  }
}

export async function readLeads(): Promise<DriverLead[]> {
  await ensureStore();
  const raw = await readFile(LEADS_FILE, "utf8");
  try {
    const parsed = JSON.parse(raw) as DriverLead[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function appendLead(
  lead: Omit<DriverLead, "id" | "createdAt">,
): Promise<DriverLead> {
  const leads = await readLeads();
  const entry: DriverLead = {
    id: `lead_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    createdAt: new Date().toISOString(),
    ...lead,
  };
  leads.push(entry);
  await writeFile(LEADS_FILE, `${JSON.stringify(leads, null, 2)}\n`, "utf8");
  console.log("[lead] saved", { id: entry.id });
  return entry;
}
