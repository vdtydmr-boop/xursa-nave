// Evlerin yuzu: pencere, kapi, tas sove, denizlik, kepenk; duvar eskimesi, dam kenari ve ev cevresindeki kucuk esyalar.
// Her pencere/kapi duvarin onunde tek bir dortgendir; duvarin icine dogru derinligi (sove, dograma, cam, perde, oda) golgelendirici isin izleyerek cizer.
// Yakinda gercek tas sove, denizlik ve kepenk gelir (yakinK). Koyun rastgele sirasina (rnd/sd) hic dokunmaz: her sey yerinden uretilen sayiyla degisir.
import * as T from 'three';
import {ortak,GUN} from 'grafik';
const TAU=Math.PI*2,hs=(i,j=0,k=0)=>{const q=Math.sin(i*127.1+j*311.7+k*74.7)*43758.5453;return q-Math.floor(q)};
const gunS=`vec3(${GUN.toArray().map(v=>v.toFixed(5)).join()})`;
// ---------------- ortak golgelendirici parcasi. Pencere ekseni: x sag, y yukari, z disari (metre)
const EVV=`attribute vec4 a0,a1,a2,a3;flat varying vec4 v0,v1,v2,v3,vX;flat varying vec3 vG;varying vec3 vR;
void evEksen(mat4 m,vec3 p){vec3 R=normalize(m[0].xyz),N=normalize(m[2].xyz),g=${gunS},d=p-cameraPosition;vX=vec4(R.x,R.z,N.x,N.z);vG=vec3(dot(g,R),g.y,dot(g,N));vR=vec3(dot(d,R),d.y,dot(d,N));}
`;
const EVG=`
uniform sampler2D tAh,tAn,tSi,tNo;uniform vec3 gT,gI;uniform vec2 pc;
flat varying vec4 v0,v1,v2,v3,vX;flat varying vec3 vG;varying vec3 vR;
float eA=.002,eV=1.;vec2 eS=vec2(0.);vec3 eSun=vec3(1.),eSky=vec3(1.),eYer=vec3(.5),eLm=vec3(0.);
struct Yuz{vec3 c;vec3 n;float g;float a;float k;}; // renk, normal, gunes, ortam isigi, parlaklik
float h1(float x){return fract(sin(x*127.1+3.7)*43758.5453);}
// gece bu evin lambasi yaniyor mu (zaman.js ayni sayiya bakar)
float yanik(){return pc.x*step(fract(v1.w*7.13),pc.y);}
vec3 gu(vec2 p,float f){return textureLod(tNo,p*f,max(0.,log2(eA*f*512.))).rgb;}
vec3 dk(sampler2D t,vec2 u,float o){return textureLod(t,u,log2(max(eA*o,.002))-.4).rgb;}
float ke(float d){return clamp(.5-d/eA,0.,1.);}
vec3 isi(vec3 n,float v,float a){float d=dot(n,vG);vec3 h=mix(eYer,eSky,.5*n.y+.5)*(1.+.24*d)+vec3(.20,.135,.07)*min(1.,eSky.b)*max(1.-abs(n.y),0.);return (eSun*max(d,0.)*v*eV+h*a)*.31831+eLm*(.25+.75*max(n.z,0.))*a;}
vec3 dun(vec3 w){return vec3(vX.x*w.x+vX.z*w.z,w.y,vX.y*w.x+vX.w*w.z);}
// yansiyan cevre: gok, bulut, karsi evlerin damlari ve toprak
vec3 gok(vec3 w){float y=w.y,u=atan(w.x,w.z)*3.2;vec3 g=mix(vec3(.66,.76,.80),vec3(.10,.27,.52),pow(smoothstep(0.,.62,y),.62));
 float b=textureLod(tNo,w.xz/(abs(y)+.30)*.11+.3,2.).r;g=mix(g,vec3(1.02,1.0,.96),smoothstep(.50,.72,b)*.6*smoothstep(.03,.25,y));
 float k=floor(u),s=.07+.17*h1(k)+.02*step(.5,fract(u*2.3));vec3 e=mix(vec3(.34,.27,.19),vec3(.56,.45,.32),h1(k+.4))*(.75+.5*h1(k+.9));e=mix(vec3(.40,.31,.20),e,smoothstep(-.10,-.02,y));g*=gT;e*=gI;return mix(e,g,smoothstep(s-.012,s+.012,y));}
vec3 isikla(Yuz y,vec3 D){vec3 e=y.c*isi(y.n,y.g,y.a);if(y.k>.01){float c=max(dot(-D,y.n),0.),s=pow(max(dot(y.n,normalize(vG-D)),0.),mix(14.,52.,y.k));e+=eSun*eV*y.g*step(0.,dot(y.n,vG))*s*y.k*.11;e+=gok(dun(reflect(D,y.n)))*y.k*(.035+.30*pow(1.-c,5.))*y.a;}return e;}
// islenmis tas yuzu
vec3 tasY(vec2 p,float id,inout vec3 n){vec2 o=vec2(h1(id),h1(id+.37))*7.;vec3 s=mix(vec3(1.),dk(tSi,(p+o)*.5,512.)/vec3(.594,.555,.474),1.8),k=gu(p+o,1.7),q=gu(p*1.3+o,.33);
 s*=(.82+.34*h1(id+5.))*(.74+.52*k.r)*(.86+.28*q.r);s*=mix(vec3(1.),vec3(1.04,.97,.86),h1(id+7.));float f=smoothstep(.005,.0012,eA);
 if(f>0.){float an=h1(id+2.)>.5?.45:-.7,a=(p.y+p.x*an)*430.+k.g*5.;n.xy+=vec2(an,1.)*cos(a)*.10*f*smoothstep(.46,.66,k.r);}float g=smoothstep(.0045,.0018,eA);if(g>0.){vec3 t=gu(p+o,1.15);n.xy+=(t.gb-.5)*.17*g;s*=1.-.20*g*smoothstep(.76,.92,t.g)*smoothstep(.4,.6,k.r);}return s;}
// tahta: p.x tahtanin eninde 0-1, p.y boyunca metre
vec3 tah(vec2 p,float id,inout vec3 n,float k){vec2 u=vec2((floor(h1(id)*8.)+.07+.86*p.x)/8.,p.y*.62+h1(id+.3));vec3 c=dk(tAh,u,700.),m=dk(tAn,u,700.)*2.-1.;n.xy+=m.xy*k;c*=.80+.42*h1(id+.6);float l=dot(c,vec3(.3,.5,.2));return mix(c*1.25,vec3(l)*vec3(3.3,2.95,2.45),.35+.45*h1(id+.8));}
// boya: asindikca altindan gri tahta cikar. as: asinma
vec3 boya(vec3 t,vec3 b,vec2 p,float as,float id,inout float k){vec3 q=gu(vec2(p.x,p.y*.15)+id*3.17,1.9),r=gu(p+id*1.3,.6);float m=q.r*.55+q.g*.25+r.r*.20,z=smoothstep(as-.05,as+.05,m);float l=dot(t,vec3(.3,.5,.2))*5.2;
 b*=(.72+.50*r.r)*(.62+.38*clamp(l,.3,1.7));b=mix(b,vec3(dot(b,vec3(.33)))*1.35,.12+.20*r.b);b*=1.-.25*smoothstep(as+.16,as+.04,m);k=.30*z;return mix(t,b,z);}
vec3 dmr(vec2 p,float id){vec3 k=gu(p+id,3.1);return mix(vec3(.050,.046,.043),vec3(.19,.088,.040),smoothstep(.40,.70,k.r+.25*(k.g-.5)));}
// ---- aciklik: duvardaki delik (dikdortgen ya da kemerli). Eksi: ic
float acik(vec2 p){float a=v0.x*.5,b=v0.y*.5,r=v0.w,x=abs(p.x)-a;if(r<.01)return max(x,abs(p.y)-b);float s=b-r;if(p.y<s)return max(x,-b-p.y);vec2 q=vec2(p.x/a,(p.y-s)/r);float l=length(q);return (l-1.)/max(length(vec2(q.x/a,q.y/r))/max(l,.001),.3);}
vec2 acikE(vec2 p){const float e=.004;return normalize(vec2(acik(p+vec2(e,0.))-acik(p-vec2(e,0.)),acik(p+vec2(0.,e))-acik(p-vec2(0.,e)))+1e-6);}
vec3 dal(vec3 o,vec3 D,float d,out float yan,out vec3 n){float t=d/max(-D.z,.04);vec2 q=o.xy+D.xy*t;yan=0.;n=vec3(0.,0.,1.);if(acik(q)<=0.)return vec3(q,-d);float a=0.,b=t;for(int i=0;i<9;i++){float m=.5*(a+b);if(acik(o.xy+D.xy*m)<0.)a=m;else b=m;}vec3 p=o+D*b;yan=1.;n=vec3(-acikE(p.xy),0.);return p;}
float gunes(vec3 p){if(vG.z<.03)return 0.;float s=acik(p.xy+vG.xy/vG.z*(.035-p.z));return smoothstep(.005+eA,-.005-eA,s);}
// ---- yuzeye islenen demirler
void civi(inout Yuz y,vec2 p,float r,vec3 c){float d=length(p);y.g*=1.-.85*ke(length(p-eS*r*.8)-r);y.a*=1.-.35*clamp((r*1.8-d)/(r*.8),0.,1.);float m=ke(d-r);if(m>0.){y.c=mix(y.c,c,m);y.n=normalize(mix(y.n,vec3(p/r,sqrt(max(1.-d*d/(r*r),.08))),m));y.k=mix(y.k,.9,m);y.a=mix(y.a,1.,m);}}
void lama(inout Yuz y,vec2 p,vec2 b,float r,vec3 c,float k){vec2 q=abs(p)-b+r,w=abs(p-eS*.007)-b+r;y.g*=1.-.8*ke(length(max(w,0.))+min(max(w.x,w.y),0.)-r);float d=length(max(q,0.))+min(max(q.x,q.y),0.)-r,m=ke(d);if(m>0.){vec2 e=q.x>q.y?vec2(sign(p.x),0.):vec2(0.,sign(p.y));y.c=mix(y.c,c,m);y.n=normalize(mix(y.n,vec3(e*.9*smoothstep(-.005,0.,d),1.),m));y.k=mix(y.k,k,m);}}
void halka(inout Yuz y,vec2 p,float R,float r,vec3 c){float l=length(p);y.g*=1.-.85*ke(abs(length(p-eS*.014)-R)-r);float m=ke(abs(l-R)-r);if(m>0.){float k=(l-R)/r;y.c=mix(y.c,c,m);y.n=normalize(mix(y.n,vec3(p/max(l,.001)*k,sqrt(max(1.-k*k,.08))),m));y.k=mix(y.k,1.,m);y.g=mix(y.g,1.,m);y.a=mix(y.a,1.,m);}}
// kabartma cita: dikdortgenin cevresi (yari boy b, cita yari eni r)
void cita(inout Yuz y,vec2 p,vec2 b,float r,float k){vec2 q=abs(p)-b;float d=max(q.x,q.y);vec2 e=q.x>q.y?vec2(sign(p.x),0.):vec2(0.,sign(p.y));float m=ke(abs(d)-r);y.n=normalize(vec3(y.n.xy+e*(d/r)*m*k,y.n.z));y.a*=1.-.35*ke(abs(abs(d)-r-.004)-.004);}
`;
// ---------------- pencere ve kapi yuzleri
const ACG=EVG+`varying vec2 vP;
// ---- pencere demiri: x en yakin cubuga uzaklik, yz egim, w yassi mi
vec4 demir(vec2 p,float tip){float w=v0.x,h=v0.y;vec4 s=vec4(1.,0.,0.,0.);if(tip<.5)return s;
 if(tip<1.5||tip>2.5&&tip<3.5){float n=max(3.,floor(w/.118+.5)),a=w/n,k=(p.x+w*.5)/a,i=floor(k+.5),x=(k-i)*a;if(i>.5&&i<n-.5)s=vec4(abs(x)-.0085,x/.0085,0.,0.);
  float yk=h*.5-.20,y=abs(abs(p.y)-yk)-.013;if(tip>2.5){float X=(fract(k)-.5)*a,l=length(vec2(X,p.y)),R=a*.5-.004,d=abs(l-R)-.0055;if(d<s.x)s=vec4(d,vec2(X,p.y)/max(l,.001)*(l-R)/.0055,0.);}
  if(y<s.x&&s.x>0.)s=vec4(y,0.,0.,1.);return s;}
 if(tip<2.5){float a=.17,u=(p.x+p.y*.72)/a,v=(p.x-p.y*.72)/a,x=(fract(u)-.5)*a*.81,y=(fract(v)-.5)*a*.81;s=abs(x)<abs(y)?vec4(abs(x)-.006,x/.006*.81,x/.006*.58,0.):vec4(abs(y)-.006,y/.006*.81,-y/.006*.58,0.);}
 else{vec2 q=p+vec2(0.,h*.5);float l=length(q),t=atan(q.x,q.y)/.28,x=(fract(t+.5)-.5)*.28*l;s=l>.26?vec4(abs(x)-.006,x/.006*q.y/l,-x/.006*q.x/l,0.):s;float d=min(abs(l-.26),abs(l-.62))-.006;if(d<s.x)s=vec4(d,0.,.3,0.);}
 float k=max(abs(p.x)-w*.5,abs(p.y)-h*.5)+.012,c=abs(k)-.012;if(c<s.x)s=vec4(c,0.,0.,1.);return s;}
// ---- dograma: eksi tahtanin ici; id camin gozu
float dogr(vec2 p,out vec2 id){float w=v0.x,h=v0.y,r=v0.w,f=.046,b=-h*.5+f,t=(r>.01?h*.5-r:h*.5-f),s=-(acik(p)+f);id=vec2(sign(p.x),0.);
 if(v2.w<.5){s=min(s,abs(p.x)-.031);if(w>1.18){s=min(s,abs(abs(p.x)-w*.25)-.022);id.x*=abs(p.x)>w*.25?2.:1.;}float n=max(2.,floor((t-b)/.36+.5)),k=(p.y-b)/(t-b)*n,i=floor(k+.5),d=i<.5||i>n-.5?1.:abs(k-i)*(t-b)/n-.0115;s=min(s,d);id.y=clamp(floor(k),0.,n-1.);
  if(r>.01){s=min(s,abs(p.y-t)-.022);if(p.y>t){id.y=9.;}}}
 else{float u=v1.w>.55&&w>1.25?w/6.:0.;if(u>0.){float x=abs(p.x)-u;s=min(s,abs(x)-.030);id.x=x>0.?sign(p.x):0.;}else s=min(s,abs(p.x)-.034);if(fract(v1.w*7.3)>.5){float y=p.y-h*.5+.34;s=min(s,abs(y)-.026);id.y=y>0.?1.:0.;}}
 return s;}
// oda ici: karanlik, tabanda gunes lekesi
vec3 oda(vec3 q,vec3 D){float s=v1.w;vec3 lo=vec3(-1.3-h1(s)*1.2,-1.22-v0.y*.12,-3.6),hi=vec3(1.3+h1(s+.2)*1.2,1.15,.0);vec3 o=vec3(q.xy,q.z+v0.z),t=max((lo-o)/D,(hi-o)/D);float m=min(t.x,min(t.y,t.z));vec3 e=o+D*max(m,0.),c=vec3(.60,.52,.40);float u=exp(e.z*.42);
 if(m==t.y){if(D.y<0.){c=mix(vec3(.30,.10,.07),vec3(.42,.34,.24),step(.5,fract(e.x*2.1+e.z*1.3)));if(vG.z>.05){vec2 a=e.xy+vG.xy/vG.z*(-e.z);c*=1.+34.*eV*smoothstep(.02,-.05,acik(a))*vG.y;}}else{c=vec3(.30,.20,.12)*(.35+.65*step(.30,fract(e.z*2.2)));}}
 else if(m==t.z){float a=max(abs(e.x-.4)-.42,abs(e.y+.35)-.86);c=mix(c,vec3(.12,.07,.04),step(a,0.));c*=1.-.35*step(abs(abs(e.x+.9)-.3),.03);}
 return c*u*(vec3(.052,.055,.060)*gI*(1.+1.6*max(vG.z,0.)*eV)+vec3(1.,.55,.22)*3.*yanik());}
vec3 perde(vec3 q,vec3 D,float tip,vec3 ic,float v){float s=v1.w,w=v0.x,h=v0.y,x=q.x,y=q.y;float a=0.,f=x*92.+2.2*sin(x*13.+s*40.)+.5*sin(y*3.+s*9.);vec3 c=vec3(.80,.77,.69);float ac=1.;
 if(tip<1.5){a=.90;} // tul
 else if(tip<2.5){float g=w*(.13+.12*h1(s+.5)+.10*smoothstep(.4,-.5,y/h));a=smoothstep(g-.006,g+.006,abs(x));c=h1(s+.1)>.5?vec3(.52,.12,.10):vec3(.16,.27,.34);c=mix(c,vec3(.80,.70,.48),step(.72,h1(s+.3)));c*=.72+.5*step(.5,fract((abs(x)-g)*17.));f*=.8;}
 else if(tip<3.5){float g=h*(.02+.10*h1(s+.6));a=step(y,g);ac=.86;c=vec3(.86,.83,.76);if(y>g-.035)c*=.72;} // yarim perde
 else if(tip<4.5){a=1.;vec2 k=vec2(fract(x*7.)-.5,fract(y*7.+.5*floor(x*7.))-.5);c=h1(s+.4)>.5?vec3(.62,.50,.33):vec3(.45,.20,.16);c=mix(c,vec3(.86,.78,.60),smoothstep(.17,.12,length(k)));}
 else return ic;
 vec3 n=normalize(vec3(-cos(f)*.75,0.,1.));float t=tip<1.5?mix(.42,.86,.5+.5*sin(f)):1.;return mix(ic,c*(.80+.20*sin(f))*(isi(n,v*.72,.34)*vec3(.94,.98,1.)+vec3(1.,.54,.22)*1.9*yanik()*(1.-.35*smoothstep(0.,h*.6,abs(y-h*.12)))),a*t*ac);}
vec3 camY(vec3 p,vec3 D,vec2 id,float tip,float v,float a){if(v2.w>.95&&v2.w<1.05&&v3.w>85.){vec3 w=dun(D);vec3 c=mix(vec3(.62,.52,.38)*1.5,vec3(.78,.90,1.0)*1.7,smoothstep(-.02,.10,w.y+.05*gu(w.xz*3.+w.y,.7).r));return c*gT*(.92+.08*gu(p.xy,.6).r);}float s=v1.w*91.+id.x*3.1+id.y*7.7;vec2 t=(vec2(h1(s),h1(s+.5))-.5)*.055+(gu(p.xy+s,.55).gb-.5)*.020;vec3 n=normalize(vec3(t,1.)),R=reflect(D,n);
 float F=.06+.94*pow(1.-max(dot(-D,n),0.),4.2);vec3 q=p+D*(.075/max(-D.z,.05)),ic=perde(q,D,tip,oda(q,D),v)*.84,c=mix(ic,gok(dun(R)),min(F*1.25,.96));
 vec3 k=gu(p.xy+s*.1,.9);float z=(.05+.22*smoothstep(-.1,-.5,p.y/v0.y))*smoothstep(.30,.75,k.r+.15*k.g)*(v2.w<.5?1.:.55);c=mix(c,vec3(.50,.43,.33)*isi(n,v,a),z);
 if(v2.w<.5&&h1(s+.77)>.955)c=vec3(.52,.47,.36)*isi(n,v,a)*(.85+.3*k.r); // kirik camin yerine karton
 return c;}
vec3 pencere(vec3 o,vec3 D){float d=v0.z,w=v0.x,h=v0.y,s=v1.w,tip=floor(v3.w*.1+.001),dt=v3.w-tip*10.,yan;vec3 n,p=dal(o,D,d,yan,n),c;float v=gunes(p),zb=v2.w<.5?.055:-.0;
 // demirin golgesi
 vec4 b;float bs=0.;if(dt>.5&&vG.z>.05&&eA<.02&&-p.z>zb+.004){b=demir(p.xy+vG.xy/vG.z*(-p.z-zb),dt);bs=ke(b.x)*.92;}v*=1.-bs;
 if(yan>.5){float a=mix(.95,.36,clamp(-p.z/d,0.,1.));vec2 q=abs(n.x)>.6?vec2(p.z,p.y):vec2(p.x,p.z);vec3 m=vec3(0.);c=v2.rgb*tasY(q,s*19.+n.x*3.+n.y*5.,m);if(n.y>.5)c=mix(c,vec3(.44,.36,.26),.45);if(v2.w>.5)c=mix(c,v2.rgb,.5);c*=isi(normalize(n+vec3(m.y,m.x,0.)*.5),v,a);}
 else{float ks=-acik(p.xy),a=mix(.34,.88,smoothstep(0.,.30,ks))*(1.-.30*smoothstep(.30,0.,h*.5-p.y));vec2 id,j;float f=dogr(p.xy,id);
  // cam (dogramanin 3 cm gerisinde) ve onundeki cita kalinligi
  vec3 q=p+D*(.030/max(-D.z,.05));float f2=dogr(q.xy,id),f3=min(f,dogr((p.xy+q.xy)*.5,j));vec3 cm=vec3(0.);bool kp=tip>5.5;float y0=p.y+h*.5;
  if(kp){float lw=w*.5,x=abs(p.x)/lw,np=3.,i=floor(x*np);vec3 m=vec3(0.,0.,1.);vec3 t=tah(vec2(fract(x*np),y0),s*77.+i+3.*sign(p.x),m,.5);float k;t=boya(t,v1.rgb,p.xy,.36+.12*h1(s+.2),s*7.+i,k);Yuz y=Yuz(t,normalize(m),v,a,k);float e=min(fract(x*np),1.-fract(x*np))*lw/np;y.c*=1.-.75*ke(e-.0022);y.n.x+=(fract(x*np)<.5?-1.:1.)*.5*smoothstep(.008,.001,e);
    for(int g=0;g<2;g++){vec2 e2=vec2(abs(p.x)-lw*.5,y0-h*(g==0?.20:.80));float kk;vec3 mm=vec3(0.,0.,1.);vec3 tt=boya(tah(vec2(fract(e2.y*9.),e2.x),s*3.+float(g),mm,.3),v1.rgb,e2.yx,.38,s+float(g),kk);lama(y,e2,vec2(lw*.46,.045),.002,tt,kk);civi(y,vec2(abs(e2.x)-lw*.34,e2.y),.007,dmr(p.xy,2.));}
    c=isikla(y,D);}
  else{
   if(f2>-eA){vec3 lm=eLm;eLm*=.12;cm=camY(q,D,id,tip,v,a);eLm=lm;} // gece lambasi disaridadir, perdeyi aydinlatmaz
   float A=ke(f),B=ke(f3);vec2 e=vec2(dogr(p.xy+vec2(.004,0.),j)-f,dogr(p.xy+vec2(0.,.004),j)-f)/.004;vec3 m=vec3(0.,0.,1.);bool dk_=abs(e.x)>abs(e.y);vec2 u=dk_?p.xy:p.yx;float k;vec3 t=boya(tah(vec2(fract(u.x*7.),u.y),s*31.+(dk_?0.:5.)+id.y,m,v2.w<.5?.35:.06),v1.rgb,u,v2.w<.5?.30+.16*h1(s+.9):.12,s*3.,k);
   m.xy+=e*.75*smoothstep(-.012,0.,f);Yuz y=Yuz(t,normalize(m),v,a,k);if(v2.w<.5){float g=abs(abs(p.x)-.031)-.0;y.c*=1.-.6*ke(abs(p.x)-.0015);}
   vec3 cf=isikla(y,D),cy=t*isi(normalize(vec3(e,.25)),v*.4,a*.62);c=mix(mix(cm,cy,B),cf,A);}}
 // demir parmaklik
 if(dt>.5){vec3 r=o+D*(zb/max(-D.z,.04));if(yan<.5||r.z>p.z){b=demir(r.xy,dt);float m=ke(b.x)*min(1.,.017/eA+.12);if(m>0.&&acik(r.xy)<.0){vec3 bn=normalize(vec3(b.yz*.95,sqrt(max(1.-dot(b.yz,b.yz)*.9,.08))));vec3 bc=v2.w<.5?dmr(r.xy,s*9.):mix(v1.rgb*.8,dmr(r.xy,s*9.)*1.3,.85*smoothstep(.60,.74,gu(r.xy+s,.7).r+.10*fract(s*17.)+.10*smoothstep(0.,-.5,r.y/h)));Yuz y=Yuz(bc,bn,gunes(vec3(r.xy,-zb)),.85,.7);c=mix(c,isikla(y,D),m);}}}
 return c;}
// ---- kapi kanadi. p: acikligin ortasina gore, m: kenar payi (kasa)
Yuz kanatT(vec2 p,float m){float w=v0.x-2.*m,h=v0.y,s=v1.w,yb=p.y+h*.5;float iki=v3.w>50.?step(250.,v3.w):(v0.x>1.22||fract(s*5.7)>.70)?1.:0.,lw=iki>.5?w*.5:w,yan=iki>.5?sign(p.x):1.,x=iki>.5?abs(p.x):p.x+w*.5;if(iki<.5&&(v3.w>50.?v3.w>150.:fract(s*3.3)>.5))x=w-x;
 float st=floor(fract(s*11.9)*3.),np=max(3.,floor(lw/.155+.5)),pw=lw/np,i=floor(clamp(x/pw,0.,np-.01)),fx=x/pw-i,id=i+yan*17.+s*131.;vec3 n=vec3(0.,0.,1.);vec3 t=tah(vec2(fx,yb),id,n,.55);float k;
 // asinma: altta, tutamakta ve kenarlarda cok
 float as=.27+.14*fract(s*8.3)+.20*smoothstep(.55,0.,yb)+.10*smoothstep(.30,0.,length(vec2(x-.10,yb-1.02)))+.05*smoothstep(.02,0.,min(fx,1.-fx)*pw);vec3 c=boya(t,v1.rgb,vec2(x+yan,yb),as,id*.1,k);Yuz y=Yuz(c,n,1.,1.,k);
 if(st>1.5){ // cerceveli, aynali kapi
  float kn=.085;vec2 q=vec2(abs(x-lw*.5)-(lw*.5-kn),0.);float h2=min(yb,h-yb);float ay=yb<h*.42?h*.24:h*.70,ah=yb<h*.42?h*.24-.11:h*.25-.02;vec2 g=vec2(x-lw*.5,yb-ay),b=vec2(lw*.5-kn,ah);vec2 z=abs(g)-b;float d=max(z.x,z.y);if(d>0.){vec3 nn=vec3(0.,0.,1.);bool yt=z.y>0.&&z.x<0.;vec2 u=yt?vec2(fract(yb*7.),x):vec2(fract(x*8.),yb);y.c=boya(tah(u,id+9.,nn,.45),v1.rgb,yt?vec2(yb,x):vec2(x,yb),as,s*3.+1.,k);y.n=nn;y.k=k;y.c*=1.-.6*ke(abs(z.x)-.0014)*step(abs(g.y),b.y+.4);}
  vec2 e=z.x>z.y?vec2(sign(g.x),0.):vec2(0.,sign(g.y));float r=smoothstep(-.030,-.004,d)*step(d,0.);y.n=normalize(vec3(y.n.xy-e*r*1.1,1.));y.a*=1.-.45*smoothstep(-.035,0.,d)*step(d,0.);if(d<-.05){float e2=smoothstep(-.09,-.05,d);y.n=normalize(vec3(y.n.xy+e*e2*(1.-e2)*3.,1.));}
  y.g*=1.-.8*step(d,0.)*ke(-max(abs(g.x-eS.x*.016)-b.x,abs(g.y-eS.y*.016)-b.y));}
 else{float e=min(fx,1.-fx)*pw;y.c*=1.-.82*ke(e-.0022);y.a*=.55+.45*smoothstep(.0,.007,e);y.n=normalize(vec3(y.n.xy+vec2(fx<.5?-1.:1.,0.)*.55*smoothstep(.009,.001,e),1.));
  vec3 dc=dmr(p,s*5.);float R=.0145;
  if(st<.5){ // sira sira kabara
   for(int j=0;j<4;j++){float Y=j==0?.20:j==1?.74:j==2?1.28:min(1.74,h-.28);float u=(fract(x/pw*2.)-.5)*pw*.5;if(abs(yb-Y)<.05)civi(y,vec2(u,yb-Y),R,dc);}
   for(int j=0;j<2;j++){float Y=j==0?.33:1.50;vec2 g=vec2(x-lw*.62,yb-Y);if(abs(g.y)<.07){float uz=lw*.38,b=.021+.016*smoothstep(-uz+.09,-uz+.02,g.x)*smoothstep(-uz-.002,-uz+.03,g.x);lama(y,g,vec2(uz,b),.012,dc*1.05,.6);civi(y,vec2((fract((g.x+uz)/.13)-.5)*.13,g.y),.008,dc*1.5);}}}
  else{ // yatay kusaklar
   for(int j=0;j<3;j++){float Y=j==0?.24:j==1?1.02:min(1.72,h-.30);vec2 g=vec2(x-lw*.5,yb-Y);if(abs(g.y)<.10){float kk;vec3 mm=vec3(0.,0.,1.);vec3 tt=boya(tah(vec2(clamp(g.y/.11+.5,0.,1.),x),id+3.+float(j),mm,.4),v1.rgb*.94,g.yx,as+.02,s+float(j),kk);lama(y,g,vec2(lw*.5-.012,.055),.003,tt,kk);civi(y,vec2((fract(x/pw)-.5)*pw,abs(g.y)-.028),.0085,dc);}}}}
 // halka, ayna, kilit
 vec3 dc=dmr(p*1.3,s*2.);vec2 e=vec2(x-(iki>.5?.085:.095),yb-1.04);if(iki<.5||yan>0.||st<.5){civi(y,e*vec2(1.,.92),.036,dc);halka(y,e+vec2(0.,.050),.047,.0062,dc*1.7+.012);civi(y,e,.012,dc*1.6);}
 if(yan>0.){vec2 g=e+vec2(0.,.17);lama(y,g,vec2(.024,.040),.006,dc*1.2,.6);y.c*=1.-.9*ke(min(length(g-vec2(0.,.006))-.0065,max(abs(g.x)-.0028,abs(g.y+.010)-.012)));}
 // kanat kenarlari ve orta aralik
 float ar=iki>.5?abs(p.x):1.;y.c*=1.-.9*ke(ar-.0028);y.a*=.5+.5*smoothstep(0.,.010,ar);if(iki>.5&&yan>0.)y.n.x-=.5*smoothstep(.030,.022,ar)*step(.018,ar);
 // camur sicramasi
 vec3 q=gu(p+s,.8);y.c=mix(y.c,vec3(.34,.27,.185),.72*smoothstep(.34,.02,yb+(q.r-.5)*.40));y.k*=smoothstep(.1,.4,yb);return y;}
Yuz kanatM(vec2 p,float m){float w=v0.x-2.*m,h=v0.y,s=v1.w,yb=p.y+h*.5,iki=v3.w>50.?step(250.,v3.w):step(1.22,v0.x),lw=iki>.5?w*.5:w,yan=iki>.5?sign(p.x):1.,x=iki>.5?abs(p.x):p.x+w*.5;if(iki<.5&&(v3.w>50.?v3.w>150.:fract(s*3.3)>.5))x=w-x;vec3 n=vec3(0.,0.,1.),q=gu(p+s*7.,1.1),r=gu(vec2(p.x,p.y*.22)+s*3.,2.1),z=gu(p+s,.27);
 vec3 c=v1.rgb*(.80+.42*z.r)*(.90+.2*q.r);c=mix(c,vec3(dot(c,vec3(.33)))*1.3,.18*z.b);n.xy+=(z.gb-.5)*.10; // sac dalgasi
 Yuz y=Yuz(c,n,1.,1.,.55);vec2 g=vec2(x-lw*.5,0.);float st=floor(fract(s*13.7)*3.),kn=.055;
 // kosebent cerceve ve paneller
 cita(y,vec2(x-lw*.5,yb-h*.5),vec2(lw*.5-.022,h*.5-.024),.020,.9);
 if(st<.5){for(int j=0;j<2;j++){float Y=j==0?h*.25:h*.72,H=j==0?h*.17:h*.20;vec2 e=vec2(x-lw*.5,yb-Y),b=vec2(lw*.5-.10,H);cita(y,e,b,.013,1.1);cita(y,e,b-.045,.007,.8);vec2 d=vec2(e.x*.5/b.x*1.0+e.y*.5/b.y,e.x*.5/b.x-e.y*.5/b.y);vec2 a=abs(d);float t=max(a.x,a.y)-.34;if(max(abs(e.x)-b.x+.06,abs(e.y)-b.y+.06)<0.){float l=min(b.x,b.y)*1.4,mm=ke(abs(t*l)-.009);vec2 ed=a.x>a.y?vec2(sign(d.x),sign(d.x)):vec2(sign(d.y),-sign(d.y));y.n=normalize(vec3(y.n.xy+ed*.7*(t*l/.009)*mm,1.));}}
  cita(y,vec2(x-lw*.5,yb-h*.475),vec2(lw*.5-.05,.022),.010,.9);}
 else if(st<1.5){float u=(fract(x/.085)-.5)*.085;float mm=step(.06,yb)*step(yb,h-.06);y.n=normalize(vec3(y.n.x+u/.03*.8*ke(abs(u)-.020)*mm,y.n.y,1.));for(int j=0;j<3;j++){float Y=h*(.12+.38*float(j));lama(y,vec2(x-lw*.5,yb-Y),vec2(lw*.5-.02,.022),.002,c*1.04,.5);}}
 else{cita(y,vec2(x-lw*.5,yb-h*.27),vec2(lw*.5-.10,h*.19),.014,1.1);cita(y,vec2(x-lw*.5,yb-h*.27),vec2(lw*.5-.17,h*.19-.07),.012,1.0);
  // ustte demirli kucuk cam
  vec2 e=vec2(x-lw*.5,yb-h*.74),b=vec2(min(lw*.5-.13,.17),h*.165);cita(y,e,b,.014,1.1);if(max(abs(e.x)-b.x,abs(e.y)-b.y)<-.010){float u=(fract(e.x/.052+.5)-.5)*.052,v=(fract((e.y+e.x)/.13+.5)-.5)*.092;float d=min(abs(u),abs(v))-.0045;float a=ke(d);y.c=mix(vec3(.03,.036,.042),y.c,a);y.n=normalize(mix(vec3((gu(e+s,.7).gb-.5)*.06,1.),vec3(u/.006*a,0.,1.),a));y.k=mix(2.4,y.k,a);y.a*=.8;}}
 // mentese, kol, kilit
 vec3 dc=vec3(.10,.095,.09);for(int j=0;j<3;j++){vec2 e=vec2(x-lw+.006,yb-h*(.13+.37*float(j)));if(abs(e.y)<.06)lama(y,e,vec2(.013,.050),.012,c*.75,.8);}
 if(yan>0.){vec2 e=vec2(x-.065,yb-1.02);lama(y,e,vec2(.021,.095),.010,vec3(.22,.21,.20),1.);lama(y,e-vec2(.040,.038),vec2(.058,.0085),.008,vec3(.36,.35,.33),1.6);y.c*=1.-.9*ke(length(e+vec2(0.,.045))-.007);}
 float ar=iki>.5?abs(p.x):1.;y.c*=1.-.92*ke(ar-.0035);y.a*=.5+.5*smoothstep(0.,.012,ar);
 // pas: altta, kenarda, akinti
 float ps=.36*smoothstep(.55,.0,yb)+.16*smoothstep(.05,.0,min(x,lw-x))+.12*fract(s*4.1),pm=smoothstep(.62,.80,r.r*.6+q.r*.4+ps*.75);vec3 pc=mix(vec3(.23,.095,.036),vec3(.10,.050,.028),q.g);y.c=mix(y.c,pc,pm*.92);y.k*=1.-.85*pm;y.c=mix(y.c,y.c*vec3(.72,.55,.42),.6*smoothstep(.52,.70,r.r)*smoothstep(1.2,.1,yb));
 y.c=mix(y.c,vec3(.36,.29,.20),.6*smoothstep(.26,.0,yb+(q.r-.5)*.30));return y;}
vec3 kapi(vec3 o,vec3 D){float d=v0.z,yan;vec3 n,p=dal(o,D,d,yan,n),c;float v=gunes(p),h=v0.y,s=v1.w,m=v2.w<2.5?.050:.038;
 if(yan>.5){float a=mix(.95,.42,clamp(-p.z/d,0.,1.));vec2 q=abs(n.x)>.6?vec2(p.z,p.y):vec2(p.x,p.z);vec3 e=vec3(0.);c=v2.rgb*tasY(q,s*19.+n.x*3.+floor(p.y/.31),e);if(n.y>.5)c=mix(c,vec3(.42,.34,.24),.5);c*=isi(normalize(n+vec3(e.y,e.x,0.)*.4),v,a);return c;}
 float ks=-acik(p.xy);if(p.y<-h*.5+.12)ks=min(v0.x*.5-abs(p.x),.5);float a=mix(.50,.96,smoothstep(0.,.22,ks))*(1.-.25*smoothstep(.35,0.,h*.5-p.y));Yuz y;
 if(ks<m&&p.y>-h*.5+.02){vec2 e=acikE(p.xy);vec3 nn=vec3(0.,0.,1.);float k;bool dk_=abs(e.x)>.7;vec2 u=dk_?p.xy:p.yx;if(v2.w<2.5){vec3 t=tah(vec2(fract(u.x*6.),u.y),s*41.+(dk_?0.:4.),nn,.4);y.c=boya(t,mix(v1.rgb,vec3(.20,.13,.08),step(.6,fract(s*6.1))),u,.40,s*9.,k);}else{y.c=v1.rgb*.8;k=.5;}
  nn.xy+=e*(ks-m*.5)/m*1.3*step(m*.62,abs(ks-m*.5)+m*.2);y.n=normalize(nn);y.k=k;y.g=v;y.a=a;y.c*=1.-.85*ke(abs(ks-m)-.002);}
 else{if(v2.w<2.5)y=kanatT(p.xy,m);else y=kanatM(p.xy,m);y.g*=v;y.a*=a*mix(.6,1.,smoothstep(m,m+.03,ks));if(p.y<-h*.5+.012)y.c*=.15;
  // kasanin golgesi
  if(vG.z>.05)y.g*=smoothstep(m-.002,m+.003,-acik(p.xy+vG.xy/vG.z*.022));}
 return isikla(y,D);}
// ---- uzaktan gorunen tas sove (yakinda gercek taslar ustune gelir)
// aci -> kemer tasi sirasi: 0-1, 1-2 (sonu kose), 2-3, 3+ kilit tasi
float kemA(float t){float a=v0.x*.5,r=v0.w,c=atan((r+v3.z)/r,(a+v3.x)/a);if(t<c)return t/c*2.;float e=c+(1.5708-c)*.60;return t<e?2.+(t-c)/(e-c):3.+(t-e)/(1.5708-e);}
vec3 sove(vec2 p,float so){float w=v0.x,h=v0.y,r=v0.w,s=v1.w,ys=h*.5-r,id;vec3 n=vec3(0.,0.,1.);vec2 u=p;float d;
 if(p.y<-h*.5){id=1.;d=min(-h*.5-p.y,p.y+h*.5+v3.y);}
 else if(r>.01&&p.y>ys){float t=atan((p.y-ys)/r,abs(p.x)/(w*.5)),k=kemA(t);float q=min(fract(k),1.-fract(k));id=20.+(k>3.?3.:floor(k)*sign(p.x));if(k>3.)q=k-3.;d=q*(w*.5+so)*.42;u=vec2(k*.22,so);}
 else if(p.y>h*.5){id=9.;d=min(p.y-h*.5,h*.5+v3.z-p.y);}
 else{float t=(ys+h*.5),m=v2.w<1.5?(r>.01?3.:4.):5.,k=(p.y+h*.5)/t*m;id=30.+floor(k)+(p.x>0.?40.:0.);d=min(fract(k),1.-fract(k))*t/m;}
 vec3 c=v2.rgb*tasY(u,id+s*57.,n)*1.04;c*=1.-.45*ke(d-.004);return c*isi(normalize(n),1.,.95);}
vec3 yuzey(){vec3 D=normalize(vR),o=vec3(vP,0.);float so=acik(vP);if(so>0.&&(v3.x+v3.z)>.001)return sove(vP,so);return v2.w<1.5?pencere(o,D):kapi(o,D);}
`;
const GOLGE=`eSun=vec3(0.);eSky=eYer=vec3(.5);float gN=0.;
#if NUM_DIR_LIGHTS>0
eSun=directionalLights[0].color;gN=dot(normal,directionalLights[0].direction);
#endif
#if NUM_HEMI_LIGHTS>0
eSky=hemisphereLights[0].skyColor;eYer=hemisphereLights[0].groundColor;
#endif
vec3 dD=reflectedLight.directDiffuse;
#if NUM_POINT_LIGHTS>0
{/* gece lambasi: toplam isiktan gunesin (ayin) payi ile lambanin payi iki renkten ayrilir */vec3 W=pointLights[0].color;float de=eSun.g*W.b-eSun.b*W.g;if(W.g>.001&&abs(de)>1e-5){float a=max(0.,(dD.g*W.b-dD.b*W.g)/de);vec3 s=min(dD,eSun*a);eLm=dD-s;dD=s;}}
#endif
eV=gN>.015?clamp(dD.g/(gN*eSun.g*.31831),0.,1.):0.;eS=-vG.xy/max(vG.z,.38);
`;
let U=null;
const son='vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;';
const deg=(s,a,b)=>{if(!s.includes(a))throw Error('ev: '+a);return s.replace(a,()=>b)};
// pencere/kapi yuzu: orneklemeli dortgen. a0: en,boy,derinlik,kemer; a1: boya,tohum; a2: tas,tur; a3: yan,alt,ust pay, bicim (demir+10*perde)
const yuzM=()=>{const m=new T.MeshLambertMaterial({color:'#fff'});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 s.vertexShader=deg(deg(s.vertexShader,'#include <common>','#include <common>\n'+EVV+'varying vec2 vP;'),'#include <begin_vertex>','v0=a0;v1=a1;v2=a2;v3=a3;vP=mix(vec2(-a0.x*.5-a3.x,-a0.y*.5-a3.y),vec2(a0.x*.5+a3.x,a0.y*.5+a3.z),position.xy+.5);vec3 transformed=vec3(vP,0.);evEksen(modelMatrix*instanceMatrix,(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz);');
 s.fragmentShader=deg(deg(s.fragmentShader,'#include <common>','#include <common>\n'+ACG),son,'eA=max(sqrt(length(dFdx(vP))*length(dFdy(vP))),.0004);'+GOLGE+'vec3 outgoingLight=yuzey();if(!(dot(outgoingLight,vec3(1.))<1e4)||!(dot(outgoingLight,vec3(1.))>-1e4))outgoingLight=vec3(0.);')};m.customProgramCacheKey=()=>'evyuz1';return m};
