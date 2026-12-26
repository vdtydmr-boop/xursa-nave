// Koyun dogusu: 25 Aralik notlari (x -108 ve ustu). b-dunya.js cagirir; rastgele sirasina dokunmaz (hepsi hs ile).
import * as T from 'three';
const hs=i=>{const q=Math.sin(i*127.1+4.3)*43758.5453;return q-Math.floor(q)};
// ---------------- ev tabanlari: dar yeni sokak (A noktasindan f yonune), ust sokagin yeni donusu, yikilan yesil ev
const A=[-60.25,-348.93],f=[.1342,-.991],e=[.991,.1342],Y=(t,s)=>[+(A[0]+f[0]*t+e[0]*s).toFixed(2),+(A[1]+f[1]*t+e[1]*s).toFixed(2)],G=1.13;
export const doguEv=(SKY,SKE,KALK)=>{
 SKY[245]=[[-55.23,-348.26],Y(0,G),Y(7.3,G),[-54.26,-355.49]];SKY[483]=[Y(0,-G),[-70.1,-350.26],[-69.06,-357.99],Y(7.73,-G)];
 SKY[540]=[Y(7.3,5.3),Y(7.3,G),Y(12.5,G),Y(12.5,5.3)];SKY[541]=[Y(7.73,-G),Y(7.73,-6.2),Y(11.6,-6.2),Y(11.6,-G)];
 SKE.push([Y(-.6,-.6),Y(-.6,.6),Y(13.4,.6),Y(13.4,-.6)]);
 KALK.add(146);SKE.push(SKY[146]);delete SKY[146];
 // 525 kuzeye alindi: eski sokagin agzini kapatir; 526 yeni sokagin guneyinde
 SKY[525]=[[-107.95,-306.0],[-114.55,-306.3],[-114.45,-311.72],[-107.93,-311.25]];SKY[526]=[[-111.45,-299.6],[-117.7,-301.35],[-118.3,-304.6],[-110.9,-303.3]];
 SKE.push([[-107.2,-310.4],[-105,-310.4],[-105,-303.2],[-110.6,-304.2],[-117.8,-305.5],[-119.4,-308.7],[-121,-309],[-118.4,-310.6],[-115.3,-310.9],[-115.3,-305.6],[-107.2,-305.3]],[[-103.6,-305.8],[-101,-305.8],[-101,-302.6],[-103.6,-302.6]])};
// park yerindeki taslar kalkar (71,-284 notu)
export const parkta=v=>v[0]>50&&v[0]<84&&v[2]>-283.5&&v[2]<-252;
export const ARABA=[[62.5,-273.2,.42,'#e4e2da',0,'47 AC 208'],[66.2,-272.0,.30,'#8c1f1c',1,'47 K 5164'],[70.4,-270.6,3.62,'#5b7f5c',0,'21 AE 933'],[64.4,-263.6,1.92,'#c9b37a',0,'47 DU 417']];
// ayni malzemeli parcalar tek cizim olur
export const topla=(sc,L)=>{const M=new Map(),v=new T.Vector3(),n3=new T.Matrix3();for(const g of L){g.updateMatrixWorld(true);g.traverse(m=>{if(!m.isMesh)return;const a=M.get(m.material)||{p:[],n:[],u:[]};M.set(m.material,a);const q=m.geometry.index?m.geometry.toNonIndexed():m.geometry,P=q.attributes.position,N=q.attributes.normal,U=q.attributes.uv;n3.getNormalMatrix(m.matrixWorld);for(let i=0;i<P.count;i++){v.fromBufferAttribute(P,i).applyMatrix4(m.matrixWorld);a.p.push(v.x,v.y,v.z);v.fromBufferAttribute(N,i).applyMatrix3(n3).normalize();a.n.push(v.x,v.y,v.z);U?a.u.push(U.getX(i),U.getY(i)):a.u.push(0,0)}});sc.remove(g)}
 for(const [m,a] of M){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(a.p,3));g.setAttribute('normal',new T.Float32BufferAttribute(a.n,3));g.setAttribute('uv',new T.Float32BufferAttribute(a.u,2));const q=new T.Mesh(g,m);q.castShadow=q.receiveShadow=true;sc.add(q)}};
