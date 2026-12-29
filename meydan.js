// Koy meydani: cocuklar ayri ayri oyunlar oynar. Futbol (tas kale, uce uc), gogoki (degnek ve bez top), ip atlama, misket.
// Kisiler KT listesine oy:1 ile girer (konusma, isim ve carpisma oradan gelir); yurume, duruslar, top ve ip burada yurur.
import * as T from 'three';
import {kisiYap,poz} from 'kisi';
import {golgeYap} from 'b-insan';
const kis=(v,a,b)=>Math.min(b,Math.max(a,v)),yum=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)},acf=a=>Math.atan2(Math.sin(a),Math.cos(a)),R=(a,b)=>a+Math.random()*(b-a),sec=a=>a[Math.floor(Math.random()*a.length)],PI=Math.PI;
// ---------------- yer olculeri (dunya x,z): saha yolun dogusunda, gogoki batisinda, ip ve misket kuzeyde
const SA={x0:12.9,x1:21.9,z0:-358.4,z1:-345.8,cx:17.4,kale:1.25},GO={x0:-6.2,x1:5.2,z0:-353.4,z1:-342.9,vur:[3.3,-344.6],at:[-.5,-348.3],tut:[-4.4,-351.6],tas:[4.2,-349.4]},duvarX=z=>21.4+(z+364)*.31;
// ---------------- kisiler: [ad, isim, [govde, yuz, ortu], renkler, boy, oyun, no, kaleci]
export const C2=(gomlek,alt,ten,kisa)=>({gomlek,kusak:gomlek,alt,ten,kisa}),KZ=(ust,etek,ort,ten,sac)=>({kadin:1,ust,etek,ort,ort2:ort,serit:'#e4dccb',ten,sac});
const KM=[
 ['m0','Siyar',['cocuk2','cocuk1'],C2('#e4dfd2','#2f3a4c','#b9825a','#1f1712'),1.02,'f',0,1],
 ['m1','Rojhat',['cocuk2','cocuk2'],C2('#d9a441','#33302c','#b27a52','#2b1f17'),.94,'f',0,0],
 ['m2','Diyar',['cocuk2','cocuk1'],C2('#cfd6c4','#4a4438','#c08a62','#3a281b'),.88,'f',0,0],
 ['m3','Agît',['cocuk2','cocuk2'],C2('#2f5a8c','#2b2b2e','#a9744e','#17110d'),1.05,'f',1,1],
 ['m4','Şiyar',['cocuk2','cocuk1'],C2('#2f6b4a','#39424e','#b9825a','#2a1d14'),.96,'f',1,0],
 ['m5','Mîran',['cocuk2','cocuk2'],C2('#7a2f3a','#22314a','#c4916b','#4a3322'),.90,'f',1,0],
 ['m6','Bawer',['cocuk2','cocuk2'],C2('#8a6a3a','#2f3b44','#b27a52','#1a130e'),1.06,'g',0],
 ['m7','Ferhad',['cocuk2','cocuk1'],C2('#5f8296','#4b463c','#b9825a','#33241a'),1.0,'g',1],
 ['m8','Rohat',['cocuk2','cocuk2'],C2('#b8553a','#3a3f45','#a9744e','#17110d'),.92,'g',2],
 ['m9','Berfîn',['kadin','cocuk1'],KZ('#d8a83a','#2f5a45','#e4dccb','#c08a62','#2e1d13'),.80,'i',0],
 ['m10','Rozerîn',['kadin','cocuk1'],KZ('#a83a5a','#3a3a62','#e4dccb','#c4916b','#1d130d'),.74,'i',1],
 ['m11','Zana',['cocuk2','cocuk1'],C2('#6a7a3a','#39322c','#b27a52','#20160f'),.84,'m',0],
 ['m12','Jiyan',['cocuk2','cocuk2'],C2('#c9c2b4','#2f4a6a','#c08a62','#3a281b'),.80,'m',1],
 ['m13','Kalê Xalid',['dede','e8','pusi2'],{gomlek:'#d8cdb4',yelek:'#4b4239',alt:'#5a5346',kusak:'#7a2f2a',pusi:'#efeae0',pusi2:'#33465a',biyik:'#cfc9bf',sakal:'#cfc9bf',ten:'#b88560'},.96,'s',0],
 ['m14','Xaltî Gulîstan',['kadin','k2','ortu'],{...KZ('#7d3b57','#33405a','#e9dfcc','#c08a68'),ort2:'#8a5a3a',serit:'#b08a3c'},1.0,'s',1,0,[[1,'Roj baş, xaltîkê!'],[0,'Roj baş, lawo! Haya te ji topê hebe!']]],
 ['m15','Xalê Cemal',['adam','e3','pusi'],{gomlek:'#cfd6c4',yelek:'#3f3a36',alt:'#4b463c',kusak:'#6b3a2a',pusi:'#8d2f2a',pusi2:'#e8e0d0',biyik:'#2a211b',ten:'#b57f58'},1.0,'s',2,0,[[1,'Roj baş, xalo!'],[0,'Roj baş! Were, temaşe bike, zarok pir xweş dilîzin.']]]];
