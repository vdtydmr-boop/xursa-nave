// Doku sikistirma isi: resim noktalarini kartin okudugu bloklara cevirir. Isci (Worker) icinde calisir, isci yoksa sikistir.js ayni isleri kendi yapar
// BC1/BC3 bilgisayar kartlari, ETC2 telefonlar icindir
const p565=(r,g,b)=>(r*31/255+.5|0)<<11|(g*63/255+.5|0)<<5|(b*31/255+.5|0);
const blokla=(a,w,h,alfa)=>{const bw=Math.max(1,w>>2),bh=Math.max(1,h>>2),B=alfa?16:8,o=new Uint8Array(bw*bh*B),R=new Uint8Array(64);let n=0;
 for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){let r0=255,g0=255,b0=255,a0=255,r1=0,g1=0,b1=0,a1=0,sr=0,sg=0,sb=0;
  for(let j=0;j<4;j++)for(let i=0;i<4;i++){const s=(Math.min(h-1,y*4+j)*w+Math.min(w-1,x*4+i))*4,q=(j*4+i)*4,r=R[q]=a[s],g=R[q+1]=a[s+1],b=R[q+2]=a[s+2],t=R[q+3]=a[s+3];sr+=r;sg+=g;sb+=b;if(r<r0)r0=r;if(r>r1)r1=r;if(g<g0)g0=g;if(g>g1)g1=g;if(b<b0)b0=b;if(b>b1)b1=b;if(t<a0)a0=t;if(t>a1)a1=t}
  if(alfa){o[n]=a1;o[n+1]=a0;if(a1>a0){const k=7/(a1-a0);let v=0,c=0,m=n+2;for(let i=0;i<16;i++){const e=(R[i*4+3]-a0)*k+.5|0,z=e===7?0:e===0?1:8-e;v|=z<<c;c+=3;while(c>=8){o[m++]=v&255;v>>=8;c-=8}}}n+=8}
  // ana eksen: renklerin birlikte degisme yonu
  sr/=16;sg/=16;sb/=16;let xx=0,xy=0,xz=0,yy=0,yz=0,zz=0;for(let q=0;q<64;q+=4){const r=R[q]-sr,g=R[q+1]-sg,b=R[q+2]-sb;xx+=r*r;xy+=r*g;xz+=r*b;yy+=g*g;yz+=g*b;zz+=b*b}
  let u=r1-r0,v=g1-g0,z=b1-b0;for(let k=0;k<3;k++){const A=xx*u+xy*v+xz*z,C=xy*u+yy*v+yz*z,D=xz*u+yz*v+zz*z,m=Math.max(Math.abs(A),Math.abs(C),Math.abs(D))||1;u=A/m;v=C/m;z=D/m}
  const L=u*u+v*v+z*z||1;let lo=1e9,hi=-1e9;for(let q=0;q<64;q+=4){const t=((R[q]-sr)*u+(R[q+1]-sg)*v+(R[q+2]-sb)*z)/L;if(t<lo)lo=t;if(t>hi)hi=t}const ic=(hi-lo)/32;lo+=ic;hi-=ic;const k8=t=>t<0?0:t>255?255:t;
  let c0=p565(k8(sr+u*hi),k8(sg+v*hi),k8(sb+z*hi)),c1=p565(k8(sr+u*lo),k8(sg+v*lo),k8(sb+z*lo)),ters=false;if(c0<c1){const t=c0;c0=c1;c1=t;ters=true}
  o[n]=c0&255;o[n+1]=c0>>8;o[n+2]=c1&255;o[n+3]=c1>>8;if(c0!==c1){const k=3/(hi-lo||1);for(let j=0;j<4;j++){let e=0;for(let i=0;i<4;i++){const q=(j*4+i)*4;let t=(((R[q]-sr)*u+(R[q+1]-sg)*v+(R[q+2]-sb)*z)/L-lo)*k+.5|0;t=t<0?0:t>3?3:t;if(ters)t=3-t;e|=(t===3?0:t===0?1:t===2?2:3)<<(i*2)}o[n+4+j]=e}}n+=8}
 return o};
