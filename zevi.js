// Titun isi. Tarla: yokusun ustunde, patikanin sagindaki taracada alti parca (yalniz bunlar). Tohum serpilir, fidelerin arasindaki ot temizlenir,
// sonra iki toplama: binik (alttaki ilk yapraklar) ve serik (bas, asil urun); ikisi de hasat.js'de yaprak yaprak. Serikten sonra ciplak saplar cekilip sokulur.
// Salikler esekle eve gelir, hasira dokulur, sis.js oyunuyla sise gecer, sopalar tek tek dama cikar. Ev: damdaki magda kurutma, avludaki odada havan (havan.js) ile kiyma. Kiyilmis titun Mahsuni'ye satilir
// Sureler gercek saatle olculur: oyun kapaliyken de buyur ve kurur. Hepsi yuklemede sahnededir, sonra yalniz olculer ve renkler degisir
import * as T from 'three';
import {yaprakM,tutunG} from 'grafik';
import {yapMat} from './tutun.js';
import {sopaG} from './sis.js';
import {mevsim,HABER,SURE} from './mevsim.js';
import {hasatKur,sapG} from './hasat.js';
import {havanKur,KES} from './havan.js';
const TAU=Math.PI*2,kis=(v,a,b)=>v<a?a:v>b?b:v,yum=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)},hs=(i,j=0)=>{const q=Math.sin(i*127.1+j*311.7)*43758.5453;return q-Math.floor(q)};
// tarla olculeri (s,q): s patika boyunca, q patikadan yamaca. Alti parca: s'de iki sira, q'da uc parca [orta s, orta q, yarim boy, yarim en]
const TO=[-369,-248],TK=[-.242,.970],YT=[[-2.8,29.6,5.7,3.7],[-2.8,19.9,5.7,4.5],[-2.8,9.6,5.7,4.2],[10.2,29.6,5.7,3.7],[10.2,19.9,5.7,4.5],[10.2,9.6,5.7,4.2]],TN=YT.length;
// oda olculeri avlunundur: kapi, mengene, denkler, dograma kutugu
const KP=[3.75,13.1],HV=[5.0,16.72],DN=[6.42,14.6];
// buyume sureleri (saniye): ota kadar, ottan sonra. ARA: iki toplama arasi. TOP: her toplamanin adi, demet sayisi, kalite carpani
// bir mevsim 3000 sn: baharda ekilen yazin toplanir, yaprak yazin kurur
const BUY=[1200,1500],ARA=600,TOP=[['binik',1,.6],['serik',2,1.15]],KURU=1200,DOLU=6;
const SIRIK=4,ILK=12;
export const zeviKur=({sc,H,AV,TX,P,O,ILR,PARA,kisi,soyle,uyari,ses,yaz,serbest,SIS,koltuk,mesgul=()=>false,engel,hasat:HB,esek,imoIs=()=>{}})=>{
 const /* W: tarla (s,q), O_: oda */W=(s,q)=>[TO[0]+TK[0]*s-TK[1]*q,TO[1]+TK[1]*s+TK[0]*q],yT=(x,z)=>{const a=x-TO[0],b=z-TO[1];return [a*TK[0]+b*TK[1],b*TK[0]-a*TK[1]]},O_=(u,v)=>AV.W(u,v),A0=AV.A0,m1=new T.Matrix4(),q1=new T.Quaternion(),e1=new T.Euler(),v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),YE=new T.Vector3(0,1,0),C=new T.Color(),bos=new T.Matrix4().makeScale(0,0,0),su=()=>Date.now()/1000;
 // ---------------- kayit: [basladi, titun tohumu, -, -, yas demet, yas kalite toplami, kuru demet, kuru kalite toplami, denkteki demet, denk kalite toplami, bacan, isot, 4 x [ekili, evre, zaman, is, kalite], 4 x [sirik evresi, zaman, kalite],
 // mengene zamani, kiyilmis demet, kiyilmis kalite toplami, Imo anlatti (2: yeni duzen), 2 x [parca 5 ve 6], asilmaya hazir demet, kalite toplami, 4 x siriktaki demet]
 // parca evresi: 0 bos, (1 kullanilmiyor: sulama eklenirse 'ilk suyu bekler' icin ayrildi), 2 buyur, 3 ot ister, 4 buyur, 5 toplanir (is: kac kez toplandi, zaman: son toplama). Sirik evresi: 0 bos, 1 kurur, 2 su serpildi, yumusar
 const XK=ILK+4*5+SIRIK*3,EK=XK+4,HZ=EK+10,SA=HZ+2,UZ0=SA+SIRIK,/* sonradan eklenenler: tarlada bekleyen salikler (parca bitleri), demedi, kalitesi; esekteki salik, demet, kalite; hazir sopa; bos */TRB=UZ0,EY=TRB+3,SP=TRB+6,UZ=TRB+8,BOS=()=>Array(UZ).fill(0);let D=BOS(),kir=true,sonK='',iade=0;
 const Y=i=>i<4?ILK+i*5:EK+(i-4)*5,S_=i=>ILK+20+i*3,oku=()=>{const v=ILR.al('zv'),j=JSON.stringify(v);/* puan gelince de cagrilir: kayit ayniysa eldeki durur */if(j===sonK)return;sonK=j;D=BOS();if(v)for(let i=0;i<UZ;i++)D[i]=Math.max(0,v[i]||0);const n=su();
   if(v&&v.length<UZ0){/* eski kucuk bahce: sebze ve sulama kalkti. Bir pay uc demet sayilir, sebze tohumunun parasi geri verilir */for(const i of [4,5,6,7,8,9,XK+1,XK+2])D[i]*=i===4||i===5?1:3;for(let i=0;i<SIRIK;i++)if(D[S_(i)])D[SA+i]=3;iade=(D[2]+D[3])*6;D[2]=D[3]=0;for(let i=0;i<4;i++){const y=Y(i);if(D[y]>1||D[y+1]<1)D.fill(0,y,y+5);else if(D[y+1]===1){D[y+1]=2;D[y+2]=n}}}
   for(let i=0;i<TN;i++)if(D[Y(i)+2]>n)D[Y(i)+2]=n;for(let i=0;i<SIRIK;i++)if(D[S_(i)+1]>n)D[S_(i)+1]=n;kir=true},
  /* eldeki salik kayitta alindigi yerde durur: oyun kapanirsa kaybolmaz */tasGeri=v=>{if(!tas)return v;if(tas.k){v[EY]+=tas.s;v[EY+1]+=tas.n;v[EY+2]+=tas.q}else{v[TRB]|=1<<tas.b;v[TRB+1]+=tas.n;v[TRB+2]+=tas.q}return v},
  koy=()=>{const v=tasGeri(D.slice()).map(v=>Math.round(v));sonK=JSON.stringify(v);ILR.koy('zv',v);kir=true};
 // evreleri saate gore ilerlet
 const T_=[0,1,2,3],TP=YT.map((_,i)=>i),ilerle=()=>{const n=su();let d=0;for(const i of TP){const y=Y(i);if(!D[y])continue;if(D[y+1]===2&&n-D[y+2]>=BUY[0]){D[y+1]=3;D[y+2]+=BUY[0];d=1}else if(D[y+1]===4&&n-D[y+2]>=BUY[1]){D[y+1]=5;D[y+3]=0;D[y+2]=n;d=2}}if(d)uyari(d>1?'Binik gihîştin: wextê berhevkirinê ye':'Giya ketiye nav şitlan');return d};
 const olgun=i=>{const y=Y(i);return D[y+1]===5&&(D[y+3]!==1||su()-D[y+2]>=ARA)},/* hazir sopa; eski kayitta sayisi yazmaz */sop=()=>D[HZ]?D[SP]||kis(Math.ceil(D[HZ]/DOLU),1,3):0,/* eski kayitta 2: su serpilmisti */hazir=i=>D[S_(i)]===2||D[S_(i)]===1&&su()-D[S_(i)+1]>=KURU;
 const kuruyor=i=>D[S_(i)]===1?kis((su()-D[S_(i)+1])/KURU,0,1):D[S_(i)]?1:0,denk=n=>n?Math.max(1,Math.round(n/4)):0;
 // ---------------- govdeler
 const TL_=[],lam=o=>new T.MeshLambertMaterial(o),kume=(g,m,n,gol=true)=>{const e=new T.InstancedMesh(g,m,n);for(let i=0;i<n;i++){e.setMatrixAt(i,bos);e.setColorAt(i,C.set('#ffffff'))}e.castShadow=gol;e.receiveShadow=true;e.frustumCulled=false;sc.add(e);return e};
 // fide yerleri: siralar patikaya paralel. AZ: hafif kip, daha seyrek ve sade
 const AZ=window.HAFIF>1,AS=AZ?1.18:.96,AQ=AZ?1.06:.84,SQ=YT.map(([s0,q0,a,b],k)=>{const o=[],n=Math.floor(2*a/AS),m=Math.floor(2*b/AQ);for(let j=0;j<=m;j++)for(let i=0;i<=n;i++){const r=k*997+j*31+i;o.push([s0+(i-n/2)*AS+(hs(r)-.5)*.26,q0+(j-m/2)*AQ+(hs(r,2)-.5)*.10])}return o}),
  yer=SQ.map((L,k)=>L.map(([s,q],i)=>{const [x,z]=W(s,q),r=k*997+i;return [x,H(x,z)+.03,z,hs(r,3)*TAU,1.02+.28*hs(r,5)]})),enY=(k,s,q)=>{let m=1e9,e=0;SQ[k].forEach(([a,b],i)=>{const u=(a-s)**2+(b-q)**2;if(u<m){m=u;e=i}});return e},NF=SQ.reduce((t,L)=>t+L.length,0),ORT=W(3.7,19.6);
 const kure=e=>{e.boundingSphere=new T.Sphere(new T.Vector3(ORT[0],H(...ORT)+1,ORT[1]),24);e.frustumCulled=true;return e};
 // fideler uc bicim: tam, binigi alinmis, yalniz qalem kalmis (ust yapraklar ve dal). Yakin ve uzak hali ayri
 const yM=yaprakM(yapMat().map,.42,.03,1,true),kesik=(ny,sb,kat,sn,s0,f)=>{const g=tutunG(ny,sb,kat,sn,s0),n=Math.floor(ny*f)*sb*kat*6;if(!n)return g;for(const a in g.attributes){const q=g.attributes[a];g.setAttribute(a,new T.BufferAttribute(q.array.slice(n*q.itemSize),q.itemSize))}g.boundingSphere=null;return g},
  FD=[0,AZ?.23:.20,1].map(f=>[AZ?[9,2,1,1,5]:[15,4,2,1,5],AZ?[7,2,1,1.35,6]:[9,2,1,1.2,6]].map((q,u)=>{const e=kure(kume(f===1?sapG():kesik(...q,f),yM,NF,!u&&!AZ));e.count=0;return e})),
  OS=AZ?26:46,OT=kure(kume(tutunG(6,1,1,.45,3),yM,TN*OS,false)),otYer=YT.map(([s0,q0,a,b],k)=>Array.from({length:OS},(_,i)=>{const s=s0+(hs(i,k+20)-.5)*2*a,q=q0+(hs(i,k+30)-.5)*2*b,[x,z]=W(s,q);return [x,H(x,z)+.03,z,hs(i,k)*TAU,.20+.16*hs(i,k+8),enY(k,s,q)]}));
 // serpilen tohum
 const TH=kume(new T.OctahedronGeometry(.016),lam({color:'#ffffff'}),40,false),th=Array.from({length:40},()=>[0,0,0,0,0,0,0]);let thi=0,thA=0;for(let i=0;i<40;i++)TH.setColorAt(i,C.set('#d9c08e'));
 // agac isleri: mengene
 const ahsap=TX['d_ahsap.jpg']||TX['kaya.jpg'];
 // icinden gecilmesin: odada mengene, denkler, kutuk
 {const kt=(F,u,v,g,d,h)=>{const o=F(0,0),b=F(1,0),[x,z]=F(u,v),y=H(x,z);engel.push([x,y,z,g,d,Math.atan2(b[1]-o[1],b[0]-o[0]),'ev',y+h])};kt(O_,HV[0],HV[1]-.28,.36,.70,.4);kt(O_,...DN,.7,.9,.6);}
 const TB=AV.Y0+.02,MA=-A0+Math.PI/2;
 // hareketli parcalar: vida ile kolu, baski tahtasi, yaprak kumesi
 const oM=lam({map:ahsap,color:'#c9a07a'}),tk=(g,m,x=0,y=0,z=0)=>{const e=new T.Mesh(g,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;return e};
 // denk: iki yerinden iple bagli yaprak balyasi
 const dG=new T.BoxGeometry(.62,.30,.40,16,5,5);{const p=dG.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ip=Math.abs(Math.abs(x)-.155)<.03,k=ip?.955:1+.05*Math.sin(x*31+y*17)*Math.cos(z*23+x*9)-.16*Math.pow(Math.abs(x)/.31,6);p.setXYZ(i,x*(1-.10*(y*y*20+z*z*9)*.3),y*k,z*k);const t=.75+.5*hs(i,5);if(ip)c.push(.62,.50,.32);else c.push(.23*t,.125*t,.050*t)}dG.setAttribute('color',new T.Float32BufferAttribute(c,3));dG.computeVertexNormals()}
 const DNK=kume(dG,lam({vertexColors:true}),6);
 // ---------------- oda
 // oda: dograma kutugu, bicak, sini ve kiyilmis titun
 const [hx,hz]=O_(...HV),[hx1,hz1]=O_(HV[0],HV[1]-1),HY={x:hx,y:TB,z:hz,a:Math.atan2(hx1-hx,hz1-hz)};
 /* sini agzin altinda: kiyilan titun icine dokulur */const [tx,tz]=O_(HV[0],HV[1]-1.0),KY=kume(new T.BoxGeometry(.085,.003,.004),lam({color:'#ffffff'}),AZ?260:620);{const e=tk(new T.CylinderGeometry(.36,.33,.035,28),lam({color:'#8d8f88'}),tx,TB+.02,tz);sc.add(e)}
 const kiyCiz=()=>{const N=KY.count,k=Math.min(1,(D[XK+1]+(HVN&&HVN.h?D[6]*HVN.n/KES:0))/20),n=k?Math.round(N*(.25+.75*k)):0;for(let i=0;i<N;i++){if(i>=n){KY.setMatrixAt(i,bos);continue}const t=i/n,r=.29*Math.sqrt(hs(i,1))*(1-.72*t),a=hs(i,2)*TAU;m1.compose(v1.set(tx+Math.cos(a)*r,TB+.045+.17*k*t*(1-r*1.2)+.01*hs(i,6),tz+Math.sin(a)*r),q1.setFromEuler(e1.set((hs(i,3)-.5)*.7,hs(i,4)*TAU,(hs(i,5)-.5)*.7)),v3.setScalar(1));KY.setMatrixAt(i,m1);const c=.75+.5*hs(i,7);KY.setColorAt(i,C.setRGB(.42*c,.235*c,.085*c))}KY.instanceMatrix.needsUpdate=true;KY.instanceColor.needsUpdate=true};let HVN=null;
 // siriklar damdaki maga konur (sis.js'deki yer): yas ve kuru yaprakli iki kume, renk karisir
 const YS=kume(sopaG(511,0,AZ?2:3),yapMat(),SIRIK),KR=kume(sopaG(617,1,AZ?2:3),yapMat(),SIRIK),SO=kume(new T.CylinderGeometry(.014,.017,1.95,7).rotateZ(Math.PI/2),lam({color:'#8a6844'}),SIRIK);
 const X=new T.Vector3(O_(1,0)[0]-O_(0,0)[0],0,O_(1,0)[1]-O_(0,0)[1]).normalize(),Zy=new T.Vector3().crossVectors(X,YE),MG=[0,1,2].map(SIS.magYer),sYer=[MG[0].clone().multiplyScalar(2).sub(MG[1]),...MG],MO=sYer[1].clone().add(sYer[2]).multiplyScalar(.5),damda=()=>P.y>AV.Y0+2&&Math.hypot(P.x-MO.x,P.z-MO.z)<3,hasirda=()=>P.y<AV.Y0+1&&P.y>AV.Y0-.6&&Math.hypot(P.x-SIS.otYer.x,P.z-SIS.otYer.z)<1.9;
 // elde: kucuk capa (ot) ve orak bicak (qalem)
 const el_=new T.Group(),cpa=new T.Group(),bcK=new T.Group(),celik=lam({color:'#aeb6b8'});
 cpa.add(tk(new T.CylinderGeometry(.015,.017,.62,8),oM,0,-.10,0),tk(new T.BoxGeometry(.012,.10,.15),celik,.0,-.41,.08));bcK.add(tk(new T.CylinderGeometry(.014,.016,.14,8),oM,0,-.03,0),tk(new T.TorusGeometry(.11,.010,4,14,2.5).scale(1,1,.35).rotateY(Math.PI/2),celik,0,-.20,.02));cpa.visible=bcK.visible=false;el_.add(cpa,bcK);sc.add(el_);/* sahne matrisleri kendiliginden yenilenmez */for(const g of [el_])g.traverse(e=>e.updateMatrix());TL_.push(...FD.flat(),OT);
 // ---------------- cizim: kayittan sahne
 const /* olgun tutunun rengi Elipasa'daki gibi fideden fideye degisir */renk=(c,b,i,o=1)=>{const k=hs(i,b+40);return c.setRGB(.60+(.02+.30*k-.04)*o,.80+(.18*k-.08)*o,.52+.03*o)},YR=YT.map(()=>null);/* parcada suren is: {k, d: yapilan fideler, n} */
 const buy=i=>{const y=Y(i),e=D[y+1],n=su();return !e?0:e===2?.13+.32*kis((n-D[y+2])/BUY[0],0,1):e===3?.45:e===4?.45+.55*kis((n-D[y+2])/BUY[1],0,1):1};
 let cx=1e9,cz=1e9;const ciz=()=>{kir=false;cx=P.x;cz=P.z;const say=FD.map(()=>[0,0]);let on=0;const YK=AZ?11:13;
  for(const b of TP){const y=Y(b),e=D[y+1],is=D[y+3],j=YR[b],g=e?buy(b):.13,top=j&&j.k[0]==='b';
   const ol=e===5?1:e===4?.35*g:0;if((e||j)&&!(HS&&HS.cizer(b)))yer[b].forEach(([x,yy,z,a,s],i)=>{renk(C,b,i,ol);const yp=j&&j.d[i];if(!e&&!(j&&j.k==='ek'&&yp))return;let f=e===5?is:0;if(top&&yp)f++;if(f>2)return;const u=(x-P.x)**2+(z-P.z)**2<YK*YK?0:1,m=FD[f][u],k=g*s*1.02;q1.setFromAxisAngle(YE,a);m.setMatrixAt(say[f][u],m1.compose(v1.set(x,yy,z),q1,v3.set(k,k,k)));m.setColorAt(say[f][u]++,C)});
   const ot=e===3?1:e===2?yum(.55,1,(su()-D[y+2])/BUY[0])*.75:0;if(ot>.05){C.setRGB(.62,1.02,.42);for(const [x,yy,z,a,s,h] of otYer[b]){if(j&&j.k==='ot'&&j.d[h])continue;q1.setFromAxisAngle(YE,a);OT.setMatrixAt(on,m1.compose(v1.set(x,yy,z),q1,v3.setScalar(s*ot*2.2)));OT.setColorAt(on++,C)}}}
  FD.forEach((q,f)=>q.forEach((m,u)=>{m.count=say[f][u];m.instanceMatrix.needsUpdate=true;m.instanceColor.needsUpdate=true}));OT.count=on;OT.instanceMatrix.needsUpdate=true;OT.instanceColor.needsUpdate=true};
 // ev: siriklar, denkler, kiyilmis titun; hasirdaki yigin ve hazir sopalar sis.js'nindir
 const evCiz=()=>{for(let i=0;i<SIRIK;i++){const e=D[S_(i)],k=kuruyor(i),p=sYer[i];m1.makeBasis(X,YE,Zy).setPosition(p);const z=e?m1:bos;YS.setMatrixAt(i,e&&k<.75?m1:bos);KR.setMatrixAt(i,e&&k>=.75?m1:bos);SO.setMatrixAt(i,z);YS.setColorAt(i,C.setRGB(1+.9*k,1+.25*k,1-.35*k));const t=e===2?.50:.72;KR.setColorAt(i,C.setRGB(t,t*.78,t*.95))}
  /* kuru yaprak demetleri kosede bekler */const nd=Math.max(0,denk(D[6])-(HVN&&HVN.h?1:0));for(let i=0;i<6;i++){const [x,z]=O_(DN[0]+.02*(i%3),DN[1]-.23+(i%2)*.46);m1.compose(v1.set(x,TB+.15+Math.floor(i/2)*.30,z),q1.setFromAxisAngle(YE,MA+.12*(hs(i,4)-.5)),v3.set(1,1,1));DNK.setMatrixAt(i,i<nd?m1:bos);DNK.setColorAt(i,C.setScalar(.85+.3*hs(i,7)))}
  for(const e of [YS,KR,SO,DNK]){e.instanceMatrix.needsUpdate=true;e.instanceColor.needsUpdate=true}kiyCiz();sisCiz()},
  /* sis oyunu surerken hasir sis.js'nindir */sisCiz=()=>{if(serbest()&&!sisO&&!SIS.elde()&&!asT)SIS.serbest(Math.min(1,D[4]/6),sop())};let sisO=false,asT=0;/* sisO: hasirda is suruyor; asT: sopa yerine kayiyor */;
 // ---------------- is
 const uzO=(u,v)=>{const [x,z]=O_(u,v);return Math.hypot(P.x-x,P.z-z)},tarlada=(p=0)=>{const [s,q]=yT(P.x,P.z);return s>-9.4-p&&s<16.8+p&&q>4.6-p&&q<34.2+p},odada=()=>{const [u,v]=AV.yerel(P.x,P.z);return u>2.9&&u<7&&v>13.5&&v<17.6&&P.y<AV.Y0+1},icerde=()=>tarlada()||odada();
 // evdeki is: eli mesgul et, yarisinda isi yap
 const isYap=(x,z,al,f,sn=.95)=>{P.topla=sn;P.hy=Math.atan2(x-P.x,z-P.z);const s=ses();setTimeout(()=>s&&s.adim(al),240);if(sn>1.4)setTimeout(()=>s&&s.adim(al),1100);setTimeout(()=>{f();koy();yaz()},sn*520)};
 const ustalik=()=>ILR.usta('cift');
 // tarladaki is: E ile baslar, siralarin arasinda yurudukce cevredeki fidelere yapilir; parcanin cogu bitince parca biter. Ayni is oburu parcalarda da surer
 const AD={ek:'Tovê titûnê bireşîne',ot:'Giyayê nav şitlan paqij bike',b0:'Binikan biqetîne',b1:'Serikan biqetîne',kk:'Kokan hilkişîne'};
 // kok sokme toplamanin hemen ardindan gelmez: saplar yazi tarlada gecirir, is sonbaharda cikar. kokK: kalan saniye
 const kokK=b=>{const m=mevsim(),k=ARA-(su()-D[Y(b)+2]);return Math.max(k,m.i===1?m.bahar-2*SURE:0)};
 const isi=b=>{const y=Y(b),e=D[y+1];if(!e)return mevsim().i<2&&D[1]>YR.filter((j,i)=>i!==b&&j&&j.k==='ek').length?'ek':null;return e===3?'ot':olgun(b)&&!(D[TRB]>>b&1&&D[y+3]<2)?D[y+3]>1?kokK(b)>0?null:'kk':'b'+D[y+3]:null};
 let is_=null;const isBas=k=>{is_={k,dis:0,bos:0,bit:0,ses:0,x:P.x,z:P.z};kt2.hidden=false;document.getElementById('hud').classList.add('trw');cpa.visible=k==='ot';bcK.visible=false;for(let b=0;b<TN;b++)if(YR[b]&&YR[b].k!==k)YR[b]=null;kir=true},isBit=()=>{if(!is_)return;is_=null;kt2.hidden=true;document.getElementById('hud').classList.remove('trw');cpa.visible=bcK.visible=false;yaz()};
 const bitti=(b,k)=>{const y=Y(b);if(k==='ek'){if(D[1]<1)return;D[1]--;D[y]=1;D[y+1]=2;D[y+2]=su();D[y+3]=0;D[y+4]=48+2*ustalik();ILR.calis('cift',3)}
  else if(k==='ot'){const g=su()-D[y+2];/* vaktinde temizlenen fide iyi urun verir */D[y+4]+=g<1800?26:g<7200?18:9;D[y+1]=4;D[y+2]=su();ILR.calis('cift',4)}
  else{if(k==='kk'){D.fill(0,y,y+5);ILR.calis('cift',3);ILR.ver(5)}else{/* toplanan yaprak saligin icinde tarlada bekler */const n=D[y+3],[,m,c]=TOP[n],q=kis(D[y+4]*c,5,100);D[TRB]|=1<<b;D[TRB+1]+=m;D[TRB+2]+=q*m;D[y+3]++;D[y+2]=su();ILR.calis('cift',3)}}const s=ses();s&&s.tamam&&s.tamam();koy();yaz()};
 const tarlaGun=dt=>{if(!is_)return;const k=is_.k;if(!serbest()||P.bin||mesgul()||!tarlada(1.5)){if((is_.dis+=dt)>1.5)isBit();return}is_.dis=0;const [s,q]=yT(P.x+Math.sin(P.yon)*.5,P.z+Math.cos(P.yon)*.5),R=PARA.alet(1)&&k==='ot'?3.8:2.7;let n=0,kal=0,pb=null;
  for(const b of TP){const u=YR[b]&&YR[b].k===k;if(!u&&isi(b)!==k)continue;kal++;const [a,c,g,h]=YT[b];if(Math.abs(s-a)>g+R||Math.abs(q-c)>h+R)continue;const j=u?YR[b]:YR[b]={k,d:new Uint8Array(SQ[b].length),n:0};SQ[b].forEach(([x,y],i)=>{if(!j.d[i]&&(x-s)**2+(y-q)**2<R*R){j.d[i]=1;j.n++;n++}});if(Math.abs(s-a)<g+.8&&Math.abs(q-c)<h+.8)pb=j.n/SQ[b].length/.88;if(j.n>=SQ[b].length*.88){YR[b]=null;is_.bit++;kal--;pb=1;bitti(b,k)}}
  if(n){is_.bos=0;kir=true;if((is_.ses-=dt)<0){is_.ses=.36;const e=ses();e&&e.adim(k==='ek'||k==='ot'?'toprak':'yaprak')}}else is_.bos+=dt;is_.ses-=dt;
  if(!kal||is_.bos>16)return isBit();const y=is_.bos>1.6?'Di nav rêzan de bimeşe':`${AD[k]} · ${is_.bit}/${is_.bit+kal}`;if(yz2.textContent!==y)yz2.textContent=y;if(pb!==null)db2.style.width=Math.min(100,pb*100)+'%';
  if(k==='ek'&&n)thA=.5};
 // tohum elden yay cizerek dokulur
 const tohGun=dt=>{if(thA>0){thA-=dt;for(let i=0;i<2;i++){const t=th[thi=(thi+1)%40],a=P.yon+(Math.random()-.5)*2.4,v=1.6+2.4*Math.random();t[0]=P.x+Math.sin(P.yon)*.3;t[1]=P.y+1.05;t[2]=P.z+Math.cos(P.yon)*.3;t[3]=Math.sin(a)*v;t[4]=1.1+Math.random();t[5]=Math.cos(a)*v;t[6]=1}}let v=0;for(let i=0;i<40;i++){const t=th[i];if(t[6]>0){t[6]-=dt;t[4]-=8*dt;t[0]+=t[3]*dt;t[1]+=t[4]*dt;t[2]+=t[5]*dt;if(t[1]<H(t[0],t[2]))t[6]=0;v=1}TH.setMatrixAt(i,t[6]>0?m1.makeTranslation(t[0],t[1],t[2]):bos)}if(v||thV){thV=v;TH.instanceMatrix.needsUpdate=true}};let thV=1;
 // hasir: yas yaprak sise gecer. Mag (dam): sirik basina en cok DOLU demet; kuruyunca indirilir
 const sise=()=>{if(!sisO){sisO=true;SIS.kur(0);SIS.dok(2);imoIs(1)}HB.sisOtur()},
  // ilk gorevdeki oyun bitti: uc sopa hazir
  sisBitti=()=>{if(!sisO)return false;sisO=false;D[HZ]+=D[4];D[HZ+1]+=D[5];D[4]=D[5]=0;D[SP]=3;ILR.calis('cift',4);imoIs(0);koy();yaz();return true},
  // sopanin magdaki yeri: once bos, yoksa en yeni asilanin yanina eklenir
  asY=()=>{let e=[1,2,3,0].find(i=>!D[S_(i)]);if(e===undefined){let m=-1;for(const i of T_)if(D[S_(i)]===1&&kuruyor(i)<1&&D[S_(i)+1]>m){m=D[S_(i)+1];e=i}}return e},
  as=()=>{const i=asY();if(i===undefined||asT>0)return;asT=.66;HB.asPoz(sYer[i]);SIS.koy(Math.max(0,i-1));const s=ses();s&&s.adim('yaprak');setTimeout(()=>{asT=0;const k=sop(),n=D[HZ]/Math.max(1,k),q=D[HZ+1]/Math.max(1,D[HZ]),v=D[SA+i]||0;D[HZ]-=n;D[HZ+1]-=q*n;D[SP]=Math.max(0,k-1);if(!D[SP])D[HZ]=D[HZ+1]=0;D[S_(i)+2]=D[S_(i)]?(D[S_(i)+2]*v+q*n)/(v+n):q;D[S_(i)]=1;D[S_(i)+1]=su();D[SA+i]=v+n;const s=ses();s&&s.kopar();ILR.calis('cift',2);koy();evCiz();yaz()},660)},
  sopAl=()=>{const n=sop()-1,y=SIS.darYer(n);P.topla=.75;P.hy=Math.atan2(y.x-P.x,y.z-P.z);const s=ses();s&&s.adim('yaprak');setTimeout(()=>{if(sop()>n)SIS.al(n);yaz()},330)},
  daxe=()=>isYap(MO.x,MO.z,'yaprak',()=>{for(const i of T_)if(hazir(i)){const n=D[SA+i]||3;D[6]+=n;D[7]+=D[S_(i)+2]*n;D[S_(i)]=D[S_(i)+1]=D[S_(i)+2]=D[SA+i]=0}});
 // tarla isinin cubugu
 const st=document.createElement('style');st.textContent='#trl{position:absolute;left:50%;bottom:calc(var(--b,0px) + 118px);transform:translateX(-50%);width:min(380px,64vw);padding:8px 12px 10px;border-radius:14px;background:#17140fd9;box-shadow:inset 0 0 0 1px #e0b87840;color:#fffaf0;font:600 14px/1.3 system-ui,sans-serif;text-align:center}#trl[hidden]{display:none}#trl div{position:relative;height:18px;margin-top:6px;border-radius:9px;background:#0008;overflow:hidden}#trl{width:min(320px,46vw)}#trl div{height:8px}.trw #erk,.trw #drs,.trw #fcp{visibility:hidden}#trl i{position:absolute;inset:0 auto 0 0;width:0;border-radius:6px;background:#8fd16a;transition:width .25s}';document.head.append(st);
 const kt2=document.createElement('div');kt2.id='trl';kt2.hidden=true;kt2.setAttribute('role','status');kt2.innerHTML='<span></span><div><i></i></div>';document.getElementById('hud').append(kt2);const yz2=kt2.firstChild,db2=kt2.lastChild.firstChild;
 // ---------------- havan (havan.js): sandiktaki yaprak kiyilir, para eden titun budur
 const elH=()=>D[6]?{y:HVN.h?'Dîsa rûne ber havanê':'Titûnê têxe havanê, hûr bike',f:()=>HVN.otur()}:null,
  havanBit=p=>{const n=D[6],q=kis(D[7]/n+2+14*p,0,100);D[6]=D[7]=0;D[XK+1]+=n;D[XK+2]+=q*n;koy();yaz();ILR.ver(Math.round(8+n*1.4));ILR.calis('cift',4);const s=ses();s&&s.tamam&&s.tamam();uyari(`Titûna hûrkirî · kalîte %${Math.round(q)}`)};
 // ---------------- salik tasima. tas: {k: 0 tarladan, 1 esekten, b: parca, s: salik, n: demet, q: kalite}
 let HS=null,tas=null;const TOPL=k=>k==='b0'||k==='b1'||k==='kk',evde_=()=>Math.hypot(P.x-SIS.otYer.x,P.z-SIS.otYer.z)<14&&P.y<AV.Y0+1.2,
  salY=()=>{let m=1e9,e=-1;if(HS)HS.SL.forEach((L,b)=>{if(!(D[TRB]>>b&1))return;const u=Math.hypot(L.x-P.x,L.z-P.z);if(u<m){m=u;e=b}});return e},bitS=()=>{let n=0;for(let b=0;b<TN;b++)n+=D[TRB]>>b&1;return n},
  egil=(x,z,f)=>{P.topla=.8;P.hy=Math.atan2(x-P.x,z-P.z);const s=ses();s&&s.kopar();setTimeout(()=>{f();koy();yaz()},480)},
  elY=()=>{if(P.bin||HS.kol)return null;const e=esek(),b=salY();if(b>=0){const L=HS.SL[b];if(Math.hypot(L.x-P.x,L.z-P.z)<1.8&&!(HS.is&&HS.is.b===b&&HS.is.sup))return {t:'is',y:'Şalikê hilgire',f:()=>egil(L.x,L.z,()=>{const n=bitS();if(!(D[TRB]>>b&1)||P.tasi)return;tas={k:0,b,s:1,n:D[TRB+1]/n,q:D[TRB+2]/n};HB.bohca(b);P.tasi=1;D[TRB]&=~(1<<b);D[TRB+1]-=tas.n;D[TRB+2]-=tas.q})}}
   if(D[EY]&&evde_()&&Math.hypot(e.x-P.x,e.z-P.z)<2.6)return {t:'is',y:'Şalikê ji kerî hilgire',f:()=>egil(e.x,e.z,()=>{if(P.tasi||!D[EY])return;const s=Math.ceil(D[EY]/2),o=s/D[EY];tas={k:1,s,n:D[EY+1]*o,q:D[EY+2]*o};HB.bohca(0);P.tasi=1;D[EY]-=s;D[EY+1]-=tas.n;D[EY+2]-=tas.q})};return null},
  // elinde salik varken E
  elT=()=>{if(!tas||!serbest())return null;const e=esek(),[x,z]=O_(2.65,8.6);if(evde_()&&Math.hypot(x-P.x,z-P.z)<2.3)return {t:'is',y:'Titûnê birijîne ser hesîrê',f:()=>egil(x,z,()=>{if(!tas)return;D[4]+=tas.n;D[5]+=tas.q;tas=null;P.tasi=0;const s=ses();s&&s.adim('yaprak');sisCiz()})};if(!tas.k&&Math.hypot(e.x-P.x,e.z-P.z)<2.7)return {t:'is',y:'Li kerî bar bike',f:()=>egil(e.x,e.z,()=>{if(!tas)return;D[EY]+=tas.s;D[EY+1]+=tas.n;D[EY+2]+=tas.q;tas=null;P.tasi=0;HB.esekYuk(Math.min(2,D[EY]))})};return null};
 // ---------------- E isi: en yakin is
 const elB=b=>{const k=isi(b),m=mevsim();if(k)return is_&&is_.k===k?null:{y:AD[k]+(k==='ek'?` <small>(${D[1]})</small>`:''),f:()=>isBas(k)};if(D[Y(b)+1]||is_)return null;if(m.i>1)return {y:'Tov di biharê de tê reşandin',f:()=>uyari(`${m.ad} e · bihar piştî ${dk_(m.bahar)}`)};return D[1]?null:{y:'Tov tune: li dikanê bikire',f:()=>uyari('Tovê titûnê li dikana Xalo Mahsun heye')}};
 const elS=()=>T_.some(hazir)?{y:'Pelên hişk daxîne',f:daxe}:null;
 const el=()=>{if(!D[0]||!serbest()||mesgul())return null;let b=null,m=9;const T1=q=>q&&{t:'is',y:q.y,f:q.f};if(SIS.elde())return damda()&&!asT&&asY()!==undefined?{t:'is',y:'Darê têxe mağê',f:as}:null;if(damda())return T1(elS());{const q=elY();if(q)return q}if(sop()&&!sisO&&!SIS.elde()&&P.y<AV.Y0+1&&(y=>Math.hypot(y.x-P.x,y.z-P.z)<1.9)(SIS.darYer(sop()-1)))return {t:'is',y:'Darê hilgire',f:sopAl};if((D[4]&&!sop()||sisO)&&hasirda())return {t:'is',y:'Rûne, pelan bi şîşan ve bike',f:sise};
  if(tarlada()){if(P.bin)return null;const [s,q]=yT(P.x,P.z);let e=-1;YT.forEach(([a,c,g,h],i)=>{const d=Math.hypot(Math.max(0,Math.abs(s-a)-g),Math.max(0,Math.abs(q-c)-h));if(d<m&&d<1.2){m=d;e=i}});if(e<0)return null;const k=isi(e);return TOPL(k)?is_?null:T1(HS.el(e,k)):T1(elB(e))}
  if(!odada())return null;const [pu,pv]=AV.yerel(P.x,P.z);
  // odada en yakin ve bakilan is
  const dene=(u,v,a,k,uz,f)=>{const d=Math.hypot(Math.max(0,Math.abs(pu-u)-a),Math.max(0,Math.abs(pv-v)-k));if(d>uz)return;const [x,z]=O_(u,v),s=d+.55*(1-Math.cos(Math.atan2(x-P.x,z-P.z)-P.yon));if(s<m){const q=f();if(q){m=s;b=q}}};
  dene(HV[0],HV[1]-.28,.2,.35,1.4,elH);return T1(b)};
 // ---------------- siradaki is: gorev kutusundaki satir ve hedef
 const dk_=s=>s>90?Math.ceil(s/60)+' deqe':Math.max(1,Math.ceil(s))+' sanî',kalan=()=>{const n=su(),L=[],ek_=(t,y)=>{if(t>0)L.push([t,y])};for(const i of TP){const y=Y(i),e=D[y+1];if(e===2||e===4)ek_(BUY[e===2?0:1]-(n-D[y+2]),e===2?'Şitil mezin dibin':'Titûn mezin dibe');if(e===5&&!olgun(i))ek_(ARA-(n-D[y+2]),'Serik digihîjin');if(e===5&&D[y+3]>1)ek_(kokK(i),'Kok li zeviyê dimînin')}for(const i of T_){if(D[S_(i)]===1)ek_(KURU-(n-D[S_(i)+1]),'Li ser banî hişk dibe')}return L.sort((a,b)=>a[0]-b[0])[0]||null};
 // [yazi, yer]: yer dunyada bir nokta verir; null ise dukkan
 const oda_=q=>()=>{const [x,z]=O_(...(odada()||uzO(...KP)<1.3?q:KP));return [x,H(x,z)+1.5,z]},/* mag damdadir: yerdeyken isaret merdivenin dibini gosterir */mag=()=>{if(P.y>AV.Y0+2)return [MO.x,MO.y-.6,MO.z];const [x,z]=O_(10.63,9.5);return [x,AV.Y0+1.6,z]},hasir=()=>[SIS.otYer.x,AV.Y0+1.1,SIS.otYer.z],parca=b=>()=>{const [x,z]=W(...YT[b]);return [x,H(x,z)+1.5,z]};
 const isler=()=>{const yk=tarlada(6),esekY=()=>{const e=esek();return [e.x,e.y+1.9,e.z]},uE=Math.hypot(esek().x-P.x,esek().z-P.z),dok_=()=>{const [x,z]=O_(2.65,8.6);return [x,AV.Y0+1,z]},ev=()=>{if(T_.some(hazir))return ['Pelên hişk daxîne, li ser banî',mag];if(D[EY])return evde_()&&uE<22?['Şalikê ji kerî hilgire',esekY]:['Titûnê bi kerî bibe malê',P.bin?dok_:esekY];if(sop()&&!sisO)return ['Darê hilgire, bibe ser banî',()=>{const y=SIS.darYer(sop()-1);return [y.x,y.y+1.1,y.z]}];if(D[4])return ['Pelan bi şîşan ve bike, li ser hesîrê',hasir];if(D[6])return [HVN.aktif()?`Titûnê hûr bike ${HVN.n}/${KES}`:'Titûnê di havanê de hûr bike, li odeya titûnê',oda_([HV[0],HV[1]-.3])];return null},
   tarla=()=>{const j=HS.is;if(j&&!j.sup&&isi(j.b)===j.k)return [HS.yazi(j.b,j.k),()=>HS.hedef(j.b,j.k)];const sl=salY();if(sl>=0)return ['Şalikê hilgire, li kerî bar bike',()=>[HS.SL[sl].x,HS.SL[sl].y+1,HS.SL[sl].z]];if(is_){const b=yakin(i=>YR[i]&&YR[i].k===is_.k||isi(i)===is_.k);if(b>=0)return [AD[is_.k],parca(b)]}/* once ustunde durulan parcanin isi */const bu=YT.findIndex((t,b)=>{const [s,q]=yT(P.x,P.z);return Math.abs(s-t[0])<t[2]+.6&&Math.abs(q-t[1])<t[3]+.4&&isi(b)}),bk=bu<0?null:isi(bu);for(const k of [bk,'b1','b0','kk','ot','ek'].filter(Boolean)){const b=k===bk?bu:yakin(i=>isi(i)===k);if(b>=0)return TOPL(k)&&tarlada(1)?[HS.yazi(b,k),()=>HS.hedef(b,k)||parca(b)()]:[AD[k],parca(b)]}return null},
   yakin=f=>{const [s,q]=yT(P.x,P.z);let m=1e9,e=-1;for(const i of TP)if(f(i)){const u=Math.hypot(YT[i][0]-s,YT[i][1]-q);if(u<m){m=u;e=i}}return e};
  if(P.tasi&&tas)return tas.k?['Titûnê birijîne ser hesîrê',dok_]:evde_()?['Titûnê birijîne ser hesîrê',dok_]:uE<40?['Li kerî bar bike',esekY]:['Gazî kerî bike',null];if(SIS.elde())return ['Darê bibe ser banî, têxe mağê',mag];
  // tarladayken once tarla biter, evdeyken once ev
  return (yk?tarla()||ev():ev())||(D[XK+1]||D[10]+D[11]?['Berhemê bifiroşe Xalo Mahsun',null]:null)||tarla()};
 let sonY='',hdf=null,bt_=0,ct=0;const satirY=()=>{if(!D[0]||D[XK+3]<2)return 'Imo li te digere';const q=isler(),m=mevsim(),b=m.ad+' · ';hdf=q;if(q)return b+q[0];const k=kalan();if(k)return b+k[1]+' · '+dk_(k[0]);return b+(m.i>1?'bihar piştî '+dk_(m.bahar):'Tovê titûnê li dikanê heye')};let mv_=-1;
 // ---------------- baslangic: Imo tarlalari ve sirayi anlatir. Hikayede asilan titun coktan kurumustur, ilk satis cabuk olur
 const baslat=()=>{const n=kisi('imo');if(!n||Math.hypot(n.x-P.x,n.z-P.z)>5||P.bin)return;const ilk=!D[0];D[0]=1;D[XK+3]=2;if(ilk){D[1]=6;D[6]=9;D[7]=450}n.el=8;soyle(n,'Kurê min, şeş parçe zeviyên me li jor in, li wî aliyê pirê, li serê kaşê. Tovê titûnê li wir bireşîne.',5.2,.2);soyle(n,'Giyayê nav şitlan paqij bike. Paşê pêşî binikan biqetîne, dû re serikan. Kokan di payîzê de hilkişîne.',5.2,5.8);soyle(n,'Li malê bi şîşan ve bike, li ser banî hişk bike, li odeya titûnê jî hûr bike.',4.8,11.4);if(ilk)soyle(n,'Hinek titûna hişk û şeş tov jî ji te re danîn.',3.4,16.6);koy();yaz();uyari('Karê titûnê: zevî û odeya titûnê')};
 ILR.dinle(oku);
 PARA.sat({ad:'Titûna hûrkirî',not:()=>`Kalîte %${Math.round(D[XK+2]/Math.max(1,D[XK+1]))}`,fiyat:()=>Math.round(20+.32*D[XK+2]/Math.max(1,D[XK+1])),adet:()=>D[XK+1],sat(){D[XK+1]=D[XK+2]=0;koy();yaz();ILR.ver(6)}});
 PARA.sat({ad:'Bacan',fiyat:4,adet:()=>D[10],sat(){D[10]=0;koy();yaz()}});PARA.sat({ad:'Îsot',fiyat:4,adet:()=>D[11],sat(){D[11]=0;koy();yaz()}});
 PARA.raf({tur:'Titûn',ad:'Tovê titûnê',not:()=>`Ji bo parçeyekê · te ${D[1]} hene`,fiyat:10,uygun:()=>D[1]>=12?2:'',al(){D[1]++;koy();yaz()}});
 HS=hasatKur({sc,H,P,AZ,yM,yer,renk,/* iki parcanin arasindaki cimenli yol */salYer:YT.map(([s,q])=>W(3.45,q+(s<3.7?-1.5:1.5))),is:b=>isi(b),bitti,kir:()=>{kir=true},...HB,ses,calis:n=>ILR.calis('cift',n),yaz});
 HVN=havanKur({sc,P,O,yer:HY,ahsap,AZ,ses,hud:document.getElementById('hud'),bitti:havanBit,calis:n=>{kir=true;ILR.calis('cift',n)},yaz,kay:HB.kay});
 return {sisBitti,get HVN(){return HVN},get HS(){return HS},elT,el,icerde,tarlada,odada,get D(){return D},koy,oku,YT,W,MO,get kol(){return HS?HS.kol:0},get is(){return is_},YR,BUY,
  // gorev kutusunun alt satiri; serbestte ana gorev
  satir:()=>sonY,
  // hedef: isin yeri; satista dukkan
  hedef(dukkan){if(!D[0]||D[XK+3]<2){const n=kisi('imo');return [n.x,n.y+2.1*n.b,n.z]}if(!hdf)return null;return hdf[1]?hdf[1]():dukkan()},
  sifirla(){D=BOS();koy()},
  gun(dt){if((bt_-=dt)<0){bt_=.5;if(serbest()){if(iade){PARA.ver(iade);iade=0;koy()}if(PARA.alet(2)){/* sulama kalkti: buyuk avdanin parasi geri */PARA.aletKoy(2,0);PARA.ver(150)}if(D[8]){/* eskiden mengenede bekleyen denkler: dogrudan havana gider */D[6]+=D[8];D[7]+=D[9];D[8]=D[9]=0;koy()}if(!D[0]||D[XK+3]<2)baslat();else if(ilerle())koy()}const mi=mevsim().i;if(mi!==mv_){if(mv_>=0&&serbest()&&D[0])uyari(HABER[mi]);mv_=mi}const y=serbest()?satirY():'';if(y!==sonY){sonY=y;yaz()}const u=Math.hypot(P.x-ORT[0],P.z-ORT[1]),t=u<150;if(t!==TL_[0].visible)for(const e of TL_)e.visible=t;if((ct+=.5)>2)kir=true;if(uzO(...KP)<40&&(kir||ct>2))evCiz();if(ct>2)ct=0;if(!t)kir=false;if(!P.tasi&&tas){tasGeri(D);tas=null}if(serbest()){const n=Math.min(2,D[EY]);HB.esekYuk(n);if(!sisO||!SIS.aktif())sisCiz()}}
   if(kir&&TL_[0].visible||is_&&Math.hypot(P.x-cx,P.z-cz)>3&&TL_[0].visible)ciz();tarlaGun(dt);tohGun(dt);if(!serbest()&&HS.is)HS.birak();HS.gun(dt,TL_[0].visible&&!!D[0]&&serbest(),b=>!!(D[TRB]>>b&1));
   if(cpa.visible||bcK.visible){const k=O(),h=k&&k.K[8];if(h){h.updateWorldMatrix(true,false);v1.set(0,-.09,.02).applyMatrix4(h.matrixWorld);el_.position.copy(v1);el_.rotation.set(0,P.yon-Math.PI/2,-.35-.25*Math.sin(performance.now()*.012),'YXZ');el_.updateMatrix();el_.updateMatrixWorld(true)}}
   if(HVN.aktif()&&!serbest())HVN.birak();HVN.gun(dt,false)}}};
