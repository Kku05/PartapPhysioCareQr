import { get, put } from '@vercel/blob';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const { normalizeReview } = require('../review.js');

const BLOB_PATH = 'used-reviews.json';
const MAX_STORED = 1000;

async function readUsedReviews() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    return { used: [], persistent: false };
  }
  try {
    const result = await get(BLOB_PATH, { access: 'private', useCache: false });
    if (!result || result.statusCode !== 200) {
      return { used: [], persistent: true };
    }
    const parsed = await new Response(result.stream).json();
    return {
      used: Array.isArray(parsed) ? parsed : [],
      persistent: true
    };
  } catch (err) {
    if (err && (err.name === 'BlobNotFoundError' || err.status === 404)) {
      return { used: [], persistent: true };
    }
    throw err;
  }
}

export async function GET() {
  try {
    const data = await readUsedReviews();
    return Response.json(data, {
      headers: { 'Cache-Control': 'no-store' }
    });
  } catch (err) {
    console.error('[api/reviews] GET failed:', err);
    return Response.json({ used: [], persistent: false });
  }
}

export async function POST(request) {
  try {
    const body = await request.json().catch(() => ({}));
    const norm = normalizeReview(body && body.text);
    if (!norm || norm.length > 600) {
      return Response.json({ ok: false, error: 'Invalid review text' }, { status: 400 });
    }
    if (!process.env.BLOB_READ_WRITE_TOKEN) {
      return Response.json({ ok: true, persistent: false });
    }

    // ponytail: read-merge-write single private Blob JSON list; fine for clinic volume, upgrade to Upstash Redis SADD if high concurrency.
    const current = await readUsedReviews();
    const list = current.used;
    if (!list.includes(norm)) {
      list.push(norm);
      if (list.length > MAX_STORED) {
        list.splice(0, list.length - MAX_STORED);
      }
      await put(BLOB_PATH, JSON.stringify(list), {
        access: 'private',
        allowOverwrite: true,
        addRandomSuffix: false,
        contentType: 'application/json'
      });
    }

    return Response.json({ ok: true, persistent: true, count: list.length });
  } catch (err) {
    console.error('[api/reviews] POST failed:', err);
    return Response.json({ ok: false, error: 'Storage error' }, { status: 500 });
  }
}
