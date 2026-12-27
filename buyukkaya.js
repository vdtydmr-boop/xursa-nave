// Buyuk kaya: birkac keskin yuzlu blok tek kutlede birlesir, yuzeyi izgaradan cikarilir. Ustu duz, bir yaninda dogal basamaklar
import * as T from 'three';
// B: [x,z,taban,ust,rx,rz,donme] (x,z,y kayanin ortasina ve zeminine gore); toh: tohum; h: izgara adimi; ust yuz neredeyse duzdur
export const kayaBirles=(B,toh,h)=>{let sd=toh;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},R=(a,b)=>a+(b-a)*rn(),f0=[R(0,9),R(0,9),R(0,9),R(0,9)];
 const BL=B.map(([x,z,y0,y1,rx,rz,a,eg=.05])=>{const c=Math.cos(a),s=Math.sin(a),P=[],ry=(y1-y0)/2,my=(y0+y1)/2;const ek=(nx,ny,nz,k)=>{const u=nx*c-nz*s,w=nx*s+nz*c;P.push(nx,ny,nz,Math.hypot(rx*u,ry*ny,rz*w)*k)};
  {const q=R(0,6.28),e=eg*R(.4,1),n=[Math.sin(q)*e,1,Math.cos(q)*e],l=Math.hypot(...n);P.push(n[0]/l,n[1]/l,n[2]/l,ry)}
  const n=9;for(let i=0;i<n;i++){const q=(i+R(-.3,.3))/n*6.283,v=R(-.16,.22),l=Math.hypot(1,v);ek(Math.sin(q)/l,v/l,Math.cos(q)/l,R(.80,.97))}
  for(let i=0;i<5;i++){const q=(i+R(-.35,.35))/5*6.283,v=R(.9,1.5),l=Math.hypot(1,v);ek(Math.sin(q)/l,v/l,Math.cos(q)/l,R(1.04,1.16))}
  return {x,z,my,y1,P:new Float64Array(P),r:Math.max(rx,rz)+.5}});
 const sn=(x,y,z)=>Math.sin(x+f0[0]+1.7*Math.sin(y*.9+f0[1]))*Math.sin(y*1.1+f0[2]+1.3*Math.sin(z+f0[3]))*Math.sin(z*.95+f0[1]+1.5*Math.sin(x*.8));
 let duz=0; // ham() yaninda: noktaya en yakin yuz bir blogun ustu ise 1
 const ham=(x,y,z)=>{let d=9;duz=0;for(const b of BL){const X=x-b.x,Y=y-b.my,Z=z-b.z,u=d+.12+b.r;if(X*X+Z*Z>u*u)continue;const p=b.P,o=X*p[0]+Y*p[1]+Z*p[2]-p[3];if(o>d+.12)continue;let m=-9;for(let i=4;i<p.length;i+=4){const q=X*p[i]+Y*p[i+1]+Z*p[i+2]-p[i+3];if(q>m){m=q;if(m>d+.12)break}}
   const e=Math.max(m,o),w=o-m>.12?1:o-m<-.08?0:(o-m)*5+.4,k=.10,t=Math.max(0,1-Math.abs(d-e)/k);duz+=(w-duz)*(e<d?1-t*.5:t*.5);d=Math.min(d,e)-t*t*k*.25}return d},
 al=(x,y,z)=>{const d=ham(x,y,z);if(d>.26||d<-.26)return d;const w=1-.88*duz;let n=0,f=1.15,a=.095;for(let i=0;i<4;i++){n+=a*(.7-1.7*Math.abs(sn(x*f,y*f*1.3,z*f)));f*=2.1;a*=.5}
  // yatay tabaka izleri
  const kt=y*1.6+.5*Math.sin(x*1.1+z*.7)+f0[2],k=Math.abs(kt-Math.floor(kt)-.5)*2;return d-(n-.035*Math.max(0,1-(1-k)*6))*w};
 let x0=9,x1=-9,y0=9,y1=-9,z0=9,z1=-9;for(const b of BL){x0=Math.min(x0,b.x-b.r);x1=Math.max(x1,b.x+b.r);z0=Math.min(z0,b.z-b.r);z1=Math.max(z1,b.z+b.r);y1=Math.max(y1,b.y1)}for(const b of B)y0=Math.min(y0,b[2]);y0-=.1;y1+=.3;
 const nx=Math.ceil((x1-x0)/h)+1,ny=Math.ceil((y1-y0)/h)+1,nz=Math.ceil((z1-z0)/h)+1,F=new Float32Array(nx*ny*nz),id=(i,j,k)=>(k*ny+j)*nx+i;for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)F[id(i,j,k)]=al(x0+i*h,y0+j*h,z0+k*h);
 const V=[],N=[],HK=new Int32Array(nx*ny*nz).fill(-1),I=[],E=[[0,1],[0,2],[0,4],[1,3],[1,5],[2,3],[2,6],[3,7],[4,5],[4,6],[5,7],[6,7]],e=h*.3,gr=(x,y,z,o=al(x,y,z))=>{const a=al(x+e,y,z)-o,b=al(x,y+e,z)-o,c=al(x,y,z+e)-o,l=Math.sqrt(a*a+b*b+c*c)||1;return [a/l,b/l,c/l,l/e]};
 for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){const c=[];let m=0;for(let q=0;q<8;q++){const v=F[id(i+(q&1),j+(q>>1&1),k+(q>>2))];c.push(v);if(v<0)m|=1<<q}if(!m||m===255)continue;let X=0,Y=0,Z=0,n=0;for(const [a,b] of E){if((c[a]<0)===(c[b]<0))continue;const t=c[a]/(c[a]-c[b]);X+=(a&1)+((b&1)-(a&1))*t;Y+=(a>>1&1)+((b>>1&1)-(a>>1&1))*t;Z+=(a>>2)+((b>>2)-(a>>2))*t;n++}
  let x=x0+(i+X/n)*h,y=y0+(j+Y/n)*h,z=z0+(k+Z/n)*h;const o=al(x,y,z);let g=gr(x,y,z,o);const d=Math.max(-h*.4,Math.min(h*.4,o/Math.max(.5,g[3])));x-=g[0]*d;y-=g[1]*d;z-=g[2]*d;if(Math.abs(d)>h*.22)g=gr(x,y,z);HK[id(i,j,k)]=V.length/3;V.push(x,y,z);N.push(g[0],g[1],g[2])}
 const dort=(a,b,c,d,t)=>{if(a<0||b<0||c<0||d<0)return;t?I.push(a,b,c,a,c,d):I.push(a,c,b,a,d,c)};
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=F[id(i,j,k)]<0;if(a!==F[id(i+1,j,k)]<0)dort(HK[id(i,j-1,k-1)],HK[id(i,j,k-1)],HK[id(i,j,k)],HK[id(i,j-1,k)],a);if(a!==F[id(i,j+1,k)]<0)dort(HK[id(i-1,j,k-1)],HK[id(i-1,j,k)],HK[id(i,j,k)],HK[id(i,j,k-1)],a);if(a!==F[id(i,j,k+1)]<0)dort(HK[id(i-1,j-1,k)],HK[id(i,j-1,k)],HK[id(i,j,k)],HK[id(i-1,j,k)],a)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(V,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);g.userData.kaya=1;g.userData.ust=(x,z)=>{for(let y=y1;y>y0;y-=.06)if(al(x,y,z)<0){let a=y,b=y+.06;for(let i=0;i<7;i++){const m=(a+b)/2;al(x,m,z)<0?a=m:b=m}return a}return -1e9};return g};