export const evDoku=async(url,tSi,tNo)=>{const L=new T.TextureLoader(),y=async(n,s)=>{const t=await L.loadAsync(url(n));t.wrapS=t.wrapT=T.RepeatWrapping;if(s)t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;return t},[a,b]=await Promise.all([y('ahsap.jpg',1),y('ahsap_n.webp',0)]);U={tAh:{value:a},tAn:{value:b},tSi:{value:tSi},tNo:{value:tNo},zm:ortak.zm,gT:ortak.gT,gI:ortak.gI,pc:ortak.pc};return U};
// ornek listesi -> InstancedMesh. v: [x,y,z,donme, [a0..a3 16 sayi]]
const yaz=(e,k,v,Q,kc=1)=>{const c=Math.cos(v[3])*kc,s=Math.sin(v[3])*kc,m=e.instanceMatrix.array,o=k*16;m[o]=c;m[o+1]=0;m[o+2]=-s;m[o+3]=0;m[o+4]=0;m[o+5]=kc;m[o+6]=0;m[o+7]=0;m[o+8]=s;m[o+9]=0;m[o+10]=c;m[o+11]=0;m[o+12]=v[0];m[o+13]=v[1];m[o+14]=v[2];m[o+15]=1;for(let i=0;i<4;i++)Q[i].array.set(v[4].subarray(i*4,i*4+4),k*4)};
const orn=(g,m,n)=>{const G=new T.BufferGeometry();for(const k in g.attributes)G.setAttribute(k,g.attributes[k]);G.setIndex(g.index);const Q=[0,1,2,3].map(i=>{const a=new T.InstancedBufferAttribute(new Float32Array(n*4),4);G.setAttribute('a'+i,a);return a}),e=new T.InstancedMesh(G,m,n);e.receiveShadow=true;e.frustumCulled=false;return {e,Q}};
export const yuzler=(sc,L)=>{const {e,Q}=orn(new T.PlaneGeometry(1,1),yuzM(),L.length);L.forEach((v,k)=>yaz(e,k,v,Q));e.castShadow=false;e.renderOrder=1;sc.add(e);return e};