// ---------------- Imo'nin yanindaki harabe ev: catisiz, duvar baslari dokuk, tek kucuk kapi. (u,v) avlu olculeri
export const harabe=({KU,EN,S,TC,ahsap,sabit,kanatK,duvT,W,Y0,H})=>{const AC=[.42,.30,.19],h=i=>hs(i+900),SC=TC.map(v=>v*.93);
 // duvar basi yer yer cokmus: kapiya yakin yuksek, koseye dogru alcalir
 const yuk=(u,v)=>{const k=.5+.5*Math.sin(u*1.9+v*.8+.6),q=Math.sin(u*4.7+v*3.1);return Math.max(1.5,Math.min(3.05,1.62+k*1.15+q*.26))};
 let n=0;const dv=(eks,s0,s1,k0,k1,ek=0)=>{const m=Math.max(1,Math.round((s1-s0)/.27)),b=(s1-s0)/m;for(let i=0;i<m;i++){const a=s0+b*i,c=a+b,y=ek||Math.round((yuk(eks==='u'?(a+c)/2:k0,eks==='u'?k0:(a+c)/2)+.16*(h(n)-.5))/.11)*.11;n++;if(eks==='u')KU(S.TAS,a,c,k0,k1,-1.6,y,SC,0);else KU(S.TAS,k0,k1,a,c,-1.6,y,SC,0);if(h(n+40)<.6){const [x,z]=eks==='u'?W((a+c)/2,(k0+k1)/2):W((k0+k1)/2,(a+c)/2);duvT.push([x,Y0+y+.05,z,.13+.09*h(n+60),.08+.05*h(n+70),.12+.06*h(n+80),h(n+90)*6,[1.2,1.1,.94]])}}};
 dv('u',1.535,3.80,-7.9,-7.5);dv('u',4.80,7.13,-7.9,-7.5);dv('v',-7.5,-1.93,1.535,1.90);
 KU(S.TAS,3.80,4.80,-7.9,-7.5,1.84,2.35,SC,0);KU(S.TAS,3.80,4.80,-7.9,-7.5,-1.6,.02,SC,0);KU(ahsap,3.62,4.98,-7.94,-7.46,1.74,1.86,AC,0);for(const q of [[3.78,3.85],[4.75,4.82]])KU(ahsap,...q,-7.94,-7.70,0,1.76,AC,0);
 sabit(4.3,-7.80,'N',.90,1.70,s=>kanatK(2,'#5a4a34',.442,1.70,.77,s<0?200:100,0,0));
 EN(1.535,7.13,-7.9,-7.5,2.6);EN(1.535,1.90,-7.6,-1.93,2.6);
 // iceride ve duvar dibinde dokuntu; kirik iki kiris
 for(let i=0;i<46;i++){const kose=i%3,u=kose===0?2.0+h(i)*1.6:kose===1?5.2+h(i)*1.8:2+h(i)*4.8,v=kose===2?-2.2-h(i+100)*1.2:-7.2+h(i+100)*1.9,[x,z]=W(u,v),s=.14+.24*h(i+200);duvT.push([x,H(x,z)+s*.35+(h(i+300)<.4?.18:0),z,s,s*.62,s*.85,h(i+400)*6,[1.18,1.06,.9].map(c=>c*(.85+.25*h(i+500)))])}
 for(let i=0;i<9;i++){const u=i<5?1.7+h(i+20)*1.6:5.6+h(i+20)*1.3,[x,z]=W(u,-8.05-h(i+30)*.30),s=.07+.12*h(i+50);duvT.push([x,H(x,z)+s*.4,z,s,s*.65,s*.9,h(i)*6,[1.15,1.04,.88]])}
 for(const [a,b,c] of [[2.6,2.72,.55],[5.5,5.62,1.05]])KU(ahsap,a,b,-6.4,-2.0,c,c+.12,[.5,.38,.25],0)};
