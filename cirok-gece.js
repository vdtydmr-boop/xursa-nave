// Hikaye 5-8: bekci kopek, kurt gecesi, safakta kayip kuzu, senin hikayen
export const geceBolum=Y=>{const {o,uz,nok,basi,kis}=Y,{P,E,H,SR,kisi,soyle,uyari,KRT,AGL,KUC,MSL,ILR,CAN,cam}=o,ses=()=>o.ses(),YR=o.yerler,kapi=AGL.kapiY(),acf=a=>Math.atan2(Math.sin(a),Math.cos(a));
 // ---------------- 5. bekci kopek
 const xoce=()=>kisi('v3'),besle=(yazi,el,son)=>({yazi,don:2,hedef:()=>[KUC.x,KUC.y+.9,KUC.z],gir(){KUC.koy(1)},el:()=>!P.bin&&uz(KUC.x,KUC.z)<2.1?[el,()=>{KUC.ye=3.4;Y.yap(KUC.x,KUC.z,son)}]:null});
 const B5={kod:'c5',ad:'Kûçikê pez',xp:70,saat:[9,13],vakit:'Çend roj şûnda',adim:[
  {kisi:'v3',yazi:'Ji bo kûçikekî here cem Xoce',soz:[[1,'Xoce, axila me çêbû. Lê parêzvan tune.'],[0,'Kûçikên min dilêr in, te bi çavên xwe dît!'],[0,'Va ye çêlikek. Bav û kalên wî bi guran re şer kirine.'],[0,'Nan bidê, dengê xwe nîşan bidê. Ew ê te bernede.']],sonra(){KUC.koy(1);KUC.x=xoce().x+1.4;KUC.z=xoce().z+1;KUC.yanina();KUC.havla(.8)}},
  {kisi:'bibi',yazi:'Ji Bibi nan bixwaze',don:0,gir(){KUC.koy(1)},soz:[[1,'Bibi, ji bo vî çêlikî nan heye?'],[0,'Wey, çi qas şirîn e! Nanê germ û mast heye.'],[0,'Bila bixwe û mezin bibe.']]},
  besle('Nan bide çêlikê','Nan bide çêlikê',()=>{uyari('Çêlik ji te hez kir');KUC.havla(.8);s5()}),
  {yazi:'Çêlik tiştek bihîst! Li pey wî here',don:2,gir(s){KUC.koy(1);let m=1e9;YR.kopekYol.forEach((q,i)=>{const u=Math.hypot(q[0]-KUC.x,q[1]-KUC.z);if(u<m){m=u;s.i=i}});s.dT=0;soyle(P,'Çi bû? Te çi bihîst?',2.4,.6);KUC.havla(1)},hedef:()=>nok(KUC.x,KUC.z,1),
   gun(dt,s){/* yavru yolu izler, uzaklasinca durup havlar */const L=YR.kopekYol,u=uz(KUC.x,KUC.z),q=L[s.i],d=Math.hypot(KUC.x-q[0],KUC.z-q[1]),bit=s.i===L.length-1;if(d<1.6&&!bit){s.i++;s.dT=0}const v=bit&&d<2,yur=u<16&&!v;KUC.hedef=yur?[q[0],q[1],.4]:[KUC.x,KUC.z,.7];
    // bir yere takilirsa sonraki noktaya gecer
    if(yur&&KUC.hiz<.6?(s.dT+=dt)>2.5:(s.dT=0)){s.dT=0;KUC.x=q[0];KUC.z=q[1]}
    if((s.hT=(s.hT||1)-dt)<0){s.hT=1.6+Math.random()*2;KUC.havla(.9)}return v&&u<7},cik(){KUC.hedef=null}},
  {kisi:'sivan',yazi:'Bi Şivan re biaxive',don:3,gir(){KUC.koy(1)},soz:[[1,'Şivano, çêlik ber bi çiyê ve direye.'],[0,'Bêhna guran hatiye wî. Ew nêzîk in.'],[0,'Aferîn jê re! Çend hefteyên din ew ê mezin bibe.']],sonra(){Y.karart('Kûçik mezin dibe…',()=>{KUC.koy(2);KUC.yanina();Y.ileri()},2.6);return true}}]};
 const s5=()=>Y.ileri();
 // ---------------- 6. kurt gecesi: uc dalga. Kurt duvara gelir, hirlar, atlarsa suru urker. Pay bitince suru dagilir, dalga yeniden baslar
 const G={d:0,pay:100,ara:0,son:-1},PEZ=()=>SR,DAL=[[2,1.35],[3,1.75],[4,1.55]],yanik=()=>AGL.ates.filter(f=>f.yan).length;
 const urk=(x,z)=>{for(const k of PEZ()){const a=Math.atan2(k.x-x,k.z-z)+(Math.random()-.5),r=2+Math.random()*2.6;k.b={x:AGL.x+Math.sin(a)*r,z:AGL.z+Math.cos(a)*r};k.dur=0;k.bek=Math.random()*.3;k.hz=3.4}const q=ses();if(q)for(let i=0;i<3;i++)setTimeout(()=>q.mee(.9,i===1),i*170)};
 // kurdun agildaki hedefi: yanan atesin yanindan gecmez
 const agilSec=k=>{const a0=Math.atan2(k.x-AGL.x,k.z-AGL.z);if(Math.hypot(P.x-k.x,P.z-k.z)<5.5&&Math.random()<.65&&!P.bay)return null;for(const q of [0,.35,-.35,.7,-.7,1.05,-1.05]){const a=a0+q,x=AGL.x+Math.sin(a)*(AGL.r+1.0),z=AGL.z+Math.cos(a)*(AGL.r+1.0);if(AGL.ates.some(f=>f.yan&&Math.hypot(f.x-x,f.z-z)<5.4)||!o.gecer(x,z))continue;return {x,z,var:()=>true,isir(){G.pay=Math.max(0,G.pay-13);urk(x,z);o.yaz();const s=ses();s&&s.tok(.8,1);if(G.pay>0&&Math.random()<.5)soyle(kisi('sivan'),G.pay<45?'Pez ditirse! Zû be!':'Gurek li ber dîwêr e!',2,0,1)}}}return 'yok'};
 const besT=f=>f.yan?'Êzing bavêje êgir':'Êgir vêxe',atesEl=(s,yeter)=>{if(P.bin)return null;for(const f of AGL.ates)if(uz(f.x,f.z)<2&&(!f.yan||f.sur<yeter))return [besT(f),()=>Y.yap(f.x,f.z,()=>{AGL.atesKoy(f.i,2,100);const q=ses();q&&(q.adim('yaprak'),q.kopar&&q.kopar());if(MSL.var&&MSL.sur()<90)MSL.tazele();if(s.at)s.at();o.yaz()})];return null};
 const enSonuk=()=>AGL.ates.filter(f=>!f.yan).sort((a,b)=>uz(a.x,a.z)-uz(b.x,b.z))[0];
 const dalga=()=>{const [n,a]=DAL[Math.min(G.d,2)];return KRT.gel(n,{yon:a+(Math.random()-.5)*.3,uz:34,mer:{x:AGL.x,z:AGL.z,r:AGL.r,sec:agilSec}})};
 const B6={kod:'c6',ad:'Şeva guran',xp:150,saat:[18,19.3],vakit:'Ber êvarê',adim:[
  {kisi:'sivan',yazi:'Ber êvarê here axilê',saat:[17.8,19],gir(){o.suruAgil(true)},soz:[[0,'Kerî di axilê de ye. Îşev ew ê werin, ez dizanim.'],[1,'Ez amade me, Şivano.'],[0,'Pêşî her sê êgiran vêxe. Nehêle vemirin!'],[0,'Gur bên ber dîwêr, bi gopal û keviran dûr bixe. Nekuje, bitirsîne.']]},
  {yazi:()=>`Êgiran vêxe <i>${yanik()}/3</i>`,saat:[18.4,19.6],gir(){AGL.ates.forEach((_,i)=>AGL.atesKoy(i,1));o.SLH.say()<5&&o.SLH.ver(8);if(!P.gopal)o.gopalVer();if(!MSL.var)MSL.ver()},hedef(){const f=enSonuk();return f&&nok(f.x,f.z,1.2)},el:s=>atesEl(s,0),gun:()=>yanik()>=3},
  {yazi:()=>G.ara>0&&G.d?`Bêhna xwe vede, êgiran xurt bike <i>${G.d}/3</i>`:`Kerî biparêze! <i>${Math.min(3,G.d+1)}/3 · pez %${G.pay}</i>`,karart:'Şev',don:1,saat:[21.2,24.5],baslik:1,kavga:1,
   gir(){G.d=0;G.pay=100;G.ara=5;G.f=0;AGL.ates.forEach((_,i)=>AGL.atesKoy(i,2,100+i*12));if(P.bin)o.inDir();o.suruAgil(true);Y.konus([[0,'sivan','Bêdeng be… Guh bide.',2.6]],1.4)},
   hedef(){const f=enSonuk();return f?nok(f.x,f.z,1.2):null},el:s=>atesEl(s,62),
   gun(dt,s){for(const f of AGL.ates)if(f.yan&&(f.sur-=dt)<=0){AGL.atesKoy(f.i,1);uyari('Êgirek vemirî!')}
    if(P.bay)return false;if(G.pay<=0){G.pay=60;G.f=0;G.ara=7;KRT.kac();soyle(kisi('sivan'),'Pez belav bû! Em wan dîsa kom bikin!',3);Y.karart('Kerî dîsa kom dibe…',()=>{KRT.bit();P.kov=false;o.suruAgil(true);AGL.ates.forEach((_,i)=>AGL.atesKoy(i,2,90))},2);return false}
    if(!G.f){if(G.d>=3)return (G.ara-=dt)<8;if((G.ara-=dt)<=0){if(dalga()){G.f=1;G.t=0;o.yaz()}else G.ara=2}return false}
    G.t+=dt;if(!KRT.f){G.f=0;G.d++;G.ara=11;if(G.d<3){Y.konus(G.d===1?[[0,'sivan','Ew çûn… lê reîs hîn li derve ye.',3]]:[[1,'','Gelek man, Şivano?',2],[0,'sivan','Careke din. Ya dijwar ev e!',2.8]],.8);o.yaz()}}return false},
   bayil(){Y.karart('…',()=>{P.kov=false;KRT.bit();CAN.dol();const f=AGL.ates[0];o.koyB(f.x+2,f.z+1,0);G.f=0;G.ara=6;G.pay=Math.max(50,G.pay);AGL.ates.forEach((_,i)=>AGL.atesKoy(i,2,100));soyle(kisi('sivan'),'Rabe, kuro! Hîn şev neqediyaye.',3,1.2)},2);return true},cik(){for(const k of PEZ())k.hz=0;if(KRT.f)KRT.kac()}},
  {kisi:'sivan',yazi:'Bi Şivan re biaxive',karart:'Berbang',don:2,saat:[5.6,6.4],gir(){AGL.ates.forEach((_,i)=>AGL.atesKoy(i,1));kuzuKoy(true)},soz:[[0,'Berbang e! Me kir, kuro, me kir!'],[1,'Hemû pez li vir in?'],[0,'Bisekine… Yek, du… Berxikek kêm e!']]}]};
 // ---------------- 7. safakta kayip kuzu
 const KZ=SR[6],kuzuKoy=v=>{if(v){KZ.oz=()=>0;KZ.k.kok.scale.setScalar(.56);KZ.x=YR.kuzu[0];KZ.z=YR.kuzu[1];KZ.hiz=0}else{KZ.oz=null;KZ.k.kok.scale.setScalar(KZ.s0);KZ.tas=false;o.suruAgil(true)}};KZ.s0=KZ.k.kok.scale.x;
 // kucakta: boynun arkasinda, iki omuza yatik
 KZ.koy=()=>{const k=o.O().kok,a=P.yon;KZ.x=P.x;KZ.z=P.z;KZ.k.kok.position.set(P.x-Math.sin(a)*.10,k.position.y+1.30,P.z-Math.cos(a)*.10);KZ.k.kok.rotation.set(0,a+Math.PI/2,0)};
 const B7={kod:'c7',ad:'Berxika winda',xp:80,saat:[5.6,8],vakit:'Berbang',adim:[
  {kisa:false,yazi:'Ber bi rojhilat ve, li dengê berxikê bigere',saat:[5.6,7.5],gir(){kuzuKoy(true)},hedef(s){const u=uz(...YR.kuzu);return u>70||s.t>70?nok(...YR.kuzu,1.1):null},
   gun(dt,s){const u=uz(...YR.kuzu);if((s.m=(s.m||1)-dt)<0){s.m=u<40?2+Math.random()*1.6:3+Math.random()*2;const [r,p]=Y.pan(...YR.kuzu),q=ses();q&&q.mee(1.5/(1+(r/30)**1.5),false,p)}return u<24}},
  {yazi:s=>s.geri?'Nereve! Hêdî ber bi wî ve here':s.on?'Bisekine, li çavên wî binêre':'Reîs li ser rê ye. Ber bi wî ve here',don:0,kavga:1,saat:[5.6,7.5],
   gir(s){kuzuKoy(true);const q=YR.reis2;s.k=KRT.goz(...q);s.g=0;const [,p]=Y.pan(...q);ses()&&ses().hirla(1.2,p);if(!P.bin)o.GP.cek();Y.konus([[1,'','Reîsê guran… Ew tenê ma.',2.6]],.6)},hedef:s=>s.k?[s.k.x,s.k.y+1.5,s.k.z]:null,
   // geri donmeden, ona bakarak durulur: alti saniyede cekilir. Vurulursa da gider
   gun(dt,s){const k=s.k;if(!k)return true;if(k.m!=='bak')return (s.son=(s.son||0)+dt)>2.4;const u=uz(k.x,k.z),bak=Math.abs(acf(Math.atan2(k.x-P.x,k.z-P.z)-o.bakY()));s.u0=s.u0??u;const geri=u>s.u0+.02&&u>9||bak>1;s.u0=u;const on=u<12&&bak<.6&&!P.bin;if(on)s.g+=dt*(u<7?1.5:1);else if(geri)s.g=Math.max(0,s.g-dt);if(s.on!==on||s.geri!==geri&&u<30){s.on=on;s.geri=geri&&u<30&&s.g>0;o.yaz()}if(on&&(s.h=(s.h||0)-dt)<0){s.h=2.2;const [,p]=Y.pan(k.x,k.z);ses()&&ses().hirla(1,p)}if(s.g>6||u<2.6){KRT.gozBit();Y.konus([[1,'','Here… Here çiyayê xwe.',2.8]],.4)}return false},cik(){KRT.gozBit()}},
  {yazi:'Berxikê hilgire',don:0,gir(){kuzuKoy(true)},hedef:()=>nok(KZ.x,KZ.z,.9),el:()=>!P.bin&&uz(KZ.x,KZ.z)<2.2?['Berxikê hilgire',()=>Y.yap(KZ.x,KZ.z,()=>{KZ.tas=true;ses()&&ses().mee(1,false,0);Y.ileri()},.9)]:null,gun(dt,s){if((s.m=(s.m||1)-dt)<0){s.m=2.4;const [r,p]=Y.pan(KZ.x,KZ.z);ses()&&ses().mee(1/(1+r/12),false,p)}}},
  {yazi:'Berxikê bîne cem Şivan',don:2,gir(){kuzuKoy(true);KZ.tas=true},hedef:()=>nok(...kapi),gun:()=>uz(...kapi)<4.5,cik(){}},
  {kisi:'sivan',yazi:'Bi Şivan re biaxive',don:3,gir(){kuzuKoy(false)},soz:[[0,'Berxika min! Tu li ku bûyî?'],[1,'Reîsê guran jî li wir bû. Em li hev nêrîn, ew çû.'],[0,'Te gur nekuşt, te ew vegerand. Ev e şivantî.'],[0,'Îşev were ber êgir. Hemû gund li benda te ye.']]}]};
 // ---------------- 8. senin hikayen
 // koylulerin agzindan oyuncunun hikayesi: [saniye, satir, satir]
 const TU=[[1,'Guh bidin min, hevalno.','Îşev çîroka Qawreş e.'],[6.500,'Gur ji çiyayên bilind hatin.','Birçî bûn, û pir bûn.'],[12.500,'Her kes derî girt.','Qawreş derî vekir û derket.'],[18.500,'Li ber axilê rawesta,','bi gopalekî, bi êgirekî.'],[24.500,'Ne kuşt, ne jî revî.','Reîsê guran li çavên wî nêrî, û çû.'],[31,'Berbangê berxika winda','li ser milên xwe anî malê.'],[37,'Vir Xursa Navê ye.','Navê Qawreş êdî li vir dimîne.'],[43]];
 const B8={kod:'c8',ad:'Çîroka te',xp:120,saat:[20.6,22.5],vakit:'Şev',adim:[
  {yazi:'Êvarê here ber êgir',gir(){},hedef:()=>nok(AGL.ates[0].x,AGL.ates[0].z,1.4),gun:()=>uz(AGL.ates[0].x,AGL.ates[0].z)<12},
  {yazi:'Li ber êgir rûne',don:0,saat:[20.6,21.8],gir(){if(P.bin)o.inDir();Y.meclis();const [x,z]=Y.otYer,f=AGL.ates[0],a=Math.atan2(f.x-x,f.z-z);o.koyB(x-Math.sin(a)*2.6,z-Math.cos(a)*2.6,a)},hedef:()=>nok(...Y.otYer,1),el:()=>uz(...Y.otYer)<1.9?['Li ber êgir rûne',()=>{Y.oturt();Y.ileri()}]:null},
  {yazi:'Guh bide çîroka xwe',don:0,saat:[20.6,23],gir(s){Y.meclis();if(!P.otur)Y.oturt();s.b=Y.konus([[0,'kal','Îşev ez çîroka Şahmaranê nabêjim.',3],[0,'kal','Îşev çîroka te ye, Qawreş.',3]],.6)},hedef:()=>null,el:()=>Y.yerine(),
   gun(dt,s){if(s.t<s.b)return false;const m=ses()&&ses().muzik;if(!s.c){s.c=1;s.g=0;m&&m.vur('a1')}s.g+=dt;if(s.g>9.4&&!s.c2){s.c2=1;m&&m.vur('g1')}if(s.g>22.7&&!s.c3){s.c3=1;m&&m.vur('a2')}if(s.g>32.2&&!s.c4){s.c4=1;m&&m.vur('g2')}let i=-1;while(i+1<TU.length&&TU[i+1][0]<=s.g)i++;Y.sozY(i>=0?TU[i].slice(1):null);if(s.g>43.500&&!s.c6){s.c6=1;s.bt=Y.konus([[0,'sivan','Bijî, Qawreş!',2],[0,'g1','Bijî parêzvanê gund!',2.4],[0,'bibi','Xwedê te ji me re bihêle, berxê min.',3.2]],.2);s.g0=s.g}return s.c6&&s.g>s.g0+s.bt},cik(){Y.sozY(null);if(P.otur&&P.otur.kev)o.kalk()}}],
  son(){ILR.esyaKoy('parez',1);Y.geriHepsi();AGL.atesKoy(0,1);uyari('Êdî tu parêzvanê Xursa Navê yî!')}};
 return [B5,B6,B7,B8]};
