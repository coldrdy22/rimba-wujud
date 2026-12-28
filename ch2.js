let ch=1,has=0,crown=0,drop=null;
const loadCh2=()=>{for(const k of['a1','a2','a3','a4','b1','b2','b3','b4']){const i=I['komik_'+k]=new Image;i.src='assets/komik_'+k+'.webp'}I.ramuan=new Image;I.ramuan.src='assets/ramuan.png';Object.assign(D,STORY);for(const k of['duri','ubahl','kala','raja']){I[k]=new Image;I[k].src='assets/'+k+'.webp'}};
// gambar frame f dari sheet 4x4, kaki berada di (x,y)
function frame(k,f,x,y,w,face){const i=I[k],sw=i.width/4,sh=i.height/4,h=w*sh/sw;X.save();X.translate(x,y);X.scale(face,1);X.drawImage(i,f%4*sw,(f>>2)*sh,sw,sh,-w/2,-h*(1-6/(sh*1.6)),w,h);X.restore()}
// ---------- wujud landak ----------
function quill(a,v,dmg){W.push({x:p.x+p.face*40,y:p.y-60,vx:p.face*v,vy:a,quill:1,dmg})}
const LANDAK={j:['tusuk',0,0,20,()=>(fx('slash',p.x+p.face*65,p.y-50,'#ffe9c4'),hit(105,22,25))],
k:['gulung',0,0,40,null],
l:['hujan',0,0,30,()=>{for(let i=0;i<6;i++)quill(-6+i*1.3,11+i%2*2,9);snd(700,.2,'triangle')}],
u:['ledak',0,0,44,()=>{if(p.ult>T){fx('txt',p.x,p.y-150,'#ffdf2b','Duri belum tumbuh');return}p.ult=T+360;shake=18;burst(p.x,p.y-60,'#f3dcb8',60,13);snd(90,.5,'sawtooth');for(const e of E)if(Math.abs(e.x-p.x)<280&&Math.abs(e.y-p.y)<150){e.hp-=60;e.stun=40;e.flash=8;fx('txt',e.x,e.y-120,'#fff',60)}}]};
function roll(a){if(a.t==1)a.kena=new Set;p.inv=Math.max(p.inv,2);for(const e of E)if(!a.kena.has(e)&&Math.abs(e.x-p.x)<(e.boss?120:60)&&Math.abs(e.y-p.y)<90){a.kena.add(e);e.hp-=26;e.stun=25;e.flash=8;shake=8;burst(e.x,e.y-50,'#f3dcb8');fx('txt',e.x,e.y-110,'#fff',26);snd(160)}}
function drawLandak(a){let k='duri',f=0;const mv=K.a||K.d||K.arrowleft||K.arrowright,q=a?a.t/a.d:0;
if(a&&a.a=='ubah'){k='ubahl';f=Math.min(3,q*4|0);if(a.rev)f=3-f}else if(a&&a.a=='gulung'){k='ubahl';f=12+(a.t>>2)%2}else if(p.block||a&&a.a=='ledak'){f=10+(T>>3)%3}else if(a){k='ubahl';f=a.a=='hujan'?11:4+(q*3|0)}else if(mv)f=(T>>3)%8;
if(p.inv>0&&T%6<3)X.globalAlpha=.5;frame(k,f,p.x,p.y,k=='ubahl'&&f<2?190:175,p.face);X.globalAlpha=1;
if(p.block){X.strokeStyle='#ffe9c4';X.lineWidth=3;X.setLineDash([8,10]);X.beginPath();X.arc(p.x,p.y-55,88+Math.sin(T/6)*4,0,7);X.stroke();X.setLineDash([])}}
// serangan musuh ke pemain. Landak yang block membalas: pasif duri
function hurt(e,d){if(p.dodge>0){fx('txt',p.x,p.y-140,'#bfffd0','Menghindar!');return}if(p.inv>=0)return;
if(form==3&&p.block){p.inv=20;e.hp-=18;e.flash=10;e.stun=e.boss?15:30;burst(e.x-e.face*30,e.y-50,'#f3dcb8');fx('txt',e.x,e.y-120,'#ffe9c4','Duri! 18');snd(800,.1);return}
d*=(form==1?.5:1)*(p.block?.15:1);p.hp-=d;p.inv=30;shake=p.block?3:10;fx('txt',p.x,p.y-140,p.block?'#8fd8ff':'#ff7070',p.block?'Block!':'-'+Math.round(d));snd(p.block?700:100)}
// ---------- kalajengking ----------
const kroco=x=>kind(x,190,80,{sc:1,cd:70,at:0}),raja=x=>kind(x,370,600,{sc:1,boss:1,queen:1,king:1,cd:90,at:0});
function scAI(e){const dx=p.x-e.x,d=Math.abs(dx),near=e.boss?150:80;e.atk=false;e.flash--;e.cd--;if(e.stun>0){e.stun--;e.at=0;return}
if(e.at){e.at++;if(e.at==36){if(e.mode=='capit'){if(d<near+25&&Math.abs(p.y-e.y)<90)hurt(e,e.boss?18:10)}else{for(const v of e.boss?[5,7,9]:[6])Q.push({x:e.x+e.face*60,y:e.y-(e.boss?70:50),vx:e.face*v,t:130,d:e.boss?13:10,e});snd(300,.25,'sawtooth')}}if(e.at>60){e.at=0;e.cd=e.boss?55:95}return}
e.face=Math.sign(dx)||1;e.move=0;if(d<650){if(e.cd<0&&(d<near||d<480)){e.at=1;e.mode=d<near?'capit':'bisa'}else if(d>near){e.move=1;e.x+=e.face*(e.boss?1.5:1.7)}}}
function drawSc(e){let f=e.move?(T>>3)%8:0;const s=e.at;if(e.king){f=e.move?[0,4,5,6][(T>>3)%4]:0;if(s)f=e.mode=='bisa'?[8,9,10][Math.min(2,s/13|0)]:s<36?5:6;if(e.stun)f=12}else{if(s)f=e.mode=='bisa'?(s<18?8:s<36?9:s<46?10:11):s<36?8:9;if(e.stun)f=12}
if(e.flash>0)X.filter='brightness(3)';frame(e.king?'raja':'kala',f,e.x,e.y,e.sz,e.face);X.filter='none';if(s&&s<36){X.fillStyle='#ffdf2b';X.font='bold 32px system-ui';X.fillText('!',e.x,e.y-e.sz*.6)}}
function deadSc(c){const i=Math.min(2,c.t/14|0);X.globalAlpha=Math.min(1,(90-c.t)/30);frame(c.king?'raja':'kala',c.king?[14,14,15][i]:13+i,c.x,c.y,c.sz,c.face);X.globalAlpha=1}
// ---------- cerita Chapter 2 ----------
const STORY={c2:[[0,'Chapter 2','Serum Duri'],[0,'Raka','Sebelum lewat gerbang, ada yang mengganjal. Di sarang semut tadi aku melihat cahaya ungu.'],[0,'Raka','Terowongan di bawah sarang ini menuju Kerajaan Kalajengking. Profesor pasti menyembunyikan sesuatu di sana.']],
serum:[[0,'Raka','Tabung serum! Labelnya... SERUM LANDAK.'],['komik_a1','',''],['komik_a2','',''],['komik_a3','',''],['komik_a4','',''],[0,'Catatan Profesor','Subjek berduri: siapa pun yang menyerang saat ia bertahan akan terluka sendiri.'],[0,'Petunjuk','Kamu sekarang landak. J tusuk, K gelinding, L hujan duri, U ledakan duri. Tahan ; untuk bola duri.']],
sk1:[[0,'Raka','Kalajengking! Capit di dekat, bisa dari ekor di jauh.'],[0,'Petunjuk','Tahan ; sebagai landak: capit melukai mereka, bisa terpantul balik.']],
cliff2:[[0,'Raka','Tebing lagi. Jadi manusia dulu (1), lalu tahan W.']],
king:[[0,'Raja Kalajengking','Siapa berani membawa duri ke kerajaanku?'],['komik_b1','','']],
down2:[['komik_b2','',''],[0,'Petunjuk','Ambil mahkota yang jatuh.']],
mahkota:[['komik_b3','',''],['komik_b4','',''],[0,'Raka','Ada peta menyala di permata merahnya. Jalannya menuju pegunungan.'],[0,'Chapter 2 selesai','Bersambung ke Chapter 3.']]};
function ch2Trigger(){for(const[k,x]of[['serum',480],['sk1',850],['cliff2',1540],['sk2',2500],['sk3',3950],['king',5600]])if(!seen[k]&&p.x>x){seen[k]=1;save();delete seen[k];if(k=='serum'){has=1;form=3;p.act=null;p.rock=0}if(D[k]){say(k);ov()}seen[k]=1;
if(k=='sk1')[1050,1220].forEach(kroco);if(k=='sk2')[2800,3000,3250].forEach(kroco);if(k=='sk3')[4250,4450,4700,4950].forEach(kroco);if(k=='king')raja(6200)}
if(ch==2&&drop&&Math.abs(p.x-drop)<60){drop=null;crown=1;form=3;p.act=null;sfx('menang');say('mahkota');ov()}}
function crownAt(x,y,rot){const m=I.mahkota;if(!m.width)return;const w=46,h=w*m.height/m.width;X.save();X.translate(x,y-h/2+2);X.rotate(rot||0);X.drawImage(m,-w/2,-h/2,w,h);X.restore()}
function items(){if(ch==1)return;if(!has){const y=G-78+Math.sin(T/15)*6;X.shadowBlur=24;X.shadowColor='#ffd27a';X.drawImage(I.ramuan,490,y,72,66);X.shadowBlur=0}
if(ch==2&&drop)crownAt(drop,G-14+Math.sin(T/12)*4);if(crown)orbit(p.x+p.face*[-2,66,66,36,48][form],p.y-[128,207,103,58,72][form])}