export const MEYDAN_AD=Object.fromEntries(KM.map(q=>[q[0],q[1]]));
const SOZ={f:[[0,'Were, em bi hev re bilîzin!'],[1,'Paşê! Niha karê min heye.']],g:[[1,'Hûn bi çi dilîzin?'],[0,'Em bi gogokî dilîzin!']],i:[[1,'Aferîn! Tu pir xweş dilîzî.'],[0,'Spas, Qawreş!']],m:[[1,'Kî bi ser ket?'],[0,'Hê neqediya!']],s:[[1,'Roj baş, apo!'],[0,'Roj baş, lawo! Zarok çiqas xweş dilîzin.']]};
// ---------------- duruslar: kisi.js'teki olculerle, H acilari dogrudan yazilir
const kol=(H,i,x,z,d)=>{H[6+i*2]=x;H[7+i*2]=z;H[10+i]=d}; // on: eksi x, yana: arti z, dirsek: eksi
// hedefe uzanan kol (omuza gore x disa, y, z on; kisi olcusunde)
export const elIK=(k,i,x,y,z)=>{const a=k.ol.ko,b=k.ol.di,H=k.H,d=kis(Math.hypot(x,y,z),.12,(a+b)*.995),e=PI-Math.acos(kis((a*a+b*b-d*d)/(2*a*b),-1,1)),L=a+b*Math.cos(e),z0=b*Math.sin(e),ps=Math.asin(kis(x/L,-1,1)),Y=-Math.cos(ps)*L;H[6+i*2]=acf(Math.atan2(z,y)-Math.atan2(z0,Y));H[7+i*2]=ps;H[10+i]=-e};
// ayak bilegi: z on, y yerden (bilek yuksekligi ustune), yan disa
export const bacak=(k,i,z,y,yan,tab=0)=>{const {uy,ba,by}=k.ol,H=k.H,Y=y+k.ol.ab+k.yy[i],dy=k.ol.hip+H[1]-by-Y,d=kis(Math.hypot(z,dy),Math.abs(uy-ba)+.05,(uy+ba)*.9985),diz=PI-Math.acos(kis((uy*uy+ba*ba-d*d)/(2*uy*ba),-1,1)),a=Math.atan2(z,dy)+Math.acos(kis((uy*uy+d*d-ba*ba)/(2*uy*d),-1,1)),s=i?1:-1;H[12+i]=-a-H[0];H[14+i]=diz;H[42+i]=Math.atan2(s*yan-s*k.ol.bx-H[24],dy)-H[16];H[19+i]=tab+a-diz};
const kar=(H,i,v,w)=>{H[i]+=(v-H[i])*w};
export const DU={
 // sut: sag bacak geriden one savrulur, govde hafif geri, kollar dengeler. p 0-1, g guc
 sut(k,p,g){const H=k.H,w=yum(0,.12,p)*(1-yum(.72,1,p)),s=p<.32?.62*yum(0,.32,p):.62-1.62*yum(.32,.60,p);kar(H,12,s*g-H[0],w);kar(H,14,.15+1.15*g*(1-yum(.34,.56,p)),w);kar(H,19,.35,w);kar(H,13,-.12,w*.5);kar(H,15,.28,w*.5);kar(H,8,-.75*g,w);kar(H,9,.42,w);kar(H,11,-.55,w);kar(H,6,.55*g,w);kar(H,7,.40,w);kar(H,10,-.45,w);H[2]+=-.10*w*g;H[25]+=.18*w*g},
 // gol sevinci: kollar havada, ziplar
 sevin(k,t){poz.dur(k,t);const H=k.H,n=Math.sin(t*9);kol(H,0,-2.75+.12*n,.28,-.25);kol(H,1,-2.75-.12*n,.28,-.25);H[32]=H[33]=-.1;H[4]=-.22;H[2]=-.05;k.gulT=.9},
 // kaleci: dizler kirik, kollar acik, adim adim yana kayar. yv: yanal yol (m)
 kale(k,t,yv,v){const s=k.ol.s;poz.dur(k,t);const H=k.H,f=yv*7.5,m=kis(v/1.2,0,1);H[1]=-.085*s-.01*Math.sin(t*3);H[0]=.20;H[2]=.24;H[4]=-.26;H[24]=H[16]=H[23]=H[48]=H[25]=0;H[49]=-.05*s;for(let i=0;i<2;i++){const q=Math.sin(f+i*PI);bacak(k,i,.02*s,Math.max(0,q)*.055*m,(.19+.045*m*Math.cos(f+i*PI))*s);kol(H,i,-.62,.46+.03*Math.sin(t*3+i),-.62);H[32+i]=-.05}},
 // atis: kol geriden one, asagidan savrulur
 at(k,p,t){poz.dur(k,t);const H=k.H,a=yum(0,.42,p)*(1-yum(.44,.70,p)),b=yum(.44,.66,p)*(1-yum(.80,1,p));kol(H,0,.95*a-1.35*b,.16,-.12-.35*b);kol(H,1,-.35*a-.1*b,.22,-.35);H[25]+=-.35*a+.30*b;H[2]+=.05*a+.16*b;H[4]-=.12*b;H[32]=.9-1.0*b;H[13]+=-.10*(a+b)},
 // iki elle tutma
 tut(k,t,w){poz.dur(k,t);const H=k.H,s=k.ol.s;for(let i=0;i<2;i++){const x=H[6+i*2],z=H[7+i*2],d=H[10+i];elIK(k,i,-.11*s,-.12*s,.36*s);H[6+i*2]=x+(H[6+i*2]-x)*w;H[7+i*2]=z+(H[7+i*2]-z)*w;H[10+i]=d+(H[10+i]-d)*w;H[32+i]=.35}},
 // degnekci: yan durus, degnek omuz ustunde; vurusta govdeyle birlikte onden gecer. p<0: bekler
 vur(k,p,t){const s=k.ol.s;poz.dur(k,t);const H=k.H,g=p<0?0:yum(.02,.46,p)*(1-yum(.80,1,p)),n=Math.sin(t*2.2)*.05;H[1]=-.04*s;H[24]=H[16]=H[48]=0;for(let i=0;i<2;i++)bacak(k,i,(i?.10:-.08)*s,0,.17*s);H[23]=-.22+.34*g;H[25]=-.62+1.15*g;H[5]=.45-.45*g;H[2]=.10+.08*g;kol(H,0,-.35+n-.62*g,.72+.42*g,-2.0+n+1.78*g);kol(H,1,-.75+.7*g,.12+.3*g,-1.15+.5*g);H[32]=1.35;H[28]=.45*g},
 // comelmis misketci. y: atan elin yere uzanmasi 0-1, f: fiske
 com(k,t,y,f){poz.dur(k,t);const s=k.ol.s,h=k.ol.hip,H=k.H;H[24]=H[16]=H[48]=H[23]=H[25]=0;H[1]=-.585*h;H[49]=-.10*s;H[0]=.26+.10*y;H[2]=.62+.20*y;H[4]=-.28+.05*y;H[3]=-.10*y;for(let i=0;i<2;i++){bacak(k,i,(i?.10:.02)*s,.045*s,.17*s,.42);H[21+i]=-.42;H[42+i]+=(i?1:-1)*.20}
  elIK(k,1,.02*s,-.26*s,.28*s);H[33]=.35;elIK(k,0,(.01-.05*y)*s,(-.30-.10*y)*s,(.26+.10*y)*s);H[32]=.9-.8*f;H[28]=-.2+.5*f;H[34]=.2},
 // ip atlama: eller bel hizasinda disarida, bilekler doner. u: 0 yerde 1 tepede, yk: parmak ucu
 ip(k,t,f,u,yk){poz.dur(k,t);const s=k.ol.s,H=k.H;H[24]=H[16]=H[48]=H[23]=H[25]=0;H[0]=.03;H[2]=.05;H[4]=.02;H[1]=-.055*s*(1-u);for(let i=0;i<2;i++){bacak(k,i,-.02*s,0,.075*s,.42*yk);H[21+i]=-.35*yk;elIK(k,i,(.17+.018*Math.sin(f))*s,(-.33+.022*Math.cos(f))*s,(.17+.02*Math.sin(f))*s);H[32+i]=1.2;H[34+i]=-.5}k.gulT=.55},
 // alkis tutan kiz
 alkis(k,t){poz.dur(k,t);const s=k.ol.s,H=k.H,a=Math.abs(Math.sin(t*5.0));for(let i=0;i<2;i++){elIK(k,i,(-k.ol.ox/s+.035+.13*a)*s,-.17*s,.27*s);H[32+i]=-.12;H[34+i]=.35}k.gulT=.7}};