// ---------------- yakin ayrintilar: gercek tas sove, denizlik, esik, kepenk. Kose noktalari acikligin olcusune baglidir:
// an.x yari en carpani, an.y dusey yer (0 alt, 1 kemer basi, 2 ust), an.z derinlige yari en katkisi ya da kemer tasi sirasi, an.w 0 duz / 1 kemer ici / 2 kemer disi (dikdortgen)
const YKV=EVV+`uniform float zm;attribute vec4 an,bi;varying vec3 vNl;varying vec2 vU;varying vec4 vB;
vec3 evYer(out vec3 n){float a=a0.x*.5,b=a0.y*.5,r=a0.w,ys=b-r;vU=uv;n=normal;
 if(an.w>.5){float k=abs(an.z),y=sign(an.z),c=atan((r+a3.z)/r,(a+a3.x)/a),e=c+(1.5708-c)*.60,t=k<2.?k*.5*c:k<3.?c+(k-2.)*(e-c):e+(k-3.)*(1.5708-e);vec2 q=vec2(cos(t)*a,sin(t)*r),m=normalize(vec2(q.x/(a*a),q.y/(r*r)));
  vec2 d=q;if(an.w>1.5)d*=min((a+a3.x)/max(q.x,1e-4),(r+a3.z)/max(q.y,1e-4));vec2 g=normalize(d+1e-5);float L=length(d);d+=m*position.x+vec2(-g.y,g.x)*position.y;
  n=normalize(vec3(m*normal.x+vec2(-m.y,m.x)*normal.y,normal.z));if(an.w>1.5){vec2 x=(a+a3.x)/max(q.x,1e-4)<(r+a3.z)/max(q.y,1e-4)?vec2(1.,0.):vec2(0.,1.);n=normalize(vec3(x*normal.x+vec2(-g.y,g.x)*normal.y,normal.z));}
  vU=vec2(k*.22,L-length(q));d.x*=y;n.x*=y;return vec3(d.x,ys+d.y,position.z);}
 float y=an.y<1.?mix(-b,ys,an.y):mix(ys,b,an.y-1.);return vec3(an.x*a+position.x,y+position.y,position.z+an.z*a);}
`;
const YKG=EVG+`varying vec3 vNl;varying vec2 vU;varying vec4 vB;
vec3 detay(){vec3 D=normalize(vR),n=normalize(vNl),m=vec3(0.);Yuz y=Yuz(vec3(1.),n,1.,vB.z,0.);float mt=floor(vB.x+.5),s=v1.w,k;
 if(mt<.5){y.c=v2.rgb*tasY(vU,vB.y+s*57.,m)*1.04*vB.w;y.n=normalize(n+(abs(n.z)>.6?vec3(m.xy,0.):abs(n.y)>.6?vec3(m.x,0.,m.y):vec3(0.,m.y,m.x)));if(n.y>.6)y.c=mix(y.c,vec3(.50,.42,.31),.35);}
 else if(mt<1.5){float x=fract(vU.x),e=min(x,1.-x)*.14;vec3 t=tah(vec2(x,vU.y),floor(vU.x)+vB.y+s*77.,m,.5);y.c=boya(t,v1.rgb,vec2(vU.x*.14,vU.y),.34+.12*h1(s+.2),s*7.+vB.y,k);y.c*=1.-.7*ke(e-.002)*vB.w;y.k=k;y.n=normalize(n+vec3(m.x*.6,m.y*.6,0.));}
 else if(mt<2.5){y.c=dmr(vU,vB.y+s);y.k=.6;}
 else if(mt<3.5)y.c=vec3(.40,.35,.27)*vB.w; // ip
 else if(mt<4.5){vec3 q=gu(vU+vB.y+s*3.,1.3),r=gu(vU*vec2(.3,2.2)+s*5.,2.);y.c=mix(vec3(.43,.200,.100),vec3(.50,.33,.20),h1(s+.3))*(.70+.5*q.r)*(.86+.28*r.g);y.c=mix(y.c,vec3(.60,.52,.42),.45*smoothstep(.50,.74,q.r+.12*q.g));y.k=.16;y.n=normalize(n+vec3(0.,(r.g-.5)*.22,0.));} // comlek
 else if(mt<5.5){float id=vB.y+s*31.;if(vB.w>1.5){vec3 t=tah(vec2(fract(vU.x),vU.y),id,m,.4);y.c=mix(t,vec3(dot(t,vec3(.33)))*vec3(1.35,1.2,1.0),.5)*1.2;y.n=normalize(n+vec3(m.x*.5,m.y*.5,0.));} // odun: kabuk, kesik uc, islenmis dal
  else if(vB.w>.5){float r=length(vU),q=gu(vU*.25+id,1.).r;y.c=mix(vec3(.47,.31,.165),vec3(.34,.205,.105),.5+.5*sin(r*19.+q*7.+id))*(.70+.55*h1(id));y.c=mix(y.c,vec3(dot(y.c,vec3(.33)))*1.1,.6*h1(id+.4));y.c*=mix(1.,.36,smoothstep(.84,.93,r));y.c*=1.-.6*ke(abs(vU.x*cos(id)+vU.y*sin(id))-.02)*step(r,.8)*step(.5,h1(id+.7));}
  else{vec3 q=gu(vec2(vU.x,vU.y*.22)+id,1.9);y.c=mix(vec3(.085,.062,.045),vec3(.27,.21,.15),smoothstep(.34,.64,q.r));y.n=normalize(n+vec3(0.,(q.g-.5)*.8,(q.r-.5)*.8));}}
 else if(mt<6.5){float id=vB.y+floor(s*7.),q=h1(id);vec3 c=q<.22?vec3(.74,.72,.68):q<.38?vec3(.46,.050,.055):q<.52?vec3(.055,.10,.24):q<.64?vec3(.50,.33,.06):q<.76?vec3(.10,.27,.17):q<.88?vec3(.42,.22,.32):vec3(.12,.12,.13); // kumas
  if(vB.w>1.5){vec2 g=fract(vU*8.+vec2(.5*floor(vU.y*8.),0.))-.5;c=mix(vec3(.76,.73,.66),h1(id+.3)>.5?vec3(.48,.07,.12):vec3(.10,.16,.38),smoothstep(.30,.22,length(g)*(1.+.35*cos(atan(g.y,g.x)*5.))));}else if(vB.w>.5)c=mix(c,vec3(.72,.70,.64),step(.55,fract(vU.y*9.)));
  c*=.86+.28*gu(vU+id,.9).r;if(dot(n,D)>0.)n=-n;y.n=n;y.c=c;return isikla(y,D)+c*eSun*.31831*.42*max(-dot(n,vG),0.);}
 else if(mt<7.5){vec3 q=gu(vU+s*9.,1.2);float h=vU.y,i=h1(s+vB.y);vec3 c=i<.3?vec3(.10,.22,.40):i<.5?vec3(.44,.40,.32):i<.7?vec3(.42,.07,.05):i<.85?vec3(.08,.24,.14):vec3(.50,.36,.08);c=mix(c,vec3(.60,.57,.48),.8*step(abs(h-.17),.045)*step(.4,h1(s+.7)));y.c=mix(c*(.8+.4*q.r),vec3(.21,.095,.042),smoothstep(.52,.72,q.r*.7+q.g*.2+.22*smoothstep(.10,.0,h)+.15*smoothstep(.27,.30,h)));y.k=.45;} // teneke saksi
 else if(mt<8.5){float i=h1(vB.y+s*3.);vec3 c=mix(vec3(.045,.115,.022),vec3(.13,.24,.045),i)*vB.w;if(vB.y>900.)c=i>.5?vec3(.55,.035,.045):vec3(.60,.10,.22);if(dot(n,D)>0.)n=-n;y.n=n;y.c=c;return isikla(y,D)+c*eSun*.31831*.55*max(-dot(n,vG),0.);} // yaprak, cicek
 else if(mt<9.5){float i=h1(vB.y+s*5.);y.c=mix(vec3(.24,.022,.012),vec3(.36,.065,.018),i)*(.7+.5*gu(vU+i,2.).r);y.k=.35;} // kuru biber
 else if(mt<10.5){vec3 q=gu(vU+s*7.,.8);y.c=dk(tSi,vU*.6+s,512.)*vec3(.80,.78,.74)*(.7+.6*q.r);y.n=normalize(n+vec3(q.gb-.5,0.)*.2);}
 else{vec3 q=gu(vU+s*7.,1.1);y.c=mix(vec3(.36,.37,.37)*(.75+.5*q.r),vec3(.20,.092,.042),smoothstep(.56,.74,q.r*.8+q.g*.2));y.k=.8;}
 return isikla(y,D);}
`;
const detM=()=>{const m=new T.MeshLambertMaterial({color:'#fff'});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 s.vertexShader=deg(deg(deg(s.vertexShader,'#include <common>','#include <common>\n'+YKV),'#include <beginnormal_vertex>','vec3 evN;vec3 evP=evYer(evN);vec3 objectNormal=evN;'),'#include <begin_vertex>','v0=a0;v1=a1;v2=a2;v3=a3;vB=bi;vNl=evN;vec3 transformed=evP;if(bi.x>5.5&&bi.x<6.5){float f=zm*1.5+instanceMatrix[3].x*.7+position.x*1.3;transformed.z+=an.x*(.05+.10*sin(f)+.05*sin(f*2.3+position.y*3.));}evEksen(modelMatrix*instanceMatrix,(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz);');
 s.fragmentShader=deg(deg(s.fragmentShader,'#include <common>','#include <common>\n'+YKG),son,'{vec3 q=vR;eA=max(length(vR)*.0016,.0004);}'+GOLGE+'vec3 outgoingLight=detay();')};m.customProgramCacheKey=()=>'evdet1';return m};
