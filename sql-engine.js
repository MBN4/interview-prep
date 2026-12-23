// Runs in a worker, or in the page when workers are blocked. Needs sql-asm.js loaded first.
self.sqlRun = async (schema, seeds, query, solution) => {
  self.$sql ??= await self.initSqlJs();
  const one = (seed, q) => { const db = new self.$sql.Database(); try { db.run(schema + seed); const r = db.exec(q).pop(); return { columns: r?.columns ?? [], values: (r?.values ?? []).slice(0, 200) }; } finally { db.close(); } };
  const mine = one(seeds[0], query);
  return { mine, pairs: seeds.map(s => [one(s, query), one(s, solution)]) };
};
if (typeof importScripts === 'function') {
  importScripts('sql-asm.js');
  self.onmessage = async ({ data: d }) => { try { postMessage({ ok: await self.sqlRun(...d) }); } catch (e) { postMessage({ err: String(e.message || e) }); } };
  self.initSqlJs().then(s => { self.$sql = s; postMessage({ ready: 1 }); }, e => postMessage({ fail: String(e) }));
}
