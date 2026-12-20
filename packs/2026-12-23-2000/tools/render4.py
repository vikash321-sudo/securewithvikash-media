import json,subprocess,sys,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
B='/home/user/work4/';F='/home/user/securewithvikash-media/kit/fonts/'
T=json.load(open(B+'timeline.json'));caps=T['caps'];DUR=T['dur']
W,H=1080,1920;SW,SH=1080,1920;FPS=30
def font(n,s): return ImageFont.truetype(F+n,s)
PB=lambda s:font('Poppins-Bold.ttf',s); PM=lambda s:font('Poppins-Medium.ttf',s); PR=lambda s:font('Poppins-Regular.ttf',s)
SERIF=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',s)
BLUE=(62,166,255);RED=(255,84,84);GREEN=(52,199,120);WHITE=(255,255,255);MUTED=(160,174,196)
def cs(w): return next(c['s'] for c in caps if c['w'].strip('.,').lower()==w)
def csn(w,n):
    m=[c['s'] for c in caps if c['w'].strip('.,').lower()==w]; return m[n]
t_a=cs('you'); t_b=csn('and',2); t_c=cs('so'); t_comment=cs('comment'); t_share=cs('follow')-0.1
t_link=cs('link'); t_click=cs('"click'); t_card=cs('card'); t_never=cs('never'); t_empty=cs('empties'); t_take=cs('take'); t_cash=cs('cash')
t_res=t_a
print('sections',t_a,t_b,t_c,t_comment,t_share,DUR)
cues={'hit':[0.0],'whoosh':[t_a-0.15,t_b-0.15,t_c-0.15,t_comment-0.15,t_share-0.15],'pop':[t_link,t_click,t_card,t_never,t_take,t_cash,t_comment+0.05],'tick':[t_empty+0.1],'ding':[t_share+1.0]}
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
def bubble(d,x,y,w,h,txt_lines,fill,al,fonts,cols):
    d.rounded_rectangle([x,y,x+w,y+h],30,fill=fill+(al,))
    yy=y+28
    for tl,fo,co in zip(txt_lines,fonts,cols):
        d.text((x+34,yy),tl,font=fo,fill=co+(al,));yy+=fo.size+14
def panel_a(im,t):
    a=ease((t-t_a)/0.35)
    mixed_title(im,150,[('The fake ','b',WHITE),('payment link.','s',RED)],alpha=a)
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    card(lay,(70,230,1010,840))
    d.ellipse([110,265,190,345],fill=(90,108,136));d.text((150,305),'B',font=PB(40),fill=WHITE,anchor='mm')
    d.text((215,280),'Buyer',font=PB(40),fill=WHITE);d.text((215,328),'Marketplace message',font=PR(28),fill=MUTED)
    bubble(d,110,380,600,110,["I've already paid :)"],(48,62,88),255,[PM(42)],[WHITE])
    l=ease((t-t_link)/0.3)
    if l>0:
        bubble(d,110,515,840,190,['Click here to collect your payment','collect-your-payment.co'],(48,62,88),int(255*l),[PM(40),PB(40)],[WHITE,(110,180,255)])
    c=ease((t-t_click)/0.3)
    if c>0:
        d.rounded_rectangle([110,730,520,805],37,fill=(255,84,84,int(255*c)))
        d.text((315,767),'FAKE PAGE',font=PB(40),fill=(255,255,255,int(255*c)),anchor='mm')
    im.alpha_composite(lay,(0,int((1-a)*40)))
