create table public.appointment_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 80),
  phone text not null check (phone ~ '^\+?[0-9]{10,13}$'),
  treatment text not null check (char_length(treatment) between 1 and 100),
  preferred_date date not null
);

alter table public.appointment_requests enable row level security;

revoke all on public.appointment_requests from anon, authenticated;
grant select, insert on public.appointment_requests to service_role;
