// Cizim hatti: sis, golge yumusatma, ortam golgesi (AO), zamansal kenar yumusatma ve buyutme (TAAU), isilti, goz uyumu, renk
import * as T from 'three';
import {KEM} from './kemik.js';
// parcalarin ortak golgelendirici degiskenleri
export const ortak={zm:{value:0},rs:{value:new T.Vector2()},tDp:{value:null},tKr:{value:null},tY:{value:null},mY:{value:new T.Matrix4()},nf:{value:new T.Vector2()},tN:{value:null},ynV:{value:0},ys:{value:3},/* evin yakininda ek keskinlik 0-1 */evK:{value:0},
 // gunun saati (zaman.js): gok carpani, kendi rengi olan seylerin carpani, pozlama, (yildiz, bulut), (pencere isigi, yanan pay)
 gT:{value:new T.Vector3(1,1,1)},gI:{value:new T.Vector3(1,1,1)},gcP:{value:1},yl:{value:new T.Vector2(0,1)},pc:{value:new T.Vector2(0,0)}};
export const GUN=new T.Vector3(-.62,.80,.30).normalize();
const gv=`vec3(${GUN.toArray().map(v=>v.toFixed(5)).join()})`,C=T.ShaderChunk,deg=(k,a,b)=>{if(!C[k].includes(a))throw Error('grafik '+k);C[k]=C[k].replace(a,()=>b)};
// ---------------- sis: uzaklik ve yukseklige gore; gunese dogru sicak, tersinde mavi. fogNear = kare sayaci (0: zamansal yumusatma kapali), fogFar = yogunluk
export const SISG=`vec3 sisle(vec3 c,vec3 v,vec3 fc,float yg){float D=length(v);vec3 n=v/max(D,.001);float b=.0042,y=n.y*b*D,F=yg*exp(-clamp(cameraPosition.y-SEV,-60.,400.)*b)*D*(abs(y)>1e-3?(1.-exp(-y))/y:1.);F*=1.-.35*exp(-D*.01);vec3 t=exp(-F*vec3(.74,1.,1.32));float g=max(dot(n,${gv}),0.),h=max(dot(normalize(n.xz+1e-5),normalize(${gv}.xz)),0.);return c*t+mix(fc,vec3(1.02,.84,.60)*min(1.,fc.b/.55),pow(g,5.)*.55+h*h*h*.22)*(1.-t);}
`.replace('SEV','(-20.)');
C.fog_pars_vertex='#ifdef USE_FOG\nvarying vec3 vSis;\n#endif';
C.fog_vertex='#ifdef USE_FOG\nvSis=(vec4(mvPosition.xyz,0.)*viewMatrix).xyz;\n#endif';
C.fog_pars_fragment='#ifdef USE_FOG\nuniform vec3 fogColor;uniform float fogNear,fogFar;varying vec3 vSis;\n'+SISG+'#endif';
C.fog_fragment='#ifdef USE_FOG\ngl_FragColor.rgb=sisle(gl_FragColor.rgb,vSis,fogColor,fogFar);\n#endif';
// zamansal yumusatma aciksa dokular daha keskin orneklenir
deg('map_fragment','texture2D( map, vMapUv )',`texture2D( map, vMapUv
#ifdef USE_FOG
,fogNear>.5?-.6:0.
#endif
)`);
// gokten gelen isik: gunes tarafi daha aydinlik, alttan sicak yansima
deg('lights_pars_begin','vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );',`vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
	vec3 gs_=(viewMatrix*vec4(${gv},0.)).xyz;irradiance*=1.+.24*dot(normal,gs_);irradiance+=vec3(.20,.135,.07)*min(1.,hemiLight.skyColor.b)*max(1.-abs(dotNL),0.);`);
// golge: her karede donen 6 ornek (zamansal yumusatma birlestirir); kapaliyken dortlu yumusak ornek
{const k='shadowmap_pars_fragment',c=C[k],a=c.indexOf('#if defined( SHADOWMAP_TYPE_PCF )'),b=c.indexOf('#elif defined( SHADOWMAP_TYPE_PCF_SOFT )');if(a<0||b<0)throw Error('golge');C[k]=c.slice(0,a)+`#if defined( SHADOWMAP_TYPE_PCF )
vec2 ts_=1./shadowMapSize;float z_=shadowCoord.z;bool dn_=false;
#ifdef USE_FOG
if(fogNear>.5){dn_=true;float a_=6.2832*fract(52.9829189*fract(dot(gl_FragCoord.xy+5.588238*mod(fogNear,64.),vec2(.06711056,.00583715)))),s_=0.;for(int i=0;i<6;i++){float q_=a_+float(i)*2.39996;s_+=texture2DCompare(shadowMap,shadowCoord.xy+vec2(cos(q_),sin(q_))*sqrt((float(i)+.5)/6.)*2.1*ts_,z_);}shadow=s_/6.;}
#endif
if(!dn_){vec2 uv_=shadowCoord.xy*shadowMapSize-.5,f_=fract(uv_),b_=(floor(uv_)+.5)*ts_;
shadow=mix(mix(texture2DCompare(shadowMap,b_,z_),texture2DCompare(shadowMap,b_+vec2(ts_.x,0.),z_),f_.x),mix(texture2DCompare(shadowMap,b_+vec2(0.,ts_.y),z_),texture2DCompare(shadowMap,b_+ts_,z_),f_.x),f_.y);}
`+c.slice(b)}
// cizim duzeyi: 0 nizm (tek gecis), 1 navin, 2 bilind. Ayrinti yogunlugu buna bakabilir; duzey degisince lod listeleri yeniden dizilir
ortak.sev={value:1};
// ---------------- ekran gecisleri
const VS='varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',LU='float lu(vec3 c){return dot(c,vec3(.2126,.7152,.0722));}\n',HL='#define IGN(p) fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))))\n';
// gorunen renk: golgeleri acik, isiklari yumusak film egrisi; cig yesiller biraz soldurulur
const RENK=LU+`vec3 egri(vec3 x){const float P=1.,a=1.02,m=.24,l=.34,c=1.18,b=0.;float l0=(P-m)*l/a,S0=m+l0,S1=m+a*l0,C2=a*P/(P-S1),CP=-C2/P;vec3 w0=1.-smoothstep(0.,m,x),w2=step(m+l0,x),w1=1.-w0-w2,T_=m*pow(x/m,vec3(c))+b,S=P-(P-S1)*exp(CP*(x-S0)),L=m+a*(x-m);return T_*w0+L*w1+S*w2;}
vec3 renkle(vec3 c){float y=lu(c);c=max(mix(vec3(y),c,1.07-.24*smoothstep(0.,.30,(c.g-c.r*.8-c.b*.2)/max(c.g,1e-3))*smoothstep(.15,.5,(c.g-c.b)/max(c.g,1e-3))),0.);c=egri(c);float k=lu(c);c*=mix(vec3(.96,.99,1.05),vec3(1.022,1.004,.972),smoothstep(.05,.72,k));return clamp(c,0.,1.);}
`;
// insan ve hayvanlarin kokleri: onceki karedeki pozlari saklanir, zamansal yumusatma her noktayi kendi hareketiyle izler (iz ve titreme olmaz)
export const hareketli=new Set();
// gorunmeyen kisinin ve hayvanin kemikleri her karede bosuna hesaplanmaz
export const gizliDur=function(f){if(this.visible)T.Object3D.prototype.updateMatrixWorld.call(this,f)};
export const hatKur=({ren,sc,cam,oyuncu})=>{
const hf={type:T.HalfFloatType,depthBuffer:false},rt1=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthTexture:new T.DepthTexture(4,4,T.UnsignedIntType)}),rt2=new T.WebGLRenderTarget(4,4,{type:T.HalfFloatType,depthBuffer:true,stencilBuffer:true}),
 [ao,hizT]=[0,1].map(()=>new T.WebGLRenderTarget(4,4,{...hf,format:T.RGFormat,minFilter:T.NearestFilter,magFilter:T.NearestFilter})),gc=[0,1].map(()=>new T.WebGLRenderTarget(4,4,hf)),pr=[0,1,2,3,4].map(()=>new T.WebGLRenderTarget(4,4,hf)),oz=[0,1].map(()=>new T.WebGLRenderTarget(1,1,hf));
