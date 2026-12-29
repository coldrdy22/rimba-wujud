// kontrol: joystick/tombol geser, tombol berikon, roda wujud, pengaturan, dan tutorial skill
const $=id=>document.getElementById(id);
const simpanData=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const muat=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const sentuh=matchMedia('(pointer:coarse)'),pc=!sentuh.matches;
const AWAL={gerak:pc?'tombol':'joystick',ukuran:100,tampak:90,kidal:false,pos:{},tombol:{}};
let set={...AWAL,pos:{},tombol:{},...muat('rw_kontrol',{})};
let tahu=muat('rw_tutor',{}),antre=[],edit=false,jeda=0;
const tegak=matchMedia('(orientation:portrait)');
const buat=(tag,id,html='',ortu=document.body)=>{const e=document.createElement(tag);if(id)e.id=id;e.innerHTML=html;ortu.appendChild(e);return e};

// nama, ikon, dan penjelasan jurus per wujud: manusia, gajah, harimau, landak, phoenix
const JURUS=[
{j:['Pukul','pukul','Serangan cepat jarak dekat.'],k:['Tendang','tendang','Lebih kuat dan mendorong musuh.']},
{j:['Batu','batu','Ambil batu di dekatmu lalu lempar. Tanpa batu, gajah menyeruduk.'],k:['Air','air','Di kolam: isap air. Setelah itu: sembur, bisa memadamkan api.'],l:['Injak','injak','Hentakan keras ke musuh di depan.']},
{j:['Cakar','cakar','Cakaran cepat.'],k:['Terkam','terkam','Melompat dan menindih musuh sampai tak bisa melawan.'],l:['Cabik','cabik','Cabikan berat yang membuat musuh pusing.'],u:['Raung','raung','Membuat semua musuh di sekitar terdiam.']},
{j:['Tusuk','tusuk','Tusukan duri jarak dekat.'],k:['Gulung','gulung','Menggelinding menabrak musuh, aman dari serangan.'],l:['Hujan','hujan','Menembakkan duri ke depan.'],u:['Ledak','ledak','Ledakan duri ke segala arah.']},
{j:['Kepak','kepak','Sapuan sayap api.'],k:['Terjang','terkam','Melesat menembus musuh.'],l:['Bola api','api','Tiga bola api yang membakar.'],u:['Kobaran','ledak','Ledakan api raksasa.']}];
const WUJUD=[['Manusia','manusia','1'],['Gajah','gajah','2'],['Harimau','harimau','3'],['Landak','landak','4'],['Phoenix','phoenix','6']];
const bisaWujud=f=>f==3?has||mode=='practice':f==4?bisaPhx():true;

// ---------- tombol layar: posisi = titik tengah dari sudut bawah (kanan untuk jurus, kiri untuk gerak) ----------
const POS={j:[62,66,84],w:[156,46,66],k:[148,126,64],l:[64,158,62],u:[66,232,60],h:[236,44,60],';':[228,118,58],i:[146,204,56],5:[220,188,56],pad:[100,96,150],roda:[100,218,64]};
if(pc)POS.w=[234,96,66];
const lapis=buat('div','lapis'),TB={};
for(const id in POS){const e=buat('button','','',lapis);e.className='tb';e.dataset.id=id;TB[id]=e}
TB.pad.classList.add('pad');
function isi(e,ikon,nama){const id=e.dataset.id,tbl_=pc&&id&&id!='roda'?' ('+kunciKb(id).toUpperCase()+')':'',h=ik(ikon)+'<span>'+nama+tbl_+'</span>';if(e.dataset.isi!=h){e.dataset.isi=h;e.innerHTML=h}}
function isiPad(){const j=set.gerak=='joystick';TB.pad.classList.toggle('dua',!j);TB.pad.innerHTML=j?'<i></i>':ik('kiri')+ik('kanan')}
function tata(){const s=set.ukuran/100*Math.min(1,Math.max(.72,innerHeight/390));
for(const id in POS){const[dx,dy,u]=POS[id],gerak=id=='pad'||id=='roda'||pc&&id=='w',kiri=gerak!=set.kidal,w=u*s,h=id=='pad'&&set.gerak!='joystick'?w*.6:w,o=set.pos[id];
const x=o?o[0]*innerWidth:kiri?dx*s:innerWidth-dx*s,y=o?o[1]*innerHeight:innerHeight-dy*s;
Object.assign(TB[id].style,{width:(id=='pad'&&set.gerak!='joystick'?w*1.15:w)+'px',height:h+'px',left:Math.max(w/2,Math.min(innerWidth-w/2,x))+'px',top:Math.max(h/2,Math.min(innerHeight-h/2,y))+'px'})}
lapis.style.opacity=set.tampak/100}
addEventListener('resize',tata);isiPad();tata();isi(TB.roda,'wujud','Wujud');

