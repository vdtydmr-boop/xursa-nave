// Rota: hedeften oyuncuya dogru aranan en ucuz yurunebilir yol.
// Izgara v/rota.png: .5 m hucre, oyunun kendi engel denetiminden pisirildi (arac/rota). R: 0 kapali, yoksa metre basi bedel*40 (yol 1, tarla/otlak 2+, su 5, duvar dibi pahali). G: 1 dogu, 2 guney, 4 guneydogu, 8 guneybati gecisi acik; 16: esek giremez
const X0=-220*.9501640623,Z0=-546*.9501640623,C=.5,T=32,DX=[1,1,0,-1,-1,-1,0,1],DZ=[0,1,1,1,0,-1,-1,-1],DU=[1,Math.SQRT2,1,Math.SQRT2,1,Math.SQRT2,1,Math.SQRT2];
const oku=async url=>{const im=new Image();im.src=url;await im.decode();const W=im.naturalWidth,Y=im.naturalHeight,TX=Math.ceil(W/T),TZ=Math.ceil(Y/T),c=document.createElement('canvas');c.width=W;c.height=T;const g=c.getContext('2d',{willReadFrequently:true}),yer=new Int16Array(TX*TZ).fill(-1),P=[];let n=0;
 for(let b=0;b<TZ;b++){g.fillStyle='#000';g.fillRect(0,0,W,T);g.drawImage(im,0,-b*T);const d=g.getImageData(0,0,W,T).data;for(let a=0;a<TX;a++){const R=new Uint8Array(T*T),G=new Uint8Array(T*T);let v=0;for(let j=0;j<T;j++)for(let i=0;i<T;i++){const x=a*T+i;if(x>=W)continue;const q=(j*W+x)*4;v|=R[j*T+i]=d[q];G[j*T+i]=d[q+1]}if(v){yer[b*TX+a]=n++;P.push([a,b,R,G])}}}
 c.width=1;return {TX,TZ,yer,P,n}};