const qs=new T.Scene(),qc=new T.OrthographicCamera(-1,1,1,-1,0,1),qd=new T.Mesh(new T.PlaneGeometry(2,2));qd.frustumCulled=false;qs.add(qd);
const qm=(f,u,o={})=>new T.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:u,vertexShader:VS,fragmentShader:'varying vec2 u;\n'+f,...o}),v2=()=>({value:new T.Vector2()}),v4=()=>({value:new T.Vector4()}),pas=(m,h)=>{qd.material=m;ren.setRenderTarget(h);ren.render(qs,qc)};
const pj=v4(),nf=ortak.nf,px=v2(),kare={value:0},DR='uniform sampler2D tD;uniform vec2 nf,px;uniform vec4 pj;uniform float kare;float zl(float d){return nf.x*nf.y/(nf.y-d*(nf.y-nf.x));}float zd(vec2 p){return zl(texture2D(tD,p).x);}\n';
const ort=n=>qm(HL+DR+`vec3 yer(vec2 p){return vec3((p*2.-1.+pj.zw)*pj.xy,1.)*zd(p);}
void main(){vec2 u0=(floor(gl_FragCoord.xy)*2.+.5)*px;/* tam cozunurlukte belirli bir noktanin ortasi: sinirda yuvarlama cizgi yapar */float zz=zd(u0);if(zz>170.){gl_FragColor=vec4(1.,zz,0.,1.);return;}vec3 p=yer(u0);vec2 dx=vec2(px.x,0.),dy=vec2(0.,px.y);vec3 a=yer(u0+dx)-p,b=p-yer(u0-dx),c=yer(u0+dy)-p,d=p-yer(u0-dy);vec3 X=abs(a.z)<abs(b.z)?a:b,Y=abs(c.z)<abs(d.z)?c:d,n=normalize(cross(Y,X));if(dot(n,p)>0.)n=-n;
 float ph=6.2832*IGN(gl_FragCoord.xy+5.588238*kare),R=mix(1.1,3.2,smoothstep(3.,45.,p.z)),rp=min(R*.5/(pj.y*p.z),.22),s=0.,as=pj.y/pj.x;p-=p*.002;
 for(int i=0;i<${n};i++){float k=(float(i)+.5+.5*fract(ph*3.7))/float(${n}),q=ph+float(i)*2.39996;vec2 o=vec2(cos(q)*as,sin(q))*rp*k*k;vec2 w=(floor((u0+o)/px)+.5)*px;if(w.x<0.||w.x>1.||w.y<0.||w.y>1.)continue;vec3 v=yer(w)-p;float vv=dot(v,v),vn=max(dot(v,n)-.004*p.z,0.)/sqrt(vv+1e-5),f=max(1.-vv/(R*R),0.);s+=vn*f;}
 float A=1.-clamp(s*1.75/float(${n}),0.,1.);gl_FragColor=vec4(mix(A*A,1.,smoothstep(90.,170.,p.z)),zz,0.,1.);}`,{tD:{value:rt1.depthTexture},nf,px,pj,kare});
