"""Edit the nine original Sound recordings into the film's stereo soundtrack.

Requires Python 3, NumPy, FFmpeg and an MP3 encoder in FFmpeg.
The only sound sources are the lossless recordings under audio/stems.
Times are in seconds. Cues align the marked onset of a source with a picture frame.
"""
from pathlib import Path
from subprocess import run, PIPE
import argparse
import wave
import tempfile
import numpy as np

ROOT = Path(__file__).resolve().parents[1]
AUDIO = ROOT / 'audio'
RATE = 48000
DURATION = 64

def read(name):
    raw = run(['ffmpeg','-v','error','-i',str(AUDIO/'stems'/(name+'.flac')),
               '-ac','2','-ar',str(RATE),'-f','f32le','-'],stdout=PIPE,check=True)
    return np.frombuffer(raw.stdout,dtype='<f4').reshape((-1,2))

stems = {p.stem:read(p.stem) for p in (AUDIO/'stems').glob('*.flac')}

def ratio(db):
    return 10**(db/20)

def envelope(points):
    x,y = zip(*points)
    return np.interp(np.arange(RATE*DURATION)/RATE,x,y)[:,None]

# Let the recording breathe. The long hush is in the actual performance.
score = stems['score'] * envelope([(0,.89),(8,.91),(11,.83),(14,.94),(19,1.12),
    (23,1.04),(24,.89),(27,1),(36,1.31),(40,1.03),(47,1.07),(51,1.03),
    (53,1.16),(58,1.23),(63,.94),(64,0)])
mix = score.copy()
air = np.zeros_like(mix)
for start in (0,20,40,60):
    take = stems['air']
    n = min(len(take), len(air)-start*RATE)
    env = np.interp(np.arange(n)/RATE,[0,2,20,22],[0,1,1,0])
    air[start*RATE:start*RATE+n] += take[:n]*env[:,None]
air *= envelope([(0,4),(16,5.8),(24,4.2),(27,7),(29.9,4),(31,.63),(35,.52),
                 (36.5,4),(48,3.7),(50,5.6),(53,3),(62,3),(64,0)])
mix += air

