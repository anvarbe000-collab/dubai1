# Aiza Qureshi, makeup artist

Website for [@aiza_q](https://instagram.com/aiza_q), Dubai and London. English and Arabic (RTL).
React, Vite, Tailwind CSS v4. Content is editable at `/admin`.

## Run

```bash
npm install
npm run dev          # http://127.0.0.1:5173
npm run build
npm run lint
npm run images       # photos and videos from src/assets to public/ (needs ffmpeg)
npm run brand:assets # favicon, touch icon, link preview
```

## Admin

Set `ADMIN_LOGIN` and `ADMIN_PASSWORD`: locally in `.env.admin`, on Vercel in Project Settings, Environment Variables.
Without a password the admin stays closed. Never commit the password.

## Deploy to Vercel

1. Create a project from this repository.
2. Connect a private Vercel Blob store (it keeps the content saved in `/admin`).
3. Add `ADMIN_LOGIN`, `ADMIN_PASSWORD` and `ADMIN_SECRET` (a long random string).

Photos and videos belong to their authors and are not licensed for reuse.
