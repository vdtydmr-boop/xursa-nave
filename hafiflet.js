// Zayif kart (HAFIF 2-4) icin yuk azaltma. Hepsi yuklenirken bir kez yapilir, oyun ortasinda karta yeni is cikarmaz
import * as T from 'three';
export const ZAYIFK=window.HAFIF>1;
// ic cozunurluk bastan secilir ve oyun boyunca degismez: calisirken degisince ekran hedefleri silinip yeniden kuruluyordu, en kalabalik yerde (evin onu) kart kopuyordu
export const sabitOlcek=(w,h)=>{const [en,nokta]=[[.62,8e5],[.56,6.4e5],[.5,5e5]][window.HAFIF-2]||[.62,8e5];return Math.max(.3,Math.min(en,Math.sqrt(nokta/Math.max(1,w*h))))};
// izgara biciminde kureler: her ikinci sira ve sutun atilir, bicim kalir
const yarila=g=>{const p=g.parameters,w=p.widthSegments,h=p.heightSegments;if(w%2||h<4)return null;const S=[];for(let i=0;i<=h;i+=2)S.push(i);if(S[S.length-1]!==h)S.push(h);const A=g.attributes,n=(w/2+1)*S.length,o=new T.BufferGeometry();
 for(const k of Object.keys(A)){const a=A[k],s=a.itemSize,B=new a.array.constructor(n*s);let c=0;for(const i of S)for(let j=0;j<=w;j+=2)for(let q=0;q<s;q++)B[c++]=a.array[(i*(w+1)+j)*s+q];o.setAttribute(k,new T.BufferAttribute(B,s,a.normalized))}
 const ix=[],W=w/2+1;for(let i=0;i<S.length-1;i++)for(let j=0;j<w/2;j++){const a=i*W+j+1,b=i*W+j,c=(i+1)*W+j,d=(i+1)*W+j+1;if(i)ix.push(a,b,d);if(i<S.length-2)ix.push(b,c,d)}o.setIndex(ix);return o};
// butun vadiye yayilmis tek kume, bir ucu gorununce hep ciziliyordu: karelere bolunur, uzak kareler gizlenebilir
const bol=(o,ad)=>{const K=new Map(),e=o.instanceMatrix.array;for(let i=0;i<o.count;i++){const k=Math.floor(e[i*16+12]/ad)+','+Math.floor(e[i*16+14]/ad);if(!K.has(k))K.set(k,[]);K.get(k).push(i)}const m=new T.Matrix4(),c=new T.Color();
 for(const L of K.values()){const y=new T.InstancedMesh(o.geometry,o.material,L.length);L.forEach((i,n)=>{o.getMatrixAt(i,m);y.setMatrixAt(n,m);if(o.instanceColor){o.getColorAt(i,c);y.setColorAt(n,c)}});y.castShadow=o.castShadow;y.receiveShadow=o.receiveShadow;y.renderOrder=o.renderOrder;y.layers.mask=o.layers.mask;y.matrixAutoUpdate=o.matrixAutoUpdate;y.computeBoundingSphere();o.parent.add(y)}o.removeFromParent();o.dispose()};
export const hafiflet=sc=>{if(!ZAYIFK)return 0;const B=[],G=new Map();sc.traverse(o=>{if(!o.isInstancedMesh)return;if(o.userData.bol)B.push(o);const g=o.geometry;if(g.type==='SphereGeometry'&&o.count>=40&&g.index&&g.index.count>=360){if(!G.has(g))G.set(g,yarila(g));const y=G.get(g);if(y)o.geometry=y}});for(const o of B)bol(o,60);return B.length+G.size};
