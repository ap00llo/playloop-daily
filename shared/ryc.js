/* ===== RYC cinematic patch S2-S6 (candidate; ?ryc=0 disables) ===== */
const __C=window.__RY_CTX||{};
const RYC_ON=!/([?&])ryc=0(&|$)/.test(location.search);
function RY_HOST(){const T=(__C.F&&__C.F.parts&&__C.F.parts.length)?__C.rocketTransform():null;return{
altKm:__C.F?Math.max(0,__C.F.alt)/1000:0,alt:__C.F?__C.F.alt:0,vel:__C.F?__C.F.v:0,
phase:__C.state,throttle:__C.F?__C.F.throttle:0,status:__C.F?__C.F.status:"",
rocketX:T?T.baseX:__C.W/2,rocketY:T?T.baseY:__C.H*0.74,groundY:T?T.groundY:__C.H*0.6,
lang:__C.LANG,muted:!!__C.S.muted};}
window.RY_HOST=RY_HOST;
const __q=window.RYC&&window.RYC._qLaunch;
window.RYC={t:0,shake:0,prevAltKm:0,sweep:0,ac:null,noiseGain:null,oscGain:null,voice:{},said:{},prevBest:0,musicGain:null,musicTimer:null,step:0,
grain:(()=>{const g=document.createElement("canvas");g.width=g.height=64;const x=g.getContext("2d"),d=x.createImageData(64,64);
for(let i=0;i<d.data.length;i+=4){const v=Math.random()*255|0;d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255;}
x.putImageData(d,0,0);return g;})(),
audio(){ /* S3 synthesized rumble, follows throttle, respects mute */
if(!RYC_ON||__C.S.muted)return;
try{
if(!this.ac){const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;
this.ac=new AC();const len=this.ac.sampleRate*1.5,buf=this.ac.createBuffer(1,len,this.ac.sampleRate),ch=buf.getChannelData(0);
let last=0;for(let i=0;i<len;i++){const w=Math.random()*2-1;last=(last+0.02*w)/1.02;ch[i]=last*3.2;}
const src=this.ac.createBufferSource();src.buffer=buf;src.loop=true;
const lp=this.ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=220;
this.noiseGain=this.ac.createGain();this.noiseGain.gain.value=0;
src.connect(lp);lp.connect(this.noiseGain);this.noiseGain.connect(this.ac.destination);src.start();
const osc=this.ac.createOscillator();osc.type="sawtooth";osc.frequency.value=42;
const lp2=this.ac.createBiquadFilter();lp2.type="lowpass";lp2.frequency.value=140;
this.oscGain=this.ac.createGain();this.oscGain.gain.value=0;
osc.connect(lp2);lp2.connect(this.oscGain);this.oscGain.connect(this.ac.destination);osc.start();}
if(this.ac.state==="suspended")this.ac.resume();
}catch(e){}},
audioTick(h){if(!this.ac)return;const on=RYC_ON&&!__C.S.muted&&h.phase==="flying"&&h.status==="flying";
const g=on?0.05+0.16*h.throttle:0,t=this.ac.currentTime;
try{this.noiseGain.gain.setTargetAtTime(g,t,0.12);this.oscGain.gain.setTargetAtTime(g*0.35,t,0.12);}catch(e){}},
say(k){if(!RYC_ON){this.lastSayBlocked='ryc0';return;}if(__C.S.muted){this.lastSayBlocked='muted';return;}delete this.lastSayBlocked;try{const f=(__C.LANG==="zh"?"zh-":"")+k+".mp3";
if(!this.voice[f]){this.voice[f]=new Audio("audio/"+f);this.voice[f].preload="auto";}
const a=this.voice[f];a.currentTime=0;a.volume=.9;a.play().catch(()=>{});}catch(e){}},
music(){ /* procedural score: string pad + arp + drums, intensity by altitude */
if(!RYC_ON||__C.S.muted||!this.ac||this.musicGain)return;
try{const ac=this.ac;this.musicGain=ac.createGain();this.musicGain.gain.value=0;
const lp=ac.createBiquadFilter();lp.type="lowpass";lp.frequency.value=2400;
this.musicGain.connect(lp);lp.connect(ac.destination);
const chords=[[130.81,164.81,196],[110,130.81,164.81],[87.31,110,130.81],[98,123.47,146.83]];
const tick=()=>{if(!this.musicGain)return;const h=RY_HOST(),fly=h.phase==="flying";
const inten=fly?Math.min(1,.35+h.altKm/60):.12;
this.musicGain.gain.setTargetAtTime(__C.S.muted?0:(fly?.16:.05),ac.currentTime,1.2);
const ch=chords[(this.step>>3)%4],t0=ac.currentTime+.05;
if(this.step%8===0)ch.forEach(f=>{[1,2].forEach(hm=>{const o=ac.createOscillator(),g=ac.createGain();
o.type="triangle";o.frequency.value=f*hm;o.detune.value=(Math.random()*8-4);
g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.05/hm,t0+1.4);
g.gain.linearRampToValueAtTime(0,t0+3.9);o.connect(g);g.connect(this.musicGain);o.start(t0);o.stop(t0+4);});});
const af=ch[this.step%3]*4,o=ac.createOscillator(),g=ac.createGain();
o.type="sine";o.frequency.value=af;g.gain.setValueAtTime(.05*inten,t0);
g.gain.exponentialRampToValueAtTime(.001,t0+.45);o.connect(g);g.connect(this.musicGain);o.start(t0);o.stop(t0+.5);
if(this.step%2===0){const d=ac.createOscillator(),dg=ac.createGain();d.type="sine";
d.frequency.setValueAtTime(95,t0);d.frequency.exponentialRampToValueAtTime(45,t0+.18);
dg.gain.setValueAtTime(.22*inten,t0);dg.gain.exponentialRampToValueAtTime(.001,t0+.22);
d.connect(dg);dg.connect(this.musicGain);d.start(t0);d.stop(t0+.25);}
this.step++;};
tick();this.musicTimer=setInterval(tick,469);}catch(e){}},
onLaunch(){if(!RYC_ON){this.lastSayBlocked='ryc0';return;}this.shake=__C.REDUCED?0:5;this.said={};this.prevAltKm=0;this.prevBest=__C.S.bestAlt;this.audio();this.music();this.say("liftoff");},
onEnd(){this.shake=0;this.audioTick(RY_HOST());this.settlement();
if(__C.F&&__C.F.maxAlt>this.prevBest&&this.prevBest>0)setTimeout(()=>this.say("record"),600);
else if(__C.F&&(__C.F.status==="landed"||__C.F.status==="orbit"))setTimeout(()=>this.say("landing"),600);},
settlement(){ /* S4: UPGRADE & RELAUNCH, reuses existing continue/back flow (ads/save untouched) */
if(!RYC_ON)return;
const ov=!__C.$("ovDone").classList.contains("hidden")?__C.$("ovDone"):(!__C.$("ovEnd").classList.contains("hidden")?__C.$("ovEnd"):null);
if(!ov)return;let b=ov.querySelector(".rycBtn");
if(!b){b=document.createElement("button");b.className="rycBtn";
b.onclick=()=>{const go=ov.id==="ovDone"?__C.$("nextBtn"):__C.$("backBayBtn");if(go)go.click();
setTimeout(()=>{const l=__C.$("launchBtn");if(l&&__C.state==="build")l.focus();},600);};
const row=ov.querySelector(".rowBtns");(row||ov).appendChild(b);}
b.textContent=__C.LANG==="zh"?"升级再发射 ↑":"UPGRADE & RELAUNCH ↑";},
overlay(){ /* S2 core + tier-sweep/sky-tint/build-alive */
if(!RYC_ON)return;const h=RY_HOST();this.t+=1/60;this.audioTick(h);
if(h.phase==="flying"){for(const tk of[.3,3,8,20,45,100])if(this.prevAltKm<tk&&h.altKm>=tk)this.sweep=1;this.prevAltKm=h.altKm;}
if(this.sweep>0)this.sweep=Math.max(0,this.sweep-.02);
if(h.phase==="flying"){[["cloud",3.6],["stratosphere",12],["karman",100]].forEach(m=>{
if(h.altKm>=m[1]&&!this.said[m[0]]){this.said[m[0]]=1;this.say(m[0]);}});}
__C.c.save();
if(h.phase==="build"||h.phase==="title"){
const g=__C.c.createRadialGradient(__C.W*0.82,__C.H*0.16,10,__C.W*0.82,__C.H*0.16,__C.W*0.75);
g.addColorStop(0,"rgba(255,190,90,.34)");g.addColorStop(0.35,"rgba(255,140,60,.12)");g.addColorStop(1,"rgba(255,140,60,0)");
__C.c.fillStyle=g;__C.c.fillRect(0,0,__C.W,__C.H);
const bl=.5+.5*Math.sin(this.t*5.2);__C.c.globalCompositeOperation="lighter";
const bg=__C.c.createRadialGradient(__C.W*.5,__C.H*.30,1,__C.W*.5,__C.H*.30,26+18*bl);
bg.addColorStop(0,"rgba(255,70,60,"+(.55*bl)+")");bg.addColorStop(1,"rgba(255,70,60,0)");
__C.c.fillStyle=bg;__C.c.beginPath();__C.c.arc(__C.W*.5,__C.H*.30,26+18*bl,0,6.283);__C.c.fill();
__C.c.fillStyle="rgba(230,242,255,.16)";
for(let i=0;i<12;i++){const ph=(this.t*.14+i/12)%1,vx=__C.W*.5+Math.sin(i*7+this.t)*14+ph*36,vy=__C.H*.78-ph*__C.H*.34;
__C.c.beginPath();__C.c.ellipse(vx,vy,7+ph*20,4+ph*9,0,0,6.283);__C.c.fill();}
__C.c.globalCompositeOperation="source-over";
}else if(__C.F){
const dawn=Math.max(0,1-h.altKm/18);
if(dawn>0.02){const g=__C.c.createRadialGradient(__C.W*0.82,__C.H*0.14,8,__C.W*0.82,__C.H*0.14,__C.W*0.85);
g.addColorStop(0,"rgba(255,205,110,"+(0.42*dawn)+")");g.addColorStop(1,"rgba(255,140,60,0)");
__C.c.fillStyle=g;__C.c.fillRect(0,0,__C.W,__C.H);
__C.c.globalCompositeOperation="lighter";__C.c.fillStyle="rgba(255,220,150,"+(0.05*dawn)+")";
for(let i=0;i<3;i++){const a=0.55+i*0.22+Math.sin(this.t*0.3+i)*0.02;
__C.c.beginPath();__C.c.moveTo(__C.W*0.82,__C.H*0.14);
__C.c.lineTo(__C.W*0.82-Math.cos(a)*__C.W*1.1,__C.H*0.14+Math.sin(a)*__C.W*1.1);
__C.c.lineTo(__C.W*0.82-Math.cos(a+0.07)*__C.W*1.1,__C.H*0.14+Math.sin(a+0.07)*__C.W*1.1);__C.c.closePath();__C.c.fill();}
__C.c.globalCompositeOperation="source-over";}
/* cloud layer punch-through band ~2-6 km */
const cloud=Math.exp(-Math.pow((h.altKm-3.6)/2.2,2));
if(cloud>0.04&&h.phase==="flying"){__C.c.fillStyle="rgba(245,248,255,"+(0.20*cloud)+")";
for(let i=0;i<7;i++){const cx=(i*83+((this.t*14*(i%2?1:-1))%(__C.W+160))+__C.W+160)%(__C.W+160)-80;
const cy=__C.H*0.30+((i*47)%90)-cloud*30;
__C.c.beginPath();__C.c.ellipse(cx,cy,64,17,0,0,6.283);__C.c.ellipse(cx+34,cy-9,42,14,0,0,6.283);__C.c.fill();}}
/* plume glow + camera-shake illusion via glow pulse (no transform of host draw) */
if(h.phase==="flying"&&h.status==="flying"&&h.throttle>0.05){
const fl=0.75+0.25*Math.sin(this.t*31),r=(46+38*h.throttle)*fl;
const g=__C.c.createRadialGradient(h.rocketX,h.rocketY+16,2,h.rocketX,h.rocketY+16,r);
g.addColorStop(0,"rgba(255,225,160,.50)");g.addColorStop(0.45,"rgba(255,138,61,.22)");g.addColorStop(1,"rgba(255,90,30,0)");
__C.c.globalCompositeOperation="lighter";__C.c.fillStyle=g;
__C.c.beginPath();__C.c.arc(h.rocketX,h.rocketY+16,r,0,6.283);__C.c.fill();__C.c.globalCompositeOperation="source-over";
if(this.shake>0)this.shake=Math.max(0,this.shake-0.14);}
/* speed lines */
const sp=Math.abs(h.vel);
if(h.phase==="flying"&&sp>260){__C.c.strokeStyle="rgba(255,255,255,"+Math.min(0.35,(sp-260)/1400)+")";__C.c.lineWidth=1.4;
const dir=h.vel>0?1:-1;
for(let i=0;i<12;i++){const x=(i*67+((this.t*620)%97))%__C.W,y=(i*89+((this.t*900*dir)%__C.H)+__C.H)%__C.H;
__C.c.beginPath();__C.c.moveTo(x,y);__C.c.lineTo(x,y+dir*(16+sp*0.03));__C.c.stroke();}}
}
/* vignette + grain */
const v=__C.c.createRadialGradient(__C.W/2,__C.H/2,__C.H*0.34,__C.W/2,__C.H/2,__C.H*0.78);
v.addColorStop(0,"rgba(0,0,0,0)");v.addColorStop(1,"rgba(2,6,14,.42)");
__C.c.fillStyle=v;__C.c.fillRect(0,0,__C.W,__C.H);
if(!__C.REDUCED){__C.c.globalAlpha=0.05;const ox=(Math.random()*64)|0,oy=(Math.random()*64)|0;
for(let x=-ox;x<__C.W;x+=64)for(let y=-oy;y<__C.H;y+=64)__C.c.drawImage(this.grain,x,y);__C.c.globalAlpha=1;}
__C.c.restore();}
};
if(__q)window.RYC.onLaunch();
