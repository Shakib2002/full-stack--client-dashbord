-- Create profiles table
create table public.profiles (
  id uuid references auth.users on delete cascade not null primary key,
  first_name text,
  last_name text,
  full_name text,
  avatar_url text,
  updated_at timestamp with time zone default now()
);

-- Create orders table
create table public.orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references public.profiles(id) on delete cascade not null,
  title text not null,
  status text not null check (status in ('active', 'draft', 'expired', 'closed')),
  content_type text not null,
  word_count integer,
  price numeric(10,2),
  document_url text,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Set up Row Level Security (RLS)
alter table public.profiles enable row level security;
alter table public.orders enable row level security;

-- Profiles: Users can view and update their own profile
create policy "Users can view own profile." on profiles
  for select using (auth.uid() = id);

create policy "Users can update own profile." on profiles
  for update using (auth.uid() = id);

-- Orders: Users can view and modify only their own orders
create policy "Users can view own orders." on orders
  for select using (auth.uid() = user_id);

create policy "Users can insert own orders." on orders
  for insert with check (auth.uid() = user_id);

create policy "Users can update own orders." on orders
  for update using (auth.uid() = user_id);

create policy "Users can delete own orders." on orders
  for delete using (auth.uid() = user_id);

-- Setup to create profile on user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
