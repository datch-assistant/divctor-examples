// Node 18+. Send "1,2,3,5" to the bot and it replies with a bar chart as an SVG file.
// Needs two env vars: TELEGRAM_TOKEN (from @BotFather) and DIVCTOR_KEY.
import { fileURLToPath } from 'node:url';

const tg = `https://api.telegram.org/bot${process.env.TELEGRAM_TOKEN}`;

async function chartSvg(values) {
  const res = await fetch(`https://api.divct.workers.dev/chart?apikey=${process.env.DIVCTOR_KEY}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ type: 'bar', data: values }),
  });
  if (!res.ok) throw new Error(`Divctor returned ${res.status}`);
  return res.text();
}

async function send(method, chatId, extra) {
  const form = new FormData();
  form.append('chat_id', String(chatId));
  for (const [k, v] of Object.entries(extra)) form.append(k, v);
  const res = await fetch(`${tg}/${method}`, { method: 'POST', body: form });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.ok === false) throw new Error(`Telegram ${method} failed: ${res.status} ${body.description ?? ''}`);
}

export async function handle(update) {
  const msg = update.message;
  if (typeof msg?.text !== 'string') return; // skip photos, stickers, edits, etc.
  const values = msg.text.split(',').map((s) => Number(s.trim()));
  if (!values.length || !values.every(Number.isFinite)) return;
  try {
    const svg = await chartSvg(values);
    const doc = new Blob([svg], { type: 'image/svg+xml' });
    await sendDocument(msg.chat.id, doc);
  } catch (err) {
    console.error(err.message);
    await send('sendMessage', msg.chat.id, { text: 'Could not make that chart. Try again in a minute.' }).catch(console.error);
  }
}

async function sendDocument(chatId, document) {
  const form = new FormData();
  form.append('chat_id', String(chatId));
  form.append('document', document, 'chart.svg');
  const res = await fetch(`${tg}/sendDocument`, { method: 'POST', body: form });
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body.ok === false) throw new Error(`Telegram sendDocument failed: ${res.status} ${body.description ?? ''}`);
}

async function poll() {
  let offset = 0;
  for (;;) {
    try {
      const res = await fetch(`${tg}/getUpdates?timeout=30&offset=${offset}`);
      const r = await res.json();
      if (!res.ok || r.ok === false) throw new Error(`getUpdates failed: ${res.status}`);
      for (const u of r.result ?? []) {
        offset = u.update_id + 1;
        await handle(u);
      }
    } catch (err) {
      console.error(err.message);
      await new Promise((ok) => setTimeout(ok, 5000)); // wait before retrying
    }
  }
}

if (process.argv[1] === fileURLToPath(import.meta.url)) poll();
