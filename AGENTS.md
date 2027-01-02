<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->

## Commands

```bash
pnpm dev          # http://localhost:3000
pnpm lint         # also bans console calls and importing zod directly
pnpm typecheck    # tsc --noEmit, tests included
pnpm test         # vitest, pure logic only
pnpm build
```

CI runs `lint -> format:check -> typecheck -> test -> build`.

## Project rules

- **Two languages, one set of pages.** Pages live in `src/app/[lang]`. Bangla is served at the plain address, English under `/en` (`src/proxy.ts`). Build links with `localHref(lang, "/pricing")`, never by hand.
- **No visible text in components.** Text lives in `src/copy/*.ts` through `defineCopy({ bn, en })`. Server Components read it with `getCopy()`; Client Components get their part as a prop.
- **Numbers and money go through `src/lib/format.ts`**, so Bangla pages show Bangla digits. Public pages take prices only from `src/data/rates.ts`, the panel takes them from the API. `/admin/prices` warns when the two differ.
- **White, black and greys only.** Use the tokens in `globals.css` (`bg-ink`, `text-muted`). The one exception is the `G` of Google on its button, which Google wants in its own colours. Shared pieces (`btn`, `card`, `field`, `tbl`) are in `src/styles/tipun-base.css`.
- `app/` holds only pages, layouts, `error.tsx`, `global-not-found.tsx` and `_action.ts`. Everything else lives in `src/components/modules/<Domain>/`.
- **Layering is `component -> _action.ts -> service -> httpClient`.** The browser never talks to the API and never sees its address. Actions never throw; they return an `ActionResult`.
- **Errors are codes** from the API. Their words are in `src/copy/errors.ts`, and `failureText()` fills in the waiting time.
- The proxy only checks that a login cookie exists. Every panel page still calls `requireMe()` first, which asks the API (`pageGuards.test.ts` looks at all of them). Pages under `/admin` call `requireAdmin()`: a Super Admin without an authenticator app only gets to `/admin/security`.
- The API is told the visitor's address from the last part of `x-forwarded-for`, but only on Vercel or with `BEHIND_PROXY=1`. Without a proxy that sets it, a visitor could make one up and get around the limits on login.
- Tables in the panel go through `DataTable`, which turns rows into short lists on a phone. A new panel page needs its own `loading.tsx`, and `requireMe()` first.
- Uploaded number lists are read in the browser (`lib/numberFile`). Our server gets only names and numbers, never the file.
- Identity papers are the one kind of file that passes our server. `lib/paperFile` draws photos again first, so they are small and carry no location. Never show a paper or a full NID number back to a customer, also not to its owner.
- Only a Super Admin sees papers, through `/admin/kyc/[id]/papers/[kind]`. Every look is written in the log, so nothing opens or loads ahead by itself: a button or a plain `<a>`, never `Link`. The headers that keep a paper from running a script are in `lib/securityHeaders`, because `next.config.ts` wins over a route.
- A Super Admin says no only with a reason (`ReasonForm`). What touches money, prices or access, approving identity papers, and letting a held campaign go out goes through `PasswordForm`.
- **A team has an owner, people who may send and people who may not.** The API decides (`OWNER_ONLY`, `MAY_NOT_SEND`); the website only leaves out what would be refused. Pages of the owner (keys, papers, payouts, team) call `requireOwner()`, and their menu entry says `forOwner`. Everything that sends, and everything that nobody can bring back (deleting a list, someone in it or a recording), looks at `business.maySend`. Their own drafts they may delete (`mayDelete` from the API). Pausing and "stop all" are for everyone.
- `/join` is the page behind the SMS for someone who was invited. It says who invites before it asks for anything, and never shows the whole number.
- Pages that need a checked NID show `KycNotice`. The API decides what is open (`business.level`); the website only explains it.
- Text boxes with a `value` use `useEarlyText` (`Field` does), so words typed before the page is ready are kept.
- A campaign starts for the exact cost the customer saw (`maxCost`). When the API answers `PRICE_CHANGED`, show the new cost and ask again. Never start one with a cost worked out in the browser. "Now" is the moment the button is pressed, not the moment the page was opened.
- The warning after a harmful text (`WarningNotice`) says what was wrong and that the account can be banned. No text for customers may say that one of us reads, reviews or watches what they send.
- `/admin/customers/[id]/messages` is written in the log when it opens, so only a plain `<a>` leads there. A search on `/admin/numbers` is written down too. Both ask `askedHere`, so a link on another site cannot do that for a Super Admin.
- A monthly fee is only for a customer we agreed on one with. `MonthFeeNotice` says when it is taken next, and the cost of a campaign names it. The refund page and the terms say how it works, so they change with `takeFee` in the API.
- An order by area (`/dashboard/areas`) shows the price before anything is paid, and says yes to exactly that price. Never promise that everyone in an area is reached.
- A bank transfer can come after its recharge was cancelled. Then a Super Admin finds it by its number on `/admin/recharges` and adds it there.
- Money goes back the way it came in. No form asks for a number or an account to send it to, because a stolen login would then empty the balance.
- `POLICY.reopenDays` is `REOPEN_DAYS` in the API. Change both together.
- A row in `CustomerChanges` that goes away once its work is done belongs in the `value` of the `FocusOnChange` there, or the cursor is lost with it.
- Google sends people back to `/login/google` with a code that works once. `lib/googleBack` uses it once, also when React starts the page twice, and then takes it out of the address. Opened again without a code, the page goes on with an unfinished sign up, or to `/login`. The API decides what comes next; the website never looks at who it is. The address also stands in the Google console, so never rename that page.
- Links in mails carry their token behind a `#`, so no server sees it. The page reads it when its button is pressed (`lib/linkToken`).
- Opening `/r/[code]` must not answer anything: phones and mail apps open links on their own. Only a button press counts.
- Anything that cannot be undone goes through `ConfirmButton`, a small change that can be undone through `ActionButton`.
- A new API key, webhook secret, app secret or backup code lives only in the state of the component that shows it, through `useUntilLeave`, because Next.js keeps a page that was left. Never in a URL, a cookie, storage or a log.
- Changes to login, spending or sending go through `PasswordForm`, which asks for the password again. Stopping all sending is the exception: it has to work in a second.
- The QR code for the authenticator app is drawn on our server (`lib/qrCode`). Never send a secret to an outside QR service.
- A live API key, the webhook and what we decide about a suspicious account ask for the password too (`AskPassword`, `PasswordForm`). A ban and turning something off never do.
- A busy button gets `aria-disabled`, never `disabled`, which would take the cursor away. `useSubmit` ignores a second press; anything else a button does has to check `pending` itself.
- `/terms`, `/privacy` and `/refund` promise what the code does. When the API keeps something else, keeps it longer (`lib/cleanup.ts`) or gives money back in another way, change `src/copy/privacy.ts` or `src/copy/refund.ts` with it. The pages are a draft until the owner sets `POLICY_SINCE` in `src/data/policy.ts`. What only the owner or a lawyer can decide stays in `[ ]` there, never make it up.
- The privacy page says in general words that texts can be checked against our rules. No other text for customers goes further than that.
- `/docs` says exactly what the API does. When `/v1` changes, change `src/copy/docs.ts` and `src/data/codeSamples.ts` with it. `/dashboard/docs` shows the same `DocsGuide`.
- The menu of a panel leads only to pages inside that panel, or people think they were logged out. On public pages the header and the footer ask `hasLogin()` and show the way back to the panel. That only picks a link, it never protects anything.
- Import zod from `@/lib/zod`. Never `console.*`.
- This repo is public. No password, API key, `.env` file or customer data in a commit.
- A flex item that holds a table or a code sample needs `min-w-0`, or the whole page scrolls sideways on a phone.
