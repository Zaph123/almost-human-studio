import zipfile, pathlib, subprocess,json,re,math,hashlib
root=pathlib.Path('.'); dest=root/'public/audio/source'; z=zipfile.ZipFile(r'C:\Users\PC\Downloads\almost-human-audio-assets.zip'); assert z.testzip() is None
manifest=[]
for entry in z.infolist():
 if entry.is_dir():continue
 rel=pathlib.PurePosixPath(entry.filename); assert '..' not in rel.parts
 target=dest/pathlib.Path(*rel.parts[1:]);target.parent.mkdir(parents=True,exist_ok=True);data=z.read(entry)
 if target.exists():assert target.read_bytes()==data
 else:target.write_bytes(data)
 probe=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_format','-show_streams','-of','json',str(target)]))
 run=subprocess.run(['ffmpeg','-v','info','-i',str(target),'-af','silencedetect=noise=-40dB:d=0.03,volumedetect','-f','null','-'],capture_output=True,text=True);assert run.returncode==0
 duration=float(probe['format']['duration']); starts=[float(x) for x in re.findall(r'silence_start: ([\d.]+)',run.stderr)];ends=[float(x) for x in re.findall(r'silence_end: ([\d.]+)',run.stderr)]
 leading=ends[0] if starts and starts[0]<.04 and ends else 0
 trailing=duration-starts[-1] if starts and (len(starts)>len(ends) or (ends and abs(ends[-1]-duration)<.1)) else 0
 peak=float(re.search(r'max_volume: ([\-\d.]+)',run.stderr)[1]);mean=float(re.search(r'mean_volume: ([\-\d.]+)',run.stderr)[1])
 manifest.append(dict(originalFilename=entry.filename,importedPath=target.as_posix(),provider='ElevenLabs (owner supplied)',licenseStatus='Unverified; internal review only',voiceIdentity='Voice 1.2 provisionally selected; dialogue voice IDs unverified',category=rel.parts[-2],duration=duration,leadingSilence=leading,trailingSilence=max(0,trailing),peakDBFS=peak,meanDBFS=mean,decodePassed=True,sha256=hashlib.sha256(data).hexdigest(),processing='Original unchanged'))
assert len(manifest)==50
p=root/'episodes/EP-001-a-small-favor';(p/'asset-manifest.json').write_text(json.dumps(manifest,indent=2))
print(json.dumps([m for m in manifest if m['category']=='ep001-dialogues'],indent=2))
