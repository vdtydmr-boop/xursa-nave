# Oyunun muzik bolumleri: onaylanan ezgiden (m.py, b.py, u.py) ayri ayri kucuk parcalar. Her parca: govde + 2.6 sn sonme
# kullanim: python3 oyun.py [ad ...]
import sys; adlar=sys.argv[1:]; sys.argv=sys.argv[:1]
s=open('b.py').read().split("uz=lambda E")[0].replace("kaydet(","(lambda *a:None)("); exec(s)
import json,os
C[11]=1900;C[12]=2070; C_=2**(-200/1200)
A2=[(0,2),(1,1),(2,2,'c'),(3,1),(4,3,'c'),(3,1),(2,1),(3,1),(2,2),(1,1),(0,1),(1,1),(0,1),(-1,1),(0,5)]
A3=[(0,3),(2,3,'c'),(3,1),(4,2,'c'),(5,1),(4,2), (3,2,'c'),(2,1),(1,1),(2,1),(1,1),(0,3),(-1,1),(0,2)]
E1=[(7,2,'c'),(8,1),(9,3),(8,1),(7,1),(8,1),(7,3),(6,2,'c'),(7,1),(6,1),(5,1),(4,1),(5,2),(4,1),(4,3)]
E2=[(7,1),(7,1),(8,1),(9,2),(8,1),(10,3,'c'),(9,1),(8,1),(7,1),(8,2,'c'),(7,1),(6,2),(5,1),(4,1),(5,1),(6,1),(7,3)]
F=[(4,1),(5,1),(4,1),(3,2),(4,1),(2,1),(3,1),(2,1),(1,3),(2,1),(1,1),(0,1),(1,2),(-1,1),(0,6)]
G=[(4,4),(5,1),(4,1),(3,2,'c'),(4,1),(2,3),(3,1),(2,1),(1,2,'c'),(0,6)]
G2=[(0,3),(2,1),(3,2),(4,4,'c'),(5,1),(4,1),(3,3),(2,1),(1,2,'c'),(2,1),(0,5)]
KU=2.6; PAY=.04   # bas payi: vuruslar dosyanin basinda kesilmesin
def koy(T,x,t):
    i=max(0,int((t+PAY)*SR)); m=min(len(x),len(T)-i)
    if m>0: T[i:i+m]+=x[:m]
