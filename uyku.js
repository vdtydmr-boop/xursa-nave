// Uyumak ve giysi degistirmek: uc yatak (kucuk oda, buyuk oda, dam) ve kucuk odadaki dosek yigininin onunde giysiler.
// Yaklasinca ustlerinde kucuk simge durur. Gece ve yalnizken uyuyunca sabah olur; gunduz ya da arkadasla birlikte dinlenilir
const $=i=>document.getElementById(i);
export const IK={ay:'<path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/>',cil:'<path d="M8.500 3.500 3 7l2 4 2.500-1.200V20.500h9V9.800L19 11l2-4-5.500-3.500a3.500 3.500 0 0 1-7 0z"/>',harita:'<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2zM9 4v14M15 6v14"/>'};
export const uykuKur=({AV,P,ZMN,yer2,serbest,uzan,dolap,uygun})=>{
 // [u,v,yukseklik,yaricap,tur,oda siniri u0 u1 v0 v1]
 const Y=[{u:2.75,v:1.20,h:.75,r:1.55,t:'ay',o:[1.8,7.2,-1.9,2.3]},{u:14.32,v:-.10,h:.70,r:1.35,t:'ay',o:[11.1,15.4,-3.9,2]},{u:5.45,v:.12,h:4.1,r:1.9,t:'ay',dam:1},{u:13.37,v:-3.35,h:1.35,r:1.25,t:'cil',o:[11.1,15.4,-3.9,2]}];
 const st=document.createElement('style');st.textContent='.evI{position:absolute;left:0;top:0;width:40px;height:40px;margin:-20px 0 0 -20px;border-radius:50%;display:grid;place-items:center;background:#17120bd9;box-shadow:inset 0 0 0 1.5px #e0b878;color:#ffe2ae;pointer-events:none;will-change:transform}.evI[hidden]{display:none}.evI svg{width:23px;height:23px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}.evI.y{background:var(--altin);color:#1b1710}#el svg{width:20px;height:20px;margin:-4px 7px -4px 0;vertical-align:middle;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}';document.head.append(st);
 for(const q of Y){const [x,z]=AV.W(q.u,q.v);q.x=x;q.z=z;q.y=AV.Y0+q.h;const e=q.e=document.createElement('div');e.className='evI';e.hidden=true;e.setAttribute('aria-hidden','true');e.innerHTML=`<svg viewBox="0 0 24 24">${IK[q.t]}</svg>`;$('hud').prepend(e)}
 const damda=()=>P.y>AV.Y0+2.9&&P.y<AV.Y0+4.6,kat=()=>P.y<AV.Y0+1&&P.y>AV.Y0-.6,
  icte=q=>{if(q.dam)return damda();if(!kat())return false;const [u,v]=AV.yerel(P.x,P.z),o=q.o;return u>o[0]&&u<o[1]&&v>o[2]&&v<o[3]},
  gece=()=>ZMN.saat>19.4||ZMN.saat<5.4,uz=q=>Math.hypot(P.x-q.x,P.z-q.z);
 const S={Y,gece,/* son uyunan an */son:0,yatakta:()=>Y.some(q=>q.t==='ay'&&icte(q)&&uz(q)<q.r),
  el(){if(!serbest())return null;let b=null,m=9;for(const q of Y){const u=uz(q)/q.r;if(u<1&&u<m&&icte(q)){m=u;b=q}}if(!b)return null;
   return b.t==='cil'?{t:'is',ik:IK.cil,y:'Cilan biguhere',f:dolap}:{t:'is',ik:IK.ay,y:gece()?'Heta sibê razê':'Razê, bêhna xwe vede',f(){S.son=Date.now();uzan(!gece())}}},
  gun(){const a=uygun()&&serbest();for(const q of Y){let g=false;if(a){const u=uz(q);if(u<(q.dam?9:5.5)&&icte(q)){const [x,y,o]=yer2(q.x,q.y,q.z);if(o&&x>24&&x<innerWidth-24&&y>24&&y<innerHeight-24){g=true;q.e.style.transform=`translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`;const c='evI'+(u<q.r?' y':'');if(q.e.className!==c)q.e.className=c}}}if(q.e.hidden===g)q.e.hidden=!g}}};
 return S};
