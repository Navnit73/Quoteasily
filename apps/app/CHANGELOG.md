# Changelog

## Performance pass (2026-12-11)

Benchmarked with `scripts/bench.mts` (32k quotes, 60k activity events) and a 20-connection load test against a production build.

### Changed
- New indexes for the quote list, a customer's quotes, the monthly quote cap, Reports and the hourly jobs; invoices list; payments by date; activity indexes now include `_id` so the dashboard and notifications no longer sort the whole log in memory.
- Reports sums revenue by month in MongoDB and reuses one date formatter (was one per quote): 4 → 64 req/s under load.
- The follow-up job loads only the fields the email needs and fetches orgs and customers once per run (33 MB → 6 MB per run on the benchmark data).
- Quote reads and saves no longer load the sent-version snapshots.
- One membership and one business query per request, shared by the tenant lookup and the business switcher (was four).
- Customer form loads on demand: /customers 364 → 246 kB first load, quote builder 396 → 284 kB.
- MongoDB pool 20 (2 kept warm), 5s server-selection timeout.

### Fixed
- The in-memory rate limiter never forgot expired keys, so its memory grew with every new IP, email and user.

### After deploying
Run `pnpm db:indexes` against production once to drop the indexes these replace (single-field `status` and `customerId` on quotes, the old activity indexes). New indexes are built automatically on start.


## Paid plans with Dodo Payments (2026-12-11)

### Decided
- Reverses the earlier "no paid plans" decision. Free: 10 quotes a month, 1 person. Pro ($50/month): unlimited quotes, automatic follow-ups, good/better/best options, invoices. Team ($79/month): Pro plus up to 5 people, Reports and Integrations. Both paid plans have a 3-day free trial (set on the Dodo products). Existing businesses start on Free.
- Contractors' customers still pay contractors directly; Dodo only bills QuoteEasily's own subscriptions.

### Added
- Settings > Billing: plan cards, Upgrade (Dodo checkout), Switch plan (prorated, in place), Manage billing (Dodo customer portal: card, receipts, cancel).
- `POST /api/payments/webhook`: verifies the Dodo signature and syncs plan, status and renewal date from `subscription.*` events. Late or replayed events can't roll the state back, and a replaced subscription's events are ignored.
- Upgrade prompts on Reports, Integrations, the builder's Add option, Create invoice, the monthly quote cap and team invites.

### Changed
- Pricing page: Pro shows $50 (what Dodo charges); removed the "Online deposits & payments" claim. Terms and privacy policy name Dodo Payments.
- While a payment is failing or the plan is on hold, Upgrade and Switch point to Manage billing instead (Dodo rejects plan changes then, and a new checkout would bill twice). Duplicating a quote with options on a plan without them keeps only the headline option. The follow-ups switch and the getting-started invoice step say they need Pro.
- Without Team, the calendar feed returns 404 and outgoing webhooks stop. Quotes that already had options keep them after a downgrade, and existing invoices stay open.

### What to test manually
1. As a Free business: create 10 quotes, then the 11th shows the limit. Add option, Create invoice, Reports and Integrations all point to Billing.
2. Settings > Billing > Upgrade to Pro: Dodo checkout opens with your email; pay (use a 100% discount code: the key is live); you return to Billing and, after the webhook, see "You're on Pro. It renews on ...".
3. Switch to Team: the plan changes in place after the webhook; Reports opens.
4. Manage billing: the portal opens; cancel; Billing shows "It ends on ... and won't renew".
5. Dodo dashboard > Webhooks: deliveries to app.quoteasily.com/api/payments/webhook return 200.


## Phase 3: team, reports, integrations (2026-12-11)

