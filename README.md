# Shivanksha Travels website

Live: https://www.shivankshatravels.in (English) · https://www.shivankshatravels.in/hi (Hindi)

Char Dham and Uttarakhand yatra website for Shivanksha Travels, Dehradun.

## For the owner (no code needed)
- **Change packages, reviews or group photos:** open Sanity Studio and edit. The site updates within about 5 minutes.
- **Change anything else:** ask the AI agent. It opens a pull request with a preview link.
- **Publish:** open the PR on GitHub, check the preview link, and press **Merge** once the green ✓ "Checks" shows.
  Vercel puts it live automatically, then tests the live site.
- **Undo a bad release:** Vercel → Deployments → pick the previous one → Instant Rollback.

## For developers and AI agents
Read [CLAUDE.md](CLAUDE.md). Quick start:

```bash
npm ci
cp .env.local.example .env.local   # fill in Sanity values
npm run dev                        # http://localhost:3000
npm run check                      # everything CI runs
```

Stack: Next.js 16 (App Router), React 19, Sanity CMS, plain CSS, Playwright tests, Vercel.