// ETC2 (ETC1 bloklari + EAC saydamlik): blok ikiye bolunur, her yarinin ortalama rengi ve parlaklik basamagi yazilir
const ETB=[[2,8],[5,17],[9,29],[13,42],[18,60],[24,80],[33,106],[47,183]],EAC=[[-3,-6,-9,-15,2,5,8,14],[-3,-7,-10,-13,2,6,9,12],[-2,-5,-8,-13,1,4,7,12],[-2,-4,-6,-13,1,3,5,12],[-3,-6,-8,-12,2,5,7,11],[-3,-7,-9,-11,2,6,8,10],[-4,-7,-8,-11,3,6,7,10],[-3,-5,-8,-11,2,4,7,10],[-2,-6,-8,-10,1,5,7,9],[-2,-5,-8,-10,1,4,7,9],[-2,-4,-8,-10,1,3,7,9],[-2,-5,-7,-10,1,4,6,9],[-3,-4,-7,-10,2,3,6,9],[-1,-2,-3,-10,0,1,2,9],[-4,-6,-8,-9,3,5,7,8],[-3,-5,-7,-9,2,4,6,8]];
// yarim bloklar: [cevirme 0/1][yari] nokta sirasi (x*4+y, ETC sutun sutun sayar)
const YARI=[[[0,1,2,3,4,5,6,7],[8,9,10,11,12,13,14,15]],[[0,1,4,5,8,9,12,13],[2,3,6,7,10,11,14,15]]];
export const etcle=(a,w,h,alfa)=>{const bw=Math.max(1,w>>2),bh=Math.max(1,h>>2),B=alfa?16:8,o=new Uint8Array(bw*bh*B),R=new Float32Array(48),A=new Uint8Array(16),I=new Uint8Array(16),I1=new Uint8Array(8),I0=new Uint8Array(8);let n=0;
 const ort=(L,c)=>{let r=0,g=0,b=0;for(const p of L){r+=R[p*3];g+=R[p*3+1];b+=R[p*3+2]}c[0]=r/8;c[1]=g/8;c[2]=b/8;let v=0;for(const p of L){const x=R[p*3]-c[0],y=R[p*3+1]-c[1],z=R[p*3+2]-c[2],m=(x+y+z)/3;/* parlaklik basamagi duzeltir, renk farki kalir */v+=(x-m)*(x-m)+(y-m)*(y-m)+(z-m)*(z-m)+m*m*.12}return v},C=[[0,0,0],[0,0,0]],D=[[0,0,0],[0,0,0]];
 for(let y=0;y<bh;y++)for(let x=0;x<bw;x++){let a0=255,a1=0;for(let i=0;i<4;i++)for(let j=0;j<4;j++){const s=(Math.min(h-1,y*4+j)*w+Math.min(w-1,x*4+i))*4,p=i*4+j;R[p*3]=a[s];R[p*3+1]=a[s+1];R[p*3+2]=a[s+2];const t=A[p]=a[s+3];if(t<a0)a0=t;if(t>a1)a1=t}
  if(alfa&&a0===0&&a1){let r=0,g=0,b=0,c=0;for(let p=0;p<16;p++)if(A[p]>8){r+=R[p*3];g+=R[p*3+1];b+=R[p*3+2];c++}if(c)for(let p=0;p<16;p++)if(A[p]<9){R[p*3]=r/c;R[p*3+1]=g/c;R[p*3+2]=b/c}}
  if(alfa){if(a0===a1){o[n]=a0;o[n+1]=0x10;/* carpan 1, tablo 0: hepsi en kucuk adim */let bt=[0,0,0,0,0,0];for(let p=0;p<16;p++){const e=4,q=45-p*3;for(let k=0;k<3;k++)if(e>>k&1)bt[5-((q+k)>>3)]|=1<<((q+k)&7)}o[n]=Math.max(0,a0-2);for(let k=0;k<6;k++)o[n+2+k]=bt[k]}
   else{const or=(a0+a1+1)>>1;let en=1e9,eT=0,eM=1;for(const t of [0,2,5,8,13,15]){const T=EAC[t],m=Math.max(1,Math.min(15,Math.round((a1-a0)/(T[7]-T[3]))));let f=0;for(let p=0;p<16&&f<en;p++){let d=1e9;for(let k=0;k<8;k++){const v=or+T[k]*m,z=(v<0?0:v>255?255:v)-A[p],zz=z*z;if(zz<d)d=zz}f+=d}if(f<en){en=f;eT=t;eM=m}}
    o[n]=or;o[n+1]=eM<<4|eT;const T=EAC[eT];for(let k=0;k<6;k++)o[n+2+k]=0;for(let p=0;p<16;p++){let d=1e9,e=0;for(let k=0;k<8;k++){const v=or+T[k]*eM,z=Math.abs((v<0?0:v>255?255:v)-A[p]);if(z<d){d=z;e=k}}const q=45-p*3;for(let k=0;k<3;k++)if(e>>k&1)o[n+2+5-((q+k)>>3)]|=1<<((q+k)&7)}}n+=8}
  const v0=ort(YARI[0][0],C[0])+ort(YARI[0][1],C[1]),v1=ort(YARI[1][0],D[0])+ort(YARI[1][1],D[1]),cv=v1<v0?1:0,Q=cv?D:C;
  // iki yari birbirine yakinsa 5 bitlik fark kipi, degilse 4 bit
  const q5=[0,1,2].map(k=>[Math.round(Q[0][k]*31/255),Math.round(Q[1][k]*31/255)]),fk=q5.every(([u,v])=>v-u>=-4&&v-u<=3),tb=[[0,0,0],[0,0,0]];
  for(let k=0;k<3;k++){if(fk){const [u,v]=q5[k];o[n+k]=u<<3|(v-u&7);tb[0][k]=u<<3|u>>2;tb[1][k]=v<<3|v>>2}else{const u=Math.round(Q[0][k]/17),v=Math.round(Q[1][k]/17);o[n+k]=u<<4|v;tb[0][k]=u*17;tb[1][k]=v*17}}
  const tT=[0,0];for(let s=0;s<2;s++){const L=YARI[cv][s],c=tb[s];let en=1e9;let mx=0;const F=[];for(let i=0;i<8;i++){const p=L[i]*3,f=(R[p]-c[0]+R[p+1]-c[1]+R[p+2]-c[2])/3;F.push(f);mx=Math.max(mx,Math.abs(f))}
   for(let t=0;t<8;t++){const [k,b]=ETB[t];if(t>0&&ETB[t-1][1]>mx*1.6+4)break;let e=0;for(let i=0;i<8;i++){const f=F[i],g=f<0?-f:f,z=g-k<b-g;const d=g-(z?k:b);e+=d*d;/* 0 +k, 1 +b, 2 -k, 3 -b */I1[i]=(f<0?2:0)|(z?0:1)}if(e<en){en=e;tT[s]=t;I0.set(I1)}}for(let i=0;i<8;i++)I[L[i]]=I0[i]}
  o[n+3]=tT[0]<<5|tT[1]<<2|(fk?2:0)|cv;let ms=0,ls=0;for(let p=0;p<16;p++){ms|=(I[p]>>1)<<p;ls|=(I[p]&1)<<p}o[n+4]=ms>>8;o[n+5]=ms&255;o[n+6]=ls>>8;o[n+7]=ls&255;n+=8}
 return o};
