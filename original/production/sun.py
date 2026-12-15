"""Two original looping arrangements with low drums, bells and surf."""
import numpy as np
import soundfile as sf
r=44100
rng=np.random.default_rng(626)
t=np.arange(2*r)/r
for key,beat in [('dawn',.46),('finale',.285)]:
    buf=np.zeros(round(beat*r*96))
    for i in range(96):
        f=[294,370,440,587,494,440,370,330,294,440,370,330,392,370,330,247][i%16]
        wave=2*np.pi*(t*f+.032*np.sin(32*t))
        flute=(np.sin(wave)+.19*np.sin(2*wave))*np.exp(-2.8*t)*np.minimum(1,t*16)
        bell=sum(np.sin(k*wave)*np.exp(-k*t)/k for k in [2,3.01,4.8,6.25])
        drum=np.sin(2*np.pi*((82 if i%4==0 else 156)*t-.7*np.exp(-41*t)))*np.exp(-14*t)
        snd=.27*flute*(i%4!=3)+.32*drum*(i%2==0 or key=='finale')+.29*bell*(i%8 in (0,3,6))+.135*np.sin(wave*.5)*np.exp(-3*t)
        if i%4==2:snd+=rng.normal(0,.055,len(t))*np.exp(-23*t)
        for j in range(3):
            buf[(np.arange(2*r)+round((i+j*.67)*beat*r))%len(buf)]+=snd*.25**j
    buf+=np.convolve(rng.normal(0,.032,len(buf)),np.ones(5)/5,'same')*(1+np.sin(np.arange(len(buf))*np.pi*12/len(buf)))
    with sf.SoundFile('assets/konark/'+key+'.ogg','w',r,1) as out:
        for i in range(0,len(buf),4096):out.write(buf[i:i+4096])
