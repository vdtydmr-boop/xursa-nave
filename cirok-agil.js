// Hikaye 1-4: kayip keci, kurt izleri, ates basinda masal ve ilk baskin, dagilan suru
export const agilBolum=Y=>{const {o,uz,nok,basi,kis}=Y,{P,E,H,SR,kisi,soyle,uyari,KRT,AGL,cam,gecer}=o,ses=()=>o.ses(),YR=o.yerler,KE=SR[1];
 // ---------------- 1. kayip keci
 const zil=(k,s,dt)=>{if((s.zT=(s.zT??.4)-dt)>0)return;const [u,p]=Y.pan(k.x,k.z),q=ses();s.zT=u<30?1.2+Math.random()*.9:1.7+Math.random()*1.3;if(!q||u>150)return;q.zil(1.5/(1+(u/16)**1.5),p);if(Math.random()<.22)q.mee(1.1/(1+(u/18)**1.6),true,p)};
 const keciKoy=()=>{const q=YR.keci[0];KE.oz=()=>0;KE.x=q[0];KE.z=q[1];KE.hiz=0},keciBirak=()=>{KE.oz=null;KE.dur=1};
 // keci cok geride kalirsa (yeniden acilis, isinlanma) oyuncunun arkasina gelir
 const keciYanina=zor=>{if(!zor&&uz(KE.x,KE.z)<25)return;for(let i=0;i<16;i++){const a=P.yon+Math.PI+(i%2?1:-1)*Math.ceil(i/2)*.35,x=P.x+Math.sin(a)*3,z=P.z+Math.cos(a)*3;if(gecer(x,z)){KE.oz=()=>0;KE.x=x;KE.z=z;KE.hiz=0;break}}};
 const B1={kod:'c1',ad:'Bizina winda',xp:60,saat:[9,12],vakit:'Roja din',adim:[
  {kisi:'sivan',yazi:'Here cem Şivan Keleş',soz:[[1,'Silav, Şivano! Tu çima xemgîn î?'],[0,'Ax, kuro! Bizineke min winda bûye.'],[0,'Zengilek di stûyê wê de ye. Guh bide zengil!'],[0,'Ber bi gund ve, li pala çiyê bigere.']]},
  {yazi:'Guh bide zengil, bizinê bibîne',gir(s){keciKoy();s.y=0;s.kac=0},
   hedef(s){const u=uz(KE.x,KE.z);return s.t>80||u<9?nok(KE.x,KE.z,1.3):u>62?nok(...YR.keciYol):null},
   el(){return uz(KE.x,KE.z)<2.3&&!P.bin?['Bizinê bigire',()=>Y.yap(KE.x,KE.z,()=>{const q=ses();q&&(q.zil(1,0),q.mee(1,true,0));Y.ileri()})]:null},
   gun(dt,s){zil(KE,s,dt);const u=uz(KE.x,KE.z);if(!s.g&&u<9&&!P.bin&&(P.gh||P.hiz)>2.6&&s.kac<2){/* kosarak gelirsen urker, oteki kayanin yanina kacar */s.g=1;s.kac++;const q=ses();q&&q.mee(1,true,0);soyle(P,'Hêdî, hêdî! Bizin ditirse.',2.4)}
    KE.oz=(k,d)=>{if(!s.g)return 0;const h=YR.keci[s.kac],v=Y.hayvan(k,h[0],h[1],4.6,d);if(!v)s.g=0;return v}},cik(){}},
  /* yarida kalinca keci kaybolmaz: oyuncunun arkasinda bekler */{yazi:'Bizinê bîne cem kerî',gir(){keciYanina()},hedef:()=>basi(kisi('sivan')),
   gun(dt,s){zil(KE,s,dt);const u=uz(KE.x,KE.z);KE.oz=(k,d)=>{const r=Math.hypot(P.x-k.x,P.z-k.z);if(r>30)return 0;return r>2.6?Y.hayvan(k,P.x,P.z,kis(r*.75,1.2,P.bin?7.5:5),d,2):0};/* geride kalan ya da duvara takilan keci birkac saniye sonra yetisir */if(u>70||Y.takildi(KE,s,dt))keciYanina(1);else if(u>30&&(s.uT=(s.uT||0)-dt)<0){s.uT=14;uyari('Bizin li paş ma')}return Math.hypot(KE.x-SR[0].x,KE.z-SR[0].z)<13||Math.hypot(KE.x-kisi('sivan').x,KE.z-kisi('sivan').z)<8},cik(){keciBirak()}},
  {kisi:'sivan',yazi:'Bi Şivan re biaxive',soz:[[0,'Destxweş, Qawreş! Te bizina min anî.'],[0,'Lê li vir binêre… Ev şopên gur in.'],[1,'Gur? Ewqas nêzîkî gund?'],[0,'Apo Silêman ji şopan fêm dike. Here cem wî.']]}]};
 // ---------------- 2. kurt izleri: Apo Sileman'la birlikte, dort durak
 const apo=()=>kisi('kal'),IY=YR.izYol,apoGun=(dt,s,h)=>{const n=apo();if(n.el>0){n.yv=0;return}const r=Math.hypot(P.x-n.x,P.z-n.z),q=Math.hypot(h[0]-n.x,h[1]-n.z);/* Apo onden gider, cok uzaklasirsan bekler */if(q>2.2&&(r<13||Math.hypot(P.x-h[0],P.z-h[1])<q))Y.yuru(n,h[0]+1.1,h[1]+.8,r<4?2.3:1.7,dt,1.4);else{n.yv=0;n.a0=Math.atan2(h[0]-n.x,h[1]-n.z)}};
 const durak=(i,yazi,el,soz)=>({yazi,don:1,gir(s){const n=apo();if(uz(n.x,n.z)>60||Math.hypot(n.x-IY[i][0],n.z-IY[i][1])>90){const q=IY[Math.max(0,i-1)];Y.tasi(n,q[0]+1.3,q[1]+1,0)}else Y.tasi(n,n.x,n.z,n.a)},hedef:()=>nok(...IY[i],1),el:s=>!s.ok&&!P.bin&&uz(...IY[i])<2.4?[el,()=>Y.yap(...IY[i],()=>{s.ok=1;s.kd=Y.konus(soz)},.9)]:null,gun(dt,s){apoGun(dt,s,IY[i])}});
 const B2={kod:'c2',ad:'Şopên gur',xp:60,saat:[10,14],vakit:'Roja din',adim:[
  {kisi:'kal',yazi:'Here cem Apo Silêman',soz:[[1,'Apo, Şivan şopên gur dîtin.'],[0,'Hê? Çend sal in gur nehatine vê derê.'],[0,'Were em bi hev re li şopan binêrin.'],[0,'Bêdeng be, çavên te li erdê bin.']]},
  durak(0,'Şopan bişopîne','Li şopê binêre',[[0,'kal','Ev şop teze ye. Şevê din derbas bûne.',3.4],[1,'','Çend heb in, Apo?',2.2],[0,'kal','Çar, belkî pênc. Yek ji wan pir mezin e.',3.6]]),
  durak(1,'Li ber keviran bigere','Hiriyê hilde',[[1,'','Hirî ye! Hiriya mihan.',2.4],[0,'kal','Belê. Ew ji bo pez tên, ne ji bo te.',3.6],[0,'kal','Gur ji mirov ditirse. Lê birçîbûn ji tirsê mezintir e.',4.2]]),
  {yazi:'Bi Apo re hilkişe jor',don:1,gir(s){Y.tasi(apo(),apo().x,apo().z,apo().a)},hedef:()=>nok(...IY[2],1.2),
   gun(dt,s){const h=IY[2],n=apo();if(!s.g){apoGun(dt,s,h);if(uz(...h)<7){s.g=.01;const q=YR.reis,k=KRT.goz(...q);s.k=k;n.el=0;Y.konus([[0,'kal','Hişş! Li wir binêre…',2.6]]);const [,p]=Y.pan(...q);ses()&&ses().kurtSes(1.1,.9,p)}return false}
    s.g+=dt;const q=YR.reis;n.yv=0;n.a0=Math.atan2(q[0]-n.x,q[1]-n.z);if(s.g>3.2&&!s.b){s.b=1;Y.konus([[1,'','Wey… Çi qas mezin e!',2.4],[0,'kal','Ew reîsê wan e. Rojekê tu yê bi wî re rû bi rû bimînî.',4]])}if(s.g>6.5||uz(...q)<13)KRT.gozBit();return s.g>12.5},cik(){KRT.gozBit()}},
  {kisi:'kal',yazi:'Bi Apo Silêman re biaxive',gir(){Y.tasi(apo(),apo().x,apo().z,apo().a)},soz:[[1,'Apo, em ê çi bikin?'],[0,'Gopalê xwe ji destê xwe bernede, Qawreş.'],[0,'Îşev cîranan li ber êgir kom bike. Ez ê çîrokekê bêjim.']]}]};
 // ---------------- 3. ates basinda Mir Mih masali
 const OT=YR.oturma,F=()=>AGL.ates[0],yuzu=(x,z)=>Math.atan2(F().x-x,F().z-z),DN=[['kal',0],['g1',1],['sor',2],['sivan',4]];
 const YER_G=[AGL.kapiY()[0]-2,AGL.kapiY()[1]+1],meclis=(ot=true)=>{for(const [ad,i] of DN){let [x,z]=OT[i];const a=yuzu(x,z);/* ayakta: tasin onunde, ustunde degil */if(!ot){x+=Math.sin(a)*.6;z+=Math.cos(a)*.6}Y.tasi(kisi(ad),x,z,a,ot)}AGL.atesKoy(0,2,0)},
  oturt=()=>{const [x,z]=OT[5];P.otur={t:0,kev:1,b:1e9,x:x-Math.sin(yuzu(x,z))*.1,z:z-Math.cos(yuzu(x,z))*.1,y:H(x,z),ky:H(x,z),h:.27};P.x=x;P.z=z;P.y=H(x,z);P.yon=yuzu(x,z);P.hiz=0;P.vy=0;o.bakKoy(P.yon);ses()&&ses().kopar()};
 // masal surerken kalkan yeniden oturabilir
 Y.yerine=()=>!P.otur&&uz(...OT[5])<1.9?['Li ber êgir rûne',oturt]:null;
 // Apo Sileman'in anlattigi: Mir Mih, olumsuz yer arayan genc (eski bir Ezidi Kurt masali; ana cizgisi kaynaktan, sozler bizim). [kim, soz, saniye, olay]
 const CR=[['kal','Guh bidin min. Îşev ez ê çîroka Mîr Mih bêjim. Çîrokeke kevn a Êzîdiyan e.',4.8],
  ['kal','Mîr Mih rojekê miriyek dît. Pirsî: «Ev çi ye?» Gotin: «Mirin e. Wê were ser me hemûyan.»',5.6],
  ['kal','Got: «Ez naxwazim bimirim. Ez ê herim cihekî ku mirin lê tune be.» Û da rê.',5.2],
  ['sor','Ma cihekî wisa heye?',2.2],
  ['kal','Gelek geriya. Rojekê xezalek derket pêşiya wî. Da dû wê… û gihîşt geliyekî wek bihiştê.',5.6],
  ['kal','Li wir Felek hebû. Got: «Li vir bimîne, tu namirî. Lê tu carî dernekeve ser Girê Nalînan!»',5.6],
  ['g1','Derket, ne wisa?',2],
  ['kal','Kes nizane çend sal derbas bûn. Rojekê derket ser gir… û bîra mala xwe kir.',5.2],
  ['kal','Felek sê sêv dan wî, got: «Heke tu herî, van sêvan nede tu kesî.»',4.8],
  ['kal','Vegeriya gundê xwe. Kesî ew nas nedikir. Lê sêvek da zarokekî birçî, yek da kalekî nexweş…',5.6],
  ['sor','Û ya sêyem?',2],
  ['kal','Ya sêyem jî da. Hingê mirin hat. Mîr Mih got: «Cihê bê mirin, cihê bê mirov bû.»',5.6],
  ['kal','Loma em îşev li ber êgir bi hev re ne. Mirov bi tenê…',4,1],
  ['sor','Ev… ev çi deng bû?',2.4],
  ['kal','Bêdeng bin. Ev gur in, û nêzîk in.',3.6]];
 let sozE=null;const sozY=q=>{if(!sozE){sozE=document.createElement('div');sozE.id='sozC';document.getElementById('hud').append(sozE);const st=document.createElement('style');st.textContent='#sozC{position:absolute;left:0;right:0;bottom:clamp(84px,19vh,170px);margin-inline:auto;width:max-content;max-width:min(92vw,900px);text-align:center;font:400 clamp(21px,2.6vw,34px)/1.3 var(--bas);color:#ffe9c4;text-shadow:0 2px 10px #000c,0 0 2px #000;transition:opacity .5s;pointer-events:none;white-space:pre-line}@media(max-height:480px){#sozC{bottom:64px}}';document.head.append(st)}const y=q?o.adla(q.join('\n')):'';if(sozE.y===y)return;sozE.y=y;sozE.style.opacity=0;setTimeout(()=>{if(sozE.y!==y)return;sozE.textContent=y;sozE.style.opacity=y?1:0},y?260:0)};
 // masal yazisi: konusanin adi, bir onceki soz soluk, simdiki soz buyuk. Yavas akar; E ile oyuncu gecirir
 let ctE=null;const masalY=(kim,y,once)=>{if(!ctE){ctE=document.createElement('div');ctE.id='ctC';ctE.innerHTML='<small></small><p></p><b></b>';ctE.setAttribute('aria-live','polite');document.getElementById('hud').append(ctE);const st=document.createElement('style');st.textContent='#ctC{position:absolute;left:0;right:0;bottom:calc(var(--ke) + 54px);margin-inline:auto;box-sizing:border-box;width:min(820px,calc(100vw - 2*var(--b) - 4*var(--ke) - 16px));padding:8px 20px 10px;border-radius:16px;background:#17120be0;box-shadow:inset 0 0 0 1px #e0b87840;color:#fff3dc;text-align:center;text-shadow:none;pointer-events:none}#ctC[hidden]{display:none}.msl #erk,.msl #fcp,.msl #env,.msl #drs{visibility:hidden}#ctC small{display:block;font:600 14px/1.2 system-ui,sans-serif;color:#e0b878}#ctC p{display:none}#ctC b{display:block;margin-top:3px;font-weight:500;font-size:clamp(18px,1.6vw,22px);line-height:1.34}@media(max-width:620px){#ctC{width:calc(100vw - 24px)}}@media(max-height:480px){#ctC{bottom:auto;top:max(10px,env(safe-area-inset-top));width:min(560px,calc(100vw - 420px));padding:8px 16px 10px}#ctC p{display:none}#ctC b{font-size:18px;line-height:1.32}}';document.head.append(st)}ctE.hidden=!y;/* masal surerken gorev kutusu ve puan dugmesi gizli */document.getElementById('hud').classList.toggle('msl',!!y);if(!y)return;ctE.children[0].textContent=o.adN?o.adN(kim):'';ctE.children[1].textContent=once?o.adla(once):'';ctE.children[2].textContent=o.adla(y)};
 Y.sozY=sozY;Y.meclis=meclis;Y.oturt=oturt;Y.otYer=OT[5];
 const B3={kod:'c3',ad:'Çîroka Mîr Mih',xp:60,saat:[17.2,18.4],vakit:'Ber êvarê',adim:[
  {kisiler:['g1','sor'],saat:[17,18.4],yazi:s=>`Gazî cîranan bike <i>${s.kt?s.kt.size:0}/2</i>`,sozler:{g1:[[1,'Serhat, îşev were ber êgir!'],[0,'Çîrok heye? Ez ê bêm!']],sor:[[1,'Mihammet, îşev em li ber êgir kom dibin.'],[0,'Baş e, ez ê çayê bînim.']]}},
  {yazi:'Li rojhilatê gund, here ber êgir',gir(){AGL.atesKoy(0,1);const m=ses()&&ses().muzik;m&&m.hazirla('g1')},hedef:()=>nok(F().x,F().z,1.4),gun:()=>uz(F().x,F().z)<13},
  {yazi:'Li ber êgir rûne',karart:'Şev',don:1,saat:[20.6,21.6],gir(){if(P.bin)o.inDir();meclis();const a=yuzu(...OT[5]);o.koyB(OT[5][0]-Math.sin(a)*2.6,OT[5][1]-Math.cos(a)*2.6,a);const m=ses()&&ses().muzik;m&&m.hazirla('g1')},hedef:()=>nok(...OT[5],1),el:()=>uz(...OT[5])<1.9?['Li ber êgir rûne',()=>{oturt();Y.ileri()}]:null},
  // E sonraki soze gecer; masalin sonunda gercek kurtlar ulur, ates sinip yeniden parlar
  {yazi:'Guh bide çîrokê',don:1,saat:[20.6,22.5],gir(s){meclis();if(!P.otur)oturt();s.i=-1;s.v=.7;const m=ses()&&ses().muzik;m&&m.vur('g1')},hedef:()=>null,
   el:s=>Y.yerine()||(s.i>=0&&s.i<CR.length?['Paşê çi bû?',()=>{/* cift basmak iki soz atlamasin */if(s.v<s.sn-.9)s.v=0}]:null),
   gun(dt,s){kisi('kal').t+=dt*.8;if((s.v-=dt)>0)return false;if(++s.i>=CR.length)return true;const [kim,y,sn_,ol]=CR[s.i],sn=s.sn=Math.max(sn_,2.6+.105*y.length),n=kisi(kim);masalY(kim,y,s.i?CR[s.i-1][1]:'');n.el=Math.max(n.el,3);n.k.kon=Math.min(sn-1,.5+y.length*.065);s.v=sn+.15;
    if(ol){const q=ses();s.v+=2.2;if(q){q.muzik&&q.muzik.kes();q.kurtSes(1.3,1,.75);setTimeout(()=>q.kurtSes(.9,.94,-.6),1500)}}
    if(s.i===8){const m=ses()&&ses().muzik;m&&m.vur('g2')}return false},cik(){masalY();if(P.otur&&P.otur.kev)o.kalk()}},
  // masaldan cikip gercege: iki kurt atesin cevresine iner
  Y.savas({yazi:'Gur hatin! Li ber wan raweste',don:4,saat:[20.6,23],bek:1.4,r:16,yer:()=>[F().x,F().z],geri:[YER_G[0],YER_G[1],0],suru:()=>[2,{uz:20,yon:-2.2,zor:.8}],
   gir(){meclis(false);Y.konus([[0,'kal','Rabin! Gur hatin ser me!',2.4]])},basla(){soyle(kisi('g1'),'Qawreş! Li pişt te ye!',2.4,3)},ayil(){soyle(kisi('kal'),'Rabe, Qawreş! Hîn neqediyaye.',3,1.2)}}),
  {kisi:'kal',don:5,yazi:'Bi Apo Silêman re biaxive',saat:[20.6,23],gir(){meclis(false)},soz:[[1,'Ew ji êgir jî natirsin, Apo!'],[0,'Birçî ne, Qawreş. Ev tenê destpêk bû.'],[0,'Reîs hîn li çiyê ye. Sibê zû here cem Şivan.']],sonra(){Y.karart('Sibeha din',()=>{Y.geriHepsi();AGL.atesKoy(0,1);Y.ileri()},2);return true}}]};
 // ---------------- 4. dagilan suru: komsular duvari orerken uc obek koyunu agila sur; ikinci obekte kurtlar bekler
 const kapi=AGL.kapiY(),/* yerler acik arazidir, kapiya dogrudan yol vardir (izgarayla olculdu) */OB=[{y:[210,-322],i:[2,3,4],yol:[]},{y:[246,-376],i:[5,7,8],yol:[[212,-353],[203,-347]]},{y:[150,-382],i:[9,10,0],yol:[]}],
  isci=()=>{const L=[['hesen',2.2],['sor',3.3],['g1',1.2]];for(const [ad,a] of L){const r=AGL.r+1.5,x=AGL.x+Math.sin(a)*r,z=AGL.z+Math.cos(a)*r;Y.tasi(kisi(ad),x,z,a+Math.PI)}},
  // surulen koyun: yol noktalari, kapi, agilin ici. Takilir ya da cok gecikirse goz onunde degilken iceri alinir
  sur=(b,k,j)=>{const L=[...b.yol,kapi,[AGL.x+Math.sin(k.b0)*3.2,AGL.z+Math.cos(k.b0)*3.2]];let n=0,t=0;k.oz=(k,d)=>{t+=d;if(n>=L.length)return 0;const [x,z]=L[n],ic=n>=L.length-1;if(t>45&&uz(k.x,k.z)>18){n=L.length;k.x=AGL.x+Math.sin(k.b0)*3.2;k.z=AGL.z+Math.cos(k.b0)*3.2;return 0}if(Math.hypot(x-k.x,z-k.z)<(ic?.8:1.9)){n++;return 1}return t<j*.35?0:Y.hayvan(k,x,z,3.9+.3*(j%3),d,.4)}},
  obekKoy=()=>OB.forEach(b=>{b.ok=false;b.i.forEach((n,j)=>{const k=SR[n],a=j*2.1+.4;k.b0=n*2.4;k.x=b.y[0]+Math.sin(a)*1.5;k.z=b.y[1]+Math.cos(a)*1.5;k.yon=a*1.7;k.hiz=0;k.oz=()=>0})}),
  keriBirak=()=>{for(const b of OB)for(const n of b.i)SR[n].oz=null},yakinOb=()=>OB.filter(b=>!b.ok).sort((a,b)=>uz(...a.y)-uz(...b.y))[0];
 const B4={kod:'c4',ad:'Keriyê belavbûyî',xp:90,saat:[7.6,12],vakit:'Sibeha din',adim:[
  {kisi:'sivan',yazi:'Li rojhilatê gund, here cem Şivan',saat:[7.6,11],gir(){AGL.kur(2,.3);AGL.atesKoy(0,1);isci();obekKoy()},soz:[[0,'Rojbaş, kuro! Cîran ji berbangê ve dîwarê axilê çêdikin.'],[0,'Lê şevê din kerî ji tirsa guran belav bû.'],[0,'Sê kom man li çiyê. Bajo axilê, berî ku gur wan bibînin!']]},
  {yazi:s=>s.k?'Guran ji pez dûr bixe!':`Pezê belavbûyî bajo axilê <i>${s.n||0}/3</i>`,don:1,kavga:1,saat:[7.6,12],gir(s){s.n=0;s.k=0;s.kt_=0;AGL.kur(2,.3);isci();obekKoy();if(!P.gopal)o.gopalVer()},
   hedef(s){if(s.k===2)return null;const b=yakinOb();return b&&nok(...b.y,1.2)},
   el(s){const b=yakinOb();return b&&!s.k&&!P.bin&&uz(...b.y)<5.5?['Pêz bajo axilê',()=>Y.yap(...b.y,()=>{b.ok=true;s.n++;b.i.forEach((n,j)=>sur(b,SR[n],j));soyle(P,['Hoş! Hoş! De bajon!','Brrr! Ber bi malê ve!','De yallah, hoş!'][s.n-1],2.2);const q=ses();if(q)for(let i=0;i<3;i++)setTimeout(()=>q.mee(1,i===1,0),i*260);AGL.kur(2,.3+.7*s.n/3);o.yaz()},.7)]:null},
   gun(dt,s){const b=yakinOb();
    if((s.m=(s.m||2)-dt)<0){s.m=3+Math.random()*3;if(b){const [r,p]=Y.pan(...b.y),q=ses();q&&r<90&&q.mee(1.2/(1+(r/24)**1.5),false,p)}}
    // ikinci obek: kurtlar koyunlardan once oyuncuyu gorur
    if(s.n===1&&!s.kt_&&!s.k&&b&&uz(...b.y)<21&&!P.bay&&!Y.karanlik){if(P.bin)o.inDir();if(KRT.gel(2,{uz:17,yon:Math.atan2(b.y[0]-P.x,b.y[1]-P.z)+.5})){s.k=2;o.yaz();Y.konus([[1,'','Gur! Li dû pez in!',2.2]])}}
    if(s.k&&!KRT.f&&!P.bay&&!Y.karanlik){s.k=0;if(KRT.sonuc==='bitirdi')s.kt_=1;o.yaz()}
    return s.n>=3&&(s.son=(s.son||0)+dt)>1.5},
   bayil(s){Y.karart('…',()=>{P.kov=false;KRT.bit();CAN.dol();o.koyB(kapi[0]-2,kapi[1]+1,0);s.k=0;soyle(kisi('sivan'),'Rabe, kuro! Pez hîn li çiyê ye.',3,1.2)},2);return true},cik(){if(KRT.f)KRT.kac()}},
  {kisi:'sivan',yazi:'Vegere cem Şivan',don:1,saat:[7.6,12],gir(){AGL.kur(3,1)},soz:[[0,'Hemû hatin! Dîwar jî temam bû.'],[1,'Ev pertal ji bo çi ne, Şivano?'],[0,'Gur ji tiştên ku li ber bayê dihejin ditirse.'],[0,'Ha ji te re meşaleyek. Tu yê şevê hewceyî wê bibî.']],sonra(){o.MSL.ver();uyari('Meşale di destê te de ye')}}],son(){keriBirak();o.suruAgil(true);Y.tasi(kisi('sivan'),...YR.sivan)},birak:keriBirak};
 return [B1,B2,B3,B4]};