### Added
- **Team.** Settings > Team: invite people by email as admin, estimator or viewer (7-day link, bound to that email, only a hash stored), change roles, remove people, cancel invites. New people sign up from the invite and skip business setup. Only the owner makes admins; the owner can't be removed. People on several teams switch business from the profile menu (the switch is honored only for real memberships). Viewers get a read-only quote builder. The quotes list shows who wrote each quote once there is a team.
- **Reports** (owners and admins): quotes sent, win rate, won value, payments collected for a chosen period; won revenue by month for 12 months (with a table view); what customers still owe and how much is past due; results by person.
- **Integrations** (owners and admins): QuickBooks Online CSV exports for invoices (one row per line) and customers; a private calendar feed (.ics) of quote expiry and invoice due dates for Google, Apple or Outlook calendar, with a reset; up to 5 signed webhooks (works with Zapier's Catch Hook) for quote sent/viewed/accepted/declined, invoice created and payment recorded, with a test button and last delivery status.
- Invoices and Reports are reachable from the profile menu on phones.

### Changed
- No plan caps the number of people any more (no billing).

### Fixed
- A payment dated today was stored at noon, so before noon reports left it out.

### What to test manually
1. Settings > Team: invite an email as Estimator; open the link from `.dev-mail/` in a private window; create the account (email is filled in) and join; the new person lands on the dashboard of your business.
2. Change them to Viewer; as them, open a quote: it's read-only and Send is hidden. Try the invite link again: it no longer works.
3. Invite the same email from a second business; accept; switch between businesses from the profile menu.
4. Reports: switch periods; hover a column; open Show as table; check Collected matches the payments you recorded.
5. Integrations: download both CSVs and open them in a spreadsheet; create the calendar link and subscribe in Google Calendar; add a webhook (a Zapier Catch Hook or webhook.site), press send, then accept a quote and see the event arrive.
6. Try adding `https://127.0.0.1/x` as a webhook: it's refused.


## Phase 2: options, signatures, follow-ups, invoices, notifications (2026-12-11)

### Decided
- No payment collection and no Stripe anywhere: contractors' customers pay them directly, and QuoteEasily has no paid plans for now. The free plan has unlimited quotes and every feature.

### Added
- **Good / better / best options.** "Offer options" in the builder turns a quote into 2 to 4 options, each with its own lines (adding one copies the current option). Tax, discount and deposit are shared. The customer compares options and add-ons on the quote page and accepts one; the PDF lists every option until then; the quote email shows the price range.
- **Drawn signature.** Accepting needs a typed name and a drawn signature (finger, pen or mouse). The signature is stored with the quote as a small PNG and appears on the PDF and the activity page. On acceptance the customer and the contractor both get the signed PDF by email.
- **Automatic follow-ups and expiry.** An hourly job inside the app emails customers who haven't answered 3 and 7 days after sending (on by default; switch in Business & branding) and marks quotes past their valid-until date as expired. Each reminder is claimed in the database before sending, so it never goes out twice.
- **Invoices.** "Create invoice" on an accepted quote copies exactly what was accepted (ticked add-ons in, unticked out). Invoices list and detail pages, record payments by hand (cash, check, card, bank transfer, other) with a running balance, remove a mistaken payment, email the invoice PDF, void an unpaid invoice. Paying in full marks the quote paid. An invoiced quote's items and prices are locked.
- **Notifications.** The header bell shows customer views, accepts, declines and comments plus follow-ups and expired quotes, with an unread count kept per user on the server (it follows you across devices).

### Fixed
- Dashboard activity rows for invoices linked to a quote URL that doesn't exist.
- Drag-to-reorder and a builder-only loading screen caused hydration warnings on the quote builder.

### What to test manually
1. Open a draft quote, tap **Offer options**, add a third option, change a price in it, reload: each option keeps its own lines and total.
2. Send it; open the customer link in a private window; switch options and tick an add-on: the total updates; accept one with a typed name and a drawn signature.
3. Check `.dev-mail/` (dev) or both inboxes: the contractor and the customer each get the signed PDF, showing only the chosen option and the signature.
4. In the builder the accepted option has a check mark; tap **Create invoice**; record a partial payment, then **Fill balance** and record the rest: the invoice and the quote both show **Paid**.
5. Email the invoice and open the attached PDF: due date, payments and balance due.
6. Try changing a price on the invoiced quote: it's refused with "items and prices are locked".
7. Business & branding: turn **Automatic follow-ups** off and on, save, reload.
8. Open the bell: the badge clears, stays cleared after reload, and comes back when a customer views a quote.
9. On a phone (375px): sign with a finger; scrolling the page must not clear the signature.


## Phase 1 audit fixes (2026-12-10)
- Error messages (plan limit, not found, permission, rate limit, quote closed) showed "Something went wrong" in production builds; errors now carry explicit names.
- Clearing a field (intro, terms, notes, customer, valid-until, business and customer fields) didn't persist; updates now `$unset` cleared fields.
- Two tabs or devices editing the same quote could silently overwrite each other; saves now use an edit revision and the stale side is told to reload.
- Leaving the builder with an unsaved, invalid change now asks before navigating; validation errors no longer retry and re-toast every 5 seconds.
- A photo finishing its upload could undo edits made meanwhile.
- Expired quotes could be re-sent; sending now asks for a new valid-until date.
- PDF logos are restricted to the org's own uploads or bucket (blocks server-side requests to arbitrary URLs and paths).
- Google sign-in no longer links to an existing password account (account pre-registration takeover).
- SMS, WhatsApp and Link sharing now open within the tap, so iOS Safari doesn't block them.
- Price book markup accepts decimals; section subtotals use the shared totals math; the dashboard activity lookup is org-scoped.

## Phase 1: foundation and core quoting (2026-12-10)

### Added
- Email/password sign-up and login (Google sign-in when configured), JWT sessions, rate-limited auth.
- Onboarding wizard: business name, logo, trade(s), currency, tax rate, terms; loads trade packs (price book, assemblies, template) for 10 trades.
- Dashboard: pipeline value, won value, win rate, drafts, quotes by status, recent activity.
- Customers: list with search, add/edit/delete, per-customer quotes, "new quote for customer".
- Price book: search, add/edit with cost / markup / price kept in sync, CSV import (validated per row) and export (formula-injection safe).
- Quote builder (phone-first): customer picker with inline create, sections, add from price book, assemblies with dimension prompts, custom lines, drag-to-reorder, duplicate/remove with undo, quantity formulas (`12*10`) and steppers, unit switching, per-line markup, taxable and optional toggles, customer note per line, camera photos, internal vs customer notes, terms, job address, validity date, sticky live totals (subtotal, tax, discount, margin, deposit, total), autosave with retry.
- Quotes list with status filters, search and pagination; duplicate and delete; start from template.
- Branded PDF (classic, modern, compact) with live preview and download.
- Send by email (Resend, dev outbox fallback), SMS, WhatsApp and copy/share link; version snapshot on send.
- Public quote page `/q/[token]`: mobile layout, view tracking, optional add-ons, accept (typed name with IP/UA/time), decline with reason, comments, PDF download; contractor gets an email on accept/decline.
- Activity page with acceptance record and comments.
- Business & branding settings (logo, color, PDF layout, defaults).
- Multi-tenant data layer, role checks, plan limits (`can()` / `limits()`), security headers, noindex on the app.

### What to test manually
1. Sign up at 375px width → onboarding → pick 2 trades → land on New quote with the tutorial tip.
2. Start from a template; add a customer from the builder; add 5 lines from the price book and 1 custom line.
3. Type `14*12` in a quantity and check `= 168` shows; change cost and see price follow markup; change price and see markup update.
4. Turn a line into an optional add-on and see it leave the total.
5. Open Preview; switch classic/modern/compact; download the PDF; compare totals with the builder.
6. Send by email; open `.dev-mail/` (dev) or your inbox; open the link in a private window; check status becomes **Viewed** in the builder.
7. On the public page tick the optional add-on, accept with your name; the contractor email arrives and the builder shows **Accepted**.
8. Edit a price on the accepted quote; the status returns to **Sent** and the activity log shows "signature cleared".
9. Free plan: create a 6th quote in one month and see the upgrade message.
10. Log in as a second user in another org and confirm you can't open the first org's quote URLs (404).

### Key mobile screens
- **Builder:** sticky header with number, status and save state; customer card; title; section cards with draggable rows that expand inline for editing; "Add item" opens a bottom sheet with search, assemblies and a custom-line option; bottom bar shows margin, deposit and total, expands to tax/discount/deposit, with Preview and Send buttons.
- **Public quote:** brand bar, business contact, quote summary, line items, optional add-ons with checkboxes, totals, Accept/Decline, questions box, terms.
- **Lists:** search field, horizontal status chips, rows with title, customer, total and status badge; bottom tab bar with a raised orange New button.
