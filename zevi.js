// Bostan: avlunun yanindaki dort tirh. Titun: ekilir, sulanir, otu alinir, toplanir, sirikta kurur, yumusatilir, mengenede denk olur, Mahsuni'ye satilir. Bacan ve isot da ekilir
// Sureler gercek saatle olculur: oyun kapaliyken de buyur ve kurur. Hepsi yuklemede sahnededir, sonra yalniz olculer ve renkler degisir
import * as T from 'three';
import {yaprakM,tutunG} from 'grafik';
import {yapMat} from './tutun.js';
import {sopaG} from './sis.js';
const TAU=Math.PI*2,kis=(v,a,b)=>v<a?a:v>b?b:v,yum=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)},hs=(i,j=0)=>{const q=Math.sin(i*127.1+j*311.7)*43758.5453;return q-Math.floor(q)};
// tirhlarin ortasi (avlu olculeri u,v), eni ve boyu; sirik, mengene, kapi
const YT=[[-6.75,11.0],[-6.75,13.7],[-9.75,11.0],[-9.75,13.7]],EN=2.5,BY=2.1,SR=[-12.75,12.6],MN=[-12.6,8.95],KP=[-3.75,8.9];
// urun: ad, buyume sureleri (saniye), kac kez toplanir, toplamada kac tane
export const URUN=[null,{ad:'Titûn',t:[150,210],n:3,v:1},{ad:'Bacan',t:[110,150],n:2,v:4},{ad:'Îsot',t:[110,150],n:2,v:4}],KURU=240;
const SAYI=6,SIRIK=4,ILK=12;// yatak sayilari ve sirik kayitlari ILK'ten sonra
export const zeviKur=({sc,H,AV,TX,P,O,ILR,PARA,kisi,soyle,uyari,ses,yaz,serbest,damla=()=>false,mesgul=()=>false,engel})=>{
 const W=(u,v)=>AV.W(u,v),A0=AV.A0,m1=new T.Matrix4(),q1=new T.Quaternion(),e1=new T.Euler(),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),YE=new T.Vector3(0,1,0),C=new T.Color(),bos=new T.Matrix4().makeScale(0,0,0),su=()=>Date.now()/1000;
 // ---------------- kayit: [basladi, titun fidesi, bacan tohumu, isot tohumu, yas yaprak, yas kalite toplami, kuru yaprak, kuru kalite toplami, denk, denk kalite toplami, bacan, isot, 4 x [urun, evre, zaman, is, kalite], 4 x [evre, zaman, kalite]]
 // tirh evresi: 0 bos, 1 ilk suyu bekler, 2 buyur, 3 ot ve su ister (is: 1 su, 2 ot), 4 buyur, 5 toplanir (is: kac kez toplandi). Sirik evresi: 0 bos, 1 kurur, 2 yumusak
 const UZ=ILK+4*5+SIRIK*3,BOS=()=>Array(UZ).fill(0);let D=BOS(),kir=true,sonK='';
 const Y=i=>ILK+i*5,S_=i=>ILK+20+i*3,oku=()=>{const v=ILR.al('zv'),j=JSON.stringify(v);/* puan gelince de cagrilir: kayit ayniysa eldeki durur */if(j===sonK)return;sonK=j;D=BOS();if(v)for(let i=0;i<UZ;i++)D[i]=Math.max(0,v[i]||0);const n=su();for(let i=0;i<4;i++){if(D[Y(i)]>3)D[Y(i)]=0;if(D[Y(i)+2]>n)D[Y(i)+2]=n}for(let i=0;i<SIRIK;i++)if(D[S_(i)+1]>n)D[S_(i)+1]=n;kir=true},
  koy=()=>{const v=D.map(v=>Math.round(v));sonK=JSON.stringify(v);ILR.koy('zv',v);kir=true};
 // evreleri saate gore ilerlet
 const ilerle=()=>{const n=su();let d=0;for(let i=0;i<4;i++){const y=Y(i),q=URUN[D[y]];if(!q)continue;if(D[y+1]===2&&n-D[y+2]>=q.t[0]){D[y+1]=3;D[y+3]=damla()?2:3;D[y+2]+=q.t[0];d=1}else if(D[y+1]===4&&n-D[y+2]>=q.t[1]){D[y+1]=5;D[y+3]=0;D[y+2]=n;d=2;uyari(q.ad+' gihîşt!')}else if(D[y+1]===1&&damla()){D[y+1]=2;D[y+2]=n;d=1}}return d};
 const kuruyor=i=>D[S_(i)]===1?kis((su()-D[S_(i)+1])/KURU,0,1):D[S_(i)]?1:0;
 // ---------------- govdeler
 const lam=o=>new T.MeshLambertMaterial(o),kume=(g,m,n,gol=true)=>{const e=new T.InstancedMesh(g,m,n);for(let i=0;i<n;i++){e.setMatrixAt(i,bos);e.setColorAt(i,C.set('#ffffff'))}e.castShadow=gol;e.receiveShadow=true;e.frustumCulled=false;sc.add(e);return e};
 // toprak tirhlar: kenari yatik, ustu iki karik
 const TPR=YT.map(([u0,v0],b)=>{const nx=16,ny=8,p=[],u=[],c=[],I=[];for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const a=i/nx*2-1,k=j/ny*2-1,X=u0+a*EN/2,V=v0+k*BY/2,[x,z]=W(X,V),e=Math.max(Math.abs(a),Math.abs(k)),ic=1-yum(.55,1,e),s=.075+.055*Math.cos(k*Math.PI*2)+.018*Math.sin(a*19+b*3)*Math.cos(k*11+a*4);p.push(x+.05*Math.sin(k*9+b)*ic,H(x,z)-.05+(.06+s)*ic,z+.05*Math.sin(a*8+b)*ic);u.push(X*.55,V*.55);const t=.86+.20*hs(i+b*31,j)+.16*(s-.07)*6;c.push(t,t*.97,t*.93);if(i&&j){const q=j*(nx+1)+i;I.push(q-nx-2,q-1,q-nx-1,q-nx-1,q-1,q)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(I);g.computeVertexNormals();if(g.attributes.normal.getY(40)<0){const q=g.index.array;for(let i=0;i<q.length;i+=3){const t=q[i];q[i]=q[i+1];q[i+1]=t}g.computeVertexNormals()}const m=new T.Mesh(g,lam({map:TX['toprak.jpg'],vertexColors:true,color:'#a98a6a'}));m.receiveShadow=true;m.matrixAutoUpdate=false;sc.add(m);return m});
 // fideler: her tirhta uc sutun iki sira. Sebze ayni yapraktan daha sik ve kisa
 const yM=yaprakM(yapMat().map,.42,.03,1,true),AZ=window.HAFIF>1,FD=kume(tutunG(AZ?9:15,AZ?2:4,AZ?1:2,1,5),yM,4*SAYI),SB=kume(tutunG(AZ?12:22,2,1,.62,9),yM,4*SAYI),OT=kume(tutunG(6,1,1,.45,3),yM,4*9,false),MV=kume(new T.SphereGeometry(1,9,7),lam({color:'#ffffff'}),4*SAYI*4,false);
 const yer=YT.map(([u0,v0],b)=>Array.from({length:SAYI},(_,i)=>{const [x,z]=W(u0+((i%3)-1)*.80+(hs(i,b)-.5)*.10,v0+(i<3?-.5:.5)*1.02+(hs(i,b+9)-.5)*.08);return [x,H(x,z)+.09,z,hs(i,b+3)*TAU,.88+.24*hs(i,b+5)]})),
  otYer=YT.map(([u0,v0],b)=>Array.from({length:9},(_,i)=>{const [x,z]=W(u0+(hs(i,b+20)-.5)*2.1,v0+(hs(i,b+30)-.5)*1.6);return [x,H(x,z)+.08,z,hs(i,b)*TAU,.16+.12*hs(i,b+8)]}));
 // agac isleri: sirik iskelesi ve mengene
 const ahsap=TX['d_ahsap.jpg']||TX['kaya.jpg'],sil=kume(new T.CylinderGeometry(.5,.54,1,8).translate(0,.5,0),lam({map:ahsap}),14),kut=kume(new T.BoxGeometry(1,1,1),lam({map:ahsap}),10);let sn=0,kn=0;const MA=-A0+Math.PI/2;
 const cub=(a,b,r,c='#c9a884')=>{v1.copy(a);v2.copy(b).sub(v1);const l=v2.length();q1.setFromUnitVectors(YE,v2.normalize());m1.compose(v1,q1,v3.set(r*2,l,r*2));sil.setMatrixAt(sn,m1);sil.setColorAt(sn++,C.set(c))},P3=(u,v,h)=>{const [x,z]=W(u,v);return new T.Vector3(x,H(x,z)+h,z)},
  dk=(u,v,h,a,b,c,r='#b8916a')=>{const [x,z]=W(u,v);q1.setFromAxisAngle(YE,MA);m1.compose(v1.set(x,TB+h,z),q1,v3.set(a,b,c));kut.setMatrixAt(kn,m1);kut.setColorAt(kn++,C.set(r))};
 // mengenenin yuzu bahce kapisina bakar
 const RH=1.86,rY=Math.max(...[-1.6,0,1.6].map(k=>{const [x,z]=W(SR[0],SR[1]+k);return H(x,z)}))+RH,ray=k=>[-1.62,1.62].map(d=>{const [x,z]=W(SR[0]+k,SR[1]+d);return new T.Vector3(x,rY,z)});
 for(const k of [-.80,.80]){const [a,b]=ray(k);for(const q of [a,b])cub(new T.Vector3(q.x,H(q.x,q.z)-.25,q.z),new T.Vector3(q.x,rY+.10,q.z),.045);const y=v3.copy(b).sub(a).normalize().multiplyScalar(.22).clone();cub(a.clone().sub(y),b.clone().add(y),.036)}
 for(const d of [-1.62,1.62])cub(P3(SR[0]-.8,SR[1]+d,.35),P3(SR[0]+.8,SR[1]+d,1.35),.026);
 // icinden gecilmesin: aski direkleri, mengene, denkler
 {const o=W(0,0),b=W(1,0),a=Math.atan2(b[1]-o[1],b[0]-o[0]),kt=(u,v,g,d,h)=>{const [x,z]=W(u,v),y=H(x,z);engel.push([x,y,z,g,d,a,'ev',y+h])};for(const k of [-.8,.8])for(const d of [-1.62,1.62])kt(SR[0]+k,SR[1]+d,.12,.12,2.1);kt(MN[0],MN[1],.6,1.42,1.8);kt(MN[0]-.15,MN[1]+1.22,.9,.5,.6)}
 const [mx,mz]=W(...MN),TB=H(mx,mz);dk(MN[0],MN[1],.09,1.42,.18,.62);dk(MN[0],MN[1]-.56,.86,.13,1.5,.17);dk(MN[0],MN[1]+.56,.86,.13,1.5,.17);dk(MN[0],MN[1],1.56,1.42,.19,.24);dk(MN[0],MN[1]-.56,.06,.18,.12,.95,'#9c7752');dk(MN[0],MN[1]+.56,.06,.18,.12,.95,'#9c7752');
 // hareketli parcalar: vida ile kolu, baski tahtasi, yaprak kumesi
 const vd=new T.Group(),oM=lam({map:ahsap,color:'#c9a07a'}),tk=(g,m,x=0,y=0,z=0)=>{const e=new T.Mesh(g,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;return e};vd.add(tk(new T.CylinderGeometry(.045,.045,1.15,10),oM,0,.42),tk(new T.CylinderGeometry(.020,.020,1.05,7).rotateZ(Math.PI/2),oM,0,.86));{const y=[];for(let i=0;i<=90;i++){const a=i/90*TAU*9;y.push(new T.Vector3(Math.cos(a)*.047,-.1+i/90*.86,Math.sin(a)*.047))}vd.add(tk(new T.TubeGeometry(new T.CatmullRomCurve3(y),110,.009,4),oM))}
 const bt=tk(new T.BoxGeometry(.92,.07,.52),oM),yk=tk(new T.BoxGeometry(.80,1,.44,6,3,4),lam({color:'#ffffff'}));{const p=yk.geometry.attributes.position,c=[];for(let i=0;i<p.count;i++){p.setX(i,p.getX(i)*(1+.05*Math.sin(p.getY(i)*17+p.getZ(i)*9)));const t=.75+.35*hs(i,2);c.push(.40*t,.235*t,.10*t)}yk.geometry.translate(0,.5,0);yk.geometry.setAttribute('color',new T.Float32BufferAttribute(c,3));yk.material.vertexColors=true;yk.geometry.computeVertexNormals()}
 for(const e of [vd,bt,yk]){e.rotation.y=MA;sc.add(e)}
 // denk: iki yerinden iple bagli yaprak balyasi
 const dG=new T.BoxGeometry(.62,.30,.40,16,5,5);{const p=dG.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ip=Math.abs(Math.abs(x)-.155)<.03,k=ip?.955:1+.05*Math.sin(x*31+y*17)*Math.cos(z*23+x*9)-.16*Math.pow(Math.abs(x)/.31,6);p.setXYZ(i,x*(1-.10*(y*y*20+z*z*9)*.3),y*k,z*k);const t=.75+.5*hs(i,5);if(ip)c.push(.62,.50,.32);else c.push(.23*t,.125*t,.050*t)}dG.setAttribute('color',new T.Float32BufferAttribute(c,3));dG.computeVertexNormals()}
 const DNK=kume(dG,lam({vertexColors:true}),6);
 // siriklar: yas ve kuru yaprakli iki kume, renk karisir
 const YS=kume(sopaG(511,0,AZ?2:3),yapMat(),SIRIK),KR=kume(sopaG(617,1,AZ?2:3),yapMat(),SIRIK),SO=kume(new T.CylinderGeometry(.014,.017,1.95,7).rotateZ(Math.PI/2),lam({color:'#8a6844'}),SIRIK);
 const X=new T.Vector3(W(1,0)[0]-W(0,0)[0],0,W(1,0)[1]-W(0,0)[1]).normalize(),Zy=new T.Vector3().crossVectors(X,YE),sYer=Array.from({length:SIRIK},(_,i)=>{const [x,z]=W(SR[0],SR[1]-1.2+i*.80);return new T.Vector3(x,rY+.045,z)});
 // elde: sulama kabi, kucuk capa, yaprak destesi
 const el_=new T.Group(),kapM=lam({color:'#8f9da3'}),kab=new T.Group(),cpa=new T.Group();kab.add(tk(new T.CylinderGeometry(.085,.10,.20,14),kapM,0,-.17,0),tk(new T.CylinderGeometry(.012,.020,.26,8).rotateZ(-1.0),kapM,.17,-.13,0),tk(new T.CylinderGeometry(.045,.030,.03,10).rotateZ(-1.0),kapM,.285,-.06,0),tk(new T.TorusGeometry(.075,.008,6,16,Math.PI),kapM,0,-.07,0));
 cpa.add(tk(new T.CylinderGeometry(.015,.017,.62,8),oM,0,-.10,0),tk(new T.BoxGeometry(.012,.10,.15),kapM,.0,-.41,.08));kab.visible=cpa.visible=false;el_.add(kab,cpa);sc.add(el_);/* sahne matrisleri kendiliginden yenilenmez */for(const g of [vd,el_])g.traverse(e=>e.updateMatrix());let elT=0;
 // ---------------- cizim: kayittan sahne
 const buy=i=>{const y=Y(i),e=D[y+1],q=URUN[D[y]],n=su();return !e?0:e===1?.13:e===2?.13+.37*kis((n-D[y+2])/q.t[0],0,1):e===3?.5:e===4?.5+.5*kis((n-D[y+2])/q.t[1],0,1):1};
 const ciz=()=>{kir=false;let mv=0;for(let b=0;b<4;b++){const y=Y(b),u=D[y],e=D[y+1],is=D[y+3],g=buy(b),kuru=!e||e===1||e===3&&is&1;TPR[b].material.color.set(kuru?'#d6d3c2':'#8d8a80');
   for(let i=0;i<SAYI;i++){const [x,yy,z,a,s]=yer[b][i],n=b*SAYI+i,sy=e===5&&u===1&&i<is*2;q1.setFromAxisAngle(YE,a);const k=g*s*(u>1?.72:1.02);
    m1.compose(v1.set(x,yy,z),q1,v3.set(k*(sy?.22:1),k*(sy?.86:1),k*(sy?.22:1)));FD.setMatrixAt(n,u===1&&e?m1:bos);SB.setMatrixAt(n,u>1&&e?m1:bos);const o=e===5?1:e===4?.3*g:0,sol=e===3&&is&1?.22:0;FD.setColorAt(n,C.setRGB(.60+.34*o+sol,.80-.02*o-sol*.6,.52-.12*o));SB.setColorAt(n,C.setRGB(.52+sol,.78-sol*.5,.50));
    for(let j=0;j<4;j++){const f=u>1&&e>=4&&g>.62&&!(e===5&&j<is*2)?yum(.62,1,g):0,c=a+j*1.62+i,r=.20*k;if(f)m1.compose(v1.set(x+Math.cos(c)*r,yy+k*(.38+.15*(j%3)),z+Math.sin(c)*r),q1.setFromEuler(e1.set(.3,c,.2)),u===2?v3.set(.042*f,.038*f,.042*f):v3.set(.018*f,.060*f,.018*f));MV.setMatrixAt(mv,f?m1:bos);const ol=e===5?1:yum(.80,1,g)*.8;MV.setColorAt(mv++,u===2?C.setRGB(.30+.52*ol,.42-.34*ol,.06):C.setRGB(.16+.60*ol*(j%2),.42-.34*ol*(j%2),.05))}}
   const ot=e===3&&is&2?1:e===2&&u?yum(.6,1,(su()-D[y+2])/URUN[u].t[0])*.7:0;for(let i=0;i<9;i++){const [x,yy,z,a,s]=otYer[b][i];q1.setFromAxisAngle(YE,a);m1.compose(v1.set(x,yy,z),q1,v3.setScalar(s*ot*2.1));OT.setMatrixAt(b*9+i,ot>.05?m1:bos);OT.setColorAt(b*9+i,C.setRGB(.62,1.02,.42))}}
  for(let i=0;i<SIRIK;i++){const e=D[S_(i)],k=kuruyor(i),p=sYer[i];m1.makeBasis(X,YE,Zy).setPosition(p);YS.setMatrixAt(i,e&&k<.75?m1:bos);KR.setMatrixAt(i,e&&k>=.75?m1:bos);SO.setMatrixAt(i,m1);YS.setColorAt(i,C.setRGB(1+.9*k,1+.25*k,1-.35*k));const t=e===2?.50:.72;KR.setColorAt(i,C.setRGB(t,t*.78,t*.95))}
  for(let i=0;i<6;i++){const [x,z]=W(MN[0]+.10-(i%2)*.50,MN[1]+1.22+.03*(i%3));m1.compose(v1.set(x,H(...W(MN[0]+.1,MN[1]+1.22))+.15+Math.floor(i/2)*.30,z),q1.setFromAxisAngle(YE,MA+.12*(hs(i,4)-.5)),v3.set(1,1,1));DNK.setMatrixAt(i,i<D[8]?m1:bos);DNK.setColorAt(i,C.setScalar(.85+.3*hs(i,7)))}
  for(const e of [FD,SB,OT,MV,YS,KR,SO,DNK]){e.instanceMatrix.needsUpdate=true;e.instanceColor.needsUpdate=true}};
 let bas=0,basH=0,don=0;const menCiz=()=>{const n=Math.min(1,D[6]/4),y0=.18,h=(D[6]||mn)?(.62-.40*bas)*(mn?1:.35+.65*n):0,b=Math.max(y0+h+.035,.42);yk.visible=h>0;yk.position.set(mx,TB+y0,mz);yk.scale.set(1,Math.max(h,.01),1);bt.position.set(mx,TB+(h?y0+h+.035:.62),mz);vd.position.set(mx,bt.position.y+.09,mz);vd.rotation.y=MA+don;for(const e of [yk,bt,vd]){e.updateMatrix();e.updateMatrixWorld(true)}};
 // ---------------- is
 const uzK=(u,v)=>{const [x,z]=W(u,v);return Math.hypot(P.x-x,P.z-z)},icerde=()=>{const [u,v]=AV.yerel(P.x,P.z);return u<-4.3&&u>-15&&v>7.3&&v<16.2};
 // eli mesgul et, yarisinda isi yap
 const isYap=(x,z,al,f,sn=.95)=>{P.topla=sn;P.hy=Math.atan2(x-P.x,z-P.z);elT=sn+.15;kab.visible=al==='su';cpa.visible=al==='capa';const s=ses();if(al==='su')for(const g of [180,420,640])setTimeout(()=>s&&s.adim('su'),g);else setTimeout(()=>s&&s.adim(al==='capa'?'toprak':'yaprak'),240);setTimeout(()=>{f();koy();yaz()},sn*520)};
 const ustalik=()=>ILR.usta('cift'),hizli=()=>1-.07*ustalik();
 // aletle ayni sutundaki obur tirh da yapilir
 const grup=(b,sart,alet)=>PARA.alet(alet)?[b,b^1].filter((q,i)=>!i||sart(q)):[b];
 const ek=(b,u)=>{const y=Y(b);if(!D[u])return;D[u]--;const [x,z]=W(...YT[b]);isYap(x,z,'yaprak',()=>{D[y]=u;D[y+1]=1;D[y+2]=su();D[y+3]=0;D[y+4]=40+2*ustalik();ILR.calis('cift',2);if(damla())ilerle()})};
 const sula=b=>{const L=grup(b,q=>D[Y(q)+1]===1||D[Y(q)+1]===3&&D[Y(q)+3]===1,2),[x,z]=W(...YT[b]);isYap(x,z,'su',()=>{for(const q of L){const y=Y(q);if(D[y+1]===1){D[y+1]=2;D[y+2]=su()}else if(D[y+1]===3){D[y+3]&=2;bitB(q)}ILR.calis('cift',2)}},hizli())},
  otla=b=>{const L=grup(b,q=>D[Y(q)+1]===3&&D[Y(q)+3]&2,1),[x,z]=W(...YT[b]);isYap(x,z,'capa',()=>{for(const q of L){D[Y(q)+3]&=1;bitB(q);ILR.calis('cift',3)}},hizli())},
  // ot ve su bitince ikinci buyume; vaktinde yapilan is kaliteyi artirir
  bitB=b=>{const y=Y(b);if(D[y+3])return;const g=su()-D[y+2];D[y+4]+=g<240?20:g<900?12:5;D[y+1]=4;D[y+2]=su()},
  topla=b=>{const y=Y(b),u=D[y],q=URUN[u],[x,z]=W(...YT[b]);isYap(x,z,'yaprak',()=>{if(D[y+1]!==5)return;if(u===1){D[4]++;D[5]+=D[y+4]}else D[8+u]+=q.v;D[y+3]++;ILR.calis('cift',3);if(D[y+3]>=q.n){for(let i=0;i<5;i++)D[y+i]=0;ILR.ver(4)}},.75*hizli())};
 const [sx,sz]=W(...SR),as=()=>{const i=[0,1,2,3].find(i=>!D[S_(i)]);if(i===undefined||D[4]<3)return;isYap(sx,sz,'yaprak',()=>{const k=D[5]/D[4];D[4]-=3;D[5]-=k*3;D[S_(i)]=1;D[S_(i)+1]=su();D[S_(i)+2]=k;ILR.calis('cift',2)},.9)},
  nem=()=>isYap(sx,sz,'su',()=>{for(let i=0;i<SIRIK;i++)if(kuruyor(i)>=1)D[S_(i)]=2}),
  daxe=()=>isYap(sx,sz,'yaprak',()=>{for(let i=0;i<SIRIK;i++)if(D[S_(i)]===2){D[6]++;D[7]+=D[S_(i)+2];D[S_(i)]=D[S_(i)+1]=D[S_(i)+2]=0}});
 // ---------------- mengene oyunu: ibre yesildeyken bas, uc tur
 const st=document.createElement('style');st.textContent='#mng{position:absolute;left:50%;bottom:calc(var(--b,0px) + 118px);transform:translateX(-50%);width:min(380px,64vw);padding:8px 12px 10px;border-radius:14px;background:#17140fd9;box-shadow:inset 0 0 0 1px #e0b87840;color:#fffaf0;font:600 14px/1.3 system-ui,sans-serif;text-align:center}#mng[hidden]{display:none}#mng div{position:relative;height:18px;margin-top:6px;border-radius:9px;background:#0008;overflow:hidden}#mng i{position:absolute;top:0;bottom:0;border-radius:6px;background:#8fd16a}#mng i.o{background:#d6eec2}#mng u{position:absolute;top:0;bottom:0;width:4px;margin-left:-2px;background:#fffaf0;border-radius:2px;box-shadow:0 0 0 1px #000a}#erk em.zv{display:block;margin-top:5px;padding-top:5px;border-top:1px solid #e0b87833;font-style:normal;font-size:.86em;color:#c5dba6}';document.head.append(st);
 const kt=document.createElement('div');kt.id='mng';kt.hidden=true;kt.innerHTML='<span></span><div><i></i><i class="o"></i><u></u></div>';document.getElementById('hud').append(kt);const [yz,cb]=kt.children,[ye,yo,ib]=cb.children;
 let mn=null;const tur=()=>{mn.m=.25+.5*Math.random();mn.w=[.26,.21,.17][mn.n];mn.t=0;ye.style.left=(mn.m-mn.w/2)*100+'%';ye.style.width=mn.w*100+'%';yo.style.left=(mn.m-mn.w/6)*100+'%';yo.style.width=mn.w/3*100+'%';yz.textContent=`Bişidîne ${mn.n+1}/3`},
  menBas=()=>{mn={n:0,p:0,t:0,bek:0,x:P.x,z:P.z};bas=basH=0;P.hy=Math.atan2(mx-P.x,mz-P.z);tur();kt.hidden=false},
  menVur=()=>{if(!mn||mn.bek>0)return;const u=Math.abs(mn.ib-mn.m),s=ses();const p=u<mn.w/6?13:u<mn.w/2?9:3;mn.p+=p;yz.textContent=p>12?'Pir baş!':p>8?'Baş e!':'Hinekî sist ma';s&&(p>8?s.tok&&s.tok(.6,0):s.kopar());basH=(mn.n+1)/3;mn.bek=.75;mn.n++},
  menBit=()=>{const n=D[6],k=n?D[7]/n:0,q=kis(k+mn.p,0,100);D[6]=0;D[7]=0;D[8]+=n;D[9]+=q*n;mn=null;kt.hidden=true;setTimeout(()=>{basH=bas=0},900);koy();yaz();ILR.ver(4+n*2);ILR.calis('cift',4);const s=ses();s&&s.tamam&&s.tamam();uyari(`${n} denk · kalîte %${Math.round(q)}`)};
 // ---------------- E isi: en yakin is
 const tohum=()=>[1,2,3].filter(u=>D[u]>0);let sec=1;
 const elB=b=>{const y=Y(b),e=D[y+1],is=D[y+3],q=URUN[D[y]];if(!e){const L=tohum();if(!L.length)return {y:'Şitil tune: li dikanê bikire',f:()=>uyari('Şitil û tov li dikana Mahsunî hene')};if(!L.includes(sec))sec=L[0];const u=sec;return {y:`${u===1?'Titûnê':u===2?'Bacanan':'Îsotan'} biçîne <small>(${D[u]})</small>`,f:()=>ek(b,u)}}
  if(e===1||e===3&&is===1)return {y:'Av bide',f:()=>sula(b)};if(e===3)return {y:'Giyayê biqetîne',f:()=>otla(b)};if(e===5)return {y:D[y]===1?`Pelan biqetîne <small>${is}/3</small>`:D[y]===2?'Bacanan biçine':'Îsotan biçine',f:()=>topla(b)};return null};
 const elS=()=>{const e=[0,1,2,3].map(i=>D[S_(i)]),h=[0,1,2,3].filter(i=>kuruyor(i)>=1);if(e.includes(2))return {y:'Pelên nerm daxîne',f:daxe};if(D[4]>=3&&e.includes(0))return {y:`Pelan daliqîne <small>(${Math.floor(D[4]/3)})</small>`,f:as};if(h.length)return {y:'Avê lê bireşîne, bila nerm bibe',f:nem};return null};
 const elM=()=>D[6]?{y:`Titûnê têxe mengeneyê <small>(${D[6]})</small>`,f:menBas}:null;
 const el=()=>{if(!D[0]||!serbest()||mesgul())return null;if(mn)return mn.bek>0?null:{t:'is',y:'Bişidîne!',f:menVur};if(!icerde())return null;const [pu,pv]=AV.yerel(P.x,P.z);let b=null,m=9;
  // en yakin ve bakilan is
  const dene=(u,v,a,k,uz,f)=>{const d=Math.hypot(Math.max(0,Math.abs(pu-u)-a),Math.max(0,Math.abs(pv-v)-k));if(d>uz)return;const [x,z]=W(u,v),s=d+.55*(1-Math.cos(Math.atan2(x-P.x,z-P.z)-P.yon));if(s<m){const q=f();if(q){m=s;b=q}}};
  YT.forEach(([u,v],i)=>dene(u,v,EN/2,BY/2,.75,()=>elB(i)));dene(...SR,.8,1.6,1.0,elS);dene(...MN,.35,.7,1.2,elM);return b&&{t:'is',y:b.y,f:b.f}};
 // ---------------- siradaki is: gorev kutusundaki satir ve hedef
 const dk_=s=>s>90?Math.ceil(s/60)+' deqe':Math.max(1,Math.ceil(s))+' sanî',kalan=()=>{const n=su(),L=[];for(let i=0;i<4;i++){const y=Y(i),q=URUN[D[y]];if(q&&(D[y+1]===2||D[y+1]===4))L.push(q.t[D[y+1]===2?0:1]-(n-D[y+2]))}for(let i=0;i<SIRIK;i++)if(D[S_(i)]===1&&kuruyor(i)<1)L.push(KURU-(n-D[S_(i)+1]));return L.length?Math.min(...L):0};
 const isler=()=>{const T_=f=>[0,1,2,3].filter(f),t5=T_(i=>D[Y(i)+1]===5),su_=T_(i=>D[Y(i)+1]===1||D[Y(i)+1]===3),bo=T_(i=>!D[Y(i)+1]),kr=T_(i=>kuruyor(i)>=1&&D[S_(i)]===1),yu=T_(i=>D[S_(i)]===2),as_=T_(i=>!D[S_(i)]);
  if(yu.length)return ['Pelên nerm daxîne',SR];if(D[6])return ['Titûnê têxe mengeneyê',MN];if(kr.length&&D[4]<3)return ['Avê li pelên hişk bireşîne',SR];if(D[4]>=3&&as_.length)return ['Pelan daliqîne',SR];if(t5.length)return [D[Y(t5[0])]===1?'Pelên titûnê biqetîne':'Sebzeyan biçine',YT[t5[0]]];if(kr.length)return ['Avê li pelên hişk bireşîne',SR];
  if(su_.length)return [D[Y(su_[0])+3]&2?'Giyayê biqetîne û av bide':'Av bide bostên',YT[su_[0]]];if(D[8]||D[10]+D[11]>7)return ['Berhemê bifiroşe Mahsunî',null];if(bo.length&&tohum().length)return ['Şitlan biçîne',YT[bo[0]]];return null};
 let sonY='',hdf=null,bt_=0,ct=0;const satirY=()=>{if(!D[0])return 'Imo li te digere';const q=isler();hdf=q;if(q)return q[0];const k=kalan();return k?'Mezin dibe · '+dk_(k):'Şitil û tov li dikanê hene'};
 // ---------------- baslangic: Imo bostani gosterir. Hikayede asilan titun coktan kurumustur, ilk satis cabuk olur
 const baslat=()=>{const n=kisi('imo');if(!n||Math.hypot(n.x-P.x,n.z-P.z)>5||P.bin)return;D[0]=1;D[1]=4;for(let i=0;i<3;i++){D[S_(i)]=1;D[S_(i)+1]=1;D[S_(i)+2]=52}n.el=8;soyle(n,'Kurê min, titûna te hişk bû. Li bostên e, li pişt derî.',4.2,.2);soyle(n,'Avê lê bireşîne, bişidîne û bifiroşe Mahsunî.',4.2,4.8);soyle(n,'Min çar şitil jî ji te re danîn.',3.2,9.4);koy();yaz();uyari('Karê nû: Bostan')};
 ILR.dinle(oku);
 PARA.sat({ad:'Denkên titûnê',not:()=>`Kalîte %${Math.round(D[9]/Math.max(1,D[8]))}`,fiyat:()=>Math.round(30+.42*D[9]/Math.max(1,D[8])),adet:()=>D[8],sat(){D[8]=D[9]=0;koy();yaz();ILR.ver(6)}});
 PARA.sat({ad:'Bacan',fiyat:4,adet:()=>D[10],sat(){D[10]=0;koy();yaz()}});PARA.sat({ad:'Îsot',fiyat:4,adet:()=>D[11],sat(){D[11]=0;koy();yaz()}});
 const tv=(u,ad,f)=>PARA.raf({tur:'Bostan',ad,not:()=>`Ji bo tirhekê · te ${D[u]} hene`,fiyat:f,uygun:()=>D[u]>=12?2:'',al(){D[u]++;koy();yaz()}});tv(1,'Şitlên titûnê',10);tv(2,'Tovê bacanan',6);tv(3,'Tovê îsotan',6);
 return {el,icerde,get D(){return D},koy,oku,YT,SR,MN,
  // tohum degistir (dukkandan son alinan ya da sayi ile)
  secim(){const L=tohum();sec=L[(L.indexOf(sec)+1)%Math.max(1,L.length)]||1},
  // gorev kutusunun alt satiri; serbestte ana gorev
  satir:()=>serbest()?sonY:'',
  // hedef: once bahce kapisi, sonra isin yeri; satista dukkan
  hedef(dukkan){if(!D[0]){const n=kisi('imo');return [n.x,n.y+2.1*n.b,n.z]}if(!hdf)return null;if(!hdf[1])return dukkan();const [u,v]=icerde()||uzK(...KP)<1.6?hdf[1]:KP,[x,z]=W(u,v);return [x,H(x,z)+1.5,z]},
  sifirla(){D=BOS();koy()},
  gun(dt){if((bt_-=dt)<0){bt_=.5;if(serbest()){if(!D[0])baslat();else if(ilerle())koy()}const y=serbest()?satirY():'';if(y!==sonY){sonY=y;yaz()}if(uzK(-9,11)<60&&(kir||(ct+=.5)>2)){ct=0;ciz()}}
   if(elT>0){elT-=dt;const k=O(),h=k&&k.K[8];if(h){h.updateWorldMatrix(true,false);v1.set(0,-.09,.02).applyMatrix4(h.matrixWorld);el_.position.copy(v1);el_.rotation.set(0,P.yon-Math.PI/2,-.25-.35*Math.sin(kis(elT,0,1)*Math.PI),'YXZ');el_.updateMatrix();el_.updateMatrixWorld(true)}if(elT<=0)kab.visible=cpa.visible=false}
   if(mn){if(Math.hypot(P.x-mn.x,P.z-mn.z)>1.1||!serbest()||mesgul()){mn=null;kt.hidden=true;basH=bas=0}else if(mn.bek>0){if((mn.bek-=dt)<=0){if(mn.n>2)menBit();else tur()}}else{mn.t+=dt;const t=mn.t*(.62+.10*mn.n)%2;mn.ib=t<1?t:2-t;ib.style.left=mn.ib*100+'%'}}
   if(Math.abs(basH-bas)>.002){const e=(basH-bas)*(1-Math.exp(-dt*6));bas+=e;don+=e*14;menCiz()}else if(kir||mn)menCiz()}}};