// geometri kurucu: g.d(kose, normal, uv, capa, bilgi) ; kose ve capa dizileri dortgen sirasinda
const GK=()=>{const p=[],n=[],u=[],a=[],b=[],g={dq(P,N,UV,A,B){for(const i of [0,1,2,0,2,3]){p.push(...P[i]);n.push(...(N[0].length?N[i]:N));u.push(...UV[i]);a.push(...A[i]);b.push(...B)}},
 // pahli tas/tahta kutu. x: [capa0,kayma0,capa1,kayma1], y: ayni, z: [arka,on], c: pah; zk: ondeki ust kenarin asagi egimi
 kut(x,y,z,B,c=.010,o={}){const X=[[x[0],x[1]],[x[2],x[3]]],Y=[[y[0],y[1]],[y[2],y[3]]],[z0,z1]=z,uu=o.uv||((i,j,k)=>[X[i][1]+X[i][0]*.4,Y[j][1]+Y[j][0]*.5]),an=(i,j)=>[X[i][0],Y[j][0],0,0],
   k=(i,j,zz,e=0)=>[X[i][1]+(i?-e:e),Y[j][1]+(j?-e:e)-(o.eg&&j&&zz>z0?o.eg:0),zz],A=[an(0,0),an(1,0),an(1,1),an(0,1)],S=[[0,0],[1,0],[1,1],[0,1]],UV=S.map(([i,j])=>uu(i,j));
  g.dq(S.map(([i,j])=>k(i,j,z1,c)),[0,0,1],UV,A,B);
  const R=[[0,1,[0,-1,0]],[1,2,[1,0,0]],[2,3,[0,1,0]],[3,0,[-1,0,0]]],zp=z1-c;for(const [q,w,N] of R){if(o.yok&&o.yok.includes(N.join()))continue;const a_=S[q],b_=S[w],m=[N[0]*.7,N[1]*.7,.7];
   if(c>0)g.dq([k(a_[0],a_[1],zp),k(b_[0],b_[1],zp),k(b_[0],b_[1],z1,c),k(a_[0],a_[1],z1,c)],m,[UV[q],UV[w],UV[w],UV[q]],[A[q],A[w],A[w],A[q]],B);
   const L=N[0]?1:0;g.dq([k(a_[0],a_[1],z0),k(b_[0],b_[1],z0),k(b_[0],b_[1],zp),k(a_[0],a_[1],zp)],N,L?[[z0,UV[q][1]],[z0,UV[w][1]],[z1,UV[w][1]],[z1,UV[q][1]]]:[[UV[q][0],z0],[UV[w][0],z0],[UV[w][0],z1],[UV[q][0],z1]],[A[q],A[w],A[w],A[q]],B)}},
 // kemer taslari: sira k0-k1, yan -1/1. Ic kenar kemerde, dis kenar dikdortgende
 kem(k0,k1,yan,z,B,c=.010,n=3,ust=0){const [z0,z1]=z,zp=z1-c,e=(k,w,x,y,zz)=>({P:[x,y,zz],A:[0,0,yan*Math.max(k,1e-4),w]});for(let i=0;i<n;i++){const a=k0+(k1-k0)*i/n,b=k0+(k1-k0)*(i+1)/n,ca=i?0:c,cb=i===n-1?-c:0,yz=(q,N)=>{const d=yan>0?q:[q[1],q[0],q[3],q[2]];g.dq(d.map(v=>v.P),N,[[0,0],[0,0],[0,0],[0,0]],d.map(v=>v.A),B)};
   yz([e(a,1,c,ca,z1),e(a,2,-c,ca,z1),e(b,2,-c,cb,z1),e(b,1,c,cb,z1)],[0,0,1]);
   yz([e(a,1,0,ca,zp),e(a,1,c,ca,z1),e(b,1,c,cb,z1),e(b,1,0,cb,zp)],[-.7,0,.7]);yz([e(a,1,0,0,z0),e(a,1,0,0,zp),e(b,1,0,0,zp),e(b,1,0,0,z0)],[-1,0,0]);
   yz([e(a,2,-c,ca,z1),e(a,2,0,ca,zp),e(b,2,0,cb,zp),e(b,2,-c,cb,z1)],[.7,0,.7]);yz([e(a,2,0,0,zp),e(a,2,0,0,z0),e(b,2,0,0,z0),e(b,2,0,0,zp)],[1,0,0]);}
  for(const [k,s] of [[k0,1],[k1,-1]]){const q=[e(k,1,0,0,zp),e(k,2,0,0,zp),e(k,2,-c,c*s,z1),e(k,1,c,c*s,z1)],d=yan*s>0?q:[q[1],q[0],q[3],q[2]];g.dq(d.map(v=>v.P),[0,-.7*s,.7],[[0,0],[0,0],[0,0],[0,0]],d.map(v=>v.A),B)}},
 say(){return p.length/3},
 // n. koseden sonrasini dondurur: fp konum, fn normal, fa capa
 don(i0,fp,fn,fa){for(let i=i0;i<p.length/3;i++){const P=fp(p.slice(i*3,i*3+3)),N=fn(n.slice(i*3,i*3+3)),l=Math.hypot(...N)||1;for(let k=0;k<3;k++){p[i*3+k]=P[k];n[i*3+k]=N[k]/l}if(fa){const A=fa(a.slice(i*4,i*4+4));for(let k=0;k<4;k++)a[i*4+k]=A[k]}}},
 bit(){const G=new T.BufferGeometry(),f=(k,d,i)=>G.setAttribute(k,new T.Float32BufferAttribute(d,i));f('position',p,3);f('normal',n,3);f('uv',u,2);f('an',a,4);f('bi',b,4);return G}};return g};
