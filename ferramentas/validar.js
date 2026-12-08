// Confere os arquivos de data/*.js sem abrir o navegador.
// Uso: node ferramentas/validar.js [id-da-materia ...]
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');
const ORDEM = ['programacao', 'arquitetura', 'embarcados', 'matematica', 'design', 'negocios', 'lideranca'];
const MINIMO = { programacao: 30, arquitetura: 25, embarcados: 20, matematica: 25, design: 12, negocios: 10, lideranca: 10 };
const DIFS = ['fácil', 'média', 'difícil'];
const FORMATOS = ['multipla', 'assercao-razao', 'afirmativas', 'codigo', 'vf-soma'];

const pedidos = process.argv.slice(2);
let erros = 0, avisos = 0;
const erro = (m) => { erros++; console.log('  ERRO  ' + m); };
const aviso = (m) => { avisos++; console.log('  aviso ' + m); };

function carregar(arquivo) {
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  const codigo = fs.readFileSync(arquivo, 'utf8');
  vm.runInContext(codigo, ctx, { filename: arquivo });
  return ctx.window.DATA || {};
}

// Checagem simples de tags que precisam fechar.
function htmlBalanceado(html, onde) {
  if (typeof html !== 'string') return;
  const semCodigo = html.replace(/<!--[\s\S]*?-->/g, '');
  const tags = ['div', 'svg', 'table', 'ul', 'ol', 'pre', 'code', 'figure', 'g', 'p', 'span', 'tr', 'td', 'th', 'text', 'details', 'section', 'b', 'strong', 'em'];
  for (const t of tags) {
    const abre = (semCodigo.match(new RegExp('<' + t + '(\\s[^>]*)?(?<!/)>', 'g')) || []).length;
    const fecha = (semCodigo.match(new RegExp('</' + t + '>', 'g')) || []).length;
    if (abre !== fecha) aviso(`${onde}: <${t}> abre ${abre}x e fecha ${fecha}x`);
  }
  if (/<script/i.test(html)) erro(`${onde}: não use <script> dentro do HTML (use o campo script do deck)`);
}

const idsGlobais = new Set();
function idUnico(id, onde) {
  if (!id) return erro(`${onde}: sem id`);
  if (idsGlobais.has(id)) erro(`${onde}: id repetido "${id}"`);
  idsGlobais.add(id);
}

const lista = pedidos.length ? pedidos : [...ORDEM, 'discursivas'];
const resumo = [];

