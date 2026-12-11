import json,pathlib,subprocess,re,math
p=pathlib.Path('episodes/EP-001-a-small-favor');m=json.loads((p/'asset-manifest.json').read_text());out=pathlib.Path('public/audio/production/ep001');out.mkdir(parents=True,exist_ok=True)
texts=['Hey, could you do me a small favor?','Sure.','Could you help me too?','Yeah.','Just one more thing…','No problem.','Hey, are you free?','Of course.'];starts=[.25,2.95,6.15,7.95,10.1,11.95,19.25,25]
cues=[]
for i,(start,text) in enumerate(zip(starts,texts),1):
 a=next(x for x in m if x['originalFilename'].endswith(f'ep001-v{i:02}.mp3'));trim=max(0,a['leadingSilence']-.045);tail=max(0,a['trailingSilence']-.1);duration=a['duration']-trim-tail
 cues.append(dict(kind='dialogue',path=a['importedPath'],start=start,trim=trim,duration=duration,gainDB=0,text=text,speaker='human' if i%2 else 'Almost-Human',file=f'ep001-v{i:02}.mp3'))
choices={'footstep-soft':1,'paper-attach':3,'paper-rustle':3,'neck-bend-light':4,'neck-bend-medium':4,'neck-bend-heavy':2,'burden-impact':3,'neck-settle-with-instruction':3}
for cat,times,peak in [('footstep-soft',[.79,1.59,2.09,17.85,18.4,18.75],-25),('paper-attach',[4.15,9.2,13.0],-18),('paper-rustle',[3.65,8.7,12.6,18.9],-29),('neck-bend-light',[4.4],-21),('neck-bend-medium',[9.45],-19),('neck-bend-heavy',[13.3],-17),('burden-impact',[13.1],-13),('neck-settle-with-instruction',[16.3],-26)]:
 for j,start in enumerate(times):
  variant=2 if cat=='footstep-soft' and j%2 else choices[cat]
  a=next(x for x in m if x['category']==cat and f'#{variant}-' in x['originalFilename']);trim=max(0,a['leadingSilence']-.008)
  duration=min(a['duration']-trim,20.3-start)
  cues.append(dict(kind='sfx',category=cat,variation=variant,path=a['importedPath'],start=start,trim=trim,duration=duration,gainDB=peak-a['peakDBFS'],selection='Provisional, signal-based; auditory creative review unavailable'))
(p/'audio-timeline.json').write_text(json.dumps({'fps':24,'frames':624,'cues':cues},indent=2));pathlib.Path('src/episodes/ep001-audio.json').write_text(json.dumps({'dialogue':[c for c in cues if c['kind']=='dialogue']},indent=2))
import array,wave
from pathlib import Path
rate=48000
samples=array.array('f',[0])*(rate*26)
for c in cues:
 c['startFrame']=round(c['start']*24);c['start']=c['startFrame']/24
 raw=subprocess.check_output(['ffmpeg','-v','error','-ss',str(c['trim']),'-i',c['path'],'-t',str(c['duration']),'-ar',str(rate),'-ac','1','-f','f32le','-'])
 decoded=array.array('f');decoded.frombytes(raw);gain=10**(c['gainDB']/20);offset=round(c['start']*rate)
 for j,value in enumerate(decoded):
  if offset+j>=len(samples):break
  fade=min(1,j/(rate*.005),max(0,(len(decoded)-j)/(rate*.015)))
  samples[offset+j]+=value*gain*fade
peak=max(abs(v) for v in samples);safety=min(1,.88/max(peak,1e-9))
pcm=array.array('h',(max(-32767,min(32767,round(v*safety*32767))) for v in samples))
with wave.open(str(out/'mix-unmastered.wav'),'wb') as w:w.setnchannels(1);w.setsampwidth(2);w.setframerate(rate);w.writeframes(pcm.tobytes())
(p/'audio-timeline.json').write_text(json.dumps({'fps':24,'frames':624,'preMixSafetyGain':safety,'cues':cues},indent=2))
Path('src/episodes/ep001-audio.json').write_text(json.dumps({'dialogue':[c for c in cues if c['kind']=='dialogue']},indent=2))
r=subprocess.run(['ffmpeg','-hide_banner','-i',str(out/'mix-unmastered.wav'),'-af','loudnorm=I=-16:TP=-1.5:LRA=14:print_format=json','-f','null','-'],capture_output=True,text=True);stats=json.JSONDecoder().raw_decode(r.stderr[r.stderr.rfind('{'):])[0];gain=min(-16-float(stats['input_i']),-1.5-float(stats['input_tp']))
subprocess.run(['ffmpeg','-v','error','-y','-i',str(out/'mix-unmastered.wav'),'-af',f'volume={gain}dB','-c:a','pcm_s24le',str(out/'mix.wav')],check=True)
(out/'mix-unmastered.wav').unlink()
r=subprocess.run(['ffmpeg','-hide_banner','-i',str(out/'mix.wav'),'-af','loudnorm=I=-16:TP=-1:LRA=14:print_format=json','-f','null','-'],capture_output=True,text=True);final=json.JSONDecoder().raw_decode(r.stderr[r.stderr.rfind('{'):])[0];(p/'mix-measurements.json').write_text(json.dumps({'constantMasterGainDB':gain,'measured':final},indent=2))
for a in m:
 a['selectedCues']=[{k:c[k] for k in ['start','trim','duration','gainDB']} for c in cues if c['path']==a['importedPath']]
 a['processing']='Original unchanged; cue trims and gains applied non-destructively to derived mix'
(p/'asset-manifest.json').write_text(json.dumps(m,indent=2));print(json.dumps({'dialogue':cues[:8],'mix':final},indent=2))

