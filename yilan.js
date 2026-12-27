// Cis gorevindeki yilan: burnu kunt engerek. Tek parca kemikli govde, pullar golgelendiricide; govde basin gectigi izi izler.
import * as T from 'three';
import {ortak,hareketli} from 'grafik';
const kis=(v,a,b)=>v<a?a:v>b?b:v,yum=(a,b,x)=>{x=kis((x-a)/(b-a),0,1);return x*x*(3-2*x)},kr=(a,b)=>a+(b-a);
// olculer (m), burundan kuyruga: uzaklik, yari en, ust yukseklik, alt yukseklik
const S=1.18,HL=.056*S,L=1.36*S,PR=[[0,.0035,.003,.0028],[.0012,.0080,.0062,.0046],[.0035,.0108,.0086,.0058],[.008,.0130,.0102,.0066],[.014,.0148,.0118,.0072],[.020,.0166,.0126,.0078],[.028,.0196,.0130,.0084],[.036,.0220,.0130,.0088],[.043,.0222,.0126,.0090],[.050,.0190,.0118,.0090],[.058,.0140,.0112,.0088],[.068,.0124,.0112,.0088],[.085,.0128,.0118,.0092],[.13,.0162,.0150,.0108],[.20,.0204,.0188,.0128],[.32,.0252,.0228,.0146],[.50,.0278,.0246,.0154],[.72,.0278,.0244,.0152],[.90,.0246,.0216,.0138],[1.02,.0196,.0176,.0120],[1.10,.0146,.0136,.0098],[1.17,.0098,.0096,.0072],[1.25,.0060,.0062,.0046],[1.32,.0032,.0034,.0026],[1.36,.0008,.0008,.0008]].map(q=>q.map(v=>v*S));
const pr=(d,k)=>{let i=0;while(i<PR.length-2&&PR[i+1][0]<d)i++;const a=PR[i],b=PR[i+1],p=PR[Math.max(0,i-1)],n=PR[Math.min(PR.length-1,i+2)],h=b[0]-a[0]||1e-6,t=kis((d-a[0])/h,0,1),m0=i?(b[k]-p[k])/(b[0]-p[0])*h:(b[k]-a[k]),m1=(n[k]-a[k])/((n[0]-a[0])||1e-6)*h,t2=t*t,t3=t2*t;return Math.max(.0006,(2*t3-3*t2+1)*a[k]+(t3-2*t2+t)*m0+(3*t2-2*t3)*b[k]+(t3-t2)*m1)};
// kesit: th=0 sirt, +-pi karin
const GZ=.0168*S,kes=(d,th)=>{const w=pr(d,1),ht=pr(d,2),hb=pr(d,3),s=Math.sin(th),c=Math.cos(th),b=1-yum(HL*.85,HL*1.3,d),e=1-.22*b,A=Math.abs(th);let x=Math.sign(s)*w*Math.pow(Math.abs(s),e),y=c>0?ht*Math.pow(c,1.04-.36*b):-hb*Math.pow(-c,.72);
 // kas kemeri: gozun ustunden buruna inen keskin kenar; dudak ustunde hafif cukur
 const k=b*Math.exp(-(((A-.86)/.24)**2)),g=Math.exp(-(((d-GZ)/(.0075*S))**2));x+=Math.sign(s)*k*(.0012+.0016*g)*S;y+=k*(.0006+.0020*g)*S;x-=Math.sign(s)*b*.0010*S*g*Math.exp(-(((A-1.28)/.22)**2));return [x,y]};
