import re, html
U='/mnt/user-data/uploads/'
def rd(f): return open(U+f,encoding='utf-8',errors='replace').read().replace('\r','').split('\n')
def flow(lines): return re.sub(r'\s+',' ',' '.join(l.strip() for l in lines)).strip()
def paras(lines):
    out,cur=[],[]
    for l in lines+['']:
        if l.strip(): cur.append(l)
        elif cur: out.append(flow(cur)); cur=[]
    return out
def pack(text,target=650):
    """re-split a long blob into paragraphs at sentence ends"""
    s=re.split(r'(?<=[.!?”])\s+(?=[A-Z“‘])',text); out,cur=[],''
    for x in s:
        cur=(cur+' '+x).strip()
        if len(cur)>=target: out.append(cur); cur=''
    if cur: out.append(cur) if len(cur)>150 or not out else out.__setitem__(-1,out[-1]+' '+cur)
    return out
ROM=['I','II','III','IV','V','VI','VII','VIII','IX','X','XI','XII']
NUM={'ONE':1,'TWO':2,'THREE':3,'FOUR':4,'FIVE':5,'SIX':6,'SEVEN':7,'EIGHT':8,'NINE':9,'TEN':10,'ELEVEN':11,'TWELVE':12}

def meditations():
    ls=rd('Meditations.txt'); books={}; b=None
    for i,l in enumerate(ls):
        m=re.match(r'^BOOK (\w+)$',l.strip())
        if m and m.group(1) in NUM: b=NUM[m.group(1)]; books[b]=[]; continue
        if b and re.match(r'^(THE END|-{20,})',l.strip()) and b==12: break
        if b: books[b].append(l)
    return {b:paras(v) for b,v in books.items()}

def enchiridion():
    ls=rd('Enchiridion.txt'); i=[k for k,l in enumerate(ls) if l.startswith('1. Some things')][0]
    txt='\n'.join(ls[i:]); txt=re.split(r'\n-{20,}|\nThe Enchiridion\s*\nBy',txt)[0]
    parts=re.split(r'\n(?=\d{1,2}\. )',txt); out={}
    for p in parts:
        m=re.match(r'(\d{1,2})\. ',p)
        if m: out[int(m.group(1))]=paras(p[m.end():].split('\n'))
        if m and int(m.group(1))==53: out[53]=paras(p[m.end():].split('\n'))
    return out

def discourses():
    ls=rd('classics-mit-edu-Epictetus-discourses-mb-txt.txt'); res=[]; book=0; cur=None
    for i,l in enumerate(ls):
        m=re.match(r'^BOOK (\w+)$',l.strip())
        if m and m.group(1) in NUM: book=NUM[m.group(1)]; continue
        m=re.match(r'^Chapter (\d+)\s*$',l.strip())
        if m and book:
            cur={'book':book,'ch':int(m.group(1)),'lines':[]}; res.append(cur); continue
        if cur and re.match(r'^-{20,}',l.strip()): cur=None
        if cur: cur['lines'].append(l)
    out=[]
    for c in res:
        ps=paras(c['lines'])
        if not ps: continue
        ps=[ps[0]]+[x for p in ps[1:] for x in (pack(p,700) if len(p)>1400 else [p])]
        out.append({'book':c['book'],'ch':c['ch'],'title':ps[0],'paras':ps[1:]})
    return out

