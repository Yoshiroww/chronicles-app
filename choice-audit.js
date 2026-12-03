// Run in your project folder:  node choice-audit.js
// A choice "matters" if later content reacts to it: it has a recap sentence, its option id is used in a `when`,
// one of its flags is checked with 'flag:name', or a character it changes is checked with 'rel:Name'.
const fs = require('fs'), path = require('path');
const skip = ['app.js', 'i18n.js', 'choice-audit.js'];
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => {
  const f = path.join(d, e.name);
  return e.isDirectory() ? (e.name === 'node_modules' ? [] : walk(f)) : (e.name.endsWith('.js') && !skip.includes(e.name) ? [f] : []);
});
const files = walk('.');
const all = files.map(f => fs.readFileSync(f, 'utf8')).join('\n');
const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const used = id => (all.match(new RegExp("'" + esc(id) + "'", 'g')) || []).length > 1;
const flagUsed = fl => new RegExp("'!?flag:" + esc(fl) + "'").test(all);
const relUsed = nm => new RegExp("'!?rel:" + esc(nm) + "[<>=]").test(all);
let total = 0, dead = 0;
for (const f of files) {
  const rows = [];
  fs.readFileSync(f, 'utf8').split(/\r?\n/).forEach((ln, i) => {
    if (!ln.includes('globalPct')) return;
    const id = (ln.match(/id:\s*'([^']+)'/) || [])[1]; if (!id) return;
    const flags = ((ln.match(/flags:\s*\[([^\]]*)\]/) || [])[1] || '').split(',').map(x => x.replace(/['"\s]/g, '')).filter(Boolean);
    const rels = Object.keys(Object.fromEntries(((ln.match(/\brel:\s*\{([^}]*)\}/) || [])[1] || '').split(',').map(x => x.split(':')).filter(x => x[0].trim()).map(x => [x[0].trim(), 1])));
    const ok = /\brecap:/.test(ln) || used(id) || flags.some(flagUsed) || rels.some(relUsed);
    rows.push({ line: i + 1, id, ok });
  });
  if (!rows.length) continue;
  const d = rows.filter(r => !r.ok); total += rows.length; dead += d.length;
  console.log(`\n${f}: ${rows.length - d.length}/${rows.length} choices matter`);
  d.forEach(r => console.log(`   no consequence yet: ${r.id} (line ${r.line})`));
}
console.log(`\nTOTAL: ${total - dead}/${total} choices have a consequence. ${dead} still need one.`);
