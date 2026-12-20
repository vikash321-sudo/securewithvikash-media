import json,subprocess,sys,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
B='/home/user/work3/';F='/home/user/securewithvikash-media/kit/fonts/'
T=json.load(open(B+'timeline.json'));caps=T['caps'];DUR=T['dur']
W,H=1080,1920;SW,SH=1080,1920;FPS=30
def font(n,s): return ImageFont.truetype(F+n,s)
PB=lambda s:font('Poppins-Bold.ttf',s); PM=lambda s:font('Poppins-Medium.ttf',s); PR=lambda s:font('Poppins-Regular.ttf',s)
SERIF=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',s)
BLUE=(62,166,255);RED=(255,84,84);GREEN=(52,199,120);WHITE=(255,255,255);MUTED=(160,174,196)
def cs(w): return next(c['s'] for c in caps if c['w'].strip('.,').lower()==w)
def csn(w,n):
    m=[c['s'] for c in caps if c['w'].strip('.,').lower()==w]; return m[n]
t_a=cs('if'); t_b=cs('check'); t_c=csn('if',1); t_comment=cs('comment'); t_share=cs('share')-0.1; t_tom=cs('tomorrow:')-0.1
t_scan=cs('scanned'); t_lap=cs('laptop'); t_wa=csn('whatsapp',1); t_set=cs('settings'); t_lnk=csn('linked',1); t_tap=cs('tap'); t_logout=cs('log'); t_done=cs('done')
t_res=t_a
print('sections',t_a,t_b,t_c,t_comment,t_share,t_tom,DUR)
cues={'hit':[0.0],'whoosh':[t_a-0.15,t_b-0.15,t_c-0.15,t_comment-0.15,t_share-0.15,t_tom-0.15],'pop':[t_scan,t_lap,t_wa,t_set,t_lnk,t_tap,t_comment+0.05],'tick':[t_logout+0.2],'ding':[t_share+1.0]}
json.dump(cues,open(B+'cues.json','w'))
# ---------- caption groups ----------
groups=[];cur=[]
for c in caps:
    cur.append(c)
    if len(cur)>=3 or c['w'][-1] in ',.?' :
        groups.append(cur);cur=[]
if cur: groups.append(cur)
def ease(x): x=max(0,min(1,x)); return 1-(1-x)**3
# ---------- static backgrounds ----------
def grad():
    im=Image.new('RGB',(W,H));d=ImageDraw.Draw(im)
    for y in range(H):
        k=y/H; d.line([(0,y),(W,y)],fill=(int(16-6*k),int(26-10*k),int(44-14*k)))
    glow=Image.new('L',(W,H),0);ImageDraw.Draw(glow).ellipse([140,980,940,1980],fill=70)
    glow=glow.filter(ImageFilter.GaussianBlur(140))
    im.paste(Image.new('RGB',(W,H),(30,90,170)),(0,0),glow)
    return im
BG=grad()
BOX=(70,1070,1010,1840)
def rmask(w,h,r):
    m=Image.new('L',(w,h),0);ImageDraw.Draw(m).rounded_rectangle([0,0,w-1,h-1],r,fill=255);return m
BW,BH=BOX[2]-BOX[0],BOX[3]-BOX[1];BMASK=rmask(BW,BH,34)
glowl=Image.new('RGBA',(W,H),(0,0,0,0));gd=ImageDraw.Draw(glowl)
gd.rounded_rectangle([BOX[0]-6,BOX[1]-6,BOX[2]+6,BOX[3]+6],40,outline=(62,166,255,200),width=10)
glowl=glowl.filter(ImageFilter.GaussianBlur(14))
ImageDraw.Draw(glowl).rounded_rectangle([BOX[0]-2,BOX[1]-2,BOX[2]+2,BOX[3]+2],36,outline=(110,190,255,255),width=4)
def card(im,box,r=28,fill=(22,34,54,235),outline=(60,80,110,255),w=2):
    d=ImageDraw.Draw(im);d.rounded_rectangle(box,r,fill=fill,outline=outline,width=w)
