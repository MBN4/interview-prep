// Prints [[item id, [sentence, ...]], ...] as JSON: what the Listen button says. It reuses the code in app.js, so the two cannot drift apart.
const fs = require('fs'), path = require('path'), root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8'), app = read('app.js');
const cut = (a, b) => { const i = app.indexOf(a), j = app.indexOf(b, i); if (i < 0 || j < 0) throw new Error('app.js changed: cannot find ' + a); return app.slice(i, j); };
const src = ['questions.js', 'labs.js', 'more.js', 'easy.js', 'deep.js', 'ai-era.js'].map(read).join('\n') + cut('const ALL = {}', 'const KIND =') + cut('const SPOKEN', 'let talk = null;');
process.stdout.write(JSON.stringify(new Function(src + ';return LIST.map(x => [x.id, script(x)])')()));
