// Pesketin: deneyim, seviye ve bes ustalik. Deneyim en cok gorevden gelir; ayni gorev iki kez saymaz, kovma puani gunluk sinirlidir
// Kayit gorev kaydindan ayri durur: burada bir sey bozulsa bile oyuncunun gorevdeki yeri etkilenmez
const kis=(v,a,b)=>v<a?a:v>b?b:v,$=i=>document.getElementById(i);
// seviye esikleri (toplam deneyim) ve ustalik esikleri
export const ESIK=[0,80,190,330,500,700,930,1190,1480,1800],UESIK=[0,20,60,130,240,400];
export const USTA=[['sopa','Gopal'],['coban','Şivantî'],['cift','Cotkarî'],['tic','Bazirganî'],['day','Taqet']];
const seviye=x=>{let i=0;while(i<9&&x>=ESIK[i+1])i++;return i+1},usev=p=>{let i=0;while(i<5&&p>=UESIK[i+1])i++;return i};
const BOS=()=>({s:1,xp:0,u:{sopa:0,coban:0,cift:0,tic:0,day:0},g:[],e:{},x:{},t:0});
// ek kayitlar: kr karakter, pr para, zv bostan ve tutun, ev ev, yt ogrenilen yetenekler. Hepsi kucuk sayi dizisi
const EKAD=['kr','pr','zv','ev','yt','kp'],ekOku=v=>Array.isArray(v)&&v.length<=160&&v.every(n=>Number.isFinite(n)&&Math.abs(n)<1e14)?v.slice():null;
// yabanci ya da eski veri: yalniz beklenen turde ve aralikta olan alinir
const oku=s=>{let q=s;if(typeof s==='string')try{q=JSON.parse(s)}catch{return null}if(!q||typeof q!=='object'||q.s!==1)return null;const r=BOS(),n=(v,m)=>Number.isFinite(v)?kis(Math.round(v*10)/10,0,m):0;r.xp=n(q.xp,99999);for(const k in r.u)r.u[k]=n(q.u&&q.u[k],9999);if(Array.isArray(q.g))r.g=[...new Set(q.g.filter(v=>typeof v==='string'&&/^[a-z0-9]{1,8}$/.test(v)))].slice(0,150);if(q.e&&typeof q.e==='object')for(const k of Object.keys(q.e).slice(0,30))if(/^[a-z]{1,10}$/.test(k))r.e[k]=n(q.e[k],999);if(q.x&&typeof q.x==='object')for(const k of EKAD){const v=ekOku(q.x[k]);if(v)r.x[k]=v}r.t=n(q.t,1e14);return r};
export const ilerlemeKur=({can,uyari,ses,sira,oyun})=>{let D=BOS(),uid='',yaz_=0,kd=null,atla=true,ilk=true,kov=0,kovT=0,zm=0,/* ogrenilen ek can */cE=0;
 const yer=()=>'xursa-iler'+(uid?'-'+uid:''),deg=[],
  tut=()=>{D.t=Date.now();S.kirli=true;try{localStorage.setItem(yer(),JSON.stringify(D))}catch{}},
  canN=()=>{const l=seviye(D.xp);return 5+(l>2)+(l>5)+(l>8)+cE},
  koy=()=>{can().boy(canN());const e=$('sev');if(e)e.textContent=seviye(D.xp);ciz();for(const f of deg)f()};
 // menude durum: seviye ve ustaliklar
 const kt=document.createElement('details');kt.id='pes';kt.hidden=true;const st=document.createElement('style');
 st.textContent='#pes{width:min(360px,100%);margin-top:12px;font-size:15px}#pes summary{cursor:pointer;min-height:40px;display:flex;align-items:center;gap:10px;color:var(--krem)}#pes summary b{color:var(--altin);font-size:18px}#pes div.b{height:6px;border-radius:3px;background:#0007;overflow:hidden;flex:1}#pes div.b i{display:block;height:100%;background:var(--altin)}#pes ul{list-style:none;margin:4px 0 8px;padding:0}#pes li{display:grid;grid-template-columns:96px 1fr;align-items:center;gap:10px;min-height:28px;color:var(--soluk)}#pes li span+span{display:flex;gap:5px}#pes li u{flex:1;height:6px;border-radius:3px;background:#0007;text-decoration:none;overflow:hidden}#pes li u i{display:block;height:100%;background:#9ccf6a}#sev{position:absolute;left:calc(50% - 50%*.545 + 14px);top:calc(50% + 50%*.775 - 5px);min-width:19px;height:19px;padding:0 4px;box-sizing:border-box;border-radius:10px;background:#17140fd0;color:#f0d3a0;font:700 12px/19px system-ui,sans-serif;text-align:center}';document.head.append(st);
 const ciz=()=>{const l=seviye(D.xp),a=ESIK[l-1],b=ESIK[l]??a+1,q=l>9?1:(D.xp-a)/(b-a);kt.innerHTML=`<summary>Ast <b>${l}</b><div class="b"><i style="width:${Math.round(q*100)}%"></i></div></summary><ul>${USTA.map(([k,y])=>{const p=D.u[k],s=usev(p);return `<li><span>${y}</span><span role="img" aria-label="${s} / 5">${[0,1,2,3,4].map(i=>`<u><i style="width:${Math.round(100*(i<s?1:i>s?0:(p-UESIK[s])/(UESIK[s+1]-UESIK[s])))}%"></i></u>`).join('')}</span></li>`}).join('')}</ul>`};
 const S={kirli:false,kat:1,get sev(){return seviye(D.xp)},get xp(){return D.xp},usta:k=>usev(D.u[k]),esya:k=>D.e[k]||0,veri:()=>JSON.stringify(D),kutu:kt,
  // ek kayit: oku / yaz. dinle: baska hesap ya da buluttan yeni kayit gelince haber verir
  al:k=>D.x[k]?D.x[k].slice():null,koy(k,v){const y=ekOku(v);if(!y||JSON.stringify(y)===JSON.stringify(D.x[k]))return;D.x[k]=y;tut()},dinle(f){deg.push(f);f()},
  canEk(n){if(n===cE)return;cE=n;can().boy(canN())},
  esyaKoy(k,n){if((D.e[k]||0)===n)return;D.e[k]=n;tut()},
  // deneyim ver; seviye atlayinca haber ver
  ver(n){const a=seviye(D.xp),c=canN();/* kat: dinlenmis oyuncu daha cok ogrenir */D.xp+=n*S.kat;const b=seviye(D.xp);tut();koy();if(b>a){const y=canN()>c;can().dol();uyari(`Ast ${b}`+(y?' · Canê te zêde bû':''));const s=ses();if(s){s.tamam();s.muzik&&s.muzik.vur&&s.muzik.vur('z1')}}},
  // ustalik yaparak gelisir
  calis(k,n){const a=usev(D.u[k]);D.u[k]=Math.min(9999,D.u[k]+n);yaz_=1;const b=usev(D.u[k]);if(b>a){tut();ciz();uyari(`${USTA.find(q=>q[0]===k)[1]} ${b}`)}},
  // kurt ya da kopek kovma: on oyun dakikasinda en cok alti kez puan verir
  kovdu(){if(zm-kovT>600){kovT=zm;kov=0}if(kov++<6)S.ver(8);S.calis('sopa',4)},
  // olen kurt daha cok ogretir
  oldurdu(reis){if(zm-kovT>600){kovT=zm;kov=0}if(kov++<16)S.ver(reis?40:10);S.calis('sopa',reis?12:5)},
  // gorev bitti: her gorev bir kez sayilir
  bitir(k,n){if(D.g.includes(k))return false;D.g.push(k);S.ver(n);return true},var:k=>D.g.includes(k),
  // gorev kodu her karede sorulur; yonetici atlamasi ve kayittan devam puan vermez
  atla(){atla=true},
  gun(dt,k,buyuk){zm+=dt;if(yaz_&&(yaz_+=dt)>12){yaz_=0;tut();ciz()}if(!oyun()||!k||k===kd)return;const L=sira(),a=L.indexOf(kd),b=L.indexOf(k);
   if(ilk&&b>0&&!D.g.length&&!D.xp){/* bu surumden once oynamis olan: gectigi gorevler sayilir */for(let i=0;i<b;i++){D.g.push(L[i]);D.xp+=20}D.e.eski=1;tut();koy()}
   else if(!atla&&a>=0&&b>a&&b-a<4)for(let i=a;i<b;i++)S.bitir(L[i],buyuk.has(L[i+1])?35:20);ilk=false;atla=false;kd=k},
  // hesap: her oyuncunun ilerlemesi kendi adinda; yeni hesaba cihazdaki gecer
  hesap(u,yeni){uid=u||'';let v=null;try{v=oku(localStorage.getItem(yer()));if(!v&&u&&yeni){v=oku(localStorage.getItem('xursa-iler'));localStorage.removeItem('xursa-iler')}}catch{}D=v||BOS();S.kirli=!!v;ilk=true;koy()},
  // buluttan gelen: iki tarafin da kazandigi korunur
  birlestir(s){const q=oku(s);if(!q)return;const y=q.t>D.t?q:D;D={s:1,xp:Math.max(q.xp,D.xp),u:Object.fromEntries(Object.keys(D.u).map(k=>[k,Math.max(D.u[k],q.u[k])])),g:[...new Set([...D.g,...q.g])],e:{...(y===q?D.e:q.e),...y.e},x:{...(y===q?D.x:q.x),...y.x},t:Math.max(q.t,D.t)};S.kirli=JSON.stringify(D)!==JSON.stringify(q);try{localStorage.setItem(yer(),JSON.stringify(D))}catch{}koy()},
  sifirla(){/* karakter, para ve ev kalir: yalniz hikaye bastan baslar */const x=D.x;D=BOS();D.x=x;ilk=false;kd=null;atla=true;kov=0;tut();koy()},
  // yonetici: seviyeyi elle koy
  sevKoy(l){D.xp=ESIK[kis(l,1,10)-1];tut();koy()}};
 S.hesap('');return S};
