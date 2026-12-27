create table public.access_requests (
  id bigint generated always as identity primary key,
  name text not null check (char_length(trim(name)) between 1 and 100),
  email text not null unique check (email = lower(email) and char_length(email) <= 254 and email ~ '^[^\s@]+@[^\s@]+$'),
  system text not null check (system in ('windows', 'macos', 'linux', 'shellter')),
  purpose text not null default '' check (char_length(purpose) <= 500),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.access_requests enable row level security;

-- Only the request-access function touches this table, with the secret key. No policies and no grants keep visitors out.
revoke all on public.access_requests from anon, authenticated;
grant select, insert, update on public.access_requests to service_role;

create index access_requests_created_at_idx on public.access_requests (created_at);
