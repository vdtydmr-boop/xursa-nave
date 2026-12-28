// Kurt surusu: once uluma, sonra uzaktan sokulup cevrede doner. Sirayla atilirlar; atilan once yere yapisip hirlar, bosa giderse bir an sendeler.
// Cani biten kurt olur, yana devrilir ve yerde kalir; kacmazlar. Reis yarali kalinca ofkelenir: ulur, hizlanir, ust uste atilir. Hepsi yuklenirken sahnededir, sonra yalniz gorunur olur
import * as T from 'three';import {suruYaz,suruOku,vurYaz,vurOku2} from './kurt-ag.js';
const TAU=Math.PI*2,kis=(v,a,b)=>v<a?a:v>b?b:v,acf=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const kurtKur=({sc,H,P,kopekYap,golgeYap,nor,ses,cam,gecer,zemin,olay,guvenli,DVS,ILR,bakY,heval,bende})=>{const EN=window.HAFIF>1||window.ZAYIF?4:6,yv=new T.Vector3(),nv=new T.Vector3(),n1=new T.Vector3(0,1,0);
 const K=Array.from({length:EN},(_,i)=>{const s=i?(.97+.045*((i*3)%4)):1.17,k=kopekYap(sc,s,i+3,'kurt');k.golge=golgeYap(sc,k.ms,k.kok);k.goster(false);return {k,s,i,ad:'kurt',reis:!i,x:0,z:0,y:0,yon:0,hiz:0,t:i*5.3,m:'yok',mt:0,can:2,canM:0,ger:0,al:0,ay:i*TAU/EN,hv:-1,eg:0,ks:0,com:0,hir:0,h:null,um:'',vz:-9}});
 // f: 0 yok, 1 uluma ve yaklasma, 2 kusatma, 3 kacis
 let ofke=0,f=0,ft=0,sira=0,at=null,don=1,uz_=0,basN=0,kovN=0,top=0,hrT=0,uT=0,kor=0,zm=0;
 const canli=()=>K.filter(k=>k.m!=='yok'&&k.m!=='ol'&&k.m!=='kac'&&k.m!=='bak'&&k.m!=='gitb'),duy=(k,ad,w,t=1)=>{const s=ses();if(!s)return;const dx=k.x-cam.position.x,dz=k.z-cam.position.z,u=Math.hypot(dx,dz),e=cam.matrixWorld.elements,p=(dx*e[0]+dz*e[2])/Math.max(1,u);if(s[ad])ad==='hirla'?s.hirla(w/(1+(u/12)**2),p,t):s[ad](w/(1+(u/12)**2),t,p)},
  uygunY=(x,z)=>gecer(x,z)&&Math.abs(H(x+.5,z)-H(x-.5,z))<.75&&Math.abs(H(x,z+.5)-H(x,z-.5))<.75,
  kac=k=>{if(k.m==='yok'||k.m==='kac'||k.m==='ol')return;k.m='kac';k.mt=0;k.com=k.hir=0;if(at===k)at=null},
  // can biter: yana devrilir, dusen esyasi kalir
  oldur=(k,ben)=>{k.m='ol';k.mt=0;k.can=0;k.com=k.hir=0;k.ger=0;k.dv=Math.random()<.5?1:-1;k.h=null;if(at===k)at=null;duy(k,'cig',1.2,k.reis?.8:.95);kovN++;olay('oldu',k,ben)},
  hepsiKac=()=>{if(f===3)return;f=3;ft=0;K.forEach(kac);S.sonuc='kacti';olay('kacti',kovN)},
  // yer degistirme: engelin cevresinden dolanir
  git=(k,a,v,dt)=>{const m=v*dt;if(m<1e-4)return true;for(const [o,q] of [[0,1],[.5,.9],[-.5,.9],[1,.7],[-1,.7],[1.5,.5],[-1.5,.5]]){const x=k.x+Math.sin(a+o)*m*q,z=k.z+Math.cos(a+o)*m*q,x2=k.x+Math.sin(a+o)*(m*q+.35),z2=k.z+Math.cos(a+o)*(m*q+.35);if(uygunY(x2,z2)&&gecer(x,z)||!gecer(k.x,k.z)){k.x=x;k.z=z;return true}}return false};
  // kurdun hedefi: oyuncu, arkadas ya da surudeki hayvan
 // mer: korunan yer (agil) {x,z,r,sec(k)}: suru onun cevresinde doner. Yoksa oyuncunun cevresinde
 let mer=null;const gozY=()=>{for(const k of K)if(k.m==='bak'||k.m==='gitb'){k.m='yok';k.k.goster(false);k.k.golge(yv,n1,yv,0)}},hedY=k=>k.h||mer||P,
 // ---------------- arkadasin surusu: yerleri agdan gelir, burada yalniz cizilir ve vurulur
  UZ={id:'',hd:'',L:[],no:0,t:0,yk:99,sav:0,son:0},son=new Map();
 const uzVur=(k,n)=>{UZ.no=(UZ.no+1)%1296;UZ.L.push({no:UZ.no,i:k.i,n});if(UZ.L.length>4)UZ.L.shift();UZ.t=6},
  uzBit=()=>{if(!UZ.id)return;UZ.id=UZ.hd='';UZ.L=[];for(const k of K)if(k.m==='uz'){k.m='yok';k.k.goster(false);k.k.golge(yv,n1,yv,0)}UZ.sav=0;uzBar()},uzBar=()=>{if(UZ.kv){UZ.kv=false;olay('bitti')}};
 const S={K,/* son dovus nasil bitti: 'bitirdi' hepsi oldu, 'gitti' oyuncu uzaklasti, 'kacti' */sonuc:'',get var(){return f>0||!!UZ.id&&UZ.yk<60},get f(){return f},get kusat(){return f===2||f===1&&ft>3||!!UZ.id&&UZ.sav>0},get uzak(){return UZ},
  // arkadaslara gonderilecek: kendi surum ve baskasinin surusune yaptiklarim
  paket(){const o={};if(!heval)return o;const L=heval();if(f>0&&L.size&&[...L.values()].some(a=>Math.hypot(a.h.x-P.x,a.h.z-P.z)<170))o.k=suruYaz(K,P,at&&at.h&&at.h.id||'');if(UZ.id||L.size&&[...L.values()].some(a=>a.h.k&&Math.hypot(a.h.x-P.x,a.h.z-P.z)<170))o.v=vurYaz(bende(),UZ.id,UZ.L);return o},
  // sayi kadar kurt, oyuncunun u kadar uzaginda (verilmezse arkasindan) belirir
  gel(n=3,o={}){if(f||S.var)return false;S.boss=!!o.boss;ofke=0;S.sonuc='';const zr=(1+.07*(ILR.sev-1))*(o.zor||1);uzBit();n=Math.min(n,EN);mer=o.mer||null;gozY();const M=mer||P,b=o.yon??bakY()+Math.PI+(Math.random()-.5)*1.6,r0=o.uz||34;let X=null;for(let i=0;i<30&&!X;i++){const a=b+(i%2?1:-1)*Math.ceil(i/2)*.32,r=r0*(1-.02*i),x=M.x+Math.sin(a)*r,z=M.z+Math.cos(a)*r;if(uygunY(x,z)&&Math.abs(H(x,z)-P.y)<14)X=[x,z]}if(!X)return false;
   f=1;ft=0;kovN=0;top=n;at=null;sira=1.5;uz_=0;K.forEach((k,i)=>{if(i>=n){k.m='yok';return}let x=X[0],z=X[1];for(let q=0;q<9;q++){const c=i*2.1+q,r=1.4+i*.7,a=X[0]+Math.sin(c)*r,d=X[1]+Math.cos(c)*r;if(uygunY(a,d)){x=a;z=d;break}}Object.assign(k,{x,z,y:H(x,z),yon:Math.atan2(M.x-x,M.z-z),hiz:0,m:'gel',mt:0,can:(k.reis?o.boss?32:12:4)*zr,canM:(k.reis?o.boss?32:12:4)*zr,ger:0,al:0,ks:0,com:0,hir:0,kz:-99,ay:TAU*i/n})});duy(K[0],'kurtSes',1.6);olay('geldi',n);return true},
  bit(){UZ.id='';UZ.sav=0;UZ.kv=false;f=0;at=null;K.forEach(k=>{k.m='yok';k.k.goster(false);k.k.golge(yv,n1,yv,0)})},kac:hepsiKac,
  // dusman listesi: nisan ve gosterge icin
  liste:()=>f===2||f===1?canli():UZ.id&&bende()?K.filter(k=>k.m==='uz'&&k.um!=='kac'&&k.um!=='ol'):K.filter(k=>k.m==='bak'),
  boss:false,dovusur:k=>f>0&&f<3&&k.m!=='yok'&&k.m!=='ol'&&k.m!=='kac'&&k.m!=='uz'&&k.m!=='bak'&&k.m!=='gitb',
  // sersemler: t saniye kalkamaz
  gej(k,t){if(k.m==='yok'||k.m==='ol'||k.m==='kac'||k.m==='uz')return;if(at===k)at=null;k.m='sasir';/* reis cabuk toparlanir */k.mt=1-t*(k.reis?.5:1);k.h=null},
  // sopa: onundeki en yakin kurda (ucuncu vurus ikisine birden). Donen: isabet
  vur(x,z,yon,guc){let n=0;const L=S.liste().map(k=>[Math.hypot(k.x-x,k.z-z),k]).sort((a,b)=>a[0]-b[0]);for(const [u,k] of L){if(n>=(guc>1.2?2:1))break;if(u>2.75||u>1.1&&Math.abs(acf(Math.atan2(k.x-x,k.z-z)-yon))>1.05)continue;n++;S.isabet(k,(guc>1.2?2:guc<.9?.5:1)*(k.m==='bak'?1:S.carp()),guc,null,S.krit())}return n>0},carp:()=>1,krit:()=>false,
  // tas ya da sopa degdi
  isabet(k,c,g=1,kim,kr){if(k.m==='bak'){duy(k,'cig',1,1.1);S.gozBit();return}if(k.m==='uz'){if(k.um==='kac'||k.um==='ol')return;olay('hasar',k,c,kr);uzVur(k,c>1.5?2:c<.75?6:1);k.vz=zm;duy(k,'cig',1,1.1+.1*(k.i%3));DVS.yavas(.06);return}if(k.m==='yok'||k.m==='kac'||k.m==='ol')return;/* sersem kurt daha cok yaralanir */if(k.m==='sasir')c*=1.4;c*=1+.05*ILR.usta('sopa');if(kr)c*=1.8;k.can-=c;olay('hasar',k,c,kr);const sert=g>1.2||g===1.1,dur_=k.reis?g>1.2:sert||Math.random()<.6;k.it=kim||P;if(!kim)k.kz=zm;k.ger=k.reis?.16:.30;k.gv=(k.reis?3:5.2)*g;if(!dur_&&(k.m==='atil'||k.m==='hir')){k.ger=0}else{k.com=k.hir=0;if(at===k)at=null}sira=Math.max(sira,.45);duy(k,'cig',1,1.1+.1*(k.i%3));if(!kim)DVS.yavas(.06);if(k.can<=.05)oldur(k,!kim);else if(k.reis&&!ofke&&k.can<k.canM*.5){ofke=1;k.m='don';k.mt=-.6;k.ger=0;duy(k,'kurtSes',1.5);olay('ofke',k);sira=1}else if(dur_&&k.m!=='sasir'){k.m='don';k.mt=k.reis?.3:-.1}},
  // ates gibi urkutucu: n saniye yaklasamazlar
  kork(n){kor=n},
  // arkadasin surusunu ciz; bana atilan kurdun isirigini burada hesapla
  uzGun(dt,gun){if(!heval)return;UZ.t-=dt;let b=null,m=110;if(!f)for(const [id,a] of heval()){const s=a.h.k&&suruOku(a.h.k,a.h.p);if(!s)continue;const u=Math.min(...s.L.filter(Boolean).map(q=>Math.hypot(q.x-P.x,q.z-P.z)))-(id===UZ.id?12:0);if(u<m){m=u;b=[id,s]}}
   if(!b){if(UZ.id&&(UZ.son-=dt)<0)uzBit();if(!UZ.id)return}else{if(UZ.id!==b[0]){uzBit();UZ.id=b[0];UZ.L=[];olay('uzak')}UZ.hd=b[1].hd;UZ.son=1.2}
   const bn=bende(),ben_=heval.ben;UZ.yk=99;let kz=0;for(const k of K){const q=b?b[1].L[k.i]:k.m==='uz'?k.q:null;if(!q){if(k.m==='uz'){k.vz=-9;k.m='yok';k.k.goster(false);k.k.golge(yv,n1,gun,0)}continue}
    if(k.m!=='uz'){Object.assign(k,{m:'uz',um:'',x:q.x,z:q.z,y:H(q.x,q.z),yon:q.yon,hiz:0,com:0,hir:0,ks:0,vz:-9,vr:1,eg:0})}k.q=q;k.t+=dt;k.mt+=dt;
    if(k.um!==q.m){const e=k.um;k.um=q.m;k.mt=0;if(q.m==='hir')duy(k,'hirla',1.5,k.reis?.86:1);else if(q.m==='atil'){k.vr=0;duy(k,'hav',.9,.8)}else if(q.m==='kac'&&e)duy(k,'cig',.8,1.2);else if(q.m==='ol'&&e){k.dv=1;k.x=q.x;k.z=q.z;if(k.vz>zm-4){k.vz=-9;olay('oldu',k,true)}duy(k,'cig',1.1,.95)}}if(q.m==='ol'){olCiz(k,dt,gun);continue}
    // gelen yer eskidir: hizi kadar ileri tahmin edilir
    const px=q.x+Math.sin(q.yon)*q.hiz*.1,pz=q.z+Math.cos(q.yon)*q.hiz*.1,uz=Math.hypot(px-k.x,pz-k.z),e=uz>14?1:1-Math.exp(-dt*(q.m==='atil'?15:8)),ex=k.x,ez=k.z;k.x+=(px-k.x)*e;k.z+=(pz-k.z)*e;k.yon+=acf(q.yon-k.yon)*Math.min(1,dt*9);if(e<1)k.hiz+=(Math.min(9,Math.hypot(k.x-ex,k.z-ez)/dt)-k.hiz)*Math.min(1,dt*8);
    const u=Math.hypot(k.x-P.x,k.z-P.z);UZ.yk=Math.min(UZ.yk,u);if(q.m!=='kac'&&q.m!=='ol'&&u<13)kz++;
    // bana atildi mi
    if(bn&&!k.vr&&UZ.hd!==undefined&&(q.m==='atil'&&UZ.hd===ben_()||k.bn&&k.mt<.35)){k.bn=q.m==='atil';if(u<(P.bin?1.8:1.4)){k.vr=1;k.bn=false;const r=olay('isir',k);if(r==='vur')uzVur(k,3);else if(r==='sav')uzVur(k,4);else if(r==='tam')uzVur(k,5)}}else if(q.m!=='atil')k.bn=false;
    k.ks+=((q.m==='kac'?1:0)-k.ks)*Math.min(1,dt*3);ciz(k,dt,gun,k.hiz,{gel:.2,don:.30,sok:.5,hir:1,sasir:.2}[q.m]||0,q.m==='hir'?1:0,q.m==='kac'?null:acf(Math.atan2(P.x-k.x,P.z-k.z)-k.yon),q.m==='atil'?Math.sin(Math.PI*kis(k.mt/.5,0,1)):0,false)}
   if(bn&&kz){UZ.sav=1.6;UZ.kv=true}else if((UZ.sav-=dt)<=0)uzBar()},
  // arkadaslarin benim surume yaptiklari
  gelenV(){if(!heval)return;for(const [id,a] of heval()){const v=vurOku2(a.h.v);if(!v){son.delete(id);continue}const e=son.get(id),yeni=[];if(v.sahip!==heval.ben()||!f){son.set(id,-1);continue}for(const o of v.L)if(e===undefined||e<0||(o.no-e+1296)%1296<600&&o.no!==e)yeni.push(o);if(v.L.length)son.set(id,v.L[v.L.length-1].no);
   for(const o of yeni){const k=K[o.i];if(!k||k.m==='yok'||k.m==='kac'||k.m==='ol'||Math.hypot(k.x-a.h.x,k.z-a.h.z)>40)continue;if(o.n===1||o.n===2||o.n===6)S.isabet(k,o.n===2?2:o.n===6?.5:1,1,a);else if(k.h&&k.h.id===id){k.it=a;k.m=o.n===3?'don':'sasir';k.mt=o.n===3?-.8:o.n===5?-.7:0;k.ger=.32;k.gv=o.n===5?8:5.5;if(o.n!==3)duy(k,'cig',.7,1.25);if(at===k)at=null;sira=1.4+Math.random()}}}},
  // tek kurt: uzakta durur, oyuncuya bakar. gozBit: doner gider
  mesale:false,goz(x,z){if(f)return null;const k=K[0];Object.assign(k,{m:'bak',x,z,y:H(x,z),yon:Math.atan2(P.x-x,P.z-z),hiz:0,mt:0,com:0,hir:0,ks:0,um:'',h:null});return k},gozBit(){for(const k of K)if(k.m==='bak'){k.m='gitb';k.mt=0}},
  gozGun(dt,gun){for(const k of K){if(k.m==='ol'){k.t+=dt;k.mt+=dt;if(k.mt>9){k.m='yok';k.k.kok.rotation.z=0;k.k.goster(false);k.k.golge(yv,n1,gun,0)}else olCiz(k,dt,gun);continue}if(k.m!=='bak'&&k.m!=='gitb')continue;k.t+=dt;k.mt+=dt;const u=Math.hypot(k.x-P.x,k.z-P.z),pa=Math.atan2(P.x-k.x,P.z-k.z),g=k.m==='gitb',q=g?pa+Math.PI+.4*Math.sin(k.t*.7):pa,v=g?k.mt<.8?1:5.2:0;if(g&&(u>70||k.mt>4&&!gorur(k)&&u>25)){k.m='yok';k.k.goster(false);k.k.golge(yv,n1,gun,0);continue}k.yon+=kis(acf(q-k.yon),-1.2,1.2)*Math.min(1,dt*(g?4:2));k.hiz+=(v-k.hiz)*Math.min(1,dt*3);if(k.hiz>.05)git(k,k.yon,k.hiz,dt);ciz(k,dt,gun,k.hiz,g?.1:u<16?.35:.1,!g&&u<13?.8:0,g?null:acf(pa-k.yon),0,false)}},
  gun(dt,gun,oy){if(dt>0){zm+=dt;S.uzGun(dt,gun);S.gelenV();S.gozGun(dt,gun)}if(!f||!(dt>0))return;ft+=dt;kor-=dt;const L=canli(),mr=mer?mer.r:0,u0=L.length?Math.min(...L.map(k=>mer?Math.max(0,Math.hypot(k.x-mer.x,k.z-mer.z)-mr):Math.hypot(k.x-P.x,k.z-P.z))):99,gv=!mer&&guvenli();
   if(f<3){/* oyuncu eve girdi, suya girdi ya da uzaklasti: biraz bekler, giderler */uz_=gv||u0>55||P.bay||mer&&Math.hypot(P.x-mer.x,P.z-mer.z)>70?uz_+dt:Math.max(0,uz_-dt*2);if(uz_>(P.bay?.1:gv?4:7)){f=3;ft=0;K.forEach(kac);S.sonuc='gitti';olay('gitti')}}
   if(f<3&&!L.length){f=3;ft=0;S.sonuc='bitirdi';olay('bitirdi',kovN)}
   if(f===1&&u0<11){f=2;ft=0}
   // ara sira uluma
   if(f<3&&(uT-=dt)<0){uT=14+Math.random()*12;if(ft>3||f===2){const k=L[Math.floor(Math.random()*L.length)];if(k)duy(k,'kurtSes',.8,1+.1*(k.i%3))}}
   // sira: tek kurt atilir. Once kameranin gordugu; arkadan geliyorsa daha uzun hirlar
   if(f===2&&!at&&!gv&&!P.bay&&kor<=0&&(sira-=dt)<0&&oy){let b=null,m=1e9;for(const k of L){if(k.ger>0||k.m!=='don'||k.mt<.8)continue;const u=mer?Math.hypot(k.x-mer.x,k.z-mer.z)-mr:Math.hypot(k.x-P.x,k.z-P.z),a=Math.abs(acf(Math.atan2(k.x-P.x,k.z-P.z)-bakY())),q=u+a*(mer?.6:2.2)+Math.random()*3-(mer&&zm-(k.kz??-99)<9?4:0);if(q<m&&u<11){m=q;b=k}}if(b){at=b;b.m='sok';b.mt=0;/* vurulan kurt agili birakir, vurana doner */b.h=mer?zm-(b.kz??-99)<9?null:mer.sec(b):hedSec(b);if(b.h==='yok'){b.h=null;at=null;b.m='don';b.mt=0;sira=.8}else if(S.mesale)sira=.5}else sira=.3}
   for(const k of K){if(k.m==='yok'||k.m==='ol')continue;k.t+=dt;k.mt+=dt;if(k.h&&(at!==k||!k.h.var()))k.h=null;const hy=hedY(k),dx=hy.x-k.x,dz=hy.z-k.z,r0=mer&&!k.h?mr:0,u=Math.max(0,Math.hypot(dx,dz)-r0),pa=Math.atan2(dx,dz);let v=0,q=pa,com=0,hir=0,bak=acf(pa-k.yon),geri=false;
    if(k.m==='gel'){v=u>22?5.4:u>13?3.4:2.2;com=u<20?.35:0;if(u<9.5){k.m='don';k.mt=0;k.ay=pa+Math.PI}else if(k.mt>40)kac(k)}
    else if(k.m==='don'){/* cevrede agir agir doner, birbirine yer acar */const R=(kor>0||gv?10.5:S.mesale&&!mer?7.4:mer?4.6:4.3)+.7*(k.i%3)+.5*Math.sin(k.t*.5+k.i);k.ay=Math.atan2(k.x-hy.x,k.z-hy.z);let it=0;for(const o of L)if(o!==k){const a=acf(k.ay-Math.atan2(o.x-hy.x,o.z-hy.z));if(Math.abs(a)<1.1)it+=Math.sign(a||k.i-o.i)*(1.1-Math.abs(a))}const h=k.ay+(Math.abs(it)>.12?kis(it,-.6,.6):.34*don*(Math.sin(k.t*.23+k.i*2)>-.45?1:0)),x=hy.x+Math.sin(h)*(R+r0),z=hy.z+Math.cos(h)*(R+r0),w=Math.hypot(x-k.x,z-k.z);if(w>.7){q=Math.atan2(x-k.x,z-k.z);v=u>14?6.4:u>9?4.2:kis(w*.9,.7,2.3);if(u<R-1.8){v=3.2}}com=.30;if(Math.sin(k.t*.9+k.i*2)>.75)hir=.6}
    else if(k.m==='sok'){v=u>3.6?3.4:0;com=.5;if(u<=3.6||k.mt>2.6&&u<5){k.m='hir';k.mt=0;k.ht=k.ust?.26:((k.h||Math.abs(acf(pa+Math.PI-bakY()))>1.0?.95:.56)+Math.random()*.16)*(ofke&&k.reis?.75:1);k.ust=0;duy(k,'hirla',1.5,k.reis?.86:1)}else if(k.mt>4){k.m='don';k.mt=0;at=null;sira=.4}}
    else if(k.m==='hir'){/* haber: yere yapisir, dis gosterir */com=1;hir=1;if(u>5.6){k.m='sok';k.mt=.5}else if(k.mt>k.ht){k.m='atil';k.mt=0;k.ax=pa;k.vr=0;duy(k,'hav',.9,.8)}}
    else if(k.m==='atil'){q=k.ax;if(k.mt<.12){k.ax=q=k.ax+kis(acf(pa-k.ax),-.12,.12)}v=k.reis&&ofke?9.8:8.8;bak=0;if(!k.vr&&k.h&&k.h.isir&&u<1.35){k.vr=1;k.h.isir(k);k.m='don';k.mt=-1;k.ger=.36;k.gv=5;at=null;sira=1.8+Math.random()*1.6}else if(!k.vr&&!k.h&&u<(P.bin?1.7:1.25)&&Math.abs(acf(pa-k.yon))<1.2){k.vr=1;const r=olay('isir',k);if(r==='vur'){k.m='don';k.mt=-.8;k.ger=.30;k.gv=5;at=null;sira=(1.1+Math.random()*.9)*tem()}else if(r==='sav'||r==='tam'){k.m='sasir';k.mt=r==='tam'?-.7:0;k.ger=.34;k.gv=r==='tam'?8:5.5;duy(k,'cig',.7,1.25);at=null;sira=r==='tam'?1.6:1.1}}
     if(k.m==='atil'&&k.mt>.52){if(k.reis&&(ofke?Math.random()<.65:Math.random()<.3)){/* reis: bosa giderse hemen yeniden atilir */k.m='sok';k.mt=0;k.ust=1}else{k.m='sasir';k.mt=k.reis?.35:0;at=null;sira=((S.mesale?2:.9)+Math.random()*.8)*tem()}}}
    else if(k.m==='sasir'){v=0;q=k.yon;com=.2;if(k.mt>1){k.m='don';k.mt=0}}
    else if(k.m==='kac'){q=pa+Math.PI+.5*Math.sin(k.i*2.4);v=k.mt<.25?3:8.6;k.ks=Math.min(1,k.ks+dt*3);bak=null;if(u>62||k.mt>16||k.mt>5&&!gorur(k)){k.m='yok';k.k.goster(false);k.k.golge(yv,n1,gun,0);continue}}
    if(k.ger>0){k.ger-=dt;geri=true;q=k.it&&k.it!==P?Math.atan2(k.it.x-k.x,k.it.z-k.z):pa;v=-(k.gv||6)*kis(k.ger*4,0,1);if(k.m==='kac'&&k.ger<=0)k.yon=pa+Math.PI*.6}
    const fa=acf(q-k.yon);k.yon+=kis(fa,-1.3,1.3)*Math.min(1,dt*(k.m==='atil'?16:v>4?8:6));k.hiz+=((geri?v:v*kis(1.35-Math.abs(fa)*.75,.18,1))-k.hiz)*Math.min(1,dt*(geri||k.m==='atil'?16:5));
    if(Math.abs(k.hiz)>.03&&!git(k,k.hiz<0?k.yon+Math.PI:k.yon,Math.abs(k.hiz),dt))k.hiz*=.4;
    // ic ice girmezler
    for(const o of K)if(o!==k&&o.m!=='yok'&&o.m!=='ol'){const ax=k.x-o.x,az=k.z-o.z,r=Math.hypot(ax,az);if(r<1.05&&r>.01){k.x+=ax/r*(1.05-r)*Math.min(1,dt*7);k.z+=az/r*(1.05-r)*Math.min(1,dt*7)}}{const ax=k.x-P.x,az=k.z-P.z,r=Math.hypot(ax,az),r0=P.bin?1.3:.92;if(r<r0&&r>.01){k.x+=ax/r*(r0-r)*Math.min(1,dt*12);k.z+=az/r*(r0-r)*Math.min(1,dt*12)}}
    ciz(k,dt,gun,geri?1.6:k.hiz,com,hir,bak,k.m==='atil'?Math.sin(Math.PI*kis(k.mt/.5,0,1)):0,geri)}
   if(Math.random()<dt*.06)don=-don;if(f===3&&K.every(k=>k.m==='yok'||k.m==='ol')){f=0;olay('bitti')}}};
 // yere oturt, egimine yatir, iskeleti yurut. sc_: sicrama 0-1
 const ciz=(k,dt,gun,v,com,hir,bak,sc_,geri)=>{const y=Math.max(H(k.x,k.z),zemin(k.x,k.z,k.y+.35));k.y+=(y-k.y)*(Math.abs(y-k.y)>1.3?1:Math.min(1,dt*14));const s=Math.sin(k.yon)*.42,c=Math.cos(k.yon)*.42,eg=Math.atan2(H(k.x+s,k.z+c)-H(k.x-s,k.z-c),.84);k.eg+=(kis(-eg,-.6,.6)-k.eg)*Math.min(1,dt*8);
  k.k.goster(true);k.k.kok.position.set(k.x,k.y+.30*sc_,k.z);k.k.kok.rotation.set(k.eg-.28*sc_*Math.cos(k.mt*5.5),k.yon,0);k.com+=(com-k.com)*Math.min(1,dt*9);k.hir+=(hir-k.hir)*Math.min(1,dt*10);if(k.m!=='kac'&&k.um!=='kac')k.ks=Math.max(0,k.ks-dt);
  k.k.gun(dt,k.t,v,{bak,hav:sc_,al:.25,com:k.com,hir:k.hir,kis:k.ks});if(Math.hypot(k.x-cam.position.x,k.z-cam.position.z)<50){nor(k.x,k.z,nv);k.k.golge(yv.set(k.x,k.y+.03,k.z),nv,gun,.45*(1-.5*sc_))}else k.k.golge(yv,n1,gun,0)};
 // olen kurt: yarim saniyede yana devrilir, sonra topraga karisir
 const olCiz=(k,dt,gun)=>{const q=kis(k.mt/.45,0,1),e=q*q*(3-2*q),bat=Math.max(0,k.mt-7.2)*.22;k.k.goster(true);const y=Math.max(H(k.x,k.z),zemin(k.x,k.z,k.y+.35));k.y+=(y-k.y)*Math.min(1,dt*14);k.k.kok.position.set(k.x+Math.cos(k.yon)*.22*e*(k.dv||1),k.y+.10*e-bat,k.z-Math.sin(k.yon)*.22*e*(k.dv||1));k.k.kok.rotation.set(k.eg,k.yon,-1.42*e*(k.dv||1));k.hiz=0;k.k.gun(q<1?dt:0,k.t,0,{bak:null,hav:0,al:0,com:.25*e,hir:0,kis:.2});nor(k.x,k.z,nv);k.k.golge(yv.set(k.x,k.y+.03,k.z),nv,gun,.40*kis(1-bat*2,0,1))},
  // ofkeli reis ve kalabalik suru daha sik saldirir
  tem=()=>(ofke?.6:1)*(S.boss?.8:1)*(canli().length>3?.75:1);
 // kime atilsin: oyuncu ya da yakinda duran, hazir bir arkadas
 const hedSec=k=>{if(!heval)return null;const L=[];for(const [id,a] of heval()){const v=vurOku2(a.h.v);if(v&&v.acik&&Math.hypot(a.h.x-k.x,a.h.z-k.z)<13&&Math.abs(a.h.y-k.y)<2.5)L.push({id,a,get x(){return a.h.x},get z(){return a.h.z},var:()=>heval().has(id)&&Math.hypot(a.h.x-k.x,a.h.z-k.z)<18})}const n=Math.floor(Math.random()*(L.length+1));return n?L[n-1]:null};
 const gorur=k=>{const e=cam.matrixWorld.elements,dx=k.x-cam.position.x,dz=k.z-cam.position.z;return -(dx*e[8]+dz*e[10])/Math.max(1,Math.hypot(dx,dz))>.4};
 return S};
