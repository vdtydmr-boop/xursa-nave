// Senin kopegin: arkandan gelir, kosar, kurtlara havlar. Buyuyunce kurtlarin ustune de gider
import * as T from 'three';
const kis=(v,a,b)=>v<a?a:v>b?b:v,acf=a=>Math.atan2(Math.sin(a),Math.cos(a));
export const kucikKur=({sc,H,P,E,kopekYap,golgeYap,nor,gecer,zemin,KRT,ses,cam,gorunur})=>{const OLC=g=>.46+.44*Math.pow(g,.85),yv=new T.Vector3(),nv=new T.Vector3(),n1=new T.Vector3(0,1,0),k=kopekYap(sc,.52,9);k.golge=golgeYap(sc,k.ms,k.kok);k.goster(false);
 const S={k,kim:{x:0,z:0},x:0,z:0,y:0,yon:0,hiz:0,boy:0,var:false,hedef:null,t:0,eg:0,hv:-1,hT:1,vT:0,ye:0,sal:0};
 const git=(a,v,dt)=>{const m=v*dt;for(const [o,q] of [[0,1],[.5,.9],[-.5,.9],[1,.7],[-1,.7],[1.6,.5],[-1.6,.5]]){const x=S.x+Math.sin(a+o)*m*q,z=S.z+Math.cos(a+o)*m*q;if(gecer(x+Math.sin(a+o)*.3,z+Math.cos(a+o)*.3)&&gecer(x,z)||!gecer(S.x,S.z)){S.x=x;S.z=z;return true}}return false};
 // oyuncunun arkasinda, gorulmeyen bos bir yere
 S.yanina=()=>{for(let i=0;i<24;i++){const a=P.yon+Math.PI+(i%2?1:-1)*Math.ceil(i/2)*.3,r=2.2+i*.12,x=P.x+Math.sin(a)*r,z=P.z+Math.cos(a)*r;if(gecer(x,z)){S.x=x;S.z=z;S.y=H(x,z);S.yon=P.yon;return true}}return false};
 // b: 0 yok, 1 var. bg: buyume 0 (yavru) - 1 (coban kopegi); boy, ses, dis ve cesaret onunla artar (kucikbak.js)
 S.bg=0;S.buyu=g=>{S.bg=g;k.kok.scale.setScalar(OLC(g))};S.koy=b=>{b=b?1:0;if(b===S.boy)return;S.boy=b;S.var=b>0;if(!b){k.goster(false);k.golge(yv,n1,yv,0);return}k.kok.scale.setScalar(OLC(S.bg));if(!S.x)S.yanina()};
 S.havla=(ne=1)=>{S.hv=0;S.hT=.5+Math.random()*1.2;const s=ses();if(s){const dx=S.x-cam.position.x,dz=S.z-cam.position.z,u=Math.hypot(dx,dz);s.hav(ne/(1+(u/11)**2),1.72-.62*S.bg)}};
 S.gun=(dt,gun)=>{if(!S.var||!(dt>0))return;S.t+=dt;let dx=P.x-S.x,dz=P.z-S.z,u=Math.hypot(dx,dz);if(u>60&&!P.yuzer&&!S.hedef){const a=Math.atan2(-dx,-dz);if(!S.yanina()&&u>140){k.goster(false);k.golge(yv,n1,gun,0);return}dx=P.x-S.x;dz=P.z-S.z;u=Math.hypot(dx,dz)}
  let v=0,q=S.yon,bak=null,al=0,com=0,sal=0,hir=0,hx=0,hz=0,dur=2.1;const L=KRT.liste();let w=null,m=16-3*S.bg;for(const d of L){const r=Math.hypot(d.x-S.x,d.z-S.z)+(Math.hypot(d.x-P.x,d.z-P.z)>17?9:0);if(r<m){m=r;w=d}}
  if(w&&!P.bay){bak=acf(Math.atan2(w.x-S.x,w.z-S.z)-S.yon);al=1;hir=.6;if((S.hT-=dt)<0)S.havla();if(S.bg>=.22){hx=w.x;hz=w.z;dur=1.5;/* buyudukce hem sik hem sert isirir; coban kopegi her ucuncu isirikta kurdu tutar */if(m<1.8&&(S.vT-=dt)<0){S.vT=4.6-2.8*S.bg;S.vn=(S.vn||0)+1;S.havla(.9+.6*S.bg);S.kim.x=S.x;S.kim.z=S.z;KRT.isabet(w,.25+1.05*S.bg,S.bg>=.8&&S.vn%3===0?1.5:.6+.5*S.bg,S.kim)}}else{/* yavru: sahibinin arkasina siginir */const a=Math.atan2(P.x-w.x,P.z-w.z);hx=P.x+Math.sin(a)*1.3;hz=P.z+Math.cos(a)*1.3;dur=.4;com=.5}}
  else if(S.hedef){hx=S.hedef[0];hz=S.hedef[1];dur=S.hedef[2]||.6}else{hx=P.x;hz=P.z;dur=P.bin?3.2:2.0+.5*Math.sin(S.t*.1);if(u<5)sal=.7;if(u<3.2)bak=acf(Math.atan2(dx,dz)-S.yon)}
  if(S.ye>0){S.ye-=dt;com=.75;sal=1;bak=0;hx=S.x;hz=S.z}
  const ax=hx-S.x,az=hz-S.z,r=Math.hypot(ax,az);if(r>dur+(S.hiz>.3?0:.9)){q=Math.atan2(ax,az);v=kis((r-dur)*1.7,1.1,w?8+S.bg:8.8+.6*S.bg)}
  const fa=acf(q-S.yon);S.yon+=kis(fa,-1.4,1.4)*Math.min(1,dt*7);S.hiz+=(v*kis(1.35-Math.abs(fa)*.7,.2,1)-S.hiz)*Math.min(1,dt*5);if(S.hiz>.05&&!git(S.yon,S.hiz,dt))S.hiz*=.3;
  // insanin ve esegin icine girmez
  for(const [o,r0] of [[P,.62],[E,1.05]]){const a=S.x-o.x,b=S.z-o.z,l=Math.hypot(a,b);if(l<r0&&l>.01){S.x+=a/l*(r0-l)*Math.min(1,dt*10);S.z+=b/l*(r0-l)*Math.min(1,dt*10)}}
  const y=Math.max(H(S.x,S.z),zemin(S.x,S.z,S.y+.35));S.y+=(y-S.y)*(Math.abs(y-S.y)>1.3?1:Math.min(1,dt*14));const s=Math.sin(S.yon)*.36,c=Math.cos(S.yon)*.36,eg=Math.atan2(H(S.x+s,S.z+c)-H(S.x-s,S.z-c),.72);S.eg+=(kis(-eg,-.6,.6)-S.eg)*Math.min(1,dt*8);
  if(S.hv>=0&&(S.hv+=dt)>.24)S.hv=-1;const uk=Math.hypot(S.x-cam.position.x,S.z-cam.position.z);S.gor=uk<120&&!gorunur();k.goster(S.gor);if(!S.gor){k.golge(yv,n1,gun,0);return}k.kok.position.set(S.x,S.y,S.z);k.kok.rotation.set(S.eg,S.yon,0);
  k.gun(dt,S.t,S.hiz,{bak,al,com,hir,sal,hav:S.hv>=0?Math.sin(Math.PI*S.hv/.24):0});if(uk<45){nor(S.x,S.z,nv);k.golge(yv.set(S.x,S.y+.03,S.z),nv,gun,.4)}else k.golge(yv,n1,gun,0)};
 return S};
