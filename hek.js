// Kadin oyuncunun sabah isi: avlu duvarinin dibindeki folluktan yumurta toplar (erkek oyuncuda ayni yerde cis sahnesi vardir).
// Yilan iki sahnede de ayni delikten cikar; burada yumurtaya gelir
import * as T from 'three';
export const hekKur=({sc,AV})=>{
 const G=new T.Group(),[x,z]=AV.W(11.49,8.9),R=(i,k)=>{const q=Math.sin(i*12.9898+k*78.233)*43758.5453;return q-Math.floor(q)};
 // folluk: halka halinde saman saplari
 const N=90,sm=new T.InstancedMesh(new T.BoxGeometry(.17,.006,.007),new T.MeshLambertMaterial({color:'#c9a65a'}),N),d=new T.Object3D(),r=new T.Color();
 for(let i=0;i<N;i++){const a=R(i,1)*6.283,u=.10+.07*R(i,2);d.position.set(Math.cos(a)*u,.008+.035*R(i,3)*(u>.13?1:.5),Math.sin(a)*u);d.rotation.set(0,-a+Math.PI/2+(R(i,4)-.5)*1.1,(R(i,5)-.5)*.35);d.updateMatrix();sm.setMatrixAt(i,d.matrix);sm.setColorAt(i,r.setScalar(.72+.45*R(i,6)))}
 const yg=new T.SphereGeometry(.024,14,10);{const p=yg.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y>0)p.setY(i,y*1.42)}yg.computeVertexNormals()}
 const ym=new T.MeshLambertMaterial({color:'#ecd9bd'}),Y=[[-.03,-.03,.5],[.045,-.005,2.2],[-.01,.05,4.1]].map(([a,b,y])=>{const m=new T.Mesh(yg,ym);m.position.set(a,.036,b);m.rotation.set(Math.PI/2-.15,y,0,'YXZ');return m});
 G.add(sm,...Y);G.position.set(x,AV.Y0+.012,z);G.visible=false;sc.add(G);
 // gor: folluk gorunsun mu, n: kac yumurta alindi
 return {G,gun(gor,n){G.visible=gor;if(gor)Y.forEach((m,i)=>m.visible=i>=n)}}};
