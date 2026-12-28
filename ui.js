// UI layar sentuh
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

kiri.style.cssText=
  'position:fixed;left:14px;bottom:14px;display:flex;z-index:2;';

kanan.style.cssText=
  'position:fixed;right:0;bottom:0;width:240px;height:232px;pointer-events:none;z-index:2;';

wujud.style.cssText=
  'position:fixed;left:50%;top:8px;transform:translateX(-50%);display:flex;gap:6px;z-index:3;';

wujud.hidden=true;

const cari=s=>tbl.find(t=>t.textContent.includes(s));

// Hapus tombol gerak lama
['◀','▶'].forEach(s=>cari(s)?.remove());

// Joystick
const joystick=document.createElement('div');
joystick.id='joystick';
joystick.style.cssText=`
  width:108px;
  height:108px;
  border:3px solid #8fd36b;
  border-radius:50%;
  background:#143d31b8;
  box-shadow:inset 0 0 0 12px #0b241ccc;
  touch-action:none;
  display:grid;
  place-items:center;
`;

const knob=document.createElement('span');
knob.textContent='↔';
knob.style.cssText=`
  width:54px;
  height:54px;
  border:2px solid #d6ff9c;
  border-radius:50%;
  background:#306b45;
  display:grid;
  place-items:center;
  font-size:24px;
  color:#d6ff9c;
  pointer-events:none;
`;

joystick.appendChild(knob);
kiri.appendChild(joystick);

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

// Tombol aksi
[
  ['J','⚔️',16,16,84,'Serang'],
  ['K','💥',104,12,62,'Serang'],
  ['L','✦',92,84,62,'Serang'],
  ['U','🌟',18,104,62,'Serang'],
  ['▲','⬆️',170,10,76,'Lompat'],
  ['Dodge','💨',166,146,58,'Dodge'],
  ['Block','🛡️',162,78,58,'Block'],
  ['Semut','👑',96,154,54,'Semut'],
  ['Sihir','✨',28,172,54,'Sihir']
].forEach(([s,ikon,r,bt,u,label])=>{
  const t=s.length==1
    ?tbl.find(q=>q.textContent==s)
    :cari(s);

  if(!t)return;

  t.textContent=ikon;
  t.setAttribute('aria-label',label);
  t.title=label;

  t.style.cssText=`
    position:absolute;
    right:${r}px;
    bottom:${bt}px;
    width:${u}px;
    height:${u}px;
    border-radius:50%;
    margin:0;
    padding:0;
    pointer-events:auto;
    font-size:24px;
    opacity:.9;
  `;

  kanan.appendChild(t);
});

// Tombol wujud di atas
[
  'Manusia',
  'Gajah',
  'Harimau',
  'Landak',
  'Phoenix'
].forEach(s=>{
  const t=cari(s);
  if(!t)return;

  t.style.cssText=`
    min-width:92px;
    height:42px;
    margin:0;
    padding:0 10px;
    font-size:13px;
  `;

  wujud.appendChild(t);

  t.addEventListener('pointerup',()=>{
    t.blur();
  });
});

// Tombol lama disembunyikan
const gw=document.createElement('button');
gw.id='gw';
gw.hidden=true;
document.body.appendChild(gw);

// Atur tampilan
(function atur(){
  const off=
    mode=='menu'||
    paused||
    over||
    (dlg&&!dlg[di][1]);

  for(const d of[kiri,kanan,gw]){
    d.style.display=off||dlg?'none':'';
  }

  wujud.hidden=off||!!dlg;

  b.style.display=dlg&&!off?'':'none';

  simpan.hidden=off||!!dlg||!tanya;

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
