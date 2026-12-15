"""Looping rain bed, breathy flute and soft percussion."""
import numpy as np
import soundfile as sf
rng=np.random.default_rng(410)
rate=44100
tau=2*np.pi
song=rng.normal(0,.05,rate*32)
song=np.convolve(song,np.ones(7)/7,'same')+rng.normal(0,.006,len(song))
t=np.arange(rate*2)/rate
for i in range(48):
    f=[294,370,440,587,494,440,370,330,294,440,370,330][i%12]
    phase=tau*(t*f+.025*np.sin(t*30))
    flute=(np.sin(phase)+.12*np.sin(2*phase)+rng.normal(0,.027,len(t)))*np.minimum(1,t*7)*np.exp(-2.6*t)
    drum=np.sin(tau*(92*t-.74*np.exp(-40*t)))*np.exp(-12*t)
    song[(np.arange(len(t))+round(i*rate*2/3))%len(song)]+=(.35*flute if i%12 in (0,2,3,5,6,8,9) else 0)+drum*(.33 if i%3==0 else .1)
with sf.SoundFile('assets/meghalaya/mist.ogg','w',rate,1) as out:
    for i in range(0,len(song),4096):out.write(song[i:i+4096])
