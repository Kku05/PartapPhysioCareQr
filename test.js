'use strict';

var assert = require('assert');
var review = require('./review.js');
var qr = require('./qr.js');

// 1. Check presets, age groups & languages
var NEW_REVIEW_URL = 'https://search.google.com/local/writereview?placeid=ChIJ2erNOgDtDTkRNxhAPcpBW-Q';
assert.strictEqual(review.GOOGLE_REVIEW_URL, NEW_REVIEW_URL);
assert(review.TREATMENTS.some(function (t) { return t.id === 'other'; }), 'Must include Other option');
assert.strictEqual(review.AGE_GROUPS.length, 3, 'Must include child, adult, old age groups');

assert.strictEqual(review.LANGUAGES, undefined, 'Language picker export should be removed');
['hinglish', 'hindi', 'english'].forEach(function (lang) {
  review.AGE_GROUPS.forEach(function (age) {
    review.TREATMENTS.forEach(function (t) {
      var out = review.buildReview({
        ageGroup: age.id,
        treatmentId: t.id,
        customReason: t.id === 'other' ? 'slip disc' : '',
        language: lang
      });
      assert(out.text.length > 15, 'Review too short for ' + lang + '/' + age.id + '/' + t.id);
      assert(!out.text.includes('{reason}'), 'Unreplaced placeholder');
      assert(!out.text.includes('..'), 'No extra dots allowed');
      assert(!out.text.includes('—'), 'No em-dashes allowed');
      assert(!/\s{2,}/.test(out.text), 'No double spaces: ' + out.text);
      assert(/partap|dr\s*saab|dr\b|doctr|doctor|clinic|clinik|प्रताप|डॉक्टर|क्लिनिक/i.test(out.text), 'Missing clinic/doctor reference: ' + out.text);
      if (t.id === 'other') {
        assert(out.text.includes('slip disc'), 'Custom reason missing in ' + lang);
      }
    });
  });
});

// Weighted random language distribution check (mostly Hinglish/Haryanvi)
var counts = { hinglish: 0, hindi: 0, english: 0 };
for (var r = 0; r < 100; r++) {
  var randOut = review.buildReview({ ageGroup: 'adult', treatmentId: 'back' });
  counts[randOut.language]++;
}
assert(counts.hinglish >= 50, 'Expected mostly hinglish/haryanvi, got ' + JSON.stringify(counts));

// 2. Sanitization & blank "Other" fallback
assert.strictEqual(review.sanitizeReason('  <script>  slip   disc  '), 'script slip disc');
['hinglish', 'hindi', 'english'].forEach(function (lang) {
  var out = review.buildReview({ treatmentId: 'other', customReason: '   ', language: lang });
  assert(!/\s{2,}/.test(out.text), 'Blank customReason created double spaces');
  assert(!out.text.includes('{reason}'), 'Blank customReason left placeholder');
});

// 3. Variety & already-used exclusion check
var seen = new Set();
for (var i = 0; i < 30; i++) {
  var next = review.buildReview({
    treatmentId: 'back',
    language: 'hinglish',
    excludeReviews: Array.from(seen)
  });
  assert(!seen.has(next.text), 'Repeated excluded review: ' + next.text);
  seen.add(next.text);
}
assert.strictEqual(seen.size, 30, 'Expected 30/30 unique reviews when excluding previously shown/used ones');
assert.strictEqual(review.normalizeReview('  Back   Pain  '), 'back pain');

// 4. QR Matrix invariants
var matrix = qr.encodeMatrix(review.GOOGLE_REVIEW_URL);
var size = matrix.length;
assert.strictEqual(size, 37, 'Expected Version 5 (size 37) for 82-char Place ID URL, got size ' + size);
// Finder centers (3,3), (3, size-4), (size-4, 3) must be 1
assert.strictEqual(matrix[3][3], 1);
assert.strictEqual(matrix[3][size - 4], 1);
assert.strictEqual(matrix[size - 4][3], 1);
// Dark module at (size - 8, 8)
assert.strictEqual(matrix[size - 8][8], 1);
// Timing patterns
assert.strictEqual(matrix[6][8], 1);
assert.strictEqual(matrix[6][9], 0);
assert.strictEqual(matrix[8][6], 1);
assert.strictEqual(matrix[9][6], 0);

// SVG rendering & edge cases
var svg = qr.renderSVG('https://partap-physio.vercel.app', 4);
assert(svg.startsWith('<svg ') && svg.endsWith('</svg>'));
assert.throws(function () { qr.encodeMatrix(''); });
assert.throws(function () { qr.encodeMatrix('a'.repeat(120)); });

console.log('All Partap Physio Care QR & review checks passed (' + seen.size + ' unique variants in 30 runs).');
