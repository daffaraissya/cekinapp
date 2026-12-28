'use strict';
const P={back:'<path d="M19 12H5M11 6l-6 6 6 6"/>',next:'<path d="M5 12h14M13 6l6 6-6 6"/>',out:'<path d="M7 17 17 7M9 7h8v8"/>',in:'<path d="M17 7 7 17M15 17H7V9"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="3"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-5 4-7 8-7s7 2 8 7"/>',
sound:'<path d="M4 9v6h4l5 4V5L8 9zM16 9c1.5 1.5 1.5 4.5 0 6M19 6c3 3 3 9 0 12"/>',check:'<path d="m5 13 4 4L19 7"/>',warn:'<path d="M12 4 2.5 20h19zM12 10v4M12 17v.5"/>',
home:'<path d="M4 11 12 4l8 7v9h-5v-6H9v6H4z"/>',chart:'<path d="M5 20V11M12 20V4M19 20v-6"/>',gear:'<path d="M4 7h10M18 7h2M4 17h2M10 17h10"/><circle cx="16" cy="7" r="2"/><circle cx="8" cy="17" r="2"/>',
qr:'<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h2v2h-2zM18 18h2v2h-2zM18 14h2M14 18v2"/>',cash:'<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.5"/>',
del:'<path d="M9 5h11v14H9l-6-7zM12 9l5 6M17 9l-5 6"/>',bell:'<path d="M6 17V10a6 6 0 0 1 12 0v7l2 2H4zM10 21h4"/>',battery:'<rect x="3" y="8" width="16" height="9" rx="2.5"/><path d="M22 11v3M7 11v3M11 11v3"/>',
shop:'<path d="M4 10v10h16V10M3 10l2-6h14l2 6c-1.5 2-4.5 2-6 0-1.5 2-4.5 2-6 0-1.5 2-4.5 2-6 0z"/>',share:'<circle cx="6" cy="12" r="3"/><circle cx="17" cy="6" r="3"/><circle cx="17" cy="18" r="3"/><path d="m9 11 5-3M9 13l5 3"/>',cloud:'<path d="M7 18h10a4 4 0 0 0 .5-8A6 6 0 0 0 6 9a4.5 4.5 0 0 0 1 9zM4 4l16 16"/>'};
const ic=(n,s)=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"${s?` style="width:${s}px;height:${s}px"`:''}>${P[n]}</svg>`;
const rp=n=>(n<0?'-':'')+'Rp'+Math.abs(n).toLocaleString('id-ID');
const now=()=>new Date().toTimeString().slice(0,5).replace(':','.');
const SAT=['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
function bilang(n){const j=(h,r)=>r?h+' '+bilang(r):h,f=Math.floor;
 if(!n)return'nol';if(n<12)return SAT[n];if(n<20)return SAT[n-10]+' belas';if(n<100)return j(SAT[f(n/10)]+' puluh',n%10);
 if(n<200)return j('seratus',n-100);if(n<1000)return j(SAT[f(n/100)]+' ratus',n%100);if(n<2000)return j('seribu',n-1000);
 if(n<1e6)return j(bilang(f(n/1000))+' ribu',n%1000);return j(bilang(f(n/1e6))+' juta',n%1e6)}

/* avatar ilustrasi */
const AV={Sari:['#F5A9A0','#3A2418',1],Budi:['#8FCBEF','#1E1A18',0],Dewi:['#FFD27A','#2A1B12',1],Saya:['#C5EA5C','#2A1B12',0]};
function av(n){const [bg,h,long]=AV[n]||['#C5EA5C','#222',0];return `<span class="av"><svg viewBox="0 0 56 56" width="56" height="56" aria-hidden="true"><rect width="56" height="56" fill="${bg}"/>${long?`<path d="M13 46V25a15 15 0 0 1 30 0v21z" fill="${h}"/>`:''}<path d="M8 56c2-12 10-15 20-15s18 3 20 15z" fill="#141714"/><circle cx="28" cy="27" r="11" fill="#F3C7A0"/><path d="M16 26c0-18 24-18 24 0-5-1-9-3-11-7-3 4-7 6-13 7z" fill="${h}"/><path d="M24 31q4 3 8 0" stroke="#141714" stroke-width="1.6" fill="none" stroke-linecap="round"/></svg></span>`}

/* maskot Kin */
const img=(n,h,cls='',alt='')=>`<img class="art ${cls}" src="img/${n}.webp" alt="${alt}" style="height:${h}px">`;
const star=(x,y,s)=>`<svg class="spark" style="left:${x}px;top:${y}px" width="${s}" height="${s}" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 0c1 6 4 9 10 10-6 1-9 4-10 10-1-6-4-9-10-10 6-1 9-4 10-10z" fill="currentColor"/></svg>`;

/* data contoh */
const mk=(id,who,ago,from,to,qris,sale,out,diff,gap)=>({id,who,ago,from,to,start:200000,pays:qris.map((a,i)=>({a,t:`${String(+from.slice(0,2)+i).padStart(2,'0')}.${12+i*7}`})).reverse(),
 cash:[{type:'in',a:sale,t:from.slice(0,3)+'40'},{type:'out',a:out,t:to.slice(0,3)+'05'}],counted:200000+sale-out+diff,gaps:gap?['08.05–08.20']:[],fix:[],sent:true});
const S={mode:'team',scr:'splash',ob:0,hp:'0812 0000 0000',otp:'',biz:'Warung Bu Rina',owner:false,amount:0,sound:true,done:{},sv:{i:0,a:{},note:''},svBack:'utama',step:0,tested:false,who:null,pin:'',pinOk:false,digits:'',ctype:'in',modal:null,sel:null,days:7,fw:null,
 app:'GoPay Merchant',listen:true,offline:false,mute:false,unread:false,fresh:0,nid:100,noShift:[],staff:['Sari','Budi','Dewi'],
 active:{id:50,who:'Sari',ago:0,from:'13.00',start:200000,pays:[{a:25000,t:'14.38'},{a:48000,t:'14.12'},{a:32000,t:'13.45'},{a:125000,t:'13.10'}],cash:[],gaps:[],fix:[]},
 closed:[mk(1,'Budi',0,'07.00','13.00',[48000,25000,132000,25000],220000,40000,-15000,1),mk(2,'Sari',1,'13.00','19.00',[48000,215000,32000,35000],315000,50000,0),
 mk(3,'Dewi',1,'07.00','13.00',[88000,25000,132000],190000,25000,5000),mk(4,'Budi',2,'13.00','19.00',[148000,95000,72000],260000,30000,0),
 mk(5,'Sari',3,'07.00','13.00',[48000,225000,132000],340000,60000,0),mk(6,'Dewi',4,'07.00','13.00',[58000,125000],180000,20000,-2000),
 mk(7,'Budi',5,'13.00','19.00',[78000,65000,92000],240000,45000,0),mk(8,'Sari',6,'07.00','13.00',[118000,45000],170000,15000,0)]};

const sum=a=>a.reduce((t,x)=>t+x.a,0);
const calc=s=>{const sale=sum(s.cash.filter(c=>c.type=='in')),out=sum(s.cash.filter(c=>c.type=='out')),exp=s.start+sale-out,fin=s.fix.length?s.fix.at(-1).b:s.counted;
 return{qris:sum(s.pays),sale,out,exp,fin,diff:fin==null?null:fin-exp}};
const date=ago=>{const d=new Date();d.setDate(d.getDate()-ago);return d};
const dlabel=ago=>ago==0?'Hari ini':ago==1?'Kemarin':date(ago).toLocaleDateString('id-ID',{weekday:'short',day:'numeric',month:'short'});
const find=id=>S.closed.find(s=>s.id==id)||(S.active&&S.active.id==id?S.active:null);
const home=()=>S.active?'utama':'mulai';
const solo=()=>S.mode=='solo',nm=s=>solo()?'Saya':s.who;

/* potongan UI */
const bar=(t,back,right='<span></span>')=>`<div class="top">${back?`<button class="round" data-go="${back}" aria-label="Kembali">${ic('back')}</button>`:'<span></span>'}<h2>${t}</h2>${right}</div>`;
const btn=(t,a,cls='',i='',dis=false)=>`<button class="btn ${cls}" data-a="${a}" ${dis?'disabled':''}>${i?ic(i):''}${t}</button>`;
const alertBox=(i,t)=>`<div class="alert">${ic(i)}<span>${t}</span></div>`;
const tx=(i,a,b,v,nw)=>`<div class="tx ${nw?'new':''}"><span class="ic">${ic(i)}</span><div><b>${a}</b><small>${b}</small></div><span class="v">${v}</span></div>`;
const speech=(n,t)=>`<div class="speech">${img(n,96)}<span>${t}</span></div>`;
const pad=money=>`<div class="pad">${['1','2','3','4','5','6','7','8','9',money?'000':'','0','del'].map(k=>k?`<button data-k="${k}" aria-label="${k=='del'?'Hapus':k}">${k=='del'?ic('del'):k}</button>`:'<span></span>').join('')}</div>`;
const dots=()=>`<div class="dots ${S.wrong?'wrong':''}" aria-label="${S.pin.length} dari 4 angka PIN">${[0,1,2,3].map(i=>`<i class="${i<S.pin.length?'on':''}"></i>`).join('')}</div>`;
const amountBox=l=>`<div class="amount"><small>${l}</small><div>${rp(+S.digits||0)}</div></div>`;
const dock=()=>`<nav class="dock">${[['pemilik','home','Hari ini'],['riwayat','chart','Riwayat'],['pengaturan','gear','Atur']].map(([g,i,t])=>`<button data-go="${g}" class="${S.scr==g?'on':''}" aria-label="${t}">${ic(i)}${S.scr==g?t:''}</button>`).join('')}</nav>`;
const receipt=s=>{const c=calc(s);return `<div class="sheet"><div class="kv"><span>Uang awal</span><b>${rp(s.start)}</b></div><div class="kv"><span>+ Terima tunai</span><b>${rp(c.sale)}</b></div><div class="kv"><span>− Uang keluar</span><b>${rp(c.out)}</b></div>${c.fin!=null?`<div class="kv sum"><span>Seharusnya</span><span>${rp(c.exp)}</span></div><div class="kv"><span>Dihitung</span><b>${rp(c.fin)}</b></div>`:''}</div>`};
const verdict=d=>`<div class="verdict ${d<0?'short':''}">${d==0?`${ic('check',44)}<div class="big" style="font-size:30px">Uang cocok.</div>`:`<div style="font-weight:600">${d<0?'Kurang':'Lebih'}</div><div class="big">${rp(Math.abs(d))}</div><div style="font-size:13px">Cek catatan tunai.</div>`}</div>`;
const fixes=s=>s.fix.map(f=>`<div class="sheet"><b style="font-size:14px">Koreksi ${f.t}</b><div class="kv"><span>Sebelum</span><b>${rp(f.a)}</b></div><div class="kv"><span>Sesudah</span><b>${rp(f.b)}</b></div><div class="muted">Alasan: ${f.r.replace(/</g,'&lt;')}</div></div>`).join('');
const shiftCard=s=>{const c=calc(s),d=c.diff;return `<button class="shift" data-shift="${s.id}">${av(nm(s))}<div class="mid"><span class="tag ${d==null?'run':d<0?'short':''}">${d==null?'Berjalan':d<0?'Kurang '+rp(-d):d>0?'Lebih '+rp(d):'Uang cocok'}</span><div style="font-weight:600;font-size:15px;margin-top:4px">${solo()?dlabel(s.ago):s.who}</div><div class="muted">${solo()?'':dlabel(s.ago)+' · '}${s.from}–${s.to||'sekarang'}</div>${s.gaps.length?'<div style="font-size:12px;color:#3D2E00;font-weight:600">Sempat tidak mendengarkan</div>':''}</div><div style="text-align:right"><div class="muted" style="font-size:11px">QRIS</div><b style="font-size:14px">${rp(c.qris)}</b></div></button>`};
function chart(list){const cols=[6,5,4,3,2,1,0].map(a=>{const l=list.filter(s=>s.ago==a);return{a,q:l.reduce((t,s)=>t+calc(s).qris,0),c:l.reduce((t,s)=>t+calc(s).sale,0)}});
 const unit=Math.max(100000,Math.ceil(Math.max(...cols.map(x=>x.q+x.c))/7/50000)*50000);
 return `<div class="chart">${cols.map(x=>`<div class="col" role="img" aria-label="${dlabel(x.a)}: QRIS ${rp(x.q)}, tunai ${rp(x.c)}">${Array.from({length:Math.round(x.q/unit)+Math.round(x.c/unit)},(_,i)=>`<i class="${i<Math.round(x.q/unit)?'':'c'}" style="--n:${i}"></i>`).join('')}</div>`).join('')}</div><div class="days">${cols.map(x=>`<span>${x.a?date(x.a).getDate():'Ini'}</span>`).join('')}</div><div class="legend"><span><i></i>QRIS</span><span><i style="background:var(--lime2)"></i>Tunai</span><span class="muted">1 kotak ≈ ${rp(unit)}</span></div>`}

const SLIDES=[['jump','Heard it?<br>It\'s in.','Uang QRIS masuk, HP langsung menyebut jumlahnya. Tidak perlu intip layar pembeli.'],['coin','Tangan tetap<br>di dagangan','Sambil bungkus pesanan pun kamu tahu uangnya sudah diterima.'],['count','Tutup shift,<br>tanpa ribut','Hitung uang laci dulu, baru Cekin tunjukkan cocok atau tidak.']];
const SV=[['biz','Usaha kamu apa?',['Warung makan','Kedai minuman','Toko kelontong','Jasa (laundry, pangkas, bengkel)','Lainnya']],
 ['jaga','Sehari-hari siapa yang jaga?',['Saya sendiri','Saya dan karyawan','Karyawan saja']],
 ['ragu','Seberapa sering kamu ragu pembayaran QRIS sudah masuk?',['Hampir tiap hari','Beberapa kali seminggu','Jarang','Tidak pernah']],
 ['fitur','Fitur mana yang paling kamu butuhkan?',['Suara uang masuk','Tutup shift dan selisih','Catatan uang tunai','Laporan untuk pemilik']],
 ['bayar','Kalau berbayar, yang masuk akal per bulan?',['Hanya mau yang gratis','Sampai Rp20.000','Rp20.000 sampai Rp50.000','Di atas Rp50.000']]];
const svText=()=>'Jawaban survei Cekin\n'+SV.map(([k,q])=>`- ${q} ${S.sv.a[k]||'-'}`).join('\n')+(S.sv.note?`\n- Catatan: ${S.sv.note}`:'');
const esc=t=>t.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const invite=()=>S.done.survei?'':`<button class="invite" data-a="survey">${img('happy',64)}<span><b>Bantu Cekin 1 menit</b><small>5 pertanyaan singkat soal usaha kamu</small></span></button>`;
const STEPS=[['excited','Akses notifikasi','Izinkan akses notifikasi supaya HP bisa menyebut uang yang masuk.','Izinkan'],['sleepy','Baterai','Biarkan aplikasi tetap aktif supaya suara tidak berhenti.','Izinkan'],['curious','Aplikasi merchant','Pilih aplikasi yang memberi tahu kalau QRIS kamu dibayar.','Pakai aplikasi ini'],['happy','Tes suara','Dengarkan contoh suara. Besarkan volume kalau kurang jelas.','Tes suara']];
const APPS=['GoPay Merchant','DANA Bisnis','ShopeePay Partner'];
const appOpts=()=>APPS.map(a=>`<button class="opt ${S.app==a?'on':''}" data-app="${a}" aria-pressed="${S.app==a}">${a}${S.app==a?ic('check'):''}</button>`).join('');

const V={
splash:()=>`<div class="splash" data-a="skipSplash">${img('happy',220)}<div class="logo">cekin</div><p>Heard it? It's in.</p></div>`,
sambutan:()=>{const [a,h,p]=SLIDES[S.ob];return `<div class="ob"><div class="head"><div class="logo">cekin</div><button class="linkbtn" data-a="quick">Langsung coba</button></div><div class="stage ${S.ob==0?'plain':''}">${img(a,300,'float')}</div><h1>${h}</h1><p>${p}</p><div class="pager" aria-label="Halaman ${S.ob+1} dari 3">${[0,1,2].map(i=>`<i class="${i==S.ob?'on':''}"></i>`).join('')}</div>${btn(S.ob<2?'Lanjut':'Mulai','nextSlide','','next')}</div>`},
masuk:()=>bar('Masuk','sambutan')+`<div class="body">${img('front',170,'float')}<h3 class="title">Halo! Masuk dulu, yuk.</h3><label>Nomor HP (contoh)<input class="f" id="hp" inputmode="tel" maxlength="16" autocomplete="off" value="${esc(S.hp)}"></label><div class="demo-note">Ini tampilan contoh. Tidak ada SMS atau akun, dan yang kamu ketik tidak dikirim ke mana pun. Tidak perlu nomor asli.</div></div><div class="foot">${btn('Kirim kode','sendOtp','','next')}<button class="linkbtn" data-a="quick">Lewati, langsung coba</button></div>`,
kode:()=>bar('Kode contoh','masuk')+`<div class="body">${img('curious',150)}<p style="text-align:center;font-size:14px">Ketik kode contoh <b>1234</b></p><div class="otp" aria-label="Kode: ${S.otp.length} dari 4 angka">${[0,1,2,3].map(i=>`<i class="${S.otp[i]?'on':''}">${S.otp[i]||''}</i>`).join('')}</div>${S.wrong?alertBox('warn','Kodenya 1234. Coba lagi.'):''}${pad(false)}</div>`,
usaha:()=>bar('Kenalan','masuk')+`<div class="body">${img('excited',170,'float')}<h3 class="title">Nama usaha kamu?</h3><label>Nama usaha<input class="f" id="biz" maxlength="28" autocomplete="off" value="${esc(S.biz)}"></label></div><div class="foot">${btn('Lanjut','saveBiz','','next')}</div>`,
mode:()=>bar('Usaha kamu','usaha')+`<div class="body"><h3 style="font-size:26px;font-weight:600;line-height:1.25">Siapa yang jaga usaha kamu?</h3><p class="muted">Cekin menyesuaikan langkahnya. Bisa diganti di Pengaturan.</p>
 ${[['solo','Ilustrasi pemilik menjaga lapak sendiri','Saya jaga sendiri','Tanpa PIN kasir. Buka kasir, dengar uang masuk, cocokkan laci.'],['team','Ilustrasi kasir bekerja dan pemilik memantau dari HP','Dijaga orang lain','Tiap kasir punya PIN dan shift. Pemilik dapat laporan selisih.']].map(([k,a,t,d])=>`<button class="choice ${S.mode==k?'on':''}" data-mode="${k}" aria-pressed="${S.mode==k}"><img src="img/${k}.webp" alt="${a}"><b>${t}</b><small>${d}</small></button>`).join('')}</div><div class="foot">${btn('Lanjut','toSetup','','next')}</div>`,
pasang:()=>{const [i,t,w,b]=STEPS[S.step];return bar('Pasang Cekin',S.step?'':'mode',`<span class="muted" style="text-align:right">${S.step+1}/4</span>`)+`<div class="body"><div class="steps">${[0,1,2,3].map(n=>`<i class="${n<=S.step?'on':''}"></i>`).join('')}</div><div class="hero">${star(40,44,22)}${star(280,180,30)}${img(i,220,'float')}</div><h3 style="font-size:28px;font-weight:600;line-height:1.2">${t}</h3><p style="font-size:14px;line-height:1.6">${w}</p>${S.step==2?appOpts():''}</div><div class="foot">${S.step<3?btn(b,'step'):btn('Tes suara','test','','sound')+(S.tested?btn('Selesai, siap menerima','done','lime'):'')}</div>`},
mulai:()=>solo()?bar('Buka kasir','',`<button class="round" data-go="pemilik" aria-label="Riwayat">${ic('chart')}</button>`)+`<div class="body">${speech('sit','Isi uang awal di laci, lalu buka kasir.')}${amountBox('Uang awal di laci')}${pad(true)}</div><div class="foot">${btn('Buka kasir','start','lime','next',!S.digits)}</div>`:bar('Mulai shift','',`<button class="round" data-go="pin" aria-label="Menu pemilik">${ic('lock')}</button>`)+(!S.pinOk?`<div class="body"><div class="h3">Siapa yang jaga?<span class="muted">PIN contoh 1234</span></div><div class="people">${S.staff.map(n=>`<button class="person ${S.who==n?'on':''}" data-who="${n.replace(/"/g,'')}" aria-pressed="${S.who==n}">${av(n)}${n.replace(/</g,'&lt;')}</button>`).join('')}</div>${S.who?`<div style="text-align:center;font-size:14px">Ketik PIN kamu</div>${dots()}${S.wrong?alertBox('warn','PIN salah. Coba lagi.'):''}${pad(false)}`:img('wait',240,'float')}</div>`
 :`<div class="body">${amountBox('Uang awal di laci')}${pad(true)}</div><div class="foot">${btn('Mulai shift','start','lime','next',!S.digits)}</div>`),
