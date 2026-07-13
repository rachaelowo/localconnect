create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role text not null default 'customer',
  created_at timestamptz not null default now()
);

alter table public.profiles
drop constraint if exists profiles_role_check;

alter table public.profiles
add constraint profiles_role_check
check (role in ('customer', 'provider', 'admin'));

create table if not exists public.bookings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete set null,
  provider_id text not null,
  provider_name text not null,
  service_name text not null,
  session_format text,
  price numeric(10,2) not null,
  booking_date date not null,
  booking_time text not null,
  customer_name text not null,
  email text not null,
  address text not null,
  notes text,
  status text not null default 'Request sent',
  payment_method text not null default 'Pay after service',
  payment_status text not null default 'Unpaid',
  paid_at timestamptz,
  created_at timestamptz not null default now()
);

alter table public.bookings
add column if not exists session_format text;

alter table public.bookings
add column if not exists payment_method text not null default 'Pay after service';

alter table public.bookings
add column if not exists payment_status text not null default 'Unpaid';

alter table public.bookings
add column if not exists paid_at timestamptz;

alter table public.bookings
alter column status set default 'Request sent';

alter table public.bookings
alter column payment_method set default 'Pay after service';

alter table public.bookings
alter column payment_status set default 'Unpaid';

alter table public.bookings
drop constraint if exists bookings_status_check;

update public.bookings
set status = 'Request sent'
where status is null
  or status not in ('Request sent', 'Accepted', 'Declined', 'Completed', 'Cancelled');

alter table public.bookings
add constraint bookings_status_check
check (status in ('Request sent', 'Accepted', 'Declined', 'Completed', 'Cancelled'));

alter table public.bookings
drop constraint if exists bookings_payment_status_check;

update public.bookings
set payment_status = 'Unpaid'
where payment_status is null
  or payment_status not in ('Unpaid', 'Paid', 'Refunded');

alter table public.bookings
add constraint bookings_payment_status_check
check (payment_status in ('Unpaid', 'Paid', 'Refunded'));

create table if not exists public.saved_providers (
  user_id uuid not null references auth.users(id) on delete cascade,
  provider_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, provider_id)
);

create table if not exists public.booking_messages (
  id uuid primary key default gen_random_uuid(),
  booking_id uuid not null references public.bookings(id) on delete cascade,
  sender_role text not null check (sender_role in ('customer', 'provider')),
  body text not null,
  created_at timestamptz not null default now()
);

create table if not exists public.provider_profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  business_name text not null,
  category text not null default 'Cleaning',
  location text not null default '',
  service_mode text not null default 'In person',
  hourly_rate numeric(10,2) not null default 0,
  services text,
  bio text,
  availability_days text not null default 'Mon,Tue,Wed,Thu,Fri',
  availability_times text not null default '9:00 AM,11:00 AM,2:00 PM,4:00 PM,6:00 PM',
  blocked_dates text not null default '',
  listing_status text not null default 'Draft',
  verification_status text not null default 'Not verified',
  updated_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

alter table public.provider_profiles
add column if not exists verification_status text not null default 'Not verified';

alter table public.provider_profiles
add column if not exists availability_days text not null default 'Mon,Tue,Wed,Thu,Fri';

alter table public.provider_profiles
add column if not exists availability_times text not null default '9:00 AM,11:00 AM,2:00 PM,4:00 PM,6:00 PM';

alter table public.provider_profiles
add column if not exists blocked_dates text not null default '';

create table if not exists public.provider_verifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  legal_name text not null,
  phone text not null,
  id_type text not null,
  id_reference text not null,
  proof_link text,
  experience text not null,
  status text not null default 'Pending',
  admin_notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1)),
    case
      when new.raw_user_meta_data ->> 'role' = 'provider' then 'provider'
      else 'customer'
    end
  )
  on conflict (id) do update
  set full_name = excluded.full_name;
  if coalesce(new.raw_user_meta_data ->> 'role', 'customer') = 'provider' then
    insert into public.provider_profiles (user_id, business_name)
    values (
      new.id,
      coalesce(new.raw_user_meta_data ->> 'full_name', split_part(new.email, '@', 1))
    )
    on conflict (user_id) do nothing;
  end if;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute procedure public.handle_new_user();