def panel_b(im,t):
    a=ease((t-t_b)/0.35)
    mixed_title(im,150,[('Your card ','b',WHITE),('to get paid?','s',RED)],alpha=a)
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    card(lay,(70,230,1010,840))
    d.text((W//2,290),'Receive your £45',font=PB(50),fill=WHITE,anchor='mm')
    fa=ease((t-t_card)/0.3)
    for i,(lab,val) in enumerate([('Card number','•••• •••• •••• ••••'),('Expiry  /  CVV','•• / ••     •••')]):
        y=350+i*130
        d.text((130,y),lab,font=PM(30),fill=MUTED)
        d.rounded_rectangle([120,y+40,960,y+110],18,fill=(30,44,68,255),outline=(255,84,84,int(255*fa)) if fa>0 else (60,80,110,255),width=3)
        d.text((150,y+75),val if fa>0 else '',font=PB(40),fill=WHITE,anchor='lm')
    n=ease((t-t_never)/0.25)
    if n>0:
        d.rounded_rectangle([130,640,950,720],40,fill=(255,84,84,int(255*n)))
        d.text((540,680),'You NEVER need your card to get paid',font=PB(38),fill=(255,255,255,int(255*n)),anchor='mm')
    e=ease((t-t_empty)/0.3)
    if e>0:
        d.text((540,780),'Your balance:  £0.00',font=PB(46),fill=(255,120,120,int(255*e)),anchor='mm')
    im.alpha_composite(lay,(0,int((1-a)*40)))
ROWS=[('Pay inside the app','Never through a link',lambda:t_take),('Or cash in person','Count it before you hand over',lambda:t_cash)]
def panel_c(im,t):
    a=ease((t-t_c)/0.35)
    mixed_title(im,150,[('Sell it ','b',WHITE),('safely.','s',GREEN)],alpha=a)
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    for i,(h,sub,tf) in enumerate(ROWS):
        y=260+i*260;ra=ease((t-tf())/0.3)
        if ra<=0:
            d.rounded_rectangle([70,y,1010,y+220],26,outline=(60,80,110,255),width=2,fill=(18,28,46,160));continue
        ox=int((1-ra)*60);al=int(255*ra)
        d.rounded_rectangle([70+ox,y,1010+ox,y+220],26,fill=(22,40,40,int(235*ra)),outline=(52,199,120,al),width=3)
        d.rounded_rectangle([105+ox,y+60,205+ox,y+160],24,fill=(62,166,255,al))
        text(d,(155+ox,y+110),str(i+1),PB(56),(255,255,255,al),'mm')
        text(d,(240+ox,y+60),h,PB(56),(255,255,255,al))
        text(d,(240+ox,y+135),sub,SERIF(46),(130,220,170,al))
        if t>tf()+0.25: check(d,940+ox,y+110,34)
    im.alpha_composite(lay,(0,int((1-a)*30)))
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
    d.text((W//2,250),'"I\'VE ALREADY PAID"',font=PB(90),fill=WHITE,anchor='mm')
    d.text((W//2,370),'= SCAM',font=PB(110),fill=RED,anchor='mm')
    d.rounded_rectangle([340,105,740,170],32,fill=(62,166,255,255))
    d.text((W//2,138),'SELLING ONLINE?',font=PB(36),fill=WHITE,anchor='mm')
    im.alpha_composite(lay)
def comment_badge(im,t):
    a=ease((t-t_comment)/0.3);lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    d.rounded_rectangle([170,110,910,270],40,fill=(62,166,255,int(240*a)))
    d.text((W//2,190),'Comment  "SELL"',font=PB(84),fill=(255,255,255,int(255*a)),anchor='mm')
    d.text((W//2,315),'for the safe-selling checklist',font=SERIF(54),fill=(255,255,255,int(255*a)),anchor='mm',stroke_width=3,stroke_fill=(0,0,0,int(180*a)))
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
    a=ease((t-t_share)/0.3);A=lambda v:int(v*a)
    d.rounded_rectangle([60,110,1020,450],36,fill=(10,16,28,A(230)),outline=(62,166,255,A(255)),width=3)
    d.text((W//2,195),'SHARE THIS',font=PB(44),fill=(62,166,255,A(255)),anchor='mm')
    d.text((W//2,285),'with someone clearing out',font=PB(60),fill=(255,255,255,A(255)),anchor='mm')
    d.text((W//2,380),'before Christmas',font=SERIF(80),fill=(255,255,255,A(255)),anchor='mm')
    follow_chip(d,t,a,t_share)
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