export const rotaIzgara=({TX,TZ,yer,P,n})=>{const N=n*T*T,mal=new Uint8Array(N),kn=new Uint8Array(N),ta=new Int16Array(n),tb=new Int16Array(n);P.forEach(([a,b,R,G],k)=>{ta[k]=a;tb[k]=b;mal.set(R,k*T*T);kn.set(G,k*T*T)});
 const id=(i,j)=>{const a=i>>5,b=j>>5;if(a<0||b<0||a>=TX||b>=TZ)return -1;const t=yer[b*TX+a];return t<0?-1:t*1024+(j&31)*32+(i&31)},ci=k=>ta[k>>10]*T+(k&31),cj=k=>tb[k>>10]*T+(k>>5&31),
  hi=x=>Math.floor((x-X0)/C),hj=z=>Math.floor((z-Z0)/C),hx=k=>X0+(ci(k)+.5)*C,hz=k=>Z0+(cj(k)+.5)*C;
 // d yonunde gecis acik mi: kenar biti iki hucreden dogu/guney tarafindakinin onceliginde tutulur
 const gec=(k,m,d)=>d<4?kn[k]>>(d===0?0:d===1?2:d===2?1:3)&1:kn[m]>>(d===4?0:d===5?2:d===6?1:3)&1;
 const g=new Float32Array(N),yon=new Uint8Array(N),kap=new Uint8Array(N);let hf=new Float32Array(4096),hn=new Int32Array(4096),hL=0;
 const it=(f,k)=>{if(hL===hf.length){const a=new Float32Array(hL*2),b=new Int32Array(hL*2);a.set(hf);b.set(hn);hf=a;hn=b}let i=hL++;while(i){const p=(i-1)>>1;if(hf[p]<=f)break;hf[i]=hf[p];hn[i]=hn[p];i=p}hf[i]=f;hn[i]=k},
  al=()=>{const r=hn[0],f=hf[--hL],k=hn[hL];let i=0;for(;;){let c=2*i+1;if(c>=hL)break;if(c+1<hL&&hf[c+1]<hf[c])c++;if(hf[c]>=f)break;hf[i]=hf[c];hn[i]=hn[c];i=c}hf[i]=f;hn[i]=k;return r};
 // kaba izgara (4 m): oyuncudan cikan kaba uzaklik, ince aramayi yol boyunca dar bir seritte tutar
 const km=new Uint8Array(n*16),kh=new Float32Array(n*16);for(let k=0;k<N;k++)if(mal[k]){const q=(k>>10)*16+((k>>8&3)<<2)+(k>>3&3);if(!km[q]||mal[k]<km[q])km[q]=mal[k]}
 const kid=(a,b)=>{if(a<0||b<0)return -1;const t=(b>>2)<TZ&&(a>>2)<TX?yer[(b>>2)*TX+(a>>2)]:-1;return t<0?-1:t*16+((b&3)<<2)+(a&3)};let kTav=0;
 const kaba=(px,pz,tx,tz)=>{kh.fill(1e9);hL=0;const s=kid(hi(px)>>3,hj(pz)>>3),e=kid(hi(tx)>>3,hj(tz)>>3);kTav=1e9;if(s<0)return;kh[s]=0;it(0,s);const b=new Uint8Array(kh.length);while(hL){const q=al();if(b[q])continue;b[q]=1;if(kh[q]>kTav)break;if(q===e)kTav=kh[q]*1.12+25;const t=q>>4,a=ta[t]*4+(q&3),c=tb[t]*4+(q>>2&3);for(let d=0;d<8;d++){const m=kid(a+DX[d],c+DZ[d]);if(m<0||b[m]||!km[m])continue;const y=kh[q]+(km[q]+km[m])*.0125*4*DU[d];if(y<kh[m]){kh[m]=y;it(y,m)}}}if(kTav>=1e9)kTav=0;for(let q=0;q<kh.length;q++)if(kh[q]>kTav)kh[q]=kTav;hL=0},
  hz_=(i,j)=>{const x=(i-3.5)/8,y=(j-3.5)/8,a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b;let s=0,w=0;for(let c=0;c<4;c++){const q=kid(a+(c&1),b+(c>>1));if(q<0||!km[q])continue;const f=((c&1)?u:1-u)*((c>>1)?v:1-v)+1e-6;s+=kh[q]*f;w+=f}return w?s/w:0};
 let A=null;
 const enY=(x,z,m=5,es=false)=>{const i0=hi(x),j0=hj(z);let b=-1,u=1e9;const r=Math.ceil(m/C);for(let q=0;q<=r;q++){if(b>=0&&(q-1)*C>Math.sqrt(u))break;for(let a=-q;a<=q;a++)for(let e=-q;e<=q;e+=Math.abs(a)===q?1:2*q||1){const k=id(i0+a,j0+e);if(k<0||!mal[k]||es&&kn[k]&16)continue;const d=(hx(k)-x)**2+(hz(k)-z)**2;if(d<u){u=d;b=k}}}return b};
 const R={N,id,hx,hz,mal,kn,enY,sayi:0,sonMs:0,
  // yeni arama: hedef (tx,tz); oyuncunun yeri aramayi o yana ceker. Arama sonra kaldigi yerden surer
  ara(tx,tz,px,pz,es){const s=enY(tx,tz,15);A=null;if(s<0)return false;g.fill(1e9);yon.fill(255);kap.fill(0);hL=0;A={px,pz,es,tx,tz};A.k=Math.hypot(tx-px,tz-pz)>60;if(A.k)kaba(px,pz,tx,tz);g[s]=0;yon[s]=8;it(Math.hypot(hx(s)-px,hz(s)-pz),s);return true},
  acik:()=>!!A,yer:(x,z)=>{const k=id(hi(x),hj(z));return k>=0&&mal[k]?k:-1},
  // e hucresi kapanana ya da sure dolana kadar yurut. 1 bitti, 0 suruyor, -1 yol yok
  yurut(e,ms){if(!A)return -1;if(kap[e])return 1;const t0=performance.now();let c=0;const {px,pz,es,k:kb}=A;while(hL){const k=al();if(kap[k])continue;kap[k]=1;const i=ci(k),j=cj(k),gk=g[k],mk=mal[k];
    for(let d=0;d<8;d++){const m=id(i+DX[d],j+DZ[d]);if(m<0||kap[m]||!mal[m]||!gec(k,m,d))continue;let w=(mk+mal[m])*.0125*C*DU[d];if(es&&kn[m]&16)w*=5;const y=gk+w;if(y<g[m]-1e-4){g[m]=y;yon[m]=d+4&7;const u=.985*Math.hypot(hx(m)-px,hz(m)-pz);it(y+(kb?Math.max(u,.97*hz_(i+DX[d],j+DZ[d])-6):u),m)}}
    if(k===e){R.sonMs+=performance.now()-t0;return 1}if(!(++c&255)&&performance.now()-t0>ms){R.sonMs+=performance.now()-t0;return 0}}R.sonMs+=performance.now()-t0;return -1},
  // e'den hedefe hucre zinciri
  zincir(e){const L=[e];let k=e,n=0;while(yon[k]<8&&n++<20000){k=id(ci(k)+DX[yon[k]],cj(k)+DZ[yon[k]]);L.push(k)}return L},
  g:k=>g[k],
  // gezen kisi icin: (x,z) cevresinde r metrelik pencerede her hucreye en ucuz yol. yurut(ms) bitince true; sec() rastgele ulasilan bir hucre, yol() oradan merkeze nokta zinciri
  alan(x,z,r){const s=enY(x,z,4);if(s<0)return null;const M=Math.ceil(r/C),W=2*M+1,i0=ci(s)-M,j0=cj(s)-M,G=new Float32Array(W*W).fill(1e9),Y=new Uint8Array(W*W),K=[[M*W+M]],L=[];let b=0,n=0;G[M*W+M]=0;const top=r*1.9;
   return {yurut(ms){const t0=performance.now();for(;b<K.length;b++){const q=K[b];while(q&&q.length){const w=q.pop(),a=w%W,c=(w/W)|0;if(G[w]<b*.5-1e-6)continue;const k=id(i0+a,j0+c);if(G[w]>12)L.push(w);for(let d=0;d<8;d++){const p=a+DX[d],e=c+DZ[d];if(p<0||e<0||p>=W||e>=W)continue;const m=id(i0+p,j0+e);if(m<0||!mal[m]||!gec(k,m,d))continue;const y=G[w]+(mal[k]+mal[m])*.0125*C*DU[d],v=e*W+p;if(y<G[v]-1e-4&&y<top){G[v]=y;Y[v]=d+4&7;(K[y*2|0]||(K[y*2|0]=[])).push(v)}}if(!(++n&127)&&performance.now()-t0>ms)return false}}return true},
    sec(){if(!L.length)return null;const w=L[Math.random()*L.length|0],k=id(i0+w%W,j0+((w/W)|0));return {w,x:hx(k),z:hz(k),g:G[w],m:mal[k]}},
    yol(w){const O=[];let q=0;for(;q++<6000;){const k=id(i0+w%W,j0+((w/W)|0));O.push([hx(k),hz(k)]);if(w===M*W+M)break;w+=DZ[Y[w]]*W+DX[Y[w]]}return O}}},
  // iki nokta arasi dogru gecis: bedeli, kapaliysa -1
  dogru(ax,az,bx,bz,es){const L=Math.hypot(bx-ax,bz-az),n=Math.max(1,Math.ceil(L/.22));let o=-1,oi=0,oj=0,s=0;for(let q=0;q<=n;q++){const x=ax+(bx-ax)*q/n,z=az+(bz-az)*q/n,i=hi(x),j=hj(z);if(o>=0&&i===oi&&j===oj){s+=mal[o]*(es&&kn[o]&16?5:1);continue}const k=id(i,j);if(k<0||!mal[k])return -1;if(o>=0){const a=i-oi,b=j-oj;let d=-1;for(let r=0;r<8;r++)if(DX[r]===a&&DZ[r]===b)d=r;if(d<0||!gec(o,k,d))return -1}o=k;oi=i;oj=j;s+=mal[k]*(es&&kn[k]&16?5:1)}return s/(n+1)*.025*L},
  kapat(x,z){const k=id(hi(x),hj(z));if(k<0||!mal[k])return false;mal[k]=0;return true}};
 return R};