const aoM=[null,ort(9),ort(16)];
const kop=qm('uniform sampler2D t;void main(){gl_FragColor=texture2D(t,u);}',{t:{value:rt1.texture}});
const kopA=qm(LU+DR+`uniform sampler2D t,tA;uniform vec2 pa;void main(){vec4 c=texture2D(t,u);float z=zd(u),s=0.,w=0.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 q=texture2D(tA,u+vec2(float(i),float(j))*pa).xy;float k=exp(-abs(q.y-z)*18./(z+.3))*(i==0&&j==0?1.6:1.)+1e-4;s+=q.x*k;w+=k;}float A=s/w,l=lu(c.rgb);A=mix(A,1.,smoothstep(.35,1.6,l)*.45);gl_FragColor=vec4(c.rgb*pow(vec3(A),vec3(.84,.98,1.10)),c.a);}`,{t:{value:rt1.texture},tA:{value:ao.texture},tD:{value:rt1.depthTexture},nf,px,pj,kare,pa:v2()});
// hareket gecisi: ekrandaki yer degistirme (9: hareketli bir sey yok). Derinligi sahneninkiyle tutmayan noktalar atilir
const hizM=new T.ShaderMaterial({side:T.DoubleSide,depthTest:false,depthWrite:false,uniforms:{tD:{value:rt1.depthTexture},nf,px,pj,kare,oK:{value:KEM.acik?new Float32Array(16):null},oW:{value:new T.Matrix4()},nV:{value:new T.Matrix4()},oV:{value:new T.Matrix4()}},vertexShader:`#include <common>
#include <skinning_pars_vertex>
uniform mat4 oW,nV,oV;varying vec4 a_,b_;
${KEM.acik?`uniform mat4 oK[${KEM.N}];mat4 oB(float i){return oK[int(i+.5)];}`:`uniform highp sampler2D oK;
mat4 oB(float i){int s=textureSize(oK,0).x,j=int(i+.5)*4,x=j%s,y=j/s;return mat4(texelFetch(oK,ivec2(x,y),0),texelFetch(oK,ivec2(x+1,y),0),texelFetch(oK,ivec2(x+2,y),0),texelFetch(oK,ivec2(x+3,y),0));}`}
void main(){vec3 transformed=position;vec4 o=vec4(position,1.);
#include <skinbase_vertex>
#include <skinning_vertex>
#ifdef USE_SKINNING
o=bindMatrix*o;o=oB(skinIndex.x)*o*skinWeight.x+oB(skinIndex.y)*o*skinWeight.y+oB(skinIndex.z)*o*skinWeight.z+oB(skinIndex.w)*o*skinWeight.w;o.w=1.;
#else
o=oW*o;
#endif
gl_Position=projectionMatrix*modelViewMatrix*vec4(transformed,1.);a_=nV*modelMatrix*vec4(transformed,1.);b_=oV*o;}`,fragmentShader:DR+`varying vec4 a_,b_;void main(){float a=zl(gl_FragCoord.z);if(abs(a-zd(gl_FragCoord.xy*px))>.03+a*.004)discard;gl_FragColor=vec4(b_.w>.01?(a_.xy/a_.w-b_.xy/b_.w)*.5:vec2(0.),0.,1.);}`}),hizS=new T.Scene(),hizO=new WeakMap(),hizL=[],hizR=new T.Color(9,9,9),hizE=new T.Color();hizS.matrixWorldAutoUpdate=false;hizS.overrideMaterial=hizM;
// o: kemikli parcanin iskeleti ya da duz parcanin kendisi; onceki karesi yoksa simdiki poz onceki sayilir
hizM.onBeforeRender=(r,s,c,g,m)=>{const o=m.isSkinnedMesh?m.skeleton:m,sk=o!==m,su=hizM.uniforms;let k=hizO.get(o);if(!k){if(sk&&KEM.acik)k={d:new Float32Array(o.boneMatrices.length),k:-1};else if(sk){if(!o.boneTexture)o.computeBoneTexture();const n=o.boneTexture.image.width,d=new Float32Array(o.boneMatrices.length);k={d,t:new T.DataTexture(d,n,n,T.RGBAFormat,T.FloatType),k:-1}}else k={m:new T.Matrix4(),k:-1};hizO.set(o,k)}if(k.k!==ki&&k.k!==ki-1)yazO(o,k);if(k.s!==ki){k.s=ki;hizL.push(o)}if(sk)su.oK.value=k.t||k.d;else su.oW.value.copy(k.m);hizM.uniformsNeedUpdate=true};
const yazO=(o,k)=>{if(k.d){k.d.set(o.boneMatrices);if(k.t)k.t.needsUpdate=true}else k.m.copy(o.matrixWorld);k.k=ki},hizCiz=()=>{const L=hizS.children=[];for(const g of hareketli){const e=g.matrixWorld.elements;if(g.visible&&g.parent&&g.parent.visible&&(e[12]-cp.x)**2+(e[13]-cp.y)**2+(e[14]-cp.z)**2<800)L.push(g)}ren.getClearColor(hizE);const a=ren.getClearAlpha();ren.setClearColor(hizR,1);ren.setRenderTarget(hizT);ren.clear();ren.setClearColor(hizE,a);if(L.length)ren.render(hizS,cam);for(const o of hizL)yazO(o,hizO.get(o));hizL.length=0};
// zamansal birlestirme: dusuk cozunurluklu titresik kareler tam cozunurlukte birikir. Saydamlik kanali: birikme sayisi / 32, hareketli noktada + 1
const U={tC:{value:rt2.texture},tH:{value:null},tD:{value:rt1.depthTexture},ic:v2(),ji:v2(),oc:v2(),R1:{value:new T.Matrix4()},tV:{value:hizT.texture},nf,px,pj,kare,sf:{value:1}};
const taa=qm(DR+`uniform sampler2D tC,tH,tV;uniform vec2 ic,ji,oc;uniform mat4 R1;uniform float sf;
vec3 ig(vec3 c){c=max(c,0.);c/=1.+max(c.r,max(c.g,c.b));return vec3(dot(c,vec3(.25,.5,.25)),.5*(c.r-c.b),dot(c,vec3(-.25,.5,-.25)));}
vec3 gi(vec3 y){vec3 c=max(vec3(y.x+y.y-y.z,y.x+y.z,y.x-y.y-y.z),0.);return c/max(1.-max(c.r,max(c.g,c.b)),.012);}
vec4 gec(vec2 p){vec2 s=p*oc,t=floor(s-.5)+.5,f=s-t,w0=f*(-.5+f*(1.-.5*f)),w1=1.+f*f*(-2.5+1.5*f),w2=f*(.5+f*(2.-1.5*f)),w3=f*f*(-.5+.5*f),w=w1+w2,o=w2/w;vec2 a=(t-1.)/oc,b=(t+o)/oc,c=(t+2.)/oc;vec4 r=texture2D(tH,vec2(b.x,a.y))*w.x*w0.y+texture2D(tH,vec2(a.x,b.y))*w0.x*w.y+texture2D(tH,b)*w.x*w.y+texture2D(tH,vec2(c.x,b.y))*w3.x*w.y+texture2D(tH,vec2(b.x,c.y))*w.x*w3.y;float k=w.x*w0.y+w0.x*w.y+w.x*w.y+w3.x*w.y+w.x*w3.y;return max(r/k,0.);}
void main(){vec2 p=u*ic-ji,k=floor(p)+.5,d=k-p;vec3 s=vec3(0.),m1=vec3(0.),m2=vec3(0.),mn=vec3(9.),mx=vec3(-9.);float w=0.,wm=0.,dc=1.;vec2 qd=u;
 for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 o=vec2(float(i),float(j)),q=(k+o)/ic;vec3 c=ig(texture2D(tC,q).rgb);vec2 e=d+o;float g=exp(-dot(e,e)*2.6);s+=c*g;w+=g;wm=max(wm,g);m1+=c;m2+=c*c;mn=min(mn,c);mx=max(mx,c);if(i*j!=0||i+j==0){float z0=texture2D(tD,q).x;if(z0<dc){dc=z0;qd=q;}}}
 s/=w;m1/=9.;vec3 sg=sqrt(max(m2/9.-m1*m1,0.));
 vec2 V=texture2D(tV,qd).xy,e=u-V;float hr=step(V.x,5.);if(hr<.5){vec4 g=R1*vec4(u*2.-1.,dc*2.-1.,1.);e=g.w>0.?g.xy/g.w*.5+.5:vec2(-1.);}
 float hz=length((e-u)*oc);if(sf>.5||e.x<0.||e.x>1.||e.y<0.||e.y>1.){gl_FragColor=vec4(gi(s),1./32.+hr);return;}
 float n=texelFetch(tH,ivec2(min(e*oc,oc-1.)),0).a,om=step(.99,n);n=(n-om)*32.;
 // hareketli biri buradan yeni cekildiyse eski renk onundur: bastan basla
 if(om>hr+.5){float y=9.;for(int i=0;i<8;i++){float a=float(i)*.7854;y=min(y,texture2D(tV,u+vec2(cos(a),sin(a))*2.7/ic).x);}if(y>5.){gl_FragColor=vec4(gi(s),1./32.);return;}}
 vec4 H=gec(e);vec3 y=ig(H.rgb);float gm=mix(1.7,1.05,smoothstep(.2,6.,hz));vec3 lo=max(m1-sg*gm,mn-(mx-mn)*.08),hi=min(m1+sg*gm,mx+(mx-mn)*.08),cn=.5*(lo+hi),eh=.5*(hi-lo)+1e-4,v=y-cn,av=abs(v/eh);float mm=max(av.x,max(av.y,av.z));if(mm>1.){y=cn+v/mm;n*=mix(1.,.55,clamp((mm-1.)*.8,0.,1.));}
 float al=max(1./(n+1.),mix(.045,.10,smoothstep(.3,8.,hz)));al=clamp(al*mix(.35,1.,wm),.02,1.);vec3 r=mix(y,s,al);gl_FragColor=vec4(gi(r),min(n+1.,31.)/32.+hr);}`,U);
