-- 1. SERVICES
create table public.services (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  duration_minutes int not null check (duration_minutes > 0),
  price numeric(10, 2) not null check (price >= 0),
  is_active boolean not null default true,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);

-- 2. WEEKLY HOURS (Repeating Rules: 0 = Sunday, 6 = Saturday)
create table public.weekly_hours (
  id uuid primary key default gen_random_uuid(),
  day_of_week int not null unique check (day_of_week between 0 and 6),
  is_open boolean not null default false,
  start_time time,
  end_time time,
  constraint valid_weekly_range check (
    (is_open = false) or (start_time is not null and end_time is not null and end_time > start_time)
  )
);

-- Pre-seed all 7 days (closed by default so your friend just toggles days on)
insert into public.weekly_hours (day_of_week, is_open, start_time, end_time) values
  (0, false, '09:00', '17:00'),
  (1, false, '09:00', '17:00'),
  (2, false, '09:00', '17:00'),
  (3, false, '09:00', '17:00'),
  (4, false, '09:00', '17:00'),
  (5, false, '09:00', '17:00'),
  (6, false, '09:00', '17:00');

-- 3. DATE OVERRIDES (Custom hours or closed day for a specific date)
create table public.date_overrides (
  id uuid primary key default gen_random_uuid(),
  override_date date not null unique,
  is_closed boolean not null default false,
  start_time time,
  end_time time,
  created_at timestamptz not null default now(),
  constraint valid_override_range check (
    (is_closed = true) or (start_time is not null and end_time is not null and end_time > start_time)
  )
);

-- 4. BLOCKED TIMES (Unavailable windows inside an open day)
create table public.blocked_times (
  id uuid primary key default gen_random_uuid(),
  block_date date not null,
  start_time time not null,
  end_time time not null,
  reason text,
  created_at timestamptz not null default now(),
  constraint valid_block_range check (end_time > start_time)
);

-- 5. BOOKINGS
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  booking_date date not null,
  start_time time not null,
  end_time time not null,
  services jsonb not null, -- e.g. [{"id": "...", "name": "Haircut", "price": 250, "duration": 60}]
  total_duration_minutes int not null check (total_duration_minutes > 0),
  total_price numeric(10, 2) not null check (total_price >= 0),
  client_name text not null,
  client_phone text not null,
  client_email text not null,
  notes text,
  status text not null default 'confirmed' check (status in ('confirmed', 'completed', 'cancelled')),
  created_at timestamptz not null default now(),
  constraint valid_booking_range check (end_time > start_time)
);

-- Helpful indexes for fast daily slot lookups
create index idx_blocked_times_date on public.blocked_times (block_date);
create index idx_bookings_date_status on public.bookings (booking_date, status);

-- ==========================================
-- ROW LEVEL SECURITY (RLS)
-- ==========================================
alter table public.services enable row level security;
alter table public.weekly_hours enable row level security;
alter table public.date_overrides enable row level security;
alter table public.blocked_times enable row level security;
alter table public.bookings enable row level security;

-- Public (anon) read access for menu & schedule rules
create policy "Public can read active services"
  on public.services for select to anon using (is_active = true);

create policy "Public can read weekly hours"
  on public.weekly_hours for select to anon using (true);

create policy "Public can read date overrides"
  on public.date_overrides for select to anon using (true);

create policy "Public can read blocked times"
  on public.blocked_times for select to anon using (true);

-- Public (anon) can INSERT a confirmed booking, but CANNOT SELECT other clients' data
create policy "Public can create bookings"
  on public.bookings for insert to anon
  with check (status = 'confirmed');

-- Barber (authenticated) gets full access to everything
create policy "Barber full access on services"
  on public.services for all to authenticated using (true) with check (true);

create policy "Barber full access on weekly_hours"
  on public.weekly_hours for all to authenticated using (true) with check (true);

create policy "Barber full access on date_overrides"
  on public.date_overrides for all to authenticated using (true) with check (true);

create policy "Barber full access on blocked_times"
  on public.blocked_times for all to authenticated using (true) with check (true);

create policy "Barber full access on bookings"
  on public.bookings for all to authenticated using (true) with check (true);

-- ==========================================
-- SAFE PUBLIC BUSY-RANGES RPC (No Client PII)
-- ==========================================
create or replace function public.get_busy_ranges(target_date date)
returns table (start_time time, end_time time)
language sql
security definer
set search_path = public
as $$
  select start_time, end_time
  from public.bookings
  where booking_date = target_date
    and status = 'confirmed'
  union all
  select start_time, end_time
  from public.blocked_times
  where block_date = target_date;
$$;

grant execute on function public.get_busy_ranges(date) to anon, authenticated;