def mixed_title(im,y,parts,size=66,alpha=1.0,cx=W//2):
    # parts: [(text,'b'|'s',color)]
    fs=[PB(size) if k=='b' else SERIF(int(size*1.12)) for _,k,_ in parts]
    ws=[f.getlength(t) for (t,_,_),f in zip(parts,fs)];x=cx-sum(ws)/2
    lay=Image.new('RGBA',(W,size*2),(0,0,0,0));d=ImageDraw.Draw(lay)
    for (t,k,c),f,w in zip(parts,fs,ws):
        d.text((x,size*1.1),t,font=f,fill=c,anchor='ls');x+=w
    if alpha<1: lay.putalpha(lay.getchannel('A').point(lambda a:int(a*alpha)))
    im.alpha_composite(lay,(0,int(y-size*1.1)))
def text(d,xy,s,f,fill,anchor='la'): d.text(xy,s,font=f,fill=fill,anchor=anchor)
def check(d,cx,cy,r,col=GREEN):
    d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=col)
    d.line([(cx-r*.45,cy),(cx-r*.1,cy+r*.38),(cx+r*.5,cy-r*.35)],fill=WHITE,width=max(3,int(r*.22)),joint='curve')
def keypad_icon(d,x,y,s,lit=()):
    k=s/3.6
    for i in range(12):
        r,c=divmod(i,3);bx=x+c*k*1.2;by=y+r*k*1.2
        on=i in lit
        d.rounded_rectangle([bx,by,bx+k,by+k],k*.22,fill=(BLUE if on else (44,60,86)))
        lbl='123456789*0#'[i]
        d.text((bx+k/2,by+k/2),lbl,font=PB(int(k*.5)),fill=WHITE,anchor='mm')
# ---------- panels ----------
def phone_icon(d,x,y,w,h,col=(44,60,86),al=255):
    d.rounded_rectangle([x,y,x+w,y+h],w*0.18,fill=col+(al,),outline=(120,140,170,al),width=3)
    d.rounded_rectangle([x+w*0.35,y+8,x+w*0.65,y+18],5,fill=(15,22,36,al))
def laptop_icon(d,x,y,w,h,col=(44,60,86),al=255):
    d.rounded_rectangle([x+w*0.1,y,x+w*0.9,y+h*0.72],12,fill=col+(al,),outline=(120,140,170,al),width=3)
    d.rounded_rectangle([x,y+h*0.74,x+w,y+h*0.86],8,fill=(90,108,136,al))
def qr(d,x,y,s,al=255):
    rnd=[1,0,1,1,0,1,0,0,1,1,1,0,1,0,1,0,0,1,1,0,1,1,0,1,0,1,1,0,0,1,0,1,1,0,1,0,1]
    c=s/7
    d.rectangle([x,y,x+s,y+s],fill=(255,255,255,al))
    for i in range(7):
        for j in range(7):
            corner=(i<2 and j<2) or (i<2 and j>4) or (i>4 and j<2)
            if corner or rnd[(i*7+j)%len(rnd)]: d.rectangle([x+j*c+3,y+i*c+3,x+(j+1)*c-1,y+(i+1)*c-1],fill=(15,22,36,al))
def panel_a(im,t):
    a=ease((t-t_a)/0.35)
    mixed_title(im,150,[('One scan. ','b',WHITE),('Still linked.','s',RED)],alpha=a)
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    card(lay,(70,230,1010,840))
    phone_icon(d,140,320,170,300,col=(37,170,90))
    text(d,(225,470),'💬',PB(10),WHITE)
    d.text((225,470),'Your',font=PB(34),fill=WHITE,anchor='mm');d.text((225,515),'WhatsApp',font=PB(30),fill=WHITE,anchor='mm')
    q=ease((t-t_scan)/0.3)
    if q>0: qr(d,450,370,180,int(255*q))
    l=ease((t-t_lap)/0.3)
    laptop_icon(d,700,360,260,200,al=int(90+165*l))
    d.text((830,600),'Their laptop',font=PM(34),fill=(255,255,255,int(120+135*l)),anchor='mm')
    if l>0:
        for i in range(8):
            x=320+i*48
            if x/1000<l+0.3: d.ellipse([x,655,x+16,671],fill=(255,84,84,int(255*l)))
        d.rounded_rectangle([380,700,700,770],35,fill=(255,84,84,int(255*l)))
        d.text((540,735),'STILL LINKED',font=PB(36),fill=(255,255,255,int(255*l)),anchor='mm')
    im.alpha_composite(lay,(0,int((1-a)*40)))
