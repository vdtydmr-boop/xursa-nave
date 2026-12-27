// Goldeki cocuklar: yuzenler, tastan tasa ziplayanlar, guneslenenler. Hepsi tisort ve dize kadar sort giyer.
import * as T from 'three';
import {kisiYap,poz,turet} from 'kisi';
const secI=(I,f)=>{const o=[];for(let i=0;i<I.length;i+=3)if(f(I[i])&&f(I[i+1])&&f(I[i+2]))o.push(I[i],I[i+1],I[i+2]);return new Uint16Array(o)};
// tisortlu cocuk govdesi + sortlu ciplak bacaklar: iki hazir govdeden birlesir
export const sortKur=()=>turet('k_zsort',({P,A_})=>{const G=P.k_cocuk2,S=P.k_sort2,al=(g,f)=>{const n=new T.BufferGeometry();for(const k in g.attributes)n.setAttribute(k,g.attributes[k]);n.setIndex(A_(secI(g.index.array,f(g.attributes.ek.array,g.attributes.position.array)),1));return n};
 return {...G,g:G.g.map(g=>al(g,e=>i=>e[i*4+2]!==3&&e[i*4+2]!==0)),alt:{h:S.h,map:S.map,nor:S.nor,s:.785,g:S.g.map(g=>al(g,(e,p)=>i=>e[i*4+2]===3||p[i*3+1]<.62*8192))}}});
