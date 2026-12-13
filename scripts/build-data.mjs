// Fetches feeds, topic searches and score tables, and writes data.json for index.html.
import { writeFile, mkdir } from 'node:fs/promises';
import { JSDOM } from 'jsdom';

const OUT = process.argv[2] || '_site/data.json';
const UA = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';

// Keep these in step with FEEDS in index.html.
const FEEDS = [
  'https://feeds.bbci.co.uk/news/world/rss.xml', 'https://feeds.skynews.com/feeds/rss/world.xml', 'https://www.theguardian.com/world/rss',
  'https://feeds.bbci.co.uk/news/uk/rss.xml', 'https://feeds.bbci.co.uk/news/politics/rss.xml', 'https://feeds.skynews.com/feeds/rss/uk.xml',
  'https://feeds.skynews.com/feeds/rss/politics.xml', 'https://www.theguardian.com/politics/rss',
  'https://feeds.bbci.co.uk/news/northern_ireland/rss.xml', 'https://www.theguardian.com/uk/northernireland/rss',
  'https://feeds.bbci.co.uk/news/world/europe/rss.xml', 'https://www.theguardian.com/world/ukraine/rss',
  'https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml', 'https://feeds.skynews.com/feeds/rss/us.xml', 'https://www.theguardian.com/us-news/rss',
  'https://feeds.bbci.co.uk/sport/football/rss.xml', 'https://feeds.bbci.co.uk/sport/american-football/rss.xml',
  'https://feeds.bbci.co.uk/sport/rugby-union/rss.xml', 'https://feeds.bbci.co.uk/sport/boxing/rss.xml',
];
// Topic searches (Google News RSS), keyed like Q in index.html.
const TOPICS = {
  mu: 'Manchester United', lions: 'Detroit Lions', rugby: 'Ireland rugby team', box: 'boxing',
  ufc: 'UFC', fb: 'Premier League analysis', nfl: 'NFL analysis',
};
const ESPN = [
  'https://www.espn.co.uk/football/team/results/_/id/360',
  'https://www.espn.co.uk/football/team/fixtures/_/id/360',
  'https://www.espn.co.uk/nfl/team/schedule/_/name/det',
  'https://www.espn.co.uk/rugby/results/_/team/3',
];
const ESPN_SCRAPE = [ESPN[2], ESPN[3]];
const IRFU = 'https://www.irishrugby.ie/fixture/list/91';

const log = (...a) => console.log(...a);
async function get1(url) {
  const r = await fetch(url, { headers: { 'user-agent': UA, 'accept-language': 'en-GB,en;q=0.9', accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',
    cookie: 'edition=espn-uk; edition-view=espn-uk; region=gb; country=gb' }, signal: AbortSignal.timeout(25000) });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  return r.text();
}
async function get(url) { try { return await get1(url); } catch (e) { await new Promise((r) => setTimeout(r, 2500)); return get1(url); } }
const decode = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
  .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, d) => String.fromCodePoint(+d))
  .replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const tag = (xml, t) => { const m = new RegExp('<' + t + '(?:\\s[^>]*)?>([\\s\\S]*?)</' + t + '>', 'i').exec(xml); return m ? decode(m[1]).trim() : ''; };
function rssItems(xml) { return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => ({
  title: tag(m[1], 'title'), link: tag(m[1], 'link'), date: tag(m[1], 'pubDate'),
  source: tag(m[1], 'source'),
})); }

// Same shape the page's feed parser reads: "## Title / Published: date · Link: url".
const feedMd = (xml) => rssItems(xml).filter((i) => i.title && i.link && i.date)
  .map((i) => `## ${i.title.replace(/\s+/g, ' ')}\nPublished: ${i.date} · Link: ${i.link}\n`).join('\n');

function searchItems(xml) {
  return rssItems(xml).filter((i) => i.title && i.link).slice(0, 12).map((i) => {
    let t = i.title; if (i.source && t.endsWith(' - ' + i.source)) t = t.slice(0, -(i.source.length + 3));
    const d = new Date(i.date);
    return { url: i.link, title: t, publish_date: isNaN(d) ? '' : d.toISOString(), src: i.source || '' };
  });
}

