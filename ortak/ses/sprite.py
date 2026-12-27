# v/ses1.mp3: hayvan kayitlari (archive.org, SSE Library ANIMALS, CC0) ve uretilen ayak, gece, ocak sesleri tek dosyada
import numpy as np,json,subprocess
from olay import oku
S=32000; R=np.random.default_rng(3); T=[]; Y={}; an=.10
def ff(x,H): L=2**int(np.ceil(np.log2(len(x)+2048))); return np.fft.irfft(np.fft.rfft(x,L)*H(np.fft.rfftfreq(L,1/S)),L)[:len(x)]
bp=lambda c,w:(lambda f:np.exp(-((f-c)/w)**2))
def koy(ad,x,tepe,gi=.006,ci=.05,rms=None):
    global an
    x=x-x.mean(); a=int(gi*S); b=int(ci*S); x=x.copy(); x[:a]*=np.linspace(0,1,a); x[-b:]*=np.linspace(1,0,b)**1.5
    x*=tepe/np.sort(abs(x))[int(len(x)*.9995)]; x=np.tanh(x*1.0) if tepe>.7 else x
    Y.setdefault(ad,[]).append([round(an,3),round(len(x)/S,3)]); T.append((int(an*S),x)); an+=len(x)/S+.12
K={f:oku(f+'.mp3',S) for f in ('esek','esek2','havla','kopek','keci2','keci3','koyun','koyun2','kurt')}
def kes(ad,f,t,s,tepe,taban=0,gi=.012,ci=.06):
    x=K[f][int((t-.02)*S):int((t+s+.06)*S)]
    if taban: x=ff(x,lambda q:q**2/(q**2+taban**2))
    koy(ad,x,tepe,gi,ci)
kes('esek','esek',.09,2.72,.62); kes('esek','esek2',8.36,1.62,.55); kes('esek','esek2',18.55,1.66,.5)
kes('anir','esek',.09,6.5,.62,ci=.5)
for t,s in ((8.17,.24),(10.22,.25),(2.09,.28),(54.62,.24),(59.58,.32),(23.5,.22)): kes('hav','kopek',t,s+.04,.66)
for t,s in ((26.83,.96),(22.45,.65),(35.26,.6)): kes('hir','havla',t,s,.5)
for f,t,s in (('koyun',19.44,.84),('koyun',33.93,.78),('koyun2',7.45,.5),('koyun',51.38,.76)): kes('koyun',f,t,s,.5,320,.03,.12)
for f,t,s in (('keci3',.78,.76),('keci3',15.76,.6),('keci3',24.64,.84),('keci2',10.91,.76)): kes('keci',f,t,s,.5,250,.02,.1)
kes('kurt','kurt',1.25,5.2,.5,ci=1.2); kes('kurt','kurt',7.22,4.9,.5,ci=1.0)
# --- ayak sesleri: topuk, sonra taban; ustune yuzeyin kendi tanesi
def tane(n,yog,c,w,env,sert=1):
    x=np.zeros(n); m=R.poisson(yog*n/S); i=(R.random(m)**1.0*n).astype(int); x[i]=R.normal(0,1,m)*R.pareto(2.6,m).clip(0,4); x=ff(x,bp(c,w)); return x*env
def adim(tur):
    n=int(.30*S); t=np.arange(n)/S; d=R.uniform(.055,.085); y=np.zeros(n); g=R.normal(size=n)
    zr=lambda t0,at,dc:np.where(t>t0,(1-np.exp(-(t-t0).clip(0)/at))*np.exp(-(t-t0).clip(0)/dc),0)
    dalga=lambda f0,t0,dc,a:a*np.sin(2*np.pi*f0*(t-t0).clip(0)*(1+.6*np.exp(-(t-t0).clip(0)*70)))*zr(t0,.002,dc)
    if tur=='toprak':
        y+=dalga(R.uniform(82,105),.004,.030,.8)+dalga(R.uniform(70,92),d,.028,.42); y+=ff(g,bp(320,300))*.9*zr(.003,.003,.026)/1.; y+=ff(g,bp(420,380))*.5*zr(d,.006,.035); y+=tane(n,2600,2500,1700,.9*zr(.004,.006,.045)+.8*zr(d,.012,.05))
    elif tur=='tas':
        y+=dalga(R.uniform(150,190),.004,.014,.45)+dalga(R.uniform(130,165),d*.9,.014,.25); y+=ff(g,bp(1500,900))*1.5*zr(.003,.0012,.010); y+=ff(g,bp(2100,1200))*.8*zr(d*.9,.002,.013); y+=ff(g,bp(3600,1800))*.30*zr(d*.7,.02,.05); y+=tane(n,420,3200,1900,.9*zr(.01,.004,.06))
    elif tur=='ot':
        e=.55*zr(0,.030,.055)+.75*zr(d*.8,.028,.060); y+=ff(g,lambda f:np.exp(-((f-4300)/2600)**2)*.8+np.exp(-((f-1500)/900)**2)*.35)*e*1.1; y+=tane(n,1300,3600,2400,e*1.6); y+=dalga(R.uniform(75,95),.006,.028,.22)
    else: # tahta, evin ici
        for f,a,dc in ((R.uniform(112,128),.8,.045),(R.uniform(228,262),.45,.030),(R.uniform(395,450),.28,.020),(R.uniform(820,930),.12,.011)): y+=dalga(f,.004,dc,a)+dalga(f*.96,d,dc*.8,a*.45)
        y+=ff(g,bp(900,600))*.55*zr(.003,.002,.012)
    return y