// ---------- gerak: jempol boleh digeser tanpa diangkat ----------
let jari=null;
function arah(k,v){if(v){if(!K[k])down(k)}else K[k]=0}
function geser(e){const r=TB.pad.getBoundingClientRect(),x=(e.clientX-r.left-r.width/2)/(r.width/2),y=(e.clientY-r.top-r.height/2)/(r.height/2),j=set.gerak=='joystick',batas=j?.22:0;
arah('a',x<-batas);arah('d',x>batas);
const terbangSkrg=form==4&&j;arah('s',terbangSkrg&&y>.45);if(terbangSkrg)arah('w',y<-.45);
const t=TB.pad.querySelector('i');if(t){const m=Math.max(1,Math.hypot(x,y));t.style.transform=`translate(${x/m*r.width*.3}px,${y/m*r.height*.3}px)`}
else TB.pad.dataset.arah=x<0?'kiri':'kanan'}
function lepasPad(){jari=null;for(const k of'adsw')K[k]=0;const t=TB.pad.querySelector('i');if(t)t.style.transform='';delete TB.pad.dataset.arah}

// ---------- roda wujud ----------
const latar=buat('div','roda','<div id="cincin"></div>'),cincin=$('cincin');latar.hidden=true;
const SEK=WUJUD.map(([n,g,k],f)=>{const e=buat('button','','',cincin);const a=f/5*Math.PI*2-Math.PI/2;e.style.left=50+36*Math.cos(a)+'%';e.style.top=50+36*Math.sin(a)+'%';
e.onpointerdown=v=>{v.preventDefault();v.stopPropagation();pilih(f)};return e});
let sorot=-1;
function bukaRoda(){if(ajar&&!lulus('roda')&&!pc)return;roda=1;sorot=-1;clear();latar.hidden=false;
SEK.forEach((e,f)=>{const ada=bisaWujud(f),sisa=f==4?Math.ceil(((cd.p||0)-T)/60):0;e.disabled=!ada;e.classList.toggle('kini',f==form);e.classList.remove('sorot');
e.innerHTML=ik(ada?WUJUD[f][1]:'kunci')+'<span>'+WUJUD[f][0]+(sisa>0?' '+sisa+'s':'')+'</span>'})}
function tutupRoda(){roda=0;latar.hidden=true}
function pilih(f){if(!bisaWujud(f))return;tutupRoda();antre=[];if(f==form)return;if(f&&f!=4&&form)antre.push('1');antre.push(WUJUD[f][2])}
function arahRoda(e){const r=cincin.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
sorot=-1;const d=Math.hypot(x,y);if(d>r.width*.16&&d<r.width*.62)sorot=(Math.round((Math.atan2(y,x)+Math.PI/2)/(Math.PI*2/5))+5)%5;
SEK.forEach((s,f)=>s.classList.toggle('sorot',f==sorot))}
latar.onpointerdown=tutupRoda;

// ---------- sentuhan ----------
let tarik=null;
for(const id in TB){const e=TB[id];
e.onpointerdown=v=>{v.preventDefault();window.focus();try{e.setPointerCapture(v.pointerId)}catch(x){}
if(edit){tarik=id;return}au();
if(id=='pad'){jari=v.pointerId;geser(v)}else if(id=='roda')bukaRoda();else{e.classList.add('tekan');down(id)}};
e.onpointermove=v=>{if(edit){if(tarik==id){set.pos[id]=[v.clientX/innerWidth,v.clientY/innerHeight];tata()}return}
if(id=='pad'&&v.pointerId==jari)geser(v);if(id=='roda'&&roda)arahRoda(v)};
e.onpointerup=e.onpointercancel=v=>{if(edit){tarik=null;simpanData('rw_kontrol',set);return}
if(id=='pad'){if(v.pointerId==jari)lepasPad()}else if(id=='roda'){if(roda&&sorot>=0&&v.type=='pointerup')pilih(sorot)}else{e.classList.remove('tekan');K[id]=0}}}