// Tables become "| cell | cell |" rows with links kept as [text](absolute url), like the page expects.
function cellMd(node, base) {
  let out = '';
  for (const n of node.childNodes) {
    if (n.nodeType === 3) out += n.textContent;
    else if (n.nodeType === 1) {
      if (n.tagName === 'A') {
        const txt = n.textContent.replace(/\s+/g, ' ').trim();
        let href = n.getAttribute('href') || ''; try { href = new URL(href, base).href; } catch { /* keep */ }
        out += txt ? `[${txt}](${href})` : '';
      } else if (!/^(SCRIPT|STYLE)$/.test(n.tagName)) out += cellMd(n, base);
    }
  }
  return out.replace(/\s+/g, ' ').trim();
}
function tablesMd(html, base) {
  const doc = new JSDOM(html, { url: base }).window.document;
  const lines = [];
  for (const tr of doc.querySelectorAll('tr')) {
    const cells = [...tr.children].filter((c) => /^(TD|TH)$/.test(c.tagName)).map((c) => cellMd(c, base));
    if (cells.length) lines.push('|' + cells.join(' |') + ' |');
  }
  return lines.join('\n');
}
// One line per fixture: "[A vs B](link) <the fixture's own text>".
function irfuLines(html, base) {
  const doc = new JSDOM(html, { url: base }).window.document, out = [], seen = new Set();
  for (const a of doc.querySelectorAll('a[href*="/fixture/view/"]')) {
    const title = a.textContent.replace(/\s+/g, ' ').trim(); if (!/ vs /.test(title)) continue;
    const href = new URL(a.getAttribute('href'), base).href; if (seen.has(href)) continue;
    let box = a;
    while (box.parentElement && !(/\d{2}\/\d{2}\/\d{4}/.test(box.textContent) && box.querySelectorAll('a[href*="/fixture/view/"]').length <= 2)) box = box.parentElement;
    if (!/\d{2}\/\d{2}\/\d{4}/.test(box.textContent)) continue;
    seen.add(href); out.push(`[${title}](${href}) ${box.textContent.replace(/\s+/g, ' ').trim()}`);
  }
  return out.join('\n');
}

const data = { built: new Date().toISOString(), fetch: {}, search: {} };
const fails = [];
async function job(name, fn) { try { await fn(); log('ok  ', name); } catch (e) { fails.push(name); log('FAIL', name, '-', e.message); } }

await Promise.all([
  ...FEEDS.map((u) => job(u, async () => { const md = feedMd(await get(u)); if (!md) throw new Error('no items'); data.fetch[u] = md; })),
  ...Object.entries(TOPICS).map(([k, q]) => job('search ' + k, async () => {
    const u = 'https://news.google.com/rss/search?q=' + encodeURIComponent(q + ' when:3d') + '&hl=en-GB&gl=GB&ceid=GB:en';
    const items = searchItems(await get(u)); if (!items.length) throw new Error('no items'); data.search[k] = items;
  })),
  ...ESPN_SCRAPE.map((u) => job(u, async () => { const md = tablesMd(await get(u), u); if (!md) throw new Error('no table rows'); data.fetch[u] = md; })),
  job(IRFU, async () => { const t = irfuLines(await get(IRFU), IRFU); if (!t) throw new Error('no fixtures found'); data.fetch[IRFU] = t; }),
]);


