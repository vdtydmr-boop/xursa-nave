// Dukkanda alisveris: Mahsuni'nin tezgahinda sat, al, giysi dene, borcunu ode
export const carsiKur=({PARA,KRK,DKN,CAN,ISL,serbest,P,koy,soyle,uyari})=>{
 const alet=(b,ad,not,f)=>PARA.raf({tur:'Amûr',ad,not,fiyat:f,uygun:()=>PARA.alet(b)?1:'',al(){PARA.aletKoy(b);uyari(ad+' êdî ya te ye')}});
 alet(1,'Tevrê nû','Giyayê du tirhan bi carekê diqetîne',120);alet(2,'Avdanka mezin','Du tirhan bi carekê av dide',150);
 PARA.raf({tur:'Xwarin',ad:'Nanê germ',not:'Canekî dide te',fiyat:3,uygun:()=>CAN.can>=CAN.N-.3?2:'',al(){CAN.iyi(1)}});
 PARA.raf({tur:'Cil û berg',ad:'Cilên nû',not:'Pêşî biceribîne, paşê bikire',fiyat:0,gec:1,/* dukkan dar: giysi kapinin onundeki sokakta denenir, kamera sokak boyunca bakar */al(){const [x,z,a]=[P.x,P.z,P.yon];koy(DKN.kapi[0]+1.35,DKN.kapi[1]+.36,0);KRK.ac('dikan',()=>koy(x,z,a))}});
 let sel=0;ISL.push(()=>{const n=DKN.n;if(!serbest()||!DKN.icer()||Math.hypot(n.x-P.x,n.z-P.z)>2.9)return null;PARA.borcYaz(60);return {t:'is',y:'Bikire û bifiroşe',f(){if(!sel){sel=1;soyle(n,'Fermo, çi dixwazî?',1.6)}n.el=3;PARA.ac('Dikana Mahsunî',()=>{sel=0;soyle(n,'Oxir be!',1.8,.2)})}}});
 // alisveris yerinin onu: hedef isareti
 return {hedef(){const n=DKN.n;if(DKN.icer())return [n.x,n.y+2.05*n.b,n.z];return [DKN.kapi[0],n.y+1.5,DKN.kapi[1]]}}};
