# CYWORK

CYWORK is a small React and Vite app with Supabase password authentication and a protected flag reveal page.

## Requirements

- Node.js 22 or newer
- A Supabase project with email and password authentication configured

## Local setup

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_PUBLISHABLE_KEY` to the project URL and browser-safe publishable key (or legacy anon key).
3. Install and run:

   ```sh
   npm ci
   npm run dev
   ```

Run `npm run lint` and `npm run build` before submitting changes.

## Security notes

- Vite embeds every `VITE_*` value in browser-delivered code. Never place a Supabase secret key, `service_role` key, database password, or other server credential in these variables. The client rejects keys that are not recognized as publishable/anon keys.
- The protected route is a user-interface convenience. It does not protect database rows or server operations. Enforce access with Supabase Row Level Security policies and server-side authorization for every protected resource.
- This repository has no Supabase schema or migration files, so database RLS, Storage policies, project Auth settings, and rate limits must be reviewed in the Supabase project separately.
- Local environment files, Vercel project state, dependencies, build output, and local agent state are excluded by `.gitignore`.
- Vercel response headers include a restrictive Content Security Policy and browser security headers. If the Supabase project uses a custom API domain, add that exact HTTPS and WSS origin to `connect-src` in `vercel.json` before deploying.
- Do not commit real credentials or production `.env` files. If a credential is exposed, revoke or rotate it at its provider; deleting it from the current source tree does not remove it from Git history.

## Deployment

Deploy as a Vite static site on Vercel. Set the two browser-safe Supabase values in the Vercel project environment for each environment. The included `vercel.json` handles SPA routing and security headers.

## License

No license has been selected. All rights are reserved unless a license is added.
