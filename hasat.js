// Mevsimlik hasat (zevi.js kullanir): Elipasa'daki toplamanin aynisi. Yapraklar fide fide kirilir, koltuk altinda birikir, salige konur;
// serikten sonra ciplak kalan saplar iki elle cekilip kokuyle sokulur. Parcanin bir bolumunu oyuncu yapar, kalani kendiliginden tamamlanir
import * as T from 'three';
import {tutunG} from 'grafik';
import {bohcaYap,binikKur,salikDok} from './tutun.js';
const TAU=Math.PI*2,kis=(v,a,b)=>v<a?a:v>b?b:v,yum=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)},hs=(i,j=0)=>{const q=Math.sin(i*127.1+j*311.7)*43758.5453;return q-Math.floor(q)};
// KIR: bir koltuga kac kirim, DOK: bir salige kac koltuk, SOK: oyuncunun sokecegi sap, DYP: bir kirimda koltuga giren yaprak
export const KIR=3,DOK=3,SOK=6,DYP=5;
const AD={b0:'Binikan biqetîne',b1:'Serikan biqetîne',kk:'Kokan hilkişîne'};
// yapraklari alinmis sap: yaprak yerlerinde kisa cotuk kalir
export const sapG=()=>{const p=[],n=[],u=[],c=[],boru=(A,B,r0,r1,t0)=>{const d=new T.Vector3().subVectors(B,A).normalize(),x=new T.Vector3(d.y>.9?1:0,d.y>.9?0:1,0).cross(d).normalize(),z=new T.Vector3().crossVectors(d,x),K=6;for(let j=0;j<K;j++)for(const [t,k] of [[0,j],[1,j+1],[0,j+1],[0,j],[1,j],[1,j+1]]){const a=k/K*TAU,r=t?r1:r0,q=new T.Vector3().addScaledVector(x,Math.cos(a)).addScaledVector(z,Math.sin(a)),P=(t?B:A).clone().addScaledVector(q,r);p.push(P.x,P.y,P.z);n.push(q.x,q.y+.2,q.z);u.push(.5,.3);const s=t0+.25*P.y;c.push(s*.95,s,s*.62)}};
 const V=(x,y,z)=>new T.Vector3(x,y,z);boru(V(0,-.05,0),V(.012,.5,.008),.021,.016,.55);boru(V(.012,.5,.008),V(0,1.08,0),.016,.008,.55);
 for(let i=0;i<13;i++){const q=(i+.5)/13,a=i*2.39996,h=.07+q*.95,r=.045-.018*q;boru(V(0,h,0),V(Math.cos(a)*r,h+.022,Math.sin(a)*r),.007,.0045,.72)}
 const g=new T.BufferGeometry();for(const [ad,v,k] of [['position',p,3],['normal',n,3],['uv',u,2],['color',c,3]])g.setAttribute(ad,new T.Float32BufferAttribute(v,k));return g};
// kok: toprak topagi ve sarkan kil kokler
const kokG=()=>{const g=new T.IcosahedronGeometry(.085,2),q=g.attributes.position,c=[];for(let i=0;i<q.count;i++){const x=q.getX(i),y=q.getY(i),z=q.getZ(i),k=.82+.28*Math.sin(x*47+y*31)*Math.cos(z*53+y*19)+.1*Math.sin(x*90);q.setXYZ(i,x*k,y*k*.85-.06,z*k);const t=.7+.5*hs(Math.round(x*900),Math.round(z*900));c.push(.17*t,.085*t,.042*t)}
 const P=[...q.array],C=c;for(let i=0;i<20;i++){const a=i*2.4,L=.09+.10*hs(i,1),e=.5+.8*hs(i,2),x0=Math.cos(a)*.05,z0=Math.sin(a)*.05,x1=Math.cos(a)*(.05+L*Math.cos(e)),z1=Math.sin(a)*(.05+L*Math.cos(e)),y0=-.08,y1=-.08-L*Math.sin(e),w=.004;for(const [X,Y,Z] of [[x0-w*Math.sin(a),y0,z0+w*Math.cos(a)],[x0+w*Math.sin(a),y0,z0-w*Math.cos(a)],[x1,y1,z1],[x0,y0+w,z0],[x0,y0-w,z0],[x1,y1,z1]]){P.push(X,Y,Z);C.push(.50,.36,.20)}}
 const o=new T.BufferGeometry();o.setAttribute('position',new T.Float32BufferAttribute(P,3));o.setAttribute('color',new T.Float32BufferAttribute(C,3));o.computeVertexNormals();return o};
