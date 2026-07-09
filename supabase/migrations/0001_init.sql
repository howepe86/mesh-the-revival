-- Mesh initial schema
-- Group-to-group social connection app.
--
-- Apply with the Supabase CLI:
--   supabase db push
-- or paste into the Supabase Dashboard → SQL Editor.
--
-- Notes:
--  * Auth is handled by Supabase Auth (auth.users). `profiles` extends it 1:1.
--  * "Mesh" = a match between two groups; it opens a shared chat.
--  * Row Level Security is enabled with sensible starter policies. Tighten
--    before production (these assume membership-based access).

-- Extensions ----------------------------------------------------------------
create extension if not exists "uuid-ossp";

-- Profiles (1:1 with auth.users) --------------------------------------------
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  username text unique,
  full_name text,
  age int,
  gender text,
  location text,
  hometown text,
  occupation text,
  school text,
  bio text,
  main_image text,
  gallery text[] default '{}',
  interests text[] default '{}',
  verified boolean default false,
  linked_apps jsonb default '{}'::jsonb,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

-- Groups --------------------------------------------------------------------
create table if not exists public.groups (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  tagline text,
  description text,
  neighborhood text,
  location text,
  avatar text,
  tags text[] default '{}',
  interests text[] default '{}',
  min_age int,
  max_age int,
  gender text check (gender in ('men', 'women', 'coed')),
  created_by uuid references public.profiles (id) on delete set null,
  created_at timestamptz default now()
);

-- Group membership (many-to-many) -------------------------------------------
create table if not exists public.group_members (
  group_id uuid references public.groups (id) on delete cascade,
  user_id uuid references public.profiles (id) on delete cascade,
  role text not null default 'member' check (role in ('owner', 'admin', 'member')),
  joined_at timestamptz default now(),
  primary key (group_id, user_id)
);

-- Meshes (a match between two groups) ---------------------------------------
create table if not exists public.meshes (
  id uuid primary key default uuid_generate_v4(),
  group_a uuid not null references public.groups (id) on delete cascade,
  group_b uuid not null references public.groups (id) on delete cascade,
  status text not null default 'active' check (status in ('active', 'archived')),
  created_at timestamptz default now(),
  unique (group_a, group_b),
  check (group_a <> group_b)
);

-- Chats (one per mesh) ------------------------------------------------------
create table if not exists public.chats (
  id uuid primary key default uuid_generate_v4(),
  mesh_id uuid not null references public.meshes (id) on delete cascade,
  created_at timestamptz default now(),
  unique (mesh_id)
);

-- Messages ------------------------------------------------------------------
create table if not exists public.messages (
  id uuid primary key default uuid_generate_v4(),
  chat_id uuid not null references public.chats (id) on delete cascade,
  sender_id uuid references public.profiles (id) on delete set null,
  body text,
  kind text not null default 'text' check (kind in ('text', 'image', 'gif', 'poll', 'event', 'payment')),
  metadata jsonb default '{}'::jsonb,
  created_at timestamptz default now()
);

create index if not exists messages_chat_id_created_at_idx
  on public.messages (chat_id, created_at);

-- updated_at trigger for profiles -------------------------------------------
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

drop trigger if exists profiles_set_updated_at on public.profiles;
create trigger profiles_set_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- Auto-create a profile row when a user signs up ----------------------------
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, username)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', ''),
    coalesce(new.raw_user_meta_data ->> 'username', split_part(new.email, '@', 1))
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- Row Level Security --------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.groups enable row level security;
alter table public.group_members enable row level security;
alter table public.meshes enable row level security;
alter table public.chats enable row level security;
alter table public.messages enable row level security;

-- Profiles: readable by all authenticated users; writable only by owner.
drop policy if exists "profiles_read" on public.profiles;
create policy "profiles_read" on public.profiles
  for select using (auth.role() = 'authenticated');

drop policy if exists "profiles_upsert_self" on public.profiles;
create policy "profiles_upsert_self" on public.profiles
  for insert with check (auth.uid() = id);

drop policy if exists "profiles_update_self" on public.profiles;
create policy "profiles_update_self" on public.profiles
  for update using (auth.uid() = id);

-- Groups: any authenticated user can read + create.
drop policy if exists "groups_read" on public.groups;
create policy "groups_read" on public.groups
  for select using (auth.role() = 'authenticated');

drop policy if exists "groups_insert" on public.groups;
create policy "groups_insert" on public.groups
  for insert with check (auth.uid() = created_by);

-- Group members: members can see their group's roster.
drop policy if exists "group_members_read" on public.group_members;
create policy "group_members_read" on public.group_members
  for select using (
    exists (
      select 1 from public.group_members gm
      where gm.group_id = group_members.group_id and gm.user_id = auth.uid()
    )
  );

drop policy if exists "group_members_join_self" on public.group_members;
create policy "group_members_join_self" on public.group_members
  for insert with check (auth.uid() = user_id);

-- Messages: only members of either meshed group can read/send.
drop policy if exists "messages_read" on public.messages;
create policy "messages_read" on public.messages
  for select using (
    exists (
      select 1
      from public.chats c
      join public.meshes m on m.id = c.mesh_id
      join public.group_members gm
        on gm.group_id in (m.group_a, m.group_b)
      where c.id = messages.chat_id and gm.user_id = auth.uid()
    )
  );

drop policy if exists "messages_send" on public.messages;
create policy "messages_send" on public.messages
  for insert with check (auth.uid() = sender_id);
