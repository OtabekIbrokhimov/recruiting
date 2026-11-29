"use client";

import { FormEvent, useCallback, useEffect, useState } from "react";

type Tab = "leads" | "messages";

type Lead = {
  id: string;
  createdAt: string;
  fullName: string;
  phone: string;
  email?: string;
  cdlExperience: string;
  region?: string;
  status: "new" | "read" | "archived";
};

type Message = {
  id: string;
  createdAt: string;
  name: string;
  email: string;
  phone?: string;
  company?: string;
  body: string;
  status: "new" | "read" | "archived";
};

function formatWhen(iso: string): string {
  try {
    return new Intl.DateTimeFormat("en-US", {
      dateStyle: "medium",
      timeStyle: "short",
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [tab, setTab] = useState<Tab>("leads");
  const [leads, setLeads] = useState<Lead[]>([]);
  const [messages, setMessages] = useState<Message[]>([]);
  const [leadsNew, setLeadsNew] = useState(0);
  const [messagesNew, setMessagesNew] = useState(0);
  const [loading, setLoading] = useState(false);
  const [actionError, setActionError] = useState("");
  const [localHint, setLocalHint] = useState(false);

  const refresh = useCallback(async () => {
    setLoading(true);
    setActionError("");
    try {
      const [summaryRes, leadsRes, messagesRes] = await Promise.all([
        fetch("/api/admin/summary", { credentials: "include" }),
        fetch("/api/admin/leads", { credentials: "include" }),
        fetch("/api/admin/messages", { credentials: "include" }),
      ]);
      if (
        summaryRes.status === 401 ||
        leadsRes.status === 401 ||
        messagesRes.status === 401
      ) {
        setAuthed(false);
        return;
      }
      if (!summaryRes.ok || !leadsRes.ok || !messagesRes.ok) {
        setActionError("Could not load inbox data.");
        setAuthed(true);
        return;
      }
      const summary = (await summaryRes.json()) as {
        leadsNew: number;
        messagesNew: number;
      };
      const leadsJson = (await leadsRes.json()) as { leads: Lead[] };
      const messagesJson = (await messagesRes.json()) as { messages: Message[] };
      setLeadsNew(summary.leadsNew);
      setMessagesNew(summary.messagesNew);
      setLeads(leadsJson.leads);
      setMessages(messagesJson.messages);
      setAuthed(true);
    } catch {
      setActionError("Network error loading admin data.");
      setAuthed(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    setLocalHint(
      window.location.hostname === "127.0.0.1" ||
        window.location.hostname === "localhost",
    );
    // Only probe APIs when a session cookie is present — avoids 401 noise.
    const hasSession = document.cookie
      .split(";")
      .some((c) => c.trim().startsWith("prs_admin="));
    if (hasSession) {
      void refresh();
    } else {
      setAuthed(false);
    }
  }, [refresh]);

  async function onLogin(e: FormEvent) {
    e.preventDefault();
    setLoggingIn(true);
    setLoginError("");
    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ password }),
      });
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        setLoginError(data.error || "Login failed.");
        return;
      }
      setPassword("");
      await refresh();
    } catch {
      setLoginError("Network error.");
    } finally {
      setLoggingIn(false);
    }
  }

  async function onLogout() {
    await fetch("/api/admin/logout", { method: "POST", credentials: "include" });
    setAuthed(false);
    setLeads([]);
    setMessages([]);
  }

  async function setLeadStatus(id: string, status: Lead["status"]) {
    setActionError("");
    const res = await fetch("/api/admin/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id, status }),
    });
    if (!res.ok) {
      setActionError("Could not update lead.");
      return;
    }
    await refresh();
  }

  async function setMessageStatus(id: string, status: Message["status"]) {
    setActionError("");
    const res = await fetch("/api/admin/messages", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id, status }),
    });
    if (!res.ok) {
      setActionError("Could not update message.");
      return;
    }
    await refresh();
  }

  if (authed === null) {
    return (
      <main className="mx-auto flex min-h-screen max-w-lg items-center justify-center px-5">
        <p className="text-sm text-text-muted">Checking session…</p>
      </main>
    );
  }

  if (!authed) {
    return (
      <main className="mx-auto flex min-h-screen max-w-md flex-col justify-center px-5 py-16">
        <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
          Admin
        </p>
        <h1 className="mt-3 font-display text-3xl font-bold tracking-tight">
          Prime Dispatch &amp; Recruiting
        </h1>
        <p className="mt-2 text-sm text-text-muted">
          Sign in to review driver leads and contact messages.
        </p>
        <form onSubmit={onLogin} className="mt-8 space-y-4">
          <label className="block">
            <span className="text-xs tracking-[0.14em] text-text-dim uppercase">
              Password
            </span>
            <input
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-2 w-full border border-border bg-surface px-4 py-3 text-text outline-none focus:border-accent"
              required
            />
          </label>
          {loginError ? (
            <p className="text-sm text-red-300" role="alert">
              {loginError}
            </p>
          ) : null}
          {localHint ? (
            <p className="text-xs text-text-dim">
              Local preview needs{" "}
              <code className="text-accent">ADMIN_PASSWORD</code> in the process
              environment. Production uses the Cursor Secret of the same name.
            </p>
          ) : null}
          <button
            type="submit"
            disabled={loggingIn}
            className="w-full bg-accent px-4 py-3 font-display text-sm font-semibold tracking-wide text-bg transition hover:bg-accent-hover disabled:opacity-60"
          >
            {loggingIn ? "Signing in…" : "Sign in"}
          </button>
        </form>
        <a href="/" className="mt-8 text-sm text-text-muted hover:text-accent">
          ← Back to site
        </a>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-5xl px-5 py-10 sm:px-8">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Inbox
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight">
            Admin panel
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => void refresh()}
            className="border border-border px-3 py-2 text-sm text-text-muted hover:border-accent hover:text-accent"
          >
            Refresh
          </button>
          <button
            type="button"
            onClick={() => void onLogout()}
            className="border border-border px-3 py-2 text-sm text-text-muted hover:border-accent hover:text-accent"
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="mt-8 flex gap-2 border-b border-border">
        <button
          type="button"
          onClick={() => setTab("leads")}
          className={`px-4 py-3 text-sm font-medium ${
            tab === "leads"
              ? "border-b-2 border-accent text-text"
              : "text-text-muted hover:text-text"
          }`}
        >
          Driver leads{leadsNew ? ` (${leadsNew})` : ""}
        </button>
        <button
          type="button"
          onClick={() => setTab("messages")}
          className={`px-4 py-3 text-sm font-medium ${
            tab === "messages"
              ? "border-b-2 border-accent text-text"
              : "text-text-muted hover:text-text"
          }`}
        >
          Messages{messagesNew ? ` (${messagesNew})` : ""}
        </button>
      </div>

      {actionError ? (
        <p className="mt-4 text-sm text-red-300" role="alert">
          {actionError}
        </p>
      ) : null}
      {loading ? (
        <p className="mt-6 text-sm text-text-muted">Loading…</p>
      ) : null}

      {tab === "leads" ? (
        <ul className="mt-6 space-y-4">
          {leads.length === 0 && !loading ? (
            <li className="text-sm text-text-muted">No driver leads yet.</li>
          ) : null}
          {leads.map((lead) => (
            <li
              key={lead.id}
              className="border border-border bg-bg-elevated/80 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold">
                    {lead.fullName}
                  </p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-text-dim">
                    <span>{formatWhen(lead.createdAt)}</span>
                    <span
                      className={`status-chip ${lead.status === "new" ? "status-chip--new" : ""}`}
                    >
                      {lead.status}
                    </span>
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {lead.status !== "read" ? (
                    <button
                      type="button"
                      onClick={() => void setLeadStatus(lead.id, "read")}
                      className="border border-border px-2 py-1 text-xs text-text-muted hover:border-accent hover:text-accent"
                    >
                      Mark read
                    </button>
                  ) : null}
                  {lead.status !== "archived" ? (
                    <button
                      type="button"
                      onClick={() => void setLeadStatus(lead.id, "archived")}
                      className="border border-border px-2 py-1 text-xs text-text-muted hover:border-accent hover:text-accent"
                    >
                      Archive
                    </button>
                  ) : null}
                </div>
              </div>
              <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-text-dim">Phone</dt>
                  <dd>
                    <a className="text-accent hover:text-accent-hover" href={`tel:${lead.phone}`}>
                      {lead.phone}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-text-dim">Email</dt>
                  <dd>
                    {lead.email ? (
                      <a
                        className="text-accent hover:text-accent-hover"
                        href={`mailto:${lead.email}`}
                      >
                        {lead.email}
                      </a>
                    ) : (
                      "—"
                    )}
                  </dd>
                </div>
                <div>
                  <dt className="text-text-dim">CDL / experience</dt>
                  <dd className="text-text-muted">{lead.cdlExperience}</dd>
                </div>
                <div>
                  <dt className="text-text-dim">Region</dt>
                  <dd className="text-text-muted">{lead.region || "—"}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="mt-6 space-y-4">
          {messages.length === 0 && !loading ? (
            <li className="text-sm text-text-muted">No messages yet.</li>
          ) : null}
          {messages.map((msg) => (
            <li
              key={msg.id}
              className="border border-border bg-bg-elevated/80 p-5"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="font-display text-lg font-semibold">{msg.name}</p>
                  <p className="mt-1 flex flex-wrap items-center gap-2 text-xs text-text-dim">
                    <span>{formatWhen(msg.createdAt)}</span>
                    <span
                      className={`status-chip ${msg.status === "new" ? "status-chip--new" : ""}`}
                    >
                      {msg.status}
                    </span>
                    {msg.company ? <span>· {msg.company}</span> : null}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {msg.status !== "read" ? (
                    <button
                      type="button"
                      onClick={() => void setMessageStatus(msg.id, "read")}
                      className="border border-border px-2 py-1 text-xs text-text-muted hover:border-accent hover:text-accent"
                    >
                      Mark read
                    </button>
                  ) : null}
                  {msg.status !== "archived" ? (
                    <button
                      type="button"
                      onClick={() => void setMessageStatus(msg.id, "archived")}
                      className="border border-border px-2 py-1 text-xs text-text-muted hover:border-accent hover:text-accent"
                    >
                      Archive
                    </button>
                  ) : null}
                </div>
              </div>
              <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-text-dim">Email</dt>
                  <dd>
                    <a
                      className="text-accent hover:text-accent-hover"
                      href={`mailto:${msg.email}`}
                    >
                      {msg.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className="text-text-dim">Phone</dt>
                  <dd>
                    {msg.phone ? (
                      <a
                        className="text-accent hover:text-accent-hover"
                        href={`tel:${msg.phone}`}
                      >
                        {msg.phone}
                      </a>
                    ) : (
                      "—"
                    )}
                  </dd>
                </div>
              </dl>
              <p className="mt-4 whitespace-pre-wrap text-sm leading-relaxed text-text-muted">
                {msg.body}
              </p>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