utama:()=>{const s=S.active;if(!s){S.scr='mulai';return V.mulai()}const last=s.pays[0],ring=S.fresh&&Date.now()-S.fresh<2000;
 const st=!S.listen?['warn','Berhenti',1]:S.mute?['warn','Volume nol',1]:S.unread?['warn','Cek pesan',1]:['check','Siap menerima',0];
 return `<div style="display:flex;align-items:center;gap:12px;padding:6px 18px 10px">${av(nm(s))}<div style="flex:1"><div class="muted">${solo()?'Kasir buka':'Shift'} sejak ${s.from}</div><div style="font-size:18px;font-weight:600">${solo()?'Halo!':'Halo, '+s.who}</div></div><button class="round" data-go="${solo()?'pengaturan':'pin'}" aria-label="${solo()?'Pengaturan':'Menu pemilik'}">${ic(solo()?'gear':'user')}</button></div><div class="body">
 <div class="folder ${ring?'ring':''}"><div class="notch"><div class="pill ${st[2]?'bad':''}" role="status"><i>${ic(st[0])}</i>${st[1]}</div></div>${star(178,18,24)}${star(232,112,11)}
 <div class="money"><div class="l" aria-live="polite"><div class="lab">${ring?'Uang masuk!':'Uang masuk terakhir'}</div><div class="amt">${rp(last?last.a:0)}</div><div class="meta"><span>${S.app}</span><span>${last?last.t:'–'}</span></div></div><button class="repeat" data-a="repeat" ${last?'':'disabled'}>${ic('sound')}Ulangi</button></div></div>
 ${S.mute?alertBox('warn','Volume HP nol. Besarkan supaya uang masuk terdengar.'):''}${S.unread?alertBox('warn','Ada pesan pembayaran yang tidak terbaca. Cek aplikasi merchant.'):''}${S.offline?alertBox('cloud','Belum terkirim. Laporan dikirim otomatis saat ada internet.'):''}
 <div class="acts"><button class="act" data-cash="in">${ic('in')}Terima<br>tunai</button><button class="act" data-cash="out">${ic('out')}Uang<br>keluar</button><button class="act" data-go="${solo()?'pemilik':'pin'}">${ic(solo()?'chart':'lock')}${solo()?'Riwayat':'Pemilik'}</button><button class="act lime" data-go="tutup">${ic('check')}Tutup<br>${solo()?'kasir':'shift'}</button></div>
 <div class="sheet"><div class="h3">Pembayaran masuk<span>${rp(sum(s.pays))}</span></div><div class="list">${s.pays.length?s.pays.map((p,i)=>tx('qr','QRIS',p.t,rp(p.a),ring&&!i)).join(''):`<div class="empty">${img('sit',130,'float')}<p class="muted">Belum ada pembayaran ${solo()?'hari':'di shift'} ini. Tekan "Uang masuk" di Coba fitur.</p></div>`}</div></div></div>`},
