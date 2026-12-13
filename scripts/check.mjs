// Prints what the page's score and fixture parsers read from data.json. Exits 1 if nothing parsed.
import { readFileSync } from 'node:fs';
const data = JSON.parse(readFileSync(process.argv[2] || '_site/data.json', 'utf8'));
const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const js = html.match(/<script>\s*\/\* Reads data\.json[\s\S]*?<\/script>\s*<script>([\s\S]*)<\/script>/)[1];
const a = js.indexOf('function md(s)'), b = js.indexOf('async function scoresRefresh');
const P = new Function('var DAY_MS=864e5,MN={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};' + js.slice(a, b) + ';return {fbRows,nflRows,rugbyRows,irfuRows}')();
const t = (re) => Object.entries(data.fetch).filter(([u]) => re.test(u)).map(([, v]) => v).join('\n');
const n = nfl => nfl.res.length + ' results, ' + nfl.nxt.length + ' upcoming';
const muRes = P.fbRows(t(/football\/team\/results/), true).length;
const muFx = P.fbRows(t(/football\/team\/fixtures/), false).length;
const rows = {
  'Man United results': muRes,
  'Man United fixtures': muFx,
  'Lions schedule': n(P.nflRows(t(/nfl\/team\/schedule/))),
  'Irish rugby results': P.rugbyRows(t(/rugby\/results/)).length,
  'Irish rugby fixtures': P.irfuRows(t(/irishrugby/)).length,
};
let bad = 0;
for (const [k, v] of Object.entries(rows)) {
  const ok = k === 'Man United results' || k === 'Man United fixtures' ? (muRes + muFx) > 0 : (typeof v === 'number' ? v > 0 : !/^0 results, 0/.test(v));
  if (!ok) bad++;
  console.log((ok ? 'ok   ' : 'EMPTY'), k + ':', v);
}
if (bad) console.log('\nSome score sources parsed to nothing: the site layout may have changed. Open data.json and compare it with the parsers in index.html.');
process.exit(bad ? 1 : 0);
