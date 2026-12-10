# Changelog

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
