# Synthesises an original music bed + SFX (no third-party samples).
import numpy as np,json,wave,sys
SR=48000;B='/home/user/work5/'
cues=json.load(open(B+'cues.json'));DUR=float(sys.argv[1])+0.3
N=int(DUR*SR);t=np.arange(N)/SR
rng=np.random.default_rng(7)
def lp(x,fc):
    a=np.exp(-2*np.pi*fc/SR);y=np.empty_like(x);acc=0.0
    for i in range(len(x)): acc=(1-a)*x[i]+a*acc;y[i]=acc
    return y
def lpv(x,fcs):  # time-varying one-pole
    a=np.exp(-2*np.pi*fcs/SR);y=np.empty_like(x);acc=0.0
    for i in range(len(x)): acc=(1-a[i])*x[i]+a[i]*acc;y[i]=acc
    return y
def saw(f,n): ph=(np.arange(n)*f/SR)%1;return 2*ph-1
mid=lambda m:440*2**((m-69)/12)
BPM=100;beat=60/BPM;bar=4*beat
chords=[[57,60,64],[53,57,60],[48,52,55],[55,59,62]]  # Am F C G
roots=[45,41,48,43]
music=np.zeros((N,2))
# pad
pad=np.zeros(N)
for b in range(int(DUR/bar)+1):
    s=int(b*bar*SR);e=min(N,int((b+1)*bar*SR)+int(0.3*SR))
    if s>=N: break
    n=e-s;env=np.minimum(1,np.arange(n)/(0.25*SR))*np.minimum(1,(n-np.arange(n))/(0.3*SR))
    for m in chords[b%4]:
        for det in (-0.08,0,0.08): pad[s:e]+=saw(mid(m+12)*2**(det/12),n)*env*0.05
pad=lp(lp(pad,900),1400)
# pluck arp 8ths
arp=np.zeros(N);pat=[0,1,2,1,2,0,1,2]
for i in range(int(DUR/(beat/2))+1):
    s=int(i*beat/2*SR)
    if s>=N: break
    ch=chords[int(i*beat/2/bar)%4];f=mid(ch[pat[i%8]]+24);n=min(int(0.35*SR),N-s);k=np.arange(n)
    arp[s:s+n]+=np.sin(2*np.pi*f*k/SR)*np.exp(-k/(0.08*SR))*0.10
# bass + kick + hat
bass=np.zeros(N);kick=np.zeros(N);hat=np.zeros(N)
for i in range(int(DUR/beat)+1):
    s=int(i*beat*SR)
    if s>=N: break
    n=min(int(0.5*SR),N-s);k=np.arange(n)
    f=mid(roots[int(i*beat/bar)%4]);bass[s:s+n]+=np.sin(2*np.pi*f*k/SR)*np.exp(-k/(0.25*SR))*0.22
    n2=min(int(0.3*SR),N-s);k=np.arange(n2);fr=45+75*np.exp(-k/(0.03*SR))
    kick[s:s+n2]+=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-k/(0.09*SR))*0.45
    hs=int((i+0.5)*beat*SR)
    if hs<N:
        n3=min(int(0.04*SR),N-hs);nz=rng.standard_normal(n3);nz=nz-lp(nz,6000)
        hat[hs:hs+n3]+=nz*np.exp(-np.arange(n3)/(0.012*SR))*0.06
mono=pad+bass+kick
music[:,0]=mono+arp*0.8+hat*1.1;music[:,1]=mono+arp*1.2+hat*0.9
fade=np.ones(N);fo=int(0.8*SR);fade[-fo:]=np.linspace(1,0,fo);fi=int(0.05*SR);fade[:fi]=np.linspace(0,1,fi)
music*=fade[:,None];music/=np.abs(music).max()*1.25
# SFX
sfx=np.zeros((N,2))
def put(sig,at,pan=0.0):
    s=int(at*SR)
    if s<0: sig=sig[-s:];s=0
    n=min(len(sig),N-s)
    if n<=0: return
    l=np.cos((pan+1)*np.pi/4);r=np.sin((pan+1)*np.pi/4)
    if sig.ndim==1: sfx[s:s+n,0]+=sig[:n]*l*1.41;sfx[s:s+n,1]+=sig[:n]*r*1.41
    else: sfx[s:s+n]+=sig[:n]
def whoosh():
    n=int(0.55*SR);k=np.arange(n)/n;nz=rng.standard_normal(n)
    fcs=300+4500*np.sin(np.pi*k)**2;y=lpv(nz,fcs)-lpv(nz,fcs*0.35)
    env=np.sin(np.pi*np.clip(k*1.15,0,1))**2
    y=y*env;pan=np.linspace(-0.7,0.7,n)
    out=np.stack([y*np.cos((pan+1)*np.pi/4),y*np.sin((pan+1)*np.pi/4)],1)
    return out/np.abs(out).max()*0.35
def pop(f0=950):
    n=int(0.09*SR);k=np.arange(n);f=f0*(0.65+0.35*np.exp(-k/(0.015*SR)))
    return np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-k/(0.022*SR))*0.32
def tick(i):
    n=int(0.06*SR);k=np.arange(n);f=1100*2**(i*3/12)
    return (np.sin(2*np.pi*f*k/SR)+0.3*np.sin(4*np.pi*f*k/SR))*np.exp(-k/(0.012*SR))*0.25
def ding():
    n=int(0.9*SR);k=np.arange(n)
    return (np.sin(2*np.pi*1318.5*k/SR)+0.5*np.sin(2*np.pi*1975.5*k/SR)+0.25*np.sin(2*np.pi*2637*k/SR))*np.exp(-k/(0.22*SR))*0.22
def hit():
    n=int(0.8*SR);k=np.arange(n);fr=38+90*np.exp(-k/(0.04*SR))
    y=np.sin(2*np.pi*np.cumsum(fr)/SR)*np.exp(-k/(0.12*SR))*0.3
    nz=rng.standard_normal(n);nz=lp(nz,3000)*np.exp(-k/(0.03*SR))*0.15
    return y+nz
for c in cues['whoosh']: put(whoosh(),c-0.12)
for i,c in enumerate(cues['pop']): put(pop(900+60*(i%3)),c,0.15*((-1)**i))
for i,c in enumerate(cues['tick']): put(tick(i),c,0.0)
for c in cues['ding']: put(ding(),c,0.1)
for c in cues['hit']: put(hit(),c,0.0)
def wr(p,x):
    x=np.clip(x,-1,1);w=wave.open(p,'wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR)
    w.writeframes((x*32767).astype('<i2').tobytes());w.close()
wr(B+'music.wav',music);wr(B+'sfx.wav',sfx);print('ok',DUR)