SKIP={'On Clemency','On Benefits'}
def dialogues():
    ls=rd('seneca_dialogues.txt'); titles=["To Marcia, On Consolation","On Anger","To Helvia, On Consolation","To Polybius, On Consolation","On The Shortness Of Life","On Leisure","On Peace Of Mind","On Providence","On The Firmness Of The Wise Person","On A Happy Life","On Clemency","On Benefits"]
    pos=[(i,l.strip()) for i,l in enumerate(ls) if i>30 and l.strip() in titles]
    res=[]
    for k,(i,t) in enumerate(pos):
        j=pos[k+1][0] if k+1<len(pos) else len(ls)
        if t in SKIP: continue
        secs=[]; cur=None; book=''; n=i+1
        while n<j:
            l=ls[n]; s=l.strip(); n+=1
            if '\x0c' in l or not s: continue
            m=re.match(r'^Book (One|Two|Three)$',s)
            if m: book={'One':'I','Two':'II','Three':'III'}[m.group(1)]; continue
            if re.fullmatch(r'\d{1,3}',s):
                k2=n
                while k2<j and not ls[k2].strip(): k2+=1
                nxtind=k2<j and ls[k2].startswith('  ') and not re.fullmatch(r'\d+',ls[k2].strip())
                last=secs[-1]['n'] if secs else 0
                if nxtind or not (int(s)==last+1 or int(s)==1):
                    while n<j and '\x0c' not in ls[n]: n+=1   # footnotes sit at page bottom
                    continue
                cur={'book':book,'n':int(s),'t':[]}; secs.append(cur); continue
            if re.match(r'^\d{1,3} [A-Z“\[]',s) and False: pass
            if cur is None: cur={'book':book,'n':1,'t':[]}; secs.append(cur)
            cur['t'].append(s)
        out=[]
        for c in secs:
            tx=flow(c['t'])
            tx=re.sub(r'(?<=[a-z.,;:!?’”)])\d{1,3}(?=\s|$)','',tx)
            tx=re.sub(r'(?<=[;,.:]) \d{1,2} (?=[a-z])',' ',tx)
            tx=re.sub(r'\s+',' ',tx).strip()
            if len(tx)>200: out.append({'book':c['book'],'n':c['n'],'text':tx})
        res.append({'title':t,'secs':out})
    return res
if __name__=='__main__':
    m=meditations(); print({b:len(v) for b,v in m.items()})
    e=enchiridion(); print(len(e), sum(len(' '.join(v)) for v in e.values()))
    d=discourses(); print(len(d), [len(' '.join(c['paras'])) for c in d][:20])
    s=dialogues()
    for x in s: print(x['title'], len(x['secs']), sum(len(c['text']) for c in x['secs']))
    print(s[1]['secs'][3]['book'],s[1]['secs'][3]['n'],s[1]['secs'][3]['text'][:500])

import zipfile
EPUB=U+'seneca_moral-letters-to-lucilius_richard-m-gummere.epub'
def letters():
    """Gummere's Moral Letters (public domain, Standard Ebooks edition): list of {n, roman, title, paras}"""
    z=zipfile.ZipFile(EPUB); out=[]
    names=sorted((n for n in z.namelist() if re.search(r'/letter-\d+\.xhtml$',n)),key=lambda n:int(re.search(r'letter-(\d+)',n).group(1)))
    for nm in names:
        h=z.read(nm).decode('utf-8'); n=int(re.search(r'letter-(\d+)',nm).group(1))
        title=html.unescape(re.sub(r'<[^>]+>','',re.search(r'<p epub:type="title">(.*?)</p>',h,re.S).group(1))).strip()
        roman=re.sub(r'<[^>]+>','',re.search(r'z3998:roman">(.*?)</span>',h,re.S).group(1)).strip()
        body=h.split('</hgroup>',1)[1]
        body=re.sub(r'<a[^>]*noteref[^>]*>.*?</a>','',body,flags=re.S)
        ps=[]
        for m in re.finditer(r'<p([^>]*)>(.*?)</p>',body,re.S):
            if 'salutation' in m.group(1): continue
            t=re.sub(r'<br\s*/?>',' / ',m.group(2)); t=re.sub(r'<[^>]+>','',t)
            t=html.unescape(t).replace('\ufeff','').replace('\u200b','')
            t=re.sub(r'\s+',' ',t).strip()
            if len(t)>40: ps.append(t)
        if ps: out.append({'n':n,'roman':roman,'title':title,'paras':ps})
    return out
