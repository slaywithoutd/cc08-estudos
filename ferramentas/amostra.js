// Mostra questões em texto puro (sem gabarito) para conferência manual.
// Uso: node ferramentas/amostra.js <materia> <id1,id2,...> [--gabarito]
const fs = require('fs'), vm = require('vm'), path = require('path');
const [mat, ids, flag] = process.argv.slice(2);
const ctx = { window: {} }; ctx.window.window = ctx.window; vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(__dirname, '..', 'data', mat + '.js'), 'utf8'), ctx);
const m = ctx.window.DATA[mat];
const txt = (h) => String(h || '').replace(/<br\s*\/?>/g, '\n').replace(/<\/(p|li|tr|div|pre|h\d)>/g, '\n').replace(/<[^>]+>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/\n\s*\n+/g, '\n').trim();
const AR = ['I e II V, II justifica I', 'I e II V, II não justifica', 'I V, II F', 'I F, II V', 'I e II F'];
for (const id of ids.split(',')) {
  const q = m.questoes.find((x) => x.id === id);
  if (!q) { console.log('não achei', id); continue; }
  console.log(`\n### ${q.id} [${q.dificuldade}] ${q.topico}\n${txt(q.enunciado)}`);
  (q.alternativas || AR).forEach((a, i) => console.log(`  ${'ABCDE'[i]}) ${txt(a)}`));
  if (flag === '--gabarito') console.log(`  >> GABARITO ${'ABCDE'[q.correta]}`);
}
