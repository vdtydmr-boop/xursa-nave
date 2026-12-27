// Bakkal cevresi ve bati sokaklari (25 Aralik notlari): sari demir kapi, basamakta oturan yasli kadin, bakkal mallari, dort ayakli abbar, kemerli ev
import * as T from 'three';
import {kanatK} from 'ev';
// ---------------- ev tabanlari: genis yol guneyden yarisi kadar daralir, abbarin batisi ve dar yol acilir
export const tabanB=(SKY,SKE)=>{
 for(const k of ['244','210','30','120'])for(const p of SKY[k])if(p[1]>-266.3)p[1]+=4.4;
 SKY[384]=[[-160.34,-266.25],[-160.48,-269.81],[-157.4,-269.9],[-157.4,-266.16]];
 SKY[226]=[[-174.63,-271.13],[-171.45,-271.3],[-171.45,-259.72],[-174.4,-259.6]];
 // eski izin uzerinde gecis (0,7 m pay evde'de eklenir)
 SKE.push([[-156.7,-269],[-154.7,-269],[-154.7,-266.8],[-156.7,-266.8]],[[-170.76,-270.6],[-170.66,-270.6],[-170.66,-260.3],[-170.76,-260.3]])};
// bakkalin sokaginda, abbarin altinda ve dar yolda ot bitmez
export const otsuz=(x,z)=>x>-154.6&&x<-149.6&&z>-291&&z<-261||x>-157.6&&x<-154&&z>-270.2&&z<-265.5||x>-171.6&&x<-169.4&&z>-272&&z<-259;
const AB={x0:-154.25,x1:-150.5,a0:-153.75,a1:-151.05,zs:-270.2,zn:-262,py:1.35},KE={x0:-164.05,x1:-160.3,z0:-271.4,z1:-265.9,d:1.65};
const KD={},SARI=[.52,.33,.022];
// ---------------- kapi ve pencere listeleri: evYuzleri'nden hemen once
export const yuzB=({pcs,kem,kap,PB,H})=>{
 const sil=(L,x,z,r,k=()=>1)=>{for(let i=L.length-1;i>=0;i--)if(Math.hypot(L[i][0]-x,L[i][2]-z)<r&&k(L[i]))L.splice(i,1)},hep=[pcs,kem,kap,PB],yak=(x,z,r)=>{let b=null,m=r;for(const v of kap){const d=Math.hypot(v[0]-x,v[2]-z);if(d<m){m=d;b=v}}return b};
 // buyuk sari iki kanatli demir kapi
 {const v=yak(-152.9,-292,1.6);if(v){const y0=v[1]-v[5]/2;v[2]+=(-292.15-v[2])*1;v[0]=-152.93+(v[2]+292)*-.05+.03;v[4]=1.9;v[5]=2.3;v[1]=y0+1.15;v[6]={...v[6],tip:1,renk:SARI}}}
 sil(kap,-153.2,-295,1.7,v=>v[2]<-293.6);                                  // mavi tahta kapi
 for(const L of hep)sil(L,-153.6,-296.2,3.3,v=>v[1]>H(-152.6,-296.5)+3.6&&v[0]<-152.6);   // ust katta tek pencere kalir
 {const a=[-155,-297.5],b=[-153.4,-296.3],l=2,nx=(b[1]-a[1])/l,nz=-(b[0]-a[0])/l,y=Math.max(H(...a),H(...b)),v=kem.concat(pcs)[0];pcs.push([(a[0]+b[0])/2+nx*.03,y+4.75,(a[1]+b[1])/2+nz*.03,Math.atan2(nx,nz),.85,1.25,{bt:0,c:[1.3,1.24,1.16],id:524}])}
 // yasli kadinin kapisi: 2.1 m sola (sokagin agzina yakin), yarim metre yukari
 {const v=yak(-146,-299.7,1.4);if(v){const n=[Math.sin(v[3]),Math.cos(v[3])];v[0]-=n[1]*2.1;v[2]+=n[0]*2.1;v[1]+=.5;for(const L of [pcs,kem,PB])sil(L,v[0],v[2],1.3);Object.assign(KD,{x:v[0],z:v[2],n,y:v[1]-v[5]/2-.5})}}
 sil(kap,-150.6,-279.6,3.4,v=>v[0]>-151.6);                                // bakkalin karsisindaki iki kapi
 sil(kap,-166.8,-262.7,2.6,v=>v[2]>-263.4);                                // dar yolun basindaki kapi
 for(const L of hep)sil(L,-162.2,-267.3,2.6,v=>v[2]>-268.2&&v[0]<-160.2);
 for(const L of hep)sil(L,-157.4,-268,2.2,v=>v[0]>-157.7);
 for(const L of hep)sil(L,-171.3,-263.9,2.2,v=>v[0]>-171.8&&v[0]<-170.5);
 for(const L of hep)sil(L,-150.8,-266.2,5,v=>v[0]>-151.3&&v[0]<-150.3);
 const taz=kap.find(v=>v[6]&&v[6].bt===1),bet={...(taz?taz[6]:{bt:1}),c:[1.04,1,.93]};
 for(const [z,r] of [[-263.35,[.05,.12,.17]],[-264.75,[.10,.13,.10]]])kap.push([-171.42,H(-170.9,z)+1.0,z,Math.PI/2,.8,1.9,{...bet,tip:1,renk:r}]);
 // abbarin dibindeki kapi, ust kat pencereleri
 const tas={bt:0,c:[1.4,1.35,1.3],id:244},ya=H(-152.4,-267)-.03,xm=(AB.x0+AB.x1)/2;
 kap.push([-151.03,H(-151.3,-270.98)+1.03,-270.98,-Math.PI/2,1.05,2.05,{...tas,tip:0,renk:[.11,.16,.10]}]);
 for(const x of [-.85,.85]){kem.push([xm+x,ya+5.75,AB.zs-.02,Math.PI,.82,1.5,tas]);kem.push([xm+x,ya+5.75,AB.zn+.02,0,.82,1.5,tas])}
 for(const z of [-268.2,-266.1,-264])kem.push([AB.x0-.02,ya+5.75,z,-Math.PI/2,.82,1.5,tas]);
 // kemerli ev: kemerin dibinde kapi, ustte iki pencere
 const xk=(KE.x0+KE.x1)/2,yk=H(xk,-265.6);kap.push([xk,H(xk,-267.3)+1.06,-267.57,0,1.2,2.1,{...tas,id:539,tip:0,renk:[.05,.115,.13]}]);for(const x of [-.85,.85])kem.push([xk+x,yk+5.45,KE.z1+.02,0,.8,1.35,{...tas,id:539}])};