tunai:()=>bar('Uang tunai','utama')+`<div class="body"><div class="seg">${[['in','Terima tunai'],['out','Uang keluar']].map(([k,t])=>`<button data-ct="${k}" class="${S.ctype==k?'on':''}" aria-pressed="${S.ctype==k}">${t}</button>`).join('')}</div>${amountBox(S.ctype=='in'?'Terima tunai':'Uang keluar')}${pad(true)}</div><div class="foot">${btn('Simpan','saveCash','lime','check',!+S.digits)}</div>`,
tutup:()=>bar(solo()?'Tutup kasir':'Tutup shift','utama')+`<div class="body">${speech('count','Hitung uang di laci, lalu ketik jumlahnya.')}${amountBox('Uang di laci')}${pad(true)}</div><div class="foot">${btn('Kirim hitungan','ask','','next',!S.digits)}</div>`,
hasil:()=>{const s=find(S.sel);return bar(solo()?'Hasil hari ini':'Shift '+s.who,'')+`<div class="body">${img(calc(s).diff?'check':'jump',180,'float')}${verdict(calc(s).diff)}${receipt(s)}${s.gaps.map(g=>alertBox('warn',`Aplikasi tidak mendengarkan ${g}. Cek aplikasi merchant.`)).join('')}${solo()?'':s.sent?'<p class="muted" style="text-align:center">Laporan terkirim ke pemilik.</p>':alertBox('cloud','Belum terkirim. Laporan dikirim otomatis saat ada internet.')}${fixes(s)}${btn('Koreksi hitungan','fixOpen','white')}${invite()}</div><div class="foot">${btn('Selesai','finish')}</div>`},
pin:()=>bar('PIN pemilik',home())+`<div class="body">${img('curious',160)}<p style="text-align:center;font-size:14px">Hanya pemilik yang boleh buka. PIN contoh 9999.</p>${dots()}${S.wrong?alertBox('warn','PIN salah. Coba lagi.'):''}${pad(false)}</div>`,
pemilik:()=>{const l=[...(S.active?[S.active]:[]),...S.closed.filter(s=>s.ago==0)],q=l.reduce((t,s)=>t+calc(s).qris,0)+sum(S.noShift),d=l.reduce((t,s)=>t+(calc(s).diff||0),0),n=l.reduce((t,s)=>t+s.pays.length,0)+S.noShift.length;
 return bar('Hari ini',home())+`<div class="body"><div class="tiles"><div class="tile"><span class="t">${ic('qr')}QRIS masuk</span><div class="n">${rp(q)}</div><p>${n} pembayaran dari ${l.length} ${solo()?'sesi':'shift'}</p></div><div class="tile ${d<0?'red':'dark'}"><span class="t">${ic(d?'warn':'check')}Selisih</span><div class="n">${rp(d)}</div><p>${d?(d<0?'Kurang.':'Lebih.')+' Cek catatan tunai.':'Uang cocok.'} Hanya yang sudah ditutup.</p></div></div>
 <div class="sheet"><div class="h3">7 hari terakhir<span>${rp(S.closed.concat(S.active||[]).reduce((t,s)=>t+calc(s).qris,0))}</span></div>${chart(S.closed.concat(S.active||[]))}</div><div class="h3">${solo()?'Catatan':'Shift'} hari ini</div>${l.map(shiftCard).join('')||'<div class="sheet">Belum ada shift hari ini.</div>'}${S.noShift.length?`<div class="sheet"><div class="h3">Tanpa shift</div>${S.noShift.map(p=>tx('qr','QRIS',p.t,rp(p.a))).join('')}</div>`:''}</div>${dock()}`},
