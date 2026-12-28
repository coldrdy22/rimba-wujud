// Jalur Dalam: bagian tambahan sebelum boss, plus altar checkpoint
let altar=null,nyala={},tanya=0,aman=999,hpLalu=100,dijawab=0;
const MASUK={1:5420,2:5420,3:5060,4:5420,5:5420};
const ALTAR={1:[2250,5500,8150],2:[2200,5500,8150],3:[2500,4850,8150],4:[760,5500,8150],5:[2400,5500,8150]};
const muatJalur=()=>{for(const k of['mahkota','altar']){I[k]=new Image;I[k].src='assets/'+k+'.webp'}
const n=[7800,'Jalur Dalam · Bagian Tersembunyi','#10082044'];for(const z of[AREA,AREA2,AREA3,AREA4,AREA5])z.push(n);
for(const c of[1,2,3,5])LEDGES[c].push([8900,9200,345],[9800,10150,330]);
D.jalur=[[0,'Raka','Ada lorong tersembunyi. Jalannya masih panjang sebelum sampai ke penguasa tempat ini.'],[0,'Petunjuk','Kalahkan semua penjaga untuk keluar. Dekati altar lalu tekan tombol Simpan (E).']]};
function gelombang(n){const x=[8700,9500,10350][n];
if(ch==1){[0,160,320].forEach(d=>ant(x+d));if(n)acid(x+420);if(n==2)big(x+480)}
if(ch==2){[0,220,n*200].slice(0,2+(n>0)).forEach(d=>kroco(x+d))}
if(ch==3){rat(x,'pentung');rat(x+250,'panah');if(n)rat(x+400,'perisai')}
if(ch==4){fly(x,'nyamuk',260);fly(x+180,'nyair',340);if(n)fly(x+350,'nyamuk',390)}
if(ch==5){beast(x,'mw');beast(x+250,'mw');if(n)beast(x+420,'aw')}}
function pindah(x){p.x=x;p.y=ch==4?(fy=320):floor(x);p.vy=0;p.inv=90;cam=Math.max(0,x-380);Q=[];W=[];PAS=[];an=-1;clear()}
function jalur(){
if(ch==6){}else if(p.x<7800){if(!seen.ext&&p.x>MASUK[ch]){seen.ext=1;E=[];pindah(8050);say('jalur');ov()}else p.x=Math.min(p.x,7400)}
else{p.x=Math.max(8000,Math.min(p.x,E.some(e=>e.x>=7800)||!seen.g2?10900:11100));
[8400,9200,10050].forEach((t,n)=>{if(!seen['g'+n]&&p.x>t){seen['g'+n]=1;gelombang(n)}});
if(p.x>=10900&&seen.g2&&!E.some(e=>e.x>=7800)){pindah(MASUK[ch]+20);fx('txt',p.x,p.y-180,'#7fffd4','Keluar dari lorong')}}
if(ch==4&&p.x>900&&form!=4){form=4;fy=320}
if(p.hp<hpLalu)aman=0;else aman++;hpLalu=p.hp;
// altar boleh dilewati kapan saja. Simpan hanya lewat tombol (atau E), ditolak 5 detik setelah terkena serangan
const x=ALTAR[ch].find(x=>Math.abs(p.x-x)<90);
if(x===undefined){dijawab=0;tanya=0;return}
tanya=x;if(P.e)jawab()}
const diserang=()=>E.length&&aman<300;
function jawab(){const x=tanya;if(!x||mode=='menu'||paused||over||dlg||dijawab==x)return;
if(diserang()){fx('txt',p.x-90,p.y-200,'#ffdf2b','Sedang diserang, belum bisa simpan');return}
dijawab=x;nyala={[x]:1};p.hp=100;hpLalu=100;lives=3;altar={x,seen:{...seen},E:E.map(e=>({...e,at:0,stun:0})),has,crown,fire,form:form==4?0:form,magic,sisa,score};
sfx('menang');fx('txt',x,G-230,'#7fffd4','Checkpoint tersimpan')}
// hidup lagi di altar, darah musuh tetap
function bangunDiAltar(){if(ch!=6&&altar.x<7800&&p.x>=7800){E=E.filter(e=>e.x<7800);for(const k of['ext','g0','g1','g2'])delete seen[k]}
dijawab=altar.x;pindah(altar.x);p.inv=150;aman=999;hpLalu=100}
function keAltar(){const a=altar;seen={...a.seen};E=a.E.map(e=>({...e,cd:90}));({has,crown,fire,magic,sisa,score}=a);form=a.form;lives=3;over=0;dlg=null;shake=stop=0;F=[];C=[];
p.hp=100;p.act=null;dijawab=a.x;aman=999;hpLalu=100;pindah(a.x);ov()}
function gambarAltar(){const i=I.altar;if(!i.width)return;for(const x of ALTAR[ch]){const w=170,h=w*i.height/i.width;
if(ch==4&&x>900)land(x-110,G,220,140);X.filter=nyala[x]?'none':'brightness(.65) saturate(.6)';X.drawImage(i,x-w/2,G+14-h,w,h);X.filter='none'}}
// mahkota berputar mengitari atas kepala
function orbit(hx,hy){const a=T/22,s=Math.sin(a),x=hx+Math.cos(a)*24,y=hy-20+s*7;X.save();
X.strokeStyle='#ffd86a66';X.lineWidth=3;X.beginPath();X.ellipse(hx,hy-30,30,9,0,a-2.4,a);X.stroke();
X.globalAlpha=s<0?.7:1;X.translate(x,y);X.scale(1+s*.12,1+s*.12);X.shadowBlur=14;X.shadowColor='#ffcf33';crownAt(0,0,Math.cos(a)*.18);X.restore()}
