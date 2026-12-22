#!/bin/sh
# Hero background loop: the tollway clip slowed from 30 to 24 fps (every frame is a real one, since
# interpolated frames smear the cars), cropped above the road sign. Its last 0.75s cross-fades into
# its first, so the loop has no seam. Silent. MP4 only: a VP9 version came out larger.
set -e
IN=public/clips/tollway.mp4
OUT=../public/video
mkdir -p out
ffmpeg -loglevel error -y -i "$IN" -an -filter_complex "\
[0:v]crop=1248:702:330:0,scale=1280:720:flags=lanczos,setpts=N/24/TB,fps=24,split[a][b];\
[a]trim=0.75,setpts=PTS-STARTPTS[body];[b]trim=0:0.75,setpts=PTS-STARTPTS[head];\
[body][head]xfade=transition=fade:duration=0.75:offset=3.25,format=yuv420p[v]" \
  -map "[v]" -c:v libx264 -crf 14 out/hero-master.mp4
ffmpeg -loglevel error -y -i out/hero-master.mp4 -c:v libx264 -preset slow -crf 27 -profile:v high -movflags +faststart "$OUT/hero.mp4"
ffmpeg -loglevel error -y -i out/hero-master.mp4 -frames:v 1 out/hero-poster.png
cwebp -quiet -q 50 out/hero-poster.png -o "$OUT/hero-poster.webp"
ls -la "$OUT"
