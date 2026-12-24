# Full stack interview prep

An animated study app for full stack developer interviews. A 3D tower shows 15 topics as floors that fill with yellow as you master them.

- Study plan for 7, 14 or 30 days, or up to your interview date
- 155 open questions with model answers, and 69 quiz questions, including AI coding tools, agents and MCP
- A plain-language explanation with an everyday example for every question, problem and design
- Listen to any explanation, with pause and three speeds
- 50 coding problems and 15 SQL problems that run in the browser
- 12 system design exercises and 8 animated explainers
- STAR story builder and a timed mock interview

## Run it

There is no build step and nothing to install. Serve the folder with any static server:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000. It also works on static hosts such as GitHub Pages.

## Files

| File | What it holds |
|---|---|
| `index.html`, `style.css` | Page and styles |
| `app.js` | Views, study plan, practice sessions, saved progress |
| `tower.js` | The 3D tower (three.js) |
| `questions.js` | Main question bank |
| `labs.js` | Coding problems, system design and explainers |
| `more.js` | OOP and AI topics, more problems, SQL problems |
| `ai-era.js` | Topics on AI coding tools, agents and MCP, with their explanations |
| `tutor/teacher.js` | The Teacher page: talks to a model on the user's computer (Ollama, LM Studio or any OpenAI-style server), using the app's own notes |
| `tutor/voice-worker.js` and the other files in `tutor/` | A voice that runs inside the browser |
| `plain.js` | Each question in other words, a one-line answer, hard words, an example per coding problem |
| `easy.js`, `deep.js` | Plain-language explanations and step-by-step details, by item id |
| `voice/` | A recording of each explanation |
| `tools/` | Makes the recordings. Run `make-voice.py` after changing any text; it only records what changed |
| `sql-engine.js` | Runs SQL queries in a worker |
| `three.min.js`, `sql-asm.js` | Third-party libraries |

Add new questions at the end of a topic's list. Saved progress uses their position. Give each new item an entry in `easy.js` and, for open questions, `deep.js` and `plain.js`. To hide an outdated question, add its id to `RETIRED` in `app.js`.

## Hosted on claude.ai or on your own

Progress is saved in the browser. Feedback from Claude, voice answers and saving to an account only work in the claude.ai version. Their buttons stay hidden elsewhere.

## Third-party code

- Recordings made with the [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M) 0.19 voice model, Apache 2.0
- [three.js](https://threejs.org) 0.149.0, MIT (notice in the file)
- [sql.js](https://github.com/sql-js/sql.js) 1.10.3, MIT (`licenses/sql.js-LICENSE.txt`)