// ---------- tutorial wajib: permainan berhenti sampai tombolnya dicoba ----------
const kartu=buat('div','ajar');kartu.hidden=true;
function daftarAjar(){const L=[['gerak','pad','a','kiri','Bergerak','Geser ke kiri atau kanan. Jempol tidak perlu diangkat.'],
['lompat','w','w','lompat','Lompat','Melompati lubang dan serangan. Manusia: tahan di dekat tebing untuk memanjat.']];
const jur=k=>{const s=JURUS[form][k];if(s)L.push([form+k,k,k,s[1],s[0],s[2]])};
jur('j');jur('k');
L.push(['hindar','h','h','hindar','Hindar','Melesat cepat dan kebal sesaat. Pakai saat muncul tanda seru.'],['tahan',';',';','tahan','Tahan','Tekan terus untuk menangkis. Serangan jadi jauh lebih lemah.'],
['roda','roda','roda','wujud','Roda wujud','Tekan, geser ke wujud yang dipilih, lalu lepas. Permainan berhenti selagi roda terbuka.']);
jur('l');jur('u');
if(magic)L.push(['sihir','i','i','sihir','Sihir','Tiga panah sihir. Siap lagi setelah 4 detik.']);
if(crown)L.push(['semut','5','5','mahkota','Pasukan semut','Mahkota memanggil tiga semut untuk membantumu.']);return L}
function cekAjar(){if(ajar||roda||edit||mode=='menu'||dlg||paused||over||p.act||antre.length||T<jeda||form!=4&&p.y<floor(p.x)-1)return;
const a=daftarAjar().find(a=>!tahu[a[0]]&&!(form==4&&(a[1]=='w'||a[1]==';')));if(!a)return;
const[id,tb,k,g,nama,teks]=a,tombolKb={a:kunciKb('a')+' / '+kunciKb('d'),roda:'1 2 3 4 6'}[k]||kunciKb(k);
ajar={id,tb,k};if(!pc){clear();lepasPad()}
kartu.innerHTML=ik(g)+'<div><small>Skill baru</small><b>'+nama+'</b><p>'+teks+'</p><em>'+(sentuh.matches?'Tekan tombol yang berkedip untuk mencoba':'Tekan '+tombolKb.toUpperCase()+' atau tombol yang berkedip')+'</em></div>'}
function lulus(k){const t=ajar.k;k={arrowleft:'a',arrowright:'d',arrowup:'w',' ':'w',shift:'h'}[k]||k;if(!(k==t||t=='a'&&k=='d'||t=='roda'&&'12346'.includes(k)))return false;
tahu[ajar.id]=1;simpanData('rw_tutor',tahu);ajar=0;jeda=T+90;return true}

// ---------- tombol keyboard bisa diganti ----------
const AKSI=[['a','Kiri'],['d','Kanan'],['w','Lompat'],['s','Turun'],['j','Serang 1'],['k','Serang 2'],['l','Serang 3'],['u','Serang 4'],['h','Hindar'],[';','Tahan'],['i','Sihir'],['5','Pasukan semut'],['e','Simpan di altar']];
const kunciKb=a=>set.tombol[a]||a;
function ubahKunci(k){const a=AKSI.find(([a])=>set.tombol[a]==k);if(a)return a[0];return set.tombol[k]&&set.tombol[k]!=k?'':k}

