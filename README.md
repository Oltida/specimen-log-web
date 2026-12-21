# Specimen Log (web)

A React site for logging specimens like plants, insects, birds and fungi. You sign up, log in, and add and see your own specimens. Everyone only sees their own data.

- Live site: https://specimen-log-web.vercel.app
- Live API: https://specimen-log-api-p5.vercel.app
- API repo: https://github.com/Oltida/specimen-log-api-p5

Reading is **private**: a logged-in user only sees their own specimens.

## How it works

- Sign up, log in and log out use Supabase Auth (email and password) with supabase-js and the publishable key.
- The saved session is restored on load with `getSession()` and kept in sync with `onAuthStateChange()`, so a refresh keeps you logged in.
- The specimens and the add form only show when logged in.
- The site sends `Authorization: Bearer <token>` with every API request. The API checks the token and the database (Row Level Security) decides which rows a user can touch.

## Run it locally

1. Start the API first (see the API repo's README), it runs on http://localhost:3000
2. `npm install`
3. Copy `.env.example` to `.env` and fill in the values
4. `npm run dev` (runs on http://localhost:5173)

## Environment variables (names only)

- `VITE_API_URL` (the API address, no slash at the end)
- `VITE_SUPABASE_URL`
- `VITE_SUPABASE_PUBLISHABLE_KEY`

These get built into the site's JavaScript, so only public values go here. The Supabase secret key lives only on the API.

## Track

Track A (Row Level Security). The details are in the API repo's README.