const SW=.17; // sove eni
// B: [malzeme, kimlik, ortam isigi, ton]
const soveG=(kem,kapi,cesit)=>{const g=GK(),Z=[-.03,.024],n=kapi?5:kem?3:4,us=kem?1:2;for(const s of [-1,1])for(let i=0;i<n;i++){const y0=us*i/n,y1=us*(i+1)/n,h=.012*(hs(i,s+3,cesit)-.5),zz=[Z[0],Z[1]+h*.5];g.kut(s<0?[-1,-SW,-1,0]:[1,0,1,SW],[y0,i?.0025:0,y1,-.0025],zz,[0,30+i+(s>0?40:0),1,1])}
 if(kem){for(const s of [-1,1])for(let k=0;k<3;k++)g.kem(k+.02,k+.98,s,[Z[0],Z[1]+.006*(k%2)],[0,20+k*s,1,1]);for(const s of [-1,1])g.kem(3.02,4,s,[Z[0],Z[1]+.016],[0,23,1,1],.010,2)}
 else if(cesit===1){ // uc parcali duz kemer
  g.kut([0,-.11,0,.11],[2,0,2,.215],[Z[0],Z[1]+.014],[0,9,1,1]);for(const s of [-1,1])g.kut(s<0?[-1,-SW,0,-.113]:[0,.113,1,SW],[2,.002,2,.20],Z,[0,10+s,1,1])}
 else g.kut([-1,-SW-.03,1,SW+.03],[2,.002,2,.20],[Z[0],Z[1]+.012],[0,9,1,1]);
 if(cesit===2)g.kut([-1,-SW-.06,1,SW+.06],[2,.20,2,.255],[Z[0],Z[1]+.05],[0,12,1,1.04],.016);
 if(kapi){g.kut([-1,-.13,1,.13],[0,-.62,0,.005],[-.18,.27],[0,3,1,.92],.02);if(cesit===2)g.kut([-1,-.30,1,.30],[0,-.80,0,-.16],[-.03,.56],[0,4,1,.88],.02)}
 else g.kut([-1,-SW-.045,1,SW+.045],[0,-.115,0,0],[-.03,.085],[0,1,1,1.05],.014,{eg:.012});return g.bit()};
// kepenk: iki tahta kanat, acilari a (derece, 0 kapali, 180 duvara yapisik)
const kepG=(aL,aR)=>{const g=GK();for(const [y,al] of [[-1,aL],[1,aR]]){const a=al*Math.PI/180,c=Math.cos(a),s=Math.sin(a),K=(t,h,d)=>({P:[y*s*d,[.02,-.02][h],.032+c*d],A:[y*(1-t*c),h?2:0,t*s,0]}),q=(L,N,UV,B)=>{const o=y<0?[0,1,2,3]:[1,0,3,2];g.dq(o.map(i=>L[i].P),N,o.map(i=>UV[i]),o.map(i=>L[i].A),B)},n1=[y*s,0,c],n2=[-y*s,0,-c],T_=.026,uv=[[0,0],[2.98,0],[2.98,1.1],[0,1.1]],B=[1,3+y,1,1];
  q([K(0,0,T_),K(.985,0,T_),K(.985,1,T_),K(0,1,T_)],n1,uv,B);q([K(.985,0,0),K(0,0,0),K(0,1,0),K(.985,1,0)],n2,uv,[1,7+y,.8,1]);
  q([K(.985,0,T_),K(.985,0,0),K(.985,1,0),K(.985,1,T_)],[-y*c,0,s],[[.1,0],[.3,0],[.3,1],[.1,1]],[1,2,.9,0]);
  // arka kusaklar
  for(const f of [.16,.84]){const Kb=(t,h,d)=>({P:[y*s*d,h*.045,.032+c*d],A:[y*(1-t*c),f*2,t*s,0]}),e=-.022;q([Kb(.95,-1,e),Kb(.04,-1,e),Kb(.04,1,e),Kb(.95,1,e)],n2,[[.3,0],[.3,.4],[.9,.4],[.9,0]],[1,5,.9,0]);q([Kb(.95,1,e),Kb(.04,1,e),Kb(.04,1,0),Kb(.95,1,0)],[0,1,0],[[.3,0],[.3,.4],[.4,.4],[.4,0]],[1,5,1,0]);q([Kb(.04,-1,e),Kb(.95,-1,e),Kb(.95,-1,0),Kb(.04,-1,0)],[0,-1,0],[[.3,0],[.3,.4],[.4,.4],[.4,0]],[1,5,.6,0]);
   const D=(t,h,d)=>({P:[y*s*d,h*.016,.032+c*d],A:[y*(1-t*c),f*2,t*s,0]});q([D(0,-1,T_+.004),D(.72,-1,T_+.004),D(.72,1,T_+.004),D(0,1,T_+.004)],n1,[[0,0],[.3,0],[.3,.03],[0,.03]],[2,1,1,1])}}return g.bit()};
