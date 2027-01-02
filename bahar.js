// Titunun kis sonu ve bahar isleri (zevi.js kullanir): ahirin gubresi kurekle esege atilir, tarlada kume kume birakilip serpilir;
// toprak capayla acilir, fideler tek tek elle dikilir, aralarindaki ot capayla alinir. Her vurus oyuncunundur; bir kac vurustan sonra kalani kendiliginden biter
import * as T from 'three';
import {tutunG} from 'grafik';
import {poz} from 'kisi';
import {kavra,birak} from './sis.js';
const TAU=Math.PI*2,kis=(v,a,b)=>v<a?a:v>b?b:v,yum=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)},hs=(i,j=0)=>{const q=Math.sin(i*127.1+j*311.7)*43758.5453;return q-Math.floor(q)};
// YUK: esek kac kurek alir, PAY: bir parcaya giden kurek, KUM: parcadaki gubre kumesi
export const YUK=6,PAY=2,KUM=3;
export const AD2={zb:'Zibilê belav bike',kol:'Erdê bi tevrê bikole',ek:'Şitilan biçîne',ot:'Giyayê nav şitlan paqij bike'};
const TUS={zb:'Zibilê biweşîne',kol:'Bikole',ek:'Şitilekê biçîne',ot:'Giyê rake'},SAY={zb:KUM*2,kol:6,ek:6,ot:6},SN={zb:1.35,kol:1.05,ek:1.45,ot:.95,yuk:1.5},VUR={zb:.60,kol:.46,ek:.62,ot:.46,yuk:.66};
// ot tutami: dipten acilan ince, ucu egik yapraklar
export const otG=n=>{const p=[],c=[];for(let i=0;i<n;i++){const a=i*2.39996+hs(i,1),L=.45+.55*hs(i,2),y=.10+.55*hs(i,3),w=.020+.022*hs(i,4),x=Math.cos(a),z=Math.sin(a),K=[[.03,0,w],[.10+y*.35*L,.62*L,w*.8],[.10+y*L,(.95-.25*y)*L,0]].map(([r,h,g])=>[[x*r-z*g,h,z*r+x*g],[x*r+z*g,h,z*r-x*g]]);
 for(let k=0;k<2;k++){const [A,B]=K[k],[D,E]=K[k+1];const U=k?[[A,.95],[B,.95],[D,1.35]]:[[A,.5],[B,.5],[E,.95],[A,.5],[E,.95],[D,.95]];/* iki yuz ayri: arka yuz kararmasin */for(const [v,t] of [...U,...[...U].reverse()]){p.push(...v);const s=t*(.8+.4*hs(i,6));c.push(s,s,s)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('normal',new T.Float32BufferAttribute(p.map((_,i)=>i%3===1?.92:.25*Math.sin(i)),3));return g};
// yer: fide yerleri, otYer: ot kumeleri, YT: parca olculeri, W: tarla->dunya, YR: suren isler, yigin: evdeki gubre yigini [x,y,z]
export const baharKur=({sc,H,P,O,AZ,yM,yer,otYer,YT,W,yT,YR,yigin,esekKok,esek,is,bitti,kir,yanas,kucuk,yuk,yukle,evre,ses,calis,yaz,uyari})=>{
 const V=(x,y,z)=>new T.Vector3(x,y,z),bos=new T.Matrix4().makeScale(0,0,0),m1=new T.Matrix4(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),v1=V(),v3=V(),YE=V(0,1,0),C=new T.Color(),TN=yer.length,lam=o=>new T.MeshLambertMaterial(o);
 const kume=(g,m,n,gol=!AZ)=>{const e=new T.InstancedMesh(g,m,n);for(let i=0;i<n;i++){e.setMatrixAt(i,bos);e.setColorAt(i,C.set('#ffffff'))}e.castShadow=gol;e.receiveShadow=true;e.frustumCulled=false;sc.add(e);return e};
 const kaba=(g,boya,z)=>{const p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),q=p.getZ(i);z(p,i,x,y,q);const k=.68+.64*hs(Math.round(x*190)+Math.round(y*170)*7,Math.round(q*190));c.push(boya[0]*k,boya[1]*k,boya[2]*k)}g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g},tM=lam({vertexColors:true});
 // ---------------- capalanan toprak: sira boyunca kabarik, nemli, kesekli sirt
 const aS=(()=>{const [x0,z0]=W(0,0),[x1,z1]=W(1,0);return Math.atan2(-(z1-z0),x1-x0)})();
 const sG=kaba(new T.PlaneGeometry(1.50,.72,AZ?9:20,AZ?5:10).rotateX(-Math.PI/2),[.098,.054,.027],(p,i,x,y,z)=>{const u=Math.abs(z)/.36,w=Math.abs(x)/.75;/* iri kesekler */p.setY(i,(.085*Math.pow(Math.max(0,1-u*u),.7)+(.055*hs(i,61)+.022*Math.sin(x*29+z*17))*(1-u*u))*(1-Math.pow(w,8))-.02)});
 const SR=yer.map((L,b)=>{const m=kume(sG,tM,L.length,false);L.forEach(([x,y,z],i)=>{const g=W(.4,0),o=W(0,0),dx=g[0]-o[0],dz=g[1]-o[1],eg=Math.atan2(H(x+dx,z+dz)-H(x-dx,z-dz),.8);m.userData[i]=new T.Matrix4().compose(V(x,y+.045,z),new T.Quaternion().setFromEuler(new T.Euler(0,aS+(hs(i,b)-.5)*.10,eg,'YXZ')),V(1,.85+.4*hs(i,b+3),.95+.2*hs(i,b+5)));m.setColorAt(i,C.setScalar(.85+.3*hs(i,b+7)))});m.instanceColor.needsUpdate=true;const c=W(YT[b][0],YT[b][1]);m.boundingSphere=new T.Sphere(V(c[0],H(...c),c[1]),9);m.frustumCulled=true;m.count=0;return m});
 // ---------------- gubre: evde yigin, esekte iki sele, tarlada kumeler ve serpilmis topaklar
 const GB=[.118,.073,.036],yG=(r,h)=>kaba(new T.SphereGeometry(r,AZ?18:40,AZ?8:18,0,TAU,0,Math.PI/2),GB,(p,i,x,y,z)=>{const k=1+.10*Math.sin(x*6/r+z*4/r)+.05*Math.sin(z*11/r+y*9/r)+.05*hs(i%(AZ?19:41)*3,i);p.setXYZ(i,x*k,y*h/r*(.9+.2*Math.sin(x*6/r)*Math.cos(z*7/r)),z*k)}),saman=(n,r,h)=>{const e=new T.InstancedMesh(new T.BoxGeometry(.13,.004,.006),lam({color:'#b99a58'}),n);for(let i=0;i<n;i++){const u=Math.sqrt(hs(i,51))*r,a=hs(i,52)*TAU;e.setMatrixAt(i,m1.compose(V(Math.cos(a)*u,h*Math.sqrt(Math.max(0,1-u*u/r/r))*.98+.015,Math.sin(a)*u),q1.setFromEuler(e1.set((hs(i,53)-.5)*1.2,hs(i,54)*TAU,(hs(i,55)-.5)*1.2)),V(1,1,1)))}e.receiveShadow=true;return e};
 const EV=new T.Group();{const g=new T.Mesh(yG(.82,.62),tM);g.castShadow=!AZ;g.receiveShadow=true;EV.add(g,saman(AZ?30:70,.84,.63));EV.position.set(...yigin);EV.traverse(e=>e.updateMatrix());sc.add(EV);EV.updateMatrixWorld(true)}
 const KM=kume(yG(.44,.34),tM,TN*KUM),kumY=YT.map(([s,q,a],b)=>[-.62,0,.62].map((o,j)=>{const [x,z]=W(s+o*a,q+(hs(b,j+60)-.5)*1.2);return [x,H(x,z)+.05,z]}));
 const TPN=AZ?26:54,TP=kume(kaba(new T.IcosahedronGeometry(.062,1),GB,(p,i,x,y,z)=>p.setXYZ(i,x*(1+.3*Math.sin(y*60)),y*.62,z*(1+.3*Math.sin(x*70)))),tM,TN*TPN,false),tpY=YT.map(([s0,q0,a,c],b)=>Array.from({length:TPN},(_,i)=>{const s=s0+(hs(i,b+70)-.5)*2*a,q=q0+(hs(i,b+80)-.5)*2*c,[x,z]=W(s,q);let m=1e9,h=0;yer[b].forEach(([X,,Z],k)=>{const u=(X-x)**2+(Z-z)**2;if(u<m){m=u;h=k}});return [x,H(x,z)+.075,z,h,.7+1.1*hs(i,b+90)]}));
 // esegin iki yanindaki sele: orulmus sepet, icinde gubre
 const SL=[-1,1].map(s=>{const g=new T.Group(),c=new T.Mesh(kaba(new T.CylinderGeometry(.215,.165,.40,18,8,true),[.30,.185,.085],(p,i,x,y,z)=>{const k=1+.045*(Math.round((y+.2)*20)%2?1:-1)*(i%2?1:-1);p.setXYZ(i,x*k,y,z*k)}),lam({vertexColors:true,side:T.DoubleSide})),d=new T.Mesh(yG(.19,.15),tM);c.castShadow=!AZ;d.position.y=.02;g.add(c,d);g.position.set(s*.43,.70,-.16);g.rotation.z=-s*.10;g.visible=false;esekKok().add(g);g.userData.d=d;g.traverse(e=>e.updateMatrix());return g});
 // ---------------- aletler: sap +y boyunca, 0 kic tarafi. Kurek ve capa
 const sapM=lam({color:'#9a7448'}),celik=lam({color:'#878d8f',side:T.DoubleSide}),sap=(L,r)=>{const e=new T.Mesh(new T.CylinderGeometry(r*.92,r,L,9).translate(0,L/2,0),sapM);e.castShadow=!AZ;return e};
 const KRK=new T.Group(),CPA=new T.Group(),AL={zb:KRK,yuk:KRK,kol:CPA,ot:CPA};
 {const g=new T.PlaneGeometry(.23,.29,6,6),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),u=(y+.145)/.29;p.setXYZ(i,x*(u>.55?1-.75*Math.pow((u-.55)/.45,2):1),y+1.20,.045*Math.pow(Math.abs(x)/.115,2)-.012+.02*u)}g.computeVertexNormals();const k=new T.Mesh(g,celik);k.castShadow=!AZ;const y=new T.Mesh(yG(.115,.07).rotateX(Math.PI/2).translate(0,1.19,0),tM);y.name='yuk';KRK.add(sap(1.10,.017),k,y)}
 {const b=new T.Mesh(new T.BoxGeometry(.15,.012,.22,1,1,4).translate(0,0,.13),celik),p=b.geometry.attributes.position;for(let i=0;i<p.count;i++){const z=p.getZ(i);p.setX(i,p.getX(i)*(.72+z*1.6));p.setY(i,p.getY(i)-z*z*.9)}b.geometry.computeVertexNormals();b.position.y=1.17;b.castShadow=!AZ;const h=new T.Mesh(new T.CylinderGeometry(.028,.028,.06,10),celik);h.position.y=1.17;CPA.add(sap(1.20,.017),b,h)}
 for(const g of [KRK,CPA]){g.traverse(e=>{e.frustumCulled=false;e.updateMatrix()});g.matrixAutoUpdate=false;g.visible=false;sc.add(g)}
 // elde dikilecek fide ve dikilen fidenin dibindeki cukur
 const FI=new T.Mesh(tutunG(5,2,1,.9,4),yM);FI.frustumCulled=false;FI.matrixAutoUpdate=false;FI.visible=false;sc.add(FI);
 // ---------------- ucusan topaklar
 const PN=AZ?18:36,PR=kume(new T.IcosahedronGeometry(.022,0),lam({color:'#ffffff'}),PN,false),pr=Array.from({length:PN},()=>[0,0,0,0,0,0,0,1]);let pi=0,pv=true;
 const sac=(n,x,y,z,a,hiz,yuk_,ac,r,boy=1)=>{for(let k=0;k<n;k++){const i=pi=(pi+1)%PN,c=a+(Math.random()-.5)*ac,v=hiz*(.55+.7*Math.random());pr[i]=[x+(Math.random()-.5)*.14,y,z+(Math.random()-.5)*.14,Math.sin(c)*v,yuk_*(.6+.7*Math.random()),Math.cos(c)*v,1.3,boy*(.7+.9*Math.random())];const t=.7+.6*Math.random();PR.setColorAt(i,C.setRGB(r[0]*t,r[1]*t,r[2]*t))}PR.instanceColor.needsUpdate=true;pv=true};
 const pGun=dt=>{if(!pv)return;pv=false;pr.forEach((t,i)=>{if(t[6]>0){t[6]-=dt;t[4]-=8*dt;t[0]+=t[3]*dt;t[1]+=t[4]*dt;t[2]+=t[5]*dt;if(t[4]<0&&t[1]<H(t[0],t[2])+.06)t[6]=0;pv=true}PR.setMatrixAt(i,t[6]>0?m1.makeScale(t[7],t[7],t[7]).setPosition(t[0],t[1],t[2]):bos)});PR.instanceMatrix.needsUpdate=true};
 const TOZ=[.20,.11,.055],YES=[.16,.30,.05];
 // ---------------- isler. YR[b]={k, d: yapilan fide yerleri, n, v: vurus, km: kumelerin kalani}. VR: suren hareket
 let VR=null,sonK=null,sonT=0,cizK=true;const SUP=[],sayi=k=>k==='kol'||k==='ot'?SAY[k]-2*(kucuk()?1:0):SAY[k],
  isle=(b,k)=>YR[b]&&YR[b].k===k?YR[b]:YR[b]={k,d:new Uint8Array(yer[b].length),n:0,v:0,km:[2,2,2]},
  acik=(b,k)=>{const j=YR[b]&&YR[b].k===k?YR[b]:null;return j};
 const sure=(k,f,hy)=>{const s=SN[k];P.topla=s;P.hiz=0;P.hy=hy;P.alet={k,s};VR={k,p:0,s,f,vur:0};sonK=k;sonT=0};
 // onundeki yapilmamis yer
 const sec=(b,k)=>{const j=acik(b,k),fx=Math.sin(P.yon),fz=Math.cos(P.yon);let e=null,m=1e9;const bak=(x,y,z,i)=>{const dx=x-P.x,dz=z-P.z,u=Math.hypot(dx,dz);if(u>2.1)return;const s=Math.abs(u-.9)-.7*(dx*fx+dz*fz)/Math.max(.3,u);if(s<m){m=s;e=[x,y,z,i]}};
  if(k==='zb')kumY[b].forEach(([x,y,z],i)=>{if(!j||j.km[i]>0)bak(x,y,z,i)});else if(k==='ot')otYer[b].forEach(([x,y,z,,,h],i)=>{if(!(j&&j.d[h]))bak(x,y,z,h)});else yer[b].forEach(([x,y,z],i)=>{if(!(j&&j.d[i]))bak(x,y,z,i)});return e};
 const isaretle=(b,j,x,z,r)=>{yer[b].forEach(([X,,Z],i)=>{if(!j.d[i]&&(X-x)**2+(Z-z)**2<r*r){j.d[i]=1;j.n++}})};
 const yap=(b,k,e)=>{const [x,y,z,i]=e,g=ses();yanas(x,z,k==='ek'?.44:k==='zb'?1.12:.98,0);const a=Math.atan2(x-P.x,z-P.z);sure(k,()=>{const j=isle(b,k);j.v++;
    if(k==='zb'){j.km[i]--;isaretle(b,j,x,z,j.km[i]?1.7:2.7)}else if(k==='kol')isaretle(b,j,x,z,kucuk()?1.75:1.25);else if(k==='ot')isaretle(b,j,x,z,kucuk()?1.7:1.05);else{j.d[i]=1;j.n++}
    cizK=true;kir();calis(1);if(j.v>=sayi(k))supur(b,k,x,z);yaz()},a);VR.x=x;VR.y=y;VR.z=z;VR.b=b;VR.a=a;if(g)g.adim(k==='ek'?'yaprak':'toprak')};
 const supur=(b,k,x,z)=>{const j=YR[b];SUP.push({b,k,t:0,L:yer[b].map(([X,,Z],i)=>[Math.hypot(X-x,Z-z)+.7*hs(i,3),i]).filter(([,i])=>!j.d[i]).sort((a,c)=>a[0]-c[0]),km:j.km})};
 const supGun=dt=>{for(let q=SUP.length-1;q>=0;q--){const s=SUP[q],j=YR[s.b];if(!j){SUP.splice(q,1);continue}s.n??=s.L.length;s.t+=dt;const kal=Math.floor(s.n*(1-Math.min(1,s.t/5)));while(s.L.length>kal){j.d[s.L.shift()[1]]=1;j.n++;cizK=true;kir()}if((s.ss=(s.ss||0)-dt)<0){s.ss=.42;const g=ses();g&&g.adim(s.k==='ek'?'yaprak':'toprak')}if(!s.L.length){SUP.splice(q,1);YR[s.b]=null;bitti(s.b,s.k);cizK=true;kir()}}};
 // ---------------- cizim
 const ciz=()=>{cizK=false;for(let b=0;b<TN;b++){const e=evre(b),j=YR[b],m=SR[b],acildi=e>=3;let n=0;if(acildi||j&&j.k==='kol')yer[b].forEach((_,i)=>{if(acildi||j.d[i])m.setMatrixAt(n++,m.userData[i])});m.count=n;m.visible=n>0;m.instanceMatrix.needsUpdate=true;
   const z=j&&j.k==='zb'?j:null;for(let i=0;i<KUM;i++){const [x,y,zz]=kumY[b][i],s=e===1?z?z.km[i]/2:1:0;KM.setMatrixAt(b*KUM+i,s>0?m1.compose(V(x,y-.02,zz),q1.setFromAxisAngle(YE,b+i*2),V(.65+.35*s,.4+.6*s,.65+.35*s)):bos)}
   tpY[b].forEach(([x,y,zz,h,s],i)=>TP.setMatrixAt(b*TPN+i,(e===2||e===1&&z&&z.d[h])&&!(j&&j.k==='kol'&&j.d[h])?m1.compose(V(x,y,zz),q1.setFromAxisAngle(YE,i),V(s,s,s)):bos))}
  KM.instanceMatrix.needsUpdate=TP.instanceMatrix.needsUpdate=true;kurY=-1};
 let kurY=-1;const sele=()=>{const n=yuk();if(n===kurY)return;kurY=n;for(const g of SL){g.visible=n>0;const d=g.userData.d,k=Math.min(1,n/YUK);d.scale.set(1,.4+.9*k,1);d.position.y=-.10+.26*k;d.updateMatrix()}};
 // ---------------- aletin yolu. Oyuncuya gore: x sol, y yukari, z on. A sapin kicindeki nokta, e egim (ufuktan yukari), yn yana donus
 const ar=(t,K)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],u=yum(a[0],b[0],t);return a.slice(1).map((v,q)=>v+(b[q+1]-v)*u)};
 const YOL={capa:[[0,.06,1.00,.20,-.62,0],[.28,.05,1.08,.34,1.55,0],[.34,.05,1.10,.33,1.62,0],[.46,.05,1.00,.22,-.88,0],[.56,.05,.99,.20,-.90,0],[.76,.06,1.04,.06,-.84,0],[1,.06,1.00,.20,-.62,0]],
  kurek:[[0,.14,1.00,-.04,-.50,0],[.20,.12,1.03,.04,-.74,0],[.30,.11,.98,.14,-.72,0],[.46,.14,.98,-.10,-.12,.05],[.52,.14,.98,-.12,-.08,.1],[.64,.08,1.06,.10,.34,-.35],[.76,.08,1.05,.10,.28,-.45],[1,.14,1.00,-.04,-.50,0]]};
 const QK=new T.Quaternion(),PK=V();
 const S={AD:AD2,YUK,get vr(){return VR},
  // govde: p hareketin neresinde
  poz(k){const p=VR?VR.p:0,q=VR?VR.k:'kol';if(q==='ek')return poz.dik(k,p);const cp=q==='kol'||q==='ot',[,y,,e]=ar(p,cp?YOL.capa:YOL.kurek),i=cp?yum(1.2,-.6,e):yum(0,-.72,e);const yn=cp?0:ar(p,YOL.kurek)[4];poz.alet(k,i,yn*.8)},
  son(k,dt){const a=VR&&VR.k!=='ek'&&P.topla>0?VR:null,tut=!a&&AL[sonK]&&sonT<9&&!P.bin&&!(P.topla>0)&&P.yerde&&!P.tasi&&!P.otur&&S.yakin();let g=a?AL[a.k]:tut?AL[sonK]:null;for(const q of [KRK,CPA])if(q!==g)q.visible=false;
   if(!g){if(k.bhr){k.bhr=0;if(k.kvr)birak(k)}fideGun(k);return}g.visible=true;const s=k.ol.s*k.kok.scale.x;
   if(a){k.bhr=1;const cp=g===CPA,[x,y,z,e,yn]=ar(a.p,cp?YOL.capa:YOL.kurek);QK.copy(k.kok.quaternion);const d=V(Math.sin(yn)*Math.cos(e),Math.sin(e),Math.cos(yn)*Math.cos(e)),w=V(x,y,z).multiplyScalar(s).applyQuaternion(QK).add(PK.copy(k.kok.position)),D=d.applyQuaternion(QK).normalize(),yan=V(1,0,0).applyQuaternion(QK),on=V().crossVectors(yan,D).normalize();/* sap +y, capa agzi ve kurek cukuru +z */const X=V().crossVectors(D,cp?on:on).normalize();m1.makeBasis(X,D,on.clone());if(!cp)m1.makeBasis(X.negate(),D,on.negate());q2.setFromRotationMatrix(m1);g.matrix.compose(w,q2,v3.setScalar(s));g.updateMatrixWorld(true);
     if(!cp){const y=g.children[2];y.visible=a.p>.28&&a.p<.66}
     const el=(b,u,ic)=>{const p=V().copy(w).addScaledVector(D,u*s),o=V(b===5?-.19:.19,1.38,.10).multiplyScalar(s).applyQuaternion(QK).add(PK),f=p.clone().sub(o).normalize().multiplyScalar(.55).addScaledVector(yan,b===5?ic:-ic);S.h&&S.h.push([+a.p.toFixed(2),b]);kavra(k,b,p,D,f,V(b===5?-.9:.9,-.45,-.25).applyQuaternion(QK),[1.1,1.5,-.6,0,.1],1);S.h&&S.h[S.h.length-1].push(k.kvr.hata)};
     el(5,cp?.42:.46,.75);el(17,.12,.75)}
   else{/* iki is arasinda alet sag elde, yere paralel */if(k.bhr){k.bhr=0;if(k.kvr)birak(k)}const h=k.K[8];h.updateWorldMatrix(true,false);v1.set(0,-.085,.02).applyMatrix4(h.matrixWorld);const Y=P.yon;q1.setFromEuler(e1.set(Math.PI/2-.12,Y,0,'YXZ'));v1.addScaledVector(V(0,1,0).applyQuaternion(q1),-.52*s);g.matrix.compose(v1,q1,v3.setScalar(s));g.updateMatrixWorld(true);if(g===KRK)g.children[2].visible=false}
   fideGun(k)},
  yakin(){const [s,q]=yT(P.x,P.z);return s>-11&&s<18&&q>3&&q<36||Math.hypot(P.x-yigin[0],P.z-yigin[2])<4},
  // parcadaki is
  el(b,k){if(SUP.some(s=>s.b===b))return null;const e=sec(b,k);return e?{y:TUS[k],f:()=>yap(b,k,e)}:null},
  mesgul:b=>SUP.some(s=>s.b===b),ekilen:()=>SUP.filter(s=>s.k==='ek').length,
  yazi(b,k){const j=acik(b,k);return `${AD2[k]} ${Math.min(sayi(k),j?j.v:0)}/${sayi(k)}`},
  hedef(b,k){const j=acik(b,k);let e=null,m=1e9;const bak=([x,y,z])=>{const u=Math.hypot(x-P.x,z-P.z);if(u<m){m=u;e=[x,y+.9,z]}};if(k==='zb')kumY[b].forEach((q,i)=>{if(!j||j.km[i]>0)bak(q)});else if(k==='ot')otYer[b].forEach(q=>{if(!(j&&j.d[q[5]]))bak(q)});else yer[b].forEach((q,i)=>{if(!(j&&j.d[i]))bak(q)});return e},
  // evdeki yigin: bir kurek esege
  yigY:()=>Math.hypot(P.x-yigin[0],P.z-yigin[2])<2.1,
  yukV(){yanas(yigin[0],yigin[2],1.42,0);const E=esek(),a=Math.atan2(yigin[0]-P.x,yigin[2]-P.z);sure('yuk',()=>{yukle();kurY=-1;calis(1);yaz()},a);VR.a=a;VR.ea=Math.atan2(E.x-P.x,E.z-P.z);const g=ses();g&&g.adim('toprak')},
  indir:b=>{cizK=true;kir()},
  sil(b){YR[b]=null;const i=SUP.findIndex(s=>s.b===b);if(i>=0)SUP.splice(i,1);cizK=true},
  tazele(){cizK=true},
  gun(dt,gor){sonT+=dt;if(VR){const v=VR;v.p=kis(1-P.topla/v.s,0,1);if(!P.alet||!(P.topla>0)){if(!v.vur){v.vur=1;v.f()}VR=null}else{
     if(v.k==='yuk'&&v.p>.46)P.hy=v.ea;
     if(!v.on&&v.p>(v.k==='zb'||v.k==='yuk'?.24:.44)){v.on=1;const g=ses(),x=v.k==='yuk'?P.x+Math.sin(v.a)*.9:v.x,z=v.k==='yuk'?P.z+Math.cos(v.a)*.9:v.z;if(v.k==='kol')sac(AZ?6:12,x,v.y+.05,z,v.a+Math.PI,1.1,2.0,2.2,TOZ,1.3);else if(v.k==='ot'){sac(AZ?4:7,x,v.y+.05,z,v.a+Math.PI,1.0,1.9,2.4,TOZ);sac(AZ?4:8,x,v.y+.12,z,v.a+Math.PI,1.2,2.4,2.0,YES,1.2)}if(g){v.k!=='ek'&&g.tok&&g.tok(.3,0);g.adim('toprak')}}
     if(!v.vur&&v.p>=VUR[v.k]){v.vur=1;if(v.k==='zb'||v.k==='yuk'){const a=v.k==='yuk'?v.ea:P.yon,f=.95;sac(AZ?8:18,P.x+Math.sin(a)*f,P.y+1.15,P.z+Math.cos(a)*f,a,v.k==='yuk'?1.9:2.6,1.5,v.k==='yuk'?.35:1.1,GB.map(q=>q*1.5),1.1);const g=ses();g&&g.adim('toprak')}v.f()}}}
   supGun(dt);pGun(dt);sele();EV.visible=true;if(cizK)ciz();for(const m of [KM,TP])m.visible=gor;if(!gor)for(const m of SR)m.visible=false;else for(const m of SR)m.visible=m.count>0}};
 // fide: once sag elde, sonra cukura iner
 const fideGun=k=>{const v=VR&&VR.k==='ek'&&P.topla>0&&!VR.vur?VR:null;FI.visible=!!v;if(!v)return;const h=k.K[8];h.updateWorldMatrix(true,false);v1.set(0,-.10,.03).applyMatrix4(h.matrixWorld);const u=yum(.30,.56,v.p);v1.lerp(V(v.x,v.y+.02,v.z),u);FI.matrix.compose(v1,q1.setFromEuler(e1.set(.5*(1-u),v.a,0,'YXZ')),v3.setScalar(.24));FI.updateMatrixWorld(true)};
 ciz();sele();return S};