// ---------------- kucuk geometri toplayici: tek cizim
const topla=()=>{const L=[];return {L,ek(g,c,uv){g=g.index?g.toNonIndexed():g;const n=g.attributes.position.count,C=Array.isArray(c)?c:new T.Color(c).toArray(),r=new Float32Array(n*3);for(let i=0;i<n;i++)r.set(C,i*3);L.push([g.attributes.position.array,g.attributes.normal.array,uv?uv(g):g.attributes.uv.array,r]);return g},
 bitir(m,sc){const t=[0,1,2,3].map(k=>{const a=new Float32Array(L.reduce((s,q)=>s+q[k].length,0));let i=0;for(const q of L){a.set(q[k],i);i+=q[k].length}return a}),g=new T.BufferGeometry();['position','normal','uv','color'].forEach((ad,k)=>g.setAttribute(ad,new T.BufferAttribute(t[k],ad==='uv'?2:3)));const e=new T.Mesh(g,m);e.castShadow=e.receiveShadow=true;sc.add(e);return e}}},
 // dunya konumundan doku yeri: duvar ve taban
 dunyaUv=(s,kx=0)=>g=>{const p=g.attributes.position,n=g.attributes.normal,u=new Float32Array(p.count*2);for(let i=0;i<p.count;i++){const X=Math.abs(n.getX(i)),Y=Math.abs(n.getY(i)),Z=Math.abs(n.getZ(i));if(Y>X&&Y>Z){u[i*2]=p.getX(i)*s+kx;u[i*2+1]=p.getZ(i)*s}else{u[i*2]=(X>Z?p.getZ(i):p.getX(i))*s+kx;u[i*2+1]=p.getY(i)*s}}return u},
 kutu=(w,h,d,x,y,z)=>new T.BoxGeometry(w,h,d).translate(x,y,z);
