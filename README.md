# Tony Fakiri website

Next.js site with a built-in admin (`/admin`), lead inbox, visitor accounts, EN/ES toggle and SEO.

## Deploy on Vercel
1. Import this repo in Vercel (Add New → Project).
2. **Storage tab** → add **Upstash Redis** (Marketplace) and **Blob**. They add `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN` (or `KV_REST_API_*`) and `BLOB_READ_WRITE_TOKEN` automatically.
3. **Settings → Environment Variables:** `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `AUTH_SECRET` (long random string), `NEXT_PUBLIC_SITE_URL`, optional `RESEND_API_KEY` + `LEAD_TO_EMAIL`.
4. Redeploy. Open `/admin` and sign in.

Without Redis/Blob the public site works, but the admin can't save (the dashboard shows a red warning).

## Local development
`npm run dev`. Data is stored as files in `data/db` and `data/uploads` (git-ignored). See `.env.example`.
