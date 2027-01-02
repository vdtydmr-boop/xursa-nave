// Tutun isi: salik (yayvan acik yaprak bohcasi) ve binik (en alttaki iri, hafif sararmis yapraklarin tek tek kirilmasi)
import * as T from 'three';
import {tutunG,yaprakM} from 'grafik';
const kis=(v,a,b)=>Math.min(b,Math.max(a,v)),yum=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)},TA=Math.PI*2;
const ras=s=>()=>{s=(Math.imul(s,1664525)+1013904223)>>>0;return s/4294967296};
const geoY=(p,n,u,c)=>{const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));if(u)g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
// tek tutun yapragi: +x boyunca uzanir. P(t,s) -> [x,y,z]; sari: 0 yesil 1 sararmis kenar
const yaprakEk=(o,P,n,sari,ton)=>{const V=(t,s)=>{const a=P(t,s),b=P(Math.min(1,t+.02),s),c=P(t,s+.05),d=P(t,s-.05),e=P(Math.max(0,t-.02),s),x=[b[0]-e[0],b[1]-e[1],b[2]-e[2]],z=[c[0]-d[0],c[1]-d[1],c[2]-d[2]];let nx=z[1]*x[2]-z[2]*x[1],ny=z[2]*x[0]-z[0]*x[2],nz=z[0]*x[1]-z[1]*x[0];const l=Math.hypot(nx,ny,nz)||1,g=ny<0?-1:1;o.p.push(...a);o.n.push(nx/l*g,ny/l*g*.75+.3,nz/l*g);o.u.push((s+1)/2,t);const k=sari*(.30+.45*yum(.3,1,t)+.25*Math.abs(s));o.c.push(ton*(.92+.26*k),ton*(1.0+.02*k),ton*(.78-.30*k))};
 for(let i=0;i<n;i++)for(const [a,b] of [[-1,0],[0,1]]){const t=i/n,q=(i+1)/n;for(const [x,y] of [[t,a],[t,b],[q,b],[t,a],[q,b],[q,a]])V(x,y)}};
