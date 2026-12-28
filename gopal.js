// Gopal: magarada bulunan sopa. Elde baston gibi tasinir, sirta asilir, sallanir. Envanter de burada
import * as T from 'three';
import {ortak,GUN} from 'grafik';import {poz} from 'kisi';
const kis=(v,a,b)=>v<a?a:v>b?b:v,yum=(a,b,x)=>{x=kis((x-a)/(b-a),0,1);return x*x*(3-2*x)},kar=(a,b,t)=>a+(b-a)*t,BOY=1.36,OLC=.76/* oyundaki boy 1.03 m */,TA=Math.PI*2,V=(...a)=>new T.Vector3(...a);
const tohum=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
// budaklar: [boyda yeri, aci, kabarti, genislik]
const BU=[[.17,.6,.0042,.020],[.31,3.4,.0050,.024],[.46,1.9,.0040,.018],[.60,5.1,.0058,.026],[.735,2.9,.0040,.018],[1.115,4.4,.0046,.020]],
 // sarma .90-1.05, oyma kusaklar .77-.85 ve 1.13-1.186
 SAR=[.90,1.05],OY=[[.770,.850],[1.130,1.186]];
const RP=[[0,.0118],[.03,.0130],[.045,.0126],[.30,.0142],[.62,.0160],[.89,.0176],[.905,.0200],[1.045,.0200],[1.06,.0178],[1.13,.0180],[1.19,.0205],[1.225,.0290],[1.262,.0385],[1.298,.0420],[1.328,.0355],[1.350,.0205],[1.36,0]],
 yar=s=>{for(let i=1;i<RP.length;i++)if(s<=RP[i][0]){const a=RP[i-1],b=RP[i],t=(s-a[0])/(b[0]-a[0]);return s>1.35?a[1]*Math.sqrt(Math.max(0,1-t*t)):kar(a[1],b[1],t)}return 0},
 egri=s=>[.013*Math.sin(s*3.1+.4)+.006*Math.sin(s*8.3)-.022*yum(1.05,1.36,s),.010*Math.sin(s*2.3+2)+.005*Math.sin(s*9.7+1)];