// sivri kemer: yarim aciklik a, uzengi Y, yukseklik r; u ortadan uzaklik
const kemer=(a,Y,r)=>{const c=a*.24,R=a+c,m=Math.sqrt(R*R-c*c);return {a,Y,r,h:u=>Math.abs(u)>=a?Y:Y+r*Math.sqrt(Math.max(0,R*R-(Math.abs(u)+c)**2))/m}};
const altCizgi=(k,n=14)=>{const L=[];for(let i=-n;i<=n;i++){const t=i/n,u=Math.sign(t)*k.a*(1-(1-Math.abs(t))**1.7);L.push([u,k.h(u)])}return L};
// kemerli duvar (duzlemde u,y): iki yanda ayak, tepede T
const duvarK=(k,u0,u1,ust,alt,kal)=>{const s=new T.Shape();s.moveTo(u0,alt);s.lineTo(-k.a,alt);for(const p of altCizgi(k))s.lineTo(...p);s.lineTo(k.a,alt);s.lineTo(u1,alt);s.lineTo(u1,ust);s.lineTo(u0,ust);s.closePath();return new T.ExtrudeGeometry(s,{depth:kal,bevelEnabled:false})},
 ustK=(k,ust,kal)=>{const s=new T.Shape(),A=altCizgi(k);s.moveTo(...A[0]);for(const p of A.slice(1))s.lineTo(...p);s.lineTo(k.a,ust);s.lineTo(-k.a,ust);s.closePath();return new T.ExtrudeGeometry(s,{depth:kal,bevelEnabled:false})},
 // kemer taslari
 taslar=(k,n,en=.3)=>{const O=[],A=[];let l=0;const P=altCizgi(k,40),S=[0];for(let i=1;i<P.length;i++)S.push(l+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]));const at=s=>{let i=1;while(i<P.length-1&&S[i]<s)i++;const f=(s-S[i-1])/(S[i]-S[i-1]||1),a=P[i-1],b=P[i],q=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f,-(b[1]-a[1])/q,(b[0]-a[0])/q]};
  for(let i=0;i<n;i++){const a=at(l*(i+.03)/n),b=at(l*(i+.97)/n),s=new T.Shape();s.moveTo(a[0],a[1]);s.lineTo(b[0],b[1]);s.lineTo(b[0]+b[2]*en,b[1]+b[3]*en);s.lineTo(a[0]+a[2]*en,a[1]+a[3]*en);s.closePath();O.push(new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:false}))}return O};
