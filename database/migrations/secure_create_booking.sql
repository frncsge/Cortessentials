-- Migration: Replace direct anon INSERT on bookings with a hardened create_booking RPC
-- Run this in Supabase SQL Editor.

-- 1. Remove direct public INSERT access on bookings
drop policy if exists "Public can create bookings" on public.bookings;

-- 2. Create atomic, server-validated booking RPC
create or replace function public.create_booking(
  p_booking_date date,
  p_start_time time,
  p_service_ids uuid[],
  p_client_name text,
  p_client_phone text,
  p_client_email text,
  p_notes text default null
)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_now timestamp;
  v_name text;
  v_phone text;
  v_email text;
  v_notes text;
  v_unique_ids uuid[];
  v_matched_count int;
  v_services_json jsonb;
  v_total_duration int;
  v_total_price numeric(10, 2);
  v_end_time time;
  v_override record;
  v_weekly record;
  v_open_time time;
  v_close_time time;
  v_booking_id uuid;
begin
  -- Clean & validate client inputs
  v_name := trim(coalesce(p_client_name, ''));
  v_phone := trim(coalesce(p_client_phone, ''));
  v_email := trim(coalesce(p_client_email, ''));
  v_notes := nullif(trim(coalesce(p_notes, '')), '');

  if v_name = '' or char_length(v_name) > 120 then
    raise exception 'Please enter a valid name.';
  end if;

  if v_phone = '' or char_length(v_phone) > 30 then
    raise exception 'Please enter a valid phone number.';
  end if;

  if v_email = '' or char_length(v_email) > 254 or v_email !~* '^[^@\s]+@[^@\s]+\.[^@\s]+$' then
    raise exception 'Please enter a valid email address.';
  end if;

  if v_notes is not null and char_length(v_notes) > 500 then
    raise exception 'Notes must be 500 characters or less.';
  end if;

  if p_service_ids is null or array_length(p_service_ids, 1) is null then
    raise exception 'Please select at least one service.';
  end if;

  -- Check date & time against Philippines local time (Asia/Manila)
  v_now := now() at time zone 'Asia/Manila';

  if p_booking_date < v_now::date then
    raise exception 'Cannot book a past date.';
  end if;

  if p_booking_date = v_now::date and p_start_time <= v_now::time then
    raise exception 'Cannot book a time that has already passed.';
  end if;

  -- Deduplicate service IDs and fetch authoritative prices & durations from DB
  select array_agg(distinct s_id) into v_unique_ids
  from unnest(p_service_ids) as s_id;

  select
    count(*),
    jsonb_agg(
      jsonb_build_object(
        'id', s.id,
        'name', s.name,
        'price', s.price,
        'duration', s.duration_minutes
      )
      order by s.sort_order asc, s.created_at asc
    ),
    sum(s.duration_minutes),
    sum(s.price)
  into v_matched_count, v_services_json, v_total_duration, v_total_price
  from public.services s
  where s.id = any(v_unique_ids)
    and s.is_active = true;

  if v_matched_count <> array_length(v_unique_ids, 1) or v_total_duration is null or v_total_duration <= 0 then
    raise exception 'One or more selected services are no longer available.';
  end if;

  -- Guard against midnight overflow
  if extract(epoch from p_start_time) + (v_total_duration * 60) > 86400 then
    raise exception 'Selected time extends past midnight.';
  end if;

  v_end_time := p_start_time + make_interval(mins => v_total_duration);

  -- Enforce shop schedule (date_overrides takes precedence over weekly_hours)
  select is_closed, start_time, end_time
  into v_override
  from public.date_overrides
  where override_date = p_booking_date;

  if found then
    if v_override.is_closed then
      raise exception 'The shop is closed on this date.';
    end if;
    v_open_time := v_override.start_time;
    v_close_time := v_override.end_time;
  else
    select is_open, start_time, end_time
    into v_weekly
    from public.weekly_hours
    where day_of_week = extract(dow from p_booking_date)::int;

    if not found or not v_weekly.is_open then
      raise exception 'The shop is closed on this date.';
    end if;
    v_open_time := v_weekly.start_time;
    v_close_time := v_weekly.end_time;
  end if;

  if v_open_time is null or v_close_time is null or p_start_time < v_open_time or v_end_time > v_close_time then
    raise exception 'Selected time is outside shop operating hours.';
  end if;

  -- Serialize concurrent bookings for the same date to prevent double-booking race conditions
  perform pg_advisory_xact_lock(hashtext('cortessentials:booking:' || p_booking_date::text));

  -- Check overlap with existing confirmed bookings
  if exists (
    select 1
    from public.bookings
    where booking_date = p_booking_date
      and status = 'confirmed'
      and p_start_time < end_time
      and v_end_time > start_time
  ) then
    raise exception 'Sorry, that time slot was just booked. Please pick another time.';
  end if;

  -- Check overlap with blocked times
  if exists (
    select 1
    from public.blocked_times
    where block_date = p_booking_date
      and p_start_time < end_time
      and v_end_time > start_time
  ) then
    raise exception 'That time slot is unavailable. Please pick another time.';
  end if;

  -- Insert authoritative booking row
  insert into public.bookings (
    booking_date,
    start_time,
    end_time,
    services,
    total_duration_minutes,
    total_price,
    client_name,
    client_phone,
    client_email,
    notes,
    status
  ) values (
    p_booking_date,
    p_start_time,
    v_end_time,
    v_services_json,
    v_total_duration,
    v_total_price,
    v_name,
    v_phone,
    v_email,
    v_notes,
    'confirmed'
  )
  returning id into v_booking_id;

  return v_booking_id;
end;
$$;

grant execute on function public.create_booking(date, time, uuid[], text, text, text, text) to anon, authenticated;
