// Titun sandigi (havan): ustu acik egik sandik, demir agiz, kollu bicak. Tutun arkadan elle itilir, bicak agizdan cikani keser.
// Eksen: tutun +x yonune ilerler, agiz x=0. ayar(itme 0-1, bicak 0-1, pay m): kalip ne kadar bitti, bicak ne kadar indi, agizdan cikan ince pay
import * as T from 'three';
const hs=(i,k)=>{const s=Math.sin(i*127.1+k*311.7)*43758.5453;return s-Math.floor(s)};
// kenari kirik tahta: damar en uzun kenar boyunca
const tahta=(a,b,c,kr=.004,dg=0)=>{const s=new T.Shape(),x=a/2-kr,y=b/2-kr;s.moveTo(-x,-y);s.lineTo(x,-y);s.lineTo(x,y);s.lineTo(-x,y);const g=new T.ExtrudeGeometry(s,{depth:c-2*kr,bevelEnabled:true,bevelThickness:kr,bevelSize:kr,bevelSegments:2,steps:1});g.translate(0,0,-c/2+kr);return kapla(g,[a,b,c],dg)};
const kapla=(g,[a,b,c],dg=0)=>{const p=g.attributes.position,n=g.attributes.normal,u=g.attributes.uv,m=a>=b&&a>=c?0:b>=c?1:2;for(let i=0;i<p.count;i++){const q=[p.getX(i),p.getY(i),p.getZ(i)],w=[Math.abs(n.getX(i)),Math.abs(n.getY(i)),Math.abs(n.getZ(i))],e=w[0]>w[1]&&w[0]>w[2]?0:w[1]>w[2]?1:2,o=[0,1,2].filter(k=>k!==e),l=o.includes(m)?m:o[0],k=o.find(k=>k!==l);u.setXY(i,q[k]*2.6+dg*.37,q[l]*1.25+dg*.61)}return g};
export const sandikKur=({ahsap,ahsapN,AZ=false,mal})=>{
 const L=mal||(o=>new T.MeshLambertMaterial(o)),G=new T.Group(),S=new T.Group();G.add(S);S.position.y=.36;S.rotation.z=-.085;
 const od=(...r)=>L({map:ahsap,normalMap:ahsapN||null,color:new T.Color(...r)}),o1=od(1.55,1.95,2.3),o2=od(1.0,1.22,1.42),dm=L({color:'#5b5d5e'}),kd=L({color:'#3d3b39'}),ce=L({color:'#c3cacc'});
 const ko=(g,m,x,y,z,ust=S)=>{const e=new T.Mesh(g,m);e.position.set(x,y,z);e.castShadow=e.receiveShadow=true;ust.add(e);return e};
 // sandik: taban, iki yan, arka
 ko(tahta(1.0,.026,.215,.004,1),o1,-.5,-.013,0);for(const s of [-1,1]){const g=tahta(1.0,.19,.024,.004,2+s),p=g.attributes.position;/* yanlar arkaya dogru biraz alcalir */for(let i=0;i<p.count;i++)if(p.getY(i)>0)p.setY(i,p.getY(i)-.045*Math.max(0,-p.getX(i)+.1));g.computeVertexNormals();ko(g,o1,-.5,.082,s*.0955)}
 ko(tahta(.022,.10,.166,.003,5),o2,-.985,.05,0);
 // iki kusak ve civi baslari
 for(const x of [-.26,-.80]){for(const s of [-1,1]){ko(tahta(.045,.21,.012,.003,x),o2,x,.066,s*.1135);for(const y of [-.005,.12])ko(new T.SphereGeometry(.0055,8,5),kd,x,y,s*.1200)}ko(tahta(.045,.022,.238,.003,x),o2,x,-.036,0)}
 // ayaklar
 for(const x of [-.17,-.83]){const h=x>-.5?.335:.395,g=ko(tahta(.062,h,.05,.004,x),o2,x,h/2,.10,G);g.rotation.x=-.13;g.position.z=.125;const k=ko(tahta(.062,h,.05,.004,x+1),o2,x,h/2,-.125,G);k.rotation.x=.13;ko(tahta(.035,.045,.25,.003,x+2),o1,x,.12,0,G)}
 // demir agiz: ortasi acik kalin sac, dort civata
 const sc=new T.Shape();sc.moveTo(-.135,-.045);sc.lineTo(.135,-.045);sc.lineTo(.135,.165);sc.quadraticCurveTo(.135,.18,.12,.18);sc.lineTo(-.12,.18);sc.quadraticCurveTo(-.135,.18,-.135,.165);const dl=new T.Path();dl.moveTo(-.068,0);dl.lineTo(-.068,.088);dl.lineTo(.068,.088);dl.lineTo(.068,0);sc.holes.push(dl);
 const ag=new T.ExtrudeGeometry(sc,{depth:.007,bevelEnabled:true,bevelSize:.0015,bevelThickness:.0015,bevelSegments:1});ag.rotateY(Math.PI/2);ko(ag,dm,.0015,0,0);
 for(const [z,y] of [[.108,.145],[.108,-.022],[-.108,.145]])ko(new T.CylinderGeometry(.008,.0085,.006,6).rotateZ(Math.PI/2),kd,.013,y,z);
 // agzin ustundeki baski: tutunu sikistiran takoz ve iki kama
 ko(tahta(.15,.080,.164,.004,9),o2,-.085,.131,0);ko(tahta(.055,.03,.262,.004,10),o1,-.085,.186,0);
 // bicak: yandan civatali, genis agizli; kolu obur yanda
 const B=new T.Group();B.position.set(.0165,-.012,-.118);S.add(B);const bs=new T.Shape();bs.moveTo(-.022,-.006);bs.lineTo(.02,-.012);bs.quadraticCurveTo(.13,-.024,.255,-.006);bs.lineTo(.268,.028);bs.lineTo(.262,.085);bs.quadraticCurveTo(.14,.150,.03,.070);bs.lineTo(-.022,.026);
 const bg=new T.ExtrudeGeometry(bs,{depth:.0032,bevelEnabled:false,curveSegments:16});bg.rotateY(-Math.PI/2);bg.translate(.0032,0,0);ko(bg,dm,0,0,0,B);
 // bilenmis agiz: alt kenarda parlak serit
 const ks=new T.Shape();ks.moveTo(.012,-.0108);ks.quadraticCurveTo(.13,-.0255,.255,-.0075);ks.lineTo(.258,.008);ks.quadraticCurveTo(.13,-.009,.012,.003);const kg=new T.ExtrudeGeometry(ks,{depth:.0040,bevelEnabled:false,curveSegments:16});kg.rotateY(-Math.PI/2);kg.translate(.0036,0,0);ko(kg,ce,0,0,0,B);
 ko(new T.CylinderGeometry(.015,.015,.016,14).rotateZ(Math.PI/2),kd,.002,.010,0,B);ko(new T.CylinderGeometry(.008,.008,.026,6).rotateZ(Math.PI/2),dm,.002,.010,0,B);
 {const c=new T.CatmullRomCurve3([[.0016,.055,.250],[.0016,.066,.30],[.0016,.082,.335]].map(q=>new T.Vector3(...q)));ko(new T.TubeGeometry(c,10,.0085,8),kd,0,0,0,B);const f=[[0,.010],[.004,.0155],[.05,.0185],[.10,.0165],[.135,.019],[.148,.014],[.150,0]].map(([y,r])=>new T.Vector2(r,y)),h=new T.LatheGeometry(f,14),e=ko(h,o1,.0016,.080,.330,B);e.rotation.x=Math.PI/2-.43}
 // tutun kalibi: ust uste sikismis yaprak katlari
 const KB=new T.Group();S.add(KB);const kM=L({vertexColors:true}),BOY=.52,KAT=AZ?12:20,P=[],R=[],N=[],YZ=(x0,x1,y0,y1,z,r,e)=>{const g=new T.BoxGeometry(x1-x0,y1-y0,2*z,AZ?8:18,1,AZ?8:26),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i)+(x0+x1)/2,y=p.getY(i)+(y0+y1)/2,w=p.getZ(i);const q=x*37+w*61+e*5.3,d=Math.sin(q)*.6+Math.sin(q*2.3+e)*.4;y+=d*.0014;w*=1+.02*Math.sin(x*53+e*3);if(p.getX(i)>(x1-x0)/2-1e-6)x+=.0016*Math.sin(w*170+e*7);p.setXYZ(i,x,y,w)}const h=g.toNonIndexed();h.computeVertexNormals();const a=h.attributes.position,n=h.attributes.normal;for(let i=0;i<a.count;i++){P.push(a.getX(i),a.getY(i),a.getZ(i));N.push(n.getX(i),n.getY(i),n.getZ(i));const t=.42*(.84+.30*hs(Math.floor(i/6),e));R.push(r[0]*t,r[1]*t,r[2]*t)}};
 for(let j=0;j<KAT;j++){const h=.084/KAT,k=hs(j,3),r=k<.35?[.40,.215,.075]:k<.7?[.31,.155,.055]:[.50,.30,.11];YZ(-BOY+.02*hs(j,5),0,.001+j*h,.001+(j+1.12)*h,.0635+.002*hs(j,7),r,j)}
 const kg2=new T.BufferGeometry();kg2.setAttribute('position',new T.Float32BufferAttribute(P,3));kg2.setAttribute('normal',new T.Float32BufferAttribute(N,3));kg2.setAttribute('color',new T.Float32BufferAttribute(R,3));ko(kg2,kM,0,0,0,KB);
 // itme takozu: arkadan elle itilir
 const IT=new T.Group();S.add(IT);ko(tahta(.055,.098,.146,.005,12),o2,-.028,.051,0,IT);{const h=new T.CylinderGeometry(.0135,.0155,.13,12);kapla(h,[.02,.13,.02],3);const e=ko(h,o1,-.05,.145,0,IT);e.rotation.z=.30}
 // teller: kivrik ince kiyim, sinide yigilir
 const tel=k=>{const y=[];for(let i=0;i<=6;i++){const t=i/6-.5;y.push(new T.Vector3(t*.052,.004*Math.sin(t*7+k*2),.007*Math.sin(t*5+k*1.7)))}return new T.TubeGeometry(new T.CatmullRomCurve3(y),7,.00062,3)},TM=L({color:'#ffffff'}),NT=AZ?500:1500,TS=[0,1,2].map(k=>{const m=new T.InstancedMesh(tel(k),TM,NT/3|0);m.castShadow=m.receiveShadow=true;m.frustumCulled=false;G.add(m);return m});
 const SX=.105,m=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),v=new T.Vector3(),o=new T.Vector3(),C=new T.Color(),bos=new T.Matrix4().makeScale(0,0,0);
 // sini: dovme bakir
 {const f=[[0,.004],[.16,.004],[.178,.010],[.190,.026],[.197,.027],[.194,.022],[.181,.004],[.165,0],[0,0]].map(([r,y])=>new T.Vector2(r,y));const t=ko(new T.LatheGeometry(f,48),L({color:'#b0744a',side:T.DoubleSide}),SX,.002,0,G);t.name='sini'}
 const yig=k=>TS.forEach((M,j)=>{for(let i=0;i<M.count;i++){const n=i*3+j,t=(n+1)/NT;if(t>k){M.setMatrixAt(i,bos);continue}const a=hs(n,1)*6.2832,r=.135*Math.sqrt(hs(n,2))*(1-.62*t*k),y=.008+.115*t*Math.sqrt(k)*(1-(r/.16)**2);e.set((hs(n,3)-.5)*1.3,hs(n,4)*6.28,(hs(n,5)-.5)*1.3);const s=.7+.6*hs(n,6);m.compose(v.set(SX+Math.cos(a)*r*1.0,y,Math.sin(a)*r),q.setFromEuler(e),o.setScalar(s));M.setMatrixAt(i,m);const c=.72+.55*hs(n,7),h=hs(n,8);M.setColorAt(i,C.setRGB((.30+.16*h)*c,(.150+.10*h)*c,(.042+.03*h)*c))}M.instanceMatrix.needsUpdate=true;M.instanceColor&&(M.instanceColor.needsUpdate=true)});
 const ayar=(itme=0,bicak=0,pay=.004,yigin=itme)=>{const b=BOY*(1-.86*itme);KB.scale.x=b/BOY;KB.position.x=.0095+pay;IT.position.x=.0095+pay-b;B.rotation.x=-.62*(1-bicak);yig(yigin)};ayar(.0,0,.004,0);
 return {G,ayar,B,IT,KB}};
