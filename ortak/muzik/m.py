import numpy as np
SR=44100; R=np.random.default_rng(5)
# tel: Karplus-Strong, kesirli gecikme ve yumusatma
def tel(f,s,g=1,par=.35,sus=.9965,yer=.18,acc=.5):
    P=SR/f; N=int(P-par); fr=P-par-N; t=np.convolve([1-par,par],[1-fr,fr])
    n=int(s*SR); y=np.zeros(n+N+3)
    e=R.uniform(-1,1,N); k=max(2,int(3+9*(1-acc))); e=np.convolve(np.tile(e,3),np.ones(k)/k,'same')[N:2*N]
    d=max(1,int(N*yer)); e=e-np.roll(e,d); e/=abs(e).max(); y[2:2+N]=e
    q=sus**(110/f*1.0+.35)
    i=2+N
    while i<len(y):
        m=min(N,len(y)-i); j=np.arange(i,i+m)
        a=y[j-N]*t[0]; a=a+y[j-N-1]*t[1]; b=np.where(j-N-2>=0,y[j-N-2],0)*t[2]
        y[i:i+m]=q*(a+b); i+=m
    y=y[2:2+n]; fo=int(.03*SR); y[-fo:]*=np.linspace(1,0,fo); return y*g
def fft_f(x,H):
    n=len(x); L=2**int(np.ceil(np.log2(n+4096))); return np.fft.irfft(np.fft.rfft(x,L)*H(np.fft.rfftfreq(L,1/SR)),L)[:n]
def govde(x): # dut govde: birkac genis tepe, ustte yumusak dusus
    def H(f):
        h=.35+0*f
        for c,w,a in [(210,70,.9),(430,130,.8),(820,260,.6),(1700,600,.55),(3200,900,.35)]: h=h+a*np.exp(-((f-c)/w)**2)
        return h/(1+(f/5200)**4)*(f/(f+70))
    return fft_f(x,H)
def yanki(x,s=1.8,mix=.22):
    n=int(s*SR); t=np.arange(n)/SR; out=[]
    for c in range(2):
        r=R.normal(size=n)*np.exp(-t*5.2/s); r=fft_f(r,lambda f:1/(1+(f/3300)**2)*(f/(f+180))); r[:int(.018*SR)]=0; r/=np.sqrt((r**2).sum())
        L=2**int(np.ceil(np.log2(len(x)+n))); w=np.fft.irfft(np.fft.rfft(x,L)*np.fft.rfft(r,L),L)[:len(x)]; out.append(x+mix*2.0*w)
    return np.array(out)
KOK=146.83 # re
C={0:0,1:155,2:300,3:500,4:700,5:870,6:1000,7:1200,8:1355,9:1500,10:1700,-1:-200,-2:-330,-3:-500}
fr=lambda d:KOK*2*2**(C[d]/1200)
def koy(T,x,t): 
    i=int(t*SR); m=min(len(x),len(T)-i)
    if m>0: T[i:i+m]+=x[:m]
def nota(T,d,t,s,g=.5,sus=1):  # cift tel, hafif ayrik
    f=fr(d); L=min(4.5,s+1.1)*sus
    for k,c in ((1,0),(.8,4)): koy(T,tel(f*2**(c/1200),L,g*k,acc=.35+.5*g),t+(0 if c==0 else .006))
def dem(T,t,g=.2,s=4): koy(T,tel(KOK,s,g,acc=.3),t); koy(T,tel(KOK*1.498,s*.9,g*.55,acc=.3),t+.014)
def yaz(T,ez,b,t0,ins=.012):
    t=t0
    for d,u,*z in ez:
        g=.42+.10*R.uniform(-1,1); s=u*b
        if d is not None:
            z=z[0] if z else ''
            if z=='c': nota(T,d+1,t-.0,.05,g*.7,.2); nota(T,d,t+.075,s,g)            # carpma
            elif z=='t':                                                                # titretme (tremolo)
                n=max(3,int(s/.115)); 
                for i in range(n): nota(T,d,t+i*s/n+R.uniform(-1,1)*.006,.22,g*(.45+.35*np.sin(np.pi*(i+.5)/n)),.5)
            else: nota(T,d,t+R.uniform(-1,1)*ins,s,g)
        t+=s
    return t
def daf(g=1,tip='d'):
    n=int(.7*SR); t=np.arange(n)/SR
    if tip=='d': x=np.sin(2*np.pi*(78*t+ -14*np.exp(-t*30)/30*2))*np.exp(-t*8)+.35*np.sin(2*np.pi*141*t)*np.exp(-t*14)
    else: x=.35*np.sin(2*np.pi*230*t)*np.exp(-t*26)
    z=fft_f(R.normal(size=n),lambda f:np.exp(-((f-7200)/1800)**2)); h=fft_f(R.normal(size=n),lambda f:np.exp(-((f-900)/700)**2))
    return g*(x+.10*z*np.exp(-t*(13 if tip=='d' else 20))+.35*h*np.exp(-t*70))
def ruzgar(n,g):
    x=fft_f(R.normal(size=n),lambda f:np.exp(-((f-320)/230)**2)); t=np.arange(n)/SR
    return g*x*(.55+.45*np.sin(2*np.pi*t/9.1)*np.sin(2*np.pi*t/5.3+1))
def bit(T,ad,son=3,giris=0):
    a=yanki(govde(T)); return a
