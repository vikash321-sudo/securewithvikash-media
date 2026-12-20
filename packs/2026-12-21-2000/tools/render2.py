import json,subprocess,sys,math
from PIL import Image,ImageDraw,ImageFont,ImageFilter
B='/home/user/work2/';F='/home/user/securewithvikash-media/kit/fonts/'
T=json.load(open(B+'timeline.json'));caps=T['caps'];DUR=T['dur']
W,H=1080,1920;SW,SH=720,1280;FPS=30
def font(n,s): return ImageFont.truetype(F+n,s)
PB=lambda s:font('Poppins-Bold.ttf',s); PM=lambda s:font('Poppins-Medium.ttf',s); PR=lambda s:font('Poppins-Regular.ttf',s)
SERIF=lambda s:ImageFont.truetype('/usr/share/fonts/truetype/liberation/LiberationSerif-Italic.ttf',s)
BLUE=(62,166,255);RED=(255,84,84);GREEN=(52,199,120);WHITE=(255,255,255);MUTED=(160,174,196)
def cs(w): return next(c['s'] for c in caps if c['w'].strip('.,').lower()==w)
def csn(w,n):
    m=[c['s'] for c in caps if c['w'].strip('.,').lower()==w]; return m[n]
t_res=cs('researchers'); t_even2=csn('even',1); t_so=cs('so'); t_comment=cs('comment')
t_end=cs('share')-0.1
t_tap=cs('tap'); t_cover=csn('cover',1); t_phone=cs('phone'); t_within=cs('within'); t_four=cs('four')
print('sections',t_res,t_even2,t_so,t_comment,t_end,DUR)
cues={'hit':[0.0],'whoosh':[t_res-0.15,t_even2-0.15,t_so-0.15,t_comment-0.15,t_end-0.15],'pop':[cs('trained'),cs('cash'),t_within,t_tap,t_cover,t_phone,t_comment+0.05],'tick':[t_four+0.12*i for i in range(4)],'ding':[t_end+1.0]}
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
def panel_research(im,t):
    a=ease((t-t_res)/0.35)
    mixed_title(im,150,[('AI watched people ','b',WHITE),('type PINs.','s',BLUE)],alpha=a)
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    card(lay,(70,230,1010,840))
    keypad_icon(d,130,300,330,lit=(1,4,8,10) if t>cs('typing') else ())
    text(d,(530,330),'Researchers',PM(40),MUTED)
    text(d,(530,380),'in Italy',PB(64),WHITE)
    ai_a=ease((t-cs('trained'))/0.3)
    if ai_a>0:
        d.rounded_rectangle([530,490,960,570],22,fill=(62,166,255,int(60*ai_a)),outline=(62,166,255,int(255*ai_a)),width=3)
        text(d,(560,530),'AI trained on',PM(38),(255,255,255,int(255*ai_a)),'lm')
    cm=ease((t-cs('cash'))/0.3)
    if cm>0:
        text(d,(530,600),'cash machine',PB(50),(255,255,255,int(255*cm)))
        text(d,(530,660),'videos',SERIF(58),(62,166,255,int(255*cm)))
    text(d,(130,760),'Hand Me Your PIN!  ·  University of Padua',PR(30),MUTED)
    dy=int((1-a)*40);im.alpha_composite(lay,(0,dy))