const kap=()=>({p:[],n:[],u:[],c:[]}),bitir=o=>geoY(o.p,o.n,o.u,o.c);
// YE: elde, sirtta ve yerdeki salikte duran yapraklar kameraya yakinken silinmez
let YM=null,YE=null;export const yapMat=()=>YE;export const tutunMat=m=>{YM=m;YE=yaprakM(m.map,.42,0,1,true);const f=YE.onBeforeCompile;YE.onBeforeCompile=s=>{f(s);s.uniforms.ys={value:0}};return YE};
// ---------------- salik
const kumas=(z,cizim)=>{const c=document.createElement('canvas');c.width=c.height=256;const k=c.getContext('2d');k.fillStyle=z;k.fillRect(0,0,256,256);cizim(k);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(2,2);t.anisotropy=4;return new T.MeshLambertMaterial({map:t,side:T.DoubleSide})};
const cicek=(k,x,y,r,a,b)=>{k.fillStyle=a;for(let i=0;i<6;i++){const q=i*Math.PI/3;k.beginPath();k.arc(x+Math.cos(q)*r*.62,y+Math.sin(q)*r*.62,r*.46,0,7);k.fill()}k.fillStyle=b;k.beginPath();k.arc(x,y,r*.36,0,7);k.fill()};let KUM=null;const GE={};
const kumaslar=()=>KUM=KUM||[kumas('#a8323a',k=>{for(let i=0;i<4;i++){k.fillStyle='rgba(255,240,225,.36)';k.fillRect(i*64,0,28,256);k.fillRect(0,i*64,256,28)}for(const [x,y] of [[46,46],[174,46],[110,110],[238,110],[46,174],[174,174],[110,238],[238,238]])cicek(k,x,y,13,'#e8c257','#7a1420')}),kumas('#3f7f86',k=>{for(let i=0;i<9;i++)cicek(k,(i%3)*85+42,Math.floor(i/3)*85+42+(i%2)*10,24,i%2?'#d88a55':'#ead9ae',i%2?'#f3e6c0':'#a8405a')}),kumas('#d9cdb4',k=>{for(let i=0;i<8;i++){k.fillStyle=i%2?'#7a4a4f':'#4d5f74';k.fillRect(0,i*32+4,256,5);k.fillRect(i*32+4,0,3,256)}})];
// tur 0: iki kosesi yapraklarin ustunde gevsek dugumlu, iki ucundan yaprak tasar (tasinirken); tur 1: yerde serili, kenarlari kalkik, ustunde yaprak yigini
const salikG=(i,tur)=>{const ad=i%3+'-'+tur;if(GE[ad])return GE[ad];const r=ras(91+i*37+tur*7),R=(a,b)=>a+(b-a)*r(),f=i*1.9,o=kap(),bz=[];
 if(tur){const s=.60,n=26,yk=(x,z)=>{const a=Math.abs(x)/s,b=Math.abs(z)/s,k=a*b,d=Math.max(a,b);return .012+.10*Math.pow(yum(.62,1.02,d),1.4)*(1+.6*Math.sin(x*7+f)*Math.sin(z*6+f*2))+.19*Math.pow(k,3)+.012*Math.sin(x*19+z*7+f)*yum(.3,.9,d)},g=new T.PlaneGeometry(2,2,n,n).rotateX(-Math.PI/2),p=g.attributes.position;for(let j=0;j<p.count;j++){const a=p.getX(j),b=p.getZ(j),q=1-.10*Math.pow(Math.abs(a*b),2)-.04*Math.sin(a*5+f)*Math.sin(b*4+f),x=a*s*q,z=b*s*q;p.setXYZ(j,x,yk(x,z),z)}g.computeVertexNormals();bz.push(g);
  for(let k=0;k<64;k++){const u=k/64,a=r()*TA,d=.31*Math.sqrt(r())*(1-u*.35),L=R(.34,.50),W=L*.25,x0=Math.cos(a)*d*1.15,z0=Math.sin(a)*d,b=(r()<.62?R(-.7,.7)+(r()<.5?Math.PI:0):a+R(-.5,.5)),c=Math.cos(b),e=Math.sin(b),h=.035+.17*Math.pow(u,.8)*(1-d*1.1)+R(0,.035),kv=R(.3,1.7),yt=R(-.42,.42),dn=R(0,6);
   yaprakEk(o,(t,s)=>{const x=(t-.5)*L,w=s*W*(1+.0*t),rr=Math.hypot(x0+c*x,(z0+e*x)*1.2),y=h-kv*.42*(t-.5)*(t-.5)-rr*rr*.24+.012*Math.sin(t*9+dn)*Math.abs(s)+yt*w+.10*W*Math.abs(s);return [x0+c*x-e*w,Math.max(y,.03+.02*Math.abs(s)+yk(x0+c*x,z0+e*x)*.8),z0+e*x+c*w]},5,R(.1,.75),R(.50,1.0)*(.62+.38*u))}}
 else{const kz=.27,ky=.165,n=30,m=14,p=[],u=[],I=[];/* bez kusak: demeti sarar, uclara dogru acilir */for(let j=0;j<=m;j++)for(let k=0;k<=n;k++){const X=(j/m*2-1),a=k/n*TA-Math.PI/2,x=X*.235*(1-.16*Math.pow(Math.max(0,Math.sin(a)),2)),ac=1+.13*X*X-.05*Math.cos(X*3)*yum(.2,1,Math.sin(a)),kr=1+.030*Math.sin(X*9+a*3+f)+.022*Math.sin(a*11+X*5);p.push(x+.018*Math.sin(a*5+f)*Math.abs(X),ky+Math.sin(a)*ky*ac*kr*(Math.sin(a)<0?.96:1.04)+.006,Math.cos(a)*kz*ac*kr);u.push(X*.45+.5,k/n*1.6)}for(let j=0;j<m;j++)for(let k=0;k<n;k++){const a=j*(n+1)+k;I.push(a,a+1,a+n+1,a+1,a+n+2,a+n+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(I);g.computeVertexNormals();bz.push(g);
  const ty=ky*2.02+.012;{const d=new T.SphereGeometry(.040,12,9);d.scale(1.25,.72,1);d.translate(0,ty+.012,0);const q=d.attributes.position;for(let j=0;j<q.count;j++)q.setY(j,q.getY(j)+.006*Math.sin(q.getX(j)*120+f));d.computeVertexNormals();bz.push(d)}
  for(const s of [-1,1]){const e=new T.PlaneGeometry(1,1,8,4),q=e.attributes.position;for(let j=0;j<q.count;j++){const t=q.getX(j)+.5,v=q.getY(j),w=.022+.085*Math.pow(t,.8)*(1-.55*t*t);q.setXYZ(j,v*w*2*.55+.02*Math.sin(t*5+s),ty+.016+.050*Math.sin(t*2.7)-.105*t*t+.012*Math.sin(v*9+t*4),s*(.02+.185*t)+v*w*.5)}e.computeVertexNormals();bz.push(e)}
  for(let k=0;k<58;k++){const g_=k%2?1:-1,a=r()*TA,q=Math.sqrt(r())*.86,y0=ky+Math.sin(a)*q*ky*.95+.008,z0=Math.cos(a)*q*kz*.95,L=R(.36,.47),W=L*.23,x0=R(-.02,.07),sr=R(.20,.62)*(1-.3*q),ac=z0*R(.25,.75),yt=R(-.5,.5),dn=R(0,6);
   yaprakEk(o,(t,s)=>{const w=s*W*(.55+.45*yum(.35,.75,t)),x=g_*(x0+L*t),z=z0+ac*t*t+w*Math.cos(yt),y=y0-sr*L*t*t*.62+w*Math.sin(yt)+.012*Math.sin(t*8+dn)*Math.abs(s)*t;return [x,Math.max(y,.012+.02*Math.abs(s)),z]},5,R(.1,.8),R(.60,.96))}}
 return GE[ad]={bz,yp:bitir(o)}};
export const bohcaYap=(ana,i,x,y,z,b=1,a=0,golge=false,tur=0)=>{const {bz,yp}=salikG(i,tur),g=new T.Group(),k=kumaslar()[i%3];for(const [q,m] of [...bz.map(q=>[q,k]),[yp,YE]]){const e=new T.Mesh(q,m);e.receiveShadow=true;e.castShadow=golge;g.add(e)}g.position.set(x,y,z);g.rotation.y=a;g.scale.setScalar(b);ana.add(g);return g};
// ---------------- koltuk altindaki deste: yapraklar kaburga ile kol arasinda yassi durur, saplar onde elde, uclar arkada sarkar
const DEN=18,DEV=120,DEC=[.207,.205,0];let DEG=null;const DQ0=new T.Quaternion(),DQ1=new T.Quaternion().setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(0,1,0),new T.Vector3(0,0,1),new T.Vector3(1,0,0)));
// yapraklar bel olcusunde kurulur (DEC cikarilir): saplar avucta, ayalar govde ile ust kolun arasinda, uclar arkada acilip sarkar.
// Kolun ekseni (omuz, dirsek, bilek) kisi.js'teki koltuk durusundan olculdu; kola ya da govdeye giren nokta disari itilir
const KOLA=[[.173,.370,.048],[.292,.168,.036],[.242,.120,.261]],kolIt=p=>{for(const [A,B,r0,r1] of [[KOLA[0],KOLA[1],.056,.052],[KOLA[1],KOLA[2],.050,.036]]){const u=[0,1,2].map(k=>B[k]-A[k]),l=u[0]*u[0]+u[1]*u[1]+u[2]*u[2],t=Math.min(1,Math.max(0,((p[0]-A[0])*u[0]+(p[1]-A[1])*u[1]+(p[2]-A[2])*u[2])/l)),c=[0,1,2].map(k=>A[k]+u[k]*t),r=r0+(r1-r0)*t;let d=[0,1,2].map(k=>p[k]-c[k]),m=Math.hypot(...d);if(m>=r)continue;if(d[0]>-.4*m){d=[-.72,-.69,0];m=1}for(let k=0;k<3;k++)p[k]=c[k]+d[k]/m*r}
 const z=(p[2]-.025)/.152,y=p[1];if(Math.abs(z)<1&&y>-.08&&y<.36){const x=.196*Math.sqrt(1-z*z);if(p[0]<x)p[0]=x}return p};
