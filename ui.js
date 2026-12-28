// tata letak layar sentuh: joystick geser di kiri, jurus di kanan, wujud di atas
const tbl=[...b.children];

simpan.onpointerdown=e=>{
  e.preventDefault();
  jawab();
};

const kotak=id=>{
  const d=document.createElement('div');
  d.id=id;
  document.body.appendChild(d);
  return d;
};

const kiri=kotak('kiri');
const kanan=kotak('kanan');
const wujud=kotak('wujud');
wujud.hidden=true;

const cari=s=>tbl.find(t=>t.textContent.includes(s));

// Hapus tombol kiri/kanan lama
['◀','▶'].forEach(s=>cari(s)?.remove());

// Joystick geser
const joystick=document.createElement('div');
joystick.id='joystick';
joystick.innerHTML='<span class="joystick-knob">↔</span>';
kiri.appendChild(joystick);

const knob=joystick.firstElementChild;
let joyId=null;

const gerakJoy=e=>{
  if(e.pointerId!==joyId)return;

  const r=joystick.getBoundingClientRect();
  const x=e.clientX-(r.left+r.width/2);

  K.a=x<-12;
  K.d=x>12;

  knob.style.transform=
    `translateX(${Math.max(-28,Math.min(28,x))}px)`;
};

const lepasJoy=e=>{
  if(e.pointerId!==joyId)return;

  joyId=null;
  K.a=0;
  K.d=0;
  knob.style.transform='translateX(0)';

  joystick.releasePointerCapture?.(e.pointerId);
};

joystick.onpointerdown=e=>{
  e.preventDefault();
  joyId=e.pointerId;
  joystick.setPointerCapture?.(joyId);
  gerakJoy(e);
};

joystick.onpointermove=gerakJoy;
joystick.onpointerup=lepasJoy;
joystick.onpointercancel=lepasJoy;

// Tombol aksi dengan ikon
[
  ['J','⚔️',16,16,84],
  ['K','💥',104,12,62],
  ['L','✦',92,84,62],
  ['U','🌟',18,104,62],
  ['▲','⬆️',170,10,76],
  ['Dodge','💨',166,146,58],
  ['Block','🛡️',162,78,58],
  ['Semut','👑',96,154,54],
  ['Sihir','✨',28,172,54]
].forEach(([s,ikon,r,bt,u])=>{
  const t=s.length==1
    ? tbl.find(q=>q.textContent==s)
    : cari(s);

  if(!t)return;

  t.textContent=ikon;
  t.setAttribute(
    'aria-label',
    s=='J'?'Serang':s=='▲'?'Lompat':s
  );
  t.title=t.getAttribute('aria-label');

  t.style.cssText=
    `right:${r}px;bottom:${bt}px;width:${u}px;height:${u}px`;

  kanan.appendChild(t);
});

// Tombol wujud berjajar di atas
[
  'Manusia',
  'Gajah',
  'Harimau',
  'Landak',
  'Phoenix'
].forEach(s=>{
  const t=cari(s);
  if(!t)return;

  wujud.appendChild(t);
  t.addEventListener('pointerup',()=>t.blur());
});

const gw=document.createElement('button');
gw.id='gw';
gw.hidden=true;
document.body.appendChild(gw);

(function atur(){
  const off=
    mode=='menu'||
    paused||
    over||
    (dlg&&!dlg[di][1]);

  for(const d of[kiri,kanan,gw]){
    d.style.display=off||dlg?'none':'';
  }

  if(off||dlg)wujud.hidden=true;

  b.style.display=dlg&&!off?'':'none';

  simpan.hidden=off||!!dlg||!tanya;
  wujud.hidden=off||!!dlg;

  if(!simpan.hidden){
    const t=
      dijawab==tanya
        ?'✔ Tersimpan'
        :diserang()
          ?'⚔ Diserang, belum bisa simpan'
          :'💾 Simpan (E)';

    if(simpan.textContent!=t)
      simpan.textContent=t;

    simpan.classList.toggle('mati',t[0]!='💾');
  }

  const s=cari('Sihir');
  const sisaCd=Math.max(
    0,
    Math.ceil(((cd.i||0)-T)/60)
  );

  if(sisaCd)s.dataset.cd=sisaCd;
  else delete s.dataset.cd;

  requestAnimationFrame(atur);
})();

// HP
addEventListener('contextmenu',e=>{
  if(e.target!=kodeIn)e.preventDefault();
});

addEventListener('blur',clear);

const sentuh=matchMedia('(pointer:coarse)');
const tegak=matchMedia('(orientation:portrait)');

const cekPutar=()=>{
  if(sentuh.matches&&tegak.matches)setPause(1);
};

tegak.addEventListener('change',cekPutar);

for(const t of[st,s2,s3,s4,s5,s6,pr])
  t.addEventListener('click',cekPutar);

const akar=document.documentElement;

penuh.hidden=!akar.requestFullscreen;

penuh.onclick=async()=>{
  try{
    if(document.fullscreenElement){
      await document.exitFullscreen();
    }else{
      await akar.requestFullscreen();
      await screen.orientation.lock('landscape');
    }
  }catch(e){}

  penuh.blur();
};