// ---- Sources that avoid scraping. They write the same row shapes the page already reads, under the ESPN keys. ----
const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
function zparts(date, tz) {
  const o = {}; for (const p of new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(date)) o[p.type] = +p.value;
  return o;
}
const ukDay = (d) => { const p = zparts(d, 'Europe/London'); return `${WD[new Date(Date.UTC(p.year, p.month - 1, p.day)).getUTCDay()]}, ${p.day} ${MON[p.month - 1]}`; };
const ukTime = (d) => { const p = zparts(d, 'Europe/London'); return `${p.hour % 12 || 12}:${String(p.minute).padStart(2, '0')} ${p.hour < 12 ? 'AM' : 'PM'}`; };
function easternToUtc(day, time) { // nflverse kick-off times are US Eastern
  const [y, m, d] = day.split('-').map(Number), [H, M] = time.split(':').map(Number), want = Date.UTC(y, m - 1, d, H, M); let t = want;
  for (let i = 0; i < 3; i++) { const p = zparts(new Date(t), 'America/New_York'); t += want - Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute); }
  return new Date(t);
}
const csvLine = (l) => { const out = []; let cur = '', q = false; for (const ch of l) { if (ch === '"') q = !q; else if (ch === ',' && !q) { out.push(cur); cur = ''; } else cur += ch; } out.push(cur); return out; };
const NFL = { ARI: 'Arizona Cardinals', ATL: 'Atlanta Falcons', BAL: 'Baltimore Ravens', BUF: 'Buffalo Bills', CAR: 'Carolina Panthers', CHI: 'Chicago Bears', CIN: 'Cincinnati Bengals', CLE: 'Cleveland Browns', DAL: 'Dallas Cowboys', DEN: 'Denver Broncos', DET: 'Detroit Lions', GB: 'Green Bay Packers', HOU: 'Houston Texans', IND: 'Indianapolis Colts', JAX: 'Jacksonville Jaguars', KC: 'Kansas City Chiefs', LA: 'Los Angeles Rams', LAR: 'Los Angeles Rams', LAC: 'Los Angeles Chargers', LV: 'Las Vegas Raiders', MIA: 'Miami Dolphins', MIN: 'Minnesota Vikings', NE: 'New England Patriots', NO: 'New Orleans Saints', NYG: 'New York Giants', NYJ: 'New York Jets', PHI: 'Philadelphia Eagles', PIT: 'Pittsburgh Steelers', SEA: 'Seattle Seahawks', SF: 'San Francisco 49ers', TB: 'Tampa Bay Buccaneers', TEN: 'Tennessee Titans', WAS: 'Washington Commanders' };
const nflUrl = (ab) => `https://www.espn.co.uk/nfl/team/_/name/${ab.toLowerCase()}/${NFL[ab].toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;

const YAHOO = 'https://sports.yahoo.com/nfl/teams/detroit/schedule/';
const ABBR = { WSH: 'WAS', JAC: 'JAX', LAR: 'LA' };
// Yahoo's Lions schedule: one list row per game, with the TV channel after the "View game" link.
function yahooGames(html) {
  const doc = new JSDOM(html, { url: YAHOO }).window.document, out = [];
  for (const a of doc.querySelectorAll('a[href*="/nfl/"]')) {
    const m = /\/nfl\/[a-z0-9-]+-(\d{4})(\d{2})(\d{2})\d{3}\/?$/.exec(a.getAttribute('href') || ''); if (!m) continue;
    const t = a.textContent.replace(/\s+/g, ' ').trim(), sides = [...t.matchAll(/\b([A-Z]{2,3}) (\d+-\d+(?:-\d+)?)(?: (\d+))?(?= |$)/g)];
    if (sides.length < 2) continue;
    const row = a.closest('li') || a.parentElement, tvs = [];
    (function walk(n) { for (const c of n.childNodes) { if (c === a) continue; if (c.nodeType === 3) { const x = c.textContent.replace(/\s+/g, ' ').trim(); if (x) tvs.push(x); } else if (c.nodeType === 1) walk(c); } })(row);
    const tv = tvs.find((x) => !/^(View game|Win|Loss|Tie|Tickets.*|Buy tickets.*|BYE)$/i.test(x) && x.length < 30) || '';
    const ab = (x) => ABBR[x] || x;
    out.push({ day: `${m[1]}-${m[2]}-${m[3]}`, away: ab(sides[0][1]), home: ab(sides[1][1]), as: sides[0][3], hs: sides[1][3], tv });
  }
  return out;
}


// ---- UK TV channel enrichment for Man United and Detroit Lions ----
const MON_IDX = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
function ukDateKey(day, monName) {
  const m = MON_IDX[monName.slice(0, 3)];
  if (m == null) return '';
  const now = new Date();
  let y = now.getUTCFullYear();
  if (m < now.getUTCMonth() - 3) y += 1;
  return `${y}-${String(m + 1).padStart(2, '0')}-${String(+day).padStart(2, '0')}`;
}
async function fetchMuUkTv() {
  try {
    const html = await get('https://www.live-footballontv.com/man-utd-on-tv.html');
    const txt = new JSDOM(html).window.document.body.textContent.replace(/\s+/g, ' ');
    const map = {};
    const re = /(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s+(\d{1,2})(?:st|nd|rd|th)?\s+([A-Z][a-z]+)\s+(\d{4})\s+(\d{2}:\d{2})\s+(.+?)\s+(?:Premier League|FA Cup|Carabao Cup|EFL Cup|UEFA Champions League|UEFA Europa League|UEFA Conference League|Friendly)\s+((?:Sky Sports|TNT Sports|BBC|ITV|Amazon Prime|Channel 4|MUTV|HBO Max)[^*]*?)(?=\s+(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s+\d|\s+Man Utd|\s+When is|$)/g;
    let m;
    while ((m = re.exec(txt))) {
      const k = ukDateKey(m[1], m[2]);
      if (!k) continue;
      const chans = m[6]
        .replace(/(Sky Sports|TNT Sports|HBO Max|BBC|ITV|Amazon Prime|MUTV)/g, ', $1')
        .replace(/^,\s*/, '')
        .split(/,\s*/)
        .filter((v, i, a) => v && a.indexOf(v) === i && !/Ultra HDR|Ultimate/i.test(v));
      if (chans.length) map[k] = chans.slice(0, 2).join(' / ');
    }
    return map;
  } catch { return {}; }
}
async function fetchLionsUkTv() {
  try {
    const html = await get('https://www.skysports.com/watch/nfl-on-sky');
    const txt = new JSDOM(html).window.document.body.textContent.replace(/\s+/g, ' ');
    const map = {};
    const re = /(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+(\d{1,2})(?:st|nd|rd|th)?\s+([A-Z][a-z]+)[\s\S]{0,180}?Detroit Lions[\s\S]{0,180}?((?:Sky Sports Main Event|Sky Sports NFL|Sky Sports Mix|Sky Sports\+|Channel 5|ITV)[^©]*?)(?=\s+(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+\d|\s+Sky Sports Channel|$)/gi;
    let m;
    while ((m = re.exec(txt))) {
      const k = ukDateKey(m[1], m[2]);
      if (!k) continue;
      const chans = [...new Set((m[3].match(/Sky Sports Main Event|Sky Sports NFL|Sky Sports Mix|Sky Sports\+|Channel 5|ITV\d?/g) || []))];
      if (chans.length) map[k] = chans.join(' / ');
    }
    return map;
  } catch { return {}; }
}

await Promise.all([
  // Lions: open nflverse schedule file on GitHub (not scraped, not blocked from Actions).
  job('Lions via nflverse', async () => {
    const [yh, ukLionsTv] = await Promise.all([get(YAHOO).then(yahooGames, () => []), fetchLionsUkTv()]);
    const tvBy = Object.fromEntries(yh.filter((x) => x.tv).map((x) => [x.day, x.tv + ' (US) / NFL Game Pass']));
    Object.assign(tvBy, ukLionsTv);
    const lines = (await get('https://raw.githubusercontent.com/nflverse/nfldata/master/data/games.csv')).split(/\r?\n/).filter(Boolean);
    const h = csvLine(lines[0]), ix = (n) => h.indexOf(n); const need = ['season', 'game_type', 'week', 'gameday', 'gametime', 'away_team', 'away_score', 'home_team', 'home_score'];
    if (need.some((n) => ix(n) < 0)) throw new Error('unexpected columns');
    let g = lines.slice(1).map(csvLine).filter((r) => r[ix('away_team')] === 'DET' || r[ix('home_team')] === 'DET');
    const season = Math.max(...g.map((r) => +r[ix('season')])); g = g.filter((r) => +r[ix('season')] === season).sort((a, b) => a[ix('gameday')].localeCompare(b[ix('gameday')]));
    if (!g.length) throw new Error('no Lions games');
    let w = 0, l = 0, t = 0; const rows = [];
    for (const r of g) {
      const away = r[ix('away_team')] === 'DET', opp = away ? r[ix('home_team')] : r[ix('away_team')]; if (!NFL[opp]) continue;
      const gd = r[ix('gameday')], gt = r[ix('gametime')], when = /^\d{1,2}:\d{2}$/.test(gt) ? easternToUtc(gd, gt) : null;
      const dayCell = when ? ukDay(when) : ukDay(new Date(gd + 'T12:00:00Z')), name = NFL[opp].split(' ').slice(0, -1).join(' ') || NFL[opp];
      const oppCell = `${away ? '@' : 'vs'} [${name}](${nflUrl(opp)})`, as = r[ix('away_score')], hs = r[ix('home_score')];
      if (/^\d+$/.test(as) && /^\d+$/.test(hs)) {
        const mine = +(away ? as : hs), theirs = +(away ? hs : as), res = mine > theirs ? 'W' : mine < theirs ? 'L' : 'T';
        if (r[ix('game_type')] === 'REG') { if (res === 'W') w++; else if (res === 'L') l++; else t++; }
        rows.push(`|${r[ix('week')]} |${dayCell} |${oppCell} |${res} [${res === 'L' ? theirs + '-' + mine : mine + '-' + theirs}](https://x) |${w}-${l}${t ? '-' + t : ''} |`);
      } else rows.push(`|${r[ix('week')]} |${dayCell} |${oppCell} |[${when ? ukTime(when) : 'TBD'}](https://x) | |${tvBy[gd] || ''} |`);
    }
    if (!rows.length) throw new Error('no rows'); data.fetch[ESPN[2]] = rows.join('\n') + '\n|Preseason';
  }),
  // Man United: football-data.org (if token set), manutd.com fixtures/results page, and Google News RSS fallback.
  process.env.FOOTBALL_DATA_TOKEN ? job('Man United via football-data.org', async () => {
    const api = async (st) => {
      const r = await fetch('https://api.football-data.org/v4/teams/66/matches?status=' + st, {
        headers: { 'X-Auth-Token': process.env.FOOTBALL_DATA_TOKEN },
        signal: AbortSignal.timeout(25000),
      });
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return (await r.json()).matches || [];
    };
    const nm = (t) => String((t && (t.name || t.shortName)) || '').replace(/\s+(FC|AFC)$/, '');
    const done = await api('FINISHED'), todo = await api('SCHEDULED,TIMED');
    const res = done.filter((m) => m.score && m.score.fullTime && m.score.fullTime.home != null).slice(-8).map((m) => {
      const d = new Date(m.utcDate), pen = m.score.penalties && m.score.penalties.home != null ? ` ${m.score.winner === 'HOME_TEAM' ? nm(m.homeTeam) : nm(m.awayTeam)} win ${Math.max(m.score.penalties.home, m.score.penalties.away)}-${Math.min(m.score.penalties.home, m.score.penalties.away)} on penalties` : '';
      return `| ${ukDay(d)} | [${nm(m.homeTeam)}](https://x) | [${m.score.fullTime.home} - ${m.score.fullTime.away}](https://x)${pen} | [${nm(m.awayTeam)}](https://x) | [FT](https://x) | ${m.competition.name} |`;
    });
    const fx = todo.slice(0, 8).map((m) => {
      const d = new Date(m.utcDate);
      return `| ${ukDay(d)} | [${nm(m.homeTeam)}](https://x) | [v](https://x) | [${nm(m.awayTeam)}](https://x) | [${m.status === 'TIMED' ? ukTime(d) : 'TBC'}](https://x) | ${m.competition.name} | ${m.tv || ''} |`;
    });
    if (!res.length && !fx.length) throw new Error('no matches');
    if (res.length) data.fetch[ESPN[0]] = res.reverse().join('\n');
    if (fx.length) data.fetch[ESPN[1]] = fx.join('\n');
  }) : Promise.resolve(),
]);


