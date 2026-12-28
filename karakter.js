// Karakter: herkes bir kez kendi adamini kurar, hep onunla surer. Hesabin ilerlemesiyle saklanir, internette dokuz sayiyla gider, gorev kaydina dokunmaz
import * as T from 'three';
import {insanYap,poz,parcaVar,parcaYukle,turet} from 'kisi';
import {taybetG,taybetVar,taybetHazir,taybetYukle,taybetYap} from './taybet.js';
const $=i=>document.getElementById(i),kis=(v,a,b)=>v<a?a:v>b?b:v;
// yuzler: [parca adi, cins]
const YUZ=[['e1',1],['e2',1],['e3',1],['e4',1],['e5',1],['ea',1],['eb',1],['ec',1],['e8',1],['k1',2],['k2',2],['k4',2],['k5',2],['k6',2],['k7',2]];
const TEN=['#e3bd98','#d3a47c','#c08a62','#a9744e','#8c5c3e','#6d4630'],SAC=['#14100d','#2b1c13','#4a3122','#74502f','#a27a45','#8f8a82'];
const KOYU=['#2b3140','#3a3f45','#46513f','#5b4a3a','#23201d','#5a2430'];
// giysiler: ad, cins (0 herkes), fiyat, ust ve alt renk secenekleri, m govde (kadininki m2), k(ust, alt) boyalar. Internette sirasi gider: yenisi sona eklenir
export const GIYSI=[
 {ad:'Forma',c:0,f:0,a:null,b:['#23201d','#efe9da','#2b3140','#7d2222','#1f4a30','#5b4a3a'],m:'ec',m2:'k4',k:(a,b)=>({alt:b})},
 {ad:'Kiras û pantor',c:1,f:0,a:['#5f8296','#efe9da','#8d2f2a','#3f6a4a','#c08a3c','#2f3b52'],b:KOYU,m:'e1',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Fanêle û pantor',c:1,f:0,a:['#7d2222','#33506b','#46513f','#a9b7a0','#c9a24a','#2b2b2e'],b:KOYU,m:'e2',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Kirasê dirêj',c:1,f:0,a:['#efe9da','#b9b09a','#8a7f6c','#5f8296','#46513f','#3a3f45'],b:['#efe9da','#b9b09a','#8a7f6c','#5f8296','#46513f','#3a3f45'],m:'e7',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Şal û şepik',c:1,f:250,a:['#6b5a43','#8a7f6c','#4d3a2c','#3f4a3a','#39404a','#7b6a52'],b:['#7d2222','#8a5a2a','#2f5a4a','#33465a','#e0c070','#5a2430'],m:'adam',k:(a,b)=>({gomlek:'#efe9da',yelek:a,alt:a,kusak:b})},
 {ad:'Yelek û şûtik',c:1,f:180,a:['#efe9da','#5f8296','#b9b09a','#8d2f2a','#cfd6c4','#3f6a4a'],b:KOYU,m:'adam',k:(a,b)=>({gomlek:a,yelek:'#33291f',alt:b,kusak:'#7d2222'})},
 {ad:'Çakêt',c:1,f:200,a:['#6b5a43','#3f3a36','#5c3b30','#2f3b44','#46513f','#23201d'],b:KOYU,m:'e3',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Çakêtê çerm',c:1,f:240,a:['#5c3b30','#3f3a36','#23201d','#6b5a43','#46513f','#2f3b44'],b:KOYU,m:'e8',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Kiras û yelek',c:1,f:150,a:['#8a7f6c','#5b4a3a','#3a3f45','#33465a','#46513f','#5a2430'],b:KOYU,m:'eb',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Kiras û fîstan',c:2,f:0,a:['#8d2f3f','#c07a2c','#3f7f86','#efe9da','#5a3a6b','#3f6a4a'],b:['#28405a','#2f4a3a','#5a2430','#3d3350','#23201d','#6b5a3a'],m:'kadin',k:(a,b)=>({ust:a,etek:b,serit:'#c9b48a'})},
 {ad:'Kiras û daw',c:2,f:0,a:['#33506b','#efe9da','#8d2f3f','#3f6a4a','#c07a2c','#5a3a6b'],b:KOYU,m:'k7',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Bilûz û pantor',c:2,f:0,a:['#a9b7a0','#efe9da','#7d2222','#33506b','#c9a24a','#5a3a6b'],b:KOYU,m:'k6',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Hirkeya dirêj',c:2,f:150,a:['#6b5a43','#8a7f6c','#5a2430','#33506b','#46513f','#3a3f45'],b:KOYU,m:'k5',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Çakêt û pûtîn',c:2,f:200,a:['#5a2430','#3a3f45','#6b5a43','#2f3b52','#46513f','#8d2f3f'],b:KOYU,m:'k2',k:(a,b)=>({gomlek:a,alt:b})},
 {ad:'Fîstanê dawetê',c:2,f:250,a:['#b3202c','#1f7a55','#d9a21e','#2a5aa8','#8a2f8a','#e6ddcf'],b:['#8a1822','#155a3f','#a87812','#1d3f7a','#5f1f60','#b9a98a'],m:'kadin',k:(a,b)=>({ust:a,etek:b,serit:'#efc64a'})}];
// baslik: ad, cins, fiyat, parca, iki renk
export const BASLIK=[{ad:'Bê kefî',c:0,f:0},{ad:'Kefiya reş',c:1,f:60,p:'pusi',r:['#efeae0','#2b2b2e']},{ad:'Kefiya sor',c:1,f:60,p:'pusi',r:['#efe6da','#8d2222']},{ad:'Kefiya spî',c:1,f:60,p:'pusi2',r:['#efe9da','#cbbfa6']},{ad:'Kefiya kesk',c:1,f:60,p:'pusi',r:['#e6e6d4','#2f5a3a']},
 {ad:'Laçika spî',c:2,f:0,p:'ortu',r:['#f1ead9','#c9b48a']},{ad:'Laçika sor',c:2,f:40,p:'ortu',r:['#a8323a','#e8c257']},{ad:'Laçika şîn',c:2,f:40,p:'ortu',r:['#3f6a8c','#efe0c0']}];
// g: [cins 1 erkek 2 kadin, yuz, ten, sac, giysi, ust renk, alt renk, baslik, forma numarasi]
const EN=[2,YUZ.length-1,TEN.length-1,SAC.length-1,GIYSI.length-1,5,5,BASLIK.length-1,99],ILK=[1,0,2,0,0,0,0,0,47],ILKK=[2,10,1,1,10,0,0,0,21];
const uy=(L,i,c)=>L[i].c===0||L[i].c===c;
// yabanci ya da eski veri: araligi tutmayan kabul edilmez
export const gorOku=g=>Array.isArray(g)&&g.length>=9&&g.slice(0,9).every((v,i)=>Number.isInteger(v)&&v>=(i===0?1:0)&&v<=EN[i])&&YUZ[g[1]][1]===g[0]&&uy(GIYSI,g[4],g[0])&&uy(BASLIK,g[7],g[0])?g.slice(0,9):null;
// arkadastan gelen gorunus: onuncu sayi ozel gorunusun sirasi (taybet.js)
export const gorAgOku=g=>{const q=gorOku(g);return q&&g.length===10&&taybetVar(g[9])?taybetG(g[9]):q};
// ---------------- forma: sirtta oyuncunun adi ve numarasi, gogsunde kucuk numara. Doku saydamligi boya payidir, yazi onu bozmaz (source-atop)
const FD=new Map(),yaziTipi='Anton,Impact,"Haettenschweiler","Arial Narrow",sans-serif';
const formaDoku=(gv,ad,no)=>{const k=gv+'|'+ad+'|'+no;if(FD.has(k))return FD.get(k);let t=null;turet('k_formaAd'+k,({P})=>{const M=P['k_'+gv].map,m=M.image,W=m.width,c=document.createElement('canvas');c.width=c.height=W;const x=c.getContext('2d'),o=W/750,er=gv==='ec',Y0=er?355:308;x.drawImage(m,0,0,W,W);x.globalCompositeOperation='source-atop';
  const yz=(y,X,Y,boy,en,kal,don)=>{let b=boy;x.save();x.translate(X*o,Y*o);if(don)x.rotate(Math.PI);x.textAlign='center';x.textBaseline='middle';do{x.font=`${b*o}px ${yaziTipi}`;b-=1}while(b>8&&x.measureText(y).width>en*o);x.lineJoin='round';x.lineWidth=kal*2*o;x.strokeStyle='#1c1a16';x.strokeText(y,0,0);x.fillStyle='#f4f0e4';x.fillText(y,0,0);x.restore()};
  yz(ad.toLocaleUpperCase('ku'),375,Y0-83,34,150,2.5,1);yz(String(no),375,Y0-158,112,130,4,1);yz(String(no),er?414:408,Y0+94,40,44,2.5,0);
  t=new T.CanvasTexture(c);t.flipY=M.flipY;t.colorSpace=M.colorSpace;t.wrapS=M.wrapS;t.wrapT=M.wrapT;t.anisotropy=M.anisotropy;return {t}});FD.set(k,t);return t};
export const AD_=()=>{let a='';try{a=String(window.GEC&&GEC.hsAd||localStorage.getItem('xursa-nav')||'').trim().slice(0,16)}catch{}return a};
// gorunusun parcalari: gorHazir hepsi indi mi (0 iniyor, 1 hazir, -1 inmedi), gorYukle indirir
const suGov=c=>c===2?'k4':'sort2',govde=(g,yuzer)=>yuzer?suGov(g[0]):g[0]===2&&GIYSI[g[4]].m2||GIYSI[g[4]].m,parca=(g,yuzer)=>['k_'+govde(g,yuzer),'y_'+YUZ[g[1]][0]],YK=new Map();
export const gorYukle=(g,iki=false)=>g[9]?taybetYukle(g[9]):parcaYukle([...parca(g),...(iki?parca(g,true):[])]);
export const gorHazir=(g,yuzer=false)=>{const L=g[9]?['tb'+g[9]]:parca(g,yuzer);if(g[9]?taybetHazir(g[9]):parcaVar(L))return 1;const k=L.join(),t=YK.get(k);if(t===0)return 0;if(t&&performance.now()-t<15e3)return -1;YK.set(k,0);(g[9]?taybetYukle(g[9]):parcaYukle(L)).then(()=>YK.delete(k),()=>YK.set(k,performance.now()));return 0};
// g'den kisi kurar (parcalar inmis olmali). yuzer: suda giyilen
export const gorYap=(sc,g,yuzer=false,ad='')=>{if(g[9])return taybetYap(sc,g[9],ad);const [c,yz,ten,sac,gi,a,b,ba,no]=g,B=BASLIK[ba],G=GIYSI[gi],gv=govde(g,yuzer),y=YUZ[yz][0],s=SAC[sac],ort=B.p&&!yuzer;
 return insanYap(sc,{kim:'oyuncu',m:[gv,y,ort?B.p:undefined],kadin:c===2,...(yuzer?{alt:'#24456e'}:G.k(G.a?G.a[a]:0,G.b[b])),ten:TEN[ten],kisa:s,...(ort?c===2?{ort:B.r[0],ort2:B.r[1]}:{pusi:B.r[0],pusi2:B.r[1]}:{}),...(!yuzer&&gi===0||gv==='k4'?{harita:formaDoku(gv,ad||'XURSA',no)}:{})})};
export const karakterKur=({sc,H,P,cam,ILR,PARA,uyari,oyn,takKoy,panel,ses})=>{let g=null,kur='',sira=0,acik=null,don=.35,donH=0,yak=0,yakH=0,tm=0;
 const /* bu hesabin ozel gorunusu varsa sirasi */ozel=()=>window.GEC&&GEC.taybet|0;
 const kayit=()=>ILR.al('kr'),sahip=()=>{const q=kayit()||[];return [q[9]|0,q[10]|0]},var_=(L,i,m)=>L[i].f===0||!!(sahip()[m]>>i&1),
  yaz=(y,sg,sb)=>{const [a,b]=sahip();ILR.koy('kr',[...y,sg??a,sb??b])},
  anahtar=q=>q?q.join()+'|'+(q[4]===0?AD_():''):'',
  // oyuncunun iki bedeni de (giysili, suda) yeniden kurulur. Karakteri olmayan eskisi gibi kalir
  giydir=q=>{const k=anahtar(q);if(k===kur)return;kur=k;const n=++sira;if(!q)return takKoy(null,null);gorYukle(q,true).then(()=>{if(n===sira)takKoy(gorYap(sc,q,false,AD_()),gorYap(sc,q,true,AD_()))},()=>{if(n===sira){kur='?';if(!acik)setTimeout(uygula,15e3)}})},
  uygula=()=>{if(acik)return;g=taybetG(ozel())||gorOku(kayit());giydir(g)};
 // ---------------- pencere
 const st=document.createElement('style');st.textContent=`#krk{position:fixed;inset:0;z-index:6;touch-action:none}#krk[hidden]{display:none}#krk .k{position:absolute;left:0;top:0;bottom:0;width:min(430px,48vw);box-sizing:border-box;padding:clamp(12px,3vh,30px) clamp(14px,2vw,28px);padding-left:max(clamp(14px,2vw,28px),env(safe-area-inset-left));overflow:auto;background:linear-gradient(90deg,#17140ff2 82%,#17140f00);touch-action:pan-y}
#krk h2{margin:0 0 6px;font:400 clamp(24px,3vw,36px)/1.15 var(--bas)}#krk p{margin:0 0 8px;font-size:15px;color:var(--soluk)}#krk h3{margin:12px 0 6px;font:600 15px/1.2 "Segoe UI",system-ui,sans-serif;color:var(--altin)}#krk .s{display:flex;flex-wrap:wrap;gap:8px}
#krk .s button{min-height:42px;min-width:44px;padding:0 13px;font-size:15px;background:#fffaf014;color:var(--krem);box-shadow:inset 0 0 0 1px #fffaf02e}#krk .s button[aria-pressed=true]{box-shadow:inset 0 0 0 2px var(--altin);background:#e0b87833}#krk .s button.r{padding:0;width:44px;border-radius:50%;background:var(--r)}#krk .s button.r[aria-pressed=true]{box-shadow:0 0 0 2px #17140f,0 0 0 5px var(--altin)}
#krk .s small{margin-left:7px;color:var(--altin2);font-weight:700}#krk .n{display:flex;align-items:center;gap:12px;font:700 21px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums}#krk .n span{min-width:34px;text-align:center}#krk .a{position:sticky;bottom:calc(-1*clamp(12px,3vh,30px));display:flex;flex-wrap:wrap;gap:10px;margin:16px -30px 0;padding:10px 30px 4px;background:#17140f}#krk .a button{min-height:48px}#krk .a p{flex-basis:100%;margin:0;color:var(--altin2)}
@media(orientation:portrait){#krk .k{top:44%;width:100%;padding:10px max(16px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(16px,env(safe-area-inset-left));background:linear-gradient(0deg,#17140ff7 90%,#17140f00)}#krk h2{font-size:23px}}`;document.head.append(st);
 const kt=document.createElement('div');kt.id='krk';kt.hidden=true;kt.innerHTML='<div class="k" role="dialog" aria-modal="true"></div>';document.body.append(kt);const ic=kt.firstChild;
 let sr=null;kt.addEventListener('pointerdown',e=>{if(e.target!==kt)return;sr=e.clientX;try{kt.setPointerCapture(e.pointerId)}catch{}});kt.addEventListener('pointermove',e=>{if(sr===null)return;donH+=(e.clientX-sr)*.011;sr=e.clientX});for(const o of ['pointerup','pointercancel'])kt.addEventListener(o,()=>sr=null);kt.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Escape'&&acik&&acik.mod!=='yeni')kapat(false)});
 const esc=y=>y.replace(/[&<>"]/g,c=>`&#${c.charCodeAt(0)};`);
 // mod: 'yeni' ilk kurulus, 'dolap' evdeki dolap (yalniz alinmis giysiler), 'dikan' dukkan (dene ve al)
 const ciz=()=>{const {mod,y,onay}=acik,c=y[0],odul=mod==='yeni',G=GIYSI[y[4]],eski=ic.scrollTop,dg=(ek,i,sec,yazi,sinif='',st='')=>`<button type="button" data-${ek}="${i}" aria-pressed="${sec}" class="${sinif}"${st}>${yazi}</button>`,
   renk=(ad,ek,L,i)=>`<h3>${ad}</h3><div class="s">${L.map((r,j)=>dg(ek,j,j===i,'','r',` style="--r:${r}" aria-label="${ad} ${j+1}"`)).join('')}</div>`,
   liste=(L,m)=>L.map((q,i)=>[q,i]).filter(([q,i])=>uy(L,i,c)&&(mod==='dikan'||(odul?q.f===0:var_(L,i,m)))),fy=(L,i,m)=>var_(L,i,m)?'':`<small>${L[i].f}</small>`,ucret=(var_(GIYSI,y[4],0)?0:G.f)+(var_(BASLIK,y[7],1)?0:BASLIK[y[7]].f);
  let h=odul?'<h2>Tu kî yî?</h2><p>Karakterê xwe çêke. Tu yê her tim bi wî bilîzî, hevalên te jî wî dibînin.</p>':mod==='dikan'?'<h2>Cilên nû</h2><p>Pêşî biceribîne, paşê bikire.</p>':'<h2>Dolaba te</h2>';
  if(odul)h+=`<div class="s">${dg('c',1,c===1,'Xort')}${dg('c',2,c===2,'Keç')}</div><h3>Rû</h3><div class="s">${YUZ.map((q,i)=>[q,i]).filter(([q])=>q[1]===c).map(([,i],n)=>dg('y',i,i===y[1],n+1)).join('')}</div>`+renk('Rengê çerm','t',TEN,y[2]);
  if(mod!=='dikan')h+=renk('Rengê por','s',SAC,y[3]);
  h+=`<h3>Cil</h3><div class="s">${liste(GIYSI,0).map(([q,i])=>dg('g',i,i===y[4],q.ad+fy(GIYSI,i,0))).join('')}</div>`;if(G.a)h+=renk('Rengê jor','a',G.a,y[5]);h+=renk(G.a?'Rengê duyem':'Rengê pantor','b',G.b,y[6]);
  const bl=liste(BASLIK,1);if(bl.length>1)h+=`<h3>${c===2?'Laçik':'Kefî'}</h3><div class="s">${bl.map(([q,i])=>dg('p',i,i===y[7],(i||c===1?q.ad:'Bê laçik')+fy(BASLIK,i,1))).join('')}</div>`;
  if(y[4]===0)h+=`<h3>Hejmara forma</h3><div class="s n"><button type="button" data-n="-1" aria-label="−">−</button><span>${y[8]}</span><button type="button" data-n="1" aria-label="+">+</button></div>`;
  h+=`<div class="a">${odul?onay?'<p>Rû û rengê çerm paşê nayên guhertin. Cil û por tên guhertin.</p><button type="button" data-o="2">Erê, ez ev im</button><button type="button" class="i" data-o="0">Hê na</button>':'<button type="button" data-o="1">Ez ev im</button>':ucret?`<button type="button" data-o="3"${PARA.var<ucret?' disabled':''}>Bikire · ${ucret} lîre</button><button type="button" class="i" data-o="4">Betal</button><p>${PARA.var<ucret?`Pereyê te têrê nake: ${PARA.var} lîre`:`Pereyê te: ${PARA.var} lîre`}</p>`:'<button type="button" data-o="2">Li xwe bike</button><button type="button" class="i" data-o="4">Betal</button>'}</div>`;ic.innerHTML=h;ic.scrollTop=eski},
  dene=()=>{giydir(acik.y);ciz()};
 ic.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!acik||b.disabled)return;const d=b.dataset,y=acik.y;if(d.o!==undefined){const o=+d.o;if(o===4)return kapat(false);if(o===3){const uc=(var_(GIYSI,y[4],0)?0:GIYSI[y[4]].f)+(var_(BASLIK,y[7],1)?0:BASLIK[y[7]].f);if(!PARA.harca(uc))return;const [a,q]=sahip();yaz(y,a|1<<y[4],q|1<<y[7]);return kapat(true)}if(o===2)return kapat(true);acik.onay=o===1;if(o===1)yakH=0;return ciz()}
  acik.onay=false;if(d.c){const c=+d.c;if(c!==y[0]){acik.y=(c===2?ILKK:ILK).slice();acik.y[2]=y[2]}}if(d.y)y[1]=+d.y;if(d.t)y[2]=+d.t;if(d.s)y[3]=+d.s;if(d.g){y[4]=+d.g;y[5]=y[6]=0}if(d.a)y[5]=+d.a;if(d.b)y[6]=+d.b;if(d.p)y[7]=+d.p;if(d.n)y[8]=(y[8]+ +d.n+100)%100;yakH=d.y||d.t||d.s||d.p?1:0;if(d.n)donH=Math.PI;else if(d.y||d.t||d.s)donH=.35;dene()});
 const kapat=tamam=>{const {y,bit,mod}=acik;acik=null;kt.hidden=true;if(tamam)yaz(y);kur='?';uygula();panel(false);if(tamam&&mod==='yeni'){const s=ses();s&&s.tamam&&s.tamam()}if(bit)bit(tamam)};
 ILR.dinle(uygula);
 return {get acik(){return !!acik},get g(){return g},yol:()=>g,uygula,
  // ilk kez: karakteri olmayan hesap (gorevleri aynen durur)
  gerek:()=>!ozel()&&!gorOku(kayit()),
  ac(mod,bit){if(ozel()){/* ozel gorunus degismez */uyari('Ev cil yên te yên taybet in, nayên guhertin');if(bit)bit(false);return}acik={mod,y:(g||ILK).slice(),bit};kt.hidden=false;don=donH=.35;yak=yakH=0;ic.scrollTop=0;panel(true);dene();ic.querySelector('button').focus({preventScroll:true})},
  // kamera: kisi panelin yaninda durur, yuz secerken yaklasir, surukleyince doner
  kam(dt){const O=oyn(),d1=1-Math.exp(-dt*7);don+=(donH-don)*d1;yak+=(yakH-yak)*(1-Math.exp(-dt*4));tm+=dt;const a=P.yon,dk=innerHeight>innerWidth,u=dk?4.5-2.6*yak:3.5-2.3*yak,hy=.93+.67*yak;O.kok.position.set(P.x,P.y,P.z);O.kok.rotation.y=a+don;poz.dur(O,tm);O.uygula(dt);O.goster(true,1);
   const f=Math.tan(cam.fov*Math.PI/360)*u,sx=dk?0:f*cam.aspect*.42,sy=dk?-f*.55:0,sn=Math.sin(a),cs=Math.cos(a),h0=P.y+hy;cam.position.set(P.x+sn*u-cs*sx,Math.max(h0+.12+sy,H(P.x+sn*u,P.z+cs*u)+.25),P.z+cs*u+sn*sx);cam.lookAt(P.x-cs*sx,h0+sy,P.z+sn*sx)}}};
