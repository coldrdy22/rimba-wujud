// chapter terbuka setelah chapter sebelumnya tamat; mode admin membuka semuanya (selama halaman terbuka)
let buka=1,admin=false,god=false;
try{buka=+localStorage.getItem('rw_chapter')||1}catch(e){}
const label={s2:s2.innerHTML,s3:s3.innerHTML,s4:s4.innerHTML,s5:s5.innerHTML,s6:s6.innerHTML};
function kunci(){[[s2,2],[s3,3],[s4,4],[s5,5],[s6,6]].forEach(([b,n])=>{const off=!admin&&buka<n;b.disabled=off;b.innerHTML=off?ik('kunci')+'Chapter '+n+'<small>Tamatkan Chapter '+(n-1)+' dulu</small>':label[b.id]})}
function tamat(n){if(n<=buka)return;buka=n;try{localStorage.setItem('rw_chapter',n)}catch(e){}kunci()}
adm.onclick=()=>{if(admin){admin=false;adm.textContent='';setGod(false);kunci();return}kode.hidden=!kode.hidden;kodeIn.value='';kodeIn.placeholder='Kode admin';if(!kode.hidden)kodeIn.focus()};
kodeIn.onkeyup=e=>e.stopPropagation();
kodeIn.onkeydown=e=>{e.stopPropagation();if(e.key=='Escape')kode.hidden=true;if(e.key=='Enter')cek()};
function cek(){if(kodeIn.value.trim().toLowerCase()=='haafidh'){admin=true;kode.hidden=true;adm.textContent='ADMIN';setGod(false);kunci()}else{kodeIn.value='';kodeIn.placeholder='Kode salah'}}
kodeOk.onclick=cek;
// god mode: darah tidak berkurang dan jurus tanpa cooldown
function setGod(v){god=admin&&v;gd.hidden=!admin;gd.textContent='GOD: '+(god?'ON':'OFF');gd.classList.toggle('on',god)}
gd.onclick=()=>{setGod(!god);gd.blur()};
addEventListener('keydown',e=>{if(admin&&e.key.toLowerCase()=='g'&&e.target!=kodeIn&&!e.repeat)setGod(!god)});kunci();
