import subprocess,numpy as np,sys
def oku(f,sr=32000): return np.frombuffer(subprocess.run(['ffmpeg','-loglevel','error','-i',f,'-ac','1','-ar',str(sr),'-af','highpass=f=90','-f','f32le','-'],capture_output=True).stdout,'<f4').copy()
def olaylar(a,sr=32000,es=-34,ara=.12,az=.08):
    w=int(.01*sr); r=np.array([20*np.log10(np.sqrt((a[i:i+w]**2).mean())+1e-7) for i in range(0,len(a)-w,w)]); on=r>es; L=[]; i=0
    while i<len(on):
        if on[i]:
            j=i; b=0
            while j<len(on) and b<ara*100: b=0 if on[j] else b+1; j+=1
            e=j-b
            if (e-i)*.01>az: L.append((i*.01,(e-i)*.01,float(r[i:e].max()),float(np.sqrt((a[i*w:e*w]**2).mean()))))
            i=j
        i+=1
    return L
if __name__=='__main__':
    for f,es in [('esek',-30),('esek2',-34),('havla',-30),('kopek',-34),('inle',-38),('keci2',-34),('keci3',-32),('koyun2',-24),('koyun',-22),('kurt',-30)]:
        a=oku(f+'.mp3'); L=olaylar(a,es=es)
        def cent(t,s): x=a[int(t*32000):int((t+s)*32000)]; X=abs(np.fft.rfft(x*np.hanning(len(x))))**2; q=np.fft.rfftfreq(len(x),1/32000); return int((X*q).sum()/X.sum())
        print(f,' '.join(f'{t:.2f}+{s:.2f}({p:.0f},{cent(t,s)})' for t,s,p,_ in L)[:1500])