export const kurB=({sc,H,engel,ORTU,DK,tKe,tSi,tK,suz})=>{
 const TC=[1.40,1.35,1.30],KT=[[1.62,1.46,1.15],[1.48,1.32,1.03],[1.72,1.56,1.26]],SL=[1.55,1.40,1.12],W=topla(),S=topla(),wk=dunyaUv(.25),sk=dunyaUv(.4),duv=(x,y,z,w,h,d)=>engel.push([x,y,z,w,d,0,'ev',h]);
 // u ekseni x ya da z olan duvarlar: kx(u,y,derinlik) -> dunya
 const X=(g,x,y,z)=>g.translate(x,y,z),Z=(g,x,y,z)=>g.rotateY(-Math.PI/2).translate(x,y,z); // Z: u -> z, derinlik -> -x
 // ================= dort ayakli abbar: altindan sokak gecer, batisi acik, dogusu evin duvari
 {const {x0,x1,a0,a1,zs,zn,py}=AB,y=H(-152.4,-267)-.03,xm=(a0+a1)/2,zm=(zs+zn)/2,ust=7.35,kx=kemer((a1-a0)/2,2.3,1.6),kz=kemer((zn-zs)/2-py,1.75,2.15);
  // kisa yuzler (sokaga dik), bati yuzu ve dogudaki kor kemer
  for(const z of [zs,zn-py])W.ek(X(duvarK(kx,x0-xm,x1-xm,ust,-.8,py),xm,y,z),TC,wk);
  W.ek(Z(ustK(kz,ust,a0-x0),a0,y,zm),TC,wk);W.ek(Z(ustK(kz,ust,.2),-150.85,y,zm),TC,wk);W.ek(kutu(.35,ust+.8,zn-zs-.1,-150.675,y+(ust-.8)/2,zm),TC,wk);
  // capraz tonoz
  {const N=20,M=40,p=[],h=(u,v)=>Math.max(kx.h(u),Math.abs(v)<kz.a?kz.h(v):0),q=(i,j)=>{const u=(i/N*2-1)*kx.a,v=(j/M*2-1)*kz.a;return [xm+u,y+h(u,v)+.004,zm+v]};for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=q(i,j),b=q(i+1,j),c=q(i+1,j+1),d=q(i,j+1);p.push(...a,...b,...c,...a,...c,...d)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.computeVertexNormals();{const n=g.attributes.normal;for(let i=0;i<n.count;i++)if(n.getY(i)>0)n.setXYZ(i,-n.getX(i),-n.getY(i),-n.getZ(i))}W.ek(g,TC.map(v=>v*.92),wk)}
  // kemer taslari, silmeler, dam
  let t=0;for(const [z,s] of [[zs-.05,1],[zn-.02,1]])for(const g of taslar(kx,13))S.ek(X(g,xm,y,z),KT[t++%3],sk);for(const g of taslar(kz,23))S.ek(Z(g,x0+.02,y,zm),KT[t++%3],sk);
  for(const yy of [4.45]){S.ek(kutu(x1-x0,.13,.14,(x0+x1)/2,y+yy,zs),SL,sk);S.ek(kutu(x1-x0,.13,.14,(x0+x1)/2,y+yy,zn),SL,sk);S.ek(kutu(.14,.13,zn-zs+.14,x0,y+yy,zm),SL,sk)}
  for(const [px,s] of [[a0-.25,1],[a1+.28,1]])for(const z of [zs+py/2,zn-py/2])S.ek(kutu(.56+(px>-152?.06:.08),.12,py+.1,px,y+1.72,z),SL,sk);
  S.ek(kutu(x1-x0+.2,.2,zn-zs+.24,(x0+x1)/2,y+ust+.1,zm),SL,sk);
  for(const z of [zs+py/2,zn-py/2])for(const [a,b] of [[x0,a0],[a1,x1]])duv((a+b)/2,y-1,z,b-a,y+ust,py);duv(-150.675,y-1,zm,.35,y+ust,zn-zs);
  ORTU.push([x0,x1,zs,zn,y+3.45,y+ust+.2]);
  // iki evin arasindaki yarik: kapinin duvari
  W.ek(kutu(.55,4.1,1.66,-150.725,y+1.3,-271.02),TC,wk);duv(-150.725,y-1,-271.02,.55,y+3.3,1.66)}
 // ================= kemerli iki katli ev
 {const {x0,x1,z0,z1,d}=KE,xm=(x0+x1)/2,y=H(xm,z1+.3)-.03,k=kemer(1.4,1.9,1.45),ust=6.9;
  W.ek(X(duvarK(k,x0-xm,x1-xm,ust,-.8,d),xm,y,z1-d),TC,wk);W.ek(kutu(x1-x0,ust-3.6,z1-d-z0,xm,y+(ust+3.6)/2,(z1-d+z0)/2),TC,wk);
  let t=1;for(const g of taslar(k,13))S.ek(X(g,xm,y,z1-.02),KT[t++%3],sk);S.ek(kutu(x1-x0,.13,.14,xm,y+4.1,z1),SL,sk);S.ek(kutu(x1-x0+.16,.2,z1-z0+.16,xm,y+ust+.1,(z0+z1)/2),SL,sk);
  for(const [a,b] of [[x0,xm-1.4],[xm+1.4,x1]])duv((a+b)/2,y-1,z1-d/2,b-a,y+ust,d);ORTU.push([x0,x1,z0,z1,y+2.9,y+ust+.2])}
 // ================= iki basamak (yasli kadin oturur)
 const B=topla();if(KD.n){const {x,z,n,y}=KD,a=Math.atan2(n[0],n[1]),bs=(w,h,d,o)=>B.ek(new T.BoxGeometry(w,h+.6,d).translate(0,(h-.6)/2,o).rotateY(a).translate(x,y,z),[.80,.77,.70],sk);bs(2.4,.25,.88,.44);bs(2.2,.5,.54,.27);
  // sokak dar: basamak engel degil, ustune basilir (egik dikdortgen kucuk parcalara bolunur)
  KD.a=a;KD.plat=[];for(let i=0;i<8;i++)for(const [o,h,w] of [[.71,.25,.17],[.27,.5,.27]]){const l=(i-3.5)*.29,X=x+n[1]*l+n[0]*o,Z=z-n[0]*l+n[1]*o;KD.plat.push([X-.16,X+.16,Z-w,Z+w,y+h])}}
 // ================= bakkalin sari demir kanadi: solda, tezgahin onunde; sagda bir kisilik gecit
 {const w=1.02,h=1.8+.02,z=DK.k1-w/2,g=new T.Mesh(new T.BoxGeometry(w,h,.045).translate(w/2,h/2+.02,0),kanatK(3,'#c8a21c',w,h,.37));g.position.set(DK.x1-.12,DK.es,DK.k1);g.rotation.y=Math.PI/2;g.castShadow=g.receiveShadow=true;sc.add(g);engel.push([DK.x1-.12,DK.es-1,z,.08,w,0,'ev',DK.es+1.85]);const kz=topla();kz.ek(kutu(.05,1.84,.05,DK.x1-.12,DK.es+.92,DK.k1-w-.02),SARI,sk);kz.bitir(new T.MeshLambertMaterial({vertexColors:true}),sc)}
 const m=(map,q=1)=>new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide});W.bitir(m(tKe),sc);S.bitir(m(tSi),sc);B.L.length&&B.bitir(m(tSi),sc);
 mallar({sc,DK,engel})};
