-- Signed-in users see the tickets sent with their own confirmed email, and can close them. Nothing else about a ticket can be changed.
create index support_tickets_email_idx on public.support_tickets (email);

grant select on public.support_tickets, public.support_replies to authenticated;
grant update (status) on public.support_tickets to authenticated;

create policy "Users see their own tickets" on public.support_tickets
  for select to authenticated
  using (email = (select lower(auth.jwt() ->> 'email')));

create policy "Users close their own tickets" on public.support_tickets
  for update to authenticated
  using (email = (select lower(auth.jwt() ->> 'email')))
  with check (email = (select lower(auth.jwt() ->> 'email')) and status = 'closed');

-- The policy above also limits this subquery to the user's own tickets.
create policy "Users see replies to their own tickets" on public.support_replies
  for select to authenticated
  using (ticket_number in (select number from public.support_tickets));
