// Kayitli sesler: gercek hayvan sesleri (archive.org, SSE Library ANIMALS, CC0), ayak sesleri, gece ve ocak. Hepsi tek dosyada (v/ses1.mp3, ortak/ses/sprite.py uretir).
// Dosya gelmediyse ya da acilamadiysa b-ses.js icindeki uretilen sesler calar
// [baslangic, sure] saniye
const Y={esek:[[0.1,2.8],[3.02,1.7],[4.84,1.74]],anir:[[6.7,6.58]],hav:[[13.4,0.36],[13.88,0.37],[14.37,0.4],[14.89,0.36],[15.37,0.44],[15.93,0.34]],hir:[[16.39,1.04],[17.55,0.73],[18.4,0.68]],koyun:[[19.2,0.92],[20.24,0.86],[21.22,0.58],[21.92,0.84]],keci:[[22.88,0.84],[23.84,0.68],[24.64,0.92],[25.68,0.84]],kurt:[[26.64,5.28],[32.04,4.98]],toprak:[[37.14,0.3],[37.56,0.3],[37.98,0.3],[38.4,0.3],[38.82,0.3]],tas:[[39.24,0.3],[39.66,0.3],[40.08,0.3],[40.5,0.3],[40.92,0.3]],ot:[[41.34,0.3],[41.76,0.3],[42.18,0.3],[42.6,0.3],[43.02,0.3]],circir:[[43.44,8.0]],ishak:[[51.56,1.24],[52.92,1.24]],ocak:[[54.28,6.0]]};
const VAR=n=>(window.VARLIK||{})[n]||'v/'+n;
// eski Safari soz (promise) dondurmez
export const cozum=(C,ad)=>fetch(VAR(ad)).then(r=>{if(!r.ok)throw Error(ad);return r.arrayBuffer()}).then(b=>new Promise((t,h)=>{const p=C.decodeAudioData(b,t,h);p&&p.catch&&p.catch(h)}));
export const seslerKur=(S,C,ana)=>{let B=null;const son={},eski={};cozum(C,'ses1.mp3').then(b=>{B=b}).catch(()=>{});
 // ayni kayit arka arkaya calmaz
 const cal=(ad,{g=1,pan=0,hiz=1,al=0,ne=0}={})=>{if(!B||C.state!=='running')return null;const A=Y[ad];let i=Math.floor(Math.random()*A.length);if(A.length>1&&i===son[ad])i=(i+1)%A.length;son[ad]=i;const [t,s]=A[i],k=C.createBufferSource(),v=C.createGain(),p=C.createStereoPanner();k.buffer=B;k.playbackRate.value=hiz;v.gain.value=g;p.pan.value=Math.max(-1,Math.min(1,pan));let u=k;if(al){const f=C.createBiquadFilter();f.type='lowpass';f.frequency.value=al;u.connect(f);u=f}u.connect(v).connect(p).connect(ana);k.start(C.currentTime+ne,Math.max(0,t-.02),s+.07);return k};
 const dongu=ad=>{let g=null,p=null;return (v,pan=0)=>{if(!g){if(!B||v<.002||C.state!=='running')return;const [t,s]=Y[ad][0],k=C.createBufferSource();k.buffer=B;k.loop=true;k.loopStart=t;k.loopEnd=t+s;g=C.createGain();g.gain.value=0;p=C.createStereoPanner();k.connect(g).connect(p).connect(ana);k.start(0,t+Math.random()*s)}g.gain.setTargetAtTime(v,C.currentTime,.5);p.pan.setTargetAtTime(pan,C.currentTime,.2)}};
 const R=(a,b)=>a+(b-a)*Math.random();for(const k of ['adim','zirin','hav','mee'])eski[k]=S[k];
 // ---------------- ayak: toprak, tas, ot; k: kosuyor; ic: evin ici, daha boguk
 S.adim=(y,k,ic)=>{const ad=y==='yaprak'?'ot':y==='tas'?'tas':y==='toprak'?'toprak':null;if(!ad||!cal(ad,{g:(ad==='ot'?.20:ad==='tas'?.26:.36)*(k?1.35:1)*R(.8,1.1),hiz:R(.92,1.10)*(k?1.05:1),al:ic?1300:0,pan:R(-.08,.08)}))eski.adim(y,k)};
 let esT=-9;S.zirin=()=>{const t=C.currentTime;if(t-esT<3.2)return;if(cal('esek',{g:.62,hiz:R(.95,1.04)}))esT=t;else eski.zirin()};
 // ince: 1.6 can acisi, digerleri kopegin boyu
 S.hav=(y,ince=1)=>{if(!cal('hav',{g:Math.min(1,1.05*y),hiz:ince>1.4?1.45:ince*R(.94,1.04)}))eski.hav(y,ince)};
 S.mee=(y,keci,pan)=>{if(!cal(keci?'keci':'koyun',{g:.42*y,hiz:R(.92,1.08),pan:pan??R(-.5,.5),al:y<.45?2600:0}))eski.mee(y)};
 S.hirla=(y=1,pan=0,ince=1)=>cal('hir',{g:Math.min(1.2,.8*y),pan,hiz:ince*R(.85,1)});
 // kurt: yakinda uluma ve vurulunca ince ciglik
 S.kurtSes=(y=1,ince=1,pan=0)=>cal('kurt',{g:Math.min(.7,.5*y),pan,al:4200,hiz:ince*R(.94,1.04)});S.cig=(y=1,ince=1,pan=0)=>cal('hav',{g:.7*y,pan,hiz:1.6*ince*R(.95,1.06)});
 // ---------------- cevre: gece cirkir bocegi ve ishak kusu, uzakta kurt ve kopek; ocak; uzakta anirma
 const cir=dongu('circir'),ocak=dongu('ocak');let isT=6,isN=0,isP=.5,kuT=70,kpT=25,anT=80;
 // gece 0-1, ic: evin icinde, ocU: en yakin atese uzaklik, esU: esege uzaklik, esP: esegin yonu, konus: konusma var
 S.cevre=(dt,{gece,ic,ocU,ocP,esU,esP,bin,konus})=>{const dis=ic?.22:1;cir(gece*.115*dis,.15);ocak(ocU<9?.30/(1+(ocU/1.8)**2):0,ocP);
  if(gece>.6){if((isT-=dt)<0){if(isN>0){isN--;isT=R(2.7,3.1);cal('ishak',{g:.085*dis,pan:isP,al:ic?900:0})}else{isN=Math.floor(R(5,12));isT=R(14,40);isP=R(-.8,.8)}}
   if((kuT-=dt)<0){kuT=konus?8:R(95,190);if(!konus)cal('kurt',{g:.10*dis,pan:R(-.9,.9),al:1100,hiz:R(.92,1.02)})}
   if((kpT-=dt)<0){kpT=R(28,75);const p=R(-.9,.9),n=Math.floor(R(2,5)),h=R(.85,1.15);for(let i=0;i<n;i++)cal('hav',{g:.075*dis,pan:p,al:1300,hiz:h,ne:i*R(.42,.7)})}}
  if(!bin&&(anT-=dt)<0){anT=konus?10:R(150,320);if(!konus&&esU<120&&gece<.6)cal('anir',{g:.42/(1+(esU/14)**2)+.03,pan:esP,al:esU>25?1800:0})}};
 S.cal=cal;return S};
