// Hayvanlar: esek, koyun ve keci. Tek parca kemikli aglar; bicim, doku ve kil arac/hayvan ile elle olculmus kesitlerden uretilir.
import * as T from 'three';
import {ortak,hareketli,gizliDur} from 'grafik';
const ucg=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),url=n=>window.VARLIK?window.VARLIK[n]:'v/'+n,HL='#define IGN(p) fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))))\n';
let K=null;
const TIP={u1:Uint8Array,i1:Int8Array,u2:Uint16Array,i2:Int16Array};
const oku=async n=>{const j=await fetch(url(n)).then(r=>{if(!r.ok)throw Error(n);return r.json()}),b=Uint8Array.from(atob(j.b),c=>c.charCodeAt(0)).buffer,d={};delete j.b;for(const k in j.dizi){const [o,s,t]=j.dizi[k];d[k]=new TIP[t](b,o,s)}
 const geo=on=>{if(!d[on+'p'])return null;const g=new T.BufferGeometry(),f=(a,k)=>{const r=new Float32Array(a.length);for(let i=0;i<r.length;i++)r[i]=a[i]*k;return r};g.setAttribute('position',new T.BufferAttribute(f(d[on+'p'],1/16384),3));g.setAttribute('normal',new T.BufferAttribute(f(d[on+'n'],1/127),3));if(d[on+'u'])g.setAttribute('uv',new T.BufferAttribute(d[on+'u'],2,true));if(d[on+'c'])g.setAttribute('color',new T.BufferAttribute(d[on+'c'],3,true));g.setAttribute('skinIndex',new T.BufferAttribute(d[on+'i'],4));g.setAttribute('skinWeight',new T.BufferAttribute(d[on+'w'],4,true));g.setIndex(new T.BufferAttribute(d[on+'f'],1));return g};
 return Object.assign(j,{geo})};