// beton ev: pencere denizligi; kapi onunde basamak ve ince lento
const denG=()=>{const g=GK();g.kut([-1,-.07,1,.07],[0,-.055,0,0],[-.10,.055],[0,2,1,1.02],.006,{eg:.008});return g.bit()},basG=()=>{const g=GK();g.kut([-1,-.18,1,.18],[0,-.70,0,.0],[-.10,.34],[0,3,1,.80],.012);g.kut([-1,-.10,1,.10],[2,.015,2,.085],[-.03,.05],[0,6,1,1],.008);return g.bit()};
// uzakliga gore kurulan ornek katmanlari: {g geometri, R uzaklik, L kayitlar, golge, enc en cok}
const katman=(sc,lodlar,A,m)=>{const K=A.filter(a=>a.L.length).map(a=>{const n=Math.min(a.L.length,a.enc||220),{e,Q}=orn(a.g,m,n);e.count=0;e.castShadow=!!a.golge;e.renderOrder=1;sc.add(e);return {...a,e,Q,n}});
 const y={L:[],ms:K.map(k=>k.e),gizli:new Set(),hepsi:0,gun(px,pz,fx,fz){const G=y.hepsi>0;if(fx===undefined&&!G)return;for(const k of K){if(G&&!k.golge)continue;let n=0;const R=G?Math.min(95,y.hepsi):k.R,R2=R*R;for(const v of k.L){const dx=v[0]-px,dz=v[2]-pz,d=dx*dx+dz*dz;if(d>R2||!G&&d>36&&(dx*fx+dz*fz)<-.1*Math.sqrt(d))continue;if(n>=k.n)break;yaz(k.e,n++,v,k.Q,k.sol&&!G?Math.min(1,(R-Math.sqrt(d))/(R*.14)):1)}k.e.count=n;if(!n)continue;for(const [a,b] of [[k.e.instanceMatrix,16],...k.Q.map(q=>[q,4])]){a.clearUpdateRanges();a.addUpdateRange(0,n*b);a.needsUpdate=true}}}};lodlar.push(y);return y};
// yakindaki ornekler: katman listesi [geometri, uzaklik, secici]. L: yuzler listesi
let DM_=null;const detO=()=>DM_||(DM_=detM());
export const yakinK=(sc,lodlar,L)=>{const m=detO(),SG=[soveG(0,0,0),soveG(0,0,1),soveG(0,0,2),soveG(1,0,0),soveG(1,1,0),soveG(1,1,2),soveG(0,1,2),kepG(104,72),kepG(166,158),denG(),basG()],R=[46,46,46,46,52,52,52,46,46,38,46],CS=SG.map(()=>[]);
 L.forEach((v,k)=>{const d=v[4],t=d[11],s=d[7],r=d[3]>.01,q=hs(Math.round(v[0]*10),Math.round(v[2]*10),5);if(t<.5){if(d[12]+d[14]<.01)return;CS[r?3:q<.45?0:q<.75?1:2].push(k);if(v[5]===1)CS[7].push(k);else if(v[5]===2)CS[8].push(k)}else if(t<1.5){if(d[15]<85)CS[9].push(k)}else if(d[12]+d[14]<.01)CS[10].push(k);else CS[r?(q<.7?4:5):6].push(k)});
 return katman(sc,lodlar,CS.map((I,i)=>({g:SG[i],R:R[i],L:I.map(k=>L[k])})),m)};

// ---------------- duvardaki izler: denizlik ve sove golgesi, yagmur akintisi. Alttaki rengi carpar
const lekM=()=>{const m=new T.MeshLambertMaterial({color:'#fff',transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1,blending:T.CustomBlending,blendSrc:T.ZeroFactor,blendDst:T.SrcColorFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,fog:true});m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
 s.vertexShader=deg(deg(s.vertexShader,'#include <common>','#include <common>\n'+EVV+'varying vec2 vP;'),'#include <begin_vertex>','v0=a0;v1=a1;v2=a2;v3=a3;{float k=a2.w<1.5?1.15:.30;vP=a2.w>3.5?mix(vec2(-.42,-2.9),vec2(.42,.06),position.xy+.5):mix(vec2(-a0.x*.5-.62,-a0.y*.5-k),vec2(a0.x*.5+.62,a0.y*.5+.45),position.xy+.5);}vec3 transformed=vec3(vP,-.022);evEksen(modelMatrix*instanceMatrix,(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz);if(length(vR)>150.)transformed=vec3(0.);');
 s.fragmentShader=deg(deg(deg(s.fragmentShader,'#include <common>','#include <common>\n'+EVG+`varying vec2 vP;
// b: kutunun yari eni, alt, ust; H cikinti. Gunese giden isin kutudan geciyor mu
float kutG(vec2 p,vec3 b,float H){if(vG.z<.04)return 0.;vec2 k=vG.xy/vG.z;k=vec2(k.x<0.?min(k.x,-.02):max(k.x,.02),k.y);vec2 x=(vec2(-b.x,b.x)-p.x)/k.x,y=(b.yz-p.y)/k.y;float lo=max(max(min(x.x,x.y),min(y.x,y.y)),0.),hi=min(min(max(x.x,x.y),max(y.x,y.y)),H);return smoothstep(0.,.014,hi-lo);}
vec3 leke(){if(v3.w>85.)return vec3(1.);if(v2.w>3.5){float y=-vP.y,s=v1.w;vec3 q=gu(vec2(vP.x*1.1+s*9.,vP.y*.05),1.4);float z=smoothstep(.10+.10*smoothstep(0.,1.6,y),.01,abs(vP.x+.10*(q.r-.5)))*exp(-y*.62)*smoothstep(-.02,.12,y)*(.45+.9*q.g);return mix(vec3(1.),vec3(.40,.39,.33),clamp(z,0.,.88)*smoothstep(2.9,2.2,y)*smoothstep(150.,70.,length(vR)));}float a=v0.x*.5,b=v0.y*.5,s=v1.w,t=v2.w,g=0.,pay=v3.x+v3.z,ex=0.,ey=-b;vec2 p=vP;
 if(t<.5){if(pay>.01){g=max(kutG(p,vec3(a+.215,-b-.115,-b),.115),kutG(p,vec3(a+.17,-b-.1,b+.20),.056));ex=a+.17;ey=-b-.115;}else ex=a;}
 else if(t<1.5){g=kutG(p,vec3(a+.07,-b-.055,-b),.085);ex=a+.03;ey=-b-.055;}
 else if(pay>.01)g=kutG(p,vec3(a+.17,-b-.6,b+.20),.056);else g=kutG(p,vec3(a+.10,b+.015,b+.085),.08);
 vec3 n=vec3(0.,0.,1.),A=isi(n,0.,1.),M=mix(vec3(1.),A/isi(n,1.,1.),g*.93);
 float y=ey-p.y;if(t<1.5&&y>0.){vec3 q=gu(vec2(p.x+s*9.,p.y*.035),1.5),r=gu(p+s,.5);float e=abs(abs(p.x)-ex),z=smoothstep(.50,.80,q.g*.75+q.r*.35)*exp(-y*2.1)*smoothstep(ex+.05,ex-.06,abs(p.x))*.55+.62*exp(-e*e*900.*(1.-.45*q.g))*exp(-y*1.7)*(.45+.9*r.r);M*=mix(vec3(1.),t<.5?vec3(.62,.56,.50):vec3(.50,.47,.43),clamp(z,0.,1.)*smoothstep(1.02,.55,y));}
 return mix(vec3(1.),M,smoothstep(150.,70.,length(vR)));}
`),son,'eA=max(sqrt(length(dFdx(vP))*length(dFdy(vP))),.0004);'+GOLGE+'vec3 outgoingLight=leke();'),'#include <fog_fragment>','')};m.customProgramCacheKey=()=>'evlek1';return m};
export const lekeler=(sc,L)=>{const {e,Q}=orn(new T.PlaneGeometry(1,1),lekM(),L.length);L.forEach((v,k)=>yaz(e,k,v,Q));e.castShadow=false;e.renderOrder=5.2;sc.add(e);return e};

// ---------------- acilan kapilarin kanadi: kutu geometrisinin on ve arka yuzune ayni kapi islenir. tur 2 tahta 3 teneke; iki: 0 tutamak sagda, 1 cift kanat, 100/200 tutamak solda/sagda
export const kanatK=(tur,renk,w,h,tohum,iki=0,mx=w/2,my=h/2+.02)=>{const m=new T.MeshLambertMaterial({color:'#fff'}),c=new T.Color(renk),f=v=>v.toFixed(5);m.onBeforeCompile=s=>{Object.assign(s.uniforms,U,{kB:{value:new T.Vector4(c.r,c.g,c.b,tohum)},kO:{value:new T.Vector4(w,h,mx,my)},kT:{value:new T.Vector2(tur,iki)}});
 s.vertexShader=deg(deg(s.vertexShader,'#include <common>','#include <common>\nuniform vec4 kB,kO;uniform vec2 kT;varying vec2 vP;varying float vKe;'+EVV.replace('attribute vec4 a0,a1,a2,a3;','')),'#include <begin_vertex>','vec3 transformed=position;{float y=normal.z<-.5?-1.:1.,m=kT.x<2.5?.050:.038;vP=vec2((position.x-kO.z)*y,position.y-kO.w);vKe=abs(normal.z)<.5?1.:0.;v0=vec4(kO.x+2.*m,kO.y,0.,0.);v1=kB;v2=vec4(.3,.25,.2,kT.x);v3=vec4(0.,0.,0.,kT.y>50.?(y>0.?kT.y:300.-kT.y):kT.y>.5?300.:y>0.?200.:100.);mat4 M=modelMatrix;M[0]*=y;M[2]*=y;evEksen(M,(modelMatrix*vec4(position,1.)).xyz);}');
 s.fragmentShader=deg(deg(s.fragmentShader,'#include <common>','#include <common>\nvarying float vKe;'+ACG),son,'eA=max(sqrt(length(dFdx(vP))*length(dFdy(vP))),.0004);if(vKe>.5)eA=.002;'+GOLGE+`vec3 outgoingLight;if(vKe>.5){vec3 n=vec3(0.,0.,1.);float k;vec3 t=v2.w<2.5?boya(tah(vec2(.5,vP.y),3.,n,.3),v1.rgb,vP,.42,2.,k):v1.rgb*.7;outgoingLight=t*(reflectedLight.directDiffuse+reflectedLight.indirectDiffuse);}else{Yuz y;if(v2.w<2.5)y=kanatT(vP,.050);else y=kanatM(vP,.038);outgoingLight=isikla(y,normalize(vR));}`)};m.customProgramCacheKey=()=>'evkanat1';return m};
// ---------------- listelerden pencere ve kapilar. Kayit: [x,y,z,donme,en,boy,bilgi]; bilgi: {bt 0 tas 1 beton 2 badana, c duvar rengi, id ev, renk, tip 0 tahta 1 teneke, duz, ic, perde}
const RT_=[[.050,.170,.310],[.045,.140,.270],[.062,.300,.310],[.060,.185,.095],[.100,.215,.120],[.165,.082,.040],[.120,.062,.034],[.215,.140,.080],[.180,.120,.075],[.520,.470,.370],[.180,.240,.260]],RA_=[0,0,1,2,2,3,4,5,5,6,6,7,7,8,8,9,10],
 RM_=[[.040,.130,.290],[.060,.200,.330],[.045,.170,.085],[.090,.215,.130],[.190,.030,.024],[.110,.050,.028],[.105,.060,.036],[.300,.310,.300],[.460,.420,.330],[.070,.230,.240]],RP_=[[.64,.62,.57],[.64,.62,.57],[.60,.585,.55],[.17,.080,.040],[.105,.060,.036],[.095,.20,.30],[.30,.31,.30]];
