"""Record voice/<item id>.mp3 for every item whose text changed.

  pip install "sherpa-onnx<1.13" numpy      (also needs node and ffmpeg)
  Download and unpack kokoro-en-v0_19.tar.bz2 from
  https://github.com/k2-fsa/sherpa-onnx/releases/tag/tts-models
  python3 tools/make-voice.py path/to/kokoro-en-v0_19
"""
import hashlib, json, os, re, subprocess, sys
from multiprocessing import Pool

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT, INDEX = os.path.join(ROOT, 'voice'), os.path.join(ROOT, 'voice', 'index.json')
VOICE = 1  # af_bella
tts = None

def start(model):
    global tts
    import sherpa_onnx as s
    f = lambda n: os.path.join(model, n)
    kokoro = s.OfflineTtsKokoroModelConfig(model=f('model.onnx'), voices=f('voices.bin'), tokens=f('tokens.txt'), data_dir=f('espeak-ng-data'))
    tts = s.OfflineTts(s.OfflineTtsConfig(model=s.OfflineTtsModelConfig(kokoro=kokoro, num_threads=1)))

def record(job):
    import numpy as np
    name, text, digest = job
    parts = []
    for line in re.sub(r'(Step \d+\.)\n', r'\1 ', '\n'.join(text)).split('\n'):
        a = tts.generate(line, sid=VOICE, speed=0.95)
        if not len(a.samples): raise RuntimeError(f'{name}: nothing recorded for {line!r}')
        parts += [np.array(a.samples, dtype=np.float32), np.zeros(int(a.sample_rate * .22), dtype=np.float32)]
    path = os.path.join(OUT, name + '.mp3')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(a.sample_rate), '-ac', '1', '-i', '-', '-b:a', '32k', '-f', 'mp3', path + '.part'],
                   input=np.concatenate(parts).tobytes(), check=True)
    os.replace(path + '.part', path)
    return name, digest

if __name__ == '__main__':
    os.makedirs(OUT, exist_ok=True)
    done = json.load(open(INDEX)) if os.path.exists(INDEX) else {}
    items = json.loads(subprocess.check_output(['node', os.path.join(ROOT, 'tools', 'voice-text.js')]))
    jobs = [(n, t, hashlib.sha256('\n'.join(t).encode()).hexdigest()[:12]) for n, t in items]
    jobs = [j for j in jobs if done.get(j[0]) != j[2] or not os.path.exists(os.path.join(OUT, j[0] + '.mp3'))]
    names = {n for n, _ in items}
    for f in os.listdir(OUT):  # recordings of questions that no longer exist
        if f.endswith('.mp3') and f[:-4] not in names: os.remove(os.path.join(OUT, f))
    done = {n: d for n, d in done.items() if n in names}
    print(len(jobs), 'to record', flush=True)
    with Pool(max(1, os.cpu_count() or 1), start, (os.path.abspath(sys.argv[1]),)) as pool:
        for k, (name, digest) in enumerate(pool.imap_unordered(record, jobs), 1):
            done[name] = digest
            json.dump(dict(sorted(done.items())), open(INDEX, 'w'), indent=0)
            print(k, name, flush=True)
