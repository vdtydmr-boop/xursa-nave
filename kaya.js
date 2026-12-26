// Kaya: soluk, hava almis kirec tasi. Taslar, kayaliklar ve konagin kayasi ayni golgelendiriciyi kullanir; doku ve kabartma zemin dizisinin kaya katmanindan gelir
import {ortak,GUN,ZG,zemEk} from 'grafik';
ortak.sev=ortak.sev||{value:1};
const NG='uniform sampler2D tN;float fb(vec2 p){return texture2D(tN,p*.0625).r;}float vn(vec2 p){return texture2D(tN,p*.015625).g;}\n';
// ornekli: InstancedMesh; on: ek islevler; islak: islaklik (0-1) veren ifade; yosun: ortme payi; olcek: doku sikligi; renkli: kose rengi 'golge' ise yalniz karartma
export const kayaKur=(m,ad,{ornekli=true,on='',islak='0.',yosun=1,olcek=.42,golge=false,kabart=.075}={})=>{
m.onBeforeCompile=s=>{s.uniforms.tN=ortak.tN;s.uniforms.sev=ortak.sev;
 s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN2;').replace('#include <begin_vertex>','#include <begin_vertex>\n'+(ornekli?'vW=(instanceMatrix*vec4(position,1.)).xyz;vN2=normalize(mat3(instanceMatrix)*normal);':'vW=(modelMatrix*vec4(position,1.)).xyz;vN2=normal;'));
 s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vN2;uniform float sev;float kI=0.;\n'+NG+ZG+on+`
vec4 kyq(vec3 n,float S){vec3 w=pow(abs(n),vec3(6.));w/=w.x+w.y+w.z;vec4 c=vec4(0.);float t=0.;if(w.z>.08){c+=zq(4.,vW.xy,gX_.xy,gY_.xy,S)*w.z;t+=w.z;}if(w.x>.08){c+=zq(4.,vW.zy+3.7,gX_.zy,gY_.zy,S)*w.x;t+=w.x;}if(w.y>.08){c+=zq(4.,vW.xz,gX_.xz,gY_.xz,S)*w.y;t+=w.y;}return c/t;}
`).replace('#include <map_fragment>',`vec3 kn=normalize(vN2);zbas();vec4 kq=kyq(kn,${olcek.toFixed(3)});zh=kq.a;float n=fb(vW.xz*1.3+vW.y*1.7),n2=fb(vW.xy*4.+vW.z*3.),dik=smoothstep(.80,.35,kn.y);
 vec3 c=mix(vec3(dot(kq.rgb,vec3(.33))),kq.rgb,.80)*vec3(1.03,1.,.95)*(.60+.80*n2);
 // sizinti izleri ve tozlu ust yuz
 float iz=smoothstep(.49,.66,texture2D(tN,vec2((vW.x-vW.z)*.10+n*.05,vW.y*.011+.3)).r)*dik*smoothstep(-.75,-.2,kn.y);c*=mix(vec3(1.),vec3(.47,.47,.48),iz*.72);c=mix(c,c*vec3(1.13,1.10,1.02)+.012,smoothstep(.55,.95,kn.y)*.8);
 // catlaklar
 if(zD<70.){vec2 cp=abs(kn.x)>abs(kn.z)?vW.zy:vW.xy;cp=kn.y>.75?vW.xz:cp;float ca=abs(texture2D(tN,cp*vec2(.030,.022)+n*.012).r-.5),e=fwidth(ca)+.0012,cz=1.-smoothstep(e*.5,e*1.6+.0035,ca);cz*=smoothstep(.42,.58,texture2D(tN,cp*.021+.37).r)*(1.-smoothstep(35.,70.,zD));c*=1.-.62*cz;zh-=.45*cz;}
 diffuseColor.rgb=c;`).replace('#include <color_fragment>',`${golge?'diffuseColor.rgb*=vColor.g*1.02;':'#include <color_fragment>'}
 kI=clamp(${islak},0.,1.);{${golge?'float gol=0.;':'float gol=smoothstep(.55,.9,vColor.r);'}float yos=smoothstep(.48,.70,n+kn.y*.22-.08+(.5-zh)*.22)*smoothstep(-.35,.45,kn.y)*(1.-gol)*(1.-kI*.7)*${yosun.toFixed(2)};
 diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.040,.066,.016),vec3(.135,.185,.045),n2)*(.6+.8*zh),yos*.85);}diffuseColor.rgb*=mix(vec3(1.),vec3(.40,.405,.42),kI);`)
 .replace('#include <opaque_fragment>',`{vec3 kv=normalize(vViewPosition),kg=(viewMatrix*vec4(${GUN.toArray().map(v=>v.toFixed(4)).join()},0.)).xyz;float kf=pow(1.-max(dot(normal,kv),0.),5.),ks=pow(max(dot(normal,normalize(kv+kg)),0.),mix(14.,70.,kI));outgoingLight+=kI*(.02+.45*kf)*vec3(.34,.44,.50)*(.4+.6*max((vec4(normal,0.)*viewMatrix).y,0.))+reflectedLight.directDiffuse/max(diffuseColor.rgb,vec3(.03))*ks*mix(.010,.16,kI);}
 #include <opaque_fragment>`);zemEk(s,kabart)};m.customProgramCacheKey=()=>'ky'+ad;m.needsUpdate=true;return m};
// koyun kendi taslari ve konagin kayasi (b-dunya kurar): ayni gorunume gecirilir
export const kayaKoy=(sc,tK)=>{const G=new Set();sc.traverse(o=>{const m=o.material;if(!m||Array.isArray(m)||G.has(m)||!m.isMeshLambertMaterial||!m.map||m.map!==tK)return;G.add(m);if(m.name.startsWith('kaya'))return;const k=m.customProgramCacheKey();if(k.includes('konakkaya'))kayaKur(m,'konak',{ornekli:false,golge:true,yosun:.30,olcek:.20,kabart:.13});else if(o.isInstancedMesh&&/vN2=normalize\(mat3\(instanceMatrix\)/.test(k+m.onBeforeCompile))kayaKur(m,'koy',{yosun:.45})})};