class Parca:
    def __init__(o,sn,tohum):
        global R,Q; R=np.random.default_rng(tohum); Q=np.random.default_rng(tohum+77)
        for k in ('R','Q'): globals()[k]=dict(R=R,Q=Q)[k]
        o.sn=sn; o.N=int((sn+KU+PAY)*SR); o.Te,o.Ba,o.Bi,o.Da=[np.zeros(o.N) for _ in range(4)]
    def tem(o,E,b,t,g=1): X=np.zeros(o.N); e=yaz(X,E,b,t); o.Te+=X*g; return e
    def okt(o,E,b,t,g=.6): o.tem([(max(-3,d-7) if d is not None and d>=7 else d,)+tuple(r) for d,*r in E],b,t,g)
    def dem(o,t,g=.2,s=5): koy(o.Ba,tel(KOK,s,g,acc=.3),t); koy(o.Ba,tel(KOK*1.498,s,g*.55,acc=.3),t+.02)
    def bas(o,t,L,b,g,hiz=0):
        for i in range(0,L,3):
            koy(o.Ba,tel(KOK if (i//3)%4!=3 else KOK*C_,1.5,g*(1 if i%6==0 else .6),acc=.35),t+i*b); koy(o.Ba,tel(KOK*1.498,.8,g*.5,acc=.4),t+(i+2)*b)
            if hiz: koy(o.Ba,tel(KOK*2,.35,g*.45*hiz,acc=.6),t+(i+1)*b); koy(o.Ba,tel(KOK*2,.35,g*.35*hiz,acc=.6),t+(i+1.5)*b)
    def rit(o,t,L,b,g,K):
        for i in range(L):
            k=K[i%6]
            if k: koy(o.Da,daf(g*k[1]*Q.uniform(.88,1.08),k[0]),t+i*b+Q.uniform(-.006,.006))
    def bil(o,E,b,t,g=1,ok=2): koy(o.Bi,bilur(E,b,ok,g),t)
K0=[('d',.8),0,0,('t',.35),0,('t',.3)]; K1=[('d',1),0,('t',.45),('d',.5),0,('t',.45)]; K2=[('d',1),('t',.35),('t',.55),('d',.75),('t',.4),('t',.6)]
sa=lambda E:sum(e[1] for e in E)
P_={}
def parca(f): P_[f.__name__]=f; return f
# ---- koy: sakin
@parca
def k1():   # serbest giris
    p=Parca(8.6,1); [p.dem(t,.22,4.5) for t in (.05,3.3,6.4)]; e=p.tem([(4,1.6),(3,.4),(4,.5,'c'),(5,.5),(4,1.6,'t')],.8,.5); p.tem([(3,.5),(4,.4),(3,.4),(2,.5,'c'),(1,.5),(0,1.7)],.8,e+.1); return p
def duz(E,b,sd,g=.16,k=1,**z):
    n=sa(E); p=Parca(n*b,sd); p.bas(0,n,b,g); p.tem(E,b,.0,k); return p
@parca
def k2(): return duz(A,.335,2)
@parca
def k3(): p=duz(A,.33,3,.17,.55); p.bil(A,.33,0,.95); return p
@parca
def k4(): p=duz(B,.33,4,.18,1); p.rit(12*.33,12,.33,.32,K0); p.bil(B[7:],.33,12*.33,.55); return p
@parca
def k5(): p=duz(D,.33,5,.18,1); p.rit(0,24,.33,.34,K0); return p
@parca
def k6(): p=duz(F,.345,6,.13,.9); return p
@parca
def k7(): b=.335; p=duz(A2,b,7,.15,.95); return p
@parca
def k8(): b=.34; p=duz(A3,b,8,.14,.9); p.bil(A3[6:],b,sa(A3[:6])*b,.5); return p
@parca
def k9():  # yalniz bilur, serbest
    p=Parca(sa(G)*.42,9); [p.dem(t,.17,5) for t in (0,4.4,8.2)]; p.bil(G,.42,0,.9); return p
# ---- yol: esekte
def yol(E,b,sd,ba,hz,ri,K,te=1,bi=0,bo=1,ok=0,vur=0,D0=0):
    n=sa(E); p=Parca(n*b,sd); p.bas(0,n,b,ba,hz); p.tem(E,b,0,te)
    if ok: p.okt(E,b,0,ok)
    if ri: p.rit(0,n,b,ri,K)
    if vur: koy(p.Da,daf(vur),0)
    if bi: p.bil(E,b,0,bi,bo)
    return p
YB=.29
@parca
def y1(): return yol(A,YB,21,.18,0,.22,K0)
@parca
def y2(): return yol(A2,YB,22,.19,0,.42,K1)
@parca
def y3(): p=yol(B,YB,23,.20,.4,.5,K1); p.bil(B[7:],YB,12*YB,.6); return p
@parca
def y4(): return yol(A,YB,24,.20,.4,.5,K1,.55,.85,2)
@parca
def y5():  # tirmanis
    p=yol(D,YB,25,.22,.8,0,K1,1.1)
    for i in range(24): koy(p.Da,daf(.25+.6*(i/24)**1.5,'d' if i%3==0 else 't'),i*YB)
    for i in range(12): koy(p.Da,daf(.22+.05*i,'t'),(18+i*.5)*YB)
    return p
@parca
def y6(): return yol(E1,YB,26,.27,1,.95,K2,1,.95,1,.6,1.15)
@parca
def y7(): return yol(E2,YB,27,.27,1,.95,K2,1,.95,1,.6,1.1)
@parca
def y8(): return yol(F,YB*1.06,28,.16,0,.25,K0,.95,0,1,0,.7)
@parca
def y9(): b=YB*1.05; p=yol(A3,b,29,.17,0,.3,K0,.6); p.bil(A3,b,0,.7,2); return p
# ---- aksam ve gece: agir, bilur, bosluklu
@parca
def a1(): b=.40; p=Parca(sa(G2)*b,41); [p.dem(t,.18,5) for t in (0,4.8)]; p.bil(G2,b,0,.8,2); return p
@parca
def a2(): b=.40; n=sa(A); p=Parca(n*b,42); p.bas(0,n,b,.12); p.tem(A,b,0,.75); p.bil(A[6:],b,sa(A[:6])*b,.4); return p
@parca
def g1(): p=Parca(13.5,43); [p.dem(t,.16,5.2) for t in (0,4.6,9.2)]; e=p.tem([(0,1.6),(2,.5,'c'),(3,.5),(2,1.8,'t')],1,.6,.8); p.tem([(3,.5),(2,.5),(1,.6,'c'),(-1,.5),(0,2.6)],1,e+1.2,.75); return p
@parca
def g2(): b=.52; E=[(4,3),(3,1),(2,2),(3,3),(2,1),(1,2,'c'),(0,6)]; p=Parca(sa(E)*b,44); [p.dem(t,.15,5) for t in (0,4.7)]; p.bil(E,b,0,.6,1); return p
# ---- vurucu anlar
@parca
def z1():  # is bitti: kisa, parlak
    b=.27; E=E1[:7]; n=sa(E)+3; p=Parca(n*b+1.0,61); p.bas(0,12,b,.26,1); p.tem(E+[(7,3,'t')],b,0,1); p.okt(E+[(7,3)],b,0,.6); p.bil(E+[(7,4)],b,0,.9,1); p.rit(0,12,b,.9,K2); koy(p.Da,daf(1.1),0); koy(p.Da,daf(1.2),12*b); p.dem(12*b,.3,3); return p
@parca
def z2():  # gol: ucurumdan sonra acilan ezgi
    b=.29; p=Parca(6*b+48*b+.6,62)
    for i in range(12): koy(p.Da,daf(.12+.06*i,'t'),i*.5*b)
    t=6*b; koy(p.Da,daf(1.2),t); p.bas(t,48,b,.26,1); p.rit(t,48,b,.85,K2)
    for E in (E1,E2): p.tem(E,b,t,1); p.okt(E,b,t,.6); p.bil(E,b,t,.95,1); t+=24*b
    koy(p.Da,daf(1.2),t); p.dem(t,.32,3); return p
pk=lambda x:max(1e-9,np.sort(abs(x))[int(len(x)*.9995)])
# ses duzeyleri sabit: bolumler birbirine gore dogru kalsin
KZ=dict(te=1.15,bi=1.25,da=1.25)
SEV=dict(k=.80,y=.90,a=.72,g=.62,z=1.0)
if __name__=='__main__':
    os.makedirs('cik',exist_ok=True); L=json.load(open('uz.json')) if os.path.exists('uz.json') else {}
    for ad in adlar or P_:
        p=P_[ad](); y=lambda x,m,s_,w,q:(lambda z:np.array([z[0]*np.cos(q*np.pi/2),z[1]*np.sin(q*np.pi/2)])*1.41)(yanki(x,s_,w))*m
        mix=y(govde(p.Te),1/KZ['te'],1.8,.2,.42)+y(govde(p.Ba),1.05/KZ['te'],1.8,.16,.55)+y(p.Bi,.075,2.4,.42,.56)+y(p.Da,.42/KZ['da'],1.3,.18,.5)
        np.save('cik/'+ad+'.npy',mix.astype('f4')); L[ad]=round(p.sn,4); print(ad,round(p.sn,2),'tepe',round(float(abs(mix).max()),2),'rms',round(20*np.log10(np.sqrt((mix**2).mean())),1),flush=True)
    json.dump(L,open('uz_'+(adlar[0] if adlar else 'hep')+'.json','w'))
