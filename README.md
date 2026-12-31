# Tipun

The website and customer panel of Tipun: SMS, voice calls and OTP from one panel or one API, in Bangla and English.
The API, database and login live in [tipun-backend](https://github.com/Arifur999/tipun-backend).

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript and Tailwind CSS v4.

> Work in progress. "Tipun", the prices and everything in `[ ]` are placeholders until the owner confirms them.

## Pages

| Route      | What it is                                                                    |
| ---------- | ----------------------------------------------------------------------------- |
| `/`        | Home: what it does, a sample campaign, API samples, prices, safety, questions |
| `/pricing` | Monthly cost calculator and the rate table                                    |
| `/docs`    | How to send SMS, OTP and calls with the API                                   |

Every page is also there in English under `/en`.

## Run it locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000.

## Scripts

| Command          | What it does                    |
| ---------------- | ------------------------------- |
| `pnpm dev`       | Start the dev server            |
| `pnpm build`     | Build for production            |
| `pnpm start`     | Serve the production build      |
| `pnpm lint`      | Run ESLint                      |
| `pnpm typecheck` | Type check with TypeScript      |
| `pnpm test`      | Run the Vitest unit tests       |
| `pnpm format`    | Format everything with Prettier |

## How it is put together

- `src/proxy.ts` serves Bangla at the plain address and English under `/en`, from one set of pages in `src/app/[lang]`.
- All text is in `src/copy/`, one file per page with both languages side by side.
- Colours, type and corners are tokens in `src/app/globals.css`; the design's CSS is ported in `src/styles/`.
- `src/data/company.ts` and `src/data/rates.ts` hold the company details and the draft prices. Change them there only.
- Every page is sent with a content security policy and the other headers in `src/lib/securityHeaders.ts`.

## Licence

All rights reserved, see [LICENSE](./LICENSE). Photo credits are in [CREDITS.md](./CREDITS.md).
