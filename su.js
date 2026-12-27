// Su: gol, dere, alabalik havuzlari, sulama havuzu ve selale. Saydam katman 2'de cizilir; derinlik ve arkadaki renk ortak.tDp / ortak.tKr'den okunur
import * as T from 'three';
import {ortak,GUN} from 'grafik';
ortak.sev=ortak.sev||{value:1};
const TAU=Math.PI*2,gv=`vec3(${GUN.toArray().map(v=>v.toFixed(5)).join()})`,IG='#define IGN(p) fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))))\n';
const NG='uniform sampler2D tN;float fb(vec2 p){return texture2D(tN,p*.0625).r;}float vn(vec2 p){return texture2D(tN,p*.015625).g;}\n';
const DR='uniform sampler2D tDp;uniform vec2 rs;',DK='if(gl_FragCoord.z>texture2D(tDp,gl_FragCoord.xy/rs).x+.0000004)discard;',ZD='uniform vec2 nf;float zd(vec2 q){float d=texture2D(tDp,q).x;return (nf.x*nf.y)/(nf.y-(nf.y-nf.x)*d);}';
// ---------------- yuklemede bir kez ekran kartinda uretilen dosenebilir dokular: kopuk (dantel, kabarcik) ve dusen su lifleri
const GUR=`vec2 h2(vec2 p){vec3 q=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));q+=dot(q,q.yzx+33.33);return fract((q.xx+q.yz)*q.zy);}
float vp(vec2 p,vec2 r){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);return mix(mix(h2(mod(i,r)).x,h2(mod(i+vec2(1,0),r)).x,f.x),mix(h2(mod(i+vec2(0,1),r)).x,h2(mod(i+vec2(1,1),r)).x,f.x),f.y);}
float fp(vec2 u,vec2 r,float s){float a=.5,t=0.,w=0.;for(int i=0;i<5;i++){t+=a*vp(u*r+s,r);w+=a;a*=.55;r*=2.;s+=17.;}return t/w;}
vec2 wo(vec2 p,vec2 r){vec2 i=floor(p),f=fract(p);float a=9.,b=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 o=vec2(float(x),float(y)),q=o+h2(mod(i+o,r)+3.7)-f;float d=dot(q,q);if(d<a){b=a;a=d;}else b=min(b,d);}return sqrt(vec2(a,b));}
`;
const dokuYap=(ren,w,h,g)=>{const rt=new T.WebGLRenderTarget(w,h,{depthBuffer:false,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping,anisotropy:4}),s=new T.Scene(),m=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({depthTest:false,depthWrite:false,vertexShader:'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}',fragmentShader:'varying vec2 u;\n'+GUR+g}));m.frustumCulled=false;s.add(m);const e=ren.getRenderTarget();ren.setRenderTarget(rt);ren.render(s,new T.OrthographicCamera(-1,1,1,-1,0,1));ren.setRenderTarget(e);m.material.dispose();m.geometry.dispose();return rt.texture};
let DT=null;const dokular=ren=>DT||(DT={
 kp:dokuYap(ren,512,512,`void main(){vec2 q=u+.035*vec2(fp(u,vec2(5.),1.)-.5,fp(u,vec2(5.),40.)-.5)+.010*vec2(fp(u,vec2(17.),9.)-.5,fp(u,vec2(17.),70.)-.5);vec2 a=wo(q*9.,vec2(9.)),b=wo(q*21.+.5,vec2(21.)),c=wo(q*47.+.3,vec2(47.));
  float l1=1.-smoothstep(.015,.20,a.y-a.x),l2=1.-smoothstep(.02,.26,b.y-b.x),l3=1.-smoothstep(.03,.34,c.y-c.x),m=fp(u,vec2(6.),5.);
  float d=clamp(l1*.75*smoothstep(.25,.65,m)+l2*.55*smoothstep(.75,.35,m)*(.4+.6*l1)+l3*.30*(l1*.7+l2*.5),0.,1.);
  float k=(1.-smoothstep(0.,.55,b.x))*.35+(1.-smoothstep(0.,.55,c.x))*.35+.45*fp(u,vec2(12.),8.);gl_FragColor=vec4(d,clamp(k,0.,1.),fp(u,vec2(7.),12.),1.);}`),
 du:dokuYap(ren,256,512,`void main(){vec2 q=u;q.x+=.018*(fp(u,vec2(4.,3.),2.)-.5);float a=fp(q,vec2(7.,2.),3.),b=fp(q,vec2(22.,3.),11.),c=fp(q,vec2(56.,6.),23.);float s=a*.34+b*.40+c*.36;s=smoothstep(.34,.72,s);
  float k=fp(q,vec2(5.,6.),31.)*.6+fp(q,vec2(19.,17.),37.)*.5;k=smoothstep(.36,.76,k);vec2 w=wo(vec2(q.x*34.,q.y*26.),vec2(34.,26.));gl_FragColor=vec4(s,k,1.-smoothstep(.05,.42,w.x),1.);}`)});
