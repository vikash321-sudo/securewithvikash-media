import json
SRC='/mnt/project-files/reference-earlier.mp4'
v=json.load(open('/home/user/work3/v.wav.json'))
M=[('Someone',[0]),('could',[1]),('be',[2]),('reading',[3]),('your',[4]),('WhatsApp',[5,6]),('right',[7,8]),('now,',[9]),('and',[10]),('you',[11]),('might',[12]),('never',[13]),('notice.',[14]),
('If',[15]),('anyone',[16]),('has',[17]),('scanned',[18]),('a',[19]),('code',[20]),('on',[21]),('your',[22]),('phone,',[23]),('even',[24,25]),('for',[26]),('a',[27]),('minute,',[28]),('their',[29]),('laptop',[30]),('can',[31]),('stay',[32]),('linked',[33]),('to',[34]),('your chats.',[35]),
('Check',[36]),('now.',[37]),('To',[38]),('check',[39]),('this,',[40]),('go',[41]),('to',[42]),('WhatsApp,',[43]),('Settings,',[44]),('and',[45]),('Linked',[46]),('Devices.',[47,48]),
('If',[49]),('you',[50]),('don\'t',[51]),('recognise',[52]),('any',[53,54]),('device',[55]),('there,',[56]),('tap',[57]),('it',[58]),('and',[59]),('log',[60]),('out.',[61]),('And',[62]),('you',[63]),('are',[64]),('done.',[65]),
('Comment',[66]),('LINKED',[67]),('and',[68]),('I',[69]),('will',[70]),('send',[71]),('you',[72]),('the',[73]),('steps.',[74]),('Share',[75]),('this',[76]),('to',[77]),('your',[78]),('family',[79]),('group,',[80]),('and',[81]),('follow',[82]),('me',[83]),('to',[84]),('understand',[85]),('one',[86,87]),('scam',[88]),('a day.',[89,90]),
('Tomorrow:',[91]),('the',[92]),('scam',[93]),('hitting',[94]),('people',[95]),('selling',[96]),('on',[97]),('Marketplace.',[98,99])]
assert len(v)==100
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
_o=edl[-1]['out'];edl[-1]['out']=33.88;t+=33.88-_o
json.dump({'edl':edl,'caps':caps,'dur':t},open('/home/user/work3/edl.json','w'),indent=1)
print('dur',round(t,2),'cuts',len(edl))
