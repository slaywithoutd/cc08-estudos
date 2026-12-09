/* Utilitários, catálogo de dados e progresso salvo no localStorage. */
(function () {
  'use strict';
  window.DATA = window.DATA || {};

  const U = {};
  U.$ = (s, r = document) => r.querySelector(s);
  U.$$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  U.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  U.LETRAS = 'ABCDE';
  U.embaralhar = (arr) => {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  U.sortear = (arr) => arr[Math.floor(Math.random() * arr.length)];
  U.pct = (a, b) => (b ? Math.round((100 * a) / b) : 0);
  U.dataHora = (ts) => new Date(ts).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' });
  U.slugDif = (d) => ({ 'fácil': 'facil', 'média': 'media', 'difícil': 'dificil' }[d] || '');
  U.fmt = (n, casas = 1) => Number(n).toLocaleString('pt-BR', { maximumFractionDigits: casas });

  // ---------- catálogo ----------
  const ORDEM = ['programacao', 'arquitetura', 'embarcados', 'matematica', 'design', 'negocios', 'lideranca'];
  U.ORDEM = ORDEM;
  U.materias = () => ORDEM.filter((id) => window.DATA[id]).map((id) => window.DATA[id]);
  U.materia = (id) => window.DATA[id] || null;
  U.discursivasComp = () => (Array.isArray(window.DATA.discursivas) ? window.DATA.discursivas : []);

  const ALT_AR = [
    'As asserções I e II são proposições verdadeiras, e a II é uma justificativa correta da I.',
    'As asserções I e II são proposições verdadeiras, mas a II não é uma justificativa correta da I.',
    'A asserção I é uma proposição verdadeira, e a II é uma proposição falsa.',
    'A asserção I é uma proposição falsa, e a II é uma proposição verdadeira.',
    'As asserções I e II são proposições falsas.'
  ];
  U.alternativas = (q) => (q.formato === 'assercao-razao' && !q.alternativas ? ALT_AR : q.alternativas || []);

  let _indice = null;
  function indice() {
    if (_indice) return _indice;
    _indice = { questoes: new Map(), decks: new Map(), resumos: new Map() };
    for (const m of U.materias()) {
      for (const q of m.questoes || []) _indice.questoes.set(q.id, { q, m });
      for (const d of m.decks || []) _indice.decks.set(d.id, { d, m });
      for (const r of m.resumos || []) _indice.resumos.set(r.id, { r, m });
    }
    return _indice;
  }
  U.questao = (id) => indice().questoes.get(id) || null;
  U.deck = (id) => indice().decks.get(id) || null;
  U.resumo = (id) => indice().resumos.get(id) || null;
  U.todasQuestoes = () => Array.from(indice().questoes.values());
  U.nomeSemana = (m, n) => {
    const s = (m.semanas || []).find((x) => x.n === n);
    return s ? `Semana ${n} — ${s.titulo}` : `Semana ${n}`;
  };
  U.semanaCurta = (m, n) => {
    const s = (m.semanas || []).find((x) => x.n === n);
    return s && /^Aula/i.test(s.titulo) ? s.titulo.split('—')[0].trim() : `S${String(n).padStart(2, '0')}`;
  };

  // ---------- progresso ----------
  const CHAVE = 'cc08-progresso-v1';
  const VAZIO = () => ({ respostas: {}, revisar: {}, decks: {}, resumos: {}, checklist: {}, discursivas: [], simulados: [] });
  let estado = null;
  const P = {};
  P.carregar = () => {
    if (estado) return estado;
    try { estado = Object.assign(VAZIO(), JSON.parse(localStorage.getItem(CHAVE) || '{}')); }
    catch (e) { estado = VAZIO(); }
    return estado;
  };
  P.salvar = () => {
    try { localStorage.setItem(CHAVE, JSON.stringify(estado)); }
    catch (e) { console.warn('Não consegui salvar o progresso:', e); }
  };
  P.responder = (qid, escolha, correta) => {
    const s = P.carregar();
    const ant = s.respostas[qid];
    s.respostas[qid] = { escolha, certa: escolha === correta, ts: Date.now(), tentativas: (ant ? ant.tentativas || 1 : 0) + 1, acertouAlguma: (ant && ant.acertouAlguma) || escolha === correta };
    P.salvar();
  };
  P.resposta = (qid) => P.carregar().respostas[qid] || null;
  P.alternarRevisar = (qid) => {
    const s = P.carregar();
    if (s.revisar[qid]) delete s.revisar[qid]; else s.revisar[qid] = Date.now();
    P.salvar();
    return !!s.revisar[qid];
  };
  P.marcadoRevisar = (qid) => !!P.carregar().revisar[qid];
  P.deckVisto = (id) => { const s = P.carregar(); if (!s.decks[id]) { s.decks[id] = Date.now(); P.salvar(); } };
  // Último slide visto no deck da matéria inteira (para "continuar de onde parei").
  P.posicaoAula = (id, i, total) => { const s = P.carregar(); s.aulaPos = s.aulaPos || {}; s.aulaPos[id] = { i, total, ts: Date.now() }; P.salvar(); };
  P.lerPosicaoAula = (id) => (P.carregar().aulaPos || {})[id] || null;
  // Checklist de assuntos: id do item → quando marcou.
  P.marcarChecklist = (id, on) => { const s = P.carregar(); s.checklist = s.checklist || {}; if (on) s.checklist[id] = Date.now(); else delete s.checklist[id]; P.salvar(); };
  P.lerChecklist = () => P.carregar().checklist || {};
  P.resumoLido = (id) => { const s = P.carregar(); if (!s.resumos[id]) { s.resumos[id] = Date.now(); P.salvar(); } };
  P.salvarDiscursiva = (reg) => { const s = P.carregar(); s.discursivas.unshift(Object.assign({ ts: Date.now() }, reg)); s.discursivas = s.discursivas.slice(0, 200); P.salvar(); };
  P.salvarSimulado = (reg) => { const s = P.carregar(); s.simulados.unshift(Object.assign({ ts: Date.now() }, reg)); s.simulados = s.simulados.slice(0, 50); P.salvar(); };
  P.zerar = () => { estado = VAZIO(); P.salvar(); };
  P.exportar = () => JSON.stringify(P.carregar(), null, 2);
  P.importar = (txt) => { const obj = JSON.parse(txt); estado = Object.assign(VAZIO(), obj); P.salvar(); };

  // Estatística de uma matéria
  P.estatMateria = (m) => {
    const s = P.carregar();
    const qs = m.questoes || [];
    let resp = 0, certas = 0;
    for (const q of qs) { const r = s.respostas[q.id]; if (r) { resp++; if (r.certa) certas++; } }
    const decks = (m.decks || []).filter((d) => s.decks[d.id]).length;
    const resumos = (m.resumos || []).filter((r) => s.resumos[r.id]).length;
    const pos = P.lerPosicaoAula(m.id);
    return { total: qs.length, resp, certas, decks, totalDecks: (m.decks || []).length, resumos, totalResumos: (m.resumos || []).length,
      aulas: (m.aulas || []).length, pctAula: pos ? Math.round(((pos.i + 1) / pos.total) * 100) : 0 };
  };
  // Acertos por tópico (última resposta de cada questão)
  P.porTopico = (m) => {
    const s = P.carregar();
    const mapa = new Map();
    for (const q of m.questoes || []) {
      const r = s.respostas[q.id];
      if (!r) continue;
      const t = mapa.get(q.topico) || { topico: q.topico, resp: 0, certas: 0 };
      t.resp++; if (r.certa) t.certas++;
      mapa.set(q.topico, t);
    }
    return Array.from(mapa.values()).sort((a, b) => a.certas / a.resp - b.certas / b.resp);
  };

  // Configurações (chave da API fica só aqui, no navegador)
  const CFG = 'cc08-config-v1';
  U.config = () => { try { return JSON.parse(localStorage.getItem(CFG) || '{}'); } catch (e) { return {}; } };
  U.salvarConfig = (c) => localStorage.setItem(CFG, JSON.stringify(c));

  window.U = U;
  window.P = P;
})();
