// Selalenin arkasindaki kucuk gizli magara: arazinin altinda kaya oyuk, agzi su perdesiyle ortulu. Yerel: x yana, y su yuzeyinden, z disari
import * as T from 'three';
import {ortak} from 'grafik';import {kayaKur} from 'kaya';
const kis=(v,a,b)=>v<a?a:v>b?b:v,yum=(a,b,x)=>{x=kis((x-a)/(b-a),0,1);return x*x*(3-2*x)},kar=(a,b,t)=>a+(b-a)*t;
const hs=(i,j,k)=>{let h=Math.imul(i,374761393)+Math.imul(j,668265263)+Math.imul(k,1274126177)|0;h=Math.imul(h^h>>>13,1274126177);return ((h^h>>>16)>>>0)/4294967296*2-1};
const gur=(x,y,z)=>{const i=Math.floor(x),j=Math.floor(y),k=Math.floor(z),f=x-i,g=y-j,h=z-k,u=f*f*(3-2*f),v=g*g*(3-2*g),w=h*h*(3-2*h);let s=0;for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(let c=0;c<2;c++)s+=hs(i+a,j+b,k+c)*(a?u:1-u)*(b?v:1-v)*(c?w:1-w);return s};
const smin=(a,b,k)=>{const h=kis(.5+.5*(b-a)/k,0,1);return kar(b,a,h)-k*h*(1-h)},elp=(x,y,z,a,b,c)=>{const p=Math.hypot(x/a,y/b,z/c),q=Math.hypot(x/a/a,y/b/b,z/c/c);return q<1e-6?-Math.min(a,b,c):p*(p-1)/q};
export const selMagara=({sc,DV,H0})=>{const {sel,GW}=DV,hf=!!window.HAFIF,{ex,ez,nx,nz}=sel;
 const W=(x,z)=>[ex+nz*x+nx*z,ez-nx*x+nz*z],Y=(a,b)=>{const X=a-ex,Z=b-ez;return [X*nz-Z*nx,X*nx+Z*nz]};
 // sopanin yaslandigi kaya ve isigin dustugu yer
 const SY=[1.28,-3.05];
 const FL=(x,z)=>.17+.07*gur(x*.9+3,1,z*.9)+.025*gur(x*2.6,4,z*2.6)-.42*yum(1.0,2.5,z)+.10*yum(-1.6,-3.6,z);
 const oyuk=(x,y,z)=>{let d=elp(x,y-.95,z+1.75,2.45,1.95,2.25);d=smin(d,elp(x-.10*Math.sin(z*1.3),y-.62,z-1.25,.98,1.62,2.35),.45);d=smin(d,elp(x-1.35,y-1.15,z+3.1,1.0,1.55,1.05),.3);
   return d+.17*gur(x*1.25,y*1.35,z*1.25+4)+.10*Math.abs(gur(x*2.4+7,y*1.5,z*2.4))*1.2+.045*gur(x*5,y*5.4,z*5)-.05},
  tas=(x,y,z)=>{let d=elp(x+1.55,y-.20,z+2.55,.62,.42,.50);d=Math.min(d,elp(x-1.72,y-.22,z+3.42,.60,.62,.42));d=Math.min(d,elp(x+1.95,y-.12,z+1.1,.36,.26,.42));d=Math.min(d,elp(x-1.6,y-.1,z+.75,.34,.24,.30));return d+.07*gur(x*3+2,y*3.4,z*3)+.02*gur(x*8,y*8,z*8)},
  bos=(x,y,z)=>Math.max(oyuk(x,y,z),(FL(x,z)-y)*.95,-tas(x,y,z)),
  agiz=(x,y,z)=>elp(x,y-.55,z-1.45,1.95,2.25,1.12)+.30*gur(x*1.1+5,y*1.2,z*1.1)+.12*gur(x*2.7,y*3,z*2.7),
  kati=(x,y,z)=>{const [a,b]=W(x,z);return Math.min((y-(H0(a,b)-GW)+.06)*.36,agiz(x,y,z))},f=(x,y,z)=>Math.max(kati(x,y,z),-bos(x,y,z));
 // arazide agiz: oyugun icinde kalan ucgenler cikarilir (kaya cercevesi kenari orter)
 sc.traverse(o=>{if(!o.isMesh||o.isInstancedMesh||!o.geometry.index||!o.receiveShadow||!o.material.isMeshLambertMaterial||o.geometry.attributes.position.count<2500)return;const g=o.geometry;if(!g.boundingSphere)g.computeBoundingSphere();const c=g.boundingSphere;if(Math.hypot(c.center.x-ex,c.center.z-ez)>c.radius+4)return;const p=g.attributes.position,I=g.index.array,N=[];let n=0;for(let i=0;i<I.length;i+=3){let x=0,y=0,z=0;for(let q=0;q<3;q++){const k=I[i+q];x+=p.getX(k)/3;y+=p.getY(k)/3;z+=p.getZ(k)/3}const [a,b]=Y(x,z);if(Math.abs(a)<2.2&&b>.2&&b<3.2&&Math.abs(H0(x,z)-y)<.12&&oyuk(a,y-GW,b)<.10&&y-GW>FL(a,b)-.25){n++;continue}N.push(I[i],I[i+1],I[i+2])}
  if(n){g.setIndex(new T.BufferAttribute(new (N.length&&p.count>65535?Uint32Array:Uint16Array)(N),1))}});
 // yuzey: alan ornekleri uzerinden orgu
 const h=hf?.25:.19,x0=-3.4,ya=-1.5,z0=-5.0,NX=Math.ceil(6.8/h),NY=Math.ceil(5.2/h),NZ=Math.ceil(8.3/h),F=new Float32Array(NX*NY*NZ),id=(i,j,k)=>(k*NY+j)*NX+i;for(let k=0;k<NZ;k++)for(let j=0;j<NY;j++)for(let i=0;i<NX;i++)F[id(i,j,k)]=f(x0+i*h,ya+j*h,z0+k*h);
 const P=[],N=[],C=[],I=[],VI=new Int32Array(NX*NY*NZ).fill(-1);
 for(let k=0;k<NZ-1;k++)for(let j=0;j<NY-1;j++)for(let i=0;i<NX-1;i++){let m=0,sx=0,sy=0,sz=0;const v=(a,b,c)=>F[id(i+a,j+b,k+c)];for(let a=0;a<2;a++)for(let b=0;b<2;b++)for(const [p,q] of [[[0,a,b],[1,a,b]],[[a,0,b],[a,1,b]],[[a,b,0],[a,b,1]]]){const A=v(...p),B=v(...q);if(A<0===B<0)continue;const t=A/(A-B);sx+=p[0]+(q[0]-p[0])*t;sy+=p[1]+(q[1]-p[1])*t;sz+=p[2]+(q[2]-p[2])*t;m++}if(!m)continue;
  const x=x0+(i+sx/m)*h,y=ya+(j+sy/m)*h,z=z0+(k+sz/m)*h;const o_=bos(x,y,z);if(o_>.16&&agiz(x,y,z)>.14)continue;/* arazinin kendi yuzu: orulmez */
  const e=.06,g=[f(x+e,y,z)-f(x-e,y,z),f(x,y+e,z)-f(x,y-e,z),f(x,y,z+e)-f(x,y,z-e)],l=Math.hypot(...g)||1,[X,Z]=W(x,z);VI[id(i,j,k)]=P.length/3;P.push(X,GW+y,Z);const n=[g[0]/l,g[1]/l,g[2]/l];N.push(nz*n[0]+nx*n[2],n[1],-nx*n[0]+nz*n[2]);
  const ic=yum(.30,.06,o_),is=Math.pow(yum(-4.2,2.3,z),1.25)*(1-.30*yum(1.3,2.6,y)*yum(2,0,z)),at=Math.exp(-((x-SY[0]+.15)**2+(z-SY[1]-.1)**2)/.75)*(.35+.65*yum(2.6,.1,y)),k0=kar(1,.16+.86*is,ic),t=.92+.14*gur(x*.8,y*.8,z*.8+20),sr=.5+.5*gur(x*.5,2,z*.5);
  C.push(t*k0*kar(1,.84,ic)+ic*at*1.55,t*k0*kar(.98,.97,ic)+ic*at*1.42,t*k0*kar(.94,1.02+.05*sr,ic)+ic*at*1.12)}
 for(let k=1;k<NZ-1;k++)for(let j=1;j<NY-1;j++)for(let i=1;i<NX-1;i++){const a=F[id(i,j,k)]<0;for(const [e,p,q] of [[[1,0,0],[0,1,0],[0,0,1]],[[0,1,0],[0,0,1],[1,0,0]],[[0,0,1],[1,0,0],[0,1,0]]]){if(a===F[id(i+e[0],j+e[1],k+e[2])]<0)continue;const g=(s,t)=>VI[id(i-p[0]*s-q[0]*t,j-p[1]*s-q[1]*t,k-p[2]*s-q[2]*t)],A=g(0,0),B=g(1,0),D=g(1,1),E=g(0,1);if(A<0||B<0||D<0||E<0)continue;a?I.push(A,B,D,A,D,E):I.push(A,D,B,A,E,D)}}
 const G=new T.BufferGeometry();G.setAttribute('position',new T.Float32BufferAttribute(P,3));G.setAttribute('normal',new T.Float32BufferAttribute(N,3));G.setAttribute('color',new T.Float32BufferAttribute(C,3));G.setIndex(I);
 const km=kayaKur(new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide}),'selmagara',{ornekli:false,olcek:.40,yosun:.75,islak:`(smoothstep(.62,.05,vW.y-${GW.toFixed(3)})*.85+smoothstep(.52,.62,n)*.35)*(.12+.88*smoothstep(.35,1.,vColor.b))`}),mm=new T.Mesh(G,km);mm.castShadow=mm.receiveShadow=true;sc.add(mm);
 // carpisma kutulari: oyugun cevresindeki kaya, ayakla bas arasinda
 {const b=.34;for(let i=-11;i<=11;i++)for(let j=-16;j<=8;j++){const x=i*b,z=j*b,yy=[.45,.85,1.25,1.6];if(!yy.some(y=>f(x,y,z)<-.03))continue;let k=false;for(const [p,q] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]])if(oyuk(x+p*b,1.0,z+q*b)<-.02&&!yy.some(y=>f(x+p*b,y,z+q*b)<-.03))k=true;if(!k)continue;const [X,Z]=W(x,z);DV.engel.push([X,GW,Z,b,b,Math.atan2(-nx,nz),'ev',GW+2.7,-1e9,1])}}
 // catlaktan inen isik: tozlu, yumusak huzme
 const [sx,sz]=W(SY[0]-.12,SY[1]+.16),hz=new T.Mesh(new T.CylinderGeometry(.09,.50,2.6,28,1,true),new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:{zm:ortak.zm,tN:ortak.tN,gu:{value:1}},vertexShader:'varying vec2 u;varying vec3 n,v,w;void main(){u=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);v=-p.xyz;w=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*p;}',fragmentShader:'varying vec2 u;varying vec3 n,v,w;uniform sampler2D tN;uniform float zm,gu;void main(){float k=pow(abs(dot(normalize(n),normalize(v))),2.4),t=texture2D(tN,vec2(w.x+w.z,w.y*.6-zm*.03)*.12).r,p=smoothstep(.74,.84,texture2D(tN,vec2((w.x-w.z)*4.6+zm*.03,w.y*4.6-zm*.07)).g),z=length(v);float a=k*(.25+.75*smoothstep(.2,.8,t))*smoothstep(0.,.40,u.y)*smoothstep(1.,.72,u.y)*smoothstep(.35,1.5,z)+p*k*.22*smoothstep(.8,1.6,z)*smoothstep(5.,2.5,z)*smoothstep(1.,.8,u.y);gl_FragColor=vec4(vec3(1.,.93,.76)*a*.125*gu,1.);}'}));
 hz.position.set(sx,GW+1.38,sz);hz.rotation.set(.07,0,-.10);hz.renderOrder=6;hz.castShadow=false;sc.add(hz);
 let bx=1e9,bz=1e9,bv=false;
 // plan icinde mi (kucuk pay: kenarda yurunur, kamera isini cikinca arazinin ustunu gorur)
 const plan=(x,z)=>{if(Math.abs(x-ex)>5.5||Math.abs(z-ez)>5.5)return false;if(x===bx&&z===bz)return bv;const [a,b]=Y(x,z);bx=x;bz=z;return bv=Math.abs(a)<3&&b>-4.8&&b<2.5&&oyuk(a,.95,b)<.12};
 const S={py:1e9,
  // kamera icerideyse perde ve sis baska cizilir
  gun:c=>{const [a,b]=Y(c.x,c.z);ortak.sm.value=Math.abs(a)<3.2&&b>-5&&c.y<GW+3.2&&(c.y<H0(c.x,c.z)-.3||oyuk(a,Math.min(1,c.y-GW),b)<.2)?yum(2.1,1.0,b):0},
  hz,mm,W,
  // yon: magara ici yonu dunyaya cevirir; f: kayaya uzaklik (eksi: icinde)
  yon:(x,z)=>[nz*x+nx*z,-nx*x+nz*z],f:(x,y,z)=>{const [a,b]=Y(x,z);return f(a,y-GW,b)},
  // y: bakan kisinin yuksekligi. Arazinin ustundeyken magara yok sayilir
  ic:(x,z,y=S.py)=>y<GW+3&&plan(x,z)&&(y<GW+1.3||y<H0(x,z)-.8),
  // perdenin arkasina gecmis mi
  ici:(x,z,y)=>S.ic(x,z,y)&&Y(x,z)[1]<1.1,
  H:(x,z)=>GW+FL(...Y(x,z)),su:(x,z)=>GW+FL(...Y(x,z))<GW-.02?GW:-1e9,
  // kamera icin kaya: iceride ya da agizdayken oyuk disina cikamaz
  kam:(x,y,z)=>{if(Math.abs(x-ex)>5.5||Math.abs(z-ez)>5.5||y>GW+3.4)return false;const [a,b]=Y(x,z);return b<2.6&&b>-4.9&&Math.abs(a)<3.2&&f(a,y-GW,b)<.16&&(plan(x,z)||y<H0(x,z))},
  dip:(x,z,y)=>{if(!S.ic(x,z,y))return 0;const [a,b]=Y(x,z);return yum(2.2,-1.0,b)*(1-.55*Math.exp(-((a-SY[0])**2+(b-SY[1])**2)/1.2))},
  sopa:(()=>{const [x,z]=W(SY[0],SY[1]);return {x,z,y:GW+FL(...SY)}})()};
 return S};
