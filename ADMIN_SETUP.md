# Admin Setup

Admin accounts are not created from the public signup form.

Create a normal account first, then promote it from Supabase SQL Editor or another trusted backend context:

```sql
update public.profiles
set role = 'admin'
where id = (
  select id
  from auth.users
  where email = 'your-admin-email@example.com'
);
```

Do not expose admin role changes in browser JavaScript. Browser users can only be `customer` or `provider`; the database blocks self-promotion.