for tur in ('toprak','tas','ot'):
    for i in range(5): koy(tur,adim(tur),.5,.002,.05)
# --- cirkir bocegi: 3-4 darbeli civilti; birkac bocek, ayri ton ve hiz. 8 sn, dongulu
n=8*S; t=np.arange(n)/S; c=np.zeros(n)
for f0,per,dar,a,faz in ((4450,8/11,4,1,.0),(4720,8/9,3,.55,.31),(4180,8/13,3,.40,.12),(5050,8/17,2,.22,.05)):
    for k in range(int(round(8/per))):
        if R.random()<.10: continue
        for j in range(dar):
            t0=(k*per+faz+j*.031+R.normal(0,.0015))%8; m=int(.022*S); x=np.arange(m)/S; i=(int(t0*S)+np.arange(m))%n; c[i]+=a*np.sin(2*np.pi*f0*(1-.10*x)*x)*np.sin(np.pi*x/.022)**1.3*(.55+.15*j)*R.uniform(.85,1.05)
koyB=lambda ad,x,tepe:(koy(ad,x,tepe,.0005,.0005)); koyB('circir',c,.42)
# --- ishak kusu (Otus scops): tek, yumusak islik; ~1.25 kHz, sonda hafif iner
for f0 in (1290,1255):
    m=int(.34*S); x=np.arange(m)/S; u=x/.34; f=f0*(1+.030*np.sin(np.pi*u)-.05*u**3); ph=2*np.pi*np.cumsum(f)/S; e=np.clip(u/.18,0,1)**1.4*np.clip((1-u)/.35,0,1)**1.2
    y=(np.sin(ph)+.10*np.sin(2*ph)+.03*np.sin(3*ph))*e; k=int(.9*S); o=np.zeros(m+k); o[:m]=y; r=R.normal(size=k)*np.exp(-np.arange(k)/S*7); r=ff(r,bp(1300,700)); r/=np.sqrt((r**2).sum()); o+= .30*np.convolve(o,r)[:m+k]; koy('ishak',o,.4,.01,.2)
# --- ocak: alcak ugultu ve seyrek citirti. 6 sn, dongulu
n=6*S; g=R.normal(size=n+S); u=ff(g,lambda f:f/(f+40)*np.exp(-(f/230)**1.1)); u=u[S//2:S//2+n]; h=S//4; u[-h:]=u[-h:]*np.linspace(1,0,h)**.5+ff(g,lambda f:f/(f+40)*np.exp(-(f/230)**1.1))[S//2-h:S//2]*np.linspace(0,1,h)**.5; u/=abs(u).max(); u*=.45*(1+.35*np.sin(2*np.pi*np.arange(n)/n*3))
for _ in range(70):
    a=min(1.1,.10*(1+R.pareto(1.5))); m=int(R.uniform(.004,.022)*S); x=R.normal(size=m)*np.exp(-np.arange(m)/m*5); x=ff(x,bp(R.uniform(1400,4200),1500)); x/=abs(x).max(); i=R.integers(0,n-m); u[i:i+m]+=a*x
koyB('ocak',u,.55)
an+=.1; A=np.zeros(int(an*S)); 
for i,x in T: A[i:i+len(x)]+=x
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(S),'-ac','1','-i','-','-c:a','libmp3lame','-b:a','72k','ses1.mp3'],input=A.astype('<f4').tobytes()); json.dump(Y,open('ses1.json','w')); print(json.dumps(Y)); import os; print(an,os.path.getsize('ses1.mp3')//1024,'KB')
