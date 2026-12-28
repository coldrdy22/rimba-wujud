let kunci6=0,lawan=0;
const loadCh6=()=>{for(const k of['gorI','gorR','gorL','gorG','gorB','gor2','adg_pukul','adg_suntik','adg_naik','lab']){I[k]=new Image;I[k].src='assets/'+k+'.webp'}
for(let n=56;n<88;n++){I['e'+n]=new Image;I['e'+n].src='assets/e'+n+'.webp'}
ALTAR[6]=[400,2900,4700,6500,8300,10400];D.tamat5[D.tamat5.length-1]=[0,'Chapter 5 selesai','Lanjut ke Chapter 6: Lab Profesor.'];
Object.assign(D,{c6:[[0,'Chapter 6','Lab Profesor'],[0,'Raka','Lab ini... di dalam istana. Di sinilah semua serum dibuat.'],[0,'Profesor','Selamat datang, Subjek Raka! Para penguasa sudah kubangkitkan kembali. Kalahkan mereka kalau bisa.']],
gorila:[['adg_naik','',''],[0,'Profesor','Kenalkan karya terbaikku. Kali ini aku sendiri yang menunggangnya!'],[0,'Raka','Semua wujudku untuk ini. Selesaikan sekarang!']],
suntik:[[0,'Profesor','Tidak mungkin! Kalau begitu... dosis penuh!'],['adg_suntik','',''],[0,'Profesor','Hahaha... eh? Hei, TURUNKAN AKU!'],['adg_pukul','',''],[0,'Raka','Gorila itu tidak bisa dikendalikan lagi. Fase kedua!']],
tamat6:[[0,'Profesor','Percobaanku... justru subjek pertamaku yang... mengalahkanku...'],[0,'Raka','Aku bukan percobaanmu. Hutan ini sudah bebas.'],[0,'TAMAT','Terima kasih sudah bermain Rimba Wujud.']]})};
// urutan arena: [posisi, pasukan]
const ARENA=[[650,()=>{ant(1050);ant(1250);acid(1400)}],[1500,()=>{alpha(2100);queen(2450)}],[3300,()=>{kroco(3800);kroco(4000);raja(4300)}],
[5100,()=>{rat(5550,'pentung');rat(5700,'panah');rat(5850,'perisai');rat(6200,'rtikus')}],[6900,()=>{fly(7400,'nyamuk',300);fly(7550,'nyair',360);fly(8000,'nyratu',330)}],
[8700,()=>{beast(9150,'mw');beast(9300,'aw');beast(9800,'manti')}],[10800,()=>gorila(11500)]];
function ch6Trigger(){ARENA.forEach(([x,isi],n)=>{if(!seen['a'+n]&&p.x>x&&!E.some(e=>e.boss)){seen['a'+n]=1;kunci6=x+1300;isi();if(n==6){lawan=1;say('gorila');ov()}}});
// arena tidak bisa dilompati: kalau yang sebelumnya belum selesai, tertahan di depan
const i=ARENA.findIndex((a,n)=>!seen['a'+n]);if(i>=0&&E.some(e=>e.boss))p.x=Math.min(p.x,kunci6)}
const lock6=()=>E.some(e=>e.boss)?kunci6:0;
// ---------- gorila + profesor ----------
function gorila(x){kind(x,360,1800,{gor:1,boss:1,fase:1,max:1800,cd:90,at:0,n:0})}
const mata=e=>({x:e.x+e.face*e.sz*.2,y:e.y-e.sz*(e.fase==1?.5:.62)});
function gorAI(e){const dx=p.x-e.x,d=Math.abs(dx),dua=e.fase==2;e.atk=false;e.flash--;e.cd--;e.move=0;if(e.stun>0){e.stun--;e.at=0;return}
if(e.at){e.at++;const m=e.mode;
if(m=='laser'){const o=mata(e);if(e.at==28){e.tx=p.x;e.ty=p.y-60;snd(1400,.5,'sawtooth')}if(e.at>=40&&e.at<64){const vx=e.tx-o.x,vy=e.ty-o.y,L=Math.hypot(vx,vy)||1,px=p.x-o.x,py=p.y-60-o.y,t=(px*vx+py*vy)/L;if(t>0&&Math.abs(px*vy-py*vx)/L<38)hurt(e,dua?22:16)}}
else if(m=='tinju'&&e.at==36){efek(dua?83:64,e.x+e.face*e.sz*.45,e.y-90,dua?340:260,24,{face:e.face});shake=14;snd(100,.3,'sawtooth');if(d<e.sz*.75&&dx*e.face>0&&p.y>floor(p.x)-150)hurt(e,dua?26:18)}
else if(m=='tembak'&&e.at>=30&&e.at%10==0&&e.at<=50){Q.push({x:e.x+e.face*90,y:e.y-e.sz*.62,vx:e.face*9,vy:(p.y-60-(e.y-e.sz*.62))/Math.max(20,d/9),t:120,d:10,fxi:61,e});snd(900,.1)}
else if(m=='batu'&&e.at==34){for(const k of[.8,1.15])Q.push({x:e.x+e.face*80,y:e.y-e.sz*.6,vx:e.face*Math.max(4,d/55*k),vy:(p.y-50-(e.y-e.sz*.6))/(55/k),t:130,d:20,fxi:73,e});snd(120,.3)}
else if(m=='hantam'&&e.at==38){efek(82,e.x,e.y-20,620,30);shake=20;snd(60,.6,'sawtooth');if(d<430&&p.y>floor(p.x)-30)hurt(e,26)}
if(e.at>74){e.at=0;e.cd=dua?35:60}return}
e.face=Math.sign(dx)||1;if(e.cd<0&&d<750){const s=dua?['batu','hantam','laser','tinju']:['laser','tinju','tembak','tinju','laser','tembak'];e.n++;e.mode=s[e.n%s.length];if(e.mode=='tinju'&&d>e.sz*.6)e.mode=dua?'batu':'tembak';e.at=1}
else if(d>e.sz*.4){e.move=1;e.x=Math.max(10900,Math.min(12150,e.x+e.face*(dua?2.6:1.6)))}}
function drawGor(e){const s=e.at,m=e.mode,i=(T>>3)%4,q=a=>a[Math.min(a.length-1,(s-1)/74*a.length|0)];let k,f;
if(e.fase==1){k='gorR';f=e.move?4+i:i;if(s){if(m=='laser'){k='gorL';f=q([1,2,3,4,5,6,7,8,9,10,14,15])}else if(m=='tinju'){k='gorI';f=q([2,3,8,8,9,10,11,12,13,14])}else{k='gorG';f=q([1,2,3,4,5,6,4,5,12,13])}}}
else{k='gor2';f=e.move?4+i:0;if(s){if(m=='batu'){k='gorB';f=q([0,0,1,1,2,3,13,14])}else if(m=='hantam')f=q([1,8,8,8,9,9,14,15]);else if(m=='tinju')f=q([1,2,11,10,10,10,11]);else f=q([1,13,13,13,13,13,15])}}
if(e.flash>0)X.filter='brightness(2.2)';frame(k,f,e.x,e.y,e.sz*1.25,e.face);X.filter='none';
if(s&&m=='laser'){const o=mata(e);if(s>=28){const vx=e.tx-o.x,vy=e.ty-o.y,L=Math.hypot(vx,vy)||1;X.save();X.lineCap='round';X.shadowColor='#ff3020';X.shadowBlur=18;X.strokeStyle=s<40?'#ff4030aa':'#ff4030';X.lineWidth=s<40?3:s<64?16:0.1;X.beginPath();X.moveTo(o.x,o.y);X.lineTo(o.x+vx/L*900,o.y+vy/L*900);if(s<64){X.stroke();if(s>=40){X.strokeStyle='#fff';X.lineWidth=5;X.stroke()}}X.restore()}}
if(s&&s<28){X.fillStyle='#ffdf2b';X.font='bold 34px system-ui';X.fillText('!',e.x,e.y-e.sz*.9)}}
function ch6Tick(){if(ch!=6)return;const g=E.find(e=>e.gor);
if(g&&g.fase==1&&g.hp<=900){Object.assign(g,{fase:2,hp:1600,max:1600,lalu:1600,sz:460,at:0,stun:0,cd:80});Q=[];say('suntik');ov()}
if(lawan&&!g&&!dlg&&seen.a6){lawan=0;say('tamat6');ov()}if(g)lawan=1}
function lab(){const i=I.lab;X.fillStyle='#1b2226';X.fillRect(0,0,960,540);if(!i.width)return;const w=i.width,o=cam*.5;for(let n=Math.floor(o/w);n*w-o<960;n++){X.save();X.translate(n*w-o,0);if(n%2){X.translate(w,0);X.scale(-1,1)}X.drawImage(i,0,0,w+1,540);X.restore()}X.fillStyle='#00000055';X.fillRect(0,0,960,540)}
