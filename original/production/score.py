"""Render original Hampi audition masters and runtime cues."""
from pathlib import Path
import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt, resample_poly
import json, math

masters=Path('art-direction/hampi/audio')
runtime=Path('assets/hampi/audio')
for folder in (masters,runtime):
    folder.mkdir(exist_ok=True)
rate=48000
rng=np.random.default_rng(31)
tau=2*np.pi
catalog={}
def time(seconds):
    return np.arange(round(seconds*rate))/rate

def export(name,x,caption,level=.65,loop=False):
    x=x*level/max(abs(x).max(),.001)
    sf.write(masters/(name+'.wav'),x,rate,subtype='PCM_24')
    file=name+('.ogg' if loop else '.wav')
    with sf.SoundFile(runtime/file,'w',rate,1) as output:
        for start in range(0,len(x),4096):
            output.write(x[start:start+4096])
    check,r=sf.read(runtime/file)
    assert len(check)==len(x) and r==rate and .01<abs(check).max()<.99
    catalog[name]=dict(file=file,seconds=round(len(x)/rate,4),loop=loop,caption=caption,peak=round(abs(check).max(),3))

def voice(freq,length,flute=False):
    t=time(length)
    phase=t*freq+.017*np.sin(tau*t*5)
    if flute:
        y=np.sin(tau*phase)+.14*np.sin(2*tau*phase)
        return y*np.minimum(t/.045,1)*np.minimum((length-t)/.14,1)*np.exp(-1.1*t)
    y=sum(amp*np.sin(tau*phase*h)*np.exp(-t*(2+h)) for h,amp in [(1,1),(2,.38),(3.01,.28),(4.96,.16),(6,.08)])
    return y*np.minimum(t/.004,1)*np.minimum((length-t)/.08,1)

def place(track,sound,start):
    i=round(start*rate)
    size=min(len(track)-i,len(sound))
    track[i:i+size]+=sound[:size]
    if size<len(sound):
        track[:len(sound)-size]+=sound[size:]

notes=[293.665,369.994,440,587.33]
for name,n in zip(['elephant','peacock','lion','bull'],notes):
    export(name,voice(n,1.3),name.title()+' pillar rings')
    export('hum-'+name,voice(n,.52,True),'Chotu sings the '+name+' note')
for size in [3,4,5]:
    phrase=time(.65*size)*0
    for j,k in enumerate([0,2,1,3,0][:size]):
        place(phrase,voice(notes[k],.52,True),j*.65)
    export('chotu-'+str(size),phrase,'Chotu sings '+str(size)+' notes')

def filtered(seconds,lo,hi):
    t=time(seconds)
    return sosfilt(butter(3,[lo,hi],fs=rate,btype='bandpass',output='sos'),rng.normal(size=len(t)))
for name,beat in [('explore',.625),('chase',.4)]:
    song=time(beat*32)*0
    for j in range(32):
        bass=[146.83,110,130.81,98][j//8]
        place(song,.38*voice(bass,1.6),j*beat)
        if j%8 in (0,2,3,5,6):
            pitch=[0,0,2,1,0,3,2,0][j%8]
            place(song,.65*voice(notes[pitch]*(1 if j<24 else .74915),beat*1.65,True),j*beat)
        for k in range(2 if name=='chase' else 1):
            t=time(.27)
            drum=np.sin(tau*(t*(80+68*k)+2*(1-np.exp(-t*38))))*np.exp(-16*t)
            place(song,(.48 if name=='chase' else .18)*drum,(j+k*.5)*beat)
    place(song,song.copy()*.16,.27)
    export(name,song,'Meera’s theme • '+name,.38,True)

for name,d,f,txt in [('step-a',.2,730,'Boot on stone'),('step-b',.19,610,'Second footstep'),('land',.44,330,'Landing'),('stone',1.65,450,'Stone rolls'),('door',1.95,260,'Passage opens'),('slide',.5,1800,'Slide'),('break',.82,2600,'Stone cracks')]:
    t=time(d)
    x=filtered(d,65,f)*np.minimum(t/.009,1)*np.minimum((d-t)/.1,1)
    x*=.75+.23*np.sin(61*t) if d>1 else np.exp(-5*t/d)
    export(name,x,txt,.52)
for name,a,b,d in [('jump',240,770,.32),('echo',720,120,.92),('ui',587,880,.13),('retry',392,247,.38)]:
    t=time(d)
    x=np.sin(tau*(a*t+(b-a)*t*t/(2*d)))*np.sin(np.pi*t/d)**2
    if name=='echo':
        x=np.pad(x,(0,24000))
        x+=.45*np.roll(x,9600)+.24*np.roll(x,19200)
    export(name,x,name.title(),.39)
reward=time(2.6)*0
for j,n in enumerate([293.665,369.994,440,587.33,880]):
    place(reward,voice(n,1.6),j*.18)
export('reward',reward,'Scroll obtained')
air=filtered(12,180,1450)
fade=np.sin(np.linspace(0,np.pi,len(air)))**2
export('wind',air*fade+np.roll(air,len(air)//2)*(1-fade),'Wind in the ruins',.1,True)
x,sr=sf.read(masters.parent/'dadu-temp.wav')
x=resample_poly(x,rate//math.gcd(sr,rate),sr//math.gcd(sr,rate))
export('dadu-temp',x,Path('assets/hampi/dadu.txt').read_text().strip(),.8)
(runtime/'cues.json').write_text(json.dumps(catalog,indent=2),encoding='utf8')
print(len(catalog),catalog['dadu-temp'])
