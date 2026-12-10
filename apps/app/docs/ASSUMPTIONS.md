# Assumptions

Decisions made instead of asking questions. Change any of them freely.

## Product
- One organization per user for now; the first membership is used. An org switcher comes with Teams (Phase 3).
- Quote numbers default to `Q-{YYYY}-{0001}` and reset each year; the counter is per org.
- Default quote validity is 30 days; expired quotes can't be accepted until re-sent.
- Deposit defaults come from the first trade picked in onboarding (service trades 0%, remodel/GC 25%, HVAC/landscaping 30%, roofing/concrete/flooring 40%). Phase 1 only *shows* the deposit; collecting it is Phase 2 (Stripe Connect).
- **Phase 1 acceptance is a typed-name signature** with IP, user agent and timestamp recorded. Drawn signatures and the emailed signed PDF are Phase 2.
- Editing items or prices on an accepted quote clears the signature and returns it to "sent", so the customer must re-approve (from research: contractors and customers expect this).
- A version snapshot is stored every time a quote is sent (revision history).
- Optional lines are excluded from totals until the customer ticks them on the public page.
- Tax is one rate per quote applied to lines marked taxable; the discount is pre-tax and prorated between taxable and non-taxable lines.
- Quantities keep up to 4 decimals; money is rounded half away from zero to the cent.
- Contractor previews of the public page (signed in as a member of the org) are not counted as customer views.
- Drafts are not visible on the public link until sent at least once.
- Starter price-book prices are illustrative US averages, not regional pricing.

## Technical
- Next.js 15.5 (as specified), Mongoose 9, Auth.js v5 beta, Zod 4, Tailwind v4.
- shadcn/ui's current CLI installs the **Base UI** variant; components are restyled to the flat design system (44px controls, 8/12px radius, no shadows or gradients). Native `<select>` is used for pickers because it gives the best phone UX.
- Emails are plain HTML templates (inline styles, table layout) rather than React Email, to avoid `react-dom/server` inside the App Router server bundle. Same output for customers.
- PDFs use Helvetica (built into react-pdf) instead of Inter, which would need font files at render time. Logos must be PNG or JPG (react-pdf doesn't support WebP/HEIC).
- Without `RESEND_API_KEY`, emails are written to `.dev-mail/` (only in development or with `DEV_FALLBACKS=1`).
- **Hosting is a single VPS with Docker Compose** (Caddy, app, marketing site, self-hosted MongoDB 8), not Vercel. Uploads are stored on a Docker volume (`UPLOAD_DIR`) and served by Caddy; R2/S3 is optional. Rate limiting stays in-memory because there's one app instance.
- Rate limiting uses Upstash Redis when configured, otherwise an in-memory window (per instance).
- Dark mode follows the operating system setting.
- The whole `app.` subdomain sends `X-Robots-Tag: noindex, nofollow` and `robots` metadata noindex.
- A local MongoDB 8.2 binary (via mongodb-memory-server) is used for development and tests, so Atlas and Docker aren't needed locally.

## Deferred (not in Phase 1)
- PWA install and offline drafting (service worker + IndexedDB): planned with Phase 4 polish; autosave retries on flaky connections today.
- Husky pre-commit: needs a git repository (this project isn't one yet). CI runs the same checks.
- Sentry: errors go through one place (`server/action.ts`) where a Sentry call can be added once a DSN exists.
- Creating/editing assemblies and templates in the UI (Phase 1 ships them from trade packs; lists are read-only).
