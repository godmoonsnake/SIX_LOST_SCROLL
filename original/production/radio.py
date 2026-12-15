"""Process the temporary Microsoft George read produced by radio.ps1."""
import soundfile as sf
import numpy as np
from scipy.signal import butter, sosfilt, resample_poly
x, rate = sf.read("test-results/radio.wav")
x = resample_poly(x, 11, 10)
x = np.pad(x,(rate//6,rate//10))
t = np.arange(len(x))/rate
noise = np.random.default_rng(19).standard_normal(len(x))
x = np.tanh(x*5) + noise*(.011+.062*((t<.12)|(t>t[-1]-.09)))
x = sosfilt(butter(3,[285,3150],fs=rate,btype="bandpass",output="sos"),x)
sf.write("assets/hampi/audio/radio.wav",.86*x/np.max(abs(x)),rate)