const desteG=()=>{if(DEG)return DEG;const r=ras(733),R=(a,b)=>a+(b-a)*r(),o=kap(),kar=(a,b,t)=>a+(b-a)*t;for(let i=0;i<DEN;i++){const q=i/(DEN-1),L=R(.52,.64),W=L*R(.17,.215),yt=R(-.16,.16),y0=R(-.012,.012),z0=.350+R(-.02,.035),ya=R(-.02,.10)*(.4+.6*q),dr=R(.30,.55),f=R(0,6),kt=R(-.012,.012);
  yaprakEk(o,(t,s)=>{const z=z0-L*t*(1-.10*Math.max(0,t-.5)),ar=yum(.02,-.16,z),el=yum(.20,.33,z),w=s*W*(.10+.90*yum(.10,.46,t)),
   x=kar(.200+.040*q,.208+.012*q,el)+ar*ar*(.012+ya)+Math.sin(yt)*w+.016*s*s*t+.005*Math.sin(t*9+f)*Math.abs(s),y=kar(.136+kt,.106+y0*.6,el)+w*Math.cos(yt)*(1-.12*(1-ar))-dr*Math.pow(Math.max(0,t-.50),1.6);
   const p=kolIt([x,y,z]);return [p[0]-DEC[0],p[1]-DEC[1],p[2]-DEC[2]]},DEV/12,R(.12,.75),R(.58,1.0))}return DEG=bitir(o)};
