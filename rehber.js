// Hikaye bitince: kisa bir 'Deste te xwes be' yazisi (oyun durmaz), sonra kucuk bir rehber. Harita nasil acilir, is nasil secilir,
// yol nasil izlenir, menu nerede. Ilk gece de uyumak ogretilir. Kart oyuncuyu durdurmaz; Derbas bike ile gecilir
// Bitler (fer.js): 8192 rehber bitti, 16384 uyku ogrenildi
import {IK} from './uyku.js';
const $=i=>document.getElementById(i),RB=8192,UB=16384;
export const rehberKur=({FRB,NXS,UYK,KYL,ses,serbest,uygun,evde,isaret})=>{
 const dok=()=>!!(window.GEC&&GEC.dokun),hf=(k,y)=>window.HARF&&HARF(k)||y,h=$('hud');
 const st=document.createElement('style');st.textContent=`#sonY{position:absolute;left:0;right:0;top:26%;text-align:center;font:400 clamp(34px,6vw,64px)/1.1 var(--bas);color:#ffe9c4;text-shadow:0 2px 14px #000c,0 0 2px #000;pointer-events:none;opacity:0;transition:opacity .9s}#sonY.v{opacity:1}#sonY small{display:block;margin-top:8px;font:500 clamp(16px,2vw,21px)/1.35 "Segoe UI",system-ui,sans-serif;color:#fff3dc}
#rhb{position:absolute;left:0;right:0;bottom:calc(var(--ke) + 66px);margin-inline:auto;box-sizing:border-box;width:max-content;max-width:min(460px,calc(100vw - 32px));padding:12px 18px 8px;border-radius:16px;background:#17120bee;box-shadow:inset 0 0 0 1.5px var(--altin),0 8px 26px #0008;color:#fff3dc;text-align:center;text-shadow:none;pointer-events:none}#rhb[hidden],#rhH[hidden]{display:none}#rhb b{display:flex;align-items:center;justify-content:center;gap:9px;font-weight:700;font-size:20px;line-height:1.25}#rhb svg{flex:none;width:24px;height:24px;fill:none;stroke:var(--altin);stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}#rhb p{margin:4px 0 0;font-size:16px;line-height:1.4;color:#fff3dcdd}#rhb kbd{display:inline-block;min-width:20px;padding:1px 7px;margin:0 2px;border-radius:7px;background:var(--altin);color:#1b1710;font:700 14px/1.4 "Segoe UI",system-ui,sans-serif}#rhb button{min-height:38px;padding:0 14px;border:0;background:none;box-shadow:none;color:var(--altin);font:600 14px/1 system-ui,sans-serif;pointer-events:auto}#rhb.ok{background:#2c4a22f0}#rhb.ok button{visibility:hidden}
#rhb.n{position:fixed;z-index:9;bottom:max(14px,env(safe-area-inset-bottom))}.rhb #drs,.rhb .gorB,.rhb #fcp{visibility:hidden}
.dokun #rhb{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 4px)}@media(orientation:landscape){.dokun #rhb{left:158px;right:190px;max-width:calc(100vw - 356px)}}@media(orientation:portrait){.dokun #rhb{bottom:calc(max(16px,env(safe-area-inset-bottom)) + 200px)}}
#rhH{position:absolute;border-radius:50%;box-shadow:0 0 0 4px #ffd27a,0 0 26px 8px #ffd27a99;pointer-events:none;animation:kvH .9s ease-in-out infinite}`;document.head.append(st);
 const Y=document.createElement('div');Y.id='sonY';Y.setAttribute('role','status');Y.innerHTML='Destê te xweş be!<small>Titûna me li ser mağê ye, nan û mekerne li malê ne.</small>';h.append(Y);
 const k=document.createElement('div'),H=document.createElement('div');k.id='rhb';H.id='rhH';k.hidden=H.hidden=true;k.setAttribute('role','status');k.innerHTML='<b></b><p></p><button type="button">Derbas bike</button>';h.append(H,k);const [bs,ac,gc]=k.children;
 const sv=i=>`<svg viewBox="0 0 24 24" aria-hidden="true">${IK[i]}</svg>`,kb=y=>`<kbd>${y}</kbd>`,OKR='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19c0-8 14-6 14-14M15 8l4-4 2 5M3 19h4"/></svg>',MN='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
 // y baslik, a aciklama, e isaretlenecek oge, ol bitti mi, s en cok kac saniye, n kart haritanin ustunde
 const AD=[
  {y:()=>sv('harita')+'Kar li ser nexşeyê ne',a:()=>dok()?'Li nexşeya biçûk bixe':`Pêl ${kb('M')} bike û nexşeyê veke`,e:'hrt',ol:()=>NXS.acik,s:60},
  {n:1,y:()=>'Karekî hilbijêre',a:()=>`Lîste: kar û cih. Li yekî ${dok()?'bixe':'bitikîne'}, paşê li «Here wir». Li nexşeyê jî tu dikarî nîşanê deynî`,ol:()=>!NXS.acik,s:120},
  {y:()=>OKR+'Li pey xêzê here',a:()=>(NXS.sec||NXS.nisan?'Xêza li erdê û nîşan rê nîşan didin':'Dema tu karekî hilbijêrî, xêzek rê nîşan dide')+(dok()?'':`. ${kb('H')}: zû biçe wir`),s:9},
  {y:()=>MN+'Tiştek winda bû?',a:()=>dok()?'Bişkoka menuyê: deng, bişkok, karakter û alîkarî':`${kb('Esc')}: deng, bişkok, karakter û alîkarî`,s:8},
  {y:()=>sv('ay')+'Cil û nivîn li malê ne',a:()=>'Odeya biçûk: cil û nivîn. Tu dikarî li odeya mezin an li ser banî jî razêyî',s:9}];
 const UY={u:1,y:()=>sv('ay')+(evde()?'Li vir tu dikarî razêyî':'Bû şev: here malê û razê'),a:()=>`${evde()?'Here ber nivînekê':'Nivîn: odeya biçûk, odeya mezin û ser banî'}. Dema ${sv('ay').replace('<svg','<svg style="width:17px;height:17px;vertical-align:-3px"')} zer bibe, ${dok()?'li destê zer bixe':'pêl '+kb('E')+' bike'}`,s:45};
 let i=-1,q=null,t=0,ok=0,bek=0,son=-1,ub=12,us=0,evE=null;
 const kapa=()=>{q=null;k.hidden=H.hidden=true;h.classList.remove('rhb')},yaz=()=>{bs.innerHTML=q.y();ac.innerHTML=q.a()},
  ac_=a=>{q=a;t=ok=0;k.classList.remove('ok');k.classList.toggle('n',!!a.n);(a.n?document.body:h).append(k);yaz();k.hidden=false;h.classList.add('rhb')},
  bitir=()=>{i=-1;kapa();FRB.dersBit(RB)},ileri=()=>{if(++i>=AD.length)return bitir();/* harita secmeden kapandiysa ya da hic acilmadiysa liste adimi atlanir */if(AD[i].n&&!NXS.acik)i++;ac_(AD[i])},
  halka=()=>{const e=q&&q.e&&!ok&&$(q.e);if(H.hidden===!!e)H.hidden=!e;if(!e)return;const r=e.getBoundingClientRect(),o=h.getBoundingClientRect(),s=Math.min(r.width,r.height);H.style.cssText=`left:${r.left-o.left+(r.width-s)/2}px;top:${r.top-o.top+(r.height-s)/2}px;width:${s}px;height:${s}px`};
 gc.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(!q||ok)return;if(q.u){FRB.dersBit(UB);kapa()}else bitir()});
 const S={get acik(){return !!q||i>=0||bek>0},basla(){if(!FRB.dersVar(RB))bek=5.5},
  // son gorev bitti: yazi cikar ve kendiliginden kaybolur
  bitti(){Y.classList.add('v');const s=ses();s&&s.tamam&&s.tamam();setTimeout(()=>Y.classList.remove('v'),5200);S.basla()},
  gun(dt){if(!serbest()){if(q)kapa(),i=-1;return}
   if(q){const n=q.n&&NXS.acik;if(!uygun()&&!NXS.acik){if(!k.hidden)k.hidden=H.hidden=true;return}/* harita acikken yalniz harita karti */const g=q.n?n:!NXS.acik||ok>0;if(k.hidden===g)k.hidden=!g;halka();t+=dt;
    if(ok){if((ok-=dt)<=0){if(q.u)kapa();else ileri()}return}
    if(q.u){const e=evde();if(e!==evE){evE=e;yaz()}if(UYK.son>son){FRB.dersBit(UB);ok=1.4;k.classList.add('ok');bs.textContent='Şev baş!';ac.textContent='';return}if(t>q.s){kapa();ub=150;if(++us>2)FRB.dersBit(UB)}return}
    if(q.ol&&q.ol()){const s=ses();s&&s.tamam&&s.tamam();if(q.n||AD[i+1]&&AD[i+1].n)return ileri();ok=.8}else if(t>q.s)ileri();return}
   if(bek>0){if(uygun()&&(bek-=dt)<=0){i=-1;ileri()}return}
   // ilk gece ya da evde ilk kez: uyumak
   if((ub-=dt)>0||!uygun())return;ub=2;if(FRB.dersVar(RB)&&!FRB.dersVar(UB)&&(UYK.gece()||evde())){son=Date.now();evE=evde();ac_(UY)}}};
 return S};
