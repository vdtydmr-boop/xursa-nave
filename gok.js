// Gok: gun isigi sacilimi, onceden hesaplanmis hacimli bulutlar (v/bulut.webp, bkz. arac/bulut.c) ve gunes. Ufuk rengi sisle ayni islevden gelir
import * as T from 'three';
import {ortak,GUN,SISG} from 'grafik';
ortak.sev=ortak.sev||{value:1};
const VAR=n=>(window.VARLIK||{})[n]||'v/'+n;
export const gokKur=sc=>{sc.fog=new T.Fog('#b4c8d8',0,.00026);
const tB=new T.TextureLoader().load(VAR('bulut.webp'));tB.flipY=false;tB.colorSpace=T.NoColorSpace;tB.wrapS=tB.wrapT=T.ClampToEdgeWrapping;tB.minFilter=T.LinearMipmapLinearFilter;tB.anisotropy=2;
const m=new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:true,uniforms:{fogColor:{value:new T.Color()},fogNear:{value:0},fogFar:{value:0},tB:{value:tB},d:{value:GUN},zm:ortak.zm,gT:ortak.gT,yl:ortak.yl},
vertexShader:'varying vec3 v;void main(){v=(modelMatrix*vec4(position,1.)).xyz-cameraPosition;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=gl_Position.w*.99999;}',
fragmentShader:SISG+`varying vec3 v;uniform vec3 d,fogColor;uniform float zm,fogNear,fogFar;uniform sampler2D tB;uniform vec3 gT;uniform vec2 yl;
// bulutlar ruzgarla kayar: panorama duz bir katmanmis gibi otelenir; iki evre sirayla yer degistirir
vec4 bulut(vec3 n,float s){vec3 m=normalize(vec3(n.x+s*n.y,n.y,n.z+s*.42*n.y));return texture2D(tB,m.xz/(1.+m.y)*${(.5/1.02).toFixed(5)}+.5);}
void main(){vec3 n=normalize(v);n=normalize(vec3(n.x,max(n.y,.0004),n.z));float y=n.y,c=dot(n,d),q=1.6084-1.56*c;
 vec3 r=vec3(.60,.725,.80)*(1.-exp(-vec3(.150,.370,1.)/(y+.12)))*(.80+.30*c*c);
 r+=vec3(1.,.93,.80)*(.0135/(q*sqrt(q))*(1.+.7*exp(-4.*y))+.10*exp((c-1.)*150.)+.9*exp((c-1.)*2600.)+60.*smoothstep(.999955,.999980,c));
 float yB=0.;
 float f=zm/420.,a=fract(f),b=fract(f+.5),w=smoothstep(.20,.32,a)*(1.-smoothstep(.70,.82,a));
 // evre gecisi: ince yerler once dagilir
 if(w>.002){vec4 k=bulut(n,(a-.5)*.9);float A=clamp((k.a-(1.-w))/(1.02-(1.-w)),0.,1.);float q_=mix(A,k.a,w*w);r=mix(r,k.rgb*k.rgb*3.*yl.y,q_);yB=q_;}
 if(w<.998){float w2=1.-w;vec4 k=bulut(n,(b-.5)*.9);float A=clamp((k.a-(1.-w2))/(1.02-(1.-w2)),0.,1.);float q_=mix(A,k.a,w2*w2);r=mix(r,k.rgb*k.rgb*3.*yl.y,q_);yB=max(yB,q_);}
 r*=gT;
 // yildizlar: bulut arkasinda ve ufukta gorunmez; bir de soluk samanyolu
 if(yl.x>0.){vec3 h=n*150.,i=floor(h),o=fract(h)-.5;float R=fract(sin(dot(i,vec3(12.98,78.23,37.71)))*43758.5),R2=fract(R*917.);o+=(vec3(R2,fract(R*331.),fract(R*77.))-.5)*.3;float ac=smoothstep(.02,.30,n.y)*(1.-yB)*yl.x,sm=dot(n,normalize(vec3(.62,.30,.72)));sm=exp(-sm*sm*22.);
  r+=ac*(mix(vec3(1.,.90,.78),vec3(.78,.88,1.),R2)*step(.983-.012*sm,R)*smoothstep(.30,.0,length(o))*(.12+.9*R2*R2*R2)+vec3(.0055,.0065,.0095)*sm);}
 gl_FragColor=vec4(sisle(r,n*1e5,fogColor,fogFar),1.);}`});
const g=new T.Mesh(new T.SphereGeometry(8000,32,20),m);g.name='gok';g.frustumCulled=false;g.renderOrder=6;g.layers.enable(1);sc.add(g);return g};
