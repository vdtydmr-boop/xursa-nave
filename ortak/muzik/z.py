import wave,numpy as np
w=wave.open('yol.wav'); a=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768; n=len(a); t=np.arange(n)/44100
g=np.interp(t,[0,9,11,27,42,49,50,70,71.5,78,80,92],[.42,.46,.62,.70,.84,1,1,1,.62,.60,.50,.45]); a=a*g[:,None]; a=a/abs(a).max()*.82
o=wave.open('yol2.wav','wb'); o.setnchannels(2); o.setsampwidth(2); o.setframerate(44100); o.writeframes((a*32767).astype('<i2').tobytes()); o.close()
W=4*44100; print([round(float(20*np.log10(np.sqrt((a[i:i+W]**2).mean()))),1) for i in range(0,n-W,W)])
