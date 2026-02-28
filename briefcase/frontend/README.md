# Briefcase — Frontend

Next.js 14 app that displays an AI-generated morning brief from Gmail.

## Setup

1. Copy `.env.example` to `.env.local` and fill in values:
   - `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` — from [Clerk dashboard](https://dashboard.clerk.com)
   - `CLERK_SECRET_KEY` — from Clerk dashboard
   - `NEXT_PUBLIC_API_URL` — backend URL (default: `http://localhost:8000`)

2. Configure Clerk:
   - Enable Google as a social connection in Clerk dashboard
   - Add `gmail.readonly` to the OAuth scopes
   - Create a JWT template named `oauth_google` that includes the Google OAuth access token

3. Install and run:
   ```
   pnpm install
   pnpm dev
   ```

   App runs on `http://localhost:3000`.

## Deployment

Deploy to Vercel. Set environment variables in the Vercel dashboard. The `vercel.json` config is included.
