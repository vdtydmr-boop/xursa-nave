// Tas ve sapan: yol kenarindaki tas yiginlarindan toplanir, sayi tusuyla (telefonda esya dugmesiyle) atilir. Urkutur, oldurmez.
// Sapani Sivan Keles ogretir: uc hedef tasi devrilince senin olur, tas daha uzaga ve sert gider
import * as T from 'three';import {poz} from 'kisi';
const kis=(v,a,b)=>v<a?a:v>b?b:v,acf=a=>Math.atan2(Math.sin(a),Math.cos(a)),TAU=Math.PI*2,V=(...a)=>new T.Vector3(...a),EN=10,G=12;
export const silahKur=({sc,P,O,GP,ses,soyle,uyari,H,zemin,dolu,suY,dalga,ZR,KT,E,SR,cam,bakY,bakX,DVS,ILR,KRT,KPK,yiginlar,kisi,oyun,serbest,canlar,isaret=()=>{},sozVar=()=>false})=>{/* yarim kalan ders: Sivan donunce kendisi seslenir */let yarim=0,yT=0;
 const m1=new T.Matrix4(),q1=new T.Quaternion(),q2=new T.Quaternion(),v1=V(),v2=V(),v3=V(),bir=V(1,1,1),YE=V(0,1,0);let t=99,sur=.7,sap=false,at=null,zm=0,soyT=-9,hd=null;
 // ---------------- sekiller: yumru taslar tek cizimde (yiginlar, havadaki ve yerdeki taslar, hedefler)
 const tg=new T.IcosahedronGeometry(1,1);{const p=tg.attributes.position;for(let i=0;i<p.count;i++){v1.fromBufferAttribute(p,i);const k=1+.16*Math.sin(v1.x*3.1+v1.y*2.3)+.10*Math.sin(v1.z*5.2-v1.y*3.7);p.setXYZ(i,v1.x*k,v1.y*k*.74,v1.z*k)}tg.computeVertexNormals()}
 const YB=9,HV=8,HD=3,N=yiginlar.length*YB+HV+HD*2,tas=new T.InstancedMesh(tg,new T.MeshLambertMaterial({color:'#ffffff'}),N),C=new T.Color();tas.frustumCulled=false;tas.receiveShadow=true;tas.castShadow=false;let s0=7;const R=()=>(s0=(s0*16807)%2147483647)/2147483647;
 const koy=(i,x,y,z,b,a=0,c=0)=>{q1.setFromAxisAngle(YE,a);if(c)q1.multiply(q2.setFromAxisAngle(v3.set(1,0,0),c));m1.compose(v1.set(x,y,z),q1,v2.set(b,b,b));tas.setMatrixAt(i,m1)},gizle=i=>{m1.makeScale(0,0,0);tas.setMatrixAt(i,m1)};
 const Y=yiginlar.map(([x,z],j)=>{const L=[];for(let i=0;i<YB;i++){const u=i>5,a=i/6*TAU+R(),r=u?.075:.155+.05*R(),X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,b=.052+.030*R();L.push([X,H(X,Z)+(u?.105:.03),Z,b,R()*6]);C.setHSL(.09+.03*R(),.08+.10*R(),.46+.20*R());tas.setColorAt(j*YB+i,C)}return {x,z,L,n:YB,t:0}});
 const yigYaz=j=>{const y=Y[j];for(let i=0;i<YB;i++){if(i<y.n)koy(j*YB+i,...y.L[i]);else gizle(j*YB+i)}tas.instanceMatrix.needsUpdate=true};Y.forEach((_,j)=>yigYaz(j));const h0=Y.length*YB,d0=h0+HV;for(let i=h0;i<N;i++){gizle(i);tas.setColorAt(i,C.set(i<d0?'#a39a8c':(i-d0)%2?'#d9d2c4':'#8b8378'))}sc.add(tas);
 const U=Array.from({length:HV},()=>({t:-1,x:0,y:0,z:0,vx:0,vy:0,vz:0,sap:false}));let ui=0;
 // sapan: iki ince ip ve deri avuc
 const SP=new T.Group(),ipG=new T.CylinderGeometry(.0035,.0035,1,5).translate(0,-.5,0),der=new T.MeshLambertMaterial({color:'#6a4a2e'}),ip1=new T.Mesh(ipG,der),ip2=new T.Mesh(ipG,der),avc=new T.Mesh(new T.SphereGeometry(.034,8,6).scale(1,.55,1.25),der);SP.add(ip1,ip2,avc);SP.traverse(o=>{o.matrixAutoUpdate=false;o.frustumCulled=false});SP.visible=false;sc.add(SP);
 const say=()=>ILR.esya('tas'),koyS=n=>{ILR.esyaKoy('tas',kis(n,0,EN));if(n>0||ILR.esya('sapan'))GP.ekle('kevir',ILR.esya('sapan')?'Berkanî':'Kevir');GP.cizE()};
 const uygun=()=>!P.bin&&!P.yuzer&&!P.otur&&!P.bay&&!P.tir&&!P.dal&&!P.tasi&&!(P.topla>0)&&!(P.selam>0)&&!GP.mesgul&&!DVS.kac&&oyun();
 // yolda insan, esek ya da surunun hayvani varsa atilmaz
 const onunde=a=>{const s=Math.sin(a),c=Math.cos(a),y=(n,g)=>{const dx=n.x-P.x,dz=n.z-P.z,i=dx*s+dz*c;return i>-.3&&i<20&&Math.abs(dx*c-dz*s)<g};for(const n of KT)if(n.k&&n.k.kok.visible&&y(n,.9))return 'k';for(const f of canlar)for(const n of f())if(y(n,.9))return 'k';if(y(E,1.1))return 'h';for(const k of SR)if(y(k,.8))return 'h';return null};
 const dus=()=>[...KRT.liste(),...KPK.liste()];
 const S={kir:tas,yig:Y,al(j){const y=Y[j],a=Math.min(EN-say(),y.n);if(a<=0){uyari('Bêrîka te tijî ye');return}y.n-=a;y.t=zm;yigYaz(j);koyS(say()+a);P.topla=.55;P.hy=Math.atan2(y.x-P.x,y.z-P.z);const s=ses();s&&s.tok(.3)},
  // en yakin yigin
  yakin(){if(say()>=EN||!uygun())return -1;let b=-1,m=1.5;Y.forEach((y,j)=>{const u=Math.hypot(y.x-P.x,y.z-P.z);if(y.n&&u<m&&Math.abs(P.y-H(y.x,y.z))<1){m=u;b=j}});return b},
  el(){const j=P.kov?-1:S.yakin();return j<0?null:{t:'ks',j,y:'Keviran hilgire'}},
  ver:n=>koyS(say()+n),sapanVer(){ILR.esyaKoy('sapan',1);koyS(Math.max(say(),5))},say,
  at(){if(t<sur||!uygun())return false;if(!say()){if(zm-soyT>4){soyT=zm;uyari('Kevir tune. Li kêleka rê kevir hene')}return false}const D=dus(),b=bakY();let a=b,h=null,m=1e9;const uz=ILR.esya('sapan')||hd?34:20;for(const d of D){const u=Math.hypot(d.x-P.x,d.z-P.z),q=Math.abs(acf(Math.atan2(d.x-P.x,d.z-P.z)-b));if(u<uz&&q<.42&&u+q*14<m){m=u+q*14;h=d}}if(hd)for(const d of hd)if(!d.dus){const u=Math.hypot(d.x-P.x,d.z-P.z),q=Math.abs(acf(Math.atan2(d.x-P.x,d.z-P.z)-b));if(u<uz&&q<.10&&u+q*14<m){m=u+q*14;h=d}}if(h)a=Math.atan2(h.x-P.x,h.z-P.z);
   const o=onunde(a);if(o){if(zm-soyT>3){soyT=zm;soyle(P,'Na, guneh e!',1.6)}return false}sap=!!(ILR.esya('sapan')||hd);sur=sap?1.02:.70;t=0;at={a,h,e:bakX()};P.hy=a;ILR.esyaKoy('tas',say()-1);GP.cizE();return true},
  get yon(){return at&&t<sur*.9?at.a:null},
  // ogrenme: Sivan'in yaninda uc hedef
  dersVar(){const n=kisi('sivan');return !hd&&!ILR.esya('sapan')&&serbest()&&n&&n.k.kok.visible&&Math.hypot(n.x-P.x,n.z-P.z)<2.8&&uygun()},
  ders(){yarim=0;const n=kisi('sivan'),b=Math.atan2(P.x-n.x,P.z-n.z);let A=null;for(let i=0;i<24&&!A;i++){const a=b+(i%2?1:-1)*Math.ceil(i/2)*.27,L=[-.22,0,.22].map((o,j)=>{const r=11+j*1.6,x=n.x+Math.sin(a+o)*r,z=n.z+Math.cos(a+o)*r;return {x,z,y:zemin(x,z,H(x,z)+.5)}});if(L.every(q=>!dolu(q.x,q.z,q.y+.1)&&Math.abs(q.y-n.y)<2.6))A=L}if(!A)A=[-.22,0,.22].map((o,j)=>{const x=n.x+Math.sin(b+o)*(9+j),z=n.z+Math.cos(b+o)*(9+j);return {x,z,y:H(x,z)}});hd=A.map(q=>({...q,ad:'hedef',dus:0,t:0}));hedY();n.el=9;koyS(EN);soyle(P,'Şivano, ka vê berkaniyê nîşanî min bide.',3);soyle(n,'Kevirekî têxe nav, bizivirîne û berde!',3.6,3.2);soyle(n,'Ka wan her sê keviran bixe.',3.2,7)},
  get ders_(){return hd},birak(){if(hd)hedB()},
  poz(dt){zm+=dt;t+=dt;if(t<sur)poz.tasAt(O(),t/sur,sap,t*15)},
  // el yerine oturduktan sonra: birakma ani, ucus, sapan
  son(dt){const k=O(),an=sur*(sap?.80:.46);if(t<sur&&at){k.K[20].updateWorldMatrix(true,false);v3.set(.0,-.085,.018).applyMatrix4(k.K[20].matrixWorld)}
   if(at&&t>=an&&t-dt<an+.001){const u=U[ui=(ui+1)%HV],hz=sap?27:17.5,h=at.h,x=P.x+Math.sin(at.a)*.35,z=P.z+Math.cos(at.a)*.35,y=P.y+1.62;let vy;if(h){const d=Math.max(1,Math.hypot(h.x-x,h.z-z)),s=d/hz,dy=(h.y??H(h.x,h.z))+(h.ad==='hedef'?.36:.45)-y;/* yuruyen hedefin onune */vy=dy/s+G*s/2;u.vx=(h.x-x)/s;u.vz=(h.z-z)/s;if(h.yon!==undefined&&h.hiz>0){u.vx+=Math.sin(h.yon)*h.hiz*.6;u.vz+=Math.cos(h.yon)*h.hiz*.6}}else{const e=kis(at.e+.14,-.4,.75);u.vx=Math.sin(at.a)*hz*Math.cos(e);u.vz=Math.cos(at.a)*hz*Math.cos(e);vy=Math.sin(e)*hz}Object.assign(u,{t:0,x,y,z,vy,sap,yer:0});const s=ses();s&&s.vin(sap?1.3:.8);DVS.vurus()}
   if(sap&&t<sur*.95&&at){const s=ses();if(s&&Math.floor(t*4.8)!==Math.floor((t-dt)*4.8)&&t<an)s.vin(.45);const a=t*15,L=.52,b=t<an;const x=v3.x+Math.cos(a)*L*(b?1:.3),z=v3.z+Math.sin(a)*L*(b?1:.3),y=v3.y+(b?.06:-L*.9);v2.set(x-v3.x,y-v3.y,z-v3.z);const l=v2.length();q1.setFromUnitVectors(v1.set(0,-1,0),v2.normalize());for(const [p,o] of [[ip1,.008],[ip2,-.008]]){p.matrix.compose(v1.set(v3.x+o,v3.y,v3.z+o),q1,m_.set(1,l,1));p.matrixWorld.copy(p.matrix)}avc.matrix.compose(v1.set(x,y,z),q1,bir);avc.matrixWorld.copy(avc.matrix);SP.visible=true}else SP.visible=false;
   let dg=false;U.forEach((u,i)=>{if(u.t<0)return;u.t+=dt;dg=true;if(u.yer){if(u.t>u.yer){u.t=-1;gizle(h0+i)}return}
    for(let q=0,n=Math.max(1,Math.ceil(dt*60));q<n&&!u.yer;q++){const h=dt/n,s=ses();u.vy-=G*h;u.x+=u.vx*h;u.y+=u.vy*h;u.z+=u.vz*h;
     for(const d of KRT.liste())if(Math.hypot(d.x-u.x,d.z-u.z)<.55&&u.y>d.y-.1&&u.y<d.y+1.05){KRT.isabet(d,u.sap?1:.5,u.sap?1.1:.8);s&&s.tok(.7,1);u.yer=u.t+4;u.vx=u.vz=0}
     if(!u.yer)for(const d of KPK.liste())if(Math.hypot(d.x-u.x,d.z-u.z)<.6&&u.y<(d.y??P.y)+1.1){KPK.korkut(d.x-.1,d.z-.1,Math.PI/4);s&&s.tok(.7,1);u.yer=u.t+4}
     if(!u.yer&&hd)for(const d of hd)if(!d.dus&&Math.hypot(d.x-u.x,d.z-u.z)<.30&&u.y>d.y-.1&&u.y<d.y+.75){d.dus=1;d.t=0;d.a=Math.atan2(u.vx,u.vz);s&&s.tok(1,1);u.yer=u.t+4;vurdu()}
     const w=suY(u.x,u.z),y=zemin(u.x,u.z,u.y+.4);if(!u.yer&&w>-1e8&&u.y<w&&w>y+.05){dalga(u.x,u.z,.8);s&&s.sicra(.15);u.t=-1;gizle(h0+i);return}
     if(!u.yer&&u.y<=y+.03){ZR.duman(u.x,y+.04,u.z,0,.3,0,.35,3);s&&s.tok(.35);if(Math.abs(u.vy)>3&&!u.sek){u.sek=1;u.vy*=-.32;u.vx*=.45;u.vz*=.45;u.y=y+.05}else{u.sek=0;u.y=y+.03;u.yer=u.t+7}}
     else if(!u.yer&&u.t>.06&&dolu(u.x,u.z,u.y)){s&&s.tok(.6);ZR.duman(u.x,u.y,u.z,0,.2,0,.35,3);u.vx*=-.22;u.vz*=-.22;u.x+=u.vx*h*3;u.z+=u.vz*h*3}
     if(u.t>5&&!u.yer){u.yer=u.t}}
    if(u.t>=0)koy(h0+i,u.x,u.y,u.z,.046,u.t*7,u.yer?0:u.t*9)});
   if(hd){let b=0;for(const d of hd)if(d.dus&&d.t<1.2){d.t+=dt;b=1}if(b){hedY();dg=true}if(Math.hypot(hd[1].x-P.x,hd[1].z-P.z)>45){hedB();yarim=1;yT=0;uyari('Ders nîvco ma. Dîsa vegere ba Şivan');const n=kisi('sivan');isaret(n.x,n.z,1)}else if(!say()&&t>3&&U.every(u=>u.t<0||u.yer)){koyS(6);const n=kisi('sivan');n.el=3;soyle(n,'Bi lez neke. Ha ji te re çend kevirên din.',3)}}
   if(dg)tas.instanceMatrix.needsUpdate=true;
   if(yarim&&!hd&&oyun()&&(yT-=dt)<0){yT=1;const n=kisi('sivan'),u=Math.hypot(n.x-P.x,n.z-P.z);if(ILR.esya('sapan'))yarim=0;else{isaret(n.x,n.z);if(u<7&&serbest()&&!sozVar()){yT=14;n.el=Math.max(n.el||0,4);soyle(n,P.bin?'Ji kerî peya be, em dersê biqedînin!':'Ders nîvco ma. Were, em dîsa dest pê bikin!',3.4)}}}
   // bosalan yigin zamanla dolar (gozden uzakta)
   Y.forEach((y,j)=>{if(y.n<YB&&zm-y.t>150&&Math.hypot(y.x-P.x,y.z-P.z)>30){y.n=YB;yigYaz(j)}})}};
 const m_=V();
 // hedef: alttaki buyuk tasin ustunde duran acik renkli tas
 const hedY=()=>{hd.forEach((d,i)=>{koy(d0+i*2,d.x,d.y+.12,d.z,.20,i*2);const q=kis(d.t/.45,0,1);if(d.dus)koy(d0+i*2+1,d.x+Math.sin(d.a)*.55*q,d.y+.36+.35*Math.sin(Math.PI*q)-.29*q,d.z+Math.cos(d.a)*.55*q,.10,d.a,q*6);else koy(d0+i*2+1,d.x,d.y+.36,d.z,.10,i)});tas.instanceMatrix.needsUpdate=true},hedB=()=>{for(let i=0;i<HD*2;i++)gizle(d0+i);tas.instanceMatrix.needsUpdate=true;hd=null},
  vurdu=()=>{const n=kisi('sivan'),k=hd.filter(d=>!d.dus).length;ILR.calis('coban',3);if(k){n.el=2.5;soyle(n,k===2?'Aferîn! Du ma.':'Baş e, yek ma!',2);return}n.el=5;soyle(n,'Destxweş, kuro! Ev berkanî êdî ya te ye.',3.6,.4);const s=ses();s&&s.tamam();ILR.esyaKoy('sapan',1);ILR.bitir('sapan',40);koyS(EN);setTimeout(()=>{if(hd&&hd.every(d=>d.dus))hedB()},4000)};
 GP.kayit('kevir',{ikon:'<path d="M9 18.500c-.6-3.600 2.300-7.900 6.700-8.300 4.600-.4 8.300 2.700 8 6.900-.3 4-3.700 6.300-7.900 6.200-3.900 0-6.300-1.700-6.800-4.800z" stroke-width="2.300" fill="currentColor" fill-opacity=".3"/><path d="M13.500 14.500c1-.9 2.200-1.300 3.600-1.200" stroke-width="1.600"/>',kul:()=>S.at(),sayi:say});
 if(say()||ILR.esya('sapan'))koyS(say());
 return S};