// zinciri gerdir: dogru gecis, izgara yolundan pahali degilse aradaki noktalar atilir; sonra koseler yuvarlanir
const gerdir=(I,Z,es)=>{const X=k=>I.hx(k),Y=k=>I.hz(k),O=[[X(Z[0]),Y(Z[0])]];let i=0;const n=Z.length;while(i<n-1){let iyi=i+1,ad=2;const ax=X(Z[i]),az=Y(Z[i]),gi=I.g(Z[i]);const dene=j=>{const q=I.dogru(ax,az,X(Z[j]),Y(Z[j]),es);return q>=0&&q<=(gi-I.g(Z[j]))*1.015+.04};
  while(i+ad<n&&ad<96&&dene(i+ad)){iyi=i+ad;ad*=2}let a=iyi,b=Math.min(n-1,i+ad);while(b-a>1){const m=(a+b)>>1;if(dene(m))a=m;else b=m}iyi=Math.max(iyi,a);i=iyi;O.push([X(Z[i]),Y(Z[i])])}return O},
 yuvarla=(I,V,es)=>{const O=[V[0]];for(let i=1;i<V.length-1;i++){const p=O[O.length-1],q=V[i],r=V[i+1],a=Math.hypot(q[0]-p[0],q[1]-p[1]),b=Math.hypot(r[0]-q[0],r[1]-q[1]);let m=Math.min(2.6,a*.5,b*.5),ok=false;for(let t=0;t<3&&!ok&&m>.2;t++,m*=.5){const A=[q[0]+(p[0]-q[0])*m/a,q[1]+(p[1]-q[1])*m/a],B=[q[0]+(r[0]-q[0])*m/b,q[1]+(r[1]-q[1])*m/b],L=[];for(let k=0;k<=4;k++){const u=k/4;L.push([0,1].map(e=>A[e]*(1-u)*(1-u)+2*q[e]*u*(1-u)+B[e]*u*u))}ok=L.every((s,k)=>!k||I.dogru(L[k-1][0],L[k-1][1],s[0],s[1],es)>=0);if(ok)O.push(...L)}if(!ok)O.push(q)}O.push(V[V.length-1]);return O};
