"""Original synthesized score and four percussion calls for the Kerala preview."""
import numpy as np
import soundfile as sf
rate=44100
tau=2*np.pi
rng=np.random.default_rng(771)
def drum(j):
    t=np.arange(int(rate*.41))/rate
    f=[97,205,137,246][j%4]
    return (.62*np.sin(tau*(f*t-.98*np.exp(-42*t)))+.24*np.sin(tau*2.4*f*t)+rng.normal(0,.14,len(t)))*np.exp(-t*16)
for j in range(4):
    sf.write(f'assets/kerala/pulse{j}.wav',drum(j),rate)
for name,dt in [('palms',.57),('tide',.43)]:
    song=np.zeros(round(rate*dt*48))
    for i in range(48):
        start=round(i*dt*rate)
        for offset in ([0,.5] if name=='tide' and i%4 else [0]):
            x=drum(i+int(offset*2))
            song[(np.arange(len(x))+start+round(rate*offset*dt))%len(song)]+=x*(.38 if offset else .68)
        t=np.arange(rate*2)/rate
        f=[294,370,440,587,494,440,370,330,294,440,370,330][i%12]
        v=np.sin(tau*(t*f+.016*np.sin(t*32)))
        x=(v*.26*np.exp(-3*t)+.19*np.sin(tau*t*[147,110,98,123][i//6%4])*np.exp(-2*t))*np.minimum(1,t*24)*np.minimum(1,(2-t)*15)
        song[(np.arange(len(t))+start)%len(song)]+=x
    with sf.SoundFile('assets/kerala/'+name+'.ogg','w',rate,1) as out:
        for i in range(0,len(song),4096):out.write(song[i:i+4096])