// ---------------- bakkal mallari: etiketler tek tuvalde, hepsi tek cizim
const mallar=({sc,DK,engel})=>{const F=DK.y,q=window.HAFIF?.5:1,CW=256*q,CH=320*q,c=document.createElement('canvas');c.width=CW*8;c.height=CH*3;const k=c.getContext('2d');k.scale(q,q);
 const ET=[['MEKERNE','SPAGETTÎ','10 KG','#1d4f9c','#ffd23a','m'],['MEKERNE','BURGU','10 KG','#c4231a','#fff1c9','m'],['BIRINC','BALDO','10 KG','#e9efe0','#2f6a2a','b'],['BIRINC','OSMANCIK','10 KG','#f4e9c8','#a83a1c','b'],['SAWAR','GIRAR','10 KG','#d9862a','#4a1c0a','b'],
  ['ÇAYA QAÇAX','SEYLAN','1 KG','#7a1016','#f0c65a','c'],['ÇAYA REŞ','HINDISTAN','1 KG','#1c1c1e','#e8b52a','c'],['ÇAYA SÛRÎ','GULÇIÇEK','500 GR','#17573a','#f4e6b0','c'],['ÇAYA FÎL','BERGÊN MEZIN','1 KG','#d9a21c','#5c1010','c'],['ÇAYA MAHMUDO','CEYLON','500 GR','#173a72','#ffffff','c'],
  ['ŞEKIR','TOZ','5 KG','#e9f1f8','#c4161c','b'],['XWÊ','','3 KG','#2a66c4','#ffffff','b'],['ARD','GENIM','10 KG','#efe6cf','#7a3a12','b'],['NÎSK','SOR','2 KG','#c8501e','#fff3d0','b'],['AMPÛL','E27','75 W','#f2c21f','#1c2c5c','a'],['PRÎZ','','','#e9e6da','#23366b','p'],['PÎL','R20','2','#22262c','#f0a21c','a'],['SABÛN','ZEYTÛN','4','#dfe9c8','#3c6a2a','b']];
 ET.forEach(([a,b,d,z,y,t],i)=>{const X=(i%8)*256,Y=(i>>3)*320;k.save();k.translate(X,Y);k.fillStyle=z;k.fillRect(0,0,256,320);k.fillStyle=y;k.fillRect(0,14,256,8);k.fillRect(0,298,256,8);k.textAlign='center';let s=62;do{k.font=`bold ${s}px sans-serif`;s-=2}while(k.measureText(a).width>232);k.fillText(a,128,86);k.font='bold 27px sans-serif';k.fillText(b,128,120);k.font='bold 44px sans-serif';k.fillText(d,128,288);
  if(t==='m'){k.strokeStyle='#efc55a';k.lineWidth=5;k.fillStyle='rgba(255,240,190,.25)';k.fillRect(36,134,184,106);for(let j=0;j<17;j++){k.beginPath();if(i)k.arc(56+(j%6)*29,152+Math.floor(j/6)*32,10,j,j+4);else{k.moveTo(44+j*10.5,138);k.lineTo(44+j*10.5+Math.sin(j)*4,236)}k.stroke()}}
  else if(t==='c'){k.beginPath();k.ellipse(128,186,64,52,0,0,7);k.fill();k.fillStyle='#8e2a0c';k.beginPath();k.moveTo(108,152);k.quadraticCurveTo(122,186,106,220);k.lineTo(150,220);k.quadraticCurveTo(134,186,148,152);k.fill()}
  else if(t==='b'){k.fillStyle=i===13?'#d9702a':'rgba(255,255,255,.85)';for(let j=0;j<120;j++){const r=Math.sqrt((j*.618)%1)*56,g=j*2.4;k.beginPath();k.ellipse(128+Math.cos(g)*r,188+Math.sin(g)*r*.78,8,3.4,j,0,7);k.fill()}k.strokeStyle=y;k.lineWidth=4;k.beginPath();k.ellipse(128,188,68,54,0,0,7);k.stroke()}
  else if(t==='a'){k.fillStyle='#fff8dc';k.beginPath();k.arc(128,176,40,0,7);k.fill();k.fillStyle='#8f9498';k.fillRect(110,212,36,30)}
  if(t==='p'){k.fillStyle='#fbfaf5';k.fillRect(0,0,256,320);k.strokeStyle='#cfcabb';k.lineWidth=10;k.strokeRect(12,12,232,296);k.fillStyle='#e6e2d4';k.beginPath();k.arc(128,160,88,0,7);k.fill();k.stroke();k.fillStyle='#2a2a2a';for(const s of [-34,34]){k.beginPath();k.arc(128+s,160,13,0,7);k.fill()}}k.restore()});
 k.fillStyle='#fff';k.fillRect(7*256,2*320,256,320);
 const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;const G=topla(),no=a=>ET.findIndex(e=>e[0]===a[0]&&(!a[1]||e[1]===a[1])),duz=g=>{const n=g.attributes.position.count,u=new Float32Array(n*2);for(let i=0;i<n;i++){u[i*2]=7.5/8;u[i*2+1]=1/6}return u},
  hs=i=>{const v=Math.sin(i*41.3+2.7)*43758.5453;return v-Math.floor(v)},ha=(i,a,b)=>a+(b-a)*hs(i);let w0=1;
 // etiketli paket: on ve arka yuz etiket, digerleri zemin rengi; tm: yastik gibi sismis
 const pk=(i,w,h,d,M,sis=0)=>{const g=(sis?new T.BoxGeometry(w,h,d,4,5,2):new T.BoxGeometry(w,h,d)).toNonIndexed(),p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,cv=new Float32Array(p.count*2),X=i%8,Y=i>>3;for(let j=0;j<p.count;j++){const y=Math.abs(n.getZ(j))>.5;cv[j*2]=(X+(y?.01+.98*u.getX(j):.03))/8;cv[j*2+1]=1-(Y+(y?1-(.005+.99*u.getY(j)):.02))/3;if(sis){const a=p.getX(j)/w*2,b=p.getY(j)/h*2;p.setZ(j,p.getZ(j)*(.30+.70*Math.sqrt(Math.max(0,(1-a**4)*(1-b**4))))*(1+sis*.2));p.setX(j,p.getX(j)*(1-.05*b*b))}}if(sis)g.computeVertexNormals();g.applyMatrix4(M);G.ek(g,[1,1,1],()=>cv)},
  yer=(x,y,z,ry=0,rx=0,rz=0)=>new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz,'YXZ')),new T.Vector3(1,1,1)),ku=(w,h,d,x,y,z,r)=>G.ek(kutu(w,h,d,x,y,z),r,duz),bu=(g,r)=>G.ek(g,r,duz),
  cub=(a,b,r,re)=>{const A=new T.Vector3(...a),B=new T.Vector3(...b),d=B.clone().sub(A);bu(new T.CylinderGeometry(r,r,d.length(),6).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize())).translate(...A.addScaledVector(d,.5).toArray()),re)};
 // sag duvar boyunca dar raf: altta 10 kiloluk cuvallar, ustte cay ve paketler (yuzu +z)
 const x0=-157.55,x1=-154.55,zr=DK.z0+.19,AH='#7d5a38',Lx=x1-x0;for(const x of [x0,(x0+x1)/2,x1])for(const z of [-.13,.13])ku(.045,2.0,.045,x,F+1.0,zr+z,AH);const RF=[.86,1.24,1.62,1.99];for(const y of RF)ku(Lx+.06,.025,.33,(x0+x1)/2,F+y,zr,AH);
 const CU=[['MEKERNE','SPAGETTÎ'],['BIRINC','BALDO'],['MEKERNE','BURGU'],['BIRINC','OSMANCIK'],['SAWAR'],['ARD']];
 CU.forEach((a,i)=>{const x=x0+.28+i*.488;for(let j=0;j<2;j++)pk(no(a),.42,.60,.17,yer(x+ha(w0++,-.015,.015),F+.33,zr-.03+j*.155,ha(w0++,-.05,.05),-.09),1)});
 const RA=[[['ÇAYA QAÇAX'],['ÇAYA FÎL'],['ÇAYA REŞ']],[['ÇAYA MAHMUDO'],['ÇAYA SÛRÎ'],['ÇAYA QAÇAX'],['ŞEKIR']],[['NÎSK'],['XWÊ'],['ÇAYA REŞ'],['SABÛN']]];
 RA.forEach((L,r)=>{const n=17,pay=(Lx-.12)/n;for(let i=0;i<n;i++){const a=L[Math.floor(i/n*L.length)];if(hs(r*50+i)<.06||!r&&i>11)continue;/* alt rafin sagi: gorevdeki makarna ve yag (dikan.js) */for(const d of [0,1])pk(no(a),.155,.27+.03*hs(i+r),.085,yer(x0+.06+pay*(i+.5),F+RF[r]+.155,zr-.07+d*.13,ha(w0++,-.06,.06)))}});
 for(let i=0;i<11;i++)pk(no(['ÇAYA FÎL']),.2,.22,.16,yer(x0+.16+i*.26,F+RF[3]+.125,zr,0));
 engel.push([(x0+x1)/2,F-1,zr+.03,Lx+.1,.44,0,'ev',F+2.3]);
 // yerde ust uste yatan cuvallar: rafin onunde masanin yaninda
 for(let j=0;j<4;j++)pk(no(CU[(j*2+1)%6]),.44,.62,.16,yer(-156.0+ha(j,-.03,.03),F+.09+j*.135,-284.98,ha(j+5,-.12,.12)+Math.PI/2,-Math.PI/2),1);engel.push([-156,F-1,-284.95,.62,.46,0,'ev',F+.7]);
 // sol duvar: tahta pano, priz, uclu, ampul, pil, kangal kablo (yuzu -z)
 const zp=DK.z1-.045,D=Math.PI;ku(3.3,.80,.022,-155.9,F+1.70,zp+.02,'#a8895e');
 for(let i=0;i<9;i++)pk(no(['PRÎZ']),.082,.082,.03,yer(-157.42+(i%3)*.115,F+1.96-Math.floor(i/3)*.13,zp-.01,D));
 for(let i=0;i<4;i++){const y=F+1.95-i*.13;ku(.36,.058,.036,-156.8,y,zp-.012,'#f4f2ea');for(let j=0;j<3;j++)pk(no(['PRÎZ']),.05,.05,.008,yer(-156.9+j*.095,y,zp-.034,D));bu(new T.TorusGeometry(.045,.006,5,14).translate(-156.55,y,zp-.02),i%2?'#1c1c1e':'#f4f2ea')}
 for(let i=0;i<12;i++)pk(no(['AMPÛL']),.075,.115,.07,yer(-156.32+(i%4)*.09,F+1.97-Math.floor(i/4)*.15,zp-.03,D));
 for(let i=0;i<8;i++)pk(no(['PÎL']),.08,.10,.03,yer(-155.86+(i%4)*.095,F+1.98-Math.floor(i/4)*.13,zp-.01,D));
 for(let i=0;i<4;i++)for(let j=0;j<3;j++)bu(new T.TorusGeometry(.085,.011,6,18).translate(-155.33+i*.215,F+1.93,zp-.02-j*.022),['#c4231a','#1d4f9c','#e8b52a','#22262c'][i]);
 // tavandan sarkan plastik ip kangallari, ampuller; ortada yanan ampul
 const zl=-284.72,yl=F+2.30;cub([-157.9,yl,zl],[-153.75,yl,zl],.014,'#6a4c33');['#1f6fc4','#2f9e4f','#ef7a1a','#d3201f','#e8c21c','#1f6fc4','#f4f4f0','#2f9e4f'].forEach((r,i)=>{const x=-157.6+i*.27,R=ha(i,.105,.125);cub([x,yl,zl],[x,yl-.13,zl],.004,r);for(let j=0;j<4;j++)bu(new T.TorusGeometry(R+ha(i*4+j,-.008,.008),.015,6,18).rotateY(Math.PI/2+ha(i+j,-.12,.12)).translate(x+(j-1.5)*.024,yl-.14-R,zl),r)});
 for(let i=0;i<6;i++){const x=-155.35+i*.11,y=yl-.20-.05*(i%2);cub([x,yl,zl],[x,y+.05,zl],.003,'#22262c');bu(new T.SphereGeometry(.031,10,8).translate(x,y,zl),'#f6f1d8');bu(new T.CylinderGeometry(.013,.016,.035,8).translate(x,y+.04,zl),'#a9adb0')}
 cub([-156.4,F+3.2,-285.4],[-156.4,F+2.42,-285.4],.005,'#22262c');bu(new T.CylinderGeometry(.02,.02,.05,8).translate(-156.4,F+2.40,-285.4),'#22262c');bu(new T.SphereGeometry(.036,12,9).translate(-156.4,F+2.345,-285.4),[2.6,2.2,1.3]);
 const e=G.bitir(new T.MeshLambertMaterial({map:t,vertexColors:true,side:T.DoubleSide,emissiveMap:t,emissive:'#3c3c3a'}),sc);e.castShadow=false};