export const desteYap=()=>{const a=desteG(),g=new T.BufferGeometry();for(const k in a.attributes)g.setAttribute(k,a.attributes[k]);const m=new T.Mesh(g,YE);m.receiveShadow=true;m.layers.enable(1);
 // n: yaprak sayisi. koy: w 0 koltuk altinda, 1 iki kolun ustunde onde
 m.kac=n=>{g.setDrawRange(0,DEV*Math.min(DEN,n));m.visible=n>0};m.koy=(s,w)=>{m.position.set(DEC[0]+(.03-DEC[0])*w,DEC[1]+(-.03-DEC[1])*w+.05*Math.sin(Math.PI*w),.40*w).multiplyScalar(s);m.quaternion.slerpQuaternions(DQ0,DQ1,w);m.scale.setScalar(s)};m.kac(0);m.koy(1,0);return m};
// yerdeki salik: yigin yaprak yaprak buyur (oran 0-1), birakilan desteler ustunde durur; dolunca kumas toplanip bohca olur, kenara konur, yenisi serilir
// g: bohcaYap(...,tur 1). yan: bohcalarin konacagi yerler [[x,z],..] (yoksa hic baglanmaz)
const YPN=64,YPV=60;
export const salikDok=(g,{oran=1,yan=null,sc=null,H=null,i=0,a=0,ust=!window.HAFIF}={})=>{const yp=g.children[g.children.length-1],y=new T.BufferGeometry();for(const k in yp.geometry.attributes)y.setAttribute(k,yp.geometry.attributes[k]);y.boundingSphere=new T.Sphere(new T.Vector3(0,.15,0),.8);yp.geometry=y;
 const D=ust?[0,1].map(i=>{const m=desteYap(),b=i*2.9+.6;m.position.set(Math.cos(b)*.13,.1,Math.sin(b)*.13);m.quaternion.setFromAxisAngle(new T.Vector3(0,1,0),b*1.7).multiply(DQ1);g.add(m);return m}):[],BG=(yan||[]).map(([x,z],k)=>{const b=bohcaYap(sc,i,x,H(x,z)+.02,z,1,a+k*1.3,true,0);b.visible=false;return b}),cx=g.position.x,cz=g.position.z,cy=g.position.y;let o=-1,c=0,bk=-1;
 const S={g,oran,hedef:oran,bt:0,uz:0,
  yaz(){const n=Math.round(YPN*S.oran);if(n===o)return;o=n;y.setDrawRange(0,n*YPV);yp.visible=n>0;D.forEach((m,q)=>{m.position.y=.035+.165*S.oran+.02*q;m.updateMatrix()})},
  // n yaprakli deste birakildi; pay: yiginin ne kadar buyudugu
  dok(n,pay=n/18*.12){S.hedef=Math.min(1,S.hedef+pay);if(D.length){c^=1;D[c].kac(n);if(S.oran>.75)D[c^1].kac(0)}},
  gun(dt){if(S.bt)return;if(S.oran!==S.hedef){const f=S.hedef-S.oran;S.oran=Math.abs(f)<.004?S.hedef:S.oran+f*Math.min(1,dt*2.6);S.yaz()}},
  // baglanabilir mi: bos yer var, ya da eski bohca gozden uzak
  hazir(){return BG.length>0&&!S.bt&&S.hedef>.995&&(!BG[(bk+1)%BG.length].visible||S.uz>26)},
  // p 0-1: kumas toplanir, bohca olur, kenara konur, yeni kumas serilir
  bagla(p){if(!S.bt){S.bt=1;bk=(bk+1)%BG.length}const b=BG[bk],[x,z]=yan[bk],q=yum(0,.30,p),e=yum(.55,.78,p),n=yum(.80,1,p);
   if(p<.30){g.scale.set(1-.5*q,1+.25*q,1-.5*q);b.visible=false}else{b.visible=true;const s=.86+.14*yum(.30,.45,p),X=cx+(x-cx)*e,Z=cz+(z-cz)*e;b.position.set(X,cy+(H(x,z)+.02-cy)*e+.24*Math.sin(Math.PI*e),Z);b.scale.setScalar(s);b.updateMatrix();
    if(S.oran>0){S.oran=S.hedef=0;S.yaz();D.forEach(m=>m.kac(0))}g.visible=p>.80;g.scale.set(.35+.65*n,1,.35+.65*n)}
   if(p>=1){g.scale.set(1,1,1);g.visible=true;S.bt=0}g.updateMatrix()}};g.updateMatrix();S.yaz();if(D.length&&oran>.3)D[0].kac(DEN);return S};