const as=qm(LU+'uniform sampler2D t;uniform vec2 px;uniform float ilk;vec3 o(vec2 p){vec3 c=min(texture2D(t,p).rgb,vec3(24.));return ilk>.5?c/(1.+lu(c)*.25):c;}void main(){vec3 c=(o(u+px*vec2(-1.,-1.))+o(u+px*vec2(1.,-1.))+o(u+px*vec2(-1.,1.))+o(u+px))*.25;gl_FragColor=vec4(c,1.);}',{t:{value:null},px:v2(),ilk:{value:0}});
const yu=qm('uniform sampler2D t;uniform vec2 px;uniform float g;void main(){vec3 c=texture2D(t,u).rgb*4.+(texture2D(t,u+px*vec2(-1.,0.)).rgb+texture2D(t,u+px*vec2(1.,0.)).rgb+texture2D(t,u+px*vec2(0.,-1.)).rgb+texture2D(t,u+px*vec2(0.,1.)).rgb)*2.+texture2D(t,u-px).rgb+texture2D(t,u+px).rgb+texture2D(t,u+px*vec2(-1.,1.)).rgb+texture2D(t,u+px*vec2(1.,-1.)).rgb;gl_FragColor=vec4(c/16.*g,1.);}',{t:{value:null},px:v2(),g:{value:.9}},{blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,transparent:true});
const gz=qm(LU+'uniform sampler2D t,to;uniform float k;void main(){float s=0.,w=0.;for(int j=0;j<6;j++)for(int i=0;i<8;i++){vec2 p=(vec2(float(i),float(j))+.5)/vec2(8.,6.),q=p-.5;float g=exp(-dot(q,q)*5.);s+=log(max(lu(texture2D(t,p).rgb),.004))*g;w+=g;}s/=w;gl_FragColor=vec4(mix(texture2D(to,vec2(.5)).r,s,k),0.,0.,1.);}',{t:{value:null},to:{value:null},k:{value:1}});
const SON=`${HL}${RENK}uniform float kare;uniform vec2 pc;vec3 bit(vec3 c,vec2 p){vec2 q=p-.5;c*=1.-dot(q,q)*.34;c=renkle(c);c=mix(c*12.92,1.055*pow(max(c,vec3(.0031308)),vec3(1./2.4))-.055,step(.0031308,c));return c+(IGN(gl_FragCoord.xy+kare*3.1)-.5)/255.;}\n`;
const son=qm(SON+`uniform float gcP,evK;uniform sampler2D t,tB,tO;uniform float bl;vec3 al(vec2 p){vec3 c=texture2D(t,p).rgb;return c/(1.+lu(c));}
void main(){vec3 m=al(u),a=al(u+vec2(0.,pc.y)),b=al(u-vec2(0.,pc.y)),c=al(u+vec2(pc.x,0.)),d=al(u-vec2(pc.x,0.)),mn=min(m,min(min(a,b),min(c,d))),mx=max(m,max(max(a,b),max(c,d))),k=sqrt(clamp(min(mn,1.-mx)/max(mx,1e-4),0.,1.))*-(.17+.032*evK);float w=k.g;vec3 o=max(((a+b+c+d)*w+m)/(1.+4.*w),0.);o/=max(1.-lu(o),.02);
 o=mix(o,texture2D(tB,u).rgb*bl,.075);float e=clamp(.235/exp(texture2D(tO,vec2(.5)).r),.86,1.75)*gcP;gl_FragColor=vec4(bit(o*e*1.0,u),1.);}`,{t:{value:null},tB:{value:pr[0].texture},tO:{value:null},bl:{value:.25},kare,pc:v2(),evK:ortak.evK});
// en dusuk ayar: tek gecis kenar yumusatma
const son0=qm(SON+`uniform float evK;uniform sampler2D t;uniform vec2 px;float l(vec3 c){float q=lu(c);return q/(1.+q);}vec3 al(vec2 p){return min(texture2D(t,p).rgb,vec3(6.));}
void main(){vec3 m=al(u),q1=al(u+px*vec2(-.75,-.75)),q2=al(u+px*vec2(.75,-.75)),q3=al(u+px*vec2(-.75,.75)),q4=al(u+px*vec2(.75,.75));float a=l(q1),b=l(q2),c=l(q3),d=l(q4),lm=l(m),mn=min(lm,min(min(a,b),min(c,d))),mx=max(lm,max(max(a,b),max(c,d)));vec2 y=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float r=max((a+b+c+d)*.03,.008),k=1./(min(abs(y.x),abs(y.y))+r);y=clamp(y*k,-5.,5.)*px;vec3 A=.5*(al(u+y*(-.1667))+al(u+y*.1667)),B=A*.5+.25*(al(u-y*.5)+al(u+y*.5));float lb=l(B);vec3 o=(lb<mn||lb>mx)?A:B;vec3 cv=.25*(q1+q2+q3+q4);o=max(o+(o-cv)*(.45+.30*evK),o*.6);gl_FragColor=vec4(bit(o*1.08,u),1.);}`,{t:{value:rt2.texture},px,kare,pc:v2(),evK:ortak.evK});
let sev=1,W=4,H=4,OW=4,OH=4,ki=0,gi=0,oi=0,sif=true;const hal=(i,b)=>{let f=1,r=0;while(i>0){f/=b;r+=f*(i%b);i=Math.floor(i/b)}return r},
 ov=new T.Matrix4(),ovp=new T.Matrix4(),om=new T.Matrix4(),pv=new T.Matrix4(),iv=new T.Matrix4(),t1=new T.Matrix4(),t2=new T.Matrix4(),oc=new T.Vector3(1e9,0,0),cp=new T.Vector3(),v=new T.Vector3();
const boyut=(w,h,ow,oh)=>{W=w;H=h;rt1.setSize(w,h);rt2.setSize(w,h);ortak.rs.value.set(w,h);px.value.set(1/w,1/h);const a=Math.max(1,w>>1),b=Math.max(1,h>>1);if(sev)ao.setSize(a,b);hizT.setSize(sev?w:4,sev?h:4);kopA.uniforms.pa.value.set(1/a,1/b);U.ic.value.set(w,h);
 if(ow!==OW||oh!==OH||sif==='b'){OW=ow;OH=oh;sif=true;if(sev){gc.forEach(r=>r.setSize(ow,oh));let x=ow>>1,y=oh>>1;pr.forEach(r=>{x=Math.max(1,x>>1);y=Math.max(1,y>>1);r.setSize(x,y)})}else[ao,...gc,...pr].forEach(r=>r.setSize(4,4));U.oc.value.set(ow,oh);son.uniforms.pc.value.set(1/ow,1/oh);son0.uniforms.pc.value.set(1/ow,1/oh)}};