// ---- Man United: manutd.com + BBC Sport + Sky Sports + UK TV channels ----
const KNOWN_COMPS = ['UEFA Champions League', 'UEFA Europa League', 'UEFA Conference League', 'UEFA Europa Conference League', 'Premier League', 'FA Cup', 'Carabao Cup', 'EFL Cup', 'Community Shield', 'FA Community Shield', 'Club Friendly', 'Friendly', 'Premier League Summer Series'];
const FULL_MONS = { January: 0, February: 1, March: 2, April: 3, May: 4, June: 5, July: 6, August: 7, September: 8, October: 9, November: 10, December: 11 };

function parseDateYear(day, monStr) {
  const m = MON_IDX[monStr.slice(0, 3)];
  if (m == null) return new Date();
  const now = new Date();
  let y = now.getUTCFullYear();
  if (m - now.getUTCMonth() > 6) y -= 1;
  else if (now.getUTCMonth() - m > 6) y += 1;
  return new Date(Date.UTC(y, m, +day, 12));
}

function cleanTeam(name) {
  return String(name || '')
    .replace(/\s+(FC|AFC)$/i, '')
    .replace(/^Man Utd$/i, 'Man United')
    .replace(/^Manchester United$/i, 'Man United')
    .replace(/^Palace$/i, 'Crystal Palace')
    .replace(/^Forest$/i, 'Nottingham Forest')
    .replace(/^Leipzig$/i, 'RB Leipzig')
    .replace(/^Coventry$/i, 'Coventry City')
    .replace(/^Newcastle$/i, 'Newcastle United')
    .trim();
}

