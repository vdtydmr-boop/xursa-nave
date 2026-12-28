// Harita: v/harita.json'daki cizgilerden cizilir, her buyutmede keskin kalir. Kucuk harita oyuncunun baktigi yone doner (kuzey kenarda N); arka plan bir kez yan tuvale cizilir, her karede yalniz dondurulup basilir
// bati bahceleri de haritadadir: resim solda BATI metre uzatildi
const BATI=251,X0=-220*.9501640623-BATI,Z0=-546*.9501640623,EN=776+BATI,BOY=1111,HC=48,KX=Math.ceil(EN/HC),KZ=Math.ceil(BOY/HC),TAU=Math.PI*2;
const RK={yol:'#efe4c8',yolK:'#5b4d35',pat:'#f3e9cf',su:'#4fa9c9',suK:'#2c6f8c',ev:['#bf8b66','#b9977a','#dcd3bd','#bd9270'],evK:'#4a3122',golge:'#2a241855',duvar:'#5a4634',avlu:'#d8c6a0',ic:'#c7a47e',tesis:'#cfc6b0',bostan:'#8f7a4c',agac:'#4d6e39',agac2:'#6f9250',rota:'#ffbe1a',rotaP:'#fff0b8',koyu:'#20180a',ark:'#5fd0ff',hedef:'#ffd98a',kuzey:'#e2523c'};
export const haritaKur=async VU=>{const [D,zem]=await Promise.all([fetch(VU('harita.json')).then(r=>r.json()),(async()=>{const i=new Image();i.src=VU('harita_z.webp');await i.decode();try{return await createImageBitmap(i)}catch{return i}})()]);
 // her katman: [genislik ya da tur, sinir kutusu, noktalar]; kovalara dagitilir
 const ka={},kova=(ad,L,bas,ek=0)=>{const F=L.map(q=>{const w=bas?q[0]:0,P=new Float32Array(q.length-bas);let a=1e9,b=1e9,c=-1e9,d=-1e9;for(let i=0;i<P.length;i++){const v=P[i]=q[i+bas]/10;if(i&1){if(v<b)b=v;if(v>d)d=v}else{if(v<a)a=v;if(v>c)c=v}}return {w,P,a:a-ek,b:b-ek,c:c+ek,d:d+ek}}),K=Array.from({length:KX*KZ},()=>[]);F.forEach((f,n)=>{for(let j=Math.max(0,Math.floor((f.b-Z0)/HC));j<=Math.min(KZ-1,Math.floor((f.d-Z0)/HC));j++)for(let i=Math.max(0,Math.floor((f.a-X0)/HC));i<=Math.min(KX-1,Math.floor((f.c-X0)/HC));i++)K[j*KX+i].push(n)});ka[ad]={F,K,g:new Uint16Array(F.length)}};
 kova('ev',D.ev,1);kova('dv',D.dv,1);kova('yol',D.yol,1,5);kova('pt',D.pt,1,2);for(const a of ['su','hv','av','ic','ts','br'])kova(a,D[a]||[],0);
 const ag=Array.from({length:KX*KZ},()=>[]);for(let i=0;i<D.ag.length;i+=2){const x=D.ag[i]/10,z=D.ag[i+1]/10,k=Math.floor((z-Z0)/HC)*KX+Math.floor((x-X0)/HC);if(ag[k])ag[k].push(x,z)}
 let tur=0;const sec=(ad,x0,z0,x1,z1)=>{const {F,K,g}=ka[ad],O=[];tur=tur%65000+1;for(let j=Math.max(0,Math.floor((z0-Z0)/HC));j<=Math.min(KZ-1,Math.floor((z1-Z0)/HC));j++)for(let i=Math.max(0,Math.floor((x0-X0)/HC));i<=Math.min(KX-1,Math.floor((x1-X0)/HC));i++)for(const n of K[j*KX+i]){if(g[n]===tur)continue;g[n]=tur;const f=F[n];if(f.c>x0&&f.a<x1&&f.d>z0&&f.b<z1)O.push(f)}return O},
  iz=(g,P,kapa,ox=0,oz=0)=>{g.moveTo(P[0]+ox,P[1]+oz);for(let i=2;i<P.length;i+=2)g.lineTo(P[i]+ox,P[i+1]+oz);if(kapa)g.closePath()},
  // yol ve suyun koseleri yuvarlak
  yum=(g,P)=>{g.moveTo(P[0],P[1]);for(let i=2;i<P.length-2;i+=2)g.quadraticCurveTo(P[i],P[i+1],(P[i]+P[i+2])/2,(P[i+1]+P[i+3])/2);g.lineTo(P[P.length-2],P[P.length-1])};
 // g: donusumu dunya metresine ayarli tuval, s: piksel/metre, a: 0 zemin ve yollar, 1 yapilar
 const boya=(g,s,x0,z0,x1,z1,a)=>{const dol=(ad,r,k,kw)=>{const L=sec(ad,x0,z0,x1,z1);if(!L.length)return;g.beginPath();for(const f of L)iz(g,f.P,1);g.fillStyle=r;g.fill();if(k){g.strokeStyle=k;g.lineWidth=kw/s;g.stroke()}};g.lineJoin=g.lineCap='round';
  if(!a){g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(zem,X0,Z0,EN,BOY);dol('ts',RK.tesis,'#7b7058',1);
   {const L=sec('su',x0,z0,x1,z1);if(L.length){g.beginPath();for(const f of L)iz(g,f.P,1);g.strokeStyle=RK.suK;g.lineWidth=2.4/s;g.stroke();g.fillStyle=RK.su;g.fill()}}
   const Y=sec('yol',x0,z0,x1,z1);for(const [e,r] of [[2.2,RK.yolK],[0,RK.yol]])for(const f of Y){g.beginPath();yum(g,f.P);g.strokeStyle=r;g.lineWidth=Math.max(f.w/10,2.2/s)+e/s;g.stroke()}
   for(const f of sec('pt',x0,z0,x1,z1)){for(const [w,r,d] of [[2.6,'#5b4d35aa',[]],[1.5,RK.pat,[1.5,.9]]]){g.beginPath();yum(g,f.P);g.setLineDash(d);g.lineCap=d.length?'butt':'round';g.strokeStyle=r;g.lineWidth=Math.max(w*.62,w*1.5/s);g.stroke()}g.setLineDash([]);g.lineCap='round'}
   dol('br',RK.bostan,'#5b4a30',1);dol('av',RK.avlu,RK.duvar,1);dol('ic',RK.ic);dol('hv',RK.su,'#f4efe2',Math.max(1.4,.7*s));return}
  const E=sec('ev',x0,z0,x1,z1);{const o=Math.min(1.1,2.2/s);g.beginPath();for(const f of E)iz(g,f.P,1,o,o);g.fillStyle=RK.golge;g.fill()}for(let t=0;t<4;t++){g.beginPath();let v=0;for(const f of E)if(f.w===t){iz(g,f.P,1);v=1}if(!v)continue;g.fillStyle=RK.ev[t];g.fill();g.strokeStyle=RK.evK;g.lineWidth=(s<1?.6:1.1)/s;g.stroke()}
  if(s>.9){const L=sec('dv',x0,z0,x1,z1);g.strokeStyle=RK.duvar;g.lineCap='butt';for(const w of [2,3,5,7,12]){g.beginPath();let v=0;for(const f of L)if((f.w<=2?2:f.w<=3?3:f.w<=5?5:f.w<=7?7:12)===w){iz(g,f.P);v=1}if(v){g.lineWidth=Math.max(w/10,1.1/s);g.stroke()}}g.lineCap='round'}
  const [t0,t1,r]=[Math.floor,Math.floor,s>3?1.5:s>1.4?1.35:1.6],T=[];for(let j=Math.max(0,t0((z0-Z0)/HC));j<=Math.min(KZ-1,t1((z1-Z0)/HC));j++)for(let i=Math.max(0,t0((x0-X0)/HC));i<=Math.min(KX-1,t1((x1-X0)/HC));i++){const A=ag[j*KX+i];for(let k=0;k<A.length;k+=2)if(s>1.2||(k/2+i*3+j)%3===0)T.push(A[k],A[k+1])}
  for(const [q,c,o] of [[1,RK.agac,0],[.55,RK.agac2,-.28]]){g.beginPath();for(let k=0;k<T.length;k+=2){const x=T[k]+o*r,z=T[k+1]+o*r;g.moveTo(x+r*q,z);g.arc(x,z,r*q,0,TAU)}g.fillStyle=c;g.fill()}
  for(let i=0;i<D.mn.length;i++){const [x,z]=D.mn[i],w=Math.max(1.6,3.2/s);g.beginPath();g.arc(x/10,z/10,w,0,TAU);g.fillStyle='#fffaf0';g.fill();g.strokeStyle=RK.evK;g.lineWidth=1.3/s;g.stroke()}};
 // yan tuval: gorunen dairenin 1.5 kati; oyuncu kenara yaklasinca oteki tuval iki karede hazirlanir
 const yap=()=>{const c=document.createElement('canvas');return {c,g:c.getContext('2d',{alpha:false}),x:0,z:0,s:0,ok:false}};let on=yap(),arka=yap(),is=null;
 const cizgi=(g,L,d)=>{g.beginPath();for(let i=0;i<L.length;i++){const p=d(L[i]);i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1])}};
 const elmas=(g,x,y,r)=>{for(const [w,c] of [[r+2.4,RK.koyu],[r,RK.hedef]]){g.beginPath();g.moveTo(x,y-w*1.15);g.lineTo(x+w*1.15,y);g.lineTo(x,y+w*1.15);g.lineTo(x-w*1.15,y);g.closePath();g.fillStyle=c;g.fill()}};
 let s=0,aci=null,akis=0;
 const H={sure:0,
  // q: {x,z,a bakis,yon,yari gorunen metre,rota,hedef [x,z],uz,ark}; b css piksel, o piksel orani
  kucuk(g,b,o,dt,q){const R=b/2,py=R*1.24,ss=R/q.yari;if(!s)s=ss;s+=(ss-s)*Math.min(1,dt*2.2);if(Math.abs(s/ss-1)<.004)s=ss;if(aci===null)aci=q.a;let da=(q.a-aci)%TAU;if(da>Math.PI)da-=TAU;if(da<-Math.PI)da+=TAU;aci+=da*(1-Math.exp(-dt*11));const f=aci+Math.PI,C=Math.cos(f),S=Math.sin(f),en=Math.ceil(R*3.5*o),yb=(R*1.24+R*.0)/1;
   const gr=t=>t.ok&&t.c.width===en?en/2/t.s-Math.hypot(q.x-t.x,q.z-t.z):-1,ger=yb*1.0/s;
   // yeni arka plan gerekli mi: kenara az kaldi ya da buyutme degisti
   if(!is&&(gr(on)<ger+R*.18/ss||Math.abs(on.s/(ss*o)-1)>.02)){is=0;arka.ok=false;if(arka.c.width!==en)arka.c.width=arka.c.height=en;arka.x=q.x;arka.z=q.z;arka.s=ss*o}
   if(is!==null){const t=arka,k=en/2/t.s;do{t.g.setTransform(t.s,0,0,t.s,en/2-t.x*t.s,en/2-t.z*t.s);if(!is){t.g.save();t.g.setTransform(1,0,0,1,0,0);t.g.fillStyle='#5d6b43';t.g.fillRect(0,0,en,en);t.g.restore()}boya(t.g,t.s/o,t.x-k,t.z-k,t.x+k,t.z+k,is);is++}while(is<2&&!on.ok);if(is>1){t.ok=true;[on,arka]=[arka,on];is=null}}
   g.setTransform(1,0,0,1,0,0);g.fillStyle='#5d6b43';g.fillRect(0,0,b*o,b*o);
   const d=p=>{const x=(p[0]-q.x)*s,z=(p[1]-q.z)*s;return [R+x*C-z*S,py+x*S+z*C]};
   if(on.ok){const k=s*o/on.s*1,u=d([on.x,on.z]);g.setTransform(C*k,S*k,-S*k,C*k,u[0]*o,u[1]*o);g.imageSmoothingEnabled=true;g.drawImage(on.c,-en/2,-en/2)}
   g.setTransform(o,0,0,o,0,0);g.lineJoin=g.lineCap='round';const L=q.rota;
   if(L){const G=L.gec;if(G&&G.length>1){cizgi(g,[...G,[q.x,q.z]],d);g.strokeStyle='#20180a59';g.lineWidth=4.6;g.stroke();g.strokeStyle='#ffe9b466';g.lineWidth=2.2;g.stroke()}
    let n=L.length,u=0;const sn=R*2.6/s;for(let i=1;i<L.length;i++){u+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);if(u>sn&&Math.hypot(L[i][0]-q.x,L[i][1]-q.z)>sn){n=i+1;break}}
    cizgi(g,n<L.length?L.slice(0,n):L,d);g.strokeStyle=RK.koyu;g.lineWidth=7.4;g.stroke();g.strokeStyle=RK.rota;g.lineWidth=4.4;g.stroke();akis=(akis+dt*16)%16;g.setLineDash([3.5,12.5]);g.lineDashOffset=-akis;g.strokeStyle=RK.rotaP;g.lineWidth=2.2;g.stroke();g.setLineDash([])}
   for(const [px,pz,r] of q.nok||[]){const [u,v]=d([px,pz]);if(Math.hypot(u-R,v-R)>R-8)continue;for(const [w,c] of [[6,RK.koyu],[4.2,r]]){g.beginPath();g.arc(u,v,w,0,TAU);g.fillStyle=c;g.fill()}}
   for(const p of q.ark||[]){let [u,v]=d(p);const l=Math.hypot(u-R,v-R),m=R-9;if(l>m){u=R+(u-R)*m/l;v=R+(v-R)*m/l}for(const [w,c] of [[6.2,RK.koyu],[4.4,RK.ark]]){g.beginPath();g.arc(u,v,w,0,TAU);g.fillStyle=c;g.fill()}}
   // kuzey isareti kenarda doner; hedef isaretinin ustune gelince cizilmez
   {let x=R+S*(R-11),y=R-C*(R-11),yk=0;if(q.hedef){let [u,v]=d(q.hedef);const l=Math.hypot(u-R,v-R),m=R-15;if(l>m){u=R+(u-R)*m/l;v=R+(v-R)*m/l}yk=Math.hypot(u-x,v-y)<21}if(!yk){g.beginPath();g.arc(x,y,8,0,TAU);g.fillStyle='#20180ae6';g.fill();g.fillStyle='#ffb3a3';g.font='800 11px "Segoe UI",system-ui,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('N',x,y+.6)}}
   if(q.hedef){let [u,v]=d(q.hedef);const l=Math.hypot(u-R,v-R),m=R-15;if(l>m){const c=(u-R)/l,e=(v-R)/l,x=R+c*m,y=R+e*m;g.beginPath();g.moveTo(x+c*13,y+e*13);g.lineTo(x-e*7,y+c*7);g.lineTo(x+e*7,y-c*7);g.closePath();g.fillStyle=RK.koyu;g.fill();elmas(g,x,y,5.4);}
    else{const n=(performance.now()/1400)%1;g.beginPath();g.arc(u,v,6+n*9,0,TAU);g.strokeStyle=`rgba(255,217,138,${(1-n)*.9})`;g.lineWidth=2;g.stroke();elmas(g,u,v,5.8)}}
   return aci-q.yon},
  // butun harita: kuzey yukarida
  buyuk(c,q){const s=c.width/EN,g=c.getContext('2d',{alpha:false}),d=p=>[(p[0]-X0)*s,(p[1]-Z0)*s],o=Math.max(1,c.width/c.clientWidth||1);for(const a of [0,1]){g.setTransform(s,0,0,s,-X0*s,-Z0*s);boya(g,s/o,X0,Z0,X0+EN,Z0+BOY,a)}g.setTransform(1,0,0,1,0,0);g.lineJoin=g.lineCap='round';
   g.textAlign='center';g.textBaseline='middle';for(const [t,x,z] of q.ad||[]){const [u,v]=d([x,z]);g.font=`700 ${15*o}px "Segoe UI",system-ui,sans-serif`;g.strokeStyle='#20180acc';g.lineWidth=4*o;g.strokeText(t,u,v);g.fillStyle='#fffaf0';g.fillText(t,u,v)}
   if(q.rota){cizgi(g,q.rota,d);g.strokeStyle=RK.koyu;g.lineWidth=6.4*o;g.stroke();g.strokeStyle=RK.rota;g.lineWidth=3.6*o;g.stroke()}
   for(const p of q.ark||[]){const [u,v]=d(p);for(const [w,r] of [[6.2,RK.koyu],[4.4,RK.ark]]){g.beginPath();g.arc(u,v,w*o,0,TAU);g.fillStyle=r;g.fill()}}
   if(q.hedef){const [u,v]=d(q.hedef);g.setTransform(o,0,0,o,u,v);elmas(g,0,0,6.5)}{const [u,v]=d([q.x,q.z]);g.setTransform(o,0,0,o,u,v);g.rotate(Math.PI-q.yon);g.beginPath();g.moveTo(0,-13);g.lineTo(9,10);g.lineTo(0,5);g.lineTo(-9,10);g.closePath();g.lineWidth=3.4;g.strokeStyle=RK.koyu;g.stroke();g.fillStyle='#fffaf0';g.fill()}g.setTransform(1,0,0,1,0,0)}};
 /* g: tuval, w h piksel, o piksel orani, (x,z) sol ust kose, s piksel/metre */H.parca=(g,w,h,o,x,z,s)=>{g.setTransform(1,0,0,1,0,0);g.fillStyle='#46542f';g.fillRect(0,0,w,h);g.setTransform(s,0,0,s,-x*s,-z*s);for(const a of [0,1])boya(g,s/o,x,z,x+w/s,z+h/s,a);g.setTransform(1,0,0,1,0,0)};H.cizgi=cizgi;H.elmas=elmas;H.RK=RK;
 H.sifir=()=>{on.ok=arka.ok=false;is=null};H.yer={X0,Z0,EN,BOY};return H};