riwayat:()=>{const l=S.closed.filter(s=>s.ago<S.days&&(solo()||!S.fw||s.who==S.fw));return bar('Riwayat',home())+`<div class="body"><div class="seg three">${[[1,'Hari ini'],[7,'7 hari'],[30,'30 hari']].map(([d,t])=>`<button data-days="${d}" class="${S.days==d?'on':''}" aria-pressed="${S.days==d}">${t}</button>`).join('')}</div>${solo()?'':`<div class="people">${S.staff.slice(0,3).map(n=>`<button class="person ${S.fw==n?'on':''}" data-fw="${n}" aria-pressed="${S.fw==n}">${av(n)}${n}</button>`).join('')}</div>`}${l.map(shiftCard).join('')||`<div class="sheet empty">${img('wait',150)}<p>Tidak ada shift untuk pilihan ini.</p></div>`}</div>${dock()}`},
detail:()=>{const s=find(S.sel),c=calc(s);return bar(solo()?'Detail':'Shift '+s.who,'pemilik',`<button class="round" data-a="share" aria-label="Bagikan">${ic('share')}</button>`)+`<div class="body">${c.diff!=null?verdict(c.diff):''}<p class="muted" style="text-align:center">${dlabel(s.ago)} · ${s.from}–${s.to||'sekarang'}</p>${receipt(s)}${s.gaps.map(g=>alertBox('warn',`Aplikasi tidak mendengarkan ${g}. Cek aplikasi merchant.`)).join('')}${fixes(s)}
 <div class="sheet"><div class="h3">QRIS<span>${rp(c.qris)}</span></div>${s.pays.map(p=>tx('qr','QRIS',p.t,rp(p.a))).join('')}</div><div class="sheet"><div class="h3">Catatan tunai</div>${s.cash.map(x=>tx('cash',x.type=='in'?'Terima tunai':'Uang keluar',x.t,rp(x.a))).join('')||'<p class="muted">Belum ada catatan tunai.</p>'}</div>${s.to?btn('Koreksi hitungan','fixOpen','white'):''}</div><div class="foot">${btn('Bagikan laporan','share','','share')}</div>`},
