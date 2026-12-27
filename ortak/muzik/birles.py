# bolumleri kucuk ses dosyalarina cevirir; sure cizelgesini yazar
import numpy as np,json,glob,subprocess,os
L={}; [L.update(json.load(open(f))) for f in glob.glob('uz_*.json')]
KAT=dict(k=1.05,y=1.05,a=.95,g=.95,z=1.0); os.makedirs('m',exist_ok=True); top=0
for ad in sorted(L):
    a=np.load('cik/'+ad+'.npy')*KAT[ad[0]]; n=a.shape[1]; k=int(1.6*44100); w=np.ones(n); w[-k:]=np.cos(np.linspace(0,np.pi/2,k))**2; j=300; w[:j]=np.linspace(0,1,j); a=np.tanh(a*w*1.05)/1.05*.92
    p=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar','44100','-ac','2','-i','-','-c:a','libmp3lame','-b:a','80k','-joint_stereo','1','m/'+ad+'.mp3'],stdin=subprocess.PIPE); p.communicate(a.T.astype('<f4').tobytes()); top+=os.path.getsize('m/'+ad+'.mp3')
print(json.dumps(L)); print('KB',top//1024)
# deneme kaydi: oyundaki gibi arka arkaya
def cal(sira,ad):
    T=np.zeros((2,int(200*44100))); t=.1; e=0
    for x in sira:
        if isinstance(x,(int,float)): t+=x; continue
        a=np.load('cik/'+x+'.npy')*KAT[x[0]]; i=int(t*44100); T[:,i:i+a.shape[1]]+=a; t+=L[x]; e=max(e,i+a.shape[1])
    T=np.tanh(T[:,:e]*1.05)*.88; subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar','44100','-ac','2','-i','-','-c:a','libmp3lame','-b:a','128k',ad],input=T.T.astype('<f4').tobytes()); w=4*44100; print(ad,round(e/44100,1),[round(20*np.log10(np.sqrt((T[:,i:i+w]**2).mean())+1e-6)) for i in range(0,e-w,w)])
cal(['k1','k2','k3','k4','k5','k7','k6'],'d-koy.mp3'); cal(['y1','y2','y3','y4','y5','y6','y7','y6','y8'],'d-yol.mp3'); cal(['a1','a2',3,'g1','g2'],'d-gece.mp3'); cal(['z1',2,'z2'],'d-vuru.mp3')
