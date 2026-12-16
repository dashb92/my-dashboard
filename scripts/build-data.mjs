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
// One line per fixture: "[A vs B](link) <time> <TV/comp> <DD/MM/YYYY> <venue>".
function irfuLines(html, base) {
  const doc = new JSDOM(html, { url: base }).window.document, out = [], seen = new Set();
  for (const a of doc.querySelectorAll('a[href*="/fixture/view/"]')) {
    const title = a.textContent.replace(/\s+/g, ' ').trim(); if (!/ vs /.test(title)) continue;
    const href = new URL(a.getAttribute('href'), base).href; if (seen.has(href)) continue;
    let box = a;
    while (box.parentElement && !(/\d{2}\/\d{2}\/\d{4}/.test(box.textContent) && box.querySelectorAll('a[href*="/fixture/view/"]').length === 1)) {
      if (box.parentElement.querySelectorAll('a[href*="/fixture/view/"]').length > 1 && /\d{2}\/\d{2}\/\d{4}/.test(box.textContent)) break;
      box = box.parentElement;
    }
    const raw = box.textContent.replace(/\s+/g, ' ').trim();
    const dm = /(\d{2}\/\d{2}\/\d{4})/.exec(raw);
    if (!dm) continue;
    const tm = /(\d{2}:\d{2})/.exec(raw);
    const time = tm ? tm[1] : '20:00';
    const afterDate = raw.slice(dm.index + dm[0].length).replace(/Match Centre.*$/i, '').replace(/\s+/g, ' ').trim();
    const venue = afterDate || 'Aviva Stadium';
    // Six Nations UK/Ireland broadcast rights (ITV shows all England games in UK; BBC/ITV split others; RTÉ/Virgin Media in Ireland)
    const isEng = /England/i.test(title);
    const isSixNations = /Six Nations/i.test(raw) || /02\/2027|03\/2027/.test(dm[1]);
    const tvLabel = isSixNations
      ? (isEng ? 'ITV1 / ITVX · RTÉ / Virgin Media' : 'BBC / ITV · RTÉ / Virgin Media')
      : 'RTÉ / Virgin Media';
    seen.add(href);
    out.push(`[${title}](${href}) ${time} ${tvLabel} ${dm[1]} ${venue}`);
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
        .replace(/^.*?Broadcast on\s+/i, '')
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
  // Lions: open nflverse schedule file on GitHub (UK kick-off times + US TV channels).
  job('Lions via nflverse', async () => {
    const espnUsTv = async () => {
      try {
        const j = JSON.parse(await get('https://site.api.espn.com/apis/site/v2/sports/football/nfl/teams/det/schedule'));
        const map = {};
        for (const ev of (j.events || [])) {
          const dt = new Date(ev.date);
          if (isNaN(dt)) continue;
          const p = zparts(dt, 'America/New_York');
          const usDay = `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`;
          const comp = ev.competitions && ev.competitions[0];
          const bcast = (comp && comp.broadcasts) || [];
          const names = bcast.flatMap((b) => b.names || (b.media && b.media.shortName ? [b.media.shortName] : [])).filter(Boolean);
          if (names.length) map[usDay] = [...new Set(names)].join(' / ');
        }
        return map;
      } catch { return {}; }
    };
    const [yh, apiTv] = await Promise.all([get(YAHOO).then(yahooGames, () => []), espnUsTv()]);
    const tvBy = { ...apiTv, ...Object.fromEntries(yh.filter((x) => x.tv).map((x) => [x.day, x.tv])) };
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
      } else {
        // Fallback US broadcast inference from kick-off slot if API/Yahoo doesn't list it yet
        const [H, M] = (gt || '').split(':').map(Number);
        const dow = new Date(gd + 'T12:00:00Z').getUTCDay();
        const fallbackUsTv = dow === 4 ? 'Prime Video' : dow === 1 ? 'ESPN / ABC' : (H === 20 && M === 20) ? 'NBC / Peacock' : 'FOX / CBS';
        const tvChan = tvBy[gd] || fallbackUsTv;
        rows.push(`|${r[ix('week')]} |${dayCell} |${oppCell} |[${when ? ukTime(when) : 'TBD'}](https://x) | |${tvChan} |`);
      }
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


// ---- Man United: openfootball GitHub JSON + fixturedownload JSON + BBC/Sky/manutd.com ----
const KNOWN_COMPS = ['UEFA Champions League', 'UEFA Europa League', 'UEFA Conference League', 'UEFA Europa Conference League', 'Premier League', 'FA Cup', 'Carabao Cup', 'EFL Cup', 'Community Shield', 'FA Community Shield', 'Club Friendly', 'Friendly', 'Premier League Summer Series'];

function cleanTeam(name) {
  return String(name || '')
    .replace(/\s+(FC|AFC)$/i, '')
    .replace(/^Manchester United$/i, 'Man United')
    .replace(/^Man Utd$/i, 'Man United')
    .replace(/^Crystal Palace$/i, 'Crystal Palace')
    .replace(/^Palace$/i, 'Crystal Palace')
    .replace(/^Nottingham Forest$/i, 'Nottingham Forest')
    .replace(/^Forest$/i, 'Nottingham Forest')
    .replace(/^Coventry City$/i, 'Coventry City')
    .replace(/^Coventry$/i, 'Coventry City')
    .replace(/^Newcastle United$/i, 'Newcastle United')
    .replace(/^Newcastle$/i, 'Newcastle United')
    .replace(/^Arsenal$/i, 'Arsenal')
    .trim();
}

function isMu(name) {
  return /^(Man(chester)?\s*U(td|nited))$/i.test(cleanTeam(name));
}

// 0) live-footballontv.com & wheresthematch.com (exact UK kick-off times, fixtures, comps & TV channels)
async function liveFootballOnTvMu() {
  const out = [];
  // Source A: live-footballontv.com
  try {
    const html = await get('https://www.live-footballontv.com/man-utd-on-tv.html');
    const txt = new JSDOM(html).window.document.body.textContent.replace(/\s+/g, ' ');
    const re = /(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s+(\d{1,2})(?:st|nd|rd|th)?\s+([A-Z][a-z]+)\s+(\d{4})\s+(\d{2}:\d{2})\s+(.+?)\s+(Premier League|FA Cup|Carabao Cup|EFL Cup|UEFA Champions League|UEFA Europa League|UEFA Conference League|Friendly)(?:\s+(?:League Phase|Third Round|Fourth Round|Fifth Round|Quarter-Final|Semi-Final|Final))?\s+((?:Sky Sports|TNT Sports|BBC|ITV|Amazon Prime|Channel 4|MUTV|HBO Max|Discovery\+)[^*]*?)(?=\s+(?:Monday|Tuesday|Wednesday|Thursday|Friday|Saturday|Sunday)\s+\d|\s+Man Utd|\s+When is|$)/g;
    let m;
    while ((m = re.exec(txt))) {
      const k = ukDateKey(m[1], m[2]);
      if (!k) continue;
      const teams = m[5].split(/\s+v\s+/i);
      if (teams.length !== 2) continue;
      const h = cleanTeam(teams[0]), a = cleanTeam(teams[1]);
      if (!isMu(h) && !isMu(a)) continue;
      const chans = m[7]
        .replace(/^.*?Broadcast on\s+/i, '')
        .replace(/(Sky Sports|TNT Sports|HBO Max|BBC|ITV|Amazon Prime|MUTV|Discovery\+)/g, ', $1')
        .replace(/^,\s*/, '')
        .split(/,\s*/)
        .filter((v, i, arr) => v && arr.indexOf(v) === i && !/Ultra HDR|Ultimate|TBC/i.test(v));
      const utc = new Date(`${k}T${m[4]}:00Z`);
      if (isNaN(utc)) continue;
      out.push({
        day: ukDay(utc),
        home: h,
        away: a,
        hasScore: false,
        score: null,
        time: m[4],
        tv: chans.slice(0, 2).join(' / '),
        comp: m[6],
        ts: utc.getTime(),
      });
    }
  } catch {}
  // Source B: wheresthematch.com
  try {
    const html = await get('https://www.wheresthematch.com/Football/Manchester-United.asp');
    const doc = new JSDOM(html).window.document;
    for (const tr of doc.querySelectorAll('tr')) {
      const rowTxt = tr.textContent.replace(/\s+/g, ' ').trim();
      if (!/\bv\b/i.test(rowTxt)) continue;
      const dm = /(?:Mon|Tue|Wed|Thu|Fri|Sat|Sun)[a-z]*\s+(\d{1,2})(?:st|nd|rd|th)?\s+([A-Z][a-z]+)(?:\s+(\d{4}))?/i.exec(rowTxt);
      const tm = /(\d{2}:\d{2})/.exec(rowTxt);
      if (!dm || !tm) continue;
      const k = ukDateKey(dm[1], dm[2]);
      if (!k) continue;
      const teamM = /([A-Z][A-Za-z .'-]{2,28}?)\s+v\s+([A-Z][A-Za-z .'-]{2,28}?)(?=\s+(?:Premier League|FA Cup|Carabao|EFL|UEFA|Mon|Tue|Wed|Thu|Fri|Sat|Sun|\d{2}:\d{2}|$))/.exec(rowTxt);
      if (!teamM) continue;
      const h = cleanTeam(teamM[1]), a = cleanTeam(teamM[2]);
      if (!isMu(h) && !isMu(a)) continue;
      const imgs = [...tr.querySelectorAll('img[alt]')].map((i) => i.getAttribute('alt').trim()).filter((x) => /Sky|TNT|BBC|ITV|Amazon|Prime|MUTV|Discovery/i.test(x));
      const comp = KNOWN_COMPS.find((c) => rowTxt.includes(c)) || 'Premier League';
      const utc = new Date(`${k}T${tm[1]}:00Z`);
      if (isNaN(utc)) continue;
      out.push({
        day: ukDay(utc),
        home: h,
        away: a,
        hasScore: false,
        score: null,
        time: tm[1],
        tv: [...new Set(imgs)].slice(0, 2).join(' / '),
        comp,
        ts: utc.getTime(),
      });
    }
  } catch {}
  return out;
}

// 1) openfootball/football.json on GitHub (never blocks GitHub Actions)
async function openFootballMu() {
  const urls = [
    ['https://raw.githubusercontent.com/openfootball/football.json/master/2026-27/en.1.json', 'Premier League'],
    ['https://raw.githubusercontent.com/openfootball/football.json/master/2026-27/cl.json', 'UEFA Champions League'],
    ['https://raw.githubusercontent.com/openfootball/football.json/master/2026-27/en.cup.json', 'FA Cup'],
    ['https://raw.githubusercontent.com/openfootball/football.json/master/2026-27/en.leaguecup.json', 'Carabao Cup'],
  ];
  const out = [];
  await Promise.all(urls.map(async ([u, defaultComp]) => {
    try {
      const j = JSON.parse(await get(u));
      const matches = Array.isArray(j.matches) ? j.matches : (Array.isArray(j.rounds) ? j.rounds.flatMap((r) => r.matches || []) : []);
      for (const m of matches) {
        const h = cleanTeam(m.team1 && (m.team1.name || m.team1) || m.home);
        const a = cleanTeam(m.team2 && (m.team2.name || m.team2) || m.away);
        if (!isMu(h) && !isMu(a)) continue;
        const dStr = String(m.date || '');
        if (!/^20\d{2}-\d{2}-\d{2}$/.test(dStr)) continue;
        const rawTime = /^\d{1,2}:\d{2}$/.test(String(m.time || '')) ? String(m.time).padStart(5, '0') : '';
        const utc = new Date(`${dStr}T${rawTime || '15:00'}:00Z`);
        const sc = (m.score && Array.isArray(m.score.ft)) ? m.score.ft : (Array.isArray(m.ft) ? m.ft : null);
        const hasScore = Array.isArray(sc) && sc.length >= 2 && sc[0] != null && sc[1] != null;
        out.push({
          day: ukDay(utc),
          home: h,
          away: a,
          hasScore,
          score: hasScore ? ['', String(sc[0]), String(sc[1])] : null,
          time: rawTime,
          tv: '',
          comp: defaultComp,
          ts: utc.getTime(),
        });
      }
    } catch {}
  }));
  return out;
}

// 2) fixturedownload.com public JSON feed for EPL 2026
async function fixtureDownloadMu() {
  const out = [];
  for (const slug of ['epl-2026/man-utd', 'epl-2026']) {
    try {
      const arr = JSON.parse(await get('https://fixturedownload.com/feed/json/' + slug));
      if (!Array.isArray(arr)) continue;
      for (const m of arr) {
        const h = cleanTeam(m.HomeTeam);
        const a = cleanTeam(m.AwayTeam);
        if (!isMu(h) && !isMu(a)) continue;
        const dt = String(m.DateUtc || '').replace(' ', 'T');
        const utc = new Date(dt.endsWith('Z') ? dt : dt + 'Z');
        if (isNaN(utc)) continue;
        const hasScore = m.HomeTeamScore != null && m.AwayTeamScore != null && m.HomeTeamScore !== '' && m.AwayTeamScore !== '';
        const p = zparts(utc, 'Europe/London');
        const time = `${String(p.hour).padStart(2, '0')}:${String(p.minute).padStart(2, '0')}`;
        out.push({
          day: ukDay(utc),
          home: h,
          away: a,
          hasScore,
          score: hasScore ? ['', String(m.HomeTeamScore), String(m.AwayTeamScore)] : null,
          time,
          tv: '',
          comp: 'Premier League',
          ts: utc.getTime(),
        });
      }
      if (out.length) return out;
    } catch {}
  }
  return out;
}

// 3) BBC Sport __NEXT_DATA__ JSON parser
function bbcMuMatches(html) {
  const doc = new JSDOM(html).window.document;
  const out = [];
  const nextEl = doc.getElementById('__NEXT_DATA__');
  if (nextEl && nextEl.textContent) {
    try {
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
          if (isMu(hName) || isMu(aName)) {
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
      })(JSON.parse(nextEl.textContent));
    } catch {}
  }
  return out;
}

await job('Man United schedule & results', async () => {
  const [tvList, ofList, fdList, bbcHtml] = await Promise.all([
    liveFootballOnTvMu(),
    openFootballMu(),
    fixtureDownloadMu(),
    get('https://www.bbc.co.uk/sport/football/teams/manchester-united/scores-fixtures').catch(() => ''),
  ]);
  const bbcList = bbcHtml ? bbcMuMatches(bbcHtml) : [];
  // Prefer liveFootballOnTv / BBC / fixturedownload (exact kick-off times & TV) over openfootball
  const all = [...tvList, ...bbcList, ...fdList, ...ofList];
  // Deduplicate upcoming fixtures by matchup (home|away) so rescheduled TV dates overwrite placeholder Saturday 15:00 slots
  const seen = new Set();
  const ms = all.filter((m) => {
    const k = m.hasScore
      ? ('R|' + m.day + '|' + m.home + '|' + m.away)
      : ('F|' + m.home + '|' + m.away);
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  }).sort((a, b) => a.ts - b.ts);

  const res = ms.filter((m) => m.hasScore).slice(-6).map((m) => `| ${m.day} | [${m.home}](https://x) | [${m.score[1]} - ${m.score[2]}](https://x) | [${m.away}](https://x) | [FT](https://x) | ${m.comp} |`);
  const fx = ms.filter((m) => !m.hasScore && m.ts >= Date.now() - 6 * 3600e3).slice(0, 6).map((m) => {
    const [H, M] = (m.time || '').split(':').map(Number);
    const validTime = m.time && !Number.isNaN(H) && !Number.isNaN(M);
    return `| ${m.day} | [${m.home}](https://x) | [v](https://x) | [${m.away}](https://x) | [${validTime ? (H % 12 || 12) + ':' + String(M).padStart(2, '0') + (H < 12 ? ' AM' : ' PM') : 'TBC'}](https://x) | ${m.comp} | ${m.tv || ''} |`;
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