// ---------------- su yuzeyi. tur: 1 gol (duzlemsel yansima), 0 dere (akis boyunca), 2 havuz
export const suKur=({sc,ren,golU,tSu,tKo,gx,gz,GW,UW,sel})=>{const tD=dokular(ren);const urun=[];
const suM=tur=>{const G1=tur===1,D0=tur===0,m=new T.MeshLambertMaterial({color:'#fff',depthTest:false,depthWrite:false});m.onBeforeCompile=s=>{Object.assign(s.uniforms,ortak,golU,{tSu:{value:tSu},tKo:{value:tKo},tKp:{value:tD.kp}});
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec3 ak;varying vec3 vW,vA;').replace('#include <begin_vertex>','#include <begin_vertex>\nvA=ak;vW=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
varying vec3 vW,vA;uniform sampler2D tKr,tY,tSu,tKo,tKp;uniform mat4 mY,projectionMatrix;uniform vec2 fp;uniform float zm,ynV,sev;uniform vec3 gT,gI;uniform vec4 hl[4];vec3 nW;
`+DR+ZD+'\n'+IG+NG+`
vec2 dl(vec2 p){return texture2D(tSu,p).xy-.5;}
// ekrandaki goruntuden yansima: dallar, kayalar, kiyi
vec4 eky(vec3 p,vec3 d,float di){float t=.10+.10*di;for(int i=0;i<13;i++){t*=1.40;vec3 q=p+d*t;if(q.z>-.2)break;vec4 c=projectionMatrix*vec4(q,1.);vec2 u=c.xy/c.w*.5+.5;if(u.x<.004||u.x>.996||u.y<.004||u.y>.996)break;float z=zd(u),f=-q.z;if(z<f&&z>f-(.22+t*.45)){vec2 e=smoothstep(vec2(0.),vec2(.10),min(u,1.-u));return vec4(min(texture2D(tKr,u).rgb,vec3(4.)),e.x*e.y);}}return vec4(0.);}
// yansiyan cevre: gok ile agac/yamac kusagi
vec3 cvr(vec3 R){float ry=max(R.y,.0);vec2 rp=R.xz/(ry+.28);vec3 g=vec3(.56,.68,.76)*(1.-exp(-vec3(.17,.40,1.)/(ry+.12)))*gT;return mix(mix(vec3(.030,.052,.018),vec3(.12,.175,.060),vn(rp*7.))*gI,g,smoothstep(${G1?'.55,.92':'.30,.70'},ry+(fb(rp*4.+3.)-.5)*.7));}
`).replace('#include <map_fragment>',DK+(G1?`if(vW.z>${(gz+13.75).toFixed(2)})discard;`:''))
 .replace('#include <normal_fragment_begin>',`vec2 P=vW.xz;float r=length(P-fp),am=${G1?'exp(-r*.17)':'0.'},uz=length(vViewPosition);vec2 yn=(P-fp)/max(r,.01),g;
 ${D0?`{vec2 a=vec2(vA.y,vA.x);float hz=1.+1.5*vA.z;g=dl(a*vec2(.16,.10)-vec2(0.,zm*.11))*.34+dl(a.yx*vec2(.31,.47)-vec2(zm*.36,0.))*.34+dl(a*vec2(.9,.55)-vec2(0.,zm*.75*hz))*(.20+.9*vA.z);if(uz<14.&&sev>.5)g+=dl(a*vec2(2.3,1.3)-vec2(0.,zm*1.5))*.16*(1.-uz/14.);}`:
 `g=dl(P*.13+vec2(zm*.012,zm*.02))*${G1?'.30':'.16'}+dl(P.yx*.37+vec2(-zm*.03,zm*.021))*${G1?'.25':'.16'}+dl(P*.95+vec2(zm*.05,-zm*.043))*(.10+.4*am);if(uz<12.&&sev>.5)g+=dl(P.yx*2.3-vec2(zm*.07,zm*.09))*(.07+.2*am)*(1.-uz/12.);`}
 ${G1?'g+=yn*am*(.085*cos(r*5.2-zm*4.+3.*vn(P*.8))+.075*cos(r*10.-zm*7.+5.*vn(P*2.)));':''}
 for(int i=0;i<4;i++){float q=length(P-hl[i].xy),t=zm-hl[i].z;if(t<4.){float w=q-t*1.7;g+=(P-hl[i].xy)/max(q,.05)*cos(w*7.)*exp(-w*w*2.2)*exp(-t*1.1)*.55*hl[i].w;}}
 nW=normalize(vec3(-g.x,1.2+uz*.02,-g.y));vec3 normal=normalize((viewMatrix*vec4(nW,0.)).xyz);vec3 nonPerturbedNormal=normal;`)
 .replace('#include <opaque_fragment>',`{vec3 Vv=normalize(cameraPosition-vW);float D=length(cameraPosition-vW),zs=vViewPosition.z,di=IGN(gl_FragCoord.xy+5.588238*fogNear);vec2 uvs=gl_FragCoord.xy/rs;
 vec3 Ld=reflectedLight.directDiffuse,Li=reflectedLight.indirectDiffuse;float gs=clamp(Ld.g*1.9,0.,1.);
 // kirilma: dip rengi, duserken ve donerken sogurulur
 float z0=zd(uvs),k0=max(0.,(z0-zs)*D/zs),d0=k0*max(Vv.y,.02);vec2 kay=(normal.xy-(viewMatrix*vec4(0.,1.,0.,0.)).xy)*.20*min(k0,1.4)/(1.+D*.12);vec2 ur=clamp(uvs+kay,.001,.999);float zb=zd(ur);if(zb<zs+.01){ur=uvs;zb=z0;}
 vec3 dip=cameraPosition-Vv*(D*zb/zs);float dy=max(0.,vW.y-dip.y),yl=min(length(dip-vW),dy*1.55+.02)+dy*.75;vec3 kir=texture2D(tKr,ur).rgb;
 if(D<60.){vec2 kq=(dip.xz+vec2(-.50,.24)*dy)*.17+nW.xz*.05;float yb=clamp(abs(dy-.6)*1.1,0.,3.),k=min(texture2D(tKo,kq+zm*vec2(.011,.008),yb).r,texture2D(tKo,kq*1.13-zm*vec2(.009,.013)+.4,yb).r);kir*=1.+(4.2*k-.20)*exp(-dy*.55)*smoothstep(.02,.22,dy);}
 kir*=vec3(1.04,.985,.86);vec3 sg=${G1?'vec3(.395,.092,.160)':D0?'vec3(.42,.150,.235)':'vec3(.42,.170,.27)'};vec3 gec=exp(-yl*sg);float ke=smoothstep(0.,.045,d0);
 float F=(.02+.98*pow(1.-max(dot(nW,Vv),0.),5.))*ke;vec3 R=reflect(-Vv,nW);R.y=abs(R.y);vec3 yan=cvr(R);
 ${G1?`if(ynV>.5){vec4 yp=mY*vec4(vW,1.);yan=texture2D(tY,clamp(yp.xy/yp.w+nW.xz*vec2(.085,.13),.002,.998)).rgb*vec3(.95,1.03,.90);}`:`if(sev>.5&&D<45.&&F>.03){vec4 e=eky(-vViewPosition,normalize((viewMatrix*vec4(R,0.)).xyz),di);yan=mix(yan,e.rgb,e.a*(1.-smoothstep(30.,45.,D)));}`}
 vec3 sac=${G1?'vec3(.024,.142,.104)':D0?'vec3(.052,.112,.066)':'vec3(.045,.115,.070)'}*(1.-exp(-yl*${G1?'.42':'.62'}));
 // gunes pirltisi: ince dalgalarda
 vec3 hv=normalize(Vv+${gv}),nh=normalize(nW+vec3(1.,0.,1.)*(vec3(dl(P*2.1+vec2(zm*.11,-zm*.07)),0.).xzy+vec3(dl(P.yx*4.7-vec2(zm*.13,zm*.16)),0.).xzy*.8)*.34);float nk=max(dot(nh,hv),0.),pr=(pow(nk,900.)*11.+pow(nk,120.)*.22)*gs*ke*smoothstep(60.,20.,D);
 // kopuk
 float kp=0.,kb=0.;
 ${G1?`{float t=zm*.22,f1=fract(t),f2=fract(t+.5),w=abs(f1*2.-1.);vec2 q=P-fp;q*=1.+.05*sin(atan(q.y,q.x)*5.+zm*.7);float ce=length(q);vec2 y=q/max(ce,.02);vec4 a=texture2D(tKp,(q-y*f1*1.5)*.30),b=texture2D(tKp,(q-y*f2*1.5)*.30+.37);vec3 k=mix(a.rgb,b.rgb,w);kb=k.g;
  float yk=exp(-ce*ce*.42),or=exp(-ce*.50);kp=smoothstep(.30,.95,yk*1.35+(k.g-.42)*.95)+smoothstep(.10,.55,k.r*(or*2.3)+(k.b-.5)*.5-.12)*(1.-yk)*.85*smoothstep(.02,.35,or);kp+=.35*smoothstep(.30,.75,k.r)*smoothstep(.45,.7,k.b)*smoothstep(8.5,3.,ce);}`:
 D0?`{vec2 a=vec2(vA.y,vA.x);float hz=.55+1.3*vA.z;vec4 k=texture2D(tKp,vec2(a.x*.33,a.y*.17-zm*hz*.30)),k2=texture2D(tKp,vec2(a.x*.71+.3,a.y*.30-zm*hz*.62));kb=k2.g;kp=smoothstep(.30,.95,vA.z*(1.05+.8*k.b)+(k2.g-.45)*.9*step(.02,vA.z)-.12)+smoothstep(.28,.8,k.r*.8+k2.r*.45)*smoothstep(.46,.66,k.b)*(.30+.9*vA.z);}`:''}
 // kiyida ince kopuk cizgisi
 {vec3 k=texture2D(tKp,P*.55+vec2(zm*.012,-zm*.009)).rgb;float gd=.055+.035*sin(zm*.7+vn(P*1.5)*9.);kp+=smoothstep(gd,gd*.25,d0)*smoothstep(.0,.012,d0)*smoothstep(.35,.75,k.r+k.b*.45)*${G1?'.42':D0?'.55':'.16'};}
 kp=clamp(kp,0.,.94);vec3 ko=(Ld*.95+Li*1.05)*vec3(.80,.86,.86)*(.70+.45*kb);
 outgoingLight=mix((kir*gec+sac*(Ld+Li))*(1.-F)+yan*F,ko,kp)+vec3(1.,.90,.72)*gI*pr*(1.-kp);}
 #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'suy'+tur;return m};
const ek2=m=>{m.layers.set(2);sc.add(m);urun.push(m);return m};
// ---------------- selale: ust uste perdeler. Parca zamaniyla (dusus suresi) kayan lif dokusu kendiliginden hizlanip uzar
const px=-sel.nz,pz=sel.nx,yol=t=>[sel.v*t,sel.y0-4.9*t*t];
// ortak.sm: kamera selalenin arkasindaki magaradayken 1 (perde arkadan isikli, lifli; sis on planda birikmez)
ortak.sm=ortak.sm||{value:0};const HF=!!window.HAFIF;const kat=(w0,w1,kay,on,toh,yog,cam=0,ya=1)=>{const p=[],u=[],n=[],I=[],nj=34,ni=10;for(let j=0;j<=nj;j++){const t=Math.pow(j/nj,.62)*sel.TT,[o,y]=yol(t),h=t/sel.TT;for(let i=0;i<=ni;i++){const s=i/ni-.5,w=w0+(w1-w0)*Math.pow(h,1.35),x=s*w+kay+.10*Math.sin(h*7+toh)*h,q=o+on*(.3+h)+.12*Math.sin(i*1.9+toh+h*5)*h-Math.abs(s)*Math.abs(s)*.5*w0,e=s*1.5+.25*Math.sin(i*2.1+toh+h*4);p.push(sel.ex+sel.nx*q+px*x,GW+y,sel.ez+sel.nz*q+pz*x);n.push(sel.nx+px*e,.25,sel.nz+pz*e);u.push(s+.5,(sel.y0-y)/sel.y0);if(i&&j){const k=j*(ni+1)+i;I.push(k-ni-2,k-1,k-ni-1,k-ni-1,k-1,k)}}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(I);
 const mal=d=>{const m=new T.MeshLambertMaterial({color:'#fff',transparent:true,depthTest:!d,depthWrite:false,side:T.DoubleSide});m.onBeforeCompile=s=>{Object.assign(s.uniforms,ortak,{tDu:{value:tD.du},to:{value:toh},yo:{value:yog},wo:{value:w1},cm:{value:cam}});
  s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec2 vU;').replace('#include <begin_vertex>','#include <begin_vertex>\nvU=uv;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec2 vU;uniform sampler2D tDu;uniform float to,yo,wo,zm,cm,sm;\n'+DR+NG).replace('#include <map_fragment>',`${d?DK:''}float h=vU.y,s=(vU.x-.5)*2.,ak=sqrt(max(h,.0004))-zm*.82;vec2 q=vec2((vU.x+(vn(vec2(vU.x*7.*wo+to,ak*3.))-.5)*.07*h)*wo,ak);
  vec3 a=texture2D(tDu,vec2(q.x*.34+to*.37,q.y*.42+to)).rgb,b=texture2D(tDu,vec2(q.x*.93+to*.71,q.y*.95+to*.3)).rgb,c=texture2D(tDu,vec2(q.x*1.9+to*.13,q.y*2.1)).rgb;
  float ku=a.g*.62+b.g*.5,ke=1.-smoothstep(.40,1.,abs(s)+(b.r-.5)*.75*(.25+h)),ust=smoothstep(0.,.05+.05*b.r,h);
  float d=smoothstep(.22+.20*h,.86,a.r*.58+b.r*.40+(ku-.5)*.55*h)*ke;d*=mix(1.,.45+.85*smoothstep(.15,.75,ku),smoothstep(.12,.7,h));d=mix(d,d*(.55+.65*c.r)+c.b*.22*ke*h*ku,smoothstep(.25,.9,h)*.85);
  float cg=(1.-smoothstep(.0,.42,h))*cm;d=mix(d,ke*(.22+.55*a.r*b.r),cg*.6);d*=yo*ust*(1.-.35*smoothstep(.93,1.,h));
  diffuseColor=vec4(mix(vec3(.62,.71,.74),vec3(.95,.97,.97),clamp(d*1.15+.25*c.r,0.,1.))*(.80+.35*b.r),clamp(d,0.,.96));
  if(sm>.01){float li=smoothstep(.25,.85,a.r*.5+c.r*.35+b.g*.3);diffuseColor.rgb*=mix(vec3(1.),mix(vec3(.17,.30,.33),vec3(.62,.80,.84),li),sm);diffuseColor.a*=mix(1.,.50+.42*li,sm);}`)
  .replace('#include <lights_lambert_pars_fragment>',T.ShaderChunk.lights_lambert_pars_fragment.replace('float dotNL = saturate( dot( geometryNormal, directLight.direction ) );','float dotNL=.42+.40*dot(geometryNormal,directLight.direction);')).replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};m.customProgramCacheKey=()=>'selale'+d;return m};
 const m=ek2(new T.Mesh(g,mal(1)));m.receiveShadow=true;m.renderOrder=3;if(w1>1&&ya){const y=new T.Mesh(g,mal(0));y.receiveShadow=true;y.layers.set(1);sc.add(y);urun.push(y)}};
// arkadan one: magaranin agzini orten dolgun perde, govde, gevsek dis lifler, yandaki ince kollar
if(!HF)kat(1.0,3.0,.04,-.26,11.6,.95,1,0);kat(1.05,2.45,0,0,1.3,1.10,1);kat(.85,2.9,.05,.20,4.7,1.0);kat(1.2,3.5,-.08,.42,8.1,.70);if(!HF)kat(.8,2.5,.10,.60,15.3,.62,0,0);kat(.26,.62,-1.55,.12,2.2,.85);kat(.14,.44,-2.1,.10,6.4,.66);kat(.16,.52,1.42,.08,9.7,.66);
// damlalar: hiz yonunde uzayan yumusak izler; dipte tacli sicrama
{let sd=5;const rnd=()=>{sd=(sd*1664525+1013904223)>>>0;return sd/4294967296},R=(a,b)=>a+(b-a)*rnd(),N=HF?1500:2300,N1=HF?950:1350,a1=new Float32Array(N*4),a2=new Float32Array(N*4);for(let i=0;i<N;i++){const sp=i>=N1;a1.set([rnd(),(rnd()+rnd()+rnd()-1.5)/1.5,sp?R(0,TAU):R(-.1,.5),sp?1:0],i*4);a2.set([sp?R(.012,.03):R(.010,.026),sp?R(.9,1.6):R(.7,1.5),R(.6,1.6),R(1.1,3.0)],i*4)}
 const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,-1,0,1,1,0,-1,1,0],3));g.setAttribute('a1',new T.InstancedBufferAttribute(a1,4));g.setAttribute('a2',new T.InstancedBufferAttribute(a2,4));g.instanceCount=N;
 const m=ek2(new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{...ortak,E:{value:new T.Vector3(sel.ex,GW,sel.ez)},N:{value:new T.Vector2(sel.nx,sel.nz)},Q:{value:new T.Vector4(sel.y0,sel.v,sel.TT,0)}},vertexShader:`attribute vec4 a1,a2;uniform vec3 E;uniform vec2 N;uniform vec4 Q;uniform float zm,sev;varying float vA;varying vec2 vP;void main(){vec3 o,v;vP=position.xy;if(a1.w<.5){float t=fract(a1.x+zm/Q.z*.86)*Q.z,h=t/Q.z;h*=h;float f=Q.y*t+a1.y*.5*h+a1.z*h,l=a1.y*(.45+1.35*h);o=E+vec3(N.x*f-N.y*l,Q.x-4.9*t*t,N.y*f+N.x*l);v=vec3(N.x*Q.y,-9.8*t,N.y*Q.y);vA=.55*smoothstep(0.,.12,h)*(.35+.65*h);}
 else{float t=fract(a1.x+zm*1.35)/1.35;vec2 y=vec2(cos(a1.z),sin(a1.z));float r=.15+abs(a1.y)*.7+a2.z*t;o=E+vec3(N.x*Q.y*Q.z+y.x*r,a2.w*t-4.9*t*t,N.y*Q.y*Q.z+y.y*r);v=vec3(y.x*a2.z,a2.w-9.8*t,y.y*a2.z);vA=.50*smoothstep(-.02,.06,o.y-E.y)*(1.-t*1.0);}
 vec4 p=viewMatrix*vec4(o,1.);vec2 d=(viewMatrix*vec4(v,0.)).xy;float hz=length(d);d=hz>.01?d/hz:vec2(0.,1.);float ge=a2.x*(1.+.0*a2.y),bo=ge*a2.y+hz*.011;p.xy+=vec2(-d.y,d.x)*position.x*max(ge,-p.z*.0011)+d*position.y*bo;gl_Position=projectionMatrix*p;if(sev<.5&&fract(a1.x*7.3)>.45)gl_Position=vec4(2.,2.,2.,1.);}`,
 fragmentShader:DR+`varying float vA;varying vec2 vP;uniform vec3 gI;void main(){${DK}float a=max(0.,1.-dot(vP,vP));gl_FragColor=vec4(vec3(.70,.79,.81)*gI,a*a*vA);}`})));m.frustumCulled=false;m.renderOrder=4;
 // su tozu: gurultulu, yumusak, derinlige gore eriyen bulutcuklar; hafif ruzgarla surukleniyor
 const M=HF?22:44,b1=new Float32Array(M*4);for(let i=0;i<M;i++)b1.set([rnd(),R(0,TAU),R(0,1.7),i%3?R(.9,2.1):R(1.6,2.9)],i*4);const g2=new T.InstancedBufferGeometry();g2.setAttribute('position',g.attributes.position);g2.setAttribute('a1',new T.InstancedBufferAttribute(b1,4));g2.instanceCount=M;
 const s=ek2(new T.Mesh(g2,new T.ShaderMaterial({transparent:true,depthTest:false,depthWrite:false,uniforms:{...ortak,E:{value:new T.Vector3(sel.fx,GW,sel.fz)},N:{value:new T.Vector2(sel.nx,sel.nz)}},vertexShader:`attribute vec4 a1;uniform vec3 E;uniform vec2 N;uniform float zm,sev,sm;varying vec2 vP,vQ;varying float vA,vZ;void main(){float t=fract(a1.x+zm*.085);vec3 o=E+vec3(cos(a1.y)*a1.z*(.5+t*1.2)+N.x*t*1.6,.15+t*(a1.w>1.6?1.5:3.0)*fract(a1.y*3.7),sin(a1.y)*a1.z*(.5+t*1.2)+N.y*t*1.6);vec4 p=viewMatrix*vec4(o,1.);vP=position.xy;vQ=position.xy*.9+a1.y*3.1+vec2(zm*.05,-zm*.10);vA=smoothstep(0.,.18,t)*pow(1.-t,1.3)*(a1.w>1.6?.085:.145)*(1.-.94*sm);p.xy+=position.xy*a1.w*(.75+t*1.1);vZ=-p.z;gl_Position=projectionMatrix*p;if(sev<.5&&a1.x>.5)gl_Position=vec4(2.,2.,2.,1.);}`,
 fragmentShader:DR+ZD+NG+`varying vec2 vP,vQ;varying float vA,vZ;uniform vec3 gI;void main(){float f=clamp((zd(gl_FragCoord.xy/rs)-vZ+.35)/.9,0.,1.);if(f<=0.)discard;float a=max(0.,1.-dot(vP,vP)),k=fb(vQ*3.+vP*2.)*.65+fb(vQ*7.)*.45;a*=a*smoothstep(.28,.74,k+a*.25);gl_FragColor=vec4(vec3(.60,.68,.70)*gI,a*vA*f*smoothstep(.3,1.4,vZ));}`})));s.frustumCulled=false;s.renderOrder=5}
return {suM,ek2,urun,sil(){for(const o of urun)sc.remove(o)}}};
// sulama havuzu (b-dunya kurar): yosunlu durgun su, uzerinde gok yansimasi
export const suDurgun=(m,tSu)=>{m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tSu:{value:tSu},zm:ortak.zm,tN:ortak.tN,gT:ortak.gT,gI:ortak.gI});s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;uniform sampler2D tSu;uniform vec3 gT,gI;uniform float zm;\n'+NG).replace('#include <opaque_fragment>',`{vec3 V=normalize(cameraPosition-vW);float ot=smoothstep(.10,.24,diffuseColor.g);vec2 g=((texture2D(tSu,vW.xz*.21+zm*.006).xy-.5)*.10+(texture2D(tSu,vW.zx*.63-zm*.009).xy-.5)*.07)*(1.-ot);vec3 n=normalize(vec3(-g.x,1.,-g.y)),R=reflect(-V,n);float F=(.025+.97*pow(1.-max(dot(n,V),0.),5.))*(1.-ot*.85),y=max(R.y,0.);
 vec3 gk=vec3(.60,.725,.80)*(1.-exp(-vec3(.150,.370,1.)/(y+.12)));float bu=smoothstep(.50,.66,fb(R.xz/(y+.2)*1.6+3.));gk=mix(gk,vec3(.95,.96,.97),bu*.6)*gT;outgoingLight=mix((reflectedLight.directDiffuse+reflectedLight.indirectDiffuse)*.85,gk,F)+vec3(1.,.9,.7)*gI*pow(max(dot(n,normalize(V+${gv})),0.),700.)*8.*(1.-ot)*step(.02,reflectedLight.directDiffuse.g);}
 #include <opaque_fragment>`)};m.customProgramCacheKey=()=>'durgun';m.needsUpdate=true};
