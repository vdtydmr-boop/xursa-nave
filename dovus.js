// Dovus: nefes, savunma, yana kacma, yumusak nisan. Dusmanlar (kopek, kurt) sirayla atilir: bir anda tek saldiran
const kis=(v,a,b)=>v<a?a:v>b?b:v,acf=a=>Math.atan2(Math.sin(a),Math.cos(a)),$=i=>document.getElementById(i);
export const dovusKur=({P,tus,GP,ses,soyle,oyun,bakY,ILR,ZR,olmez})=>{
 // ne: nefes 0-1, sav: savunma istegi, savT: savunma ne kadardir acik, kT: kacis suresi, kY: kacis yonu
 let ne=1,bek=0,sav=false,savT=0,sq=0,kT=-1,kY=0,kB=0,yv=0,kvT=0,yor=0,ipT=0,ipN=0,sonK=null;const KS=.36;
 const el=document.createElement('div');el.id='nef';el.hidden=true;el.innerHTML='<i></i>';el.setAttribute('aria-hidden','true');$('hud').append(el);const cu=el.firstChild;
 const ip=document.createElement('div');ip.id='dvI';ip.hidden=true;ip.innerHTML='<span><b>Mişka rastê</b> xwe biparêze</span><span><b>X</b> xwe bide alî</span>';$('hud').append(ip);
 const st=document.createElement('style');st.textContent='#nef{position:absolute;left:50%;bottom:calc(var(--ke) + 8px);width:min(190px,34vw);height:7px;margin-left:calc(min(190px,34vw)/-2);border-radius:4px;background:#17140fb8;overflow:hidden;box-shadow:0 0 0 1px #0004}#nef[hidden],#dvI[hidden]{display:none}#nef i{display:block;height:100%;width:100%;transform-origin:0 50%;background:#8fd0e6;border-radius:4px}#nef.az i{background:#f2b544}#dvI{position:absolute;left:50%;bottom:calc(var(--ke) + 26px);transform:translateX(-50%);display:flex;gap:16px;padding:6px 14px;border-radius:12px;background:#1b1710c9;color:#fffaf0;font-size:15px;white-space:nowrap}#dvI b{color:#e0b878;font-weight:600}.dokun #nef{left:auto;margin:0;width:64px;right:calc(max(14px,env(safe-area-inset-right)) + 250px);bottom:calc(max(16px,env(safe-area-inset-bottom)) + 72px)}.dokun #dvI{display:none}#dkB{position:absolute;right:calc(max(14px,env(safe-area-inset-right)) + 250px);bottom:max(16px,env(safe-area-inset-bottom));display:grid;place-items:center;width:64px;height:64px;min-height:0;padding:0;border:2px solid #fffaf059;border-radius:50%;background:#17140f99;color:#fffaf0;box-shadow:none;pointer-events:auto;touch-action:none}#dkB[hidden]{display:none}#dkB svg{width:32px;height:32px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}#dkB.b{background:#e0b878;color:#20180a}@media(orientation:portrait){#dkB{right:calc(max(14px,env(safe-area-inset-right)) + 158px);bottom:calc(max(16px,env(safe-area-inset-bottom)) + 150px)}.dokun #nef{right:calc(max(14px,env(safe-area-inset-right)) + 158px);bottom:calc(max(16px,env(safe-area-inset-bottom)) + 222px)}}';document.head.append(st);
 const D={dus:[],kavga:false,get sav(){return sq},get savun(){return sav&&sq>.5},get kac(){return kT>=0},nefes:()=>ne,
  // egilme payi: govde kacilan yone yatar [one, yana]
  yat(){if(kT<0)return null;const s=Math.sin(Math.PI*kis(kT/KS,0,1)),a=acf(kY-P.yon);return [.30*Math.cos(a)*s,-.34*Math.sin(a)*s,.10*s]},
  savK(v){if(v&&!(D.kavga||GP.elde))return;if(v&&!GP.elde)GP.cek();if(v&&!sav)savT=0;sav=v},
  // yana ya da geriye sicra: kisa bir an isirik tutmaz
  kacis(yon){if(kT>=0||kB>0||!P.yerde||P.bin||P.yuzer||P.otur||P.bay||P.topla>0||!(D.kavga||GP.elde))return false;if(ne<.18){yor=.5;return false}ne-=.24*(1-.08*ILR.usta('day'))*D.ucuz();bek=.45;kT=0;kB=.55;kY=yon;sav=false;const s=ses();s&&s.adim('toprak',true);if(ZR)ZR.duman(P.x,P.y+.05,P.z,0,.3,0,.5,3);ipN++;return true},
  // sallamanin bedeli; nefes bitince vurus zayiflar. Ustalik ucuzlatir
  vurus(){if(!D.kavga)return 1;const g=ne<.08?.6:1;ne=Math.max(0,ne-.10*(1-.08*ILR.usta('sopa'))*D.ucuz());bek=.4;if(g<1)yor=.5;return g},
 doldur(){ne=1},harca(n){ne=Math.max(0,ne-n*D.ucuz());bek=.5},
  /* ogrenilen Behna direj: nefes bedeli ucuzlar (b-oyun.js baglar) */ucuz:()=>1,
  // onundeki en yakin dusmana yumusak donus (50 derece icinde)
  nisan(b,uz=3.6,ac=.9){let m=1e9,r=b;for(const f of D.dus)for(const d of f()){const u=Math.hypot(d.x-P.x,d.z-P.z);if(u>uz)continue;const a=acf(Math.atan2(d.x-P.x,d.z-P.z)-b);if(Math.abs(a)>(u<1.3?1.5:ac))continue;const k=u+Math.abs(a)*1.6;if(k<m){m=k;r=b+a}}return r},
  // saldiri geldi: 'kac' bosa gitti, 'tam' tam zamaninda savuruldu, 'sav' savuruldu, 'vur' isabet
  gelen(x,z){if(kT>=0&&kT<KS*.95||olmez())return kT>=0?'kac':'vur';const a=Math.abs(acf(Math.atan2(x-P.x,z-P.z)-P.yon));if(sav&&GP.elde&&sq>.35&&a<1.35){const t=savT<.30;if(!t){if(ne<.12){ne=0;sav=false;yor=.6;return 'vur'}ne-=.26}bek=.5;const s=ses();s&&s.tok(t?1.1:.8,1);GP.sars(t?1.1:.7);D.yavas(t?.09:.05);ipN++;ILR.calis('sopa',1);return t?'tam':'sav'}return 'vur'},
  // carpma aninda kisa duraksama
  yavas(s){yv=Math.max(yv,s)},/* ders surerken dunya agirlasir (ogret.js) */agir:1,dt(dt){dt*=D.agir;if(yv<=0)return dt;yv-=dt;return dt*.10},
  // yaya yuruyusunun ustune: donen deger varsa hiz ve yon ondan alinir
  yuru(dt,ix,iz){if(kT>=0){const q=kis(kT/KS,0,1);P.hiz=7.4*(1-q*q*.75);P.git=kY;return true}/* Bager: govde doner, yavasca yurunur */if(GP.donus){P.yon+=dt*15;P.hiz=Math.min(P.hiz,2.4);return true}if(sq>.3&&sav){const a=D.nisan(bakY(),9,1.3);P.hiz=Math.min(P.hiz,1.25);P.yon+=acf(a-P.yon)*Math.min(1,dt*10);return true}return false},
  // kosu kavgada nefes yer
  kos(dt){if(D.kavga&&P.hiz>3.4){ne=Math.max(0,ne-dt*.055*(1-.08*ILR.usta('day')));bek=Math.max(bek,.12)}},
  gun(dt,kavga){D.kavga=kavga;if(kT>=0&&(kT+=dt)>KS){kT=-1;P.hiz=Math.min(P.hiz,2)}kB-=dt;yor-=dt;if(sav){savT+=dt;if(!GP.gopalVar()||P.bin||P.yuzer||P.otur||P.bay||!oyun())sav=false}sq+=((sav?1:0)-sq)*Math.min(1,dt*(sav?16:9));D.kos(dt);
   if((bek-=dt)<0)ne=Math.min(1,ne+dt*(sav?.16:.34)*(1+.08*ILR.usta('day')));
   const g=oyun()&&(kavga||ne<.98&&sav);if(kavga)kvT=1.2;else kvT-=dt;const a=g||kvT>0&&oyun();if(el.hidden===a)el.hidden=!a;if(a){cu.style.transform=`scaleX(${ne.toFixed(3)})`;const z=ne<.2||yor>0;if(el.az!==z){el.az=z;el.className=z?'az':''}}
   const i=a&&kavga&&ipN<3&&GP.elde&&!(window.GEC&&GEC.dokun)&&innerWidth>620&&!D.ders;if(ip.hidden===i)ip.hidden=!i;if(dk){const v=!!(window.GEC&&GEC.dokun)&&(kavga||GP.elde)&&!P.bin&&oyun();if(dk.hidden===v){dk.hidden=!v;if(!v){dk.classList.remove('b');sav=false}}}},
  sifirla(){ne=1;sav=false;kT=-1;yv=0}};
 // tuslar: Q ya da farenin sag dugmesi savunur, X kacar; savunurken yone basmak da kacirir
 const yonu=()=>{const cb=window.GEC&&GEC.cub;let x=(tus.KeyD||tus.ArrowRight?1:0)-(tus.KeyA||tus.ArrowLeft?1:0),z=(tus.KeyW||tus.ArrowUp?1:0)-(tus.KeyS||tus.ArrowDown?1:0);if(cb){x=cb.x;z=cb.y}return x||z?bakY()+Math.atan2(-x,z):null};
 const YT={KeyD:[1,0],ArrowRight:[1,0],KeyA:[-1,0],ArrowLeft:[-1,0],KeyS:[0,-1],ArrowDown:[0,-1]};
 addEventListener('keydown',e=>{if(!oyun()||e.repeat)return;if(e.code==='KeyQ')D.savK(true);else if(e.code==='KeyX')D.kacis(yonu()??bakY()+Math.PI);else if(sav&&YT[e.code])D.kacis(bakY()+Math.atan2(-YT[e.code][0],YT[e.code][1]))});
 addEventListener('keyup',e=>{if(e.code==='KeyQ')D.savK(false)});addEventListener('blur',()=>D.savK(false));
 addEventListener('mouseup',e=>{if(e.button===2)D.savK(false)});$('c').addEventListener('contextmenu',e=>e.preventDefault());
 // telefon: tek dugme; basili tut savun, kaydir kac
 const dk=document.createElement('button');dk.type='button';dk.id='dkB';dk.tabIndex=-1;dk.hidden=true;dk.setAttribute('aria-label','Xwe biparêze');dk.innerHTML='<svg viewBox="0 0 24 24"><path d="M12 3 5 5.500v5.500c0 4.600 2.900 7.900 7 10 4.100-2.100 7-5.400 7-10V5.500z"/></svg>';$('hud').append(dk);let bx=0,by=0,bs=false;
 dk.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{dk.setPointerCapture(e.pointerId)}catch{}bx=e.clientX;by=e.clientY;bs=true;dk.classList.add('b');D.savK(true)});
 dk.addEventListener('pointermove',e=>{if(!bs)return;const x=e.clientX-bx,y=e.clientY-by;if(Math.hypot(x,y)>34){bs=false;dk.classList.remove('b');D.savK(false);D.kacis(bakY()+Math.atan2(-x,-y))}});
 for(const o of ['pointerup','pointercancel'])dk.addEventListener(o,()=>{bs=false;dk.classList.remove('b');D.savK(false)});
 return D};