// ---------------- kucuk esya
const birlestir=(L)=>{const p=[],n=[],c=[],C=new T.Color();for(const [g0,r] of L){const g=g0.index?g0.toNonIndexed():g0;p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);C.set(r);for(let i=0;i<g.attributes.position.count;i++)c.push(C.r,C.g,C.b)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
const tasG=(r,to)=>{const g=new T.IcosahedronGeometry(r,2),p=g.attributes.position,h={};for(let i=0;i<p.count;i++){const a=[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(3)).join(),q=h[a]=h[a]||.80+.34*Math.abs(Math.sin(i*12.9+to*7.3+p.getX(i)*31));p.setXYZ(i,p.getX(i)*q*1.15,p.getY(i)*q*.78,p.getZ(i)*q)}g.computeVertexNormals();/* koseler yumusak: ayni noktanin yuzey yonleri ortalanir */{const n=g.attributes.normal,o={},a=i=>[p.getX(i),p.getY(i),p.getZ(i)].map(v=>v.toFixed(4)).join();for(let i=0;i<p.count;i++){const q=o[a(i)]=o[a(i)]||[0,0,0];q[0]+=n.getX(i);q[1]+=n.getY(i);q[2]+=n.getZ(i)}for(let i=0;i<p.count;i++){const q=o[a(i)],l=Math.hypot(...q)||1;n.setXYZ(i,q[0]/l*.75+n.getX(i)*.25,q[1]/l*.75+n.getY(i)*.25,q[2]/l*.75+n.getZ(i)*.25)}}return g.rotateY(to*2.1)};
// kiz cocuklarinin ensesinden inen orgu
export const orgu=(k,r)=>{const g=[];for(let i=0;i<7;i++)g.push([new T.SphereGeometry(.026-.0016*i,8,6).scale(1,1.15,.85).translate(i%2?.006:-.006,-.012-.036*i,-.108-.004*i+.010*Math.max(0,i-3)),r]);g.push([new T.SphereGeometry(.017,8,6).translate(0,-.265,-.092),'#c8452f']);const m=new T.Mesh(birlestir(g),new T.MeshLambertMaterial({vertexColors:true}));m.receiveShadow=true;m.layers.enable(1);k.K[4].add(m);k.ms.push(m);return m};
// futbol topu dokusu: kesik ikozahedron (12 siyah besgen, 20 beyaz altigen, dikisler), kullanilmis ve tozlu
const topDoku=()=>{const W=256,Y=128,c=document.createElement('canvas');c.width=W;c.height=Y;const x=c.getContext('2d'),I=x.createImageData(W,Y),f=(1+Math.sqrt(5))/2,B=[],A=[];for(const a of [-1,1])for(const b of [-f,f])B.push([0,a,b],[a,b,0],[b,0,a]);const bo=v=>{const l=Math.hypot(...v);return v.map(q=>q/l)},b=B.map(bo),u=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2];for(let i=0;i<12;i++)for(let j=i+1;j<12;j++)for(let k=j+1;k<12;k++)if(u(b[i],b[j])>.4&&u(b[j],b[k])>.4&&u(b[i],b[k])>.4)A.push(bo([0,1,2].map(n=>b[i][n]+b[j][n]+b[k][n])));
 for(let j=0;j<Y;j++)for(let i=0;i<W;i++){const t=(j+.5)/Y*PI,q=(i+.5)/W*2*PI,v=[-Math.cos(q)*Math.sin(t),Math.cos(t),Math.sin(q)*Math.sin(t)];let m=9,n=9,s=0;b.forEach(e=>{const d=Math.acos(kis(u(v,e),-1,1))*1.155;if(d<m){n=m;m=d;s=1}else if(d<n)n=d});A.forEach(e=>{const d=Math.acos(kis(u(v,e),-1,1));if(d<m){n=m;m=d;s=0}else if(d<n)n=d});const k=yum(.008,.030,n-m),z=.88+.12*Math.sin(i*.21+j*.13)*Math.sin(j*.17-i*.05),r=(s?34:226)*(.45+.55*k)*z,o=(j*W+i)*4;I.data[o]=r;I.data[o+1]=r*.965;I.data[o+2]=r*.90;I.data[o+3]=255}
 x.putImageData(I,0,0);const d=new T.CanvasTexture(c);d.colorSpace=T.SRGBColorSpace;d.anisotropy=4;return d};