// butun kuculmus boylariyla birlikte. tur: bc ya da etc
export const katla=(a,w,h,tur)=>{let alfa=false;for(let i=3;i<a.length;i+=4)if(a[i]<255){alfa=true;break}const M=[],f=tur==='etc'?etcle:blokla;for(;;){M.push({data:f(a,w,h,alfa),width:w,height:h});if(w===1&&h===1)break;const W=Math.max(1,w>>1),H=Math.max(1,h>>1),d=new Uint8ClampedArray(W*H*4),ix=w>1?4:0,iy=h>1?w*4:0;for(let y=0;y<H;y++)for(let q=0;q<W;q++){const s=(y*(h>1?2:1)*w+q*(w>1?2:1))*4,e=(y*W+q)*4;const r=a[s+3],t=a[s+ix+3],u=a[s+iy+3],v=a[s+ix+iy+3],top=r+t+u+v;/* telefonda: saydam noktanin siyahi yaprak rengine karismasin */if(tur==='etc'&&alfa&&top){for(let k=0;k<3;k++)d[e+k]=(a[s+k]*r+a[s+ix+k]*t+a[s+iy+k]*u+a[s+ix+iy+k]*v)/top;d[e+3]=(top+2)>>2}else for(let k=0;k<4;k++)d[e+k]=(a[s+k]+a[s+ix+k]+a[s+iy+k]+a[s+ix+iy+k]+2)>>2}a=d;w=W;h=H}return {M,alfa}};
if(typeof WorkerGlobalScope!=='undefined'&&self instanceof WorkerGlobalScope)self.onmessage=e=>{const {no,a,w,h,tur}=e.data;try{const r=katla(new Uint8ClampedArray(a),w,h,tur);self.postMessage({no,...r},r.M.map(m=>m.data.buffer))}catch(x){self.postMessage({no,hata:String(x)})}};
