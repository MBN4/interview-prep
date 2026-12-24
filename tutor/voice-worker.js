// Turns sentences into speech inside the browser, so no voice has to be installed on the computer.
import * as ort from './ort.wasm.min.mjs';
import { phonemize } from './phonemizer.js';
ort.env.wasm.numThreads = 1; ort.env.wasm.wasmPaths = new URL('./', import.meta.url).href;
const ready = (async () => {
  const c = await (await fetch(new URL('voice.json', import.meta.url))).json();
  return [c, await ort.InferenceSession.create(new URL('voice.onnx', import.meta.url).href, { executionProviders: ['wasm'] })];
})();
ready.then(() => postMessage({ ready: true }), e => postMessage({ dead: String(e) }));
let chain = Promise.resolve();
onmessage = ({ data }) => { chain = chain.then(() => say(data)).catch(e => postMessage({ id: data.id, error: String(e) })); };
async function say({ id, text, speed }) {
  const [c, s] = await ready, ids = [1, 0];
  for (const m of text.matchAll(/([^,.;:!?]+)([,.;:!?]*)/g)) {   // the phonemizer drops punctuation, but the voice needs it for pauses
    if (!m[1].trim()) continue;
    const ph = (await phonemize(m[1].trim(), 'en')).join(' ') + (m[2][0] || '') + ' ';
    for (const ch of ph.normalize('NFD')) if (ch in c.ids) ids.push(c.ids[ch], 0);
  }
  ids.push(2);
  if (ids.length < 5) return postMessage({ id, audio: new Float32Array(0), rate: c.rate });
  const out = await s.run({ input: new ort.Tensor('int64', BigInt64Array.from(ids, BigInt), [1, ids.length]), input_lengths: new ort.Tensor('int64', BigInt64Array.of(BigInt(ids.length)), [1]), scales: new ort.Tensor('float32', Float32Array.of(c.scales[0], c.scales[1] / speed, c.scales[2]), [3]) });
  const audio = Float32Array.from(Object.values(out)[0].data);
  postMessage({ id, audio, rate: c.rate }, [audio.buffer]);
}
