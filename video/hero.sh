#!/bin/sh
# Turn the Remotion hero master into what the site serves: 900p for wide screens, a smaller middle
# crop for phones, and a poster for each. Silent H.264, faststart. Run by `npm run hero`.
# If Remotion's own headless browser crashes on start, pass the render an installed Chrome:
# --browser-executable="<path to Chrome>" --chrome-mode=chrome-for-testing
set -e
IN=out/hero-master.mp4
OUT=../public/video
X264="-an -c:v libx264 -preset slow -profile:v high -pix_fmt yuv420p -movflags +faststart"
ffmpeg -loglevel error -y -i "$IN" -vf "scale=1600:900:flags=lanczos" $X264 -crf 34 "$OUT/units.mp4" &
ffmpeg -loglevel error -y -i "$IN" -vf "crop=720:1080,scale=600:900:flags=lanczos" $X264 -crf 33 "$OUT/units-phone.mp4" &
wait
ffmpeg -loglevel error -y -ss 2 -i "$IN" -frames:v 1 -vf "scale=1280:720:flags=lanczos" out/units-poster.png
cwebp -quiet -q 50 out/units-poster.png -o "$OUT/units-poster.webp"
ls -la "$OUT"
