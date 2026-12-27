// Mesale: sol elde yanar, geceyi aydinlatir, kurtlari uzakta tutar. Bir bucuk dakika yanar, yanan bir atesten yeniden yakilir
import {poz} from 'kisi';import * as T from 'three';
const SURE=95;
export const mesaleKur=({P,O,GP,ILR,KRT,DVS,AGL,uyari,ses,ZR,dolu:elDolu})=>{let yan=false,sur=SURE,w=0,zm=0,dT=0;const M=AGL.mesale,v=new T.Vector3(),q=new T.Quaternion(),lamba={x:0,y:0,z:0,g:0,ust:1.9,hep:1,ic:()=>w>.3};
 const S={lamba,get yan(){return yan},get var(){return ILR.esya('mesale')>0},sur:()=>sur,
  ver(){ILR.esyaKoy('mesale',1);sur=SURE;S.esya()},esya(){if(S.var)GP.ekle('mesale','Meşale');GP.cizE()},
  yak(v){if(v===yan)return;if(v&&(!S.var||elDolu()))return;if(v&&sur<=0){uyari('Meşale vemirî. Li ber êgir dîsa vêxe');return}yan=v;const s=ses();s&&s.adim('yaprak');GP.cizE()},
  // atesin yaninda: yeniden tutusur
  tazele(){sur=SURE;S.yak(true)},
  gun(dt){zm+=dt;if(yan){sur-=dt;if(sur<=0||P.yuzer){yan=false;if(P.yuzer)sur=0;uyari('Meşale vemirî');GP.cizE()}else if(elDolu())yan=false}w+=((yan?1:0)-w)*Math.min(1,dt*7);KRT.mesale=yan;lamba.g=5.2*w*(sur<12?.45+.55*sur/12:1)},
  poz(){if(w>.02&&S.var&&!(P.topla>0)&&!DVS.sav)poz.mesale(O(),w,zm)},
  son(dt){const g=w>.05&&S.var&&O().kok.visible;if(M.visible!==g)M.visible=g;AGL.pMes(P.x+Math.sin(P.yon)*.5,P.z+Math.cos(P.yon)*.5,g?w*(sur<12?.45+.55*sur/12:1)*(.8+.06*Math.sin(zm*9)):0);if(!g)return;const k=O();k.K[20].updateWorldMatrix(true,false);v.set(0,-.085,.018).applyMatrix4(k.K[20].matrixWorld);M.position.copy(v);q.setFromAxisAngle(v.set(Math.cos(P.yon),0,-Math.sin(P.yon)),.16);M.quaternion.copy(q);const a=M.children[2],b=yan?Math.min(1,.4+sur/14)*w:0;a.visible=b>.02;a.scale.set(b,b*(1+.1*Math.sin(zm*11)),b);M.updateMatrix();M.updateMatrixWorld(true);if(yan&&(dT-=dt)<0){dT=.3;ZR.duman(M.position.x,M.position.y+.85,M.position.z,0,.4,0,.18,1)}}};
 GP.kayit('mesale',{ikon:'<path d="M9.500 23 14 13" stroke-width="2.600"/><path d="M15 13c-3-1.600-2.600-4.600-.6-6.600.2 1.400 1 1.800 1.600 1.500.6-1.700.2-3.200-.5-4.400 3 1 5 3.600 4.600 6.300-.3 2-2.500 3.900-5.100 3.200z" fill="currentColor" fill-opacity=".45" stroke-width="1.700"/>',kul:()=>S.yak(!yan),sayi:()=>yan?1:0});
 return S};
