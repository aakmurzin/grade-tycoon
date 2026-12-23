/** Shared by the API routes. The underscore keeps Vercel from serving this file as a route. */
const { createHash, timingSafeEqual } = require('node:crypto');

function redisCreds() {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  return url && token ? { url, token } : null;
}

async function redisCmd(command) {
  const creds = redisCreds();
  if (!creds) return null;
  const res = await fetch(creds.url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${creds.token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  });
  if (!res.ok) throw new Error(`Redis error ${res.status}`);
  return (await res.json()).result;
}

const sha256 = (s) => createHash('sha256').update(String(s)).digest();
const sameSecret = (a, b) => timingSafeEqual(sha256(a), sha256(b));

/** Vercel sets x-real-ip itself, so a client cannot choose it. */
function clientKey(req) {
  const ip = req.headers['x-real-ip'] || req.socket?.remoteAddress || 'unknown';
  return sha256(`grade-tycoon:${ip}`).toString('hex').slice(0, 24);
}

const hits = new Map();
/** True when this visitor has used up `max` calls within `seconds`. */
async function rateLimited(req, name, max, seconds) {
  const slot = Math.floor(Date.now() / 1000 / seconds);
  const key = `grade-tycoon:rate:${name}:${clientKey(req)}:${slot}`;
  try {
    const n = await redisCmd(['INCR', key]);
    if (n != null) {
      if (n === 1) await redisCmd(['EXPIRE', key, String(seconds)]);
      return n > max;
    }
  } catch {
    /* count in memory instead */
  }
  if (hits.size > 5000) hits.clear();
  const n = (hits.get(key) || 0) + 1;
  hits.set(key, n);
  return n > max;
}

/** Player text ends up in other people's pages: no markup, no control characters. */
const cleanText = (value, max, fallback = '') =>
  String(value ?? '')
    .replace(/[<>&"'`\u0000-\u001f\u007f]/g, '')
    .trim()
    .slice(0, max) || fallback;

module.exports = { redisCreds, redisCmd, rateLimited, sameSecret, cleanText };
