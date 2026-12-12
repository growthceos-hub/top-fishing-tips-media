cd /tmp/claude-0/s/709321388407/scratchpad/eng
while pgrep -f runall.sh >/dev/null; do sleep 5; done
for id in 68_pez_arana 69_herrera 70_lisa_pan 71_anzuelo_circular 72_punta_anzuelo 73_viento 74_engodo 75_cambiar_hilo 76_cebar_gusana 77_gafas_polarizadas; do [ -f out/$id.mp4 ] && continue; s=$(date +%s); node render.js reels8.js $id vo/$id.mp3 words/$id.json out/$id.mp4 || echo FAIL $id; echo "$id $(( $(date +%s)-s ))s"; done
echo ALLDONE8
