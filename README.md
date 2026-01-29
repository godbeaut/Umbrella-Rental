# Umbrella Rental MVP (Free Umbrella, Ad-supported)

This is a minimal, GitHub-ready prototype for a "Free Umbrella Rental powered by Ads" concept in London.

## Quick start

1. Install dependencies

   npm install

2. Generate Prisma client

   npx prisma generate

3. Create a `.env` from `.env.example` and set `DATABASE_URL`, `NEXTAUTH_SECRET`, and `MAPBOX_TOKEN` (if using Mapbox).

4. Seed the DB

   npm run seed

5. Start dev server

   npm run dev

6. Open http://localhost:3000

## Demo sign-in
- Use the login page and click **Demo Sign In** (email: `demo@demo`, password: `demo` via credentials provider). OAuth providers are supported but optional; configure env vars if you need them.

## Notes
- SQLite database at `dev.db` by default.
- Minimal admin routes exist under `/admin` for quick testing.
- Business rules are enforced in API route handlers.

Enjoy the prototype! 🎯
