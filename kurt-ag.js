// Kurtlar birlikte: suruyu cagiranin oyunu yurutur, yanindaki arkadaslar ayni suruyu gorur, vurabilir ve kurtlar onlara da atilabilir.
// Suru: her kurt 7 harf (x 2, z 2, yon, hiz, durum), sahibin yerine gore. Vuruslar kisa bir listeyle sahibe geri gider: isabeti vuran, isirigi isirilanin oyunu hesaplar
const kis=(v,a,b)=>v<a?a:v>b?b:v,TAU=Math.PI*2,AD=.15,OR=648;
export const DUR=['gel','don','sok','hir','atil','sasir','kac','ol'];
const h2=v=>{const q=kis(Math.round(v/AD)+OR,0,1295);return q.toString(36).padStart(2,'0')},o2=s=>(parseInt(s,36)-OR)*AD;
// K: kurtlar, P: sahibin yeri, hd: su an kime atiliyor (kimlik ya da '')
export const suruYaz=(K,P,hd)=>K.map(k=>{const d=DUR.indexOf(k.m);if(d<0)return '-';return h2(k.x-P.x)+h2(k.z-P.z)+(Math.round(((k.yon%TAU+TAU)%TAU)/TAU*36)%36).toString(36)+kis(Math.round(Math.abs(k.hiz)*3.5),0,35).toString(36)+d}).join('')+(hd?'.'+hd:'');
// yabanci veri: bicimi tutmayan hic alinmaz. p: gonderenin yeri [x,y,z]
export const suruOku=(s,p)=>{if(typeof s!=='string'||s.length>64)return null;const m=/^((?:-|[0-9a-z]{6}[0-7]){1,6})(?:\.([0-9a-f]{16}))?$/.exec(s);if(!m)return null;const L=[];for(let i=0;i<m[1].length;){if(m[1][i]==='-'){L.push(null);i++;continue}const q=m[1].slice(i,i+7);i+=7;L.push({x:p[0]+o2(q.slice(0,2)),z:p[2]+o2(q.slice(2,4)),yon:parseInt(q[4],36)/36*TAU,hiz:parseInt(q[5],36)/3.5,m:DUR[+q[6]]})}return L.some(Boolean)?{L,hd:m[2]||''}:null};
// vuruslar: '1' ya da '0' (kurtlar bana atilabilir mi) + sahibin kimligi + son dort olay (no 2 harf, kurt, ne)
// ne: 1 vurus, 2 sert vurus, 6 hafif vurus, 3 isirdi, 4 savundu, 5 tam zamaninda savundu
export const vurYaz=(acik,sahip,L)=>(acik?'1':'0')+(sahip?sahip+L.map(o=>o.no.toString(36).padStart(2,'0')+o.i+o.n).join(''):'');
export const vurOku2=s=>{if(typeof s!=='string'||s.length>40)return null;const m=/^([01])(?:([0-9a-f]{16})((?:[0-9a-z]{2}[0-5][1-6]){0,4}))?$/.exec(s);if(!m)return null;const L=[];for(let i=0,q=m[3]||'';i<q.length;i+=4)L.push({no:parseInt(q.slice(i,i+2),36),i:+q[i+2],n:+q[i+3]});return {acik:m[1]==='1',sahip:m[2]||'',L}};
