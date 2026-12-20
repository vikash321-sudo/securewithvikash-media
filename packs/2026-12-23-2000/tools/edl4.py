import json
SRC='/mnt/project-files/face-third.mp4'
v=json.load(open('/home/user/work4/v.wav.json'))
M=[('The',[0,1]),('buyer says',[2]),('they',[3]),('have',[4]),('already',[5]),('paid.',[6]),("That's",[7]),('a',[8]),('scam.',[9]),
('You',[10]),('are',[11]),('selling',[12]),('something',[13]),('online,',[14]),('and',[15]),('they',[16]),('send',[17]),('you',[18]),('a',[19]),('link,',[20]),('and',[21]),('it',[22]),('says:',[23]),('"Click',[24]),('here',[25]),('to',[26]),('collect',[27]),('your',[28]),('payment."',[29]),
('And',[30]),('it',[31]),('asks',[32,33]),('for',[34]),('your',[35]),('card details',[36]),('to',[37]),('receive',[38]),('your',[39]),('money.',[40]),
('But',[41]),('you',[42]),('never',[43]),('need',[44]),('your',[45]),('card',[46]),('to',[47]),('get',[48]),('paid.',[49]),('That',[50]),('page',[51]),('actually',[52]),('empties',[53]),('your',[54]),('account.',[55]),
('So',[56]),('only',[57]),('take',[58]),('payment',[59]),('inside',[60]),('of',[61]),('the',[62]),('app,',[63]),('or',[64]),('cash',[65]),('in',[66]),('person.',[67]),
('Comment',[68]),('SELL',[69]),('if',[70]),('you',[71]),('want',[72]),('the',[73]),('safe-selling',[74,75]),('checklist.',[76]),('Follow,',[77]),('and',[78]),('share',[79]),('with',[80]),('someone',[81]),('clearing',[82]),('out',[83]),('before',[84]),('this',[85]),('Christmas.',[86])]
assert len(v)==87
words=[]
for w,ix in M:
    a=v[ix[0]]['start'];b=v[ix[-1]]['end']
    parts=w.split(' ')
    for k,p in enumerate(parts):
        words.append((p,a+(b-a)*k/len(parts),a+(b-a)*(k+1)/len(parts)))
GAP=0.35;PRE=0.08;POST=0.14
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
_o=edl[-1]['out'];edl[-1]['out']=33.5;t+=33.5-_o
json.dump({'edl':edl,'caps':caps,'dur':t},open('/home/user/work4/edl.json','w'),indent=1)
print('dur',round(t,2),'cuts',len(edl))
