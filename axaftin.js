// Sesli konusma: ses oyuncudan oyuncuya dogrudan gider (WebRTC), hicbir sunucuda durmaz. Aktarma sunuculari (ag.js) yalniz iki oyuncuyu tanistirir;
// tanisma mesajlari sifrelidir, cunku o yol herkese aciktir ve icinde internet adresleri gecer. Her sayfa acilisinda kapali baslar: mikrofon yalniz oyuncu acinca acilir.
// Kip: 0 kapali, 1 konusuyor ve duyuyor, 2 yalniz duyuyor. Digerlerine yer bilgisiyle birlikte r alaninda (1 ya da 2) gider
const $=i=>document.getElementById(i),BUZ=[{urls:['stun:stun.l.google.com:19302','stun:stun.cloudflare.com:3478']}],IOS=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
const SES={echoCancellation:true,noiseSuppression:true,autoGainControl:true,channelCount:1},yz=new TextEncoder(),ok=new TextDecoder(),simdi=()=>performance.now(),bek=ms=>new Promise(r=>setTimeout(r,ms));
const b64=b=>{let s='';for(const v of new Uint8Array(b))s+=String.fromCharCode(v);return btoa(s)},a64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
export const sesVar=()=>!!(window.RTCPeerConnection&&window.crypto&&crypto.subtle&&navigator.mediaDevices&&navigator.mediaDevices.getUserMedia);
// yalniz yakindakiler duyulur: 8 m'ye kadar tam ses, DUY'da biter. Uzaktakine ses hic yollanmaz (YOL). Baglanti YAKIN'da kurulur ki gelince hazir olsun, IRAK'ta birakilir
const DUY=40,YOL=46,YAKIN=65,IRAK=85;export const uzSes=m=>m<8?1:Math.max(0,1-(m-8)/(DUY-8));
// karsidan gelen baglanti yazisi yabanci veridir: yalniz ses, sinirli boy
const sdpOk=s=>typeof s==='string'&&s.length<9000&&s.startsWith('v=0')&&/^m=audio /m.test(s)&&!/^m=(?!audio )/m.test(s),kisik=s=>s.replace(/^(a=fmtp:\d+ [^\r\n]*useinbandfec=1)/m,'$1;usedtx=1;maxaveragebitrate=24000');