// biten aramanin e'den hedefe duzgun cizgisi (koyyol.js)
export const hucreYol=(I,e,es)=>{const V=gerdir(I,I.zincir(e),es);return V.length>1?yuvarla(I,V,es):V};
// takip: rota bir kez bulunur, oyuncu yurudukce basi kisalir; yalniz yoldan cikilinca ya da hedef degisince yenilenir
export const rotaKur=async(url,{engel}={})=>{const I=rotaIzgara(await oku(url));let L=null,S=null,i=0,hd=null,bekle=null,es=false,ara=0,sapma=0,den=0,RO=null,dt_=0,yol=2;const D={I,kez:0};
 const uz=()=>{S=new Float32Array(L.length);for(let k=1;k<L.length;k++)S[k]=S[k-1]+Math.hypot(L[k][0]-L[k-1][0],L[k][1]-L[k-1][1])},
  // en yakin parca: ileriye dogru genis, geriye dar pencere
  izdus=(x,z,tum)=>{let b=null,m=1e9;for(let k=0;k<L.length-1;k++){if(!tum&&(S[k+1]<i-8||S[k]>i+45))continue;const [ax,az]=L[k],ux=L[k+1][0]-ax,uz=L[k+1][1]-az,l=ux*ux+uz*uz||1e-9,t=Math.min(1,Math.max(0,((x-ax)*ux+(z-az)*uz)/l)),d=Math.hypot(ax+ux*t-x,az+uz*t-z);if(d<m-.02){m=d;b=S[k]+(S[k+1]-S[k])*t}}return [b??i,m]},
  nokta=s=>{let k=0;while(k<L.length-2&&S[k+1]<s)k++;const t=Math.min(1,Math.max(0,(s-S[k])/(S[k+1]-S[k]||1)));return [L[k][0]+(L[k+1][0]-L[k][0])*t,L[k][1]+(L[k+1][1]-L[k][1])*t,k]},
  gorur=(x,z,s)=>{const q=nokta(s);return I.dogru(x,z,q[0],q[1],es)>=0},
  // oyuncunun izgaradaki yeri: kapali hucrede ya da izgara disindaysa en yakin acik hucre
  bas=(x,z)=>{if(I.yer(x,z)>=0){B.x=x;B.z=z;B.k=0;bx=1e9;return B}if(Math.hypot(x-bx,z-bz)>.3){bx=x;bz=z;const e=I.enY(x,z,60);if(e<0)B.k=2;else{B.x=I.hx(e);B.z=I.hz(e);B.k=1}}return B},
  // oyuncudan rotaya: ilerideki en uzak dogrudan gorulen nokta (en cok 5 m)
  bagla=(x,z,X,Z)=>{const u=S[S.length-1];let s=Math.min(u,i+5),ok=false;for(;s>=i;s-=.7){const q=nokta(s);if(I.dogru(x,z,q[0],q[1],es)>=0||u-s<.8&&Math.hypot(q[0]-x,q[1]-z)<2.2){ok=true;break}}if(!ok){for(s=i;s>Math.max(0,i-6);s-=.7)if(gorur(x,z,s)){ok=true;break}if(!ok)s=Math.min(u,i+.05)}const q=nokta(s);return [[[X,Z],...(Math.hypot(X-x,Z-z)>.8?[[x,z]]:[]),[q[0],q[1]],...L.slice(q[2]+1)],s,ok]},
  yaz=(x,z,X,Z)=>{const [R,s,ok]=bagla(x,z,X,Z);let u=S[S.length-1]-s;for(let k=1;k<R.length&&k<3;k++){const l=Math.hypot(R[k][0]-R[k-1][0],R[k][1]-R[k-1][1]);if(k<2||Math.hypot(X-x,Z-z)>.8)u+=l}R.uz=u;R.gec=iz;RO=R;return ok},
  duz=(x,z,h)=>{L=null;RO=[[x,z],[h[0],h[1]]];RO.uz=Math.hypot(h[0]-x,h[1]-z)},
  // oyunun bugunku engelleriyle karsilastir: pisirmeden sonra konmus engel varsa hucresi kapanir
  yokla=(a,b)=>{let n=0;if(engel)for(let s=a;s<Math.min(S[S.length-1]-.8,b);s+=.4){const q=nokta(s);if(engel(q[0],q[1])&&I.kapat(q[0],q[1]))n++}return n};
 let iz=[],kor=0,yT=1,bx=1e9,bz=0;const B={x:0,z:0,k:0};
 const yeni=(x,z)=>{D.kez++;I.sonMs=0;ara=I.ara(hd[0],hd[1],x,z,es)?1:0;return ara};
 // P: oyuncu {x,z}, h: hedef [x,z] (duz: izgarasiz dogrudan), esek: esegin ustunde mi
 D.gun=(dt,P,h,esek)=>{if(!h){L=RO=hd=null;iz=[];ara=0;return}const X=P.x,Z=P.z;if(h.duz){hd=null;ara=0;iz=[];duz(X,Z,h);return}if(bas(X,Z).k>1){hd=null;ara=0;duz(X,Z,h);return}const {x,z}=B;
  const uz_=hd?Math.hypot(h[0]-hd[0],h[1]-hd[1]):1e9;if(uz_>1.6||es!==esek){if(uz_>12){iz=[];L=RO=null}hd=[h[0],h[1]];es=esek;den=0;if(!yeni(x,z)){duz(X,Z,h);return}}
  if(ara){const e=I.enY(x,z,9),r=e<0?-1:I.yurut(e,3);if(r<0){ara=0;iz=[];duz(X,Z,h);yol=2;return}
   if(r>0){ara=0;const V=gerdir(I,I.zincir(e),es),s=V[V.length-1],q=Math.hypot(s[0]-hd[0],s[1]-hd[1]);if(q<9){if(V.length>1&&q<.8)V.pop();V.push([hd[0],hd[1]])}L=yuvarla(I,V,es);if(L.length<2)L=[[x,z],[hd[0],hd[1]]];uz();i=0;[i]=izdus(x,z);kor=0;
    if(den<8&&yokla(i+.6,i+26)){den++;yeni(x,z)}else den=0;if(L)yaz(x,z,X,Z);return}}
  if(!L){if((yol-=dt)<0&&!ara&&RO){yol=2;hd=null}else if(RO)RO[0]=[X,Z];return}
  // hedef az kipirdadiysa cizginin ucu onu izler
  {const s=L[L.length-1];if(uz_<=1.6&&Math.hypot(h[0]-s[0],h[1]-s[1])<2.4){s[0]=h[0];s[1]=h[1]}}
  const [s,m]=izdus(x,z);if(m<3.2){sapma=0;if((s>i+.7||s<i-.7)&&(m<.6||gorur(x,z,s))){const q=nokta(s);if(s>i){iz.push([q[0],q[1]]);if(iz.length>46)iz.shift()}else iz.length=0;i=s}}else if(!ara&&((sapma+=dt)>.45||m>7)){sapma=0;const [s2,m2]=izdus(x,z,1);if(m2<2.5&&gorur(x,z,s2)){i=s2;iz=[]}else{D.kez++;ara=1;iz=[]}}
  if((yT-=dt)<0){yT=.8;if(!ara&&yokla(i+1,i+14))yeni(x,z)}
  if((dt_-=dt)<0){dt_=.08;if(yaz(x,z,X,Z))kor=0;else if(!ara&&(kor+=.08)>.3){kor=0;D.kez++;ara=1}}else if(RO)RO[0]=[X,Z]};
 // rotada oyuncudan u metre ilerideki nokta
 D.ileri=u=>{if(!RO)return null;let k=u;for(let q=1;q<RO.length;q++){const a=RO[q-1],b=RO[q],l=Math.hypot(b[0]-a[0],b[1]-a[1]);if(l>=k||q===RO.length-1)return [a[0]+(b[0]-a[0])*Math.min(1,k/(l||1)),a[1]+(b[1]-a[1])*Math.min(1,k/(l||1))];k-=l}};
 D.ro=()=>RO;D.ariyor=()=>!!ara;D.cizgi=()=>L;return D};
