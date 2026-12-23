-- CanVision case tracker table.
-- Run this once in Supabase: Dashboard > SQL Editor > New query > paste > Run.

create table if not exists public.cases (
  case_id          text primary key check (case_id ~ '^[A-Z]{2,4}-[A-Z0-9]{2,8}-[A-Z0-9]{2,8}$'),
  phone_last4      text not null check (phone_last4 ~ '^[0-9]{4}$'),
  first_name       text not null,
  service          text not null,
  country          text not null,
  stage            text not null default 'consultation'
                   check (stage in ('consultation','documents','review','preparation','submitted','biometrics','processing','decision')),
  status_note      text,
  next_step        text,
  official_tracker text,
  updated_at       date not null default current_date,
  updated_by       text
);

-- If you created the table before, add the staff column:
alter table public.cases add column if not exists updated_by text;

-- Keep updated_at current whenever staff edit a row.
create or replace function public.touch_cases() returns trigger language plpgsql as $$
begin new.updated_at := current_date; return new; end $$;
drop trigger if exists cases_touch on public.cases;
create trigger cases_touch before update on public.cases for each row execute function public.touch_cases();

-- Lock the table: no public access. The website reads it only with the
-- server-side service key, so client data is never exposed in the browser.
alter table public.cases enable row level security;
revoke all on public.cases from anon, authenticated;
