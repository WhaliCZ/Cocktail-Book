create table cocktails (
  id uuid default gen_random_uuid() primary key,
  bar_name text not null default 'Neznámý bar',
  menu_name text not null default 'Hlavní menu',
  menu_photo_uri text not null default '',
  name text not null,
  preparation text not null check (
    preparation in ('shake','build','dirty shake','throw','swizzle','stir')
  ),
  glass text not null,
  ingredients jsonb not null default '[]',
  garnish text default '',
  notes text default '',
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table cocktails enable row level security;
create policy "Public read"   on cocktails for select using (true);
create policy "Public insert" on cocktails for insert with check (true);
create policy "Public update" on cocktails for update using (true);
create policy "Public delete" on cocktails for delete using (true);

create or replace function update_updated_at()
returns trigger as $$
begin new.updated_at = now(); return new; end;
$$ language plpgsql;

create trigger set_updated_at
before update on cocktails
for each row execute function update_updated_at();