// yanabilen pencereler: onunde sicak isik durur (zaman.js)
export const CAMLAR=[];
export const evYuzleri=(sc,lodlar,{pcs,kem,kap,PB})=>{const L=[],ko=(v,k)=>hs(Math.round(v[0]*8),Math.round(v[2]*8),Math.round(v[1]*3)+k*17),sec=(A,q)=>A[Math.min(A.length-1,Math.floor(q*A.length))],
  ekle=(v,d,r,tur,pay,bicim,renk,o,kp=0)=>{const b=v[6]||{},c=b.c||[1.17,1.18,1.26],q=ko(v,1),t=b.bt===1?[.594*c[0],.555*c[1],.474*c[2]].map(x=>Math.min(.86,x)):b.bt===2?c.map(x=>Math.min(.86,x*.95)):[.80,.655,.465].map((x,i)=>x*(.90+.20*q)*Math.sqrt(c[i]/[1.17,1.18,1.26][i]));L.push([v[0],v[1],v[2],v[3],new Float32Array([v[4],v[5],d,r,...renk,ko(v,2),...t,tur,...pay,bicim]),kp])};
 const evR=(v,A,k)=>{const b=v[6]||{};return sec(A,b.id===undefined?hs(Math.floor(v[0]/11),Math.floor(v[2]/11),k):hs(b.id,k,3))},P=[SW,.115,.20],YOK=[0,0,0];
 const tasP=(v,arc)=>{const b=v[6]||{},a=ko(v,3),e=ko(v,4),w=v[4],h=v[5];if(b.ic){ekle(v,.10,0,1,YOK,90,[.50,.36,.22]);return}
  const bt=b.bt===1,r=!arc?0:a<.62?Math.min(w/2,h*.40):Math.min(w*.27,h*.3),dem=b.bt===2?0:a<.60?1:a<.76?3:0,kp=!arc&&w<1.05&&b.bt!==2&&!b.perde?(e<.10?1:e<.17?2:0):0,pe=b.bt===2?0:b.perde||(kp?1+Math.floor(ko(v,5)*3):(q=>q<.30?1:q<.48?2:q<.64?3:q<.76?4:q<.88?0:6)(ko(v,5)));ekle(v,w>2?.55:.17+.09*a,r,0,bt?YOK:P,dem+10*pe,b.renkP||evR(v,RA_.map(i=>RT_[i]),1),0,kp)};
 for(const v of pcs)tasP(v,0);for(const v of kem)tasP(v,1);
 for(const v of PB){const a=ko(v,3),b=ko(v,5);ekle(v,.075+.05*a,0,1,YOK,(a<.30?0:a<.55?1:a<.72?2:a<.86?4:3)+10*(b<.40?1:b<.62?2:b<.74?3:b<.86?4:0),evR(v,RP_,2))}
 for(const v of kap){const b=v[6]||{},a=ko(v,3),w=v[4],h=v[5],bt=b.bt===1,tip=b.tip===undefined?(bt||b.bt!==2&&a>.90?1:0):b.tip,duz=b.duz||bt||b.tip===undefined&&b.bt!==2&&a>.66&&a<.80,r=duz?0:b.bt===2||a<.42?Math.min(w/2,h*.36):w*(.26+.10*a);
  ekle(v,bt?.07+.05*a:.15+.05*a,r,tip?3:2,bt?YOK:P,0,b.renk||(tip?evR(v,RM_,4):evR(v,RA_.map(i=>RT_[i]),1)))}
 for(const [x,y,z,a,A] of L)if(A[11]<1.5&&A[15]<85&&A[0]<2.2){const q=A[7]*7.13;CAMLAR.push({x:x+Math.sin(a)*.9,y:y+.1,z:z+Math.cos(a)*.9,q:q-Math.floor(q)})}
 yuzler(sc,L);lekeler(sc,L);yakinK(sc,lodlar,L);return L};

// ---------------- duvar eskimesi: dipte nem ve toz, ustte gunes solgunlugu, duvar basindan akinti, kosede duzgun yontulmus taslar.
// yas: bas ve son koseye uzaklik (99: kose tasi yok), duvar basina uzaklik (99: yok), tur+tohum (0 diger, 1 tas ev, 2 beton ev). yer: zeminden yukseklik
const DUV=`varying vec4 vYs;varying float vYr;varying vec3 vWd,vNd;uniform sampler2D tNo,tSv;float eKo=0.;vec2 eKn=vec2(0.);
float eh(float x){return fract(sin(x*127.1+3.7)*43758.5453);}
`,DUVR=`#include <color_fragment>
if(abs(vNd.y)<.5){vec2 q=vec2(vWd.x*vNd.z-vWd.z*vNd.x,vWd.y);float h=vYr,t=vYs.z,k=floor(vYs.w+.001),s=fract(vYs.w)*7.,ev=step(.5,k),us=step(t,60.),px=max(length(fwidth(q)),1e-4);
 vec3 a=texture2D(tNo,q*.105+s).rgb,b=texture2D(tNo,vec2(q.x*.80,q.y*.028)+s*1.7).rgb,c=texture2D(tNo,q*.46+s).rgb,C=diffuseColor.rgb;float ak=b.g*.70+b.r*.45-.03;
#ifdef EV_SIVA
 if(ev>.5){float f=a.r*.50+c.r*.32+c.b*.18,lm=.350+.16*smoothstep(1.25,.0,h+(a.g-.5)*.5)+.05*smoothstep(.5,.0,t)+(eh(s)-.5)*.08,p=smoothstep(.012+px*.1,-.004,f-lm); // boya dokulur, alttan cimento cikar
  C=mix(C,texture2D(tSv,q*.37+.3).rgb*vec3(.72,.70,.66)*(.80+.4*c.r),p*.88);C*=1.-.30*smoothstep(.016,.003,abs(f-lm-.006))*min(1.,.02/px);}
 C*=mix(vec3(1.),vec3(.50,.485,.45),.80*smoothstep(.50,.80,ak)*exp(-t*.65)*us);
 C*=mix(vec3(1.),vec3(.74,.72,.68),.7*smoothstep(.30,.02,t+(c.r-.5)*.4)*us);C*=.88+.24*a.r;
#else
 C=mix(C,dot(C,vec3(.3,.55,.15))*vec3(1.24,1.12,.95),.42*smoothstep(1.7,.1,t+(a.r-.5)*1.2)*us);
 C*=mix(vec3(1.),vec3(.56,.53,.49),.55*smoothstep(.52,.82,ak)*exp(-t*.8)*us);C*=.86+.28*a.r;
 if(k>.5&&k<1.5&&min(vYs.x,vYs.y)<.75){float y=q.y/.305,i=floor(y),f=fract(y),od=mod(i,2.),w=(eh(i*1.3+s*11.)-.5)*.09,e0=mix(.50,.27,od)+w-vYs.x,e1=mix(.27,.50,od)+w-vYs.y,e=max(e0,e1);
  if(e>0.){float fy=min(f,1.-f)*.305,m=min(e,fy),id=i+s*31.,b2=smoothstep(.026,.006,m)*min(1.,.012/px);vec3 z=texture2D(tSv,(q+vec2(eh(id),eh(id+.5))*5.)*.5).rgb/vec3(.594,.555,.474);
   C=vColor.rgb*vec3(.56,.43,.285)*mix(vec3(1.),z,1.5)*(.84+.30*eh(id+.2))*(.78+.44*c.r);C*=1.-.62*smoothstep(.008+px*.7,.003,m)*min(1.,.018/px);eKo=1.;eKn=fy<e?vec2(0.,f<.5?-b2:b2):vec2(e0>e1?-b2:b2,0.);}}
#endif
 float g=h+(c.r-.5)*.55+(a.r-.5)*.5;C*=mix(vec3(1.),vec3(.60,.545,.46),mix(.40,.80,ev)*smoothstep(1.05,.05,g));
 C=mix(C,vec3(.33,.255,.165)*(.7+.6*c.r),mix(.22,.55,ev)*smoothstep(.34,.0,h+(c.g-.5)*.30));diffuseColor.rgb=C;}`;
export const duvarM=(map,co,siva)=>{const m=new T.MeshLambertMaterial({map,vertexColors:true,side:T.DoubleSide,color:co});if(siva)m.defines={EV_SIVA:1};m.onBeforeCompile=s=>{s.uniforms.tNo=U.tNo;s.uniforms.tSv=U.tSi;
 s.vertexShader=deg(deg(s.vertexShader,'#include <common>','#include <common>\nattribute vec4 yas;attribute float yer;varying vec4 vYs;varying float vYr;varying vec3 vWd,vNd;'),'#include <begin_vertex>','#include <begin_vertex>\nvYs=yas;vYr=yer;vWd=position;vNd=normal;');
 s.fragmentShader=deg(deg(deg(s.fragmentShader,'#include <common>','#include <common>\n'+DUV),'#include <color_fragment>',DUVR),'#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(eKo>.5){vec3 T_=normalize((viewMatrix*vec4(vNd.z,0.,-vNd.x,0.)).xyz),Y_=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);normal=normalize(mix(normal,nonPerturbedNormal,.80)+(T_*eKn.x+Y_*eKn.y)*.55);}')};m.customProgramCacheKey=()=>'evduv'+(siva?1:0);return m};
// kayit: dort() her duvar dortgeni icin o.y dizisine 4 sayi yazar; eksik kalan (dogrudan eklenen) koseler 99 olur
export const yasTam=o=>{while(o.y.length<o.p.length/3*4)o.y.push(99,99,99,0)};
export const yasEk=(g,o,H)=>{yasTam(o);const n=o.p.length/3,h=new Float32Array(n);for(let i=0;i<n;i++)h[i]=Math.abs(o.n[i*3+1])<.5?o.p[i*3+1]-H(o.p[i*3]+o.n[i*3]*.35,o.p[i*3+2]+o.n[i*3+2]*.35):9;g.setAttribute('yas',new T.Float32BufferAttribute(o.y,4));g.setAttribute('yer',new T.BufferAttribute(h,1))};

// ---------------- ev cevresindeki kucuk esyalar. Hepsi ayni malzeme (detM); her tur tek cizim, yalniz yakinda
const S0=[0,0,0,0],S4=[S0,S0,S0,S0];
// silindir/koni p->q; kap: q ucundaki kapagin bilgisi
const sil=(g,p,q,r0,r1,n,B,kap)=>{const P=new T.Vector3(...p),Q=new T.Vector3(...q),D=Q.clone().sub(P),L=D.length(),O=new T.Vector3();D.normalize();const X=(Math.abs(D.y)<.9?new T.Vector3(0,1,0):new T.Vector3(1,0,0)).cross(D).normalize(),Y=D.clone().cross(X),k=(i,C,r)=>{const a=i/n*TAU,c=Math.cos(a),s=Math.sin(a);return [C.x+(X.x*c+Y.x*s)*r,C.y+(X.y*c+Y.y*s)*r,C.z+(X.z*c+Y.z*s)*r]},N=i=>k(i,O,1),u=TAU*Math.max(r0,r1)/n;
 for(let i=0;i<n;i++)g.dq([k(i,P,r0),k(i+1,P,r0),k(i+1,Q,r1),k(i,Q,r1)],[N(i),N(i+1),N(i+1),N(i)],[[i*u,0],[(i+1)*u,0],[(i+1)*u,L],[i*u,L]],S4,B);
 if(kap)for(let i=0;i+1<n;i+=2){const w=j=>[Math.cos(j/n*TAU),Math.sin(j/n*TAU)];g.dq([[Q.x,Q.y,Q.z],k(i,Q,r1),k(i+1,Q,r1),k(i+2,Q,r1)],[D.x,D.y,D.z],[[0,0],w(i),w(i+1),w(i+2)],S4,kap)}};