pengaturan:()=>bar('Pengaturan',home())+`<div class="body"><div class="h3">Yang jaga</div><div class="seg">${[['solo','Saya sendiri'],['team','Orang lain']].map(([k,t])=>`<button data-mode="${k}" class="${S.mode==k?'on':''}" aria-pressed="${S.mode==k}">${t}</button>`).join('')}</div><div class="h3">Aplikasi merchant</div>${appOpts()}<div class="h3">Suara</div><div class="sheet"><div class="kv"><span>Bahasa</span><b>Indonesia</b></div><div class="kv"><span>Volume</span><b>${S.mute?'0%':'80%'}</b></div></div>${btn('Tes suara','test','lime','sound')}${solo()?'':`<div class="h3">Kasir</div><div class="sheet">${S.staff.map(n=>`<div class="tx">${av(n)}<div><b>${n.replace(/</g,'&lt;')}</b><small>PIN ••••</small></div></div>`).join('')}</div>${btn('Tambah kasir','staffOpen','white')}`}${invite()}<button class="linkbtn" data-a="logout">Keluar dari demo</button></div>${dock()}`,
survei:()=>{const n=SV.length,i=S.sv.i;
 if(i>n)return bar('Terima kasih','')+`<div class="body">${img('jump',220,'float')}<h3 class="title" style="text-align:center">Makasih sudah isi!</h3><p style="text-align:center;font-size:14px">Jawaban kamu belum terkirim otomatis. Salin atau kirim lewat WhatsApp ke orang yang membagikan link ini.</p><div class="sheet" style="white-space:pre-line;font-size:12.5px;line-height:1.6">${esc(svText())}</div></div><div class="foot">${btn('Kirim lewat WhatsApp','svWa','lime','share')}${btn('Salin jawaban','svCopy','white')}${btn('Kembali ke aplikasi','svClose')}</div>`;
 const head=bar('Survei singkat','')+`<div class="body"><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="${n+1}" aria-valuenow="${i+1}" aria-label="Kemajuan survei"><i style="transform:scaleX(${(i+1)/(n+1)})"></i></div>`;
 const foot=next=>`</div><div class="foot">${next}<button class="linkbtn" data-a="svBack">${i?'Pertanyaan sebelumnya':'Nanti saja'}</button></div>`;
 if(i==n)return head+`${img('happy',150)}<label>Ada saran atau keluhan? (boleh dikosongkan)<textarea class="f" id="note" maxlength="240">${esc(S.sv.note)}</textarea></label>`+foot(btn('Selesai','svNext','','check'));
 const [k,q,o]=SV[i];return head+`${i==0?img('happy',130):''}<h3 class="title" style="font-size:22px">${q}</h3>${o.map(v=>`<button class="opt ${S.sv.a[k]==v?'on':''}" data-sv="${v}" aria-pressed="${S.sv.a[k]==v}">${v}${S.sv.a[k]==v?ic('check'):''}</button>`).join('')}`+foot(btn('Lanjut','svNext','','next',!S.sv.a[k]))}
};