let son_t=0;
const ciz=()=>{const P=cam.projectionMatrix,e=P.elements,p8=e[8],p9=e[9],an=performance.now(),dt=Math.min(.1,(an-son_t)/1000);son_t=an;ki++;kare.value=sev?ki%64:0;sc.fog.near=sev?1+ki%64:0;pj.value.set(1/e[0],1/e[5],0,0);
 cp.setFromMatrixPosition(cam.matrixWorld);iv.copy(cam.matrixWorld);
 if(sev){ // kameraya gore onceki kare donusumleri (cift duyarlikli)
  pv.multiplyMatrices(P,cam.matrixWorldInverse);t1.copy(P).invert();t2.multiplyMatrices(iv,t1);U.R1.value.multiplyMatrices(ovp,t2);hizM.uniforms.nV.value.copy(pv);hizM.uniforms.oV.value.copy(ovp);
  const o=oyuncu();
  const atla=cp.distanceTo(oc)>4||v.setFromMatrixPosition(o.m).distanceTo(v2_.setFromMatrixPosition(om))>4;U.sf.value=sif||atla?1:0;if(sif||atla)son_g=1;om.copy(o.m);ovp.copy(pv);oc.copy(cp);sif=false;
  const n=Math.min(32,Math.max(8,Math.round(8*(OW/W)**2))),jx=hal(ki%n+1,2)-.5,jy=hal(ki%n+1,3)-.5;U.ji.value.set(jx,jy);e[8]=p8+2*jx/W;e[9]=p9+2*jy/H;cam.projectionMatrixInverse.copy(P).invert();pj.value.z=2*jx/W;pj.value.w=2*jy/H}
 cam.layers.set(0);ren.setRenderTarget(rt1);ren.clear();ren.render(sc,cam);
 if(sev){hizCiz();pas(aoM[sev],ao);ren.setRenderTarget(rt2);ren.clear();pas(kopA,rt2)}else{ren.setRenderTarget(rt2);ren.clear();pas(kop,rt2)}
 cam.layers.set(2);ren.setRenderTarget(rt2);ren.render(sc,cam);cam.layers.set(0);
 if(!sev){pas(son0,null);return}
 e[8]=p8;e[9]=p9;cam.projectionMatrixInverse.copy(P).invert();
 U.tH.value=gc[gi].texture;gi^=1;pas(taa,gc[gi]);const cik=gc[gi].texture;
 let k=cik,kw=OW,kh=OH;pr.forEach((r,i)=>{as.uniforms.t.value=k;as.uniforms.ilk.value=i?0:1;as.uniforms.px.value.set((i?.5:1)/kw,(i?.5:1)/kh);pas(as,r);k=r.texture;kw=r.width;kh=r.height});
 gz.uniforms.t.value=pr[4].texture;gz.uniforms.to.value=oz[oi].texture;gz.uniforms.k.value=son_g?1:1-Math.exp(-dt*1.6);if(son_g&&++son_g>3)son_g=0;oi^=1;pas(gz,oz[oi]);
 ren.autoClear=false;for(let i=3;i>=0;i--){yu.uniforms.t.value=pr[i+1].texture;yu.uniforms.px.value.set(1/pr[i+1].width,1/pr[i+1].height);pas(yu,pr[i])}
 son.uniforms.gcP=ortak.gcP;son.uniforms.t.value=cik;son.uniforms.tO.value=oz[oi].texture;pas(son,null)};
const v2_=new T.Vector3();let son_g=1;
return {rt1,rt2,boyut,ciz,sev:v=>{if(v!==undefined&&v!==sev){sev=v;zemK.value=v?.62:.9;ortak.sev.value=v;sif='b';boyut(W,H,OW,OH)}return sev},sil:()=>{sif=true}}};
// ---------------- zemin: alti katmanli doku dizisi (renk + yukseklik); katmanlar yukseklige gore kaynasir, kabartma isigi kirar
export const zemT={value:null};
export const ZG=`uniform highp sampler2DArray tZ;uniform float zK;vec3 gX_,gY_;float zh=.5,zD=0.;
const float zL_[6]=float[6](.286,.153,.083,.346,.398,.127);
void zbas(){gX_=dFdx(vW)*zK;gY_=dFdy(vW)*zK;zD=length(vW-cameraPosition);}
vec4 zo(float l,vec2 p,vec2 a,vec2 b,float s,float o){return textureGrad(tZ,vec3(p*s+o,l),a*s,b*s);}
vec4 zq(float l,vec2 p,vec2 a,vec2 b,float s){float f=smoothstep(7.,50.,zD)*.86;vec4 u=zo(l,p.yx,a.yx,b.yx,s*.173,.37);if(f>.85)return u;vec4 n=zo(l,p,a,b,s,0.);float y=dot(u.rgb,vec3(.2126,.7152,.0722))/zL_[int(l)];n.rgb=mix(n.rgb*(.5+.5*clamp(y,.4,1.8)),u.rgb,f);n.a=mix(n.a,u.a,f);return n;}
vec4 zz(float l){return zq(l,vW.xz,gX_.xz,gY_.xz,.36);}
vec4 zkaya(vec3 n){vec3 w=pow(abs(n),vec3(5.));w/=w.x+w.y+w.z;vec4 c=vec4(0.);float t=0.;if(w.z>.06){c+=zq(4.,vW.xy,gX_.xy,gY_.xy,.21)*w.z;t+=w.z;}if(w.x>.06){c+=zq(4.,vW.zy+3.7,gX_.zy,gY_.zy,.21)*w.x;t+=w.x;}if(w.y>.06){c+=zq(4.,vW.xz,gX_.xz,gY_.xz,.21)*w.y;t+=w.y;}c/=t;c.rgb*=vec3(.78,.70,.67);return c;}
void kat(inout vec3 c,inout float h,vec3 n,float nh,float w){float k=w*2.-1.,e=k+(nh-h)*1.7*(1.-abs(k)),t=mix(smoothstep(-.3,.3,e),w,smoothstep(25.,90.,zD));c=mix(c,n,t);h=mix(h,nh,t);}
`;
// malzemeye kabartma ekler (zh: son yukseklik)
export const zemEk=(s,g=.055)=>{s.uniforms.tZ=zemT;s.uniforms.zK=zemK;s.fragmentShader=s.fragmentShader.replace('#include <normal_fragment_maps>',`{float zf=1.-smoothstep(9.,46.,zD);if(zf>0.){vec3 sp=-vViewPosition,X=dFdx(sp),Y=dFdy(sp),r1=cross(Y,normal),r2=cross(normal,X);float dt=dot(X,r1);vec2 dh=vec2(dFdx(zh),dFdy(zh))*${g.toFixed(3)}*zf;vec3 gr=sign(dt)*(dh.x*r1+dh.y*r2);normal=normalize(abs(dt)*normal-gr);}}`)};
export const zemK={value:.62};
export const zemKur=async(ad,url)=>{const N=Math.max((window.HAFIF||0)>3?128:256,1024>>(window.HAFIF||0)),yuk=async n=>{const i=new Image();i.src=url(n);await i.decode();return i},I=await Promise.all(ad.flatMap(n=>[yuk(n+'.jpg'),yuk(n+'_h.jpg')])),d=new Uint8Array(N*N*4*ad.length),c=document.createElement('canvas');c.width=c.height=N;const x=c.getContext('2d',{willReadFrequently:true});
 for(let k=0;k<ad.length;k++){x.drawImage(I[k*2],0,0,N,N);const a=x.getImageData(0,0,N,N).data;x.drawImage(I[k*2+1],0,0,N,N);const b=x.getImageData(0,0,N,N).data,o=k*N*N*4;for(let i=0;i<a.length;i+=4){d[o+i]=a[i];d[o+i+1]=a[i+1];d[o+i+2]=a[i+2];d[o+i+3]=b[i]}}
 const t=new T.DataArrayTexture(d,N,N,ad.length);t.format=T.RGBAFormat;t.type=T.UnsignedByteType;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=6;t.needsUpdate=true;t.onUpdate=()=>{t.image.data=null};zemT.value=t};