export const meydanKur=({sc,H,KT,P,E,gun,nor,golgede,soyle,ses,cam,acik})=>{
 const HF=!!window.HAFIF,AL=HF?['m0','m1','m4','m6','m7']:KM.map(q=>q[0]),L=[],v1=new T.Vector3(),v2=new T.Vector3(),v3=new T.Vector3(),YK=new T.Vector3(0,1,0),yn=new T.Vector3(),qT=new T.Quaternion(),mT=new T.Matrix4();
 const yer={f:[[[SA.cx,SA.z0+.7],[SA.cx-2,-354.6],[SA.cx+2.2,-353.2]],[[SA.cx,SA.z1-.7],[SA.cx+2,-349.2],[SA.cx-2.2,-350.6]]],g:[GO.vur,GO.at,GO.tut],i:[[16.6,-363.2],[18.3,-362.5]],m:[[12.2,-362.6],[13.15,-363.35]],s:[[23.7,-351.2],[23.5,-355.9],[24.1,-349.8]]},fs=[0,0];
 for(const [ad,,m,o,b,gr,a,c,sz] of KM){if(!AL.includes(ad))continue;const k=kisiYap(sc,{...o,kim:ad,m,baston:gr==='s'&&!a,kambur:gr==='s'&&!a?.12:0}),p=gr==='f'?yer.f[a][c?0:1+fs[a]++%2]:yer[gr][a],x=p[0],z=p[1],y=H(x,z),n={k,x,z,y,a:0,a0:0,b:k.boy*b/1.77,olc:b,ad,soz:sz||SOZ[gr],selam:false,t:R(0,9),el:0,nor:new T.Vector3(),bk:new T.Vector3(),oy:1,ob:gr,no:a,kl:!!c,ev:p,v:0,yv:0,kc:R(0,.4),vp:9,gt:R(0,.4),g:1,sv:0,ka:R(0,.08),pd:99};k.kok.position.set(x,y,z);k.kok.scale.setScalar(b);if(gr==='i')orgu(k,o.sac);KT.push(n);L.push(n)}
 const F=L.filter(n=>n.ob==='f'),GG=L.filter(n=>n.ob==='g'),IP=L.filter(n=>n.ob==='i'),MS=L.filter(n=>n.ob==='m'),SY=L.filter(n=>n.ob==='s'),FS=[...F,...SY];
 for(const n of F)n.a=n.a0=n.no?PI:0;if(IP[0]){IP[0].a0=IP[0].a=.55;IP[1].a0=IP[1].a=Math.atan2(16.6-18.3,-363.2+362.5)}if(MS[0]){MS[0].a0=MS[0].a=Math.atan2(.95,-.75);MS[1].a0=MS[1].a=Math.atan2(-.95,.75)}for(const n of SY)n.a0=n.a=-PI/2-.2+n.no*.25;
 // taslar: iki kale, gogoki yeri ve kosu tasi; tek parca, durgun
 {const l=[],ko=(x,z,n,r,s)=>{for(let i=0;i<n;i++){const a=i*2.4+s,q=i?r*.95:0,X=x+Math.cos(a)*q,Z=z+Math.sin(a)*q,e=r*(i?.72+.12*Math.sin(i*5+s):1);l.push([tasG(e,s+i).translate(X,H(X,Z)+e*.34,Z),['#9a8b74','#8a7c68','#a89a84','#7f7362'][Math.floor(Math.abs(s*3+i))%4]])}};for(const z of [SA.z0,SA.z1])for(const g of [-1,1])ko(SA.cx+g*(SA.kale+.16),z,4,.17,-z*.1+g);ko(...GO.tas,3,.13,2);ko(GO.vur[0]+.9,GO.vur[1]+.55,4,.10,5);const m=new T.Mesh(birlestir(l),new T.MeshLambertMaterial({vertexColors:true}));m.receiveShadow=true;m.castShadow=true;m.layers.enable(1);sc.add(m)}
 // toplar
 const topYap=(r,mat,sr,sur)=>{const m=new T.Mesh(new T.SphereGeometry(r,20,14),mat);m.receiveShadow=true;m.frustumCulled=false;m.layers.enable(1);sc.add(m);return {m,r,sr,sur,x:0,y:0,z:0,vx:0,vy:0,vz:0,el:null,g:1,gt:0,gol:golgeYap(sc,[m],m)}};
 const top=topYap(.112,new T.MeshLambertMaterial({map:topDoku()}),.56,1.15),gt=GG.length?topYap(.042,new T.MeshLambertMaterial({color:'#8a4a2c'}),.42,1.6):null,OZ=(SA.z0+SA.z1)/2;top.x=SA.cx;top.z=OZ;top.y=H(top.x,top.z)+top.r;
 const topKoy=b=>{b.m.position.set(b.x,b.y,b.z);b.m.updateMatrix();b.m.matrixWorldNeedsUpdate=true};
 // l metre yuvarlanip duracak topun ilk hizi
 const hizi=(b,l)=>{let v=.05,d=0;while(d<l){d+=v*.02;v+=(b.sur+v*.16)*.02}return v};
 // top: serbest ucus, sekme, surtunmeyle yuvarlanma
 const topGun=(b,dt)=>{const n=Math.max(1,Math.ceil(dt/.02)),h=dt/n;for(let i=0;i<n;i++){b.x+=b.vx*h;b.z+=b.vz*h;b.y+=b.vy*h;b.vy-=9.81*h;const y=H(b.x,b.z)+b.r,v=Math.hypot(b.vx,b.vz);if(b.y<=y){b.y=y;if(b.vy<-1.1){b.vy*=-b.sr;b.vx*=.86;b.vz*=.86}else{b.vy=0;const s=Math.max(0,v-(b.sur+v*.16)*h);if(v>1e-4){b.vx*=s/v;b.vz*=s/v}}}
   if(v>.02)b.m.quaternion.premultiply(qT.setFromAxisAngle(v1.set(b.vz/v,0,-b.vx/v),v*h/b.r))}};
 // sahanin disi: dogudaki duvar ve batidaki yol; top icte kalir
 const sinirla=(b,x0,x1,z0,z1)=>{const q=.45;if(b.x<x0){b.x=x0;b.vx=Math.abs(b.vx)*q}else if(b.x>x1){b.x=x1;b.vx=-Math.abs(b.vx)*q}if(b.z<z0){b.z=z0;b.vz=Math.abs(b.vz)*q}else if(b.z>z1){b.z=z1;b.vz=-Math.abs(b.vz)*q}};
 let pd=99,cd=99,pkT=0;const vurSes=()=>{if(pd<14&&acik()&&ses())ses().toynak(0,pd<6)};
 // oyuncu ve esek topa dokunur
 const dokun=(b,dt)=>{pkT-=dt;const dx=b.x-P.x,dz=b.z-P.z,d=Math.hypot(dx,dz),v=P.hiz||0;if(!P.bin&&d<.40+b.r&&Math.abs(b.y-P.y)<.8&&pkT<=0){if(v>.4){const a=Math.atan2(dx,dz),y=P.yon+kis(acf(a-P.yon),-.6,.6),s=v*1.35+1.4;b.vx=Math.sin(y)*s;b.vz=Math.cos(y)*s;b.vy=.5+v*.22;pkT=.35;vurSes();b.son=null}else if(d>.01){const s=Math.hypot(b.vx,b.vz)*.35;b.vx=dx/d*s;b.vz=dz/d*s;b.x=P.x+dx/d*(.41+b.r);b.z=P.z+dz/d*(.41+b.r)}}
   const ex=b.x-E.x,ez=b.z-E.z,e=Math.hypot(ex,ez);if(e<.75&&e>.01&&b.y-E.y<1){const s=Math.max(.8,Math.hypot(b.vx,b.vz)*.5+(P.bin?E.hiz:0));b.vx=ex/e*s;b.vz=ez/e*s;b.x=E.x+ex/e*.76;b.z=E.z+ez/e*.76}};
 // yuruyus: yonune dogru gider, donerken yavaslar; kisilerden, oyuncudan, esekten kacinir. Kalan yolu dondurur
 const git=(n,tx,tz,vm,dt,ar,yk=.10)=>{const dx=tx-n.x,dz=tz-n.z,d=Math.hypot(dx,dz);let hx=d>.01?dx/d:0,hz=d>.01?dz/d:0;const kac=(ox,oz,r)=>{const x=n.x-ox,z=n.z-oz,q=Math.hypot(x,z)||.01;if(q<r+.75){const w=(r+.75-q)/.75,s=x*hz-z*hx>0?1:-1,X=hx;hx+=(x/q*.9+hz*s*.7)*w;hz+=(z/q*.9-X*s*.7)*w}if(q<r){const u=Math.min(1,dt*7)*(r-q);n.x+=x/q*u;n.z+=z/q*u}};
  for(const o of ar)if(o!==n)kac(o.x,o.z,.52);if(pd<30)kac(P.x,P.z,P.bin?1.2:.62);if(Math.hypot(E.x-n.x,E.z-n.z)<4)kac(E.x,E.z,1.15);
  const e=acf(Math.atan2(hx,hz)-n.a);let hd=0;if(d>yk){n.a+=kis(e,-7.5*dt,7.5*dt);hd=Math.min(vm,d*2.4+.25)*Math.max(0,Math.cos(e))}n.v+=kis(hd-n.v,-9*dt,5.5*dt);if(n.v<.02&&hd===0)n.v=0;n.x+=Math.sin(n.a)*n.v*dt;n.z+=Math.cos(n.a)*n.v*dt;return d},
  dur=(n,dt)=>{n.v=Math.max(0,n.v-9*dt)},don=(n,a,dt,h=5)=>{n.a+=kis(acf(a-n.a),-h*dt,h*dt)},donB=(n,b,dt,h)=>don(n,Math.atan2(b.x-n.x,b.z-n.z),dt,h);
 const bagir=(n,s,sn=1.7)=>{if(pd<15&&acik()&&n)soyle(n,s,sn,0,1)};
 // ---------------- futbol
 let golT=0,golY=0,lafT=5;const skor=[0,0],hed=a=>[SA.cx,a?SA.z0:SA.z1],vurus=(n,ax,az,g,yk,guc)=>{n.vp=0;n.vg=guc;n.kc=.55;n.vh=[ax,az,g,yk]};
 // topun hedefe gore arkasina gecip vurur
 const kovala=(n,hx,hz,dt,f,ya)=>{const b=top,l=Math.hypot(hx-b.x,hz-b.z)||1,ux=(hx-b.x)/l,uz=(hz-b.z)/l,dx=b.x-n.x,dz=b.z-n.z,d=Math.hypot(dx,dz),ar=(dx*ux+dz*uz)/(d||1),on=Math.min(.45,d*.14);let tx=b.x+b.vx*on-ux*.30,tz=b.z+b.vz*on-uz*.30;if(ar<.25&&d<1.5){const s=dx*uz-dz*ux>0?-1:1;tx=b.x-ux*.75+uz*s*.75;tz=b.z-uz*.75-ux*s*.75}git(n,tx,tz,ya?2.8:3.9,dt,FS,.05);if(d<.62&&n.kc<=0&&!n.vh&&b.y-H(b.x,b.z)<.7&&(ar>.15||d<.34))f();else if(d<1&&d>.01)don(n,Math.atan2(ux+dx/d,uz+dz/d),dt,3)};
 const futbol=dt=>{const b=top;topGun(b,dt);dokun(b,dt);sinirla(b,9.4,duvarX(b.z)-.45,-361.2,-343.4);
  if(!golT)for(const a of [0,1]){const [gx,gz]=hed(a),s=a?-1:1,q=(b.z-gz)*s;if(q>.02&&q<1&&Math.abs(b.x-gx)<SA.kale&&b.y-H(b.x,b.z)<1.35&&!b.dis){golT=.01;golY=a;skor[a]++;b.vx*=.45;b.vz*=.45;b.vy*=.4;const n=b.son&&b.son.no===a?b.son:F.find(q=>q.no===a&&!q.kl)||F[0];n.golcu=1;if(b.son)bagir(n,'Gol! Gol!',2.4);else bagir(F.find(q=>!q.kl),'Aferîn, Qawreş! Te gol avêt!',3)}}
  b.dis=b.z<SA.z0-.1||b.z>SA.z1+.1||b.x<SA.x0-.6||b.x>SA.x1+.9;if(golT&&(golT+=dt)>16)golT=0;
  const bh=Math.hypot(b.vx,b.vz),px=b.x+b.vx*.28,pz=b.z+b.vz*.28,orta=Math.abs(b.x-SA.cx)<1.4&&Math.abs(b.z-OZ)<1.8;for(const n of F)n.db=Math.hypot(n.x-px,n.z-pz)-(n.ko?.7:0);
  for(const n of F){n.kc-=dt;n.vp+=dt/.52;const [gx,gz]=hed(n.no),[ex,ez]=hed(1-n.no),dx=b.x-n.x,dz=b.z-n.z,d=Math.hypot(dx,dz),s=n.no?-1:1;
   // vurusun topa degdigi an
   if(n.vh&&n.vp>.42){const [ax,az,g,yk]=n.vh;n.vh=null;if(d<.95&&b.y-H(b.x,b.z)<1.1){const l=Math.hypot(ax-b.x,az-b.z)||1;b.vx=(ax-b.x)/l*g;b.vz=(az-b.z)/l*g;b.vy=yk;b.son=n;vurSes()}}
   if(n.el>0){dur(n,dt);n.ko=0;n.yan=0;continue}
   if(golT&&golT<3){dur(n,dt);n.sv=n.no===golY?1:0;n.yan=0;if(!n.sv)donB(n,b,dt,3);continue}n.sv=0;
   if(golT){// gol yiyen takimdan biri topu getirip ortaya yollar, herkes yerine doner
    n.yan=0;const hd=F.find(q=>q.no!==golY&&q.kl)||F.find(q=>q.no!==golY);if(n===hd&&!orta){kovala(n,SA.cx,OZ,dt,()=>vurus(n,SA.cx,OZ,hizi(b,Math.hypot(b.x-SA.cx,b.z-OZ)),.1,.6),1);continue}
    if(orta&&bh<.6&&golT>5)golT=0;if(git(n,n.ev[0],n.ev[1],2.4,dt,FS,.25)<.35)donB(n,b,dt,4);continue}
   if(n.kl){// kaleci: cizgide topa gore kayar; yakina gelirse cikar vurur
    const hz=kis((b.x-ex)*.42,-SA.kale*.85,SA.kale*.85),tz=ez+s*.55,ya=(b.z-ez)*s;if(d<1.0&&!b.dis&&-b.vz*s>1.2&&n.kt!==b.son){n.kt=b.son;if(Math.random()<.42){b.vx=R(-2.2,2.2);b.vz=s*R(1.2,3.2);b.vy=R(.4,1.4);b.son=n;n.vp=.3;n.vg=.6;vurSes();if(Math.random()<.5)bagir(n,'Min girt!',1.6)}}if(n.kt&&n.kt!==b.son)n.kt=null;
    if(ya<2.6&&Math.abs(b.x-ex)<2.6&&bh<3.2&&F.every(q=>q===n||q.no!==n.no||q.kl||Math.hypot(q.x-b.x,q.z-b.z)>.9)){n.yan=0;const ar=F.find(q=>q.no===n.no&&!q.kl)||n;kovala(n,ar.x,ar.z+s,dt,()=>vurus(n,ar.x+R(-.6,.6),ar.z+s*2,R(5.2,6.8),R(.8,1.9),1));continue}
    const kx=ex+hz-n.x,kz=tz-n.z,kd=Math.hypot(kx,kz);if(kd>1.2||kd>.35&&n.v>.4){git(n,ex+hz,tz,2.6,dt,FS,.1);n.yan=0}else{n.v=0;const h=Math.min(kd*4,1.5),q=kd>.02?Math.min(1,h*dt/kd):0;n.x+=kx*q;n.z+=kz*q;n.yv-=kx*q*Math.cos(n.a);n.yh=kd>.04?h:0;n.yan=1;don(n,Math.atan2(dx,dz),dt,6)}continue}
   const ar=F.filter(q=>q.no===n.no&&!q.kl&&!(q.el>0)),es=ar.find(q=>q!==n);n.ko=!es||n.db<=es.db?1:0;
   if(n.ko)kovala(n,gx,gz,dt,()=>{const gd=Math.hypot(gx-b.x,gz-b.z),rk=F.reduce((m,q)=>q.no===n.no?m:Math.min(m,Math.hypot(q.x-n.x,q.z-n.z)),9);
     if(gd<7&&!b.dis&&Math.random()<(gd<4.2?.9:.5)){vurus(n,gx+R(-1.05,1.05),gz+s*.8,R(6.2,8.4),R(.2,1.7),1);return}
     if(es&&(rk<1.5||b.dis)&&Math.random()<.62){const l=Math.hypot(es.x-b.x,es.z-b.z);if(l>1.8){vurus(n,es.x+Math.sin(es.a)*es.v*.4,es.z+Math.cos(es.a)*es.v*.4+s*.5,Math.min(6.5,1.9+l*.95),R(.1,.5),.7);if(Math.random()<.18)bagir(es,'Pasê bide min!',1.6);return}}
     vurus(n,b.x+(gx-b.x)/gd*2+(rk<1.6?R(-1.4,1.4):R(-.5,.5)),b.z+(gz-b.z)/gd*2,R(2.6,3.5),.1,.42)});
   else{// bosa kacar ya da rakibin onune gecer
    const biz=b.son&&b.son.no===n.no,tx=biz?kis(b.x-Math.sign(b.x-SA.cx||1)*3.0,SA.x0+.6,SA.x1-.6):kis((b.x+ex)/2+(n.x>SA.cx?.6:-.6),SA.x0+.6,SA.x1-.6),tz=biz?kis(b.z+s*2.0,SA.z0+1.6,SA.z1-1.6):b.z+(ez-b.z)*.42;if(git(n,tx,tz,3.1,dt,FS,.45)<.6)don(n,Math.atan2(dx,dz),dt,5)}}
  if((lafT-=dt)<0){lafT=R(7,13);if(SY.length&&Math.random()<.3)bagir(sec(SY),sec(['De bavêje, de!','Aferîn, zarokno!','Hêdî, lawo, hêdî!']),1.8);else bagir(sec(F),sec(['Bavêje min!','Ez li vir im!','Zû be, zû be!']),1.6)}
  for(const n of F){n.x=kis(n.x,9.8,duvarX(n.z)-.65);n.z=kis(n.z,-361,-343.6)}};
 // ---------------- gogoki: atan bez topu atar, degnekci vurur, tutan kosup getirir; degnekci o sirada tasa kosup doner
 let gf=0,gT=0,gS=0,gn=0,gk=null,de=null;if(GG.length){const m=new T.Mesh(new T.CylinderGeometry(.017,.013,.74,9).translate(0,.27,0),new T.MeshLambertMaterial({color:'#8a6238'}));m.receiveShadow=true;m.layers.enable(1);m.rotation.set(2.25,0,-.10);m.position.set(-.012,-.085,.018);de=m;GG[0].k.K[8].add(m);GG[0].k.ms.push(m);gt.el=GG[1]}
 const elde=(n,v)=>{n.k.K[8].updateWorldMatrix(true,false);return v.set(-.004,-.098,.030).applyMatrix4(n.k.K[8].matrixWorld)},
  firlat=(b,x,y,z,t)=>{b.el=null;b.vx=(x-b.x)/t;b.vz=(z-b.z)/t;b.vy=(y-b.y)/t+.5*9.81*t},eve=(n,dt)=>git(n,n.ev[0],n.ev[1],2.7,dt,GG,.12)<.25?(dur(n,dt),true):false,
  // bir tur bitti: iki turda bir iki cocuk ortada bulusur, degnek ile topu (ya da yalniz topu) degisip yer degistirir
  tur=()=>{gf=0;gT=0;GG[0].dn=0;if(++gn%2===0&&GG.length>1){const j=GG.length>2&&gn%4===0?2:0,a=GG[1],c=GG[j],mx=(a.x+c.x)/2,mz=(a.z+c.z)/2,l=Math.hypot(a.x-c.x,a.z-c.z)||1;gk={j,a,c,s:0,A:[mx+(a.x-c.x)/l*.40,mz+(a.z-c.z)/l*.40],C:[mx-(a.x-c.x)/l*.40,mz-(a.z-c.z)/l*.40]};gf=4}},
  degis=dt=>{const {j,a,c,A,C}=gk;if(a.el>0||c.el>0)return;const d=Math.max(git(a,A[0],A[1],2.0,dt,[],.08),git(c,C[0],C[1],2.0,dt,[],.08));if(!gk.s&&d<.16||gT>9&&!gk.s)gk.s=.01;if(!gk.s)return;dur(a,dt);dur(c,dt);donB(a,c,dt,7);donB(c,a,dt,7);gk.s+=dt;const w=yum(.15,.5,gk.s)*(1-yum(.75,1.05,gk.s));a.dr=['tut',w];c.dr=['tut',w];
   if(gk.s>.6&&!gk.b){gk.b=1;GG[1]=c;GG[j]=a;const e=a.ev;a.ev=c.ev;c.ev=e;gt.el=c;if(!j){a.k.K[8].add(de);a.k.K[8].updateWorldMatrix(true,true)}}if(gk.s>1.1){gf=0;gT=0;if(Math.random()<.6)bagir(GG[0],j?'Tu bavêje!':'Dora min e!',1.5)}},
  gogoki=dt=>{const [V,A]=GG,U=GG[2]||A,b=gt,vy=Math.atan2(A.ev[0]-V.ev[0],A.ev[1]-V.ev[1]);if(!b.el){topGun(b,dt);dokun(b,dt);sinirla(b,GO.x0-.2,GO.x1+.6,GO.z0-.3,GO.z1+.3)}
   for(const n of GG){n.dr=null;if(n.el>0)dur(n,dt)}if(gf===0&&GG.some(n=>n.el>0))return;gT+=dt;if(gf===4){const u=GG.find(n=>n!==gk.a&&n!==gk.c);if(u&&eve(u,dt))donB(u,gk.a,dt);return degis(dt)}
   const kos=()=>{if(V.el>0)return;const t=V.dn?V.ev:[GO.tas[0],GO.tas[1]+.55],d=git(V,t[0],t[1],3.6,dt,GG,.15);if(d<.5&&!V.dn)V.dn=1;else if(d<.3){dur(V,dt);don(V,vy,dt)}};
   if(gf===0){const h=[V,A,U].map(n=>eve(n,dt));if(h[0]){don(V,vy,dt);V.dr=['vur',-1]}if(h[1])don(A,vy+PI,dt);if(U!==A&&h[2])donB(U,V,dt);if(b.el===A&&h.every(q=>q)&&gT>1.4){gf=1;gT=0;if(Math.random()<.35)bagir(V,sec(['Bavêje!','Ez amade me!']),1.4)}}
   else if(gf===1){V.dr=['vur',-1];if(gT<.72)A.dr=['at',gT/.72];if(b.el===A&&gT>.40){// degnegin gectigi noktaya
     const s=V.olc,x=-.78*s,z=.52*s,c=Math.cos(V.a),q=Math.sin(V.a);firlat(b,V.x+x*c+z*q,V.y+.72*s,V.z-x*q+z*c,.80);gS=0}else if(!b.el){gS+=dt;if(gS>.56)V.dr=['vur',(gS-.56)/.62];if(gS>.80){gf=2;gT=0;const u=kis(GO.tut[0]+R(-1.2,3.6),GO.x0+.6,2),w=kis(GO.tut[1]+R(-1.0,3.0),GO.z0+.5,-346.5);firlat(b,u,H(u,w)+.05,w,R(.55,.95));vurSes();if(Math.random()<.4)bagir(U,'Min dît!',1.4)}}}
   else if(gf===2){// top yerde: degnekci tasa kosar, tutan topa
    if(gT<.42)V.dr=['vur',(.24+gT)/.62];else kos();
    if(gT>.25&&!(U.el>0)&&git(U,b.x+b.vx*.2,b.z+b.vz*.2,3.5,dt,GG,.30)<.48&&Math.hypot(b.vx,b.vz)<1.6&&b.y-H(b.x,b.z)<.3){gf=3;gT=0;b.vx=b.vz=b.vy=0}if(gT>14&&!(U.el>0)){b.x=U.x+.3;b.z=U.z;b.vx=b.vz=0}}
   else{kos();// topu alir, atana geri yollar
    if(gT<.85){dur(U,dt);U.dr=['al',gT/.85];if(gT>.42)b.el=U}
    else if(U===A){if(eve(A,dt)&&V.dn)tur()}
    else if(gT<1.35){dur(U,dt);donB(U,A,dt,7)}
    else if(b.el===U){U.dr=['at',(gT-1.35)/.72];A.dr=['tut',yum(1.4,1.8,gT)];donB(A,U,dt);if(gT>1.75){U.uc=kis(Math.hypot(A.x-U.x,A.z-U.z)*.14,.45,1.0);firlat(b,A.x+Math.sin(A.a)*.32,A.y+.80*A.olc,A.z+Math.cos(A.a)*.32,U.uc);gS=0}}
    else if(!b.el){gS+=dt;A.dr=['tut',1];if(gT<2.07)U.dr=['at',(gT-1.35)/.72];if(gS>=U.uc){b.el=A;b.vx=b.vy=b.vz=0;A.ct=.35}}
    else{if((A.ct-=dt)>0)A.dr=['tut',A.ct/.35];if(V.dn&&Math.hypot(V.x-V.ev[0],V.z-V.ev[1])<.4)tur()}}
   for(const n of GG){n.x=kis(n.x,GO.x0,GO.x1+.4);n.z=kis(n.z,GO.z0,GO.z1)}};
 // ---------------- ip atlama: kizin iki elinden gecen ip her karede yeniden bukulur
 const IN=22,IK=5,ipG=new T.BufferGeometry(),ipP=new Float32Array((IN+1)*IK*3),ipN=new Float32Array((IN+1)*IK*3);let ipM=null,ipF=0;if(IP.length){const I=[];for(let i=0;i<IN;i++)for(let j=0;j<IK;j++){const a=i*IK+j,b=i*IK+(j+1)%IK;I.push(a,b,a+IK,b,b+IK,a+IK)}ipG.setAttribute('position',new T.BufferAttribute(ipP,3).setUsage(T.DynamicDrawUsage));ipG.setAttribute('normal',new T.BufferAttribute(ipN,3).setUsage(T.DynamicDrawUsage));ipG.setIndex(I);ipM=new T.Mesh(ipG,new T.MeshLambertMaterial({color:'#d8c9a0',side:T.DoubleSide}));ipM.frustumCulled=false;ipM.layers.enable(1);ipM.receiveShadow=true;sc.add(ipM)}
 const eX=new T.Vector3(),eY=new T.Vector3(),ipGun=n=>{for(const [i,v] of [[8,v1],[20,v2]]){const b=n.k.K[i];b.updateWorldMatrix(true,false);v.set(0,-.09,.02).applyMatrix4(b.matrixWorld)}const mx=(v1.x+v2.x)/2,my=(v1.y+v2.y)/2,mz=(v1.z+v2.z)/2,ax=v2.x-v1.x,ay=v2.y-v1.y,az=v2.z-v1.z,fx=Math.sin(n.a),fz=Math.cos(n.a),y0=H(n.x,n.z)+.015,D=my-y0,ph=n.dur?PI:ipF,cy=Math.cos(ph),cz=Math.sin(ph),Q=[];
  for(let i=0;i<=IN;i++){const u=i/IN*2-1,q=1-Math.pow(Math.abs(u),2.6),g=u*.5*(1+.8*Math.abs(u)*(1-Math.abs(u))),r=q*(cy<0?D:D+.03),o=cz*r+(n.dur?q*.12:0);Q.push([mx+ax*g+fx*o,Math.max(y0,my+ay*g+cy*r),mz+az*g+fz*o])}
  for(let i=0;i<=IN;i++){const a=Q[Math.max(0,i-1)],b=Q[Math.min(IN,i+1)];v3.set(b[0]-a[0],b[1]-a[1],b[2]-a[2]).normalize();eX.set(fx,.01,fz).cross(v3).normalize();eY.copy(v3).cross(eX);for(let j=0;j<IK;j++){const t=j/IK*2*PI,c=Math.cos(t),s=Math.sin(t),o=(i*IK+j)*3;for(const [e,A,B] of [[0,eX.x,eY.x],[1,eX.y,eY.y],[2,eX.z,eY.z]]){const m=A*c+B*s;ipN[o+e]=m;ipP[o+e]=Q[i][e]+m*.0075}}}
  ipG.attributes.position.needsUpdate=ipG.attributes.normal.needsUpdate=true};
 // atlayan kiz yorulunca ipi oburune goturur, sonra yerine doner. ipA 0 atlar, 1 goturur, 2 verir
 let ipA=0,ipT=0;const ipSira=dt=>{const [a,b]=IP;if(a.el>0||b.el>0){dur(a,dt);dur(b,dt);return}ipT+=dt;if(!ipA){const x=git(a,a.ev[0],a.ev[1],1.8,dt,[],.06),y=git(b,b.ev[0],b.ev[1],1.8,dt,[],.06);a.yol=x>.12;b.yol=y>.12;if(ipT>17){ipA=1;ipT=0;a.yol=1}}
  else if(ipA===1){donB(b,a,dt,3);const l=Math.hypot(a.x-b.x,a.z-b.z)||1;if(git(a,b.x+(a.x-b.x)/l*.74,b.z+(a.z-b.z)/l*.74,1.7,dt,[],.06)<.14||ipT>6){ipA=2;ipT=0}}
  else{dur(a,dt);dur(b,dt);donB(a,b,dt);donB(b,a,dt);if(ipT>.55){IP.reverse();a.no=1;b.no=0;a.yol=1;ipA=0;ipT=0;ipF=PI*1.2;if(Math.random()<.6)bagir(b,'Niha dora min e!',1.6)}}};
 // ---------------- misket: sirayla fiske; bilyeler iki cocugun arasinda
 const MI=[];let misM=null,msT=0,msS=0,msK=0;if(MS.length){const cx=(MS[0].x+MS[1].x)/2,cz=(MS[0].z+MS[1].z)/2;misM=new T.InstancedMesh(new T.SphereGeometry(.0155,10,8),new T.MeshLambertMaterial({color:'#ffffff'}),8);misM.frustumCulled=false;misM.layers.enable(1);sc.add(misM);const C=new T.Color();['#3a8ac8','#c8452f','#e9c84a','#3f9a5a','#e4e0d6','#7a4aa0','#2f6bd0','#d07a2f'].forEach((r,i)=>{const a=i*2.4;MI.push({x:cx+Math.cos(a)*(.05+.028*i),z:cz+Math.sin(a)*(.05+.028*i),vx:0,vz:0});misM.setColorAt(i,C.set(r))})}
 const misket=dt=>{msT+=dt;const n=MS[msS],o=MS[1-msS],cx=(n.ev[0]+o.ev[0])/2,cz=(n.ev[1]+o.ev[1])/2;if(!(n.el>0)){if(msT>3.0&&!msK){msK=1;const a=MI[msS],t=MI[2+Math.floor(Math.random()*6)];a.x=n.x+(cx-n.x)*.62;a.z=n.z+(cz-n.z)*.62;const l=Math.hypot(t.x-a.x,t.z-a.z)||1,g=R(1.0,1.5);a.vx=(t.x-a.x)/l*g;a.vz=(t.z-a.z)/l*g}if(msT>4.6){msT=0;msK=0;msS=1-msS;if(Math.random()<.2)bagir(MS[msS],'Dora min e!',1.5)}}else msT=Math.min(msT,2.4);
   MI.forEach((a,i)=>{const v=Math.hypot(a.vx,a.vz);if(v<.01){a.vx=a.vz=0;return}const s=Math.max(0,v-1.1*dt)/v;a.vx*=s;a.vz*=s;a.x+=a.vx*dt;a.z+=a.vz*dt;const u=a.x-cx,w=a.z-cz,q=Math.hypot(u,w);if(q>.42){a.vx=-u*.3;a.vz=-w*.3;a.x=cx+u/q*.42;a.z=cz+w/q*.42}MI.forEach((b,j)=>{if(j===i)return;const x=b.x-a.x,z=b.z-a.z,d=Math.hypot(x,z);if(d<.031&&d>1e-4){const p=(a.vx-b.vx)*x/d+(a.vz-b.vz)*z/d;if(p>0){a.vx-=p*x/d*.95;a.vz-=p*z/d*.95;b.vx+=p*x/d*.95;b.vz+=p*z/d*.95}const g=(.031-d)/2;a.x-=x/d*g;a.z-=z/d*g;b.x+=x/d*g;b.z+=z/d*g}})});
   MI.forEach((a,i)=>misM.setMatrixAt(i,mT.makeTranslation(a.x,H(a.x,a.z)+.015,a.z)));misM.instanceMatrix.needsUpdate=true};
 // ---------------- cizim: durus, bakis, golge
 const ciz=(n,dt,uk)=>{const k=n.k,t=n.t,d=n.pd,kn=n.el>0;n.y=H(n.x,n.z);let zy=0;
  /* ayaklar gercek yer degisimine uyar: itilen, yana kayan ya da oldugu yerde donen cocuk adim atar; engele dayanan bosuna kosmaz */{const q=Math.max(dt,1e-3),x=n.x-(n.ox??n.x),z=n.z-(n.oz??n.z),m=Math.hypot(x,z)/q,w=Math.abs(acf(n.a-(n.oa??n.a)))/q,h=Math.min(4.5,Math.max(m,Math.min(1,w*.24)));n.ox=n.x;n.oz=n.z;n.oa=n.a;n.gv=(n.gv||0)+(h-(n.gv||0))*Math.min(1,dt*11)}
 
  if(kn&&n.ob!=='m'&&n.v<.1){donB(n,P,dt,4);if(n.el>1.2&&n.el%4<2.2)poz.selam(k,t);else poz.dur(k,t);n.dur=1}
  else{n.dur=0;if(n.ob==='f'){if(n.sv){DU.sevin(k,t);zy=Math.abs(Math.sin(t*4.5))*(n.golcu?.20:.11)}else if(n.kl&&n.yan&&n.v<.22)DU.kale(k,t,n.yv,n.yh||0);else if(n.gv>.22)poz.yuru(k,dt,n.gv/n.olc);else poz.dur(k,t);if(n.vp<1)DU.sut(k,n.vp,n.vg||.6)}
   else if(n.ob==='g'){const q=n.dr;if(n.gv>.22&&!(q&&(q[0]==='vur'||n.v<.22)))poz.yuru(k,dt,n.gv/n.olc);else if(!q)poz.dur(k,t);else if(q[0]==='al'){poz.topla(k,0);const w=Math.sin(PI*kis(q[1],0,1)),H=k.H;for(let i=0;i<56;i++)if(!(i>11&&i<16||i===19||i===20||i===42||i===43||i===1||i===0))H[i]*=w;H[6]=-1.35*w;H[10]=-.12}else DU[q[0]](k,q[0]==='tut'?t:kis(q[1],-1,1),q[0]==='tut'?q[1]:t)}
   else if(n.ob==='i'){if(n.gv>.22&&(n.v>.05||n.no||n.yol)){poz.yuru(k,dt,n.gv/n.olc);n.dur=1}else if(ipA===2||ipA&&!n.no){DU.tut(k,t,1);n.dur=1}else if(n.yol){poz.dur(k,t);n.dur=1}else if(!n.no){ipF=(ipF+dt/.60*2*PI)%(2*PI);/* 0: ip tepede, pi: ayak altinda */const p=((ipF-PI)/(2*PI)+1.5)%1,u=Math.max(0,1-((p-.5)/.24)**2);zy=.115*u;DU.ip(k,t,ipF,u,yum(.1,.8,u));don(n,n.a0,dt)}else{if(t%11<7)DU.alkis(k,t);else poz.dur(k,t);if(!ipA)don(n,n.a0,dt,3)}}
   else if(n.ob==='m'){const s=MS[msS]===n&&!kn,y=s?yum(1.6,2.6,msT)*(1-yum(3.5,4.3,msT)):0;DU.com(k,t,y,s?yum(2.95,3.05,msT)*(1-yum(3.3,3.8,msT)):0)}
   else{const g=golT>.25+n.no*.2&&golT<3.6;if(!g)poz.dur(k,t);else if(k.bst)poz.selam(k,t);else DU.alkis(k,t+n.no);if(d<4&&!g&&acik())donB(n,P,dt,2);else don(n,Math.atan2(kis(top.x,14,20)-n.x,kis(top.z,-357,-347)-n.z),dt,1.2)}}
  if(k.bst)poz.baston(k);
  // bakis: konusulan oyuncuya, yoksa oyuna
  const o=n.ob,h=kn||d<3.2&&acik()&&n.v<.3&&o!=='m'?n.bk.set(P.x,P.y+(P.bin?2.2:1.58),P.z):o==='f'||o==='s'?n.bk.set(top.x,top.y,top.z):o==='g'?n.bk.set(gt.x,gt.y,gt.z):o==='i'&&n.no?n.bk.set(IP[0].x,IP[0].y+1.05,IP[0].z):null,u=h?Math.hypot(h.x-n.x,h.z-n.z):0;k.bakis=h&&u>.6&&Math.abs(acf(Math.atan2(h.x-n.x,h.z-n.z)-n.a))<1.6?h:null;
  k.kok.position.set(n.x,n.y+zy,n.z);k.kok.rotation.y=n.a;k.uygula(dt,n.gv>.22?18:o==='i'&&!n.no?40:n.vp<1||n.dr||n.sv?16:7);
  if(d<24&&uk<30){if((n.gt-=dt)<0){n.gt=n.v?.35:1.5;n.g=golgede(n.x,n.y,n.z)}nor(n.x,n.z,n.nor);k.golge(yn.set(n.x,n.y+.03,n.z),n.nor,gun,n.g*.6);n.gk=1}else golgesiz(n)},golgesiz=n=>{if(n.gk!==0){n.gk=0;n.k.golge(yn,YK,gun,0)}};
 const topCiz=(b,uk)=>{if(b.el){elde(b.el,v3);b.x=v3.x;b.y=v3.y;b.z=v3.z}const g=uk<70;b.m.visible=g;if(!g){b.gol(yn,YK,gun,0);return}topKoy(b);if(uk<26&&pd<24){if((b.gt-=1)<0){b.gt=12;b.g=golgede(b.x,b.y,b.z)}nor(b.x,b.z,yn);b.gol(v1.set(b.x,H(b.x,b.z)+.02,b.z),yn,gun,b.g*.6)}else b.gol(yn,YK,gun,0)};
 // isim yalniz en yakindaki cocugun ustunde
 let gizli=0,bir=0,adT=0;const adTik=()=>{let y=null,m=4.2;for(const n of L)if(n.pd<m){m=n.pd;y=n}for(const n of L)if(n.adE){const s=n===y?MEYDAN_AD[n.ad]:'';if(n.adE.textContent!==s){n.adE.textContent=s;n.adE.gen=0}}};
 return {L,top,gt,skor,MI,durum:()=>({gf,gT,golT,skor}),gun(dt,evde){const c=cam.position;cd=Math.hypot(c.x-14,c.z+352);if(cd>135||evde){if(!gizli){gizli=1;for(const n of L){n.k.goster(false,-1);golgesiz(n)}for(const b of [top,gt])if(b){b.m.visible=false;b.gol(yn,YK,gun,0)}if(ipM)ipM.visible=false;if(misM)misM.visible=false}return}gizli=0;dt=Math.min(dt,.1);pd=99;
   for(const n of L){n.t+=dt;n.el=Math.max(0,n.el-dt);n.pd=Math.hypot(P.x-n.x,P.z-n.z);if(n.pd<pd)pd=n.pd;if(!golT)n.golcu=0}
   if(dt>0){futbol(dt);if(GG.length)gogoki(dt);if(IP.length)ipSira(dt);if(misM&&(misM.visible=cd<60))misket(dt)}
   bir++;L.forEach((n,i)=>{const uk=Math.hypot(c.x-n.x,c.z-n.z);if(uk>115){n.k.goster(false,-1);golgesiz(n);n.ka=0;return}n.k.goster(uk>.85,uk);n.ka+=dt;/* uzakta seyrek hesap */if((bir+i)%(uk>75?5:uk>45?3:1))return;const q=Math.min(n.ka,.2);n.ka=0;ciz(n,q,uk)});
   topCiz(top,Math.hypot(c.x-top.x,c.z-top.z));if(gt)topCiz(gt,Math.hypot(c.x-gt.x,c.z-gt.z));if(ipM&&(ipM.visible=Math.hypot(c.x-IP[0].x,c.z-IP[0].z)<50))ipGun(IP[0]);if((adT-=dt)<0){adT=.3;adTik()}}}};
