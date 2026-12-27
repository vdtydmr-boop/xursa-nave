// Internetteki arkadasin uzerindekiler: giysi, sopa ve sallamasi, tasidigi yuk. Her oyuncu kendi durumunu bes sayiyla yollar
import * as T from 'three';
import {poz} from 'kisi';import {SAL,kare} from './gopal.js';import {bohcaYap,desteYap} from './tutun.js';
// giysiler: sira numarasi internette gider, yeni giysi hep sona eklenir
export const KILIK=[{kim:'oyuncu',alt:'#2b3140'},{kim:'yuzucu',alt:'#24456e'}];
// [giysi, sopa (0 yok, 1 sirtta, 2 elde), yuk (toplam: 1 ve 2 bohca, 4 yaprak destesi, 8 yem legeni, 16 dukkan posedi), esekteki yuk (1, 2), sallama sayisi*3+cesidi]
export const YUK={BOHCA:1,BOHCA2:2,DESTE:4,LEGEN:8,POSET:16};
const BOS=[0,0,0,0,0];
// yabanci veri: yalniz beklenen aralikta tam sayi
export const donOku=e=>Array.isArray(e)&&e.length===5&&e.every(v=>Number.isInteger(v)&&v>=0&&v<3000)&&e[0]<KILIK.length&&e[1]<3?e:BOS;
// kavga: [isaretler (1 vurulabilir, 2 savunuyor, 4 baygin), vurus sayaci, vurulanin kimligi, gucu]. Eski surumler bu alani gondermez
export const VURBOS=[0,0,'',0],vurOku=d=>Array.isArray(d)&&d.length===4&&Number.isInteger(d[0])&&d[0]>=0&&d[0]<8&&Number.isInteger(d[1])&&d[1]>=0&&d[1]<1000&&typeof d[2]==='string'&&/^([0-9a-f]{16})?$/.test(d[2])&&(d[3]===1||d[3]===2||d[3]===0)?d:VURBOS;
const kis=(v,a,b)=>v<a?a:v>b?b:v,yum=(a,b,x)=>{x=kis((x-a)/(b-a),0,1);return x*x*(3-2*x)},V=(...a)=>new T.Vector3(...a),YE=V(0,1,0),TA=Math.PI*2,OLC=.76,BOY=1.36;
// ornek: oyuncunun kendi esyalari {sopa, legen, poset}; arkadasin esyalari ayni sekil ve malzemeyi kullanir, karta yeni bir sey yuklenmez
export const donanimKur=({sc,H,ornek})=>{const m=new T.Matrix4(),q=new T.Quaternion(),q1=new T.Quaternion(),el=V(),uc=V(),w1=V(),h=V(),olc=V(OLC,OLC,OLC);
 const esya={sopa(k){const g=ornek.sopa.clone(false),p=ornek.sopa.puskul;g.visible=true;k.kok.add(g);if(p){const e=p.clone(false);e.position.set(0,.9,.02);e.updateMatrix();g.add(e)}return g},
  bohca:k=>bohcaYap(k.bel,0,0,.14,-.40,1,.1),bohca2:k=>bohcaYap(k.bel,1,0,0,.40,.86,0),
  deste(k){const g=desteYap();k.bel.add(g);g.koy(k.ol.s,0);g.kac(15);return g},
  legen(k){const g=ornek.legen.clone();g.position.set(0,.02,.33);g.rotation.set(0,0,0);g.scale.setScalar(1);k.bel.add(g);return g},
  poset(k){const g=ornek.poset.clone();sc.add(g);return g}};
 const al=(k,ad,g)=>{const d=k.don;if(g&&!d[ad]){d[ad]=esya[ad](k);d[ad].traverse(o=>{/* ornek o an uzakta ya da bos oldugu icin gizli olabilir */if(ad!=='deste')o.visible=true;if(o.userData.maske)o.layers.mask=o.userData.maske;o.userData={};o.matrixAutoUpdate=ad!=='sopa';o.updateMatrix()})}if(d[ad])d[ad].visible=!!g;return d[ad]};
 return {
  // yeni kisi ya da havuzdan alinan kisi: eski sallama surmesin
  hazirla(k){k.don=k.don||{D:V(0,1,0),D0:V(0,1,0),el0:V(),kv:.5,kv0:.5};Object.assign(k.don,{vt:-1,vi:0,say:null,mod:'',gec:0})},
  gizle(k){if(k.don)for(const a in esya)if(k.don[a])k.don[a].visible=false},
  // k.uygula'dan once: kollar. v: yuruyus hizi, ozel: binek, oturma ya da yuzme
  poz(k,e,v,dt,ozel,sav){const d=k.don,Q=k.H,[,s,y,,n]=e;if(d.say===null)d.say=n;if(n!==d.say){d.say=n;if(!ozel&&s===2){d.vt=0;d.vi=n%3;d.yeni=1}}if(d.vt>=0&&(d.vt+=dt)>(d.vi===2?.68:.62))d.vt=-1;if(ozel){d.vt=-1;return 0}
   if(y&YUK.DESTE)poz.koltuk(k,.8);if(y&3){if((y&3)===3){Q[6]=Q[8]=-.62;Q[7]=Q[9]=-.02;Q[10]=Q[11]=-1.02;Q[2]+=.02}else{Q[6]=-1;Q[10]=-1.9;Q[7]=.1}}
   if(y&YUK.POSET){Q[8]*=.22;Q[9]=Math.max(Q[9],.17);Q[11]=-.06;Q[33]=.85}if(y&YUK.LEGEN)poz.legen(k,-1);
   d.sv=(d.sv||0)+((sav&&s===2&&d.vt<0?1:0)-(d.sv||0))*Math.min(1,dt*14);if(s===2){if(d.vt<0&&d.sv>.05){poz.gopalSav(k,d.sv);return 20}if(d.vt>=0){d.R=kare(SAL[d.vi].K,d.vt);poz.gopalLed(k,d.R,yum(0,.12,d.vt),SAL[d.vi].on)}else if(v>2.6||k.mod==='havada')poz.gopalKos(k,k.mod==='havada');else poz.gopal(k,v)}return d.vt>=0?45:0},
  // k.uygula'dan sonra: esyalar yerine konur
  koy(k,e,a,v,dt,uk,ozel){const d=k.don,[,s,y]=e,yk=uk<60;al(k,'bohca',yk&&y&1);al(k,'bohca2',yk&&y&2);al(k,'deste',yk&&y&4);al(k,'legen',yk&&y&8);const pp=al(k,'poset',yk&&y&16&&!ozel),g=al(k,'sopa',yk&&s>0);if(!g&&!pp||!yk)return;k.kok.updateMatrixWorld(true);
   if(pp&&pp.visible){pp.position.set(0,-.085,.018).applyMatrix4(k.K[20].matrixWorld);pp.rotation.set(0,a.a+Math.PI/2,.06*Math.sin(k.faz*2)*Math.min(1,v),'YXZ');pp.updateMatrixWorld(true)}
   if(!g||!g.visible)return;const ters=m.copy(k.kok.matrixWorld).invert(),b=k.ol.s,elde=s===2&&!ozel,mod=!elde?'sirt':d.vt>=0?'salla':d.sv>.05?'sav':v>2.6||k.mod==='havada'?'kos':'baston';if(mod!==d.mod){d.D0.copy(d.D);d.kv0=d.kv;d.gec=d.mod?1:0;d.gs=mod==='salla'?.13:.32;d.sirt=d.mod==='sirt'||mod==='sirt';d.mod=mod}d.gec=Math.max(0,d.gec-dt/d.gs);const ge=d.gec*d.gec*(3-2*d.gec),D=d.D;
   if(elde)el.set(.014,-.082,.026).applyMatrix4(k.K[8].matrixWorld).applyMatrix4(ters);else el.set(.02,.06,-.165-(y&3?.05:0)).multiplyScalar(b).applyMatrix4(k.K[2].matrixWorld).applyMatrix4(ters);
   if(mod==='sirt'){D.set(-.60,.80,-.05).normalize().transformDirection(k.K[2].matrixWorld).transformDirection(ters);d.kv=.55}
   else if(mod==='salla'){D.set(-d.R[3],d.R[4],d.R[5]).normalize();d.kv=.30}
   else if(mod==='sav'){D.set(.77,.62,.14).normalize();d.kv=.40}
   else if(mod==='kos'){D.set(-.10,.14+.15*Math.sin(k.faz),1).normalize();d.kv=.56}
   else{/* baston: ucu sol ayakla birlikte yere basar, sonra one alinir */let z=.20,yk_=0;if(k.mod==='yuru'&&v>.25){const n=.47*Math.sqrt(kis(v/1.6,.4,1.4))*b,p=(k.faz/TA+.5)%1;if(p<.56)z=n-p*2.4*n;else{const t=(p-.56)/.44;z=-.344*n+1.344*n*t*t*(3-2*t);yk_=.085*Math.sin(Math.PI*Math.pow(t,.8))}}
    uc.set(-.31*b,0,z);h.copy(uc).applyMatrix4(k.kok.matrixWorld);const f=H(h.x,h.z)-a.y;uc.y=(Math.abs(f)<.40?f:0)+yk_;D.copy(el).sub(uc);d.kv=kis(D.length(),.80,1.20);D.normalize()}
   let kv=d.kv;v_.copy(D);if(ge>0){v_.lerp(d.D0,ge).normalize();kv+=(d.kv0-kv)*ge;if(d.sirt)el.lerp(d.el0,ge)}else d.el0.copy(el);
   q.setFromUnitVectors(YE,v_);w1.set(0,Math.min(kv,BOY*OLC-.05),0).applyQuaternion(q);g.matrix.compose(h.copy(el).sub(w1),q,olc);g.updateMatrixWorld(true)},
  // arkadasin esegindeki bohcalar
  esek(e,y){if(!e.yuk){if(!y)return;e.yuk=[[-.45,0],[.45,1]].map(([x,i])=>bohcaYap(e.kok,i,x,.66,-.30,.92,Math.PI*(i+.5)))}e.yuk.forEach((g,i)=>g.visible=!!(y&(i+1)))}}};
const v_=V();
