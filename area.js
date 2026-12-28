const AREA=[[0,'Area 1 · Jalan Menuju Hutan',''],[2100,'Area 2 · Sarang Semut','#5a2d0a40'],[3950,'Area 3 · Sarang Dalam','#1e0a1e8c'],[5350,'Area 4 · Ruang Ratu','#46002880'],[6600,'Area 5 · Gerbang Hutan','']];
let an=-1,at=0;
const AREA2=[[0,'Chapter 2 · Reruntuhan Sarang','#2a0a3a22'],[850,'Area 2 · Lembah Capit','#7a3a0a22'],[3950,'Area 3 · Gua Bisa','#10082066'],[5350,'Area 4 · Takhta Kalajengking','#4a100044']];
const AREA3=[[0,'Stage 1 · Rat Sewer Ruins','#1c3a0a30'],[5600,'Stage 2 · Takhta Raja Tikus','#3a001044']];
const AREA4=[[0,'Mulut Gua · Tepi Tebing',''],[900,'Langit · Gugusan Awan',''],[3400,'Langit · Sarang Nyamuk',''],[5500,'Takhta Es-Darah','#20004a40']];
const AREA5=[[0,'Gerbang Istana',''],[1500,'Aula Serigala',''],[4200,'Koridor Zirah',''],[5500,'Takhta Manticore','#40206040']];
const AREA6=[[0,'Koridor Lab',''],[3300,'Ruang Spesimen',''],[6900,'Ruang Percobaan',''],[10800,'Inti Lab · Profesor','#40000030']];
const zones=()=>ch==6?AREA6:ch==5?AREA5:ch==4?AREA4:ch==3?AREA3:ch==2?AREA2:AREA;
const areaNow=()=>zones().reduce((n,a,i)=>p.x>=a[0]?i:n,0);
function kind(x,sz,hp,o){ant(x);Object.assign(E[E.length-1],{sz,hp},o)}
const small=x=>kind(x,90,30),big=x=>kind(x,185,120,{fil:'brightness(1.5) sepia(.6)'});
const alpha=x=>kind(x,250,260,{boss:1,alpha:1,ch:0,fil:'sepia(1) saturate(5) hue-rotate(-35deg)'});
const queen=x=>kind(x,340,500,{boss:1,queen:1});
// selama bos hidup jalan keluarnya tertutup akar
const lockX=()=>ch==6?lock6():p.x>=7800?0:ch>=3?0:E.some(e=>e.alpha)?5300:E.some(e=>e.queen)?6500:0;
function charge(e){e.ch++;if(e.ch<200)return false;const dx=p.x-e.x;e.atk=false;if(e.ch<245){e.face=Math.sign(dx)||1;e.wind=2;return true}
e.wind=0;e.x=Math.min(5250,e.x+e.face*8);if(Math.abs(p.x-e.x)<70&&p.y>G-60&&p.inv<0&&!(p.dodge>0)){const d=16*(form==1?.5:1)*(p.block?.15:1);p.hp-=d;p.inv=40;shake=12;snd(90,.3)}
if(e.ch>280)e.ch=0;return true}
function scenery(){const n=areaNow();const Z=zones();if(Z[n][2]){X.fillStyle=Z[n][2];X.fillRect(0,0,960,540)}
if(ch==1&&n>0&&n<4){X.fillStyle='#24140f';for(let i=-1;i<22;i++){const k=i+(cam*.5/48|0),h=((k*37)%5+1)*(n>1?20:8),x=i*48-cam*.5%48;X.fillRect(x,0,48,h/2);X.fillRect(x+8,h/2,32,h/4);X.fillRect(x+16,h*.75,16,h/4)}}}
function props(){if(ch==6)return;if(ch==5){props5();return}if(ch==4){props4();return}if(ch==3){props3();return}for(let x=2250;x<6500;x+=430){if(x>2150&&x<3000||Math.abs(x-5500)<200)continue;const y=floor(x);[[120,'#4a2a1a'],[88,'#5f3721'],[52,'#74462a']].forEach(([w,c],i)=>{X.fillStyle=c;X.fillRect(x-w/2,y-(i+1)*20,w,20)});X.fillStyle='#140a06';X.fillRect(x-12,y-32,24,24)}
const l=lockX();if(l){X.fillStyle='#3b2416';for(let i=0;i<5;i++)for(let y=G-240;y<G;y+=16)X.fillRect(l+20+i*14+((y/16+i)%3)*4,y,12,16)}
if(ch==2)return;X.fillStyle='#59616b';for(const x of[7080,7270])X.fillRect(x,G-220,48,220);X.fillRect(7060,G-260,278,44);
X.fillStyle='#101820';X.fillRect(7128,G-216,142,216);X.fillStyle='#7fffd4';for(let i=0;i<6;i++)X.fillRect(7088+i*44,G-244,12,12);
X.fillStyle='#ff3030';if(T%150<110)for(const x of[7170,7214])X.fillRect(x,G-150,16,8)}
function hud(){const n=areaNow();if(n!=an){an=n;at=150}X.textAlign='center';if(at>0&&!dlg){at--;X.globalAlpha=Math.min(1,at/30);X.fillStyle='#000a';X.fillRect(250,165,460,48);X.fillStyle='#c8f57a';X.font='bold 24px monospace';X.fillText(zones()[n][1],480,197);X.globalAlpha=1}X.textAlign='left'}
