const PITS=[[880,1000],[2000,2120],[3050,3170],[4200,4320]];
const loadCh3=()=>{for(const k of['pentung','panah','perisai','rtikus']){I[k]=new Image;I[k].src='assets/'+k+'.webp'}
for(const k of['kincir','gerbang','jembatan','pipa','pipa2','asam','bata','obor','takhta','gua','panji','pilar','harta','lantai']){I[k]=new Image;I[k].src='assets/p_'+k+'.webp'}I.potret=new Image;I.potret.src='assets/potret.png';
Object.assign(D,{c3:[[0,'Chapter 3','Kerajaan Tikus'],[0,'Raka','Peta di mahkota menunjuk lebih dalam ke goa... baunya asam.'],[0,'Petunjuk','Tekan 5: mahkota memanggil 3 semut. Lompati sungai asam! Gajah tidak bisa melompat sejauh itu.']],
pintu:[[0,'Raka','Mulut gua berkepala tikus. Raja mereka ada di dalam.']],
rat:[[0,'Raja Tikus','Kalajengking itu sekutuku! Kembalikan mahkotanya!'],[0,'Petunjuk','Lompat saat palunya menghantam tanah.']],
tamat3:[[0,'Raja Tikus','Profesor... yang memberi kami... pikiran...'],[0,'Raka','Profesor? Jadi dia masih hidup.'],[0,'Chapter 3 selesai','Bersambung ke Chapter 4.']]})};
// ---------- cooldown, skor, nyawa ----------
let cd={},pend=null,score=0,lives=3,PAS=[];
const CD={j:30,k:120,l:240,u:480,h:90},SUMMON=1200,SIHIR=240;
function cdPre(){if(ch==4&&terbang())for(const k of'12345')delete P[k];for(const k in CD){const id=k=='h'?k:form+k;if(P[k]){if(cd[id]>T){delete P[k];fx('txt',p.x,p.y-160,'#ccc','Cooldown')}else pend=k}}
if(P['5']){if(!crown)fx('txt',p.x,p.y-160,'#ffdf2b','Butuh mahkota');else if(!(cd.s>T)){cd.s=T+SUMMON;for(let i=0;i<3;i++)PAS.push({x:p.x-50+i*50,y:p.y,t:720,cd:i*12,face:p.face});burst(p.x,p.y-60,'#ffcf33',30,7);sfx('ubah')}}}
function cdPost(){if(!pend||mode=='menu')return;if(pend=='h'){if(p.dodge>0)cd.h=T+CD.h}else if(p.act&&p.act.a!='ubah')cd[form+pend]=T+CD[pend];pend=null}
// ---------- pasukan semut ----------
function allies(){for(const a of PAS){a.t--;a.cd--;let e=null;for(const q of E)if(Math.abs(q.x-a.x)<500&&(!e||Math.abs(q.x-a.x)<Math.abs(e.x-a.x)))e=q;
const tx=e?e.x:p.x-p.face*70,d=tx-a.x;a.move=Math.abs(d)>(e?(e.boss?90:45):30);if(a.move){a.face=Math.sign(d);a.x+=a.face*4}a.y=floor(a.x);
if(e&&!a.move&&a.cd<0){a.cd=45;e.hp-=5;e.flash=5;fx('txt',e.x,e.y-100,'#ffcf33',5)}}PAS=PAS.filter(a=>a.t>0)}
// ---------- tikus ----------
const RAT={pentung:[170,70,70,14],panah:[170,55,420,10],perisai:[185,130,75,13],rtikus:[380,800,160,20]};
const rat=(x,t)=>kind(x,RAT[t][0],RAT[t][1],Object.assign({rat:t,cd:60,at:0,last:RAT[t][1]},t=='rtikus'?{boss:1,queen:1,king:1,n:0}:{}));
function ratAI(e){const[,max,range,dmg]=RAT[e.rat],dx=p.x-e.x,d=Math.abs(dx);e.atk=false;e.flash--;e.cd--;
// perisai menahan 60% serangan dari depan
if(e.rat=='perisai'&&e.hp<e.last&&!e.stun&&!e.at&&Math.sign(dx)==e.face){e.hp+=(e.last-e.hp)*.6;fx('txt',e.x,e.y-150,'#8fd8ff','Tertahan')}e.last=e.hp;
if(e.stun>0){e.stun--;e.at=0;return}
if(e.king&&e.hp<max/2&&++e.n%600==1){rat(e.x-160,'pentung');rat(e.x+160,'pentung');fx('txt',e.x,e.y-260,'#ff7070','Pasukan!')}
if(e.at){e.at++;if(e.at==40){if(e.rat=='panah'){Q.push({x:e.x+e.face*50,y:e.y-62,vx:e.face*9,t:100,d:dmg,arrow:1,e});snd(600,.1,'triangle')}
else if(e.king){shake=16;snd(70,.5,'sawtooth');burst(e.x+e.face*130,e.y-10,'#cbb',40,10);if(d<330&&p.y>floor(p.x)-25)hurt(e,dmg)}else if(d<range+30&&Math.abs(p.y-e.y)<100)hurt(e,dmg)}
if(e.at>64){e.at=0;e.cd=e.king?80:e.rat=='panah'?110:60}return}
e.face=Math.sign(dx)||1;e.move=0;if(d<620){if(d<(e.king?260:range)){if(e.cd<0)e.at=1}else{e.move=1;e.x+=e.face*(e.rat=='pentung'?2.2:1.4)}}}
function ratFrame(e){const s=e.at,w=(T>>3)%4;if(e.stun)return 12;if(e.rat=='panah')return s?(s<40?3+Math.min(4,s/8|0):s<52?8:9):e.move?1+w%2:0;
if(e.rat=='rtikus')return s?(s<40?8:s<54?9+(s>46):11):e.move?[1,2,5,2][w]:0;if(e.rat=='perisai')return s?(s<40?8:s<52?9:10):e.move?1+w:1;
return s?(s<22?7:s<40?8:10):e.move?w+4:w>>1}
function drawRat(e){if(e.flash>0)X.filter='brightness(3)';frame(e.rat,ratFrame(e),e.x,e.y,e.sz,e.face);X.filter='none';if(e.at&&e.at<40){X.fillStyle='#ffdf2b';X.font='bold 30px system-ui';X.fillText('!',e.x,e.y-e.sz*.75)}}
const deadRat=c=>{X.globalAlpha=Math.min(1,(90-c.t)/30);frame(c.rat,13+Math.min(2,c.t/14|0),c.x,c.y,c.sz,c.face);X.globalAlpha=1};
// ---------- alur, sungai asam, peta ----------
function ch3Trigger(){for(const[k,x]of[['r1',450],['r2',1750],['r3',2700],['r4',4500],['pintu',5250],['rat',6050]])if(!seen[k]&&p.x>x){save();seen[k]=1;
if(k=='r1'){rat(750,'pentung');rat(1250,'pentung')}if(k=='r2'){rat(2300,'panah');rat(2600,'perisai')}if(k=='r3'){rat(3400,'pentung');rat(3650,'panah');rat(3900,'pentung')}if(k=='r4'){rat(4700,'perisai');rat(4950,'panah')}
if(k=='pintu'){p.x=5850;p.y=G;cam=5700;E=[];Q=[];PAS=[];an=-1}if(k=='rat')rat(6900,'rtikus');if(D[k]){say(k);ov()}}
if(drop&&Math.abs(p.x-drop)<70){drop=null;sfx('menang');say('tamat3');ov()}}
function ch3Tick(){allies();if(ch!=3)return;if(seen.pintu&&p.x>5600){p.x=Math.max(5750,p.x);cam=Math.max(5700,cam)}
const pit=PITS.find(([a,b])=>p.x>a+8&&p.x<b-8);if(pit&&p.y>=G-2&&!p.climb){p.hp-=12;p.x=pit[0]-50;p.y=G;p.vy=0;p.inv=60;shake=10;snd(80,.4,'sawtooth');fx('txt',p.x,p.y-150,'#a6ff3d','Asam! -12')}}
function img(k,x,y,w){const i=I[k];if(i.width)X.drawImage(i,x,y,w,w*i.height/i.width)}
// semua benda punya tumpuan: berdiri di lantai, menempel di langit-langit, atau menggantung dengan rantai
function stand(k,cx,w){const i=I[k];if(i.width){const h=w*i.height/i.width;X.drawImage(i,cx-w/2,G+2-h,w,h)}}
function box(c,x,y,w,h){X.fillStyle=c;X.fillRect(x,y,w,h)}
function pipe(x,y,w,h){const v=h>w;box('#1d1210',x-2,y-2,w+4,h+4);box('#7a4426',x,y,w,h);box('#b06a3a',x,y,v?7:w,v?h:6);box('#4c2a1a',v?x+w-8:x,v?y:y+h-7,v?8:w,v?h:7)}
const flange=(x,y,v)=>{box('#1d1210',x-2,y-2,v?48:18,v?18:42);box('#8f8f96',x,y,v?44:14,v?14:38)};
function torch(x){for(let y=G-112;y<G;y+=28)stand2('bata',x,y,34,28);box('#8c8096',x-23,G-120,46,10);const i=I.obor;if(i.width){const h=26*i.height/i.width;X.drawImage(i,x-13,G-120-h,26,h);const g=X.createRadialGradient(x,G-160,4,x,G-160,90);g.addColorStop(0,'#ffa03055');g.addColorStop(1,'#ffa03000');box(g,x-90,G-250,180,180)}}
function stand2(k,cx,y,w,h){if(I[k].width)X.drawImage(I[k],cx-w/2,y,w,h)}
function chain(x,y){for(let k=0;k<y;k+=12){box('#15131a',x-4,k,8,10);box('#77727f',x-2,k+2,4,6)}}
function props3(){if(p.x>5600&&p.x<7800){for(let x=5800;x<7500;x+=330){stand('pilar',x,100);chain(x+135,120);chain(x+195,120);box('#3b2a1a',x+120,116,90,8);const i=I.panji;if(i.width)X.drawImage(i,x+128,120,74,74*i.height/i.width)}
stand('takhta',7200,220);stand('harta',6980,140);return}
// pipa induk menempel di langit-langit, pipa turun tepat di atas tiap sungai asam
for(let x=-40;x<11200;x+=200){pipe(x,62,200,30);flange(x,58,0);box('#2a2028',x+90,0,12,62)}
PITS.forEach(([a,b],n)=>{const m=(a+b)/2,wheel=n%2==0,end=wheel?G-138:G+10,o=I.pipa2;pipe(m-17,92,34,88);flange(m-22,96,1);flange(m-22,166,1);
const flow=(T*3)%24;box('#4f9e24',m-9,200,18,end-200);for(let y=200+flow;y<end-10;y+=24)box('#b6ff5a',m-5,y,6,10);if(o.width)X.drawImage(o,m-30,172,60,60*o.height/o.width);
if(wheel){const cy=G-48;X.save();X.translate(m,cy);X.rotate(T/90);const k=I.kincir;if(k.width)X.drawImage(k,-95,-95,190,190);X.restore();
X.strokeStyle='#4a2f1a';X.lineWidth=12;X.beginPath();X.moveTo(a-14,G);X.lineTo(m,cy);X.lineTo(b+14,G);X.stroke();box('#8f8f96',m-10,cy-10,20,20)}
box('#10180c',a,G,b-a,140);if(I.asam.width)for(let x=a;x<b;x+=40){const w=Math.min(40,b-x);X.drawImage(I.asam,0,0,I.asam.width*w/40,I.asam.height,x,G+6+Math.sin(T/10+x)*3,w,110)}
box('#5d5266',a-8,G-4,8,20);box('#5d5266',b,G-4,8,20)});
for(const x of[300,1250,1800,2450,3300,3950,4600])torch(x);stand('gua',5300,250)}
function ch3Draw(){if(ch==3&&drop)gambar('peti',drop-40,G-68,80);for(const a of PAS){X.save();X.translate(a.x,a.y);X.scale(.6,.6);X.shadowBlur=12;X.shadowColor='#ffcf33';cell(a.move?(T>>5)%2:5,(T>>2)%8,0,0,a.face);X.restore()}}
// ---------- bar ----------
function face(){const x=20,y=20,w=72;X.save();X.beginPath();X.rect(x,y,w,w);X.clip();const g=X.createLinearGradient(0,y,0,y+w);g.addColorStop(0,['#5b86b8','#7c8a96','#b8763a','#7a5a9c','#d8501a'][form]);g.addColorStop(1,'#1c1828');box(g,x,y,w,w);
if(form==0)spr('combo',0,x+32,y+206,205,1);else if(form==1)spr('ewalk',0,x+18,y+118,150,1);else if(form==2)spr('trun',0,x+10,y+104,150,1);else if(form==3)frame('duri',0,x+22,y+76,125,1);else frame('phx',0,x+14,y+84,125,1);X.restore();if(crown){X.save();X.translate(x+w-14,y+14);X.scale(.7,.7);crownAt(0,8);X.restore()}}
function round(x,y,w,h,c,line){X.fillStyle=c;X.beginPath();X.roundRect(x,y,w,h,8);X.fill();if(line){X.strokeStyle=line;X.lineWidth=2;X.stroke()}}
function topBar(){X.save();X.textAlign='left';round(8,8,378,sentuh.matches?112:146,'#120f1ce8','#c89b3c');face();X.strokeStyle='#ffcf4a';X.lineWidth=3;X.strokeRect(20,20,72,72);
X.fillStyle='#fff';X.font='bold 15px monospace';X.fillText(['MANUSIA','GAJAH','HARIMAU','LANDAK','PHOENIX'][form],104,32);
const hp=Math.max(0,p.hp);round(104,40,262,20,'#2b2533','#d9d9d9');if(hp>0)round(106,42,2.58*hp,16,hp>50?'#3fbf55':hp>25?'#e8a02c':'#e0404a');X.fillStyle='#0006';for(let i=1;i<10;i++)X.fillRect(106+i*25.8,42,2,16);X.fillStyle='#fff';X.font='bold 12px monospace';X.fillText('HP '+Math.ceil(hp),112,55);
for(let i=0;i<3;i++)ikCanvas('hati',104+i*20,69,18,i<lives?'#ff4d5e':'#4a4455',1);X.fillStyle='#ffcf4a';X.font='bold 15px monospace';X.fillText('SCORE '+String(score).padStart(6,'0'),236,84);
X.fillStyle='#b9b3c9';X.font='bold 12px monospace';X.fillText(mode=='practice'?'PRACTICE':'STAGE '+ch+'-'+(areaNow()+1)+' · '+zones()[areaNow()][1].split('· ').pop().toUpperCase(),20,110);
if(!sentuh.matches)[['J',form+'j'],['K',form+'k'],['L',form+'l'],['U',form+'u'],['H','h'],...(crown?[['5','s']]:[]),...(magic?[['I','i']]:[])].forEach(([n,id],i)=>{const x=20+i*51,t=Math.max(0,(cd[id]||0)-T),max=id=='s'?SUMMON:id=='i'?SIHIR:CD[n.toLowerCase()],off=n=='5'&&!crown;
round(x,118,46,28,off?'#35303e':'#2f7a35',t?'#666':'#9be06a');if(t){X.fillStyle='#000a';X.fillRect(x,118,46*Math.min(1,t/max),28)}X.fillStyle=off?'#777':'#fff';X.font='bold 14px monospace';X.textAlign='center';if(!t&&n=='5')ikCanvas('mahkota',x+14,123,18,'#fff');else X.fillText(t?Math.ceil(t/60)+'s':n,x+23,137);X.textAlign='left'});X.restore()}