import {elIK,bacak,C2} from './meydan.js';
import {elSalla} from './halef.js';
const PI=Math.PI,kis=(v,a,b)=>Math.min(b,Math.max(a,v)),yum=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)},acf=a=>Math.atan2(Math.sin(a),Math.cos(a)),R=(a,b)=>a+Math.random()*(b-a),sec=a=>a[Math.floor(Math.random()*a.length)];
// ---------------- duruslar
export const GD={
 // suda durus: diz kirik, kollar su yuzunde yana acik
 su(k,t){poz.dur(k,t);const H=k.H,s=k.ol.s;H[24]=H[16]=H[48]=H[23]=H[25]=0;H[1]=-.03*s;for(let i=0;i<2;i++){bacak(k,i,(i?.05:-.04)*s,0,.15*s);elIK(k,i,(.17+.03*Math.sin(t*1.9+i*2))*s,(-.28+.02*Math.sin(t*2.6+i))*s,(.18+.05*Math.sin(t*1.7+i*3))*s);H[32+i]=-.12}k.gulT=.7},
 // iki elle su atar: eller yandan one savrulur. p 0-1
 at(k,t,p){GD.su(k,t);const H=k.H,s=k.ol.s,a=yum(0,.36,p)*(1-yum(.40,.58,p)),b=yum(.40,.58,p)*(1-yum(.70,1,p));for(let i=0;i<2;i++){elIK(k,i,(.16-.02*a-.10*b)*s,(-.32-.04*a+.20*b)*s,(.16-.22*a+.27*b)*s);H[28+i]=-.4*a+.5*b;H[32+i]=.05}H[2]=.04+.22*a+.10*b;H[4]=-.12*a;H[1]=(-.03-.05*a)*s;for(let i=0;i<2;i++)bacak(k,i,(i?.10:-.09)*s,0,.15*s);k.gulT=.95},
 // suratina su gelen: kollar yuzun onunde, bas yana
 kor(k,t,w){GD.su(k,t);const H=k.H,s=k.ol.s;for(let i=0;i<2;i++){const h=[H[6+i*2],H[7+i*2],H[10+i]];elIK(k,i,-.09*s,(.06+(i?.05:0)+.015*Math.sin(t*11))*s,.27*s);H[6+i*2]=h[0]+(H[6+i*2]-h[0])*w;H[7+i*2]=h[1]+(H[7+i*2]-h[1])*w;H[10+i]=h[2]+(H[10+i]-h[2])*w;H[32+i]=-.1}H[5]=.55*w;H[4]=.12*w;H[2]=-.10*w;k.gulT=1},
 // ziplama. u 0-1 havadaki yol; c: yaylanma (comelme) 0-1
 zip(k,t,u,c){poz.dur(k,t);const H=k.H,s=k.ol.s,ha=u>0&&u<1;H[24]=H[16]=H[48]=H[23]=H[25]=0;if(!ha){H[1]=-.17*c*s;H[2]=.10+.38*c;H[4]=-.05-.25*c;H[0]=.10*c;for(let i=0;i<2;i++){bacak(k,i,(i?.05:-.05)*s,0,.10*s);H[6+i*2]=.55*c;H[7+i*2]=.20+.12*c;H[10+i]=-.35-.2*c}return}
  const a=Math.sin(PI*u),on=yum(.30,.85,u);H[2]=.16;H[4]=-.12;H[1]=0;H[12]=-.25-1.05*on;H[13]=.35*(1-on)-1.0*on;H[14]=.35+.75*a*(1-on)+.25*on;H[15]=.30+1.10*a*(1-.7*on);H[19]=.45*(1-on)-.15*on;H[20]=.55*(1-on)-.1*on;for(let i=0;i<2;i++){H[6+i*2]=-1.25*a-.35;H[7+i*2]=.35+.65*a;H[10+i]=-.35-.25*a;H[32+i]=-.1}k.gulT=.85},
 // sirtustu yatar: kollar basin altinda, bir diz kirik. eg: tasin egimi
 yat(k,t,eg=0,sl=0){const H=k.H;H.fill(0);k.mod='yat';k.gulT=.35;const s=k.ol.s,n=Math.sin(t*1.5);H[1]=-k.ol.hip+.105*s;H[0]=-PI/2+eg;H[2]=.02+.01*n;H[4]=.30;H[12]=-.80+.03*Math.sin(t*.5);H[14]=1.42;H[19]=-.55;H[13]=.02;H[15]=.10;H[20]=.35+.25*Math.max(0,Math.sin(t*2.4))*(Math.sin(t*.23)>0?1:0);H[42]=.02;H[43]=.10;H[44]=.1;H[45]=.45;for(let i=0;i<2;i++){H[6+i*2]=-2.62;H[7+i*2]=.62;H[10+i]=-2.12;H[34+i]=.75;H[32+i]=.15}if(sl>0){const w=Math.sin(t*8);H[6]=-1.35;H[7]=.30+.12*w;H[10]=-.35;H[30]=.25*w;H[34]=0}},
 // ellerine yaslanip oturur, bacaklar uzanmis, ayaklar sallanir
 yaslan(k,t,sl=0){const H=k.H;H.fill(0);k.mod='yaslan';k.gulT=.5;const s=k.ol.s,L=k.ol.uy+k.ol.ba;H[1]=-k.ol.hip+.105*s;H[0]=-.42;H[2]=.10;H[4]=.14;H[5]=.12*Math.sin(t*.4);for(let i=0;i<2;i++){bacak(k,i,(i?.80:.93)*L,.005,(i?.13:.09)*s,-.55+.16*Math.sin(t*2.1+i*1.6));H[42+i]=i?.13:-.10;elIK(k,i,.13*s,-.375*s,-.255*s);H[34+i]=-.5;H[32+i]=-.1;H[28+i]=.9}if(sl>0){const w=Math.sin(t*8.5);elIK(k,0,(.15+.05*w)*s,.18*s,.22*s);H[30]=.3*w;H[28]=-.2;H[32]=-.18;H[34]=0;k.gulT=.9}}};