STEPS=[('Open WhatsApp','',lambda:t_wa),('Settings','Tap the cog or ⋮ menu',lambda:t_set),('Linked devices','See every laptop on your chats',lambda:t_lnk)]
def panel_b(im,t):
    a=ease((t-t_b)/0.35)
    mixed_title(im,150,[('Check it ','b',WHITE),('right now.','s',BLUE)],alpha=a)
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    for i,(h,sub,tf) in enumerate(STEPS):
        y=240+i*200;ra=ease((t-tf())/0.3)
        if ra<=0:
            d.rounded_rectangle([70,y,1010,y+170],26,outline=(60,80,110,255),width=2,fill=(18,28,46,160));continue
        ox=int((1-ra)*60);al=int(255*ra)
        d.rounded_rectangle([70+ox,y,1010+ox,y+170],26,fill=(22,34,54,int(235*ra)),outline=(62,166,255,al),width=3)
        d.rounded_rectangle([105+ox,y+40,195+ox,y+130],22,fill=(62,166,255,al))
        text(d,(150+ox,y+85),str(i+1),PB(50),(255,255,255,al),'mm')
        if i==1: sub='Tap your profile or the menu'
        text(d,(230+ox,y+(50 if sub else 85)),h,PB(54),(255,255,255,al),'la' if sub else 'lm')
        if sub: text(d,(230+ox,y+115),sub,SERIF(42),(150,200,255,al))
    im.alpha_composite(lay,(0,int((1-a)*30)))
def panel_c(im,t):
    a=ease((t-t_c)/0.35)
    mixed_title(im,150,[("Don't know it? ",'b',WHITE),('Log out.','s',GREEN)],alpha=a)
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    card(lay,(70,230,1010,840))
    text(d,(120,270),'LINKED DEVICES',PB(34),MUTED)
    # row 1 known
    d.rounded_rectangle([110,330,970,480],22,fill=(30,44,68,255))
    laptop_icon(d,135,360,110,90);text(d,(275,365),'Your laptop',PB(44),WHITE);text(d,(275,420),'Active today',PR(34),MUTED)
    # row 2 unknown
    out=t>=t_logout+0.15;sel=t>=t_tap
    rc=(60,24,30,255) if not out else (20,50,36,255);oc=(255,84,84,255) if not out else (52,199,120,255)
    d.rounded_rectangle([110,510,970,660],22,fill=rc,outline=oc,width=4 if sel or out else 2)
    laptop_icon(d,135,540,110,90,col=(90,40,48) if not out else (30,80,56))
    text(d,(275,545),'Unknown · Windows',PB(44),WHITE);text(d,(275,600),'Logged out' if out else 'Active now',PR(34),(130,220,170) if out else (255,150,150))
    if out: check(d,915,585,34)
    elif sel: d.text((915,585),'?',font=PB(60),fill=(255,84,84),anchor='mm')
    if sel:
        b=(52,199,120) if out else (255,84,84)
        d.rounded_rectangle([300,700,780,790],45,fill=b+(255,))
        d.text((540,745),'Logged out ✓'.replace(' ✓','') if out else 'Log out',font=PB(46),fill=WHITE,anchor='mm')
    if t>=t_done: d.text((540,815),'Done.',font=SERIF(40),fill=(130,220,170),anchor='mm')
    im.alpha_composite(lay,(0,int((1-a)*40)))
