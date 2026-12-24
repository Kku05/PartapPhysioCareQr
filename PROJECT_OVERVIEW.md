# Partap Physio Care — QR Review Helper (`PROJECT_OVERVIEW.md`)

## Purpose
A zero-dependency static web app for **Partap Physio Care** that helps patients leave natural, unique Google reviews in ~5–8 seconds after scanning a clinic QR code.

## User Flow
1. Patient scans the clinic QR standee (`standee.html` generates the printable QR pointing to the hosted `index.html`).
2. **Tap 1 — Reason of Visit:** Choose a preset physiotherapy category (`Back / Neck Pain`, `Knee / Joint Pain`, `Sports Injury`, `Paralysis / Rehab`, `General Physio`) or tap **Other** to type a custom reason.
3. **Tap 2 — Language:** `Hinglish` (default), `हिन्दी`, or `English`.
4. **Review Preview:** Immediately displays a natural, casual Haryana-style review (editable, with a `New` shuffle button, session tracking, and `localStorage` memory so already-used/posted reviews are not shown again on that device).
5. **Copy & Open Google:** Copies the review text (Clipboard API with `execCommand` fallback for restricted QR scanner WebViews) and redirects to `https://www.google.com/search?q=Partap+physio+care+Gohana#lrd=0x390ded003acdead9:0xe45b41ca3d401837,3,,,,`.

## Architecture & Files
- `index.html` — Mobile-first patient review helper UI.
- `review.js` — Single source of truth for treatments, languages, sanitization, and combinatorial review generation (Browser + CommonJS).
- `qr.js` — Self-contained ISO/IEC 18004 Byte-mode (EC Level M, Versions 1–6) SVG QR encoder (Browser + CommonJS).
- `standee.html` — Printable clinic tabletop QR standee generator (`Print Standee` / `Download QR SVG`).
- `test.js` — Zero-framework Node `assert` verification script for `review.js` and `qr.js`.

## Constraints
- No backend or npm dependencies required; deploys directly on any static host (Vercel, Netlify, Cloudflare Pages, GitHub Pages).
- Reviews avoid artificial punctuation/extra dots so outputs read like authentic human posts.
