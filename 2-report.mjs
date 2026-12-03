// Node 18+. Builds report.html with the chart inlined as SVG (no key in the page).
import { writeFileSync } from 'node:fs';
const key = process.env.DIVCTOR_KEY;
const res = await fetch(`https://api.divct.workers.dev/chart?apikey=${key}`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ type: 'line', data: [3, 7, 4, 9, 12], labels: ['Mon','Tue','Wed','Thu','Fri'], title: 'Signups this week' }),
});
if (!res.ok) throw new Error(`Divctor returned ${res.status}`);
const svg = await res.text();
writeFileSync('report.html', `<!doctype html><meta charset="utf-8"><h1>Weekly report</h1>${svg}`);
console.log('wrote report.html');
