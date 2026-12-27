s=open('b.py').read().split("uz=lambda E")[0]; exec(s)
C[11]=1900;C[12]=2070
A2=[(0,2),(1,1),(2,2,'c'),(3,1),(4,3,'c'),(3,1),(2,1),(3,1),(2,2),(1,1),(0,1),(1,1),(0,1),(-1,1),(0,5)]
E1=[(7,2,'c'),(8,1),(9,3),(8,1),(7,1),(8,1),(7,3),(6,2,'c'),(7,1),(6,1),(5,1),(4,1),(5,2),(4,1),(4,3)]
E2=[(7,1),(7,1),(8,1),(9,2),(8,1),(10,3,'c'),(9,1),(8,1),(7,1),(8,2,'c'),(7,1),(6,2),(5,1),(4,1),(5,1),(6,1),(7,3)]
F=[(4,1),(5,1),(4,1),(3,2),(4,1),(2,1),(3,1),(2,1),(1,3),(2,1),(1,1),(0,1),(1,2),(-1,1),(0,6)]
for k,E in dict(A=A,A2=A2,B=B,D=D,E1=E1,E2=E2,F=F).items(): print(k,sum(e[1] for e in E),end=' ')
N=int(178*SR); Te=np.zeros(N); Ba=np.zeros(N); Bi=np.zeros(N); Da=np.zeros(N); To=np.zeros(N)
def okt(E,o): return [(d,)+tuple(r) for d,*r in E]
def tnal(g=1): n=int(.09*SR); x=np.arange(n)/SR; r=fft_f(Q.normal(size=n),lambda f:np.exp(-((f-720)/260)**2)); r/=r.std(); return g*(.5*r*np.exp(-x*75)+.4*np.sin(2*np.pi*165*x)*np.exp(-x*60))
def tem(E,b,t,g):
    global Te; X=np.zeros(N); yaz(X,E,b,t); Te+=X*g
def bas_(t,L,b,g,hiz=0):     # dem ve ritim teli
    for i in range(0,L,3):
        koy(Ba,tel(KOK if (i//3)%4!=3 else KOK*C_,1.5,g*(1 if i%6==0 else .6),acc=.35),t+i*b); koy(Ba,tel(KOK*1.498,.8,g*.5,acc=.4),t+(i+2)*b)
        if hiz: koy(Ba,tel(KOK*2,.35,g*.45*hiz,acc=.6),t+(i+1)*b); koy(Ba,tel(KOK*2,.35,g*.35*hiz,acc=.6),t+(i+1.5)*b)
C_=2**(-200/1200)*1.0
K1=[('d',1),0,('t',.45),('d',.5),0,('t',.45)]; K2=[('d',1),('t',.35),('t',.55),('d',.75),('t',.4),('t',.6)]
def ritim(t,L,b,g,K):
    for i in range(L):
        k=K[i%6]
        if k: koy(Da,daf(g*k[1]*Q.uniform(.88,1.08),k[0]),t+i*b+Q.uniform(-.006,.006))
def nal(t,L,b,g):
    for i in range(0,L*2): 
        if i%6 in (0,2,3,5): koy(To,tnal(g*Q.uniform(.7,1.05)),t+i*b*.5+Q.uniform(-.008,.008))
def bil(E,b,t,g,o=2): koy(Bi,bilur(E,b,o,g),t)
iz=[]; t=.6; not_=lambda x:iz.append((round(t,1),x))
not_('yalniz bilur, serbest'); koy(Ba,tel(KOK,5,.2,acc=.3),t); koy(Ba,tel(KOK*1.498,5,.12,acc=.3),t+4.6)
G=[(4,4),(5,1),(4,1),(3,2,'c'),(4,1),(2,3),(3,1),(2,1),(1,2,'c'),(0,6)]; bil(G,.44,t,.8); koy(Ba,tel(KOK,4,.2,acc=.3),t+6.2); t+=sum(e[1] for e in G)*.44+.5
b=.34; not_('esek yola cikar: tembur ve nal'); nal(t,24,b,.5); bas_(t,24,b,.15); tem(A,b,t,1); t+=24*b
nal(t,24,b,.6); bas_(t,24,b,.18); tem(A2,b,t,1); ritim(t+12*b,12,b,.35,K1); t+=24*b
b=.315; not_('def girer, bilur cevap verir'); nal(t,48,b,.6); bas_(t,48,b,.2); ritim(t,48,b,.5,K1); tem(B,b,t,.95); bil(B[7:],b,t+12*b,.5); tem(A,b,t+24*b,.6); bil(A,b,t+24*b,.8); t+=48*b
b=.29; not_('tirmanis'); nal(t,24,b,.6); bas_(t,24,b,.22,.6); tem(D,b,t,1.1); 
for i in range(24): koy(Da,daf(.25+.6*(i/24)**1.5,'d' if i%3==0 else 't'),t+i*b)
for i in range(12): koy(Da,daf(.25+.05*i,'t'),t+(18+i*.5)*b)
t+=24*b; not_('bir an durur'); koy(Da,daf(1.2),t); koy(Ba,tel(KOK,3,.35,acc=.6),t); t+=3*b+.25
b=.275; not_('TEPE: hepsi birlikte, ezgi yukarida')
for k,E in enumerate((E1,E2,E1)):
    nal(t,24,b,.5); bas_(t,24,b,.27,1); ritim(t,24,b,.95,K2); koy(Da,daf(1.1),t); tem(E,b,t,1.0); X=[(max(-3,d-7) if d>=7 else d,)+tuple(r) for d,*r in E]; tem(X,b,t,.6); bil(E,b,t,.95,1); t+=24*b
koy(Da,daf(1.25),t); koy(Ba,tel(KOK,4,.35,acc=.6),t); 
b=.33; not_('iner: yalniz tembur'); bas_(t,24,b,.13); tem(F,b,t,.85); t+=24*b
b=.36; not_('sakin son: bilur ve can'); nal(t,18,b,.35); bas_(t,24,b,.12); tem(A,b,t,.5); bil(A,b,t,.7); t+=24*b; koy(Ba,tel(KOK,5,.25,acc=.3),t); koy(Ba,tel(KOK*2,5,.15,acc=.3),t+.05); son=t+5.5
n=int(son*SR); P=lambda x,m,s,w,p: (lambda z:np.array([z[0]*np.cos(p*np.pi/2),z[1]*np.sin(p*np.pi/2)])*1.41)(yanki(x[:n],s,w))*m
pk=lambda x:np.sort(abs(x))[int(len(x)*.9995)]
te=govde(Te[:n]); ba=govde(Ba[:n]); r=pk(te); mix=P(te/r,1,1.8,.2,.42)+P(ba/r,1.05,1.8,.16,.55)+P(Bi[:n]/pk(Bi[:n]),.62,2.4,.42,.56)+P(Da[:n]/pk(Da[:n]),.62,1.3,.18,.5)+P(To[:n]/pk(To[:n]),.13,.9,.12,.45)
for x in iz: print(x)
m=pk(mix[0]); mix=np.tanh(mix/m*.95); kaydet(mix,'yol',3.5)
w=int(4*SR); print([round(20*np.log10(np.sqrt((mix[:,i:i+w]**2).mean())),1) for i in range(0,n-w,w)])
