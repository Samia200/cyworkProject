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
l

## Deployment

Deploy as a Vite static site on Vercel. Set the two browser-safe Supabase values in the Vercel project environment for each environment. The included `vercel.json` handles SPA routing and security headers.