# ---------- captions ----------
def caption(im,t,y,chip):
    g=next((g for g in groups if g[0]['s']-0.05<=t<g[-1]['e']+0.25),None)
    if not g: return
    f=PB(76);sp=f.getlength(' ')
    words=[c['w'].upper() for c in g];ws=[f.getlength(w) for w in words]
    tot=sum(ws)+sp*(len(ws)-1)
    pop=ease((t-g[0]['s']+0.05)/0.12);sc=0.85+0.15*pop
    lay=Image.new('RGBA',(int(tot+80),140),(0,0,0,0));d=ImageDraw.Draw(lay)
    if chip: d.rounded_rectangle([0,6,tot+79,134],30,fill=(10,16,28,190))
    x=40
    for c,w,wl in zip(g,words,ws):
        act=c['s']<=t
        col=BLUE if (act and (t<c['e']+0.05 or c is g[-1])) and c['s']<=t else WHITE
        if c['s']<=t<c['e']+0.08: col=BLUE
        elif act: col=WHITE
        else: col=(255,255,255,150)
        d.text((x,72),w,font=f,fill=col,anchor='lm',stroke_width=6,stroke_fill=(0,0,0,255))
        x+=wl+sp
    if sc<1: lay=lay.resize((int(lay.width*sc),int(lay.height*sc)),Image.LANCZOS)
    s=tot+80
    if s>W-40:
        k=(W-40)/lay.width;lay=lay.resize((int(lay.width*k),int(lay.height*k)),Image.LANCZOS)
    im.alpha_composite(lay,(W//2-lay.width//2,int(y-lay.height//2)))
# ---------- full-frame overlays ----------
def hook_title(im,t):
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    d.rounded_rectangle([50,150,1030,470],36,fill=(10,16,28,215))
    d.text((W//2,250),'IS SOMEONE READING',font=PB(84),fill=WHITE,anchor='mm')
    d.text((W//2,370),'YOUR WHATSAPP?',font=PB(100),fill=(37,211,102),anchor='mm')
    d.rounded_rectangle([330,105,750,170],32,fill=(255,84,84,255))
    d.text((W//2,138),'CHECK IN 10 SECONDS',font=PB(34),fill=WHITE,anchor='mm')
    im.alpha_composite(lay)
def comment_badge(im,t):
    a=ease((t-t_comment)/0.3);lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    d.rounded_rectangle([130,110,950,270],40,fill=(62,166,255,int(240*a)))
    d.text((W//2,190),'Comment  "LINKED"',font=PB(80),fill=(255,255,255,int(255*a)),anchor='mm')
    d.text((W//2,315),"and I'll send you the steps",font=SERIF(56),fill=(255,255,255,int(255*a)),anchor='mm',stroke_width=3,stroke_fill=(0,0,0,int(180*a)))
    im.alpha_composite(lay,(0,int((1-a)*-30)))
def follow_chip(d,t,a,t0):
    A=lambda v:int(v*a);y0=1480
    d.rounded_rectangle([120,y0,960,y0+150],30,fill=(18,28,46,A(235)),outline=(80,100,130,A(255)),width=2)
    d.rounded_rectangle([150,y0+30,240,y0+120],20,fill=(62,166,255,A(255)))
    d.polygon([(195,y0+45),(225,y0+57),(222,y0+90),(195,y0+108),(168,y0+90),(165,y0+57)],fill=(255,255,255,A(255)))
    d.text((270,y0+58),'One scam',font=PB(46),fill=(255,255,255,A(255)),anchor='lm')
    d.text((270,y0+105),'a day.',font=SERIF(44),fill=(130,190,255,A(255)),anchor='lm')
    fol=t>t0+1.0
    d.rounded_rectangle([620,y0+38,930,y0+112],37,fill=((62,166,255,A(255)) if not fol else (40,56,80,A(255))))
    if not fol: d.text((775,y0+75),'Follow',font=PB(40),fill=(255,255,255,A(255)),anchor='mm')
    else:
        d.line([(668,y0+76),(680,y0+88),(700,y0+62)],fill=(255,255,255,A(255)),width=6,joint='curve')
        d.text((800,y0+75),'Following',font=PB(36),fill=(255,255,255,A(255)),anchor='mm')
def end_card(im,t):
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    if t<t_tom:
        a=ease((t-t_share)/0.3);A=lambda v:int(v*a)
        d.rounded_rectangle([60,110,1020,450],36,fill=(10,16,28,A(230)),outline=(62,166,255,A(255)),width=3)
        d.text((W//2,195),'SHARE THIS',font=PB(44),fill=(62,166,255,A(255)),anchor='mm')
        d.text((W//2,285),'with your',font=PB(66),fill=(255,255,255,A(255)),anchor='mm')
        d.text((W//2,380),'family group',font=SERIF(80),fill=(255,255,255,A(255)),anchor='mm')
        follow_chip(d,t,a,t_share)
        im.alpha_composite(lay,(0,int((1-a)*30)))
    else:
        a=ease((t-t_tom)/0.3);A=lambda v:int(v*a)
        d.rounded_rectangle([60,110,1020,450],36,fill=(10,16,28,A(235)),outline=(255,180,60,A(255)),width=3)
        d.text((W//2,195),'TOMORROW',font=PB(44),fill=(255,180,60,A(255)),anchor='mm')
        d.text((W//2,285),'The scam hitting people',font=PB(62),fill=(255,255,255,A(255)),anchor='mm')
        d.text((W//2,380),'selling on Marketplace',font=SERIF(76),fill=(255,255,255,A(255)),anchor='mm')
        follow_chip(d,t,1.0,t_share)
        im.alpha_composite(lay,(0,int((1-a)*30)))
# ---------- frame compose ----------
def compose(fr,t):
    split= t_a-0.02<=t<t_comment-0.02
    if not split:
        im=(fr if fr.size==(W,H) else fr.resize((W,H),Image.LANCZOS)).convert('RGBA')
        if t<t_a: hook_title(im,t); caption(im,t,1430,True)
        elif t<t_share: comment_badge(im,t); caption(im,t,1430,True)
        else: end_card(im,t); caption(im,t,1330,True)
        return im
    im=BG.copy().convert('RGBA')
    k=BW/SW;ch=int(BH/k);cy=300
    crop=fr.crop((0,cy,SW,cy+ch)).resize((BW,BH),Image.LANCZOS)
    im.alpha_composite(glowl)
    im.paste(crop,(BOX[0],BOX[1]),BMASK)
    if t<t_b: panel_a(im,t)
    elif t<t_c: panel_b(im,t)
    else: panel_c(im,t)
    caption(im,t,960,False)
    return im
if __name__=='__main__':
    if len(sys.argv)>1 and sys.argv[1]=='stills':
        for ts in map(float,sys.argv[2:]):
            raw=subprocess.run(['ffmpeg','-v','error','-ss',str(ts),'-i',B+'base.mp4','-frames:v','1','-f','rawvideo','-pix_fmt','rgb24','-'],capture_output=True).stdout
            compose(Image.frombytes('RGB',(SW,SH),raw),ts).convert('RGB').save(B+f'st_{ts}.jpg',quality=85)
        sys.exit()
    dec=subprocess.Popen(['ffmpeg','-v','error','-i',B+'base.mp4','-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
    enc=subprocess.Popen(['ffmpeg','-v','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-map','0:v','-c:v','libx264','-preset','medium','-crf','18','-pix_fmt','yuv420p','-profile:v','high',B+'video.mp4'],stdin=subprocess.PIPE)
    i=0;n=SW*SH*3
    while True:
        b=dec.stdout.read(n)
        if len(b)<n: break
        enc.stdin.write(compose(Image.frombytes('RGB',(SW,SH),b),i/FPS).convert('RGB').tobytes());i+=1
    enc.stdin.close();enc.wait();print('frames',i)
