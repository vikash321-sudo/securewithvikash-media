import sys,json,wave
from vosk import Model,KaldiRecognizer,SetLogLevel
SetLogLevel(-1)
m=Model(sys.argv[1])
for p in sys.argv[2:]:
    wf=wave.open(p); r=KaldiRecognizer(m,16000); r.SetWords(True)
    words=[]
    while True:
        d=wf.readframes(4000)
        if not d: break
        if r.AcceptWaveform(d): words+=json.loads(r.Result()).get('result',[])
    words+=json.loads(r.FinalResult()).get('result',[])
    json.dump(words,open(p+'.json','w'))
    print('==',p.split('/')[-1]); print(' '.join(f"{w['word']}[{w['start']:.2f}]" for w in words))
