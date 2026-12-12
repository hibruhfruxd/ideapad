# IdeaPad Incubator v2

Three separate Next.js apps, interconnected:

- `backend/`  – API + content storage + uploads (port 4000)
- `frontend/` – public website (port 3000), reads content from backend
- `admin/`    – admin panel (port 3001), edits content/images via backend

## Run (one command)

```powershell
npm run install:all
npm run dev
```

This starts all 3 together:
- Site:  http://localhost:3000
- Admin: http://localhost:3001 (default password: `admin123`)
- API:   http://localhost:4000/api/content

## Env

Copy `.env.example` to `.env` in each folder as needed.

### backend/.env
- `ADMIN_PASSWORD` – admin password
- `CORS_ORIGIN` – allowed origin (use `*` for local dev)
- `SUPABASE_URL`, `SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY` – add later
- `SUPABASE_BUCKET=uploads`

### frontend/.env / admin/.env
- `NEXT_PUBLIC_API_URL` – backend URL (default `http://localhost:4000`)

## Supabase (later)

Add credentials in `backend/.env` (see `backend/.env.example`). Storage can be swapped to Supabase (DB for content, Storage bucket for uploads) without changing frontend/admin.
