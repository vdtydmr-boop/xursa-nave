// Notlarin yolu: yazilan not once bu cihazda durur (localStorage), sonra kendiliginden hesap veritabanindaki "notlar" kutusuna gider. Kimse bir seye basmaz.
// Not yola cikmadan sifrelenir: kutuyu herkes gorebilir ama icini yalniz oyun sahibinin Claude'u acar (ortak/notlar.mjs). Gonderilemeyen not durur, sonra yeniden denenir
import {FB} from './hesap-ayar.js';
const NK='xursa-notlar',ACIK='BK7bTWintSHzdAij7KDi/riQGPe1LS41tXgb2m2o39+jxITiY+Unm6y+dyq8aJHcnj0tRxPXGL43H5fpgNTcP8I=',yz=new TextEncoder();
export const oku=()=>{try{const n=JSON.parse(localStorage.getItem(NK));return Array.isArray(n)?n:[]}catch{return []}};
// false: yer yok
export const koy=L=>{try{localStorage.setItem(NK,JSON.stringify(L.slice(-300)));return true}catch{return false}};
const yeniNo=n=>String(Date.parse(n.tarih)||Date.now()).padStart(14,'0')+'-'+[...crypto.getRandomValues(new Uint8Array(6))].map(v=>v.toString(16).padStart(2,'0')).join('');
const b64=b=>{let s='';for(const v of b)s+=String.fromCharCode(v);return btoa(s)};
export const sifrele=async o=>{const s=crypto.subtle,E={name:'ECDH',namedCurve:'P-256'},k=await s.generateKey(E,false,['deriveKey']),p=await s.importKey('raw',Uint8Array.from(atob(ACIK),c=>c.charCodeAt(0)),E,false,[]),
 a=await s.deriveKey({name:'ECDH',public:p},k.privateKey,{name:'AES-GCM',length:256},false,['encrypt']),iv=crypto.getRandomValues(new Uint8Array(12)),x=new Uint8Array(await s.encrypt({name:'AES-GCM',iv},a,yz.encode(JSON.stringify(o)))),
 h=new Uint8Array(await s.exportKey('raw',k.publicKey)),t=new Uint8Array(77+x.length);t.set(h);t.set(iv,65);t.set(x,77);return b64(t)};
// H: hesap.js. Yalniz hesabiyla girmis oyuncunun notu gider
export const notYolKur=({H,bitti=()=>{}})=>{let mesgul=false,dur=0;
 const isle=(id,f)=>{const L=oku(),n=L.find(n=>n.id===id);if(n){f(n);koy(L)}};
 const gonder=async()=>{if(mesgul||!FB.proje||performance.now()<dur)return;const L=oku(),B=L.filter(n=>!n.g);if(!B.length)return;mesgul=true;
  try{const jt=await H.jeton();if(jt){if(B.some(n=>!n.id)){for(const n of B)n.id=n.id||yeniNo(n);koy(L)}
    for(const {id,g,...n} of B){const v=await sifrele({...n,ad:H.ad()}),r=await fetch(`https://firestore.googleapis.com/v1/projects/${FB.proje}/databases/(default)/documents/notlar?documentId=${id}`,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+jt},body:JSON.stringify({fields:{v:{stringValue:v}}})});
     /* 409: bu not zaten kutuda */if(r.ok||r.status===409)isle(id,n=>{n.g=1});else{/* izin yok ya da kota: bir sure beklenir */dur=performance.now()+(r.status===403?600000:60000);break}}}}catch{dur=performance.now()+30000}mesgul=false;bitti()};
 setInterval(gonder,60000);addEventListener('online',()=>{dur=0;gonder()});
 return {gonder,durum:n=>n.g?'gönderildi':'gönderilmeyi bekliyor'}};
