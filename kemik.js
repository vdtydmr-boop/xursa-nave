// Zayif kart: insan ve hayvan iskeletleri karta doku olarak degil, sayi dizisi (uniform) olarak gider.
// three her iskeleti her karede yeni doku diye gonderir (kalabalikta karede 40-150). Intel UHD 620 + D3D11'de surekli doku
// gondermek kart bellegini sizdiriyor (Chromium 465176577): bellek dolunca oyun akici giderken baglanti kopuyor
import * as T from 'three';
export const KEM={acik:window.HAFIF>1&&!matchMedia('(pointer:coarse)').matches,N:56};
if(KEM.acik){
 const C=T.ShaderChunk,a=C.skinning_pars_vertex,i=a.indexOf('uniform highp sampler2D boneTexture;'),j=a.lastIndexOf('#endif');if(i<0||j<i)throw Error('kemik');
 C.skinning_pars_vertex=a.slice(0,i)+`uniform mat4 boneTexture[${KEM.N}];\n\tmat4 getBoneMatrix( const in float i ) { return boneTexture[ int( i + .5 ) ]; }\n`+a.slice(j);
 const S=T.Skeleton.prototype,guncel=S.update;
 // three boneTexture'i oldugu gibi 'boneTexture' degiskenine yazar: doku yerine kemik dizisinin kendisi
 S.computeBoneTexture=function(){if(this.bones.length>KEM.N)throw Error('kemik sayisi '+this.bones.length);this.boneTexture=this.boneMatrices;return this};
 S.update=function(){guncel.call(this);const d=this.boneMatrices;if(d[0]!==d[0])d[0]=0};
 S.dispose=function(){this.boneTexture=null}}