// yer: parca parca fideler [x,y,z,aci,boy]. salYer: her parcanin saliginin yeri. is(b): parcada bekleyen is. bitti(b,k): is tamam
export const hasatKur=({sc,H,P,AZ,yM,yer,renk,salYer,is,bitti,kir,yanas,dokBas,koltuk,yaprak,temizle,ses,calis,yaz})=>{
 const bos=new T.Matrix4().makeScale(0,0,0),m1=new T.Matrix4(),q1=new T.Quaternion(),e1=new T.Euler(0,0,0,'YXZ'),v1=new T.Vector3(),v3=new T.Vector3(),YE=new T.Vector3(0,1,0),C=new T.Color(),EN=Math.max(...yer.map(L=>L.length));
 const kume=(g,m,n)=>{const e=new T.InstancedMesh(g,m,n);for(let i=0;i<n;i++){e.setMatrixAt(i,bos);e.setColorAt(i,C.set('#ffffff'))}e.count=0;e.castShadow=!AZ;e.receiveShadow=true;e.frustumCulled=false;sc.add(e);return e};
 // tam fide uc parcaya ayrilir: dipteki uc binik (Elipasa'daki ayri yaprak), ustundeki on iki yaprak (dorder dorder uc serik) ve sap
 const P_=AZ?[9,2,1,1,5]:[15,4,2,1,5],tam=tutunG(...P_),YV=P_[1]*P_[2]*6,BN=AZ?2:3,ny=P_[0],dil=(a,b)=>{const g=new T.BufferGeometry();for(const k in tam.attributes){const q=tam.attributes[k];g.setAttribute(k,new T.BufferAttribute(q.array.slice(a*YV*q.itemSize,b===undefined?undefined:b*YV*q.itemSize),q.itemSize))}return g};
 const DL=[0,1,2,3].map(i=>Math.round(BN+(ny-BN)*i/3)),saG=sapG(),UST=kume(dil(BN),yM,EN),SAP=kume(saG,yM,EN),SR=[0,1,2].map(i=>kume(dil(DL[i],DL[i+1]),yM,EN)),BY=kume(binikKur.yG(),yM,EN*3),HD=[.115,.075,.150],SB=[.38,.66,.95];
 const byA=(i,a,j)=>a+[0,2.2,4.25][j]+.3*Math.sin(i*1.7+j*2.1);
 // is: {b,k, al: fide basina alinan maske, kir: koltuktaki kirim, dok: saliga dokulen, sok: sokulen, sup: kendiliginden tamamlanma}
 let J=null,cizK=true;const kur=(b,k)=>{if(J&&J.b===b&&J.k===k)return J;J={b,k,al:new Uint8Array(yer[b].length),kir:0,dok:0,sok:0,sup:null};cizK=true;kir();return J};
 const ciz=()=>{cizK=false;const n=[0,0,0,0],koy=(m,i)=>{m.setMatrixAt(i,m1);m.setColorAt(i,C)};let by=0;const sr=[0,0,0];
  if(J)yer[J.b].forEach(([x,y,z,a,s],i)=>{const al=J.al[i];if(J.k==='kk'&&(al||TUT&&TUT.i===i&&TUT.b===J.b))return;q1.setFromAxisAngle(YE,a);m1.compose(v1.set(x,y,z),q1,v3.setScalar(s));renk(C,J.b,i);
   if(J.k==='b0'){koy(UST,n[0]++);koy(SAP,n[1]++);for(let j=0;j<3;j++){if(al&1<<j)continue;m1.compose(v1.set(x,y+HD[j]*s,z),q1.setFromAxisAngle(YE,-byA(i,a,j)),v3.setScalar(s*(1.04-.05*j)));koy(BY,by++)}}
   else{koy(SAP,n[1]++);if(J.k==='b1')for(let j=0;j<3;j++)if(!(al&1<<j))koy(SR[j],sr[j]++)}});
  [[UST,n[0]],[SAP,n[1]],[BY,by],...SR.map((m,j)=>[m,sr[j]])].forEach(([m,c])=>{m.count=c;m.visible=c>0;m.instanceMatrix.needsUpdate=m.instanceColor.needsUpdate=true})};
 // ---------------- salikler: her parcaninki kendi yerinde, dolunca alinip esege yuklenir
 const SL=salYer.map(([x,z],b)=>{const R=.72,g=bohcaYap(sc,b,x,H(x,z)+.015,z,1,0,!AZ,1),S=salikDok(g,{oran:.12,ust:!AZ});{/* zemine yatar: egimi alir, tumsekler kumasi delmesin diye en yuksek noktaya kalkar */const gx=(H(x+R,z)-H(x-R,z))/(2*R),gz=(H(x,z+R)-H(x,z-R))/(2*R),n=new T.Vector3(-gx,1,-gz).normalize();let y=H(x,z);for(let i=0;i<24;i++){const a=i*.785,u=R*(i<8?.35:i<16?.7:1),X=Math.cos(a)*u,Z=Math.sin(a)*u;y=Math.max(y,H(x+X,z+Z)-gx*X-gz*Z)}g.position.y=Math.min(y,H(x,z)+.14)+/* surulmus toprak zeminden 7 cm yuksek cizilir */.08;g.quaternion.setFromAxisAngle(YE,b*1.3+.3).premultiply(new T.Quaternion().setFromUnitVectors(YE,n))}g.visible=false;temizle(x,z);S.x=x;S.z=z;S.y=H(x,z);return S}),
  SG=(b,v,o)=>{const S=SL[b];if(S.g.visible!==v){S.g.visible=v;if(v){S.oran=S.hedef=o;S.yaz();S.g.children.forEach((c,i)=>{if(i>1&&c.kac)c.kac(o>.5?18:0)})}S.g.updateMatrix()}};
 // ---------------- sokme: tutulan sap, topagi ve kenara atilanlar
 const TG=new T.Group(),tS=new T.Mesh(saG,yM),tK=new T.Mesh(kokG(),new T.MeshLambertMaterial({vertexColors:true}));TG.add(tS,tK);for(const e of [tS,tK]){e.castShadow=!AZ;e.receiveShadow=true;e.frustumCulled=false}TG.visible=false;TG.matrixAutoUpdate=false;sc.add(TG);
 const YN=18,YS=kume(saG,yM,YN),YK=kume(tK.geometry,tK.material,YN);YS.count=YK.count=YN;let yi=0;const yere=m=>{YS.setMatrixAt(yi,m);YK.setMatrixAt(yi,m);YS.setColorAt(yi,C.setRGB(.8,.78,.5));yi=(yi+1)%YN;YS.instanceMatrix.needsUpdate=YK.instanceMatrix.needsUpdate=YS.instanceColor.needsUpdate=true};
 // topraktan kopan kirintilar ve geride kalan cukur
 const KN=22,KR=kume(new T.IcosahedronGeometry(.016,0),new T.MeshLambertMaterial({color:'#4a2a17'}),KN),kr=Array.from({length:KN},()=>[0,0,0,0,0,0,0]);KR.count=KN;let krV=false;const sac=(x,y,z,g)=>{krV=true;kr.forEach((t,i)=>{if(i%2&&g<1)return;const a=Math.random()*TAU,v=(.4+.9*Math.random())*g;t[0]=x;t[1]=y+.03;t[2]=z;t[3]=Math.cos(a)*v;t[4]=(1+1.3*Math.random())*g;t[5]=Math.sin(a)*v;t[6]=.9})};
 const kirinti=dt=>{if(!krV)return;krV=false;kr.forEach((t,i)=>{if(t[6]>0){t[6]-=dt;t[4]-=8*dt;t[0]+=t[3]*dt;t[1]+=t[4]*dt;t[2]+=t[5]*dt;krV=true}KR.setMatrixAt(i,t[6]>0?m1.makeTranslation(t[0],t[1],t[2]):bos)});KR.instanceMatrix.needsUpdate=true};
 // TUT: {b,i, n: kac kez cekildi, gr: kac cekis ister, p: bu cekisin zamani, son: koptu, t}
 let TUT=null;const SUR=.62,SON=1.5,
  tutKoy=dt=>{if(!TUT){TG.visible=false;return}const t=TUT,[x,y,z,a,s]=yer[t.b][t.i],fx=Math.sin(t.h),fz=Math.cos(t.h);TG.visible=true;let px=x,py=y,pz=z,eg=0,yan=0;
   if(t.son){t.t+=dt;const u=t.t/SON,k=yum(0,.24,u);/* once dimdik cikar, sonra yana savrulur */if(u<.46){px-=fx*.06*k;pz-=fz*.06*k;py+=.42*k;eg=-.05*k}else{const w=kis((u-.46)/.42,0,1),e=w*w*(3-2*w);px+=-fx*.06+(t.hx-x+fx*.06)*e;pz+=-fz*.06+(t.hz-z+fz*.06)*e;const y1=H(t.hx,t.hz)+.07;py=(y+.42)*(1-e)+y1*e+.55*Math.sin(Math.PI*w);eg=-.05*(1-e);yan=1.50*e}
    if(!t.at&&u>=.88){t.at=1;const g=ses();g&&g.adim('toprak');mat(px,py,pz,t,a,s,eg,yan);yere(TG.matrix);TUT=null;TG.visible=false;const j=J;if(j&&j.k==='kk'&&j.b===t.b){j.sok++;if(j.sok>=SOK)supur();yaz()}return}}
   else{if(t.p>0){t.p=Math.max(0,t.p-dt);const u=1-t.p/SUR,g=Math.sin(Math.PI*kis(u*1.15,0,1));eg=-(.10+.05*t.n)*g+.02*Math.sin(u*46)*g;py+=(.018*t.n)*1+.03*g;if(!t.sc&&u>.35){t.sc=1;sac(x,y,z,.55)}}else{py+=.018*t.n;eg=-.02*t.n}
    if(Math.hypot(P.x-x,P.z-z)>1.5){TUT=null;cizK=true;TG.visible=false;return}}
   mat(px,py,pz,t,a,s,eg,yan)},
  mat=(x,y,z,t,a,s,eg,yan)=>{/* eg: oyuncuya dogru egilme, yan: yere yatma */const h=new T.Quaternion().setFromAxisAngle(v1.set(Math.cos(t.h),0,-Math.sin(t.h)),eg),l=new T.Quaternion().setFromAxisAngle(v1.set(Math.sin(t.h),0,Math.cos(t.h)),yan*t.y);q1.setFromAxisAngle(YE,a).premultiply(h).premultiply(l);TG.matrix.compose(v1.set(x,y,z),q1,v3.setScalar(s));TG.matrixWorldNeedsUpdate=true;TG.updateMatrixWorld(true)};
 const cek=(b,i)=>{const [x,y,z]=yer[b][i],g=ses();if(!TUT||TUT.i!==i||TUT.b!==b){TUT={b,i,n:0,gr:2+(hs(i,b+5)>.6?1:0),p:0,son:0,t:0,h:Math.atan2(x-P.x,z-P.z),y:1};cizK=true}
  yanas(x,z,.50);if(!TUT.n)TUT.h=Math.atan2(x-P.x,z-P.z);const t=TUT;P.hy=t.h;if(t.n<t.gr){t.n++;t.sc=0;t.p=SUR;P.topla=SUR;P.cek={p:0,s:SUR,k:0};if(g){g.tok?g.tok(.25,0):g.adim('toprak');setTimeout(()=>g.adim('toprak'),200)}}
  else{/* koptu: salik tarafina degil, oyuncunun bos yanina atilir */t.son=1;t.t=0;const [sx,sz]=salYer[b],L=[Math.cos(t.h),-Math.sin(t.h)];t.y=(sx-x)*L[0]+(sz-z)*L[1]>0?1:-1;const u=1.55+.5*hs(i,9),f=-.1+.5*(hs(i,11)-.5);t.hx=x-Math.sin(t.h)*.5+L[0]*u*t.y+Math.sin(t.h)*f;t.hz=z-Math.cos(t.h)*.5+L[1]*u*t.y+Math.cos(t.h)*f;J.al[i]=1;cizK=true;P.topla=SON;P.cek={p:0,s:SON,k:1,y:t.y};sac(x,y,z,1);if(g){g.kopar();g.tok&&g.tok(.5,0);setTimeout(()=>g.adim('toprak'),150)}calis(1)}};
 // ---------------- kirma
 const sec=(b,k)=>{const j=J&&J.b===b&&J.k===k?J:null,fx=Math.sin(P.yon),fz=Math.cos(P.yon);if(k==='kk'&&TUT&&TUT.b===b&&!TUT.son)return TUT.i;let e=-1,m=1.25;yer[b].forEach(([x,,z],i)=>{if(j&&(k==='kk'?j.al[i]:j.al[i]===7))return;const dx=x-P.x,dz=z-P.z,u=Math.hypot(dx,dz);if(u>1.7)return;const s=u-.5*(dx*fx+dz*fz)/Math.max(.2,u);if(s<m){m=s;e=i}});return e};
 const kopar=(b,k,i)=>{const j=kur(b,k),[x,,z,a,s]=yer[b][i];let y=-1;if(k==='b0'){let m=9;for(let q=0;q<3;q++){if(j.al[i]&1<<q)continue;const c=byA(i,a,q),u=Math.hypot(x+Math.cos(c)*.35-P.x,z+Math.sin(c)*.35-P.z);if(u<m){m=u;y=q}}}else y=[0,1,2].find(q=>!(j.al[i]&1<<q));
  P.topla=P.bk=.95;P.bkY=k==='b0'?0:kis(SB[y]*s,.3,1);P.bkF=j.kir*DYP/18;yanas(x,z,.66);setTimeout(()=>{if(J!==j)return;j.al[i]|=1<<y;cizK=true;yaprak(true);const g=ses();g&&g.adim('yaprak')},400);setTimeout(()=>{yaprak(false);if(J!==j)return;j.kir++;koltuk(j.kir*DYP);calis(1);const g=ses();g&&g.kopar();yaz()},820)};
 // saligin basinda koltuktaki deste dokulur; P.bs yarisina gelince b-oyun.js dokuldu'yu cagirir
 const dokuldu=()=>{const j=J;if(!j||!j.kir)return;SL[j.b].dok(j.kir*DYP,0);j.kir=0;koltuk(0);j.dok++;SL[j.b].hedef=.12+.88*Math.min(1,j.dok/DOK);const g=ses();g&&g.kopar();if(j.dok>=DOK)supur();yaz()};
 // kalan fideler saligin yanindan baslayarak sirayla biter
 const supur=()=>{const j=J,[sx,sz]=j.k==='kk'?[P.x,P.z]:salYer[j.b];j.sup=yer[j.b].map(([x,,z],i)=>[Math.hypot(x-sx,z-sz)+.8*hs(i,3),i]).filter(([,i])=>j.k==='kk'?!j.al[i]:j.al[i]!==7).sort((a,b)=>a[0]-b[0]);j.sn=j.sup.length;j.st=0;bitti(j.b,j.k)};
 const supGun=dt=>{const j=J;if(!j||!j.sup)return;j.st+=dt;const n=j.sn-Math.floor(j.sn*Math.min(1,j.st/7));if(j.sup.length>n){while(j.sup.length>n){const [,i]=j.sup.shift();j.al[i]=7}cizK=true;if((j.ss=(j.ss||0)-1)<0){j.ss=5;const g=ses();g&&g.adim(j.k==='kk'?'toprak':'yaprak')}}if(!j.sup.length){J=null;cizK=true;kir()}};
 const S={SL,AD,get is(){return J},get tut(){return TUT},
  // parca simdi bu dosyada mi ciziliyor
  cizer:b=>!!J&&J.b===b,
  get kol(){return J&&J.kir?J.kir*DYP:0},dokuldu,
  // b parcasinda k isi icin E
  el(b,k){if(J&&J.sup)return null;if(J&&J.kir&&(J.b!==b||J.k!==k))return null;
   if(k!=='kk'&&J&&J.b===b&&J.k===k&&J.kir>=KIR){const L=SL[b];return Math.hypot(L.x-P.x,L.z-P.z)<1.9?{y:k==='b0'?'Binikan deyne ser şalikê':'Serikan deyne ser şalikê',f:()=>dokBas(L)}:null}
   const i=sec(b,k);if(i<0)return null;return k==='kk'?{y:TUT&&TUT.i===i?(TUT.n>=TUT.gr?'Hilkişîne!':'Dîsa bikişîne'):'Kokê bikişîne',f:()=>{kur(b,k);cek(b,i)}}:{y:k==='b0'?'Binikê biqetîne':'Serikê biqetîne',f:()=>kopar(b,k,i)}},
  // gorev satiri ve hedef
  yazi(b,k){const j=J&&J.b===b&&J.k===k?J:null,d=j?j.dok:0,n=j?j.kir:0;return k==='kk'?`${AD.kk} ${j?j.sok:0}/${SOK}`:n>=KIR?(k==='b0'?'Binikan deyne ser şalikê ':'Serikan deyne ser şalikê ')+d+'/'+DOK:`${AD[k]} ${n}/${KIR} · şalik ${d}/${DOK}`},
  hedef(b,k){const j=J&&J.b===b&&J.k===k?J:null;if(j&&j.kir>=KIR)return [SL[b].x,SL[b].y+1,SL[b].z];let e=null,m=1e9;yer[b].forEach(([x,y,z,,s],i)=>{if(j&&(k==='kk'?j.al[i]:j.al[i]===7))return;const u=Math.hypot(x-P.x,z-P.z);if(u<m){m=u;e=[x,y+(k==='kk'?1.35:1.6)*s,z]}});return e},
  birak(){if(!J||J.sup)return;J=null;TUT=null;koltuk(0);cizK=true;kir()},
  // bek(b): dolu salik orada bekliyor; gor: tarla yakin
  gun(dt,gor,bek){for(let b=0;b<SL.length;b++){const k=is(b),a=J&&J.b===b&&!J.sup&&J.k!=='kk',v=gor&&(bek(b)||a||!!J&&J.b===b&&J.k!=='kk'||(k==='b0'||k==='b1'));SG(b,v,bek(b)?1:.12);if(bek(b)&&!a)SL[b].hedef=1;if(v)SL[b].gun(dt)}
   if(J&&!J.sup){const k=is(J.b);if(k!==J.k)S.birak()}supGun(dt);tutKoy(dt);kirinti(dt);if(cizK)ciz()}};
 ciz();return S};
