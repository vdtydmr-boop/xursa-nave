// Ozel gorunusler: yalniz bir hesabin giydigi, listeden secilemeyen karakter. Hesap sunucunun verdigi kimlikten taninir (hesap.js).
// Kimin oldugu burada yazmaz: h hesap adinin ozetidir, formanin sirtindaki ad da oynayanin kendi adindan gelir
import * as T from 'three';
import {insanYap,ozelYukle,ozelVar,turet} from 'kisi';
// p: y_<p> yuz ve k_<p> govde boyasi, taban: govdenin sekli, boy: olcek, cocuk: sigara gibi seyler gosterilmez
// g: dokuz sayilik karsiligi (karakter.js); eski surumle oynayan arkadas bunu gorur
const TB=[null,{h:'xe9568c89d73ce03650e38f2750c13ca2e46e072b',p:'taybet1',taban:'cocuk1',boy:1.12,cocuk:1,g:[1,0,2,0,0,0,0,0,21],renk:{ten:'#b9825a',kisa:'#15120f',kas:'#120d0b'}}];
export const taybetNo=oz=>Math.max(0,TB.findIndex(t=>t&&t.h===oz)),taybetVar=n=>Number.isInteger(n)&&n>0&&n<TB.length;
export const taybetG=n=>taybetVar(n)?[...TB[n].g,n]:null,taybetCocuk=n=>!!(taybetVar(n)&&TB[n].cocuk);
export const taybetHazir=n=>ozelVar(TB[n].p),taybetYukle=n=>ozelYukle(TB[n].p,TB[n].taban);
// ad, forma numarasinin altina yazilir. u,v: arka parcanin dokudaki yeri (0-1)
const AD=new Map(),YER={u:.1935,v:.878,en:.165,boy:.047};
const adDoku=(p,ad)=>{const k=p+'|'+ad;if(AD.has(k))return AD.get(k);let t=null;turet('k_tbAd'+k,({P})=>{const M=P['k_'+p].map,m=M.image,c=document.createElement('canvas');c.width=m.width;c.height=m.height;const x=c.getContext('2d'),W=m.width;x.drawImage(m,0,0);
  let b=YER.boy*W;x.textAlign='center';x.textBaseline='middle';const y=ad.toLocaleUpperCase('ku');do{x.font=`${b}px Anton,Impact,"Haettenschweiler","Arial Narrow",sans-serif`;b-=.5}while(b>6&&x.measureText(y).width>YER.en*W);x.fillStyle='#ded4b4';x.fillText(y,YER.u*W,YER.v*W);
  t=new T.CanvasTexture(c);t.flipY=M.flipY;t.colorSpace=M.colorSpace;t.anisotropy=M.anisotropy;return {t}});AD.set(k,t);return t};
// suda da ayni giysiyle durur
export const taybetYap=(sc,n,ad)=>{const q=TB[n],k=insanYap(sc,{kim:'oyuncu',m:[q.p,q.p],...q.renk,...(ad?{harita:adDoku(q.p,ad)}:{})});k.kok.scale.setScalar(q.boy);return k};
