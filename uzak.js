// Tepenin arkasinda kalan sabit parcalar cizilmez: kameradan parcanin ust koselerine bakilir, arada zemin varsa parca kapatilir.
// Her karede birkac parca denenir; yer degistirilince hepsi birden. Golge yakin cevreden alindigi icin yakindakilere dokunulmaz
import * as T from 'three';
const YAKIN=170,ADIM=9,PAY=1.2,GOZ=2.6,SIKLIK=26;
// iki ayri sebep (kucuk kaldi, tepe arkasinda) ayni parcayi kapatabilir: maske tek yerden yazilir
export const maskele=o=>{const u=o.userData;o.layers.mask=u.kucuk||u.arkada?0:u.maske};
export const uzakKur=({sc,H,haric})=>{const L=[],b=new T.Box3(),b1=new T.Box3(),m=new T.Matrix4();let sira=0,ox=1e9,oz=1e9;
 sc.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh||!o.frustumCulled||haric.has(o)||!o.geometry.attributes.position)return;const g=o.geometry;if(!g.boundingBox)g.computeBoundingBox();
  if(o.isInstancedMesh){if(!o.count)return;b.makeEmpty();for(let i=0;i<o.count;i++){o.getMatrixAt(i,m);b.union(b1.copy(g.boundingBox).applyMatrix4(m.premultiply(o.matrixWorld)))}}else b.copy(g.boundingBox).applyMatrix4(o.matrixWorld);
  if(b.isEmpty()||b.max.x-b.min.x>420||b.max.z-b.min.z>420)return;
  // bakilacak noktalar: koseler ve arada en cok 24 m
  const N=[],nx=Math.max(1,Math.ceil((b.max.x-b.min.x)/24)),nz=Math.max(1,Math.ceil((b.max.z-b.min.z)/24));for(let i=0;i<=nx;i++)for(let j=0;j<=nz;j++)N.push(b.min.x+(b.max.x-b.min.x)*i/nx,b.min.z+(b.max.z-b.min.z)*j/nz);
  const e=o.matrixWorld.elements;if(o.userData.maske===undefined)o.userData.maske=o.layers.mask;L.push({o,N,y:b.max.y+.3,x0:b.min.x,x1:b.max.x,z0:b.min.z,z1:b.max.z,a:e[12],b:e[13],c:e[14],s:0})});
 const kapali=(cx,cy,cz,x,y,z)=>{const dx=x-cx,dz=z-cz,n=Math.ceil(Math.hypot(dx,dz)/ADIM);for(let i=1;i<n;i++){const t=i/n;if(H(cx+dx*t,cz+dz*t)>cy+(y-cy)*t+PAY)return true}return false};
 const dene=(q,x,y,z)=>{const e=q.o.matrixWorld.elements;let k=false;if(Math.abs(e[12]-q.a)+Math.abs(e[13]-q.b)+Math.abs(e[14]-q.c)<.5&&Math.hypot(Math.max(q.x0-x,0,x-q.x1),Math.max(q.z0-z,0,z-q.z1))>YAKIN){k=true;const n=q.N.length/2;/* once gecen sefer gorunen nokta */for(let i=0;i<n;i++){const j=(q.s+i)%n;if(!kapali(x,y,z,q.N[j*2],q.y,q.N[j*2+1])){q.s=j;k=false;break}}}
  if(!!q.o.userData.arkada!==k){q.o.userData.arkada=k;maskele(q.o)}};
 return {L,gun(x,y,z){y+=GOZ;if(Math.hypot(x-ox,z-oz)>12)for(const q of L)dene(q,x,y,z);else for(let i=0;i<SIKLIK&&i<L.length;i++){sira=(sira+1)%L.length;dene(L[sira],x,y,z)}ox=x;oz=z}}};
