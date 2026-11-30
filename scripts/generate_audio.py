#!/usr/bin/env python3
"""Generate the site's Mandarin narration using macOS speech and AAC encoding."""
import json, pathlib, subprocess, tempfile, re, os
root=pathlib.Path(__file__).resolve().parent.parent
seed_js=root/'dist/seed.js'
data=json.loads(seed_js.read_text(encoding='utf-8').removeprefix('const seed = ').removesuffix(';\n'))
out=root/'dist/assets/audio/v03'
out.mkdir(parents=True,exist_ok=True)
for poi in data['poi_spots']:
    for story in poi['stories']:
        for seg in story['segments']:
            sid=seg['segment_id']
            target=out/(sid+'.m4a')
            with tempfile.TemporaryDirectory(prefix='xiling-tts-') as temp:
                raw=pathlib.Path(temp)/'narration.aiff'
                subprocess.run(['say','-v','Tingting','-r','165','-o',str(raw),seg['oral_text']],check=True)
                info=subprocess.check_output(['afinfo',str(raw)],text=True)
                match=re.search(r'estimated duration:\s+([\d.]+) sec',info)
                if not match or float(match.group(1))<=0:
                    raise RuntimeError(f'{sid}: empty synthesis')
                tempout=pathlib.Path(temp)/'narration.m4a'
                subprocess.run(['afconvert','-f','m4af','-d','aac','-b','64000',str(raw),str(tempout)],check=True)
                if tempout.stat().st_size<1000:
                    raise RuntimeError(f'{sid}: empty encoded audio')
                os.replace(tempout,target)
                seg['audio_url']='/assets/audio/v03/'+sid+'.m4a'
                seg['audio_status']='ready'
                seg['duration_sec']=round(float(match.group(1)),2)
                print(sid,seg['duration_sec'],target.stat().st_size,flush=True)
seed_js.write_text('const seed = '+json.dumps(data,ensure_ascii=False,indent=2)+';\n',encoding='utf-8')
