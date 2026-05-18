
-- Companies table
create table public.companies (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sector text,
  size text,
  country text,
  city text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Profiles table
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  company_id uuid references public.companies(id) on delete set null,
  first_name text,
  last_name text,
  phone text,
  email text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.companies enable row level security;
alter table public.profiles enable row level security;

-- Profile policies: own row only
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (auth.uid() = id);
create policy "profiles_insert_own" on public.profiles
  for insert to authenticated with check (auth.uid() = id);
create policy "profiles_update_own" on public.profiles
  for update to authenticated using (auth.uid() = id);

-- Companies policies: members of the company can read/update it
create policy "companies_select_members" on public.companies
  for select to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.company_id = companies.id));
create policy "companies_insert_authenticated" on public.companies
  for insert to authenticated with check (true);
create policy "companies_update_members" on public.companies
  for update to authenticated
  using (exists (select 1 from public.profiles p where p.id = auth.uid() and p.company_id = companies.id));

-- Auto-create profile on signup using user metadata
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  new_company_id uuid;
begin
  -- Create company from metadata if provided
  if new.raw_user_meta_data ? 'company_name' then
    insert into public.companies (name, sector, size, country, city)
    values (
      new.raw_user_meta_data->>'company_name',
      new.raw_user_meta_data->>'sector',
      new.raw_user_meta_data->>'size',
      new.raw_user_meta_data->>'country',
      new.raw_user_meta_data->>'city'
    )
    returning id into new_company_id;
  end if;

  insert into public.profiles (id, company_id, first_name, last_name, phone, email)
  values (
    new.id,
    new_company_id,
    new.raw_user_meta_data->>'first_name',
    new.raw_user_meta_data->>'last_name',
    new.raw_user_meta_data->>'phone',
    new.email
  );
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

-- Updated_at triggers
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end; $$;

create trigger companies_set_updated_at before update on public.companies
  for each row execute function public.set_updated_at();
create trigger profiles_set_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();