// ---------- menu pengaturan ----------
const panel=buat('div','set');panel.className='ov';panel.hidden=true;
const bilah=buat('div','bilah','<span>Seret tombol ke tempat yang kamu mau</span><button id="selesai">'+ik('cek')+'Selesai</button>');bilah.hidden=true;
let tunggu=null;
function isiPanel(){panel.innerHTML=`<h2>Pengaturan kontrol</h2>
<label>Gerak<select id="sg"><option value="joystick">Joystick</option><option value="tombol">Tombol kiri/kanan</option></select></label>
<label>Ukuran tombol<input id="su" type="range" min="70" max="130" value="${set.ukuran}"></label>
<label>Kejelasan tombol<input id="st2" type="range" min="35" max="100" value="${set.tampak}"></label>
<label>Tombol serang di kiri<input id="sk" type="checkbox"${set.kidal?' checked':''}></label>
<div class="baris"><button id="sp">Atur posisi</button><button id="sr">Kembalikan awal</button><button id="su2">Ulangi tutorial</button></div>
<details><summary>Tombol keyboard</summary><div class="kunci">${AKSI.map(([a,n])=>`<button data-a="${a}">${n}<b>${tunggu==a?'...':kunciKb(a).toUpperCase()}</b></button>`).join('')}</div></details>
<button id="stutup">Selesai</button>`;
$('sg').value=set.gerak;const ubah=()=>{simpanData('rw_kontrol',set);tata()};
$('sg').onchange=e=>{set.gerak=e.target.value;delete set.pos.pad;isiPad();ubah()};
$('su').oninput=e=>{set.ukuran=+e.target.value;ubah()};$('st2').oninput=e=>{set.tampak=+e.target.value;ubah()};
$('sk').onchange=e=>{set.kidal=e.target.checked;set.pos={};ubah()};
$('sr').onclick=()=>{set={...AWAL,pos:{},tombol:{}};isiPad();ubah();isiPanel()};
$('su2').onclick=e=>{tahu={};simpanData('rw_tutor',tahu);e.target.textContent='Tutorial diulang'};
$('sp').onclick=()=>{edit=true;panel.hidden=true;bilah.hidden=false;tata()};
$('stutup').onclick=()=>{panel.hidden=true;tunggu=null};
for(const b of panel.querySelectorAll('[data-a]'))b.onclick=()=>{tunggu=b.dataset.a;isiPanel();panel.querySelector('details').open=true}}
$('selesai').onclick=()=>{edit=false;tarik=null;bilah.hidden=true;panel.hidden=false;simpanData('rw_kontrol',set)};
addEventListener('keydown',e=>{if(panel.hidden&&!edit)return;e.stopImmediatePropagation();e.preventDefault();const k=e.key.toLowerCase();
if(tunggu){if(k!='escape'&&!['p','m','x','g','enter','shift','1','2','3','4','6'].includes(k)){for(const[a]of AKSI)if(a!=tunggu&&kunciKb(a)==k)set.tombol[a]=kunciKb(tunggu);set.tombol[tunggu]=k;simpanData('rw_kontrol',set)}tunggu=null;isiPanel();panel.querySelector('details').open=true}
else if(k=='escape'&&!edit)panel.hidden=true},true);
for(const ortu of[menu,pause]){const b=buat('button','',ik('atur')+'Pengaturan kontrol',ortu);b.onclick=()=>{isiPanel();panel.hidden=false;b.blur()}}

// ---------- ikon pada tombol tetap ----------
back.innerHTML=ik('jeda')+'Jeda';skip.innerHTML=ik('lewati')+'Lewati dialog';penuh.innerHTML=ik('penuh');sn.innerHTML=ik(muted?'bisu':'suara');
simpan.onpointerdown=e=>{e.preventDefault();jawab()};

