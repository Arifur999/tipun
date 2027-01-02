# Tipun

The website and customer panel of Tipun: SMS, voice calls and OTP from one panel or one API, in Bangla and English.
The API, database and login live in [tipun-backend](https://github.com/Arifur999/tipun-backend).

Built with Next.js 16 (App Router, Cache Components), React 19, TypeScript and Tailwind CSS v4.

> Work in progress. "Tipun", the prices and everything in `[ ]` are placeholders until the owner confirms them.

## Pages

| Route                                       | What it is                                                                                            |
| ------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| `/`                                         | Home: what it does, a sample campaign, API samples, prices, safety, questions                         |
| `/pricing`                                  | Monthly cost calculator and the rate table                                                            |
| `/docs`                                     | How to send SMS and codes and make calls with the API, and how to check a webhook                     |
| `/terms`, `/privacy`, `/refund`             | What customers agree to, what we keep about people, when money comes back. A draft for now            |
| `/signup`                                   | Open an account: form, then a code sent to the mobile                                                 |
| `/login`                                    | Password, then a code. A device can be remembered for 30 days                                         |
| `/login/google`                             | Where Google sends people back to: on to the code, the sign up form or the security page              |
| `/forgot-password`, `/reset-password`       | Ask for a link by mail, set a new password                                                            |
| `/confirm-email`                            | Opens from the mail after sign up                                                                     |
| `/join`                                     | Opens from the SMS for someone who was invited to a team                                              |
| `/dashboard`                                | The customer panel. The account, the balance and the campaign that is running now                     |
| `/dashboard/recharge`                       | Add money to the balance, with a receipt for each payment, and an SMS when it runs low                |
| `/dashboard/kyc`                            | Hand in the NID and the business papers, and see where they are                                       |
| `/dashboard/security`                       | Stop all sending, the limit for a day, password, Google, email, authenticator app, devices, activity  |
| `/dashboard/balance`                        | Everything that came in or went out                                                                   |
| `/dashboard/balance/payouts`                | Ask back money that was not spent, and see where it is                                                |
| `/dashboard/messages`                       | Every SMS, code and call that went out, by day, kind or number                                        |
| `/dashboard/campaigns`                      | Every campaign: running, coming up, finished and drafts                                               |
| `/dashboard/campaigns/new`                  | Pick a list, a text, a time and a call for whoever does not reply, see the exact cost and start       |
| `/dashboard/campaigns/[id]`                 | The report: who confirmed, who said no, who wants a call, who did not reply, and an Excel file        |
| `/dashboard/areas`                          | SMS or calls to people in one area: ask for a price, then say yes to it                               |
| `/dashboard/voices`                         | Record or upload what people hear in a call, and see whether we approved it                           |
| `/dashboard/contacts`                       | Upload number lists, see who is in them, and keep the people who asked to stop                        |
| `/dashboard/api-keys`                       | API keys for the customer's own software, and the webhook that tells it what happened                 |
| `/dashboard/api-keys/[id]`                  | One key: its name, the servers it works from and its daily limit                                      |
| `/dashboard/api-keys/missed`                | Messages the customer's server did not take, with a button to send them again                         |
| `/dashboard/team`                           | People with a login of their own in this account, and who of them may send                            |
| `/dashboard/docs`                           | The same as `/docs`, inside the panel                                                                 |
| `/dashboard/pricing`                        | What this customer pays, also when we agreed on other prices                                          |
| `/dashboard/help`                           | How to reach us, and where to look first                                                              |
| `/admin`                                    | For a Super Admin: sales, cost and profit, what waits for a look, and the button that stops everyone  |
| `/admin/kyc`, `/admin/kyc/[id]`             | Compare the papers with what the customer typed, then approve or send back                            |
| `/admin/recharges`                          | Match bank transfers with the bank statement, and find any recharge                                   |
| `/admin/payouts`                            | Money customers want back: send it the way it came in, then write that down                           |
| `/admin/campaigns`                          | Read campaigns that look like spam before they go out, and choose what holds one back                 |
| `/admin/voices`                             | Listen to recordings before calls may play them, and take an approval back                            |
| `/admin/areas`                              | Orders by area: give a price, and write down how many people were reached                             |
| `/admin/news`                               | Write a notice to every customer, in the panel and by mail                                            |
| `/admin/watch`                              | Accounts that tried to send a threat or a scam: let go, warn or ban                                   |
| `/admin/numbers`                            | Who sent something to a number, for someone who complains                                             |
| `/admin/customers`, `/admin/customers/[id]` | Find a customer, correct a balance, a number or a name, agree on a price, suspend or close an account |
| `/admin/prices`                             | What we buy and sell at. New prices start at midnight                                                 |
| `/admin/log`                                | Who did what and when                                                                                 |
| `/admin/security`                           | How the Super Admin logs in. The other pages open once the authenticator app is on                    |
| `/r/[code]`                                 | Opens from the link in an SMS: yes, no, or no more SMS from this business                             |

Every page is also there in English under `/en`.

## Run it locally

```bash
pnpm install
cp .env.example .env.local
pnpm dev
```

Open http://localhost:3000. For login and sign up, also start [tipun-backend](https://github.com/Arifur999/tipun-backend) and give both the same `WEB_APP_KEY`. The code that would go out by SMS shows up in the backend's terminal.

"Continue with Google" shows up with `GOOGLE_LOGIN=1`, once the backend has its two Google keys. The Google console has to know `/login/google` and `/en/login/google` of this website as redirect addresses. The login pages are built ahead of time, so build again after a change.

A live site needs `NEXT_PUBLIC_SITE_URL`, and `BEHIND_PROXY=1` when it runs behind your own proxy (see `.env.example`). Its login works only over https: a browser drops the cookies on a plain `http://` address other than localhost.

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
- Login runs through server actions. Only our server talks to the API, and scripts in the browser can never read the login cookies.
- Every page is sent with a content security policy and the other headers in `src/lib/securityHeaders.ts`.

## Licence

All rights reserved, see [LICENSE](./LICENSE). Photo credits are in [CREDITS.md](./CREDITS.md).
