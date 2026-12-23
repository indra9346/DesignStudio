-- Square Feet Design Studio: database setup.
-- Additive only. Every object is prefixed sqft_ so it can share a Supabase
-- project with other sites. Safe to run more than once.

create table if not exists public.sqft_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  added_at timestamptz not null default now()
);

create table if not exists public.sqft_content (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('settings','project','course','post','testimonial')),
  slug text not null check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
  position int not null default 0,
  published boolean not null default true,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  unique (type, slug)
);

create table if not exists public.sqft_leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  kind text not null check (kind in ('project','course','internship','guide','estimate')),
  name text not null check (char_length(name) between 2 and 120),
  phone text check (phone is null or char_length(phone) between 7 and 24),
  email text check (email is null or char_length(email) between 5 and 160),
  details jsonb not null default '{}'::jsonb check (pg_column_size(details) < 12000),
  resume_path text check (resume_path is null or char_length(resume_path) < 200),
  status text not null default 'new' check (status in ('new','contacted','won','closed')),
  notes text,
  check (phone is not null or email is not null)
);
create index if not exists sqft_leads_created_idx on public.sqft_leads (created_at desc);

alter table public.sqft_admins enable row level security;
alter table public.sqft_content enable row level security;
alter table public.sqft_leads enable row level security;

create or replace function public.sqft_is_admin() returns boolean
language sql stable security definer set search_path = '' as
$$ select exists (select 1 from public.sqft_admins where user_id = (select auth.uid())) $$;

-- Slow down form spam: at most 5 enquiries per phone or email in an hour,
-- and visitors can never set status or notes themselves.
create or replace function public.sqft_guard_lead() returns trigger
language plpgsql security definer set search_path = '' as $$
begin
  new.status := 'new'; new.notes := null; new.created_at := now();
  if (select count(*) from public.sqft_leads
      where created_at > now() - interval '1 hour'
        and ((new.phone is not null and phone = new.phone) or (new.email is not null and email = new.email))) >= 5 then
    raise exception 'sqft_too_many';
  end if;
  return new;
end $$;
revoke execute on function public.sqft_guard_lead() from public, anon, authenticated;

drop trigger if exists sqft_guard_lead on public.sqft_leads;
create trigger sqft_guard_lead before insert on public.sqft_leads
  for each row execute function public.sqft_guard_lead();

drop policy if exists sqft_content_read on public.sqft_content;
create policy sqft_content_read on public.sqft_content for select to anon, authenticated
  using (published or (select public.sqft_is_admin()));
drop policy if exists sqft_content_write on public.sqft_content;
create policy sqft_content_write on public.sqft_content for all to authenticated
  using ((select public.sqft_is_admin())) with check ((select public.sqft_is_admin()));

drop policy if exists sqft_leads_add on public.sqft_leads;
create policy sqft_leads_add on public.sqft_leads for insert to anon, authenticated with check (true);
drop policy if exists sqft_leads_read on public.sqft_leads;
create policy sqft_leads_read on public.sqft_leads for select to authenticated using ((select public.sqft_is_admin()));
drop policy if exists sqft_leads_edit on public.sqft_leads;
create policy sqft_leads_edit on public.sqft_leads for update to authenticated
  using ((select public.sqft_is_admin())) with check ((select public.sqft_is_admin()));
drop policy if exists sqft_leads_remove on public.sqft_leads;
create policy sqft_leads_remove on public.sqft_leads for delete to authenticated using ((select public.sqft_is_admin()));

drop policy if exists sqft_admins_self on public.sqft_admins;
create policy sqft_admins_self on public.sqft_admins for select to authenticated using (user_id = (select auth.uid()));

grant select on public.sqft_content to anon, authenticated;
grant insert, update, delete on public.sqft_content to authenticated;
grant insert on public.sqft_leads to anon, authenticated;
grant select, update, delete on public.sqft_leads to authenticated;
grant select on public.sqft_admins to authenticated;
grant execute on function public.sqft_is_admin() to anon, authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types) values
  ('sqft-media','sqft-media',true,10485760,array['image/webp','image/jpeg','image/png','image/avif']),
  ('sqft-resumes','sqft-resumes',false,4194304,array['application/pdf','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document'])
on conflict (id) do nothing;

drop policy if exists sqft_media_write on storage.objects;
create policy sqft_media_write on storage.objects for all to authenticated
  using (bucket_id = 'sqft-media' and (select public.sqft_is_admin()))
  with check (bucket_id = 'sqft-media' and (select public.sqft_is_admin()));
drop policy if exists sqft_resume_add on storage.objects;
create policy sqft_resume_add on storage.objects for insert to anon, authenticated
  with check (bucket_id = 'sqft-resumes' and name ~ '^[0-9a-f-]{36}\.(pdf|doc|docx)$');
drop policy if exists sqft_resume_read on storage.objects;
create policy sqft_resume_read on storage.objects for select to authenticated
  using (bucket_id = 'sqft-resumes' and (select public.sqft_is_admin()));
drop policy if exists sqft_resume_remove on storage.objects;
create policy sqft_resume_remove on storage.objects for delete to authenticated
  using (bucket_id = 'sqft-resumes' and (select public.sqft_is_admin()));

select 'sqft ready' as result;
