drop policy "Enable for update Auth" on "public"."users";

set check_function_bodies = off;

CREATE OR REPLACE FUNCTION public.decrement_product_quantity(product_id bigint, quantity bigint)
 RETURNS void
 LANGUAGE plpgsql
AS $function$
begin
  update product
  set "maxQuantity"="maxQuantity"-quantity
  where id =product_id and "maxQuantity" >=quantity;
end;
$function$
;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
AS $function$
begin
  if new.raw_user_meta_data->>'avatar_url' is null or new.  raw_app_meta_data->>'avatar_url'=''then 
    new.raw_app_meta_data=jsonb_set(new.raw_user_meta_data,'{avatar_url}','"https://thumbs.dreamstime.com/b/user-profile-icon-vector-avatar-portrait-symbol-flat-shape-person-sign-logo-black-silhouette-isolated-white-background-user-196187742.jpg"'::jsonb);
  end if;
  insert into public.users(id,email,avatar_url)
  values(new.id,new.email,new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$function$
;


  create policy "Enable update for authenticated users "
  on "public"."users"
  as permissive
  for update
  to authenticated
using (true)
with check (true);