const boyaT=()=>{const W=1024>>(window.HAFIF?1:0),c=document.createElement('canvas');c.width=W;c.height=W>>2;const k=c.getContext('2d');k.scale(W/1024,W/1024);let t=77;const r=()=>(t=(t*16807)%2147483647)/2147483647,R=(a,b)=>a+(b-a)*r();
 const g=k.createLinearGradient(0,0,0,256);for(const [q,s] of [[0,'#c9bb9b'],[.13,'#c4b594'],[.19,'#a8956f'],[.32,'#9c8763'],[.5,'#8d7755'],[.68,'#9c8763'],[.81,'#a8956f'],[.87,'#c4b594'],[1,'#c9bb9b']])g.addColorStop(q,s);k.fillStyle=g;k.fillRect(0,0,1024,256);
 for(let i=0;i<2600;i++){const y=R(0,256),b=Math.abs(y-128)>86;k.fillStyle=r()<.5?`rgba(60,44,28,${b?.16:.13})`:`rgba(225,208,172,${b?.12:.10})`;k.fillRect(R(0,1024),y,R(1.5,5),R(2,7))}
 // sirt kusaklari: iki yarisi kaydirilmis, yer yer zikzak
 const lek=(x,y,a,b,e,ic,dis,al=1)=>{k.globalAlpha=al;for(const [q,s] of [[1.32,dis],[1,'#3f2e1e'],[.70,ic]]){k.fillStyle=s;k.beginPath();for(let i=0;i<=22;i++){const f=i/22*Math.PI*2,n=1+.10*Math.sin(f*3+x)+.07*Math.sin(f*5+x*2.3);k.lineTo(x+Math.cos(f)*a*q*n+Math.sin(f)*e,y+Math.sin(f)*b*(q*.5+.5)*n)}k.fill()}k.globalAlpha=1};
 let x=276,i=0;while(x<1010){const u=(x-256)/768,p=25-6*u,ky=R(-4,4);for(const s of [-1,1]){const X=x+(s>0?p*.5*(.55+.45*Math.sin(i*1.7)):0);lek(X,128+s*23,6.6-1.6*u,27,s*R(-2.5,2.5),'#6a4a2f','#b9a47c');lek(X+p*.5,128+s*62,4.2,8.5,R(-1,1),'#5d452f','#ad9971',.8);lek(X+R(-2,2),128+s*80,3.0,5,0,'#574432','#b7a681',.62)}x+=p+ky*.5;i++}
 for(let i=0;i<620;i++){const y=r()<.5?R(0,36):R(220,256);k.fillStyle=`rgba(74,62,50,${R(.12,.42)})`;k.beginPath();k.ellipse(R(256,1024),y,R(1,3.2),R(1,3),0,0,7);k.fill()}
 // kafa (ilk 256): koyu V, goz arkasi serit, dudak, agiz cizgisi, burun deligi
 k.fillStyle='rgba(120,98,66,.45)';k.fillRect(0,58,250,140);for(const s of [-1,1]){const Y=q=>128+s*q;k.fillStyle='rgba(58,40,24,.80)';k.beginPath();k.moveTo(112,Y(4));k.quadraticCurveTo(170,Y(26),262,Y(40));k.lineTo(262,Y(23));k.quadraticCurveTo(180,Y(12),126,Y(0));k.fill();
  k.fillStyle='rgba(52,36,22,.86)';k.beginPath();k.moveTo(78,Y(46));k.quadraticCurveTo(150,Y(48),236,Y(66));k.lineTo(236,Y(54));k.quadraticCurveTo(150,Y(38),84,Y(38));k.fill();
  k.fillStyle='rgba(214,198,162,.75)';k.beginPath();k.moveTo(4,Y(58));k.quadraticCurveTo(110,Y(56),200,Y(66));k.lineTo(200,Y(98));k.lineTo(4,Y(98));k.fill();k.fillStyle='rgba(70,52,34,.55)';for(let q=14;q<196;q+=17)k.fillRect(q,s>0?Y(58):Y(71),1.8,13);
  k.strokeStyle='#1d120b';k.lineWidth=3.4;k.lineCap='round';k.beginPath();k.moveTo(2,Y(70));k.quadraticCurveTo(60,Y(75),120,Y(72));k.quadraticCurveTo(170,Y(70),204,Y(61));k.stroke();
  k.fillStyle='rgba(205,188,150,.9)';k.beginPath();k.ellipse(23,Y(45),9,8,0,0,7);k.fill();k.fillStyle='#120b07';k.beginPath();k.ellipse(23,Y(45),4.6,4.2,.4,0,7);k.fill();k.fillStyle='rgba(40,28,18,.55)';k.beginPath();k.ellipse(GZ/HL*256,Y(41),19,15,0,0,7);k.fill()}
 for(let i=0;i<26;i++){k.fillStyle=`rgba(60,42,26,${R(.15,.4)})`;k.beginPath();k.ellipse(R(20,240),128+R(-34,34),R(3,9),R(2,6),R(0,3),0,7);k.fill()}
 const X=new T.CanvasTexture(c);X.colorSpace=T.SRGBColorSpace;X.wrapT=T.RepeatWrapping;X.anisotropy=4;return X};
