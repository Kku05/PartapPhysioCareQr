# Master Code Index (`CODE_INDEX.md`)

## Modules & Exports

### `review.js` (`window.PartapReview` / CommonJS)
- `CLINIC_NAME`: `'Partap Physio Care'`
- `GOOGLE_REVIEW_URL`: `'https://search.google.com/local/writereview?placeid=ChIJ2erNOgDtDTkRNxhAPcpBW-Q'`
- `AGE_GROUPS`: Array of `{ id, label }` (`child`, `adult`, `old`)
- `TREATMENTS`: Array of `{ id, label }` (`back`, `knee`, `sports`, `rehab`, `general`, `other`)
- `sanitizeReason(raw)`: Strips `<` / `>`, collapses whitespace, trims to 60 characters.
- `normalizeReview(text)`: Collapses whitespace, trims, and lowercases review text for exact deduplication.
- `buildReview(options)`: Generates `{ text, language, ageGroup, treatmentId, usedParts }` using weighted random language selection (mostly Hinglish/Haryanvi), optional casual shorthand/typos (`humanizeText`), `ageGroup`, `treatmentId`, `customReason`, `recent` phrase memory, and `excludeReviews`.

### `qr.js` (`window.PartapQR` / CommonJS)
- `encodeMatrix(text)`: Encodes UTF-8 strings (up to 106 bytes, Versions 1–6, EC Level M) into a 2D binary QR module matrix using optimal mask selection.
- `renderSVG(text, quietZone)`: Renders crisp `<svg>` markup for a QR code with configurable quiet zone (default `4`).

## Web Pages & API

### `api/reviews.mjs`
- `GET()`: Reads private Vercel Blob `used-reviews.json` (`useCache: false`) and returns `{ used, persistent }`.
- `POST(request)`: Normalizes `body.text` via `normalizeReview` from `review.js` and appends to `used-reviews.json` (capped at 1000 entries).

### `index.html`

### `index.html`
- Loads `review.js` and drives the patient UI (`#ageChips`, `#treatmentChips`, `#otherWrap`, `#otherInput`, `#reviewText`, `#shuffleBtn`, `#copyOpenBtn`, `#statusMsg`, `#fallbackWrap`).
- Handles clipboard copy (`navigator.clipboard.writeText` with `execCommand('copy')` fallback) and opens `GOOGLE_REVIEW_URL`.

### `standee.html`
- Loads `qr.js` and drives the printable clinic QR standee (`#urlInput`, `#qrBox`, `#printBtn`, `#downloadBtn`).

## Verification

### `test.js`
- Runnable via `node test.js`; validates all languages/treatments, `Other` custom reason injection and blank fallback, sanitization, anti-repeat variety, and QR matrix/SVG invariants.
