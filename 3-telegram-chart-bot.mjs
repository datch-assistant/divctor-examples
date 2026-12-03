// Node 18+. Send "1,2,3,5" to the bot and it replies with a bar chart as an SVG file.
// Needs two env vars: TELEGRAM_TOKEN (from @BotFather) and DIVCTOR_KEY.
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

async function reply(chatId, svg) {
  const form = new FormData();
  form.append('chat_id', String(chatId));
  form.append('document', new Blob([svg], { type: 'image/svg+xml' }), 'chart.svg');
  await fetch(`${tg}/sendDocument`, { method: 'POST', body: form });
}

let offset = 0;
for (;;) {
  const r = await (await fetch(`${tg}/getUpdates?timeout=30&offset=${offset}`)).json();
  for (const u of r.result ?? []) {
    offset = u.update_id + 1;
    const text = u.message?.text ?? '';
    const values = text.split(',').map(Number);
    if (values.length && values.every(Number.isFinite)) {
      reply(u.message.chat.id, await chartSvg(values)).catch(console.error);
    }
  }
}