// duvar kabartmalari: tas, moloz ve siva dokulu her malzemeye ayni olcekte normal haritasi
export const kabart=async(sc,TX,url)=>{const L=new T.TextureLoader(),E=new Map();await Promise.all([['kesme',1.15],['moloz',1.2],['siva',.9]].map(async([n,g])=>{const t=await L.loadAsync(url(n+'_n.webp'));t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;E.set(TX[n+'.jpg'].source,{t,g})}));
 const G=new Set();sc.traverse(o=>{if(!o.isMesh)return;for(const m of Array.isArray(o.material)?o.material:[o.material]){if(G.has(m)||!m.map||!(m.isMeshLambertMaterial||m.isMeshPhongMaterial)||m.normalMap)continue;G.add(m);const e=E.get(m.map.source);if(!e)continue;m.map.anisotropy=Math.max(4,m.map.anisotropy);let t=e.t;if(m.map.repeat.x!==1||m.map.repeat.y!==1||m.map.rotation||m.map.offset.x||m.map.offset.y){t=e.t.clone();for(const k of ['repeat','offset','center'])t[k].copy(m.map[k]);t.rotation=m.map.rotation;t.needsUpdate=true}m.normalMap=t;m.normalScale=new T.Vector2(e.g,e.g);m.needsUpdate=true}})};
