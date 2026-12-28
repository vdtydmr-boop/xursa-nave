// Koyun batisindaki bahceler rota izgarasinin disindadir (v/rota.png x=-209'da biter). Burada yol, bag patikasi ve yokus cizgileri kucuk bir agdir;
// izgaranin rotasina kopru basindaki kapidan (KAPI) eklenir. Arayuz rota.js'inkiyle aynidir
const KAPI=[-210,-248.9],SIN=-209.5,
 YB=[[-210,-248.9],[-220.8,-251.1],[-238,-261],[-253.4,-272.2],[-270.3,-272.7],[-292,-268],[-309,-266],[-325,-262.6],[-344,-261],[-357,-263.5],[-365,-274],[-376,-285],[-383,-295],[-387,-306],[-390,-319],[-396,-330],[-413,-333],[-430,-333.5],[-444,-341],[-458,-340.5]];
export const batiYolKur=(Y,D)=>{const N=[],K=[],ek=(a,b,u=Math.hypot(N[a][0]-N[b][0],N[a][1]-N[b][1]))=>{K[a].push([b,u]);K[b].push([a,u])},hat=L=>{const O=[];let o=-1;for(let i=0;i<L.length;i++){const n=i?Math.max(1,Math.ceil(Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1])/5)):1;for(let k=1;k<=n;k++){const p=i?L[i-1]:L[0],q=[p[0]+(L[i][0]-p[0])*k/n,p[1]+(L[i][1]-p[1])*k/n];N.push(q);K.push([]);O.push(N.length-1);if(o>=0)ek(o,N.length-1);o=N.length-1}}return O};
 const A=D.AR,p=A.P[2],tp=[],pt=[],rm=[];for(let s=0;s<190;s+=5){const q=D.TP.yer(s,0);if(!q||!isFinite(q[0]))break;if(tp.length&&Math.hypot(q[0]-tp.at(-1)[0],q[1]-tp.at(-1)[1])<.5)break;tp.push([q[0],q[1]])}for(let s=0;s<=78;s+=4)pt.push(A.nokta(p,s,0));for(let q=0;q<=29;q+=4)rm.push(A.nokta(p,41.3,q));
 const L=[hat(YB),hat(tp),hat(pt),hat(rm)];for(let a=0;a<L.length;a++)for(let b=a+1;b<L.length;b++){let m=11,e=null;for(const i of L[a])for(const j of L[b]){const u=Math.hypot(N[i][0]-N[j][0],N[i][1]-N[j][1]);if(u<4)ek(i,j);if(u<m){m=u;e=[i,j]}}if(e&&m>=4)ek(...e)}
 // iki nokta arasi: yakin dugumlere baglanip en kisa yol
 const G=new Float32Array(N.length),ge=new Int16Array(N.length),bag=(x,z)=>{const O=[];let m=1e9,e=0;N.forEach((q,i)=>{const u=Math.hypot(q[0]-x,q[1]-z);if(u<m){m=u;e=i}if(u<14)O.push([i,u*1.35])});return O.length?O:[[e,m*1.35]]},
  bul=(ax,az,bx,bz)=>{const d=Math.hypot(ax-bx,az-bz);if(d<9)return [[ax,az],[bx,bz]];G.fill(1e9);ge.fill(-1);const S=new Set();for(const [i,u] of bag(ax,az)){G[i]=u;S.add(i)}const H=new Map(bag(bx,bz));let en=1e9,eb=-1;while(S.size){let k=-1,m=1e9;for(const i of S)if(G[i]<m){m=G[i];k=i}S.delete(k);if(m>=en)break;if(H.has(k)&&m+H.get(k)<en){en=m+H.get(k);eb=k}for(const [j,u] of K[k])if(m+u<G[j]-1e-3){G[j]=m+u;ge[j]=k;S.add(j)}}
   if(eb<0||d*1.35<en*.8)return [[ax,az],[bx,bz]];const O=[[bx,bz]];for(let i=eb;i>=0;i=ge[i])O.unshift(N[i]);O.unshift([ax,az]);return O},
  uzun=R=>{let u=0;for(let i=1;i<R.length;i++)u+=Math.hypot(R[i][0]-R[i-1][0],R[i][1]-R[i-1][1]);return u};
 let RO=null,kip=0,L_=null,t=0,hx=0,hz=0;const PK={x:KAPI[0]+3,z:KAPI[1]},HK=[KAPI[0]+3,KAPI[1]];
 return {get I(){return Y.I},get kez(){return Y.kez},ariyor:()=>kip!==3&&Y.ariyor(),cizgi:()=>kip?RO:Y.cizgi(),ro:()=>kip?RO:Y.ro(),
  gun(dt,P,h,es){const pb=P.x<SIN&&P.x>-1e3,hb=!!h&&h[0]<SIN;if(!h||h.duz||!pb&&!hb){kip=0;L_=null;return Y.gun(dt,P,h,es)}
   kip=pb&&hb?3:pb?2:1;if(kip===1)Y.gun(dt,P,HK,es);else if(kip===2)Y.gun(dt,PK,h,es);
   if(!L_||(t-=dt)<0||Math.hypot(h[0]-hx,h[1]-hz)>1.5){t=.3;hx=h[0];hz=h[1];L_=kip===1?bul(KAPI[0],KAPI[1],h[0],h[1]):kip===2?bul(P.x,P.z,KAPI[0],KAPI[1]):bul(P.x,P.z,h[0],h[1])}
   const e=kip===3?null:Y.ro(),R=kip===3?L_.slice():kip===1?[...(e||[[P.x,P.z],HK]),...L_]:[...L_,...(e||[HK,[h[0],h[1]]])];if(pb)R[0]=[P.x,P.z];R.uz=uzun(R);R.gec=kip===1&&e&&e.gec||[];RO=R},
  ileri(u){if(!kip)return Y.ileri(u);if(!RO)return null;let k=u;for(let q=1;q<RO.length;q++){const a=RO[q-1],b=RO[q],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>=k||q===RO.length-1){const f=Math.min(1,k/(l||1));return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}k-=l}return null}}};