create or replace function public.is_admin()
returns boolean
language sql
security definer
set search_path = public
as $$
  select exists (
    select 1
    from public.profiles
    where id = auth.uid()
      and role = 'admin'
  );
$$;

create or replace function public.current_profile_role()
returns text
language sql
security definer
set search_path = public
as $$
  select role
  from public.profiles
  where id = auth.uid();
$$;

alter table public.profiles enable row level security;
alter table public.bookings enable row level security;
alter table public.saved_providers enable row level security;
alter table public.booking_messages enable row level security;
alter table public.provider_profiles enable row level security;
alter table public.provider_verifications enable row level security;

drop policy if exists "profiles can be read by owner" on public.profiles;
drop policy if exists "profiles can be inserted by owner" on public.profiles;
drop policy if exists "profiles can be updated by owner" on public.profiles;
drop policy if exists "bookings can be read by owner" on public.bookings;
drop policy if exists "bookings can be read by assigned provider" on public.bookings;
drop policy if exists "bookings can be inserted by owner" on public.bookings;
drop policy if exists "bookings can be updated by assigned provider" on public.bookings;
drop policy if exists "bookings can be cancelled by owner" on public.bookings;
drop policy if exists "bookings can be paid by owner" on public.bookings;
drop policy if exists "saved providers can be read by owner" on public.saved_providers;
drop policy if exists "saved providers can be inserted by owner" on public.saved_providers;
drop policy if exists "saved providers can be deleted by owner" on public.saved_providers;
drop policy if exists "booking messages can be read by booking owner" on public.booking_messages;
drop policy if exists "booking messages can be read by assigned provider" on public.booking_messages;
drop policy if exists "booking messages can be inserted by booking owner" on public.booking_messages;
drop policy if exists "booking messages can be inserted by assigned provider" on public.booking_messages;
drop policy if exists "provider profiles can be read by owner" on public.provider_profiles;
drop policy if exists "provider profiles can be read by admin" on public.provider_profiles;
drop policy if exists "active provider profiles are public" on public.provider_profiles;
drop policy if exists "provider profiles can be inserted by owner" on public.provider_profiles;
drop policy if exists "provider profiles can be updated by owner" on public.provider_profiles;
drop policy if exists "provider verifications can be read by owner" on public.provider_verifications;
drop policy if exists "provider verifications can be read by admin" on public.provider_verifications;
drop policy if exists "provider verifications can be inserted by owner" on public.provider_verifications;
drop policy if exists "provider verifications can be updated by owner while pending" on public.provider_verifications;
drop policy if exists "provider verifications can be updated by admin" on public.provider_verifications;
drop policy if exists "provider profiles can be updated by admin" on public.provider_profiles;

create policy "profiles can be read by owner"
on public.profiles for select
using (auth.uid() = id);

create policy "profiles can be inserted by owner"
on public.profiles for insert
with check (auth.uid() = id);

create policy "profiles can be updated by owner"
on public.profiles for update
using (auth.uid() = id)
with check (
  auth.uid() = id
  and role = public.current_profile_role()
);

create policy "bookings can be read by owner"
on public.bookings for select
using (auth.uid() = user_id);

create policy "bookings can be read by assigned provider"
on public.bookings for select
using (provider_id = 'provider-' || auth.uid()::text);

create policy "bookings can be inserted by owner"
on public.bookings for insert
with check (auth.uid() = user_id);

create policy "bookings can be updated by assigned provider"
on public.bookings for update
using (provider_id = 'provider-' || auth.uid()::text)
with check (
  provider_id = 'provider-' || auth.uid()::text
  and status in ('Accepted', 'Declined', 'Completed')
);

create policy "bookings can be cancelled by owner"
on public.bookings for update
using (auth.uid() = user_id)
with check (
  auth.uid() = user_id
  and status = 'Cancelled'
);

create or replace function public.mark_booking_paid(p_booking_id uuid, p_payment_method text)
returns public.bookings
language plpgsql
security definer
set search_path = public
as $$
declare
  updated_booking public.bookings;
