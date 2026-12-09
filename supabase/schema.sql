-- Run once in Supabase: Dashboard > SQL Editor > New query > paste > Run.

-- Admins: only users listed here can manage invitations and upload files.
create table if not exists public.admins (
    user_id uuid primary key references auth.users (id) on delete cascade
);

alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
    select exists (select 1 from public.admins where user_id = auth.uid());
$$;

-- One row per client. `data` has the same shape as src/assets/data/data.js.
create table if not exists public.invitations (
    id uuid primary key default gen_random_uuid(),
    slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$'),
    data jsonb not null default '{}'::jsonb,
    created_at timestamptz not null default now(),
    updated_at timestamptz not null default now()
);

alter table public.invitations enable row level security;

drop policy if exists "admins manage invitations" on public.invitations;
create policy "admins manage invitations" on public.invitations
    for all to authenticated
    using (public.is_admin())
    with check (public.is_admin());

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
    new.updated_at = now();
    return new;
end;
$$;

drop trigger if exists invitations_touch_updated_at on public.invitations;
create trigger invitations_touch_updated_at
    before update on public.invitations
    for each row execute function public.touch_updated_at();

-- Guests read one invitation by slug. There is no public select policy, so nobody can list all clients.
create or replace function public.get_invitation(p_slug text)
returns jsonb
language sql
stable
security definer
set search_path = public
as $$
    select data from public.invitations where slug = p_slug;
$$;

revoke all on function public.get_invitation(text) from public;
grant execute on function public.get_invitation(text) to anon, authenticated;

-- Photos and music. Public read by URL, only admins can write.
insert into storage.buckets (id, name, public)
values ('invitations', 'invitations', true)
on conflict (id) do nothing;

drop policy if exists "admins read invitation files" on storage.objects;
create policy "admins read invitation files" on storage.objects
    for select to authenticated
    using (bucket_id = 'invitations' and public.is_admin());

drop policy if exists "admins upload invitation files" on storage.objects;
create policy "admins upload invitation files" on storage.objects
    for insert to authenticated
    with check (bucket_id = 'invitations' and public.is_admin());

drop policy if exists "admins update invitation files" on storage.objects;
create policy "admins update invitation files" on storage.objects
    for update to authenticated
    using (bucket_id = 'invitations' and public.is_admin());

drop policy if exists "admins delete invitation files" on storage.objects;
create policy "admins delete invitation files" on storage.objects
    for delete to authenticated
    using (bucket_id = 'invitations' and public.is_admin());

-- After creating your user (Authentication > Users > Add user), make it the admin:
-- insert into public.admins (user_id) select id from auth.users where email = 'you@example.com';