// ---------------- bahce duvari, saz balyalari, mavi kapi, elektrik diregi, ust sokagin yeni kosesi
export const doguYapi=({sc,H,kutu,blok,engel,kap,avl,duvT,direkL,TC,tK,duv,cubuk,EVB_})=>{const {W,Y0,A0}=avl,S=blok(-40,-345),MC=[1.36,1.32,1.26];
 const KU=(o,u0,u1,v0,v1,y0,y1,col)=>{const [x,z]=W((u0+u1)/2,(v0+v1)/2);kutu(o,x,z,y0,y1,u1-u0,v1-v0,A0,col,o,col);return [x,z]},en=(u0,u1,v0,v1,y0,y1)=>{const [x,z]=W((u0+u1)/2,(v0+v1)/2);engel.push([x,y0,z,u1-u0,v1-v0,A0,'ev',y1])};
 // yesil evin yeri: bahce duvari obur eve kadar uzar; eski mavi kapi kalir
 const V0=-12.85,V1=-12.5,K0=-19.62,K1=-20.78,g=u=>H(...W(u,-12.3)),bas=(a,b)=>g((a+b)/2)+1.5+.06*Math.sin(a*2.3);
 const BL=[];for(const [a,b] of [[-20.98,-25.66],[-18.3,-19.42]]){const n=Math.max(1,Math.round((a-b)/2.4)),d=(a-b)/n;for(let i=0;i<n;i++){const u1=a-d*i,u0=u1-d,y=bas(u0,u1);KU(S.MOL,u0,u1,V0,V1,g((u0+u1)/2)-.9,y,MC);en(u0,u1,V0,V1,y-4,y+1.2);BL.push([u0,u1,y])}}
 const yk=Math.max(g(K0),g(K1),g((K0+K1)/2))+.02;for(const u of [K0+.1,K1-.1]){KU(S.MOL,u-.13,u+.13,V0-.04,V1+.04,yk-1,yk+2.16,MC)}KU(S.MOL,K1-.24,K0+.24,V0-.04,V1+.04,yk+2.08,yk+2.34,MC);KU(S.MOL,K1,K0,V0,V1,yk-1,yk,MC);en(K1-.24,K0+.24,V0,V1,yk-2,yk+2.4);
 {const [x,z]=W((K0+K1)/2,V1-.06);kap.push([x,yk+1.04,z,Math.atan2(W(0,1)[0]-W(0,0)[0],W(0,1)[1]-W(0,0)[1]),1.10,2.06,{bt:1,c:[1.3,1.25,1.15],tip:1,duz:1,renk:EVB_||[.045,.17,.33]}])}
 // eski duvarin ustu (veri u -18.36 .. 2.2; ayni parca boylari)
 for(let u=-32.4;u<4;u+=4.68)if(u>-19&&u<2.2){const u1=Math.min(u+4.7,2.2),y=H(...W(u+2.3,-12.9))+1.5;BL.push([u,u1,y]);en(u,u1,V0,V1,y-.1,y+1.2)}
 // kuru sap demetleri: dibi sikica bagli, ustu acik; hepsi tek cizim
 {const p=[],n=[],c=[],q=(P,N,k)=>{for(const i of [0,1,2,0,2,3]){p.push(...P[i]);n.push(...N[i]);c.push(...k[i])}},R=[[.13,0],[.105,.34],[.135,.66],[.20,1.02],[.17,1.24]],M=11;
  for(let j=0;j<R.length-1;j++)for(let i=0;i<M;i++){const w=k=>k/M*Math.PI*2,r=(b,k)=>R[b][0]*(1+.16*Math.sin(k*2.4+b)),P=[[j,i],[j,i+1],[j+1,i+1],[j+1,i]],col=(b,k)=>{const a=(.72+.42*hs((k%M)*7+3))*(b?1:.7)*(b===1?.62:1);return [a,a*.86,a*.60]};q(P.map(([b,k])=>[Math.cos(w(k))*r(b,k%M),R[b][1],Math.sin(w(k))*r(b,k%M)]).reverse(),P.map(([,k])=>[Math.cos(w(k)),.12,Math.sin(w(k))]).reverse(),P.map(([b,k])=>col(b,k%M)).reverse())}
  // tepeden ve yandan tasan saplar
  for(let i=0;i<34;i++){const a=hs(i+11)*6.283,r=.03+.13*hs(i+21),x=Math.cos(a)*r,z=Math.sin(a)*r,h=.22+.34*hs(i+31),d=.35+.5*hs(i+41),y=1.0+.14*hs(i+51),X=x+Math.cos(a)*h*d,Z=z+Math.sin(a)*h*d,w=.011+.010*hs(i+61),t=a+1.57+hs(i+71),cx=Math.cos(t)*w,cz=Math.sin(t)*w,k=.8+.45*hs(i+81),K=[k,k*.87,k*.62];for(const s of [1,-1]){const P=[[x-cx,y,z-cz],[x+cx,y,z+cz],[X+cx*.3,y+h,Z+cz*.3],[X-cx*.3,y+h,Z-cz*.3]],N=[[s*-Math.sin(t),.5,s*Math.cos(t)],0,0,0].map((_,i,A_)=>A_[0]);q(s>0?P:P.reverse(),N,[K,K,K,K])}}
  // bag: ip
  for(let i=0;i<M;i++){const a=i/M*6.283,b=(i+1)/M*6.283,r=.125,P=[[a,.33],[b,.33],[b,.37],[a,.37]].map(([w,y])=>[Math.cos(w)*r,y,Math.sin(w)*r]).reverse(),N=[a,b,b,a].map(w=>[Math.cos(w),0,Math.sin(w)]).reverse(),k=[.42,.30,.17];q(P,N,[k,k,k,k])}
  const G_=new T.BufferGeometry();G_.setAttribute('position',new T.Float32BufferAttribute(p,3));G_.setAttribute('normal',new T.Float32BufferAttribute(n,3));G_.setAttribute('color',new T.Float32BufferAttribute(c,3));const uv=[];for(let i=0;i<p.length/3;i++)uv.push(p[i*3+1]*.14,Math.atan2(p[i*3+2],p[i*3])*.16);G_.setAttribute('uv',new T.Float32BufferAttribute(uv,2));
  const D=[];for(const [u0,u1,y] of BL){const m=Math.max(1,Math.round((u1-u0)/.235));for(let i=0;i<m;i++){const k=D.length;D.push([u0+(u1-u0)*(i+.5)/m,y,k])}}
  const mt=new T.MeshLambertMaterial({color:new T.Color(2.9,3.9,5.8),vertexColors:true,map:avl.tex.TVN}),I=new T.InstancedMesh(G_,mt,D.length),o=new T.Object3D(),C=new T.Color();D.forEach(([u,y,k],i)=>{const [x,z]=W(u+.05*(hs(k)-.5),-12.675+.07*(hs(k+5)-.5));o.position.set(x,y-.03,z);o.rotation.set((hs(k+7)-.5)*.20,hs(k+9)*6.283,(hs(k+13)-.5)*.20);const s=.90+.20*hs(k+17);o.scale.set(1.1,s,1.1);o.updateMatrix();I.setMatrixAt(i,o.matrix);const q=.82+.34*hs(k+19);I.setColorAt(i,C.setRGB(q,q*(.95+.07*hs(k+23)),q*(.86+.16*hs(k+29))))});I.castShadow=I.receiveShadow=true;I.computeBoundingSphere();sc.add(I)}
 // elektrik diregi: agac direk, uc fincan, en yakin direge ve iki eve tel
 {const [x,z]=W(-18.95,-12.05),y=H(x,z),P=[];const ge=[],ek=(g,c)=>{const m=new T.Mesh(g,new T.MeshLambertMaterial({color:c,map:c==='#d9d4c8'?null:tK}));m.castShadow=true;ge.push(m)};
  ek(new T.CylinderGeometry(.09,.15,8.6,8).translate(x,y+3.9,z),'#6f5a44');ek(new T.BoxGeometry(1.7,.10,.10).rotateY(-A0).translate(x,y+7.75,z),'#6f5a44');
  const ux=Math.cos(A0),uz=Math.sin(A0),U=[-.75,0,.75].map(o=>[x+ux*o,y+7.9,z+uz*o]);for(const q of U)ek(new T.CylinderGeometry(.05,.06,.18,6).translate(...q),'#d9d4c8');const mm=new Map();for(const m of ge){const k=m.material.color.getHex();mm.has(k)?m.material=mm.get(k):mm.set(k,m.material);const g=new T.Group();g.add(m);m.g=g}topla(sc,ge.map(m=>m.g));
  const tel=(a,b,s)=>{for(let t=0;t<12;t++)for(const q of [t/12,(t+1)/12])P.push(a[0]+(b[0]-a[0])*q,a[1]+(b[1]-a[1])*q-4*s*q*(1-q),a[2]+(b[2]-a[2])*q)};
  let en_=null,m=1e9;for(const v of direkL){const d=Math.hypot(v[0]-x,v[2]-z);if(d<m){m=d;en_=v}}if(en_&&m<80)for(const [i,o] of [-.75,0,.75].entries())tel(U[i],[en_[0]+Math.cos(en_[3])*o,en_[1]+8,en_[2]-Math.sin(en_[3])*o],.02*m);
  for(const [i,q] of [[0,W(-24.4,-7.9)],[2,W(-9.5,-7.9)]])tel(U[i],[q[0],H(...W(-15,-8.6))+4.0,q[1]],.35);
  const g_=new T.BufferGeometry();g_.setAttribute('position',new T.Float32BufferAttribute(P,3));sc.add(new T.LineSegments(g_,new T.LineBasicMaterial({color:'#2a2826'})));engel.push([x,y-1,z,.32,.32,0,'ev',y+7])}};
