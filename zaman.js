// Gun dongusu: 24 dakikada bir gun (14 gunduz, 4 aksam, 5 gece, 1 safak). Yalniz renk degiskenleri degisir; yeni isik ya da malzeme eklenmez.
// Gunesin yonu sabittir (golgeler degismez): gece ayni yerde ay durur
import * as T from 'three';
import {ortak} from 'grafik';
// gecen dakika -> saat
const DK=[[0,7],[14,17.6],[18,20.6],[23,28.6],[24,31]],ara=(A,x,i,j)=>{for(let k=1;k<A.length;k++)if(x<=A[k][i]||k===A.length-1){const a=A[k-1],b=A[k];return a[j]+(b[j]-a[j])*(x-a[i])/(b[i]-a[i])}};
export const saatOf=d=>ara(DK,((d%24)+24)%24,0,1)%24,dakOf=s=>ara(DK,s<7?s+24:s,1,0);
// saat: gunes rengi ve gucu, gok ve yer isigi, sis, gok carpani (gT), kendi rengi olan seyler (gI), pozlama, yildiz, bulut, yanan pencere payi
const Z=[
 [4.6,'#9db4ea',1.5,'#4a62a0','#2a3040',1.15,'#1f2c49',[.040,.061,.115],[.15,.20,.34],.85,1.8,.42,.12],
 [5.4,'#b9a3c4',1.1,'#7f82b4','#443f48',1.2,'#6f6f92',[.34,.31,.42],[.36,.36,.48],.90,.5,.75,.18],
 [6.2,'#ffb888',2.2,'#aeb0cc','#6a5a50',1.35,'#c0a9a6',[.88,.72,.66],[.78,.70,.66],.96,0,1,.08],
 [7.4,'#ffdcae',3.2,'#b9cbe6','#7f6b50',1.55,'#bcc4ca',[1,.95,.90],[.97,.94,.90],1,0,1,0],
 [9,'#ffe9c6',3.7,'#bcd3ee','#85704f',1.62,'#b4c8d8',[1,1,1],[1,1,1],1,0,1,0],
 [16,'#ffe9c6',3.7,'#bcd3ee','#85704f',1.62,'#b4c8d8',[1,1,1],[1,1,1],1,0,1,0],
 [17.6,'#ffc98c',3.35,'#bdb9c4','#7c6248',1.45,'#c8b29a',[1.04,.84,.72],[.98,.88,.78],.98,0,1,0],
 [18.6,'#ffa65c',2.8,'#b99aa8','#6e4f3c',1.25,'#cf9a74',[1.05,.66,.48],[.90,.72,.58],.95,0,.95,.25],
 [19.5,'#c48a86',1.35,'#8b83ae','#4c4148',1.2,'#7e6c84',[.46,.32,.38],[.42,.38,.46],.90,.35,.8,.75],
 [20.4,'#9db4ea',1.4,'#4a62a0','#2a3040',1.15,'#28365a',[.06,.085,.16],[.17,.22,.36],.86,1.5,.45,.80],
 [23,'#9db4ea',1.5,'#4a62a0','#2a3040',1.15,'#1f2c49',[.040,.061,.115],[.15,.20,.34],.85,1.8,.42,.55]]
 .map(q=>{const r=x=>new T.Color(x).toArray();return [q[0],[...r(q[1]),q[2],...r(q[3]),...r(q[4]),q[5],...r(q[6]),...q[7],...q[8],...q.slice(9)]]});
