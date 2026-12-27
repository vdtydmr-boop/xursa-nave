// Kurt surusu: once uluma, sonra uzaktan sokulup cevrede doner. Sirayla atilirlar; atilan once yere yapisip hirlar, bosa giderse bir an sendeler.
// Hic oldurulmez: vurulan geri cekilir, reis ya da yarisi donunce suru kacar. Hepsi yuklenirken sahnededir, sonra yalniz gorunur olur
import * as T from 'three';
const TAU=Math.PI*2,kis=(v,a,b)=>v<a?a:v>b?b:v,acf=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const kurtKur=({sc,H,P,kopekYap,golgeYap,nor,ses,cam,gecer,zemin,olay,guvenli,DVS,ILR,bakY})=>{const EN=window.HAFIF>1||window.ZAYIF?4:6,yv=new T.Vector3(),nv=new T.Vector3(),n1=new T.Vector3(0,1,0);
 const K=Array.from({length:EN},(_,i)=>{const s=i?(.97+.045*((i*3)%4)):1.17,k=kopekYap(sc,s,i+3,'kurt');k.golge=golgeYap(sc,k.ms,k.kok);k.goster(false);return {k,s,i,ad:'kurt',reis:!i,x:0,z:0,y:0,yon:0,hiz:0,t:i*5.3,m:'yok',mt:0,can:2,ger:0,al:0,ay:i*TAU/EN,hv:-1,eg:0,ks:0,com:0,hir:0}});
 // f: 0 yok, 1 uluma ve yaklasma, 2 kusatma, 3 kacis
 let f=0,ft=0,sira=0,at=null,don=1,uz_=0,basN=0,kovN=0,top=0,hrT=0,uT=0,kor=0;
 const canli=()=>K.filter(k=>k.m!=='yok'&&k.m!=='kac'),duy=(k,ad,w,t=1)=>{const s=ses();if(!s)return;const dx=k.x-cam.position.x,dz=k.z-cam.position.z,u=Math.hypot(dx,dz),e=cam.matrixWorld.elements,p=(dx*e[0]+dz*e[2])/Math.max(1,u);if(s[ad])ad==='hirla'?s.hirla(w/(1+(u/12)**2),p,t):s[ad](w/(1+(u/12)**2),t,p)},
  uygunY=(x,z)=>gecer(x,z)&&Math.abs(H(x+.5,z)-H(x-.5,z))<.75&&Math.abs(H(x,z+.5)-H(x,z-.5))<.75,
  kac=k=>{if(k.m==='yok'||k.m==='kac')return;k.m='kac';k.mt=0;k.com=k.hir=0;if(at===k)at=null},
  hepsiKac=()=>{if(f===3)return;f=3;ft=0;K.forEach(kac);olay('kacti',kovN)},
  // yer degistirme: engelin cevresinden dolanir
  git=(k,a,v,dt)=>{const m=v*dt;if(m<1e-4)return true;for(const [o,q] of [[0,1],[.5,.9],[-.5,.9],[1,.7],[-1,.7],[1.5,.5],[-1.5,.5]]){const x=k.x+Math.sin(a+o)*m*q,z=k.z+Math.cos(a+o)*m*q,x2=k.x+Math.sin(a+o)*(m*q+.35),z2=k.z+Math.cos(a+o)*(m*q+.35);if(uygunY(x2,z2)&&gecer(x,z)||!gecer(k.x,k.z)){k.x=x;k.z=z;return true}}return false};
 const S={K,get var(){return f>0},get f(){return f},get kusat(){return f===2||f===1&&ft>3},
  // sayi kadar kurt, oyuncunun u kadar uzaginda (verilmezse arkasindan) belirir
  gel(n=3,o={}){if(f)return false;n=Math.min(n,EN);const b=o.yon??bakY()+Math.PI+(Math.random()-.5)*1.6,r0=o.uz||34;let X=null;for(let i=0;i<30&&!X;i++){const a=b+(i%2?1:-1)*Math.ceil(i/2)*.32,r=r0*(1-.02*i),x=P.x+Math.sin(a)*r,z=P.z+Math.cos(a)*r;if(uygunY(x,z)&&Math.abs(H(x,z)-P.y)<14)X=[x,z]}if(!X)return false;
   f=1;ft=0;kovN=0;top=n;at=null;sira=2.6;uz_=0;K.forEach((k,i)=>{if(i>=n){k.m='yok';return}let x=X[0],z=X[1];for(let q=0;q<9;q++){const c=i*2.1+q,r=1.4+i*.7,a=X[0]+Math.sin(c)*r,d=X[1]+Math.cos(c)*r;if(uygunY(a,d)){x=a;z=d;break}}Object.assign(k,{x,z,y:H(x,z),yon:Math.atan2(P.x-x,P.z-z),hiz:0,m:'gel',mt:0,can:k.reis?3:2,ger:0,al:0,ks:0,com:0,hir:0,ay:TAU*i/n})});duy(K[0],'kurtSes',1.6);olay('geldi',n);return true},
  bit(){f=0;at=null;K.forEach(k=>{k.m='yok';k.k.goster(false);k.k.golge(yv,n1,yv,0)})},kac:hepsiKac,
  // dusman listesi: nisan ve gosterge icin
  liste:()=>f===2||f===1?canli():[],
  // sopa: onundeki en yakin kurda (ucuncu vurus ikisine birden). Donen: isabet
  vur(x,z,yon,guc){let n=0;const L=canli().map(k=>[Math.hypot(k.x-x,k.z-z),k]).sort((a,b)=>a[0]-b[0]);for(const [u,k] of L){if(n>=(guc>1.2?2:1))break;if(u>2.75||u>1.1&&Math.abs(acf(Math.atan2(k.x-x,k.z-z)-yon))>1.05)continue;n++;S.isabet(k,guc>1.2?2:guc<.9?.5:1,guc)}return n>0},
  // tas ya da sopa degdi
  isabet(k,c,g=1){if(k.m==='yok'||k.m==='kac')return;if(k.m==='sasir')c+=.5;c+=.12*ILR.usta('sopa');k.can-=c;k.ger=.42;k.gv=7.5*g;k.com=k.hir=0;if(at===k)at=null;sira=Math.max(sira,.9);duy(k,'cig',1,1.1+.1*(k.i%3));DVS.yavas(.06);if(k.can<=.05){k.ks=1;kac(k);kovN++;ILR.kovdu();olay('kovdu',k);const L=canli();if(k.reis||L.length<=Math.floor(top/2))hepsiKac()}else{k.m='don';k.mt=0}},
  // ates gibi urkutucu: n saniye yaklasamazlar
  kork(n){kor=n},
  gun(dt,gun,oy){if(!f||!(dt>0))return;ft+=dt;kor-=dt;const L=canli(),u0=L.length?Math.min(...L.map(k=>Math.hypot(k.x-P.x,k.z-P.z))):99,gv=guvenli();
   if(f<3){/* oyuncu eve girdi, suya girdi ya da uzaklasti: biraz bekler, giderler */uz_=gv||u0>55||P.bay?uz_+dt:Math.max(0,uz_-dt*2);if(uz_>(P.bay?.1:gv?4:7)){f=3;ft=0;K.forEach(kac);olay('gitti')}}
   if(f===1&&u0<11){f=2;ft=0}
   // ara sira uluma
   if(f<3&&(uT-=dt)<0){uT=14+Math.random()*12;if(ft>3||f===2){const k=L[Math.floor(Math.random()*L.length)];if(k)duy(k,'kurtSes',.8,1+.1*(k.i%3))}}
   // sira: tek kurt atilir. Once kameranin gordugu; arkadan geliyorsa daha uzun hirlar
   if(f===2&&!at&&!gv&&!P.bay&&kor<=0&&(sira-=dt)<0&&oy){let b=null,m=1e9;for(const k of L){if(k.ger>0||k.m!=='don'||k.mt<.8)continue;const u=Math.hypot(k.x-P.x,k.z-P.z),a=Math.abs(acf(Math.atan2(k.x-P.x,k.z-P.z)-bakY())),q=u+a*2.2+Math.random()*3;if(q<m&&u<11){m=q;b=k}}if(b){at=b;b.m='sok';b.mt=0}else sira=.3}
   for(const k of K){if(k.m==='yok')continue;k.t+=dt;k.mt+=dt;const dx=P.x-k.x,dz=P.z-k.z,u=Math.hypot(dx,dz),pa=Math.atan2(dx,dz);let v=0,q=pa,com=0,hir=0,bak=acf(pa-k.yon),geri=false;
    if(k.m==='gel'){v=u>22?5.4:u>13?3.4:2.2;com=u<20?.35:0;if(u<9.5){k.m='don';k.mt=0;k.ay=pa+Math.PI}else if(k.mt>40)kac(k)}
    else if(k.m==='don'){/* cevrede agir agir doner, birbirine yer acar */const R=(kor>0||gv?10.5:5.6)+.7*(k.i%3)+.5*Math.sin(k.t*.5+k.i);k.ay=Math.atan2(k.x-P.x,k.z-P.z);let it=0;for(const o of L)if(o!==k){const a=acf(k.ay-Math.atan2(o.x-P.x,o.z-P.z));if(Math.abs(a)<1.1)it+=Math.sign(a||k.i-o.i)*(1.1-Math.abs(a))}const h=k.ay+(Math.abs(it)>.12?kis(it,-.6,.6):.34*don*(Math.sin(k.t*.23+k.i*2)>-.45?1:0)),x=P.x+Math.sin(h)*R,z=P.z+Math.cos(h)*R,w=Math.hypot(x-k.x,z-k.z);if(w>.7){q=Math.atan2(x-k.x,z-k.z);v=u>14?6.4:u>9?4.2:kis(w*.9,.7,2.3);if(u<R-1.8){v=3.2}}com=.30;if(Math.sin(k.t*.9+k.i*2)>.75)hir=.6}
    else if(k.m==='sok'){v=u>3.6?3.4:0;com=.5;if(u<=3.6||k.mt>2.6&&u<5){k.m='hir';k.mt=0;k.ht=(Math.abs(acf(pa+Math.PI-bakY()))>1.0?1.05:.62)+Math.random()*.18;duy(k,'hirla',1.5,k.reis?.86:1)}else if(k.mt>4){k.m='don';k.mt=0;at=null;sira=.4}}
    else if(k.m==='hir'){/* haber: yere yapisir, dis gosterir */com=1;hir=1;if(u>5.6){k.m='sok';k.mt=.5}else if(k.mt>k.ht){k.m='atil';k.mt=0;k.ax=pa;k.vr=0;duy(k,'hav',.9,.8)}}
    else if(k.m==='atil'){q=k.ax;if(k.mt<.12){k.ax=q=k.ax+kis(acf(pa-k.ax),-.12,.12)}v=8.4;bak=0;if(!k.vr&&u<(P.bin?1.7:1.25)&&Math.abs(acf(pa-k.yon))<1.2){k.vr=1;const r=olay('isir',k);if(r==='vur'){k.m='don';k.mt=-.8;k.ger=.30;k.gv=5;at=null;sira=2+Math.random()*1.4}else if(r==='sav'||r==='tam'){k.m='sasir';k.mt=r==='tam'?-.7:0;k.ger=.34;k.gv=r==='tam'?8:5.5;duy(k,'cig',.7,1.25);at=null;sira=r==='tam'?1.6:1.1}}
     if(k.m==='atil'&&k.mt>.52){k.m='sasir';k.mt=0;at=null;sira=1.7+Math.random()*1.5}}
    else if(k.m==='sasir'){v=0;q=k.yon;com=.2;if(k.mt>1){k.m='don';k.mt=0}}
    else if(k.m==='kac'){q=pa+Math.PI+.5*Math.sin(k.i*2.4);v=k.mt<.25?3:8.6;k.ks=Math.min(1,k.ks+dt*3);bak=null;if(u>62||k.mt>16||k.mt>5&&!gorur(k)){k.m='yok';k.k.goster(false);k.k.golge(yv,n1,gun,0);continue}}
    if(k.ger>0){k.ger-=dt;geri=true;q=pa;v=-(k.gv||6)*kis(k.ger*4,0,1);if(k.m==='kac'&&k.ger<=0)k.yon=pa+Math.PI*.6}
    const fa=acf(q-k.yon);k.yon+=kis(fa,-1.3,1.3)*Math.min(1,dt*(k.m==='atil'?16:v>4?8:6));k.hiz+=((geri?v:v*kis(1.35-Math.abs(fa)*.75,.18,1))-k.hiz)*Math.min(1,dt*(geri||k.m==='atil'?16:5));
    if(Math.abs(k.hiz)>.03&&!git(k,k.hiz<0?k.yon+Math.PI:k.yon,Math.abs(k.hiz),dt))k.hiz*=.4;
    // ic ice girmezler
    for(const o of K)if(o!==k&&o.m!=='yok'){const ax=k.x-o.x,az=k.z-o.z,r=Math.hypot(ax,az);if(r<1.05&&r>.01){k.x+=ax/r*(1.05-r)*Math.min(1,dt*7);k.z+=az/r*(1.05-r)*Math.min(1,dt*7)}}{const ax=k.x-P.x,az=k.z-P.z,r=Math.hypot(ax,az),r0=P.bin?1.3:.92;if(r<r0&&r>.01){k.x+=ax/r*(r0-r)*Math.min(1,dt*12);k.z+=az/r*(r0-r)*Math.min(1,dt*12)}}
    const y=Math.max(H(k.x,k.z),zemin(k.x,k.z,k.y+.35));k.y+=(y-k.y)*(Math.abs(y-k.y)>1.3?1:Math.min(1,dt*14));const s=Math.sin(k.yon)*.42,c=Math.cos(k.yon)*.42,eg=Math.atan2(H(k.x+s,k.z+c)-H(k.x-s,k.z-c),.84);k.eg+=(kis(-eg,-.6,.6)-k.eg)*Math.min(1,dt*8);const sc_=k.m==='atil'?Math.sin(Math.PI*kis(k.mt/.5,0,1)):0;
    k.k.goster(true);k.k.kok.position.set(k.x,k.y+.30*sc_,k.z);k.k.kok.rotation.set(k.eg-.28*sc_*Math.cos(k.mt*5.5),k.yon,0);k.com+=(com-k.com)*Math.min(1,dt*9);k.hir+=(hir-k.hir)*Math.min(1,dt*10);if(k.m!=='kac')k.ks=Math.max(0,k.ks-dt);
    k.k.gun(dt,k.t,geri?1.6:k.hiz,{bak,hav:k.m==='atil'?sc_:0,al:.25,com:k.com,hir:k.hir,kis:k.ks});if(Math.hypot(k.x-cam.position.x,k.z-cam.position.z)<50){nor(k.x,k.z,nv);k.k.golge(yv.set(k.x,k.y+.03,k.z),nv,gun,.45*(1-.5*sc_))}else k.k.golge(yv,n1,gun,0)}
   if(Math.random()<dt*.06)don=-don;if(f===3&&K.every(k=>k.m==='yok')){f=0;olay('bitti')}}};
 const gorur=k=>{const e=cam.matrixWorld.elements,dx=k.x-cam.position.x,dz=k.z-cam.position.z;return -(dx*e[8]+dz*e[10])/Math.max(1,Math.hypot(dx,dz))>.4};
 return S};
