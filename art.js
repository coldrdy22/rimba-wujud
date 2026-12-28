// gambar pixel art buatan kode, digambar kecil lalu diperbesar 4x
function pix(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;const R=(col,a,b,m=1,n=1)=>{x.fillStyle=col;x.fillRect(a,b,m,n)};fn(R,r);return c}
const DIRT=pix(32,32,(R,r)=>{R('#6b3f27',0,0,32,32);for(let i=0;i<110;i++)R(r()<.5?'#5a331f':'#7d4c2e',r()*32|0,r()*32|0,2,1);for(let i=0;i<6;i++){const a=r()*26|0,b=r()*27|0;R('#3b2118',a,b+1,6,3);R('#9a6b45',a+1,b,4,3);R('#b98a5e',a+1,b,2,1)}});
const GRASS=pix(32,9,(R,r)=>{for(let i=0;i<32;i++){const h=5+(r()*4|0);R('#1f5b2a',i,1,1,h);R('#3f9a33',i,1,1,h-2);R('#8bd843',i,r()<.3?0:1,1,2)}});
const ROCK=pix(16,13,(R,r)=>{const rows=[[5,6],[3,10],[2,12],[1,14],[1,14],[0,16],[0,16],[0,16],[0,16],[0,16],[1,14],[2,12],[4,8]];rows.forEach(([a,w],y)=>{R('#1d232b',a,y,w,1);if(y&&y<12){R('#6c7784',a+1,y,w-2,1);if(y<6)R('#97a3ae',a+2,y,w/2|0,1);if(y>8)R('#4a535f',a+1,y,w-2,1)}});R('#c3ccd4',4,3,3,1);R('#3f8f2f',6,1,4,1);R('#7fd146',7,1,2,1)});
function fill(img,x,y,w,h){const p=X.createPattern(img,'repeat');p.setTransform(new DOMMatrix([4,0,0,4,0,y]));X.fillStyle=p;X.fillRect(x,y,w,h)}
function marmer(x,y,w,h){const R=(c,a,b,m,n)=>{X.fillStyle=c;X.fillRect(a,b,m,n)};R('#f4f1ea',x,y,w,h);
for(let i=x;i<x+w;i+=80){R('#e2ddd0',i,y+44,3,h);R('#e6e1d6',i+14,y+60,30,3);X.save();X.translate(i+40,y+30);X.rotate(Math.PI/4);R('#d4a93c',-9,-9,18,18);R('#fff3c4',-4,-4,8,8);X.restore()}
for(let j=y+62;j<y+h;j+=46)R('#e2ddd0',x,j,w,3);
R('#d4a93c',x,y-4,w,10);R('#fff0b0',x,y-4,w,3);R('#d4a93c',x,y+48,w,5);R('#a67c1f',x,y+53,w,2);R('#d4a93c',x,y,5,h);R('#d4a93c',x+w-5,y,5,h)}
function land(x,y,w,h){if(ch==5){marmer(x,y,w,h);return}fill(DIRT,x,y,w,h);fill(ch>1&&ch!=4?STONE:GRASS,x,y-4,w,36);X.fillStyle='#1d120e';X.fillRect(x,y,4,h);X.fillRect(x+w-4,y,4,h)}
function rock(x,y){X.imageSmoothingEnabled=false;X.drawImage(ROCK,x-32,y-30,64,52);X.imageSmoothingEnabled=true}
function deco(end){if(ch>=3)return;if(ch==2){for(let x=90;x<end;x+=211){const y=floor(x),c=x%2?'#6ff0ff':'#d58bff';X.shadowBlur=16;X.shadowColor=X.fillStyle=c;[[0,28],[10,18],[-9,14]].forEach(([d,h])=>{X.fillRect(x+d,y-h,8,h);X.fillRect(x+d+2,y-h-4,4,4)});X.shadowBlur=0}return}for(let x=60;x<end;x+=137){const y=floor(x)-4,m=x%5;for(let i=0;i<5;i++){const h=12+(x+i*i*7)%3*4;X.fillStyle=i%2?'#3f9a33':'#8bd843';X.fillRect(x+i*4-8,y-h,4,h)}
if(m<2){const c=m?'#c77dff':'#4de1ff';X.fillStyle='#e8e2d0';X.fillRect(x+28,y-12,8,12);X.fillStyle='#1d232b';X.fillRect(x+20,y-20,24,10);X.fillStyle=c;X.fillRect(x+24,y-24,16,4);X.fillRect(x+20,y-20,24,8);X.fillStyle='#fff';X.fillRect(x+24,y-20,4,4)}}}
function pool(){X.fillStyle='#1c4f7a';X.fillRect(2384,G-4,252,20);X.fillStyle='#2fa8e8';X.fillRect(2388,G,244,12);X.fillStyle='#bdf0ff';for(let i=0;i<7;i++)X.fillRect(2396+((i*61+(T>>2)*4)%216),G+(i%3)*4,16,4)}
function flames(){if(fire<=0)return;const h=fire*1.5+40;for(const[dx,k,n]of[[-38,.7,0],[36,.75,5],[0,1,3]]){const m=I[(T+n*3)%24<12?'e13':'e14'];if(!m||!m.width)continue;const t=h*k*(1+.08*Math.sin(T/4+n)),w=70+30*k;X.drawImage(m,FIRE+dx-w/2,G+4-t,w,t)}}
const STONE=pix(32,9,(R,r)=>{for(let i=0;i<32;i+=4){const h=4+(r()*5|0);R('#2b2230',i,1,4,h);R('#5d5266',i,1,4,h-2);R('#8c8096',i,1,3,1)}});
const WALL=pix(64,64,(R,r)=>{R('#24161a',0,0,64,64);for(let i=0;i<70;i++){const a=r()*60|0,b=r()*60|0,w=4+r()*7|0;R('#160d11',a,b+2,w,4);R(r()<.5?'#33211f':'#3b2826',a,b,w,4);R('#4a3430',a+1,b,w-3,1)}});
// latar bawah tanah: dinding batu, akar, stalaktit, stalagmit
function cave(){X.imageSmoothingEnabled=false;const p=X.createPattern(WALL,'repeat');p.setTransform(new DOMMatrix([4,0,0,4,-(cam*.2%256),0]));X.fillStyle=p;X.fillRect(0,0,960,540);X.imageSmoothingEnabled=true;
const row=(sp,gap,fn)=>{const o=cam*sp;for(let k=Math.floor(o/gap)-1;k*gap-o<1000;k++)fn(k*gap-o,Math.abs((k*7919)%11))};
row(.35,230,(x,n)=>{X.fillStyle='#120a0e';for(let i=0;i<6;i++)X.fillRect(x+i*8,450-(n*12+90)+Math.abs(i-2)*24,8,400);X.fillStyle='#5a3a22';for(let y=0;y<90+n*14;y+=8)X.fillRect(x+110+((y>>4)%2)*6,y,6,8)});
row(.55,96,(x,n)=>{X.fillStyle='#3a2830';const h=30+n*9;for(let i=0;i<4;i++)X.fillRect(x+i*12,0,48-i*24>0?48-i*24:0,0);for(let i=0;i<4;i++)X.fillRect(x+i*6,h*i/4,48-i*12,h/4+1)});
const g=X.createRadialGradient(480,330,60,480,330,560);g.addColorStop(0,'#ffb06018');g.addColorStop(1,'#000000a0');X.fillStyle=g;X.fillRect(0,0,960,540)}
