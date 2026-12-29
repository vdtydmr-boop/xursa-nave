// Yuzun boyun etegi ve ensedeki sac, giysinin ve ortunun altinda kalir: her nokta en yakin kumas yuzeyine gore icine itilir,
// yakanin iyice altinda kalan deri hic cizilmez. Boylece bas donunce kumastan deri cikmaz. Yuz+govde+ortu basina bir kez hesaplanir
import * as T from 'three';
const Q=8192,kp=k=>new T.Matrix4().makeBasis(new T.Vector3(k[3],k[4],k[5]),new T.Vector3(k[6],k[7],k[8]),new T.Vector3(k[9],k[10],k[11])).setPosition(k[0],k[1],k[2]);
const H_=.03,anh=(x,y,z)=>(Math.floor(x/H_)+500)*1e6+(Math.floor(y/H_)+500)*1e3+Math.floor(z/H_)+500;
export const etekOt=(Y,G,O,bs)=>{const M=Y.etekO=Y.etekO||new Map(),ka=O?O.g[0]:G;if(M.has(ka))return M.get(ka);
 const by=G.h.k[3][1],ek=G.h.k[4][1],cx=G.h.k[3][0],cz=(G.h.k[3][2]+G.h.k[2][2])/2+.012,w=new T.Vector3(),n=new T.Vector3(),D=new T.Matrix4();
 // kemik kemik, parcanin durusundan govdenin durusuna
 const gec=(h,b=1)=>G.h.k.map((k,i)=>{const m=kp(k);if(i===4&&b!==1)m.multiply(new T.Matrix4().makeScale(b,b,b));return m.multiply(kp(h.k[i]).invert())}),
  karis=(L,I,W,i)=>{D.elements.fill(0);let t=0;for(let k=0;k<4;k++){const g=W[i*4+k];if(!g)continue;t+=g;const e=L[I[i*4+k]].elements;for(let c=0;c<16;c++)D.elements[c]+=e[c]*g}if(t)for(let c=0;c<16;c++)D.elements[c]/=t;return D};
 // kumas noktalari: [x,y,z,nx,ny,nz,ortu mu]
 const K=new Map(),rim=new Float32Array(48).fill(-9),kum=(g,h,b,ort)=>{const L=gec(h,b),a=g.attributes,p=a.position.array,N=a.normal,I=a.skinIndex.array,W=a.skinWeight.array;for(let i=0;i<p.length/3;i++){w.set(p[i*3]/Q,p[i*3+1]/Q,p[i*3+2]/Q);if(w.y<by-.34)continue;karis(L,I,W,i);w.applyMatrix4(D);n.fromBufferAttribute(N,i).transformDirection(D);const x=w.x-cx,z=w.z-cz,r=Math.hypot(x,z);if(r>.30)continue;const k=anh(w.x,w.y,w.z);let l=K.get(k);if(!l)K.set(k,l=[]);l.push([w.x,w.y,w.z,n.x,n.y,n.z,ort]);
   if(!ort&&r<.13){const s=Math.floor((Math.atan2(x,-z)/Math.PI+1)*24)%48;for(const d of [47,0,1]){const e=(s+d)%48;if(w.y>rim[e])rim[e]=w.y}}}};
 kum(G.g[0],G.h,1,0);/* noktasi olmayan yon komsusundan alir */for(let t=0;t<9;t++){const o=rim.slice();for(let i=0;i<48;i++)if(o[i]<0)rim[i]=Math.max(o[(i+47)%48],o[(i+1)%48])}if(O)kum(O.g[0],O.h,bs,1);
 // en yakin kumas: isaretli uzaklik (disarida arti), yana kayma ve kac nokta bulundugu
 const s3=new Float32Array(8),bak=()=>{let m=1e9,b=null,c=0;const a=Math.floor(w.x/H_),e=Math.floor(w.y/H_),f=Math.floor(w.z/H_);for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++){const l=K.get((a+i+500)*1e6+(e+j+500)*1e3+f+k+500);if(l)for(const q of l){const x=w.x-q[0],y=w.y-q[1],z=w.z-q[2],u=x*x+y*y+z*z;c++;if(u<m){m=u;b=q}}}if(!b)return null;const x=w.x-b[0],y=w.y-b[1],z=w.z-b[2],s=x*b[3]+y*b[4]+z*b[5];s3[0]=s;s3[1]=Math.sqrt(Math.max(0,m-s*s));s3[2]=c;return b};
 const yL=gec(Y.h),is=(L,sac)=>{const a=L[0].attributes,p=a.position.array.slice(),I=a.skinIndex.array,W=a.skinWeight.array,N=p.length/3,sil=new Uint8Array(N);
  for(let i=0;i<N;i++){w.set(p[i*3]/Q,p[i*3+1]/Q,p[i*3+2]/Q);karis(yL,I,W,i);w.applyMatrix4(D);if(!O&&w.y>ek+.02)continue;const x=w.x-cx,z=w.z-cz,f=Math.atan2(x,-z),r=Math.hypot(x,z),rm=rim[Math.floor((f/Math.PI+1)*24)%48],ar=Math.abs(f);let d=0;
   for(let t=0;t<3;t++){const b=bak();if(!b||sac&&!b[6])break;const pay=b[6]?.010:.009;/* yuzun onu ortunun kenarinda oldugu gibi kalir */if(b[6]&&ar>2.0)break;if(s3[1]>.020||s3[0]<=-pay||s3[0]>.05)break;const m=Math.min(.03,s3[0]+pay)*(1-Math.max(0,s3[1]-.012)/.008);w.x-=b[3]*m;w.y-=b[4]*m;w.z-=b[5]*m;d=1}
   if(!sac&&w.y<rm-.030&&(ar<2.3||w.y<rm-.075))sil[i]=1;
   if(O&&ar<1.75){const b=bak();if(b&&b[6]&&s3[0]<-.004&&s3[1]<.016&&s3[2]>9)sil[i]|=2}
   if(d){w.applyMatrix4(D.invert());p[i*3]=w.x*Q;p[i*3+1]=w.y*Q;p[i*3+2]=w.z*Q}}
  const at=new T.BufferAttribute(p,3);return L.map(g=>{const y=new T.BufferGeometry();for(const k in g.attributes)y.setAttribute(k,g.attributes[k]);y.setAttribute('position',at);const J=g.index.array,R=[];for(let i=0;i<J.length;i+=3)if(!(sil[J[i]]&&sil[J[i+1]]&&sil[J[i+2]]))R.push(J[i],J[i+1],J[i+2]);y.setIndex(new T.BufferAttribute(new J.constructor(R),1));y.boundingSphere=g.boundingSphere;return y})};
 const ort_=L=>L&&L[0]&&L[0].index&&L.every(g=>g&&g.attributes.position.count===L[0].attributes.position.count);
 const y={...Y,yuz:ort_(Y.yuz)?is(Y.yuz):Y.yuz};if(O){if(ort_(Y.kil))y.kil=is(Y.kil,1);if(Y.ek&&ort_(Y.ek.g))y.ek={...Y.ek,g:is(Y.ek.g,1)}}
 y.etekO=null;M.set(ka,y);return y};
