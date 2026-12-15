"""Synthesize original short impact, guard and air sounds."""
import numpy as np
from scipy.signal import butter, sosfilt
import soundfile as sf
rate=44100
t=np.arange(15435)/rate
noise=np.random.default_rng(478).normal(size=len(t))
def band(freq):
    return sosfilt(butter(2,freq,fs=rate,output="sos",btype="bandpass"),noise)
def cue(name,x):
    sf.write("assets/kerala/"+name+".wav",x*.86/max(abs(x)),rate)
cue("impact",np.sin(6.283*(68*t-.92*np.exp(-85*t)))*np.exp(-17*t)+band([250,3900])*np.exp(-42*t))
cue("swish",band([480,2200])*np.exp(-((t-.086)/.048)**2))
cue("parry",sum(np.sin(6.283*f*t)*np.exp(-t*20) for f in (805,1231,1537))+noise*np.exp(-90*t))
