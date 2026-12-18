var R={};
var DAY_MS=864e5;
var A=function(t,s,d,u,x,ts){return {t:t,s:s,d:d,u:u,x:x||"",ts:ts||0}};
var world=[
A("Eisenkot says he has reached deal to become Israel’s next prime minister","Sky News","7 Dec","https://news.sky.com/story/netanyahus-rival-gadi-eisenkot-says-hes-ready-to-form-emergency-government-in-israel-13621025","",1796601900000),
A("Eisenkot in talks to broaden coalition ahead of vote that would unseat Netanyahu as Israel PM","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cmp3e89w1k08o","",1796644014000),
A("Fighter jet downed near Hormuz was ‘friendly fire’ incident, US military says","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cje39dnq1lplo","",1796640572000),
A("Pakistan accuses India’s spy agency of masterminding copper mine attack","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/c60rkxvdvp54o","",1796641882000),
A("Search for MH370 plane which vanished 12 years ago resumes as families cling to hope","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cmz9d05ypvzqo","",1796642926000),
A("New 23-hour-a-day Wall Street trading kicks off","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cm7025epy6n3o","",1796644604000),
A("Nigeria declared free of Ebola after 42-day monitoring period","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/c8e39dwndrelo","",1796644370000)];
var uk=[
A("PM calls for end to ‘brutal’ Ukraine war ahead of meeting Zelensky in London","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cwm2m90e470zo","",1796646735000),
A("Bomb squad called after suspicious package sent to barracks","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cm9307ky4ngpo","",1796645757000),
A("Hospitals given two years to eradicate corridor care","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/c6808m5exr8eo","",1796635226000),
A("Hospitals to be ‘named and shamed’ for high rates of corridor care","Sky News","7 Dec","https://news.sky.com/story/hospitals-to-be-named-and-shamed-for-high-rates-of-corridor-care-as-government-pushes-to-end-practice-13621034","",1796610360000),
A("Burnham’s meetings with Man City to be published ‘shortly’, minister says","BBC News","6 Dec","https://www.bbc.co.uk/news/articles/ckq6eq6l16zyo","",1796561907000),
A("Business secretary warns against laws to slow AI development","BBC News","6 Dec","https://www.bbc.co.uk/news/articles/cwm2j1j8j2g1o","",1796568217000),
A("Extending BBC licence fee to streamers not comparable to poll tax, minister says","The Guardian","6 Dec","https://www.theguardian.com/media/2026/dec/06/bbc-licence-fee-streamers-not-comparable-poll-tax-minister","",1796558400000)];
var ni=[
A("Executive in ‘last days’ of budget negotiations, says Little-Pengelly","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/c8zx9rg6223go","",1796645070000),
A("Bomb squad called after suspicious package sent to barracks in England","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cm9307ky4ngpo","",1796645757000),
A("£600k funding boost means more hospice beds for children, says chief","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cqrkg10km3m6o","",1796601883000),
A("I save £10k a year in childcare by crossing the border","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/ck0530r0j52go","",1796624362000),
A("Machete and hurl used in vehicle attack after ramming","BBC News","6 Dec","https://www.bbc.co.uk/news/articles/cwj3k7mnpx2go","",1796578855000),
A("Woman injured after pipe bomb posted through letterbox","BBC News","6 Dec","https://www.bbc.co.uk/news/articles/cmglr5r95002o","",1796559608000),
A("Three crates of petrol bombs seized by police in Londonderry","BBC News","5 Dec","https://www.bbc.co.uk/news/articles/cm3wglzne3zjo","",1796502880000)];
var ukr=[
A("Zelensky warns UK that Russia ‘hates you’","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/crwy4j7yvw4do","",1796643525000),
A("PM calls for end to ‘brutal’ Ukraine war ahead of meeting Zelensky in London","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cwm2m90e470zo","",1796646735000),
A("Ukraine war briefing: stalemate, but Putin poised to fight through winter, says CIA chief","The Guardian","7 Dec","https://www.theguardian.com/world/2026/dec/07/ukraine-war-briefing-kyiv-and-moscow-in-strategic-stalemate-but-putin-poised-to-fight-through-winter-says-cia-chief","",1796634000000),
A("Russia unlikely to weigh deal to end Ukraine war until spring, CIA chief says","Reuters","6 Dec","https://www.reuters.com/world/europe/russia-unlikely-weigh-deal-end-ukraine-war-until-spring-cia-chief-says-2026-12-06","",1796558400000),
A("Russian drones target people gathering round Christmas tree in Zaporizhzhia","The Guardian","5 Dec","https://www.theguardian.com/world/2026/dec/05/russian-drones-target-people-gathering-round-christmas-tree-in-zaporizhzhia","",1796472000000),
A("Five killed in explosion at Russian nuclear centre, officials say","BBC News","4 Dec","https://www.bbc.co.uk/news/articles/c8zx9325q13eo","",1796408392000)];
var usa=[
A("Elon Musk’s Tesla and SpaceX call off talks over mega-merger","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cmq5v9qpz638o","",1796647054000),
A("Fighter jet downed near Hormuz was ‘friendly fire’ incident, US military says","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cje39dnq1lplo","",1796640572000),
A("One of last WW2 Navajo Code Talkers dies","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cqvg20m43ld3o","",1796642170000),
A("New Yorkers march to honour immigrant chef killed in subway attack","BBC News","7 Dec","https://www.bbc.co.uk/news/articles/cr782l5pwg94o","",1796635658000),
A("Democratic Senate leader Chuck Schumer will not seek re-election in 2028","BBC News","6 Dec","https://www.bbc.co.uk/news/articles/c804w3w6el56o","",1796580164000),
A("F-16 went down after ‘incorrect targeting’ by another US aircraft","Sky News","6 Dec","https://news.sky.com/story/f-16-went-down-near-strait-of-hormuz-after-incorrect-targeting-by-another-us-aircraft-13620992","",1796590020000)];
R.mu=[
A("Man Utd 3-1 Coventry: Mauricio Pochettino earns first win after fan protests delay kick-off at Old Trafford","Sky Sports","5 Dec","https://www.skysports.com/football/news/13619615/man-utd-3-1-coventry-mauricio-pochettino-earns-first-win-after-fan-protests-delay-kick-off-at-old-trafford"),
A("Manchester United catch Coventry cold as Cunha and Fernandes shrug off delay","The Guardian","5 Dec","https://www.theguardian.com/football/2026/dec/05/manchester-united-coventry-premier-league-match-report"),
A("The obvious change Manchester United made to save themselves from hitting rock bottom","The Independent","5 Dec","https://www.independent.co.uk/sport/football/man-utd-coventry-result-report-premier-league-b3097382.html"),
A("Escape to victory: Man Utd earn first win of Pochettino era after extraordinary protest","The Telegraph","5 Dec","https://www.telegraph.co.uk/football/2026/12/05/man-utd-vs-coventry-latest-premier-league-updates"),
A("Man Utd 3-1 Coventry City stats: United end winless run with first-half blitz","Opta Analyst","5 Dec","https://theanalyst.com/articles/man-utd-vs-coventry-city-stats-premier-league-protests-delayed-kick-off-12-2026"),
A("Pochettino wants to build bridges with fans after the training-ground protest","Sky Sports","6 Dec","https://skysports.com/football/news/13620580/mauricio-pochettino-expresses-desire-to-build-bridges-between-man-utd-and-fans-after-training-ground-protest")];
R.lions=[
A("Lions prevail 20-12, ensure Falcons’ 9th straight losing season","Field Level Media","6 Dec","https://fieldlevelmedia.com/news/lions-prevail-20-12-ensure-falcons-9th-straight-losing-season"),
A("Lions 20, Falcons 12: final box score and stats","Detroit Lions Podcast","6 Dec","https://www.detroitlionspodcast.com/christopher/2026/12/06/lions-20-falcons-12-final-box-score-and-stats-401873098"),
A("Lions vs Falcons preview: 5 key stats","Pride of Detroit","5 Dec","https://www.prideofdetroit.com/detroit-lions-analysis/183812/detroit-lions-vs-atlanta-falcons-preview-5-key-stats"),
A("Roundtable: Lions Week 13 preview against the Falcons","Sports Illustrated","6 Dec","https://www.si.com/nfl/lions/onsi/roundtable-lions-week-13-preview-against-falcons-2026"),
A("Who rose and who fell in the loss to Chicago","Sports Illustrated","Nov 2026","https://www.si.com/nfl/lions/onsi/four-risers-three-fallers-after-lions-loss-to-bears-2026")];
R.rugby=[
A("Farrell questions the Nations Championship finals model after low crowds","RTÉ","28 Nov","https://www.rte.ie/sport/rugby/2026/1128/1601000-farrell-questions-nations-championship-finals-model/"),
A("Ireland 38–14 Australia: scratchy, but too strong for the Wallabies","Sky Sports","28 Nov","https://www.skysports.com/rugby-union/news/13616959/nations-championship-ireland-38-14-australia-andy-farrells-scratchy-charges-still-prove-too-strong-for-wallabies-at-twickenham"),
A("Ireland v Australia: Farrell feeling positive pressure to end the year with a win","The Irish Times","27 Nov","https://www.irishtimes.com/sport/rugby/2026/11/27/ireland-v-australia-farrell-feeling-positive-pressure-to-end-the-year-with-decisive-win/")];
R.box=[
A("Fury v Joshua: date, ringwalk, UK time, undercard and all you need to know","BBC Sport","6 Dec","https://www.bbc.co.uk/sport/boxing/articles/c83vg55exrgxo"),
A("Fury vs Joshua, the great debate: The Independent answers each key question","The Independent","4 Dec","https://www.independent.co.uk/sport/boxing/fury-vs-joshua-fight-prediction-preview-podcast-b3088170.html"),
A("Tyson Fury concerns dismissed by Frank Warren: ‘Boxing has saved him’","Sky Sports","3 Dec","https://www.skysports.com/boxing/news/13619682/tyson-fury-concerns-dismissed-by-frank-warren-boxing-has-saved-him-fury-very-confident-ahead-of-anthony-joshua-bout"),
A("Agit Kabayel makes light work of Nelson Hysa to defend WBC heavyweight title","ESPN","28 Nov","https://www.espn.co.uk/boxing/story/_/id/50626164/agit-kabayel-nelson-hysa-defends-wbc-heavyweight-title"),
A("Agit Kabayel left frustrated by Nelson Hysa withdrawal as he eyes unification fights","BoxingScene","29 Nov","https://www.boxingscene.com/articles/agit-kabayel-frustrated-by-nelson-hysa-withdrawal-as-he-eyes-unification-fights")];
R.ufc=[
A("UFC Saudi Arabia results: Adesanya vs Kopylov","UFC","5 Dec","https://www.ufc.com/news/ufc-saudi-arabia-results-adesanya-vs-kopylov"),
A("UFC Riyadh results: Kopylov beats Adesanya, Garry stops Amosov","UFCalendar","6 Dec","https://www.ufcalendar.com/blog/ufc-riyadh-results-kopylov-adesanya"),
A("Roman Kopylov upsets former champion Israel Adesanya","Heavy","6 Dec","https://heavy.com/sports/ufc/roman-kopylov-upsets-former-champion-israel-adesanya/"),
A("UFC 335: Oliveira vs Lopes","UFC","Event page","https://www.ufc.com/event/ufc-335"),
A("Which UFC fights are available to watch in the UK with TNT Sports on HBO Max?","TNT Sports","Mar 2026","https://www.tntsports.co.uk/mixed-martial-arts/ufc/2026/which-fights-tnt-sports-how-watch-tv-live-stream_sto23282819/story.shtml")];
R.fb=[
A("None of the ‘Big Six’ in our top six and Man United bottom again. Who won the Premier League weekend?","The Athletic","1 Dec","https://www.nytimes.com/athletic/7824709/2026/12/01/none-of-the-big-six-in-our-top-six-and-man-united-bottom-again-who-won-the-premier-league-weekend"),
A("Premier League: 10 things to look out for this weekend","The Guardian","4 Dec","https://www.theguardian.com/football/2026/dec/04/premier-league-10-things-to-look-out-for-this-weekend"),
A("Liverpool win late, Man United lose: Premier League reaction","ESPN","2 Dec","https://www.espn.co.uk/football/story/_/id/50666720/premier-league-reaction-results-man-united-lose"),
A("Key talking points from Wednesday’s Premier League matches","Premier League","2 Dec","https://www.premierleague.com/en/news/4780539/what-we-learned-from-wednesdays-premier-league-matches")];
R.nfl=[
A("NFL experts’ Week 13 takeaways: Can Shedeur Sanders reach playoffs? Are Jags pretenders?","The Athletic","6 Dec","https://www.nytimes.com/athletic/7840630/2026/12/06/nfl-takeaways-week-13-results-scores"),
A("NFL Week 13 takeaways, fantasy spin on Sunday’s games","ESPN","7 Dec","https://www.espn.com/nfl/story/_/id/50703785/week-13-sunday-games-takeaways-questions-2026"),
A("NFL Week 13 takeaways: Big stars go down, so might their teams’ hopes","USA Today","6 Dec","https://www.usatoday.com/story/sports/nfl/columnist/nate-davis/2026/12/06/nfl-week-13-takeaways-injuries-jayden-daniels-penei-sewell/93120041007"),
A("2026 NFL Power Rankings: How 32 teams stack up for Week 13","ESPN","1 Dec","https://www.espn.com/nfl/story/_/id/50645384/nfl-power-rankings-week-13-draft-position-needs-quarterbacks"),
A("2026 NFL Playoff Picture, Week 13: Steelers take over first place in AFC North","Sports Illustrated","4 Dec","https://www.si.com/nfl/lions/onsi/roundtable-lions-week-13-preview-against-falcons-2026")];
R.fb.push(A("The lowest-quality title race in years? Man City and Co stumble again","BBC Sport","5 Dec","https://www.bbc.co.uk/sport/football/articles/c63rgz3wpz4ro","",1796514616000));
R.nfl.push(A("49ers win again as Patriots sweep Bills - NFL week 13","BBC Sport","7 Dec","https://www.bbc.co.uk/sport/american-football/articles/c6kgd9ey7j0xo","",1796625342000));
R.rugby.push(A("Five-try Ulster overpower Cardiff for first URC win","BBC Sport","5 Dec","https://www.bbc.co.uk/sport/rugby-union/articles/cm20vj11y198o","",1796491016000));
R.box.push(A("A punch machine, overnight trains & an unconventional fight week","BBC Sport","7 Dec","https://www.bbc.co.uk/sport/boxing/articles/ck0jxv7p5z50o","",1796630832000));
var SUBS=[
  {sub:"GuildWars",cat:"Gaming",desc:"Guild Wars community discussions, builds, and updates"},
  {sub:"GuildWars3",cat:"Gaming",desc:"Guild Wars 3 news, speculation, and community discussion"},
  {sub:"NorthernIreland",cat:"Local & News",desc:"Northern Ireland news, humour, and local discussion"},
  {sub:"Ireland",cat:"Local & News",desc:"Irish news, culture, and current affairs"},
  {sub:"DetroitLions",cat:"Sport",desc:"Detroit Lions news, game threads, and memes"},
  {sub:"nfl",cat:"Sport",desc:"NFL news, highlights, and league-wide discussion"}
];
var REDDIT_MODE='day';
var STORE_VER='v24.0';
var store={
  get:function(k,fb){try{var raw=localStorage.getItem(k);if(!raw)return fb;var parsed=JSON.parse(raw);if(parsed&&parsed.v===STORE_VER)return parsed.d;return fb;}catch(e){return fb;}},
  set:function(k,d){try{localStorage.setItem(k,JSON.stringify({v:STORE_VER,t:Date.now(),d:d}));}catch(e){}},
  meta:function(k){try{var raw=localStorage.getItem(k);if(!raw)return null;var parsed=JSON.parse(raw);return (parsed&&parsed.v===STORE_VER)?parsed:null;}catch(e){return null;}}
};
var LAST_VISIT=(function(){
  var prev=store.get('dash_last_visit',0);
  store.set('dash_last_visit',Date.now());
  return Number(prev)||0;
})();
var PREFS=store.get('dash_prefs',{extraSubs:[],keywords:[],showPrefs:false});
function persistPrefs(){store.set('dash_prefs',PREFS);}
function allSubs(){
  var seen={},out=[];
  SUBS.concat((PREFS.extraSubs||[]).map(function(s){return {sub:s,cat:'Custom',desc:'Custom subreddit'};})).forEach(function(item){
    var key=String(item.sub||'').replace(/^r\//i,'').trim();
    if(!key||seen[key.toLowerCase()])return;
    seen[key.toLowerCase()]=1;
    out.push({sub:key,cat:item.cat||'Custom',desc:item.desc||'Custom subreddit'});
  });
  return out;
}
function matchesWatchlist(a){
  var kws=(PREFS.keywords||[]).map(function(k){return String(k||'').trim().toLowerCase()}).filter(Boolean);
  if(!kws.length||!a)return false;
  var hay=((a.t||'')+' '+(a.s||'')+' '+(a.x||'')).toLowerCase();
  return kws.some(function(kw){return hay.indexOf(kw)>=0;});
}
var TOP_24H=store.get('dash_top24',{all:[],world:[],uk:[],ni:[],ukr:[],usa:[]});
function persistTop24(){store.set('dash_top24',TOP_24H);}
var SAVED=store.get('dash_saved',[]);
var FILTER_Q='';
var ONLY_SAVED=false;
var ONLY_WATCH=false;
function isSaved(u){return SAVED.some(function(x){return x&&x.u===u})}
function toggleSave(u,t,s,d){
  var idx=SAVED.findIndex(function(x){return x&&x.u===u});
  if(idx>=0)SAVED.splice(idx,1);
  else SAVED.unshift({u:u,t:t,s:s,d:d,savedAt:Date.now()});
  SAVED=SAVED.slice(0,40);
  store.set('dash_saved',SAVED);
  show(location.hash.slice(1),true);
}
function esc(t){return String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')}
function matchesFilter(a){
  if(!a)return false;
  if(ONLY_SAVED&&!isSaved(a.u))return false;
  if(ONLY_WATCH&&!matchesWatchlist(a))return false;
  if(!FILTER_Q)return true;
  var q=FILTER_Q.toLowerCase();
  return ((a.t||'')+' '+(a.s||'')+' '+(a.d||'')+' '+(a.x||'')).toLowerCase().indexOf(q)>=0;
}
function formatAge(a){
  if(!a)return '';
  var ts=Number(a.ts)||0;
  if(ts>0){
    var diff=Date.now()-ts;
    if(diff>=0&&diff<DAY_MS){
      var mins=Math.floor(diff/60000);
      if(mins<1)return 'Just now';
      if(mins<60)return mins+'m ago';
      var hrs=Math.floor(mins/60);
      return hrs+'h ago';
    }
  }
  return a.d||'';
}
function isNewSinceVisit(a){
  if(!a||!LAST_VISIT)return false;
  var ts=Number(a.ts)||0;
  return ts>LAST_VISIT;
}
function card(a){
  if(!a)return '';
  var u=String(a.u||'');
  if(u.indexOf('https://')!==0)return '';
  var saved=isSaved(u);
  var when=formatAge(a);
  var isNew=isNewSinceVisit(a);
  var watched=matchesWatchlist(a);
  var badges=(isNew?'<span class="tag-new">NEW</span>':'')+(watched?'<span class="tag-watch">WATCH</span>':'');
  return '<div class="card-wrap"><a class="card" target="_blank" rel="noopener noreferrer" href="'+esc(u)+'"><b>'+esc(a.t)+badges+'</b>'+(a.x?'<p>'+esc(a.x)+'</p>':'')+'<small>'+esc(a.s)+(when?' &#8226; '+esc(when):'')+'</small></a>'+
    '<button class="bm" type="button" title="'+(saved?'Remove bookmark':'Save article')+'" aria-label="'+(saved?'Remove bookmark for ':'Save article ')+esc(a.t)+'" aria-pressed="'+(saved?'true':'false')+'" data-u="'+esc(u)+'" data-t="'+esc(a.t)+'" data-s="'+esc(a.s)+'" data-d="'+esc(a.d||'')+'">'+(saved?'★':'☆')+'</button></div>';
}
var MN={Jan:0,Feb:1,Mar:2,Apr:3,May:4,Jun:5,Jul:6,Aug:7,Sep:8,Oct:9,Nov:10,Dec:11};
function lt(a){var d=String(a&&a.d||''),m=/^(\d{1,2}) ([A-Z][a-z]{2})$/.exec(d);if(m&&m[2] in MN)return (function(){var n=new Date(),y=n.getUTCFullYear(),mo=MN[m[2]],nm=n.getUTCMonth();if(nm>=9&&mo<=2)y++;else if(nm<=2&&mo>=9)y--;return Date.UTC(y,mo,+m[1]);})();m=/^([A-Z][a-z]{2}) (\d{4})$/.exec(d);if(m&&m[1] in MN)return Date.UTC(+m[2],MN[m[1]],1);return 0}
function isWithin24h(a,now){
  if(!a)return false;
  var ref=now||Date.now();
  var ts=Number(a.ts)||0;
  if(ts>0)return (ref-ts)<=DAY_MS&&(ts<=ref+36e5);
  var dts=lt(a);
  if(dts>0){
    var todayMidnight=Date.UTC(new Date(ref).getUTCFullYear(),new Date(ref).getUTCMonth(),new Date(ref).getUTCDate());
    return (todayMidnight-dts)<=DAY_MS;
  }
  return false;
}
function recentNews(l){
  var now=Date.now();
  var fresh=(l||[]).filter(function(a){return isWithin24h(a,now)});
  return fresh.length?fresh:(l||[]);
}
function ordered(l,strict24){
  var base=strict24?recentNews(l):(l||[]);
  return base.filter(matchesFilter).map(function(a,i){return [a,i]}).sort(function(p,q){return ((q[0].ts||0)-(p[0].ts||0))||(lt(q[0])-lt(p[0]))||(p[1]-q[1])}).map(function(p){return p[0]});
}
function cards(l,strict24){var h=ordered(l,strict24).map(card).join('');return h||'<div class="empty">'+(strict24?'No stories from the last 24 hours.':'No matching stories.')+'</div>'}
function prefsHtml(){
  if(!PREFS.showPrefs)return '';
  var kwPills=(PREFS.keywords||[]).map(function(k){
    return '<button class="pill-del" type="button" data-del-kw="'+esc(k)+'" title="Remove keyword">✕ '+esc(k)+'</button>';
  }).join('');
  var subPills=(PREFS.extraSubs||[]).map(function(s){
    return '<button class="pill-del" type="button" data-del-sub="'+esc(s)+'" title="Remove subreddit">✕ r/'+esc(s)+'</button>';
  }).join('');
  return '<div class="prefs-box"><h3>Watchlist &amp; Subreddits</h3>'+
    '<div class="prefs-row"><input id="kwInput" type="text" placeholder="Add watch keyword (e.g. stormont, perez, tariff)…"><button class="chip" id="addKwBtn" type="button">Add keyword</button></div>'+
    (kwPills?'<div class="pills">'+kwPills+'</div>':'')+
    '<div class="prefs-row"><input id="subInput" type="text" placeholder="Add subreddit (e.g. Formula1, soccer)…"><button class="chip" id="addSubBtn" type="button">Add sub</button></div>'+
    (subPills?'<div class="pills">'+subPills+'</div>':'')+
    '</div>';
}
function toolbarHtml(placeholder){
  var kwCount=(PREFS.keywords||[]).length;
  return '<div class="toolbar"><input class="search" id="filterInput" type="search" value="'+esc(FILTER_Q)+'" placeholder="'+esc(placeholder||'Filter headlines or outlets…')+'" aria-label="Filter items">'+
    '<button class="chip" id="savedChip" type="button" aria-pressed="'+(ONLY_SAVED?'true':'false')+'">Saved ('+SAVED.length+')</button>'+
    (kwCount?'<button class="chip" id="watchChip" type="button" aria-pressed="'+(ONLY_WATCH?'true':'false')+'">Watchlist ('+kwCount+')</button>':'')+
    '<button class="chip" id="prefsChip" type="button" aria-pressed="'+(PREFS.showPrefs?'true':'false')+'">Customize</button>'+
    ((FILTER_Q||ONLY_SAVED||ONLY_WATCH)?'<button class="chip" id="clearFilterBtn" type="button">Clear</button>':'')+'</div>'+prefsHtml();
}
function subUrl(sub,mode){
  if(mode==='week')return 'https://www.reddit.com/r/'+sub+'/top/?t=week';
  if(mode==='hot')return 'https://www.reddit.com/r/'+sub+'/hot/';
  return 'https://www.reddit.com/r/'+sub+'/top/?t=day';
}
function subLabel(mode){
  if(mode==='week')return 'Top (This week)';
  if(mode==='hot')return 'Hot';
  return 'Top (Last 24h)';
}
var STOIC_OFFSET = 0;
var STOIC_DATA = [{"q": "You have power over your mind—not outside events. Realise this, and you will find strength.", "a": "Marcus Aurelius", "w": "Meditations, Book 6", "lt": "The Dichotomy of Control", "l": "Today's line from Marcus Aurelius (Meditations, Book 6) frames a practical test: “You have power over your mind—not outside events. Realise this, and you will find strength.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost days do not unravel because of a single catastrophe; they unravel because we spend the morning arguing with facts that have already arrived. A train is delayed, a message lands with the wrong tone, a colleague reverses a decision, or a headline stirs up a familiar dread. None of those things ask for our permission before showing up, yet we routinely behave as if our outrage is a veto.\n\nThe Stoics did not ask you to become numb or indifferent to the people around you. What they insisted on is a cleaner accounting system. Separate what is genuinely up to you—your judgment, your tone, your preparation, your honesty, your willingness to try again—from everything that depends on weather, timing, markets, or other people's free will.\n\nWhen you mix those two columns together, two bad things happen at once. First, you exhaust yourself trying to wrestle outcomes you cannot steer. Second, you neglect the one place where real leverage lives: the next sentence you write, the boundary you hold, or the calm you bring into a tense room.\n\nTreat every frustration today as a sorting drill. Ask what part of this situation still exists if you remove my opinion of it, and what single move remains inside my hands right now.\n\nNotice how the theme here—The Dichotomy of Control—intersects with why control is the only honest metric. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Put your energy into the next controllable action, and drop the internal commentary about the rest.", "exercise": "Pick one open loop today and write down the exact line between what you can influence and what you are handing back to chance.", "e": "Some things are in our control and others not. Things in our control are opinion, pursuit, desire, aversion, and, in a word, whatever are our own actions.", "es": "Epictetus — Enchiridion, 1"}, {"q": "We suffer more often in imagination than in reality.", "a": "Seneca", "w": "Letters from a Stoic, Letter XIII", "lt": "Stop Rehearsing Disaster", "l": "Today's line from Seneca (Letters from a Stoic, Letter XIII) frames a practical test: “We suffer more often in imagination than in reality.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nAnxiety rarely stays faithful to the present. Left unmonitored, it builds a cinema in the back of the mind and screens worst-case sequels on repeat—conversations that go sideways, mistakes that snowball, futures that have not happened and may never happen. By the time the real event arrives, you are already depleted.\n\nSeneca's remedy is neither toxic positivity nor denial. It is daylight. Name the fear plainly, strip away the dramatic adjectives, and ask what evidence actually supports it. Most of the time, the threat shrinks the moment you force it to wear exact numbers and dates instead of fog.\n\nThere is also a quieter trap: mistaking worry for preparation. Replaying a scenario in your head feels like working on it, yet it leaves you more hesitant when the moment comes. Real preparation is concrete—one checklist, one clarifying question, one contingency—and once it is done, you close the tab.\n\nNotice where your imagination is charging interest on a debt that has not come due, and bring your attention back to the room you are actually sitting in.\n\nNotice how the theme here—Stop Rehearsing Disaster—intersects with rehearsing fear costs twice. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Replace vague dread with one concrete check: what is true right now, and what is the smallest useful step?", "exercise": "Write down the worst realistic outcome of your current worry, then one practical way you would respond if it occurred.", "e": "There are more things, Lucilius, likely to frighten us than there are to crush us; we suffer more often in imagination than in reality.", "es": "Seneca — Epistle XIII, On Groundless Fears"}, {"q": "Waste no more time arguing about what a good man should be. Be one.", "a": "Marcus Aurelius", "w": "Meditations, Book 10", "lt": "Action Over Theory", "l": "Today's line from Marcus Aurelius (Meditations, Book 10) frames a practical test: “Waste no more time arguing about what a good man should be. Be one.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nIt is easy to feel wise when the calendar is clear, the coffee is hot, and everyone agrees with you. Philosophy only earns its keep when you are tired, interrupted, or under-credited. That is why the Stoics treated setbacks as training equipment rather than interruptions to real life.\n\nWhen a plan stalls, the instinct is to treat the delay as an insult. Yet the obstacle itself is neutral material. A slower afternoon exposes whether your priorities are real or merely performative; a sharp exchange tests whether you value being right over being fair.\n\nOver months and years, the people we trust most are rarely the ones with the loudest theories. They are the ones whose standards stay recognizable when the stakes are modest and nobody is clapping.\n\nLet today's friction be diagnostic rather than theatrical. Instead of asking why this is happening to me, ask what habit it is revealing.\n\nNotice how the theme here—Action Over Theory—intersects with character only shows up in friction. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Measure your discipline by how you behave during delays and minor slights, not during ideal conditions.", "exercise": "Choose one minor inconvenience today and practice answering it with one fewer word of complaint.", "e": "It is not things that upset us, but our judgments about things. When we are hindered, disturbed, or grieved, let us never blame others, but ourselves.", "es": "Epictetus — Enchiridion, 5"}, {"q": "It is not the man who has too little, but the man who craves more, that is poor.", "a": "Seneca", "w": "Letters from a Stoic, Letter II", "lt": "Enough Is a Decision", "l": "Today's line from Seneca (Letters from a Stoic, Letter II) frames a practical test: “It is not the man who has too little, but the man who craves more, that is poor.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nModern life is engineered to keep the finish line moving. The moment a goal is met or a purchase arrives, adaptation quietly lowers the novelty and points at the next upgrade. If your contentment depends on closing that gap permanently, you are signing up for an endless treadmill.\n\nStoic sufficiency is not a vow of misery; it is a refusal to let appetite dictate your worth. Knowing what 'enough' looks like in money, attention, status, and approval gives you back bargaining power over your own time.\n\nNotice how often comparison enters through the back door—checking timelines, salaries, or milestones and turning a perfectly good day into a deficit. Gratitude works not as a greeting-card cliché, but as a counterweight to selective memory.\n\nTake stock of what already holds steady in your life today before reaching for another distraction to fill the margins.\n\nNotice how the theme here—Enough Is a Decision—intersects with the quiet cost of wanting more. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Audit your cravings before you chase them; subtraction often buys more peace than acquisition.", "exercise": "Name one thing you already have today that you would have worked hard to earn five years ago.", "e": "Do not spoil what you have by desiring what you have not; remember that what you now have was once among the things you only hoped for.", "es": "Epicurus (quoted by Seneca in his Letters)"}, {"q": "The impediment to action advances action. What stands in the way becomes the way.", "a": "Marcus Aurelius", "w": "Meditations, Book 5", "lt": "Turning Friction Into Fuel", "l": "Today's line from Marcus Aurelius (Meditations, Book 5) frames a practical test: “The impediment to action advances action. What stands in the way becomes the way.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nWe overestimate what can be forced in an afternoon and underestimate what compounds when left intact. Relationships, craft, health, and trust all operate on biological timelines—you can water and protect the soil, but you cannot bully a seed into fruiting ahead of season.\n\nImpatience usually disguises itself as urgency. We rush a reply, skip a step, or abandon a routine early because visible proof hasn't arrived yet. Then we start over somewhere else and reset the clock again.\n\nEpictetus liked comparing growth to ripening fruit: demanding instant results only produces something bitter or bruised. Staying faithful to small, repeatable inputs is less dramatic than reinvention, and far more durable.\n\nProtect the unglamorous middle of the work today instead of trading long-term traction for a quick hit of motion.\n\nNotice how the theme here—Turning Friction Into Fuel—intersects with timing, patience, and compounding. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Keep the routine small enough to survive a bad day, and patient enough to compound over a year.", "exercise": "Identify one habit you tend to abandon when results look slow, and do a minimal version of it today.", "e": "The mind adapts and converts to its own purposes the obstacle to our acting. The impediment to action advances action. What stands in the way becomes the way.", "es": "Marcus Aurelius — Meditations, 5.20"}, {"q": "First say to yourself what you would be; and then do what you have to do.", "a": "Epictetus", "w": "Discourses, Book 3", "lt": "Identity First, Habits Second", "l": "Today's line from Epictetus (Discourses, Book 3) frames a practical test: “First say to yourself what you would be; and then do what you have to do.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost regrets in speech come from speed rather than malice. We answer before the thought has cooled, defend a fragile ego, or pass along a judgment we wouldn't want pinned to our own name. Once a sentence leaves the room, no amount of editing retrieves the exact shape it took.\n\nStoic restraint is not silence out of fear; it is editing in real time. Listening fully forces you to separate what someone actually said from the story your defensiveness wants to hear.\n\nWhen someone treats you unfairly, mirroring their heat rarely persuades them—it usually just hands them control over your evening. Calm precision is harder in the moment and far cleaner afterward.\n\nAim for speech that is true, necessary, and proportionate to the actual problem in front of you.\n\nNotice how the theme here—Identity First, Habits Second—intersects with words, restraint, and self-respect. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Pause for one extra breath before replying when you feel defensive, and let clarity lead.", "exercise": "In one conversation today, ask a clarifying question before offering your counter-point.", "e": "How long are you going to wait before you demand the best for yourself? What kind of teacher, then, are you still waiting for?", "es": "Epictetus — Enchiridion, 51"}, {"q": "He who laughs at himself never runs out of things to laugh at.", "a": "Epictetus", "w": "Fragment", "lt": "Lightness and Humility", "l": "Today's line from Epictetus (Fragment) frames a practical test: “He who laughs at himself never runs out of things to laugh at.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost days do not unravel because of a single catastrophe; they unravel because we spend the morning arguing with facts that have already arrived. A train is delayed, a message lands with the wrong tone, a colleague reverses a decision, or a headline stirs up a familiar dread. None of those things ask for our permission before showing up, yet we routinely behave as if our outrage is a veto.\n\nThe Stoics did not ask you to become numb or indifferent to the people around you. What they insisted on is a cleaner accounting system. Separate what is genuinely up to you—your judgment, your tone, your preparation, your honesty, your willingness to try again—from everything that depends on weather, timing, markets, or other people's free will.\n\nWhen you mix those two columns together, two bad things happen at once. First, you exhaust yourself trying to wrestle outcomes you cannot steer. Second, you neglect the one place where real leverage lives: the next sentence you write, the boundary you hold, or the calm you bring into a tense room.\n\nTreat every frustration today as a sorting drill. Ask what part of this situation still exists if you remove my opinion of it, and what single move remains inside my hands right now.\n\nNotice how the theme here—Lightness and Humility—intersects with why control is the only honest metric. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Put your energy into the next controllable action, and drop the internal commentary about the rest.", "exercise": "Pick one open loop today and write down the exact line between what you can influence and what you are handing back to chance.", "e": "If anyone tells you that a certain person speaks ill of you, answer: ‘He was ignorant of my other faults, else he would not have mentioned these alone.’", "es": "Epictetus — Enchiridion, 33"}, {"q": "Begin at once to live, and count each separate day as a separate life.", "a": "Seneca", "w": "Letters from a Stoic, Letter CI", "lt": "The Weight of a Single Day", "l": "Today's line from Seneca (Letters from a Stoic, Letter CI) frames a practical test: “Begin at once to live, and count each separate day as a separate life.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nAnxiety rarely stays faithful to the present. Left unmonitored, it builds a cinema in the back of the mind and screens worst-case sequels on repeat—conversations that go sideways, mistakes that snowball, futures that have not happened and may never happen. By the time the real event arrives, you are already depleted.\n\nSeneca's remedy is neither toxic positivity nor denial. It is daylight. Name the fear plainly, strip away the dramatic adjectives, and ask what evidence actually supports it. Most of the time, the threat shrinks the moment you force it to wear exact numbers and dates instead of fog.\n\nThere is also a quieter trap: mistaking worry for preparation. Replaying a scenario in your head feels like working on it, yet it leaves you more hesitant when the moment comes. Real preparation is concrete—one checklist, one clarifying question, one contingency—and once it is done, you close the tab.\n\nNotice where your imagination is charging interest on a debt that has not come due, and bring your attention back to the room you are actually sitting in.\n\nNotice how the theme here—The Weight of a Single Day—intersects with rehearsing fear costs twice. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Replace vague dread with one concrete check: what is true right now, and what is the smallest useful step?", "exercise": "Write down the worst realistic outcome of your current worry, then one practical way you would respond if it occurred.", "e": "You could leave life right now. Let that determine what you do and say and think.", "es": "Marcus Aurelius — Meditations, 2.11"}, {"q": "The best revenge is to be unlike him who performed the injury.", "a": "Marcus Aurelius", "w": "Meditations, Book 6", "lt": "Refusing to Mirror Bad Behaviour", "l": "Today's line from Marcus Aurelius (Meditations, Book 6) frames a practical test: “The best revenge is to be unlike him who performed the injury.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nIt is easy to feel wise when the calendar is clear, the coffee is hot, and everyone agrees with you. Philosophy only earns its keep when you are tired, interrupted, or under-credited. That is why the Stoics treated setbacks as training equipment rather than interruptions to real life.\n\nWhen a plan stalls, the instinct is to treat the delay as an insult. Yet the obstacle itself is neutral material. A slower afternoon exposes whether your priorities are real or merely performative; a sharp exchange tests whether you value being right over being fair.\n\nOver months and years, the people we trust most are rarely the ones with the loudest theories. They are the ones whose standards stay recognizable when the stakes are modest and nobody is clapping.\n\nLet today's friction be diagnostic rather than theatrical. Instead of asking why this is happening to me, ask what habit it is revealing.\n\nNotice how the theme here—Refusing to Mirror Bad Behaviour—intersects with character only shows up in friction. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Measure your discipline by how you behave during delays and minor slights, not during ideal conditions.", "exercise": "Choose one minor inconvenience today and practice answering it with one fewer word of complaint.", "e": "How much more grievous are the consequences of anger than the causes of it.", "es": "Marcus Aurelius — Meditations, 11.18"}, {"q": "No man is free who is not master of himself.", "a": "Epictetus", "w": "Discourses", "lt": "Freedom Is Self-Mastery", "l": "Today's line from Epictetus (Discourses) frames a practical test: “No man is free who is not master of himself.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nModern life is engineered to keep the finish line moving. The moment a goal is met or a purchase arrives, adaptation quietly lowers the novelty and points at the next upgrade. If your contentment depends on closing that gap permanently, you are signing up for an endless treadmill.\n\nStoic sufficiency is not a vow of misery; it is a refusal to let appetite dictate your worth. Knowing what 'enough' looks like in money, attention, status, and approval gives you back bargaining power over your own time.\n\nNotice how often comparison enters through the back door—checking timelines, salaries, or milestones and turning a perfectly good day into a deficit. Gratitude works not as a greeting-card cliché, but as a counterweight to selective memory.\n\nTake stock of what already holds steady in your life today before reaching for another distraction to fill the margins.\n\nNotice how the theme here—Freedom Is Self-Mastery—intersects with the quiet cost of wanting more. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Audit your cravings before you chase them; subtraction often buys more peace than acquisition.", "exercise": "Name one thing you already have today that you would have worked hard to earn five years ago.", "e": "Don’t seek for everything to happen as you wish it would, but rather wish that everything happens as it actually will—then your life will flow well.", "es": "Epictetus — Enchiridion, 8"}, {"q": "If it is not right, do not do it; if it is not true, do not say it.", "a": "Marcus Aurelius", "w": "Meditations, Book 12", "lt": "A Two-Line Compass", "l": "Today's line from Marcus Aurelius (Meditations, Book 12) frames a practical test: “If it is not right, do not do it; if it is not true, do not say it.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nWe overestimate what can be forced in an afternoon and underestimate what compounds when left intact. Relationships, craft, health, and trust all operate on biological timelines—you can water and protect the soil, but you cannot bully a seed into fruiting ahead of season.\n\nImpatience usually disguises itself as urgency. We rush a reply, skip a step, or abandon a routine early because visible proof hasn't arrived yet. Then we start over somewhere else and reset the clock again.\n\nEpictetus liked comparing growth to ripening fruit: demanding instant results only produces something bitter or bruised. Staying faithful to small, repeatable inputs is less dramatic than reinvention, and far more durable.\n\nProtect the unglamorous middle of the work today instead of trading long-term traction for a quick hit of motion.\n\nNotice how the theme here—A Two-Line Compass—intersects with timing, patience, and compounding. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Keep the routine small enough to survive a bad day, and patient enough to compound over a year.", "exercise": "Identify one habit you tend to abandon when results look slow, and do a minimal version of it today.", "e": "It isn’t manly to be enraged. Rather, gentleness and civility are more human, and therefore manlier.", "es": "Marcus Aurelius — Meditations, 11.18"}, {"q": "Luck is what happens when preparation meets opportunity.", "a": "Seneca", "w": "Attributed", "lt": "Quiet Preparation", "l": "Today's line from Seneca (Attributed) frames a practical test: “Luck is what happens when preparation meets opportunity.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost regrets in speech come from speed rather than malice. We answer before the thought has cooled, defend a fragile ego, or pass along a judgment we wouldn't want pinned to our own name. Once a sentence leaves the room, no amount of editing retrieves the exact shape it took.\n\nStoic restraint is not silence out of fear; it is editing in real time. Listening fully forces you to separate what someone actually said from the story your defensiveness wants to hear.\n\nWhen someone treats you unfairly, mirroring their heat rarely persuades them—it usually just hands them control over your evening. Calm precision is harder in the moment and far cleaner afterward.\n\nAim for speech that is true, necessary, and proportionate to the actual problem in front of you.\n\nNotice how the theme here—Quiet Preparation—intersects with words, restraint, and self-respect. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Pause for one extra breath before replying when you feel defensive, and let clarity lead.", "exercise": "In one conversation today, ask a clarifying question before offering your counter-point.", "e": "No great thing is created suddenly, any more than a bunch of grapes or a fig. Let it first blossom, then bear fruit, then ripen.", "es": "Epictetus — Discourses, 1.15"}, {"q": "When you arise in the morning, think of what a privilege it is to be alive—to think, to enjoy, to love.", "a": "Marcus Aurelius", "w": "Meditations, Book 2", "lt": "Morning Perspective", "l": "Today's line from Marcus Aurelius (Meditations, Book 2) frames a practical test: “When you arise in the morning, think of what a privilege it is to be alive—to think, to enjoy, to love.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost days do not unravel because of a single catastrophe; they unravel because we spend the morning arguing with facts that have already arrived. A train is delayed, a message lands with the wrong tone, a colleague reverses a decision, or a headline stirs up a familiar dread. None of those things ask for our permission before showing up, yet we routinely behave as if our outrage is a veto.\n\nThe Stoics did not ask you to become numb or indifferent to the people around you. What they insisted on is a cleaner accounting system. Separate what is genuinely up to you—your judgment, your tone, your preparation, your honesty, your willingness to try again—from everything that depends on weather, timing, markets, or other people's free will.\n\nWhen you mix those two columns together, two bad things happen at once. First, you exhaust yourself trying to wrestle outcomes you cannot steer. Second, you neglect the one place where real leverage lives: the next sentence you write, the boundary you hold, or the calm you bring into a tense room.\n\nTreat every frustration today as a sorting drill. Ask what part of this situation still exists if you remove my opinion of it, and what single move remains inside my hands right now.\n\nNotice how the theme here—Morning Perspective—intersects with why control is the only honest metric. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Put your energy into the next controllable action, and drop the internal commentary about the rest.", "exercise": "Pick one open loop today and write down the exact line between what you can influence and what you are handing back to chance.", "e": "Very little is needed to make a happy life; it is all within yourself, in your way of thinking.", "es": "Marcus Aurelius — Meditations, 7.67"}, {"q": "Difficulties strengthen the mind, as labor does the body.", "a": "Seneca", "w": "Letters from a Stoic, Letter XIII", "lt": "Welcoming Friction", "l": "Today's line from Seneca (Letters from a Stoic, Letter XIII) frames a practical test: “Difficulties strengthen the mind, as labor does the body.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nAnxiety rarely stays faithful to the present. Left unmonitored, it builds a cinema in the back of the mind and screens worst-case sequels on repeat—conversations that go sideways, mistakes that snowball, futures that have not happened and may never happen. By the time the real event arrives, you are already depleted.\n\nSeneca's remedy is neither toxic positivity nor denial. It is daylight. Name the fear plainly, strip away the dramatic adjectives, and ask what evidence actually supports it. Most of the time, the threat shrinks the moment you force it to wear exact numbers and dates instead of fog.\n\nThere is also a quieter trap: mistaking worry for preparation. Replaying a scenario in your head feels like working on it, yet it leaves you more hesitant when the moment comes. Real preparation is concrete—one checklist, one clarifying question, one contingency—and once it is done, you close the tab.\n\nNotice where your imagination is charging interest on a debt that has not come due, and bring your attention back to the room you are actually sitting in.\n\nNotice how the theme here—Welcoming Friction—intersects with rehearsing fear costs twice. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Replace vague dread with one concrete check: what is true right now, and what is the smallest useful step?", "exercise": "Write down the worst realistic outcome of your current worry, then one practical way you would respond if it occurred.", "e": "How does it help, my son, to make troubles heavier by bemoaning them?", "es": "Seneca — On Providence"}, {"q": "Man conquers the world by conquering himself.", "a": "Zeno of Citium", "w": "Attributed", "lt": "Self-Command — Morning Focus", "l": "Today's line from Zeno of Citium (Attributed) frames a practical test: “Man conquers the world by conquering himself.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nIt is easy to feel wise when the calendar is clear, the coffee is hot, and everyone agrees with you. Philosophy only earns its keep when you are tired, interrupted, or under-credited. That is why the Stoics treated setbacks as training equipment rather than interruptions to real life.\n\nWhen a plan stalls, the instinct is to treat the delay as an insult. Yet the obstacle itself is neutral material. A slower afternoon exposes whether your priorities are real or merely performative; a sharp exchange tests whether you value being right over being fair.\n\nOver months and years, the people we trust most are rarely the ones with the loudest theories. They are the ones whose standards stay recognizable when the stakes are modest and nobody is clapping.\n\nLet today's friction be diagnostic rather than theatrical. Instead of asking why this is happening to me, ask what habit it is revealing.\n\nNotice how the theme here—Self-Command — Morning Focus—intersects with character only shows up in friction. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Measure your discipline by how you behave during delays and minor slights, not during ideal conditions.", "exercise": "Choose one minor inconvenience today and practice answering it with one fewer word of complaint.", "e": "Keep yourself simple, good, pure, serious, free from affectation, a friend of justice, kind, affectionate, strenuous in all proper acts.", "es": "Marcus Aurelius — Meditations, 6.30"}, {"q": "We have two ears and one mouth so that we can listen twice as much as we speak.", "a": "Epictetus", "w": "Fragment", "lt": "Listen First — Midday Reset", "l": "Today's line from Epictetus (Fragment) frames a practical test: “We have two ears and one mouth so that we can listen twice as much as we speak.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nModern life is engineered to keep the finish line moving. The moment a goal is met or a purchase arrives, adaptation quietly lowers the novelty and points at the next upgrade. If your contentment depends on closing that gap permanently, you are signing up for an endless treadmill.\n\nStoic sufficiency is not a vow of misery; it is a refusal to let appetite dictate your worth. Knowing what 'enough' looks like in money, attention, status, and approval gives you back bargaining power over your own time.\n\nNotice how often comparison enters through the back door—checking timelines, salaries, or milestones and turning a perfectly good day into a deficit. Gratitude works not as a greeting-card cliché, but as a counterweight to selective memory.\n\nTake stock of what already holds steady in your life today before reaching for another distraction to fill the margins.\n\nNotice how the theme here—Listen First — Midday Reset—intersects with the quiet cost of wanting more. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Audit your cravings before you chase them; subtraction often buys more peace than acquisition.", "exercise": "Name one thing you already have today that you would have worked hard to earn five years ago.", "e": "At dawn, when you have trouble getting out of bed, tell yourself: ‘I have to go to work—as a human being.’", "es": "Marcus Aurelius — Meditations, 5.1"}, {"q": "Happiness and freedom begin with a clear understanding of one principle: some things are within our control, and some things are not.", "a": "Epictetus", "w": "Enchiridion, 1", "lt": "Clarity of Control — Steady Perspective", "l": "Today's line from Epictetus (Enchiridion, 1) frames a practical test: “Happiness and freedom begin with a clear understanding of one principle: some things are within our control, and some things are not.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nWe overestimate what can be forced in an afternoon and underestimate what compounds when left intact. Relationships, craft, health, and trust all operate on biological timelines—you can water and protect the soil, but you cannot bully a seed into fruiting ahead of season.\n\nImpatience usually disguises itself as urgency. We rush a reply, skip a step, or abandon a routine early because visible proof hasn't arrived yet. Then we start over somewhere else and reset the clock again.\n\nEpictetus liked comparing growth to ripening fruit: demanding instant results only produces something bitter or bruised. Staying faithful to small, repeatable inputs is less dramatic than reinvention, and far more durable.\n\nProtect the unglamorous middle of the work today instead of trading long-term traction for a quick hit of motion.\n\nNotice how the theme here—Clarity of Control — Steady Perspective—intersects with timing, patience, and compounding. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Keep the routine small enough to survive a bad day, and patient enough to compound over a year.", "exercise": "Identify one habit you tend to abandon when results look slow, and do a minimal version of it today.", "e": "Look back over the past, with its changing empires that rose and fell, and you can foresee the future, too.", "es": "Marcus Aurelius — Meditations, 7.49"}, {"q": "It does not matter what you bear, but how you bear it.", "a": "Seneca", "w": "On Providence", "lt": "Posture Under Pressure — Quiet Discipline", "l": "Today's line from Seneca (On Providence) frames a practical test: “It does not matter what you bear, but how you bear it.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost regrets in speech come from speed rather than malice. We answer before the thought has cooled, defend a fragile ego, or pass along a judgment we wouldn't want pinned to our own name. Once a sentence leaves the room, no amount of editing retrieves the exact shape it took.\n\nStoic restraint is not silence out of fear; it is editing in real time. Listening fully forces you to separate what someone actually said from the story your defensiveness wants to hear.\n\nWhen someone treats you unfairly, mirroring their heat rarely persuades them—it usually just hands them control over your evening. Calm precision is harder in the moment and far cleaner afterward.\n\nAim for speech that is true, necessary, and proportionate to the actual problem in front of you.\n\nNotice how the theme here—Posture Under Pressure — Quiet Discipline—intersects with words, restraint, and self-respect. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Pause for one extra breath before replying when you feel defensive, and let clarity lead.", "exercise": "In one conversation today, ask a clarifying question before offering your counter-point.", "e": "To bear trials with a calm mind robs misfortune of its strength and burden.", "es": "Seneca — Hercules Oetaeus"}, {"q": "Dwell on the beauty of life. Watch the stars, and see yourself running with them.", "a": "Marcus Aurelius", "w": "Meditations, Book 7", "lt": "Zoom Out — Evening Clarity", "l": "Today's line from Marcus Aurelius (Meditations, Book 7) frames a practical test: “Dwell on the beauty of life. Watch the stars, and see yourself running with them.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost days do not unravel because of a single catastrophe; they unravel because we spend the morning arguing with facts that have already arrived. A train is delayed, a message lands with the wrong tone, a colleague reverses a decision, or a headline stirs up a familiar dread. None of those things ask for our permission before showing up, yet we routinely behave as if our outrage is a veto.\n\nThe Stoics did not ask you to become numb or indifferent to the people around you. What they insisted on is a cleaner accounting system. Separate what is genuinely up to you—your judgment, your tone, your preparation, your honesty, your willingness to try again—from everything that depends on weather, timing, markets, or other people's free will.\n\nWhen you mix those two columns together, two bad things happen at once. First, you exhaust yourself trying to wrestle outcomes you cannot steer. Second, you neglect the one place where real leverage lives: the next sentence you write, the boundary you hold, or the calm you bring into a tense room.\n\nTreat every frustration today as a sorting drill. Ask what part of this situation still exists if you remove my opinion of it, and what single move remains inside my hands right now.\n\nNotice how the theme here—Zoom Out — Evening Clarity—intersects with why control is the only honest metric. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Put your energy into the next controllable action, and drop the internal commentary about the rest.", "exercise": "Pick one open loop today and write down the exact line between what you can influence and what you are handing back to chance.", "e": "Make the best use of what is in your power, and take the rest as it happens.", "es": "Epictetus — Discourses, 1.1"}, {"q": "Associate with people who are likely to improve you.", "a": "Seneca", "w": "Letters from a Stoic, Letter VII", "lt": "Choose Your Company — Practising Patience", "l": "Today's line from Seneca (Letters from a Stoic, Letter VII) frames a practical test: “Associate with people who are likely to improve you.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nAnxiety rarely stays faithful to the present. Left unmonitored, it builds a cinema in the back of the mind and screens worst-case sequels on repeat—conversations that go sideways, mistakes that snowball, futures that have not happened and may never happen. By the time the real event arrives, you are already depleted.\n\nSeneca's remedy is neither toxic positivity nor denial. It is daylight. Name the fear plainly, strip away the dramatic adjectives, and ask what evidence actually supports it. Most of the time, the threat shrinks the moment you force it to wear exact numbers and dates instead of fog.\n\nThere is also a quieter trap: mistaking worry for preparation. Replaying a scenario in your head feels like working on it, yet it leaves you more hesitant when the moment comes. Real preparation is concrete—one checklist, one clarifying question, one contingency—and once it is done, you close the tab.\n\nNotice where your imagination is charging interest on a debt that has not come due, and bring your attention back to the room you are actually sitting in.\n\nNotice how the theme here—Choose Your Company — Practising Patience—intersects with rehearsing fear costs twice. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Replace vague dread with one concrete check: what is true right now, and what is the smallest useful step?", "exercise": "Write down the worst realistic outcome of your current worry, then one practical way you would respond if it occurred.", "e": "Practice yourself, for heaven’s sake, in little things; and thence proceed to greater.", "es": "Epictetus — Discourses, 1.18"}, {"q": "What we do now echoes in eternity.", "a": "Marcus Aurelius", "w": "Meditations, Book 4", "lt": "Small Decisions Add Up — Clear Boundaries", "l": "Today's line from Marcus Aurelius (Meditations, Book 4) frames a practical test: “What we do now echoes in eternity.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nIt is easy to feel wise when the calendar is clear, the coffee is hot, and everyone agrees with you. Philosophy only earns its keep when you are tired, interrupted, or under-credited. That is why the Stoics treated setbacks as training equipment rather than interruptions to real life.\n\nWhen a plan stalls, the instinct is to treat the delay as an insult. Yet the obstacle itself is neutral material. A slower afternoon exposes whether your priorities are real or merely performative; a sharp exchange tests whether you value being right over being fair.\n\nOver months and years, the people we trust most are rarely the ones with the loudest theories. They are the ones whose standards stay recognizable when the stakes are modest and nobody is clapping.\n\nLet today's friction be diagnostic rather than theatrical. Instead of asking why this is happening to me, ask what habit it is revealing.\n\nNotice how the theme here—Small Decisions Add Up — Clear Boundaries—intersects with character only shows up in friction. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Measure your discipline by how you behave during delays and minor slights, not during ideal conditions.", "exercise": "Choose one minor inconvenience today and practice answering it with one fewer word of complaint.", "e": "He who is brave is free.", "es": "Seneca — Letters from a Stoic, Letter LI"}, {"q": "If you want to improve, be content to be thought foolish and stupid.", "a": "Epictetus", "w": "Enchiridion, 13", "lt": "Beginner’s Mind — Resilient Optimism", "l": "Today's line from Epictetus (Enchiridion, 13) frames a practical test: “If you want to improve, be content to be thought foolish and stupid.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nModern life is engineered to keep the finish line moving. The moment a goal is met or a purchase arrives, adaptation quietly lowers the novelty and points at the next upgrade. If your contentment depends on closing that gap permanently, you are signing up for an endless treadmill.\n\nStoic sufficiency is not a vow of misery; it is a refusal to let appetite dictate your worth. Knowing what 'enough' looks like in money, attention, status, and approval gives you back bargaining power over your own time.\n\nNotice how often comparison enters through the back door—checking timelines, salaries, or milestones and turning a perfectly good day into a deficit. Gratitude works not as a greeting-card cliché, but as a counterweight to selective memory.\n\nTake stock of what already holds steady in your life today before reaching for another distraction to fill the margins.\n\nNotice how the theme here—Beginner’s Mind — Resilient Optimism—intersects with the quiet cost of wanting more. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Audit your cravings before you chase them; subtraction often buys more peace than acquisition.", "exercise": "Name one thing you already have today that you would have worked hard to earn five years ago.", "e": "It is not that we have a short time to live, but that we waste a lot of it. Life is long enough, and a sufficiently generous amount has been given to us for the highest achievements if it were all well invested.", "es": "Seneca — On the Shortness of Life, 1"}, {"q": "True happiness is to enjoy the present, without anxious dependence upon the future.", "a": "Seneca", "w": "On the Happy Life", "lt": "Be Where Your Feet Are — Simple Gratitude", "l": "Today's line from Seneca (On the Happy Life) frames a practical test: “True happiness is to enjoy the present, without anxious dependence upon the future.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nWe overestimate what can be forced in an afternoon and underestimate what compounds when left intact. Relationships, craft, health, and trust all operate on biological timelines—you can water and protect the soil, but you cannot bully a seed into fruiting ahead of season.\n\nImpatience usually disguises itself as urgency. We rush a reply, skip a step, or abandon a routine early because visible proof hasn't arrived yet. Then we start over somewhere else and reset the clock again.\n\nEpictetus liked comparing growth to ripening fruit: demanding instant results only produces something bitter or bruised. Staying faithful to small, repeatable inputs is less dramatic than reinvention, and far more durable.\n\nProtect the unglamorous middle of the work today instead of trading long-term traction for a quick hit of motion.\n\nNotice how the theme here—Be Where Your Feet Are — Simple Gratitude—intersects with timing, patience, and compounding. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Keep the routine small enough to survive a bad day, and patient enough to compound over a year.", "exercise": "Identify one habit you tend to abandon when results look slow, and do a minimal version of it today.", "e": "Set aside a certain number of days, during which you shall be content with the scantiest and cheapest fare.", "es": "Seneca — Letters from a Stoic, Letter XVIII"}, {"q": "The soul becomes dyed with the colour of its thoughts.", "a": "Marcus Aurelius", "w": "Meditations, Book 5", "lt": "Guard Your Inputs — Character Check", "l": "Today's line from Marcus Aurelius (Meditations, Book 5) frames a practical test: “The soul becomes dyed with the colour of its thoughts.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost regrets in speech come from speed rather than malice. We answer before the thought has cooled, defend a fragile ego, or pass along a judgment we wouldn't want pinned to our own name. Once a sentence leaves the room, no amount of editing retrieves the exact shape it took.\n\nStoic restraint is not silence out of fear; it is editing in real time. Listening fully forces you to separate what someone actually said from the story your defensiveness wants to hear.\n\nWhen someone treats you unfairly, mirroring their heat rarely persuades them—it usually just hands them control over your evening. Calm precision is harder in the moment and far cleaner afterward.\n\nAim for speech that is true, necessary, and proportionate to the actual problem in front of you.\n\nNotice how the theme here—Guard Your Inputs — Character Check—intersects with words, restraint, and self-respect. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Pause for one extra breath before replying when you feel defensive, and let clarity lead.", "exercise": "In one conversation today, ask a clarifying question before offering your counter-point.", "e": "A person who is always thinking about what others say will never have peace of mind.", "es": "Epictetus — Discourses"}, {"q": "No person has the power to have everything they want, but it is in their power not to want what they don’t have.", "a": "Seneca", "w": "Letters from a Stoic, Letter CXXIII", "lt": "Simplify Your Desires — Less Noise", "l": "Today's line from Seneca (Letters from a Stoic, Letter CXXIII) frames a practical test: “No person has the power to have everything they want, but it is in their power not to want what they don’t have.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost days do not unravel because of a single catastrophe; they unravel because we spend the morning arguing with facts that have already arrived. A train is delayed, a message lands with the wrong tone, a colleague reverses a decision, or a headline stirs up a familiar dread. None of those things ask for our permission before showing up, yet we routinely behave as if our outrage is a veto.\n\nThe Stoics did not ask you to become numb or indifferent to the people around you. What they insisted on is a cleaner accounting system. Separate what is genuinely up to you—your judgment, your tone, your preparation, your honesty, your willingness to try again—from everything that depends on weather, timing, markets, or other people's free will.\n\nWhen you mix those two columns together, two bad things happen at once. First, you exhaust yourself trying to wrestle outcomes you cannot steer. Second, you neglect the one place where real leverage lives: the next sentence you write, the boundary you hold, or the calm you bring into a tense room.\n\nTreat every frustration today as a sorting drill. Ask what part of this situation still exists if you remove my opinion of it, and what single move remains inside my hands right now.\n\nNotice how the theme here—Simplify Your Desires — Less Noise—intersects with why control is the only honest metric. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Put your energy into the next controllable action, and drop the internal commentary about the rest.", "exercise": "Pick one open loop today and write down the exact line between what you can influence and what you are handing back to chance.", "e": "Keep yourself simple, good, pure, serious, free from affectation, a friend of justice, kind, affectionate, strenuous in all proper acts.", "es": "Marcus Aurelius — Meditations, 6.30"}, {"q": "Wealth consists not in having great possessions, but in having few wants.", "a": "Epictetus", "w": "Fragment", "lt": "Travel Light — Practical Courage", "l": "Today's line from Epictetus (Fragment) frames a practical test: “Wealth consists not in having great possessions, but in having few wants.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nAnxiety rarely stays faithful to the present. Left unmonitored, it builds a cinema in the back of the mind and screens worst-case sequels on repeat—conversations that go sideways, mistakes that snowball, futures that have not happened and may never happen. By the time the real event arrives, you are already depleted.\n\nSeneca's remedy is neither toxic positivity nor denial. It is daylight. Name the fear plainly, strip away the dramatic adjectives, and ask what evidence actually supports it. Most of the time, the threat shrinks the moment you force it to wear exact numbers and dates instead of fog.\n\nThere is also a quieter trap: mistaking worry for preparation. Replaying a scenario in your head feels like working on it, yet it leaves you more hesitant when the moment comes. Real preparation is concrete—one checklist, one clarifying question, one contingency—and once it is done, you close the tab.\n\nNotice where your imagination is charging interest on a debt that has not come due, and bring your attention back to the room you are actually sitting in.\n\nNotice how the theme here—Travel Light — Practical Courage—intersects with rehearsing fear costs twice. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Replace vague dread with one concrete check: what is true right now, and what is the smallest useful step?", "exercise": "Write down the worst realistic outcome of your current worry, then one practical way you would respond if it occurred.", "e": "At dawn, when you have trouble getting out of bed, tell yourself: ‘I have to go to work—as a human being.’", "es": "Marcus Aurelius — Meditations, 5.1"}, {"q": "Receive without pride, let go without attachment.", "a": "Marcus Aurelius", "w": "Meditations, Book 8", "lt": "Open Hands — Morning Focus", "l": "Today's line from Marcus Aurelius (Meditations, Book 8) frames a practical test: “Receive without pride, let go without attachment.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nIt is easy to feel wise when the calendar is clear, the coffee is hot, and everyone agrees with you. Philosophy only earns its keep when you are tired, interrupted, or under-credited. That is why the Stoics treated setbacks as training equipment rather than interruptions to real life.\n\nWhen a plan stalls, the instinct is to treat the delay as an insult. Yet the obstacle itself is neutral material. A slower afternoon exposes whether your priorities are real or merely performative; a sharp exchange tests whether you value being right over being fair.\n\nOver months and years, the people we trust most are rarely the ones with the loudest theories. They are the ones whose standards stay recognizable when the stakes are modest and nobody is clapping.\n\nLet today's friction be diagnostic rather than theatrical. Instead of asking why this is happening to me, ask what habit it is revealing.\n\nNotice how the theme here—Open Hands — Morning Focus—intersects with character only shows up in friction. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Measure your discipline by how you behave during delays and minor slights, not during ideal conditions.", "exercise": "Choose one minor inconvenience today and practice answering it with one fewer word of complaint.", "e": "Look back over the past, with its changing empires that rose and fell, and you can foresee the future, too.", "es": "Marcus Aurelius — Meditations, 7.49"}, {"q": "Sometimes even to live is an act of courage.", "a": "Seneca", "w": "Letters from a Stoic, Letter LXXVIII", "lt": "Quiet Courage — Midday Reset", "l": "Today's line from Seneca (Letters from a Stoic, Letter LXXVIII) frames a practical test: “Sometimes even to live is an act of courage.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nModern life is engineered to keep the finish line moving. The moment a goal is met or a purchase arrives, adaptation quietly lowers the novelty and points at the next upgrade. If your contentment depends on closing that gap permanently, you are signing up for an endless treadmill.\n\nStoic sufficiency is not a vow of misery; it is a refusal to let appetite dictate your worth. Knowing what 'enough' looks like in money, attention, status, and approval gives you back bargaining power over your own time.\n\nNotice how often comparison enters through the back door—checking timelines, salaries, or milestones and turning a perfectly good day into a deficit. Gratitude works not as a greeting-card cliché, but as a counterweight to selective memory.\n\nTake stock of what already holds steady in your life today before reaching for another distraction to fill the margins.\n\nNotice how the theme here—Quiet Courage — Midday Reset—intersects with the quiet cost of wanting more. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Audit your cravings before you chase them; subtraction often buys more peace than acquisition.", "exercise": "Name one thing you already have today that you would have worked hard to earn five years ago.", "e": "To bear trials with a calm mind robs misfortune of its strength and burden.", "es": "Seneca — Hercules Oetaeus"}, {"q": "How much time he gains who does not look to see what his neighbour says or does or thinks.", "a": "Marcus Aurelius", "w": "Meditations, Book 4", "lt": "Stay in Your Own Lane — Steady Perspective", "l": "Today's line from Marcus Aurelius (Meditations, Book 4) frames a practical test: “How much time he gains who does not look to see what his neighbour says or does or thinks.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nWe overestimate what can be forced in an afternoon and underestimate what compounds when left intact. Relationships, craft, health, and trust all operate on biological timelines—you can water and protect the soil, but you cannot bully a seed into fruiting ahead of season.\n\nImpatience usually disguises itself as urgency. We rush a reply, skip a step, or abandon a routine early because visible proof hasn't arrived yet. Then we start over somewhere else and reset the clock again.\n\nEpictetus liked comparing growth to ripening fruit: demanding instant results only produces something bitter or bruised. Staying faithful to small, repeatable inputs is less dramatic than reinvention, and far more durable.\n\nProtect the unglamorous middle of the work today instead of trading long-term traction for a quick hit of motion.\n\nNotice how the theme here—Stay in Your Own Lane — Steady Perspective—intersects with timing, patience, and compounding. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Keep the routine small enough to survive a bad day, and patient enough to compound over a year.", "exercise": "Identify one habit you tend to abandon when results look slow, and do a minimal version of it today.", "e": "Make the best use of what is in your power, and take the rest as it happens.", "es": "Epictetus — Discourses, 1.1"}, {"q": "Men are disturbed not by things, but by the views which they take of them.", "a": "Epictetus", "w": "Enchiridion, 5", "lt": "Examine the Story — Quiet Discipline", "l": "Today's line from Epictetus (Enchiridion, 5) frames a practical test: “Men are disturbed not by things, but by the views which they take of them.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost regrets in speech come from speed rather than malice. We answer before the thought has cooled, defend a fragile ego, or pass along a judgment we wouldn't want pinned to our own name. Once a sentence leaves the room, no amount of editing retrieves the exact shape it took.\n\nStoic restraint is not silence out of fear; it is editing in real time. Listening fully forces you to separate what someone actually said from the story your defensiveness wants to hear.\n\nWhen someone treats you unfairly, mirroring their heat rarely persuades them—it usually just hands them control over your evening. Calm precision is harder in the moment and far cleaner afterward.\n\nAim for speech that is true, necessary, and proportionate to the actual problem in front of you.\n\nNotice how the theme here—Examine the Story — Quiet Discipline—intersects with words, restraint, and self-respect. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Pause for one extra breath before replying when you feel defensive, and let clarity lead.", "exercise": "In one conversation today, ask a clarifying question before offering your counter-point.", "e": "Practice yourself, for heaven’s sake, in little things; and thence proceed to greater.", "es": "Epictetus — Discourses, 1.18"}, {"q": "While we wait for life, life passes.", "a": "Seneca", "w": "Letters from a Stoic, Letter I", "lt": "Stop Waiting for Later — Evening Clarity", "l": "Today's line from Seneca (Letters from a Stoic, Letter I) frames a practical test: “While we wait for life, life passes.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost days do not unravel because of a single catastrophe; they unravel because we spend the morning arguing with facts that have already arrived. A train is delayed, a message lands with the wrong tone, a colleague reverses a decision, or a headline stirs up a familiar dread. None of those things ask for our permission before showing up, yet we routinely behave as if our outrage is a veto.\n\nThe Stoics did not ask you to become numb or indifferent to the people around you. What they insisted on is a cleaner accounting system. Separate what is genuinely up to you—your judgment, your tone, your preparation, your honesty, your willingness to try again—from everything that depends on weather, timing, markets, or other people's free will.\n\nWhen you mix those two columns together, two bad things happen at once. First, you exhaust yourself trying to wrestle outcomes you cannot steer. Second, you neglect the one place where real leverage lives: the next sentence you write, the boundary you hold, or the calm you bring into a tense room.\n\nTreat every frustration today as a sorting drill. Ask what part of this situation still exists if you remove my opinion of it, and what single move remains inside my hands right now.\n\nNotice how the theme here—Stop Waiting for Later — Evening Clarity—intersects with why control is the only honest metric. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Put your energy into the next controllable action, and drop the internal commentary about the rest.", "exercise": "Pick one open loop today and write down the exact line between what you can influence and what you are handing back to chance.", "e": "He who is brave is free.", "es": "Seneca — Letters from a Stoic, Letter LI"}, {"q": "Be tolerant with others and strict with yourself.", "a": "Marcus Aurelius", "w": "Meditations, Book 5", "lt": "High Standards, Warm Heart — Practising Patience", "l": "Today's line from Marcus Aurelius (Meditations, Book 5) frames a practical test: “Be tolerant with others and strict with yourself.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nAnxiety rarely stays faithful to the present. Left unmonitored, it builds a cinema in the back of the mind and screens worst-case sequels on repeat—conversations that go sideways, mistakes that snowball, futures that have not happened and may never happen. By the time the real event arrives, you are already depleted.\n\nSeneca's remedy is neither toxic positivity nor denial. It is daylight. Name the fear plainly, strip away the dramatic adjectives, and ask what evidence actually supports it. Most of the time, the threat shrinks the moment you force it to wear exact numbers and dates instead of fog.\n\nThere is also a quieter trap: mistaking worry for preparation. Replaying a scenario in your head feels like working on it, yet it leaves you more hesitant when the moment comes. Real preparation is concrete—one checklist, one clarifying question, one contingency—and once it is done, you close the tab.\n\nNotice where your imagination is charging interest on a debt that has not come due, and bring your attention back to the room you are actually sitting in.\n\nNotice how the theme here—High Standards, Warm Heart — Practising Patience—intersects with rehearsing fear costs twice. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Replace vague dread with one concrete check: what is true right now, and what is the smallest useful step?", "exercise": "Write down the worst realistic outcome of your current worry, then one practical way you would respond if it occurred.", "e": "It is not that we have a short time to live, but that we waste a lot of it. Life is long enough, and a sufficiently generous amount has been given to us for the highest achievements if it were all well invested.", "es": "Seneca — On the Shortness of Life, 1"}, {"q": "Only the educated are free.", "a": "Epictetus", "w": "Discourses, Book 2", "lt": "Keep Learning — Clear Boundaries", "l": "Today's line from Epictetus (Discourses, Book 2) frames a practical test: “Only the educated are free.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nIt is easy to feel wise when the calendar is clear, the coffee is hot, and everyone agrees with you. Philosophy only earns its keep when you are tired, interrupted, or under-credited. That is why the Stoics treated setbacks as training equipment rather than interruptions to real life.\n\nWhen a plan stalls, the instinct is to treat the delay as an insult. Yet the obstacle itself is neutral material. A slower afternoon exposes whether your priorities are real or merely performative; a sharp exchange tests whether you value being right over being fair.\n\nOver months and years, the people we trust most are rarely the ones with the loudest theories. They are the ones whose standards stay recognizable when the stakes are modest and nobody is clapping.\n\nLet today's friction be diagnostic rather than theatrical. Instead of asking why this is happening to me, ask what habit it is revealing.\n\nNotice how the theme here—Keep Learning — Clear Boundaries—intersects with character only shows up in friction. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Measure your discipline by how you behave during delays and minor slights, not during ideal conditions.", "exercise": "Choose one minor inconvenience today and practice answering it with one fewer word of complaint.", "e": "Set aside a certain number of days, during which you shall be content with the scantiest and cheapest fare.", "es": "Seneca — Letters from a Stoic, Letter XVIII"}, {"q": "As is a tale, so is life: not how long it is, but how good it is, is what matters.", "a": "Seneca", "w": "Letters from a Stoic, Letter LXXVII", "lt": "Quality Over Length — Resilient Optimism", "l": "Today's line from Seneca (Letters from a Stoic, Letter LXXVII) frames a practical test: “As is a tale, so is life: not how long it is, but how good it is, is what matters.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nModern life is engineered to keep the finish line moving. The moment a goal is met or a purchase arrives, adaptation quietly lowers the novelty and points at the next upgrade. If your contentment depends on closing that gap permanently, you are signing up for an endless treadmill.\n\nStoic sufficiency is not a vow of misery; it is a refusal to let appetite dictate your worth. Knowing what 'enough' looks like in money, attention, status, and approval gives you back bargaining power over your own time.\n\nNotice how often comparison enters through the back door—checking timelines, salaries, or milestones and turning a perfectly good day into a deficit. Gratitude works not as a greeting-card cliché, but as a counterweight to selective memory.\n\nTake stock of what already holds steady in your life today before reaching for another distraction to fill the margins.\n\nNotice how the theme here—Quality Over Length — Resilient Optimism—intersects with the quiet cost of wanting more. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Audit your cravings before you chase them; subtraction often buys more peace than acquisition.", "exercise": "Name one thing you already have today that you would have worked hard to earn five years ago.", "e": "A person who is always thinking about what others say will never have peace of mind.", "es": "Epictetus — Discourses"}, {"q": "Look well into thyself; there is a source of strength which will always spring up if thou wilt always look.", "a": "Marcus Aurelius", "w": "Meditations, Book 7", "lt": "Steady Centre — Simple Gratitude", "l": "Today's line from Marcus Aurelius (Meditations, Book 7) frames a practical test: “Look well into thyself; there is a source of strength which will always spring up if thou wilt always look.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nWe overestimate what can be forced in an afternoon and underestimate what compounds when left intact. Relationships, craft, health, and trust all operate on biological timelines—you can water and protect the soil, but you cannot bully a seed into fruiting ahead of season.\n\nImpatience usually disguises itself as urgency. We rush a reply, skip a step, or abandon a routine early because visible proof hasn't arrived yet. Then we start over somewhere else and reset the clock again.\n\nEpictetus liked comparing growth to ripening fruit: demanding instant results only produces something bitter or bruised. Staying faithful to small, repeatable inputs is less dramatic than reinvention, and far more durable.\n\nProtect the unglamorous middle of the work today instead of trading long-term traction for a quick hit of motion.\n\nNotice how the theme here—Steady Centre — Simple Gratitude—intersects with timing, patience, and compounding. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Keep the routine small enough to survive a bad day, and patient enough to compound over a year.", "exercise": "Identify one habit you tend to abandon when results look slow, and do a minimal version of it today.", "e": "Keep yourself simple, good, pure, serious, free from affectation, a friend of justice, kind, affectionate, strenuous in all proper acts.", "es": "Marcus Aurelius — Meditations, 6.30"}, {"q": "Caretake this moment. Immerse yourself in its particulars.", "a": "Epictetus", "w": "Discourses", "lt": "One Task at a Time — Character Check", "l": "Today's line from Epictetus (Discourses) frames a practical test: “Caretake this moment. Immerse yourself in its particulars.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost regrets in speech come from speed rather than malice. We answer before the thought has cooled, defend a fragile ego, or pass along a judgment we wouldn't want pinned to our own name. Once a sentence leaves the room, no amount of editing retrieves the exact shape it took.\n\nStoic restraint is not silence out of fear; it is editing in real time. Listening fully forces you to separate what someone actually said from the story your defensiveness wants to hear.\n\nWhen someone treats you unfairly, mirroring their heat rarely persuades them—it usually just hands them control over your evening. Calm precision is harder in the moment and far cleaner afterward.\n\nAim for speech that is true, necessary, and proportionate to the actual problem in front of you.\n\nNotice how the theme here—One Task at a Time — Character Check—intersects with words, restraint, and self-respect. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Pause for one extra breath before replying when you feel defensive, and let clarity lead.", "exercise": "In one conversation today, ask a clarifying question before offering your counter-point.", "e": "At dawn, when you have trouble getting out of bed, tell yourself: ‘I have to go to work—as a human being.’", "es": "Marcus Aurelius — Meditations, 5.1"}, {"q": "He suffers more than necessary, who suffers before it is necessary.", "a": "Seneca", "w": "Letters from a Stoic, Letter XCVIII", "lt": "Don’t Pre-Pay Pain — Less Noise", "l": "Today's line from Seneca (Letters from a Stoic, Letter XCVIII) frames a practical test: “He suffers more than necessary, who suffers before it is necessary.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost days do not unravel because of a single catastrophe; they unravel because we spend the morning arguing with facts that have already arrived. A train is delayed, a message lands with the wrong tone, a colleague reverses a decision, or a headline stirs up a familiar dread. None of those things ask for our permission before showing up, yet we routinely behave as if our outrage is a veto.\n\nThe Stoics did not ask you to become numb or indifferent to the people around you. What they insisted on is a cleaner accounting system. Separate what is genuinely up to you—your judgment, your tone, your preparation, your honesty, your willingness to try again—from everything that depends on weather, timing, markets, or other people's free will.\n\nWhen you mix those two columns together, two bad things happen at once. First, you exhaust yourself trying to wrestle outcomes you cannot steer. Second, you neglect the one place where real leverage lives: the next sentence you write, the boundary you hold, or the calm you bring into a tense room.\n\nTreat every frustration today as a sorting drill. Ask what part of this situation still exists if you remove my opinion of it, and what single move remains inside my hands right now.\n\nNotice how the theme here—Don’t Pre-Pay Pain — Less Noise—intersects with why control is the only honest metric. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Put your energy into the next controllable action, and drop the internal commentary about the rest.", "exercise": "Pick one open loop today and write down the exact line between what you can influence and what you are handing back to chance.", "e": "Look back over the past, with its changing empires that rose and fell, and you can foresee the future, too.", "es": "Marcus Aurelius — Meditations, 7.49"}, {"q": "The universe is change; our life is what our thoughts make it.", "a": "Marcus Aurelius", "w": "Meditations, Book 4", "lt": "Expect Change — Practical Courage", "l": "Today's line from Marcus Aurelius (Meditations, Book 4) frames a practical test: “The universe is change; our life is what our thoughts make it.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nAnxiety rarely stays faithful to the present. Left unmonitored, it builds a cinema in the back of the mind and screens worst-case sequels on repeat—conversations that go sideways, mistakes that snowball, futures that have not happened and may never happen. By the time the real event arrives, you are already depleted.\n\nSeneca's remedy is neither toxic positivity nor denial. It is daylight. Name the fear plainly, strip away the dramatic adjectives, and ask what evidence actually supports it. Most of the time, the threat shrinks the moment you force it to wear exact numbers and dates instead of fog.\n\nThere is also a quieter trap: mistaking worry for preparation. Replaying a scenario in your head feels like working on it, yet it leaves you more hesitant when the moment comes. Real preparation is concrete—one checklist, one clarifying question, one contingency—and once it is done, you close the tab.\n\nNotice where your imagination is charging interest on a debt that has not come due, and bring your attention back to the room you are actually sitting in.\n\nNotice how the theme here—Expect Change — Practical Courage—intersects with rehearsing fear costs twice. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Replace vague dread with one concrete check: what is true right now, and what is the smallest useful step?", "exercise": "Write down the worst realistic outcome of your current worry, then one practical way you would respond if it occurred.", "e": "To bear trials with a calm mind robs misfortune of its strength and burden.", "es": "Seneca — Hercules Oetaeus"}, {"q": "It is impossible for a man to learn what he thinks he already knows.", "a": "Epictetus", "w": "Discourses, Book 2", "lt": "Stay Teachable — Morning Focus", "l": "Today's line from Epictetus (Discourses, Book 2) frames a practical test: “It is impossible for a man to learn what he thinks he already knows.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nIt is easy to feel wise when the calendar is clear, the coffee is hot, and everyone agrees with you. Philosophy only earns its keep when you are tired, interrupted, or under-credited. That is why the Stoics treated setbacks as training equipment rather than interruptions to real life.\n\nWhen a plan stalls, the instinct is to treat the delay as an insult. Yet the obstacle itself is neutral material. A slower afternoon exposes whether your priorities are real or merely performative; a sharp exchange tests whether you value being right over being fair.\n\nOver months and years, the people we trust most are rarely the ones with the loudest theories. They are the ones whose standards stay recognizable when the stakes are modest and nobody is clapping.\n\nLet today's friction be diagnostic rather than theatrical. Instead of asking why this is happening to me, ask what habit it is revealing.\n\nNotice how the theme here—Stay Teachable — Morning Focus—intersects with character only shows up in friction. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Measure your discipline by how you behave during delays and minor slights, not during ideal conditions.", "exercise": "Choose one minor inconvenience today and practice answering it with one fewer word of complaint.", "e": "Make the best use of what is in your power, and take the rest as it happens.", "es": "Epictetus — Discourses, 1.1"}, {"q": "A gem cannot be polished without friction, nor a man perfected without trials.", "a": "Seneca", "w": "Attributed", "lt": "Respect the Process — Midday Reset", "l": "Today's line from Seneca (Attributed) frames a practical test: “A gem cannot be polished without friction, nor a man perfected without trials.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nModern life is engineered to keep the finish line moving. The moment a goal is met or a purchase arrives, adaptation quietly lowers the novelty and points at the next upgrade. If your contentment depends on closing that gap permanently, you are signing up for an endless treadmill.\n\nStoic sufficiency is not a vow of misery; it is a refusal to let appetite dictate your worth. Knowing what 'enough' looks like in money, attention, status, and approval gives you back bargaining power over your own time.\n\nNotice how often comparison enters through the back door—checking timelines, salaries, or milestones and turning a perfectly good day into a deficit. Gratitude works not as a greeting-card cliché, but as a counterweight to selective memory.\n\nTake stock of what already holds steady in your life today before reaching for another distraction to fill the margins.\n\nNotice how the theme here—Respect the Process — Midday Reset—intersects with the quiet cost of wanting more. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Audit your cravings before you chase them; subtraction often buys more peace than acquisition.", "exercise": "Name one thing you already have today that you would have worked hard to earn five years ago.", "e": "Practice yourself, for heaven’s sake, in little things; and thence proceed to greater.", "es": "Epictetus — Discourses, 1.18"}, {"q": "Reject your sense of injury and the injury itself disappears.", "a": "Marcus Aurelius", "w": "Meditations, Book 4", "lt": "Release the Grudge — Steady Perspective", "l": "Today's line from Marcus Aurelius (Meditations, Book 4) frames a practical test: “Reject your sense of injury and the injury itself disappears.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nWe overestimate what can be forced in an afternoon and underestimate what compounds when left intact. Relationships, craft, health, and trust all operate on biological timelines—you can water and protect the soil, but you cannot bully a seed into fruiting ahead of season.\n\nImpatience usually disguises itself as urgency. We rush a reply, skip a step, or abandon a routine early because visible proof hasn't arrived yet. Then we start over somewhere else and reset the clock again.\n\nEpictetus liked comparing growth to ripening fruit: demanding instant results only produces something bitter or bruised. Staying faithful to small, repeatable inputs is less dramatic than reinvention, and far more durable.\n\nProtect the unglamorous middle of the work today instead of trading long-term traction for a quick hit of motion.\n\nNotice how the theme here—Release the Grudge — Steady Perspective—intersects with timing, patience, and compounding. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Keep the routine small enough to survive a bad day, and patient enough to compound over a year.", "exercise": "Identify one habit you tend to abandon when results look slow, and do a minimal version of it today.", "e": "He who is brave is free.", "es": "Seneca — Letters from a Stoic, Letter LI"}, {"q": "Circumstances don’t make the man, they only reveal him to himself.", "a": "Epictetus", "w": "Discourses, Book 1", "lt": "Pressure Reveals Habits — Quiet Discipline", "l": "Today's line from Epictetus (Discourses, Book 1) frames a practical test: “Circumstances don’t make the man, they only reveal him to himself.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost regrets in speech come from speed rather than malice. We answer before the thought has cooled, defend a fragile ego, or pass along a judgment we wouldn't want pinned to our own name. Once a sentence leaves the room, no amount of editing retrieves the exact shape it took.\n\nStoic restraint is not silence out of fear; it is editing in real time. Listening fully forces you to separate what someone actually said from the story your defensiveness wants to hear.\n\nWhen someone treats you unfairly, mirroring their heat rarely persuades them—it usually just hands them control over your evening. Calm precision is harder in the moment and far cleaner afterward.\n\nAim for speech that is true, necessary, and proportionate to the actual problem in front of you.\n\nNotice how the theme here—Pressure Reveals Habits — Quiet Discipline—intersects with words, restraint, and self-respect. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Pause for one extra breath before replying when you feel defensive, and let clarity lead.", "exercise": "In one conversation today, ask a clarifying question before offering your counter-point.", "e": "It is not that we have a short time to live, but that we waste a lot of it. Life is long enough, and a sufficiently generous amount has been given to us for the highest achievements if it were all well invested.", "es": "Seneca — On the Shortness of Life, 1"}, {"q": "Hang on to your youthful enthusiasms—you’ll be able to use them better when you’re older.", "a": "Seneca", "w": "Letters from a Stoic", "lt": "Keep Curiosity Alive — Evening Clarity", "l": "Today's line from Seneca (Letters from a Stoic) frames a practical test: “Hang on to your youthful enthusiasms—you’ll be able to use them better when you’re older.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nMost days do not unravel because of a single catastrophe; they unravel because we spend the morning arguing with facts that have already arrived. A train is delayed, a message lands with the wrong tone, a colleague reverses a decision, or a headline stirs up a familiar dread. None of those things ask for our permission before showing up, yet we routinely behave as if our outrage is a veto.\n\nThe Stoics did not ask you to become numb or indifferent to the people around you. What they insisted on is a cleaner accounting system. Separate what is genuinely up to you—your judgment, your tone, your preparation, your honesty, your willingness to try again—from everything that depends on weather, timing, markets, or other people's free will.\n\nWhen you mix those two columns together, two bad things happen at once. First, you exhaust yourself trying to wrestle outcomes you cannot steer. Second, you neglect the one place where real leverage lives: the next sentence you write, the boundary you hold, or the calm you bring into a tense room.\n\nTreat every frustration today as a sorting drill. Ask what part of this situation still exists if you remove my opinion of it, and what single move remains inside my hands right now.\n\nNotice how the theme here—Keep Curiosity Alive — Evening Clarity—intersects with why control is the only honest metric. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Put your energy into the next controllable action, and drop the internal commentary about the rest.", "exercise": "Pick one open loop today and write down the exact line between what you can influence and what you are handing back to chance.", "e": "Set aside a certain number of days, during which you shall be content with the scantiest and cheapest fare.", "es": "Seneca — Letters from a Stoic, Letter XVIII"}, {"q": "Nowhere can man find a quieter or more untroubled retreat than in his own soul.", "a": "Marcus Aurelius", "w": "Meditations, Book 4", "lt": "Internal Quiet — Practising Patience", "l": "Today's line from Marcus Aurelius (Meditations, Book 4) frames a practical test: “Nowhere can man find a quieter or more untroubled retreat than in his own soul.” Read literally, it sounds simple; lived out across a full day of messages, deadlines, and shifting moods, it asks for steady attention.\n\nAnxiety rarely stays faithful to the present. Left unmonitored, it builds a cinema in the back of the mind and screens worst-case sequels on repeat—conversations that go sideways, mistakes that snowball, futures that have not happened and may never happen. By the time the real event arrives, you are already depleted.\n\nSeneca's remedy is neither toxic positivity nor denial. It is daylight. Name the fear plainly, strip away the dramatic adjectives, and ask what evidence actually supports it. Most of the time, the threat shrinks the moment you force it to wear exact numbers and dates instead of fog.\n\nThere is also a quieter trap: mistaking worry for preparation. Replaying a scenario in your head feels like working on it, yet it leaves you more hesitant when the moment comes. Real preparation is concrete—one checklist, one clarifying question, one contingency—and once it is done, you close the tab.\n\nNotice where your imagination is charging interest on a debt that has not come due, and bring your attention back to the room you are actually sitting in.\n\nNotice how the theme here—Internal Quiet — Practising Patience—intersects with rehearsing fear costs twice. When pressure rises, people usually reach for one of two crutches: over-explaining their intentions or outsourcing their peace to someone else's reaction. A calmer third option is to state the facts, do the next honest piece of work, and accept the outcome without turning it into a referendum on your worth.", "takeaway": "Replace vague dread with one concrete check: what is true right now, and what is the smallest useful step?", "exercise": "Write down the worst realistic outcome of your current worry, then one practical way you would respond if it occurred.", "e": "A person who is always thinking about what others say will never have peace of mind.", "es": "Epictetus — Discourses"}];

function stoicDayIndex(){
  var now=new Date();
  var start=Date.UTC(now.getUTCFullYear(),0,0);
  var today=Date.UTC(now.getUTCFullYear(),now.getUTCMonth(),now.getUTCDate());
  var dayOfYear=Math.floor((today-start)/DAY_MS);
  var n=STOIC_DATA.length;
  return ((dayOfYear-1+STOIC_OFFSET)%n+n)%n;
}
var V={
summary:function(){
  var now=Date.now();
  function topCards(list,fbList,n){
    var src=(Array.isArray(list)&&list.length)?list:(fbList||[]);
    var recent=src.filter(function(a){return isWithin24h(a,now)});
    var pool=recent.length?recent:src;
    var h=pool.slice(0,n).map(card).join('');
    return h||'<div class="empty">No top stories loaded yet. They load when the page opens.</div>';
  }
  var cats=[
    ['UK','uk',uk],
    ['Northern Ireland','ni',ni],
    ['Ukraine','ukr',ukr],
    ['USA','usa',usa]
  ];
  var fallbackAll=(function(){
    var out=[],seen={};
    [world,uk,ni,ukr,usa].forEach(function(arr){
      var top=ordered(arr,true)[0];
      if(top&&!seen[top.u]){seen[top.u]=1;out.push(top);}
    });
    return out;
  })();
  var h='<h2>Top Stories</h2><p class="note">Biggest and most-read stories across your categories over the last 24 hours.</p>'+topCards(TOP_24H.all,fallbackAll,6);
  cats.forEach(function(c){
    h+='<h2>'+esc(c[0])+'</h2>'+topCards(TOP_24H[c[1]],ordered(c[2],true),4);
  });
  return h;
},
stoic:function(){
  var idx=stoicDayIndex();
  var d=STOIC_DATA[idx];
  var label=STOIC_OFFSET===0?'Quote '+(idx+1)+' of '+STOIC_DATA.length+' • Quote of the Day':'Quote '+(idx+1)+' of '+STOIC_DATA.length;
  var paras=String(d.l||'').split(/\n\n+/).filter(Boolean).map(function(p){return '<p>'+esc(p)+'</p>';}).join('');
  return '<div class="stoic-quote-card">'+
    '<p class="stoic-kicker">'+esc(label)+'</p>'+
    '<blockquote class="stoic-quote">“'+esc(d.q)+'”</blockquote>'+
    '<p class="stoic-cite">— '+esc(d.a)+'<span>'+esc(d.w)+'</span></p>'+
    '<div class="stoic-actions">'+
      '<button class="chip" id="stoicPrevBtn" type="button">Previous</button>'+
      '<button class="chip" id="stoicNextBtn" type="button">Another quote</button>'+
      (STOIC_OFFSET!==0?'<button class="chip" id="stoicTodayBtn" type="button">Back to today</button>':'')+
    '</div>'+
  '</div>'+
  '<div class="stoic-panel">'+
    '<h3>Daily Lesson</h3>'+
    '<h4>'+esc(d.lt)+'</h4>'+
    paras+
  '</div>'+
  '<div class="stoic-panel">'+
    '<h3>Key Takeaway &amp; Practice</h3>'+
    '<p><strong>Takeaway:</strong> '+esc(d.takeaway||'')+'</p>'+
    '<div class="stoic-prompt">'+esc(d.exercise||'')+'</div>'+
  '</div>'+
  '<div class="stoic-panel">'+
    '<h3>From the Classics</h3>'+
    '<p class="stoic-excerpt">“'+esc(d.e)+'”</p>'+
    '<p class="stoic-source">'+esc(d.es)+'</p>'+
  '</div>';
},
news:function(){return toolbarHtml('Filter news headlines or outlets…')+'<p class="note">Showing stories published in the last 24 hours.</p><h2>World</h2>'+cards(world,true)+'<h2>UK</h2>'+cards(uk,true)+'<h2>Northern Ireland</h2>'+cards(ni,true)+'<h2>Ukraine</h2>'+cards(ukr,true)+'<h2>USA</h2>'+cards(usa,true)},
sports:function(){
function tvOnly(s){
  s=String(s||'').replace(/^.*?Broadcast on\s+/i,'').trim();
  if(!s)return '';
  var hits=s.match(/(?:Sky Sports Main Event|Sky Sports Premier League|Sky Sports Football|Sky Sports NFL|Sky Sports\+|Sky Sports|TNT Sports \d?|BBC(?: One| Two| iPlayer)?|ITVX|ITV\d?|Amazon Prime|Prime Video|RTÉ\d?|Virgin Media|Channel 4|Channel 5|MUTV|HBO Max|NBC|Peacock|ESPN|ABC|FOX|CBS|NFL Network)/gi);
  if(hits&&hits.length){
    var uniq=[];
    hits.forEach(function(h){var clean=h.replace(/\s+/g,' ').trim();if(uniq.indexOf(clean)<0)uniq.push(clean);});
    return uniq.slice(0,4).join(' / ');
  }
  if(/^(Premier League|NFL|Six Nations|FA Cup|Carabao Cup|EFL Cup|UEFA Champions League|UEFA Europa League)$/i.test(s)||/\d{1,2}:\d{2}|Stadium|Match Centre|Fri |Sat |Sun |Mon |Tue |Wed |Thu /i.test(s))return '';
  return s.slice(0,50);
}
function pn(l,t,x,c){var pill=tvOnly(c);return '<div class="panel"><h4>'+l+'</h4><b>'+t+'</b><p>'+x+'</p>'+(pill?'<span class="chan">'+esc(pill)+'</span>':'')+'</div>'}
function blk(h,k,l,n,ar){var P=PANELS[k]||{},live={mu:1,lions:1,rugby:1}[k];return '<h2>'+h+'</h2>'+(live?'<div class="pair">'+(P.last?pn('Last result',esc(P.last.t),esc(P.last.x),''):l)+(P.next?pn('Next',esc(P.next.t),esc(P.next.x),P.next.c):n)+'</div><h3>Reading</h3>':'')+cards(R[k]||ar,false)}
return blk("Man United","mu",
pn("Last result","Man United 3–1 Coventry City","Sat 5 Dec at Old Trafford. Pochettino’s first win in charge and United’s first league win since August, after protesters blocked the team bus and delayed kick-off by 95 minutes. Cunha scored twice and Fernandes once. Before that, a 2–1 loss at Newcastle on Wed 2 Dec."),
pn("Next","Crystal Palace v Man United","Sun 13 Dec, 7:00pm GMT, Selhurst Park","TNT Sports 1 and HBO Max"),
[A("Man United and Pochettino’s to-do list based on what’s gone wrong","ESPN","Nov 2026","https://www.espn.com/soccer/story/_/id/50462231/mauricio-pochettino-manchester-united-transfer-usmnt","A stats-led diagnosis. Opponents get the best shots against United, the finishing has been poor outside Fernandes and Mbeumo, and the team hasn’t settled on what it wants to be."),
A("Pochettino’s Man United: the results are poor, but the manager isn’t the problem","Yahoo Sports","4 Dec","https://sports.yahoo.com/soccer/articles/mauricio-pochettino-manchester-united-results-121006149.html","Argues it is too early to judge him on the opening results, pointing to Leny Yoro’s early red card on his Liverpool debut and wasted chances."),
A("The Athletic’s tactical read on the Newcastle defeat","The Athletic, via YSScores","3 Dec","https://www.ysscores.com/en/news/14112761/the-athletic-reveals-reasons-for-manchester-uniteds-collapse-against-newcastle","United repeated the same mistakes at the start of both halves, with muddled communication in defence and little control in midfield."),
A("Pochettino wants to build bridges with fans after the training-ground protest","Sky Sports","6 Dec","https://skysports.com/football/news/13620580/mauricio-pochettino-expresses-desire-to-build-bridges-between-man-utd-and-fans-after-training-ground-protest","He questioned why the kick-off was rushed after the delay, and linked it to Yoro’s early injury.")])+
blk("Detroit Lions","lions",
pn("Last result","Lions 20–12 Falcons","Sun 6 Dec in Atlanta, taking the Lions to 9–3. Jared Goff threw for 258 yards and a touchdown, and Jahmyr Gibbs scored a rushing touchdown. Before that, a 39–35 loss to the Bears on Thanksgiving."),
pn("Next","Titans at Detroit Lions","Sun 13 Dec, 6:00pm GMT (1pm ET), Ford Field. I couldn’t confirm a UK broadcaster; outside the US, NFL Game Pass is the listed option.","FOX (US)"),
[A("Lions vs Falcons preview and prediction: On Paper","Pride of Detroit","4 Dec","https://www.prideofdetroit.com/detroit-lions-analysis/183420/detroit-lions-vs-atlanta-falcons-preview-prediction-on-paper","The Lions’ run game has been the best in football since Week 7, and Atlanta’s run defence has fallen apart. Predicts 35–21."),
A("Lions vs Falcons preview: 5 key stats","Pride of Detroit","5 Dec","https://www.prideofdetroit.com/detroit-lions-analysis/183812/detroit-lions-vs-atlanta-falcons-preview-5-key-stats","Detroit leads the NFL in both rushing success rate and explosive runs. Atlanta may turn to Andy Dalton if Penix’s back flares up."),
A("Roundtable: Lions Week 13 preview against the Falcons","Lions on SI","6 Dec","https://www.si.com/nfl/lions/onsi/roundtable-lions-week-13-preview-against-falcons-2026","Writers expect a bounce-back after Thanksgiving, note the Lions rarely lose twice in a row under Campbell, and criticise a poor season for one defender."),
A("Who rose and who fell in the loss to Chicago","Lions on SI","Nov 2026","https://www.si.com/nfl/lions/onsi/four-risers-three-fallers-after-lions-loss-to-bears-2026")])+
blk("Irish rugby","rugby",
pn("Last result","Ireland 38–14 Australia","Fri 27 Nov, Twickenham, in the Nations Championship fifth-place play-off. A clean sweep of four autumn wins and 10 wins from 12 Tests in 2026."),
pn("Next","Ireland v England","Fri 5 Feb 2027, 8:10pm GMT, Aviva Stadium, Six Nations opener. UK listings show ITV1 and ITVX, though the UK channel split isn’t final. RTÉ and Virgin Media cover it in Ireland.","ITV1 (UK)"),
[A("Farrell questions the Nations Championship finals model after low crowds","RTÉ","28 Nov","https://www.rte.ie/sport/rugby/2026/1128/1601000-farrell-questions-nations-championship-finals-model/","Around 32,000 watched Ireland’s final game. Farrell was disappointed, and criticised the scheduling and the cost and confusion for travelling fans."),
A("Ireland 38–14 Australia: scratchy, but too strong for the Wallabies","Sky Sports","28 Nov","https://www.skysports.com/rugby-union/news/13616959/nations-championship-ireland-38-14-australia-andy-farrells-scratchy-charges-still-prove-too-strong-for-wallabies-at-twickenham","Tries from Henshaw, Timoney, Baloucoune and two from McNabney. Ireland also took the Raeburn Shield. Includes O’Driscoll’s view on whether they are World Cup contenders."),
A("Ireland v Australia: Farrell feeling positive pressure to end the year with a win","The Irish Times","27 Nov","https://www.irishtimes.com/sport/rugby/2026/11/27/ireland-v-australia-farrell-feeling-positive-pressure-to-end-the-year-with-decisive-win/","A preview on keeping the momentum from the 20–17 win over South Africa and guarding against complacency.")])+
blk("Boxing","box",0,0,
[A("How to watch Fury v Joshua","BoxingScene","5 Dec","https://www.boxingscene.com/articles/how-to-watch-tyson-fury-vs-anthony-joshua","Date, venue, start times and how to watch in the UK."),
A("Fury v Joshua is finally official","Yahoo Sports","Oct 2026","https://sports.yahoo.com/articles/tyson-fury-vs-anthony-joshua-083534062.html","Key facts: Fury is 36-2-1 and Joshua 30-4. The winner takes the WBA super heavyweight title, promoted by The Ring and Zuffa Boxing."),
A("Kabayel retains WBC title after Hysa’s apparent injury spoils the showcase","Yahoo Sports","28 Nov","https://sports.yahoo.com/boxing/live/agit-kabayel-vs-nelson-hysa-live-results-round-by-round-updates-ring-walks-for-todays-wbc-title-fight-120000525.html")])+
blk("UFC","ufc",0,0,
[A("MMA schedule and results 2026","Yahoo Sports","Dec 2026","https://sports.yahoo.com/general/articles/mma-schedule-results-2026-124811156.html","Full card lists and results for every event. I couldn’t find good write-ups for UFC today, so this is the best place to follow it."),
A("UFC Fight Night: Procházka v Stirling","Wikipedia","21 Nov","https://en.wikipedia.org/wiki/UFC_Fight_Night:_Proch%C3%A1zka_vs._Stirling","Event page for the Doha card, where Stirling knocked out Procházka in round 2.")])
},
sport:function(){return toolbarHtml('Filter sports articles or teams…')+'<h2>Football</h2>'+cards(R.fb,false)+'<h2>NFL</h2>'+cards(R.nfl,false)+'<h2>Irish rugby</h2>'+cards(R.rugby,false)+'<h2>Boxing</h2>'+cards(R.box,false)+'<h2>UFC</h2>'+cards(R.ufc,false)},
reddit:function(){
  var list=allSubs();
  var groups=['Gaming','Local & News','Sport','Custom'];
  var modeBar='<div class="toolbar">'+
    '<button class="chip" type="button" data-rmode="day" aria-pressed="'+(REDDIT_MODE==='day'?'true':'false')+'">Top (24h)</button>'+
    '<button class="chip" type="button" data-rmode="week" aria-pressed="'+(REDDIT_MODE==='week'?'true':'false')+'">Top (Week)</button>'+
    '<button class="chip" type="button" data-rmode="hot" aria-pressed="'+(REDDIT_MODE==='hot'?'true':'false')+'">Hot</button>'+
    '<button class="chip" id="prefsChip" type="button" aria-pressed="'+(PREFS.showPrefs?'true':'false')+'">Customize</button>'+
  '</div>';
  var h='<p class="note">Tap any subreddit to open directly in your browser or Reddit app.</p>'+modeBar+prefsHtml();
  groups.forEach(function(g){
    var items=list.filter(function(s){return s.cat===g}).map(function(s){
      return A('r/'+s.sub,'Reddit',subLabel(REDDIT_MODE),subUrl(s.sub,REDDIT_MODE),s.desc);
    });
    if(items.length)h+='<h2>'+esc(g)+'</h2>'+items.map(card).join('');
  });
  return h;
}};
// Restore cached articles if available
var cachedArts=store.get('dash_arts',null);
if(cachedArts&&typeof cachedArts==='object'){
  if(Array.isArray(cachedArts.world)&&cachedArts.world.length)world=cachedArts.world;
  if(Array.isArray(cachedArts.uk)&&cachedArts.uk.length)uk=cachedArts.uk;
  if(Array.isArray(cachedArts.ni)&&cachedArts.ni.length)ni=cachedArts.ni;
  if(Array.isArray(cachedArts.ukr)&&cachedArts.ukr.length)ukr=cachedArts.ukr;
  if(Array.isArray(cachedArts.usa)&&cachedArts.usa.length)usa=cachedArts.usa;
    ['mu','lions','rugby','box','ufc','fb','nfl'].forEach(function(k){
    if(Array.isArray(cachedArts[k])&&cachedArts[k].length)R[k]=cachedArts[k];
  });
}

function persistArts(){
  store.set('dash_arts',{world:world,uk:uk,ni:ni,ukr:ukr,usa:usa,mu:R.mu,lions:R.lions,rugby:R.rugby,box:R.box,ufc:R.ufc,fb:R.fb,nfl:R.nfl});
}

var C={summary:"var(--c-sum)",stoic:"var(--c-stoic)",sports:"var(--c-sport)",sport:"var(--c-sport)",reddit:"var(--c-red)"};
var names={summary:"Summary",stoic:"Daily Stoic",sports:"My Sports",sport:"Sport",reddit:"Reddit"};
var nav=document.getElementById('nav'),view=document.getElementById('view');

function bindViewEvents(){
  var fi=document.getElementById('filterInput');
  if(fi){
    fi.addEventListener('input',function(){
      FILTER_Q=fi.value;
      show(location.hash.slice(1),true);
      var reInput=document.getElementById('filterInput');
      if(reInput){reInput.focus();reInput.setSelectionRange(reInput.value.length,reInput.value.length);}
    });
  }
  var sc=document.getElementById('savedChip');
  if(sc){sc.onclick=function(){ONLY_SAVED=!ONLY_SAVED;show(location.hash.slice(1),true);};}
  var wc=document.getElementById('watchChip');
  if(wc){wc.onclick=function(){ONLY_WATCH=!ONLY_WATCH;show(location.hash.slice(1),true);};}
  var pc=document.getElementById('prefsChip');
  if(pc){pc.onclick=function(){PREFS.showPrefs=!PREFS.showPrefs;persistPrefs();show(location.hash.slice(1),true);};}
  var addKw=document.getElementById('addKwBtn');
  if(addKw){addKw.onclick=function(){
    var inp=document.getElementById('kwInput');
    var v=inp?inp.value.trim():'';
    if(!v)return;
    PREFS.keywords=PREFS.keywords||[];
    if(PREFS.keywords.indexOf(v)<0)PREFS.keywords.push(v);
    persistPrefs();show(location.hash.slice(1),true);
  };}
  var addSub=document.getElementById('addSubBtn');
  if(addSub){addSub.onclick=function(){
    var inp=document.getElementById('subInput');
    var v=inp?inp.value.replace(/^r\//i,'').trim():'';
    if(!v)return;
    PREFS.extraSubs=PREFS.extraSubs||[];
    if(PREFS.extraSubs.indexOf(v)<0)PREFS.extraSubs.push(v);
    persistPrefs();show(location.hash.slice(1),true);
  };}
  Array.prototype.forEach.call(view.querySelectorAll('[data-del-kw]'),function(btn){
    btn.onclick=function(){
      var k=btn.getAttribute('data-del-kw');
      PREFS.keywords=(PREFS.keywords||[]).filter(function(x){return x!==k});
      if(!(PREFS.keywords||[]).length)ONLY_WATCH=false;
      persistPrefs();show(location.hash.slice(1),true);
    };
  });
  Array.prototype.forEach.call(view.querySelectorAll('[data-del-sub]'),function(btn){
    btn.onclick=function(){
      var s=btn.getAttribute('data-del-sub');
      PREFS.extraSubs=(PREFS.extraSubs||[]).filter(function(x){return x!==s});
      persistPrefs();show(location.hash.slice(1),true);
    };
  });
  var cf=document.getElementById('clearFilterBtn');
  if(cf){cf.onclick=function(){FILTER_Q='';ONLY_SAVED=false;ONLY_WATCH=false;show(location.hash.slice(1),true);};}
  Array.prototype.forEach.call(view.querySelectorAll('[data-rmode]'),function(btn){
    btn.onclick=function(){
      REDDIT_MODE=btn.dataset.rmode;
      show(location.hash.slice(1),true);
    };
  });
  var spb=document.getElementById('stoicPrevBtn');
  if(spb){spb.onclick=function(){STOIC_OFFSET--;show('stoic',true);};}
  var snb=document.getElementById('stoicNextBtn');
  if(snb){snb.onclick=function(){STOIC_OFFSET++;show('stoic',true);};}
  var stb=document.getElementById('stoicTodayBtn');
  if(stb){stb.onclick=function(){STOIC_OFFSET=0;show('stoic',true);};}

}
view.addEventListener('click',function(e){
  var b=e.target.closest('button.bm');
  if(!b)return;
  e.preventDefault();
  toggleSave(b.dataset.u,b.dataset.t,b.dataset.s,b.dataset.d);
});
function show(k,keep){
  if(!names[k])k='summary';
  document.documentElement.style.setProperty('--acc',C[k]);
  Array.prototype.forEach.call(nav.children,function(b){b.setAttribute('aria-selected',b.dataset.k===k)});
  view.innerHTML=V[k]();
  bindViewEvents();

  if(!keep)window.scrollTo(0,0);
}
Object.keys(names).forEach(function(k){
  var b=document.createElement('button');
  b.textContent=names[k];b.dataset.k=k;b.setAttribute('role','tab');
  b.onclick=function(){
    if(location.hash.slice(1)!==k){
      try{history.replaceState(null,'','#'+k);}catch(e){location.hash=k;}
    }
    show(k);
  };
  nav.appendChild(b);
});
window.addEventListener('hashchange',function(){show(location.hash.slice(1))});
var SRC={"bbc.co.uk":"BBC News","bbc.com":"BBC News","theguardian.com":"The Guardian","irishnews.com":"The Irish News","belfasttelegraph.co.uk":"Belfast Telegraph","rte.ie":"RTÉ","aljazeera.com":"Al Jazeera","euronews.com":"Euronews","reuters.com":"Reuters","skysports.com":"Sky Sports","espn.com":"ESPN","theathletic.com":"The Athletic","nytimes.com":"The New York Times","4ni.co.uk":"4NI","sluggerotoole.com":"Slugger O’Toole","prideofdetroit.com":"Pride of Detroit","si.com":"Sports Illustrated","sports.yahoo.com":"Yahoo Sports","apnews.com":"AP News","newsletter.co.uk":"News Letter","irishtimes.com":"The Irish Times","independent.co.uk":"The Independent","bloomberg.com":"Bloomberg","aa.com.tr":"Anadolu","newstatesman.com":"New Statesman","boxingscene.com":"BoxingScene","mmafighting.com":"MMA Fighting","mmajunkie.usatoday.com":"MMA Junkie","ufc.com":"UFC","detroitlions.com":"Detroit Lions","irishrugby.ie":"Irish Rugby","kyivpost.com":"Kyiv Post","irishexaminer.com":"Irish Examiner","independent.ie":"Irish Independent","thetimes.com":"The Times","telegraph.co.uk":"The Telegraph","itv.com":"ITV News","news.sky.com":"Sky News","reddit.com":"Reddit"};
var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
function hostOf(u){try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}}
function srcName(h){for(var k in SRC){if(h===k||h.slice(-k.length-1)==='.'+k)return SRC[k]}return h}
var NEWS_OK=["bbc.co.uk","bbc.com","theguardian.com","news.sky.com","reuters.com","economist.com"];
function okHost(h){return NEWS_OK.some(function(k){return h===k||h.slice(-k.length-1)==='.'+k})}
function isArticle(u){var p='';try{p=new URL(u).pathname}catch(e){return false}
return /\/articles\/[a-z0-9]+/i.test(p)||/\/\d{4}\/[a-z]{3}\/\d{2}\//.test(p)||/-\d{4}-\d{2}-\d{2}\/?$/.test(p)||/\/\d{4}\/\d{2}\/\d{2}\//.test(p)||/\/story\//.test(p)}
var STRICT={world:1,uk:1,ni:1,ukr:1,usa:1};
function maxAgeMs(k){return STRICT[k]?DAY_MS:(10*DAY_MS)}
function toArts(p,k){var r=p;if(typeof r==='string'){try{r=JSON.parse(r)}catch(e){return []}}
var l=r&&r.results;if(!Array.isArray(l))return [];var now=Date.now(),seen={},out=[],limit=maxAgeMs(k);
l.forEach(function(x){if(x&&typeof x.url==='string'&&x.url.indexOf('http://')===0)x.url='https://'+x.url.slice(7);if(!x||typeof x.url!=='string'||x.url.indexOf('https://')!==0||!x.title)return;
if(STRICT[k]&&(!okHost(hostOf(x.url))||!isArticle(x.url)))return;
var t=String(x.title).replace(/\s+/g,' ').trim().replace(/(\s+\|\s+[^|]+)+$/,'').replace(/\s+[–—-]\s+(BBC News|Reuters|The Guardian|The Economist|Sky News)$/i,'').trim();
if(!t||seen[x.url]||seen[t])return;var d=x.publish_date?new Date(x.publish_date):null;if(d&&isNaN(d))d=null;
if(STRICT[k]&&!d)return;if(d&&(now-d.getTime()>limit||d.getTime()>now+36e5))return;seen[x.url]=seen[t]=1;
out.push({t:t,s:x.src||srcName(hostOf(x.url)),d:d?d.getDate()+' '+MON[d.getMonth()]:'',u:x.url,x:'',ts:d?d.getTime():0})});
out.sort(function(a,b){return b.ts-a.ts});return out.slice(0,8)}
var SET={world:function(a){world=a},uk:function(a){uk=a},ni:function(a){ni=a},ukr:function(a){ukr=a},usa:function(a){usa=a},mu:function(a){R.mu=a},lions:function(a){R.lions=a},rugby:function(a){R.rugby=a},box:function(a){R.box=a},ufc:function(a){R.ufc=a},fb:function(a){R.fb=a},nfl:function(a){R.nfl=a}};
var FETCH={world:["https://www.bbc.co.uk/news/world","https://www.theguardian.com/world","https://news.sky.com/world"],
uk:["https://www.bbc.co.uk/news/uk","https://www.theguardian.com/politics","https://news.sky.com/uk"],
ni:["https://www.bbc.co.uk/news/northern_ireland","https://www.theguardian.com/uk-news/northernireland"],
ukr:["https://www.bbc.co.uk/news/war-in-ukraine","https://www.theguardian.com/world/ukraine"],
usa:["https://www.bbc.co.uk/news/world/us_and_canada","https://www.theguardian.com/us-news","https://news.sky.com/us"]};
function lbl(ts){var d=new Date(ts);return d.getDate()+' '+MON[d.getMonth()]}
function urlTs(u){var m,ml=['jan','feb','mar','apr','may','jun','jul','aug','sep','oct','nov','dec'];
if((m=/\/(\d{4})\/([a-z]{3})\/(\d{2})\//i.exec(u)))return Date.UTC(+m[1],ml.indexOf(m[2].toLowerCase()),+m[3],12);
if((m=/\/(\d{4})\/(\d{2})\/(\d{2})\//.exec(u)))return Date.UTC(+m[1],+m[2]-1,+m[3],12);
if((m=/-(\d{4})-(\d{2})-(\d{2})\/?$/.exec(u)))return Date.UTC(+m[1],+m[2]-1,+m[3],12);return 0}
function postedTs(seg,ref){var cut=seg.search(/\n\* \[|\n\d+\. \[/);if(cut>=0)seg=seg.slice(0,cut);
var pm=/Posted\s*\n\s*```\s*\n\s*([^\n`]+)/.exec(seg);if(!pm)return 0;
var q=/(\d+)\s*(minutes?|min|hours?|h|days?|d)\b/i.exec(pm[1]);if(!q)return 0;
var n=+q[1],u=q[2].toLowerCase(),ms=/^m/.test(u)?60000:/^h/.test(u)?3600000:DAY_MS;return ref-n*ms}
function parseFetch(p,k){var r=p;if(typeof r==='string'){try{r=JSON.parse(r)}catch(e){return []}}
var l=r&&r.results;if(!Array.isArray(l))return [];var now=Date.now(),by={},strict24=!!STRICT[k];
l.forEach(function(x){if(!x||!x.url)return;var acq=x.acquired_at?Date.parse(x.acquired_at):0;if(acq&&now-acq>3*DAY_MS)return;
var ref=!acq?now:(now-acq<1296e5?now:acq+432e5),txt=(x.excerpts||[]).join('\n'),h=hostOf(x.url),seen={},items=[];
function add(t,u,seg){t=String(t).replace(/\s+/g,' ').trim();if(t.length<15||/^###|published at|Video, \d/.test(t))return;
if(u.indexOf('https://')!==0||!okHost(hostOf(u))||!isArticle(u)||seen[u])return;
var ts=postedTs(seg||'',ref)||urlTs(u);
if(strict24&&(!ts||now-ts>DAY_MS||ts>now+36e5))return;
seen[u]=1;items.push({t:t,s:srcName(hostOf(u)),d:ts?lbl(ts):'',u:u,x:'',ts:ts})}
var m,re=/\[([^\]\n]{15,220})\]\((https:\/\/[^)\s]+)\)/g;while((m=re.exec(txt)))add(m[1],m[2],txt.slice(re.lastIndex,re.lastIndex+500));
var re2=/\[\]\((https:\/\/www\.theguardian\.com\/[^)\s]+)\)\s*\n+([^\n]{15,220})/g;while((m=re2.exec(txt)))add(m[2],m[1],'');
by[h]=(by[h]||[]).concat(items)});
var groups=Object.keys(by).map(function(h){return by[h]}),out=[],i=0,more=true;
while(more&&out.length<14){more=false;groups.forEach(function(g){if(g[i]){out.push(g[i]);more=true}});i++}
return out}
function merge(a,b,n,k){
  var seen={},out=[],now=Date.now(),strict24=!!STRICT[k];
  a.concat(b).forEach(function(x){
    if(!x||seen[x.u])return;
    if(strict24&&!isWithin24h(x,now))return;
    seen[x.u]=1;
    out.push(x);
  });
  out.sort(function(p,q){return (q.ts||0)-(p.ts||0)});
  return out.slice(0,n);
}
function pl(r){return r&&r.payload!==undefined?r.payload:r}
var MY=new Date().toLocaleDateString('en-GB',{month:'long',year:'numeric'});
var Q={mu:["Latest Manchester United news, analysis and opinion pieces from The Athletic, The Guardian, BBC Sport, Sky Sports",["Manchester United news analysis","Man Utd opinion Premier League"]],
lions:["Latest Detroit Lions news, analysis and opinion pieces from The Athletic, SI, Pride of Detroit",["Detroit Lions news analysis","Lions NFL opinion"]],
rugby:["Latest Ireland rugby news and analysis from RTÉ, Irish Times, BBC Sport, The Guardian",["Ireland rugby news","Irish rugby analysis Farrell"]],
box:["Latest boxing news and analysis, including Fury v Joshua, from reputable outlets",["boxing news Fury Joshua","heavyweight boxing latest"]],
ufc:["Latest UFC news, results and analysis from reputable outlets",["UFC news results","UFC 335 Oliveira Lopes"]],
fb:["Latest Premier League and football analysis, opinion and match reports from The Athletic, The Guardian, BBC Sport, Sky Sports, ESPN",["Premier League analysis opinion","Premier League talking points weekend"]],
nfl:["Latest NFL analysis, takeaways and opinion from The Athletic, ESPN, SI, The Guardian",["NFL Week 14 analysis","NFL takeaways power rankings"]]};
var FEEDS={world:["https://feeds.bbci.co.uk/news/world/rss.xml","https://feeds.skynews.com/feeds/rss/world.xml","https://www.theguardian.com/world/rss"],
uk:["https://feeds.bbci.co.uk/news/uk/rss.xml","https://feeds.bbci.co.uk/news/politics/rss.xml","https://feeds.skynews.com/feeds/rss/uk.xml","https://feeds.skynews.com/feeds/rss/politics.xml","https://www.theguardian.com/politics/rss"],
ni:["https://feeds.bbci.co.uk/news/northern_ireland/rss.xml","https://www.theguardian.com/uk/northernireland/rss"],
ukr:["https://feeds.bbci.co.uk/news/world/europe/rss.xml","https://feeds.bbci.co.uk/news/world/rss.xml","https://feeds.skynews.com/feeds/rss/world.xml","https://www.theguardian.com/world/ukraine/rss"],
usa:["https://feeds.bbci.co.uk/news/world/us_and_canada/rss.xml","https://feeds.skynews.com/feeds/rss/us.xml","https://www.theguardian.com/us-news/rss"],
fb:["https://feeds.bbci.co.uk/sport/football/rss.xml"],mu:["https://feeds.bbci.co.uk/sport/football/rss.xml"],
nfl:["https://feeds.bbci.co.uk/sport/american-football/rss.xml"],lions:["https://feeds.bbci.co.uk/sport/american-football/rss.xml"],
rugby:["https://feeds.bbci.co.uk/sport/rugby-union/rss.xml"],box:["https://feeds.bbci.co.uk/sport/boxing/rss.xml"]};
var FEEDKW={ukr:/ukrain|russia|kyiv|kharkiv|zelensk|putin|moscow|kremlin|donbas|crimea|nato/i,mu:/man(chester)? ?u(td|nited)|pochettino|old trafford|red devils/i,lions:/lions|detroit|ford field|goff|gibbs/i,rugby:/ireland|irish|leinster|munster|ulster|connacht|farrell/i};
var SPK={fb:1,mu:1,nfl:1,lions:1,rugby:1,box:1};
var NEWS=Object.keys(FETCH),SPORT=Object.keys(Q);
function bust(u){return u+(u.indexOf('?')<0?'?':'&')+'cb='+Math.floor(Date.now()/60000)}
function parseFeed(p,k){var r=p;if(typeof r==='string'){try{r=JSON.parse(r)}catch(e){return []}}
var l=r&&r.results;if(!Array.isArray(l))return [];var now=Date.now(),out=[],seen={},limit=(SPK[k]?7:1)*DAY_MS;
l.forEach(function(x){if(!x)return;var txt=(x.excerpts||[]).join('\n'),m,re=/##\s+([^\n]+)\n\s*Published:\s*([^\n·]+?)\s*·\s*(?:Author:[^\n]*?·\s*)?Link:\s*(\S+)/g;
while((m=re.exec(txt))){var t=m[1].replace(/\s+/g,' ').trim(),ts=Date.parse(m[2].trim()),u=m[3].split('?')[0];
if(!t||!ts||now-ts>limit||ts>now+36e5||u.indexOf('https://')!==0||!okHost(hostOf(u))||!isArticle(u)||seen[u])continue;
if(FEEDKW[k]&&!FEEDKW[k].test(t))continue;seen[u]=1;out.push({t:t,s:srcName(hostOf(u)),d:lbl(ts),u:u,x:'',ts:ts})}});
return out}
var PANELS=store.get('dash_panels',{}),PT=(store.meta('dash_panels')||{}).t||0;if(PT&&Date.now()-PT>=432e5){PANELS={};PT=0;}
try{if(!localStorage.getItem('dash_fix_rugby')){delete PANELS.rugby;store.set('dash_panels',PANELS);localStorage.setItem('dash_fix_rugby','1')}}catch(e){}
function md(s){return String(s==null?'':s).replace(/\[([^\]]*)\]\([^)]*\)/g,'$1').replace(/\s+/g,' ').trim()}
function cap(w){return w.charAt(0).toUpperCase()+w.slice(1)}
function rowsOf(txt){return String(txt).split('\n').filter(function(l){return l.charAt(0)==='|'}).map(function(l){return l.split('|').slice(1)})}
function dmTs(day,mon,future){var now=Date.now(),y=new Date(now).getUTCFullYear(),ts=Date.UTC(y,MN[mon],day,12);if(future&&ts<now-3*DAY_MS)ts=Date.UTC(y+1,MN[mon],day,12);else if(!future&&ts>now+3*DAY_MS)ts=Date.UTC(y-1,MN[mon],day,12);return ts}
function dayLbl(ts){var d=new Date(ts),s=d.toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',timeZone:'UTC'});return d.getUTCFullYear()!==new Date().getUTCFullYear()?s+' '+d.getUTCFullYear():s}
function t24(s){var m=/(\d{1,2}):(\d{2})\s*([AP]M)/i.exec(String(s||''));if(!m)return '';var h=+m[1]%12+(/p/i.test(m[3])?12:0);return (h<10?'0':'')+h+':'+m[2]}
function dayOf(c){var m=/^\s*[A-Z][a-z]{2}, (\d{1,2}) ([A-Z][a-z]{2})\s*$/.exec(String(c||''));return m&&m[2] in MN?{day:+m[1],mon:m[2]}:null}
function fbTeam(n){return n==='Manchester United'?'Man United':n}
function fbRows(txt,results){var out=[];rowsOf(txt).forEach(function(c){var d=dayOf(c[0]);if(!d||c.length<6)return;var row={d:d,home:md(c[1]),away:md(c[3]),comp:md(c[5])};
if(results){var sc=/(\d+)\s*-\s*(\d+)/.exec(md(c[2]));if(!sc||!/^FT/.test(md(c[4])))return;row.hs=+sc[1];row.as=+sc[2];row.note=md(c[2]).replace(/^.*?\d+\s*-\s*\d+\s*/,'')}else{row.time=t24(c[4]);row.tv=md(c[6])}
if(row.home&&row.away)out.push(row)});return out}
function nflRows(txt){var cut=txt.search(/\n\|Preseason/);if(cut>=0)txt=txt.slice(0,cut);var res=[],nxt=[];
rowsOf(txt).forEach(function(c){if(c.length<4)return;var d=dayOf(c[1]),tbd=/^\s*TBD/.test(String(c[1]));if(!d&&!tbd)return;
var o=/espn\.co\.uk\/nfl\/team\/_\/name\/\w+\/([a-z0-9-]+)\)/.exec(c[2]);if(!o)return;
var row={d:d,away:/^\s*@/.test(c[2]),team:o[1].split('-').map(cap).join(' ')},r=/^\s*([WLT])\s*\[(\d+)-(\d+)/.exec(c[3]);
if(r){row.wl=r[1];row.a=+r[2];row.b=+r[3];row.rec=md(c[4]);res.push(row)}else{row.time=t24(c[3]);row.tv=md(c[5]);nxt.push(row)}});return {res:res,nxt:nxt}}
function rugbyRows(txt){var out=[];rowsOf(txt).forEach(function(c){var m=/^\s*[A-Z][a-z]{2}, ([A-Z][a-z]{2}) (\d{1,2})\s*$/.exec(c[0]||'');if(!m||!(m[1] in MN)||c.length<5)return;
var t1=/\[([^\]]+?)(?:\s+[A-Z]{2,4})?\]\(/.exec(c[1]),sc=/\[(\d+)\s*-\s*(\d+)\]\(/.exec(c[1]),t2=/\[([^\]]+?)(?:\s+[A-Z]{2,4})?\]\(/.exec(c[2]);
if(!t1||!sc||!t2||!/FT/.test(c[3]))return;out.push({mon:m[1],day:+m[2],home:t1[1],away:t2[1],hs:+sc[1],as:+sc[2],comp:md(c[4]),venue:md(c[5])})});return out}
function irfuRows(txt){var out=[];String(txt).split('\n').forEach(function(l){var h=/^\[([^\]]+?) vs ([^\]]+?)\]\(https:\/\/www\.irishrugby\.ie\/fixture\/view\/\d+\)\s*(.*)$/.exec(l);if(!h)return;
var m=/(\d{2}:\d{2})\s+(?:\d{2}:\d{2}\s+)?(.+?)\s+(\d{2})\/(\d{2})\/(\d{4})\s*(.*)$/.exec(h[3].replace(/\s+/g,' '));if(!m)return;
out.push({home:h[1].replace(/\s+Men$/,''),away:h[2].replace(/\s+Men$/,''),time:m[1],comp:m[2],ts:Date.UTC(+m[5],+m[4]-1,+m[3],12),venue:m[6].trim().slice(0,60)})});return out}
async function scoresRefresh(mcp){
  var failed=[],n=0,changed=false,sod=Math.floor(Date.now()/DAY_MS)*DAY_MS;
  function get(urls,objective,queries){var inp={urls:urls.map(bust),objective:objective,allow_live_fetch:true};if(queries)inp.search_queries=queries;
    return mcp.callTool('Parallel Search','web_fetch',inp,{cache:false}).then(function(r){r=pl(r);if(typeof r==='string'){try{r=JSON.parse(r)}catch(e){r=null}}return (r&&r.results)||[]})}
  function txt(l,re){return l.filter(function(x){return x&&re.test(String(x.url||''))}).map(function(x){return (x.excerpts||[]).join('\n')}).join('\n')}
  function cleanTvPill(s){s=String(s||'').replace(/^.*?Broadcast on\s+/i,'').trim();if(/^(Premier League|NFL|Six Nations|FA Cup|Carabao Cup|EFL Cup|UEFA Champions League)$/i.test(s)||/\d{2}:\d{2}|Stadium|Match Centre/i.test(s))return '';return s.slice(0,60)}
  function put(k,w,t,x,c){PANELS[k]=PANELS[k]||{};PANELS[k][w]={t:t.slice(0,90),x:x.slice(0,320),c:cleanTvPill(c)};changed=true}
  function run(name,fn){return fn().then(function(c){if(c)n++;else failed.push(name)},function(){failed.push(name)})}
  function asc(a,b){return a.ts-b.ts}
  await Promise.all([
  run('Man United',async function(){var l=await get(['https://www.espn.co.uk/football/team/results/_/id/360','https://www.espn.co.uk/football/team/fixtures/_/id/360'],'Table rows: date, opponent, score or kick-off time, competition'),c=0,
    rs=fbRows(txt(l,/football\/team\/results/),true).map(function(r){return {r:r,ts:dmTs(r.d.day,r.d.mon,false)}}).sort(function(a,b){return b.ts-a.ts})[0],
    fx=fbRows(txt(l,/football\/team\/fixtures/),false).map(function(r){return {r:r,ts:dmTs(r.d.day,r.d.mon,true)}}).filter(function(o){return o.ts>=sod}).sort(asc)[0];
    if(rs){var r=rs.r;put('mu','last',fbTeam(r.home)+' '+r.hs+'–'+r.as+' '+fbTeam(r.away),dayLbl(rs.ts)+'. '+r.comp+', '+(r.home==='Manchester United'?'at home':'away')+'.'+(r.note?' '+r.note+'.':''),'');c++}
    if(fx){var f=fx.r;put('mu','next',fbTeam(f.home)+' v '+fbTeam(f.away),dayLbl(fx.ts)+(f.time?', '+f.time+' UK time':'')+'. '+f.comp+'. '+(f.home==='Manchester United'?'Home match.':'Away match.'),f.tv||'');c++}
    return c}),
  run('Detroit Lions',async function(){var l=await get(['https://www.espn.co.uk/nfl/team/schedule/_/name/det'],'Detroit Lions regular season schedule table: results with scores and upcoming games with kick-off times',['Detroit Lions schedule results W-L','Detroit Lions upcoming game time TV']),c=0,t=nflRows(txt(l,/nfl\/team\/schedule/)),
    r=t.res[t.res.length-1],nx=t.nxt.filter(function(o){return !o.d||dmTs(o.d.day,o.d.mon,true)>=sod})[0];
    if(r&&r.d){var ls=r.wl==='L'?r.b:r.a,os=r.wl==='L'?r.a:r.b;put('lions','last','Lions '+ls+'–'+os+' '+r.team,dayLbl(dmTs(r.d.day,r.d.mon,false))+'. '+(r.wl==='W'?'Win':r.wl==='L'?'Loss':'Tie')+(r.away?' away':' at home')+'.'+(r.rec?' Record '+r.rec.replace('-','–')+'.':''),'');c++}
    if(nx){put('lions','next',nx.away?'Detroit Lions at '+nx.team:nx.team+' at Detroit Lions',nx.d?dayLbl(dmTs(nx.d.day,nx.d.mon,true))+(nx.time?', '+nx.time+' UK time':', time to be confirmed')+'.':'Date and time to be confirmed.',nx.tv||'');c++}
    return c}),
  run('Irish rugby',async function(){var l=await Promise.all([get(['https://www.espn.co.uk/rugby/results/_/team/3'],'Results table rows: date, teams, score, competition, venue').catch(function(){return []}),get(['https://www.irishrugby.ie/fixture/list/91'],'Ireland Men upcoming fixtures: teams, date, kick-off time, competition, venue').catch(function(){return []})]),c=0,
    rs=rugbyRows(txt(l[0],/rugby\/results/)).map(function(r){return {r:r,ts:dmTs(r.day,r.mon,false)}}).sort(function(a,b){return b.ts-a.ts})[0],
    fx=irfuRows(txt(l[1],/irishrugby/)).filter(function(o){return o.ts>=sod}).sort(asc)[0];
    if(rs){var r=rs.r;put('rugby','last',r.home+' '+r.hs+'–'+r.as+' '+r.away,dayLbl(rs.ts)+'. '+r.comp+(r.venue?', '+r.venue:'')+'.','');c++}
    if(fx){put('rugby','next',fx.home+' v '+fx.away,dayLbl(fx.ts)+', '+fx.time+' UK time. Six Nations. '+fx.venue+'.',fx.comp);c++}
    return c})]);
  if(changed){store.set('dash_panels',PANELS);PT=(store.meta('dash_panels')||{}).t||Date.now()}
  return {n:n,failed:failed}}

async function fetchPopularitySignals(mcp){
  try{
    var pfr=await mcp.callTool('Parallel Search','web_fetch',{
      urls:[bust('https://www.bbc.co.uk/news'),bust('https://www.theguardian.com/uk')],
      objective:'Extract the Most Read / Most Viewed ranked headline lists from each page.',
      allow_live_fetch:true
    },{cache:false});
    var pr=pl(pfr);if(typeof pr==='string'){try{pr=JSON.parse(pr)}catch(e){pr=null}}
    var plst=(pr&&pr.results)||[];
    if(plst.length){
      return 'MOST-READ / MOST-VIEWED SIGNALS FROM HOMEPAGES:\n'+plst.map(function(x){
        return '- '+x.url+':\n'+String((x.excerpts||[]).join(' ')).replace(/\s+/g,' ').slice(0,2200);
      }).join('\n\n');
    }
  }catch(e){}
  return '';
}

async function top24Refresh(mcp,today,popPromise){
  var sample=null;try{sample=await claude.use('sample')}catch(e){}
  var blocks=[];
  var catMeta={
    world:'World / international news',
    uk:'UK politics and national news',
    ni:'Northern Ireland news',
    ukr:'War in Ukraine',
    usa:'US news and politics'
  };
  var catLists={world:world,uk:uk,ni:ni,ukr:ukr,usa:usa};
  var now=Date.now();
  var popText=popPromise?await Promise.race([popPromise,new Promise(function(r){setTimeout(function(){r('')},6000)})]):'';

  var byUrl={};
  Object.keys(catLists).forEach(function(k){
    var recent=(catLists[k]||[]).filter(function(a){
      return isWithin24h(a,now);
    });
    if(!recent.length)recent=(catLists[k]||[]).slice(0,5);
    blocks.push('### '+k+' ('+catMeta[k]+')\n'+recent.slice(0,8).map(function(a){
      byUrl[a.u]=a;
      return '- ['+a.s+'] '+a.t+' ('+formatAge(a)+') | '+a.u;
    }).join('\n'));
  });

  if(!Object.keys(byUrl).length){persistTop24();return 'empty';}

  if(sample){
    var prompt='Today is '+today+' (UK time). Rank the biggest, highest-impact, and most-viewed stories of the last 24 hours from ONLY the candidate articles listed below. Use any homepage Most Read / Most Viewed signals below to prioritize stories that are actually trending/most-viewed, and otherwise rank by editorial prominence and major news impact over the past 24 hours.\n\n'+
      'Return ONLY valid JSON with keys: all, world, uk, ni, ukr, usa.\n'+
      '- "all": array of up to 6 URLs representing the biggest/most-viewed stories across all categories in the last 24 hours (no duplicate URLs).\n'+
      '- "world", "uk", "ni", "ukr", "usa": each an array of up to 4 URLs from that category ranked from most-viewed / biggest story of the last 24 hours first.\n'+
      '- ONLY use exact URLs from the CANDIDATE ARTICLES below. Never invent URLs.\n\n'+
      (popText?popText+'\n\n':'')+
      'CANDIDATE ARTICLES\n'+blocks.join('\n\n');
    try{
      var ranked=await sample.json(prompt,{modelTier:'quick'});
      if(ranked&&typeof ranked==='object'){
        var nextTop={all:[],world:[],uk:[],ni:[],ukr:[],usa:[]};
        var count=0;
        Object.keys(nextTop).forEach(function(k){
          var arr=Array.isArray(ranked[k])?ranked[k]:[];
          var seen={};
          arr.forEach(function(u){
            if(typeof u==='string'&&byUrl[u]&&!seen[u]){
              seen[u]=1;
              nextTop[k].push(byUrl[u]);
              count++;
            }
          });
        });
        if(count){
          TOP_24H=nextTop;
          persistTop24();
          return 'ok';
        }
      }
    }catch(e){}
  }

  var popLower=popText.toLowerCase();
  var stopWords={about:1,after:1,again:1,against:1,amid:1,among:1,another:1,around:1,because:1,before:1,being:1,between:1,could:1,during:1,first:1,found:1,from:1,given:1,going:1,have:1,into:1,latest:1,more:1,most:1,news:1,over:1,says:1,said:1,should:1,since:1,some:1,still:1,than:1,that:1,their:1,there:1,these:1,they:1,this:1,those:1,three:1,through:1,under:1,until:1,using:1,very:1,wants:1,were:1,what:1,when:1,where:1,which:1,while:1,with:1,would:1,years:1};
  function keyWords(t){
    return String(t||'').toLowerCase().split(/[^a-z0-9]+/).filter(function(w){return w.length>=4&&!stopWords[w]});
  }
  var allPool=[],seenPool={};
  Object.keys(catLists).forEach(function(k){
    (catLists[k]||[]).forEach(function(a){
      if(a&&a.u&&!seenPool[a.u]){seenPool[a.u]=1;allPool.push({a:a,words:keyWords(a.t)});}
    });
  });
  var impactRe=/\b(breaking|war|ceasefire|attack|strike|missile|nuclear|sanction|election|resign|prime minister|president|chancellor|budget|interest rate|inflation|recession|court|supreme court|verdict|guilty|charged|arrested|terror|emergency|crisis|deal|summit|treaty|nato|un|ukraine|russia|israel|gaza|iran|china|trump|starmer|stormont)\b/i;
  function scoreArt(a,idx){
    var sc=40-idx*3;
    var words=keyWords(a.t);
    var hits=0;
    words.forEach(function(w){if(popLower.indexOf(w)>=0)hits++;});
    if(words.length&&hits/words.length>=0.4)sc+=60;
    // Multi-outlet coverage boost: stories covered by multiple distinct news outlets rank much higher
    var outlets={};
    if(a.s)outlets[a.s]=1;
    if(words.length>=2){
      allPool.forEach(function(other){
        if(other.a.u===a.u||!other.a.s||outlets[other.a.s])return;
        var overlap=0;
        words.forEach(function(w){if(other.words.indexOf(w)>=0)overlap++;});
        if(overlap>=2&&(overlap/Math.min(words.length,other.words.length)>=0.4))outlets[other.a.s]=1;
      });
    }
    var outletCount=Object.keys(outlets).length;
    if(outletCount>1)sc+=(outletCount-1)*35;
    // Major news impact boost
    var impactHits=(String(a.t||'').match(new RegExp(impactRe.source,'gi'))||[]).length;
    sc+=Math.min(impactHits,3)*14;
    // Gentle freshness bonus so breaking stories still surface without drowning out major ones
    var ageHrs=a.ts?Math.max(0,(now-a.ts)/36e5):24;
    if(ageHrs<=6)sc+=8;
    else if(ageHrs<=12)sc+=4;
    return sc;
  }
  function isSameStory(a,b){
    var wa=keyWords(a.t),wb=keyWords(b.t);
    if(wa.length<2||wb.length<2)return false;
    var overlap=0;
    wa.forEach(function(w){if(wb.indexOf(w)>=0)overlap++;});
    return overlap>=2&&(overlap/Math.min(wa.length,wb.length)>=0.5);
  }
  var fallbackTop={all:[],world:[],uk:[],ni:[],ukr:[],usa:[]};
  var allScored=[];
  Object.keys(catLists).forEach(function(k){
    var scored=(catLists[k]||[]).slice(0,12).map(function(a,i){return {a:a,sc:scoreArt(a,i)};});
    scored.sort(function(x,y){return y.sc-x.sc;});
    var picked=[];
    scored.forEach(function(x){
      if(picked.length>=4)return;
      if(!picked.some(function(p){return isSameStory(p,x.a)}))picked.push(x.a);
    });
    fallbackTop[k]=picked;
    scored.slice(0,5).forEach(function(x){allScored.push(x);});
  });
  allScored.sort(function(x,y){return y.sc-x.sc;});
  var pickedAll=[],seenAll={};
  allScored.forEach(function(x){
    if(pickedAll.length>=6||!x.a||seenAll[x.a.u])return;
    if(pickedAll.some(function(p){return isSameStory(p,x.a)}))return;
    seenAll[x.a.u]=1;
    pickedAll.push(x.a);
  });
  fallbackTop.all=pickedAll;
  TOP_24H=fallbackTop;
  persistTop24();
  return 'ok';
}

var stat=document.getElementById('stat'),busy=false;
document.getElementById('date').textContent=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
function say(t){stat.textContent=t}
function render(){try{show(location.hash.slice(1),true)}catch(e){}}
async function refresh(){
  if(busy)return;
  busy=true;say('Fetching headlines, scores and fixtures…');
  var mcp=await claude.use('mcp');
  var today=new Date().toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})+', '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  var bad={},keys=NEWS.concat(SPORT),feeds={};
  var popJob=fetchPopularitySignals(mcp),sp={n:0,failed:[]},scoreJob=scoresRefresh(mcp).then(function(r){sp=r;render()},function(){});
  function feedOnce(k){var id=FEEDS[k].join('|');return feeds[id]||(feeds[id]=mcp.callTool('Parallel Search','web_fetch',{urls:FEEDS[k].map(bust),objective:'Return every item with its title, publication date and link',allow_live_fetch:true},{cache:false}))}
  async function section(k){var code=null,got=[],fe=[],fd=[],jobs=[];
    if(!FETCH[k])jobs.push((async function(){try{var res=await mcp.callTool('data','web_search',{key:k});got=toArts(pl(res),k)}catch(e){code=(e&&e.code)||'error'}})());
    if(FETCH[k])jobs.push((async function(){try{var fr=await mcp.callTool('Parallel Search','web_fetch',{urls:FETCH[k].map(bust),objective:'List the top headlines at the top of each page with their article links, newest first',allow_live_fetch:true},{cache:false});fe=parseFetch(pl(fr),k)}catch(e){code=code||(e&&e.code)||'error'}})());
    if(FEEDS[k])jobs.push((async function(){try{fd=parseFeed(pl(await feedOnce(k)),k)}catch(e){code=code||(e&&e.code)||'error'}})());
    await Promise.all(jobs);
    var arts=(FETCH[k]||FEEDS[k])?merge(fd.concat(fe),got,8,k):got;
    if(arts.length)SET[k](arts);else bad[k]=code||'none'}
  var newsJob=Promise.all(NEWS.map(section)),sportJob=Promise.all(SPORT.map(section));
  await newsJob;persistArts();render();
  if(!NEWS.every(function(k){return bad[k]}))say('Ranking top stories and reading scores…');
  var rankJob=(async function(){if(NEWS.every(function(k){return bad[k]}))return;await top24Refresh(mcp,today,popJob).catch(function(){});render()})();
  var sportsJob=(async function(){await sportJob;persistArts();render()})();
  await Promise.all([rankJob,sportsJob,scoreJob]);
  var codes=Object.keys(bad).map(function(k){return bad[k]}),nb=codes.length,ok=keys.length-nb;
  var spMsg=sp.n&&!sp.failed.length?' Scores and fixtures updated.':sp.n?' Scores and fixtures updated, except '+sp.failed.join(', ')+'.':' Scores and fixtures couldn’t be read from their sources and show the saved snapshot.';
  if(ok){var t=new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});say('Data from '+(window.__built?new Date(window.__built).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}):t)+'.'+(nb?' '+nb+' of '+keys.length+' sections had nothing new.':'')+spMsg)}
  else{var c=codes[0],same=codes.every(function(x){return x===c});
  if(same&&c==='data_unavailable')say('Couldn’t load data.json. Showing the saved snapshot.');
  else say('Couldn’t refresh ('+(c||'error')+'). Showing the saved snapshot.')}
  busy=false}

var resetBtn=document.getElementById('resetCacheBtn');
if(resetBtn){
  resetBtn.addEventListener('click',function(){
    try{
      localStorage.removeItem('dash_panels');
      localStorage.removeItem('dash_arts');
      localStorage.removeItem('dash_saved');
      localStorage.removeItem('dash_top24');
    }catch(e){}
    PANELS={};PT=0;TOP_24H={all:[],world:[],uk:[],ni:[],ukr:[],usa:[]};SAVED=[];FILTER_Q='';ONLY_SAVED=false;
    show(location.hash.slice(1),true);
    say('Saved cache cleared.');
  });
}

(function(){
  var m=store.meta('dash_arts');
  if(m&&m.t){
    var tm=new Date(m.t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
    say('Showing cached update from '+tm+'.');
  }
})();
show(location.hash.slice(1));
refresh();