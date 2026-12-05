#!/usr/bin/env bash
# High-quality render in segments (each call stays under 10 min), then one graded final.
#   bash render_hq.sh <project> seg <i>      render segment i (12 s each) -> renders/seg_<i>.mp4
#   bash render_hq.sh <project> count        print how many segments the reel needs
#   bash render_hq.sh <project> final <out>  join segments + data/mix.wav + the SecureWithVikash grade -> <out>
set -e
P=$1; MODE=$2; cd "$P"
SEG=12
DUR=$(python3 -c "import json;print(json.load(open('data/cues.json'))['duration'])")
N=$(python3 -c "import math;print(math.ceil($DUR/$SEG))")
GRADE="curves=all='0/0 0.06/0.05 0.35/0.43 0.75/0.87 1/1',eq=saturation=1.15:brightness=0.02,colorbalance=rs=-0.03:bs=0.04,unsharp=5:5:0.5,vignette=PI/8"
case $MODE in
  count) echo $N ;;
  seg) i=$3; a=$(python3 -c "print($i*$SEG)"); b=$(python3 -c "print(min(($i+1)*$SEG,$DUR))")
       mkdir -p renders; SOFTWARE_GL=1 QS='&res=0.85&aa=1&shadow=2048' FPS=24 node tools/capture.mjs video renders/seg_$i.mp4 $a $b
       echo "segment $i: $a-$b s done" ;;
  final) OUT=$3; L=renders/segs.txt; : > $L
       for i in $(seq 0 $((N-1))); do echo "file 'seg_$i.mp4'" >> $L; done
       ffmpeg -v error -y -f concat -safe 0 -i $L -i data/mix.wav -map 0:v -map 1:a -vf "$GRADE" \
         -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -r 24 -c:a aac -b:a 192k -shortest -movflags +faststart "$OUT"
       echo "final: $OUT" ;;
esac
