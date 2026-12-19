"""Builds stoic.json: one entry per day (366) with a quote, lesson and chapter, all drawn from

public-domain translations: Long's Meditations, Carter's Enchiridion, Long's Discourses, Stewart's Seneca Dialogues, Gummere's Seneca Letters."""

import re, json, sys

sys.path.insert(0, __file__.rsplit('/',1)[0])

from parse_sources import *

N=366

TH={ # key: (regex, titles, concepts, practices)

'control':(r"in our power|in our control|up to us|our own|thy power|your power|power over|

opinion|judg|depend",

 ["The Dichotomy of Control","Your Own Ground"],

 ["Stoic practice begins with sorting. Some things are up to you: your judgments, choices and effort. Everything else (weather, other people, outcomes) is not. Peace comes from spending your energy only on the first group.",

  "Most frustration comes from treating borrowed things as our own. Reputation, health and results can be taken away; the quality of our reasoning cannot. Guard the part that cannot be taken.",

  "A good test before any worry: can I change this by what I do today? If 

yes, act. If no, you are rehearsing pain for nothing, and the Stoic move is to attend to your response instead."],

 ["When something irritates you today, ask once: is this up to me? Then act or release accordingly.","List three things weighing on you. Cross out any that depend on others, then do one small thing about what remains."]),

'death':(r"\bdeath\b|\bdie\b|\bdies\b|dying|mortal|perish|funeral|grave|\bdead\b",

 ["Memento Mori","Borrowed Time"],

 ["The Stoics kept death in view not to be gloomy but to be clear. 

If nothing here is permanent, then petty grudges, vanity and postponement lose their grip.",

  "Death, they argued, is a natural event, like a harvest. Fear comes from our opinion of it, not from the thing itself, and an opinion can be examined.",

  "Seen honestly, every day is a loan. That is not a reason for panic but for generosity: say the thing, forgive the thing, do the thing while you can."],

 ["Ask tonight: if this were my last ordinary day, what would I regret leaving undone? Do one of those things tomorrow.","Pick one trivial grievance and measure it against 

a whole lifetime. Let it go, on purpose."]),

'anger':(r"anger|angry|wrath|passion|rage|injur|insult|reveng|wrong|resent|offen[cs]e|irritat",

 ["Mastering Anger","The Pause"],

 ["Anger feels like justice but acts like a fever. The Stoic claim is that the first jolt is involuntary, while the second step, agreeing that you must hit back, is ours to withhold.",

  "Most offences shrink on reflection, and the person who gave them is usually acting from ignorance or fear. Understanding is not approval, but it removes the fuel.",

  "The damage anger does to us 

usually exceeds the damage of whatever provoked it. Delay is the cheapest remedy: let the heat pass before you decide what to say."],

 ["Next time irritation flares, pause for ten breaths and name the judgment behind it before you answer.","Choose someone who annoys you and write one sentence about what they might be struggling with."]),

'fortune':(r"fortune|misfortune|advers|calamit|trial|hardship|misery|suffer|\bloss|griev|grief|sorrow|\bpain|bereave|\btears|afflict|\bevils?\b",

 ["Adversity as Training","Meeting Misfortune"],

 ["Hardship is not evidence that something has gone wrong with you. The Stoics treated trouble as the material of character: no one learns how steady they are in calm weather.",

  "Loss hurts, and the Stoics never said otherwise. Their claim is narrower: we add a second injury by insisting it should not have happened. Accept the fact, then ask what it now requires.",

  "Fortune gives and takes without consulting us. Prepare by imagining the setback in advance, so that when it comes you meet it with a plan instead of surprise."],

 ["Think of a current difficulty and 

ask: what virtue is this giving me a chance to practise?","Imagine one thing going wrong this week. Decide now, calmly, how you would respond."]),

'wealth':(r"\brich|money|wealth|luxur|pleasure|poverty|\bgold|property|possess|desire|greed|ambition|\bwant|enough|\bgain",

 ["Enough","The Price of Wanting"],

 ["Wealth is not condemned by the Stoics, but dependence on it is. The question is whether you could lose it and still be yourself.",

  "Desire is an engine that never reaches a destination: each want, once met, is replaced by another. Contentment comes from reducing 

the number of things you need in order to be well.",

  "Pleasure, honours and possessions are nice to use and costly to need. Treat them as guests: welcome while they stay, not owed when they leave."],

 ["Go one day without something you usually reach for. Notice what the wanting is actually like.","Before buying or chasing something this week, ask: will I be a better person for having it?"]),

'fear':(r"\bfear|afraid|\bhope|anxi|worr|terror|tranquil|calm|trouble|disturb|peace|dread|alarm",

 ["Fear and Hope","Quiet of Mind"],

 ["Fear and hope are two faces of the same dependence on the future. Seneca observed that they are chained together. Calm comes from relying on your own conduct, not on what happens.",

  "We suffer more in imagination than in reality. The Stoic remedy is to look at the feared thing plainly: what is it, exactly, and what would a good person do if it came?",

  "A settled mind is built, not found. Routine, honest work and a few firm principles give the mind somewhere to stand while events move."],

 ["Write the worry as one plain sentence, then the first action you 

would take if it happened.","Spend ten minutes today with no screen and no task. Notice how the mind settles."]),

'time':(r"\btime\b|\bhours?\b|\bdays?\b|today|delay|brief|short|present|moment|\byears|\bage\b|postpone|tomorrow|\bsoon|\bhaste|leisure",

 ["The Use of Time","Today Is the Test"],

 ["Seneca's complaint was not that life is short but that we waste so much of it. Time lost to distraction and delay is the one loss that cannot be repaid.",

  "The present is the only place where anything can be done. 

The Stoics trained themselves to return to it, because the past is fixed and the future is not ours to command.",

  "Postponement feels harmless because its cost is invisible. Treat the day as the real unit of life and ask of each hour what it was for."],

 ["Choose the one task you keep postponing and give it twenty undistracted minutes today.","At the end of the day, note one hour well spent and one wasted. Adjust tomorrow, without scolding yourself."]),

'virtue':(r"virtue|vice|honou?r|\bjust|courage|brave|temperance|good man|wise man|\bwise\b|

character|noble|shame|honest",

 ["Virtue as the Only Good","Character First"],

 ["The Stoic wager is that character is the one possession fully ours, and that a person of justice, courage, self-command and wisdom is secure whatever else happens.",

  "Virtue shows in small choices: how you speak to a tired colleague, whether you tell the truth when it is inconvenient. Greatness is built from ordinary decisions repeated.",

  "Ask of any action not whether it will be admired but whether it is right. Reputation follows or does not; the act is yours either way."],

 ["Pick one virtue (honesty, patience, courage) and look for one chance to practise it today.","Before a decision, ask what a person you admire would do here, and then do that."]),

'people':(r"\bmen\b|neighbou?r|friend|others|praise|fame|reputation|flatter|enemy|enemies|society|communit|fellow|slander|\bhuman|mankind",

 ["Living with Others","Opinion and Reputation"],

 ["We are made for cooperation, like hands, feet and eyelids working together. Even difficult people belong to the same human 

family and are best met with patience and a clear boundary.",

  "The good opinion of others is not in our control, and chasing it makes us their servants. Do what is right and let their assessment be their business.",

  "Friendship, the Stoics held, is chosen and tended, and is among the best uses of a life. Offer attention, honesty and loyalty without keeping score."],

 ["Do one thing for someone today without telling anyone.","Notice one moment when you adjust your behaviour for approval. Would you choose it if unobserved?"]),

'nature':(r"nature|universe|

\bgods?\b|providence|\bwhole\b|reason|cosmos|\bfate",

 ["Living According to Nature","Part of the Whole"],

 ["To live according to nature meant living as a reasoning, social creature should. We are parts of something larger, and good conduct fits that role.",

  "The Stoics saw the universe as ordered, not hostile. If events are woven into a larger pattern, accepting them is not defeat but sanity.",

  "What happens to you was set in motion long before and belongs to what is happening to everything else. Meet it with reason, not 

resentment."],

 ["Spend a few minutes outside and look for something that goes on without your help. Let it lower the volume of your concerns.","When something unwelcome happens, say: this belongs to the larger course of things. What is the sensible response?"]),

'mind':(r"\bmind|thought|imagin|impression|appearance|\bsoul|belief|\bthink|attention|perception|\bjudg",

 ["The Mind's Citadel","Choosing Your Impressions"],

 ["Events arrive as impressions, and we add the story. Marcus advised stripping the story away: 

look at the thing itself, without the adjectives.",

  "The mind takes its colour from what it dwells on. Choose your thoughts as you would your company: carefully, and with the ability to walk away.",

  "The mind can become a refuge, a citadel where no outside event can reach unless invited. It must be tended daily, like a garden."],

 ["Take one upsetting event and describe it in neutral facts only, with no judgment. Does it shrink?","Before sleep, review the day: where did you react rather than choose?"]),

'action':(r"duty|\bwork|\bact\b|

action|\btask|effort|labou?r|practi[cs]e|discipline|habit|\bbegin|\blearn|philosoph",

 ["Do the Work","Practice Over Theory"],

 ["For the Stoics, philosophy was a discipline of action, not a seminar topic. What counts is whether you act differently on a Tuesday afternoon.",

  "Habits form character. The Stoics urged small, repeated training rather than grand resolutions, so that right action becomes the default under pressure.",

  "When the day's task feels heavy, remember Marcus: rise and do the work of a human being. Begin, and 

the next step becomes clearer."],

 ["Choose one small action that expresses your values and do it before noon.","Pick a habit to practise for a week and tick it off plainly each evening."]),

}

ORDER=list(TH)

def theme(q,ctx):

    best,bs=None,0

    for k in ORDER:

        sc=3*len(re.findall(TH[k][0],q.lower()))+len(re.findall(TH[k][0],ctx.lower()))*0.3

        if sc>bs: best,bs=k,sc

    return best or 'virtue'



def sents(p): return [s.strip() for s in 

re.split(r'(?<=[.!?])\s+(?=[A-Z“‘"])',p) if s.strip()]

BADSTART=re.compile(r'^(But|And|For|Yet|Now|Then|So|Therefore|Thus|Hence|He|She|They|It|This|That|These|Those|Such|His|Her|Their|Its|Who|Which|Moreover|Nay|Again|Besides|Whereas|If you ask|Perhaps|Well|Here|There|Nevertheless|However|Accordingly|Consider then|What|Why|How|Say|Come|Stranger|Yes|No,|All these|Both|In this|In such|On this|On the|I |We |Our |Let us|Otherwise|Do you|Man |Let this|Let then|At the same time|Drop|Only|Before all|

Teach|Let me|In each|The other|The natural|Even|Furthermore|Observe|Nor |Not |Whence|Where|When)\b')

BADWORD=re.compile(r'\b(therefore|however|nevertheless|accordingly|moreover|indeed|whereas|thereof|poet|women|woman|whore|wretch|slave|slaves|said|replied|answered|you ask|I say|we shall|I shall|let us|as I|above-mentioned|aforesaid|mentioned|just now|before|following|gladiators?|sword|harbou?r|ships?|belly|salvation|clothing|spectacles?|Ephesians|\bO\b)\b')

KEY=r"virtue|reason|nature|

death|fortune|mind|wise|good|evil|life|time|soul|anger|fear|will|power|happy|duty|free|wealth|pain|mortal|honest|just|courage|judg|opinion|thing|man\b|men\b"

IMP=r"^(Remember|Do not|Never|Always|Let |Consider|Whatever|Nothing|No man|No one|Every|Death|Fortune|Philosophy|Whoever|He who|Those who|The |A |Not |Be |Take |Look |Think|Keep|Accept|Learn|Begin|Wherever|Man |Virtue|Anger|Life|Time|Wealth|Pleasure|To )"

STRONG=r"virtue|reason|nature|death|fortune|\bmind|wise|

\bevil|\bsoul|anger|\bfear|\bpower|happ|\bduty|\bfree|wealth|\bpain|mortal|honest|judg|opinion|desire|passion|courage|wisdom|philosoph|\bfate|\bgods?\b|\bvice|grief|sorrow|\bjoy|contentment|tranquil|\bcalm|\bhonour|\bjustice|\bdisturb|\bcontrol|\bwill\b|virtuous|\bhabit|\bhope"

def score(s):

    L=len(s)

    if not(55<=L<=215) or re.search(r'\d|Book|Chapter|\[|\]|\(|\)|;.*;|—.*—',s): return -9

    if s.count('“')!=s.count('”') or '“' in s or '"' in s or "‘" in s: return -9

    if re.search(r'\b(Caesar|Marcia|

Livia|Polybius|Lucilius|Serenus|Helvia|Rome|Roman|Socrates|Plato|Zeno|Chrysippus|Crito|Cato|Sejanus|Augustus|Nero|Gaius|Claudius|Epicurus|Hercules|Jupiter|Antoninus|Verus)\b',s): return -9

    caps=len(re.findall(r'(?<![.!?] )(?<!^)\b[A-Z][a-z]+',s))

    if caps>1: return -9

    if BADWORD.search(s) or s.count(',')>3: return -9

    strong=set(re.findall(STRONG,s.lower()))

    if not strong or s.endswith('?'): return -9

    sc=len(strong)*2+len(re.findall(KEY,s.lower()))*0.8-3*len(re.findal

l(r'\b(he|him|his|she|her|they|them|their)\b',s.lower()))

    sc+=3 if re.match(IMP,s) else 0

    if BADSTART.match(s) or re.match(r'^In the next place|^Among |^A man may|^Three ',s): return -9

    sc+=3 if 60<=L<=150 else 0

    sc-=0.4*s.count(',')

    sc+=2 if re.search(r'\b(is|are|can|cannot|must|ought|should|will)\b',s) else 0

    sc-=2 if s.endswith('?') else 0

    sc-=2 if re.search(r'\b(I|my|me)\b',s) else 0

    sc-=1.5*len(re.findall(r'\bthee|thou|thy\b',s.lower()))*0

    return sc



def cands(unit_paras):

    """unit_paras: list of (label, para_index, text). returns candidates with positions"""

    out=[];pos=0

    for lab,pi,txt in unit_paras:

        ss=sents(txt)

        for i,s in enumerate(ss):

            for cand in [s]+([s+' '+ss[i+1]] if i+1<len(ss) and len(s)<75 else []):

                sc=score(cand)

                if sc>6: out.append({'q':cand,'sc':sc,'pos':pos,'lab':lab,'pi':pi})

        pos+=len(txt)

    return out,pos



def spread(c,total,k):

    """best candidate in each of k equal windows of the work, so quotes cover the whole text"""

    c=sorted(c,key=lambda x:x['pos']); chosen=[]; seen=set()

    for b in range(k):

        lo,hi=total*b/k,total*(b+1)/k

        w=[x for x in c if lo<=x['pos']<hi and x['q'] not in seen]

        if not w: continue

        x=max(w,key=lambda x:x['sc']); chosen.append(x); seen.add(x['q'])

    rest=sorted([x for x in c if x['q'] not in seen],key=lambda x:-x['sc'])

    while len(chosen)<k and rest: x=rest.pop(0); chosen.append(x); seen.add(x['q'])

    return sorted(chosen,key=lambda x:x['pos'])[:k]



def mins(t): return max(1,round(len(t.split())/220))

def trim_ctx(paras,pi,qtext):

    seq=[paras[pi]]; a=pi-1; b=pi+1

    while sum(len(x) for x in seq)<380 and (a>=0 or b<len(paras)):

        if a>=0: seq.insert(0,paras[a]); a-=1

        if sum(len(x) for x in seq)>=380: break

        if b<len(paras): seq.append(paras[b]); b+=1

    t=' '.join(seq)

    if len(t)>1000:

        ss=sents(t); qi=next((i for i,s in enumerate(ss) if s[:40] in qtext or qtext[:40] in s),0); lo,hi=qi,qi+1

        while sum(len(x) for x in ss[lo:hi])<700 and (lo>0 or hi<len(ss)):

            if lo>0: lo-=1

            if sum(len(x) for x in ss[lo:hi])>=700: break

            if hi<len(ss): hi+=1

        t=' '.join(ss[lo:hi])

    return t



def chunk(items,lo,hi):

    """group consecutive (label,text) so each group is lo..hi chars"""

    out,cur=[],[]

    for it in items:

        if cur and sum(len(x[1]) for x in cur)>=lo: out.append(cur); cur=[]

        if cur and sum(len(x[1]) for x in cur)+len(it[1])>hi: out.append(cur); cur=[]

        cur.append(it)

    if cur: out.append(cur) if (sum(len(x[1]) for x in cur)>lo/2 or not out) else out[-1].extend(cur)

    return out

def tc(t): return ' '.join(w.capitalize() if w.lower() not in('of','the','a','on','to') else w.lower() for w in t.split()).replace('On A ','On a ')

def tc2(t):

    r=tc(t); return r[0].upper()+r[1:]



def main(out):

    W={}  # work -> dict(chapters=[...], quotes cands)

    # Meditations

    med=meditations(); cps=[];qp=[]

    for b,ps in med.items():

        items=[(f'{ROM[b-1]}',i+1,p) for i,p in enumerate(ps)]

        for g in chunk([(i,p) for _,i,p in items],900,3300):

            cps.append({'title':f'Meditations, Book {ROM[b-1]}','ref':f'Passages {g[0][0]}–{g[-1][0]}' if len(g)>1 else f'Passage {g[0][0]}','text':'\n\n'.join(x[1] for x in g)})

        if b>1: qp+= [(f'Meditations, 

Book {b}',len(qp),p) for p in ps]

    mq,mt=cands([(l,i,p) for i,(l,_,p) in enumerate(qp)]); mparas=[p for _,_,p in qp]

    W['Marcus Aurelius']={'ch':cps,'q':mq,'qt':mt,'paras':mparas}

    # Enchiridion

    en=enchiridion(); cps=[];qp=[]

    its=[(n,'\n\n'.join(v)) for n,v in sorted(en.items())]

    for g in chunk(its,500,2600):

        cps.append({'title':'Enchiridion','ref':f'Sections {g[0][0]}–{g[-1][0]}' if len(g)>1 else f'Section {g[0][0]}','text':'\n\n'.join(x[1] for x in g)})

    for n,v in sorted(en.items()):

        for p in v: qp.append((f'Enchiridion, 

{n}',len(qp),p))

    eq,et=cands(qp); W['Epictetus (Enchiridion)']={'ch':cps,'q':eq,'qt':et,'paras':[p for _,_,p in qp]}

    # Discourses

    ds=discourses(); cps=[];qp=[]

    for c in ds:

        ref=f"Book {c['book']}, Chapter {c['ch']}"

        total=sum(len(p) for p in c['paras'])

        parts=[c['paras']] if total<=6500 else [[x[1] for x in g] for g in chunk([(i,p) for i,p in enumerate(c['paras'])],3000,4800)]

        for k,pt in enumerate(parts):

            

cps.append({'title':f"Discourses, {ref}: {c['title']}",'ref':f'Part {k+1} of {len(parts)}' if len(parts)>1 else '','text':'\n\n'.join(pt)})

        for p in c['paras']: qp.append((f'Discourses, {ref}',len(qp),p))

    dq,dt=cands(qp); W['Epictetus (Discourses)']={'ch':cps,'q':dq,'qt':dt,'paras':[p for _,_,p in qp]}

    # Seneca dialogues

    cps=[];qp=[]

    for essay in dialogues():

        t=tc2(essay['title']); items=[]

        for s in essay['secs']:

            bk=(f"Book {s['book']}, " if s['book'] else '')

            for p in pack(s['text']):

                items.append((f"{bk}§{s['n']}",p)); qp.append((f"{t}, {bk}§{s['n']}",len(qp),p))

        for g in chunk(items,1800,4800):

            labs=[x[0] for x in g]; ref=labs[0] if labs[0]==labs[-1] else f'{labs[0]} to {labs[-1]}'

            cps.append({'title':f'Seneca, {t}','ref':ref,'text':'\n\n'.join(x[1] for x in g)})

    sq,st=cands(qp); W['Seneca']={'ch':cps,'q':sq,'qt':st,'paras':[p for _,_,p in qp]}

    # Seneca, Moral Letters (Gummere)

    cps=[];qp=[]

    for L in letters():

        paras=[x for p in L['paras'] for x in (pack(p,700) if len(p)>1400 else [p])]

        tot=sum(len(p) for p in paras)

        parts=[paras] if tot<=6500 else [[x[1] for x in g] for g in chunk([(i,p) for i,p in enumerate(paras)],3000,4800)]

        for k,pt in enumerate(parts):

            cps.append({'title':f"Seneca, Letter {L['roman']}: {L['title']}",'ref':f'Part {k+1} of {len(parts)}' if len(parts)>1 else '','text':'\n\n'.join(pt)})

        for p in paras: qp.append((f"Letters to Lucilius, {L['n']}",len(qp),p))

    lq,lt_=cands(qp); W['Seneca (Letters)']={'ch':cps,'q':lq,'qt':lt_,'paras':[p for _,_,p in qp]}

    names=list(W); print({k:(len(v['ch']),len(v['q'])) for k,v in W.items()})

    def alloc(want,avail,fill):

        q={k:min(want[k],avail[k]) for k in want}

        while sum(q.values())<N:

            q[fill]+=1

        while sum(q.values())>N: q[fill]-=1

        return q

    quota_ch=alloc({'Marcus Aurelius':80,'Epictetus (Enchiridion)':38,'Epictetus (Discourses)':85,'Seneca':70,'Seneca 

(Letters)':93},{k:len(W[k]['ch']) for k in names},'Seneca (Letters)')

    quota_q=alloc({'Marcus Aurelius':85,'Epictetus (Enchiridion)':30,'Epictetus (Discourses)':70,'Seneca':55,'Seneca (Letters)':126},{k:int(len(W[k]['q'])*0.9) for k in names},'Seneca (Letters)')

    print('chapter quota',quota_ch,'quote quota',quota_q)

    used={k:0 for k in names}; cw=[]

    for i in range(N):

        k=max(names,key=lambda k:quota_ch[k]*(i+1)/N-used[k]-(0.7 if cw and cw[-1]==k else 0)); cw.append(k); used[k]+=1

    uq={k:0 for k in names}; qw=[]

    for i in range(N):

        opts=[k for k in names if k!=cw[i]] or names

        k=max(opts,key=lambda k:quota_q[k]*(i+1)/N-uq[k]); qw.append(k); uq[k]+=1

    pick={}

    for k in names:

        n_ch=sum(1 for x in cw if x==k); idx=[round(j*(len(W[k]['ch'])-1)/max(1,n_ch-1)) for j in range(n_ch)] if n_ch>1 else [0]

        pick[k]={'ch':iter([W[k]['ch'][i] for i in idx]),

                 'q':iter(spread(W[k]['q'],W[k]['qt'],sum(1 for x in qw if x==k)))}

    cnt={k:0 for k in ORDER}; days=[]; seen_l=set()

    for i in range(N):

        c=next(pick[cw[i]]['ch']); q=next(pick[qw[i]]['q'])

        paras=W[qw[i]]['paras']; ctx=trim_ctx(paras,q['pi'],q['q']); th=theme(q['q'],ctx); n=cnt[th]; cnt[th]+=1

        T=TH[th]

        lesson=None

        for bump in range(6):

            m_=n+bump; cand_='\n\n'.join([T[2][m_%3], 'In its setting: '+ctx, 'Try this today: '+T[3][(m_//3)%2]])

            if cand_ not in seen_l: lesson=cand_; lt=T[1][m_%2]; break

        seen_l.add(lesson)

        author='Marcus Aurelius' if qw[i]=='Marcus Aurelius' else ('Seneca' if qw[i].startswith('Seneca') else 'Epictetus')

        days.append({'q':q['q'],'a':author,'w':q['lab'],'lt':lt,'l':lesson,

          'chTitle':c['title'],'chRef':c['ref'],'chBody':c['text'],'chMin':mins(c['text'])})

    json.dump(days,open(out,'w',encoding='utf-8'),ensure_ascii=False,separators=(',',':'))

    

print('wrote',out,len(days),'days;',len(set(d['q'] for d in days)),'unique quotes;',len(set(d['chBody'] for d in days)),'unique chapters;',len(set(d['l'] for d in days)),'unique lessons')

    print(cnt)

if __name__=='__main__': main(sys.argv[1] if len(sys.argv)>1 else 'stoic.json')
