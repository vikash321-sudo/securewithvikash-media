import json
SRC='/mnt/project-files/face-fourth.mp4'
v=json.load(open('/home/user/work5/v.wav.json'))
M=[('Turn',[0]),('this',[1]),('on',[2]),('before',[3]),('your',[4]),('phone',[5]),('gets',[6]),('snatched.',[7]),
('Thieves',[8]),('watch',[9]),('you',[10]),('type',[11]),('your',[12]),('password,',[13]),('and',[14]),('grab',[15]),('your',[16]),('phone,',[17]),('and',[18]),('change',[19]),('the',[20]),('password',[21]),('and',[22]),('lock',[23]),('you',[24]),('out.',[25]),
('For',[26]),('iPhone,',[27]),('go',[28]),('to',[29]),('Settings,',[30]),('Face ID',[31]),('and',[32]),('Passcode,',[33]),('and',[34]),('then',[35]),('turn',[36]),('on',[37]),('the',[38]),('Stolen',[39]),('Device',[40,41]),('Protection.',[42]),('And',[43]),('now',[44]),('they',[45]),('would',[46]),('need',[47]),('your',[48]),('face',[49]),('to',[50]),('change',[51]),('anything',[52]),('important.',[53]),
('And',[54]),('for',[55]),('Android,',[56]),('search',[57]),('Settings',[58]),('for',[59]),('"Theft',[60]),('Protection",',[61,62]),('and',[63]),('turn',[64]),('on',[65]),('Theft',[66]),('Detection',[67,68]),('Lock.',[69]),
('Comment',[70,71]),('STOLEN',[72,73]),('for',[74]),('both',[75]),('steps,',[76]),('and',[77]),('send',[78]),('this',[79]),('to',[80]),('someone',[81]),('who',[82]),('is',[83]),('always',[84]),('on',[85]),('their',[86]),('phone',[87]),('during',[88]),('bus',[89]),('and',[90]),('train.',[91])]
assert len(v)==92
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
_o=edl[-1]['out'];edl[-1]['out']=34.65;t+=34.65-_o
json.dump({'edl':edl,'caps':caps,'dur':t},open('/home/user/work5/edl.json','w'),indent=1)
print('dur',round(t,2),'cuts',len(edl))
