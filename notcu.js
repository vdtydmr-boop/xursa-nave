// Not alma yetkisi olan oyuncular (hesap.js, NOTCU): menude "Notlarim". Yalniz not yazar, listeler, gonderir; yonetici gucleri yoktur
import {oku,koy} from './notyol.js';
const $=i=>document.getElementById(i);
export const notcuKur=({O,H})=>{
 const st=document.createElement('style');st.textContent=`#ntA{width:min(360px,100%);min-height:46px;margin-top:6px}#ntA[hidden],#ntc[hidden]{display:none}#ntc{position:fixed;inset:0;z-index:12;display:grid;place-items:center;padding:16px;background:#0b0907d9}#ntc>div{display:flex;flex-direction:column;gap:12px;width:min(620px,100%);max-height:100%;padding:18px 20px;border-radius:18px;background:#1b1710;box-shadow:inset 0 0 0 1px #e0b87855}
#ntc h2{margin:0;font-size:24px}#ntc p{margin:0;color:var(--soluk);font-size:15px;line-height:1.45}#ntD{min-height:22px;color:var(--altin)!important}#ntc .dg{display:flex;flex-wrap:wrap;gap:8px}#ntc button{min-height:44px;padding:0 16px;font-size:16px}#ntL{min-height:0;overflow:auto}#ntL>div{display:flex;gap:10px;align-items:flex-start;padding:10px 0;box-shadow:inset 0 -1px 0 #fffaf01a}#ntL span{flex:1;min-width:0;overflow-wrap:anywhere;white-space:pre-wrap;user-select:text;-webkit-user-select:text}#ntL small{display:block;color:var(--soluk);font-size:14px}`;document.head.append(st);
 const a=document.createElement('button');a.id='ntA';a.type='button';a.className='i';a.textContent='Notlarım';a.hidden=true;$('bes').after(a);
 const d=document.createElement('div');d.id='ntc';d.hidden=true;d.innerHTML='<div role="dialog" aria-modal="true" aria-labelledby="ntB"><h2 id="ntB">Notlarım</h2><p>Neyin değişmesini istiyorsan yaz. Yerin ve görevin kendiliğinden eklenir. Not kendiliğinden oyunun sahibine gider, başkası okuyamaz. Buradan silmek, gönderilmiş notu geri almaz.</p><div class="dg"><button type="button" id="ntY">Yeni not yaz</button><button type="button" id="ntG" class="i">Kopyala</button><button type="button" id="ntK" class="i">Kapat</button></div><p id="ntD" role="status"></p><div id="ntL"></div></div>';document.body.append(d);
 const de=t=>{$('ntD').textContent=t},kapat=()=>{d.hidden=true;a.focus()};
 const ciz=()=>{const N=oku(),L=$('ntL');L.textContent='';$('ntG').hidden=!N.length;if(!N.length)de('Henüz not yok.');N.map((n,i)=>[n,i]).reverse().forEach(([n,i])=>{const s=document.createElement('div'),t=document.createElement('span'),k=document.createElement('small'),b=document.createElement('button');t.textContent=n.metin;k.textContent=`${n.x} / ${n.z} · ${String(n.tarih||'').slice(0,10)} · ${window.GEC&&GEC.notYol?GEC.notYol.durum(n):''}`;t.append(k);b.type='button';b.className='i';b.textContent='Sil';b.onclick=()=>{if(!b.dataset.e){b.dataset.e=1;b.textContent='Silinsin mi?';return}const M=oku();M.splice(i,1);koy(M);ciz()};s.append(t,b);L.append(s)})};
 a.onclick=()=>{de('');ciz();d.hidden=false;$('ntY').focus()};$('ntK').onclick=kapat;
 // menudeyken yazilan not oyuncunun durdugu yere yazilir
 $('ntY').onclick=()=>{d.hidden=true;$('hud').classList.remove('foto');O.basla();H.basla();dispatchEvent(new KeyboardEvent('keydown',{key:'n',code:'KeyN'}))};
 $('ntG').onclick=async()=>{const text='Xursa Navê notları\n'+oku().map(n=>`[${n.x} / ${n.z}, görev ${n.gorev||'?'}] ${n.metin}`).join('\n');
  if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{await navigator.share({text});return}catch(e){if(e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text);de('Notlar kopyalandı. Şimdi mesaja yapıştırıp gönderebilirsin.')}catch{de('Kopyalanamadı. Yazıları elle seçip kopyalayabilirsin.')}};
 // pencere acikken tuslar oyuna gitmesin
 for(const t of ['keydown','keyup'])d.addEventListener(t,e=>{e.stopPropagation();if(t==='keydown'&&e.key==='Escape')kapat()});
 return {yetki(v){a.hidden=!v;if(!v)d.hidden=true}}};
