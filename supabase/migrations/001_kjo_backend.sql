-- Run on a dedicated Supabase project. No anonymous or authenticated direct table access.
create table if not exists public.kjo_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  status text not null default 'new' check (status in ('new','reviewing','responded','closed')),
  customer_name text not null,
  customer_email text not null,
  request_text text not null,
  artwork jsonb not null default '[]'::jsonb
);
create index if not exists kjo_requests_created_idx on public.kjo_requests(created_at desc);
create table if not exists public.kjo_content (
  id text primary key,
  description text not null check(char_length(description) between 1 and 500),
  updated_at timestamptz not null default now()
);
alter table public.kjo_requests enable row level security;
alter table public.kjo_content enable row level security;
revoke all on public.kjo_requests, public.kjo_content from public, anon, authenticated;
grant select, insert, update, delete on public.kjo_requests, public.kjo_content to service_role;

-- Atomic global quota guards against unbounded storage and mail consumption.
create or replace function public.kjo_create_request(p_name text, p_email text, p_text text)
returns uuid language plpgsql security invoker set search_path = public as $$
declare new_id uuid;
begin
  perform pg_advisory_xact_lock(765432109);
  if (select count(*) from public.kjo_requests where created_at >= now() - interval '24 hours') >= 100 then
    raise exception 'Daily request limit reached';
  end if;
  insert into public.kjo_requests(customer_name, customer_email, request_text)
  values (p_name,p_email,p_text) returning id into new_id;
  return new_id;
end;
$$;
revoke all on function public.kjo_create_request(text,text,text) from public, anon, authenticated;
grant execute on function public.kjo_create_request(text,text,text) to service_role;

-- Private storage; no public object access policies. Only the server service role may access it.
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types)
values ('kjo-artwork','kjo-artwork',false,2097152,array['application/pdf','image/png','image/jpeg'])
on conflict (id) do update set public=false,file_size_limit=2097152,allowed_mime_types=array['application/pdf','image/png','image/jpeg'];
