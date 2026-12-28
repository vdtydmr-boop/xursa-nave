// Ev: dinlenmek, giysi degistirmek ve eve alinan seyler (su hortumu, avlu lambalari, soba, kopek kulubesi, incir agaci).
// Hepsi yuklemede sahnededir ve gizli durur; dukkandan alininca gorunur. Kayit ILR 'ev'
import * as T from 'three';
import {ortak,yaprakM,tacG,govdeG,govdeM} from 'grafik';
const kis=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2,hs=(i,j=0)=>{const q=Math.sin(i*127.1+j*311.7)*43758.5453;return q-Math.floor(q)};
// avlu lambasinin isigi: zaman.js en yakin lambayi yakar. Alinmadikca yerin altinda durur
export const CIRA={x:0,y:-900,z:0,g:6};
const LULE=1,LAMBA=2,SOBE=4,MALIK=8,HEJIR=16,INCIR=480,HEDIYE=600;
export const malKur=({sc,H,AV,TX,P,ILR,PARA,KRK,KUC,CAN,ISL,ZV,serbest,evde,koy,uzan,engel,soyle,uyari,ses,yaz})=>{
 const W=(u,v)=>AV.W(u,v),A0=AV.A0,Y0=AV.Y0,su=()=>Date.now()/1000,lam=o=>new T.MeshLambertMaterial(o),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),q1=new T.Quaternion(),m1=new T.Matrix4(),YE=new T.Vector3(0,1,0),C=new T.Color();
 // kayit: [alinanlar, incirin toplandigi an, incir sayisi, kopegin son hediyesi, dinlenmis olma suresinin sonu]
 let D=[0,0,0,0,0],son='';const kay=()=>{D=D.map(v=>Math.round(v));son=JSON.stringify(D);ILR.koy('ev',D)},var_=b=>!!(D[0]&b);
 const G={},grup=b=>{const g=new T.Group();g.visible=false;sc.add(g);return G[b]=g},ek=(g,geo,m,x=0,y=0,z=0,ry=0)=>{const e=new T.Mesh(geo,m);e.position.set(x,y,z);e.rotation.y=ry;e.castShadow=e.receiveShadow=true;g.add(e);return e};
 const EN=[],kutu=(b,u,v,g,d,h)=>{const [x,z]=W(u,v),y=b===SOBE?Y0:H(x,z),e=[x,y,z,g,d,Math.atan2(UZ,UX),'ev',-1e9];engel.push(e);EN.push([b,e,y+h])};
 const goster=()=>{for(const b in G)G[b].visible=var_(+b);/* alinmayan esya yol kesmez */for(const [b,e,y] of EN)e[7]=var_(b)?y:-1e9;const [x,z]=W(1.5,5.4);CIRA.x=x;CIRA.z=z;CIRA.y=var_(LAMBA)?H(x,z)+2.1:-900},oku=()=>{const v=ILR.al('ev'),j=JSON.stringify(v);if(j===son)return;son=j;D=[0,0,0,0,0];if(v)for(let i=0;i<5;i++)D[i]=v[i]||0;goster();ILR.kat=1;yaz()};
 const ahsap=TX['d_ahsap.jpg']||TX['kaya.jpg'],bin=W(1,0),b0=W(0,0),UX=bin[0]-b0[0],UZ=bin[1]-b0[1];
 // ---------------- hortum: pompadan bahceye, tirhlarin ustunden
 {const g=grup(LULE),m=lam({color:'#23282b'}),tup=(L,r)=>{const P_=[];for(let i=1;i<L.length;i++){const [a,b]=[L[i-1],L[i]],n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/.45));for(let k=i>1?1:0;k<=n;k++){const u=a[0]+(b[0]-a[0])*k/n,v=a[1]+(b[1]-a[1])*k/n,[x,z]=W(u+.03*Math.sin(v*5),v+.04*Math.sin(u*3));P_.push(new T.Vector3(x,Math.max(H(x,z),0)+(a[2]||b[2]?.115:.03),z))}}ek(g,new T.TubeGeometry(new T.CatmullRomCurve3(P_),P_.length*2,r,5),m)};
  tup([[-2.7,10.3],[-3.3,9.3],[-4.9,9.2],[-5.3,9.9],[-5.3,12.35],[-11.1,12.35]],.017);for(const u of [-6.75,-9.75])for(const s of [-1,1])for(const d of [.55,1.55])tup([[u,12.35],[u-1.1,12.35+s*d,1],[u+1.1,12.35+s*d,1]],.011)}
 // ---------------- lambalar: bahce duvarindan asma direklerine, oradan evin duvarina
 const ampul=[];let aM=null,hM=null;{const g=grup(LAMBA),L=[[-4.0,4.9,2.2],[-1.81,6.2,2.62],[1.49,6.2,2.62],[4.79,6.2,2.62],[8.3,2.36,2.75]],m=lam({color:'#1d1b18'}),P_=[];for(let i=1;i<L.length;i++){const [a,b]=[L[i-1],L[i]],n=Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/.62);for(let k=i>1?1:0;k<=n;k++){const t=k/n,[x,z]=W(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t),y=Y0+a[2]+(b[2]-a[2])*t-.34*4*t*(1-t);P_.push(new T.Vector3(x,y,z));if(k&&k<n)ampul.push([x,y-.06,z])}}
  ek(g,new T.TubeGeometry(new T.CatmullRomCurve3(P_),P_.length*4,.008,4),m);aM=new T.MeshBasicMaterial({color:'#cfc8b4'});const im=new T.InstancedMesh(new T.SphereGeometry(.036,8,6).scale(1,1.25,1),aM,ampul.length),du=new T.InstancedMesh(new T.CylinderGeometry(.016,.020,.05,7),m,ampul.length);ampul.forEach(([x,y,z],i)=>{im.setMatrixAt(i,m1.makeTranslation(x,y,z));du.setMatrixAt(i,m1.makeTranslation(x,y+.055,z))});im.frustumCulled=du.frustumCulled=false;g.add(im,du);
  // yerdeki isik: zayif telefonda da avlu aydinlik gorunur
  const cv=document.createElement('canvas');cv.width=cv.height=64;const x2=cv.getContext('2d'),gr=x2.createRadialGradient(32,32,1,32,32,31);gr.addColorStop(0,'#fff');gr.addColorStop(.35,'#777');gr.addColorStop(1,'#000');x2.fillStyle=gr;x2.fillRect(0,0,64,64);
  hM=new T.MeshBasicMaterial({map:new T.CanvasTexture(cv),color:'#000',blending:T.AdditiveBlending,transparent:true,depthWrite:false,fog:false,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-8});const HL=ampul.filter((_,i)=>i%3===1),hl=new T.InstancedMesh(new T.PlaneGeometry(4.6,4.6).rotateX(-Math.PI/2),hM,HL.length);HL.forEach(([x,,z],i)=>hl.setMatrixAt(i,m1.makeTranslation(x,Math.max(H(x,z),H(x+1,z),H(x-1,z),H(x,z+1),H(x,z-1))+.02,z)));hl.frustumCulled=false;hl.renderOrder=3;g.add(hl)}
 // ---------------- soba: holun arka duvarinda, borusu tavana cikar
 let kor=null;{const g=grup(SOBE),[x,z]=W(8.95,-1.22),m=lam({color:'#4a4642'}),k=lam({color:'#2c2a28'}),on=-A0+Math.PI;g.position.set(x,Y0,z);g.rotation.y=Math.atan2(W(0,1)[0]-b0[0],W(0,1)[1]-b0[1]);
  ek(g,new T.CylinderGeometry(.20,.22,.50,18),m,0,.40);ek(g,new T.CylinderGeometry(.235,.235,.03,18),k,0,.665);ek(g,new T.CylinderGeometry(.24,.24,.03,18),k,0,.14);for(let i=0;i<3;i++){const a=i/3*TAU+.5;ek(g,new T.CylinderGeometry(.014,.010,.14,6),k,Math.sin(a)*.18,.07,Math.cos(a)*.18)}
  ek(g,new T.CylinderGeometry(.052,.052,2.38,12),m,0,1.86,-.06);ek(g,new T.CylinderGeometry(.066,.066,.03,12),k,0,1.5,-.06);ek(g,new T.BoxGeometry(.19,.17,.03),k,0,.42,.205);kor=new T.MeshBasicMaterial({color:'#ff7a2a'});ek(g,new T.BoxGeometry(.13,.05,.012),kor,0,.40,.222).castShadow=false;
  // caydanlik
  const c=lam({color:'#9fb0b8'});ek(g,new T.SphereGeometry(.085,14,10).scale(1,.85,1),c,.05,.745,.03);ek(g,new T.CylinderGeometry(.010,.018,.10,7).rotateZ(-.9),c,.145,.765,.03);ek(g,new T.SphereGeometry(.016,8,6),k,.05,.825,.03)}
 // ---------------- kopek kulubesi: kapinin solundaki kosede, avluya bakar
 const KL=[-3.38,3.45];{const g=grup(MALIK),[x,z]=W(...KL),m=lam({map:ahsap,color:'#c79a6c'}),d=lam({map:ahsap,color:'#8e4a34'}),k=lam({color:'#120d09'});g.position.set(x,H(x,z),z);g.rotation.y=Math.atan2(UX,UZ);
  ek(g,new T.BoxGeometry(.82,.60,.95),m,0,.34);{const s=new T.Shape();s.moveTo(-.41,0);s.lineTo(.41,0);s.lineTo(0,.34);const e=new T.ExtrudeGeometry(s,{depth:.95,bevelEnabled:false});ek(g,e,m,0,.64,-.475)}for(const s of [-1,1]){const e=ek(g,new T.BoxGeometry(.62,.035,1.12),d,s*.245,.845,.02);e.rotation.z=-s*.69}
  {const s=new T.Shape();s.moveTo(-.19,0);s.lineTo(.19,0);s.lineTo(.19,.26);s.absarc(0,.26,.19,0,Math.PI);const e=ek(g,new T.ShapeGeometry(s,10),k,0,.07,.4765);e.castShadow=false}ek(g,new T.CylinderGeometry(.13,.10,.07,14),lam({color:'#8b9aa0'}),.62,.05,.55)}
 // ---------------- incir agaci: bostanin dip kosesinde
 const AG=[-5.55,15.35],incir=[];let iM=null;{const g=grup(HEJIR),[x,z]=W(...AG),s=.62,gv=ek(g,govdeG(7),govdeM(),x,H(x,z)-.1,z,.6);gv.scale.setScalar(s);const tc=ek(g,tacG(window.HAFIF>1?70:120,1.05,1.5,8,33),yaprakM(TX['yaprak.webp'],.42,.05,0,true,TX['yaprak_n.webp']),x,H(x,z)+2.35,z);tc.scale.set(.9,.82,.9);
  iM=new T.InstancedMesh(new T.SphereGeometry(.038,8,7).scale(1,1.15,1),lam({color:'#4a2a4a'}),12);for(let i=0;i<12;i++){const a=i*2.4,r=.75+.55*hs(i);incir.push([x+Math.sin(a)*r,H(x,z)+1.65+.75*hs(i,3),z+Math.cos(a)*r])}iM.frustumCulled=false;g.add(iM)}
 kutu(MALIK,...KL,.95,.82,.95);kutu(SOBE,8.95,-1.22,.42,.42,1.2);kutu(HEJIR,...AG,.26,.26,3);
 const olgun=()=>var_(HEJIR)?Math.floor(kis((su()-D[1])/INCIR,0,1)*12):0;let sonI=-1;const incirCiz=()=>{const n=olgun();if(n===sonI)return;sonI=n;incir.forEach(([x,y,z],i)=>iM.setMatrixAt(i,i<n?m1.makeTranslation(x,y,z):m1.makeScale(0,0,0)));iM.instanceMatrix.needsUpdate=true};
 for(const b in G)G[b].traverse(e=>{e.updateMatrix()});
 // ---------------- dukkandaki ev raflari
 const mal=(b,ad,not,f,sart)=>PARA.raf({tur:'Ji bo malê',ad,not,fiyat:f,uygun:()=>var_(b)?1:sart&&!sart()?2:'',al(){D[0]|=b;if(b===HEJIR)D[1]=su()-INCIR*.5;if(b===MALIK)D[3]=su()-HEDIYE;kay();goster();yaz();uyari(ad+' li malê ye');ILR.ver(10)}});
 mal(LAMBA,'Lampeyên hewşê','Bi şev hewş ronî dibe',160);mal(MALIK,'Mala kûçik',()=>KUC.boy?'Kûçik carinan diyariyekê tîne':'Pêşî divê kûçikê te hebe',220,()=>KUC.boy>0);mal(HEJIR,'Dara hejîrê','Her heşt deqeyan hejîr digihîjin',280);mal(SOBE,'Sobeya germ','Bêhnvedan du caran xurttir dibe',320);mal(LULE,'Lûleya avê','Bostan bi xwe tê avdan',500);
 PARA.sat({ad:'Hejîr',fiyat:3,adet:()=>D[2],sat(){D[2]=0;kay()}});
 // ---------------- isler
 const uz=(u,v)=>{const [x,z]=W(u,v);return Math.hypot(P.x-x,P.z-z)},ic=()=>P.y<Y0+1&&P.y>Y0-.6;
 // dinlenince can dolar, bir sure deneyim daha cok gelir
 const dinlen=()=>{const s=var_(SOBE);D[4]=su()+(s?1200:600);ILR.kat=s?1.5:1.25;kay();CAN.dol()};
 ISL.push(()=>{if(!serbest()||P.tasi)return null;
  if(ic()&&evde()){if(uz(6.15,1.45)<1.25)return {t:'is',y:'Cilan biguhere',/* oda dar: ayna yerine avluda bakilir */f(){const [x,z,a]=[P.x,P.z,P.yon];koy(...W(6.4,4.6),Math.atan2(W(0,1)[0]-b0[0],W(0,1)[1]-b0[1]));KRK.ac('dolap',()=>koy(x,z,a))}};
   if(uz(2.9,1.25)<1.5&&D[4]<su())return {t:'is',y:'Hinekî bêhna xwe vede',f(){uzan(1)}}}
  if(var_(HEJIR)&&uz(...AG)<1.9&&olgun()>5)return {t:'is',y:`Hejîran biçine <small>(${olgun()})</small>`,f(){const n=olgun(),[x,z]=W(...AG);P.topla=.8;P.hy=Math.atan2(x-P.x,z-P.z);const s=ses();s&&s.adim('yaprak');D[2]+=n;D[1]=su();kay();sonI=-1;ILR.calis('cift',3);uyari(`${n} hejîr`)}};
  if(var_(MALIK)&&uz(...KL)<1.7&&KUC.boy&&su()-D[3]>HEDIYE)return {t:'is',y:'Kûçik tiştek aniye!',f(){P.topla=.7;const [x,z]=W(...KL);P.hy=Math.atan2(x-P.x,z-P.z);D[3]=su();kay();const n=6+Math.floor(Math.random()*13);PARA.ver(n);soyle(P,['Kûçikê jîr! Te ev ji ku anî?','Aferîn ji te re!','Dîsa te tiştek dît, ha?'][n%3],2.6,.3);KUC.havla&&KUC.havla(.7)}};
  return null});
 ILR.dinle(oku);let bt=0;const bn=[];
 return {var:var_,LULE,LAMBA,SOBE,MALIK,HEJIR,dinlen,goster,get D(){return D},kay,
  gun(dt){const g=kis(ortak.pc.value.x,0,1);if(G[LAMBA].visible)aM.color.setRGB(.50*(1-g)+1.55*g,.48*(1-g)+1.05*g,.40*(1-g)+.50*g),hM.color.setRGB(.30*g,.17*g,.065*g);if(G[SOBE].visible){const t=performance.now()*.004;kor.color.setRGB(1.1+.18*Math.sin(t)*Math.sin(t*2.3),.38+.08*Math.sin(t*1.7),.10)}
   if((bt-=dt)>0)return;bt=1;if(var_(HEJIR))incirCiz();const k=D[4]>su()?var_(SOBE)?1.5:1.25:1;if(k!==ILR.kat){ILR.kat=k;if(k===1)uyari('Tu westiyayî: hinekî bêhna xwe vede')}
   // kopek evdeyken kulubesinin onunde yatar
   if(var_(MALIK)&&KUC.boy){const [u,v]=AV.yerel(P.x,P.z),i=u>-4.3&&u<15.6&&v>-7&&v<13.8;if(i&&!KUC.hedef){const [x,z]=W(KL[0]+1.15,KL[1]+.35);bn[0]=x;bn[1]=z;bn[2]=.5;KUC.hedef=bn}else if(!i&&KUC.hedef===bn)KUC.hedef=null}}}};
