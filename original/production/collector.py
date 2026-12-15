"""Original six-note battle loop for the Last Library."""
import numpy as np
import soundfile as sf
rate=44100
t=np.arange(rate*2)/rate
rng=np.random.default_rng(157)
song=np.zeros(round(rate*.25*128))
for i in range(128):
    f=[147,165,174,220,233,220,196,165,147,174,220,294,277,233,220,165][i%16]
    phase=2*np.pi*f*t
    pulse=np.sin(2*np.pi*(68*t-.8*np.exp(-37*t)))*np.exp(-11*t)
    drum=(np.sin(2*np.pi*156*t)+rng.normal(0,.47,len(t)))*np.exp(-20*t)
    bass=np.sin(phase/2)*np.exp(-3*t)
    lead=sum(np.sin(phase*j+.09*np.sin(35*t))/j for j in range(1,6))*np.exp(-4*t)
    bells=(np.sin(3*phase)+.4*np.sin(4.81*phase))*np.exp(-2.7*t)
    phrase=.22*bass+.39*pulse*(i%4 in (0,3))+.17*drum*(i%4==2 or i%16==15)+.21*lead*(i%2==0 or i>63)+.12*bells*(i%8 in (0,6))
    for j in range(3):
        song[(np.arange(rate*2)+round(rate*(i*.25+j*.375)))%len(song)]+=phrase*.24**j
with sf.SoundFile('assets/konark/reckoning.ogg','w',rate,1) as out:
    for i in range(0,len(song),4096):out.write(song[i:i+4096])
