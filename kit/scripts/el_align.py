# Time lines from ElevenLabs word timestamps (more exact than vo_lines.py pause guessing).
# usage: python3 el_align.py <project> <atempo used, 1 if none> '[[line_start,line_end],...]'  (raw ElevenLabs seconds per script line, from creative_get_flow_run_status "words")
import json,subprocess,sys,re
P,tempo,win=sys.argv[1],float(sys.argv[2]),json.loads(sys.argv[3])
win=[[round(a/tempo,3),round(b/tempo,3)] for a,b in win]
wav=f'{P}/data/narration.wav'
dur=float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',wav],capture_output=True,text=True).stdout)
log=subprocess.run(['ffmpeg','-v','info','-i',wav,'-af','silencedetect=noise=-35dB:d=0.06','-f','null','-'],capture_output=True,text=True).stderr
st=[float(x) for x in re.findall(r'silence_start: ([0-9.]+)',log)];en=[float(x) for x in re.findall(r'silence_end: ([0-9.]+)',log)]
pauses=[[round(a,3),round(b,3)] for a,b in zip(st,en)]
subprocess.run([sys.executable,'/home/claude/securewithvikash-media/kit/scripts/align_vo.py',P,json.dumps(win),json.dumps(pauses),str(round(win[-1][1]+1.6,3))],check=True)
l=json.load(open(f'{P}/data/lines.json'));print(l['duration'],dur)
for x in l['lines']: print(round(x['start'],2),round(x['end'],2),x['text'][:50])