// hikaye gorevlerinin saati: [en erken, en gec]. Zaman bu aralikta akar, sonunda bekler
const GS={a0:[7.4,8],a2:[7.6,8.4],a3:[7.8,8.6],b:[8,9.4],v0:[9,10.2],v1:[9.4,10.6],v2:[9.8,11],v3:[10,11.4],v4:[10.6,13],v5:[12,14],v6:[12.6,14.6],v8:[13,15],v9:[14,15.6],v10:[14.6,15.8],v11:[14.8,16],e0:[15.6,17.4],e3:[16.4,17.6],e4:[16.8,18],e5:[17.4,18.4],e6:[17.8,18.5],e7:[18,18.8],e8:[18.3,19],e9:[18.5,19.1],e10:[18.7,19.4]};
const KN='xursa-saat';
export const zamanKur=({sc,L,hem,camlar=[],lambalar=[]})=>{
 const V=new Float32Array(24),d={saat:8,dak:0,gece:0,aksam:0,sabit:null,/* ekran karanlikken saat kaymaz, atlar */atla:false};
 // kay: bu cihazin saati ile herkesin ortak saati (gercek saatten) arasindaki dakika farki. Serbest gezerken yavasca erir: birlikte oynayanlar ayni saate varir
 let kay=0,serb=null,hiz=0,son=-1;try{const k=+localStorage.getItem(KN);if(isFinite(k))kay=k}catch{}
 const ort=()=>Date.now()/6e4%24,yazK=()=>{try{localStorage.setItem(KN,kay.toFixed(2))}catch{}},sar=x=>((x+12)%24+24)%24-12;
 const uygula=()=>{const s=d.saat<4.6?d.saat+24:d.saat;let i=0;while(i<Z.length&&Z[i][0]<=s)i++;const a=Z[(i-1+Z.length)%Z.length],b=Z[i%Z.length],t0=a[0],t1=i<Z.length?b[0]:b[0]+24,k=Math.min(1,Math.max(0,(s-t0)/(t1-t0)));
  for(let j=0;j<24;j++)V[j]=a[1][j]+(b[1][j]-a[1][j])*k;
  L.color.setRGB(V[0],V[1],V[2]);L.intensity=V[3];hem.color.setRGB(V[4],V[5],V[6]);hem.groundColor.setRGB(V[7],V[8],V[9]);hem.intensity=V[10];sc.fog.color.setRGB(V[11],V[12],V[13]);
  ortak.gT.value.set(V[14],V[15],V[16]);ortak.gI.value.set(V[17],V[18],V[19]);ortak.gcP.value=V[20];
  // yildiz, bulut parlakligi; pencerelerin gucu ve yanan payi
  ortak.yl.value.set(V[21],V[22]);const y=Math.min(1,Math.max(0,(1-V[17])*2.2));ortak.pc.value.set(y*y*(3-2*y),V[23]);d.gece=Math.min(1,Math.max(0,(.42-V[17])/.24));d.aksam=d.saat>17.4&&d.saat<20.4?1:0};
 // ---------------- tek sicak isik: en yakin yanan pencerenin ya da lambanin onunde durur, gunduz sonuktur. Yuklemede sahnede olur (oyun ortasinda malzeme degismez)
 let is=null,hd=null,guc=0,ti=0;if(!(window.HAFIF>1||window.ZAYIF)){is=new T.PointLight('#ffb468',0,13,1.5);is.layers.enableAll();is.position.set(0,-900,0);sc.add(is)}
 const tasi=(x,y,z)=>{is.position.set(x,y,z);/* sahne matrisleri kendiliginden yenilenmez */is.updateMatrix();is.updateMatrixWorld(true)};if(is)tasi(0,-900,0);
 const yanar=c=>c.hep||c.q<V[23],lamba=(dt,P)=>{if(!is)return;if(ortak.pc.value.x<.02){if(guc>0){guc=0;is.intensity=0}hd=null;return}
  if((ti-=dt)<0){ti=.35;let b=null,m=20*20;for(const c of lambalar){const u=(c.x-P.x)**2+(c.z-P.z)**2+(c.y-P.y-1.5)**2*4;if(u<m&&(!c.ic||c.ic(P))){m=c.ic?0:u;b=c}}if(!(b&&b.ic))for(const c of camlar){if(!yanar(c))continue;const u=(c.x-P.x)**2+(c.z-P.z)**2+(c.y-P.y-1.5)**2*4;if(u<m){m=u;b=c}}d.yeni=b}
  const n=d.yeni||null;if(n!==hd){guc=Math.max(0,guc-dt*3);if(guc===0){hd=n;if(n)tasi(n.x,n.y,n.z)}}else if(n)guc=Math.min(1,guc+dt*2.2);
  // evin icinde lamba tavanda, oyuncunun ustunde gezer
  if(hd&&hd.ust)tasi(P.x,P.y+hd.ust,P.z);is.intensity=guc*ortak.pc.value.x*(hd&&hd.g||2.2)};
 Object.assign(d,{
  // kod: gorev kodu. serbest: hikaye bitti
  // birlikte: internette baska oyuncu var. O zaman fark yarim dakikada kapanir, herkes ayni saati gorur; yalnizken yavas erir
  // kod dizi ise [en erken, en gec]: hikaye bolumunun kendi saati
  gun(dt,kod,P,birlikte){const srb=kod==='son';
   if(d.sabit!==null)d.saat=d.sabit;
   else if(srb){if(serb===false){/* hikaye bitti: saat kaldigi yerden akar */kay=sar(dakOf(d.saat)-ort());yazK()}if(kay){const e=kay;kay-=Math.sign(kay)*Math.min(Math.abs(kay),birlikte?dt*(.12+Math.abs(kay)*.12):dt/60*.25);if(Math.floor(e*4)!==Math.floor(kay*4))yazK()}d.saat=saatOf(ort()+kay)}
   else{const g=Array.isArray(kod)?kod:GS[kod]||[9,16];if(serb!==false&&!(Array.isArray(kod)&&d.saat>=g[0]&&d.saat<=g[1]||!d.atla&&d.saat>=g[0]-8&&d.saat<g[0]&&Array.isArray(kod))||d.saat<g[0]-(Array.isArray(kod)&&!d.atla?8:d.atla?0:2.2)||d.saat>g[1]+1)d.saat=g[0];else if(d.saat<g[0]){/* yeni gorev daha gec saatte: zaman gozle gorulur ama yumusak ilerler */d.saat=Math.min(g[0],d.saat+dt*(.22+.30*Math.max(0,g[0]-d.saat-.5)))}else if(d.saat<g[1])d.saat=Math.min(g[1],saatOf(dakOf(d.saat)+dt/60))}
   d.atla=false;serb=d.sabit!==null&&serb===null?null:srb;if(Math.abs(d.saat-son)>.0004){son=d.saat;uygula()}lamba(dt,P)},
  // serbest gezerken saati degistirir (uyumak)
  ayarla(s){kay=sar(dakOf(s)-ort());yazK();d.saat=s;son=-1},yazi:()=>{const s=d.saat,h=Math.floor(s);return String(h).padStart(2,'0')+':'+String(Math.floor((s-h)*60)).padStart(2,'0')}});
 return d};