begin
  update public.bookings
  set
    payment_method = coalesce(nullif(p_payment_method, ''), payment_method),
    payment_status = 'Paid',
    paid_at = now()
  where id = p_booking_id
    and user_id = auth.uid()
    and status in ('Accepted', 'Completed')
    and payment_status <> 'Paid'
  returning * into updated_booking;

  if updated_booking.id is null then
    raise exception 'Payment can only be marked paid by the customer after the booking is accepted.';
  end if;

  return updated_booking;
end;
$$;

grant execute on function public.mark_booking_paid(uuid, text) to authenticated;

create policy "saved providers can be read by owner"
on public.saved_providers for select
using (auth.uid() = user_id);

create policy "saved providers can be inserted by owner"
on public.saved_providers for insert
with check (auth.uid() = user_id);

create policy "saved providers can be deleted by owner"
on public.saved_providers for delete
using (auth.uid() = user_id);

create policy "booking messages can be read by booking owner"
on public.booking_messages for select
using (
  exists (
    select 1 from public.bookings
    where bookings.id = booking_messages.booking_id
      and bookings.user_id = auth.uid()
  )
);

create policy "booking messages can be read by assigned provider"
on public.booking_messages for select
using (
  exists (
    select 1 from public.bookings
    where bookings.id = booking_messages.booking_id
      and bookings.provider_id = 'provider-' || auth.uid()::text
  )
);

create policy "booking messages can be inserted by booking owner"
on public.booking_messages for insert
with check (
  exists (
    select 1 from public.bookings
    where bookings.id = booking_messages.booking_id
      and bookings.user_id = auth.uid()
  )
);

create policy "booking messages can be inserted by assigned provider"
on public.booking_messages for insert
with check (
  sender_role = 'provider'
  and exists (
    select 1 from public.bookings
    where bookings.id = booking_messages.booking_id
      and bookings.provider_id = 'provider-' || auth.uid()::text
  )
);

create policy "provider profiles can be read by owner"
on public.provider_profiles for select
using (auth.uid() = user_id);

create policy "provider profiles can be read by admin"
on public.provider_profiles for select
using (public.is_admin());

create policy "active provider profiles are public"
on public.provider_profiles for select
using (listing_status = 'Active' and verification_status in ('Verified', 'Approved'));

create policy "provider profiles can be inserted by owner"
on public.provider_profiles for insert
with check (auth.uid() = user_id);

create policy "provider profiles can be updated by owner"
on public.provider_profiles for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

create policy "provider profiles can be updated by admin"
on public.provider_profiles for update
using (public.is_admin())
with check (public.is_admin());

create policy "provider verifications can be read by owner"
on public.provider_verifications for select
using (auth.uid() = user_id);

create policy "provider verifications can be read by admin"
on public.provider_verifications for select
using (public.is_admin());

create policy "provider verifications can be inserted by owner"
on public.provider_verifications for insert
with check (auth.uid() = user_id);

create policy "provider verifications can be updated by owner while pending"
on public.provider_verifications for update
using (auth.uid() = user_id and status in ('Pending', 'Rejected'))
with check (auth.uid() = user_id and status in ('Pending', 'Rejected'));

create policy "provider verifications can be updated by admin"
on public.provider_verifications for update
using (public.is_admin())
with check (public.is_admin());

-- Everything below is additive and safe to re-run (idempotent create/alter/drop-then-create).

alter table public.saved_providers
add column if not exists notes text;

create table if not exists public.notifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  type text not null check (type in ('booking_status', 'message', 'verification')),
  title text not null,
  body text not null,
  booking_id uuid references public.bookings(id) on delete cascade,
  read boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.notifications enable row level security;

drop policy if exists "notifications can be read by owner" on public.notifications;
drop policy if exists "notifications can be updated by owner" on public.notifications;

create policy "notifications can be read by owner"
on public.notifications for select
using (auth.uid() = user_id);

create policy "notifications can be updated by owner"
on public.notifications for update
using (auth.uid() = user_id)
with check (auth.uid() = user_id);

-- No insert policy for regular users: rows are only written by the
-- security-definer trigger functions below, so one party can never
-- forge a notification for the other.