for (const id of lista) {
  const arquivo = path.join(raiz, 'data', id + '.js');
  console.log(`\n== ${id} ==`);
  if (!fs.existsSync(arquivo)) { aviso('arquivo não existe ainda'); continue; }
  let DATA;
  try { DATA = carregar(arquivo); } catch (e) { erro('não carrega: ' + e.message); continue; }

  if (id === 'discursivas') {
    const ds = DATA.discursivas;
    if (!Array.isArray(ds)) { erro('window.DATA.discursivas não é lista'); continue; }
    for (const d of ds) {
      const onde = d.id || '(sem id)';
      idUnico(d.id, onde);
      if (!d.titulo || !d.contexto) erro(`${onde}: falta titulo/contexto`);
      htmlBalanceado(d.contexto, onde + '.contexto');
      if (!Array.isArray(d.itens) || d.itens.length !== 3) { erro(`${onde}: precisa de 3 itens (a, b, c)`); continue; }
      let soma = 0;
      d.itens.forEach((it, i) => {
        if (it.letra !== 'abc'[i]) erro(`${onde}: item ${i} deveria ter letra "${'abc'[i]}"`);
        if (!it.enunciado || !it.esperado || !it.area) erro(`${onde}.${it.letra}: falta enunciado/esperado/area`);
        htmlBalanceado(it.enunciado, `${onde}.${it.letra}.enunciado`);
        htmlBalanceado(it.esperado, `${onde}.${it.letra}.esperado`);
        if (!Array.isArray(it.rubrica) || !it.rubrica.length) erro(`${onde}.${it.letra}: sem rubrica`);
        else for (const r of it.rubrica) {
          if (!r.criterio || typeof r.pontos !== 'number') erro(`${onde}.${it.letra}: critério mal formado`);
          soma += r.pontos || 0;
        }
      });
      if (Math.abs(soma - 10) > 1e-9) erro(`${onde}: rubrica soma ${soma}, deveria somar 10`);
    }
    console.log(`  ${ds.length} cenários`);
    resumo.push(['discursivas', ds.length, '', '', '']);
    continue;
  }

  const m = DATA[id];
  if (!m) { erro(`window.DATA.${id} não definido`); continue; }
  for (const c of ['id', 'nome', 'curto', 'peso', 'cor', 'semanas', 'resumos', 'decks', 'questoes'])
    if (m[c] === undefined) erro(`falta o campo ${c}`);
  if (m.id !== id) erro(`id "${m.id}" diferente do arquivo "${id}"`);

  const semanasValidas = new Set((m.semanas || []).map((s) => s.n));
  for (const r of m.resumos || []) {
    const onde = r.id || '(resumo sem id)';
    idUnico(r.id, onde);
    for (const c of ['semana', 'topico', 'titulo', 'html']) if (r[c] === undefined) erro(`${onde}: falta ${c}`);
    if (!semanasValidas.has(r.semana)) aviso(`${onde}: semana ${r.semana} não está em semanas[]`);
    htmlBalanceado(r.html, onde);
    if ((r.html || '').length < 800) aviso(`${onde}: resumo curto (${(r.html || '').length} caracteres)`);
  }

  for (const d of m.decks || []) {
    const onde = d.id || '(deck sem id)';
    idUnico(d.id, onde);
    if (!d.titulo || !Array.isArray(d.slides) || !d.slides.length) erro(`${onde}: falta titulo ou slides`);
    (d.slides || []).forEach((s, i) => {
      if (!s.html) erro(`${onde} slide ${i + 1}: sem html`);
      htmlBalanceado(s.html, `${onde} slide ${i + 1}`);
    });
    if (d.script && typeof d.script !== 'function') erro(`${onde}: script não é função`);
  }

  const letras = [0, 0, 0, 0, 0];
  const porDif = {};
  for (const q of m.questoes || []) {
    const onde = q.id || '(questão sem id)';
    idUnico(q.id, onde);
    for (const c of ['semana', 'topico', 'dificuldade', 'formato', 'enunciado', 'correta', 'comentarios'])
      if (q[c] === undefined) erro(`${onde}: falta ${c}`);
    if (!DIFS.includes(q.dificuldade)) erro(`${onde}: dificuldade "${q.dificuldade}" inválida`);
    if (!FORMATOS.includes(q.formato)) erro(`${onde}: formato "${q.formato}" inválido`);
    if (q.formato === 'assercao-razao') {
      if (q.alternativas) aviso(`${onde}: asserção-razão não precisa de alternativas (o site usa as padrão)`);
      if (!/PORQUE/.test(q.enunciado || '')) aviso(`${onde}: asserção-razão sem "PORQUE" no enunciado`);
    } else if (!Array.isArray(q.alternativas) || q.alternativas.length !== 5) erro(`${onde}: precisa de 5 alternativas`);
    if (!Number.isInteger(q.correta) || q.correta < 0 || q.correta > 4) erro(`${onde}: correta deve ser 0..4`);
    else letras[q.correta]++;
    if (!Array.isArray(q.comentarios) || q.comentarios.length !== 5) erro(`${onde}: precisa de 5 comentários`);
    else q.comentarios.forEach((c, i) => { if (!c || c.length < 15) aviso(`${onde}: comentário ${'ABCDE'[i]} muito curto`); });
    if (!semanasValidas.has(q.semana)) aviso(`${onde}: semana ${q.semana} não está em semanas[]`);
    htmlBalanceado(q.enunciado, onde);
    (q.alternativas || []).forEach((a, i) => htmlBalanceado(a, `${onde} alt ${'ABCDE'[i]}`));
    porDif[q.dificuldade] = (porDif[q.dificuldade] || 0) + 1;
  }
  const nq = (m.questoes || []).length;
  if (MINIMO[id] && nq < MINIMO[id]) erro(`só ${nq} questões; mínimo ${MINIMO[id]}`);
  const max = Math.max(...letras), min = Math.min(...letras);
  if (nq >= 10 && max > 2.2 * Math.max(1, min) && max - min > 3) aviso(`gabarito concentrado: A-E = ${letras.join('/')}`);
  console.log(`  ${m.resumos.length} resumos · ${m.decks.length} decks · ${nq} questões (A-E ${letras.join('/')}; ${Object.entries(porDif).map(([k, v]) => k + ' ' + v).join(', ')})`);
  resumo.push([id, nq, m.resumos.length, m.decks.length, letras.join('/')]);
}

console.log('\n== Total ==');
for (const [id, q, r, d] of resumo) console.log(`  ${id.padEnd(12)} ${String(q).padStart(3)} questões ${r !== '' ? `· ${r} resumos · ${d} decks` : 'cenários'}`);
console.log(`\n${erros} erro(s), ${avisos} aviso(s)`);
process.exit(erros ? 1 : 0);
