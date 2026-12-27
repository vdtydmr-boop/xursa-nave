s=open('b.py').read().split("uz=lambda E")[0]; exec(s)
A_=["Agir ket malê, lo|mal çû, heval ma, lo","Dûman çû ezman, lo|nav ma li Botan, lo"]
B_=["Mîrê Botan çû nêçîrê|Cizîr ma bêdeng, lo","Mem û Zîn li baxê Mîr in|dil bi dil, deng bi deng","Ji nişka ve siwar hatin|Mîr vegeriya mal","Zîn xwe veşart bin ebayê|Mem ma bê deng, bê hal","Tacdîn dît û tiştek negot|berê xwe da malê","Bi destê xwe agir berda|dîwan û dergehê","Mîr û siwar tev de bezîn|ber bi êgir ve çûn","Zîn derket û xwe xelas kir|her du jî rizgar bûn"]
hs=lambda x:sum(c in 'aeêiîouû' for c in x.lower())
bol=lambda E,k:(sum(1 for e in E[:k]),len(E)-k)
for L,h in ((A_,(6,6)),(B_,(8,6))):
    for x in L: p=[hs(y) for y in x.split('|')]; print('TAMAM' if tuple(p)==h else 'HATA',p,x)
print('A nota',len(A),'B nota',len(B))
b=.35; N=int(190*SR); Te=np.zeros(N); Ba=np.zeros(N); Bi=np.zeros(N); Da=np.zeros(N); t=.4; Z=[]
def tem(E,b,t,g=1):
    global Te; X=np.zeros(N); e=yaz(X,E,b,t); Te+=X*g; return e
def alt_(t,L,b,g=.17):
    for i in range(0,L,3): koy(Ba,tel(KOK,1.4,g if i%6==0 else g*.6,acc=.35),t+i*b); koy(Ba,tel(KOK*1.498,.9,g*.45,acc=.4),t+(i+2)*b)
def rit(t,L,b,g):
    for i in range(L):
        k=[('d',1),0,('t',.5),('d',.55),0,('t',.5)][i%6]
        if k: koy(Da,daf(g*k[1],k[0]),t+i*b)
def ser(t,T,ad):
    Z.append((t,ad))
    for x in np.arange(0,T-1,3.2): koy(Ba,tel(KOK,5,.24,acc=.3),t+x); koy(Ba,tel(KOK*1.498,4.5,.12,acc=.3),t+x+.03)
    return t+T
def kit(E,t,ad,g,d,bl=0):
    Z.append((t,ad)); alt_(t,24,b); 
    if d: rit(t,24,b,d)
    tem(E,b,t,g); 
    if bl: koy(Bi,bilur(E,b,2,bl),t)
    return t+24*b
t=tem([(4,2,'c'),(3,1),(2,2),(1,1,'c'),(0,4)],.28,t,.8)+.2; t=ser(t,14,'serbest 1'); t=tem([(2,1),(3,1),(2,1),(1,2,'c'),(0,3)],.25,t,.8)+.3
for i in (0,1): t=kit(A,t,'nakarat %d'%(i+1),.8,0 if i==0 else .35,.45*i)
for i in range(4): t=kit(B,t,'kita %d'%(i+1),.8,.42)
for i in (0,1): t=kit(A,t,'nakarat %d'%(i+1),.8,.45,.5)
for i in range(4,8): t=kit(B,t,'kita %d'%(i+1),.85,.42+.07*(i-4))
koy(Da,daf(.8),t); t=ser(t,13,'serbest 2'); 
for i in (0,1): t=kit(A,t,'son nakarat %d'%(i+1),.75,.4 if i==0 else 0,.55)
koy(Ba,tel(KOK,5,.25,acc=.3),t); n=int((t+4)*SR); pk=lambda x:np.sort(abs(x))[int(len(x)*.9995)]; te=govde(Te[:n]); ba=govde(Ba[:n]); q=pk(te)
kaydet(np.array(yanki(te/q,1.8,.2))*.85+np.array(yanki(ba/q,1.8,.16))*.95+np.array(yanki(Bi[:n]/pk(Bi[:n]),2.4,.42))*.36+np.array(yanki(Da[:n]/pk(Da[:n]),1.3,.18))*.4,'soz',3.5)
for x,a_ in Z: print('%d:%02d'%divmod(int(x+.5),60),a_)
