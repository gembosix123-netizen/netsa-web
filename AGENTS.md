## Cursor Cloud specific instructions

This is a **Next.js 15 (App Router)** bilingual portfolio/agency website. Single service, no database or external dependencies.

### Quick Reference

| Action | Command |
|--------|---------|
| Install deps | `npm install` |
| Dev server | `npm run dev` (port 3000) |
| Lint | `npm run lint` |
| Build | `npm run build` |
| Turbopack dev | `npm run dev:turbo` |

### Notes

- The site uses `next-intl` for i18n with two locales: `/ms` (Malay, default) and `/en` (English). The root `/` redirects to `/ms`.
- A built-in **site editor** is enabled by setting `SITE_EDITOR_PASSWORD` in `.env.local`. The editor API route is at `/api/editor/session` (POST to authenticate, GET to check session, DELETE to logout).
- There are no automated test suites (no Jest, Vitest, or Playwright configured). Validation relies on `npm run lint` (ESLint) and `npm run build` (TypeScript type checking).
- Tailwind CSS v4 is used (PostCSS-based, configured via `@tailwindcss/postcss`).