def cue(name,region,at,db,pan=0,speed=1,edge=.012):
    """Trim and fade a recording, optionally retime, pan, set peak level and align."""
    start,hit,stop = region
    data = stems[name][round(start*RATE):round(stop*RATE)].copy()
    count=len(data)
    n=min(round(edge*RATE),count//2)
    data[:n]*=np.linspace(0,1,n)[:,None]
    data[-n:]*=np.linspace(1,0,n)[:,None]
    if speed!=1:
        pos=np.arange(0,count-1,speed)
        data=np.stack([np.interp(pos,np.arange(count),ch) for ch in data.T],axis=1)
    data*=ratio(db)/np.max(abs(data))
    data*=np.sqrt([1-pan,1+pan])
    i=round((at-(hit-start)/speed)*RATE)
    j=max(0,-i)
    i=max(0,i)
    end=min(len(mix),i+len(data)-j)
    mix[i:end]+=data[j:j+end-i]

# Contact points are the footfall times in src/blocking.js. Alternate takes.
steps=[(.17,.31,.79),(1.19,1.30,1.78),(2.61,2.72,3.15),(3.94,4.05,4.5),(5.13,5.225,5.82)]
def snow(i,at,db,pan=0,speed=1):
    cue('snow',steps[i%5],at,db,pan,speed,.044)

for i,at in enumerate([.48,.98,1.48,1.98,2.48,2.98,3.48,3.98]):
    snow([1,2,3,1,4,3,1,2][i],at,-22-(i%2),-.39+i*.041,1.08+.08*(i%3))
for i,at in enumerate([6.474,6.967,7.46,8.897,9.102,9.972,10.432]):
    snow([1,2,3,1,4,2,3][i],at,-17 if i==4 else -22,-.11,1.15 if i!=4 else .87)
snow(0,10.65,-24,-.13,.94)
snow(3,11.03,-22,-.08,1.26)
for i,at in enumerate([13.83,14.195,14.56,14.925]):
    snow(i,at,-35,-.43,1.27)
for i,at in enumerate([36.365,36.745,37.125,37.505]):
    snow(i+1,at,-24,-.23+i*.045,1.13)
for i,at in enumerate([47.838,48.20,48.563,48.925]):
    snow(i+1,at,-27,-.19,1.1)

# Icing, sprig, crumbs.
def tap(at,db=-17,pan=.22,speed=1):
    cue('tap',(.18,.25,.48),at,db,pan,speed)
def bell(at,db,pan):
    cue('bell',(0,.026,3.81),at,db,pan,1,.006)
def shimmer(at,db,pan):
    cue('chime',(0,.075,4.45),at,db,pan,1,.018)
tap(11.91,-19,.1,.78)
bell(12.13,-18,.13)
shimmer(12.19,-31,.12)
cue('cookie',(.25,.375,.77),13.012,-13,.24,1.13)
for i,at in enumerate([13.62,13.72,14.36,14.44,14.63]):
    tap(at,-26-(i%2)*3,.21+i*.055,1.45-.11*i)
# A little offscreen call. Preserve the natural phrasing of the bird recording.
def peep(at,db=-22,pan=.35,speed=1,kind=1):
    take=[(.71,.857,1.05),(.72,.857,1.94),(1.19,1.25,1.93)][kind]
    cue('robin',take,at,db,pan,speed)
def wings(at,db,pan=.33,speed=1,long=True):
    take=(2.24,2.43,3.98) if long else (.2,.32,1.26)
    cue('wing',take,at,db,pan,speed,.045)
peep(16.91,-21,.53,.94)
wings(18.88,-20,.53,1.44)
snow(3,19.64,-22,.41,1.48)
snow(2,20.31,-22,.19,1.53)
for i,at in enumerate([20.68,21,21.55,22.05,22.37,23.29]):
    tap(at,[-16,-17,-18,-18,-21,-18][i],.11-.041*i,[1.01,1.07,1.11,1.04,1.2,.88][i])
peep(23.72,-21,.13,1.06,0)
snow(1,24.47,-22,.33,1.27)
wings(24.48,-17,.32,1.22)
wings(25.34,-19,.25,1.08,False)
peep(25.61,-20,.26,1.11,2)
snow(4,26.495,-13,.33,.82)
snow(1,26.53,-17,.33,.78)
snow(2,27.93,-25,.1,.83)
wings(28.28,-25,.03,1.62,False)
peep(29.45,-29,0,.85,0)
# Nothing from 29.75 to the soft piano at 36.1 besides very faint air.
tap(38.23,-22,.14,.83)
cue('cookie',(.27,.373,.67),38.78,-18,.13,.7)
wings(39.69,-30,.24,1.44,False)
for i,at in enumerate([40.14,40.88]):
    snow(i+2,at,-25,.26,1.61)

# One taste, four eager bites, a grateful hop and a gentle pat.
for i,at in enumerate([42,43,43.50,44,44.45]):
    src=[(.25,.375,.77),(1.71,1.8,2.35),(4.25,4.37,4.69),(1.96,2.096,2.45),(.25,.375,.74)][i]
    cue('cookie',src,at,[-14,-17,-15,-16,-14][i],.16,[.97,1.19,1.08,1.09,1.38][i])
peep(42.36,-26,.29,1.05,0)
snow(1,45.19,-22,.27,1.27)
snow(2,45.92,-20,.15,1.33)
peep(46.59,-22,.16,.9,0)
wings(47.36,-15,.29,1.12)
wings(48.13,-24,.6,1.29,False)
peep(48.23,-25,.57,1.08,2)

# The offscreen reply and six separate landings.
peep(51.09,-21,-.38,.88)
peep(51.51,-24,.44,1.06,2)
for i,at in enumerate([53.07,53.49,53.94,54.31,54.83,55.26]):
    side=.31 if i%2 else -.16
    wings(at-.87,-25+i%2,side,1.36+.07*(i%3),i%2==0)
    snow(i+1,at,-24,side,1.58-i*.049)
    if i in (0,2,5):
        peep(at+.31,-26,side,.87+.27*(i%2),0)
wings(54.91,-23,.31,1.24)
snow(0,56.25,-23,.1,1.2)
bell(56.47,-16,.14)
shimmer(56.55,-24,.12)
peep(56.68,-22,.18,1.02)
snow(4,57.95,-20,-.34,.99)
peep(58.28,-25,.12,.94,0)
peep(59.45,-28,-.07,1.04,2)
peep(61.19,-27,.13,.91,0)

def export(output):
    # Use a single gain adjustment so the hush is preserved.
    peak=abs(mix).max()
    print(f'Mix peak before output trim {20*np.log10(peak):.2f} dBFS')
    pcm=np.rint(mix*(ratio(-2)/peak)*32767).astype('<i2')
    with tempfile.TemporaryDirectory() as tmp:
        path=Path(tmp)/'film.wav'
        with wave.open(str(path),'wb') as out:
            out.setparams((2,2,RATE,len(pcm),'NONE','not compressed'))
            out.writeframes(pcm.tobytes())
        cmd=['ffmpeg','-v','error','-y','-i',str(path),'-codec:a','libmp3lame','-q:a','2',str(output)]
        run(cmd,check=True)
        print(output.name,output.stat().st_size,'bytes')

if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('output',type=Path,nargs='?',default=AUDIO/'film.mp3')
    export(parser.parse_args().output)
