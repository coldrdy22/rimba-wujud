// tata letak layar sentuh: gerak di kiri, jurus melingkar di kanan, satu tombol ganti wujud
const tbl=[...b.children];
simpan.onpointerdown=e=>{e.preventDefault();jawab()};
const kotak=id=>{const d=document.createElement('div');d.id=id;document.body.appendChild(d);return d};
const kiri=kotak('kiri'),kanan=kotak('kanan'),wujud=kotak('wujud');wujud.hidden=true;
const cari=s=>tbl.find(t=>t.textContent.includes(s));
['◀','▶'].forEach(s=>kiri.appendChild(cari(s)));
[['J',16,16,78],['K',104,12,58],['L',92,84,58],['U',18,104,58],['▲',170,10,62],['Dodge',166,146,56],['Block',162,78,56],['Semut',96,154,52],['Sihir',28,172,52]].forEach(([s,r,bt,u])=>{const t=s.length==1?tbl.find(q=>q.textContent==s):cari(s);if(s.length>1)t.textContent=s=='Block'?'🛡 ;':s=='Dodge'?'💨':s=='Semut'?'👑 Semut':'✨ Sihir';t.style.cssText=`right:${r}px;bottom:${bt}px;width:${u}px;height:${u}px`;kanan.appendChild(t)});
['Manusia','Gajah','Harimau','Landak','Phoenix'].forEach(s=>{const t=cari(s);wujud.appendChild(t);t.addEventListener('pointerup',()=>setTimeout(()=>wujud.hidden=true,60))});
const gw=document.createElement('button');gw.id='gw';gw.textContent='🐾 Wujud';gw.onclick=()=>{wujud.hidden=!wujud.hidden;gw.blur()};document.body.appendChild(gw);
(function atur(){const off=mode=='menu'||paused||over||(dlg&&!dlg[di][1]);for(const d of[kiri,kanan,gw])d.style.display=off||dlg?'none':'';if(off||dlg)wujud.hidden=true;b.style.display=dlg&&!off?'':'none';
simpan.hidden=off||!!dlg||!tanya;
if(!simpan.hidden){const t=dijawab==tanya?'✔ Tersimpan':diserang()?'⚔ Diserang, belum bisa simpan':'💾 Simpan (E)';if(simpan.textContent!=t)simpan.textContent=t;simpan.classList.toggle('mati',t[0]!='💾')}
const s=cari('Sihir'),sisaCd=Math.max(0,Math.ceil(((cd.i||0)-T)/60));if(sisaCd)s.dataset.cd=sisaCd;else delete s.dataset.cd;requestAnimationFrame(atur)})();

// ---------- HP ----------
addEventListener('contextmenu',e=>{if(e.target!=kodeIn)e.preventDefault()});
addEventListener('blur',clear);
const sentuh=matchMedia('(pointer:coarse)'),tegak=matchMedia('(orientation:portrait)');
const cekPutar=()=>{if(sentuh.matches&&tegak.matches)setPause(1)};
tegak.addEventListener('change',cekPutar);
for(const t of[st,s2,s3,s4,s5,s6,pr])t.addEventListener('click',cekPutar);
const akar=document.documentElement;
penuh.hidden=!akar.requestFullscreen;
penuh.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else{await akar.requestFullscreen();await screen.orientation.lock('landscape')}}catch(e){}penuh.blur()};