// ---------------- pencere ve kapi listelerinden notlardaki yerler cikar, dar sokagin karsilikli kapilari girer
export const doguSuz=({pcs,kem,kap,PB,avl,H})=>{const yok=(L,k)=>{for(let i=L.length-1;i>=0;i--){const v=L[i],[u,w]=avl.yerel(v[0],v[2]),d=[Math.sin(v[3]),Math.cos(v[3])];if(k(v,u,w,d,(v[6]||{}).id))L.splice(i,1)}},on=(w,a)=>Math.abs(w-a)<.35;
 const yan=(v,s)=>{const q=(v[0]-A[0])*e[0]+(v[2]-A[1])*e[1],t=(v[0]-A[0])*f[0]+(v[2]-A[1])*f[1];return Math.abs(Math.abs(q)-G)<.3&&t>-.2&&t<13};
 for(const L of [pcs,kem,kap,PB])yok(L,(v,u,w,d,id)=>
  on(w,-7.9)&&u>-17.2&&u<-2 // bitisik uc evin ucuncusu: duz duvar
  ||on(w,-7.9)&&u>1.3&&u<7.3 // harabe
  ||on(u,18.6)&&w>-8&&w<11||on(w,-7.9)&&u>18.4&&u<24.6||on(u,35.75)&&w>10 // Imo'nin karsisindaki ev ve ara sokagin ucu
  ||yan(v)||L===kap&&[245,483,540,541].includes(id)
  ||id===115&&v[0]<-12&&v[2]<-341&&v[2]>-346&&v[0]>-19.2); // sokagin girisindeki kapi kalir
 const RK=['#4f6f63','#7a3d2c','#3f6076','#6d5a3c'],c=new T.Color();for(const [i,[t,s]] of [[3.6,1],[3.6,-1],[9.9,1],[9.75,-1]].entries()){const [x,z]=Y(t,s*(G-.03)),y=Math.max(...[-.6,0,.6].map(q=>H(...Y(t+q,s*(G-.3)))))+.03;kap.push([x,y+1.02,z,Math.atan2(-s*e[0],-s*e[1]),1.12,2.04,{bt:0,c:[1.3,1.18,1.02],id:540+i,tip:0,renk:c.set(RK[i]).toArray().map(v=>v*1.15)}])}
 for(const [t,s] of [[5.9,1],[1.5,-1],[11.6,1]]){const [x,z]=Y(t,s*(G-.03));pcs.push([x,H(...Y(t,0))+2.0,z,Math.atan2(-s*e[0],-s*e[1]),.6,.85,{bt:0,c:[1.3,1.18,1.02]}])}};

