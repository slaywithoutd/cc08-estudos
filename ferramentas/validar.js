// Confere os arquivos de data/*.js sem abrir o navegador.
// Uso: node ferramentas/validar.js [id-da-materia ...]
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const raiz = path.join(__dirname, '..');
const ORDEM = ['programacao', 'arquitetura', 'embarcados', 'matematica', 'design', 'negocios', 'lideranca'];
const MINIMO = { programacao: 30, arquitetura: 25, embarcados: 20, matematica: 20, design: 12, negocios: 10, lideranca: 10 };
const DIFS = ['fácil', 'média', 'difícil'];
const FORMATOS = ['multipla', 'assercao-razao', 'afirmativas', 'codigo', 'vf-soma'];

const pedidos = process.argv.slice(2);
let erros = 0, avisos = 0;
const erro = (m) => { erros++; console.log('  ERRO  ' + m); };
const aviso = (m) => { avisos++; console.log('  aviso ' + m); };

// Carrega a matéria e, se existirem, data/aulas/<id>.js e data/questoes/<id>.js no mesmo contexto
// (estes completam window.DATA.<id> com aulas, glossário e as questões novas).
function carregar(arquivo, extras = []) {
  const ctx = { window: {}, console };
  ctx.window.window = ctx.window;
  vm.createContext(ctx);
  for (const a of [arquivo, ...extras]) {
    if (!fs.existsSync(a)) continue;
    vm.runInContext(fs.readFileSync(a, 'utf8'), ctx, { filename: a });
  }
  return ctx.window.DATA || {};
}
// Referências a aula, slide, autoestudo ou professor não têm lugar num enunciado de prova.
const ABSOLUTO = /(?<![\p{L}])(sempre|nunca|jamais|exclusivamente|garante|garantem|elimina|eliminam|impossível|totalmente|completamente|qualquer)(?![\p{L}])/iu;
const CITA =/(?<![\p{L}])(aulas?|autoestudo|slides?|professora?|prof\.|em sala|visto em|vimos)(?![\p{L}])/iu;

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
  try { DATA = carregar(arquivo, [path.join(raiz, 'data', 'aulas', id + '.js'), path.join(raiz, 'data', 'questoes', id + '.js')]); } catch (e) { erro('não carrega: ' + e.message); continue; }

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
  for (const c of ['id', 'nome', 'curto', 'peso', 'cor', 'semanas', 'decks', 'questoes'])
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

  // ---- aulas (deck da matéria inteira), resumo rápido e glossário ----
  const decksIds = new Set((m.decks || []).map((d) => d.id));
  let nSlides = 0;
  for (const a of m.aulas || []) {
    const onde = `aula S${a.semana}`;
    if (!semanasValidas.has(a.semana)) aviso(`${onde}: semana não está em semanas[]`);
    if (!a.titulo) erro(`${onde}: sem titulo`);
    if (!Array.isArray(a.slides) || !a.slides.length) { erro(`${onde}: sem slides`); continue; }
    a.slides.forEach((s, i) => {
      if (s.deck) { if (!decksIds.has(s.deck)) erro(`${onde} slide ${i + 1}: deck "${s.deck}" não existe`); else nSlides += m.decks.find((d) => d.id === s.deck).slides.length; return; }
      nSlides++;
      if (!s.titulo || !s.html) erro(`${onde} slide ${i + 1}: falta titulo ou html`);
      htmlBalanceado(s.html, `${onde} slide ${i + 1}`);
      if (s.script && typeof s.script !== 'function') erro(`${onde} slide ${i + 1}: script não é função`);
      if (/data-s="[^"]*[^0-9"]/.test(s.html || '')) erro(`${onde} slide ${i + 1}: data-s precisa ser número`);
    });
    const r = a.resumo;
    if (!r || !Array.isArray(r.pontos) || r.pontos.length < 3) erro(`${onde}: resumo precisa de pontos (3 ou mais)`);
    else { r.pontos.forEach((p, i) => htmlBalanceado(p, `${onde} resumo ponto ${i + 1}`)); if (!r.chave) aviso(`${onde}: resumo sem "chave"`); }
  }
  if (m.aulas && !m.aulas.length) erro('aulas[] vazio');
  const termos = new Set();
  for (const g of m.glossario || []) {
    if (!g.termo || !g.def) { erro(`glossário: item sem termo/def (${JSON.stringify(g).slice(0, 60)})`); continue; }
    const k = g.termo.toLowerCase();
    if (termos.has(k)) erro(`glossário: termo repetido "${g.termo}"`);
    termos.add(k);
    if (/<[a-z]/i.test(g.def)) aviso(`glossário "${g.termo}": def deve ser texto puro`);
    if (g.def.length > 260) aviso(`glossário "${g.termo}": def longa (${g.def.length})`);
  }
  if (m.aulas) console.log(`  ${m.aulas.length} aulas · ${nSlides} slides · ${(m.glossario || []).length} termos no glossário`);

  const letras = [0, 0, 0, 0, 0];
  const porFmt = {};
  const porDif = {};
  let nTexto = 0, nMaisLonga = 0, nAfi = 0; const itensV = {};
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
    } else if (!Array.isArray(q.alternativas) || q.alternativas.length < 4 || q.alternativas.length > 5) erro(`${onde}: precisa de 4 ou 5 alternativas`);
    const nAlt = q.formato === 'assercao-razao' ? 5 : (q.alternativas || []).length;
    if (!Number.isInteger(q.correta) || q.correta < 0 || q.correta >= nAlt) erro(`${onde}: correta deve ser 0..${nAlt - 1}`);
    else letras[q.correta]++;
    if (!Array.isArray(q.comentarios) || q.comentarios.length !== nAlt) erro(`${onde}: precisa de ${nAlt} comentários`);
    else q.comentarios.forEach((c, i) => { if (!c || c.length < 15) aviso(`${onde}: comentário ${'ABCDE'[i]} muito curto`); });
    if (!semanasValidas.has(q.semana)) aviso(`${onde}: semana ${q.semana} não está em semanas[]`);
    htmlBalanceado(q.enunciado, onde);
    (q.alternativas || []).forEach((a, i) => htmlBalanceado(a, `${onde} alt ${'ABCDE'[i]}`));
    porDif[q.dificuldade] = (porDif[q.dificuldade] || 0) + 1;
    porFmt[q.formato] = (porFmt[q.formato] || 0) + 1;
    const txt = [q.enunciado, ...(q.alternativas || [])].join(' ').replace(/<[^>]+>/g, ' ');
    const c = txt.match(CITA);
    if (c) aviso(`${onde}: enunciado cita "${c[0]}" (questão deve testar o conteúdo, não lembrar da aula)`);
    // pistas que deixam acertar sem saber o conteúdo
    if (Array.isArray(q.alternativas) && q.alternativas.length >= 4 && Number.isInteger(q.correta)) {
      const limpo = (s) => String(s).replace(/<[^>]+>/g, '').replace(/&[a-z]+;/g, 'x').replace(/\s+/g, ' ').trim();
      const L = q.alternativas.map((a) => limpo(a).length);
      if (q.formato === 'afirmativas') {
        const verd = (limpo(q.alternativas[q.correta]).match(/\b(IV|V|I{1,3})\b/g) || []);
        nAfi++; for (const r of verd) itensV[r] = (itensV[r] || 0) + 1;
      } else if (Math.max(...L) >= 30) {
        const outras = L.filter((_, i) => i !== q.correta), media = outras.reduce((a, b) => a + b, 0) / outras.length;
        const maisLonga = L[q.correta] > Math.max(...outras);
        nTexto++; if (maisLonga) nMaisLonga++;
        if (maisLonga && L[q.correta] > 1.2 * media) aviso(`${onde}: a correta é a mais longa (${L[q.correta]} vs média ${Math.round(media)} caracteres): iguale as erradas ou enxugue a certa`);
        const curtas = outras.filter((x) => x < 0.55 * L[q.correta]).length;
        if (curtas >= 2) aviso(`${onde}: ${curtas} alternativas erradas têm menos da metade do tamanho da correta`);
        const absol = q.alternativas.map((a) => ABSOLUTO.test(limpo(a)));
        const absErradas = absol.filter((x, i) => x && i !== q.correta).length;
        if (absErradas >= 3 && !absol[q.correta]) aviso(`${onde}: ${absErradas} erradas usam palavra absoluta (sempre/nunca/garante…) e a correta não`);
      }
    }
  }
  if (nTexto >= 5 && nMaisLonga / nTexto > 0.3) aviso(`a correta é a alternativa mais longa em ${nMaisLonga} de ${nTexto} questões de texto (${Math.round(100 * nMaisLonga / nTexto)}%; o acaso daria ~20%)`);
  if (nAfi >= 4) for (const [r, k] of Object.entries(itensV)) if (k / nAfi > 0.7) aviso(`afirmativas: o item ${r} é verdadeiro em ${k} de ${nAfi} (${Math.round(100 * k / nAfi)}%): varie qual item é verdadeiro`);
  if (nAfi >= 4) console.log(`  afirmativas: itens verdadeiros ${['I', 'II', 'III', 'IV', 'V'].filter((r) => itensV[r]).map((r) => r + ' ' + itensV[r]).join(', ')} em ${nAfi}`);
  const nq = (m.questoes || []).length;
  if (MINIMO[id] && nq < MINIMO[id]) erro(`só ${nq} questões; mínimo ${MINIMO[id]}`);
  const usadas = (m.questoes || []).some((q) => q.formato === 'assercao-razao' || (q.alternativas || []).length === 5) ? letras : letras.slice(0, 4);
  const max = Math.max(...usadas), min = Math.min(...usadas);
  if (nq >= 10 && max > 2.2 * Math.max(1, min) && max - min > 3) aviso(`gabarito concentrado: A-E = ${letras.join('/')}`);
  console.log(`  ${(m.resumos || []).length} resumos · ${m.decks.length} decks · ${nq} questões (A-E ${letras.join('/')}; ${Object.entries(porDif).map(([k, v]) => k + ' ' + v).join(', ')})`);
  console.log(`  formatos: ${Object.entries(porFmt).map(([k, v]) => k + ' ' + v).join(', ')}`);
  resumo.push([id, nq, (m.aulas || []).length, m.decks.length, letras.join('/')]);
}

console.log('\n== Total ==');
for (const [id, q, r, d] of resumo) console.log(`  ${id.padEnd(12)} ${String(q).padStart(3)} questões ${r !== '' ? `· ${r} aulas · ${d} decks` : 'cenários'}`);
console.log(`\n${erros} erro(s), ${avisos} aviso(s)`);
process.exit(erros ? 1 : 0);
