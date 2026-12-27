// Renk dokularini ekran kartinin kendi sikistirilmis bicimine (BC1/BC3) cevirir: ayni boy, 4-8 kat az bellek.
// Kart desteklemiyorsa hicbir sey degismez. Asil resim yerinde kalir, yalniz karta giden veri degisir
import * as T from 'three';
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
export const sikistir=async(ren,sc)=>{if(!ren.extensions.has('WEBGL_compressed_texture_s3tc')||!ren.extensions.has('WEBGL_compressed_texture_s3tc_srgb'))return 0;const S=new Map(),bak=t=>{if(!t||!t.isTexture||t.isCompressedTexture||t.isDataTexture||t.isRenderTargetTexture||t.isVideoTexture||t.isCanvasTexture&&!t.userData.sabit||t.colorSpace!==T.SRGBColorSpace)return;const m=t.image;if(!m||!(m.width*m.height>=262144)||m.width&m.width-1||m.height&m.height-1||m.width<8||m.height<8)return;const k=t.source.uuid+(t.flipY?1:0);if(!S.has(k))S.set(k,[]);if(!S.get(k).includes(t))S.get(k).push(t)};
 sc.traverse(o=>{if(!o.material)return;for(const m of [].concat(o.material)){for(const k of ['map','emissiveMap'])bak(m[k]);if(m.uniforms)for(const u of Object.values(m.uniforms))bak(u&&u.value)}});
 let n=0,son=performance.now();for(const L of S.values()){const t0=L[0],m=t0.image;let w=m.width,h=m.height;const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});c.width=w;c.height=h;if(t0.flipY){x.translate(0,h);x.scale(1,-1)}x.drawImage(m,0,0);let a=x.getImageData(0,0,w,h).data;c.width=c.height=0;let alfa=false;for(let i=3;i<a.length;i+=4)if(a[i]<255){alfa=true;break}
  const M=[];for(;;){M.push({data:blokla(a,w,h,alfa),width:w,height:h});if(w===1&&h===1)break;const W=Math.max(1,w>>1),H=Math.max(1,h>>1),d=new Uint8ClampedArray(W*H*4),ix=w>1?4:0,iy=h>1?w*4:0;for(let y=0;y<H;y++)for(let q=0;q<W;q++){const s=(y*(h>1?2:1)*w+q*(w>1?2:1))*4,e=(y*W+q)*4;for(let k=0;k<4;k++)d[e+k]=(a[s+k]+a[s+ix+k]+a[s+iy+k]+a[s+ix+iy+k]+2)>>2}a=d;w=W;h=H}
  for(const t of L){t.dispose();t.isCompressedTexture=true;t.mipmaps=M;t.format=alfa?T.RGBA_S3TC_DXT5_Format:T.RGB_S3TC_DXT1_Format;t.generateMipmaps=false;t.needsUpdate=true}n++;if(performance.now()-son>60){await new Promise(r=>setTimeout(r));son=performance.now()}}
 return n};
