
  create policy "Enable for update Auth"
  on "public"."users"
  as permissive
  for update
  to authenticated
using (true)
with check (true);



