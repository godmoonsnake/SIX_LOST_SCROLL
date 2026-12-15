"""Wind, flute and clay percussion loops for the Dholavira chapter."""
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

rate = 48000
rng = np.random.default_rng(624)
tau = 2*np.pi
for name, beat in [('rann', .56), ('sandstorm', .38)]:
    t = np.arange(round(64*beat*rate))/rate
    wind = sosfilt(butter(2, [190, 1200],fs=rate,btype='bandpass',output='sos'),rng.normal(size=len(t)))
    song = .22*wind*(.65+.35*np.sin(tau*t/(16*beat)))
    for j in range(64):
        bass = [146.83,110,130.81,98][(j//8)%4]
        x = np.arange(rate*2)/rate
        sound = .24*np.sin(tau*bass*x)*np.exp(-x*3)
        if j%8 in (0,3,5) or name=='sandstorm':
            f = 95 if j%2==0 else 187
            sound += .5*np.sin(tau*(f*x-.82*np.exp(-45*x)))*np.exp(-21*x)
            sound += .2*np.sin(tau*3.13*f*x)*np.exp(-48*x)
        if j%16 in (0,2,3,5,8,10):
            pitch = [293.665,440,369.994,587.33,493.88,440][[0,2,3,5,8,10].index(j%16)]
            if j//16%2: pitch *= .75
            phase = tau*(x*pitch+.018*np.sin(31*x))
            sound += .35*(np.sin(phase)+.12*np.sin(2*phase))*np.exp(-2*x)*np.minimum(1,x/.065)
        song[(np.arange(len(x))+round(j*beat*rate))%len(t)] += sound*np.minimum(1,x/.003)*np.minimum(1,(2-x)/.06)
    song *= .65/np.max(abs(song))
    with sf.SoundFile('assets/dholavira/'+name+'.ogg','w',rate,1) as out:
        for start in range(0,len(song),4096):
            out.write(song[start:start+4096])
    assert sf.info('assets/dholavira/'+name+'.ogg').frames==len(song)
