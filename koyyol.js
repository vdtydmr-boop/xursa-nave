// Dama tutun asildiktan sonra (erk 7) dukkana giden yol koyun icinden, Bibi'nin yanindan gecer: once ara durak, sonra dukkan.
// Ikinci parca bir kez aranir, cizgi iki parcayi birlikte gosterir. Arayuz batiyol.js'inkiyle aynidir
import {hucreYol} from './rota.js';
export const koyYolKur=(Y,durak)=>{let f=0,L=null,RO=null,hx=0,hz=0,e=-1;const D_=[0,0],
  bas=(h)=>{const q=durak();hx=h[0];hz=h[1];L=null;RO=null;D_[0]=q[0];D_[1]=q[1];const I=Y.I;e=-1;if(!I.ara(h[0],h[1],q[0],q[1],false)){f=9;return}e=I.enY(q[0],q[1],5);if(e<0){f=9;return}D_[0]=I.hx(e);D_[1]=I.hz(e);f=1};
 return {get I(){return Y.I},get kez(){return Y.kez},ariyor:()=>f===1||Y.ariyor(),cizgi:()=>f===2?RO:Y.cizgi(),ro:()=>f===2?RO:Y.ro(),get durak(){return f===2?D_:null},
  gun(dt,P,h,es,ac){if(!ac||!h){f=0;RO=null;return Y.gun(dt,P,h,es)}
   if(f&&Math.hypot(h[0]-hx,h[1]-hz)>4)f=0;
   if(!f){if(Y.ariyor())return Y.gun(dt,P,h,es);bas(h)}
   if(f===1){const r=Y.I.yurut(e,4);if(r<0)f=9;else if(r>0){L=hucreYol(Y.I,e,false);L.push([h[0],h[1]]);f=2}else return}
   /* duraga varinca ya da dukkana duraktan daha yakinken dogrudan dukkan */
   if(f===2&&(Math.hypot(P.x-D_[0],P.z-D_[1])<7||Math.hypot(P.x-h[0],P.z-h[1])<14))f=9;
   if(f!==2)return Y.gun(dt,P,h,es);
   Y.gun(dt,P,D_,es);const a=Y.ro();if(!a){RO=null;return}RO=[...a,...L];let u=0;for(let i=1;i<RO.length;i++)u+=Math.hypot(RO[i][0]-RO[i-1][0],RO[i][1]-RO[i-1][1]);RO.uz=u;RO.gec=a.gec||[]},
  ileri(u){if(f!==2||!RO)return Y.ileri(u);let k=u;for(let q=1;q<RO.length;q++){const a=RO[q-1],b=RO[q],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>=k||q===RO.length-1){const t=Math.min(1,k/(l||1));return [a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}k-=l}return null}}};
