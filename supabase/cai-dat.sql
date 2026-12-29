-- Chạy một lần trong Supabase: SQL Editor > New query > dán toàn bộ > Run.
-- Chạy lại nhiều lần cũng không mất dữ liệu.

create table if not exists public.app_state (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  key text not null check (length(key) <= 200),
  value text not null check (octet_length(value) <= 2000000),
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

create table if not exists public.documents (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  collection text not null check (length(collection) <= 500),
  id text not null check (length(id) <= 200),
  data jsonb not null check (octet_length(data::text) <= 200000),
  updated_at timestamptz not null default now(),
  primary key (user_id, collection, id)
);

-- Mỗi tài khoản chỉ đọc và ghi được dữ liệu của chính mình.
alter table public.app_state enable row level security;
alter table public.documents enable row level security;

drop policy if exists "chi du lieu cua minh" on public.app_state;
create policy "chi du lieu cua minh" on public.app_state for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

drop policy if exists "chi du lieu cua minh" on public.documents;
create policy "chi du lieu cua minh" on public.documents for all to authenticated
  using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Người chưa đăng nhập không được đụng vào bảng nào.
revoke all on public.app_state, public.documents from anon;
grant select, insert, update, delete on public.app_state, public.documents to authenticated;
