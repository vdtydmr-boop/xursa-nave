// Havan: eski usul sandikli titun kiyma. Kuru yapraklar uzun tahta sandiga basilir, diz ustundeki tahtayla sikistirilir,
// sol el yapragi yavas yavas agza surer, agizdaki uzun bicak ince ince keser. zevi.js kullanir
import * as T from 'three';
import {kavra,kistir,birak} from './sis.js';
import {poz} from 'kisi';
const TAU=Math.PI*2,kis=(v,a,b)=>v<a?a:v>b?b:v,yum=(a,b,x)=>{const t=kis((x-a)/(b-a),0,1);return t*t*(3-2*t)},hs=(i,j=0)=>{const q=Math.sin(i*127.1+j*311.7)*43758.5453;return q-Math.floor(q)};
// KES: bir sandik kac kesimde biter. AG: agzin onu, TB: yapragin tabani, YH: yapragin sikismis boyu
export const KES=14;const AG=.60,TB=.125,YH=.115,ARKA=-.02,ORTA=.54,/* sapin bicaktan yuksekligi */SY=.13;
// yer: {x,y,z,a} oyuncunun cokecegi nokta ve baktigi yon. var_: sandiga konacak yaprak var mi. bitti(kalite)
export const havanKur=({sc,P,O,yer,ahsap,AZ,ses,hud,bitti,calis,yaz,kay})=>{
 const V=(x,y,z)=>new T.Vector3(x,y,z),G=new T.Group(),odun=new T.MeshLambertMaterial({map:ahsap,color:'#c9a07a'}),koyu=new T.MeshLambertMaterial({map:ahsap,color:'#8a6646'}),demir=new T.MeshLambertMaterial({color:'#8f979a'}),yaM=new T.MeshLambertMaterial({vertexColors:true});
 const kut=(w,h,d,m,x,y,z,ust=G)=>{const e=new T.Mesh(new T.BoxGeometry(w,h,d),m);e.position.set(x,y,z);e.castShadow=!AZ;e.receiveShadow=true;ust.add(e);return e};
 // govde: x sol, y yukari, z agza dogru
 const ZO=(AG+ARKA-.04)/2,ZL=AG-ARKA+.04;kut(.27,.03,ZL,odun,0,TB-.016,ZO);for(const s of [-1,1]){kut(.024,.155,ZL,odun,s*.132,TB+.055,ZO);for(const z of [ARKA+.02,AG-.08])kut(.05,.10,.06,koyu,s*.105,.05,z)}kut(.24,.14,.022,koyu,0,TB+.05,ARKA-.045);
 // agiz: iki dikme, ust basi ve demir dudak
 for(const s of [-1,1])kut(.045,.33,.05,koyu,s*.150,TB+.10,AG-.02);kut(.345,.045,.055,koyu,0,TB+.285,AG-.02);kut(.262,.018,.014,demir,0,TB-.006,AG+.012);
 // yaprak: ust uste yatmis koyu kuru yapraklar; boyu z olcegiyle kisalir, ucu hep agza bakar
 const yG=(()=>{const g=new T.BoxGeometry(.225,1,1,8,9,12),p=g.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),k=Math.round((y+.5)*9);p.setX(i,x*(.97+.06*hs(k,Math.round(z*12))));p.setY(i,y+.07*Math.sin(x*40+k*2)*Math.sin(z*11+k)*(y>.4?1:.4));const t=(k%2?.55:1.25)+.9*hs(Math.round(x*22)+k*7,Math.round(z*9))-.25;c.push(.115*t,.062*t,.020*t)}g.translate(0,.5,-.5);g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.computeVertexNormals();return g})(),yp=new T.Mesh(yG,yaM);yp.receiveShadow=true;yp.position.y=TB;G.add(yp);
 // diz tahtasi
 const dt_=kut(.205,.028,.30,odun,0,0,.17);
 // bicak: sol dikmedeki milden doner, sap sagda. Milin ekseni z
 const B=new T.Group(),bG=(()=>{const s=new T.Shape();s.moveTo(.02,.016);s.lineTo(-.30,.020);s.quadraticCurveTo(-.345,.018,-.345,-.02);s.quadraticCurveTo(-.335,-.072,-.28,-.078);s.lineTo(.01,-.070);s.quadraticCurveTo(.03,-.03,.02,.016);return new T.ExtrudeGeometry(s,{depth:.005,bevelEnabled:true,bevelSize:.0015,bevelThickness:.0015,bevelSegments:1,curveSegments:6})})(),bM=new T.Mesh(bG,demir);bM.castShadow=!AZ;B.add(bM);{const m=new T.Mesh(new T.CylinderGeometry(.015,.019,.15,9).rotateZ(Math.PI/2),koyu);m.position.set(-.405,SY,.003);m.castShadow=!AZ;B.add(m);/* sap bicaktan yukari kivrik: el sandiga carpmaz */const d=new T.Mesh(new T.BoxGeometry(.018,SY+.03,.010),demir);d.position.set(-.335,SY/2,.003);B.add(d);const q=new T.Mesh(new T.CylinderGeometry(.011,.011,.05,8).rotateX(Math.PI/2),demir);B.add(q)}B.position.set(.150,TB+.085,AG+.022);G.add(B);
 G.position.set(yer.x,yer.y,yer.z);G.rotation.y=yer.a;sc.add(G);G.traverse(e=>e.updateMatrix());G.updateMatrixWorld(true);
 // kesilen tellerin dususu
 const TN=AZ?20:48,TL=new T.InstancedMesh(new T.BoxGeometry(.07,.003,.004),new T.MeshLambertMaterial({color:'#ffffff'}),TN),tl=Array.from({length:TN},()=>[0,0,0,0,0,0,0]),m1=new T.Matrix4(),q1=new T.Quaternion(),e1=new T.Euler(),bos=new T.Matrix4().makeScale(0,0,0),C=new T.Color();TL.frustumCulled=false;for(let i=0;i<TN;i++){TL.setMatrixAt(i,bos);const c=.75+.5*hs(i,7);TL.setColorAt(i,C.setRGB(.46*c,.255*c,.09*c))}sc.add(TL);let ti=0,tv=true;
 const w_=(x,y,z)=>V(x,y,z).applyMatrix4(G.matrixWorld),yn=(x,y,z)=>V(x,y,z).applyQuaternion(G.quaternion);
 const dok=n=>{for(let k=0;k<n;k++){const i=ti=(ti+1)%TN,p=w_((Math.random()-.5)*.2,TB+YH*Math.random(),AG+.04),v=yn((Math.random()-.5)*.3,.1,.35+.35*Math.random());tl[i]=[p.x,p.y,p.z,v.x,v.y,v.z,1]}tv=true};
 const telGun=dt=>{if(!tv)return;tv=false;tl.forEach((t,i)=>{if(t[6]>0){t[6]-=dt*1.6;t[4]-=6*dt;t[0]+=t[3]*dt;t[1]+=t[4]*dt;t[2]+=t[5]*dt;if(t[1]<yer.y+.05)t[6]=0;tv=true}TL.setMatrixAt(i,t[6]>0?m1.compose(V(t[0],t[1],t[2]),q1.setFromEuler(e1.set(t[6]*5+i,i*2.1,t[6]*3)),V(1,1,1)):bos)});TL.instanceMatrix.needsUpdate=true};
 // gosterge: yaprak agizdan cikar; yesilde kesilirse ince kiyim olur
 const kt=document.createElement('div');kt.className='hvn';kt.id='hvn';kt.hidden=true;kt.innerHTML='<span></span><div><i></i><i class="o"></i><u></u></div>';const st=document.createElement('style');st.textContent='#hvn{position:absolute;left:50%;bottom:calc(var(--ke) + 62px);transform:translateX(-50%);width:min(360px,60vw);padding:8px 12px 10px;border-radius:14px;background:#17140fd9;box-shadow:inset 0 0 0 1px #e0b87840;color:#fffaf0;font:600 14px/1.3 system-ui,sans-serif;text-align:center;pointer-events:none}#hvn[hidden]{display:none}@media(max-height:480px){#hvn{bottom:calc(var(--ke) + 46px);padding:5px 10px 7px}#hvn div{height:12px;margin-top:4px}}#hvn div{position:relative;height:16px;margin-top:6px;border-radius:8px;background:#0008;overflow:hidden}#hvn i{position:absolute;top:0;bottom:0;background:#8fd16a80}#hvn i.o{background:#b9e69a}#hvn u{position:absolute;inset:0 auto 0 0;width:0;background:linear-gradient(90deg,#6b3f1c,#b0743a);border-right:3px solid #fffaf0;mix-blend-mode:normal;opacity:.92}body:has(#hvn:not([hidden])) :is(#drs,#fcp){visibility:hidden}';document.head.append(st);hud.append(kt);
 const [yz,cb]=kt.children,[y1,y2,ub]=cb.children,YA=.50,YB=.80;y1.style.left=YA*100+'%';y1.style.width=(YB-YA)*100+'%';y2.style.left='60%';y2.style.width='10%';
 // h: surmekte olan is. n kesilen, g agizdan cikan (0-1), k kesis zamani, p puan, t oturus
 let h=null,W=0,dolu=0,soz='';const aktif=()=>!!(P.otur&&P.otur.hv),S={G,
  aktif,get n(){return h?h.n:0},get h(){return h},
  // oturur; yarim kalan sandik kaldigi yerden surer
  otur(){if(!h)h={n:0,g:0,k:0,p:0,vur:0,bic:1};h.g=0;h.k=0;h.bek=.9;const x=P.x,z=P.z;P.otur={t:0,hv:1,b:1e9,x:P.x,z:P.z};P.x=yer.x;P.z=yer.z;P.yon=yer.a;P.hiz=0;kay(x-P.x,z-P.z);kt.hidden=false;soz='Hêdî hêdî bajo ber devî';const g=ses();g&&g.adim('yaprak')},
  kalk(){if(!aktif())return;P.otur=null;const f=yn(0,0,-.46);kay(-f.x,-f.z);P.x=yer.x+f.x;P.z=yer.z+f.z;kt.hidden=true;yaz()},
  birak(){S.kalk();h=null},
  // E: bicagi indir
  el(){return h&&h.bek<=0&&!h.k?{t:'is',y:'Bibire!',f:S.kes}:null},
  kes(){if(!h||h.k||h.bek>0)return;const g=h.g,d=g>=.60&&g<=.70?2:g>=YA&&g<=YB?1:0;h.k=.0001;h.vur=0;h.d=d;h.ince=g;h.p+=[0,1,2][d];soz=d>1?'Pir zirav!':d?'Zirav e!':g<YA?'Zû bû':'Hinekî stûr ma'},
  oyna(dt,ix,iz){const o=P.otur;P.x=yer.x;P.z=yer.z;if(Math.abs(iz)>.5||Math.abs(ix)>.5){if((o.k=(o.k||0)+dt)>.45&&o.t>.9){S.kalk();return}}else o.k=0;
   if(h.bek>0)h.bek-=dt;else if(h.k){h.k+=dt;const g=ses();if(!h.vur&&h.k>.13){h.vur=1;if(g){g.tok?g.tok(.35,0):g.kopar();setTimeout(()=>g.adim('yaprak'),90)}dok(h.ince<.25?5:AZ?9:20);h.n++;h.g=0;calis(1)}if(h.k>.42){h.k=0;if(h.n>=KES){const q=h.p/(KES*2);S.kalk();h=null;bitti(q);return}}}
   else h.g=Math.min(1,h.g+dt*(.62+.022*h.n));
   const y=`${soz} · ${h.n}/${KES}`;if(yz.textContent!==y)yz.textContent=y;ub.style.width=h.g*100+'%'},
  // ellerin ve dizin durusu
  poz(k){poz.havan(k,h?h.bic:1,h?h.g:0)},
  son(k){if(!aktif()||!h){if(k.hvn){k.hvn=0;if(k.kvr)birak(k)}return}k.hvn=1;const w=yum(.25,.8,P.otur.t),a=B.rotation.z,c=Math.cos(a),s=Math.sin(a),x=-.405;
   kavra(k,5,w_(B.position.x+x*c-SY*s,B.position.y+x*s+SY*c,B.position.z),yn(-c,-s,0),yn(0,-.25,1),yn(-.8,-.35,-.3),[1.1,1.5,-.6,0,.1],w);
   const sagH=k.kvr.hata,u=h.g;kistir(k,17,w_(.045,TB+YH+.045,.34+.05*u),yn(-.25,-.30,.92),yn(-.9,.35,0),yn(.85,-.25,-.2),[.35,.35,0,0,.2],w);if(S.hata)S.hata.push([+h.bic.toFixed(2),sagH,k.kvr.hata])},
  // kamera agzin onunden, yandan bakar
  kam(pos,bak,dt){W=kis(W+(aktif()?1:-1)*dt/.7,0,1);const w=W*W*(3-2*W);if(w>0){pos.lerp(w_(-.84,1.16,1.52),w);bak.lerp(w_(0,.36,.34),w)}return w},
  // var_: odada bekleyen yaprak payi 0-1
  gun(dt,var_){const d=h||var_?1:0;dolu+=(d-dolu)*Math.min(1,dt*5);const n=h?h.n+(h.k&&!h.vur?0:0):0,L=Math.max(.16,ORTA*(1-n/KES*.62)),gz=h?(h.k&&h.vur?0:h.g*.05):0,Y=YH*(aktif()?1:1.45),v=!!(h||var_);yp.visible=v;yp.position.z=AG-.01+gz;yp.scale.set(1,Y,L+gz);dt_.visible=true;dt_.position.y=TB+(v?Y+.012:.014);
   if(h){const t=h.k,r=t?(t<.13?1-t/.13:yum(.20,.42,t)):1;h.bic=r}B.rotation.z=-(h&&aktif()?.52*h.bic:.10);for(const e of [yp,dt_,B]){e.updateMatrix();e.updateMatrixWorld(true)}telGun(dt)}};
 S.gun(0,false);return S};
