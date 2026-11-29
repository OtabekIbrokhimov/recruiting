create table if not exists admin_sessions (
  jti text primary key,
  expires_at timestamptz not null,
  revoked_at timestamptz
);

create index if not exists admin_sessions_expires_at_idx on admin_sessions (expires_at);
