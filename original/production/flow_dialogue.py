"""Rebuild the eight English cues and facial envelopes from supplied Flow MP3s."""
import sys,json
from pathlib import Path
import soundfile as sf,numpy as np
from scipy.signal import butter,sosfilt
from scipy.ndimage import gaussian_filter1d
src=Path(sys.argv[1])
out=Path('assets/hampi/audio')
rate=44100
def load(name):
 x,r=sf.read(src/(name+'.mp3'))
 assert r==rate
 return x.mean(axis=1) if x.ndim==2 else x
def clip(x,a,b):
 y=x[round(a*rate):round(b*rate)].copy()
 fade=np.linspace(0,1,160)
 y[:160]*=fade;y[-160:]*=fade[::-1]
 return y
def silence(t):return np.zeros(round(t*rate))
m=load('Meera')
d=load('Dada')
# Preserve the pauses for the journal insert and the shot of Meera listening.
dadu=silence(18.55)
for start,a,b in [(0,0,3.32),(4,3.48,5.99),(7.2,6.05,8.84),(13.4,8.9,11.95),(17,12.05,13.4)]:
 y=clip(d,a,b)
 dadu[round(rate*start):round(rate*start)+len(y)]=y
reads={'question':clip(m,0,2.52),'reflection':clip(m,2.72,5.12),'resolve':clip(m,5.32,13),'mynah':load('Mynah'),'couriers':load('Narrator'),'promise':load('Monk'),'radio':load('Collector'),'dadu-temp':dadu}
curves={}
for name,x in reads.items():
 x=sosfilt(butter(2,72,fs=rate,btype='highpass',output='sos'),x)
 if name=='radio':
  x=sosfilt(butter(2,[240,4400],btype='bandpass',fs=rate,output='sos'),x)
  x=np.concatenate([silence(.12),x,silence(.08)])
 x=x*min(.93/max(abs(x)),.134/np.sqrt(np.mean(x[abs(x)>.009]**2)))
 sf.write(out/(name+'.wav'),x,rate,subtype='PCM_16')
 print(name,round(len(x)/rate,3),round(max(abs(x)),3))
 if name not in ('radio','dadu-temp'):
  level=np.array([np.sqrt(np.mean(y*y)) for y in np.array_split(x,round(len(x)*40/rate))])
  curves[name]=np.round(gaussian_filter1d(np.clip((level-.005)/np.percentile(level,90),0,1),.78)*100).astype(int).tolist()
Path("content/performance.json").write_text(json.dumps(curves))
text="Meera, if you're hearing this, they've found me. The six scrolls of Nalanda are real. Together, they lead to the Last Library. You cannot let him have it. Follow the journal. I'm sorry, my dear."
(out.parent/'dadu.txt').write_text(text)
cues=json.loads((out/'cues.json').read_text(encoding='utf-8-sig'))
cues['dadu-temp'].update(seconds=18.55,caption=text,peak=round(max(abs(x)),4))
(out/'cues.json').write_text(json.dumps(cues,indent=2)+'\n')
