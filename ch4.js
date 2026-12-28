let fy=300;
const terbang=()=>form==4;
const loadCh4=()=>{for(let n=0;n<24;n++){I['e'+n]=new Image;I['e'+n].src='assets/e'+n+'.webp'}for(const k of['phxu','phx','phxa','nyair','nyamuk','nyratu','s_phx','langit','pulau1','pulau2','pulau3','air','gerbang4','patung','kristal','peti']){I[k]=new Image;I[k].src='assets/'+k+'.webp'}
Object.assign(D,{peti0:[[0,'Raka','Ada peti di dekat takhta. Aku harus membukanya.']],
tamat3:[[0,'Raka','Sebuah serum... SERUM PHOENIX!'],[0,'Catatan Profesor','Dengannya subjek dapat terbang, dan apinya membakar musuh perlahan.'],[0,'Raka','Profesor masih hidup. Jalan keluarnya ada di balik ruangan ini.'],[0,'Chapter 3 selesai','Lanjut ke Chapter 4.']],
c4:[[0,'Chapter 4','Langit Terbelah'],[0,'Raka','Akhirnya keluar dari ruangan raja... terang sekali di sini.']],
tebing:[[0,'Raka','Tebing setinggi ini, tidak ada jalan turun. Mau tidak mau... aku harus terbang!'],[0,'Petunjuk','W naik, S turun. J cakar api, K terjang, L bola api, U ledakan. Api membakar musuh perlahan.'],[0,'Petunjuk','Awas NYAMUK AIR (biru): air adalah kelemahan Phoenix!']],
ratu:[[0,'Ratu Nyamuk','Api kecil... akan kubekukan, lalu kuminum darahmu.'],[0,'Raka','Coba saja. Es pun bisa mencair!']],
tamat4:[[0,'Ratu Nyamuk','Profesor... menunggumu... di istana langit...'],[0,'Raka','Istana itu. Semuanya akan berakhir di sana.'],[0,'Chapter 4 selesai','Bersambung ke Chapter 5.']]})};
// ---------- jurus phoenix: semua membakar ----------
function bakar(e,d){efek(22,e.x,e.y-30,e.boss?170:100,16);e.hp-=d;e.burn=240;e.flash=6;fx('txt',e.x,e.y-110,'#ff9a2e',d)}
function phxHit(rx,ry,d,belakang){for(const e of E)if(Math.abs(e.x-p.x)<rx+(e.boss?90:0)&&Math.abs(e.y-p.y)<ry+(e.boss?90:0)&&(belakang||(e.x-p.x)*p.face>-30))bakar(e,d)}
const PHOENIX={j:['pj',0,0,22,()=>{phxHit(150,100,20);sfx('air');efek(9,85,-40,150,18,{ikut:1,face:p.face,spin:.6})}],
k:['pk',0,0,34,()=>{snd(300,.3,'sawtooth');efek(10,0,-40,190,30,{ikut:1,spin:7})}],
l:['pl',0,0,26,()=>{for(const vy of[-1.5,0,1.5])W.push({x:p.x+p.face*50,y:p.y-55,vx:p.face*11,vy,quill:1,api:1,dmg:14});snd(500,.2,'triangle')}],
u:['pu',0,0,50,()=>{shake=18;burst(p.x,p.y-50,'#ff7a1a',30,13);efek(18,p.x,p.y-40,460,45,{spin:1.5});efek(23,p.x,p.y-40,520,36);efek(5,p.x,p.y-70,330,50);snd(90,.6,'sawtooth');phxHit(330,240,55,1)}]};
// ---------- terbang ----------
function ch4Tick(){for(const f of FE)f.t++;FE=FE.filter(f=>f.t<f.d);for(const e of E)if(e.burn>0){e.burn--;if(e.burn%30==0){e.hp-=5;fx('txt',e.x,e.y-130,'#ff6a1a',5)}}
if(!terbang()){fy=p.y;return}const up=K.w||K[' ']||K.arrowup,dn=K.s||K.arrowdown;fy=Math.max(245,Math.min(floor(p.x),fy+(up?-5:dn?5:0)));p.y=fy;p.vy=0;p.climb=0;p.block=0;if(ch==4)p.x=Math.max(900,p.x);
const a=p.act;if(a&&a.a=='pk'){p.x+=p.face*7;p.inv=Math.max(p.inv,2);phxHit(90,80,3)}}
function drawPhx(a){if(a&&a.a=='pk'){gfx(8,p.x-p.face*75,p.y-40,230,p.face)}else gfx(T%40<20?0:1,p.x-p.face*55,p.y-25,110,p.face,0,.6);if(a&&a.a=='ubah'){const n=Math.min(5,a.t/a.d*6|0);gfx(n,p.x,p.y-50,260,1)}let k='phx',f=(T>>3)%12;const q=a?a.t/a.d:0;if(a){if(a.a=='ubah'){k='phxu';f=Math.min(11,q*12|0)}else if(a.a=='pj'){k='phxa';f=7+Math.min(3,q*4|0)}else if(a.a=='pk'){k='phxa';f=5+(a.t>>3)%2}else if(a.a=='pu'){k='phxa';f=12+Math.min(3,q*4|0)}else{k='phxa';f=3}}
if(p.inv>0&&T%6<3)X.globalAlpha=.55;frame(k,f,p.x,p.y+25,200,p.face);X.globalAlpha=1}
// ---------- nyamuk ----------
const FLY={nyamuk:[130,60,8],nyair:[140,70,24],nyratu:[340,900,16]};
function fly(x,t,y){const[sz,hp,d]=FLY[t];E.push({x,y,hp,sz,fly:t,face:-1,t:0,cd:80,at:0,stun:0,flash:0,boss:t=='nyratu'?1:0,queen:t=='nyratu'?1:0,n:0})}
function flyAI(e){e.atk=false;e.flash--;e.cd--;e.t++;if(e.stun>0){e.stun--;e.at=0;return}
const dx=p.x-e.x,dy=p.y-e.y,d=Math.hypot(dx,dy),ratu=e.fly=='nyratu',dmg=FLY[e.fly][2];if(Math.abs(dx)>650)return;e.face=Math.sign(dx)||1;
if(e.at){e.at++;
if(ratu&&e.mode){if(e.at==40){const m=e.n%2;for(const v of m?[-3,-1,1,3]:[0])Q.push({x:e.x+e.face*90,y:e.y-80,vx:e.face*(m?7:5),vy:(dy+25)/Math.max(30,d/6)+v*.7,t:140,d:m?12:22,es:m?1:2,e});snd(m?900:200,.25,'triangle')}}
else if(e.at>30&&e.at<52){e.x+=e.ux*(ratu?11:7);e.y+=e.uy*(ratu?11:7);if(!e.kena&&Math.abs(p.x-e.x)<(ratu?110:55)&&Math.abs(p.y-e.y)<(ratu?110:60)){e.kena=1;const hp=p.hp;hurt(e,dmg);if(p.hp<hp){if(e.fly=='nyair')fx('txt',p.x,p.y-180,'#6fd0ff','Air! Kelemahan Phoenix');if(ratu)e.hp=Math.min(900,e.hp+15)}}}
if(e.at==30){e.ux=dx/(d||1);e.uy=dy/(d||1);e.kena=0}
if(e.at>62){e.at=0;e.cd=ratu?70:100}return}
const jarak=ratu?300:170,ty=p.y+Math.sin((e.t+e.x)/30)*30;e.x+=(Math.abs(dx)>jarak?e.face*(ratu?2:2.6):0);e.y+=Math.sign(ty-e.y)*Math.min(2,Math.abs(ty-e.y));e.y=Math.max(230,Math.min(G,e.y));
if(e.cd<0&&d<(ratu?650:330)){e.at=1;if(ratu){e.n++;e.mode=e.n%3!=0}}}
function drawFly(e){const s=e.at,i=(T>>2)%4;let f=i;if(e.fly=='nyratu'){if(s)f=e.mode?(e.n%2?9:10):s<30?4:7+(s>40);else f=[0,1,2,3,13,14][(T>>3)%6]}else if(e.stun)f=10;else if(s)f=s<30?4+(s>>3)%4:s<52?8+(s>41):11;
if(e.flash>0)X.filter='brightness(3)';frame(e.fly,f,e.x,e.y+25,e.sz,e.face);X.filter='none';if(s&&s<30){X.fillStyle='#ffdf2b';X.font='bold 30px system-ui';X.fillText('!',e.x,e.y-e.sz*.55)}
if(e.burn>0){gfx(13,e.x,e.y-20,(e.boss?190:85)*(1+Math.sin(T/4)*.1),T%12<6?1:-1,0,.85)}}
const deadFly=c=>{X.globalAlpha=Math.max(0,1-c.t/60);X.save();X.translate(c.x,c.y+c.t*4);X.rotate(c.t/8);frame(c.fly,10,0,25,c.sz,c.face);X.restore();X.globalAlpha=1};
// ---------- alur dan peta ----------
function ch4Trigger(){for(const[k,x]of[['tebing',760],['n1',1300],['n2',2300],['n3',3400],['n4',4500],['ratu',5600]])if(!seen[k]&&p.x>x){save();seen[k]=1;
if(k=='tebing'){form=4;fy=300;p.x=960;p.y=fy;p.act={a:'ubah',s:'phx',from:0,to:0,d:70,t:0};sfx('ubah')}
if(k=='n1')[1700,1900,2100].forEach((x,i)=>fly(x,'nyamuk',220+i*80));
if(k=='n2'){fly(2750,'nyair',250);fly(2950,'nyamuk',360);fly(3150,'nyair',300)}
if(k=='n3'){fly(3850,'nyamuk',200);fly(4050,'nyair',330);fly(4250,'nyamuk',400)}
if(k=='n4'){fly(4950,'nyair',220);fly(5100,'nyair',370);fly(5250,'nyamuk',300)}
if(k=='ratu')fly(6200,'nyratu',320);if(D[k]){say(k);ov()}}}
function gambar(k,x,y,w){const i=I[k];if(i.width)X.drawImage(i,x,y,w,w*i.height/i.width)}
function sky(){const g=X.createLinearGradient(0,0,0,540);g.addColorStop(0,'#2f66d0');g.addColorStop(1,'#e6eeff');X.fillStyle=g;X.fillRect(0,0,960,540);const i=I.langit;if(!i.width)return;
const w=i.width*540/i.height,o=cam*.2,n0=Math.floor(o/w);for(let n=n0;n*w-o<960;n++){X.save();X.translate(n*w-o,0);if(n%2){X.translate(w,0);X.scale(-1,1)}X.drawImage(i,0,0,w+1,540);X.restore()}}
function props4(){gambar('gerbang4',60,G-232,230);gambar('patung',420,G-130,125);
// pulau melayang di bawah jalur terbang
for(let x=1150,n=0;x<11200;x+=330,n++){const k=['pulau1','pulau2','air','pulau3'][n%4];gambar(k,x,455+(n*37)%50+Math.sin(T/60+n)*5,170+(n%3)*30)}}
// ---------- efek dari asset ----------
let FE=[];
function efek(i,x,y,w,d,o){FE.push(Object.assign({i,x,y,w,d,t:0,face:1},o))}
// gambar efek i dengan titik tengah (x,y) dan lebar w
function gfx(i,x,y,w,face,rot,alpha){const m=I['e'+i];if(!m||!m.width)return;const h=w*m.height/m.width;X.save();X.translate(x,y);X.scale(face||1,1);if(rot)X.rotate(rot);X.globalAlpha=alpha??1;X.drawImage(m,-w/2,-h/2,w,h);X.restore()}
function drawFE(){for(const f of FE){const q=f.t/f.d,x=f.ikut?p.x+f.x*p.face:f.x,y=f.ikut?p.y+f.y:f.y;gfx(f.i,x,y,f.w*(.7+.5*q),f.face,f.spin?q*f.spin:0,Math.min(1,(1-q)*2))}}
