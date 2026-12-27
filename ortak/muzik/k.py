import sys; s=open('b.py').read().split("uz=lambda E")[0]; exec(s); import math
SV=22050; Q=np.random.default_rng(int(sys.argv[1]) if len(sys.argv)>1 else 4)
# unluler F1..F4; unsuzler: (sure, gurluk, F1,F2, hisirti)
U={'a':(680,1180,2450,3400),'e':(500,1700,2450,3400),'o':(480,900,2350,3300),'u':(370,980,2250,3300),'i':(330,2050,2700,3500)}
K={'l':(.060,.50,350,1250,0),'r':(.035,.30,430,1350,0),'m':(.065,.42,270,1050,0),'n':(.060,.42,280,1500,0),'d':(.030,.22,300,1650,.18),'b':(.034,.20,280,900,.10),'g':(.034,.20,290,1500,.2),'w':(.070,.55,320,760,0),'y':(.060,.60,300,2050,0),'h':(.055,.16,0,0,.5),'':(0,1,0,0,0)}
MT=lambda d:np.log2(KOK*2**(C[d]/1200))
def soyle(sat,okt=1):   # sat: [(hece, [(perde,sure),...])]; soluk dahil tek cumle
    CR=1000; T=sum(c for _,n in sat for _,c in n); M=int((T+.75)*CR); o=int(.38*CR)
    P=np.zeros(M); G=np.zeros(M); A=np.zeros(M); Fm=np.zeros((4,M)); i=o; P[:o]=MT(sat[0][1][0][0])-.10
    A[:o]=.30*np.sin(np.pi*np.clip(np.arange(o)/(o*.86),0,1))**2                                   # soluk alma
    Fm[:,:o]=np.array([[600],[1500],[2500],[3500]])
    for h,nt in sat:
        c,v=(h[0],h[1]) if len(h)>1 else ('',h); ks,kg,k1,k2,kh=K[c]; f=np.array(U[v],float)*Q.normal(1,.035,4); a=i
        for d,su in nt:
            m=int(su*CR); P[i:i+m]=MT(d)+Q.normal(0,.012); G[i:i+m]=Q.uniform(.86,1.05); Fm[:,i:i+m]=f[:,None]; i+=m
        k=int(ks*CR)
        if k: G[a:a+k]*=kg; A[a+max(0,k-18):a+k+14]+=kh
        if k1: Fm[0,a:a+k]=k1; Fm[1,a:a+k]=k2
        hz=i-a; q_=min(int(Q.uniform(.07,.15)*CR),int(hz*.6)); P[a:a+q_]-=Q.uniform(.05,.17)*(.5+.5*np.cos(np.pi*np.arange(q_)/q_)); q_=min(60,int(hz*.3)); P[i-q_:i]-=Q.uniform(0,.07)*np.linspace(0,1,q_)
        if Q.random()<.4 and hz>170: w_=int(hz*.45); c_=a+int(hz*.4); P[c_:c_+w_]+=Q.uniform(.03,.10)*np.sin(np.pi*np.arange(w_)/w_)**2
    son=i; P[son:]=P[son-1]; Fm[:,son:]=Fm[:,son-1:son]; e=int(.16*CR); G[son-e:son]*=np.linspace(1,.12,e); P[son-e:son]-=np.linspace(0,.07,e)**1.0  # cumle sonunda duser
    def yu(x,ms): k=np.hanning(ms*2+1); k/=k.sum(); return np.convolve(np.pad(x,ms,'edge'),k,'valid')
    P=yu(P,26); G=yu(G,17); A=yu(np.clip(A,0,1),9); Fm=np.array([yu(x,24) for x in Fm]); tt=np.arange(M)/CR
    g=lambda st,s:np.interp(tt,np.arange(int(tt[-1]/st)+3)*st,Q.normal(0,s,int(tt[-1]/st)+3))
    # duzensiz titreme (~4.7 Hz, 25 sent), yavas kayma ve ince oynama
    P=P+g(.10,.0105)+g(.035,.0050)+g(.7,.012)+np.clip(g(.5,.6)+.55,0,1.4)*.013*np.sin(2*np.pi*np.cumsum(4.7+g(.4,.7))/CR); G=G*np.clip(1+g(.06,.07)+g(.3,.10),.2,2)
    Fm[0]=np.maximum(Fm[0],2**P*1.02); n=int(M/CR*SV); x=np.arange(n)/SV; I=lambda y:np.interp(x,tt,y)
    f0=2**I(P); g_=I(G); as_=I(A); ph=np.cumsum(f0)/SV; dn=np.floor(ph).astype(int); u=ph-dn; J=Q.normal(1,.045,dn[-1]+2)[dn]; oq=.62+.10*I(g(.25,.4)); 
    # girtlak darbesi: yumusak acilis, daha dik kapanis
    tp=oq*.68; w=np.where(u<tp,.5-.5*np.cos(np.pi*u/tp),np.where(u<oq,np.cos(np.pi/2*(u-tp)/(oq-tp)),0)); w=w*J*g_
    hs=Q.normal(size=n); w=np.diff(w,prepend=0)*7.5+hs*(.010*g_*(.4+w)+.045*as_)
    F1,F2,F3,F4=[I(y) for y in Fm]; y=w.tolist(); pi=math.pi
    for F,B in ((F1,95),(F2,130),(F3,210),(F4,320),(np.full(n,4300.),420)):
        r=math.exp(-pi*B/SV); C2=-r*r; Bc=(2*r*np.cos(2*pi*F/SV)); Ac=(1-Bc-C2).tolist(); Bc=Bc.tolist(); y1=y2=0.; out=[0.]*n
        for q in range(n): z=Ac[q]*y[q]+Bc[q]*y1+C2*y2; out[q]=z; y2=y1; y1=z
        y=out
    y=np.array(y); X=np.linspace(0,n/SV,int(n/SV*SR),endpoint=False); return np.interp(X,x,y)
