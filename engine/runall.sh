cd /tmp/claude-0/s/709321388407/scratchpad/eng
for f in vo/*.mp3; do id=$(basename $f .mp3); [ -f out/$id.mp4 ] && continue; s=$(date +%s); node render.js reels7.js $id $f words/$id.json out/$id.mp4 || echo FAIL $id; echo "$id $(( $(date +%s)-s ))s"; done
echo ALLDONE