const agac=hf=>{const c=document.createElement('canvas'),b=document.createElement('canvas'),W=c.width=b.width=hf?256:512,H=c.height=b.height=hf?1024:2048,g=c.getContext('2d'),k=b.getContext('2d'),q=tohum(77),R=(a,z)=>a+(z-a)*q(),Y=s=>(1-s/BOY)*H,m=H/BOY;
 {const f=g.createLinearGradient(0,H,0,0);for(const [s,r] of [[0,'#4a2f1b'],[.12,'#7b5130'],[.45,'#8d5f38'],[.8,'#84552f'],[1.1,'#7a4a28'],[1.2,'#8c5a30'],[1.36,'#5d371c']])f.addColorStop(s/BOY,r);g.fillStyle=f;g.fillRect(0,0,W,H)}k.fillStyle='#8a8a8a';k.fillRect(0,0,W,H);
 // damar: budaklarin cevresinden dolanan ince cizgiler
 const kay=(x,s)=>{let d=0;for(const [bs,a,,w] of BU){const u=(s-bs)/(w*1.9),X=a/TA*W;let e=x-X;e-=Math.round(e/W)*W;const y=e/(W*.10);d+=Math.sign(e||1)*W*.055*Math.exp(-u*u-y*y)}return d};
 for(let i=0;i<(hf?230:430);i++){const x0=R(0,W),a=R(3,14),f=R(1.2,3.4),p=R(0,TA),s0=R(-.3,1.2),s1=s0+R(.15,.9),t=q();g.strokeStyle=t<.62?`rgba(${40+R(0,22)|0},${22+R(0,12)|0},10,${R(.10,.42).toFixed(2)})`:`rgba(${205+R(0,30)|0},${150+R(0,24)|0},${92+R(0,18)|0},${R(.06,.24).toFixed(2)})`;k.strokeStyle=t<.62?`rgba(20,20,20,${R(.10,.45).toFixed(2)})`:'rgba(210,210,210,.10)';g.lineWidth=k.lineWidth=R(.5,2.2)*W/512;for(const w of [-W,0,W]){g.beginPath();k.beginPath();for(let s=Math.max(0,s0);s<Math.min(BOY,s1);s+=.012){const x=x0+w+a*W/512*Math.sin(s*f*3+p)+kay(x0,s),y=Y(s);g.lineTo(x,y);k.lineTo(x,y)}g.stroke();k.stroke()}}
 for(const [s,a,h,w] of BU)for(const o of [-W,0,W]){const x=a/TA*W+o,y=Y(s);for(let i=7;i>0;i--){const r=i/7;for(const [z,c2] of [[g,i%2?'rgba(46,25,12,.55)':'rgba(120,76,42,.55)'],[k,i%2?'#4a4a4a':'#9c9c9c']]){z.fillStyle=c2;z.beginPath();z.ellipse(x+Math.sin(i*2)*2,y,W*.052*r,m*w*.75*r,.12,0,TA);z.fill()}}g.fillStyle='rgba(22,11,5,.9)';g.beginPath();g.ellipse(x,y,W*.008,m*w*.12,.3,0,TA);g.fill()}
 // bas: koyu, parlatilmis kok urunun halkalari
 for(let i=0;i<60;i++){const y=Y(R(1.20,1.36));g.strokeStyle=`rgba(${q()<.6?'38,19,8':'190,130,74'},${R(.12,.4).toFixed(2)})`;g.lineWidth=R(.8,3)*W/512;g.beginPath();const p=R(0,TA);for(let x=0;x<=W;x+=W/32)g.lineTo(x,y+Math.sin(x/W*TA*2+p)*m*.008+Math.sin(x/W*TA*5+p*2)*m*.003);g.stroke()}
 // oyma: cizgiler arasinda capraz zikzak ve baklavalar; yakilmis gibi koyu
 const oy=(ciz,w)=>{for(const [z,r] of [[g,'rgba(26,12,5,.93)'],[k,'#050505']]){z.strokeStyle=z.fillStyle=r;z.lineWidth=w*W/512;z.lineJoin='miter';ciz(z)}g.strokeStyle='rgba(228,176,112,.35)';g.lineWidth=1.2*W/512;g.save();g.translate(0,2.4*W/512);ciz(g,1);g.restore()};
 const hal=(z,s)=>{z.beginPath();z.moveTo(0,Y(s));z.lineTo(W,Y(s));z.stroke()},zik=(z,s0,s1,n)=>{z.beginPath();for(let i=-1;i<=n*2+1;i++)z.lineTo(i/(n*2)*W,Y(i&1?s1:s0));z.stroke()};
 for(const [a,c2] of OY){const n=6,d=c2-a;oy(z=>{for(const s of [a,a+d*.10,c2-d*.10,c2])hal(z,s)},4.6);oy(z=>{zik(z,a+d*.22,a+d*.78,n);zik(z,a+d*.78,a+d*.22,n)},4.2);oy((z,ic)=>{if(ic)return;for(let i=0;i<n;i++){const x=(i+.5)/n*W,y=Y((a+c2)/2);z.beginPath();z.moveTo(x,y-d*.13*m);z.lineTo(x+W*.022,y);z.lineTo(x,y+d*.13*m);z.lineTo(x-W*.022,y);z.fill()}},3)}
 // deri sarma: egik serit, iki ucta ip
 {const y0=Y(SAR[1]),y1=Y(SAR[0]),h=y1-y0;for(const [z,r] of [[g,'#54301b'],[k,'#8f8f8f']]){z.fillStyle=r;z.fillRect(0,y0,W,h)}for(let i=0;i<900;i++){g.fillStyle=`rgba(${q()<.5?'24,12,6':'150,96,58'},${R(.05,.22).toFixed(2)})`;g.fillRect(R(0,W),R(y0,y1),R(1,5),R(1,3))}const ad=m*.0215;for(let y=y0-ad*2;y<y1+ad*2;y+=ad)for(const [z,A] of [[g,[['rgba(20,9,4,.95)',5,0],['rgba(176,116,72,.42)',3,5],['rgba(110,66,38,.35)',7,13]]],[k,[['#101010',7,0],['#d8d8d8',7,8]]]])for(const [r,w,o] of A){z.save();z.beginPath();z.rect(0,y0,W,h);z.clip();z.strokeStyle=r;z.lineWidth=w*W/512;z.beginPath();z.moveTo(0,y+o*W/512);z.lineTo(W,y+ad+o*W/512);z.stroke();z.restore()}
  for(const e of [y0,y1-m*.010])for(let i=0;i<4;i++){const y=e+m*.0013+i*m*.0027;g.strokeStyle=i%2?'#b89a68':'#9c7f50';k.strokeStyle='#e8e8e8';g.lineWidth=k.lineWidth=m*.0021;for(const z of [g,k]){z.beginPath();z.moveTo(0,y);z.lineTo(W,y);z.stroke()}}}
 // uctaki demir yuksuk
 {const y=Y(.034);g.fillStyle='#38342f';g.fillRect(0,y,W,H-y);k.fillStyle='#a0a0a0';k.fillRect(0,y,W,H-y);for(let i=0;i<120;i++){g.fillStyle=`rgba(${q()<.5?'120,84,52':'150,148,142'},${R(.08,.35).toFixed(2)})`;g.fillRect(R(0,W),R(y,H),R(2,14),R(1,3))}g.fillStyle='#15110e';g.fillRect(0,y-1,W,3)}
 const t=x=>{const u=new T.CanvasTexture(x);u.wrapS=T.RepeatWrapping;u.anisotropy=8;return u},a=t(c),e=t(b);a.colorSpace=T.SRGBColorSpace;return [a,e]};