const ortuM=tP=>{const m=new T.MeshPhongMaterial({shininess:26,specular:'#3a342a'});m.onBeforeCompile=s=>{s.uniforms.tP={value:tP};
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nattribute vec4 pl;attribute vec3 pk;varying vec4 vS;varying vec3 vK;').replace('#include <begin_vertex>','#include <begin_vertex>\nvS=pl;vK=pk;');
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec4 vS;varying vec3 vK;uniform sampler2D tP;float yk=.5,yg=0.,par=1.;').replace('#include <color_fragment>',`
{float al=abs(vS.x-.5)*2.;if(vS.w>1.5){diffuseColor.rgb=mix(vec3(.10,.012,.014),vec3(.022,.010,.014),vS.x);par=.8;}
 else if(vS.w>.5){vec2 e=vS.xy;float r=length(e);float sl=abs(e.x)/(.24*sqrt(max(.0,1.-e.y*e.y*1.25))+.001);vec3 ir=mix(vec3(.62,.42,.14),vec3(.30,.19,.07),smoothstep(.2,.95,r))*(.8+.4*fract(sin(floor(atan(e.y,e.x)*9.))*43.));diffuseColor.rgb=mix(vec3(.004),ir,smoothstep(.75,1.1,sl));diffuseColor.rgb*=1.-smoothstep(.82,.98,r)*.92;par=9.;}
 else{float N=27.,sr=vS.z,qx=(vS.x-.5)*N,ds=max(fwidth(sr),fwidth(qx)),f=1.-smoothstep(.28,.62,ds),kb=smoothstep(.655,.675,al),R0=floor(sr),ly=sr-R0,o=mod(R0,2.)*.5,cx=floor(qx-o)+.5+o,lx=qx-cx,rw=R0;
  /* pullar arkaya dogru birbirini orter: ondeki sira ustte */
  {float o1=.5-o,c1=floor(qx-o1)+.5+o1,l1=qx-c1,y1=ly+1.;if(abs(l1)<.5*pow(max(0.,1.-(y1-1.)/.92),.62)){cx=c1;lx=l1;ly=y1;rw=R0-1.;}}
  float e=ly>1.?.5*pow(max(0.,1.-(ly-1.)/.92),.62)-abs(lx):.5-abs(lx),kn=smoothstep(0.,.13,e),om=exp(-lx*lx*70.)*(1.-smoothstep(1.2,1.8,ly))*step(.075,vS.y),id=fract(sin(dot(vec2(cx,rw),vec2(12.99,78.2)))*43758.5);
  vec2 m=vec2(cx/N+.5,vK.y-(sr-rw-.95)*vK.x*vK.z);float hd=step(vS.y,${(HL*1.02).toFixed(4)});vec2 u0=vec2(vK.y,vS.x);vec3 ds0=texture2D(tP,u0).rgb,c0=mix(ds0,texture2D(tP,vec2(m.y,m.x)).rgb,(1.-hd)*max(f,.0));
  float hs=kn*(.55+.22*min(ly,1.7))+om*.42;vec3 cs=c0*mix(1.,(.52+.52*kn)*(.90+.22*id)*(1.+.16*om),f);
  /* karin: enine genis plakalar */
  float bf=fract(sr*.62),bk=smoothstep(0.,.10,bf)*smoothstep(1.,.93,bf);vec3 cb=ds0*mix(1.,.62+.42*bk,f);float hb=bk*.6;diffuseColor.rgb=mix(cs,cb,kb*(1.-hd));yk=mix(hs,hb,kb*(1.-hd));yg=mix(.0022,.0009,hd)*f*(vK.x/.0085);par=mix(.55+.45*id,1.1,kb)*mix(1.,kn,f*.6);}}`)
 .replace('#include <specularmap_fragment>','float specularStrength=par;')
 .replace('#include <normal_fragment_maps>','if(yg>0.){vec3 sp=-vViewPosition,X=dFdx(sp),Y=dFdy(sp),r1=cross(Y,normal),r2=cross(normal,X);float dt=dot(X,r1);vec2 dh=clamp(vec2(dFdx(yk),dFdy(yk)),-.6,.6)*yg;normal=normalize(abs(dt)*normal-sign(dt)*(dh.x*r1+dh.y*r2));}')
 .replace('#include <opaque_fragment>','{vec3 V=normalize(vViewPosition),Rr=reflect(-V,normal),U=normalize((viewMatrix*vec4(.25,1.,.1,0.)).xyz);float fr=pow(1.-saturate(dot(normal,V)),4.),g=saturate(dot(Rr,U));outgoingLight+=vec3(.62,.72,.85)*((.030+.30*fr)*g*g*min(par,1.2)+(par>4.?pow(g,60.)*1.4+.03:0.))*.8;}\n#include <opaque_fragment>')};m.customProgramCacheKey=()=>'yilan';return m};
export const yilanKur=({sc,AV,golgeYap,tas})=>{
 const hf=!!window.HAFIF,NR=hf?14:22,NB=hf?40:58,Y0=AV.Y0+.03,W=(u,v,h=0)=>{const q=AV.W(u,v);return new T.Vector3(q[0],Y0+h,q[1])},DU=11.33;
 // ---- duvardaki delikler: iki tasin arasi acik, onunde dokuntu
 const DLK=[8.55,6.86];
 {const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');let t=9;const r=()=>(t=(t*16807)%2147483647)/2147483647;
  const sek=(q,al)=>{k.fillStyle=al;k.beginPath();const P=[[20,256],[26,206],[52,150],[70,96],[112,62],[158,74],[196,112],[220,168],[236,214],[240,256]];const cx=130,cy=256;P.forEach(([x,y],i)=>{const X=cx+(x-cx)*q,Y=cy+(y-cy)*q;i?k.lineTo(X,Y):k.moveTo(X,Y)});k.fill()};
  k.filter='blur(9px)';sek(1.0,'rgba(38,27,17,.75)');k.filter='blur(4px)';sek(.86,'rgba(20,13,8,.96)');k.filter='blur(6px)';sek(.62,'rgba(3,2,1,1)');k.filter='none';
  const tx=new T.CanvasTexture(c);tx.colorSpace=T.SRGBColorSpace;const n=new T.Vector3().subVectors(W(1,0),W(0,0)).normalize(),yn=Math.atan2(n.x,n.z),dm=new T.MeshBasicMaterial({map:tx,transparent:true,depthWrite:false,fog:true});
  const p=[],nn=[],uv=[],cl=[],ix=[];let b=0;const V=new T.Vector3(),e=new T.Vector3().subVectors(W(0,1),W(0,0)).normalize();
  for(const v of DLK){const g=new T.PlaneGeometry(.23,.17);const m=new T.Mesh(g,dm);m.position.copy(W(DU+.006,v,.081));m.rotation.y=yn;sc.add(m);
   // cevreleyen taslar duvardan tasar; yere dusmus kirintilar
   for(const [y,h,ex,ey,ez,q] of [[-.125,.030,.050,.052,.050,0],[-.098,.108,.045,.040,.042,1],[-.030,.172,.066,.032,.050,2],[.072,.150,.052,.040,.046,3],[.128,.066,.048,.060,.052,4],[.150,.008,.030,.020,.040,5],[-.17,.004,.026,.016,.030,6],[-.06,.002,.012,.009,.012,7],[.085,.001,.016,.010,.014,8]]){const G=new T.IcosahedronGeometry(1,2),a=G.attributes.position,s=q*3.7+v,tn=.86+.22*r(),R=[.60*tn,.485*tn,.345*tn],dis=q>4?.02+r()*.07:-.012;
     for(let i_=0;i_<a.count;i_++){const i=i_%3?i_+(i_%3===1?1:-1):i_;/* eksen degisimi yuzleri ters cevirir */V.fromBufferAttribute(a,i);const f=1+.13*Math.sin(V.x*2.7+s)*Math.cos(V.y*3.1+s*2)+.07*Math.sin(V.z*5.3+s)+.05*Math.sin(V.y*7+V.x*6+s);const A=V.y*ey*f+h,B=V.z*ex*f+y,C=V.x*ez*f*.8+dis;const o=W(DU,v);p.push(o.x+e.x*B+n.x*C,Y0+A,o.z+e.z*B+n.z*C);uv.push(.31+q*.137+B*.9,.2+v*.31+A*.9);const g_=.82+.3*r();cl.push(R[0]*g_*1.9,R[1]*g_*1.9,R[2]*g_*1.9);ix.push(b++)}}}
  let g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setAttribute('color',new T.Float32BufferAttribute(cl,3));g.computeVertexNormals();
  // yuz normallerini komsu koselerde yumusat
  {const N=g.attributes.normal,K=new Map();for(let i=0;i<b;i++){const q=p[i*3].toFixed(4)+p[i*3+1].toFixed(4)+p[i*3+2].toFixed(4),o=K.get(q)||[0,0,0,[]];o[0]+=N.getX(i);o[1]+=N.getY(i);o[2]+=N.getZ(i);o[3].push(i);K.set(q,o)}for(const o of K.values())for(const i of o[3])N.setXYZ(i,...(q=>[q.x,q.y,q.z])(V.set(o[0],o[1],o[2]).normalize()))}
  const tm=new T.Mesh(g,new T.MeshLambertMaterial({map:tas||null,vertexColors:true}));tm.receiveShadow=tm.castShadow=true;sc.add(tm)}
 // ---- govde: baglama pozu duz, bas +z; kose ozellikleri: aci, uzaklik, pul sirasi, tur
 const dB=[.040*S];for(let i=1;i<NB;i++)dB.push(.040*S+(L-.040*S)*Math.pow(i/(NB-1),1.06));
 const p=[],pl=[],pk=[],si=[],sw=[],ix=[],D=[];{const n=hf?11:19;for(let i=0;i<=n;i++)D.push(HL*1.12*Math.pow(i/n,1.55));const m=hf?44:78;for(let i=1;i<=m;i++)D.push(HL*1.12+(L-HL*1.12)*Math.pow(i/m,1.02))}
 const pulB=d=>S*(d<HL?.0030:.0030+(.0088-.0030)*yum(HL,.24,d)-(.0038)*yum(.95,1.3,d/S)),agir=d=>{if(d<=dB[0])return [0,0,1];let j=0;while(j<NB-2&&dB[j+1]<d)j++;return [j,j+1,1-kis((d-dB[j])/(dB[j+1]-dB[j]),0,1)]};
 let sr=0,od=0;for(const d of D){for(let q=od;q<d-1e-6;q+=.0005)sr+=Math.min(.0005,d-q)/pulB(q);od=d;const [a,b,w]=agir(d),tv=d<HL?.25*d/HL:.25+.75*(d-HL)/(L-HL),kd=d<HL?.25/HL:.75/(L-HL);for(let i=0;i<=NR;i++){const th=(i/NR-.5)*Math.PI*2,[x,y]=kes(d,th);p.push(x,y,-d);pl.push(i/NR,d,sr,0);pk.push(pulB(d),tv,kd);si.push(a,b,0,0);sw.push(w,1-w,0,0)}}
 for(let i=0;i<D.length-1;i++)for(let j=0;j<NR;j++){const a=i*(NR+1)+j,b=a+NR+1;ix.push(a,a+1,b,a+1,b+1,b)}
 // burun ucu
 {const c=p.length/3;p.push(0,.0006*S,.0010*S);pl.push(.5,0,0,0);pk.push(.003,0,.25/HL);si.push(0,0,0,0);sw.push(1,0,0,0);for(let j=0;j<NR;j++)ix.push(c,j+1,j)}
 const parca=(P,ku)=>{const b=p.length/3;for(const q of P.v){p.push(q[0],q[1],q[2]);pl.push(q[3],q[4],0,P.t);pk.push(.003,0,1);si.push(ku,0,0,0);sw.push(1,0,0,0)}for(const i of P.i)ix.push(i+b)};
 // gozler: yarisi disarida kure, gozbebegi dikey yarik
 for(const s of [-1,1]){const [x,y]=kes(GZ,s*1.13),G=new T.SphereGeometry(.0044*S,14,10),a=G.attributes.position,v=[],nx=new T.Vector3(s*.93,.26,.25).normalize(),ux=new T.Vector3(0,1,0).cross(nx).normalize(),uy=nx.clone().cross(ux),q=new T.Vector3();for(let i=0;i<a.count;i++){q.fromBufferAttribute(a,i);const on=q.dot(nx)>-.0006*S;v.push([q.x+x*.86,q.y+y*.90+.0002*S,q.z-GZ,on?q.dot(ux)/(.0044*S):.99,on?q.dot(uy)/(.0044*S):.99])}parca({v,i:G.index.array,t:1},0)}
 // dil: sap ve iki uc; ayri kemik uzatir
 {const v=[],i=[],kut=(x0,z0,x1,z1,w0,w1,y1)=>{const b=v.length,h=.0005*S;for(const [x,z,w,y] of [[x0,z0,w0,0],[x1,z1,w1,y1]])for(const [a,c] of [[-1,-1],[1,-1],[1,1],[-1,1]])v.push([(x+a*w)*S,y*S+c*h*(w/w0),z*S,z/.036,0]);for(let q=0;q<4;q++){const n=(q+1)%4;i.push(b+q,b+n,b+q+4,b+n,b+n+4,b+q+4)}};kut(0,0,0,.021,.0010,.0009,0);for(const s of [-1,1]){kut(s*.0004,.0205,s*.0026,.029,.0007,.0005,.0006);kut(s*.0026,.029,s*.0052,.036,.0005,.00012,.0016)}parca({v,i,t:2},NB)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('pl',new T.Float32BufferAttribute(pl,4));g.setAttribute('pk',new T.Float32BufferAttribute(pk,3));g.setAttribute('skinIndex',new T.Uint16BufferAttribute(si,4));g.setAttribute('skinWeight',new T.Float32BufferAttribute(sw,4));g.setIndex(ix);g.computeVertexNormals();
 {const N=g.attributes.normal;for(let i=0;i<D.length;i++){const a=i*(NR+1),b=a+NR,x=N.getX(a)+N.getX(b),y=N.getY(a)+N.getY(b),z=N.getZ(a)+N.getZ(b),l=Math.hypot(x,y,z)||1;N.setXYZ(a,x/l,y/l,z/l);N.setXYZ(b,x/l,y/l,z/l)}}
 const K=Array.from({length:NB+1},()=>new T.Bone()),ters=K.map((_,i)=>new T.Matrix4().makeTranslation(0,i===NB?.0012*S:0,i===NB?0:dB[i]));ters[NB].makeTranslation(0,0,0);const sk=new T.Skeleton(K,ters),tP=boyaT(),m=new T.SkinnedMesh(g,ortuM(tP)),kok=new T.Group();
 kok.position.copy(W(11.8,8.2));m.frustumCulled=false;m.receiveShadow=true;kok.add(m);kok.updateMatrixWorld(true);m.bind(sk,new T.Matrix4());kok.visible=false;sc.add(kok);
 for(const b of K){b.matrixAutoUpdate=false;b.matrixWorld.copy(kok.matrixWorld)}
 const golge=golgeYap(sc,[m],kok);
 // ---- yol: delikten cikar, ayaga dogru kivrilir (SA), sonra doner, duvar dibinden obur delige gider
 const YK=[[11.20,8.55],[11.33,8.55],[11.45,8.535],[11.585,8.43],[11.70,8.24],[11.86,8.11],[12.03,8.15],[12.10,8.31],[12.045,8.475],[11.985,8.60],[12.03,8.695],[12.14,8.70],[12.235,8.60],[12.25,8.40],[12.215,8.16],[12.09,7.96],[11.90,7.82],[11.72,7.64],[11.60,7.40],[11.53,7.16],[11.46,6.965],[11.36,6.87],[11.20,6.86]];
 const yol=[];{const c=new T.CatmullRomCurve3(YK.map(q=>new T.Vector3(q[0],0,q[1])),false,'centripetal'),n=900,P=c.getPoints(n),s=[0];for(let i=1;i<=n;i++)s.push(s[i-1]+P[i].distanceTo(P[i-1]));let j=0;const T0=s[n];const sN=i=>{let b=0,m=1e9;P.forEach((q,k)=>{const d=(q.x-YK[i][0])**2+(q.z-YK[i][1])**2;if(d<m){m=d;b=k}});return s[b]};yol.SA=sN(8);yol.A=sN(1);yol.B=sN(21);const s0=sN(13),s1=sN(19),O=[];for(let q=0;q<=T0;q+=.01){while(s[j+1]<q)j++;const t=(q-s[j])/(s[j+1]-s[j]),x=P[j].x+(P[j+1].x-P[j].x)*t,z=P[j].z+(P[j+1].z-P[j].z)*t,dx=P[j+1].x-P[j].x,dz=P[j+1].z-P[j].z,l=Math.hypot(dx,dz)||1,o=.052*Math.sin((q-s0)/(s1-s0)*Math.PI*2*3)*yum(s0,s0+.25,q)*(1-yum(s1-.25,s1,q));O.push([x-dz/l*o,z+dx/l*o])}
  // yanal dalga boyu uzatir: yeniden 1 cm araliga ornekle
  const S2=[0];for(let i=1;i<O.length;i++)S2.push(S2[i-1]+Math.hypot(O[i][0]-O[i-1][0],O[i][1]-O[i-1][1]));let k=0;const es=q=>S2[Math.min(S2.length-1,Math.round(q/.01))];yol.SA=es(yol.SA);yol.B=es(yol.B);yol.A=es(yol.A);yol.son=S2[S2.length-1];for(let q=0;q<yol.son;q+=.01){while(S2[k+1]<q)k++;const t=(q-S2[k])/((S2[k+1]-S2[k])||1),w=W(O[k][0]+(O[k+1][0]-O[k][0])*t,O[k][1]+(O[k+1][1]-O[k][1])*t);yol.push([w.x,w.z])}}
 const yer=(s,o)=>{s=kis(s/.01,0,yol.length-1.001);const i=Math.floor(s),t=s-i,a=yol[i],b=yol[i+1];o[0]=a[0]+(b[0]-a[0])*t;o[1]=a[1]+(b[1]-a[1])*t;return o};
 // bas: yol konumu (s), kalkma (r), boyun kivrimi (c), atilma (k)
 const DR=.36*S,ara=(Q,t)=>{if(t<=Q[0][0])return Q[0][1];for(let i=1;i<Q.length;i++)if(t<Q[i][0]){const a=Q[i-1],b=Q[i];return a[1]+(b[1]-a[1])*yum(a[0],b[0],t)}return Q[Q.length-1][1]};
 const SA=yol.SA,A0=yol.A,SON=yol.B+L+.12,VK=.56;
 const bas=t=>{if(t<4.95)return ara([[.55,A0-.02],[1.05,A0+.13],[1.38,A0+.15],[3.02,SA+.03],[3.36,SA-.01],[3.44,SA-.02],[3.56,SA+.10],[4.05,SA-.03],[4.95,SA-.05]],t);const q=t-4.95,b=1.1;/* yavastan hizlanarak gider */return SA-.05+VK*(q<b?q*q/(2*b):q-b/2)*(1+.05*Math.sin(q*3.1)*Math.min(1,q)*0)};
 const kalk=t=>ara([[1.0,0],[1.15,.24],[1.4,.20],[1.7,.05],[2.55,.12],[3.18,1],[3.44,1.02],[3.55,.42],[4.0,.92],[4.55,.86],[5.35,.04],[6,.0]],t),kiv=t=>ara([[2.7,0],[3.30,1],[3.44,1.06],[3.55,.02],[4.02,.80],[4.6,.72],[5.4,0]],t);
 const c3=Array.from({length:NB+1},()=>new T.Vector3()),X=new T.Vector3(),Y=new T.Vector3(),Z=new T.Vector3(),mt=new T.Matrix4(),m2=new T.Matrix4(),yA=[0,0],yB=[0,0],nY=new T.Vector3(0,1,0),yy=new T.Vector3(),ORK=[];let bitti=false,dT=.2,dN=0;
 const kur=t=>{const sH=bas(t),r=kalk(t),c=kiv(t),sR=sH-DR,dv=Math.sin(t*1.9)*.10*r,N=DR/.01;
  // on kisim: DR'den basa dogru, egim ve kivrimla uzunluk korunarak
  let s=sR;yer(s,yA);let x=yA[0],z=yA[1],h=0,j=0;const F=[[DR,x,h,z,0,0,1]];for(let i=0;i<N;i++){const e=(i+.5)/N,d=DR*(1-e),pt=r*(1.28*Math.exp(-(((e-.44)/.20)**2))-.42*yum(.74,1,e)),yv=c*1.30*Math.sin(kis((e-.16)/.70,0,1)*Math.PI*2)*(1-yum(.9,1,e)),ad=DR/N,il=ad*Math.cos(pt);yer(s+.02,yB);yer(s-.02,yA);const dx=yB[0]-yA[0],dz=yB[1]-yA[1],a=Math.atan2(dx,dz)+yv+dv*yum(.5,1,e)*.5;x+=Math.sin(a)*il;z+=Math.cos(a)*il;h+=ad*Math.sin(pt);s+=il*Math.cos(yv);F.push([d-DR/N/2,x,Math.max(0,h),z,a,pt])}
  const al=(d,o)=>{let i=0;while(i<F.length-2&&F[i+1][0]>d)i++;const a=F[i],b=F[i+1],q=kis((a[0]-d)/(a[0]-b[0]),0,1);o.set(a[1]+(b[1]-a[1])*q,Y0+pr(d,3)+a[2]+(b[2]-a[2])*q,a[3]+(b[3]-a[3])*q)};
  for(let i=0;i<NB;i++){const d=dB[i];if(d<DR)al(d,c3[i]);else{yer(Math.max(A0-.09,Math.min(yol.B+.10,sR-(d-DR))),yA);c3[i].set(yA[0],Y0+pr(d,3),yA[1])}}
  const son=F[F.length-1];for(let i=0;i<NB;i++){if(i===0){const pt=son[5];Z.set(Math.sin(son[4])*Math.cos(pt),Math.sin(pt),Math.cos(son[4])*Math.cos(pt))}else Z.subVectors(c3[Math.max(0,i-1)],c3[Math.min(NB-1,i+1)]);const L2=Z.length();if(L2<1e-5)Z.set(0,0,1);else Z.divideScalar(L2);X.crossVectors(nY,Z).normalize();Y.crossVectors(Z,X);
   // delikteki kisim: tek noktada toplanir
   const d=dB[i],sp=d<DR?sH-d:sR-(d-DR),gz_=Math.min(yum(A0-.085,A0-.05,sp),1-yum(yol.B+.05,yol.B+.085,sp)),nf=1+.022*Math.sin(t*2.1)*yum(.3,.5,d)*(1-yum(.8,1.1,d)),q=Math.max(.001,gz_);mt.makeBasis(X,Y,Z);mt.scale(yy.set(q*nf,q*(2-nf),1));mt.setPosition(c3[i]);K[i].matrixWorld.copy(mt)}
  // dil: iki uc hizli yalama, sonra ara
  dT-=dN;if(dT<-.55)dT=.35+.55*Math.abs(Math.sin(t*7.7));const u=dT<0?-dT/.55:0,uz=u?Math.min(1,Math.sin(Math.PI*u)*1.5):0;mt.makeRotationX(.25-.55*Math.sin(u*Math.PI*6)*uz);mt.scale(yy.set(uz>.02?1:.001,uz>.02?1:.001,Math.max(.001,uz)));mt.setPosition(0,-.0016*S,dB[0]-.0008*S);K[NB].matrixWorld.multiplyMatrices(K[0].matrixWorld,mt);
  K[0].matrixWorld.multiply(m2.makeRotationX(0))};
 const YY={m,K,get acik(){return kok.visible},
  // t: sahne zamani; g: golge koyulugu (0-1)
  gun(t,dt,gun,g){if(bitti)return;dN=dt;const ac=t>.5;if(ac!==kok.visible){kok.visible=ac;if(ac)hareketli.add(kok)}if(!ac)return;kur(t);golge(kok.position,nY,gun,g);if(bas(t)>SON){bitti=true;golge(kok.position,nY,gun,0);kok.visible=false;hareketli.delete(kok);sc.remove(kok);g_()}}};
 return YY;
 function g_(){g.dispose();m.material.dispose();tP.dispose();sk.dispose()}};