// ---------------- cocuklar: [ad, isim, yuz, gomlek, sort, ten, boy, is, no]. yerler gole gore (gx, gz)
const GK=[['y0','Baz','cocuk2','#c8452f','#2b3140','#b9825a',.96,'s',0],['y1','Rêzan','cocuk1','#2f6b8c','#4a4438','#a9744e',.93,'s',1],['y3','Hogir','cocuk1','#e0b23c','#22314a','#b27a52',.90,'z',0],['y2','Sîpan','cocuk2','#e4dfd2','#2f5a45','#b27a52',1.0,'d',0],['y4','Dilo','cocuk2','#5c8f4a','#33302c','#c08a62',.95,'z',1],['y5','Nêçîr','cocuk1','#b8673a','#2f3a4c','#b9825a',1.02,'y',0],['y6','Kawa','cocuk2','#7a9ab8','#5a4a36','#a9744e',.94,'o',1]];
export const GOL_AD=Object.fromEntries(GK.map(q=>[q[0],q[1]]));
const SZ={s:[[1,'Av çawa ye?'],[0,'Pir xweş e! Were avê!']],d:[[1,'Av kûr e?'],[0,'Na, were avê!']],z:[[1,'Haydar be, nekeve!'],[0,'Ez nakevim, bibîne!']],y:[[1,'Tu radizêyî?'],[0,'Na, ez xwe li ber tavê germ dikim.']],o:[[1,'Hûn ji kengî ve li vir in?'],[0,'Ji sibê ve. Were avê!']]};
// taslar: [x, z, ayak yeri kaydirmasi]; ilk ve son taslar gol yapilirken konur (a-dunya)
export const TAS=[[-2.15,9.15],[-3.0,7.75],[-4.45,8.15],[-5.25,9.35],[-4.85,10.35],[-3.55,10.45]],YATAK=[-.35,11.75];
export const golKur=({sc,D,H,KT,P,E,GW,gx,gz,suY,gun,nor,golgede,soyle,cam,acik,ses,dalga,ZR})=>{sortKur();const HF=!!window.HAFIF,AL=HF?['y0','y1','y3']:GK.map(q=>q[0]),L=[],yv=new T.Vector3(),YK=new T.Vector3(0,1,0),ry=new T.Raycaster(),AS=new T.Vector3(0,-1,0);
 // tasin gercek yuzeyi: ince kaya orgusunun kendi matrisiyle yukaridan isin. Bulunmazsa carpma elipsi
 const TG=[],tm=new T.Mesh();for(const y of D.lodlar||[]){const m=y.ms[0];if(m.material.name!=='kaya vadi')continue;y.L.forEach((v,k)=>{if(Math.hypot(v[0]-gx,v[2]-gz)<20&&Math.max(v[3],v[5])>.3)TG.push([v,m.geometry,m.material,y.mt[k]])})}
 const eK=D.engel.filter(e=>e[6]!=='ev'&&Math.hypot(e[0]-gx,e[2]-gz)<22),
  ust=(x,z)=>{let g=H(x,z),t=null;for(const e of eK){const dx=x-e[0],dz=z-e[2],c=Math.cos(e[6]),s=Math.sin(e[6]),a=(dx*c-dz*s)/e[3],b=(dx*s+dz*c)/e[5],q=a*a+b*b;if(q<1){const u=e[1]+Math.sqrt(1-q)*e[4];if(u>g){g=u;t=e}}}return [g,t]},
  yuzey=(x,z)=>{const [g,t]=ust(x,z);if(!t)return g;let m=-1e9;ry.set(yv.set(x,GW+4,z),AS);ry.far=5;for(const [v,G,M,Q] of TG){if(Math.hypot(v[0]-x,v[2]-z)>1.6*Math.max(v[3],v[5]))continue;tm.geometry=G;tm.material=M;tm.matrixWorld.copy(Q);const h=[];tm.raycast(ry,h);for(const q of h)m=Math.max(m,q.point.y)};return m>g-.35&&m<g+.45?m:g};
 // istenen derinlikte, tassiz dip
 const dip=(x,z,d)=>{let b=null,m=9;for(let r=0;r<2.2;r+=.2)for(let a=0;a<6.28;a+=.5){const X=gx+x+Math.cos(a)*r,Z=gz+z+Math.sin(a)*r,[g,t]=ust(X,Z),q=Math.abs(GW-g-d)+r*.12+(t?.4:0);if(q<m){m=q;b=[X,Z,g]}}return b};
 for(const [ad,,y,gm,al,ten,b,is,no] of GK){if(!AL.includes(ad))continue;const k=kisiYap(sc,{m:['zsort',y],gomlek:gm,alt:al,ten,kim:ad});k.kok.scale.setScalar(b);const n={k,x:gx,z:gz,y:GW,a:0,a0:0,b:k.boy*b/1.77,olc:b,ad,soz:SZ[is],selam:false,t:R(0,9),el:0,nor:new T.Vector3(),bk:new T.Vector3(),oy:1,is,no,sl:0,slT:R(9,26),v:0,ka:0,gt:0,g:1,p:-1};KT.push(n);L.push(n)}
 const bul=(i,no)=>L.find(n=>n.is===i&&n.no===no),A=bul('s',0),B=bul('s',1),Y=bul('d',0),ZL=L.filter(n=>n.is==='z'),YT=bul('y',0),OT=bul('o',1);
 // iki cocuk gogus hizasi suda karsi karsiya
 {const q=dip(-5.6,5.6,.66*A.olc);[A.x,A.z,A.y]=q;let m=9,w=null;for(let a=0;a<6.28;a+=.2)for(const r of [1.3,1.45,1.6]){const X=A.x+Math.sin(a)*r,Z=A.z+Math.cos(a)*r,[g,t]=ust(X,Z),e=Math.abs(GW-g-.66*B.olc)+(t?.35:0)+(X<gx-6.6?.3:0);if(e<m){m=e;w=[X,Z,g]}}[B.x,B.z,B.y]=w;A.a0=A.a=Math.atan2(B.x-A.x,B.z-A.z);B.a0=B.a=A.a+PI}
 const TS=TAS.map(([x,z])=>{const X=gx+x,Z=gz+z;return {x:X,z:Z,y:yuzey(X,Z)}});ZL.forEach((n,i)=>{n.i=i*3;const q=TS[n.i];n.x=q.x;n.z=q.z;n.y=q.y;n.f=0;n.ft=R(.4,1.6)*(i+1);const w=TS[(n.i+1)%TS.length];n.a=n.a0=Math.atan2(w.x-q.x,w.z-q.z);n.u=0;n.c=0});
 // guneslenenler: ayni yassi tasta yan yana. bas, kalca ve ayak altindaki yuzeyden egim
 const uzan=(n,x,z,a,on,ark)=>{const X=gx+x,Z=gz+z,s=Math.sin(a),c=Math.cos(a),y0=yuzey(X,Z),y1=yuzey(X+s*on,Z+c*on),y2=yuzey(X-s*ark,Z-c*ark);n.x=X;n.z=Z;n.a=n.a0=a;n.eg=kis(Math.atan2(y2-y1,on+ark),-.25,.25);n.y=Math.max(y0,(y1*ark+y2*on)/(on+ark)-.01)+.005};if(YT)uzan(YT,YATAK[0]+.10,YATAK[1]-.36,PI/2+.10,.45,.45);if(OT)uzan(OT,YATAK[0]-.12,YATAK[1]+.40,PI*.62,.5,.2);
 for(const n of L){n.k.kok.position.set(n.x,n.y,n.z);n.k.kok.rotation.y=n.a}
 // su damlalari: atan elin onunden hedefe dogru yay cizer
 const damla=(x,y,z,a,g,m,ya=.55)=>{if(!ZR)return;for(let i=0;i<m&&ZR.L.length<215;i++){const b=a+R(-ya,ya),v=R(1.0,2.9)*g,h=R(1.0,2.7)*Math.sqrt(g);ZR.L.push({t:R(-.10,0),s:R(.6,1.1),x:x+R(-.18,.18),y:y+R(0,.08),z:z+R(-.18,.18),vx:Math.sin(b)*v,vy:h,vz:Math.cos(b)*v,r0:.006+.020*Math.pow(Math.random(),2),r1:.010+.018*Math.random(),a:R(.4,.8),k:1,w:.6,yer:GW})}for(let i=0;i<m/5;i++)if(ZR.L.length<215)ZR.L.push({t:0,s:R(.3,.55),x:x+R(-.2,.2),y:y+.05,z:z+R(-.2,.2),vx:Math.sin(a)*g*R(.5,1.3),vy:R(.7,1.6)*g,vz:Math.cos(a)*g*R(.5,1.3),r0:.06,r1:R(.18,.32),a:.22,k:0,w:Math.random(),yer:GW})};
 let pd=99,uk0=99,sT=2,kim=0,gz_=0,dT=0,bT=6;const halk=(x,z,g)=>{if(uk0<32&&!P.suda)dalga(x,z,g)},bagir=(n,s,sn=1.8)=>{if(pd<20&&acik())soyle(n,s,sn,0,1)},su=g=>{const s=ses();if(s&&pd<17&&acik())s.sicra(g*(1-pd/20))};
 // ---------------- su savasi: sirayla su atarlar, obur yuzunu kapatir; arada ikisi birden
 const savas=dt=>{sT-=dt;for(const n of [A,B])if(n.p>=0){const o=n.p;n.p+=dt/.95;if(o<.47&&n.p>=.47){const x=n.x+Math.sin(n.a)*.42,z=n.z+Math.cos(n.a)*.42;damla(x,GW+.02,z,n.a,R(.8,1.1),HF?12:24);halk(x,z,.5);su(.10);const q=n===A?B:A;if(q.p<0)q.kr=1}if(n.p>=1)n.p=-1}
  for(const n of [A,B])n.kr=Math.max(0,(n.kr||0)-dt*.95);if(sT<0&&!(A.el>0||B.el>0)){const n=kim?B:A;if(n.p<0)n.p=0;if(Math.random()<.22){const q=kim?A:B;if(q.p<0)q.p=0}if(Math.random()<.62)kim=1-kim;sT=Math.random()<.18?R(2.4,4):R(.75,1.5);if(Math.random()<.10)bagir(sec([A,B]),sec(['Bes e, bes e!','Min tu şil kirî!','Hahaha!']),1.6)}};
 // ---------------- yuzen: elips cizer, arada durup su ustunde kalir
 const yz={q:0,d:R(8,14),b:0},yuzen=(n,dt)=>{const cx=gx-2.2,cz=gz+5;if((yz.d-=dt)<0){yz.b=yz.b?0:1;yz.d=yz.b?R(3,5.5):R(9,16)}const v=n.el>0||yz.b?0:.85;n.v+=kis(v-n.v,-1.2*dt,1.2*dt);yz.q+=dt*n.v/Math.hypot(1.4*Math.sin(yz.q),.9*Math.cos(yz.q));const x=cx+1.4*Math.cos(yz.q),z=cz+.9*Math.sin(yz.q);if(n.v>.05)n.a+=kis(acf(Math.atan2(x-n.x,z-n.z)-n.a),-3*dt,3*dt);n.x=x;n.z=z;const w=GW-n.olc*n.k.ol.s*(n.v>.25?1.13:1.32);n.y+=(w-n.y)*Math.min(1,dt*2.2);if((dT-=dt)<0&&n.v>.3){dT=1.1;halk(n.x+Math.sin(n.a)*.4,n.z+Math.cos(n.a)*.4,.32);if(uk0<18)damla(n.x-Math.sin(n.a)*.55,GW,n.z-Math.cos(n.a)*.55,n.a+PI,.32,4,1.2)}};
 // ---------------- tastan tasa: yaylan, sicra, kon. yay gercek dusus hizindadir; ayaklar tasin yuzeyine iner
 const zipla=(n,dt)=>{const q=TS[n.i],j=(n.i+1)%TS.length,w=TS[j];n.ft-=dt;
  if(n.f===0){const h=n.el>0?Math.atan2(P.x-n.x,P.z-n.z):Math.atan2(w.x-q.x,w.z-q.z);n.a+=kis(acf(h-n.a),-6*dt,6*dt);n.c=Math.max(0,n.c-dt*4);n.u=0;if(n.ft<0&&!(n.el>0)&&!(n.sl>0)&&Math.abs(acf(h-n.a))<.1){if(ZL.some(o=>o!==n&&(o.i===j||o.f===2&&(o.i+1)%TS.length===j))||Math.hypot(P.x-w.x,P.z-w.z)<.75){n.ft=.4;return}n.f=1;n.ft=.34}}
  else if(n.f===1){n.c=Math.min(1,n.c+dt*4.2);if(n.ft<0){n.f=2;const d=Math.hypot(w.x-q.x,w.z-q.z);n.T=.36+.13*d;n.ft=0;n.st=0;n.vy=(w.y-q.y)/n.T+4.905*n.T;n.x0=q.x;n.z0=q.z;n.y0=q.y}}
  else if(n.f===2){n.st+=dt;const t=Math.min(n.st,n.T),u=t/n.T;n.u=kis(u,.01,.99);n.c=0;n.x=n.x0+(w.x-n.x0)*u;n.z=n.z0+(w.z-n.z0)*u;n.y=n.y0+n.vy*t-4.905*t*t;if(n.st>=n.T){n.x=w.x;n.z=w.z;n.y=w.y;n.i=j;n.f=3;n.ft=.30;n.c=.75;n.u=0;if(Math.random()<.10)bagir(n,sec(['Hop!','Min kir!','Li min binêre!']),1.4)}}
  else{n.c=Math.max(0,n.c-dt*2.6);if(n.ft<0){n.f=0;n.ft=Math.random()<.3?R(1.4,3.2):R(.15,.6)}}};
 const sakla=()=>{if(gz_)return;gz_=1;for(const n of L){n.k.goster(false,-1);n.k.golge(yv,YK,gun,0)}};let bir=0,adT=0;
 return {L,TS,golgede,ust,yuzey,gun(dt,evde){const c=cam.position;uk0=Math.hypot(c.x-gx,c.z-gz-6);if(uk0>95||c.y>GW+60||evde)return sakla();gz_=0;dt=Math.min(dt,.1);bir++;pd=99;for(const n of L){n.t+=dt;n.el=Math.max(0,n.el-dt);n.sl=Math.max(0,n.sl-dt);n.pd=Math.hypot(P.x-n.x,P.z-n.z);if(Math.abs(P.y-n.y)<6)pd=Math.min(pd,n.pd)}
  if(dt>0){savas(dt);if(Y)yuzen(Y,dt);for(const n of ZL)zipla(n,dt)}
  // oyuncu gorunurse biri el sallar, cagirir
  if((bT-=dt)<0){bT=R(11,20);const Q=L.filter(n=>n.pd<16&&n.pd>2&&!(n.el>0)&&(n.is==='o'||n.is==='y'||n.is==='d'&&n.v<.3||n.is==='z'&&n.f===0));if(Q.length&&acik()&&!P.suda){const n=sec(Q);n.sl=2.4;if(n.is==='z')n.ft=2.6;soyle(n,sec(['Were avê!','Were avê, Qawreş!','Were, av pir xweş e!']),2.4,0,1)}}
  L.forEach((n,i)=>{const k=n.k,t=n.t,uk=Math.hypot(c.x-n.x,c.z-n.z),kn=n.el>0;k.goster(uk>.85,uk);n.ka+=dt;if(uk>40&&(bir+i)%3)return;const q=Math.min(n.ka,.2);n.ka=0;let hz=8;
   if(n.is==='s'){n.a+=kis(acf((kn?Math.atan2(P.x-n.x,P.z-n.z):n.a0)-n.a),-4*q,4*q);if(kn&&n.el>1.2){elSalla(k,t);hz=9}else if(n.p>=0){GD.at(k,t,n.p);hz=22}else if(n.kr>.02){GD.kor(k,t,yum(0,.25,n.kr));hz=13}else GD.su(k,t)}
   else if(n.is==='d'){if(kn)n.a+=kis(acf(Math.atan2(P.x-n.x,P.z-n.z)-n.a),-2.5*q,2.5*q);poz.yuz(k,q,n.v);if(n.sl>0||kn&&n.el>1.2){const H=k.H,h=H.slice();elSalla(k,t);const a=[6,7,10,28,30,32,34].map(j=>H[j]);H.set(h);[6,7,10,28,30,32,34].forEach((j,m)=>H[j]=a[m]);k.gulT=.9}}
   else if(n.is==='z'){if(n.f===0&&(n.sl>0||kn&&n.el>1.2))elSalla(k,t);else GD.zip(k,t,n.f===2?n.u:0,n.c);hz=n.f===0?7:20}
   else if(n.is==='y')GD.yat(k,t,n.eg,n.sl>0||kn?1:0);else GD.yaslan(k,t,n.sl>0||kn&&n.el>1?1:0);
   const bk=kn||n.sl>0||n.pd<5&&acik()&&n.is!=='s'&&n.f!==2;const o=n===A?B:n===B?A:null,h=bk?n.bk.set(P.x,P.y+1.55,P.z):o&&!n.kr?n.bk.set(o.x,o.y+1.2*o.olc,o.z):null;k.bakis=h&&n.is!=='y'&&Math.abs(acf(Math.atan2(h.x-n.x,h.z-n.z)-n.a))<1.5?h:null;
   k.kok.position.set(n.x,n.y,n.z);k.kok.rotation.y=n.a;k.uygula(q,hz);
   if(n.is!=='s'&&n.is!=='d'&&n.pd<24&&uk<30){if((n.gt-=q)<0){n.gt=n.f===2?.2:1.5;n.g=golgede(n.x,n.y+.2,n.z)}const yy=n.is==='z'&&n.f===2?n.y0+(TS[(n.i+1)%TS.length].y-n.y0)*n.u:n.y;k.golge(yv.set(n.x,yy+.03,n.z),YK,gun,n.g*.6);n.gk=1}else if(n.gk!==0){n.gk=0;k.golge(yv,YK,gun,0)}});
  if((adT-=dt)<0){adT=.3;let y=null,m=4.5;for(const n of L)if(n.pd<m){m=n.pd;y=n}for(const n of L)if(n.adE){const s=n===y?GOL_AD[n.ad]:'';if(n.adE.textContent!==s){n.adE.textContent=s;n.adE.gen=0}}}}}};