// ---------------- isci dongusu: iki yandaki fidelerden kirar, koltugunun altinda biriktirir, salige bosaltir, basa doner
// W.d: 0 kirar, 1 yurur, 2 bosaltir, 3 dolan saligi baglar, 4 salik basinda bekler
export const isciKur=({H,tutL,yG,poz})=>{const L=tutL.L,acf=a=>Math.atan2(Math.sin(a),Math.cos(a)),don=(n,h,dt,v=5.5)=>{const f=acf(h-n.a);n.a+=Math.sign(f)*Math.min(Math.abs(f),v*dt*Math.min(1,.25+Math.abs(f)*2));return Math.abs(acf(h-n.a))},EL=2,YP=3;
 return {
  // S: salikDok + {x,z}; yol salikten iscinin yerine, oradan bir adim oteye uzanir. Yolun ustundeki fideler acilir
  ekle(n,S,i){const l=Math.hypot(n.x-S.x,n.z-S.z),ux=(n.x-S.x)/l,uz=(n.z-S.z)/l,yr=d=>[S.x+ux*d,S.z+uz*d],P=[l-.35,l+.35,l+1.05].map(yr),B=yr(.90);
   L.forEach((v,k)=>{const X=v[0]-S.x,Z=v[2]-S.z,t=X*ux+Z*uz,q=Math.abs(X*uz-Z*ux);if(t>.3&&t<l+1.35&&q<.37)tutL.gizli.add(k)});
   const F=P.map(([x,z])=>[-1,1].map(g=>{let b=null,m=9;L.forEach((v,k)=>{if(tutL.gizli.has(k))return;const X=v[0]-x,Z=v[2]-z,u=Math.hypot(X,Z),q=(X*uz-Z*ux)*g;if(q>.2&&u<1.2&&Math.abs(u-.66)<m){m=Math.abs(u-.66);b=Math.atan2(X,Z)}});return b??Math.atan2(uz*g,-ux*g)}));
   const m=desteYap(),y=new T.Mesh(yG,YE),s=n.k.ol.s;m.koy(s,0);n.k.bel.add(m);y.visible=false;y.receiveShadow=true;y.position.set(0,-.09,.02);y.rotation.z=-Math.PI/2;y.scale.setScalar(.8);n.k.K[8].add(y);
   const w=i%3;[n.x,n.z]=P[w];n.y=H(n.x,n.z);n.k.kok.position.set(n.x,n.y,n.z);n.a=n.a0=F[w][0];m.kac(w*EL*YP);n.isc={d:0,t:(i*.77)%1.6*.5,s:w,j:0,n:w*EL*YP,al:0,v:0,P,B,F,S,m,y,s0:s}},
  // on(x,z,n): onunde oyuncu, esek ya da baska isci var mi
  gun(n,dt,on){const W=n.isc,git=([x,z])=>{const X=x-n.x,Z=z-n.z,d=Math.hypot(X,Z);if(d<.05){W.v=0;return true}const h=Math.atan2(X,Z),f=don(n,h,dt),v=f>.7||on(n.x+X/d*.5,n.z+Z/d*.5,n)?0:Math.min(1.12,.35+d*2.2)*(1-f*.8);W.v+=(v-W.v)*Math.min(1,dt*7);if(!v&&W.v<.12)W.v=0;const a=Math.min(d,W.v*dt);n.x+=X/d*a;n.z+=Z/d*a;n.y=H(n.x,n.z);n.k.kok.position.set(n.x,n.y,n.z);return false},bas=()=>{W.t=0;W.s=0;W.d=1;W.m.koy(W.s0,0)};
   if(W.d===0){don(n,W.F[W.s][W.j],dt,4);W.v=0;W.t+=dt/2.1;if(W.t>.86&&!W.al){W.al=1;W.n+=YP;W.m.kac(W.n)}if(W.t>=1){W.t=W.al=0;if(++W.j>=EL){W.j=0;W.d=1;W.s++}}}
   else if(W.d===1){const son=W.s>=W.P.length;if(git(son?W.B:W.P[W.s])){W.t=0;W.d=son?4:0}}
   else if(W.d===4){W.v=0;don(n,Math.atan2(W.S.x-n.x,W.S.z-n.z),dt,4.5);if(!W.S.bt)W.d=2}
   else if(W.d===2){W.v=0;const f=don(n,Math.atan2(W.S.x-n.x,W.S.z-n.z),dt,4.5);if(W.t>0||f<.25)W.t+=dt/2.0;W.m.koy(W.s0,desteW(W.t));if(W.t>.52&&W.n){W.S.dok(W.n);W.n=0;W.m.kac(0)}if(W.t>=1){if(W.S.hazir()){W.d=3;W.t=0}else bas()}}
   else{W.v=0;don(n,Math.atan2(W.S.x-n.x,W.S.z-n.z),dt,4.5);W.t+=dt/5.4;W.S.bagla(Math.min(1,W.t));if(W.t>=1)bas()}
   n.a0=n.a;return W.v},
  // kon: 1 dinler, 2 el sallar. Konusurken isi birakir, destesi koltugunun altinda kalir
  poz(n,dt,kon){const W=n.isc,k=n.k,f=W.n/DEN;W.y.visible=!kon&&W.d===0&&W.t>.44&&W.t<.86;if(kon){W.v=0;if(W.d===2&&W.n){W.t=0;W.m.koy(W.s0,0)}if(kon>1)poz.selam(k,n.t);else poz.dur(k,n.t);if(W.n)poz.koltuk(k,f)}else if(W.d===0)poz.binik(k,W.t,f);else if(W.d===2&&W.t>0)poz.bosalt(k,W.t);else if(W.d===3)poz.bagla(k,W.t,n.t);else{if(W.v>.1)poz.yuru(k,dt,W.v/n.olc);else poz.dur(k,n.t);if(W.n)poz.koltuk(k,f)}}}};
