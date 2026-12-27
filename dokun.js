// dokunmatik: sol yarida gezinen kol (yurume), sag yarida bakis, sagda dugmeler
const G=window.GEC,$=i=>document.getElementById(i);G.cub=null;
const ac=()=>{if(G.dokun)return;G.dokun=true;document.body.classList.add('dokun');
 const st=document.createElement('style');st.textContent=`
#dkA{position:absolute;inset:0;pointer-events:auto;touch-action:none}#dkA,#dkD,#dkK,#hud{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
#dkK{position:absolute;width:124px;height:124px;margin:-62px;border-radius:50%;background:#17140f55;border:2px solid #fffaf066;pointer-events:none;opacity:.55;transition:opacity .2s}#dkK.b{opacity:1}#dkK i{position:absolute;left:50%;top:50%;width:54px;height:54px;margin:-27px;border-radius:50%;background:#e0b878d9;box-shadow:0 2px 8px #0007}
#dkD{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:max(16px,env(safe-area-inset-bottom));display:grid;grid-template-columns:58px 72px;gap:12px;align-items:end;justify-items:center;pointer-events:none}
#dkD button,#dkP{pointer-events:auto;touch-action:none;display:grid;place-items:center;width:58px;height:58px;min-height:0;padding:0;border:2px solid #fffaf059;border-radius:50%;background:#17140f99;color:#fffaf0;box-shadow:none}#dkD button:active,#dkP:active{background:#e0b878;color:#20180a}
#dkD #dkE{width:72px;height:72px;background:#e0b878;color:#20180a;border-color:#20180a66}#dkD #dkE:not(.v){opacity:.35}#dkD svg,#dkP svg{width:28px;height:28px;fill:none;stroke:currentColor;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round}
.dokun #hrt{top:max(12px,env(safe-area-inset-top));bottom:auto;right:max(14px,env(safe-area-inset-right));--b:112px}.dokun #hrtY{bottom:auto;top:calc(100% + 11px);font-size:15px}#dkP{position:absolute;top:max(12px,env(safe-area-inset-top));right:calc(max(14px,env(safe-area-inset-right)) + 128px);width:46px!important;height:46px!important}
.dokun #erk{max-width:min(340px,calc(100vw - 216px));font-size:15px;padding:8px 14px 9px}.dokun #el{pointer-events:auto;font-size:15px;bottom:20px;max-width:calc(100vw - 370px)}.dokun #el b,.dokun #yol b{display:none}.dokun #el{padding-left:18px}.dokun #yol{bottom:84px}
@media(orientation:portrait){.dokun #el,.dokun #yol{bottom:188px;max-width:calc(100vw - 32px)}.dokun #yol{bottom:246px}}`;document.head.append(st);
 const h=$('hud'),A=document.createElement('div'),K=document.createElement('div'),D=document.createElement('div');A.id='dkA';K.id='dkK';D.id='dkD';K.innerHTML='<i></i>';h.prepend(A,K);const topuz=K.firstChild;
 const ev=()=>{K.classList.remove('b');K.style.left='92px';K.style.top='calc(100% - 92px)';topuz.style.transform='';G.cub=null};ev();
 let kol=null,bk=null;
 A.addEventListener('pointerdown',e=>{e.preventDefault();try{A.setPointerCapture(e.pointerId)}catch{}if(kol===null&&e.clientX<innerWidth*.45){const x=Math.max(66,e.clientX),y=Math.min(innerHeight-66,e.clientY);kol={id:e.pointerId,x,y};K.classList.add('b');K.style.left=x+'px';K.style.top=y+'px'}else if(!bk)bk={id:e.pointerId,x:e.clientX,y:e.clientY}});
 A.addEventListener('pointermove',e=>{if(kol&&e.pointerId===kol.id){let x=e.clientX-kol.x,y=e.clientY-kol.y;const l=Math.hypot(x,y),m=50;if(l>m){x*=m/l;y*=m/l}topuz.style.transform=`translate(${x}px,${y}px)`;G.cub=l<9?null:{x:x/m,y:-y/m,kos:l>64}}else if(bk&&e.pointerId===bk.id){OYUN.cevir((e.clientX-bk.x)*2.3,(e.clientY-bk.y)*2);bk.x=e.clientX;bk.y=e.clientY}});
 const bit=e=>{if(kol&&e.pointerId===kol.id){kol=null;ev()}if(bk&&e.pointerId===bk.id)bk=null};for(const t of ['pointerup','pointercancel','lostpointercapture'])A.addEventListener(t,bit);
 const tk=(t,k,c)=>dispatchEvent(new KeyboardEvent(t,{key:k,code:c,bubbles:true,cancelable:true}));
 const dg=(id,ad,k,c,yol)=>{const b=document.createElement('button');b.id=id;b.tabIndex=-1;b.setAttribute('aria-label',ad);b.innerHTML=`<svg viewBox="0 0 24 24">${yol}</svg>`;b.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();try{b.setPointerCapture(e.pointerId)}catch{}tk('keydown',k,c)});for(const t of ['pointerup','pointercancel'])b.addEventListener(t,()=>tk('keyup',k,c));return b};
 const E=dg('dkE','Bike','e','KeyE','<path d="M8 12V5.5a1.5 1.5 0 0 1 3 0V11m0-1V4.5a1.5 1.5 0 0 1 3 0V11m0-4.5a1.5 1.5 0 0 1 3 0V14c0 4-2.5 7-6 7-3 0-4.5-1.5-6-4l-2-3.5a1.5 1.5 0 0 1 2.5-1.5L8 14"/>');
 D.append(dg('dkF','Gazî kerî bike','f','KeyF','<path d="M7 11 4 3l5 5m6 0 5-5-3 8M7 11c0 5 1 10 5 10s5-5 5-10c-1-3-9-3-10 0M10 13v.01M14 13v.01"/>'),dg('dkV','Kamera','v','KeyV','<path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/>'),dg('dkS','Hilpekîn',' ','Space','<path d="M12 19V5M6 11l6-6 6 6"/>'),E);
 h.append(D,dg('dkP','Rawestan','p','KeyP','<path d="M9 5v14M15 5v14"/>'));
 const el=$('el'),gor=()=>E.classList.toggle('v',!el.hidden);new MutationObserver(gor).observe(el,{attributes:true,attributeFilter:['hidden']});gor();el.addEventListener('pointerdown',e=>{e.preventDefault();tk('keydown','e','KeyE');tk('keyup','e','KeyE')});
 new MutationObserver(()=>{if(h.hidden){kol=bk=null;ev()}}).observe(h,{attributes:true,attributeFilter:['hidden']});addEventListener('contextmenu',e=>e.preventDefault());
 const d=document.querySelector('.dok');if(d)d.textContent='Bi tiliya çepê bimeşe, bi ya rastê binêre.'};
if(matchMedia('(pointer:coarse)').matches)ac();else addEventListener('touchstart',ac,{once:true,passive:true});
