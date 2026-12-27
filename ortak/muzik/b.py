s=open('m.py').read().split('# ---- 2 kurt')[0]; s=s.replace("kaydet(a,'koy')","pass"); exec(s)
Q=np.random.default_rng(11); n=a.shape[1]
# bilur: cobanin tahta kavali. Tek soluklu cizgi: notalar bagli, kayarak gecer; ufleme hisirtisi ve gec gelen titresim
def bilur(ez,b,okt=2,g0=1):
    N=int(sum(e[1] for e in ez)*b*SR)+int(.5*SR); f=np.zeros(N); e_=np.zeros(N); vb=np.zeros(N); i=0; top=sum(e[1] for e in ez); u=0
    for k,(d,c,*z) in enumerate(ez):
        m=int(c*b*SR); p=fr(d)*okt; seg=np.full(m,p)
        if z and z[0]=='c': q=int(.07*SR); seg[:q]=fr(d+1)*okt
        if c>=2 and not z: q=int(.05*SR); seg[:q]=fr(d-1 if d>-3 else d)*okt        # alttan carpma
        f[i:i+m]=seg; t=np.arange(m)/SR; L=m/SR
        vb[i:i+m]=np.clip((t-.28)/.35,0,1); 
        w=.80+.20*np.sin(np.pi*np.clip(t/L,0,1)); w*=1-.30*np.exp(-t/.022)                 # dil degil, parmak
        u+=c; nefes=abs(u-round(u/12)*12)<1e-6                                              # cumle sonunda soluk
        if nefes: r=int(.16*SR); w[-r:]*=np.linspace(1,0,r)
        e_[i:i+m]=w; i+=m
    f[i:]=f[i-1]; k=np.exp(-np.arange(int(.05*SR))/(.011*SR)); k/=k.sum()
    lf=np.convolve(np.pad(np.log(f),(len(k),0),'edge'),k)[len(k):len(k)+N]; ek=np.hanning(int(.035*SR)); ek/=ek.sum(); e_=np.convolve(e_,ek,'same')
    tt=np.arange(N)/SR; vh=5.0+.4*np.sin(2*np.pi*.31*tt); vp=np.sin(2*np.pi*np.cumsum(vh)/SR); sal=np.convolve(Q.normal(size=N//400+3),[.25,.5,.25],'same'); sal=np.interp(np.arange(N)/400,np.arange(len(sal)),sal)
    F=np.exp(lf)*2**((vb*11*vp+3*sal)/1200); ph=2*np.pi*np.cumsum(F)/SR; pw=e_*(1+.10*vb*vp+.04*sal)
    y=pw*np.sin(ph)+.34*pw**1.5*np.sin(2*ph+.4)+.17*pw**2*np.sin(3*ph+1)+.05*pw**2.5*np.sin(4*ph)+.02*pw**3*np.sin(5*ph)
    h=Q.normal(size=N); h1=fft_f(h,lambda x:np.exp(-((x-2600)/1500)**2)); h2=fft_f(h,lambda x:np.exp(-((x-900)/450)**2)); h1/=h1.std(); h2/=h2.std()
    return g0*(y+pw*(.045*h1+.07*h2*(1+.6*np.sin(ph))))
uz=lambda E:sum(e[1] for e in E)*b
tA=t0; tA2=tA+uz(A); tB=tA2+uz(A); tD=tB+uz(B); tS=tD+uz(D)
W=np.zeros(n)
koy(W,bilur(A,b),tA2); koy(W,bilur(B,b),tB); koy(W,bilur(D[8:],b,2,.55),tD+sum(e[1] for e in D[:8])*b); koy(W,bilur(A,b,2,.95),tS)
for x in (W[int(tA2*SR):int(tD*SR)],): r=np.sqrt((x**2).mean())
ar=np.sqrt((a[:,int(tA2*SR):int(tD*SR)]**2).mean()); W*=ar/r*.95
W=np.array([W,W]); Y=yanki(W[0],2.4,.42); Y[1]=np.roll(Y[1],int(.0006*SR))
a=a*.92+Y; kaydet(a,'koy-bilur',4)
for d in (0,4): 
    x=bilur([(d,6)],b); x=x[int(.6*SR):int(1.7*SR)]; X=abs(np.fft.rfft(x*np.hanning(len(x)),2**19)); q=np.fft.rfftfreq(2**19,1/SR); print(d,fr(d)*2,q[X.argmax()])
