let AC,out,nz,muted=0,beat=0,next=0;
function au(){try{if(!AC){AC=new AudioContext;out=AC.createGain();out.gain.value=muted?0:1;out.connect(AC.destination);nz=AC.createBuffer(1,AC.sampleRate,AC.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}if(AC.state=='suspended')AC.resume()}catch(e){}return AC}
function tone(f,t,d,type,v,to){const o=AC.createOscillator(),g=AC.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)}
function noise(t,d,f,v){const s=AC.createBufferSource(),b=AC.createBiquadFilter(),g=AC.createGain();s.buffer=nz;b.type='bandpass';b.frequency.value=f;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d);s.connect(b).connect(g).connect(out);s.start(t);s.stop(t+d)}
function snd(f,d=.12,type='square'){if(au()){tone(f,AC.currentTime,d,type,.1,40);noise(AC.currentTime,d*.6,f*4,.12)}}
function sfx(k){if(!au())return;const t=AC.currentTime;
if(k=='jump')tone(220,t,.15,'square',.05,520);
if(k=='step')noise(t,.05,350,.12);
if(k=='ubah')[330,440,660,880].forEach((f,i)=>tone(f,t+i*.07,.2,'triangle',.1));
if(k=='gajah'){tone(280,t+.3,.6,'sawtooth',.09,620);tone(285,t+.3,.6,'square',.04,600)}
if(k=='harimau'){tone(110,t+.3,.5,'sawtooth',.14,70);noise(t+.3,.5,300,.3)}
if(k=='air')noise(t,.6,1800,.25);
if(k=='mati')tone(900,t,.18,'square',.05,200);
if(k=='klik')tone(700,t,.05,'square',.04);
if(k=='kalah')[392,330,262,196].forEach((f,i)=>tone(f,t+i*.22,.4,'triangle',.14));
if(k=='menang')[523,659,784,1047,784,1047].forEach((f,i)=>tone(f,t+i*.14,.3,'square',.07))}
// musik: hutan (tenang) dan bos (cepat)
function music(state){if(!AC||AC.state!='running')return;const t=AC.currentTime;if(state=='diam'){next=0;return}if(next<t)next=t+.05;
while(next<t+.25){const boss=state=='bos',i=beat++,s=boss?.16:.3;
const mel=boss?[440,0,440,523,0,494,440,415,440,0,440,659,0,622,587,523]:[523,0,659,0,784,659,0,587,523,0,440,0,587,659,0,0],bas=boss?[110,110,104,98]:[131,110,87,98];
if(mel[i%16])tone(mel[i%16],next,s*1.6,boss?'square':'triangle',boss?.035:.06);
if(i%(boss?1:4)==0)tone(bas[(i>>2)%4],next,s*(boss?.9:3.5),'triangle',.12);
if(boss&&i%4==2)noise(next,.08,2000,.15);
if(!boss&&Math.random()<.05)for(let j=0;j<3;j++)tone(2200+Math.random()*600,next+j*.09,.07,'sine',.03,3400);
next+=s}}