const view=document.getElementById('view'),phone=document.getElementById('phone'),pop=document.getElementById('pop'),side=document.getElementById('side'),backdrop=document.getElementById('backdrop');
let shown='';
const OWNER=['pemilik','riwayat','detail','pengaturan'];
function render(){
 const same=shown==S.scr,keep=same?view.querySelector('.body')?.scrollTop:0;
 const onApp=!['splash','sambutan','masuk','kode','usaha','mode','pasang','survei'].includes(S.scr);
 const banner=S.listen||!onApp?'':`<div class="banner" role="alert"><span class="row">${img('worried',52)}Tidak mendengarkan. Cek aplikasi merchant.</span>${btn('Nyalakan lagi','listen')}</div>`;
 const html=V[S.scr]();
 let m='';
 if(S.modal=='confirm')m=`<h3>Kirim hitungan?</h3><div class="amount"><div>${rp(+S.digits)}</div></div><p style="font-size:14px">Angka tidak bisa diubah tanpa alasan.</p>${btn('Kirim hitungan','send')}${btn('Hitung lagi','recount','white')}`;
 if(S.modal=='fix')m=`<h3>Koreksi hitungan</h3><label>Jumlah baru (Rp)<input class="f" id="fv" inputmode="numeric" maxlength="9"></label><label>Alasan (wajib)<input class="f" id="fr" maxlength="80"></label><p class="muted">Angka lama tetap tersimpan.</p>${btn('Simpan koreksi','fixSave')}${btn('Batal','close','white')}`;
 if(S.modal=='staff')m=`<h3>Tambah kasir</h3><label>Nama<input class="f" id="sn" maxlength="14"></label><label>PIN contoh, 4 angka<input class="f" id="sp" inputmode="numeric" maxlength="4" autocomplete="off"></label>${btn('Simpan','staffSave')}${btn('Batal','close','white')}`;
 view.classList.toggle('enter',!same);
 view.innerHTML=banner+html+(m?`<div class="scrim"><div class="modal" role="dialog" aria-modal="true">${m}</div></div>`:'');
 phone.classList.toggle('lime',S.scr=='splash');
 const b=view.querySelector('.body');if(b&&keep)b.scrollTop=keep;shown=S.scr;
 document.querySelectorAll('#jump button').forEach(x=>x.classList.toggle('on',x.dataset.j==S.scr));
 document.querySelectorAll('#modes button').forEach(x=>x.classList.toggle('on',x.dataset.m==S.mode));
 document.querySelectorAll('#amounts button').forEach(x=>x.classList.toggle('on',+x.dataset.amt==S.amount));
 document.querySelectorAll('#sim button').forEach(x=>{const k=x.dataset.s;x.classList.toggle('on',(k=='listen'&&!S.listen)||(k=='offline'&&S.offline)||(k=='mute'&&S.mute)||(k=='unread'&&S.unread));if(k=='sound')x.textContent=S.sound?'Suara demo: nyala':'Suara demo: mati'});
 document.getElementById('todo').innerHTML=TODO.map(([k,t])=>`<li class="${S.done[k]?'ok':''}"><i>${S.done[k]?ic('check'):''}</i>${t}<span style="position:absolute;left:-9999px">${S.done[k]?' selesai':''}</span></li>`).join('');
}
const TODO=[['masuk','Masuk (contoh)'],['pay','Terima uang masuk'],['tutup','Tutup shift atau kasir'],['pemilik','Lihat laporan pemilik'],['survei','Isi survei']];
let tt;function toast(t){const e=document.getElementById('toast');e.textContent=t;e.style.display='block';e.classList.remove('show');void e.offsetWidth;e.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>e.style.display='none',3200)}