function muMatches(html, base) {
  const doc = new JSDOM(html, { url: base }).window.document;
  doc.querySelectorAll('script,style,noscript').forEach((n) => n.remove());
  const toks = [];
  (function walk(n) {
    for (const c of n.childNodes) {
      if (c.nodeType === 3) {
        const t = c.textContent.replace(/\s+/g, ' ').trim();
        if (t) toks.push(t);
      } else if (c.nodeType === 1) {
        const alt = (c.getAttribute('alt') || '').trim();
        const href = c.getAttribute('href') || '';
        if (c.tagName === 'IMG' && / crest$/i.test(alt)) toks.push('\u0001C ' + alt.replace(/ crest$/i, '') + '\u0002');
        else if (c.tagName === 'IMG' && / logo$/i.test(alt)) toks.push('\u0001T ' + alt.replace(/ logo$/i, '') + '\u0002');
        else if (c.tagName === 'A' && /\/matches\/mens-team\/[a-z0-9-]+-v-[a-z0-9-]+-\d{8}/.test(href)) toks.push('\u0001M ' + href + '\u0002');
        walk(c);
      }
    }
  })(doc.body);
  const text = toks.join(' ');
  const heads = [...text.matchAll(/(?:Mon|Tues|Wednes|Thurs|Fri|Satur|Sun)day\s+(\d{1,2})\s+([A-Z][a-z]+)(?:\s*-\s*|\s+)/g)];
  const out = [];
  heads.forEach((h, i) => {
    const body = text.slice(h.index + h[0].length, i + 1 < heads.length ? heads[i + 1].index : undefined);
    const clean = body.replace(/\u0001[^\u0002]*\u0002/g, ' ').replace(/\s+/g, ' ').trim();
    const slug = /\u0001M [^\u0002]*?\/([a-z0-9-]+)-(\d{8})(?:[?#][^\u0002]*)?\u0002/.exec(body);
    const crests = [...body.matchAll(/\u0001C ([^\u0002]+)\u0002/g)].map((m) => cleanTeam(m[1]));
    const tv = /\u0001T ([^\u0002]+)\u0002/.exec(body);
    const comp = KNOWN_COMPS.slice().sort((a, b) => b.length - a.length).find((c) => clean.startsWith(c)) || 'Premier League';
    const utc = slug
      ? new Date(Date.UTC(+slug[2].slice(0, 4), +slug[2].slice(4, 6) - 1, +slug[2].slice(6, 8), 12))
      : parseDateYear(h[1], h[2]);
    let home = crests[0] || '', away = crests[1] || '';
    if ((!home || !away) && slug) {
      const nice = (x) => cleanTeam(x.replace(/^afc-/, '').replace(/-(a?fc)$/, '').split('-').map((w) => ({ rb: 'RB', psg: 'PSG', ac: 'AC', as: 'AS', sc: 'SC', cf: 'CF', and: 'and', of: 'of' }[w] || w[0].toUpperCase() + w.slice(1))).join(' '));
      const parts = slug[1].split('-v-');
      if (parts[1]) { home = home || nice(parts[0]); away = away || nice(parts[1]); }
    }
    const afterComp = clean.startsWith(comp) ? clean.slice(comp.length).trim() : clean;
    const score = /(?:^|\s)(\d{1,2})\s*[-–]\s*(\d{1,2})(?=\s|$|FT|Live|AET)/i.exec(afterComp);
    const time = /(?:^|\s)(\d{1,2}:\d{2})(?=\s|$)/.exec(afterComp);
    if ((!home || !away) && afterComp) {
      const mTeams = /^([A-Za-z .'-]+?)\s+(?:\d{1,2}\s*[-–]\s*\d{1,2}|\d{1,2}:\d{2}|v)\s+([A-Za-z .'-]+?)(?=\s+(?:FT|Live|AET|Old Trafford|Emirates|Selhurst|St\.|Watch|Match|$))/i.exec(afterComp);
      if (mTeams) { home = home || cleanTeam(mTeams[1]); away = away || cleanTeam(mTeams[2]); }
    }
    if (!home || !away) return;
    const isFinished = !!score && (/\b(FT|AET|Pens)\b/i.test(afterComp) || (utc.getTime() < Date.now() - 4 * 3600e3 && !time));
    out.push({ day: ukDay(utc), home, away, hasScore: isFinished, score, time: time && time[1], tv: tv && tv[1].trim(), comp, ts: utc.getTime() });
  });
  return out;
}

function bbcMuMatches(html) {
  const doc = new JSDOM(html).window.document;
  const out = [];
  // 1) Try BBC __NEXT_DATA__ JSON first (clean, structured, never breaks on CSS changes)
  const nextEl = doc.getElementById('__NEXT_DATA__');
  if (nextEl && nextEl.textContent) {
    try {
      const jsonStr = nextEl.textContent;
      // Walk all objects in __NEXT_DATA__ looking for event/match objects with home/away and startDate/startTime
      const seenJson = new Set();
      (function walkObj(v) {
        if (!v || typeof v !== 'object') return;
        if (Array.isArray(v)) { v.forEach(walkObj); return; }
        const hObj = v.home || v.homeTeam || v.participantHome;
        const aObj = v.away || v.awayTeam || v.participantAway;
        const dtStr = v.startDateTime || v.startTime || v.date || v.utcDate;
        if (hObj && aObj && typeof dtStr === 'string' && /^20\d{2}-\d{2}-\d{2}/.test(dtStr)) {
          const hName = cleanTeam(typeof hObj === 'string' ? hObj : (hObj.fullName || hObj.name || hObj.shortName || ''));
          const aName = cleanTeam(typeof aObj === 'string' ? aObj : (aObj.fullName || aObj.name || aObj.shortName || ''));
          if (hName && aName && (hName === 'Man United' || aName === 'Man United')) {
            const utc = new Date(dtStr.length === 10 ? dtStr + 'T15:00:00Z' : dtStr);
            if (!isNaN(utc)) {
              const hs = hObj.score ?? hObj.goals ?? v.homeScore;
              const as = aObj.score ?? aObj.goals ?? v.awayScore;
              const st = String(v.status || v.eventStatus || v.periodLabel || '');
              const hasScore = hs != null && as != null && hs !== '' && as !== '' && !Number.isNaN(+hs) && !Number.isNaN(+as) && (/post|full|ft|fin|result|complete/i.test(st) || utc.getTime() < Date.now() - 3 * 3600e3);
              const comp = (v.tournament && (v.tournament.name || v.tournament.disambiguatedName)) || (v.competition && v.competition.name) || 'Premier League';
              const p = zparts(utc, 'Europe/London');
              const time = `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;
              const key = ukDay(utc) + '|' + hName + '|' + aName;
              if (!seenJson.has(key)) {
                seenJson.add(key);
                out.push({ day: ukDay(utc), home: hName, away: aName, hasScore, score: hasScore ? ['', String(+hs), String(+as)] : null, time, tv: '', comp: String(comp), ts: utc.getTime() });
              }
            }
          }
        }
        for (const k of Object.keys(v)) walkObj(v[k]);
      })(JSON.parse(jsonStr));
      if (out.length) return out;
    } catch {}
  }

  // 2) Fallback: parse visible text on BBC Sport scores-fixtures page
  doc.querySelectorAll('script,style,noscript').forEach((n) => n.remove());
  const text = doc.body.textContent.replace(/\s+/g, ' ');
  const dateRe = /(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday|Mon|Tue|Wed|Thu|Fri|Sat|Sun)\s+(\d{1,2})(?:st|nd|rd|th)?\s+(January|February|March|April|May|June|July|August|September|October|November|December|Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?:\s+20\d{2})?/g;
  const heads = [...text.matchAll(dateRe)];
  heads.forEach((h, i) => {
    const chunk = text.slice(h.index + h[0].length, i + 1 < heads.length ? heads[i + 1].index : h.index + 600);
    const utc = parseDateYear(h[1], h[2]);
    const comp = KNOWN_COMPS.slice().sort((a, b) => b.length - a.length).find((c) => chunk.includes(c)) || 'Premier League';
    const resM = /([A-Z][A-Za-z .'-]{2,30}?)\s+(\d{1,2})\s*[-–]\s*(\d{1,2})\s+([A-Z][A-Za-z .'-]{2,30}?)(?=\s+(?:FT|Full time|Premier League|UEFA|FA Cup|Carabao|EFL|Aggregate|Match|$))/.exec(chunk);
    if (resM && (/Man Utd|Manchester United/i.test(resM[1]) || /Man Utd|Manchester United/i.test(resM[4]))) {
      out.push({ day: ukDay(utc), home: cleanTeam(resM[1]), away: cleanTeam(resM[4]), hasScore: true, score: [resM[0], resM[2], resM[3]], time: null, tv: '', comp, ts: utc.getTime() });
      return;
    }
    const fxM = /([A-Z][A-Za-z .'-]{2,30}?)\s+(?:versus|v)?\s*(\d{1,2}:\d{2})\s+([A-Z][A-Za-z .'-]{2,30}?)(?=\s+(?:Premier League|UEFA|FA Cup|Carabao|EFL|Kick off|$))/.exec(chunk);
    if (fxM && (/Man Utd|Manchester United/i.test(fxM[1]) || /Man Utd|Manchester United/i.test(fxM[3]))) {
      out.push({ day: ukDay(utc), home: cleanTeam(fxM[1]), away: cleanTeam(fxM[3]), hasScore: false, score: null, time: fxM[2], tv: '', comp, ts: utc.getTime() });
    }
  });
  return out;
}

function skyMuMatches(html) {
  const doc = new JSDOM(html).window.document;
  doc.querySelectorAll('script,style,noscript').forEach((n) => n.remove());
  const text = doc.body.textContent.replace(/\s+/g, ' ');
  const out = [];
  const dateRe = /(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s+(\d{1,2})(?:st|nd|rd|th)?\s+(January|February|March|April|May|June|July|August|September|October|November|December)/g;
  const heads = [...text.matchAll(dateRe)];
  heads.forEach((h, i) => {
    const chunk = text.slice(h.index + h[0].length, i + 1 < heads.length ? heads[i + 1].index : h.index + 500);
    const utc = parseDateYear(h[1], h[2]);
    const comp = KNOWN_COMPS.slice().sort((a, b) => b.length - a.length).find((c) => chunk.includes(c)) || 'Premier League';
    const resM = /([A-Z][A-Za-z .'-]{2,30}?)\s+(\d{1,2})\s*[-–]\s*(\d{1,2})\s+([A-Z][A-Za-z .'-]{2,30}?)(?=\s+(?:FT|Full|Premier|UEFA|FA|Carabao|EFL|$))/.exec(chunk);
    if (resM && (/Man Utd|Manchester United/i.test(resM[1]) || /Man Utd|Manchester United/i.test(resM[4]))) {
      out.push({ day: ukDay(utc), home: cleanTeam(resM[1]), away: cleanTeam(resM[4]), hasScore: true, score: [resM[0], resM[2], resM[3]], time: null, tv: '', comp, ts: utc.getTime() });
      return;
    }
    const fxM = /([A-Z][A-Za-z .'-]{2,30}?)\s+(\d{1,2}:\d{2})\s+([A-Z][A-Za-z .'-]{2,30}?)(?=\s+(?:Premier|UEFA|FA|Carabao|EFL|Sky|TNT|$))/.exec(chunk);
    if (fxM && (/Man Utd|Manchester United/i.test(fxM[1]) || /Man Utd|Manchester United/i.test(fxM[3]))) {
      out.push({ day: ukDay(utc), home: cleanTeam(fxM[1]), away: cleanTeam(fxM[3]), hasScore: false, score: null, time: fxM[2], tv: '', comp, ts: utc.getTime() });
    }
  });
  return out;
}

await job('Man United via BBC, Sky & manutd.com', async () => {
  const now = new Date(), mk = (o) => { const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + o, 1)); return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0'); };
  const [bbcHtml, skyHtml, muPages] = await Promise.all([
    get('https://www.bbc.co.uk/sport/football/teams/manchester-united/scores-fixtures').catch(() => ''),
    get('https://www.skysports.com/manchester-united-scores-fixtures').catch(() => ''),
    Promise.all([0, 1].map((o) => get('https://www.manutd.com/en/matches/mens-team/fixtures?month=' + mk(o)).then((h) => muMatches(h, 'https://www.manutd.com/'), () => []))),
  ]);
  const all = [
    ...(bbcHtml ? bbcMuMatches(bbcHtml) : []),
    ...(skyHtml ? skyMuMatches(skyHtml) : []),
    ...muPages.flat(),
  ];
  const seen = new Set();
  const ms = all.filter((m) => {
    const k = m.day + '|' + m.home + '|' + m.away + '|' + (m.hasScore ? 'R' : 'F');
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  }).sort((a, b) => a.ts - b.ts);

  const res = ms.filter((m) => m.hasScore).slice(-6).map((m) => `| ${m.day} | [${m.home}](https://x) | [${m.score[1]} - ${m.score[2]}](https://x) | [${m.away}](https://x) | [FT](https://x) | ${m.comp} |`);
  const fx = ms.filter((m) => !m.hasScore && m.ts >= Date.now() - 12 * 3600e3).slice(0, 6).map((m) => {
    const [H, M] = (m.time || '').split(':').map(Number);
    return `| ${m.day} | [${m.home}](https://x) | [v](https://x) | [${m.away}](https://x) | [${m.time ? (H % 12 || 12) + ':' + String(M).padStart(2, '0') + (H < 12 ? ' AM' : ' PM') : 'TBC'}](https://x) | ${m.comp} | ${m.tv || ''} |`;
  });
  if (res.length) data.fetch[ESPN[0]] = res.reverse().join('\n');
  if (fx.length) {
    const muTv = await fetchMuUkTv();
    data.fetch[ESPN[1]] = fx.map((line) => {
      const parts = line.split('|');
      if (parts.length >= 8 && !parts[7].trim()) {
        const dm = /(\d{1,2})\s+([A-Z][a-z]{2})/.exec(parts[1] || '');
        const k = dm ? ukDateKey(dm[1], dm[2]) : '';
        if (k && muTv[k]) parts[7] = ' ' + muTv[k] + ' ';
      }
      return parts.join('|');
    }).join('\n');
  }
  if (!data.fetch[ESPN[0]] && !data.fetch[ESPN[1]]) throw new Error('no Man United matches found');
});

const feedsOk = FEEDS.filter((u) => data.fetch[u]).length;
// A failed source keeps its last good copy from the live site, so one bad run never blanks a panel.
data.stale = [];
if (process.env.PREV_URL) {
  try {
    const prev = await (await fetch(process.env.PREV_URL + '?t=' + Date.now(), { signal: AbortSignal.timeout(15000) })).json();
    for (const u of [...FEEDS, ...ESPN, IRFU]) if (!data.fetch[u] && prev.fetch && prev.fetch[u]) { data.fetch[u] = prev.fetch[u]; data.stale.push(u); }
    for (const k of Object.keys(TOPICS)) if (!data.search[k] && prev.search && prev.search[k]) { data.search[k] = prev.search[k]; data.stale.push('search ' + k); }
    if (data.stale.length) log('kept previous copy of:', data.stale.join(', '));
  } catch (e) { log('no previous data.json to fall back on (' + e.message + ')'); }
}
if (feedsOk < 3) { console.error('Too few feeds loaded, keeping the previous deployment.'); process.exit(1); }
await mkdir(OUT.replace(/[^/]+$/, '') || '.', { recursive: true });
await writeFile(OUT, JSON.stringify(data));
log(`wrote ${OUT}: ${feedsOk}/${FEEDS.length} feeds, ${Object.keys(data.search).length}/${Object.keys(TOPICS).length} searches, ${fails.length} failures`);