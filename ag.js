// hesapsiz canli baglanti: herkese acik aktarma sunuculari (MQTT, WebSocket uzerinden). Ayni linki acan herkes ayni dunyadadir.
// Dort sunucuya birden baglanilir, mesaj acik olan hepsine gider, alan taraf sira sayisina bakip tekrarini atar; biri cokse oyun surer
const YER=()=>window.AGLAR||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt'],KONU='xursa-nave/1/',/* tek oyuncuya giden isaretler (axaftin.js: sesli konusmanin tanismasi) */ISR='xursa-nave/i1/',OMUR=12000,KALP=2000,COK=24;
const yz=new TextEncoder(),ok=new TextDecoder(),dizi=s=>{const b=yz.encode(s);return [b.length>>8,b.length&255,...b]},paket=(t,g)=>{const u=[];let n=g.length;do{let b=n&127;n>>=7;if(n)b|=128;u.push(b)}while(n);return new Uint8Array([t,...u,...g])};
export const agKur=()=>{const ben=[...crypto.getRandomValues(new Uint8Array(8))].map(v=>v.toString(16).padStart(2,'0')).join(''),A=new Map(),S=[];let ek={},isF=null,son=null,no=0,bagF=()=>{},kisiF=()=>{},bag=false,kapali=false;
 const durum=()=>{const b=S.some(s=>s.hazir);if(b!==bag){bag=b;bagF(b)}},bildir=()=>kisiF({peers:[...A].map(([peer,a])=>({peer,kind:'viewer',sameTab:false,presence:a.d}))});
 const yolla=(m,k=KONU+ben)=>{const p=paket(0x30,[...dizi(k),...yz.encode(JSON.stringify(m))]);for(const s of S)if(s.hazir&&s.w.bufferedAmount<2e4)s.w.send(p)},at=()=>{if(son&&bag)yolla({s:++no,...son,...ek})};
 const geldi=(konu,g)=>{if(konu===ISR+ben){if(!isF||g.length>20000)return;try{const m=JSON.parse(ok.decode(g));if(m&&typeof m==='object')isF(m)}catch{}return}if(!konu.startsWith(KONU))return;const id=konu.slice(KONU.length);if(id===ben||!/^[0-9a-f]{16}$/.test(id)||g.length>400)return;let m;try{m=JSON.parse(ok.decode(g))}catch{return}if(!m||typeof m!=='object')return;if(m.git){if(A.delete(id))bildir();return}
  if(!Number.isInteger(m.s))return;let a=A.get(id);if(!a){if(A.size>=COK)return;A.set(id,a={s:0});setTimeout(at,Math.random()*250)}if(m.s<=a.s)return;a.s=m.s;a.t=performance.now();a.d={p:m.p,n:m.n,e:m.e,d:m.d,k:m.k,v:m.v,c:m.c,r:m.r};bildir()};
 const baglan=s=>{if(kapali)return;clearTimeout(s.z);let w;const tekrar=()=>{if(s.w!==w)return;s.w=null;s.hazir=false;clearTimeout(s.sure);durum();s.bek=Math.min(30000,(s.bek||700)*1.8);s.z=setTimeout(()=>baglan(s),s.bek*(.7+Math.random()*.6))};
  try{w=s.w=new WebSocket(s.u,'mqtt')}catch{s.w=w=undefined;return tekrar()}w.binaryType='arraybuffer';s.sure=setTimeout(()=>{if(!s.hazir){w.onclose=null;try{w.close()}catch{}tekrar()}},15000);let B=new Uint8Array(0);
  w.onopen=()=>w.send(paket(0x10,[...dizi('MQTT'),4,2,0,60,...dizi('xn'+ben)]));w.onclose=tekrar;
  w.onmessage=e=>{if(!(e.data instanceof ArrayBuffer))return;const y=new Uint8Array(e.data),b=new Uint8Array(B.length+y.length);b.set(B);b.set(y,B.length);B=b;for(;;){let n=0,k=1,c=1;for(;;k++){if(k>=B.length){if(B.length>8192)B=new Uint8Array(0);return}n+=(B[k]&127)*c;c*=128;if(!(B[k]&128)||k>3)break}k++;if(n>65536){w.close();return}if(B.length<k+n)return;const t=B[0]>>4,g=B.subarray(k,k+n);
   if(t===2){if(g[1]){w.close();return}s.hazir=true;s.bek=0;clearTimeout(s.sure);w.send(paket(0x82,[0,1,...dizi(KONU+'+'),0,...dizi(ISR+ben),0]));durum();setTimeout(at,60)}else if(t===3){const l=g[0]<<8|g[1],q=B[0]>>1&3;geldi(ok.decode(g.subarray(2,2+l)),g.subarray(2+l+(q?2:0)))}B=B.slice(k+n)}}};
 for(const u of YER()){const s={u,hazir:false,w:null,bek:0};S.push(s);baglan(s)}
 setInterval(()=>{const t=performance.now();let d=0;for(const [k,a] of A)if(t-a.t>OMUR){A.delete(k);d=1}if(d)bildir();if(t-(at.t||0)>=KALP-50){at.t=t;at()}},1000);
 setInterval(()=>{const p=new Uint8Array([0xC0,0]);for(const s of S)if(s.hazir)s.w.send(p)},25000);
 addEventListener('pagehide',()=>{if(son)yolla({git:1})});addEventListener('pageshow',e=>{if(e.persisted)at()});
 for(const o of ['online','visibilitychange'])(o==='online'?window:document).addEventListener(o,()=>{if(!document.hidden)for(const s of S)if(!s.w){s.bek=0;baglan(s)}});
 return {ben,onConnection:f=>{bagF=f;f(bag)},onPeers:f=>{kisiF=f},
  // ek: her mesaja eklenen kucuk alan. isaret: yalniz bir oyuncuya
  ek:o=>{ek=o;at()},isaret:(id,m)=>{if(/^[0-9a-f]{16}$/.test(id))yolla(m,ISR+id)},isaretAl:f=>{isF=f},
  // yalnizken seyrek, yaninda biri varken sik gonderilir
  presence:async m=>{son=m;if(A.size)at()}}};