def kaydet(a,ad,son=3.5,gi=.05):
    n=a.shape[1]; w=np.ones(n); k=int(son*SR); w[-k:]=np.cos(np.linspace(0,np.pi/2,k))**2; j=int(gi*SR); w[:j]=np.linspace(0,1,j); a=a*w; a=a/abs(a).max()*.80
    import wave; o=wave.open(ad+'.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(SR); o.writeframes((a.T*32767).astype('<i2').tobytes()); o.close(); print(ad,n/SR,'rms',20*np.log10(np.sqrt((a**2).mean())))
# ---- 1 koy: agir, serbest giris, sonra sallanan 6/8
T=np.zeros(int(52*SR))
for i,t in enumerate([.2,3.6,7.2]): dem(T,t,.22,4.5)
yaz(T,[(4,1.6),(3,.4),(4,.5,'c'),(5,.5),(4,1.6,'t')],.8,.9)
yaz(T,[(3,.5),(4,.4),(3,.4),(2,.5,'c'),(1,.5),(0,1.7)],.8,5.0)
b=.33; t0=9.6
A=[(0,2),(2,1),(3,3,'c'),(4,2),(3,1),(2,3), (3,2),(2,1),(1,2,'c'),(0,1),(1,3),(0,3)]
B=[(4,2),(4,1),(6,2),(5,1),(4,3,'c'),(3,1),(4,1),(5,1), (4,2),(3,1),(2,2,'c'),(3,1),(1,3),(0,3)]
D=[(7,3,'t'),(6,2),(5,1),(6,2,'c'),(4,1),(5,3), (4,1),(3,1),(4,1),(2,2),(3,1),(1,2,'c'),(2,1),(0,3)]
t=t0
for E in (A,A,B,D,A):
    u=sum(e[1] for e in E); 
    for i in range(0,u,3): 
        g=.17 if i%6==0 else .10; koy(T,tel(KOK,1.3,g,acc=.35),t+i*b); koy(T,tel(KOK*1.498,.9,g*.6,acc=.4),t+(i+2)*b)
    t=yaz(T,E,b,t)
print('son',t); T=T[:int((t+4)*SR)] if t+4<52 else T
a=bit(T,'koy'); V=np.zeros(a.shape[1]); s=t0+24*b
while s<t-.1:
    for i,(k,g) in enumerate([('d',.16),(None,0),('t',.10),('d',.10),('t',.07),('t',.09)]):
        if k: koy(V,daf(g,k),s+i*b)
    s+=6*b
a=a/abs(a).max()+yanki(V/ max(1e-9,abs(V).max())*.16,1.2,.15); kaydet(a,'koy')
# ---- 2 kurt gecesi: alcak dem, kalp gibi def, ruzgar, uluma, sonra hizlanir
S=44; T=np.zeros(S*SR); 
for t in np.arange(0,S-4,4.0): dem(T,t+.1,.16,4.2)
yaz(T,[(0,2.2),(1,.6,'c'),(0,2.6)],1,3); yaz(T,[(2,.8),(1,.6),(0,.5),(-1,.6),(0,3)],1,10.5)
b=.21; t=22
for r,E in enumerate([[(0,2),(0,1),(1,1),(0,2),(2,1),(1,1),(0,2)],[(0,2),(0,1),(1,1),(3,2,'c'),(2,1),(1,1),(0,2)],[(4,2,'c'),(3,1),(2,1),(3,2),(2,1),(1,1),(2,2)],[(3,1),(2,1),(1,2),(2,1),(1,1),(0,4)]]*2): t=yaz(T,E,b,t)
nota(T,0,t,3,.5); print('gece son',t); a=bit(T,'g'); a/=abs(a).max(); n=a.shape[1]; V=np.zeros(n)
for s in np.arange(6,21.5,2.0): koy(V,daf(.5,'d'),s); koy(V,daf(.3,'d'),s+.36)
s=22
while s<t-.05:
    for i,(k,g) in enumerate([('d',.9),(None,0),('t',.45),('d',.6),(None,0),('d',.75),('t',.35),('t',.5),('d',.5),('t',.4)]):
        if k: koy(V,daf(g,k),s+i*b)
    s+=10*b
koy(V,daf(1,'d'),t)
def ulu(f,s,g,ge):
    n=int(s*SR); x=np.arange(n)/n; p=f*(.62+.38*np.clip(x/.18,0,1)**.7-.05*np.sin(np.pi*x)-.22*np.clip((x-.72)/.28,0,1)**1.6)*(1+.006*np.sin(2*np.pi*5.1*x*s)); ph=2*np.pi*np.cumsum(p)/SR
    y=np.sin(ph)+.30*np.sin(2*ph)+.10*np.sin(3*ph); e=np.clip(x/.12,0,1)*np.clip((1-x)/.3,0,1); return g*y*e
W=np.zeros(n)
for f,s,g,ge in [(430,3.4,.5,7.6),(505,2.8,.3,9.4),(390,3.6,.42,15.6),(470,3.0,.36,17.0),(560,2.2,.22,17.9)]: koy(W,ulu(f,s,g,0),ge)
W=yanki(W,3.4,.9); a=a*.8+yanki(V*.55,1.3,.2)+W/abs(W).max()*.30+np.array([ruzgar(n,1),ruzgar(n,1)])*.035
kaydet(a[:,:int((t+5)*SR)],'kurt',4,1.5)
