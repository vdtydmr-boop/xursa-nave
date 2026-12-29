// Baslangic ogreticisi, yalniz telefonda ve bir kez: Imo'ya bak, televizyonun onune yuru, ona bak, iki parmakla kapiya git.
// Sonra ilk kez gerekince el tusu ve kosma ogretilir (fer.js dersleri). Ilk kavgada (alabalik tesisinin kopekleri) vurma, kalkan, yana sicrama: kavgaOgretKur.
// Bitler: 32 giris, 64 el tusu, 128 kosma, 256 vurma, 512 kalkan, 1024 sicrama
const $=i=>document.getElementById(i);
export const ogretKur=({P,cam,V3,AV,kisi,soyle,FRB,ses,durum,hiz})=>{
 const dok=()=>!!(window.GEC&&GEC.dokun),TV=[6.95,-.74,.8],KP=[7.2,.8,1.3],W=(u,v,h)=>{const q=AV.W(u,v);return [q[0],AV.Y0+h,q[1]]},
  imo=()=>{const n=kisi('imo');return [n.x,n.y+1.55,n.z]},uz=(u,v)=>{const q=AV.yerel(P.x,P.z);return Math.hypot(q[0]-u,q[1]-v)};
 const st=document.createElement('style');st.textContent=`#ogr{position:absolute;left:0;right:0;bottom:calc(max(16px,env(safe-area-inset-bottom)) + 4px);margin-inline:auto;box-sizing:border-box;width:max-content;max-width:min(400px,calc(100vw - 350px));padding:11px 16px 9px;border-radius:16px;background:#17120be8;box-shadow:inset 0 0 0 1.5px var(--altin),0 8px 26px #0008;color:#fff3dc;text-shadow:none;text-align:center;pointer-events:none}#ogr[hidden]{display:none}#ogr b{display:block;font-weight:600;font-size:18px;line-height:1.25}#ogr p{margin:3px 0 0;font-size:15px;line-height:1.3;color:#fff3dccc}#ogr button{margin-top:4px;min-height:36px;padding:0 14px;border:0;background:none;color:var(--altin);font:600 14px/1 system-ui,sans-serif;pointer-events:auto}#ogr.ok{background:#2c4a22f0}#ogr.ok button{visibility:hidden}
@media(orientation:portrait){#ogr{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 190px);max-width:calc(100vw - 32px)}}
.ogP{position:absolute;width:64px;height:64px;margin:-14px 0 0 -26px;pointer-events:none;filter:drop-shadow(0 3px 8px #000a);transition:opacity .25s}.ogP[hidden]{display:none}.ogP svg{width:100%;height:100%;fill:#fff7e6;stroke:#20180a;stroke-width:1.2;stroke-linejoin:round}.ogP:before{content:"";position:absolute;left:4px;top:-8px;width:44px;height:44px;border-radius:50%;background:#e0b87866;box-shadow:inset 0 0 0 2px #e0b878}
#ogR{left:73%;top:52%;animation:ogR 1.9s ease-in-out infinite}#ogL{left:92px;top:calc(100% - 92px);animation:ogL 1.9s ease-in-out infinite}@keyframes ogR{0%,12%{transform:translateX(calc(var(--yn,1)*-58px))}70%,100%{transform:translateX(calc(var(--yn,1)*58px))}}@keyframes ogL{0%,12%{transform:none}55%,100%{transform:translateY(-46px)}}
.ogr #erk,.ogr #dkD,.ogr #dkC,.ogr #dkT,.ogr #shD,.ogr #pra,.ogr #hvB,.ogr #fcp,.ogr #drs{visibility:hidden}`;document.head.append(st);
 const h=$('hud'),k=document.createElement('div'),el='<svg viewBox="0 0 24 24"><path d="M8 12V3.500a1.700 1.700 0 0 1 3.400 0V9.500l5.600 1.200c1.400.300 2.200 1.300 2 2.700l-.700 4.600c-.300 2.200-1.600 3.500-3.800 3.500h-3c-1.400 0-2.400-.500-3.200-1.600l-3.800-5c-1-1.400.700-3 2-2z"/></svg>',par=i=>{const p=document.createElement('div');p.id=i;p.className='ogP';p.hidden=true;p.innerHTML=el;h.append(p);return p},L=par('ogL'),R=par('ogR');
 k.id='ogr';k.hidden=true;k.setAttribute('role','status');k.innerHTML='<b></b><p></p><button type="button">Derbas bike</button>';h.append(k);const [bs,ac_,gc]=k.children;
 const yn=new V3(),hd=new V3(),aci=q=>{cam.getWorldDirection(yn);hd.set(q[0]-cam.position.x,q[1]-cam.position.y,q[2]-cam.position.z).normalize();return Math.acos(Math.min(1,yn.dot(hd)))*57.3},yat=q=>{cam.getWorldDirection(yn);const a=Math.atan2(yn.x,yn.z)-Math.atan2(q[0]-cam.position.x,q[2]-cam.position.z);return Math.abs(Math.atan2(Math.sin(a),Math.cos(a)))*57.3},yan=q=>{cam.getWorldDirection(yn);return yn.x*(q[2]-cam.position.z)-yn.z*(q[0]-cam.position.x)>=0?1:-1};
 // s Imo'nun sozu, y ne yapilacak, a nasil, p hangi parmak, h isaret yeri, ol bitti mi
 const AD=[
  {s:'Li min binêre, kurê min!',y:'Li Imo binêre',a:'Tiliya xwe li aliyê rastê bikişîne',p:'r',h:imo,ol:()=>aci(imo())<9},
  {s:'Ka here ber televîzyonê, çi heye?',y:'Here ber televîzyonê',a:'Tiliya xwe li aliyê çepê deyne û bikişîne',p:'l',h:()=>W(...TV),ol:()=>uz(TV[0],TV[1])<2.2},
  {y:'Li televîzyonê binêre',a:'Bi tiliya rastê',p:'r',h:()=>W(...TV),/* yakindan bakinca televizyon asagida kalir: yana dogru bakmasi yeter */ol:()=>yat(W(...TV))<15},
  {s:'Bes e, bes e! Derkeve derve.',y:'Here ber derî',a:'Bi çepê bimeşe, bi rastê binêre: herdu bi hev re',p:'lr',h:()=>W(...KP),ol:()=>uz(KP[0],KP[1])<1.3}];
 let i=-1,t=0,tt=0,ok=0,son=null,dd=0;
 const yaz=()=>{const q=AD[i];bs.textContent=q.y;ac_.textContent=q.a;k.classList.remove('ok');L.hidden=!q.p.includes('l');R.hidden=!q.p.includes('r');t=tt=ok=0;if(q.s){const n=kisi('imo');n.el=2.5;soyle(n,q.s,4,.2)}},
  kapa=(soz,yaz=true)=>{if(i<0)return;i=-1;k.hidden=L.hidden=R.hidden=true;h.classList.remove('ogr');const f=son;son=null;if(yaz)FRB.dersBit(32);if(soz&&f)f()};
 gc.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();kapa(true)});
 // parmak ekrandayken yol gosteren el solar
 for(const [o,a] of [['pointerdown',1],['pointerup',0],['pointercancel',0]])addEventListener(o,()=>{if(i<0)return;L.style.opacity=R.style.opacity=a?.15:1},{passive:true,capture:true});
 // ---------------- gerektikce: el tusu ve kosma
 const elV=()=>{const e=$('dkE');return !!e&&e.classList.contains('v')&&getComputedStyle(e).display!=='none'};
 FRB.dersKoy({b:64,v:()=>dok()&&durum().ilk===1&&i<0&&elV(),t:()=>`<svg viewBox="0 0 24 24">${$('dkE').querySelector('svg').innerHTML}</svg>`,y:()=>'Li destê zer bixe',a:()=>'Dema ev dest derkeve, li wir karek heye'});
 FRB.dersKoy({b:128,v:()=>dok()&&durum().ilk===1&&durum().fisD===3&&i<0&&!P.bin&&!P.ic,t:()=>'»',y:()=>'Bireve!',a:()=>'Tiliya çepê hê dûrtir bikişîne'});
 addEventListener('keydown',e=>{if(e.code==='KeyE'&&dok()&&!e.repeat&&i<0&&elV()&&!FRB.dersVar(64)&&durum().ilk===1)FRB.dersBit(64)});
 return {/* uyanma sahnesi bitince; baslarsa true, bitince f cagrilir */ac(f){if(!dok()||FRB.dersVar(32))return false;kapa(false,false);son=f;i=0;k.hidden=false;h.classList.add('ogr');yaz();return true},
  /* ogretici surerken isaret onun gosterdigi yerdedir */get hedef(){return i<0?null:AD[i].h()},get adim(){return i},
  gun(dt){if(i<0){if(!FRB.dersVar(128)&&(dd+=dt)>.3){dd=0;if(dok()&&durum().ilk===1&&hiz()>3.4)FRB.dersBit(128)}return}
   const d=durum();/* hikaye baska yere atlarsa sessizce kapanir */if(d.ilk!==1||d.fisD)return kapa(false,false);
   const u=AV.yerel(P.x,P.z);if(u[0]>7.6||u[1]>2.3)return kapa(true);
   const q=AD[i];t+=dt;R.style.setProperty('--yn',yan(q.h()));
   if(ok){if((ok-=dt)<=0){if(++i>=AD.length){i=AD.length-1;return kapa(true)}yaz()}return}
   tt=t>.9&&q.ol()?tt+dt:0;if(tt>.35||t>40){ok=.8;k.classList.add('ok');bs.textContent='Aferin!';ac_.textContent=q.y+' ✓';const s=ses();s&&s.tamam&&s.tamam()}}}};

