// Prints what the page's score and fixture parsers read from data.json. Exits 1 if all score groups are empty.
import { readFileSync } from 'node:fs';
const data = JSON.parse(readFileSync(process.argv[2] || '_site/data.json', 'utf8'));
const appJs = readFileSync(new URL('../app.js', import.meta.url), 'utf8');
const a = appJs.indexOf('function md(s)'), b = appJs.indexOf('async function scoresRefresh');
if (a === -1 || b === -1) {
  console.error('Could not locate score parser functions in app.js');
  process.exit(1);
}
const P = new Function(
  'var DAY_MS=864e5,MN={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};' +
  appJs.slice(a, b) +
  ';return {fbRows,nflRows,rugbyRows,irfuRows}'
)();
const t = (re) => Object.entries(data.fetch || {}).filter(([u]) => re.test(u)).map(([, v]) => v).join('\n');
const n = nfl => nfl.res.length + ' results, ' + nfl.nxt.length + ' upcoming';
const muRes = P.fbRows(t(/football\/team\/results/), true).length;
const muFx = P.fbRows(t(/football\/team\/fixtures/), false).length;
const lions = P.nflRows(t(/nfl\/team\/schedule/));
const irRes = P.rugbyRows(t(/rugby\/results/)).length;
const irFx = P.irfuRows(t(/irishrugby/)).length;
const rows = {
  'Man United results': muRes,
  'Man United fixtures': muFx,
  'Lions schedule': n(lions),
  'Irish rugby results': irRes,
  'Irish rugby fixtures': irFx,
};
let okGroups = 0;
for (const [k, v] of Object.entries(rows)) {
  const ok = k === 'Man United results' || k === 'Man United fixtures'
    ? (muRes + muFx) > 0
    : (typeof v === 'number' ? v > 0 : !/^0 results, 0/.test(v));
  if (ok) okGroups++;
  console.log((ok ? 'ok   ' : 'FAIL ') + k.padEnd(22) + v);
}
const staleCount = data.meta?.staleCount ?? (Array.isArray(data.stale) ? data.stale.length : 0);
if (staleCount > 0) {
  console.warn(`WARN ${staleCount} source(s) using cached copy: ${(data.meta?.stale || data.stale || []).join(', ')}`);
}
if (okGroups === 0) {
  console.error('All score groups are empty — failing check.');
  process.exit(1);
}
