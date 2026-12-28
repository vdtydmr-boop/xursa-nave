// Kisa yol: hikayede isaret uzaktaysa "Zû here" dugmesi (H tusu) ekrani karartip oyuncuyu esegiyle birlikte isaretin yakinina goturur.
// Yururken gorulecek bir sey olan kisa yollar (iz surme, kuzuyu arama) yurunur: yalniz EN metreden uzun yolda cikar (depo sahibi istedi: 500 m altinda hep yurunur)
const EN=500,ONCE=24;
export const kisaYolKur=({P,E,H,hedef,rota,uygun,karart,koy,gecer})=>{let t=0,hd=null,m=0,yz='';
 const e=document.createElement('button');e.id='kyol';e.type='button';e.tabIndex=-1;e.hidden=true;e.innerHTML='<span></span><b>H</b>';document.getElementById('hud').append(e);
 const st=document.createElement('style');st.textContent='#kyol{position:absolute;left:0;right:0;bottom:calc(var(--ke) + 64px);margin-inline:auto;width:max-content;min-height:48px;padding:0 18px;pointer-events:auto;font-size:17px;text-shadow:none;box-shadow:var(--golge);touch-action:none}#kyol[hidden]{display:none}#kyol b{display:inline-grid;place-items:center;min-width:26px;height:26px;margin-left:12px;border-radius:7px;background:#20180a24}.dokun #kyol b{display:none}.gbk #kyol,.foto #kyol{visibility:hidden}@media(max-height:480px){#kyol{bottom:58px;min-height:44px}}';document.head.append(st);
 const uzun=h=>{const R=rota();return R&&R.length>1&&Number.isFinite(R.uz)?R.uz:Math.hypot(h[0]-P.x,h[2]-P.z)};
 // rotanin sonundan geriye dogru, yurunebilir ilk yer
 const yer=h=>{let R=rota();R=R&&R.length>1?R.map(q=>[q[0],q[1]]):[[P.x,P.z],[h[0],h[2]]];let top=0;for(let i=R.length-1;i>0;i--){const [ax,az]=R[i],[bx,bz]=R[i-1],l=Math.hypot(bx-ax,bz-az);for(let s=0;s<l;s+=1.2){if(top+s<ONCE)continue;const x=ax+(bx-ax)*s/l,z=az+(bz-az)*s/l;if(gecer(x,z)&&gecer(x+.5,z)&&gecer(x-.5,z)&&gecer(x,z+.5)&&gecer(x,z-.5))return [x,z,Math.atan2(ax-bx,az-bz)]}top+=l}return null};
 const git=()=>{if(e.hidden||!hd)return;const q=yer(hd);if(!q)return;e.hidden=true;t=-3;karart('Di rê de…',()=>{const [x,z,y]=q;
  /* esek hep yaninda gelir: sonraki adim ona yuk vurdurabilir */if(P.bin){E.x=x;E.z=z;E.yon=y}else for(const [u,w] of [[3,1.6],[3,-1.6],[4.500,0],[2,2.4],[2,-2.4]]){const X=x-Math.sin(y)*u+Math.cos(y)*w,Z=z-Math.cos(y)*u-Math.sin(y)*w;if(gecer(X,Z)){E.x=X;E.z=Z;E.yon=y;break}}
  E.y=H(E.x,E.z);E.hiz=0;E.cag=0;E.bag=0;koy(x,z,y)},1.5)};
 e.addEventListener('pointerdown',v=>{v.preventDefault();v.stopPropagation();git()});
 addEventListener('keydown',v=>{if(v.code==='KeyH'&&!v.repeat&&!v.ctrlKey&&!v.metaKey&&!/^(INPUT|TEXTAREA)$/.test(v.target.tagName||''))git()});
 return {git,gun(dt){hd=uygun()?hedef():null;m=hd?uzun(hd):0;if(m<EN){t=Math.min(t,0);if(!e.hidden)e.hidden=true;if(t<0)t=Math.min(0,t+dt);return}
  if((t+=dt)<1.6)return;const y=`Zû here · ${Math.round(m/10)*10} m`;if(y!==yz){yz=y;e.firstChild.textContent=y}if(e.hidden)e.hidden=false}}};