// kucuk oda duvarinda yan yana iki briket deligi (15x15 cm, ici bos). u: duvar yuzu, renk gecisi kutu() ile ayni
export const briketDeligi=({o,W,Y0,D,WC,u,v0,v1,ust})=>{const D_=[[.55,.70],[.80,.95]],h0=1.42,h1=1.57,dr=.16,k=h=>.8+.2*Math.min(1,h/(ust/2)),q=(P,n,c)=>{for(const i of [0,1,2,0,2,3]){const [a,b,h]=P[i],[x,z]=W(a,b);o.p.push(x,Y0+h,z);o.n.push(...n);o.u.push((b+a)/4,h/4);o.c.push(...WC.map(w=>w*(c===undefined?k(h):c)))}};
 const yuz=(a,b,c,d)=>{for(const [e,g] of c<ust/2&&d>ust/2?[[c,ust/2],[ust/2,d]]:[[c,d]])q([[u,a,e],[u,b,e],[u,b,g],[u,a,g]],[D[0],0,D[1]])};
 yuz(v0,v1,0,h0);yuz(v0,v1,h1,ust);let s=v0;for(const [a,b] of D_){yuz(s,a,h0,h1);s=b;const U=u+dr,[x0,z0]=W(0,0),[x1,z1]=W(0,1),n=[x1-x0,0,z1-z0];
  q([[U,a,h0],[U,b,h0],[U,b,h1],[U,a,h1]],[D[0],0,D[1]],.16);q([[u,a,h0],[U,a,h0],[U,a,h1],[u,a,h1]],n,.38);q([[u,b,h0],[U,b,h0],[U,b,h1],[u,b,h1]],n.map(v=>-v),.34);q([[u,a,h0],[u,b,h0],[U,b,h0],[U,a,h0]],[0,1,0],.42);q([[u,a,h1],[u,b,h1],[U,b,h1],[U,a,h1]],[0,-1,0],.22)}
 yuz(s,v1,h0,h1)};