// Ilk kavga: dusman yaklasinca dunya agirlasir, basilacak tus halkayla gosterilir, oyuncu yapinca oyun akar ve sonraki ders gelir
export const kavgaOgretKur=({P,FRB,DVS,GP,ses,tek})=>{
 const dok=()=>!!(window.GEC&&GEC.dokun),h=$('hud');
 const st=document.createElement('style');st.textContent=`#kvO{position:absolute;left:0;right:0;bottom:calc(var(--ke) + 66px);margin-inline:auto;box-sizing:border-box;width:max-content;max-width:min(440px,calc(100vw - 32px));padding:11px 20px 12px;border-radius:16px;background:#17120bee;box-shadow:inset 0 0 0 1.5px var(--altin),0 8px 26px #0008;color:#fff3dc;text-align:center;text-shadow:none;pointer-events:none}#kvO[hidden],#kvH[hidden]{display:none}#kvO b{display:block;font-weight:700;font-size:21px;line-height:1.2}#kvO p{margin:4px 0 0;font-size:16px;line-height:1.35;color:#fff3dcdd}#kvO kbd{display:inline-block;min-width:22px;padding:2px 8px;margin:0 2px;border-radius:7px;background:var(--altin);color:#1b1710;font:700 14px/1.4 "Segoe UI",system-ui,sans-serif}#kvO.ok{background:#2c4a22f0}
.dokun #kvO{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 4px)}@media(orientation:landscape){.dokun #kvO{left:158px;right:250px;max-width:calc(100vw - 416px)}}@media(orientation:portrait){.dokun #kvO{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 200px)}}
#kvH{position:absolute;border-radius:50%;box-shadow:0 0 0 4px #ffd27a,0 0 26px 8px #ffd27a99;pointer-events:none;animation:kvH .8s ease-in-out infinite}#kvH i{position:absolute;left:50%;top:50%;width:18px;height:18px;margin:-9px;border-radius:50%;background:#fff3dc;opacity:0}#kvH.k i{opacity:1;animation:kvK 1.1s ease-in infinite}@keyframes kvH{50%{transform:scale(1.13)}}@keyframes kvK{0%{transform:none}70%,100%{transform:translateX(-84px)}}.kvd #uyari,.kvd .gorB,.kvd #drs,.kvd #gpI{visibility:hidden}`;document.head.append(st);
 const k=document.createElement('div'),H=document.createElement('div');k.id='kvO';H.id='kvH';k.hidden=H.hidden=true;k.setAttribute('role','status');k.innerHTML='<b></b><p></p>';H.innerHTML='<i></i>';h.append(H,k);const [bs,ac]=k.children;
 const AD=[
  {b:256,e:'gpV',y:'Lê bixe!',a:()=>dok()?'Li nîşana gopal bixe':'<kbd>Mişka çepê</kbd> yan <kbd>G</kbd>',ol:()=>!!GP.v},
  {b:512,e:'dkB',y:'Xwe biparêze!',a:()=>(dok()?'Mertal bigire û bernede':'<kbd>Mişka rastê</kbd> yan <kbd>'+(window.HARF&&HARF('KeyQ')||'Q')+'</kbd> bigire')+'. Xeta şîn bêhna te ye',ol:()=>DVS.savun},
  /* Bager: kopek kavgasinin ikinci dalgasinda ogretilir (fer.js bit 1). sn: ne kadar beklenir */{b:1,e:'gpV',s:1,sn:26,v:()=>FRB.sev('bager')>0,y:'Li dora xwe bizivire: Bager!',a:()=>dok()?'Li nîşana gopal bigire, tiliya xwe ber bi çepê ve bikişîne û berde':'Pêl <kbd>'+(window.HARF&&HARF('KeyR')||'R')+'</kbd> bike: tu bi carekê li hemûyan dixî',ol:()=>FRB.dersVar(1)},
  {b:1024,e:'dkB',s:1,y:'Xwe bide alî!',a:()=>dok()?'Tiliya xwe ji mertal ber bi aliyekî ve bikişîne':'Pêl <kbd>X</kbd> bike',ol:()=>DVS.kac}];
 let q=null,t=0,ok=0,bek=.5;
 const yakin=()=>{let m=99;for(const f of DVS.dus)for(const d of f())m=Math.min(m,Math.hypot(d.x-P.x,d.z-P.z));return m},
  uygun=()=>DVS.kavga&&!P.bin&&!P.bay&&!P.yuzer&&!P.otur&&GP.gopalVar()&&!GP.mesgul,
  kapa=()=>{q=null;k.hidden=H.hidden=true;DVS.agir=1;DVS.ders=false;h.classList.remove('kvd')},
  halka=()=>{const e=$(q.e),g=dok()&&e&&!e.hidden&&!ok;if(H.hidden===!!g)H.hidden=!g;if(!g)return;const r=e.getBoundingClientRect(),o=h.getBoundingClientRect();H.style.cssText=`left:${r.left-o.left}px;top:${r.top-o.top}px;width:${r.width}px;height:${r.height}px`;H.className=q.s?'k':''};
 return {get acik(){return q?q.b:0},gun(dt0){const dt=dt0/(DVS.agir||1);if(q){
    if(!ok&&!uygun())return kapa();halka();t+=dt;
    if(ok){if((ok-=dt)<=0){kapa();bek=1.1}return}
    if(t>.25&&q.ol()||t>(q.sn||9)){FRB.dersBit(q.b);ok=.7;DVS.agir=1;k.classList.add('ok');bs.textContent='Aferin!';ac.textContent='';H.hidden=true;const s=ses();s&&s.tamam&&s.tamam()}return}
   if((bek-=dt)>0)return;bek=.12;if(!uygun())return;const n=AD.find(a=>!FRB.dersVar(a.b)&&(!a.v||a.v()));if(!n||yakin()>(n.b===256?4.2:n.b===1?3.2:5.5)||n.ol())return;
   q=n;t=ok=0;bs.textContent=n.y;ac.innerHTML=n.a();k.classList.remove('ok');k.hidden=false;h.classList.add('kvd');DVS.ders=true;/* baskalariyla birlikteyken zaman agirlasmaz */DVS.agir=tek()?.16:1;halka()}}};