// petunjuk dalam dialog: di layar sentuh pakai nama tombol, bukan huruf keyboard
const HP=[['J pukul','Tombol Pukul dan Tendang untuk menyerang. Geser joystick untuk jalan, tombol Lompat untuk melompat.'],
['Mode Manusia (1)','Sebagai Manusia, dekati tebing lalu tahan Lompat.'],['Awas semut penembak','Awas semut penembak asam di atas! Lompati asamnya, Tahan, atau Hindar.'],
['Tekan 2.','Pilih Gajah di roda Wujud. Di kolam, tombol Air mengisap lalu menyembur. Ada juga Batu dan Injak.'],
['Tekan 1 dulu','Pilih Harimau di roda Wujud. Dengan Terkam, kamu menindih musuh sampai tak bisa melawan.'],
['Semut asam menembak','Semut asam menembak dari jauh: lompati atau Tahan. Semut besar lebih tahan pukul.'],
['Saat muncul tanda','Saat muncul tanda ! ia menyeruduk. Tekan Hindar atau Tahan.'],
['Kamu sekarang landak','Kamu sekarang landak: Tusuk, Gulung, Hujan duri, dan Ledak. Tombol Tahan menjadikanmu bola duri.'],
['Tahan ; sebagai','Tahan sebagai landak: capit melukai mereka, bisa terpantul balik.'],
['Tekan 5','Tombol Semut memanggil 3 semut. Lompati sungai asam! Gajah tidak bisa melompat sejauh itu.'],
['W naik','Tombol Naik atau joystick ke atas untuk naik, ke bawah untuk turun. Api membakar musuh perlahan.'],
['Tekan 6','Pilih Phoenix atau Manusia lewat roda Wujud.'],['KEKUATAN MAGIS','KEKUATAN MAGIS! Semua wujud bersinar, kekuatan 2x lipat, dan tombol Sihir terbuka.']];
if(sentuh.matches)for(const n in D)for(const d of D[n]){const g=d[1]=='Petunjuk'&&HP.find(([a])=>d[2].startsWith(a));if(g)d[2]=g[1]}

// ---------- perbarui tiap frame ----------
(function atur_(){const off=mode=='menu'||paused||over||!!dlg;
if(off&&roda)tutupRoda();if(off){antre=[];if(jari!==null)lepasPad();if(ajar){ajar=0}}
if(!off&&antre.length&&!roda&&!p.act&&!P['1']&&!P['2']&&!P['3']&&!P['4']&&!P['6'])P[antre.shift()]=1;
cekAjar();
lapis.style.display=edit||!off?'':'none';lapis.classList.toggle('edit',edit);lapis.style.zIndex=edit?6:'';
kartu.hidden=!ajar;
for(const k of['j','k','l','u']){const s=JURUS[form][k];TB[k].hidden=!s&&!edit;if(s)isi(TB[k],s[1],s[0])}
isi(TB.w,'lompat',form==4?'Naik':'Lompat');isi(TB.h,'hindar','Hindar');isi(TB[';'],'tahan','Tahan');isi(TB.i,'sihir','Sihir');isi(TB[5],'mahkota','Semut');
TB[';'].hidden=form==4&&!edit;TB.i.hidden=!magic&&!edit;TB[5].hidden=!crown&&!edit;TB.roda.hidden=ch==4&&terbang()&&!edit;
for(const id in TB){const e=TB[id],c=id=='i'?cd.i:id=='5'?cd.s:id=='h'?cd.h:'jklu'.includes(id)?cd[form+id]:0,s=Math.ceil(((c||0)-T)/60);
if(s>0&&!edit)e.dataset.cd=s;else delete e.dataset.cd;e.classList.toggle('kedip',ajar&&ajar.tb==id);e.classList.toggle('redup',!pc&&!!ajar&&ajar.tb!=id)}
b.style.display=dlg&&mode!='menu'&&!paused&&!over?'':'none';
simpan.hidden=off||!tanya;
if(!simpan.hidden){const[g,t,m]=dijawab==tanya?['cek','Tersimpan',1]:diserang()?['pedang','Diserang, belum bisa simpan',1]:['simpan','Simpan',0];isi(simpan,g,t);simpan.classList.toggle('mati',!!m)}
requestAnimationFrame(atur_)})();

// ---------- HP ----------
addEventListener('contextmenu',e=>{if(e.target!=kodeIn)e.preventDefault()});
addEventListener('blur',()=>{clear();lepasPad()});
const cekPutar=()=>{if(sentuh.matches&&tegak.matches)setPause(1)};
tegak.addEventListener('change',cekPutar);
for(const t of[st,s2,s3,s4,s5,s6,pr])t.addEventListener('click',cekPutar);
const akar=document.documentElement;
penuh.hidden=!akar.requestFullscreen;
penuh.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else{await akar.requestFullscreen();await screen.orientation.lock('landscape')}}catch(e){}penuh.blur()};
