const REELS7=Object.values(require(process.env.RF||'./reels7.js')).find(Array.isArray);const fs=require('fs');const {execFileSync}=require('child_process');
for(const r of REELS7){const ws=r.script.split(/\s+/);let t=.3;const out=ws.map(w=>{const o={text:w,start:t,end:t+.28};t+=.33+(/[.:?]$/.test(w)?.25:0);return o});
fs.writeFileSync('test/w_'+r.id+'.json',JSON.stringify(out));}