export const sopaYap=()=>{const hf=!!window.HAFIF,NS=hf?70:128,NR=hf?12:20,p=[],n=[],u=[],I=[],PT=(s,a)=>{const [ex,ez]=egri(s);let r=yar(s);if(s<1.355&&s>.04){for(const [bs,ba,h,w] of BU){let d=a-ba;d-=Math.round(d/TA)*TA;const y=(s-bs)/w;r+=h*Math.exp(-y*y-d*d*1.7)}if(!(s>SAR[0]&&s<SAR[1]))r*=1+.030*Math.sin(a*3+s*9)+.020*Math.sin(a*5-s*14);if(s>1.19)r*=1+.10*Math.sin(a*2+1.1)*yum(1.19,1.25,s)+.075*Math.sin(a*3+s*40)*yum(1.2,1.26,s)+.04*Math.sin(a*5+s*70+2)}return [ex+Math.cos(a)*r,s,ez-Math.sin(a)*r]};
 const SS=[];for(let i=0;i<=NS;i++){const t=i/NS;SS.push(t<.72?t/.72*1.17:1.17+(1-Math.pow(1-(t-.72)/.28,1.35))*(BOY-1.17))}
 SS.forEach((s,i)=>{for(let j=0;j<=NR;j++){const a=j/NR*TA,q=PT(s,a),A=PT(Math.max(0,s-.002),a),B=PT(Math.min(BOY-.0004,s+.002),a),C=PT(s,a-.02),D=PT(s,a+.02),v1=V(B[0]-A[0],B[1]-A[1],B[2]-A[2]),N=V(D[0]-C[0],D[1]-C[1],D[2]-C[2]).cross(v1).negate();if(N.lengthSq()<1e-14)N.set(0,s>.5?1:-1,0);N.normalize();if(N.x*(q[0]-egri(s)[0])+N.z*(q[2]-egri(s)[1])<-1e-6)N.negate();p.push(...q);n.push(N.x,N.y,N.z);u.push(j/NR,s/BOY);if(i&&j){const k=i*(NR+1)+j;I.push(k-NR-2,k-NR-1,k-1,k-1,k-NR-1,k)}}});
 {const k=p.length/3,[ex,ez]=egri(0);p.push(ex,0,ez);n.push(0,-1,0);u.push(.5,0);for(let j=0;j<NR;j++)I.push(k,j+1,j)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(I);
 const [tx,bt]=agac(hf),m=new T.MeshLambertMaterial({map:tx,bumpMap:bt,bumpScale:hf?1.6:2.4}),pr={value:0};m.onBeforeCompile=s=>{s.uniforms.pr=pr;s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nuniform float pr;').replace('#include <opaque_fragment>',`{vec3 kv=normalize(vViewPosition),kg=normalize((viewMatrix*vec4(${GUN.toArray().map(v=>v.toFixed(4)).join()},0.)).xyz);float cl=smoothstep(.02,.32,diffuseColor.r),kf=pow(1.-max(dot(normal,kv),0.),4.),ks=pow(max(dot(normal,normalize(kv+kg)),0.),42.);outgoingLight+=reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(.03))*ks*.20*cl+vec3(.30,.36,.42)*kf*.13*cl*(.4+.6*max((vec4(normal,0.)*viewMatrix).y,0.))+vec3(1.,.80,.50)*pr*(.05+.55*kf+.35*pow(max(dot(normal,normalize(kv+normalize((viewMatrix*vec4(.2,1.,.1,0.)).xyz))),0.),20.));}
#include <opaque_fragment>`)};m.customProgramCacheKey=()=>'gopal';
 const G=new T.Mesh(g,m);G.receiveShadow=true;G.castShadow=false;G.frustumCulled=false;G.matrixAutoUpdate=false;G.pr=pr;
 // sarmadan sarkan iki deri ucu ve mavi boncuk
 {const cp=[],cn=[],cc=[],ci=[],ek=(q,c,f)=>{const o=cp.length/3,P=q.attributes.position,N=q.attributes.normal,C=new T.Color(c);for(let i=0;i<P.count;i++){cp.push(...f(P.getX(i),P.getY(i),P.getZ(i)));cn.push(N.getX(i),N.getY(i),N.getZ(i));cc.push(C.r,C.g,C.b)}for(const k of q.index.array)ci.push(k+o)};
  for(const [d,h] of [[-.004,.105],[.004,.080]])ek(new T.BoxGeometry(.0050,h,.0018,1,6,1),'#4a2917',(x,y,z)=>{const t=.5-y/h;return [x+d+d*2.6*t+.003*Math.sin(t*5+d*900),-t*h,z+.004*Math.sin(t*4+d*300)]});
  ek(new T.SphereGeometry(.0068,10,8),'#1d4fa8',(x,y,z)=>[x-.0105,y-.074,z]);ek(new T.SphereGeometry(.0034,8,6),'#f2efe2',(x,y,z)=>[x-.0105,y-.074,z+.0046]);ek(new T.SphereGeometry(.0050,8,6),'#b4892f',(x,y,z)=>[x+.0095,y-.062,z]);
  const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(cp,3));q.setAttribute('normal',new T.Float32BufferAttribute(cn,3));q.setAttribute('color',new T.Float32BufferAttribute(cc,3));q.setIndex(ci);const e=new T.Mesh(q,new T.MeshLambertMaterial({vertexColors:true}));e.frustumCulled=false;e.matrixAutoUpdate=false;e.receiveShadow=true;G.add(e);G.puskul=e}
 return G};
// sallama kareleri: sure, el (omuza gore disa, yukari, one), yon (saga, yukari, one), govde donusu (sola +), egilme, adim
export const SAL=[
 {on:1,vur:.30,K:[[0,.14,-.02,.10,.25,.90,-.25,-.25,0,0],[.15,.17,.10,-.03,.32,.72,-.62,-.62,-.05,.25],[.235,.15,.06,.18,.80,.52,.18,-.34,.03,.75],[.30,-.02,-.10,.46,.05,.12,1,.10,.12,1],[.36,-.20,-.22,.40,-.72,-.10,.62,.40,.14,1],[.46,-.29,-.28,.25,-.97,-.08,.02,.56,.10,1],[.62,-.28,-.26,.22,-.92,.06,-.18,.46,.06,.7]]},
 {on:0,vur:.30,K:[[0,-.24,-.18,.24,-.80,.25,-.05,.40,.04,.1],[.14,-.27,-.04,.18,-.80,.48,-.36,.62,.02,.3],[.23,-.19,-.05,.33,-.84,.30,.46,.32,.06,.75],[.30,.02,-.10,.50,-.03,.10,1,-.06,.10,1],[.365,.26,-.08,.36,.82,.12,.54,-.38,.08,1],[.46,.38,-.05,.14,.98,.16,-.10,-.56,.05,1],[.62,.33,-.08,.12,.88,.34,-.14,-.42,.03,.7]]},
 {on:0,vur:.345,K:[[0,.08,.10,.12,.12,.95,.0,-.05,-.03,0],[.16,.07,.33,.02,.10,.42,-.90,-.12,-.13,.2],[.25,.05,.36,.17,.06,1,-.08,-.06,-.02,.7],[.31,.0,.10,.46,.02,.42,.91,.02,.14,1],[.345,-.01,-.06,.50,.0,.0,1,.04,.20,1],[.40,-.02,-.22,.47,.0,-.50,.86,.05,.27,1],[.50,-.02,-.24,.45,.0,-.55,.83,.05,.27,1],[.68,.02,-.24,.36,.05,-.25,.95,.0,.12,.7]]}];
// kareler arasinda yumusak egri
export const kare=(K,t)=>{let i=0;while(i<K.length-2&&t>K[i+1][0])i++;const a=K[i],b=K[i+1],z=K[Math.max(0,i-1)],c=K[Math.min(K.length-1,i+2)],h=b[0]-a[0],q=kis((t-a[0])/h,0,1),q2=q*q,q3=q2*q,R=[];for(let k=1;k<a.length;k++){const m0=(b[k]-z[k])/Math.max(.01,b[0]-z[0])*h,m1=(c[k]-a[k])/Math.max(.01,c[0]-a[0])*h;R.push((2*q3-3*q2+1)*a[k]+(q3-2*q2+q)*m0+(3*q2-2*q3)*b[k]+(q3-q2)*m1)}return R};
// birinci gozden: el (kameraya gore saga, yukari, ileri) ve yon
const G1=[.30,-.30,.50,-.16,.86,.42],G1S=[[[0,...G1],[.15,.36,-.16,.34,.42,.86,-.20],[.235,.30,-.16,.44,.55,.70,.45],[.30,.06,-.22,.58,.02,.22,1],[.36,-.16,-.30,.52,-.75,.0,.62],[.46,-.34,-.36,.42,-.95,-.05,.20],[.62,-.10,-.42,.46,-.5,.6,.4]],
 [[0,-.05,-.30,.48,-.5,.7,.3],[.14,-.24,-.18,.42,-.80,.60,.0],[.23,-.16,-.18,.50,-.72,.50,.50],[.30,.06,-.22,.58,.05,.22,1],[.365,.28,-.24,.50,.75,.2,.55],[.46,.44,-.26,.38,.95,.25,.1],[.62,.36,-.34,.44,.3,.85,.3]],
 [[0,...G1],[.16,.20,.02,.34,.10,.80,-.55],[.25,.14,.06,.42,.04,1,.05],[.31,.08,-.10,.55,.0,.55,.85],[.345,.06,-.18,.58,.0,.10,1],[.40,.05,-.30,.55,.0,-.35,.93],[.50,.06,-.32,.54,.0,-.38,.92],[.68,.20,-.34,.50,-.1,.4,.9]]];
const IK={gopal:'<path d="M7.5 25.5 21.2 9.8" stroke-width="3.1"/><path d="M19.6 7.6c.2-2.6 2.5-4.4 4.9-3.7 2.3.7 3.1 3.4 1.7 5.4-1.1 1.6-3.2 2-4.9 1.2" stroke-width="2.6" fill="currentColor" fill-opacity=".35"/><path d="m13.4 16.4 2.5 2.2m-1-3.9 2.5 2.2" stroke-width="1.5"/>'};
export const gopalKur=o=>{const {sc,P,kisiO,cam,golgeYap,ses,ZR,zemin,dolu,suY,dalga,KT,E,SR,KPK,MGS,soyle,durum,ilerle}=o,$=i=>document.getElementById(i),ZE=V(0,0,1),YE=V(0,1,0);
 const G=sopaYap(),GG=golgeYap(sc,[G],G);sc.add(G);P.gopal=false;P.env=[];P.kov=P.kov||false;const SAVD=V(.77,.62,.14).normalize();
 const q1=new T.Quaternion(),q2=new T.Quaternion(),q3=new T.Quaternion(),v1=V(),v2=V(),v3=V(),v4=V(),m1=new T.Matrix4(),m2=new T.Matrix4(),D=V(0,1,0),D0=V(0,1,0),el=V(),B1=V(OLC,OLC,OLC),tip=V();
 // D: sopanin yonu (kisinin icinde), kv: elin sopadaki yeri (uctan), gec: iki tutus arasindaki gecis. ist: oyuncunun istegi, elde: gorunen durum
 let gucK=1,kv=1,kv0=1,gec=0,gecS=.3,mod='',elde=false,ist=false,vt=-1,vi=0,vn=0,vk=false,vy=0,son=-9,sr=0,sT=9,alt=-1,yT=0,yh=false,tipX=0,tipZ=0,tipA=-1,adT=1,kx=0,kz=0,hx=0,hz=0,soyT=-9,ip=0,ipv=0,fpY=0,zm=0,ilkV=0,oT=0,oX=0,oZ=0,fp=null,kovO=false,kovC=false;const g1=G1.slice();
 const S={G,vurN:[],gopalVar:()=>P.gopal,sars(g){sr=g;sT=0},canli:[],/* internetteki arkadaslar sallamayi buradan gorur */sayi:0,get cesit(){return vi},get elde(){return elde},get var(){return P.gopal},get v(){return vt>=0},get yon(){return vt>=0&&vt<.5?vy:null},get mesgul(){return alt>=0},hiz:()=>vt>=0?45:alt>=0?13:0,
  // koddan cekmek ve birakmak
  cek(){if(!P.gopal)return false;ist=true;cizE();return true},birak(){ist=false;cizE()}};
 const gecAl=s=>{D0.copy(D);kv0=kv;gec=1;gecS=s};
 // ---------------- magaradaki yeri: kayaya yasli
 const M=MGS.sopa,YSL=(()=>{const [ux,uz]=MGS.yon(.42,-.92);let a=.06;for(;a<.62;a+=.01){let d=9;for(let s=.45;s<BOY;s+=.05)d=Math.min(d,MGS.f(M.x+ux*Math.sin(a)*s*OLC,M.y+Math.cos(a)*s*OLC,M.z+uz*Math.sin(a)*s*OLC)-yar(s)*OLC);if(d<.004)break}return V(ux*Math.sin(a),Math.cos(a),uz*Math.sin(a)).normalize()})();
 // sopanin s noktasi dunyada (x,y,z)ye gelsin, d yonunde dursun, kendi cevresinde b kadar donsun
 const koyD=(x,y,z,d,s,b=0)=>{q1.setFromUnitVectors(YE,d);q1.multiply(q2.setFromAxisAngle(YE,b));v4.set(0,Math.min(s,BOY*OLC-.05),0).applyQuaternion(q1);m1.compose(v3.set(x,y,z).sub(v4),q1,B1);if(G.parent===sc)G.matrix.copy(m1);else G.matrix.multiplyMatrices(m2.copy(G.parent.matrixWorld).invert(),m1);G.updateMatrixWorld(true)};
 // puskul: hep asagi sarkar, hareketle hafif savrulur
 const pusK=dt=>{const h=kis((P.gh||0)*.05*Math.sin(kisiO().faz*2)+(vt>=0?.5*Math.sin(vt*14):0),-.7,.7);ipv+=((h-ip)*90-ipv*7)*dt;ip+=ipv*dt;const e=G.puskul,[ex,ez]=egri(.905),a=yar(.91)+.002;q1.setFromRotationMatrix(G.matrixWorld).invert();v1.set(0,-1,0).applyQuaternion(q1);const l=Math.hypot(v1.x,v1.z);v2.set(ex+(l>.02?v1.x/l:1)*a,SAR[0]+.004,ez+(l>.02?v1.z/l:0)*a);q1.setFromUnitVectors(v3.set(0,-1,0),v1);q1.multiply(q2.setFromAxisAngle(ZE,ip));e.matrix.compose(v2,q1,B1);e.updateMatrixWorld(true)};
 koyD(M.x,M.y,M.z,YSL,0,2.2);pusK(0);const TP=S.tepe=[M.x+YSL.x*.97,M.y+YSL.y*.97,M.z+YSL.z*.97];
 // yumusak parilti
 const PR=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{zm:ortak.zm},vertexShader:'varying vec2 u;void main(){u=position.xy;vec4 c=viewMatrix*vec4(modelMatrix[3].xyz,1.);c.xy+=position.xy*.24;c.z+=.06;gl_Position=projectionMatrix*c;}',fragmentShader:'varying vec2 u;uniform float zm;void main(){float d=length(u),n=.55+.45*sin(zm*1.7),y=exp(-abs(u.x)*26.)*exp(-abs(u.y)*4.2)+exp(-abs(u.y)*26.)*exp(-abs(u.x)*4.2);float a=(y*.75*n+exp(-d*d*16.)*.16)*smoothstep(1.,.5,d);gl_FragColor=vec4(vec3(1.,.86,.58)*a*.75,1.);}'}));PR.position.set(...TP);PR.frustumCulled=false;PR.renderOrder=9;sc.add(PR);
 // ---------------- envanter: P.env sirasindaki esyalar; ilk esyayla gorunur
 const SAY={},EL={gopal:()=>ist?S.birak():bosEl()&&S.cek()};
 const cizE=()=>{const e=$('env');if(!e)return;const L=P.env.map((q,i)=>`<button type="button" tabindex="-1" data-i="${i}" class="${q.ad==='gopal'&&ist?'v':''}" aria-label="${q.yazi}"><svg viewBox="0 0 32 30">${IK[q.ad]||''}</svg><b>${i+1}</b>${SAY[q.ad]?`<em>${SAY[q.ad]()}</em>`:''}</button>`).join('');if(e.dataset.h!==L){e.dataset.h=L;e.innerHTML=L}e.hidden=!P.env.length;gz()};
 // baska esyalar (tas, sapan) buradan eklenir: {ikon, kul, sayi}
 S.kayit=(ad,o)=>{IK[ad]=o.ikon;EL[ad]=o.kul;SAY[ad]=o.sayi};S.cizE=()=>cizE();
 const kul=i=>{const q=P.env[i];if(q&&durum().oyun&&EL[q.ad])EL[q.ad]()};
 S.ekle=(ad,yazi)=>{const v=P.env.find(q=>q.ad===ad);if(v)v.yazi=yazi;else P.env[ad==='gopal'?'unshift':'push']({ad,yazi});cizE()};
 // aramadan verir (deneme ya da hikaye atlaninca)
 S.geri=()=>{ist=elde=false;vt=-1;alt=-1;yT=0;P.gopal=false;P.env=P.env.filter(q=>q.ad!=='gopal');sc.add(G);koyD(M.x,M.y,M.z,YSL,0,2.2);pusK(0);cizE()};
 S.ver=()=>{if(P.gopal)return;P.gopal=true;PR.visible=false;S.ekle('gopal','Gopal');kisiO().kok.add(G)};
 // salla dugmesi ve ipucu
 const gz=()=>{const d=!!(window.GEC&&GEC.dokun),a=elde&&!P.bin,g=$('gpV'),y=$('gpI');if(g){g.hidden=!(d&&a);g.classList.toggle('kov',!!P.kov)}if(y){y.hidden=!(!d&&a&&(ilkV<3||P.kov));y.classList.toggle('kov',!!P.kov)}};
 {const e=$('env');e&&e.addEventListener('pointerdown',x=>{const b=x.target.closest('button');x.preventDefault();x.stopPropagation();if(b)kul(+b.dataset.i)});const g=$('gpV');g&&g.addEventListener('pointerdown',x=>{x.preventDefault();x.stopPropagation();S.vur()})}
 addEventListener('keydown',e=>{if(e.repeat||!durum().oyun)return;const m=/^(?:Digit|Numpad)([1-9])$/.exec(e.code);if(m)kul(m[1]-1);else if(e.code==='KeyG')S.vur()});
 // ---------------- magaradan alma: uzan, tut, kaldir, cevirip bak, yere vur
 const AL={uzan:.62,tut:.95,bak:1.75,don:3.05,ind:3.75,bit:4.15};
 S.yakin=()=>!P.gopal&&alt<0&&MGS.ic(P.x,P.z,P.y)&&Math.hypot(P.x-M.x,P.z-M.z)<1.45;
 S.al=()=>{if(!S.yakin())return;alt=0;P.hiz=0;const [ax,az]=MGS.yon(-.35,.94);kx=P.x;kz=P.z;hx=M.x+ax*.62;hz=M.z+az*.62};
 S.alGun=dt=>{const t0=alt;alt+=dt;const t=alt,g=k=>t0<k&&t>=k,q=yum(0,.5,t);P.x=kar(kx,hx,q);P.z=kar(kz,hz,q);P.y=zemin(P.x,P.z,P.y);P.vy=0;P.yerde=true;P.hiz=t<.5?Math.min(1.2,Math.hypot(hx-kx,hz-kz)/.5):0;P.gh=P.hiz>.3?P.hiz:0;
  const he=t<1?Math.atan2(M.x-P.x,M.z-P.z):durum().bakY+Math.PI-.55;P.yon+=Math.atan2(Math.sin(he-P.yon),Math.cos(he-P.yon))*Math.min(1,dt*(t<1?7:3.4));
  if(g(AL.uzan)){P.gopal=true;PR.visible=false;ist=elde=true;S.ekle('gopal','Gopal');gecAl(.38);const s=ses();s&&s.tok(.28);kisiO().kok.add(G)}
  if(g(1.55)){soyle(P,'Çi gopalekî xweş e!',2.8);const s=ses();s&&s.tamam()}
  if(g(AL.ind+.12)){const s=ses();s&&s.tok(.5)}
  if(t>AL.bit){alt=-1;ist=false;/* bakar, sonra sirtina takar */cizE();gecAl(.3);mod='';ilerle();gz()}};
 // ---------------- sallama. Yakindaki insana, cocuga ve hayvana dogru baslamaz; kovalayan kopekler yalniz urkutulur
 const can=()=>{if(P.kov)return null;/* kavgada sallama kimseye degmeden gecer */const b=durum().bakY,yak=(x,z,r)=>{const dx=x-P.x,dz=z-P.z,d=Math.hypot(dx,dz);return d<r&&(d<1.05||(dx*Math.sin(b)+dz*Math.cos(b))/d>-.25)};
  for(const f of S.canli)for(const n of f())if(yak(n.x,n.z,n.r||2.1))return n;for(const n of KT)if(Math.abs((n.y??P.y)-P.y)<2.5&&n.k&&n.k.kok.visible&&yak(n.x,n.z,2.1))return n;
  if(yak(E.x,E.z,2.0))return 'h';for(const k of SR)if(yak(k.x,k.z,1.8))return 'h';if(!P.kov)for(const k of KPK.K)if(yak(k.x,k.z,2.0))return 'h';return null};
 // iki el gerektiren islerde sopa sirttadir
 const bosEl=()=>{const m=kisiO().mod,d=durum();if(P.bin||P.yuzer||P.tir||P.dal||P.otur||P.as>0||P.bk>0||P.topla>0||P.selam>0||d.uy||d.mesgul||(d.ev||d.dolu)&&!P.kov)return false;if((P.tasi||P.rist>0)&&!(P.kov||d.ve>=11&&d.ilk===3))return false;return m==='dur'||m==='yuru'||m==='havada'};
 /* sopa simdi cekilebilir mi */S.hazir=()=>P.gopal&&(elde||bosEl());