// torna: [yaricap,yukseklik] cizgisi
const torna=(g,R,n,x,y,z,B)=>{const M=R.map((_,j)=>{const a=R[Math.max(0,j-1)],b=R[Math.min(R.length-1,j+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return [(b[1]-a[1])/l,-(b[0]-a[0])/l]});for(let j=0;j<R.length-1;j++)for(let i=0;i<n;i++){const K=[[i+1,j],[i,j],[i,j+1],[i+1,j+1]];g.dq(K.map(([a,b])=>[x+Math.cos(a/n*TAU)*R[b][0],y+R[b][1],z+Math.sin(a/n*TAU)*R[b][0]]),K.map(([a,b])=>[Math.cos(a/n*TAU)*M[b][0],M[b][1],Math.sin(a/n*TAU)*M[b][0]]),K.map(([a,b])=>[a/n*1.1,R[b][1]]),S4,B)}};
const kutu6=(g,x0,x1,y0,y1,z0,z1,B)=>{const F=[[[x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],[0,0,1]],[[x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],[0,0,-1]],[[x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[1,0,0]],[[x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],[-1,0,0]],[[x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],[0,1,0]],[[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],[0,-1,0]]];for(const f of F)g.dq(f.slice(0,4),f[4],f.slice(0,4).map(p=>f[4][0]?[p[2],p[1]]:f[4][1]?[p[0],p[2]]:[p[0],p[1]]),S4,B)};
// iki yuzlu ince yuzey: f(u,v) -> nokta; sal: ruzgar agirligi
const kumas=(g,f,nx,ny,B,sal=v=>v)=>{const e=.01,N=(u,v)=>{const p=f(u,v),a=f(u+e,v),b=f(u,v+e);return new T.Vector3(a[0]-p[0],a[1]-p[1],a[2]-p[2]).cross(new T.Vector3(b[0]-p[0],b[1]-p[1],b[2]-p[2])).normalize().toArray()};for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const K=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>[a/nx,b/ny]),P=K.map(k=>f(...k)),M=K.map(k=>N(...k)),U_=P.map(p=>[p[0],p[1]]),A=K.map(k=>[sal(k[1]),0,0,0]),r=a=>[a[1],a[0],a[3],a[2]];g.dq(P,M,U_,A,B);g.dq(r(P),r(M).map(n=>n.map(v=>-v)),r(U_),r(A),B)}};
const ESG={
 // istiflenmis odun: kesik uclar disari bakar
 odun(){const g=GK(),h=(i,j,k)=>hs(i,j,k+400);kutu6(g,-.70,.70,-.35,.62,.02,.30,[5,3,.35,0]);let y=-.32;for(let j=0;j<10;j++){const n=13-(j>8?3:j>7?1:0);for(let i=0;i<n;i++){const r=.040+.022*h(i,j,1),x=-.70+(i+.5+(j%2)*.45+(h(i,j,2)-.5)*.3)*.108,z=.33+.09*h(i,j,3),Y=y+(h(i,j,4)-.5)*.025,ex=(h(i,j,5)-.5)*.03;sil(g,[x+ex,Y+(h(i,j,6)-.5)*.02,j>7?0:.20],[x,Y,z],r,r*(.9+.15*h(i,j,7)),h(i,j,8)<.35?4:6,[5,i+j*17,.72,0],[5,i+j*17,1,1])}y+=.098}return g.bit()},
 // comlekler
 kup(){const g=GK(),K=(x,z,s,B,n=16)=>{torna(g,[[.10,0],[.155,.07],[.205,.20],[.212,.32],[.175,.45],[.105,.55],[.088,.60],[.112,.64],[.118,.66],[.098,.665],[.080,.60],[.075,.50]].map(([r,y])=>[r*s,y*s]),n,x,-.03,z,B)};K(-.02,.27,1,[4,1,1,0]);K(.40,.22,.62,[4,5,1,0],13);torna(g,[[.075,0],[.115,.05],[.128,.12],[.112,.17],[.122,.19],[.105,.185],[.09,.12]],12,.24,-.02,.50,[4,9,1,0]);return g.bit()},
 // teneke saksida cicek
 saksi(){const g=GK();for(const [x,z,h,t,d] of [[-.17,.17,.33,1,.1],[.15,.19,.24,2,-.25],[.46,.16,.30,3,.05]]){const c=Math.cos(d),s=Math.sin(d),n0=g.say();kutu6(g,-.112,.112,-.04,h,-.112,.112,[7,t,1,0]);kutu6(g,-.104,.104,h-.03,h-.025,-.104,.104,[3,0,.4,.22]);g.don(n0,([a,b,e])=>[x+a*c+e*s,b,z-a*s+e*c],([a,b,e])=>[a*c+e*s,b,-a*s+e*c]);
  const m=t===2?54:40;for(let i=0;i<m;i++){const q=(k)=>hs(i,t,k+500),a=q(1)*TAU,u=Math.sqrt(q(2)),yy=h+.02+q(3)*(t===3?.42:.26),r=u*(.15+.05*q(4)),X=x+Math.cos(a)*r,Z=z+Math.sin(a)*r,w=.030+.028*q(5),b=q(6)*TAU,cc=Math.cos(b),ss=Math.sin(b),eg=.3+.6*q(7),cic=t!==2&&i%6===0,W=cic?w*.8:w,P=[[-W,-W*.2],[0,-W],[W,W*.1],[0,W*1.3]].map(([p,o])=>[X+cc*p+ss*o*eg,yy+(cic?.05:0)+o*(1-eg*.5),Z-ss*p+cc*o*eg]),N=new T.Vector3(Math.cos(a)*u+ss*.3,.75,Math.sin(a)*u+cc*.3).normalize().toArray(),B=[8,cic?901+i:i,.55+.45*u,.65+.5*q(8)];g.dq(P,N,[[0,0],[1,0],[1,1],[0,1]],S4,B);g.dq([P[1],P[0],P[3],P[2]],N,[[0,0],[1,0],[1,1],[0,1]],S4,B)}}return g.bit()},
 // damda camasir ipi
 camasir(){const g=GK(),X=2.15,H_=1.92,ip=x=>H_-.05-.17*(1-(x/X)**2);for(const s of [-1,1]){sil(g,[s*(X+.04),-.05,0],[s*X,H_,0],.021,.021,6,[2,1,1,0],[2,1,1,0]);torna(g,[[.13,-.05],[.13,.26],[.12,.265],[.02,.262]],10,s*(X+.03),0,0,[7,s,1,0])}for(let i=0;i<12;i++){const a=-X+2*X*i/12,b=-X+2*X*(i+1)/12;sil(g,[a,ip(a),0],[b,ip(b),0],.004,.004,3,[3,0,1,1])}
  const as=(x,w,h,B,o={})=>kumas(g,(u,v)=>{const X_=x+(u-.5)*w*(1+(o.ac||0)*v),k=Math.sin(u*(o.kiv||9)+x*7)*.022*(.4+v)+Math.sin(u*21+x)*.006;return [X_,ip(x+(u-.5)*w)+.006-v*h-(o.et?o.et*Math.sin(u*Math.PI)*v:0),k+(o.z||0)]},o.nx||6,o.ny||4,B,v=>v*(o.sal??1));
  as(-1.62,.74,.86,[6,11,1,2],{nx:7});as(-.98,.34,.50,[6,3,1,1]);as(-.44,.46,.62,[6,7,1,0],{ac:.08});for(const s of [-1,1])kumas(g,(u,v)=>[-.44+s*(.22+u*.17),ip(-.44)-.03-u*.10-v*.17,.01*Math.sin(u*6)],2,2,[6,7,1,0],v=>.2);for(const s of [-1,1])as(.17+s*.105,.20,.80,[6,19,1,0],{nx:3,kiv:12,ac:.25});as(.76,.36,.44,[6,23,1,0],{ac:.10});as(1.42,.72,.70,[6,31,1,2],{nx:7});return g.bit()},
 // dam kosesinde filiz demirleri: betonu yarim kalmis kolon
 filiz(){const g=GK();kutu6(g,-.13,.13,-.10,.34,-.13,.13,[10,1,1,0]);for(const [x,z,k] of [[-1,-1,0],[1,-1,1],[1,1,2],[-1,1,3]]){const h=.52+.26*hs(k,3,9),e=(hs(k,4,9)-.5)*.16,f=(hs(k,5,9)-.5)*.16;sil(g,[x*.085,.30,z*.085],[x*.085+e*.3,.30+h*.6,z*.085+f*.3],.0085,.0085,5,[2,k,1,0]);sil(g,[x*.085+e*.3,.30+h*.6,z*.085+f*.3],[x*.085+e,.30+h,z*.085+f],.0085,.008,5,[2,k,1,0],[2,k,1,0])}return g.bit()},
 // tas oluk (corten) ve teneke oluk
 oluk(){const g=GK(),n=g.say();kutu6(g,-.115,.115,-.17,-.085,-.10,.50,[0,61,1,1]);for(const s of [-1,1])kutu6(g,s<0?-.115:.058,s<0?-.058:.115,-.085,0,-.10,.50,[0,62+s,1,1.03]);g.don(n,([x,y,z])=>[x*(1-.12*z),y-.14*z,z],v=>v);return g.bit()},
 teneke(){const g=GK(),n=9,r=.052,k=(i,z,q)=>{const a=Math.PI*(1+i/n);return [Math.cos(a)*q,Math.sin(a)*q-.10*z,z]};for(let i=0;i<n;i++){const M=[i,i+1,i+1,i].map(j=>{const a=Math.PI*(1+j/n);return [Math.cos(a),Math.sin(a),0]}),UV=[[i*.02,.6],[(i+1)*.02,.6],[(i+1)*.02,0],[i*.02,0]];g.dq([k(i,.62,r),k(i+1,.62,r),k(i+1,-.05,r),k(i,-.05,r)].reverse(),M,UV,S4,[11,1,1,0]);g.dq([k(i,.62,r-.003),k(i+1,.62,r-.003),k(i+1,-.05,r-.003),k(i,-.05,r-.003)],M.map(v=>v.map(q=>-q)),UV,S4,[11,1,.6,0])}return g.bit()},
 // log: toprak dami sikistiran tas silindir
 log(){const g=GK(),r=.165;sil(g,[-.37,r,0],[.37,r,0],r,r*.985,18,[0,71,1,1.02],[0,72,.95,1]);sil(g,[.36,r,0],[-.37,r,0],r,r,18,[0,71,1,1.02],[0,73,.95,1]);for(const s of [-1,1]){sil(g,[s*.36,r,0],[s*.45,r,0],.016,.016,6,[2,1,1,0],[2,1,1,0]);sil(g,[s*.42,r,-.03],[s*.30,.10,.92],.022,.019,6,[5,4+s,1,2]);}sil(g,[-.36,.115,.90],[.36,.10,.90],.021,.019,6,[5,8,1,2],[5,8,1,1]);return g.bit()},
 // duvara dayali merdiven: a0.x*.5 dibin duvara uzakligi, a0.y boyu
 merdiven(){const g=GK();for(const s of [-1,1]){const x=s*.21,w=.024,A=[[0,0,1,0],[0,0,1,0],[0,1,0,0],[0,1,0,0]],B=[5,s+3,1,2],q=(a,b,N)=>g.dq([[x*1.08+a[0]*w,0,.05+a[1]*w],[x*1.08+b[0]*w,0,.05+b[1]*w],[x*.88+b[0]*w,.12,.05+b[1]*w],[x*.88+a[0]*w,.12,.05+a[1]*w]],N,[[0,0],[.9,0],[.9,3],[0,3]],A,B);q([-1,1],[1,1],[0,.2,1]);q([1,1],[1,-1],[1,0,0]);q([1,-1],[-1,-1],[0,0,-1]);q([-1,-1],[-1,1],[-1,0,0])}
  for(let i=0;i<10;i++){const f=(i+.6)/10.4,A=[0,f,1-f,0],w=.205-.03*f,e=(hs(i,2,8)-.5)*.02,c=.017,N=[[0,0,1],[0,1,0],[0,0,-1],[0,-1,0]],K=[[-1,1],[1,1],[1,-1],[-1,-1]];for(let k=0;k<4;k++){const a=K[k],b=K[(k+1)%4],V=k===0?[[-1,1],[-1,1]]:0;const P=k===0?[[-w,-c,c],[w,-c,c],[w,c,c],[-w,c,c]]:k===1?[[-w,c,c],[w,c,c],[w,c,-c],[-w,c,-c]]:k===2?[[w,-c,-c],[-w,-c,-c],[-w,c,-c],[w,c,-c]]:[[-w,-c,-c],[w,-c,-c],[w,-c,c],[-w,-c,c]];g.dq(P.map(p=>[p[0],p[1]+(p[0]<0?e:-e),p[2]+.055]),N[k],[[.1,0],[.1,.42],[.8,.42],[.8,0]],[A,A,A,A],[5,i+20,1,2])}}return g.bit()},
 // kapi yaninda tas seki
 seki(){const g=GK();g.kut([0,-.66,0,.66],[0,.36,0,.455],[0,.44],[0,81,1,1.05],.016);for(let i=0;i<3;i++)g.kut([0,-.60+i*.40,0,-.20+i*.40-.006],[0,-.45,0,.10],[0,.36+.012*(i%2)],[0,83+i,.9,.92],.012);for(let i=0;i<2;i++)g.kut([0,-.60+i*.62,0,.02+i*.58-.006],[0,.106,0,.358],[0,.365],[0,87+i,.9,.96],.012);return g.bit()},
 // ipte kuruyan biber
 kurut(){const g=GK();for(let s=0;s<4;s++){const x=(s-1.5)*.115,L=.62+.22*hs(s,1,7),n=Math.round(L/.030);sil(g,[x,.02,.03],[x,-L,.035],.003,.003,3,[3,0,1,1]);for(let i=0;i<n;i++){const y=-.03-i*.030,a=i*2.4+s,r=.030+.012*hs(i,s,6),X=x+Math.cos(a)*.010,Z=.045+Math.abs(Math.sin(a))*.018;sil(g,[X,y,Z],[X+Math.cos(a)*r,y-.055-.02*hs(i,s,5),Z+.018],.0125,.004,4,[9,i+s*31,1,0],[9,i+s*31,1,0])}}kutu6(g,-.25,.25,.0,.024,.0,.022,[5,2,1,2]);return g.bit()}};
// harpusta tasi: a0.x boyu, a0.y yuksekligi
const harG=()=>{const g=GK();g.kut([-1,.007,1,-.007],[0,0,1,0],[-.345,.035],[0,91,1,1],.022);const n=g.say();g.kut([1,-.007,-1,.007],[0,0,1,0],[-.035,.345],[0,92,1,1],.022);g.don(n,([x,y,z])=>[-x,y,-z],([x,y,z])=>[-x,y,-z],a=>[-a[0],a[1],a[2],a[3]]);return g.bit()};