// L: arkadaslar (arkadas.js), ag: ag.js, acik: oyun suruyor mu
export const axaftinKur=({L,ag,acik,P,uyari,ses,dokun})=>{
 let kip=0,iz=null,akis=null,isT=0,kapT=0,an=null,anD=null,ben_=0,sno=0,no=0,anahtar=null,acan=0,oz=0,FR=null;const K=new Map(),SUS=new Set(),HB=new Set(),kimlik=Math.random().toString(36).slice(2,10),hud=$('hud');
 // ---------------- dugmeler
 const mik='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/><path class="cz" d="M4 4l16 16"/></svg>';
 const st=document.createElement('style');st.textContent=`#axD,#axI{display:none}#axI{padding:4px 10px;border-radius:10px;background:#17140f8c;color:var(--soluk);font-size:14px}#axI b{display:inline-block;margin-right:7px;padding:1px 7px;border-radius:6px;background:var(--altin);color:var(--murekkep);font-size:13px}#axI.v{display:block}#axI.a{color:#c9efae}#axI.k{box-shadow:inset 0 0 0 1.5px #8fd16a}
.dokun #axI{display:none}.dokun #axD.v{position:absolute;display:grid;place-items:center;pointer-events:auto;top:calc(max(12px,env(safe-area-inset-top)) + 54px);right:calc(max(14px,env(safe-area-inset-right)) + 182px);width:46px;height:46px;min-height:0;padding:0;border:2px solid #fffaf059;border-radius:50%;background:#17140f99;color:#fffaf0;box-shadow:none}#axD svg,#sesK svg{fill:none;stroke:currentColor;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round}#axD svg{width:26px;height:26px}.dokun #axD.a{background:#2f6b2ee6;border-color:#a9e287}.dokun #axD.k{box-shadow:0 0 0 5px #8fd16a80}#axD.a .cz,#sesK[aria-pressed=true] .cz{display:none}#axD.y:after{content:"";position:absolute;right:-1px;top:-1px;width:12px;height:12px;border-radius:50%;background:#ff7a3d}.ogr #axD{visibility:hidden}
/* yatay telefonda is cubugu (zevi.js) mikrofonun altina girmesin */@media (max-height:480px){.dokun #trl,.dokun #mng{left:calc(50% - 40px);width:320px}}
.hvl.ax{box-shadow:0 0 0 2px #8fd16a}#axL{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}#axL:empty{display:none}#axL button{display:flex;align-items:center;gap:8px;min-height:44px;padding:0 14px 0 11px;font-size:15px}#axL svg{width:22px;height:22px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}#axL [aria-pressed=false] .cz,#axL [aria-pressed=true] .sv{display:none}#axL button[aria-pressed=true]{opacity:.6}`;document.head.append(st);
 const D=document.createElement('button');D.id='axD';D.type='button';D.tabIndex=-1;D.innerHTML=mik;hud.append(D);const I=document.createElement('div');I.id='axI';I.innerHTML='<b>L</b><span></span>';$('shb').append(I);
 const M=document.createElement('button');M.id='sesK';M.type='button';M.innerHTML=mik+'Axaftin';$('sesD').after(M);const LT=document.createElement('div');LT.id='axL';LT.setAttribute('role','group');LT.setAttribute('aria-label','Dengê hevalan');$('heval').after(LT);
 const uzk=a=>Math.hypot(a.x-P.x,a.z-P.z),yanda=()=>[...L.values()].some(a=>uzk(a)<DUY);/* mikrofonu yalniz yakindakine bagla */const ver=(k,a)=>{const z=iz&&a&&uzk(a)<YOL?iz:null;if(!k.gon||k.ve===z)return;k.ve=z;return k.gon.replaceTrack(z).catch(()=>{})};
 const yaz=()=>{const v=kip>0||L.size>0,y=['Bi deng biaxive','Mîkrofon vekirî','Mîkrofon girtî'][kip];for(const e of [D,I]){e.classList.toggle('v',v);e.classList.toggle('a',kip===1);if(kip!==1)e.classList.remove('k')}if(kip)D.classList.remove('y');I.lastChild.textContent=y;D.setAttribute('aria-label',y);D.setAttribute('aria-pressed',kip===1);M.setAttribute('aria-pressed',kip>0);
  // menude: kimin sesi gelsin, kimin gelmesin
  const s=kip?[...L].filter(([,a])=>a.r):[],o=s.map(([id,a])=>id+a.h.ad+SUS.has(id)).join();if(LT.o===o)return;LT.o=o;LT.replaceChildren(...s.map(([id,a])=>{const b=document.createElement('button');b.type='button';b.className='i';b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10z"/><path class="sv" d="M16.500 9a4 4 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/><path class="cz" d="M17 9.500l5 5M22 9.500l-5 5"/></svg>';b.append(a.h.ad);b.title='Deng bibire an veke';b.setAttribute('aria-pressed',SUS.has(id));b.onclick=()=>{SUS.has(id)?SUS.delete(id):SUS.add(id);const k=K.get(id);if(k)seviye(k,a);yaz()};return b}))};

 // ---------------- mikrofon. iPhone'da sayfanin ses turu mikrofonla degisir, kapaninca muzik icin geri alinir
 const tur=t=>{try{if(navigator.audioSession)navigator.audioSession.type=t}catch{}},mikKapa=()=>{clearTimeout(kapT);if(an){try{an.disconnect()}catch{}an=null}if(akis)for(const t of akis.getTracks()){t.onended=null;t.stop()}if(akis)tur('playback');akis=iz=null;for(const k of K.values())ver(k)};
 const mikAc=async()=>{clearTimeout(kapT);if(iz&&iz.readyState==='live'){iz.enabled=true;return true}const n=++isT;tur('play-and-record');let s;try{s=await navigator.mediaDevices.getUserMedia({audio:SES})}catch(e){tur('playback');uyari(e.name==='NotAllowedError'?'Destûra mîkrofonê tune: di mîhengên gerokê de veke':'Mîkrofon nehat dîtin');return false}
  if(n!==isT||!kip){s.getTracks().forEach(t=>t.stop());if(!akis)tur('playback');return false}akis=s;iz=s.getAudioTracks()[0];iz.onended=()=>{if(kip===1)kipKoy(2);mikKapa()};for(const k of K.values())ver(k,L.get(k.id));
  const S=ses();if(S){try{S.C.resume();an=S.C.createMediaStreamSource(s);anD=anD||S.C.createAnalyser();anD.fftSize=1024;an.connect(anD)}catch{an=null}}return true};
 const duyur=()=>ag.ek(kip?{r:kip===1&&iz?1:2}:{}),kipKoy=v=>{if(!kip&&v)oz++;kip=v;if(iz)iz.enabled=v===1;duyur();if(v&&FR)FR.dersBit(32768);if(v===2){/* susunca mikrofon az sonra tamamen birakilir: isigi soner, muzik eski guzelligine doner */clearTimeout(kapT);kapT=setTimeout(mikKapa,12000)}if(!v){isT++;for(const id of [...K.keys()])birak(id);mikKapa();const s=ses();s&&s.konus&&s.konus(false)}yaz()};
 const ac=async()=>{if(acan)return;acan=1;try{if(!anahtar){const c=await crypto.subtle.generateKey({name:'ECDH',namedCurve:'P-256'},false,['deriveKey']);anahtar={g:c.privateKey,a:b64(await crypto.subtle.exportKey('raw',c.publicKey))}}const ilk=!kip;kipKoy(1);if(!await mikAc()){if(kip===1)kipKoy(2)}else{duyur();if(ilk&&acik())uyari(L.size?'Mîkrofon vekirî ye: hevalên nêzîk te dibihîzin':'Mîkrofon vekirî ye, hîn kes li vir tune')}}catch{kipKoy(0)}acan=0},bas=()=>kip===1?kipKoy(2):ac();
 D.addEventListener('pointerdown',e=>e.stopPropagation());/* iPhone izin icin tam dokunus ister: click */D.addEventListener('click',v=>{v.stopPropagation();bas()});M.addEventListener('click',()=>kip?kipKoy(0):ac());
 addEventListener('keydown',e=>{if(e.code==='KeyL'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&acik()&&!/^(INPUT|TEXTAREA)$/.test(e.target.tagName||''))bas()});addEventListener('pagehide',()=>{if(kip)kipKoy(0)});

 // ---------------- tanisma: kucuk kimlikli taraf teklif eder, oteki once acik anahtarini yollar
 const ek_=(a,b)=>yz.encode(a+'>'+b),sir=async(k,a)=>{if(k.sir)return k.a===a;if(typeof a!=='string'||a.length!==88)return false;const p=await crypto.subtle.importKey('raw',a64(a),{name:'ECDH',namedCurve:'P-256'},false,[]);const s=await crypto.subtle.deriveKey({name:'ECDH',public:p},anahtar.g,{name:'AES-GCM',length:256},false,['encrypt','decrypt']);if(k.sir)return k.a===a;k.a=a;k.sir=s;return true};
 const yolla=async(k,m)=>{const v=crypto.getRandomValues(new Uint8Array(12)),x=await crypto.subtle.encrypt({name:'AES-GCM',iv:v,additionalData:ek_(ag.ben,k.id)},k.sir,yz.encode(JSON.stringify(m)));ag.isaret(k.id,{f:ag.ben,n:++no,a:anahtar.a,v:b64(v),x:b64(x)})};
 const pcKapa=k=>{k.s=0;k.bag=false;k.gon=k.rc=null;k.ve=null;if(k.pc){const p=k.pc;k.pc=null;p.onconnectionstatechange=p.ontrack=null;p.close()}if(k.el){k.el.srcObject=null;k.el=null}if(k.kay){try{k.kay.disconnect();k.kz.disconnect()}catch{}k.kay=null}},birak=id=>{const k=K.get(id);if(!k)return;pcKapa(k);K.delete(id);const a=L.get(id);if(a)a.et.classList.remove('ax')};
 const pcYap=k=>{pcKapa(k);k.t=simdi();const p=k.pc=new RTCPeerConnection({iceServers:BUZ});p.ontrack=e=>{k.iz=e.track;k.akis=new MediaStream([e.track]);k.rc=e.receiver;cal(k)};p.onconnectionstatechange=()=>{if(k.pc!==p)return;const s=p.connectionState;if(s==='connected'){k.bag=true;k.den=0;k.kop=0}else if(s==='failed'||s==='closed')tekrar(k);else if(s==='disconnected')k.kop=simdi()};return p};
 // adresler toplanana kadar kisa bekleme: tek mesajda hepsi gider
 const topla=p=>new Promise(r=>{const z=setTimeout(r,2500);p.onicecandidate=e=>{if(!e.candidate){clearTimeout(z);r()}else if(e.candidate.type==='srflx')setTimeout(r,200)};if(p.iceGatheringState==='complete'){clearTimeout(z);r()}});
 const tekrar=k=>{pcKapa(k);k.den++;k.bekle=simdi()+Math.min(30000,1500*k.den);if(k.den===3&&!HB.has(k.id)){HB.add(k.id);const a=L.get(k.id);if(a&&acik())uyari(`Girêdana deng bi ${a.h.ad} re çênebû`)}};
 const teklif=async k=>{const p=pcYap(k),s=k.s=++sno;try{k.gon=p.addTransceiver('audio',{direction:'sendrecv'}).sender;await ver(k,L.get(k.id));const t=topla(p);await p.setLocalDescription(await p.createOffer());await t;if(k.pc===p)await yolla(k,{t:'o',s,d:kisik(p.localDescription.sdp)})}catch{if(k.pc===p)tekrar(k)}};
 const cevap=async(k,m)=>{if(m.s<=(k.sn||0))return;k.sn=m.s;const p=pcYap(k);try{await p.setRemoteDescription({type:'offer',sdp:m.d});const c=p.getTransceivers()[0];c.direction='sendrecv';k.gon=c.sender;await ver(k,L.get(k.id));const t=topla(p);await p.setLocalDescription(await p.createAnswer());await t;if(k.pc===p)await yolla(k,{t:'a',s:m.s,d:kisik(p.localDescription.sdp)})}catch{if(k.pc===p)tekrar(k)}};
 // gelen isaret: yalniz gorunen ve sesi acik oyuncudan, sira numarasi buyuyerek, saniyede sinirli
 ag.isaretAl(async m=>{const a=L.get(m.f);if(!kip||!anahtar||!a||!Number.isInteger(m.n))return;let k=K.get(m.f);if(!k){if(!a.r||uzk(a)>IRAK)return;k=yeni(m.f)}const t=simdi();if(m.n<=k.n||t-k.gz<80&&k.n)return;k.gz=t;const n0=k.n;k.n=m.n;
  try{if(!await sir(k,m.a)){k.n=n0;return}if(typeof m.x!=='string'){/* oteki sesini kapatip yeniden acti: eski baglanti olu */if(k.o&&k.o!==m.o){k.den=0;k.bekle=0;pcKapa(k)}k.o=m.o;return}
   if(m.x.length>14000||typeof m.v!=='string'||m.v.length!==16)return;const q=JSON.parse(ok.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:a64(m.v),additionalData:ek_(m.f,ag.ben)},k.sir,a64(m.x))));if(!q||!Number.isInteger(q.s)||!sdpOk(q.d)||K.get(m.f)!==k)return;
   if(q.t==='o'&&ag.ben>k.id)await cevap(k,q);else if(q.t==='a'&&q.s===k.s&&k.pc&&k.pc.signalingState==='have-local-offer')await k.pc.setRemoteDescription({type:'answer',sdp:q.d})}catch{}});
 const yeni=id=>{const k={id,n:0,gz:0,t:0,hs:-1e9,hn:0,den:0,bekle:0,ses:0,kon:0,pc:null,sir:null};K.set(id,k);return k};

 // ---------------- calma. iPhone'da ses duzeyi yalniz ses motorundan kisilabilir; otekilerde <audio>, yanki giderme en iyi oyle calisir
 const cal=k=>{const e=k.el=new Audio();e.srcObject=k.akis;e.autoplay=true;e.setAttribute('playsinline','');e.muted=IOS;const p=e.play();if(p&&p.catch)p.catch(()=>addEventListener('click',()=>k.el===e&&e.play().catch(()=>{}),{once:true}));const a=L.get(k.id);if(a)seviye(k,a)};
 const seviye=(k,a)=>{const S=ses(),v=SUS.has(k.id)?0:uzSes(uzk(a))*(S&&S.der?S.der('heval'):1);k.duy=v>.03;if(!k.el)return;if(k.iz)k.iz.enabled=v>0;if(!IOS){if(Math.abs(k.el.volume-v)>.01)k.el.volume=v;return}
  if(!S)return;if(!k.kay)try{k.kay=S.C.createMediaStreamSource(k.akis);k.kz=S.C.createGain();k.kz.gain.value=v;k.kay.connect(k.kz).connect(S.C.destination)}catch{k.kay=null;k.el.muted=v===0;return}k.kz.gain.setTargetAtTime(v,S.C.currentTime,.12)};
 // konusuyor mu: gelen sesin duzeyi; susan taraf paket yollamaz, son olcum eskide kalir
 const duy=(k,t)=>{if(!k.rc||!k.duy)return false;let s;try{s=k.rc.getSynchronizationSources()[0]}catch{}if(s&&s.rtpTimestamp!==k.rt){k.rt=s.rtpTimestamp;if(s.audioLevel>.012)k.kon=t}return t-k.kon<450};
 const tm=new Uint8Array(1024),kendi=()=>{if(!an||kip!==1)return false;anD.getByteTimeDomainData(tm);let m=0;for(const v of tm)m=Math.max(m,Math.abs(v-128));return m>7};

 let soz=0,lsay=-1;yaz();
 const S_={get kip(){return kip},K,SUS,ac,bas,kipKoy,
  ders(F){FR=F;F.dersKoy({b:32768,v:()=>acik()&&!kip&&yanda(),t:()=>dokun()?mik.replace('<path class="cz" d="M4 4l16 16"/>',''):'L',y:()=>dokun()?'Li mîkrofonê bixe':'Pêl L bike',a:()=>'Bi hevalên nêzîk re bi deng biaxive'})},
  // saniyede dort kez, oyun menudeyken de
  gun(){const t=simdi();let kon=false,im=L.size*8+kip;for(const [id,a] of L){im=im*31+(a.r||0)|0;const k=K.get(id);
    // arkadas konusmaya hazir, biz degiliz: bir kez haber ver
    if(!kip&&a.r===1&&!a.axH&&uzk(a)<DUY){a.axH=1;D.classList.add('y');if(acik())uyari(dokun()?`${a.h.ad} bi deng diaxive · li mîkrofonê bixe`:`${a.h.ad} bi deng diaxive · L`)}
    const m=uzk(a);if(!kip||!a.r||m>(k?IRAK:YAKIN)){if(k)birak(id);continue}if(!anahtar)continue;const q=k||yeni(id);
    if(ag.ben>id){/* karsidan teklif gelene kadar anahtarini yolla */if(!q.pc&&t-q.hs>Math.min(12000,2000+q.hn*800)){q.hs=t;q.hn++;ag.isaret(id,{f:ag.ben,n:++no,a:anahtar.a,o:kimlik+oz})}if(q.pc&&!q.bag&&t-q.t>20000)tekrar(q)}
    else if(q.sir&&!q.pc&&t>q.bekle)teklif(q);else if(q.pc&&!q.bag&&t-q.t>15000)tekrar(q);
    if(q.bag&&q.kop&&q.pc.connectionState==='disconnected'&&t-q.kop>7000)tekrar(q);
    ver(q,a);seviye(q,a);const d=q.bag&&duy(q,t);if(d)kon=true;if(a.axK!==d){a.axK=d;a.et.classList.toggle('ax',!!d)}}
   for(const id of [...K.keys()])if(!L.has(id))birak(id);if(im!==lsay){lsay=im;yaz()}
   if(kip===1){const b=kendi();if(b!==ben_){ben_=b;D.classList.toggle('k',b);I.classList.toggle('k',b)}}
   // biri konusurken muzik ve sesler kisilir
   if(kon)soz=t;const s=ses();if(s&&s.konus&&kip)s.konus(t-soz<1200)}};
 setInterval(S_.gun,250);return S_};
