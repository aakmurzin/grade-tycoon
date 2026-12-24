/**
 * Share card API — stores a PNG + meta so social crawlers get og:image.
 *
 * POST { imageBase64, meta } → { id, pageUrl, imageUrl }
 * GET  ?id=&view=page|image|json
 *
 * Optional Redis (same env as leaderboard) for multi-instance persistence.
 * Memory fallback for local / single instance.
 */

const { randomBytes } = require('node:crypto');
const { redisCmd, rateLimited, cleanText } = require('./_lib');

const PREFIX = 'grade-tycoon:share:';
const TTL_SEC = 60 * 60 * 24 * 14; // 14 days
const MAX_IMAGE_BYTES = 900_000;

const PNG_MAGIC = Buffer.from('89504e470d0a1a0a', 'hex');

/** @type {Map<string, { png: Buffer, meta: object, at: number }>} */
const memory = new Map();

function escapeHtml(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function originFromReq(req) {
  const proto = (req.headers['x-forwarded-proto'] || 'https').split(',')[0].trim();
  const host = (req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000')
    .split(',')[0]
    .trim();
  return `${proto}://${host}`;
}

function pruneMemory() {
  const cutoff = Date.now() - TTL_SEC * 1000;
  for (const [id, row] of memory) {
    if (row.at < cutoff) memory.delete(id);
  }
  while (memory.size > 80) {
    const first = memory.keys().next().value;
    memory.delete(first);
  }
}

async function saveShare(id, png, meta) {
  pruneMemory();
  memory.set(id, { png, meta, at: Date.now() });
  try {
    const payload = JSON.stringify({
      meta,
      png: png.toString('base64'),
      at: Date.now(),
    });
    await redisCmd(['SET', PREFIX + id, payload, 'EX', String(TTL_SEC)]);
  } catch {
    /* memory-only */
  }
}

async function loadShare(id) {
  const mem = memory.get(id);
  if (mem) return mem;
  try {
    const raw = await redisCmd(['GET', PREFIX + id]);
    if (!raw) return null;
    const parsed = typeof raw === 'string' ? JSON.parse(raw) : raw;
    const png = Buffer.from(parsed.png, 'base64');
    const row = { png, meta: parsed.meta || {}, at: parsed.at || Date.now() };
    memory.set(id, row);
    return row;
  } catch {
    return null;
  }
}

const PAGE_TEXT = {
  en: { about: (n) => `Net profit ${n}. Play Grade Tycoon, then run live P&L on grade.app.`, net: 'Net profit', play: 'Play Grade Tycoon', grade: 'Open grade.app', share: 'Share this result' },
  es: { about: (n) => `Utilidad neta ${n}. Juega a Grade Tycoon y luego lleva tu P&L en vivo en grade.app.`, net: 'Utilidad neta', play: 'Jugar a Grade Tycoon', grade: 'Abrir grade.app', share: 'Compartir este resultado' },
};

function sharePageHtml(origin, id, meta) {
  const lang = meta.lang === 'es' ? 'es' : 'en';
  const text = PAGE_TEXT[lang];
  const company = escapeHtml(meta.company || 'Grade Tycoon');
  const net = escapeHtml(meta.netLabel || '');
  // Built here, not taken from the request: otherwise anyone could host their own text on our domain.
  const title = `${company} — Grade Tycoon P&amp;L`;
  const desc = escapeHtml(text.about(meta.netLabel || ''));
  const imageUrl = `${origin}/api/share?id=${encodeURIComponent(id)}&view=image`;
  const pageUrl = `${origin}/s/${encodeURIComponent(id)}`;
  const playUrl = escapeHtml(origin);

  return `<!DOCTYPE html>
<html lang="${lang}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta name="description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${pageUrl}">
<meta property="og:image" content="${imageUrl}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${desc}">
<meta name="twitter:image" content="${imageUrl}">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Manrope:wght@500;800&display=swap">
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;box-sizing:border-box;
    background:#8fd0f7;color:#2b2146;font-family:Manrope,system-ui,sans-serif;padding:24px;}
  .card{max-width:720px;width:100%;box-sizing:border-box;padding:18px;text-align:center;background:#fffaf0;
    box-shadow:0 -3px 0 #2b2146,0 3px 0 #2b2146,-3px 0 0 #2b2146,3px 0 0 #2b2146;}
  img{width:100%;height:auto;display:block;}
  h1{font-size:22px;margin:20px 0 8px;}
  p{line-height:1.5;margin:0 0 16px;}
  a.btn{display:inline-block;background:#0351FF;color:#fff;text-decoration:none;
    border:3px solid #2b2146;padding:12px 18px;font-weight:800;margin:4px;}
  a.btn.alt{background:#fff;color:#2b2146;}
  a.sub{color:#0351FF;}
</style>
</head>
<body>
  <div class="card">
    <img src="${imageUrl}" alt="${company} P&amp;L card" width="1200" height="630">
    <h1>${company}</h1>
    <p>${net ? `${text.net}: <strong>${net}</strong><br>` : ''}${desc}</p>
    <a class="btn" href="${playUrl}">${text.play}</a>
    <a class="btn alt" href="https://grade.app/?utm_source=grade-tycoon&amp;utm_medium=game&amp;utm_campaign=share-page">${text.grade}</a>
    <p style="margin-top:18px;font-size:13px"><a class="sub" href="${pageUrl}">${text.share}</a></p>
  </div>
</body>
</html>`;
}

module.exports = async function handler(req, res) {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const origin = originFromReq(req);

  if (req.method === 'POST') {
    try {
      if (await rateLimited(req, 'share', 10, 600)) {
        res.statusCode = 429;
        return res.json({ error: 'Too many requests' });
      }
      const body = typeof req.body === 'string' ? JSON.parse(req.body || '{}') : req.body || {};
      const raw = String(body.imageBase64 || '').replace(/^data:image\/\w+;base64,/, '');
      if (!raw) {
        res.statusCode = 400;
        return res.json({ error: 'imageBase64 required' });
      }
      const png = Buffer.from(raw, 'base64');
      if (!png.length || png.length > MAX_IMAGE_BYTES) {
        res.statusCode = 400;
        return res.json({ error: 'image too large or empty' });
      }
      if (!png.subarray(0, 8).equals(PNG_MAGIC)) {
        res.statusCode = 400;
        return res.json({ error: 'PNG required' });
      }
      const meta = {
        lang: body.meta?.lang === 'es' ? 'es' : 'en',
        company: cleanText(body.meta?.company, 48, 'Company'),
        netLabel: String(body.meta?.netLabel || '').replace(/[^\d.,$\s\-−]/g, '').slice(0, 24),
      };
      const id = randomBytes(10).toString('hex');
      await saveShare(id, png, meta);
      const pageUrl = `${origin}/s/${id}`;
      const imageUrl = `${origin}/api/share?id=${id}&view=image`;
      return res.json({ id, pageUrl, imageUrl, expiresInDays: 14 });
    } catch (e) {
      res.statusCode = 500;
      console.error('[share]', e);
      return res.json({ error: 'share failed' });
    }
  }

  if (req.method === 'GET') {
    const id = String(req.query.id || '').replace(/[^a-z0-9]/gi, '').slice(0, 24);
    const view = String(req.query.view || 'page');
    if (!id) {
      res.statusCode = 400;
      return res.json({ error: 'id required' });
    }
    const row = await loadShare(id);
    if (!row) {
      res.statusCode = 404;
      return res.json({ error: 'share not found or expired' });
    }
    if (view === 'image') {
      res.setHeader('Content-Type', 'image/png');
      res.setHeader('Cache-Control', 'public, max-age=86400');
      return res.end(row.png);
    }
    if (view === 'json') {
      return res.json({ id, meta: row.meta, imageUrl: `${origin}/api/share?id=${id}&view=image` });
    }
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=3600');
    return res.end(sharePageHtml(origin, id, row.meta));
  }

  res.statusCode = 405;
  return res.json({ error: 'method not allowed' });
};
