/**
 * FZA3HA contact relay.
 *
 * Keeps the Telegram bot credentials server-side so nothing secret ever
 * reaches the public bundle. The portfolio form posts
 * `{ name, email, message }` here and gets `{ ok: true }` back.
 *
 * Secrets (never in this file, never in the site):
 *   BOT_TOKEN      Telegram bot token
 *   CHAT_ID        destination chat id
 *   ALLOWED_ORIGIN e.g. https://fza3ha.github.io
 */
export default {
  async fetch(request, env) {
    const origin = env.ALLOWED_ORIGIN || 'https://fza3ha.github.io';
    const cors = {
      'Access-Control-Allow-Origin': origin,
      'Access-Control-Allow-Methods': 'POST, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type',
    };

    if (request.method === 'OPTIONS') return new Response(null, { status: 204, headers: cors });
    if (request.method !== 'POST') return json({ ok: false, error: 'method' }, 405, cors);

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ ok: false, error: 'json' }, 400, cors);
    }

    const name = clean(body.name, 80);
    const email = clean(body.email, 120);
    const message = clean(body.message, 2000);
    if (!name || !message) return json({ ok: false, error: 'required' }, 400, cors);

    const text = [
      '📩 رسالة جديدة من موقع FZA3HA',
      '',
      `👤 الاسم: ${name}`,
      ...(email ? [`✉️ الإيميل: ${email}`] : []),
      '',
      message,
    ].join('\n');

    const response = await fetch(`https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: env.CHAT_ID,
        text,
        disable_web_page_preview: true,
      }),
    });
    const result = await response.json().catch(() => null);
    if (!response.ok || !result || result.ok !== true) {
      return json({ ok: false, error: 'telegram' }, 502, cors);
    }
    return json({ ok: true }, 200, cors);
  },
};

function clean(value, max) {
  return typeof value === 'string' ? value.trim().slice(0, max) : '';
}

function json(payload, status, headers) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { 'Content-Type': 'application/json', ...headers },
  });
}
