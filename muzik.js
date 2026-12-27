// Oyunun muzigi: kisa bolumler (v/mz_*.mp3, ortak/muzik/oyun.py uretir) duruma gore uc uca eklenir. Ayni bolum arka arkaya calmaz, dizilerin arasinda susar.
// koy: sakin. esekte: yavas baslar, kosunca tirmanir, dorukta hepsi birlikte, sonra iner. aksam ve gece: agir ve seyrek. vur(): is bitince ya da gole atlayinca kisa bolum
import {cozum} from './sesler.js';
// bolumun suresi; dosyada sonra 2.6 sn sonme gelir, sonraki bolum onun ustune baslar
const UZ={k1:8.6,k2:8.04,k3:7.92,k4:7.92,k5:7.92,k6:8.28,k7:8.04,k8:8.16,k9:9.24,y1:6.96,y2:6.96,y3:6.96,y4:6.96,y5:6.96,y6:6.96,y7:6.96,y8:7.3776,y9:7.308,a1:9.6,a2:9.6,g1:13.5,g2:9.36,z1:5.05,z2:16.26,/* Tacdin'in yanan evi: ates basi */t1:154},PAY=.04;
const R=(a,b)=>a+(b-a)*Math.random(),sec=A=>A[Math.floor(Math.random()*A.length)];
export const muzikKur=(C,cik)=>{const ana=C.createGain(),kis=C.createGain();ana.gain.value=1;kis.gain.value=1;kis.connect(ana).connect(cik);
 const H=new Map(),al=ad=>{let o=H.get(ad);if(o){H.delete(ad);H.set(ad,o);return o}o={b:null,p:null};o.p=cozum(C,'mz_'+ad+'.mp3').then(b=>{o.b=b}).catch(()=>{o.hata=1;setTimeout(()=>H.delete(ad),2e4)});H.set(ad,o);/* acilmis ses cok yer kaplar: en cok 5 bolum tutulur */if(H.size>5)H.delete(H.keys().next().value);return o};
 // son: son calan; bit: calan bolumun bittigi an; sira: bu dizide kalanlar; en: esekte biriken heyecan 0-1
 let son='',bas='',bit=0,sira=[],kip='',en=0,su=2,cal=null,sonr=null,iz=[];
 const dizi=k=>{const f=(A,n)=>{const o=[];while(o.length<n){const x=sec(A);if(x!==o[o.length-1]&&!o.includes(x))o.push(x)}return o};let L,n=0;do{L=k==='gece'?sec([['g1'],['g2'],['g1','g2'],['g2','g1']]):k==='aksam'?sec([['a1','a2'],['k9','a2','k6'],['a2','a1','k6'],['a1','k8','a2']]):[sec(['k1','k1','k9','k2']),...f(['k2','k3','k4','k5','k7','k8'],2+Math.floor(R(0,3))),'k6']}while(/* gece yalniz iki ezgi var: ikisi de yeni calmissa uygun sira cikmaz, sonsuza dek aranmaz */n++<24&&(L[0]===son||n<12&&L[0]===bas||L.some((x,i)=>i&&x===L[i-1])));bas=L[0];return L};
 // esekte sonraki bolum: heyecan yeterince birikince tirmanis, doruk, inis
 const yolS=()=>{if(son==='y5')return 'y6';if(son==='y6')return iz.filter(x=>x==='y7').length>1||Math.random()<.25?'y8':'y7';if(son==='y7')return Math.random()<.45&&en>.6?'y6':'y8';const A=en>.9?['y5']:en>.45?['y3','y4','y2']:['y1','y9','y2'];const B=A.filter(x=>x!==son&&x!==iz[iz.length-2]);return sec(B.length?B:A)};
 const baslat=(ad,t)=>{const o=al(ad);if(!o.b)return false;const k=C.createBufferSource(),v=C.createGain();k.buffer=o.b;k.connect(v).connect(kis);k.start(Math.max(C.currentTime,t-PAY));cal={k,v,ad,t0:Math.max(C.currentTime,t-PAY)};son=ad;iz.push(ad);if(iz.length>6)iz.shift();bit=Math.max(C.currentTime+PAY,t)+UZ[ad];return true};
 const kes=s=>{if(cal){cal.v.gain.setTargetAtTime(0,C.currentTime,s/3);const k=cal.k;setTimeout(()=>{try{k.stop()}catch{}},s*1400);cal=null}};
 return {iz:()=>iz,son:()=>son,en:()=>en,
  // d: {bin, hiz, gece, aksam, konus}
  gun(dt,d){if(C.state!=='running')return;const t=C.currentTime;kis.gain.setTargetAtTime(d.konus?.40:1,t,d.konus?.18:.9);
   en=d.bin?Math.min(1,Math.max(0,en+dt*(d.hiz>5?1/26:d.hiz>1?1/70:-1/40))):Math.max(0,en-dt/8);
   const k=d.bin&&d.gece<.6?'yol':d.gece>.55?'gece':d.aksam?'aksam':'koy';
   if(k!==kip){const e=kip;kip=k;sonr=null;/* esege binince sessizlik kisalir, inince ezgi kapanisla biter */if(k==='yol'){sira=[];su=Math.min(su,1.2)}else if(e==='yol'){sira=son&&son[0]==='y'&&son!=='y8'&&bit>t?['y8']:[];su=Math.max(su,R(14,26))}else if(bit<=t)sira=[]/* saat birden degisti (uyku): eski saatin bolumu calmasin */;else if(sira.length>1)sira=sira.slice(0,1)}
   if(bit>t){/* calan bolum bitmeden sonrakini hazirla */if(!sonr&&bit-t<5){sonr=sira.length?sira.shift():kip==='yol'&&son!=='y8'?yolS():null;if(sonr)al(sonr);else sonr=''}if(sonr&&bit-t<.35){if(baslat(sonr,bit))sonr=null}return}
   if(sonr){/* dosya gec geldi */if(baslat(sonr,t+.05)||al(sonr).hata)sonr=null;return}
   if(sonr===''){sonr=null;if(kip==='yol')en=Math.min(en,.35);su=kip==='yol'?R(9,20):kip==='gece'?R(38,80):kip==='aksam'?R(24,50):R(26,60)}
   if((su-=dt)>0){if(su<6&&!sira.length){sira=kip==='yol'?[son==='y1'?'y9':sec(['y1','y9'])]:dizi(kip);al(sira[0])}return}
   if(!sira.length)sira=kip==='yol'?['y1']:dizi(kip);if(baslat(sira[0],t+.08)||al(sira[0]).hata)sira.shift()},
  // vurucu an: calan ezgi kisilir, kisa bolum girer
  vur(ad){const o=al(ad);let n=0;const dene=()=>{if(!o.b){if(!o.hata&&n++<12)setTimeout(dene,120);return}kes(.5);sira=[];sonr='';baslat(ad,C.currentTime+.05)};dene()},
  // calan bolum ve saniyesi
  simdi:()=>cal&&bit>C.currentTime?[cal.ad,C.currentTime-cal.t0]:null,hazirla:ad=>al(ad),kes:()=>{kes(.8);bit=0;sira=[];sonr=null;su=5},
  duzey(v){ana.gain.setTargetAtTime(v,C.currentTime,.12)}}};
