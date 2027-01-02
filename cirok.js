// Cirok: alisveristen sonra baslayan sekiz bolumluk hikaye. Kurtlar oyuncu icin degil koyunlar icin gelir; oyuncu surunun onunde durur.
// Bolum = adimlar. Adim: yazi, hedef(), kisi + soz (konusma adimi), el() (E dugmesi), gir(), gun(dt) (true donunce biter), saat, don (yarida kalinca donulecek adim)
import {agilBolum} from './cirok-agil.js';import {geceBolum} from './cirok-gece.js';
const kis=(v,a,b)=>v<a?a:v>b?b:v,$=i=>document.getElementById(i);
export const cirokKur=o=>{const {sc,H,P,E,KT,SR,kisi,soyle,uyari,ILR,KRT,AGL,MSL,KUC,CAN,cam,gecer,poz}=o;let bn=-1,an=0,s={},anh='',zm=0,kar_=null;const TUT=new Set(),yer0=new Map();
 // ---------------- yardimcilar (bolumler de kullanir)
 const ses=()=>o.ses(),uz=(x,z)=>Math.hypot(P.x-x,P.z-z),nok=(x,z,h=1.5)=>[x,H(x,z)+h,z],basi=n=>[n.x>4e3?n.x-5e3:n.x,n.y+2.1*n.b,n.z];
 // ---------------- engelin cevresinden dolasma: duz yol kapaliysa AR_ metrelik izgarada kisa yol aranir (A*); engele degen kareler pahalidir, gereksiz koseler atilir
 const AR_=1.3,acikMi=(ax,az,bx,bz)=>{const l=Math.hypot(bx-ax,bz-az),n=Math.ceil(l/.45),px=(bz-az)/(l||1)*.42,pz=-(bx-ax)/(l||1)*.42;for(let i=1;i<=n;i++){const x=ax+(bx-ax)*i/n,z=az+(bz-az)*i/n;if(!gecer(x+px,z+pz)||!gecer(x-px,z-pz))return false}return true},
  dolas=(ax,az,bx,bz)=>{const pay=14,x0=Math.min(ax,bx)-pay,z0=Math.min(az,bz)-pay,W=Math.ceil((Math.abs(ax-bx)+pay*2)/AR_)+1,D=Math.ceil((Math.abs(az-bz)+pay*2)/AR_)+1;if(W*D>9000)return null;
   const g=new Float32Array(W*D).fill(1e9),ge=new Int32Array(W*D).fill(-1),k=new Uint8Array(W*D),bos=i=>{if(!k[i])k[i]=gecer(x0+i%W*AR_,z0+(i/W|0)*AR_)?1:2;return k[i]===1},dar=i=>!bos(i-1)||!bos(i+1)||!bos(i-W)||!bos(i+W),no=(x,z)=>{/* en yakin bos kare */let e=-1,m=1e9;for(let r=-2;r<=2;r++)for(let q=-2;q<=2;q++){const i=(Math.round((z-z0)/AR_)+r)*W+Math.round((x-x0)/AR_)+q,u=r*r+q*q;if(u<m&&i>=0&&i<W*D&&bos(i)){m=u;e=i}}return e},S=no(ax,az),B=no(bx,bz);if(S<0||B<0)return null;
   const bX=B%W,bZ=B/W|0,h=i=>Math.hypot(i%W-bX,(i/W|0)-bZ),A=[[h(S),S]],it=q=>{A.push(q);let i=A.length-1;while(i){const p=i-1>>1;if(A[p][0]<=A[i][0])break;[A[p],A[i]]=[A[i],A[p]];i=p}},al=()=>{const e=A[0],s=A.pop();if(A.length){A[0]=s;let i=0;for(;;){let c=2*i+1;if(c>=A.length)break;if(c+1<A.length&&A[c+1][0]<A[c][0])c++;if(A[i][0]<=A[c][0])break;[A[c],A[i]]=[A[i],A[c]];i=c}}return e};g[S]=0;
   for(let n=0;A.length&&n<9000;n++){const [f,i]=al();if(i===B)break;if(f>g[i]+h(i)+1e-3)continue;const x=i%W,z=i/W|0;for(let r=-1;r<=1;r++)for(let q=-1;q<=1;q++){if(!r&&!q||x+q<1||x+q>=W-1||z+r<1||z+r>=D-1)continue;const j=i+r*W+q;if(!bos(j)||r&&q&&(!bos(i+q)||!bos(i+r*W)))continue;const y=g[i]+(r&&q?1.414:1)*(dar(j)?2.2:1);if(y<g[j]-1e-4){g[j]=y;ge[j]=i;it([y+h(j),j])}}}
   if(ge[B]<0)return null;const Q=[];for(let i=B;i!==S&&i>=0;i=ge[i])Q.unshift([x0+i%W*AR_,z0+(i/W|0)*AR_]);Q.push([bx,bz]);const L=[];let p=[ax,az],i=0;while(i<Q.length){let j=Math.min(Q.length-1,i+14);while(j>i&&!acikMi(...p,...Q[j]))j--;L.push(p=Q[j]);i=j+1}return L},
  // k'nin (x,z)'ye giderken simdi yuruyecegi nokta
  ara=(k,x,z,dt)=>{let r=k.yr;if(!r||Math.hypot(r.x-x,r.z-z)>1.5||(r.t-=dt)<0){const d=acikMi(k.x,k.z,x,z);r=k.yr={x,z,t:d?1.2:4,L:d?null:dolas(k.x,k.z,x,z)}}if(!r.L)return [x,z];while(r.L.length>1&&Math.hypot(r.L[0][0]-k.x,r.L[0][1]-k.z)<.55)r.L.shift();return r.L.length>1?r.L[0]:[x,z]};
 const Y={o,uz,nok,basi,kis,get zm(){return zm},get s(){return s},
  // ekran kararir, yazi cikar, arada is yapilir
  karart(yazi,fn,sn=2){if(kar_)return;const e=document.createElement('div');e.style.cssText='position:fixed;inset:0;background:#070504;color:#f3e6cf;opacity:0;transition:opacity .8s;z-index:3;display:grid;place-items:center;font:400 clamp(26px,4vw,44px)/1.2 var(--bas);text-align:center;padding:24px';e.textContent=yazi;$('hud').prepend(e);kar_={t:0,fn,sn,e,f:0};P.hiz=0;requestAnimationFrame(()=>requestAnimationFrame(()=>e.style.opacity=1))},
  get karanlik(){return !!kar_},
  // koyluyu baska yere al; evi unutulmaz
  tasi(n,x,z,a,ot){if(!yer0.has(n))yer0.set(n,{x:n.x>4e3?n.x-5e3:n.x,z:n.z,a:n.a0,otr:n.otr,h:n.h,zz:n.zz,tar:n.tar,is:n.is});TUT.add(n);n.bos=0;o.evden(n);n.x=x;n.z=z;n.y=H(x,z);n.a=n.a0=a;n.yv=0;n.g=undefined;n.otr=ot?true:undefined;if(ot){n.h=.27;n.zz=.44}n.k.kok.position.set(x,n.y,z);n.k.kok.rotation.y=a},
  geri(n){const q=yer0.get(n);if(!q)return;yer0.delete(n);TUT.delete(n);Object.assign(n,{x:q.x,z:q.z,y:H(q.x,q.z),a:q.a,a0:q.a,otr:q.otr,h:q.h,zz:q.zz,yv:0,g:undefined});n.k.kok.position.set(n.x,n.y,n.z);n.k.kok.rotation.y=n.a},
  // yanlarinda kimse yokken yerine doner
  geriHepsi(){for(const n of [...yer0.keys()])Y.geri(n)},
  yuru(n,x,z,v,dt,dur=.4){let dx=x-n.x,dz=z-n.z,l=Math.hypot(dx,dz);if(l<dur){n.yv=0;n.yr=null;return true}[x,z]=ara(n,x,z,dt);dx=x-n.x;dz=z-n.z;l=Math.hypot(dx,dz);const m=Math.min(l,v*dt),a=Math.atan2(dx,dz);for(const [q,w] of [[0,1],[.6,.8],[-.6,.8],[1.2,.6],[-1.2,.6]]){const X=n.x+Math.sin(a+q)*m*w,Z=n.z+Math.cos(a+q)*m*w;if(gecer(X+Math.sin(a+q)*.35,Z+Math.cos(a+q)*.35)||!gecer(n.x,n.z)){n.x=X;n.z=Z;n.yh=n.a0=a+q;n.tk=0;break}/* kosede kaldi: yarim saniye sonra duvari siyirarak gecer, olmazsa yolu bastan arar */if(q===-1.2){n.tk=(n.tk||0)+dt;if(n.tk>.5)for(const w2 of [0,.8,-.8,1.6,-1.6,2.4,-2.4]){const X=n.x+Math.sin(a+w2)*m,Z=n.z+Math.cos(a+w2)*m;if(gecer(X,Z)){n.x=X;n.z=Z;n.yh=n.a0=a+w2;break}}if(n.tk>1.5){n.tk=.5;n.yr=null}}}n.yv=v;n.y=H(n.x,n.z);n.k.kok.position.set(n.x,n.y,n.z);return false},
  // suruden bir hayvan (x,z)'ye yurur; donen: hiz
  /* oyuncunun pesinden gelen hayvan bir engele takildi mi: uzakta ve bes saniyedir yerinde */
  takildi(k,s,dt){if(Math.hypot(k.x-P.x,k.z-P.z)<7||Math.hypot(k.x-(s.tkX??1e9),k.z-(s.tkZ??1e9))>.8){s.tkX=k.x;s.tkZ=k.z;s.tkT=0;return false}s.tkT+=dt;if(s.tkT<5)return false;s.tkT=0;return true},
  hayvan(k,x,z,v,dt,dur=.5){let dx=x-k.x,dz=z-k.z,l=Math.hypot(dx,dz);if(l<dur)return 0;[x,z]=ara(k,x,z,dt);dx=x-k.x;dz=z-k.z;const a=Math.atan2(dx,dz),m=v*dt;let f=Math.atan2(Math.sin(a-k.yon),Math.cos(a-k.yon));k.yon+=f*Math.min(1,dt*6);if(Math.abs(f)>1.6)return .4;for(const q of [0,.6,-.6,1.2,-1.2]){const X=k.x+Math.sin(k.yon+q)*m,Z=k.z+Math.cos(k.yon+q)*m;if(gecer(X,Z)||!gecer(k.x,k.z)){k.x=X;k.z=Z;return v}}return 0},
  pan(x,z){const dx=x-cam.position.x,dz=z-cam.position.z,e=cam.matrixWorld.elements,u=Math.hypot(dx,dz);return [u,kis((dx*e[0]+dz*e[2])/Math.max(1,u),-1,1)*.85]},
  // is yapma: egil, ses cikar, sonra
  yap(x,z,fn,sn=.75){P.topla=sn;P.hy=Math.atan2(x-P.x,z-P.z);s.is=sn*.55;s.fn=fn},
  konus(L,bek=0){let t=bek;for(const [ben,kim,y,sn_] of L){/* okunacak kadar dursun */const sn=Math.max(sn_||3.2,1.6+.075*y.length);soyle(ben?P:kisi(kim),y,sn,t);if(!ben)kisi(kim).el=Math.max(kisi(kim).el,t+3);t+=sn+.1}return t},
  ileri:()=>ileri(),tekrar:()=>gir(an),adimaGit:i=>gir(i),yaz:()=>o.yaz()};
 // gercek dovus adimi. q: yer() nerede baslar, r yaricap, suru() -> [sayi, KRT.gel ayari], geri: bayilinca ayilinan yer, bek, sonra soylenen
 Y.savas=q=>({kavga:1,...q,gir(s){s.f=0;s.bk=q.bek??1.2;if(!P.gopal)o.gopalVer();q.gir&&q.gir(s)},hedef:s=>s.f?null:nok(...q.yer()),
  gun(dt,s){q.gun&&q.gun(dt,s);if(P.bay||kar_)return false;if(!s.f){if(uz(...q.yer())<(q.r||18)&&(s.bk-=dt)<0){if(P.bin)o.inDir();const [n,a]=q.suru();/* her yenilgide biraz kolaylasir */if(KRT.gel(n,{...a,zor:(a.zor||1)*.85**(s.yn||0)})){s.f=1;q.basla&&q.basla(s)}else s.bk=1}return false}
   /* uzaklasip dagitirsan yeniden gelirler */if(!KRT.f){if(KRT.sonuc==='bitirdi')return (s.son=(s.son||0)+dt)>1.8;s.f=0;s.bk=3}return false},
  bayil(s){Y.karart('…',()=>{P.kov=false;KRT.bit();CAN.dol();const [x,z,a]=q.geri;o.koyB(x,z,a||0);s.f=0;s.bk=3.5;s.yn=(s.yn||0)+1;q.ayil&&q.ayil(s)},2);return true},cik(){if(KRT.f)KRT.kac();q.cik&&q.cik()}});
 // ---------------- bolumler
 const B=[...agilBolum(Y),...geceBolum(Y)];
 // Bolumler arasinda bekleme yoktur: biten bolumden birkac saniye sonra yenisi acilir. ARA (dakika) sifirdan buyuk yapilirsa bekleme geri gelir. 'cirokz': yeni bolumun acilacagi an (sn)
 const ARA=[0,0,0,0,0,0,0,0],simdi=()=>Math.floor(Date.now()/1000),kalan=()=>bn>=0&&bn<B.length?Math.max(0,Math.min(ARA[bn]*60,ILR.esya('cirokz')-simdi())):0;let bek=false,bT=0,dT=1;
 const A=()=>!bek&&bn>=0&&bn<B.length?B[bn].adim[an]:null,acik=()=>o.serbest()&&!!A();
 const hazir=()=>{const a=A();if(!a)return;for(const ad of a.kisiler||(a.kisi?[a.kisi]:[])){const n=kisi(ad);TUT.add(n);o.evden(n);if(!(s.kt&&s.kt.has(ad)))n.selam=false}};
 const gir=(i,sus)=>{const e=A();if(e&&e.cik)e.cik();for(const n of [...TUT])if(!yer0.has(n))TUT.delete(n);an=i;s={t:0,kt:new Set()};const a=A();if(!a)return;ILR.esyaKoy('cirokad',an);hazir();if(a.gir)a.gir(s);if(!sus){o.yeni();if(a.baslik||i===0)o.baslik()}};
 const ileri=()=>{const b=B[bn];if(an+1<b.adim.length){const y=b.adim[an+1],g=y.saat||b.saat,h=o.saat(),/* ayni gun icinde kararma yok, saat gozle gorulur akar; ucten cok saat atlanacaksa kararir */f=an===0&&g&&(h>g[1]+.6||h<g[0]-(y.saat?3:8));ses()&&ses().tamam();o.basladi&&o.basladi();if(f||y.karart)Y.karart(y.karart||b.vakit||'',()=>gir(an+1),2);else gir(an+1)}else bitir()};
 const bitir=()=>{const b=B[bn],e=A();if(e&&e.cik)e.cik();ILR.bitir(b.kod,b.xp);ILR.esyaKoy('cirok',bn+1);ILR.esyaKoy('cirokad',0);bn++;an=0;if(bn<B.length)ILR.esyaKoy('cirokz',simdi()+ARA[bn]*60);dunya();if(b.son)b.son();/* isi bitenler goz onunde kaybolmaz: oyuncu uzaklasinca doner */for(const n of yer0.keys())n.bos=1;o.bitti&&o.bitti();if(bn<B.length){for(const n of [...TUT])if(!yer0.has(n))TUT.delete(n);s={t:0,kt:new Set()};bek=true;/* bitis yazisi okunsun */bT=4;o.yeni()}else{for(const n of [...TUT])if(!yer0.has(n))TUT.delete(n);o.yeni()}ses()&&ses().muzik.vur('z1')};
 // kayda gore dunya: agil, surunun yeri, kopek, mesale
 const dunya=()=>{const n=ILR.esya('cirok');AGL.kur(n>=4?3:0,1);AGL.yigin(n>=4?6:22);AGL.iz(n>=1?1e3:0);AGL.yuk(0);AGL.ates.forEach((_,i)=>{if(n>=2&&i===0||n>=5)AGL.atesKoy(i,1);else AGL.atesKoy(i,0)});KUC.koy(n>=5?1:0);if(MSL.var)MSL.esya();const sv=kisi('sivan');if(n===8&&sv.otr){/* ates basinda oturuyor */}else if(n>=3&&n<=8&&n!==7)Y.tasi(sv,...o.yerler.sivan);else if(yer0.has(sv)&&n!==7)Y.geri(sv);if(n>=4)o.suruAgil(true);else o.suruAgil(false)};
 const S={B,Y,get var(){return acik()},get bolum(){return bn},get adim(){return an},get s(){return s},bitti:()=>bn>=B.length,/* dinlenme: yeni bolume kalan saniye */get ara(){return bek?kalan():0},get ad(){return bn>=0&&bn<B.length?B[bn].ad:''},
  // yonetici: bolume git
  git(i,j=0){const e=A();if(e&&e.cik)e.cik();for(const b of B)if(b.birak)b.birak();if(KRT.f)KRT.bit();P.kov=false;Y.geriHepsi();TUT.clear();ILR.esyaKoy('cirok',i);ILR.esyaKoy('cirokad',0);ILR.esyaKoy('cirokz',1);bek=false;o.basladi&&o.basladi();if(i>=4&&!MSL.var)MSL.ver();bn=i;an=0;dunya();gir(j)},
  tut:n=>TUT.has(n)&&acik()||yer0.has(n),
  kod:()=>{const a=A();if(!acik())return null;const b=B[bn];return an===0&&!a.saat?null:a.saat||b.saat||null},
  yazi(){const a=A();return a&&o.serbest()?[`Çîrok ${bn+1}/${B.length} · ${B[bn].ad}`,typeof a.yazi==='function'?a.yazi(s):a.yazi]:null},
  hedef(){const a=A();if(!a||kar_)return null;if(a.kisiler){let b=null,m=1e9;for(const ad of a.kisiler)if(!s.kt.has(ad)){const q=basi(kisi(ad)),u=uz(q[0],q[2]);if(u<m){m=u;b=q}}return b}if(a.kisi)return basi(kisi(a.kisi));return a.hedef?a.hedef(s):null},
  el(){const a=A();if(!acik()||kar_||s.fn||!a.el||P.bay)return null;const q=a.el(s);return q&&{t:'cr',y:q[0],yap:q[1]}},
  kullan(q){q.yap()},
  soz(n){const a=A();if(!acik()||!a)return null;if(a.kisi===n.ad&&!s.kd)return a.soz;if(a.kisiler&&a.kisiler.includes(n.ad)&&!s.kt.has(n.ad))return a.sozler[n.ad];return null},
  // konusma basladi: t saniye surer
  konustu(n,t){const a=A();if(!acik()||!a)return;if(a.kisi===n.ad&&!s.kd)s.kd=Math.max(.5,t-1.2);else if(a.kisiler&&a.kisiler.includes(n.ad)){s.kt.add(n.ad);o.yaz();if(s.kt.size>=a.kisiler.length)s.kd=Math.max(.5,t-1.2)}},
  // kurtlardan bayildi: bolum kendi yerinde ayiltir
  bayildi(){const a=A();return !!(acik()&&a&&a.bayil&&a.bayil(s))},kavga:()=>{const a=A();return !!(acik()&&a&&a.kavga)},/* konusma suruyor, kararma ya da iki bolum arasi */mesgul:()=>!!(bek||kar_||s.kd),
  gun(dt){if(!(dt>0))return;zm+=dt;const h=ILR.esya('cirok')+'|'+o.serbest();if(h!==anh){const yeni=!anh.endsWith('true');anh=h;if(o.serbest()&&(bn!==ILR.esya('cirok')||yeni)){const e=A();if(e&&e.cik)e.cik();bn=ILR.esya('cirok');/* ana gorevler yeni bitti: once bir nefes, bostan */if(!ILR.esya('cirokz'))ILR.esyaKoy('cirokz',bn||ILR.esya('cirokad')?1:simdi()+ARA[0]*60);bek=!ILR.esya('cirokad')&&kalan()>0;dunya();let i=Math.min(ILR.esya('cirokad'),bn<B.length?B[bn].adim.length-1:0);const a=bn<B.length&&B[bn].adim[i];if(a&&a.don!==undefined)i=a.don;an=0;if(!bek)gir(i,true);o.yeni()}}
   /* isi biten koyluler, oyuncu gormeden kendi yerine doner */if((dT-=dt)<0){dT=1;for(const [n,q] of [...yer0])if(n.bos&&(n.ad!=='sivan'||bn<3||n.otr)&&Math.hypot(n.x-P.x,n.z-P.z)>50&&Math.hypot(q.x-P.x,q.z-P.z)>50)Y.geri(n)}
   if(bek&&o.serbest()&&(bT-=dt)<0){bT=1;if(!kalan()){bek=false;gir(0,true);o.hazir&&o.hazir(B[bn].ad);o.baslik()}}
   AGL.gun(dt,zm,cam);
   if(kar_){kar_.t+=dt;if(kar_.f===0&&kar_.t>1){kar_.f=1;o.hepsiYerine();for(const n of [...yer0.keys()])if(n.bos&&n.ad!=='sivan')Y.geri(n);kar_.fn();o.saatAtla()}if(kar_.f===1&&kar_.t>kar_.sn){kar_.f=2;kar_.e.style.opacity=0}if(kar_.t>kar_.sn+.9){kar_.e.remove();kar_=null}P.hiz=0;if(kar_)return}
   const a=A();if(!acik()||!a)return;s.t+=dt;if(s.fn&&(s.is-=dt)<0){const f=s.fn;s.fn=null;f()}if(s.kd){if((s.kd-=dt)<=0){s.kd=0;const f=a.sonra;if(f&&f(s))return;ileri()}return}if(a.gun&&a.gun(dt,s))ileri()}};
 return S};
