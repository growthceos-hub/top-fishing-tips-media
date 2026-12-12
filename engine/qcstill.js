// QC: hoja con hook + cada tip + cta, para un reel (palabras falsas)
const path=require('path'),fs=require('fs');const R=require('./render.js');const REELS7=Object.values(require(process.env.RF||'./reels7.js')).find(Array.isArray);
const {chromium}=require('playwright');const {execFileSync}=require('child_process');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
const html=`<html><head><style>@font-face{font-family:Fredoka;src:url('file://${__dirname}/fonts/Fredoka.ttf');font-weight:300 700}body{margin:0}</style></head><body><div id="r"></div></body></html>`;
fs.writeFileSync('_q.html',html);await p.goto('file://'+__dirname+'/_q.html');await p.evaluate(()=>document.fonts.load('700 50px Fredoka'));
for(const r of REELS7.filter(r=>!process.argv[2]||r.id.startsWith(process.argv[2]))){
 const words=JSON.parse(fs.readFileSync('test/w_'+r.id+'.json'));const segs=R.buildTimeline(r,words);
 const dur=words[words.length-1].end+.5;const env={mouth:new Float32Array(2000).fill(.4),dur};
 const ss=new Set(segs.map(s=>s.wi));const chs=R.chunks(words.slice(segs[1].wi),ss).filter(c=>c[0].i<segs[segs.length-1].wi);
 const ctx={reel:r,th:R.THEMES[r.theme],segs,chs,env,dur};const files=[];
 const ts=segs.map((s,i)=>i===0?2.4:s.start+1.3);
 for(const [i,t] of ts.entries()){await p.evaluate(s=>document.getElementById('r').innerHTML=s,R.frameSVG(ctx,t));const f=`test/q_${r.id}_${i}.png`;await p.screenshot({path:f,clip:{x:0,y:0,width:1080,height:1920}});files.push(f);}
 const args=[];files.forEach(f=>args.push('-i',f));
 execFileSync('ffmpeg',['-v','error','-y',...args,'-filter_complex',files.map((_,i)=>`[${i}]scale=360:-1[a${i}]`).join(';')+';'+files.map((_,i)=>`[a${i}]`).join('')+`hstack=${files.length}`,`test/sheet_${r.id}.png`]);
 files.forEach(f=>fs.unlinkSync(f));}
await b.close();})();