# cumle ureteci: olculen uslup. 4-7 arasi dar gezinme, 7de konaklama, cumle sonunda 4e inis
def cumle(sn,bas=7,son=4,HC=None):
    L=[]; t=0; d=bas; alt=min(bas,son); ust=max(bas,son); j=0
    while t<sn-1.3:
        k=t/sn; hd=bas if k<.62 else bas+(son-bas)*(k-.62)/.38; h=HC[j%len(HC)]; j+=1; nt=[]
        for _ in range(Q.choice([1,1,1,2,3],p=[.3,.2,.2,.2,.1])):
            su=float(np.clip(np.exp(Q.normal(math.log(.150),.42)),.08,.50)); nt.append((int(d),su)); t+=su
            st=Q.choice([0,0,1,-1,-2],p=[.22,.18,.25,.25,.10]); d=d+st; d+= (1 if d<hd-1.2 else -1 if d>hd+1.2 else 0); d=int(np.clip(d,alt-1,ust+1))
        L.append((h,nt))
    b=np.sign(son-d) or -1; q=[]; 
    while d!=son: q.append((int(d),float(Q.uniform(.10,.2)))); d+=b
    q+=[(son+1,.10),(son,.16),(son+1,.09),(son,float(Q.uniform(.6,.85)))]; L.append((HC[-1],q)); return L
H1=['le','le','lo','da','we','ri','me','na','he','lo','bi','ra','de','yo','la','ge','ro','ne','a']; H2=['ey','lo','lo','me','ra','go','di','na','we','le','ri','ma','do','e','ya','le','bu','a']; H2[0]='he'
N=int(75*SR); Te=np.zeros(N); Ba=np.zeros(N); Se=np.zeros(N); Bi=np.zeros(N); Bd=np.zeros(N); Da=np.zeros(N)
def d_(t,g=.2): koy(Ba,tel(KOK,5.5,g,acc=.3),t); koy(Ba,tel(KOK*1.498,5,g*.5,acc=.3),t+.03)
def tem(E,b,t,g=1):
    global Te; X=np.zeros(N); e=yaz(X,E,b,t); Te+=X*g; return e
def alt_(t,L,b,g=.17):
    for i in range(0,L,3): koy(Ba,tel(KOK,1.4,g if i%6==0 else g*.6,acc=.35),t+i*b); koy(Ba,tel(KOK*1.498,.9,g*.45,acc=.4),t+(i+2)*b)
def rit(t,L,b,g):
    for i in range(L):
        k=[('d',1),0,('t',.5),('d',.55),0,('t',.5)][i%6]
        if k: koy(Da,daf(g*k[1],k[0]),t+i*b)
def soz(sat,t):
    koy(Se,soyle(sat),t-.38); du=[(d,c) for _,n in sat for d,c in n]; koy(Bd,bilur(du,1.0,1,1),t); T=sum(c for _,c in du)
    for x in np.arange(0,T,3.3): d_(t+x,.15)
    return t+T
t=.3; d_(t,.25); t=tem([(4,2,'c'),(3,1),(2,2),(1,1,'c'),(0,4)],.27,t+.4,.8)+.25; z=[round(t,1)]
t=soz(cumle(6.2,7,4,H1),t)+.35; t=tem([(4,1),(5,1),(4,1),(3,2,'c'),(2,1),(0,3)],.21,t,.7)+.3; t=soz(cumle(6.8,6,2,H2),t)+.3; t=tem([(2,1),(3,1),(2,1),(1,2,'c'),(0,3)],.23,t,.8)+.2
b=.32; z+=[round(t,1)]; alt_(t,24,b); tem(A,b,t); t+=24*b; alt_(t,24,b); rit(t,24,b,.5); tem(B,b,t); koy(Bi,bilur(B[7:],b,2,.7),t+12*b); t+=24*b
z+=[round(t,1)]; koy(Da,daf(.7),t); rit(t+1.92,18,b,.22); t=soz(cumle(7.2,7,4,H1[5:]+H1[:6]),t+.1)+.25
z+=[round(t,1)]; b=.34; alt_(t,24,b); rit(t,24,b,.4); tem(A,b,t,.85); koy(Bi,bilur(A,b,2,.7),t); t+=24*b; d_(t,.25)
n=int((t+4)*SR); pk=lambda x:np.sort(abs(x))[int(len(x)*.9995)]; te=govde(Te[:n]); ba=govde(Ba[:n]); q=pk(te); cl=lambda x:x[:n]/pk(x[:n])
# koyu gogus sesi, tas avluda biraz uzaktan
se=fft_f(Se[:n],lambda f:f**2/(f**2+120**2)/(1+(f/3000)**2)**.6); se=np.tanh(cl(se)*1.15)/1.0
ort=np.array(yanki(te/q,1.8,.2))*.72+np.array(yanki(ba/q,1.8,.16))*.85+np.array(yanki(cl(Bi),2.4,.42))*.42+np.array(yanki(cl(Da),1.3,.18))*.36
kaydet(ort+np.array(yanki(se,1.7,.42))*.80,'ses2',3.2); kaydet(ort+np.array(yanki(cl(Bd),2.6,.42))*.62,'bilur2',3.2); kaydet(np.array([se,se]),'yalniz2',.5); print('bolum',z,'son',round(t,1))