// ---------------- bitkiler: ortak yaprak malzemesi, agac tepesi ve gercek ot yapraklari
const TA=Math.PI*2,ras=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
const isikY=C.lights_lambert_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );','float nd_=dot(geometryNormal,directLight.direction);float dotNL=saturate(nd_*.80+.20);').replace('vec3 irradiance = dotNL * directLight.color;','vec3 irradiance=(vec3(dotNL)+vec3(.62,.60,.22)*saturate(-nd_*.85+.12))*directLight.color;');if(!isikY.includes('nd_*.85'))throw Error('grafik yaprak');
const NOK=`${HL}uniform float ys;\n`,YAK='float vd_=length(vViewPosition);if(vd_<ys&&IGN(gl_FragCoord.xy+5.588238*fogNear)>smoothstep(ys*.35,ys*.95,vd_))discard;\n';
// tn: yaprak yaprak isik yonu (dal dokusunun normal haritasi)
export const yaprakM=(t,at,sal,ek=.0,renkli=false,tn=null)=>{const m=new T.MeshLambertMaterial({map:t,alphaTest:at,side:T.DoubleSide,vertexColors:renkli});m.onBeforeCompile=s=>{s.uniforms.zm=ortak.zm;s.uniforms.ys=ortak.ys;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float zm;').replace('#include <begin_vertex>',`#include <begin_vertex>\n#ifdef USE_INSTANCING\nvec3 ip=vec3(instanceMatrix[3]);float fz=ip.x*.7+ip.z*.9,es=.55+.75*(.5+.5*sin(zm*.55+ip.x*.045+ip.z*.03));transformed.xz+=vec2(sin(zm*1.3+fz+position.y*2.)+.35*sin(zm*4.1+fz*2.+position.x*5.),cos(zm*1.1+fz*1.3+position.x*2.)+.35*sin(zm*3.7+position.z*5.))*es*${sal.toFixed(3)}*${ek?'position.y':'(.4+abs(position.y)*.3)'};\n#endif`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+NOK).replace('#include <map_fragment>',YAK+`#include <map_fragment>
{vec2 tx_=vMapUv*vec2(textureSize(map,0)),a_=dFdx(tx_),b_=dFdy(tx_);float kc_=max(0.,.5*log2(max(dot(a_,a_),dot(b_,b_))));diffuseColor.a*=1.+.20*kc_;${ek?'':'diffuseColor.a*=smoothstep(.10,.48,abs(dot(normalize(cross(dFdx(vViewPosition),dFdy(vViewPosition))),normalize(vViewPosition))));'}if(fogNear>.5)diffuseColor.a+=(IGN(gl_FragCoord.xy+3.7*fogNear)-.5)*(.3+.4*min(1.,kc_*.4));}`).replace('#include <lights_lambert_pars_fragment>',isikY).replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'+(tn?`{vec3 nt_=texture2D(yN,vMapUv).xyz*2.-1.,p1_=-dFdx(vViewPosition),p2_=-dFdy(vViewPosition);vec2 u1_=dFdx(vMapUv),u2_=dFdy(vMapUv);float sg_=sign(u1_.x*u2_.y-u1_.y*u2_.x)*(gl_FrontFacing?1.:-1.);normal=normalize(normal*.85+normalize(p1_*u2_.y-p2_*u1_.y+1e-9)*nt_.x*sg_*1.1+normalize(p2_*u1_.x-p1_*u2_.x+1e-9)*nt_.y*sg_*1.1);}`:''));if(tn){s.uniforms.yN={value:tn};s.fragmentShader='uniform sampler2D yN;\n'+s.fragmentShader}};m.customProgramCacheKey=()=>'yq'+sal+ek+renkli+!!tn;return m};
const gg=(p,n,u,c)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
// agac tepesi: yaprak kumeleri; icler ve altlar koyu. kr: iki kareli yaprak dokusunun karesi (0 yakin, 1 uzak)
export const tacG=(n,bo,yr,kume,s0,kr)=>{const r=ras(s0),R=(a,b)=>a+(b-a)*r(),V=new T.Vector3(),p=[],nn=[],u=[],cc=[],bl=[];for(let i=0;i<kume;i++){const a=R(0,TA),q=Math.sqrt(r());bl.push([Math.cos(a)*q*yr*.88,R(-.55,.80)*yr*(1.05-q*.6),Math.sin(a)*q*yr*.88,yr*R(.24,.46)])}
 for(let i=0;i<n;i++){const b=bl[i%kume],a=R(0,TA),c=R(-.7,1),s=Math.sqrt(1-c*c),D=new T.Vector3(s*Math.cos(a),c,s*Math.sin(a)),sr=R(.50,1.08),O=new T.Vector3(b[0],b[1],b[2]).addScaledVector(D,b[3]*sr),N=O.clone().normalize().multiplyScalar(.5).add(D.clone().multiplyScalar(.65)).add(new T.Vector3(0,.18,0)).normalize(),Y=new T.Vector3(D.x*.8+R(-.4,.4),D.y*.5+R(-.75,.35),D.z*.8+R(-.4,.4)).normalize(),X=new T.Vector3(R(-1,1),R(-.4,.4),R(-1,1)).cross(Y).normalize(),h=bo*R(.7,1.25)/2,gl=Math.min(1,O.length()/yr),w=(.34+.66*Math.min(1,Math.max(0,(gl-.25)/.7)))*(.72+.28*(sr-.5)/.58)*(.80+.20*Math.max(-1,Math.min(1,O.y/yr*1.4)))*R(.88,1.12),sa=R(-.06,.08);for(const [i2,j] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){V.copy(O).addScaledVector(X,i2*h).addScaledVector(Y,j*h);p.push(V.x,V.y,V.z);nn.push(N.x+X.x*i2*.22+Y.x*j*.12,N.y+X.y*i2*.22+Y.y*j*.12,N.z+X.z*i2*.22+Y.z*j*.12);u.push(kr===undefined?(i2+1)/2:((i2+1)/2+kr)/2,(j+1)/2);const k=w*(1+.13*j);cc.push(k*(1+sa),k,k*(1-sa))}}return gg(p,nn,u,cc)};
// agac govdesi: kokte genisler, hafif egri; ustte tepenin icine uzanan kollar
export const govdeG=(s0,kol=6)=>{const r=ras(s0),R=(a,b)=>a+(b-a)*r(),p=[],nn=[],u=[],ix=[],fz=R(0,TA);
 const boru=(P,g0,g1,ks,kok,v0,v1)=>{const o=p.length/3,n=P.length,X=new T.Vector3(1,0,.01),t=new T.Vector3(),Y=new T.Vector3(),N=new T.Vector3();for(let i=0;i<n;i++){t.copy(P[Math.min(i+1,n-1)]).sub(P[Math.max(i-1,0)]).normalize();X.addScaledVector(t,-X.dot(t)).normalize();Y.crossVectors(X,t);const k=i/(n-1),g=g0+(g1-g0)*Math.pow(k,kok?1.5:.8);for(let j=0;j<=ks;j++){const a=j/ks*TA,y=Math.max(0,P[i].y),q=g*(kok?1+Math.exp(-y*5)*(.55+.38*Math.sin(a*4+fz)*Math.exp(-y*2))+.05*Math.sin(a*3+fz+y*2.2):1);N.set(0,0,0).addScaledVector(X,Math.cos(a)).addScaledVector(Y,Math.sin(a));p.push(P[i].x+N.x*q,P[i].y+N.y*q,P[i].z+N.z*q);if(kok)N.y+=.5*Math.exp(-y*5);nn.push(N.x,N.y,N.z);u.push(j/ks*(kok?1:.5),v0+(v1-v0)*k);if(i&&j){const A=o+(i-1)*(ks+1)+j-1,B=A+ks+1;ix.push(A,A+1,B,A+1,B+1,B)}}}};
 const M=y=>new T.Vector3(.13*(Math.sin(y*1.15+fz)-Math.sin(fz)),y,.11*(Math.cos(y*.95+fz*2)-Math.cos(fz*2)));
 const GY=[-.25,.0,.12,.3,.6,1.0,1.5,2.1,2.7,3.3,4.1,5.0],gK=y=>{let i=1;while(i<GY.length-1&&GY[i]<y)i++;return .205-.17*Math.pow((i-1+(y-GY[i-1])/(GY[i]-GY[i-1]))/(GY.length-1),1.5)};boru(GY.map(M),.205,.035,12,1,0,1.25); // gK: o yukseklikte govde yaricapi; dal govdeden ince baslar ki agzi disari tasmasin
 for(let i=0;i<kol;i++){const y=1.55+1.75*(i+R(0,.6))/kol,a=i*2.4+R(-.4,.4),e=R(.55,.95),L=R(1.7,2.5)*(1.1-.12*i/kol),P=[],d=new T.Vector3(Math.cos(a)*Math.cos(e),Math.sin(e),Math.sin(a)*Math.cos(e)),q=M(y);for(let k=0;k<6;k++){P.push(q.clone());q.addScaledVector(d,L/5);d.y+=R(-.06,.16);d.x+=R(-.1,.1);d.z+=R(-.1,.1);d.normalize()}boru(P,Math.min(.088*R(.8,1.15),.78*gK(y)),.016,7,0,.4,.4+L/3.4)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);return g};
// tutun fidesi: ny yaprak, sb boyuna parca, kat 2 ise ortadan katlanir. Alt yapraklar yatik ve sararmis, ustler dik ve taze
export const tutunG=(ny,sb,kat,sn,s0)=>{const r=ras(s0),R=(a,b)=>a+(b-a)*r(),p=[],nn=[],u=[],cc=[];for(let i=0;i<ny;i++){const q=(i+.5)/ny,a=i*2.39996+R(-.25,.25),h=.07+q*.98,L=(.64-.33*q*q)*R(.9,1.1),W=L*.27*sn,e0=.30+.92*q+R(-.1,.1),bk=(1.85-1.05*q)*R(.85,1.15),cx=Math.cos(a),cz=Math.sin(a),yt=R(-.16,.16),fz=R(0,TA),K=.40+.58*q,es=Math.max(0,.28-q)*R(.2,1)*2.2,V=(t,s)=>{const e=e0-bk*t,x=.012+L*(Math.sin(e0)-Math.sin(e))/bk,y=h+L*(Math.cos(e)-Math.cos(e0))/bk,d=Math.abs(s),lf=W*(kat>1?.34*(1-.5*t)*d+.16*Math.sin(t*8+fz+s*1.4)*d*Math.min(1,t*4):0),w=W*s*(kat>1?.94:1),ex=x-Math.sin(e)*lf,ey=y+Math.cos(e)*lf+yt*w,kf=kat>1?.42*s:0;p.push(cx*ex-cz*w,ey,cz*ex+cx*w);const nx=-Math.sin(e)*Math.cos(kf),ny_=Math.cos(e)*Math.cos(kf),ns=-Math.sin(kf);nn.push((cx*nx-cz*ns)*.75+cx*.1,ny_*.75+.42,(cz*nx+cx*ns)*.75+cz*.1);u.push((s+1)/2,t);const k=K*(.80+.34*t);cc.push(k*(1.05+es*.9),k*(1.05+es*.12),k*(.98-es*.3))};
  for(let k=0;k<sb;k++){const A=k/sb,B=(k+1)/sb;for(let j=0;j<kat;j++){const s0_=-1+2*j/kat,s1=-1+2*(j+1)/kat;for(const [t,s] of [[A,s0_],[A,s1],[B,s1],[A,s0_],[B,s1],[B,s0_]])V(t,s)}}}
 if(sb>1)for(let j=0;j<4;j++){const a=j*TA/4,b=a+TA/4;for(const [t,c] of [[0,a],[0,b],[1,b],[0,a],[1,b],[1,a]]){const g=.0150-.0085*t;p.push(Math.cos(c)*g,t*1.10,Math.sin(c)*g);nn.push(Math.cos(c),.2,Math.sin(c));u.push(.5,.3);cc.push(.50+.3*t,.58+.3*t,.55)}}
 return gg(p,nn,u,cc)};
// ot obegi: n yaprak, r yaricap, boy h0-h1, en w, parca sayisi sg; kurumus yaprak orani ku
export const otG=(n,r,h0,h1,w,sg,s0,ku=.3,yat=.5)=>{const q=ras(s0),R=(a,b)=>a+(b-a)*q(),p=[],nn=[],u=[],cc=[];for(let i=0;i<n;i++){const a=R(0,TA),d=Math.sqrt(q())*r,x=Math.cos(a)*d,z=Math.sin(a)*d,b=R(0,TA)*.35+a*.65+R(-.8,.8),h=R(h0,h1)*(1-.35*d/r),ex=Math.cos(b),ez=Math.sin(b),y=h*yat*R(.35,1.25),W=w*R(.7,1.3),kr=q()<ku,t0=R(.82,1.14),ta=kr?[1.30*t0,1.02*t0,.62*t0]:[t0*R(.92,1.08),t0,t0*.9],P=t=>[x+ex*y*t*t,h*(t-.18*t*t*yat),z+ez*y*t*t],E=(k,s)=>{const t=k/sg,c=P(t),e=W*(1-Math.pow(t,1.6))*.5*s;p.push(c[0]-ez*e,c[1],c[2]+ex*e);nn.push(ex*.30-ez*s*.22,.92,ez*.30+ex*s*.22);u.push((s+1)/2,t);const g=.40+.72*Math.pow(t,.8);cc.push(ta[0]*g*(1+.12*t),ta[1]*g,ta[2]*g*(1-.1*t))};for(let k=0;k<sg;k++){E(k,-1);E(k,1);E(k+1,1);if(k<sg-1){E(k,-1);E(k+1,1);E(k+1,-1)}}}return gg(p,nn,u,cc)};
ortak.oy={value:new T.Vector3(1e9,0,0)};
export const otM=(sal=.16)=>{const m=new T.MeshLambertMaterial({side:T.DoubleSide,vertexColors:true});m.onBeforeCompile=s=>{s.uniforms.zm=ortak.zm;s.uniforms.ys=ortak.ys;s.uniforms.oy=ortak.oy;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nuniform float zm;uniform vec3 oy;').replace('#include <project_vertex>',`vec4 mvPosition=vec4(transformed,1.);
#ifdef USE_INSTANCING
mvPosition=instanceMatrix*mvPosition;{vec3 w_=mvPosition.xyz;float t_=uv.y*uv.y,b_=length(instanceMatrix[1].xyz)*position.y,ru=.5+.5*sin(zm*.9+w_.x*.21+w_.z*.13+sin(w_.z*.05+zm*.2)*2.),s_=ru*1.1+.30*sin(zm*3.1+w_.x*1.7+w_.z*2.3)+.12*sin(zm*7.3+w_.x*5.1);mvPosition.xz+=vec2(.86,.5)*s_*${sal.toFixed(3)}*b_*(.4+t_);vec2 d_=w_.xz-oy.xz;float l_=length(d_),i_=max(0.,1.-l_/.72)*step(abs(w_.y-oy.y),1.3)*uv.y;mvPosition.xz+=d_/max(l_,.05)*i_*.30;mvPosition.y-=b_*i_*.72;}
#endif
mvPosition=modelViewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;`);
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+NOK.replace('uniform float ys;','uniform float ys;')).replace('#include <map_fragment>',YAK).replace('#include <lights_lambert_pars_fragment>',isikY).replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};m.customProgramCacheKey=()=>'ot'+sal;return m};
// agac kabugu: boyuna catlaklar
export const govdeM=()=>{const m=new T.MeshLambertMaterial();m.onBeforeCompile=s=>{s.uniforms.tN=ortak.tN;s.uniforms.ys=ortak.ys;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vG;varying float vD,vH;').replace('#include <begin_vertex>','#include <begin_vertex>\nvG=uv;vH=position.y;vD=float(gl_InstanceID)*.137;');s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vG;varying float vD,vH;uniform sampler2D tN;float gh=.5;\n'+NOK).replace('#include <map_fragment>',`float vd_=length(vViewPosition),yk_=ys*smoothstep(1.5,2.2,vH);if(vd_<yk_&&IGN(gl_FragCoord.xy+5.588238*fogNear)>smoothstep(yk_*.35,yk_*.95,vd_))discard;/* tepedeki dallar yakinda yapraklarla birlikte erir, govde kalir */vec2 q=vec2(vG.x,vG.y*1.35);float e=texture2D(tN,vec2(q.x*.25+vD,q.y*.35)).r-.5,a=texture2D(tN,vec2(q.x*1.35+e*.20+vD,q.y*.30)).r,b=texture2D(tN,vec2(q.x*2.9+e*.26,q.y*.90+.4)).r,c=texture2D(tN,vec2(q.x*.9+vD+e*.4,q.y*2.3)).r;gh=clamp(smoothstep(.34,.56,a)*.62+smoothstep(.34,.66,b)*.38,0.,1.)*mix(1.,smoothstep(.29,.43,c),.5);diffuseColor.rgb=mix(vec3(.040,.029,.020),mix(vec3(.21,.165,.115),vec3(.29,.265,.215),smoothstep(.45,.7,texture2D(tN,q*.5+vD).r)),gh*.85+.15*b);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.12,.15,.045),smoothstep(.55,.75,e+.5)*.5*smoothstep(.45,.05,vG.y));`).replace('#include <normal_fragment_maps>','{vec3 sp=-vViewPosition,X=dFdx(sp),Y=dFdy(sp),r1=cross(Y,normal),r2=cross(normal,X);float dt=dot(X,r1);vec2 dh=vec2(dFdx(gh),dFdy(gh))*.03*(1.-smoothstep(8.,30.,length(sp)));normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2));}')};m.customProgramCacheKey=()=>'govde3';return m};
