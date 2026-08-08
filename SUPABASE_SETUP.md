# Connecting Your Own Supabase Project

## 1 — Find your credentials

Open your project in the [Supabase Dashboard](https://supabase.com/dashboard).

| Setting | Where to find it |
|---------|-----------------|
| **Project URL** | Project Settings → API → Project URL |
| **Anon / public key** | Project Settings → API → Project API keys → `anon public` |
| **Service role key** | Project Settings → API → Project API keys → `service_role` (keep secret) |
| **Reference ID** | Project Settings → General → Reference ID |

---

## 2 — Fill in `.env.local`

Edit the file at the project root (already created for you):

```
VITE_SUPABASE_URL=https://<ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<anon-public-key>

SUPABASE_URL=https://<ref>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<anon-public-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
```

> `.env.local` is git-ignored (`*.local` in `.gitignore`) so it will **never** sync
> back to Lovable or be committed to the repo. It always overrides `.env`.

---

## 3 — Fill in `.dev.vars`

Same three values (server-side Nitro runtime — also git-ignored):

```
SUPABASE_URL=https://<ref>.supabase.co
SUPABASE_PUBLISHABLE_KEY=<anon-public-key>
SUPABASE_SERVICE_ROLE_KEY=<service-role-key>
```

---

## 4 — Update `supabase/config.toml`

Replace `YOUR_PROJECT_REF` with your Reference ID (e.g. `abcdefghijklmnop`):

```toml
project_id = "abcdefghijklmnop"
```

---

## 5 — Run the database migrations

Option A — Supabase CLI (recommended):

```bash
npx supabase login
npx supabase link --project-ref <your-ref>
npx supabase db push
```

Option B — Supabase Dashboard SQL editor:

Open each file in `supabase/migrations/` in order and run them:
1. `20260731090136_…sql` — tables, enums, RLS, signup trigger
2. `20260731090205_…sql` — locks down internal functions
3. `20260731090308_…sql` — storage bucket policies
4. `20260807043156_…sql` — tightened RLS (users only see their own data)
5. `20260807043219_…sql` — final permission lockdown

---

## 6 — Create the storage bucket

In Supabase Dashboard → **Storage** → **New bucket**:

- **Name**: `inspection-images`
- **Public**: ❌ off (keep private — RLS policies from migration step handle access)

---

## 7 — Restart the dev server

```bash
npm run dev
```

The app will now talk to your own Supabase project.

---

## 8 — Configure auth redirect URLs

In Supabase Dashboard → **Authentication** → **URL Configuration**:

- **Site URL**: `http://localhost:3000` (for local dev) or your production domain
- **Redirect URLs** — add all of these:
  ```
  http://localhost:3000/**
  https://YOUR_PRODUCTION_DOMAIN/**
  ```

Without this, email confirmation links will redirect back to Lovable's domain instead of yours.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Still sees Lovable's data | Make sure `.env.local` is saved and the dev server was restarted |
| "Missing Supabase environment variable" error | Check spelling — must be exactly `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` |
| Auth works but queries fail | RLS policies block unauthenticated reads — confirm migrations ran successfully |
| Images won't upload | Storage bucket `inspection-images` doesn't exist yet — create it (Step 6) |
| Sign-up works but profile not created | Confirm migration 1 ran — it installs the `on_auth_user_created` trigger |