def panel_stat(im,t):
    a=ease((t-t_even2)/0.35)
    mixed_title(im,150,[('Hand covered. ','b',WHITE),('Still guessed.','s',RED)],alpha=a)
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    card(lay,(70,230,1010,840))
    n=0
    if t>=t_four: n=min(4,int(1+(t-t_four)/0.12))
    # 10 PIN tiles in 2 rows
    for i in range(10):
        r,c=divmod(i,5);x=140+c*164;y=280+r*150
        hit=i<n
        d.rounded_rectangle([x,y,x+132,y+120],22,fill=((255,84,84,255) if hit else (44,60,86,255)))
        text(d,(x+66,y+60),'✕' if False else ('••••'),PB(34),WHITE,'mm')
    big=f'{n} in 10' if n else '? in 10'
    text(d,(W//2,640),big,PB(120),WHITE,'mm')
    text(d,(W//2,730),'PINs guessed correctly',PM(40),MUTED,'mm')
    w3=ease((t-t_within)/0.3)
    if w3>0:
        d.rounded_rectangle([300,770,780,830],30,fill=(255,84,84,int(255*w3)))
        text(d,(540,800),'within 3 tries',PB(38),(255,255,255,int(255*w3)),'mm')
    im.alpha_composite(lay,(0,int((1-a)*40)))
ROWS=[('Tap to pay','No PIN at all',lambda:t_tap),('Cover the whole keypad','Not just your fingers',lambda:t_cover),('Phone in public','Unlock with face or fingerprint',lambda:t_phone)]
def panel_fix(im,t):
    a=ease((t-t_so)/0.35)
    mixed_title(im,150,[('Protect your PIN ','b',WHITE),('today.','s',GREEN)],alpha=a)
    lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    for i,(h,s,tf) in enumerate(ROWS):
        y=240+i*200;ra=ease((t-tf())/0.3)
        if ra<=0:
            d.rounded_rectangle([70,y,1010,y+170],26,outline=(60,80,110,255),width=2,fill=(18,28,46,160));continue
        ox=int((1-ra)*60);al=int(255*ra)
        d.rounded_rectangle([70+ox,y,1010+ox,y+170],26,fill=(22,40,40,int(235*ra)),outline=(52,199,120,al),width=3)
        d.rounded_rectangle([105+ox,y+40,195+ox,y+130],22,fill=(62,166,255,al))
        text(d,(150+ox,y+85),str(i+1),PB(50),(255,255,255,al),'mm')
        text(d,(230+ox,y+50),h,PB(50),(255,255,255,al))
        text(d,(230+ox,y+112),s,SERIF(44),(130,220,170,al))
        if t>tf()+0.25: check(d,940+ox,y+85,32)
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
    d.rounded_rectangle([60,150,1020,470],36,fill=(10,16,28,215))
    d.text((W//2,250),'AI CAN STILL',font=PB(104),fill=WHITE,anchor='mm')
    d.text((W//2,370),'GUESS YOUR PIN',font=PB(104),fill=BLUE,anchor='mm')
    d.rounded_rectangle([360,105,720,170],32,fill=(255,84,84,255))
    d.text((W//2,138),'EVEN COVERED',font=PB(36),fill=WHITE,anchor='mm')
    im.alpha_composite(lay)
def comment_badge(im,t):
    a=ease((t-t_comment)/0.3);lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    d.rounded_rectangle([170,110,910,270],40,fill=(62,166,255,int(240*a)))
    d.text((W//2,190),'Comment  "PIN"',font=PB(84),fill=(255,255,255,int(255*a)),anchor='mm')
    d.text((W//2,315),'for the full list',font=SERIF(56),fill=(255,255,255,int(255*a)),anchor='mm',stroke_width=3,stroke_fill=(0,0,0,int(180*a)))
    im.alpha_composite(lay,(0,int((1-a)*-30)))
def end_card(im,t):
    a=ease((t-t_end)/0.3);A=lambda v:int(v*a);lay=Image.new('RGBA',(W,H),(0,0,0,0));d=ImageDraw.Draw(lay)
    d.rounded_rectangle([60,110,1020,450],36,fill=(10,16,28,A(230)),outline=(62,166,255,A(255)),width=3)
    d.text((W//2,195),'SHARE THIS',font=PB(44),fill=(62,166,255,A(255)),anchor='mm')
    d.text((W//2,285),'with someone who',font=PB(66),fill=(255,255,255,A(255)),anchor='mm')
    d.text((W//2,380),'types their PIN in public',font=SERIF(74),fill=(255,255,255,A(255)),anchor='mm')
    y0=1480;d.rounded_rectangle([120,y0,960,y0+150],30,fill=(18,28,46,A(235)),outline=(80,100,130,A(255)),width=2)
    d.rounded_rectangle([150,y0+30,240,y0+120],20,fill=(62,166,255,A(255)))
    d.polygon([(195,y0+45),(225,y0+57),(222,y0+90),(195,y0+108),(168,y0+90),(165,y0+57)],fill=(255,255,255,A(255)))
    d.text((270,y0+58),'One scam',font=PB(46),fill=(255,255,255,A(255)),anchor='lm')
    d.text((270,y0+105),'a day.',font=SERIF(44),fill=(130,190,255,A(255)),anchor='lm')
    fol=t>t_end+1.0
    d.rounded_rectangle([620,y0+38,930,y0+112],37,fill=((62,166,255,A(255)) if not fol else (40,56,80,A(255))))
    if not fol: d.text((775,y0+75),'Follow',font=PB(40),fill=(255,255,255,A(255)),anchor='mm')
    else:
        d.line([(668,y0+76),(680,y0+88),(700,y0+62)],fill=(255,255,255,A(255)),width=6,joint='curve')
        d.text((800,y0+75),'Following',font=PB(36),fill=(255,255,255,A(255)),anchor='mm')
    im.alpha_composite(lay,(0,int((1-a)*30)))
# ---------- frame compose ----------
def compose(fr,t):
    split= t_res-0.02<=t<t_comment-0.02
    if not split:
        im=fr.resize((W,H),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,40,2)).convert('RGBA')
        if t<t_res: hook_title(im,t); caption(im,t,1430,True)
        else:
            if t<t_end: comment_badge(im,t); caption(im,t,1430,True)
            else: end_card(im,t); caption(im,t,1330,True)
        return im
    im=BG.copy().convert('RGBA')
    k=BW/SW;ch=int(BH/k);cy=150
    crop=fr.crop((0,cy,SW,cy+ch)).resize((BW,BH),Image.LANCZOS).filter(ImageFilter.UnsharpMask(1.2,40,2))
    im.alpha_composite(glowl)
    im.paste(crop,(BOX[0],BOX[1]),BMASK)
    if t<t_even2: panel_research(im,t)
    elif t<t_so: panel_stat(im,t)
    else: panel_fix(im,t)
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