// ---------------- yasli kadin: ust basamakta oturur, ayaklari alt basamakta; govdesi uc yol agzina ve bakkala dogru donuk, basi biraz daha
export const kadinB=()=>KD.n&&(()=>{const {x,z,n,y,a}=KD,l=.70,o=.37,X=x+n[1]*l+n[0]*o,Z=z-n[0]*l+n[1]*o,A=a-.62,b=A-.42;return {x:X,z:Z,y:y+.25,a:A,bak:[X+Math.sin(b)*6,y+1.0,Z+Math.cos(b)*6],plat:KD.plat}})();
export const oturB=(k,t,h=.25,zz=.38)=>{const H=k.H,{uy,ba,by,ab,hip,s,ko,di,bx}=k.ol,kis=(v,a,b)=>Math.min(b,Math.max(a,v));H.fill(0);k.mod='basamak';k.gulT=.3;const S=Math.sin(t*.7);
 H[1]=-hip+h+.115*s;H[2]=.20+.012*Math.sin(t*1.5);H[4]=.02+.02*S;H[0]=-.08;
 for(let i=0;i<2;i++){const g=i?1:-1,yan=g*(.12)*s,dy=hip+H[1]-by-ab,d=kis(Math.hypot(zz,dy),Math.abs(uy-ba)+.05,(uy+ba)*.998),diz=Math.PI-Math.acos(kis((uy*uy+ba*ba-d*d)/(2*uy*ba),-1,1)),q=Math.atan2(zz,dy)+Math.acos(kis((uy*uy+d*d-ba*ba)/(2*uy*d),-1,1));H[12+i]=-q-H[0];H[14+i]=diz;H[42+i]=Math.atan2(yan-g*bx,uy);H[19+i]=q-diz;
  // eller dizlerde
  const ex=-.03,ey=-.36*s,ez=.30*s,D=kis(Math.hypot(ex,ey,ez),.12,(ko+di)*.995),e=Math.PI-Math.acos(kis((ko*ko+di*di-D*D)/(2*ko*di),-1,1)),L=ko+di*Math.cos(e),z0=di*Math.sin(e),ps=Math.asin(kis(ex/L,-1,1)),Y=-Math.cos(ps)*L;let r=Math.atan2(ez,ey)-Math.atan2(z0,Y);while(r<-Math.PI)r+=2*Math.PI;while(r>Math.PI)r-=2*Math.PI;H[6+i*2]=r;H[7+i*2]=ps;H[10+i]=-e;H[32+i]=.35}};

