// Uzaktaki zemin parcalari daha az ucgenle cizilir: ayni noktalar, seyrek dizin. Parca kenarlari korunur, arada yarik acilmaz
import * as T from 'three';
const seyrelt=(g,m,ad)=>{const P=g.attributes.position,I=g.index.array,n=P.count,v=new T.Vector3(),hu=new Map(),W=new Float32Array(n*3),kn=new Uint8Array(n),R=new Uint32Array(n),K=new Map();
 for(let i=0;i<n;i++){v.fromBufferAttribute(P,i).applyMatrix4(m);W[i*3]=v.x;W[i*3+1]=v.y;W[i*3+2]=v.z}
 // yalniz bir ucgenin kullandigi kenar: parcanin siniri
 for(let t=0;t<I.length;t+=3)for(let k=0;k<3;k++){const a=I[t+k],b=I[t+(k+1)%3],q=a<b?a*n+b:b*n+a;K.set(q,(K.get(q)||0)+1)}for(const [q,s] of K)if(s===1){kn[Math.floor(q/n)]=1;kn[q%n]=1}
 for(let i=0;i<n;i++){if(kn[i]){R[i]=i;continue}const q=Math.round(W[i*3]/ad)*131071+Math.round(W[i*3+2]/ad)*8191+Math.round(W[i*3+1]/ad),e=hu.get(q);if(e===undefined){hu.set(q,i);R[i]=i}else R[i]=e}
 const o=[];for(let t=0;t<I.length;t+=3){const a=R[I[t]],b=R[I[t+1]],c=R[I[t+2]];if(a!==b&&b!==c&&a!==c)o.push(a,b,c)}return o.length<I.length*.6?new T.BufferAttribute(n>65535?new Uint32Array(o):new Uint16Array(o),1):null};
export const seyrekKur=(sc,yakin=220,ad=3)=>{const L=[],b=new T.Box3();sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||o.isSkinnedMesh||!o.frustumCulled||Array.isArray(o.material)||o.material.transparent)return;const g=o.geometry,x=g.index;if(!x||x.count<6000||g.groups.length||g.drawRange.count!==Infinity)return;const N=g.attributes.normal;if(!N)return;let u=0;for(let i=0;i<N.count;i+=17)u+=Math.abs(N.getY(i));if(u/Math.ceil(N.count/17)<.6)return;b.setFromBufferAttribute(g.attributes.position).applyMatrix4(o.matrixWorld);if(Math.max(b.max.x-b.min.x,b.max.z-b.min.z)<25)return;const s=seyrelt(g,o.matrixWorld,ad);if(s)L.push({g,ince:x,kaba:s,x0:b.min.x,x1:b.max.x,z0:b.min.z,z1:b.max.z})});
 return {L,gun(x,z){for(const q of L){const d=Math.hypot(Math.max(q.x0-x,0,x-q.x1),Math.max(q.z0-z,0,z-q.z1)),k=q.g.index===q.kaba?d>yakin-20:d>yakin;q.g.index=k?q.kaba:q.ince}}}};
