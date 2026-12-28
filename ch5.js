let magic=0,sisa=0,lama=0,dulu=0;
// Phoenix hanya 8 detik; di langit Chapter 4 tetap, karena tidak ada pijakan
function waktuPhx(){if(form==4&&dulu!=4)lama=480;
if(form==4&&!(ch==4&&p.x>=880)&&--lama<=0){form=0;p.block=0}
if(dulu==4&&form!=4){p.act={a:'ubah',s:'phxb',from:0,to:15,d:60,t:0};cd.p=T+300;sfx('ubah')}dulu=form}
// tombol layar hanya tampil kalau jurusnya sudah dimiliki
function tombol(){const ada={'Landak':has||mode=='practice','Phoenix':bisaPhx(),'Sihir':magic,'Semut':crown};for(const t of tbl)for(const n in ada)if(t.textContent.includes(n))t.style.display=ada[n]?'':'none'}
const bisaPhx=()=>ch>=5||(buka>=5&&ch!=4);
const loadCh5=()=>{for(const k of['phxb','mw','aw','manti','adg_minum','adg_kuasa']){I[k]=new Image;I[k].src='assets/'+k+'.webp'}
for(let n=24;n<56;n++){I['e'+n]=new Image;I['e'+n].src='assets/e'+n+'.webp'}
D.tamat3.splice(1,0,['adg_minum','','']);D.tamat4[D.tamat4.length-1]=[0,'Chapter 4 selesai','Lanjut ke Chapter 5.'];
Object.assign(D,{c5:[[0,'Chapter 5','Istana Langit'],[0,'Raka','Ini istananya. Sekarang aku bisa jadi Phoenix kapan saja.'],[0,'Petunjuk','Tekan 6 untuk Phoenix, 1 untuk kembali jadi manusia. Block sekarang memakai tombol ;']],
m1:[[0,'Raka','Serigala berapi biru... penjaga istana.']],
m3:[[0,'Serigala Zirah','Grrr... tak ada yang boleh mendekati tuan kami.']],
manti:[[0,'Sacred Manticore','Singa, elang, dan kalajengking dalam satu tubuh. Buktikan kau layak, anak serum.'],[0,'Raka','Aku membawa lebih banyak dari itu. Maju!']],
kuasa:[[0,'Sacred Manticore','Kau menang... Terimalah kekuatanku. Semua hewan di tubuhmu akan bangkit.'],['adg_kuasa','',''],[0,'Petunjuk','KEKUATAN MAGIS! Semua wujud bersinar, kekuatan 2x lipat, dan tekan I untuk sihir.'],[0,'Raka','Masih ada sisa penjaga. Saatnya mencoba kekuatan ini.']],
tamat5:[[0,'Raka','Kekuatan ini... sekarang aku siap menghadapi Profesor.'],[0,'Chapter 5 selesai','Bersambung...']]})};
const MW={mw:[180,90,12],aw:[225,220,16],manti:[420,1400,20]};
function beast(x,t){kind(x,MW[t][0],MW[t][1],Object.assign({mw:t,cd:70,at:0,n:0},t=='manti'?{boss:1,queen:1,manti:1}:{}))}
function mwAI(e){const dx=p.x-e.x,d=Math.abs(dx),b=e.mw=='manti',dmg=MW[e.mw][2];e.atk=false;e.flash--;e.cd--;if(e.stun>0){e.stun--;e.at=0;return}
if(e.at){e.at++;const m=e.mode;
if(m=='terkam'){if(e.at>30&&e.at<52){e.x+=e.face*(b?11:9);if(!e.kena&&Math.abs(p.x-e.x)<(b?120:70)&&Math.abs(p.y-e.y)<100){e.kena=1;hurt(e,dmg)}}}
else if(m=='tembak'&&e.at==38){for(const vy of b?[-1.6,0,1.2]:[0])Q.push({x:e.x+e.face*(b?150:80),y:e.y-(b?90:60),vx:e.face*7,vy,t:110,d:dmg-4,fxi:b?45:52,e});snd(500,.2,'sawtooth')}
else if(m=='pilar'){if(e.at==20)e.tx=p.x;if(e.at==55){efek(47,e.tx,floor(e.tx)-90,190,30);shake=12;snd(80,.4,'sawtooth');if(Math.abs(p.x-e.tx)<75&&p.y>floor(p.x)-110)hurt(e,dmg+6)}}
else if(m=='cakar'&&e.at==34){efek(b?40:49,e.x+e.face*(b?150:80),e.y-60,b?240:130,18,{face:e.face});if(d<(b?220:120)&&Math.abs(p.y-e.y)<110)hurt(e,dmg)}
if(e.at>66){e.at=0;e.cd=b?45:80}return}
e.face=Math.sign(dx)||1;e.move=0;if(d>750)return;
if(e.cd<0&&d<(b?600:380)){e.at=1;e.kena=0;e.n++;e.mode=b?['terkam','tembak','pilar','cakar'][e.n%4]:d<100?'cakar':e.mw=='aw'&&e.n%2?'tembak':'terkam'}else if(d>(b?150:70)){e.move=1;e.x+=e.face*(b?1.8:2.6)}}
function drawMw(e){const s=e.at,m=e.mode;let f=e.move?(T>>3)%4:0;if(e.stun)f=13;else if(s)f=m=='terkam'?(s<30?6:s<52?5:4):m=='tembak'?11:m=='pilar'?(s<40?8:10):s<34?8:9;
if(e.flash>0)X.filter='brightness(3)';frame(e.mw,f,e.x,e.y,e.sz,e.face);X.filter='none';
if(s&&s<30){X.fillStyle='#ffdf2b';X.font='bold 30px system-ui';X.fillText('!',e.x,e.y-e.sz*.6)}if(m=='pilar'&&s>20&&s<55)gfx(44,e.tx,floor(e.tx)-12,170,1,0,.8)}
const deadMw=c=>{X.globalAlpha=Math.min(1,(90-c.t)/30);frame(c.mw,c.t<30?14:15,c.x,c.y,c.sz,c.face);X.globalAlpha=1};
function ch5Tick(){waktuPhx();
if(P['6']){delete P['6'];if(form!=4){if(cd.p>T)fx('txt',p.x,p.y-160,'#ccc','Phoenix: '+Math.ceil((cd.p-T)/60)+' detik lagi');else if(!bisaPhx())fx('txt',p.x,p.y-160,'#ffdf2b','Phoenix: tamatkan Chapter 4');else{form=4;fy=Math.max(245,p.y-70);p.y=fy;p.act={a:'ubah',s:'phx',from:0,to:0,d:45,t:0};sfx('ubah')}}}
if(magic){if(P.i){if(cd.i>T)fx('txt',p.x,p.y-160,'#ccc','Sihir: '+Math.ceil((cd.i-T)/60)+' detik lagi');else{cd.i=T+SIHIR;for(const vy of[-3,-1,1])W.push({x:p.x+p.face*50,y:p.y-70,vx:p.face*12,vy,quill:1,sihir:1,dmg:25});efek(28,p.x,p.y-50,220,30);snd(900,.4,'triangle')}}
for(const e of E){if(e.hp<e.lalu)e.hp-=e.lalu-e.hp;e.lalu=e.hp}}delete P.i;
if(sisa&&!E.length&&!dlg){sisa=0;say('tamat5');ov()}}
// sinar magis mengelilingi tubuh
function aura(){if(!magic)return;const y=p.y-(form==1?90:55);gfx(24+(T>>3)%4,p.x,y+25,form==1?290:190,1,0,.9);gfx(32+(T>>4)%2,p.x,p.y-30,form==1?250:160,1,0,.4)}
function bangkit(){magic=1;sisa=1;p.hp=100;E=[];Q=[];for(const o of[-420,-300])beast(p.x+o,'mw');for(const o of[320,430])beast(p.x+o,'aw');for(const e of E)e.lalu=e.hp;try{localStorage.setItem('rw_magic',1)}catch(e){}}
function ch5Trigger(){for(const[k,x]of[['m1',450],['m2',1500],['m3',2800],['m4',4200],['manti',5600]])if(!seen[k]&&p.x>x){save();seen[k]=1;
if(k=='m1')[800,1050,1300].forEach(v=>beast(v,'mw'));if(k=='m2'){beast(2300,'mw');beast(2500,'mw');fly(2100,'nyamuk',300);fly(2400,'nyair',330)}
if(k=='m3'){beast(3500,'aw');beast(3900,'mw')}if(k=='m4'){beast(4900,'aw');beast(5200,'aw');fly(4700,'nyamuk',300);fly(5000,'nyair',320)}
if(k=='manti')beast(6300,'manti');if(D[k]){say(k);ov()}}}
// ---------- istana ----------
function istana(){const g=X.createLinearGradient(0,0,0,540);g.addColorStop(0,'#1c1440');g.addColorStop(1,'#6a5590');X.fillStyle=g;X.fillRect(0,0,960,540);
const o=cam*.35;for(let k=Math.floor(o/240)-1;k*240-o<1000;k++){const x=k*240-o;X.fillStyle='#8fb4ff';X.beginPath();X.roundRect(x+70,110,90,220,[45,45,0,0]);X.fill();X.fillStyle='#3b2a66';X.fillRect(x+112,110,6,220);X.fillRect(x+70,200,90,6);
X.fillStyle='#d9d2ee';X.fillRect(x,50,30,400);X.fillStyle='#b4a8d4';X.fillRect(x+20,50,10,400);X.fillStyle='#d4a93c';X.fillRect(x-8,50,46,18);X.fillRect(x-8,432,46,18);X.fillRect(x-30,30,240,10)}}
function props5(){}