S.vur=()=>{const d=durum();if(!P.gopal||!d.oyun||alt>=0||P.bin||oz)return false;if(!ist||!elde){if(P.kov)S.cek();return false}if(!bosEl())return false;if(vt>=0){if(vt>.16)vk=true;return true}const c=can();if(c){if(zm-soyT>4){soyT=zm;if(c==='h')soyle(P,'Na, guneh e!',1.6);else if(c.k)soyle(c,'Hêdî, kuro!',2)}return false}
  if(zm-son>1.1){vn=0;vi=0}else vi=vn>=2?2:vi===0?1:0;bas();return true};
 // ozel vurus: bager doner (uc temas), erdhej yere iner, qerin sopa havada bagirir. f(kod, kacinci temas)
 let oz=null;S.ozel=(k,f)=>{if(oz||!elde||alt>=0||!bosEl())return false;vt=-1;vk=false;oz={k,f,t:0,n:0};gecAl(.12);if(k!=='bager')P.yon=o.DVS()?o.DVS().nisan(durum().bakY,4.4,1.2):durum().bakY;return true};
 const OZ={bager:{an:[.18,.46,.74],bit:.95},erdhej:{an:[.52],bit:1.05},qerin:{an:[.18],bit:.85}},ozGun=(dt,k)=>{const q=OZ[oz.k];oz.t+=dt;while(oz&&oz.n<q.an.length&&oz.t>=q.an[oz.n])oz.f(oz.k,oz.n++);const t=oz.t,R=oz.k==='bager'?kare(SAL[0].K,.40).slice():kare(SAL[2].K,oz.k==='erdhej'?t<.3?t*.8:t<.52?.24+(t-.3)*.48:Math.min(.6,.345+(t-.52)*.6):.2+.02*Math.sin(t*30));if(oz.k==='bager'){R[0]=.34;R[1]=-.12;R[2]=.22;R[3]=.97;R[4]=.04;R[5]=.22;R[6]=0;R[7]=.10}S.donus=oz.k==='bager'&&t<.86;poz.gopalLed(k,R,yum(0,.12,t)*(1-yum(q.bit-.12,q.bit,t)*.6),oz.k==='bager'?1:0);D.set(-R[3],R[4],R[5]).normalize();kv=.30;mod='salla';if(t>=q.bit){oz=null;S.donus=false;son=zm;gecAl(.34);mod='';tipA=-1}};
 const bas=()=>{vn=vi===2?0:vn+1;vt=0;vk=false;vy=o.DVS()?o.DVS().nisan(durum().bakY):durum().bakY;gucK=o.DVS()?o.DVS().vurus():1;S.sayi=(S.sayi+1)%900;gecAl(.13);ilkV++;gz()};
 const temas=()=>{const yn=vy,guc=(vi===2?1.25:1)*gucK,h=ses();let hit=false,N=null;for(const f of S.vurN)if(f(P.x,P.z,yn,guc))hit=true;
  // kati bir sey: duvar, kaya, agac
  const y=P.y+1;for(const a of [0,.28,-.28,.55,-.55]){for(let r=.55;r<1.50&&!N;r+=.12){const x=P.x+Math.sin(yn+a)*r,z=P.z+Math.cos(yn+a)*r;if(dolu(x,z,P.y+.25)||zemin(x,z,P.y+.6)>P.y+.85||MGS.kam(x,y,z))N=[x,z,a]}if(N)break}
  if(!N&&vi===2){const x=P.x+Math.sin(yn)*1.25,z=P.z+Math.cos(yn)*1.25,w=suY(x,z);if(w>P.y-.6&&w>zemin(x,z,P.y)+.02){dalga(x,z,1.1);h&&h.sicra(.22);ZR.sicrat(x,w,z,.35)}}
  if(N){hit=true;const sx=-Math.sin(yn+N[2]),sz=-Math.cos(yn+N[2]),x=N[0]+sx*.1,z=N[1]+sz*.1,r=k=>(Math.random()-.5)*k;ZR.duman(x,y,z,sx*.7,.25,sz*.7,.5,5);for(let i=0;i<9;i++){const v=.4+Math.random()*1.6;ZR.L.push({t:0,s:.25+Math.random()*.3,x,y,z,vx:sx*v+r(1.8),vy:.6+Math.random()*2,vz:sz*v+r(1.8),r0:.005+.006*Math.random(),r1:.003,a:.55,k:1,w:.6,yer:P.y})}}
  if(hit){h&&h.tok(.95*guc,1);sr=guc;sT=0}
  oT=.28;oX=P.x+Math.sin(yn);oZ=P.z+Math.cos(yn)};
 // poz: secilen duruma eklenir (uygula'dan once cagrilir)
 S.poz=dt=>{zm+=dt;const k=kisiO();if(alt>=0){v1.set(M.x+YSL.x*.98,M.y+YSL.y*.98,M.z+YSL.z*.98);poz.gopalAl(k,alt,AL,v1.x-P.x,v1.y-P.y,v1.z-P.z,P.yon);return}if(!P.gopal)return;if(P.kov&&!ist){S.cek();kovC=true}if(!!P.kov!==kovO){kovO=!!P.kov;if(!P.kov&&kovC){kovC=false;S.birak()}gz()}/* binince, evde ya da eli doluyken sirta gecer ve orada kalir; yeniden ele almak icin envantere tiklanir */if(ist&&!P.kov){const d=durum();if(P.bin||P.tasi||d.ev||d.dolu)S.birak()}
  const b=ist&&bosEl();if(b!==elde&&yT<=0)yT=.42;
  if(yT>0){yT-=dt;const q=1-yT/.42;if(q>.5&&elde!==b){elde=b;gecAl(.22);mod='';vt=-1;const s=ses();s&&s.adim('yaprak');gz()}if(k.mod==='dur'||k.mod==='yuru')poz.gopalSirt(k,Math.sin(Math.PI*kis(q,0,1)))}
  if(!elde){oz=null;S.donus=false;return}
  if(oz){if(P.bay||P.bin||P.yuzer){oz=null;S.donus=false}else{ozGun(dt,k);return}}
  if(vt>=0){const s=SAL[vi];vt+=dt;if(vt>=s.vur&&vt-dt<s.vur)temas();if(vt-dt<s.vur-.13&&vt>=s.vur-.13){const h=ses();h&&h.vin(vi===2?1.15:1)}if(vk&&vt>.45){vi=vn>=2?2:vi===0?1:0;bas()}else if(vt>(vi===2?.68:.62)){vt=-1;son=zm;gecAl(.34);mod='';tipA=-1}}
  if(vt>=0){const R=kare(SAL[vi].K,vt);if(sT<.14&&vt<.5){/* carpinca geri teper */const g=(1-sT/.14)*.4;R[3]+=(vi===0?1:vi===1?-1:0)*g;R[4]+=(vi===2?1:.3)*g}poz.gopalLed(k,R,yum(0,.12,vt),SAL[vi].on);D.set(-R[3],R[4],R[5]).normalize();kv=.30;mod='salla';return}
  const sv=o.DVS()?o.DVS().sav:0;if(sv>.04&&k.mod!=='havada'){if(mod!=='sav'){gecAl(.16);mod='sav'}poz.gopalSav(k,sv);D.copy(SAVD);kv=.40;return}
  const hv=k.mod==='havada';if(hv||(P.gh||0)>(mod==='kos'?2.6:3)){if(mod!=='kos'){gecAl(.28);mod='kos'}poz.gopalKos(k,hv);D.set(-.10,.14+.15*Math.sin(k.faz),1).normalize();kv=.56}else{if(mod!=='baston'){gecAl(.32);mod='baston';tipA=-1}poz.gopal(k,P.gh||0)}};
 // baston: ucu sag el sol ayakla birlikte yere basar, basiliyken yerde kilitli kalir
 const basGun=(dt,k)=>{const v=P.gh||0,s=Math.sin(P.yon),c=Math.cos(P.yon),b=k.ol.s,yer=(lx,lz)=>[P.x+lx*c+lz*s,P.z-lx*s+lz*c],yr=k.mod==='yuru'&&v>.25,pL=yr?(k.faz/TA+.5)%1:0,kon=q=>{tipX=q[0];tipZ=q[1]};if(tipA<0){kon(yer(-.33*b,.20));tipA=0;adT=1}
  if(yr){const n=.47*Math.sqrt(kis(v/1.6,.4,1.4))*b;if(pL<.56){if(tipA!==1){if(tipA!==2||pL<.3)kon(yer(-.31*b,n-pL*2.4*n));tipA=1}const q=yer(-.28*b,.05);if(Math.hypot(tipX-q[0],tipZ-q[1])>.80)kon(yer(-.31*b,.05));tip.set(tipX,zemin(tipX,tipZ,P.y),tipZ)}
   else{if(tipA!==2){tipA=2;kx=(tipX-P.x)*c-(tipZ-P.z)*s;kz=(tipX-P.x)*s+(tipZ-P.z)*c}const q=(pL-.56)/.44,e=q*q*(3-2*q);kon(yer(kar(kx,-.31*b,e),kar(kz,n,e)));tip.set(tipX,zemin(tipX,tipZ,P.y)+.085*Math.sin(Math.PI*Math.pow(q,.8)),tipZ)}}
  else{const q=yer(-.33*b,.20);if(tipA!==0){tipA=0;adT=0;kx=tipX;kz=tipZ}else if(adT>=1&&Math.hypot(tipX-q[0],tipZ-q[1])>.24){adT=0;kx=tipX;kz=tipZ}if(adT<1){adT=Math.min(1,adT+dt/.30);const e=yum(0,1,adT);tipX=kar(kx,q[0],e);tipZ=kar(kz,q[1],e);}tip.set(tipX,zemin(tipX,tipZ,P.y)+.05*Math.sin(Math.PI*adT),tipZ)}
  tip.y=kis(tip.y,P.y-.30,P.y+.38)};
 // ---------------- yerlestirme: poz uygulandiktan sonra
 S.son=dt=>{const k=kisiO(),d=durum();if(!P.gopal){const u=Math.hypot(cam.position.x-M.x,cam.position.z-M.z);G.visible=u<45;PR.visible=u<26;G.pr.value=.10+.07*Math.sin(ortak.zm.value*1.7);return}
  G.pr.value=Math.max(0,G.pr.value-dt*.4);if(G.parent!==k.kok)k.kok.add(G);k.kok.updateMatrixWorld(true);if((oT-=dt)>0)ortak.oy.value.set(oX,P.y,oZ);sT+=dt;gec=Math.max(0,gec-dt/gecS);const ge=gec*gec*(3-2*gec),avuc=()=>el.set(.014,-.082,.026).applyMatrix4(k.K[8].matrixWorld),dun=(a,b)=>b.copy(a).applyQuaternion(q3);let bur=0;
  if(d.goz&&alt<0){goz1(dt);return}G.visible=true;q3.setFromRotationMatrix(k.kok.matrixWorld);const ters=(a,b)=>b.copy(a).applyQuaternion(q2.copy(q3).invert());
  if(alt>=0){avuc();const u=poz.gopalAlYon(alt,AL);D.set(...u.d).normalize();kv=u.s;bur=u.b;if(gec>0){D.lerp(ters(YSL,v1),ge).normalize();kv=kar(kv,.98,ge);bur=kar(bur,2.2,ge)}}
  else if(elde){avuc();if(mod==='baston'){basGun(dt,k);v2.copy(el).sub(tip);kv=kis(v2.length(),.80,1.20);ters(v2.normalize(),D)}if(gec>0){D.lerp(D0,ge).normalize();kv=kar(kv,kv0,ge)}}
  else{const C=k.K[2].matrixWorld,s=k.ol.s;el.set(.02,.06,-.165-(P.tasi?.05:0)).multiplyScalar(s).applyMatrix4(C);ters(v2.set(-.60,.80,-.05).normalize().transformDirection(C),D);kv=.55;bur=1.2;if(gec>0){D.lerp(D0,ge).normalize();kv=kar(kv,kv0,ge);v1.copy(el);avuc();el.lerp(v1,1-ge)}}
  koyD(el.x,el.y,el.z,dun(D,v2),kv,bur);pusK(dt)};
 // birinci goz: elin tuttugu sopa ekranin sag altindan gorunur
 const goz1=dt=>{fpY+=((elde&&!P.yuzer?1:0)-fpY)*Math.min(1,dt*8);G.visible=fpY>.05;if(!G.visible)return;const R=vt>=0?kare(G1S[vi],vt):G1,kk=1-Math.exp(-dt*(vt>=0?40:10));for(let i=0;i<6;i++)g1[i]+=(R[i]-g1[i])*kk;const v=P.gh||0,f=kisiO().faz;fp=[g1[0]+.010*Math.sin(f)*Math.min(1,v),g1[1]-(1-fpY)*.5+.012*Math.cos(f*2)*Math.min(1,v*.7),g1[2]]};
 // kamera yerlestikten sonra: birinci gozdeki sopa ve vurus sarsintisi
 S.kam=dt=>{if(sr>.01){const a=sr*Math.sin(sT*46)*.0105;cam.rotateX(a);cam.rotateZ(a*.7*(vi===1?-1:1));sr*=Math.exp(-dt*11);cam.updateMatrixWorld()}if(durum().goz&&alt<0&&P.gopal&&fp&&G.visible){cam.updateMatrixWorld();q3.setFromRotationMatrix(cam.matrixWorld);v1.set(fp[0],fp[1],-fp[2]).applyMatrix4(cam.matrixWorld);v2.set(g1[3],g1[4],-g1[5]).normalize().applyQuaternion(q3);koyD(v1.x,v1.y,v1.z,v2,.46,.6);pusK(dt)}};
 S.golge=(yer,nor,gn,ko)=>GG(yer,nor,gn,P.gopal&&G.visible&&!durum().goz?ko:0);S.gz=gz;S.vt=()=>vt;
 return S};
