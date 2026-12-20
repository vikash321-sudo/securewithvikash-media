import json
SRC='/mnt/project-files/original-1080.mp4'
v=json.load(open('/home/user/work2/orig.wav.json'))
M=[('Even',[0]),('if',[1]),('you',[2]),('cover',[3]),('your',[4]),('PIN',[5]),('with',[6]),('your',[7]),('hand,',[8]),('AI',[9,10]),('can',[11]),('still',[12]),('guess',[13]),('it.',[14]),
('Researchers',[15]),('in',[16]),('Italy',[17]),('trained',[18]),('AI',[19]),('on',[20]),('videos',[21]),('of',[22]),('people',[23]),('typing',[24]),('at',[25]),('cash',[26]),('machines.',[27]),('Guess',[28]),('what?',[29]),
('Even',[30]),('with',[31]),('the',[32]),('hand',[33]),('covered,',[34]),('it',[35]),('guessed',[36]),('four',[37]),('out',[38]),('of',[39]),('ten',[40]),('PINs',[41]),('correctly,',[42]),('and',[43]),('within',[44]),('three',[45]),('tries',[46]),('only.',[47]),
('So',[48]),('tap',[49]),('to',[50]),('pay',[51]),('where',[52]),('you',[53]),('can,',[54]),('there',[55]),('is',[56]),('no',[57]),('PIN',[58]),('at',[59]),('all.',[60]),('And',[61]),('even',[62]),('if',[63]),('you',[64]),('need',[65]),('to',[66]),('type',[67]),('the',[68]),('PIN,',[69]),('always',[70]),('try',[71]),('to',[72]),('cover',[73]),('the',[74]),('whole',[75]),('keypad.',[76]),
('And',[77]),('for',[78]),('your',[79]),('phone',[80]),('in',[81]),('public,',[82]),('always',[83]),('try',[84]),('to',[85]),('unlock',[86]),('with',[87]),('face',[88]),('or',[89,90]),('fingerprint.',[91]),
('Comment',[92]),('PIN',[93]),('for',[94]),('the',[95]),('full list,',[96]),('and',[97]),('follow',[98]),('me,',[99]),('and',[100]),('share this,',[101]),('to',[102]),('understand',[103]),('one',[104,105]),('scam',[106]),('a',[107]),('day.',[108])]
assert len(v)==109
words=[]
for w,ix in M:
    a=v[ix[0]]['start'];b=v[ix[-1]]['end']
    if w=='Researchers': a=4.25
    parts=w.split(' ')
    for k,p in enumerate(parts):
        words.append((p,a+(b-a)*k/len(parts),a+(b-a)*(k+1)/len(parts)))
GAP=0.22;PRE=0.06;POST=0.08
rng=[]
for w,a,b in words:
    if rng and a-rng[-1][1]<=GAP: rng[-1][1]=b;rng[-1][2].append((w,a,b))
    else: rng.append([a,b,[(w,a,b)]])
edl=[];caps=[];t=0
for i,(a,b,wl) in enumerate(rng):
    a0=a-PRE;b0=b+POST
    if i+1<len(rng): b0=min(b0,(b+rng[i+1][0])/2)
    if i>0: a0=max(a0,(rng[i-1][1]+a)/2)
    a0=max(a0,0)
    edl.append({'clip':'orig','src':SRC,'in':round(a0,3),'out':round(b0,3),'at':round(t,3)})
    for w,x,y in wl: caps.append({'w':w,'s':round(t+x-a0,3),'e':round(t+y-a0,3)})
    t+=b0-a0
json.dump({'edl':edl,'caps':caps,'dur':t},open('/home/user/work2/edl.json','w'),indent=1)
print('dur',round(t,2),'cuts',len(edl))