// ---------------- malzemeler
const RIM='\n{float k_=1.-abs(dot(normalize(vViewPosition),normal));outgoingLight+=diffuseColor.rgb*pow(k_,3.)*(reflectedLight.indirectDiffuse/max(diffuseColor.rgb,vec3(.02))*.55+.05);}\n#include <opaque_fragment>';
// post: normal haritasinin mavi kanali parlaklik; 0.95 ustu islak goz
// ton: [yapagi/post rengi, bas ve bacak rengi]; ayni surude renk cesitliligi (parlaklik kanalinin en alti yapagi)
const postM=(t,n,ton)=>{const m=new T.MeshPhongMaterial({map:t,normalMap:n,specular:'#ffffff',shininess:20});m.onBeforeCompile=s=>{s.uniforms.tN=ortak.tN;s.uniforms.zm=ortak.zm;if(ton){s.uniforms.rY={value:ton[0]};s.uniforms.rB={value:ton[1]}}
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform float zm;uniform vec4 nfs;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
 s.vertexShader=s.vertexShader.replace('uniform vec4 nfs;','');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vP;uniform sampler2D tN;float pr=0.;'+(ton?'uniform vec3 rY,rB;':'')).replace('#include <map_fragment>',`#include <map_fragment>
{float a=texture2D(tN,vP.zy*.62+vP.x*.31).r,b=texture2D(tN,vP.zy*2.3+vP.x*1.7+.3).r;diffuseColor.rgb*=.86+.20*a+.09*b;${ton?'float y_=texture2D(normalMap,vNormalMapUv).z;if(y_<.97)diffuseColor.rgb*=mix(rY,rB,smoothstep(.06,.13,y_));':''}}`).replace('#include <normal_fragment_maps>',`{vec3 q=texture2D(normalMap,vNormalMapUv).xyz;pr=q.z;q.xy=q.xy*2.-1.;q.xy*=1.15;q.z=sqrt(max(.05,1.-dot(q.xy,q.xy)));normal=normalize(tbn*q);}`).replace('#include <specularmap_fragment>','float specularStrength=1.;').replace('#include <lights_phong_fragment>',`BlinnPhongMaterial material;{float g=pr>.95?1.:0.;material.diffuseColor=diffuseColor.rgb;material.specularColor=vec3(1.);material.specularShininess=mix(mix(9.,46.,pr),420.,g);material.specularStrength=mix(.030+.16*pr*pr,1.,g);}`).replace('#include <opaque_fragment>',`if(pr>.95){vec3 r=reflect(-normalize(vViewPosition),normal);r=(vec4(r,0.)*viewMatrix).xyz;float f=.03+.97*pow(1.-max(dot(normalize(vViewPosition),normal),0.),5.);outgoingLight+=mix(vec3(.10,.08,.05),mix(vec3(.75,.80,.85),vec3(.35,.50,.80),clamp(r.y*1.4,0.,1.)),smoothstep(-.12,.10,r.y))*f*1.6;}else{`+RIM.replace('\n#include <opaque_fragment>','}\n#include <opaque_fragment>'))};m.customProgramCacheKey=()=>'post'+(ton?1:0);return m};
// kosum: dokuma ve tahta; sacak ile puskuller saydam kenarli
const TOZ='if(fogNear>.5)diffuseColor.a+=(IGN(gl_FragCoord.xy+3.7*fogNear)-.5)*.3;';
const kosumM=t=>{const m=new T.MeshLambertMaterial({map:t,alphaTest:.45,side:T.DoubleSide});m.onBeforeCompile=s=>{s.uniforms.tN=ortak.tN;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vP;').replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+HL+'varying vec3 vP;uniform sampler2D tN;').replace('#include <map_fragment>',`#include <map_fragment>
{float a=texture2D(tN,vP.zy*.9+vP.x*.5).r;diffuseColor.rgb*=.80+.36*a;${TOZ}}`).replace('#include <normal_fragment_maps>',`{float h=dot(diffuseColor.rgb,vec3(.33))*(1.-smoothstep(3.,9.,length(vViewPosition)));vec3 sp=-vViewPosition,X=dFdx(sp),Y=dFdy(sp),r1=cross(Y,normal),r2=cross(normal,X);float dt=dot(X,r1);vec2 dh=clamp(vec2(dFdx(h),dFdy(h)),-.12,.12)*.010;normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2)*1.);}`).replace('#include <opaque_fragment>',RIM.replace('pow(k_,3.)','pow(k_,3.)*.6'))};m.customProgramCacheKey=()=>'kosum';return m};
// kil kartlari (yele, puskul, kece, tiftik): gri atlas kose rengiyle boyanir
const kilM=(t,at=.38)=>{const m=new T.MeshLambertMaterial({map:t,alphaTest:at,side:T.DoubleSide,vertexColors:true});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+HL).replace('#include <map_fragment>',`#include <map_fragment>
{vec2 tx_=vMapUv*vec2(textureSize(map,0)),a_=dFdx(tx_),b_=dFdy(tx_);diffuseColor.a*=1.+.28*max(0.,.5*log2(max(dot(a_,a_),dot(b_,b_))));${TOZ}}`).replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <opaque_fragment>',RIM)};m.customProgramCacheKey=()=>'kil';return m};
const uzakM=(ton,koyu)=>{const m=new T.MeshLambertMaterial({vertexColors:true});if(ton)m.color.setRGB(ton[0].x,ton[0].y,ton[0].z);if(koyu){m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\ndiffuseColor.rgb=pow(diffuseColor.rgb,vec3(2.1));')};m.customProgramCacheKey=()=>'uzakkoyu'}return m};
// ---------------- yukleme
const dokuY=async(n,renk)=>{const t=await new T.TextureLoader().loadAsync(url(n));t.flipY=false;t.anisotropy=8;if(renk)t.colorSpace=T.SRGBColorSpace;return t};
// suru renkleri: [yapagi, bas ve bacak]
const TON={koyun:[[[1,1,1],[1,1,1]],[[1.06,1.07,1.10],[.50,.46,.48]],[[.95,.89,.80],[1.35,1.30,1.22]],[[.42,.33,.27],[.42,.40,.42]]],keci:[[[.20,.205,.235],[.36,.35,.37]],[[1.15,.72,.48],[.85,.66,.52]],[[.36,.25,.19],[.34,.29,.27]]],kopek:[[[1,1,1],[1,1,1]]]};
const turY=async(ad,kl)=>{const [b,d,n]=await Promise.all([oku('h_'+ad+'.json'),dokuY('h_'+ad+'.webp',1),dokuY('h_'+ad+'_n.webp')]),v=a=>new T.Vector3(...a);return Object.assign(b,{A:b.geo('a'),B:b.geo('b'),T:b.geo('t'),M:TON[ad].map(q=>{const r=q.map(v),t=kilM(kl);t.color.setRGB(...q[0]).multiplyScalar(ad==='koyun'?1.75:1.5);return {A:postM(d,n,r),B:uzakM(r,ad==='kopek'),T:t}})})};
export const hayvanYukle=async()=>{if(K)return;const kd=dokuY('h_kil.webp',1),[eb,ed,en,ko,kl,koyun,keci,kopek]=await Promise.all([oku('h_esek.json'),dokuY('h_esek.webp',1),dokuY('h_esek_n.webp'),dokuY('h_kosum.webp',1),kd,kd.then(k=>turY('koyun',k)),kd.then(k=>turY('keci',k)),kd.then(k=>turY('kopek',k))]);K={koyun,keci,kopek,esek:Object.assign(eb,{A:eb.geo('a'),B:eb.geo('b'),K:eb.geo('k'),AM:postM(ed,en),BM:uzakM(),KM:kosumM(ko),T:eb.geo('t'),TM:kilM(kl)})}};
// ---------------- kurt: kopegin agi; dik kulak, uzun burun, kabarik boyun ve kuyruk. Kili konuma gore boyanir (sirt koyu, karin ve bacak acik)
const kurtTur=E=>{const ix={};E.kemik.forEach((a,i)=>ix[a]=i);const M=E.mafsal,kul=[ix.klkR,ix.klkL],kuy=['kuy1','kuy2','kuy3','kuy4'].map(a=>ix[a]),boy=[ix.boy1,ix.boy2,ix.gog],bas=[ix.bas,ix.cene],
 agir=(g,i,L)=>{const a=g.attributes.skinIndex,w=g.attributes.skinWeight;let t=0;for(let k=0;k<4;k++)if(L.includes(a.getComponent(i,k)))t+=w.getComponent(i,k);return t>1.01?t/255:t},
 bic=g0=>{const g=g0.clone(),p=g.attributes.position,n=g.attributes.normal;for(let i=0;i<p.count;i++){let x=p.getX(i),y=p.getY(i),z=p.getZ(i);const kw=agir(g,i,kul),qw=agir(g,i,kuy),bw=agir(g,i,boy),hw=agir(g,i,bas);
  if(kw>.02){/* sarkik kulak kokunden yukari doner, sivrilir */const m=x>0?M[ix.klkR]:M[ix.klkL],s=x>0?1:-1,a=s*2.05*Math.min(1,kw*1.15),dx=x-m[0],dy=y-m[1],dz=z-m[2],c=Math.cos(a),q=Math.sin(a);x=m[0]+(dx*c-dy*q)*.86-s*.010*kw;y=m[1]+(dx*q+dy*c)*1.05+.004;z=m[2]+dz*.62-.018*kw;const nx=n.getX(i),ny=n.getY(i);n.setXY(i,nx*c-ny*q,nx*q+ny*c)}
  if(qw>.05){/* kuyruk kalin ve uzun */let b=0,m=1e9;for(let k=0;k<3;k++){const A=M[kuy[k]],B=M[kuy[k+1]],l=(B[1]-A[1])**2+(B[2]-A[2])**2,t=kis(((y-A[1])*(B[1]-A[1])+(z-A[2])*(B[2]-A[2]))/l,0,k===2?3:1),Y=A[1]+(B[1]-A[1])*t,Z=A[2]+(B[2]-A[2])*t,d=Math.hypot(x,y-Y,z-Z);if(d<m){m=d;b=[Y,Z,k+t]}}const u=b[2],r=1+1.7*qw*yum(.1,1.1,u)*(1-.55*yum(2.6,3.6,u));x*=r;y=b[0]+(y-b[0])*r-.05*qw*yum(1,3.4,u);z=b[1]+(z-b[1])*r}
  if(bw>.05&&hw<.6){const r=1+.10*bw;x*=r;y+=(y-(.50+(z-.12)*1.0))*.05*bw}
  if(hw>.3&&kw<.05){const u=yum(.43,.56,z);z+=.030*u*hw;x*=1-.17*u*hw;x*=1+.10*(1-u)*yum(.30,.40,z)*hw}
  if(bw<.3&&hw<.2&&qw<.1&&y>.36)x*=.90;p.setXYZ(i,x,y,z)}
  p.needsUpdate=n.needsUpdate=true;return g},
 A=bic(E.A),B=bic(E.B),
 // renk: 0-255
 renk=(g,i)=>{const y=g.attributes.position.getY(i),z=g.attributes.position.getZ(i),ny=g.attributes.normal.getY(i),hw=agir(g,i,bas),kw=agir(g,i,kul),qw=agir(g,i,kuy);let c=ucg([206,190,164],[122,112,98],yum(.34,.54,y+.05*ny));c=ucg(c,[52,48,45],yum(-.05,.55,ny+.25*Math.sin(z*23+y*17)*.4)*yum(.50,.60,y)*(z>.28&&hw<.4?.75:1));if(y<.36)c=ucg(c,[176,150,116],.55);if(hw>.4){c=ucg([168,150,124],[84,76,68],yum(.0,.6,ny));c=ucg(c,[222,210,188],yum(.41,.46,z)*yum(.30,-.15,ny));c=ucg(c,[60,54,49],yum(.45,.52,z)*yum(.45,.8,ny)*.7)}if(kw>.4)c=ucg([112,92,72],[46,40,36],yum(.88,.94,y));if(qw>.3)c=ucg([128,116,100],[32,29,28],Math.max(yum(.34,.24,y),.6*yum(.1,.8,ny)));if(hw>.4&&z>.603&&y>.705)c=[22,20,20];return c};
 // doku: ucgenler konum rengiyle boyanir, ustune kil cizgileri; goz ozgun dokudan alinir
 const im=E.M[0].A.map.image,W=im.width,H=im.height,yp=()=>{const c=document.createElement('canvas');c.width=W;c.height=H;return c},c1=yp(),c2=yp(),a=c1.getContext('2d'),b=c2.getContext('2d',{willReadFrequently:true}),uv=A.attributes.uv,I=A.index.array;let t=31;const R=()=>(t=(t*16807)%2147483647)/2147483647;
 a.fillStyle='#867967';a.fillRect(0,0,W,H);const rk=[];for(let i=0;i<uv.count;i++)rk.push(renk(A,i));
 for(let i=0;i<I.length;i+=3){const q=[I[i],I[i+1],I[i+2]],c=[0,1,2].map(k=>(rk[q[0]][k]+rk[q[1]][k]+rk[q[2]][k])/3|0);a.fillStyle=a.strokeStyle=`rgb(${c})`;a.lineWidth=3*W/512;a.lineJoin='round';a.beginPath();for(const k of q)a.lineTo(uv.getX(k)*W,uv.getY(k)*H);a.closePath();a.stroke();a.fill()}
 // ucgen kenarlari yumusasin
 b.drawImage(c1,0,0,W>>4,H>>4);a.globalAlpha=.55;a.imageSmoothingQuality='high';a.drawImage(c2,0,0,W>>4,H>>4,0,0,W,H);a.globalAlpha=1;
 for(let i=0;i<9000;i++){const x=R()*W,y=R()*H,l=(3+R()*9)*W/512,e=R()*6.3,k=R();a.strokeStyle=k<.55?`rgba(20,17,15,${.10+.24*R()})`:`rgba(240,228,204,${.08+.20*R()})`;a.lineWidth=(.6+R())*W/512;a.beginPath();a.moveTo(x,y);a.lineTo(x+Math.cos(e)*l,y+Math.sin(e)*l);a.stroke()}
 // burun ve goz: kucuk ucgenler yeniden, net
 for(let i=0;i<I.length;i+=3){const q=[I[i],I[i+1],I[i+2]];if(!q.every(k=>rk[k][0]===22))continue;a.fillStyle='#161414';a.beginPath();for(const k of q)a.lineTo(uv.getX(k)*W,uv.getY(k)*H);a.fill()}
 try{const ni=E.M[0].A.normalMap.image,c3=yp(),d=c3.getContext('2d',{willReadFrequently:true});d.drawImage(ni,0,0,W,H);b.drawImage(im,0,0,W,H);const N=d.getImageData(0,0,W,H).data,O=b.getImageData(0,0,W,H).data,Z=a.getImageData(0,0,W,H),z=Z.data;for(let i=0;i<N.length;i+=4){const k=yum(.93,.97,N[i+2]/255);if(k>0){const l=(O[i]+O[i+1]+O[i+2])/765;const g=[190*l+70*l,130*l+40*l,40*l];for(let j=0;j<3;j++)z[i+j]+=(Math.max(8,g[j])-z[i+j])*k}}a.putImageData(Z,0,0)}catch{}
 const tx=new T.CanvasTexture(c1);tx.flipY=false;tx.colorSpace=T.SRGBColorSpace;tx.anisotropy=8;
 {const n=B.attributes.position.count,f=new Float32Array(n*3),C=new T.Color();for(let i=0;i<n;i++){const c=renk(B,i);C.setRGB(c[0]/255,c[1]/255,c[2]/255,T.SRGBColorSpace);f.set([C.r,C.g,C.b],i*3)}B.setAttribute('color',new T.BufferAttribute(f,3))}
 const bir=[new T.Vector3(1,1,1),new T.Vector3(1,1,1)];return {...E,A,B,M:[{A:postM(tx,E.M[0].A.normalMap,bir),B:uzakM(bir)}]}};
// ---------------- iskelet
const iske=(tur,kok)=>{const M=tur.mafsal,b=tur.kemik.map((a,i)=>{const o=new T.Bone(),p=tur.ana[i];o.name=a;if(p<0)o.position.set(...M[i]);else o.position.set(M[i][0]-M[p][0],M[i][1]-M[p][1],M[i][2]-M[p][2]);return o});b.forEach((o,i)=>{const p=tur.ana[i];(p<0?kok:b[p]).add(o)});const s=new T.Skeleton(b,M.map(m=>new T.Matrix4().makeTranslation(-m[0],-m[1],-m[2]))),k={};tur.kemik.forEach((a,i)=>k[a]=b[i]);return {s,b,k}};
const agK=(g,m,s,kok,kur=[0,.92,.12,1.45])=>{const o=new T.SkinnedMesh(g,m);o.bind(s,new T.Matrix4());o.boundingSphere=new T.Sphere(new T.Vector3(kur[0],kur[1],kur[2]),kur[3]);o.receiveShadow=true;kok.add(o);return o};
// ---------------- yuruyus: her ayagin toynak ucu yerde govdenin tersine tam v hizinda gider (kayma yok), havada yay cizer; bacak iki kemikli cozumle hedefe uzanir
const TAU=Math.PI*2,kis=(v,a,b)=>Math.min(b,Math.max(a,v)),yum=(a,b,x)=>{x=kis((x-a)/(b-a),0,1);return x*x*(3-2*x)},kar=(a,b,t)=>a+(b-a)*t,
 ara=(L,v)=>{let i=0;while(i<L.length-2&&v>L[i+1][0])i++;const a=L[i],b=L[i+1],t=kis((v-a[0])/(b[0]-a[0]),0,1);return a.map((q,k)=>q+(b[k]-q)*t)},
 anah=(L,u)=>{let i=0;while(i<L.length-2&&u>L[i+1][0])i++;const a=L[i],b=L[i+1];return kar(a[1],b[1],yum(a[0],b[0],u))};
// hiz, adim boyu, yerde kalma orani, basma sirasi (sol on, sag arka, sag on; sol arka 0), kaldirma on/arka, inip kalkma, bas-kic sallanma
const GT=[[0,.80,.68,.25,.50,.75,.050,.035,.004,.004],[1,1.06,.63,.25,.50,.75,.075,.055,.007,.006],[1.9,1.40,.57,.27,.50,.77,.095,.070,.011,.010],[2.6,1.70,.47,.47,.50,.97,.12,.09,.020,.008],[4.2,2.12,.385,.50,.50,1,.15,.11,.026,.010],[5.2,2.38,.345,.36,.34,.68,.17,.13,.032,.036],[7.5,2.95,.275,.42,.20,.60,.20,.15,.040,.050],[10.5,3.60,.220,.46,.13,.58,.23,.17,.044,.056]];
const HON=[[0,.52],[.27,1.25],[.60,.45],[.88,-.16],[1,-.08]],HAR=[[0,.62],[.30,1.05],[.62,.42],[.88,-.12],[1,-.05]];
const hareket=(tur,I,g0=0)=>{const M=tur.mafsal,Y=tur.yur,k=I.k,ix={};tur.kemik.forEach((a,i)=>ix[a]=i);const P=a=>M[ix[a]],fark=(a,b)=>[P(b)[1]-P(a)[1],P(b)[2]-P(a)[2]],
 bac=['L','R'].flatMap(y=>[0,1].map(ar=>{const A=ar?['but','bal','ayk','abil','atir']:['kur','kol','on','inc','obil','otir'],q=A.map(a=>a+y),tz=Y.burun[ar];return {ar,sag:y==='R',b:q.map(a=>k[a]),p:P(q[0]),v:q.slice(1).map((a,i)=>fark(q[i],a)),tc:[P(q[q.length-1])[1],P(q[q.length-1])[2]-tz],tz,z:tz,y:0,h:0,s:0,e:0}})),
 // dizi sirasi: 0 sol on, 1 sol arka, 2 sag on, 3 sag arka
 g={fz:g0,ph:g0/TAU,gi:0,t:null,son:0,bas:[0,0,0],yer:0,yan:0,otur:null,kd:0};
 // agac: gov (kok altinda) dondurme/oteleme sonrasi bir noktanin yeri (y,z)
 const G=P('gov'),SG=P('sag'),GG=P('gog');let th=0,gy=0,gz=0,ts=0,tg=0;
 const yerle=(b)=>{const c=Math.cos(th),s=Math.sin(th),Q=b.ar?SG:GG,t2=th+(b.ar?ts:tg),c2=Math.cos(t2),s2=Math.sin(t2),y1=Q[1]-G[1],z1=Q[2]-G[2],y2=b.p[1]-Q[1],z2=b.p[2]-Q[2]+(b.ot||0);return [G[1]+gy+y1*c-z1*s+y2*c2-z2*s2,G[2]+gz+y1*s+z1*c+y2*s2+z2*c2,t2]};
 const uz=(b,e,o)=>{const w=b.s,V=b.v;let A,B,C,i=b.ar?0:1;if(b.ar){A=.60*e;B=-.55*e;C=.45*e}else if(e>0){A=-.9*e;B=0;C=0}else{const q=-e;A=.52*q;B=-(.45+.55*w)*q;C=kar(-.45,1.15,w)*q}const a=V[i],d=V[i+1],f=V[i+2],ca=Math.cos(A),sa=Math.sin(A),cb=Math.cos(B),sb=Math.sin(B),cc=Math.cos(C),sc=Math.sin(C);o[0]=a[0]*ca-a[1]*sa+d[0]*cb-d[1]*sb+f[0]*cc-f[1]*sc;o[1]=a[0]*sa+a[1]*ca+d[0]*sb+d[1]*cb+f[0]*sc+f[1]*cc;o[2]=A;o[3]=B;o[4]=C;return Math.hypot(o[0],o[1])},O=[0,0,0,0,0];
 // b.z,b.y toynak ucu; b.h toynak egimi; b.pa bilek egimi
 const coz=b=>{const h=b.h,pa=b.pa,ch=Math.cos(h),sh=Math.sin(h),n=b.v.length,q=b.v[n-1],cp=Math.cos(pa),sp=Math.sin(pa);let Fy=b.y+b.tc[0]*ch-b.tc[1]*sh,Fz=b.z+b.tc[0]*sh+b.tc[1]*ch;Fy+=-(q[0]*cp-q[1]*sp);Fz+=-(q[0]*sp+q[1]*cp);
  b.ot=0;let K=yerle(b),tk=K[2],p=K,ta=tk;if(!b.ar){const r=b.v[0],tm=[b.v.slice(0,4).reduce((a,c)=>a+c[0],0),b.v.slice(0,4).reduce((a,c)=>a+c[1],0)],li=kis(Math.atan2(Fz-K[1],Fy-K[0])-Math.atan2(tm[1],tm[0]),-6.5,6.5),l=Math.atan2(Math.sin(li),Math.cos(li));b.ot=kis(-l*.11*Y.k,-.05,.05);b.b[0].position.z=b.p[2]-GG[2]+b.ot;K=yerle(b);ta=tk+kis(l*.42,-.30,.30);const c=Math.cos(ta),s=Math.sin(ta);p=[K[0]+r[0]*c-r[1]*s,K[1]+r[0]*s+r[1]*c]}
  const dy=Fy-p[0],dz=Fz-p[1],D=Math.hypot(dy,dz);let a=b.ar?-1.35:-1.15,c=b.ar?1.0:.80;for(let i=0;i<13;i++){const m=(a+c)/2;if(uz(b,m,O)<D)a=m;else c=m}uz(b,(a+c)/2,O);const fi=Math.atan2(dz,dy)-Math.atan2(O[1],O[0]),B=b.b;let i=0,on=tk;if(!b.ar){B[0].rotation.x=ta-tk;on=ta;i=1}const R=[fi+O[2],fi+O[3],fi+O[4],pa,h];for(const r of R){B[i].rotation.x=Math.atan2(Math.sin(r-on),Math.cos(r-on));on=r;i++}};
 // toynak ucu yolu
 const adim=(b,p,L,be,H,w,zc)=>{let z,y,h,s;if(p<be){const u=p/be;z=zc+L*(.5-u);y=0;h=yum(.78,1,u)*(b.ar?.62:.52)*w-.08*(1-yum(0,.14,u))*w;s=yum(.90,1,u)*.35;b.yk=Math.sin(Math.PI*u)}else{const u=(p-be)/(1-be),a=zc-L/2,c=zc+L/2,m=-L*(1-be)/be*.55,u2=u*u,u3=u2*u;z=(2*u3-3*u2+1)*a+(u3-2*u2+u)*m+(3*u2-2*u3)*c+(u3-u2)*m;y=H*Math.pow(u,.85)*Math.pow(1-u,1.15)/.247;h=anah(b.ar?HAR:HON,u)*w;s=kar(.35,1,yum(0,.2,u))*(1-yum(.80,1,u));b.yk=0}return [z,y,h,s]};
 const poz=(zem)=>{k.gov.rotation.x=th;k.gov.position.set(G[0]+g.yan,G[1]+gy,G[2]+gz);k.sag.rotation.x=ts;k.gog.rotation.x=tg;for(const b of bac){const y0=b.y;b.y+=zem;coz(b);b.y=y0;b.b[0].rotation.z=-g.yan/(b.p[1])}};
 return {g,bac,k,
  ayar(a,b,c,d,e){th=a;gy=b;gz=c;ts=d;tg=e},poz,
  // dt, v (m/sn), yer: kok'un yere gore yuksekligi (yerel). Donus: inip kalkma (yerel)
  yuru(dt,v,zem){const r=Y.k,vb=v/Math.sqrt(r),q=ara(GT,vb),la=q[1]*r,be=q[2],T=la/Math.max(v,.15);g.ph+=dt/T;g.fz=g.ph*TAU;g.gi=Math.min(1,g.gi+dt*3.2);g.otur=null;const ph=g.ph-Math.floor(g.ph),L=be*la/Y.olc,gl=yum(4.4,5.3,vb),tr=yum(2,2.7,vb)*(1-gl),of=[q[3],0,q[5],q[4]],w=kar(.62,1,yum(.8,4,vb));
   const b2=-Math.cos(2*TAU*(ph-be*.5)),b1=Math.cos(TAU*(ph-.94)),dus=(.004+.014*tr+.026*gl+.010*yum(1,2,vb)*(1-tr-gl))*r;gy=0;const bob=(q[8]*kar(b2,b1,gl)-dus)*r/1;th=-q[9]*Math.cos(TAU*(ph-.10))*Math.max(gl,.25);ts=gl*.10*Math.sin(TAU*(ph-.02));tg=gl*.05*Math.sin(TAU*(ph+.12));gz=0;g.yan=.010*r*Math.sin(TAU*(ph-.25))*(1-gl)*(1-tr*.6);
   const e=g.gi;bac.forEach((b,i)=>{let p=ph-of[i];p-=Math.floor(p);const zc=b.tz+(b.ar?kar(.03,.075,gl):kar(.035,.01,gl))*r,[z,y,h,s]=adim(b,p,L,be,(b.ar?q[7]:q[6])*r/Y.olc,w,zc),t=yum(0,1,e);b.z=kar(b.dz??b.tz,z,t);b.y=kar(b.dy??0,y,t);b.h=kar(b.dh??0,h,t);b.s=s*t;b.pa=b.h*.60-(b.yk||0)*kar(.10,.34,yum(1,6,vb))*t+(p>=be?.12*w:0)*t});
   poz(zem-bob);g.q=q;g.gl=gl;g.tr=tr;g.v=vb;g.p=ph;return bob},
  // duruyorken: ayaklar kisa adimlarla yerine oturur; ara sira bir arka ayak dinlenir
  dur(dt,t,zem,din=1){if(!g.otur){g.otur={t:0,L:bac.map(b=>[b.z,b.y,b.h])};g.gi=0}const o=g.otur;o.t+=dt;const ds=din*Math.sin(t*.17+g0*3),sg=yum(.55,.80,ds),so=yum(.55,.80,-ds);
   bac.forEach((b,i)=>{const u=yum(0,1,(o.t-[.0,.16,.24,.08][i])/.34),L=o.L[i],r=b.ar?(b.sag?sg:so):0,z1=b.tz+r*.055*Y.k,h1=r*.62;b.z=kar(L[0],z1,u);b.y=kar(L[1],0,u)+Math.sin(Math.PI*u)*.030*Y.k*Math.min(1,Math.abs(L[0]-b.tz)*12);b.h=kar(L[2],h1,u);b.s=r*.6;b.pa=b.h*.75-(1-r)*.02;b.dz=b.z;b.dy=b.y;b.dh=b.h});
   const f=1-Math.exp(-dt*5);th+=(0-th)*f;ts+=(0-ts)*f;tg+=(0-tg)*f;gz+=(0-gz)*f;gy+=(-.004*(sg+so)-gy)*f;g.yan+=((sg-so)*-.016*Y.k+.004*Math.sin(t*.6)-g.yan)*f;poz(zem);k.sag.rotation.z=0}}};
// ---------------- uzaklik kademesi: yakin doku, uzakta kose renkli kaba ag
const kademe=(kok,m,ek,A,AM,B,BM,u)=>{const o=ortak.oy.value,p=kok.position,d=Math.hypot(o.x-p.x,o.y-p.y,o.z-p.z),y=d<(m.geometry===A?u*1.08:u)||o.x>1e8;if(y!==(m.geometry===A)){m.geometry=y?A:B;m.material=y?AM:BM}ek.forEach(e=>e.visible=d<u*1.6||o.x>1e8);return d};
const gurz=(t,s)=>Math.sin(t*1.0+s)*.5+Math.sin(t*2.3+s*1.7)*.3+Math.sin(t*4.1+s*.6)*.2,atim=(t,p,s,w)=>{const q=(t/p+s)%1;return q<w?Math.sin(Math.PI*q/w):0};
export const esekYap=(sc,x,y,z,a)=>{const E=K.esek,kok=new T.Group(),I=iske(E,kok),k=I.k,g=agK(E.B,E.BM,I.s,kok),ko=agK(E.K,E.KM,I.s,kok),ti=agK(E.T,E.TM,I.s,kok),ms=[g,ko],s0=(x*.37+z*.21)%6,H=hareket(E,I,0);ms.forEach(m=>m.castShadow=true);ti.castShadow=false;
 {const m=agK(E.A,E.AM,I.s,kok);m.visible=false;m.receiveShadow=true}
 kok.position.set(x,y,z);kok.rotation.y=a;kok.scale.setScalar(1.06);sc.add(kok);hareketli.add(kok);kok.updateMatrixWorld=gizliDur;let son=null,dis=false,kay=0;
 // boyun, bas, kulak, kuyruk
 const S={b1:0,b2:0,ba:0,by:0,hy:0,k0:0,k1:0,q0:0,qz:0},yak=(n,h,f)=>S[n]+=(h-S[n])*f;
 const ust=(dt,t,v)=>{const q=H.g.q,gl=v?H.g.gl:0,tr=v?H.g.tr:0,p=v?H.g.p:0,f=1-Math.exp(-dt*(v?14:4)),yr=v?1-gl-tr:0;let b1=.03,b2=.02,ba=-.02,by=0,hy=0,k0,k1;
  if(v){const n2=Math.sin(2*TAU*(p-.10)),n1=Math.cos(TAU*(p-.62));b1=.10+.05*tr+.20*gl+.045*yr*n2+.012*tr*n2+.10*gl*n1;b2=.04+.05*gl+.03*yr*n2+.05*gl*n1;ba=-.08-.16*gl-.05*yr*n2-.10*gl*n1+.02*tr;by=.015*Math.sin(TAU*p)*(yr+tr)}
  else{const eg=yum(.55,.95,Math.sin(t*.19+s0+.6)),ba2=gurz(t*.21,s0);b1=.05+.34*eg+.02*Math.sin(t*.8);b2=.03+.26*eg;ba=.02+.10*eg+.03*Math.sin(t*.63+1);by=.16*ba2;hy=.22*gurz(t*.33,s0+2)}
  yak('b1',b1,f);yak('b2',b2,f);yak('ba',ba,f);yak('by',by,f);yak('hy',hy,f*.6);k.boy1.rotation.set(S.b1,S.by*.5,0);k.boy2.rotation.set(S.b2,S.by*.5,0);k.bas.rotation.set(S.ba,S.hy*.7,S.hy*.12);
  const c=atim(t,9.7,s0*.13,.35);k.cene.rotation.set(.012+c*.05*(1+Math.sin(t*7.5)),0,0);k.cene.rotation.y=c*.05*Math.sin(t*7.5+1);
  // kulaklar: sirayla donup titrer; hizlanirken geriye yatar
  const ge=gl*.62+tr*.16,sl=v?.10*Math.sin(2*TAU*p+.8)*(tr+gl):0;[['klkR',1,0],['klkL',-1,2.7]].forEach(([n,y,r])=>{const o=k[n],do_=gurz(t*.47,s0+r)*.55,ti2=atim(t,5.3+r,r*.31+s0,.045);o.rotation.set(-ge-.05-.12*Math.max(0,do_)+sl,y*(-.10+do_*.9)*(1-ge),y*-(.05+.16*Math.max(0,-do_)+.10*ge+.25*ti2))});
  // kuyruk: sinek kovar, kosarken acilir
  const sv=v?.10*Math.sin(TAU*p)*(1-gl):gurz(t*1.9,s0)*.10+atim(t,6.1,s0*.2,.22)*Math.sin(t*8)*.55,kl=v?.10+.10*tr+.42*gl+.10*gl*n(p):.02;yak('q0',kl,f);k.kuy1.rotation.set(S.q0*.75,0,sv*.35);k.kuy2.rotation.set(S.q0*.45,0,sv*.7);k.kuy3.rotation.set(-S.q0*.10+.05*Math.sin(t*2.1),0,sv*1.0);k.kuy4.rotation.set(-S.q0*.25,0,sv*1.1)},n=p=>Math.cos(TAU*(p-.2));
 const R={kok,ms,I,H,bac:H.bac,faz:()=>H.g.fz,yuru(dt,v){dis=true;son=null;kademe(kok,g,[ti],E.A,E.AM,E.B,E.BM,25);const b=H.yuru(dt,v,.008);ust(dt,ortak.zm.value,v);return b*1.06},
  gun(t){dis=true;dur(t,.008)}},dur=(t,ye)=>{const dt=son===null?.016:kis(t-son,0,.1);son=t;kademe(kok,g,[ti],E.A,E.AM,E.B,E.BM,25);H.dur(dt,t,ye);ust(dt,t,0)};
 // bagli esek: disaridan surulmezse kendi kendine kipirdar
 ko.onBeforeRender=()=>{const t=ortak.zm.value;if(!dis&&t!==son)dur(t,0)};dur(0,0);son=null;return R};
// ---------------- suru: koyun ve keciler; otlar, gevis getirir, bakinir, yurur
const BOY={koyun:{ot:[.10,.12,1.30,.46,-1.18],dik:[-.24,-.16,.30],yur:[.10,.04,-.06],gez:.10},keci:{ot:[.10,.05,1.66,.49,-1.50],dik:[-.10,-.06,.12],yur:[.12,.06,-.10],gez:.08}};
const kucukbas=(sc,ad,ton,s,i)=>{const E=K[ad],m=E.M[ton%E.M.length],B=BOY[ad],kok=new T.Group(),I=iske(E,kok),k=I.k,KR=[0,.48,.06,.82],g=agK(E.B,m.B,I.s,kok,KR),ti=agK(E.T,m.T,I.s,kok,KR),H=hareket(Object.assign({},E,{yur:Object.assign({},E.yur,{olc:s})}),I,i*1.7),s0=i*2.13,p1=k.boy2.position.clone(),p2=k.bas.position.clone();
 kok.scale.setScalar(s);kok.rotation.order='YXZ';sc.add(kok);hareketli.add(kok);kok.updateMatrixWorld=gizliDur;g.castShadow=ti.castShadow=false;{const o=agK(E.A,m.A,I.s,kok,KR);o.visible=false}
 const S={ot:0,g:0,b1:0,b2:0,ba:0,by:0,hy:0,kz:0,al:0},yak=(n,h,f)=>S[n]+=(h-S[n])*f;let atla=0,bir=0;
 return {kok,ms:[g],goster(v){kok.visible=v},gun(dt,t,v){const d=kademe(kok,g,[ti],E.A,m.A,E.B,m.B,19);bir+=dt;if(d>60&&(atla=(atla+1)%3))return;dt=Math.min(bir,.1);bir=0;
  const y=v>.06,q=t+s0*7,ot=y?0:yum(-.45,-.05,Math.sin(q*.21)+.45*Math.sin(q*.53+1)),f=1-Math.exp(-dt*(y?5:2.6)),p=H.g.p||0;yak('ot',ot,1-Math.exp(-dt*2.2));const o=S.ot;let b=0;
  if(y)b=H.yuru(dt,v,0);else{H.dur(dt,t,0,1-o)}
  const n2=y?Math.sin(2*TAU*(p-.10)):0,ka=1-o,ce=atim(q,3.1,0,.5);// otlarken kisa cekisler
  yak('g',o*(B.ot[0]+B.ot[1]),f);yak('b1',o*B.ot[2]+ka*(y?B.yur[0]+.04*n2:B.dik[0]+.05*Math.sin(q*.4)),f);yak('b2',o*B.ot[3]+ka*(y?B.yur[1]+.03*n2:B.dik[1]),f);yak('ba',o*(B.ot[4]+.10*ce*Math.sin(q*5.2))+ka*(y?B.yur[2]-.05*n2:B.dik[2]+.05*Math.sin(q*.63)),y?f:Math.min(1,f*2));
  yak('by',o*.30*Math.sin(q*.37)+ka*(y?.02*Math.sin(TAU*p):.34*gurz(q*.17,s0)),f);yak('hy',o*.10*Math.sin(q*.9)+ka*(y?0:.42*gurz(q*.23,s0+2)),f);
  k.gog.rotation.x+=S.g;k.boy1.rotation.set(S.b1,S.by*.6,0);k.boy2.rotation.set(S.b2,S.by*.4,0);k.bas.rotation.set(S.ba,S.hy*.8,S.hy*.15);const u=1+.12*o;k.boy2.position.copy(p1).multiplyScalar(u);k.bas.position.copy(p2).multiplyScalar(u);
  // cene: otlarken hizli, bas yukaridayken yanlamasina gevis
  const ge=yum(.1,.4,Math.sin(q*.16+2)),w=q*(o>.5?11:8.4),c=o>.5?ce:ge*(y?.3:1);k.cene.rotation.set(.012+c*.07*(1+Math.sin(w)),c*.09*Math.sin(w+1.2),0);
  [['klkR',1,0],['klkL',-1,2.7]].forEach(([n,z,r])=>{const a=gurz(q*.41,s0+r)*.4,c=atim(q,4.3+r,r*.31,.05);k[n].rotation.set(.10*a+(y?.05*Math.sin(2*TAU*p+.8):0)+.35*o,z*(a*.30),z*(.16*Math.max(0,a)+.45*c+.12*o))});
  const sl=y?B.gez*Math.sin(TAU*p):atim(q,ad==='keci'?3.7:7.3,.2,.16)*Math.sin(q*(ad==='keci'?17:9))*(ad==='keci'?.40:.12),zp=y?.05*Math.sin(2*TAU*p+.6):0;k.kuy1.rotation.set(zp*.4,0,sl*.5);k.kuy2.rotation.set(zp,0,sl*.6);k.kuy3.rotation.set(zp,0,sl*.5);k.kuy4.rotation.set(zp*1.5,0,sl*.6);
  kok.position.y+=(b-.004)*s}}};
// ---------------- bekci kopek: yurur, tirisa kalkar, tele dayanip havlar, kuyruk sallar
export const kopekYap=(sc,s,i,tur)=>{const E=tur==='kurt'?K.kurt||(K.kurt=kurtTur(K.kopek)):K.kopek,m=E.M[0],kok=new T.Group(),I=iske(E,kok),k=I.k,KR=[0,.42,.06,.78],g=agK(E.B,m.B,I.s,kok,KR),H=hareket(Object.assign({},E,{yur:Object.assign({},E.yur,{olc:s})}),I,i*2.1),s0=i*2.7;kok.scale.setScalar(s);kok.rotation.order='YXZ';sc.add(kok);hareketli.add(kok);kok.updateMatrixWorld=gizliDur;g.castShadow=true;{const o=agK(E.A,m.A,I.s,kok,KR);o.visible=false}
 const S={b1:0,b2:0,ba:0,by:0,q:0,ge:0,co:0},yak=(n,h,f)=>S[n]+=(h-S[n])*f;let bir=0;
 return {kok,ms:[g],goster(v){kok.visible=v},gun(dt,t,v,{bak=null,hav=0,al=0,sal=0,com=0,hir=0,kis:ks=0}={}){const d=kademe(kok,g,[],E.A,m.A,E.B,m.B,17);bir+=dt;if(d>50&&bir<.066)return;dt=Math.min(bir,.1);bir=0;const y=v>.06,f=1-Math.exp(-dt*(y?7:4));let b=0;/* com: yere yapisir, omuzlar coker; hir: dis gosterip titrer; ks: kuyruk iki bacak arasinda */S.co+=(com-S.co)*(1-Math.exp(-dt*11));const zm_=.105*S.co;if(y)b=H.yuru(dt,v,zm_);else H.dur(dt,t,zm_,.4*(1-com));b-=zm_;
  const p=H.g.p||0,n2=y?Math.sin(2*TAU*(p-.10)):0,tr=y?H.g.tr||0:0,kok_=yum(.55,.9,Math.sin(t*.31+s0)+.35*Math.sin(t*.83))*(1-al)*(1-com)*(y?.55:1);// ara sira yeri koklar
  yak('b1',(y?.10-.10*tr:-.02)+.42*com+.62*kok_-.14*al+.03*n2+.03*Math.sin(t*.7+s0),f);yak('b2',(y?.06:.0)+.40*kok_-.06*al+.02*n2,f);yak('ba',(y?-.08:0)-.30*com-.30*kok_+.08*al-.04*n2,f);yak('by',bak===null||kok_>.4?.42*gurz(t*.23,s0)*(1-kok_):kis(bak,-1.15,1.15),1-Math.exp(-dt*5));
  k.boy1.rotation.set(S.b1-.16*hav,S.by*.34,0);k.boy2.rotation.set(S.b2-.10*hav,S.by*.33,0);k.bas.rotation.set(S.ba-.10*hav,S.by*.33+.018*hir*Math.sin(t*61),S.by*.05+.05*Math.sin(t*.37+s0));k.gog.rotation.x-=.045*hav;
  const so=.5+.5*Math.sin(t*(y?17:13));k.cene.rotation.set(.02+.42*hav+hir*(.20+.05*Math.sin(t*37))+(1-hav)*(1-hir)*(.07+.05*so)*yum(-.2,.3,Math.sin(t*.21+s0*2)),0,0);
  yak('ge',.35*tr+.20*al+2.2*com+3.2*ks,f);[['klkR',1],['klkL',-1]].forEach(([n,z],j)=>{const a=atim(t,6.3+j,s0*.2+j*.3,.05);k[n].rotation.set(-.10*S.ge+(y?.07*n2:0),0,z*(.10*S.ge+.22*a+.10*hav))});
  const w=Math.sin(t*(9+4*sal))*(y?.16+.2*sal:.10+.42*sal);yak('q',(y?.30:.12)+.45*al-(tur?.16:0)-.95*ks+.25*com,f);k.kuy1.rotation.set(S.q*.7,-w*.35,w*.35);k.kuy2.rotation.set(S.q*.5,-w*.4,w*.4);k.kuy3.rotation.set(S.q*.35,-w*.45,w*.45);k.kuy4.rotation.set(S.q*.25,-w*.5,w*.5);kok.position.y+=(b-.003)*s}}};
export const suruYap=(sc,n)=>Array.from({length:n},(_,i)=>{const ke=i%3===1,t=ke?[0,1,0,2][(i/3|0)%4]:i===6?3:[0,1,0,2][(i*5+(i>>1))%4];return kucukbas(sc,ke?'keci':'koyun',t,(ke?.94:.90)+(i*37%10)*.018,i)});
