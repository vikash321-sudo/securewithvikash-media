import json,subprocess
d=json.load(open('/home/user/work5/edl.json'));SP=1.0
ins=[];fc=[]
for i,e in enumerate(d['edl']):
    ins+=['-i',e['src']]
    L=e['out']-e['in']
    fc.append(f"[{i}:v]trim={e['in']}:{e['out']},setpts=PTS-STARTPTS,fps=30[v{i}];[{i}:a]atrim={e['in']}:{e['out']},asetpts=PTS-STARTPTS,aresample=48000,aformat=sample_rates=48000:channel_layouts=mono,afade=t=in:d=0.012,afade=t=out:st={L-0.015:.3f}:d=0.015[a{i}]")
n=len(d['edl'])
fc.append(''.join(f'[v{i}][a{i}]' for i in range(n))+f'concat=n={n}:v=1:a=1[cv][ca]')
fc.append(f"[cv]tpad=stop_mode=clone:stop_duration=0.6[vo];[ca]apad=pad_dur=0.6,highpass=f=80,acompressor=threshold=-20dB:ratio=3:attack=5:release=80,loudnorm=I=-14:TP=-1.5:LRA=9[ao]")
subprocess.run(['ffmpeg','-v','error','-y',*ins,'-filter_complex',';'.join(fc),'-map','[vo]','-map','[ao]','-c:v','libx264','-crf','12','-preset','fast','-c:a','aac','-b:a','192k','-ar','48000','/home/user/work5/base.mp4'],check=True)
for c in d['caps']: c['s']=round(c['s']/SP,3); c['e']=round(c['e']/SP,3)
d['dur']=d['dur']/SP; json.dump(d,open('/home/user/work5/timeline.json','w'),indent=1)
print(round(d['dur'],2))
