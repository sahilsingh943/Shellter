create table public.support_tickets (
  number text primary key check (number ~ '^SH-[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$'),
  email text not null check (email = lower(email) and char_length(email) <= 254 and email ~ '^[^\s@]+@[^\s@]+$'),
  topic text not null check (topic in ('account', 'early-access', 'desktop', 'shell-store', 'other')),
  subject text not null check (char_length(trim(subject)) between 1 and 120),
  message text not null check (char_length(trim(message)) between 1 and 2000),
  status text not null default 'open' check (status in ('open', 'in_progress', 'answered', 'closed')),
  created_at timestamptz not null default now()
);

create index support_tickets_created_at_idx on public.support_tickets (created_at);

-- Support answers by adding a row here, for example in the dashboard's Table Editor.
create table public.support_replies (
  id bigint generated always as identity primary key,
  ticket_number text not null references public.support_tickets (number) on delete cascade,
  message text not null check (char_length(trim(message)) between 1 and 4000),
  created_at timestamptz not null default now()
);

create index support_replies_ticket_number_idx on public.support_replies (ticket_number);

create function public.mark_ticket_answered() returns trigger
language plpgsql
set search_path = ''
as $$
begin
  update public.support_tickets set status = 'answered' where number = new.ticket_number and status <> 'closed';
  return new;
end;
$$;

revoke all on function public.mark_ticket_answered() from public, anon, authenticated;

create trigger mark_ticket_answered after insert on public.support_replies
  for each row execute function public.mark_ticket_answered();

alter table public.support_tickets enable row level security;
alter table public.support_replies enable row level security;

-- Only the support-ticket function reads these for visitors, with the secret key. No policies and no grants keep everyone else out.
revoke all on public.support_tickets, public.support_replies from anon, authenticated;
grant select, insert, update on public.support_tickets, public.support_replies to service_role;