create or replace function public.notify_booking_status_change()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  if new.status is distinct from old.status then
    if new.status in ('Accepted', 'Declined', 'Completed') then
      insert into public.notifications (user_id, type, title, body, booking_id)
      values (
        new.user_id,
        'booking_status',
        'Booking ' || new.status,
        new.service_name || ' with ' || new.provider_name || ' is now ' || new.status || '.',
        new.id
      );
    elsif new.status = 'Cancelled' and new.provider_id like 'provider-%' then
      insert into public.notifications (user_id, type, title, body, booking_id)
      values (
        substring(new.provider_id from 10)::uuid,
        'booking_status',
        'Booking cancelled',
        new.customer_name || ' cancelled ' || new.service_name || '.',
        new.id
      );
    end if;
  end if;
  return new;
end;
$$;

drop trigger if exists on_booking_status_change on public.bookings;
create trigger on_booking_status_change
after update on public.bookings
for each row execute procedure public.notify_booking_status_change();

create or replace function public.notify_new_message()
returns trigger
language plpgsql
security definer set search_path = public
as $$
declare
  b public.bookings;
begin
  select * into b from public.bookings where id = new.booking_id;
  if b.id is null then
    return new;
  end if;

  if new.sender_role = 'customer' and b.provider_id like 'provider-%' then
    insert into public.notifications (user_id, type, title, body, booking_id)
    values (
      substring(b.provider_id from 10)::uuid,
      'message',
      'New message from ' || b.customer_name,
      left(new.body, 140),
      b.id
    );
  elsif new.sender_role = 'provider' then
    insert into public.notifications (user_id, type, title, body, booking_id)
    values (
      b.user_id,
      'message',
      'New message from ' || b.provider_name,
      left(new.body, 140),
      b.id
    );
  end if;
  return new;
end;
$$;

drop trigger if exists on_booking_message_created on public.booking_messages;
create trigger on_booking_message_created
after insert on public.booking_messages
for each row execute procedure public.notify_new_message();

create or replace function public.notify_verification_review()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  if new.status is distinct from old.status and new.status in ('Approved', 'Rejected') then
    insert into public.notifications (user_id, type, title, body)
    values (
      new.user_id,
      'verification',
      'Verification ' || new.status,
      coalesce(nullif(new.admin_notes, ''), 'Your verification was ' || lower(new.status) || '.')
    );
  end if;
  return new;
end;
$$;

drop trigger if exists on_verification_reviewed on public.provider_verifications;
create trigger on_verification_reviewed
after update on public.provider_verifications
for each row execute procedure public.notify_verification_review();

-- Stripe recurring billing for provider listings.

alter table public.provider_profiles
add column if not exists subscription_status text not null default 'inactive';

alter table public.provider_profiles
drop constraint if exists provider_profiles_subscription_status_check;

update public.provider_profiles
set subscription_status = 'inactive'
where subscription_status is null
  or subscription_status not in ('inactive', 'active', 'past_due', 'canceled');

alter table public.provider_profiles
add constraint provider_profiles_subscription_status_check
check (subscription_status in ('inactive', 'active', 'past_due', 'canceled'));

alter table public.provider_profiles
add column if not exists stripe_customer_id text;

alter table public.provider_profiles
add column if not exists stripe_subscription_id text;

alter table public.provider_profiles
add column if not exists subscription_current_period_end timestamptz;

create unique index if not exists provider_profiles_stripe_customer_id_idx
on public.provider_profiles (stripe_customer_id)
where stripe_customer_id is not null;

create unique index if not exists provider_profiles_stripe_subscription_id_idx
on public.provider_profiles (stripe_subscription_id)
where stripe_subscription_id is not null;

-- Public visibility now requires an independent, additional condition:
-- an active subscription. This does NOT touch listing_status, so a
-- lapsed subscription never forces the provider to redo their profile.
drop policy if exists "active provider profiles are public" on public.provider_profiles;

create policy "active provider profiles are public"
on public.provider_profiles for select
using (
  listing_status = 'Active'
  and verification_status in ('Verified', 'Approved')
  and subscription_status = 'active'
);
