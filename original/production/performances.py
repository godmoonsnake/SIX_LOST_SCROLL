"""Trim the approved local reads and export animation curves at 40 Hz."""
import json
import soundfile as sf
import numpy as np
from pathlib import Path
from scipy.signal import butter,sosfilt,resample_poly
from scipy.ndimage import gaussian_filter1d
root=Path("assets/hampi/audio")
curves={}
for n,limit in dict(question=3.7,reflection=3.65,resolve=4.04,mynah=3.35,couriers=5.36,promise=3.67).items():
 x,s=sf.read("test-results/"+n+".wav")
 active=np.flatnonzero(abs(x)>.007)
 x=x[max(0,active[0]-int(.07*s)):active[-1]+int(.13*s)]
 ratio=min(limit*s/len(x),.91 if n=="mynah" else 1)
 x=resample_poly(x,round(ratio*1000),1000)
 x=sosfilt(butter(2,95,fs=s,btype='highpass',output='sos'),x)
 x=.85*np.tanh(x*.134/np.std(x))
 v=x.copy()
 if n in ['promise','couriers','reflection']:
  for lag,mix in [(.076,.09),(.142,.053),(.181,.041)]:
   i=int(lag*s)
   x[i:]+=mix*v[:-i]
 x[-150:]*=np.linspace(1,0,150)
 sf.write(root/(n+".wav"),x,s)
 level=np.array([np.sqrt(np.mean(y*y)) for y in np.array_split(v,round(len(v)*40/s))])
 curves[n]=np.round(gaussian_filter1d(np.clip((level-.005)/.17,0,1),.78)*100).astype(int).tolist()
 print(n,round(len(x)/s,2),s)
Path("content/performance.json").write_text(json.dumps(curves))