// ---------------- dam silindiri: toprak dami duzleyen agir tas; iki ucunda demir mil, agac cekme kolu
export const damTasi=({sc,x,z,y,a,map,engel})=>{const L=.86,r=.165,S=topla(),D=topla(),kr=i=>{const q=Math.sin(i*91.3+4.7)*43758.5453;return q-Math.floor(q)},A=new T.Vector3(),B=new T.Vector3();
 const g=new T.CylinderGeometry(r,r,L,40,18),p=g.attributes.position;for(let i=0;i<p.count;i++){const X=p.getX(i),Y=p.getY(i),Z=p.getZ(i),q=Math.hypot(X,Z),t=Math.abs(Y)/(L/2),k=q<.01?1:(1-.10*Math.max(0,t-.86)/.14-.018*t*t)*(1+.012*Math.sin(Math.atan2(Z,X)*5+Y*9)+.010*Math.sin(Math.atan2(Z,X)*11-Y*23)+.006*Math.sin(Y*61+X*40));p.setXYZ(i,X*k,Y+(q<.01?-Math.sign(Y)*.012:0),Z*k)}
 g.rotateZ(Math.PI/2);g.computeVertexNormals();S.ek(g.translate(0,r-.006,0),[1.30,1.24,1.12],dunyaUv(.8,.3));
 // toprakla dolmus alt yuz ve uc oyuklari
 for(const s of [-1,1])S.ek(new T.CylinderGeometry(.036,.044,.012,14).rotateZ(Math.PI/2).translate(s*(L/2-.004),r-.006,0),[.34,.29,.24],dunyaUv(2));
 const cub=(a,b,R,c)=>{A.set(...a);B.set(...b).sub(A);const l=B.length();D.ek(new T.CylinderGeometry(R,R,l,9).applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),B.normalize())).translate((a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2),c)},DE=[.20,.17,.15],AG=[.50,.36,.22];
 const e=L/2+.055,U=[0,.085,1.02],ym=r-.006;for(const s of [-1,1]){cub([s*(L/2-.02),ym,0],[s*(e+.02),ym,0],.013,DE);cub([s*e,ym,0],[s*(e-.02),ym-.02,.30],.011,DE);cub([s*(e-.02),ym-.02,.30],[s*.05,U[1],U[2]-.10],.017,AG)}
 cub([-.16,U[1],U[2]-.08],[.16,U[1]+.01,U[2]-.08],.017,AG);
 const m=new T.MeshLambertMaterial({map,vertexColors:true}),gr=new T.Group();for(const [q,mt] of [[S,m],[D,new T.MeshLambertMaterial({vertexColors:true})]])q.bitir(mt,gr);gr.position.set(x,y,z);gr.rotation.y=a;sc.add(gr);engel.push([x,y-.2,z,L+.1,r*2,a,'ev',y+r*2-.02,y-.45])};
