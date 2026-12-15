"""Original plucked phrases, drum and whistle with reflected echoes."""
import numpy as np
import soundfile as sf
r=44100
rng=np.random.default_rng(5501)
t=np.arange(2*r)/r
for key,beat in [('fair',.32),('depths',.48)]:
    buf=np.zeros(round(beat*r*72))
    for i in range(72):
        f=[294,311,370,440,466,440,370,311,294,370,311,247][i%12]*(1 if key=='fair' else .5)
        wave=2*np.pi*(t*f+.022*np.sin(37*t))
        note=sum(np.sin(wave*k)*np.exp(-(3+k)*t)/k for k in range(1,6))
        whistle=np.sin(2*wave)*np.exp(-4*t)*np.minimum(1,t*16)
        drum=np.sin(2*np.pi*((113 if i%3==0 else 195)*t-.7*np.exp(-41*t)))*np.exp(-17*t)
        snd=.21*note*(i%3!=1 or key=='fair')+.34*drum*(i%3==0 or key=='fair')+.13*whistle*(i%12 in (7,9,10))
        if key=='depths':snd+=.1*np.sin(2*np.pi*73*t)*np.exp(-1.9*t)
        for j in range(4):
            buf[(np.arange(2*r)+round((i+j*.72)*beat*r))%len(buf)]+=snd*(.27 if key=='fair' else .55)**j
    with sf.SoundFile('assets/abhaneri/'+key+'.ogg','w',r,1) as out:
        for i in range(0,len(buf),4096):out.write(buf[i:i+4096])
