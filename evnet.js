// Evin yuzeylerine yakin ayrinti: renk ve desen ayni kalir (ortalamasi 1 olan ince tane + kucuk kabartma), yalniz ev cevresinde.
// Dunya konumundan orneklenir: duvarda yatay ve dusey, tabanda duz. Uzakta kendiliginden silinir. Malzemeler yuklenirken bir kez degisir
import * as T from 'three';
const N=512,HF=window.HAFIF||0;
const tane=()=>{let s=9241;const r=()=>(s=(s*16807)%2147483647)/2147483647,L=(kx,ky,g,A)=>{const Q=new Float32Array(kx*ky).map(r);for(let y=0;y<N;y++){const Y=y/N*ky,j=Y|0,b=Y-j,B=b*b*(3-2*b),a0=j*kx,a1=(j+1)%ky*kx;for(let x=0;x<N;x++){const X=x/N*kx,i=X|0,a=X-i,C=a*a*(3-2*a),i1=(i+1)%kx,p=Q[a0+i]+(Q[a0+i1]-Q[a0+i])*C,q=Q[a1+i]+(Q[a1+i1]-Q[a1+i])*C;A[y*N+x]+=g*(p+(q-p)*B-.5)}}};
 // R tas ve siva tanesi, G agac damari (dusey), B A: tanenin egimi
 const M=new Float32Array(N*N),W=new Float32Array(N*N);L(16,16,.55,M);L(48,48,.55,M);L(128,128,.62,M);L(256,256,.75,M);L(24,3,.6,W);L(90,5,.8,W);L(256,12,.8,W);L(256,128,.25,W);
 /* ortalama sifir, yayilim ayni */for(const A of [M,W]){let o=0,v=0;for(const q of A)o+=q;o/=A.length;for(const q of A)v+=(q-o)**2;v=Math.sqrt(v/A.length);for(let i=0;i<A.length;i++)A[i]=(A[i]-o)/v}
 const d=new Uint8Array(N*N*4),k=v=>Math.max(0,Math.min(255,Math.round(127.5+v)));for(let y=0,i=0;y<N;y++)for(let x=0;x<N;x++,i++){d[i*4]=k(M[i]*42);d[i*4+1]=k(W[i]*42);d[i*4+2]=k((M[y*N+(x+1)%N]-M[i])*46);d[i*4+3]=k((M[(y+1)%N*N+x]-M[i])*46)}
 const t=new T.DataTexture(d,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=HF>2?2:8;t.needsUpdate=true;return t};
// Oda isigi: kose ve duvar dipleri koyulasir, pencere onu aydinlik, dip los. q: evin kendi ekseninde (u, yukseklik, v), n: ayni eksende yuz yonu
const ODA=`uniform sampler2D evN;uniform vec3 evY,evG;uniform vec4 evE;uniform vec2 evO,evP;
float evAo(vec3 q,vec3 n,vec3 lo,vec3 hi){vec3 k=1.-abs(n),a=k*exp(-(q-lo)/.24),b=k*exp(-(hi-q)/.24),c=k*exp(-(q-lo)/.95),d=k*exp(-(hi-q)/.95);a=1.-.26*clamp(a,0.,1.)-.15*clamp(c,0.,1.);b=1.-.26*clamp(b,0.,1.)-.15*clamp(d,0.,1.);return a.x*a.y*a.z*b.x*b.y*b.z;}
float evPn(vec3 q,vec3 n,vec3 c,vec3 m,float A){vec3 d=c-q;float r=dot(d,d);d/=sqrt(r+1e-4);return A*(.12+.88*clamp(dot(n,d),0.,1.))*clamp(-dot(m,d),0.,1.)/(2.2*r+A*.5);}
float evOda(vec3 q,vec3 n){if(q.y<-.05||q.y>3.2||q.z<-4.4||q.z>2.05||q.x<1.8||q.x>15.38)return 1.;float L=0.,o=1.;
 if(q.x<7.2&&q.z>-1.67){o=evAo(q,n,vec3(1.855,0.,-1.61),vec3(7.154,3.08,1.97));L=evPn(q,n,vec3(1.86,1.6,.2),vec3(1.,0.,0.),1.1)+evPn(q,n,vec3(4.275,.95,1.98),vec3(0.,0.,-1.),2.6);}
 else if(q.x>7.36&&q.x<11.09&&q.z>-1.7){o=evAo(q,n,vec3(7.404,0.,-1.65),vec3(11.05,3.08,1.97));L=evPn(q,n,vec3(9.36,1.05,1.98),vec3(0.,0.,-1.),1.9);}
 else if(q.x>11.26&&q.z>-3.7){o=evAo(q,n,vec3(11.3,0.,-3.65),vec3(15.32,3.08,1.97));L=evPn(q,n,vec3(15.32,1.55,.82),vec3(-1.,0.,0.),2.1);}
 else return q.z>-1.98&&q.z<1.98||q.x>10.9&&q.z>-3.95?.80:1.;
 return o*mix(1.,.90+1.0*min(L,.72),clamp(evG.g,0.,1.));}
`;
// tur: Map(doku kaynagi -> [renk payi, kabartma payi, agac mi]); ek: haritasiz malzemeler icin ayni bilgi. Donen islev: kamera eve yakinken goruntu biraz daha keskin
export const evNet=({sc,AV,tur,ek,ortak})=>{const [cx,cz]=AV.W(5.5,5),R=23,tx={value:tane()},yer={value:new T.Vector3(cx,cz,R)},[ox,oz]=AV.W(0,0),[px,pz]=AV.W(1,0),[qx,qz]=AV.W(0,1),EE={value:new T.Vector4(px-ox,pz-oz,qx-ox,qz-oz)},EO={value:new T.Vector2(ox,oz)},EH={value:AV.Y0},G=new Set(),k=new T.Box3(),c=new T.Vector3();
 // odalarin icindeki esya: hepsi ayni isigi alir
 const icte=()=>{k.getCenter(c);const [u,v]=AV.yerel(c.x,c.z),r=Math.max(k.max.x-k.min.x,k.max.z-k.min.z);return r<9&&u>1.7&&u<15.5&&v>-4.5&&v<2.2&&k.min.y>AV.Y0-.4&&k.min.y<AV.Y0+3.1||r>=9&&r<60&&k.min.x<cx+9&&k.max.x>cx-9&&k.min.z<cz+9&&k.max.z>cz-9};
 sc.traverse(o=>{if(!o.isMesh||o.isSkinnedMesh)return;const m=o.material;if(Array.isArray(m)||G.has(m)||!(m.isMeshLambertMaterial||m.isMeshPhongMaterial)||m.alphaTest||m.transparent)return;let q=ek.get(m)||m.map&&tur.get(m.map.source)||/* avlunun topragi */(/^(ar3|araziC4)/.test(m.customProgramCacheKey())?[.17,.7]:null);
  k.setFromObject(o);if(k.min.x>cx+R||k.max.x<cx-R||k.min.z>cz+R||k.max.z<cz-R)return;if(!q){if(!icte())return;/* kumas, boyali esya */q=m.map?[.075,.75]:[.045,.4]}G.add(m);if(m.map)m.map.anisotropy=Math.max(m.map.anisotropy,HF>2?4:8);
  const on=m.onBeforeCompile,ky=m.customProgramCacheKey.call(m),I=m.isMeshPhongMaterial?'#include <lights_phong_fragment>':'#include <lights_lambert_fragment>',[a,b,ag]=q,P={value:new T.Vector2(a,b)};
  m.onBeforeCompile=function(s,r){on.call(this,s,r);Object.assign(s.uniforms,{evN:tx,evY:yer,evE:EE,evO:EO,evH:EH,evP:P,evG:ortak.gI});s.fragmentShader='uniform float evH;\n'+ODA+s.fragmentShader.replace(I,`{vec3 ew_=cameraPosition-(vec4(vViewPosition,0.)*viewMatrix).xyz;float ek_=1.-smoothstep(evY.z-4.,evY.z,distance(ew_.xz,evY.xy));if(ek_>0.){vec3 eg_=normalize((vec4(normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))),0.)*viewMatrix).xyz);float ed_=step(.7,abs(eg_.y));vec3 et_=ed_>.5?vec3(1.,0.,0.):normalize(vec3(eg_.z,0.,-eg_.x)+1e-6),eb_=ed_>.5?vec3(0.,0.,1.):vec3(0.,1.,0.);vec2 eu_=vec2(dot(ew_,et_),dot(ew_,eb_));vec4 e1_=texture2D(evN,eu_*${ag?'1.35':'1.15'}),e2_=texture2D(evN,eu_*${ag?'.47':'.31'}+.37);float ev_=(e1_.${ag?'g':'r'}-.5)*2.+(e2_.${ag?'g':'r'}-.5)*1.7;diffuseColor.rgb*=1.+ev_*ek_*evP.x;normal=normalize(normal-(viewMatrix*vec4(et_*(e1_.b-.5+(e2_.b-.5)*.8)+eb_*(e1_.a-.5+(e2_.a-.5)*.8),0.)).xyz*ek_*evP.y);
vec3 en_=normalize(cameraPosition-ew_);en_=dot(eg_,en_)<0.?-eg_:eg_;vec2 eq_=ew_.xz-evO;diffuseColor.rgb*=evOda(vec3(dot(eq_,evE.xy),ew_.y-evH,dot(eq_,evE.zw)),vec3(dot(en_.xz,evE.xy),en_.y,dot(en_.xz,evE.zw)));}}
${I}`)};m.customProgramCacheKey=()=>ky+'|en'+(ag?1:0);m.needsUpdate=true});
 return (x,z)=>{const d=Math.hypot(x-cx,z-cz);ortak.evK.value=Math.max(0,Math.min(1,(24-d)/8))}};
