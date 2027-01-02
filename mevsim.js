// Mevsimler: gercek saate baglidir, herkese aynidir. Yokusun ustundeki bahceler ve oyuncunun tutunu buna gore ekilir, buyur, toplanir.
// Bir mevsim 50 dakika, bir yil 200 dakika: 24 saate tam bolunmez, her gun ayni saatte giren hep ayni mevsime denk gelmez
export const SURE=3000;
const AD=['Bihar','Havîn','Payîz','Zivistan'],kis=(v,a,b)=>v<a?a:v>b?b:v;
export const HABER=['Bihar hat: wextê kolandin û çandina şitilan e','Havîn hat: wextê berhevkirina binik û serikan e','Payîz hat: wextê hilkişandina kokan e','Zivistan hat: wextê hûrkirin û zibildanê ye'];
export const mevsim=()=>{const y=Date.now()/1000/SURE%4,i=Math.floor(y);return {i,t:y-i,ad:AD[i],/* sonraki bahara kalan saniye */bahar:(4-y)*SURE}};
// cevredeki tutunler: boy, renk; ek ve kes 0..1 arasi, bitkiler tek tek ekilir ve tek tek kesilir
export const BITKI={boy:1,ek:1,kes:0,r:1,g:1,b:1};
export const bitkiGun=()=>{const {i,t}=mevsim(),B=BITKI,sar=i===2?kis(t/.5,0,1):0;
 B.ek=i===0?kis((t-.05)/.35,0,1):1;B.kes=i===2?kis((t-.55)/.4,0,1):i===3?1:0;
 B.boy=i===0?.14+.26*t:i===1?.40+.60*kis(t/.85,0,1):1-.08*t;B.r=1+.55*sar;B.g=1+.06*sar;B.b=1-.25*sar};