export const desteW=p=>yum(.04,.34,p);
// ---------------- binik
// her fidenin dibinde 3 binik; oyuncuya yakin fideler ayri cizilir, kirilan yaprak eksilir
export const binikKur=({sc,tutL,H,N=150})=>{const HD=[.115,.075,.150],A=[0,2.2,4.25],yG=binikKur.yG();
 // binigi alinmis govde: en alttaki uc yaprak yok
 const fG=(()=>{const g=tutunG(15,4,2,1,5),n=3*4*2*6,o=new T.BufferGeometry();for(const a of ['position','normal','uv','color']){const q=g.attributes[a];o.setAttribute(a,new T.BufferAttribute(q.array.slice(n*q.itemSize),q.itemSize))}return o})();
 const m=YM,kur=(g,n,gl)=>{const e=new T.InstancedMesh(g,m,n);e.count=0;e.frustumCulled=false;e.castShadow=gl;e.receiveShadow=true;e.renderOrder=2;e.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3).fill(1),3);sc.add(e);return e},F=kur(fG,N,false),Y=kur(yG,N*3,false),D=new Map(),q=new T.Object3D(),C=new T.Color(),c0=new T.Color();
 const yaz=()=>{let f=0,y=0;for(const [k,d] of D){F.setMatrixAt(f,tutL.mt[k]);c0.copy(tutL.rk[k]);F.setColorAt(f++,c0);const v=tutL.L[k];for(let j=0;j<3;j++){if(d.al&1<<j)continue;const a=yer(k,j);q.position.set(v[0],v[1]-.04+HD[j]*v[3],v[2]);q.rotation.set(0,-a,0);q.scale.setScalar(v[3]*(1.04-.05*j));q.updateMatrix();Y.setMatrixAt(y,q.matrix);C.setRGB(c0.r*1.03,c0.g,c0.b*.97);Y.setColorAt(y++,C)}}F.count=f;Y.count=y;F.instanceMatrix.needsUpdate=Y.instanceMatrix.needsUpdate=F.instanceColor.needsUpdate=Y.instanceColor.needsUpdate=true},
  yer=(k,j)=>tutL.L[k][4]+A[j]+.3*Math.sin(k*1.7+j*2.1);
 return {yG,D,yer,
  // yakindaki fideleri devral
  yakin(x,z,r=4.2){let yeni=false;for(const [k,d] of D){if(!d.al&&Math.hypot(tutL.L[k][0]-x,tutL.L[k][2]-z)>9){D.delete(k);tutL.gizli.delete(k);yeni=true}}for(let k=0;k<tutL.L.length&&D.size<N;k++){const v=tutL.L[k];if(Math.abs(v[0]-x)>r||Math.abs(v[2]-z)>r||D.has(k)||tutL.gizli.has(k))continue;D.set(k,{al:0});tutL.gizli.add(k);yeni=true}if(yeni)yaz();return yeni},
  // binigi duran en yakin fide
  enY(x,z){let b=null,m=6;for(const [k,d] of D){if(d.al===7)continue;const v=tutL.L[k],u=Math.hypot(v[0]-x,v[2]-z);if(u<m){m=u;b=v}}return b},
  // oyuncunun uzanabilecegi binik: onundeki en yakin fidenin oyuncuya en yakin yapragi
  sec(x,z,fx,fz){let b=null,m=1.25;for(const [k,d] of D){if(d.al===7)continue;const v=tutL.L[k],dx=v[0]-x,dz=v[2]-z,u=Math.hypot(dx,dz);if(u>1.7)continue;const s=u-.5*(dx*fx+dz*fz)/Math.max(.2,u);if(s<m){m=s;b=k}}if(b===null)return null;const v=tutL.L[b];let j=-1,e=9;for(let i=0;i<3;i++){if(D.get(b).al&1<<i)continue;const a=yer(b,i),u=Math.hypot(v[0]+Math.cos(a)*.35-x,v[2]+Math.sin(a)*.35-z);if(u<e){e=u;j=i}}return {k:b,j,x:v[0],z:v[2],y:v[1]+HD[j]*v[3]}},
  al(k,j){const d=D.get(k);if(d){d.al|=1<<j;yaz()}}}};
// dipteki tek binik yapragi (hasat.js de kullanir)
let BYG=null;binikKur.yG=()=>BYG||(BYG=(()=>{const o=kap();yaprakEk(o,(t,s)=>{const L=.66,b=1.45,e0=.62,e=e0-b*t,x=.012+L*(Math.sin(e0)-Math.sin(e))/b,y=L*(Math.cos(e)-Math.cos(e0))/b;return [x-Math.sin(e)*.035*s*s,y+.030*Math.abs(s)*Math.cos(e)*(1-t)+.012*Math.sin(t*9+s*2)*Math.abs(s),s*L*.29*(1-.06*t)]},7,.62,.98);return bitir(o)})());