/* suara */
let ac;
function ding(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume();[[880,0],[1320,.11]].forEach(([f,d])=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+d;o.frequency.value=f;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.25,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.45);o.connect(g).connect(ac.destination);o.start(t);o.stop(t+.5)})}catch(e){}}
const words=a=>`Pembayaran diterima, ${bilang(a)} rupiah`;
function speak(t){if(S.mute||!S.sound)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';speechSynthesis.speak(u)}catch(e){}}
function say(a){const t=words(a);toast(t);speak(t)}

/* layar uang masuk */
let pt,po;
function closePop(){if(!pop.classList.contains('show'))return;clearTimeout(pt);pop.classList.add('out');po=setTimeout(()=>pop.className='',300)}
function celebrate(a,where){
 clearTimeout(pt);clearTimeout(po);const t=words(a),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 pop.className='';void pop.offsetWidth;
 pop.innerHTML=`${[...Array(12)].map((_,i)=>`<i class="coin" style="left:${i%2?84+i%3*4:2+i%3*4}%;animation-duration:${1.3+(i%5)*.25}s;animation-delay:${(i%6)*.09}s"></i>`).join('')}<img src="img/coin.webp" alt=""><div class="t">Uang masuk!</div><div class="n" aria-hidden="true">${rp(still?a:0)}</div><div class="w">${t}</div><div class="src">${where}</div>`;
 pop.className='show';
 const n=pop.querySelector('.n'),t0=performance.now();
 if(!still)requestAnimationFrame(function step(now){const k=Math.min(1,Math.max(0,(now-t0)/700));n.textContent=rp(Math.round(a*(1-Math.pow(1-k,3))/500)*500);if(k<1)requestAnimationFrame(step);else n.textContent=rp(a)});
 pt=setTimeout(closePop,2800);
 if(S.sound&&!S.mute)ding();speak(t);
}
pop.onclick=closePop;

/* navigasi */
function go(s,replace){
 if(s=='pin'&&solo())s='pemilik';
 if(s=='utama'||s=='mulai')S.owner=false;
 document.getElementById('toast').style.display='none';S.scr=s;S.modal=null;S.pin='';S.otp='';S.wrong=false;
 if(['tutup','tunai'].includes(s))S.digits='';
 if(s=='mulai'){S.who=null;S.pinOk=false;S.digits=''}
 if(s=='pemilik')S.done.pemilik=1;
 if(s!='splash')history[replace||location.hash=='#'+s?'replaceState':'pushState'](null,'','#'+s);
 render()}
addEventListener('popstate',()=>{let k=location.hash.slice(1);if(!V[k]||k=='splash')k='sambutan';
 if(['utama','tunai','tutup'].includes(k)&&!S.active)k=home();
 if(OWNER.includes(k)&&!S.owner&&!solo())k=home();
 if(['hasil','detail'].includes(k)&&!find(S.sel))k=home();
 S.scr=k;S.modal=null;S.pin='';S.otp='';S.digits='';render()});
function ensureShift(){if(!S.active)S.active={id:S.nid++,who:'Sari',ago:0,from:'13.00',start:200000,pays:[{a:32000,t:'13.45'},{a:125000,t:'13.10'}],cash:[],gaps:[],fix:[]}}
function survey(){S.svBack=['survei','splash'].includes(S.scr)?S.svBack:S.scr;S.sv.i=S.sv.i>SV.length?0:S.sv.i;go('survei')}

function pay(){
 if(!S.listen){toast('Tidak mendengarkan, pembayaran tidak terbaca.');return}
 const a=S.amount||[15000,25000,32000,48000,75000,125000][Math.random()*6|0],p={a,t:now()};
 if(['splash','sambutan','masuk','kode','usaha','mode','pasang','mulai'].includes(S.scr)){ensureShift();go('utama')}
 S.done.pay=1;
 if(S.active){S.active.pays.unshift(p);S.fresh=Date.now();render();setTimeout(()=>{if(S.scr=='utama'&&!S.modal)render()},5200)}
 else{S.noShift.unshift(p);render()}
 celebrate(a,S.active?S.app:S.app+' · tanpa shift')}

const A={
 skipSplash:()=>{go('sambutan',true);return false},
 nextSlide:()=>{if(S.ob<2){S.ob++;shown=''}else{go('masuk');return false}},
 quick:()=>{ensureShift();S.done.masuk=1;go('utama');toast('Pakai data contoh. Selamat mencoba!');return false},
 sendOtp:()=>{go('kode');return false},
 saveBiz:()=>{S.biz=S.biz.trim()||'Warung saya';go('mode');return false},
 logout:()=>{S.ob=0;S.owner=false;go('sambutan');return false},
 step:()=>{S.step++;shown=''},toSetup:()=>{S.step=0;go('pasang');return false},done:()=>{S.step=0;S.tested=false;S.active=null;go('mulai');return false},test:()=>{S.tested=true;say(25000)},
 start:()=>{S.active={id:S.nid++,who:solo()?'Saya':S.who,ago:0,from:now(),start:+S.digits,pays:[],cash:[],gaps:S.listen?[]:[now()+'–sekarang'],fix:[]};go('utama');return false},
 repeat:()=>say(S.active.pays[0].a),
 saveCash:()=>{S.active.cash.push({type:S.ctype,a:+S.digits,t:now()});go('utama');toast('Tersimpan.');return false},
 ask:()=>{S.modal='confirm'},recount:()=>{S.modal=null;S.digits=''},close:()=>{S.modal=null},
 send:()=>{const s=S.active;s.to=now();s.counted=+S.digits;s.sent=!S.offline;S.closed.unshift(s);S.active=null;S.sel=s.id;S.done.tutup=1;go('hasil');return false},
 finish:()=>{go('mulai');return false},listen:()=>toggle('listen'),fixOpen:()=>{S.modal='fix'},staffOpen:()=>{S.modal='staff'},
 fixSave:()=>{const v=document.getElementById('fv').value.replace(/\D/g,''),r=document.getElementById('fr').value.trim();if(!v||!r){toast('Isi jumlah baru dan alasan.');return false}
  const s=find(S.sel);s.fix.push({a:calc(s).fin,b:+v,r,t:now()});s.sent=!S.offline;S.modal=null},
 staffSave:()=>{const n=document.getElementById('sn').value.trim().replace(/["<>&]/g,''),p=document.getElementById('sp').value;if(!n||!/^\d{4}$/.test(p)||S.staff.includes(n)){toast('Isi nama baru dan PIN 4 angka.');return false}S.staff.push(n);S.modal=null},
 share:()=>{const s=find(S.sel),c=calc(s),t=`Laporan shift Cekin - ${s.who}\n${dlabel(s.ago)} ${s.from}-${s.to||'berjalan'}\nQRIS ${rp(c.qris)}\n${c.diff==null?'':'Selisih '+rp(c.diff)}`;copy(t,'Laporan disalin.');return false},
 survey:()=>{survey();return false},
 svNext:()=>{S.sv.i++;if(S.sv.i>SV.length)S.done.survei=1;shown=''},
 svBack:()=>{if(S.sv.i){S.sv.i--;shown=''}else{A.svClose();return false}},
 svClose:()=>{let k=S.svBack;if(!V[k]||['survei','splash'].includes(k))k='sambutan';if(['utama','tunai','tutup'].includes(k)&&!S.active)k=home();if(['hasil','detail'].includes(k)&&!find(S.sel))k=home();go(k);return false},
 svCopy:()=>{copy(svText(),'Jawaban disalin.');return false},
 svWa:()=>{window.open('https://wa.me/?text='+encodeURIComponent(svText()),'_blank','noopener');return false}
};
function copy(t,ok){Promise.resolve().then(()=>navigator.clipboard.writeText(t)).then(()=>toast(ok),()=>toast('Tidak bisa menyalin di browser ini.'))}
function toggle(k){
 if(k=='listen'){S.listen=!S.listen;const s=S.active;if(s){if(!S.listen)s.gaps.push(now()+'–sekarang');else s.gaps=s.gaps.map(g=>g.replace('sekarang',now()))}}
 else{S[k]=!S[k];if(k=='offline'&&!S.offline)S.closed.forEach(s=>s.sent=true)}render()}
function key(k){
 S.wrong=false;
 if(S.scr=='kode'){
  S.otp=k=='del'?S.otp.slice(0,-1):(S.otp+k).slice(0,4);render();
  if(S.otp.length==4){if(S.otp=='1234'){S.done.masuk=1;go('usaha')}else{S.otp='';S.wrong=true;render()}}
  return}
 if(S.scr=='pin'||(S.scr=='mulai'&&!S.pinOk&&!solo())){
  S.pin=k=='del'?S.pin.slice(0,-1):(S.pin+k).slice(0,4);
  if(S.pin.length==4){const ok=S.pin==(S.scr=='pin'?'9999':'1234');S.pin='';if(!ok)S.wrong=true;else if(S.scr=='pin'){S.owner=true;go('pemilik');return}else{S.pinOk=true;S.digits=''}}
 }else S.digits=k=='del'?S.digits.slice(0,-1):S.digits=='0'?(+k?k:'0'):(S.digits+k).replace(/^0+(?=.)/,'').replace(/^000$/,'0').slice(0,9);
 render()}
view.addEventListener('click',e=>{const b=e.target.closest('button,[data-a]');if(!b||b.disabled)return;const d=b.dataset;
 if(d.go!=null){if(d.go==''){S.step--;shown='';render()}else go(d.go)}
 else if(d.k)key(d.k);
 else if(d.a){if(A[d.a]()!==false)render()}
 else if(d.who){S.who=d.who;S.pin='';S.wrong=false;render()}
 else if(d.mode){S.mode=d.mode;render()}
 else if(d.app){S.app=d.app;render()}
 else if(d.cash){S.ctype=d.cash;go('tunai')}
 else if(d.ct){S.ctype=d.ct;render()}
 else if(d.shift){S.sel=+d.shift;go('detail')}
 else if(d.days){S.days=+d.days;render()}
 else if(d.fw){S.fw=S.fw==d.fw?null:d.fw;render()}
 else if(d.sv){S.sv.a[SV[S.sv.i][0]]=d.sv;render()}
});
view.addEventListener('input',e=>{const t=e.target;if(t.id=='hp')S.hp=t.value;if(t.id=='biz')S.biz=t.value;if(t.id=='note')S.sv.note=t.value});
addEventListener('keydown',e=>{if(e.key=='Escape'){closePop();drawer(false);return}if(['INPUT','TEXTAREA'].includes(e.target.tagName)||!view.querySelector('.pad')||S.modal)return;if(/^\d$/.test(e.key))key(e.key);else if(e.key=='Backspace')key('del')});

/* panel coba fitur */
const AMOUNTS=[[0,'Acak'],[5000,'Rp5.000'],[25000,'Rp25.000'],[75000,'Rp75.000'],[250000,'Rp250.000'],[1500000,'Rp1,5 jt']];
const SIM=[['listen','Listener mati'],['offline','Offline'],['mute','Volume HP nol'],['unread','Pesan aneh'],['sound','Suara demo'],['reset','Ulang dari awal']];
const JUMP=[['sambutan','Sambutan'],['masuk','Masuk'],['mode','Pilih mode'],['pasang','Pasang'],['mulai','Mulai shift'],['utama','Utama'],['tunai','Uang tunai'],['tutup','Tutup shift'],['hasil','Hasil'],['pin','PIN pemilik'],['pemilik','Hari ini'],['riwayat','Riwayat'],['detail','Detail shift'],['pengaturan','Pengaturan']];
document.getElementById('amounts').innerHTML=AMOUNTS.map(([v,t])=>`<button data-amt="${v}">${t}</button>`).join('');
document.getElementById('sim').innerHTML=SIM.map(([k,t])=>`<button data-s="${k}">${t}</button>`).join('');
document.getElementById('jump').innerHTML=JUMP.map(([k,t])=>`<button data-j="${k}">${t}</button>`).join('');
function jump(k){if(!V[k])return;
 if(k=='survei'){survey();return}
 if(['utama','tunai','tutup'].includes(k))ensureShift();
 if(['hasil','detail'].includes(k)&&!find(S.sel))S.sel=1;
 if(k=='hasil'&&find(S.sel).counted==null)S.sel=1;
 if(OWNER.includes(k))S.owner=true;
 go(k)}
function drawer(open){side.classList.toggle('open',open);backdrop.classList.toggle('open',open)}
side.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.amt!=null){S.amount=+d.amt;render();return}
 if(d.m){S.mode=d.m;if(S.scr=='pin'||S.scr=='mulai')go(S.scr);else render()}
 else if(d.s=='pay')pay();
 else if(d.s=='reset'){history.replaceState(null,'',location.pathname);location.reload()}
 else if(d.s)toggle(d.s);
 else if(d.j)jump(d.j);
 drawer(false)});
document.getElementById('tryBtn').onclick=()=>drawer(true);
backdrop.onclick=()=>drawer(false);
function fit(){const wide=innerWidth>=860,k=wide?Math.min(1,(innerHeight-32)/864):1,w=document.getElementById('wrap');phone.style.transform=wide?`scale(${k})`:'';phone.style.transformOrigin='top left';w.style.height=wide?864*k+'px':'';w.style.width=wide?410*k+'px':''}
addEventListener('resize',fit);fit();
const clock=()=>document.getElementById('clock').textContent=now();clock();setInterval(clock,20000);
const start=location.hash.slice(1);
if(V[start]&&start!='splash')jump(start);else{render();setTimeout(()=>{if(S.scr=='splash')go('sambutan',true)},1600)}
