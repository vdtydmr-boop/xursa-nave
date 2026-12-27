// Dogudaki agil ve hikayenin esyalari: kuru tas duvar, direkler, bezli ip, ates yerleri, odun, mesale, kurt izleri, esegin yuku.
// Hepsi yuklemede sahnededir; asama ilerledikce sayilari artar. Oyun ortasinda yeni malzeme cikmaz
import * as T from 'three';import {ortak} from 'grafik';import {alevM} from './degirmen.js';
const TAU=Math.PI*2,kis=(v,a,b)=>v<a?a:v>b?b:v;
export const agilKur=({sc,H,tas,ahsap,yer})=>{const {x:X,z:Z,r:RA,kapi:KA}=yer,AZ=window.HAFIF>1||window.ZAYIF;let s0=11;const R=(a=0,b=1)=>{s0=(s0*16807)%2147483647;return a+(b-a)*s0/2147483647};
 const m1=new T.Matrix4(),q1=new T.Quaternion(),q2=new T.Quaternion(),e1=new T.Euler(),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),YE=new T.Vector3(0,1,0),C=new T.Color(),bos=new T.Matrix4().makeScale(0,0,0);
 const kume=(g,m,n,golge=true)=>{const e=new T.InstancedMesh(g,m,n);for(let i=0;i<n;i++){e.setMatrixAt(i,bos);e.setColorAt(i,C.set('#ffffff'))}e.castShadow=golge;e.receiveShadow=true;e.frustumCulled=false;sc.add(e);return e};
 // ---------------- taslar: koseli, yamuk; duvar ve ates halkalari
 const tg=new T.BoxGeometry(1,1,1,2,2,2);{const p=tg.attributes.position;for(let i=0;i<p.count;i++){v1.fromBufferAttribute(p,i);const l=v1.length(),k=1-.42*Math.max(0,l-.62)+.05*Math.sin(v1.x*7+v1.y*5)+.05*Math.sin(v1.z*8-v1.x*4);p.setXYZ(i,v1.x*k,v1.y*k,v1.z*k)}tg.computeVertexNormals()}
 const TS=[],DS=[],BZ=[],aci=a=>[X+Math.sin(a)*RA,Z+Math.cos(a)*RA],acik=(a,w)=>Math.abs(Math.atan2(Math.sin(a-KA),Math.cos(a-KA)))*RA<w;
 {const sira=AZ?2:3,en=AZ?.62:.46,yk=AZ?.36:.27,n=Math.round(TAU*RA/en);for(let j=0;j<sira;j++)for(let i=0;i<n;i++){const a=(i+(j%2)*.5+R(-.12,.12))/n*TAU;if(acik(a,1.15+.05*j))continue;const [x,z]=aci(a);TS.push([x+R(-.05,.05),H(x,z)-.03+yk*(j+.45),z+R(-.05,.05),en*R(1.0,1.25),yk*R(1.0,1.3),R(.36,.48)*(1-.1*j),a+R(-.18,.18),R(-.1,.1)])}}
 const duvarN=TS.length,FN=yer.ates.length;for(const [x,z] of yer.ates)for(let i=0;i<9;i++){const a=i*.698+R(0,.2),x1=x+Math.cos(a)*.50,z1=z+Math.sin(a)*.50;TS.push([x1,H(x1,z1)+.05,z1,.22,.18,.19,R(0,6),0])}
 // yigin: duvar icin alinacak taslar
 const yig0=TS.length,YG=[];for(let i=0;i<22;i++){const u=i>14?1:0,a=R(0,TAU),r=(u?.42:.85)*Math.sqrt(R()),x=yer.tasY[0]+Math.sin(a)*r,z=yer.tasY[1]+Math.cos(a)*r;TS.push([x,H(x,z)+.10+u*.24,z,R(.3,.46),R(.22,.3),R(.28,.4),R(0,6),R(-.2,.2)])}
 const tasM=kume(tg,new T.MeshLambertMaterial({map:tas}),TS.length);TS.forEach((q,i)=>{C.setHSL(.09+.02*R(),.10+.10*R(),(i>=duvarN&&i<yig0?.42:.62)+.18*R());tasM.setColorAt(i,C)});
 const tasKoy=(i,q)=>{e1.set(q[7],q[6],q[7]*.6);m1.compose(v1.set(q[0],q[1],q[2]),q1.setFromEuler(e1),v2.set(q[3],q[4],q[5]));tasM.setMatrixAt(i,m1)};
 // ---------------- direk, ip, odun: hepsi ayni silindir
 const dg=new T.CylinderGeometry(.5,.56,1,7).translate(0,.5,0),DN=14,YUK=6,OD=yer.ates.length*5,direk=kume(dg,new T.MeshLambertMaterial({map:ahsap}),DN*2+OD+YUK+8);
 const cub=(M,i,a,b,r)=>{v1.set(...a);v2.set(...b).sub(v1);const l=v2.length();q1.setFromUnitVectors(YE,v2.normalize());m1.compose(v1,q1,v3.set(r*2,l,r*2));M.setMatrixAt(i,m1)};
 const DR=[];for(let i=0;i<DN;i++){const a=KA+(1.32/RA)+(TAU-2.64/RA)*i/(DN-1),x=X+Math.sin(a)*(RA+.34),z=Z+Math.cos(a)*(RA+.34),y=H(x,z);DR.push([x,y,z,a])}
 // ---------------- ipte sallanan bezler: kurt bunlardan cekinir
 const bg=new T.PlaneGeometry(.16,.44,1,3).translate(0,-.22,0),BB=AZ?3:5,bezM=kume(bg,new T.MeshLambertMaterial({color:'#fff',side:T.DoubleSide}),(DN-1)*BB,false),BR=['#b8322c','#d9a72f','#2f7d4f','#e6ddc8','#b8322c','#2c5f8a'];
 for(let i=0;i<DN-1;i++)for(let j=0;j<BB;j++){const a=DR[i],b=DR[i+1],t=(j+.5)/BB,k=.16*Math.sin(Math.PI*t);BZ.push([a[0]+(b[0]-a[0])*t,a[1]+1.30-k+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,a[3]+.2,R(0,6),R(.8,1.2)]);bezM.setColorAt(BZ.length-1,C.set(BR[(i*3+j*2)%6]).multiplyScalar(R(.8,1)))}
 const bezYaz=(t,n)=>{for(let i=0;i<BZ.length;i++){if(i>=n){bezM.setMatrixAt(i,bos);continue}const b=BZ[i];e1.set(.28*Math.sin(t*1.9+b[4])+.12*Math.sin(t*4.3+b[4]*2),b[3]+.25*Math.sin(t*1.1+b[4]),.10*Math.sin(t*2.6+b[4]));m1.compose(v1.set(b[0],b[1],b[2]),q1.setFromEuler(e1),v2.set(1,b[5],1));bezM.setMatrixAt(i,m1)}bezM.instanceMatrix.needsUpdate=true};
 // ---------------- kurt izi: iki uclu pati, yere yatik
 const ic=document.createElement('canvas');ic.width=64;ic.height=64;{const k=ic.getContext('2d'),e=(x,y,a,b,r=0)=>{k.beginPath();k.ellipse(x,y,a,b,r,0,TAU);k.fill()};k.fillStyle='#fff';e(32,42,11,9);e(17,30,5,7.5,-.35);e(47,30,5,7.500,.35);e(26,17,5,8,-.1);e(39,17,5,8,.1);k.fillRect(16,20,1.6,4);k.fillRect(47,20,1.6,4)}
 const iT=new T.CanvasTexture(ic),IZ=yer.iz||[],izM=kume(new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),new T.MeshLambertMaterial({color:'#1d130b',alphaMap:iT,transparent:true,opacity:.78,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),Math.max(1,IZ.length),false);
 IZ.forEach((q,i)=>{const h=.35;v3.set(H(q[0]-h,q[1])-H(q[0]+h,q[1]),2*h,H(q[0],q[1]-h)-H(q[0],q[1]+h)).normalize();q1.setFromUnitVectors(YE,v3).multiply(q2.setFromAxisAngle(YE,q[2]+Math.PI));m1.compose(v1.set(q[0],H(q[0],q[1])+.035,q[1]),q1,v2.set(.17,1,.19));q[3]=m1.clone()});
 // ---------------- alev: ates basina tek ag; mesalenin alevi de ayni malzeme
 const am=alevM(),capraz=(w,h,n)=>{const g=new T.BufferGeometry(),p=[],u=[],nr=[],ix=[];for(let i=0;i<n;i++){const a=i*Math.PI/n,c=Math.cos(a)*w/2,s=Math.sin(a)*w/2,b=p.length/3;p.push(-c,0,-s,c,0,s,c,h,s,-c,h,-s);u.push(0,0,1,0,1,1,0,1);nr.push(0,1,0,0,1,0,0,1,0,0,1,0);ix.push(b,b+1,b+2,b,b+2,b+3)}g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nr,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);return g},
  AG=capraz(.95,1.15,3),A=yer.ates.map(([x,z],i)=>{const e=new T.Mesh(AG,am);e.position.set(x,H(x,z)+.10,z);e.renderOrder=6;e.visible=false;e.matrixAutoUpdate=true;sc.add(e);return {x,z,y:H(x,z),i,yan:0,sur:0,od:0,e,lamba:{x,y:H(x,z)+.9,z,g:0,hep:1}}});
 const mesale=new T.Group(),sap=new T.Mesh(new T.CylinderGeometry(.017,.021,.62,7).translate(0,.10,0),new T.MeshLambertMaterial({map:ahsap})),bas=new T.Mesh(new T.CylinderGeometry(.042,.030,.15,8).translate(0,.44,0),new T.MeshLambertMaterial({color:'#2a1a10'})),mAl=new T.Mesh(capraz(.30,.44,3),am);mAl.position.y=.44;mAl.renderOrder=6;mesale.add(sap,bas,mAl);mesale.visible=false;sc.add(mesale);
 // ---------------- asamalar. a: 0 bos, 1 direkler, 2 duvar, 3 ip ve bez. ara: o asamada bitmis pay (0-1)
 const engel=[],S={asama:0,x:X,z:Z,r:RA,kapi:KA,ates:A,mesale,izler:IZ,engel,hareketli:[mesale],DR,
  kapiY:()=>[X+Math.sin(KA)*(RA+1.6),Z+Math.cos(KA)*(RA+1.6)],yukN:0,yukT:0,ic:(x,z,e=0)=>Math.hypot(x-X,z-Z)<RA+e,
  kur(a,ara=1){S.asama=a;const dN=a>1?DN:a===1?Math.round(DN*ara):0;DR.forEach((d,i)=>{if(i<dN)cub(direk,i,[d[0],d[1]-.25,d[2]],[d[0]+.03*Math.sin(i*5),d[1]+1.42+.08*Math.sin(i*3),d[2]+.03*Math.cos(i*4)],.052);else direk.setMatrixAt(i,bos)});
   const tN=a>2?duvarN:a===2?Math.round(duvarN*ara):0;for(let i=0;i<duvarN;i++){if(i<tN)tasKoy(i,TS[i]);else tasM.setMatrixAt(i,bos)}
   const iN=a>3?DN-1:a===3?Math.round((DN-1)*ara):0;S.bez=iN*BB;for(let i=0;i<DN-1;i++){if(i<iN){const p=DR[i],q=DR[i+1];cub(direk,DN+i,[p[0],p[1]+1.30,p[2]],[q[0],q[1]+1.30,q[2]],.011)}else direk.setMatrixAt(DN+i,bos)}
   const u=a>2||a===2&&ara>=1;for(const e of engel)e[7]=u?e[9]:-1e9;tasM.instanceMatrix.needsUpdate=direk.instanceMatrix.needsUpdate=true;bezYaz(0,S.bez)},
  yigin(n){for(let i=yig0;i<TS.length;i++)if(i-yig0<n)tasKoy(i,TS[i]);else tasM.setMatrixAt(i,bos);tasM.instanceMatrix.needsUpdate=true},
  iz(n){for(let i=0;i<IZ.length;i++)izM.setMatrixAt(i,i<n?IZ[i][3]:bos);izM.instanceMatrix.needsUpdate=true},
  // ates yeri: g 0 yok, 1 sonuk (tas ve odun), 2 yaniyor
  atesKoy(i,g,sur=0){const f=A[i];f.var=g;f.yan=g===2?1:0;f.sur=sur;for(let k=0;k<9;k++){const j=duvarN+i*9+k;if(g)tasKoy(j,TS[j]);else tasM.setMatrixAt(j,bos)}for(let k=0;k<5;k++){const j=DN*2+i*5+k,a=k*1.256+.3;if(g)cub(direk,j,[f.x+Math.cos(a)*.30,f.y+.02,f.z+Math.sin(a)*.30],[f.x-Math.cos(a)*.03,f.y+.40,f.z-Math.sin(a)*.03],.035);else direk.setMatrixAt(j,bos)}direk.instanceMatrix.needsUpdate=tasM.instanceMatrix.needsUpdate=true},
  // esegin yuku: iki yanda uzun direkler. n: gorunen direk, k: esegin matrisi
  // t: iki sepet gibi yanlara bagli taslar (yiginin eksilen taslari)
  yuk(n,k,t=0){if(!n&&!t&&!S.yukV)return;S.yukV=n||t;for(let i=0;i<8;i++){const j=yig0+6+i;if(i>=t){if(S.yukE>i)tasM.setMatrixAt(j,bos);continue}const y=i%2?1:-1,q=i>>1;m1.compose(v1.set(y*(.40+.03*(q%2)),.70+.17*(q>>1),(q%2?.18:-.22)-.05),q1.setFromEuler(e1.set(0,i*1.3,.1*y)),v2.set(.30,.22,.36)).premultiply(k);tasM.setMatrixAt(j,m1)}if(t||S.yukE)tasM.instanceMatrix.needsUpdate=true;S.yukE=t;for(let i=0;i<YUK;i++){const j=DN*2+OD+i;if(!k||i>=n){direk.setMatrixAt(j,bos);continue}const y=i%2?1:-1,q=i>>1;cub(direk,j,[y*(.36+.05*q),.62+.10*q,-.95],[y*(.33+.05*q),.80+.10*q,.72],.045);direk.getMatrixAt(j,m1);m1.premultiply(k);direk.setMatrixAt(j,m1)}direk.instanceMatrix.needsUpdate=true},
  gun(dt,t,cam){am.uniforms.zm.value=t%600;const u=Math.hypot(cam.position.x-X,cam.position.z-Z);if(S.bez&&u<55)bezYaz(t,S.bez);for(const f of A){f.b=(f.b||0)+((f.yan?1:0)-(f.b||0))*Math.min(1,dt*2);const g=f.b,k=f.sur>0&&f.sur<14?.45+.55*f.sur/14:1;f.e.visible=g>.02;if(f.e.visible)f.e.scale.set(g*k,g*k*(1+.08*Math.sin(t*9+f.i)),g*k);f.lamba.g=5.5*g*k;f.lamba.y=g>.03?f.y+.9:-900}}};
 // duvarin carpma kutulari: [x,y,z,en,derinlik,donus,'ev',ust,alt,gercek ust]
 for(let i=0;i<30;i++){const a=(i+.5)/30*TAU;if(acik(a,1.05))continue;const [x,z]=aci(a),y=H(x,z);engel.push([x,y,z,TAU*RA/30+.1,.46,-a,'ev',-1e9,y-1,y+.85])}
 S.kur(0);S.yigin(0);S.iz(0);A.forEach((_,i)=>S.atesKoy(i,0));S.yuk(0);return S};
