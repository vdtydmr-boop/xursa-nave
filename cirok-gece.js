// Hikaye 5-8: bekci kopek, kurt gecesi, safakta reisle dovus ve kayip kuzu, senin hikayen
export const geceBolum=Y=>{const {o,uz,nok,basi,kis}=Y,{P,E,H,SR,kisi,soyle,uyari,KRT,AGL,KUC,MSL,ILR,CAN,cam}=o,ses=()=>o.ses(),YR=o.yerler,kapi=AGL.kapiY(),acf=a=>Math.atan2(Math.sin(a),Math.cos(a));
 // ---------------- 5. bekci kopek
 const xoce=()=>kisi('v3'),besle=(yazi,el,son)=>({yazi,don:0,hedef:()=>[KUC.x,KUC.y+.9,KUC.z],gir(){KUC.koy(1)},el:()=>!P.bin&&uz(KUC.x,KUC.z)<2.1?[el,()=>{KUC.ye=3.4;Y.yap(KUC.x,KUC.z,son)}]:null});
 const B5={kod:'c5',ad:'Kûçikê pez',xp:70,saat:[11,16],vakit:'Roja din',adim:[
  /* Xoce yavruyu da ekmegi de kendisi koye getirir */{kisi:'v3',yazi:'Xoce hatiye gund: pê re biaxive',gir(){Y.tasi(xoce(),...YR.xoce)},soz:[[1,'Xoce, tu hatî gund! Axila me çêbû, lê parêzvan tune.'],[0,'Loma ez hatim. Kûçikên min dilêr in, te bi çavên xwe dît!'],[0,'Va ye çêlikek. Bav û kalên wî bi guran re şer kirine.'],[0,'Vî nanî bidê, bila te nas bike. Ew ê te bernede.']],sonra(){KUC.koy(1);KUC.x=xoce().x+1.4;KUC.z=xoce().z+1;KUC.yanina();KUC.havla(.8)}},
  besle('Nan bide çêlikê','Nan bide çêlikê',()=>{uyari('Çêlik ji te hez kir');KUC.havla(.8);/* adini oyuncu koyar */if(o.bak())o.bak().ilk();if(o.bak()&&!o.bak().ad())setTimeout(()=>o.bak().adSor(),1500);s5()}),
  {yazi:'Çêlik tiştek bihîst! Li pey wî here',don:0,gir(s){KUC.koy(1);let m=1e9;YR.kopekYol.forEach((q,i)=>{const u=Math.hypot(q[0]-KUC.x,q[1]-KUC.z);if(u<m){m=u;s.i=i}});s.dT=0;soyle(P,'Çi bû? Te çi bihîst?',2.4,.6);KUC.havla(1)},hedef:()=>nok(KUC.x,KUC.z,1),
   gun(dt,s){/* yavru yolu izler, uzaklasinca durup havlar */const L=YR.kopekYol,u=uz(KUC.x,KUC.z),q=L[s.i],d=Math.hypot(KUC.x-q[0],KUC.z-q[1]),bit=s.i===L.length-1;if(d<1.6&&!bit){s.i++;s.dT=0}const v=bit&&d<2,yur=u<16&&!v;KUC.hedef=yur?[q[0],q[1],.4]:[KUC.x,KUC.z,.7];
    // bir yere takilirsa sonraki noktaya gecer
    if(yur&&KUC.hiz<.6?(s.dT+=dt)>2.5:(s.dT=0)){s.dT=0;KUC.x=q[0];KUC.z=q[1]}
    if((s.hT=(s.hT||1)-dt)<0){s.hT=1.6+Math.random()*2;KUC.havla(.9)}return v&&u<7},cik(){KUC.hedef=null}},
  {kisi:'sivan',yazi:'Bi Şivan re biaxive',don:0,gir(){KUC.koy(1)},soz:[[1,'Şivano, çêlik ber bi çiyê ve direye.'],[0,'Bêhna guran hatiye wî. Ew nêzîk in.'],[0,'Aferîn jê re! Îşev bila li cem te be.']]}],son(){Y.geri(xoce())}};
 const s5=()=>Y.ileri();
 // ---------------- 6. kurt gecesi: uc dalga. Kurt duvara gelir, hirlar, atlarsa suru urker. Pay bitince suru dagilir, dalga yeniden baslar
 const G={d:0,pay:100,ara:0,az:0},PEZ=()=>SR,DAL=[[2,1.35],[3,1.75],[5,1.55]],yanik=()=>AGL.ates.filter(f=>f.yan).length;
 const urk=(x,z)=>{for(const k of PEZ()){const a=Math.atan2(k.x-x,k.z-z)+(Math.random()-.5),r=2+Math.random()*2.6;k.b={x:AGL.x+Math.sin(a)*r,z:AGL.z+Math.cos(a)*r};k.dur=0;k.bek=Math.random()*.3;k.hz=3.4}const q=ses();if(q)for(let i=0;i<3;i++)setTimeout(()=>q.mee(.9,i===1),i*170)};
 // kurdun agildaki hedefi: yanan atesin yanindan gecmez
 const agilSec=k=>{const a0=Math.atan2(k.x-AGL.x,k.z-AGL.z);if(Math.hypot(P.x-k.x,P.z-k.z)<6.5&&Math.random()<.8&&!P.bay)return null;for(const q of [0,.35,-.35,.7,-.7,1.05,-1.05]){const a=a0+q,x=AGL.x+Math.sin(a)*(AGL.r+1.0),z=AGL.z+Math.cos(a)*(AGL.r+1.0);if(AGL.ates.some(f=>f.yan&&Math.hypot(f.x-x,f.z-z)<5.4)||!o.gecer(x,z))continue;return {x,z,var:()=>true,isir(){G.pay=Math.max(0,G.pay-13);urk(x,z);o.yaz();const s=ses();s&&s.tok(.8,1);if(G.pay>0&&Math.random()<.5)soyle(kisi('sivan'),G.pay<45?'Pez ditirse! Zû be!':'Gurek li ber dîwêr e!',2,0,1)}}}return 'yok'};
 const besT=f=>f.yan?'Êzing bavêje êgir':'Êgir vêxe',atesEl=(s,yeter)=>{if(P.bin)return null;for(const f of AGL.ates)if(uz(f.x,f.z)<2&&(!f.yan||f.sur<yeter))return [besT(f),()=>Y.yap(f.x,f.z,()=>{AGL.atesKoy(f.i,2,100);const q=ses();q&&(q.adim('yaprak'),q.kopar&&q.kopar());if(MSL.var&&MSL.sur()<90)MSL.tazele();if(s.at)s.at();o.yaz()})];return null};
 const enSonuk=()=>AGL.ates.filter(f=>!f.yan).sort((a,b)=>uz(a.x,a.z)-uz(b.x,b.z))[0];
 const dalga=()=>{const [n,a]=DAL[Math.min(G.d,2)];return KRT.gel(Math.max(2,n-G.az),{yon:a+(Math.random()-.5)*.3,uz:34,mer:{x:AGL.x,z:AGL.z,r:AGL.r,sec:agilSec}})};
 const B6={kod:'c6',ad:'Şeva guran',xp:150,saat:[18,19.3],vakit:'Ber êvarê',adim:[
  {kisi:'sivan',yazi:'Here axilê, cem Şivan',gir(){o.suruAgil(true)},soz:[[0,'Kerî di axilê de ye. Îşev ew ê werin, ez dizanim.'],[1,'Ez amade me, Şivano.'],[0,'Pêşî her sê êgiran vêxe. Nehêle vemirin!'],[0,'Gava gur bên ber dîwêr, bi gopal li wan xe! Yek jî nekeve hundir.']]},
  {yazi:()=>`Êgiran vêxe <i>${yanik()}/3</i>`,saat:[18.4,19.6],gir(){AGL.ates.forEach((_,i)=>AGL.atesKoy(i,1));o.SLH.say()<5&&o.SLH.ver(8);if(!P.gopal)o.gopalVer();if(!MSL.var)MSL.ver()},hedef(){const f=enSonuk();return f&&nok(f.x,f.z,1.2)},el:s=>atesEl(s,0),gun:()=>yanik()>=3},
  {yazi:()=>G.ara>0&&G.d?`Bêhna xwe vede, êgiran xurt bike <i>${G.d}/3</i>`:`Kerî biparêze! <i>${Math.min(3,G.d+1)}/3 · pez %${G.pay}</i>`,don:1,saat:[20.8,24.5],baslik:1,kavga:1,
   gir(){G.d=0;G.pay=100;G.ara=5;G.f=0;G.az=0;AGL.ates.forEach((_,i)=>AGL.atesKoy(i,2,100+i*12));if(P.bin)o.inDir();o.suruAgil(true);Y.konus([[0,'sivan','Bêdeng be… Guh bide.',2.6]],1.4)},
   hedef(){const f=enSonuk();return f?nok(f.x,f.z,1.2):null},el:s=>atesEl(s,62),
   gun(dt,s){for(const f of AGL.ates)if(f.yan&&(f.sur-=dt)<=0){AGL.atesKoy(f.i,1);uyari('Êgirek vemirî!')}
    if(P.bay)return false;/* agil korunamadi: kararma yok, kurtlar cekilir, dalga bir eksikle yeniden gelir */if(G.pay<=0){G.pay=70;G.f=0;G.ara=9;G.az++;KRT.kac();soyle(kisi('sivan'),'Pez ditirse! Bêhna xwe vede, ew ê dîsa werin!',3);AGL.ates.forEach(f=>AGL.atesKoy(f.i,2,Math.max(70,f.sur)));o.yaz();return false}
    if(!G.f){if(G.d>=3)return (G.ara-=dt)<8;if((G.ara-=dt)<=0){if(dalga()){G.f=1;G.t=0;o.yaz()}else G.ara=2}return false}
    G.t+=dt;if(!KRT.f){G.f=0;G.d++;G.az=0;G.ara=9;if(G.d<3){Y.konus(G.d===1?[[0,'sivan','Ev qediyan… lê reîs hîn li derve ye.',3]]:[[1,'','Gelek man, Şivano?',2],[0,'sivan','Careke din. Ya dijwar ev e!',2.8]],.8);o.yaz()}}return false},
   bayil(){Y.karart('…',()=>{P.kov=false;KRT.bit();CAN.dol();const f=AGL.ates[0];o.koyB(f.x+2,f.z+1,0);G.f=0;G.ara=6;G.pay=Math.max(50,G.pay);AGL.ates.forEach((_,i)=>AGL.atesKoy(i,2,100));soyle(kisi('sivan'),'Rabe, kuro! Hîn şev neqediyaye.',3,1.2)},2);return true},cik(){for(const k of PEZ())k.hz=0;if(KRT.f)KRT.kac()}},
  {kisi:'sivan',yazi:'Bi Şivan re biaxive',karart:'Berbang',don:2,saat:[5.6,6.4],gir(){AGL.ates.forEach((_,i)=>AGL.atesKoy(i,1));kuzuKoy(true)},soz:[[0,'Berbang e! Me kir, kuro, me kir!'],[1,'Hemû pez li vir in?'],[0,'Bisekine… Yek, du… Berxikek kêm e!']]}]};
 // ---------------- 7. safakta kayip kuzu: reis onun basinda bekler
 const KZ=SR[6],kuzuKoy=v=>{if(v){KZ.oz=()=>0;KZ.k.kok.scale.setScalar(.56);KZ.x=YR.kuzu[0];KZ.z=YR.kuzu[1];KZ.hiz=0}else{KZ.oz=null;KZ.k.kok.scale.setScalar(KZ.s0);o.suruAgil(true)}};KZ.s0=KZ.k.kok.scale.x;
 const meler=(s,dt,g=1.5)=>{if((s.m=(s.m||1)-dt)<0){const [r,p]=Y.pan(KZ.x,KZ.z);s.m=r<40?2+Math.random()*1.6:3+Math.random()*2;const q=ses();q&&q.mee(g/(1+(r/30)**1.5),false,p)}},
  // kuzu oyuncunun arkasindan yurur; cok geride kalirsa yanina gelir
  kuzuGel=zor=>{if(zor||uz(KZ.x,KZ.z)>25)for(let i=0;i<16;i++){const a=P.yon+Math.PI+(i%2?1:-1)*Math.ceil(i/2)*.35,x=P.x+Math.sin(a)*2.6,z=P.z+Math.cos(a)*2.6;if(o.gecer(x,z)){KZ.x=x;KZ.z=z;break}}KZ.oz=(k,d)=>{const r=uz(k.x,k.z);return r>30?0:r>1.9?Y.hayvan(k,P.x,P.z,kis(r*.95,1.2,P.bin?7.5:5.6),d,1.5):0}};
 const B7={kod:'c7',ad:'Berxika winda',xp:140,saat:[5.6,8],vakit:'Berbang',adim:[
  {kisa:false,yazi:'Ber bi rojhilat ve, li dengê berxikê bigere',saat:[5.6,7.5],gir(){kuzuKoy(true)},hedef(s){const u=uz(...YR.kuzu);return u>70||s.t>30?nok(...YR.kuzu,1.1):null},gun(dt,s){meler(s,dt);return uz(...YR.kuzu)<27}},
  Y.savas({yazi:'Reîsê guran! Berxikê biparêze',don:0,saat:[5.6,7.5],bek:.3,r:30,yer:()=>YR.kuzu,geri:[YR.kuzu[0]-34,YR.kuzu[1]+4,Math.PI/2],suru:()=>[3,{boss:true,uz:15,yon:Math.atan2(YR.kuzu[0]-P.x,YR.kuzu[1]-P.z)}],
   gir(){kuzuKoy(true);if(!P.bin)o.GP.cek()},basla(){Y.konus([[1,'','Reîsê guran… Vê carê tu ji min nareve!',2.4]])},gun(dt,s){meler(s,dt,1)},ayil(){uyari('Reîs hîn li wir e. Xwe bide alî, paşê lê xe')}}),
  // komsular bu sirada atesin basina gelir: donuste hepsi oradadir
  {yazi:'Berxikê bi xwe re bibe',don:2,saat:[5.8,8],gir(){kuzuKoy(true);Y.meclis()},hedef:()=>nok(KZ.x,KZ.z,.9),el:()=>!P.bin&&uz(KZ.x,KZ.z)<2.2?['Berxikê bi xwe re bibe',()=>Y.yap(KZ.x,KZ.z,()=>{ses()&&ses().mee(1,false,0);soyle(P,'Were, piçûka min. Em diçin malê.',2.6);Y.ileri()},.8)]:null,gun(dt,s){meler(s,dt,1)}},
  {yazi:'Berxikê bîne cem Şivan',don:3,saat:[5.8,8.5],gir(){Y.meclis();kuzuGel()},hedef:()=>basi(kisi('sivan')),gun(dt,s){meler(s,dt,.8);const u=uz(KZ.x,KZ.z);if(u>60||Y.takildi(KZ,s,dt))kuzuGel(1);else if(u>28&&(s.uT=(s.uT||0)-dt)<0){s.uT=12;uyari('Berxik li paş ma')}return uz(kisi('sivan').x,kisi('sivan').z)<4.2}},
  {kisi:'sivan',yazi:'Bi Şivan re biaxive',don:4,saat:[6,9],gir(){Y.meclis();kuzuGel()},soz:[[0,'Berxika min! Tu li ku bûyî?'],[1,'Reîsê guran li ser wê bû. Êdî ew nema.'],[0,'Te reîs kuşt? Kes ji me ev nekiribû!'],[0,'Were rûne. Hemû gund li benda te ye.']]}],son(){kuzuKoy(false)},birak(){KZ.oz=null;KZ.k.kok.scale.setScalar(KZ.s0)}};
 // ---------------- 8. senin hikayen
 // koylulerin agzindan oyuncunun hikayesi: [saniye, satir, satir]
 const TU=[[1,'Guh bidin min, hevalno.','Ev çîroka Qawreş e.'],[6.500,'Gur ji çiyayên bilind hatin.','Birçî bûn, û pir bûn.'],[12.500,'Her kes derî girt.','Qawreş derî vekir û derket.'],[18.500,'Li ber axilê rawesta,','bi gopalekî, bi êgirekî.'],[24.500,'Reîsê guran derket pêşiya {wî|wê},','lê Qawreş gavek paşde neavêt.'],[31,'Berbangê berxika winda','da dû xwe û anî malê.'],[37,'Vir Xursa Navê ye.','Navê Qawreş êdî li vir dimîne.'],[43]];
 const B8={kod:'c8',ad:'Çîroka te',xp:120,saat:[6.4,10],vakit:'Berbang',adim:[
  {yazi:'Li ber êgir rûne',don:0,saat:[6.4,9.5],gir(){Y.meclis()},hedef:()=>nok(...Y.otYer,1),el:()=>uz(...Y.otYer)<1.9?['Li ber êgir rûne',()=>{Y.oturt();Y.ileri()}]:null},
  {yazi:'Guh bide çîroka xwe',don:0,saat:[6.4,10],gir(s){Y.meclis();if(!P.otur)Y.oturt();s.b=Y.konus([[0,'kal','Vê carê ez çîrokeke kevn nabêjim.',3],[0,'kal','Ev çîroka te ye, Qawreş.',3]],.6)},hedef:()=>null,el:()=>Y.yerine(),
   gun(dt,s){if(s.t<s.b)return false;const m=ses()&&ses().muzik;if(!s.c){s.c=1;s.g=0;m&&m.vur('a1')}s.g+=dt;if(s.g>9.4&&!s.c2){s.c2=1;m&&m.vur('g1')}if(s.g>22.7&&!s.c3){s.c3=1;m&&m.vur('a2')}if(s.g>32.2&&!s.c4){s.c4=1;m&&m.vur('g2')}let i=-1;while(i+1<TU.length&&TU[i+1][0]<=s.g)i++;Y.sozY(i>=0?TU[i].slice(1):null);if(s.g>43.500&&!s.c6){s.c6=1;s.bt=Y.konus([[0,'sivan','Bijî, Qawreş!',2],[0,'g1','Bijî {parêzvanê|parêzvana} gund!',2.4],[0,'sor','Xwedê te ji me re bihêle!',3]],.2);s.g0=s.g}return s.c6&&s.g>s.g0+s.bt},cik(){Y.sozY(null);if(P.otur&&P.otur.kev)o.kalk()}}],
  son(){ILR.esyaKoy('parez',1);Y.geriHepsi();AGL.atesKoy(0,1);uyari(o.adla('Êdî tu {parêzvanê|parêzvana} Xursa Navê yî! Kûçikê te jî her roj mezintir dibe'))}};
 return [B5,B6,B7,B8]};
