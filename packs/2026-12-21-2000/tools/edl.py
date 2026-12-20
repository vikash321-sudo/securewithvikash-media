# Builds cut list from vosk word timings with corrected caption words.
import json
W=lambda n: json.load(open(f'/home/user/work/wav/raw-{n}.wav.json'))
U='/mnt/user-data/uploads/'
SRC={'01':U+'6676732e-raw-01.mp4','02':U+'603709d6-raw-02.mp4','03':U+'56e2def1-raw-03.mp4','04':U+'cc1e8e10-raw-04.mp4','05':U+'0d5bcb1b-raw-05.mp4','06':U+'4fd5daf6-raw-06.mp4','08':U+'de7abc5d-raw-08.mp4','09':U+'4ad155b6-raw-09.mp4'}
# (clip, [(caption word, start, end)])
def fromv(n,i0,i1,words):
    v=W(n)[i0:i1+1]; assert len(v)==len(words),(n,len(v),len(words))
    return [(w,x['start'],x['end']) for w,x in zip(words,v)]
S=[]
v=W('02')
S.append(('01',fromv('01',0,8,'Even if you cover your PIN with your hand,'.split())+[('AI',5.34,5.62),('can',5.62,5.97),('still',5.97,6.17),('guess',6.18,6.45),('it.',6.45,6.78)]))
S.append(('03',[('Researchers',2.72,3.40),('in',3.40,3.60),('Italy',3.60,4.23),('trained',4.38,4.65),('AI',4.66,4.95),('on',5.01,5.19),('videos',5.19,5.64),('of',5.64,5.85),('people',5.85,6.39),('typing',6.63,7.05),('at',7.05,7.26),('cash',7.26,7.59),('machines.',7.60,8.19)]))
S.append(('04',fromv('04',2,10,'Even with the hand covered, it guessed four out'.split())+[('of',6.51,6.66),('ten',6.66,7.08),('PINs',7.11,7.41),('correctly',7.41,8.16)]))
S.append(('05',[('and',2.34,2.58),('within',2.58,3.00),('three',3.00,3.33),('tries',3.33,3.75),('only.',3.75,4.23)]))
S.append(('06',fromv('06',0,28,"So tap to pay where you can, there's no PIN at all. And even if you need to type the PIN, always try to cover the whole keypad.".split())))
S.append(('08',[('And',7.98,8.16),('for',8.16,8.34),('your',8.34,8.46),('phone',8.46,8.75),('in',8.75,9.03),('public,',9.03,9.57)]+fromv('08',7,14,'always try to unlock with face or fingerprint.'.split())))
S.append(('09',[('Comment',5.91,6.33),('PIN',6.39,6.66),('for',6.66,6.99),('the',7.00,7.11),('full',7.11,7.45),('list,',7.45,7.71),('and',7.92,8.11),('follow',8.13,8.49),('me,',8.49,8.82),('and',8.94,9.12),('share',9.40,9.80),('this',9.95,10.17),('',10.17,11.97)]))
GAP=0.20; PRE=0.06; POST=0.08; KEEP=0.10
edl=[];caps=[];t=0.0
for n,ws in S:
    rng=[]
    for w,a,b in ws:
        if rng and a-rng[-1][1]<=GAP: rng[-1][1]=b; rng[-1][2].append((w,a,b))
        else: rng.append([a,b,[(w,a,b)]])
    for i,(a,b,wl) in enumerate(rng):
        a0=a-PRE; b0=b+POST
        if i+1<len(rng): b0=min(b0,(b+rng[i+1][0])/2)
        if i>0: a0=max(a0,(rng[i-1][1]+a)/2)
        edl.append({'clip':n,'src':SRC[n],'in':round(a0,3),'out':round(b0,3),'at':round(t,3)})
        for w,x,y in wl:
            if w: caps.append({'w':w,'s':round(t+x-a0,3),'e':round(t+y-a0,3),'clip':n})
        t+=b0-a0
json.dump({'edl':edl,'caps':caps,'dur':t},open('/home/user/work/build/edl.json','w'),indent=1)
print('dur',round(t,2),'cuts',len(edl))
for e in edl: print(e)
