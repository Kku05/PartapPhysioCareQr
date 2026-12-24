# Partap Physio Care — QR Review Helper (`PROJECT_OVERVIEW.md`)

## Purpose
A zero-dependency static web app for **Partap Physio Care** that helps patients leave natural, unique Google reviews in ~5–8 seconds after scanning a clinic QR code.

## User Flow
1. Patient scans the clinic QR standee (`standee.html` generates the printable QR pointing to the hosted `index.html`).
2. **Tap 1 — Patient Group:** `Child`, `Adult` (default), or `Old / Senior`.
3. **Tap 2 — Reason of Visit:** Choose a preset physiotherapy category (`Back / Neck Pain`, `Knee / Joint Pain`, `Sports Injury`, `Paralysis / Rehab`, `General Physio`) or tap **Other** to type a custom reason.
4. **Tap 3 — Language:** `Hinglish` (default), `हिन्दी`, or `English`.
5. **Review Preview:** Immediately displays a natural, non-repetitive Haryana-style review tailored to age and condition (editable, with a `New` shuffle button, session tracking, `localStorage` memory, and global Vercel Blob sync via `/api/reviews` so already-used/posted reviews are not shown again).
6. **Copy & Open Google:** Copies the review text (Clipboard API with `execCommand` fallback for restricted QR scanner WebViews), saves it globally via `POST /api/reviews` + locally, and redirects directly to `https://search.google.com/local/writereview?placeid=ChIJ2erNOgDtDTkRNxhAPcpBW-Q`.

## Architecture & Files
- `index.html` — Mobile-first patient review helper UI + `/api/reviews` sync.
- `api/reviews.mjs` — Vercel Node.js Function (`GET`/`POST`) backed by private Vercel Blob (`used-reviews.json`) for global deduplication across devices.
- `package.json` — Minimal manifest declaring `@vercel/blob`.
- `review.js` — Single source of truth for treatments, languages, sanitization, and combinatorial review generation (Browser + CommonJS).
- `qr.js` — Self-contained ISO/IEC 18004 Byte-mode (EC Level M, Versions 1–6) SVG QR encoder (Browser + CommonJS).
- `standee.html` — Printable clinic tabletop QR standee generator (`Print Standee` / `Download QR SVG`).
- `test.js` — Zero-framework Node `assert` verification script for `review.js` and `qr.js`.

## Constraints
- No backend or npm dependencies required; deploys directly on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
- Reviews avoid artificial punctuation/extra dots so outputs read like authentic human posts.