// govde kusurlari: sirtta ten renginde kalmis tek ucgen kumasin rengini alir, sirttaki minik delik kapanir
export const govdeOnar=G=>{if(G.onar)return G;G.onar=1;G.g.forEach((g,gi)=>{const p=g.attributes.position,e=g.attributes.ek,u=g.attributes.uv,I=g.index.array;if(!e||!u)return;const arka=v=>{const y=p.getY(v)/Q,z=p.getZ(v)/Q;return z<-.06&&y>1.2&&y<1.46&&Math.abs(p.getX(v)/Q)<.12},k=v=>p.getX(v)+','+p.getY(v)+','+p.getZ(v);
  const T1=[];for(let i=0;i<I.length;i+=3)if(p.getZ(I[i])/Q<-.095&&[0,1,2].every(c=>arka(I[i+c])&&e.getY(I[i+c])===1))T1.push(i);
  let k0=0;if(T1.length&&T1.length<4)for(const i of T1)for(let c=0;c<3;c++){const a=I[i+c];let m=1e18,b=-1;for(let v=0;v<p.count;v++){if(e.getY(v)!==0)continue;const d=(p.getX(v)-p.getX(a))**2+(p.getY(v)-p.getY(a))**2+(p.getZ(v)-p.getZ(a))**2;if(d<m){m=d;b=v}}if(b<0)continue;/* ucgen yerinde kalir, rengi ve dokusu komsusundan */if(!c)k0=b;u.setXY(a,u.getX(k0)+(c===1?.002:0),u.getY(k0)+(c===2?.002:0));e.setXYZW(a,e.getX(k0),e.getY(k0),e.getZ(k0),e.getW(k0))}
  // kucuk delik: tek yanli kenarlardan halka
  const E=new Map();for(let i=0;i<I.length;i+=3)for(let c=0;c<3;c++){const a=I[i+c],b=I[i+(c+1)%3];if(!arka(a)||!arka(b))continue;const ka=k(a),kb=k(b),s=kb+'|'+ka;if(E.has(s))E.delete(s);else E.set(ka+'|'+kb,[a,b,ka,kb])}
  const S=new Map([...E.values()].map(q=>[q[3],q])),ek=[];for(const q of [...S.values()]){const L=[];let t=q;while(t&&L.length<14&&!t.g){t.g=1;L.push(t);t=S.get(t[2])}if(t===q&&L.length>2&&L.length<13)for(let i=1;i<L.length-1;i++)ek.push(L[0][1],L[i][1],L[i+1][1])}
  if(ek.length){const y=new I.constructor(I.length+ek.length);y.set(I);y.set(ek,I.length);g.setIndex(new T.BufferAttribute(y,1))}});return G};
