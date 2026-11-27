# ADS Business Manager — Phase 1 setup

1. Create a Supabase project.
2. SQL Editor → run `supabase/migrations/0001_core_schema.sql`, then `0002_seed_defaults.sql`.
3. Authentication → Users → add the owner (email + password). Disable public sign-ups
   (Auth → Providers → Email → turn off "Allow new users to sign up").
4. Link the owner as admin (SQL Editor, once):
   insert into admin_profiles (auth_user_id, full_name, email)
   select id, 'Atif Ahmed', email from auth.users where email = 'atifa141008@gmail.com';
5. Run migration 0003 too, then see README.md to start the app.

Call from the app (signed-in owner session):
  supabase.rpc('record_payment', { p_project_id, p_amount_minor, p_payment_date, p_method, p_idempotency_key })
  supabase.rpc('reverse_payment', { p_payment_id, p_reason })
Generate one idempotency key per form open so double-taps can't double-post.
