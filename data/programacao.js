/* Programação — Linguagens Formais e Compiladores (Prof. Fillipe Resina)
   Conteúdo do site de estudos CC08. Arquivo gerado em blocos; tudo dentro de uma IIFE
   para os helpers dos decks não vazarem para o escopo global. */
(function () {
  'use strict';
  window.DATA = window.DATA || {};
  var P = window.DATA.programacao = {
    id: 'programacao',
    nome: 'Programação — Linguagens Formais e Compiladores',
    curto: 'Programação',
    professor: 'Prof. Fillipe Resina',
    peso: 3,
    cor: '#4F6BD8',
    semanas: [
      { n: 1, titulo: 'Linguagens formais, autômatos e hierarquia de Chomsky' },
      { n: 3, titulo: 'Análise léxica e gramáticas' },
      { n: 4, titulo: 'DSL e características de linguagens' },
      { n: 5, titulo: 'Análise sintática descendente recursiva' },
      { n: 6, titulo: 'Árvore sintática abstrata e expressões' },
      { n: 7, titulo: 'Análise semântica' },
      { n: 8, titulo: 'Geração de código' }
    ],
    resumos: [],
    decks: [],
    questoes: []
  };


  /* ===================== HELPERS (desenho dos autômatos) ===================== */
  function A(st, k) { return st && st[k] ? ' data-s-cls="' + st[k] + '"' : ''; }

  // AFD dos slides para L = {a^n b^m | n,m >= 1}. st: classes por passo de estados (q0..q3) e arestas.
  function afdSVG(st) {
    return '<svg viewBox="0 0 640 340" role="img" aria-label="AFD para a^n b^m">' +
      '<path class="edge" d="M30,120 L72,120" marker-end="url(#seta)"/>' +
      // arestas
      '<path class="edge"' + A(st, 'q0a') + ' d="M128,120 L272,120" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q0a') + ' x="200" y="110" text-anchor="middle">a</text>' +
      '<path class="edge"' + A(st, 'q1a') + ' d="M290,94 C270,40 330,40 310,94" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q1a') + ' x="300" y="44" text-anchor="middle">a</text>' +
      '<path class="edge"' + A(st, 'q1b') + ' d="M328,120 L472,120" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q1b') + ' x="400" y="110" text-anchor="middle">b</text>' +
      '<path class="edge"' + A(st, 'q2b') + ' d="M490,94 C470,40 530,40 510,94" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q2b') + ' x="500" y="44" text-anchor="middle">b</text>' +
      '<path class="edge"' + A(st, 'q0b') + ' d="M123,135 L276,235" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q0b') + ' x="185" y="200" text-anchor="middle">b</text>' +
      '<path class="edge"' + A(st, 'q2a') + ' d="M477,135 L324,235" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q2a') + ' x="415" y="200" text-anchor="middle">a</text>' +
      '<path class="edge"' + A(st, 'q3ab') + ' d="M290,276 C270,330 330,330 310,276" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q3ab') + ' x="345" y="318" text-anchor="start">a, b</text>' +
      // estados
      '<circle class="node"' + A(st, 'q0') + ' cx="100" cy="120" r="28"/><text class="lbl" x="100" y="125" text-anchor="middle">q0</text>' +
      '<circle class="node"' + A(st, 'q1') + ' cx="300" cy="120" r="28"/><text class="lbl" x="300" y="125" text-anchor="middle">q1</text>' +
      '<circle class="node"' + A(st, 'q2') + ' cx="500" cy="120" r="28"/><circle class="node" cx="500" cy="120" r="22" style="fill:none"/><text class="lbl" x="500" y="125" text-anchor="middle">q2</text>' +
      '<circle class="node"' + A(st, 'q3') + ' cx="300" cy="250" r="28"/><text class="lbl" x="300" y="255" text-anchor="middle">q3</text>' +
      '<text class="lbl peq muted" x="370" y="262">estado de erro</text>' +
      '<text class="lbl peq muted" x="540" y="165">final</text>' +
      '</svg>';
  }

  // AP para a^n b^n (slides). st: estados q0..q3 e arestas e01, e11, e12, e22, e23.
  function apSVG(st) {
    return '<svg viewBox="0 0 720 200" role="img" aria-label="Autômato de pilha para a^n b^n">' +
      '<path class="edge" d="M10,130 L52,130" marker-end="url(#seta)"/>' +
      '<path class="edge"' + A(st, 'e01') + ' d="M108,130 L242,130" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e01') + ' x="175" y="120" text-anchor="middle">ε, ε → $</text>' +
      '<path class="edge"' + A(st, 'e11') + ' d="M260,104 C240,50 300,50 280,104" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e11') + ' x="270" y="52" text-anchor="middle">a, ε → a</text>' +
      '<path class="edge"' + A(st, 'e12') + ' d="M298,130 L432,130" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e12') + ' x="365" y="120" text-anchor="middle">b, a → ε</text>' +
      '<path class="edge"' + A(st, 'e22') + ' d="M450,104 C430,50 490,50 470,104" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e22') + ' x="460" y="52" text-anchor="middle">b, a → ε</text>' +
      '<path class="edge"' + A(st, 'e23') + ' d="M488,130 L622,130" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e23') + ' x="555" y="120" text-anchor="middle">ε, $ → ε</text>' +
      '<circle class="node"' + A(st, 'q0') + ' cx="80" cy="130" r="28"/><text class="lbl" x="80" y="135" text-anchor="middle">q0</text>' +
      '<circle class="node"' + A(st, 'q1') + ' cx="270" cy="130" r="28"/><text class="lbl" x="270" y="135" text-anchor="middle">q1</text>' +
      '<circle class="node"' + A(st, 'q2') + ' cx="460" cy="130" r="28"/><text class="lbl" x="460" y="135" text-anchor="middle">q2</text>' +
      '<circle class="node"' + A(st, 'q3') + ' cx="650" cy="130" r="28"/><circle class="node" cx="650" cy="130" r="22" style="fill:none"/><text class="lbl" x="650" y="135" text-anchor="middle">q3</text>' +
      '<text class="lbl peq muted" x="270" y="185" text-anchor="middle">empilha um a por a lido</text>' +
      '<text class="lbl peq muted" x="460" y="185" text-anchor="middle">desempilha um a por b lido</text>' +
      '</svg>';
  }
  /* ===================== RESUMOS — SEMANA 1 ===================== */
  /* ===================== RESUMOS — SEMANA 3 ===================== */
  /* ===================== RESUMOS — SEMANA 4 (autoestudo) ===================== */
  /* ===================== RESUMOS — SEMANA 5 ===================== */
  /* ===================== RESUMOS — SEMANA 6 ===================== */
  /* ===================== RESUMOS — SEMANAS 7 e 8 ===================== */
  /* ===================== DECKS — helpers ===================== */
  // Gera "k:cls" / "k:-cls" só nos passos em que o valor muda. arr[k] = ligado no passo k?
  function clsSeq(arr, c) {
    var out = [], prev = false;
    for (var k = 0; k < arr.length; k++) {
      var v = !!arr[k];
      if (v !== prev) { out.push(k + ':' + (v ? '' : '-') + c); prev = v; }
    }
    return out.join(' ');
  }
  function junta() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  // Mensagens empilhadas no mesmo lugar: list[k] aparece só no passo k (a última fica).
  function msgs(list) {
    var h = '<div class="msgs">';
    for (var k = 0; k < list.length; k++) {
      var at = (k > 0 ? ' data-s="' + k + '"' : '') + (k < list.length - 1 ? ' data-s-out="' + (k + 1) + '"' : '');
      h += '<div' + at + '>' + list[k] + '</div>';
    }
    return h + '</div>';
  }
  function cssMsgs(id) {
    return '.' + id + ' .msgs{position:relative;min-height:3.6em;margin-top:8px}' +
      '.' + id + ' .msgs>div{position:absolute;left:0;right:0;top:0;padding:8px 12px;border-radius:8px;background:var(--surface2);border:1px solid var(--border)}' +
      '.' + id + ' .fita .cel{min-width:36px}';
  }
  // Fita: célula i é lida no passo i+1 (acende) e fica verde depois.
  function fitaHTML(w, base) {
    base = base || 0;
    var h = '<div class="fita">';
    for (var i = 0; i < w.length; i++) {
      h += '<span class="cel" data-s-cls="' + (base + i + 1) + ':hl ' + (base + i + 2) + ':-hl ' + (base + i + 2) + ':ok">' + w[i] + '</span>';
    }
    return h + '</div>';
  }

  /* ---------- AFD ---------- */
  var DAFD = { q0: { a: 'q1', b: 'q3' }, q1: { a: 'q1', b: 'q2' }, q2: { a: 'q3', b: 'q2' }, q3: { a: 'q3', b: 'q3' } };
  function runAFD(w) {
    var n = w.length, S = ['q0'], E = [null];
    for (var i = 0; i < n; i++) { var s = S[i], c = w[i]; S.push(DAFD[s][c]); E.push(s === 'q3' ? 'q3ab' : s + c); }
    var fin = S[n], aceita = fin === 'q2', T = n + 1, st = {};
    ['q0', 'q1', 'q2', 'q3'].forEach(function (q) {
      var on = []; for (var k = 0; k <= n; k++) on.push(S[k] === q); on.push(false);
      st[q] = junta(clsSeq(on, 'hl'), q === fin ? T + ':' + (aceita ? 'ok' : 'err') : '');
    });
    ['q0a', 'q0b', 'q1a', 'q1b', 'q2a', 'q2b', 'q3ab'].forEach(function (e) {
      var on = [false]; for (var k = 1; k <= n; k++) on.push(E[k] === e); on.push(false);
      st[e] = clsSeq(on, 'hl');
    });
    var M = ['Início: estado <b>q0</b>; a cabeça aponta para o 1º símbolo da fita <span class="mono">' + w + '</span>.'];
    for (var k = 1; k <= n; k++) {
      M.push('Leu <b class="mono">' + w[k - 1] + '</b>: δ(' + S[k - 1] + ', ' + w[k - 1] + ') = <b>' + S[k] + '</b>' +
        (S[k] === 'q3' ? (S[k - 1] === 'q3' ? ' — continua preso no estado de erro.' : ' — <b>estado de erro</b>: daqui não sai mais.') : '.'));
    }
    if (aceita) M.push('Fita lida até o fim e q2 ∈ F ⇒ <span class="pill ok">ACEITA</span>');
    else if (fin === 'q3') M.push('Fita lida, mas a máquina terminou em q3 (erro), que não é final ⇒ <span class="pill err">REJEITA</span>');
    else M.push('Fita lida até o fim, mas ' + fin + ' ∉ F = {q2} ⇒ <span class="pill err">REJEITA</span> (sem passar pelo estado de erro!)');
    return fitaHTML(w) + afdSVG(st) + msgs(M);
  }

  /* ---------- AFN (contém 11 ou 101) ---------- */
  var DAFN = { q1: { '0': ['q1'], '1': ['q1', 'q2'] }, q2: { '0': ['q3'], 'ε': ['q3'] }, q3: { '1': ['q4'] }, q4: { '0': ['q4'], '1': ['q4'] } };
  var KAFN = { q1q1: 'q1l', q1q2: 'q12', q2q3: 'q23', q3q4: 'q34', q4q4: 'q4l' };
  function fechoE(set) {
    var r = set.slice(), mudou = true;
    while (mudou) {
      mudou = false;
      r.slice().forEach(function (q) { ((DAFN[q] || {})['ε'] || []).forEach(function (t) { if (r.indexOf(t) < 0) { r.push(t); mudou = true; } }); });
    }
    return r.sort();
  }
  function afnSVG(st) {
    return '<svg viewBox="0 0 720 170" role="img" aria-label="AFN para cadeias que contêm 11 ou 101">' +
      '<path class="edge" d="M20,110 L52,110" marker-end="url(#seta)"/>' +
      '<path class="edge"' + A(st, 'q1l') + ' d="M70,84 C50,30 110,30 90,84" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q1l') + ' x="80" y="38" text-anchor="middle">0, 1</text>' +
      '<path class="edge"' + A(st, 'q12') + ' d="M108,110 L242,110" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q12') + ' x="175" y="100" text-anchor="middle">1</text>' +
      '<path class="edge"' + A(st, 'q23') + ' d="M298,110 L432,110" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q23') + ' x="365" y="100" text-anchor="middle">0, ε</text>' +
      '<path class="edge"' + A(st, 'q34') + ' d="M488,110 L622,110" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q34') + ' x="555" y="100" text-anchor="middle">1</text>' +
      '<path class="edge"' + A(st, 'q4l') + ' d="M640,84 C620,30 680,30 660,84" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q4l') + ' x="650" y="38" text-anchor="middle">0, 1</text>' +
      '<circle class="node"' + A(st, 'q1') + ' cx="80" cy="110" r="28"/><text class="lbl" x="80" y="115" text-anchor="middle">q1</text>' +
      '<circle class="node"' + A(st, 'q2') + ' cx="270" cy="110" r="28"/><text class="lbl" x="270" y="115" text-anchor="middle">q2</text>' +
      '<circle class="node"' + A(st, 'q3') + ' cx="460" cy="110" r="28"/><text class="lbl" x="460" y="115" text-anchor="middle">q3</text>' +
      '<circle class="node"' + A(st, 'q4') + ' cx="650" cy="110" r="28"/><circle class="node" cx="650" cy="110" r="22" style="fill:none"/><text class="lbl" x="650" y="115" text-anchor="middle">q4</text>' +
      '</svg>';
  }
  function runAFN(w) {
    var n = w.length, S = [fechoE(['q1'])], E = [[]];
    for (var i = 0; i < n; i++) {
      var c = w[i], prox = [], usadas = [];
      S[i].forEach(function (q) {
        ((DAFN[q] || {})[c] || []).forEach(function (t) { if (prox.indexOf(t) < 0) prox.push(t); usadas.push(KAFN[q + t]); });
      });
      var fe = fechoE(prox);
      if (prox.indexOf('q2') >= 0 && prox.indexOf('q3') < 0) usadas.push('q23'); // q3 veio pelo ε
      S.push(fe); E.push(usadas);
    }
    var T = n + 1, aceita = S[n].indexOf('q4') >= 0, st = {};
    ['q1', 'q2', 'q3', 'q4'].forEach(function (q) {
      var on = []; for (var k = 0; k <= n; k++) on.push(S[k].indexOf(q) >= 0); on.push(false);
      st[q] = junta(clsSeq(on, 'hl'), (q === 'q4' && aceita) ? T + ':ok' : '');
    });
    ['q1l', 'q12', 'q23', 'q34', 'q4l'].forEach(function (e) {
      var on = [false]; for (var k = 1; k <= n; k++) on.push(E[k].indexOf(e) >= 0); on.push(false);
      st[e] = clsSeq(on, 'hl');
    });
    var M = ['Início: conjunto de estados ativos = <b>{' + S[0].join(', ') + '}</b>.'];
    for (var k = 1; k <= n; k++) {
      var nota = '';
      if (w[k - 1] === '1' && S[k - 1].indexOf('q1') >= 0) nota = ' q1 se divide (fica em q1 e vai para q2); q2 segue por ε até q3.';
      if (S[k - 1].indexOf('q3') >= 0 && w[k - 1] === '0') nota += ' O ramo em q3 morre (δ(q3, 0) = ∅).';
      if (S[k].indexOf('q4') >= 0 && S[k - 1].indexOf('q4') < 0) nota += ' Um ramo chegou a q4: achou o padrão!';
      M.push('Leu <b class="mono">' + w[k - 1] + '</b> → ativos = <b>{' + S[k].join(', ') + '}</b>.' + nota);
    }
    M.push(aceita ? 'Fim da fita e q4 ∈ conjunto ativo ⇒ pelo menos um ramo aceita ⇒ <span class="pill ok">ACEITA</span>'
      : 'Fim da fita sem q4 no conjunto ⇒ nenhum ramo aceita ⇒ <span class="pill err">REJEITA</span>');
    return fitaHTML(w) + afnSVG(st) + msgs(M);
  }

  /* ---------- AP (a^n b^n) ---------- */
  function apSlide(w, passos) {
    // passos: [{q, e, le (índice lido ou null), msg}], pilha: [{s, de, ate}]
    var n = passos.length, st = {};
    ['q0', 'q1', 'q2', 'q3'].forEach(function (q) {
      var on = [true && q === 'q0']; passos.forEach(function (p) { on.push(p.q === q); });
      st[q] = clsSeq(on, 'hl');
    });
    ['e01', 'e11', 'e12', 'e22', 'e23'].forEach(function (e) {
      var on = [false]; passos.forEach(function (p) { on.push(p.e === e); }); on.push(false);
      st[e] = clsSeq(on, 'hl');
    });
    return { st: st, n: n };
  }

  var stAabb = apSlide('aabb', [{ q: 'q1', e: 'e01' }, { q: 'q1', e: 'e11' }, { q: 'q1', e: 'e11' }, { q: 'q2', e: 'e12' }, { q: 'q2', e: 'e22' }, { q: 'q3', e: 'e23' }]).st;
  stAabb.q3 = junta(stAabb.q3, '6:ok');

  P.decks.push(
  { id: 'prog-d-afd', titulo: 'AFD consumindo uma cadeia', semana: 1, topico: 'Autômatos finitos',
    descricao: 'O AFD dos slides para aⁿbᵐ lendo a fita símbolo a símbolo: uma cadeia aceita, uma que cai no estado de erro e uma que termina fora de F.',
    css: cssMsgs('prog-d-afd'),
    slides: [
      { titulo: 'O autômato: L = {aⁿbᵐ | n ≥ 1, m ≥ 1}',
        html: afdSVG({ q0: '1:hl 2:-hl', q1: '2:hl 3:-hl', q2: '3:ok', q3: '4:err' }) +
          '<div class="cols">' +
          '<div data-s="1"><b>q0</b>: estado inicial (seta de entrada). Ainda não leu nenhum a.</div>' +
          '<div data-s="2"><b>q1</b>: já leu um ou mais a; aceita mais a ou passa para os b.</div>' +
          '<div data-s="3"><b>q2</b> (círculo duplo): final. Já leu a⁺b⁺; aceita mais b.</div>' +
          '<div data-s="4"><b>q3</b>: estado de erro. Um b no início ou um a depois dos b levam para cá, e daqui não se sai.</div>' +
          '</div>',
        notas: 'M = ({q0, q1, q2, q3}, {a, b}, δ, q0, {q2}). Cada estado tem exatamente uma saída para a e uma para b: por isso o estado de erro é necessário (δ é uma função total Q × Σ → Q).' },
      { titulo: 'Cadeia aabb: aceita', html: runAFD('aabb'),
        notas: 'A cada passo o AFD lê um símbolo (a célula acende em azul e depois fica verde) e o estado atual muda conforme δ. Depois do último símbolo, a máquina está em q2, que é final: a cadeia é aceita.' },
      { titulo: 'Cadeia aba: cai no estado de erro', html: runAFD('aba'),
        notas: 'Depois de "ab" a máquina está em q2 (aceitaria "ab"), mas o a seguinte não é permitido depois de b: δ(q2, a) = q3. O estado de erro só tem laços para ele mesmo, então a rejeição está decidida mesmo que a fita continuasse.' },
      { titulo: 'Cadeia aa: rejeitada sem estado de erro', html: runAFD('aa'),
        notas: 'Aqui nada "dá errado" durante a leitura: a máquina fica em q1. Mas aceitar exige duas condições ao mesmo tempo — ter lido tudo E estar num estado final. q1 não é final, então a cadeia é rejeitada. Pegadinha clássica de prova.' },
      { titulo: 'O mesmo AFD em Python',
        html: '<pre><code>def afd(delta, q0, F, cadeia):\n    estado = q0\n    for c in cadeia:              # um passo por símbolo da fita\n        estado = delta[estado][c] # δ(estado, c)\n    return estado in F            # aceitou?\n\ndelta = {\'q0\': {\'a\': \'q1\', \'b\': \'q3\'},\n         \'q1\': {\'a\': \'q1\', \'b\': \'q2\'},\n         \'q2\': {\'a\': \'q3\', \'b\': \'q2\'},\n         \'q3\': {\'a\': \'q3\', \'b\': \'q3\'}}</code></pre>' +
          '<div class="fita"><span class="cel" data-s="1">afd(…, \'aabb\')</span><span class="cel ok" data-s="1">True</span></div>' +
          '<div class="fita"><span class="cel" data-s="2">afd(…, \'aba\')</span><span class="cel err" data-s="2">False</span></div>' +
          '<div class="fita"><span class="cel" data-s="3">afd(…, \'aa\')</span><span class="cel err" data-s="3">False</span></div>' +
          '<div class="fita"><span class="cel" data-s="4">afd(…, \'abc\')</span><span class="cel warn" data-s="4">KeyError: \'c\'</span></div>',
        notas: 'A simulação é um laço que roda |w| vezes e guarda só o estado atual: memória finita na prática. O último caso mostra que um símbolo fora de Σ não tem transição definida no dicionário (KeyError) — num lexer, isso seria tratado como erro léxico.' }
    ] },

  { id: 'prog-d-afn', titulo: 'AFN: vários estados ativos ao mesmo tempo', semana: 1, topico: 'Autômatos finitos',
    descricao: 'O AFN dos slides (contém 11 ou 101) lendo 010110: o conjunto de estados ativos cresce, encolhe e termina contendo o estado final.',
    css: cssMsgs('prog-d-afn'),
    slides: [
      { titulo: 'O AFN e sua tabela',
        html: afnSVG({ q12: '1:hl', q23: '2:hl', q34: '3:hl' }) +
          '<div class="tabela-rolavel"><table><tr><th>δ</th><th>0</th><th>1</th><th>ε</th></tr>' +
          '<tr><td>→ q1</td><td>{q1}</td><td data-s-cls="1:destaque">{q1, q2}</td><td>∅</td></tr>' +
          '<tr><td>q2</td><td>{q3}</td><td>∅</td><td data-s-cls="2:destaque">{q3}</td></tr>' +
          '<tr><td>q3</td><td>∅</td><td data-s-cls="3:destaque">{q4}</td><td>∅</td></tr>' +
          '<tr><td>* q4</td><td>{q4}</td><td>{q4}</td><td>∅</td></tr></table></div>',
        notas: 'δ: Q × Σε → 𝓟(Q). Em q1, ao ler 1, há dois destinos (q1 e q2): a máquina "chuta" que o padrão pode começar ali. De q2, ε leva a q3 sem ler nada (caso 11) e 0 também leva a q3 (caso 101). Entradas ∅ significam que o ramo morre.' },
      { titulo: 'Simulando 010110 com conjuntos de estados', html: runAFN('010110'),
        notas: 'Em vez de seguir um ramo por vez, acompanhamos todos ao mesmo tempo: o conjunto de estados ativos (é o percurso em largura da árvore de possibilidades). Depois de cada leitura aplicamos o fecho-ε. A cadeia é aceita porque, no fim, q4 está no conjunto — basta um ramo aceitar. Cada conjunto que aparece aqui é um estado do AFD equivalente (construção dos subconjuntos).' }
    ] },

  { id: 'prog-d-ap', titulo: 'Autômato de pilha reconhecendo aⁿbⁿ', semana: 1, topico: 'Autômato de pilha',
    descricao: 'A pilha sobe um a por a lido e desce um a por b lido; o $ no fundo diz quando ela esvaziou. Uma cadeia aceita (aabb) e uma rejeitada (aab).',
    css: cssMsgs('prog-d-ap') + '.prog-d-ap .lado{display:flex;gap:24px;align-items:flex-end;justify-content:center;flex-wrap:wrap}.prog-d-ap .pilha{min-height:160px}',
    slides: [
      { titulo: 'Como ler uma transição "a, b → c"',
        html: apSVG({ e01: '1:hl 2:-hl', e11: '2:hl 3:-hl', e12: '3:hl 4:-hl', e22: '3:hl 4:-hl', e23: '4:hl' }) +
          msgs(['Cada transição tem três partes: <b>lê da fita</b>, <b>desempilha do topo</b> → <b>empilha</b>. ε significa "nada".',
            '<span class="mono">ε, ε → $</span>: não lê, não desempilha, empilha $ (marca o fundo da pilha).',
            '<span class="mono">a, ε → a</span>: lê a e empilha a (push). Um a na pilha para cada a lido.',
            '<span class="mono">b, a → ε</span>: lê b e desempilha um a (pop). Só acontece se o topo for a.',
            '<span class="mono">ε, $ → ε</span>: se o topo é $, a pilha "esvaziou": vai para o estado final q3.']),
        notas: 'O AP é um AFN com uma pilha ilimitada, mas só o topo é acessível. δ: Q × Σε × Γε → 𝓟(Q × Γε). O símbolo $ é a convenção da literatura para o fundo da pilha (o JFLAP usa Z).' },
      { titulo: 'aabb: a pilha sobe e desce',
        html: apSVG(stAabb) +
          '<div class="lado"><div>' +
          '<div class="fita"><span class="cel" data-s-cls="2:hl 3:-hl 3:ok">a</span><span class="cel" data-s-cls="3:hl 4:-hl 4:ok">a</span><span class="cel" data-s-cls="4:hl 5:-hl 5:ok">b</span><span class="cel" data-s-cls="5:hl 6:-hl 6:ok">b</span></div>' +
          '<p class="muted peq">fita</p></div>' +
          '<div><div class="pilha"><span class="cel warn" data-s="1" data-s-out="6">$</span><span class="cel hl" data-s="2" data-s-out="5">a</span><span class="cel hl" data-s="3" data-s-out="4">a</span></div><p class="muted peq">pilha (topo em cima)</p></div></div>' +
          msgs(['Início em q0, pilha vazia, nada lido.',
            'ε, ε → $: empilha o marcador de fundo e vai para q1.',
            'Lê o 1º a e empilha a. Pilha: $ a.',
            'Lê o 2º a e empilha a. Pilha: $ a a.',
            'Lê o 1º b, desempilha um a e vai para q2. Pilha: $ a.',
            'Lê o 2º b, desempilha o último a. Pilha: $.',
            'Topo é $: ε, $ → ε leva a q3. Fita lida e estado final ⇒ <span class="pill ok">ACEITA</span>']),
        notas: 'Cada a lido vira um a na pilha; cada b lido apaga um. Se os números baterem, o $ volta ao topo exatamente quando a fita acaba. É assim que o AP "conta" sem limite: a altura da pilha é o contador.' },
      { titulo: 'aab: sobra um a na pilha',
        html: apSVG({ q0: '0:hl 1:-hl', q1: '1:hl 4:-hl', q2: '4:hl 5:-hl 5:err', e01: '1:hl 2:-hl', e11: '2:hl 4:-hl', e12: '4:hl 5:-hl' }) +
          '<div class="lado"><div>' +
          '<div class="fita"><span class="cel" data-s-cls="2:hl 3:-hl 3:ok">a</span><span class="cel" data-s-cls="3:hl 4:-hl 4:ok">a</span><span class="cel" data-s-cls="4:hl 5:-hl 5:ok">b</span></div>' +
          '<p class="muted peq">fita</p></div>' +
          '<div><div class="pilha"><span class="cel warn" data-s="1">$</span><span class="cel hl" data-s="2" data-s-cls="5:err">a</span><span class="cel hl" data-s="3" data-s-out="4">a</span></div><p class="muted peq">pilha (topo em cima)</p></div></div>' +
          msgs(['Início em q0.',
            'ε, ε → $.',
            'Lê a, empilha a.',
            'Lê a, empilha a.',
            'Lê b, desempilha a. Estado q2, pilha: $ a.',
            'A fita acabou, mas o topo é a (não $): a transição ε, $ → ε não pode ser usada. Não há mais movimentos; q2 não é final ⇒ <span class="pill err">REJEITA</span>']),
        notas: 'Rejeitar num AP significa: nenhum ramo de computação termina a leitura da fita num estado final. Aqui o único ramo para em q2 com um a sobrando. Com abb aconteceria o contrário: o $ apareceria no topo com um b ainda não lido.' },
      { titulo: 'Onde a pilha não basta',
        html: '<div class="cols">' +
          '<div data-s="1"><b>0ⁿ1²ⁿ</b> <span class="pill ok">LLC</span><br>empilhe dois X por 0 (um estado auxiliar com ε, ε → X) e desempilhe um X por 1.</div>' +
          '<div data-s="2"><b>wwᴿ</b> <span class="pill ok">LLC</span><br>empilhe a 1ª metade, chute o meio (ε, ε → ε) e compare: a pilha devolve a metade ao contrário — exatamente o que wᴿ pede.</div>' +
          '<div data-s="3"><b>aⁿbⁿcⁿ</b> <span class="pill err">não LLC</span><br>a pilha é gasta casando a com b; não sobra nada para conferir os c.</div>' +
          '<div data-s="4"><b>ww</b> <span class="pill err">não LLC</span><br>a pilha devolve a 1ª metade invertida; para comparar na mesma ordem seria preciso uma segunda pilha.</div>' +
          '</div>',
        notas: 'A regra de ouro: uma pilha casa estruturas aninhadas (o último que entra é o primeiro que sai). Comparações cruzadas ou cópias na mesma ordem ficam fora das LLCs e são o território da máquina de Turing (e, no compilador, da análise semântica).' }
    ] }
  );
})();

/* ===================== QUESTÕES (banco objetivo) ===================== */


// Decks escritos à parte (lexer e AST).
window.DATA.programacao.decks.push(
{
 "id": "prog-d-lexer",
 "titulo": "O analisador léxico lendo um programa",
 "semana": 3,
 "topico": "Análise léxica",
 "descricao": "O lexer simplificado da aula percorre o código caractere por caractere, descarta espaços, conta linhas e entrega a lista de tokens 〈tipo, valor, linha〉; depois, os casos que são e que não são erro léxico.",
 "css": ".prog-d-lexer .msgs{position:relative;min-height:4.4em;margin-top:10px}.prog-d-lexer .msgs>div{position:absolute;left:0;right:0;top:0;padding:8px 12px;border-radius:8px;background:var(--surface2);border:1px solid var(--border)}.prog-d-lexer .fita .cel{min-width:34px;text-align:center}.prog-d-lexer .toks{display:flex;flex-wrap:wrap;gap:6px;min-height:2.4em;margin:8px 0}.prog-d-lexer .slot{display:grid}.prog-d-lexer .slot>*{grid-area:1/1}.prog-d-lexer .lado{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}.prog-d-lexer .lado>*{flex:1 1 300px;min-width:0}",
 "slides": [
  {
   "titulo": "A tabela de tokens da dinâmica",
   "html": "<div class=\"tabela-rolavel\"><table><tr><th>Lexema</th><th>Tipo de token</th></tr><tr data-s=\"1\"><td class=\"mono\">=</td><td class=\"mono\">ATRIBUICAO</td></tr><tr data-s=\"1\"><td class=\"mono\">(</td><td class=\"mono\">ABREPAR</td></tr><tr data-s=\"1\"><td class=\"mono\">)</td><td class=\"mono\">FECHAPAR</td></tr><tr data-s=\"1\"><td class=\"mono\">+  −</td><td class=\"mono\">OPSOMA</td></tr><tr data-s=\"1\"><td class=\"mono\">*  /</td><td class=\"mono\">OPMUL</td></tr><tr data-s=\"1\"><td class=\"mono\">&gt;  &lt;</td><td class=\"mono\">OPREL</td></tr><tr data-s=\"1\"><td class=\"mono\">;</td><td class=\"mono\">PONTOVIRGULA</td></tr><tr data-s=\"2\"><td class=\"mono\">[abcxyz]</td><td class=\"mono\">IDENTIFICADOR</td></tr><tr data-s=\"2\"><td class=\"mono\">[0-9]</td><td class=\"mono\">INTEIRO</td></tr></table></div><div class=\"cols\"><div data-s=\"3\"><b>Lexema</b>: o pedaço de texto como aparece no código (<span class=\"mono\">+</span>, <span class=\"mono\">x</span>, <span class=\"mono\">3</span>).</div><div data-s=\"3\"><b>Tipo de token</b>: a classe a que o lexema pertence (<span class=\"mono\">OPSOMA</span>). Vários lexemas, um tipo: + e − são ambos OPSOMA.</div><div data-s=\"4\"><b>Token</b>: o objeto que o léxico entrega ao sintático, <span class=\"mono\">〈tipo, valor, linha〉</span>, por exemplo <span class=\"token\"><b>OPSOMA</b>+ · 1</span>.</div></div>",
   "notas": "É a tabela da dinâmica de análise léxica (inteiros de 1 dígito, identificadores só com a, b, c, x, y, z). O léxico \"identifica palavras\": verifica se cada lexema pertence à linguagem e o classifica. Quem verifica a ordem dos tokens é o sintático."
  },
  {
   "titulo": "Varrendo x = (a+3)*y; e z = x>2;",
   "html": "<div class=\"fita\"><span class=\"cel mono\" data-s-cls=\"1:hl 2:-hl 2:ok\">x</span><span class=\"cel mono\" data-s-cls=\"2:hl 3:-hl 3:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"3:hl 4:-hl 4:ok\">=</span><span class=\"cel mono\" data-s-cls=\"4:hl 5:-hl 5:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"5:hl 6:-hl 6:ok\">(</span><span class=\"cel mono\" data-s-cls=\"6:hl 7:-hl 7:ok\">a</span><span class=\"cel mono\" data-s-cls=\"7:hl 8:-hl 8:ok\">+</span><span class=\"cel mono\" data-s-cls=\"8:hl 9:-hl 9:ok\">3</span><span class=\"cel mono\" data-s-cls=\"9:hl 10:-hl 10:ok\">)</span><span class=\"cel mono\" data-s-cls=\"10:hl 11:-hl 11:ok\">*</span><span class=\"cel mono\" data-s-cls=\"11:hl 12:-hl 12:ok\">y</span><span class=\"cel mono\" data-s-cls=\"12:hl 13:-hl 13:ok\">;</span><span class=\"cel mono\" data-s-cls=\"13:hl 14:-hl 14:dim\">⏎</span><span class=\"cel mono\" data-s-cls=\"14:hl 15:-hl 15:ok\">z</span><span class=\"cel mono\" data-s-cls=\"15:hl 16:-hl 16:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"16:hl 17:-hl 17:ok\">=</span><span class=\"cel mono\" data-s-cls=\"17:hl 18:-hl 18:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"18:hl 19:-hl 19:ok\">x</span><span class=\"cel mono\" data-s-cls=\"19:hl 20:-hl 20:ok\">&gt;</span><span class=\"cel mono\" data-s-cls=\"20:hl 21:-hl 21:ok\">2</span><span class=\"cel mono\" data-s-cls=\"21:hl 22:-hl 22:ok\">;</span></div><p class=\"muted peq\" style=\"text-align:center\">código-fonte, caractere por caractere (␣ = espaço, ⏎ = quebra de linha) · <span class=\"slot\" style=\"display:inline-grid\"><span class=\"pill\" data-s-out=\"13\">linha = 1</span><span class=\"pill\" data-s=\"13\">linha = 2</span></span></p><div class=\"toks\"><span class=\"token\" data-s=\"1\"><b>IDENTIFICADOR</b>x · 1</span><span class=\"token\" data-s=\"3\"><b>ATRIBUICAO</b>= · 1</span><span class=\"token\" data-s=\"5\"><b>ABREPAR</b>( · 1</span><span class=\"token\" data-s=\"6\"><b>IDENTIFICADOR</b>a · 1</span><span class=\"token\" data-s=\"7\"><b>OPSOMA</b>+ · 1</span><span class=\"token\" data-s=\"8\"><b>INTEIRO</b>3 · 1</span><span class=\"token\" data-s=\"9\"><b>FECHAPAR</b>) · 1</span><span class=\"token\" data-s=\"10\"><b>OPMUL</b>* · 1</span><span class=\"token\" data-s=\"11\"><b>IDENTIFICADOR</b>y · 1</span><span class=\"token\" data-s=\"12\"><b>PONTOVIRGULA</b>; · 1</span><span class=\"token\" data-s=\"14\"><b>IDENTIFICADOR</b>z · 2</span><span class=\"token\" data-s=\"16\"><b>ATRIBUICAO</b>= · 2</span><span class=\"token\" data-s=\"18\"><b>IDENTIFICADOR</b>x · 2</span><span class=\"token\" data-s=\"19\"><b>OPREL</b>&gt; · 2</span><span class=\"token\" data-s=\"20\"><b>INTEIRO</b>2 · 2</span><span class=\"token\" data-s=\"21\"><b>PONTOVIRGULA</b>; · 2</span></div><div class=\"msgs\"><div data-s-out=\"1\">Início: cursor antes do primeiro caractere, <b>linha = 1</b>, lista de tokens vazia.</div><div data-s=\"1\" data-s-out=\"2\"><span class=\"mono\">x</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, x, 1〉</span></div><div data-s=\"2\" data-s-out=\"3\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"3\" data-s-out=\"4\"><span class=\"mono\">=</span> está na tabela de tokens → <span class=\"mono\">〈ATRIBUICAO, =, 1〉</span></div><div data-s=\"4\" data-s-out=\"5\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"5\" data-s-out=\"6\"><span class=\"mono\">(</span> está na tabela de tokens → <span class=\"mono\">〈ABREPAR, (, 1〉</span></div><div data-s=\"6\" data-s-out=\"7\"><span class=\"mono\">a</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, a, 1〉</span></div><div data-s=\"7\" data-s-out=\"8\"><span class=\"mono\">+</span> está na tabela de tokens → <span class=\"mono\">〈OPSOMA, +, 1〉</span></div><div data-s=\"8\" data-s-out=\"9\"><span class=\"mono\">3</span> casa com [0-9] → <span class=\"mono\">〈INTEIRO, 3, 1〉</span></div><div data-s=\"9\" data-s-out=\"10\"><span class=\"mono\">)</span> está na tabela de tokens → <span class=\"mono\">〈FECHAPAR, ), 1〉</span></div><div data-s=\"10\" data-s-out=\"11\"><span class=\"mono\">*</span> está na tabela de tokens → <span class=\"mono\">〈OPMUL, *, 1〉</span></div><div data-s=\"11\" data-s-out=\"12\"><span class=\"mono\">y</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, y, 1〉</span></div><div data-s=\"12\" data-s-out=\"13\"><span class=\"mono\">;</span> está na tabela de tokens → <span class=\"mono\">〈PONTOVIRGULA, ;, 1〉</span></div><div data-s=\"13\" data-s-out=\"14\"><span class=\"mono\">⏎</span> quebra de linha: não vira token, mas o contador passa a <b>linha = 2</b>. É daqui que sai o número de linha das mensagens de erro.</div><div data-s=\"14\" data-s-out=\"15\"><span class=\"mono\">z</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, z, 2〉</span></div><div data-s=\"15\" data-s-out=\"16\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"16\" data-s-out=\"17\"><span class=\"mono\">=</span> está na tabela de tokens → <span class=\"mono\">〈ATRIBUICAO, =, 2〉</span></div><div data-s=\"17\" data-s-out=\"18\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"18\" data-s-out=\"19\"><span class=\"mono\">x</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, x, 2〉</span></div><div data-s=\"19\" data-s-out=\"20\"><span class=\"mono\">&gt;</span> está na tabela de tokens → <span class=\"mono\">〈OPREL, &gt;, 2〉</span></div><div data-s=\"20\" data-s-out=\"21\"><span class=\"mono\">2</span> casa com [0-9] → <span class=\"mono\">〈INTEIRO, 2, 2〉</span></div><div data-s=\"21\" data-s-out=\"22\"><span class=\"mono\">;</span> está na tabela de tokens → <span class=\"mono\">〈PONTOVIRGULA, ;, 2〉</span></div><div data-s=\"22\">Fim da string: <b>16 tokens</b>. Repare que nenhum token foi gerado para espaço ou quebra de linha, mas cada token guarda a linha em que apareceu.</div></div>",
   "notas": "A dica dos slides: não é preciso simular um AFD. Basta percorrer a string e comparar cada caractere (e, numa linguagem maior, olhar o próximo caractere para lexemas com mais de um símbolo, como >= ou ==). A saída é exatamente a de print(lexer(...)) no último slide: (IDENTIFICADOR x 1), (ATRIBUICAO = 1), …, (PONTOVIRGULA ; 2)."
  },
  {
   "titulo": "2x é erro léxico? E k?",
   "html": "<div class=\"fita\"><span class=\"cel mono\" data-s-cls=\"1:hl 2:-hl 2:ok\">y</span><span class=\"cel mono\" data-s-cls=\"2:hl 3:-hl 3:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"3:hl 4:-hl 4:ok\">=</span><span class=\"cel mono\" data-s-cls=\"4:hl 5:-hl 5:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"5:hl 6:-hl 6:ok\">2</span><span class=\"cel mono\" data-s-cls=\"6:hl 7:-hl 7:ok\">x</span><span class=\"cel mono\" data-s-cls=\"7:hl 8:-hl 8:ok\">;</span><span class=\"cel mono\" data-s-cls=\"8:hl 9:-hl 9:dim\">⏎</span><span class=\"cel mono\" data-s-cls=\"9:hl 10:-hl 10:ok\">b</span><span class=\"cel mono\" data-s-cls=\"10:hl 11:-hl 11:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"11:hl 12:-hl 12:ok\">=</span><span class=\"cel mono\" data-s-cls=\"12:hl 13:-hl 13:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"13:err\">k</span><span class=\"cel mono\" data-s-cls=\"14:hl 15:-hl 15:ok\">+</span><span class=\"cel mono\" data-s-cls=\"15:hl 16:-hl 16:ok\">1</span><span class=\"cel mono\" data-s-cls=\"16:hl 17:-hl 17:ok\">;</span></div><p class=\"muted peq\" style=\"text-align:center\">código-fonte, caractere por caractere (␣ = espaço, ⏎ = quebra de linha) · <span class=\"slot\" style=\"display:inline-grid\"><span class=\"pill\" data-s-out=\"8\">linha = 1</span><span class=\"pill\" data-s=\"8\">linha = 2</span></span></p><div class=\"toks\"><span class=\"token\" data-s=\"1\"><b>IDENTIFICADOR</b>y · 1</span><span class=\"token\" data-s=\"3\"><b>ATRIBUICAO</b>= · 1</span><span class=\"token\" data-s=\"5\"><b>INTEIRO</b>2 · 1</span><span class=\"token\" data-s=\"6\"><b>IDENTIFICADOR</b>x · 1</span><span class=\"token\" data-s=\"7\"><b>PONTOVIRGULA</b>; · 1</span><span class=\"token\" data-s=\"9\"><b>IDENTIFICADOR</b>b · 2</span><span class=\"token\" data-s=\"11\"><b>ATRIBUICAO</b>= · 2</span><span class=\"pill err\" data-s=\"13\">erro léxico: 'k' na linha 2</span><span class=\"token\" data-s=\"14\"><b>OPSOMA</b>+ · 2</span><span class=\"token\" data-s=\"15\"><b>INTEIRO</b>1 · 2</span><span class=\"token\" data-s=\"16\"><b>PONTOVIRGULA</b>; · 2</span></div><div class=\"msgs\"><div data-s-out=\"1\">Início: cursor antes do primeiro caractere, <b>linha = 1</b>, lista de tokens vazia.</div><div data-s=\"1\" data-s-out=\"2\"><span class=\"mono\">y</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, y, 1〉</span></div><div data-s=\"2\" data-s-out=\"3\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"3\" data-s-out=\"4\"><span class=\"mono\">=</span> está na tabela de tokens → <span class=\"mono\">〈ATRIBUICAO, =, 1〉</span></div><div data-s=\"4\" data-s-out=\"5\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"5\" data-s-out=\"6\"><span class=\"mono\">2</span> casa com [0-9] → <span class=\"mono\">〈INTEIRO, 2, 1〉</span></div><div data-s=\"6\" data-s-out=\"7\"><span class=\"mono\">x</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, x, 1〉</span></div><div data-s=\"7\" data-s-out=\"8\"><span class=\"mono\">;</span> está na tabela de tokens → <span class=\"mono\">〈PONTOVIRGULA, ;, 1〉</span></div><div data-s=\"8\" data-s-out=\"9\"><span class=\"mono\">⏎</span> quebra de linha: não vira token, mas o contador passa a <b>linha = 2</b>. É daqui que sai o número de linha das mensagens de erro.</div><div data-s=\"9\" data-s-out=\"10\"><span class=\"mono\">b</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, b, 2〉</span></div><div data-s=\"10\" data-s-out=\"11\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"11\" data-s-out=\"12\"><span class=\"mono\">=</span> está na tabela de tokens → <span class=\"mono\">〈ATRIBUICAO, =, 2〉</span></div><div data-s=\"12\" data-s-out=\"13\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"13\" data-s-out=\"14\"><span class=\"mono\">k</span> não está na tabela nem em [abcxyz] nem em [0-9]: <b>erro léxico na linha 2</b>.</div><div data-s=\"14\" data-s-out=\"15\"><span class=\"mono\">+</span> está na tabela de tokens → <span class=\"mono\">〈OPSOMA, +, 2〉</span></div><div data-s=\"15\" data-s-out=\"16\"><span class=\"mono\">1</span> casa com [0-9] → <span class=\"mono\">〈INTEIRO, 1, 2〉</span></div><div data-s=\"16\" data-s-out=\"17\"><span class=\"mono\">;</span> está na tabela de tokens → <span class=\"mono\">〈PONTOVIRGULA, ;, 2〉</span></div><div data-s=\"17\">Resumo: <span class=\"mono\">2x</span> virou dois tokens válidos (INTEIRO, IDENTIFICADOR) e <b>não</b> deu erro léxico; quem vai reclamar é o sintático. Já <span class=\"mono\">k</span> não pertence ao alfabeto da linguagem: erro léxico na linha 2.</div></div>",
   "notas": "Os slides dizem que a detecção de erros léxicos depende da implementação. Aqui, como inteiros têm 1 dígito, \"2x\" é lido como inteiro seguido de identificador: nada de erro léxico, o problema fica para o sintático. Outra implementação (que lê o lexema inteiro até o separador) poderia acusar \"2x\" como lexema inválido. Do mesmo jeito, IF numa linguagem case-sensitive pode ser um identificador válido, não a palavra reservada if."
  },
  {
   "titulo": "Lexicamente certo, sintaticamente errado",
   "html": "<div class=\"fita\"><span class=\"cel mono\">=</span><span class=\"cel mono\">␣</span><span class=\"cel mono\">x</span><span class=\"cel mono\">␣</span><span class=\"cel mono\">(</span><span class=\"cel mono\">␣</span><span class=\"cel mono\">;</span></div><div class=\"toks\"><span class=\"token\" data-s=\"1\"><b>ATRIBUICAO</b>= · 1</span><span class=\"token\" data-s=\"1\"><b>IDENTIFICADOR</b>x · 1</span><span class=\"token\" data-s=\"1\"><b>ABREPAR</b>( · 1</span><span class=\"token\" data-s=\"1\"><b>PONTOVIRGULA</b>; · 1</span></div><p data-s=\"2\"><span class=\"pill ok\">léxico: OK</span> todos os lexemas estão na tabela.</p><p data-s=\"3\"><span class=\"pill err\">sintático: erro</span> nenhuma regra da gramática começa com ATRIBUICAO; e ( não foi fechado.</p><p data-s=\"4\" class=\"muted\">Por isso os slides dizem que o léxico trata o código como linguagem <b>regular</b> (cada palavra isolada) e o sintático, como <b>livre de contexto</b> (a ordem importa, e há aninhamento como parênteses).</p>",
   "notas": "Exemplo dos slides: \"x = if 1 >= 2 = x+3 else x + % 2 * y true for\" faz parte de Σ* (só lexemas válidos), então passa pelo léxico, mas não é um programa. Pegadinha de prova: \"lexicamente correto\" não diz nada sobre a estrutura."
  },
  {
   "titulo": "O mesmo lexer em Python",
   "html": "<pre><code>class Token:\n    def __init__(self, tipo, valor, linha):\n        self.tipo = tipo\n        self.valor = valor\n        self.linha = linha\n\nTABELA = {'=': 'ATRIBUICAO', '(': 'ABREPAR', ')': 'FECHAPAR',\n          '+': 'OPSOMA', '-': 'OPSOMA', '*': 'OPMUL', '/': 'OPMUL',\n          '&gt;': 'OPREL', '&lt;': 'OPREL', ';': 'PONTOVIRGULA'}\n\ndef lexer(codigo):\n    tokens, linha = [], 1\n    for c in codigo:                 # percorre a string, sem simular AFD\n        if c == '\\n':\n            linha += 1                 # conta linhas\n        elif c == ' ':\n            continue                   # descarta espaço\n        elif c in TABELA:\n            tokens.append(Token(TABELA[c], c, linha))\n        elif c in 'abcxyz':\n            tokens.append(Token('IDENTIFICADOR', c, linha))\n        elif c.isdigit():\n            tokens.append(Token('INTEIRO', c, linha))\n        else:\n            raise SyntaxError(f\"erro léxico: '{c}' na linha {linha}\")\n    return tokens</code></pre><div class=\"fita\"><span class=\"cel\" data-s=\"1\">lexer(\"y = 2x;\")</span><span class=\"cel ok\" data-s=\"1\">[(IDENTIFICADOR y 1), (ATRIBUICAO = 1), (INTEIRO 2 1), (IDENTIFICADOR x 1), (PONTOVIRGULA ; 1)]</span></div><div class=\"fita\"><span class=\"cel\" data-s=\"2\">lexer(\"y = 2x;\\nb = k+1;\")</span><span class=\"cel err\" data-s=\"2\">SyntaxError: erro léxico: 'k' na linha 2</span></div>",
   "notas": "A classe Token é a dos slides (tipo, valor, linha). O dicionário TABELA é a tabela de tokens; os dois testes com elif cobrem as classes [abcxyz] e [0-9]. Numa linguagem com lexemas de mais de um caractere (==, >=, while), o laço precisa olhar à frente (lookahead) antes de decidir o token."
  }
 ]
},
{
 "id": "prog-d-ast",
 "titulo": "Da árvore sintática à AST e à notação polonesa reversa",
 "semana": 6,
 "topico": "Árvore sintática abstrata",
 "descricao": "A árvore de derivação de (2+3) x 4 encolhendo até a AST; expr/expr2 montando 2 + 3 − 4 associativo à esquerda; powTerm montando 2 ^ 3 ^ 4 à direita; e a pós-ordem que vira notação polonesa reversa e é avaliada com uma pilha.",
 "css": ".prog-d-ast .msgs{position:relative;min-height:4.4em;margin-top:10px}.prog-d-ast .msgs>div{position:absolute;left:0;right:0;top:0;padding:8px 12px;border-radius:8px;background:var(--surface2);border:1px solid var(--border)}.prog-d-ast .fita .cel{min-width:34px;text-align:center}.prog-d-ast .toks{display:flex;flex-wrap:wrap;gap:6px;min-height:2.4em;margin:8px 0}.prog-d-ast .slot{display:grid}.prog-d-ast .slot>*{grid-area:1/1}.prog-d-ast .lado{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}.prog-d-ast .lado>*{flex:1 1 300px;min-width:0}",
 "slides": [
  {
   "titulo": "Árvore sintática × AST: (2 + 3) x 4",
   "html": "<svg viewBox=\"0 0 760 370\" role=\"img\" aria-label=\"Árvore sintática e AST de (2+3) x 4\"><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"200\" y1=\"28\" x2=\"200\" y2=\"48\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"200\" y1=\"68\" x2=\"110\" y2=\"88\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"200\" y1=\"68\" x2=\"210\" y2=\"88\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"200\" y1=\"68\" x2=\"300\" y2=\"88\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"108\" x2=\"110\" y2=\"128\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"300\" y1=\"108\" x2=\"300\" y2=\"128\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"148\" x2=\"40\" y2=\"168\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"148\" x2=\"110\" y2=\"168\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"148\" x2=\"185\" y2=\"168\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"188\" x2=\"50\" y2=\"208\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"188\" x2=\"120\" y2=\"208\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"188\" x2=\"190\" y2=\"208\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"50\" y1=\"228\" x2=\"50\" y2=\"248\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"190\" y1=\"228\" x2=\"190\" y2=\"248\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"50\" y1=\"268\" x2=\"50\" y2=\"288\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"190\" y1=\"268\" x2=\"190\" y2=\"288\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"50\" y1=\"308\" x2=\"50\" y2=\"328\"/><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"200\" y=\"27\" text-anchor=\"middle\">EXPR</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"200\" y=\"67\" text-anchor=\"middle\">TERM</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"110\" y=\"107\" text-anchor=\"middle\">TERM</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"210\" y=\"107\" text-anchor=\"middle\" style=\"font-weight:700\">x</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"300\" y=\"107\" text-anchor=\"middle\">FACTOR</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"110\" y=\"147\" text-anchor=\"middle\">FACTOR</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"300\" y=\"147\" text-anchor=\"middle\" style=\"font-weight:700\">4</text><text class=\"lbl mono\" data-s-cls=\"1:dim\" x=\"40\" y=\"187\" text-anchor=\"middle\">(</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"110\" y=\"187\" text-anchor=\"middle\">EXPR</text><text class=\"lbl mono\" data-s-cls=\"1:dim\" x=\"185\" y=\"187\" text-anchor=\"middle\">)</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"50\" y=\"227\" text-anchor=\"middle\">EXPR</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"120\" y=\"227\" text-anchor=\"middle\" style=\"font-weight:700\">+</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"190\" y=\"227\" text-anchor=\"middle\">TERM</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"50\" y=\"267\" text-anchor=\"middle\">TERM</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"190\" y=\"267\" text-anchor=\"middle\">FACTOR</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"50\" y=\"307\" text-anchor=\"middle\">FACTOR</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"190\" y=\"307\" text-anchor=\"middle\" style=\"font-weight:700\">3</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"50\" y=\"347\" text-anchor=\"middle\" style=\"font-weight:700\">2</text><line class=\"edge\" x1=\"395\" y1=\"20\" x2=\"395\" y2=\"350\" style=\"stroke-dasharray:4 6\"/><text class=\"lbl peq muted\" x=\"200\" y=\"366\" text-anchor=\"middle\">árvore sintática (derivação)</text><g data-s=\"2\"><text class=\"lbl peq muted\" x=\"590\" y=\"366\" text-anchor=\"middle\">AST (árvore sintática abstrata)</text><line class=\"edge\" x1=\"590\" y1=\"80\" x2=\"520\" y2=\"150\"/><line class=\"edge\" x1=\"590\" y1=\"80\" x2=\"670\" y2=\"150\"/><line class=\"edge\" x1=\"520\" y1=\"170\" x2=\"470\" y2=\"240\"/><line class=\"edge\" x1=\"520\" y1=\"170\" x2=\"570\" y2=\"240\"/><g data-s-cls=\"3:hl\"><circle class=\"node\" cx=\"590\" cy=\"60\" r=\"20\"/><text class=\"lbl mono\" x=\"590\" y=\"65\" text-anchor=\"middle\">x</text></g><g data-s-cls=\"3:ok\"><circle class=\"node\" cx=\"520\" cy=\"150\" r=\"20\"/><text class=\"lbl mono\" x=\"520\" y=\"155\" text-anchor=\"middle\">+</text></g><g><circle class=\"node\" cx=\"670\" cy=\"150\" r=\"20\"/><text class=\"lbl mono\" x=\"670\" y=\"155\" text-anchor=\"middle\">4</text></g><g><circle class=\"node\" cx=\"470\" cy=\"240\" r=\"20\"/><text class=\"lbl mono\" x=\"470\" y=\"245\" text-anchor=\"middle\">2</text></g><g><circle class=\"node\" cx=\"570\" cy=\"240\" r=\"20\"/><text class=\"lbl mono\" x=\"570\" y=\"245\" text-anchor=\"middle\">3</text></g></g></svg><div class=\"msgs\"><div data-s-out=\"1\">À esquerda, a árvore de derivação pela gramática EXPR → EXPR + TERM | TERM, TERM → TERM x FACTOR | FACTOR, FACTOR → (EXPR) | a (com números no lugar de a).</div><div data-s=\"1\" data-s-out=\"2\">O que importa de verdade são os operadores e operandos (em verde). As cadeias EXPR → TERM → FACTOR e os parênteses só existiam para a gramática decidir a precedência.</div><div data-s=\"2\" data-s-out=\"3\">A AST guarda só a estrutura: operadores nos nós internos, operandos nas folhas.</div><div data-s=\"3\">Os parênteses sumiram, mas a informação continua lá: o + ficou mais fundo que o x, então será calculado antes. (2 + 3) x 4 = 20.</div></div>",
   "notas": "Árvore sintática (concreta) = registro completo da derivação, um nó por símbolo da gramática. AST = só o que as próximas fases (semântica, geração de código) precisam. Nos slides, a AST é montada com NoInterno(op, **kwargs) para operadores e estruturas e NoFolha(op, valor, linha) para identificadores e constantes, com o valor e a linha vindos do Token."
  },
  {
   "titulo": "expr / expr2 montando 2 + 3 − 4 (associa à esquerda)",
   "html": "<div class=\"lado\"><div><pre><code>def expr():\n    esq = term()\n    return expr2(esq)\n\ndef expr2(esq):\n    if tokenCorrente.tipo == \"OPSOMA\":\n        token = comparar()\n        dir = term()\n        no = NoInterno(\"expr\", oper=token.valor, esq=esq, dir=dir)\n        return expr2(no)  # o nó vira o esq\n    else:\n        return esq</code></pre></div><div><div class=\"fita\"><span class=\"cel mono\" data-s-cls=\"1:hl 2:-hl 2:ok\">2</span><span class=\"cel mono\" data-s-cls=\"2:hl 3:-hl 3:ok\">+</span><span class=\"cel mono\" data-s-cls=\"2:hl 3:-hl 3:ok\">3</span><span class=\"cel mono\" data-s-cls=\"3:hl 4:-hl 4:ok\">−</span><span class=\"cel mono\" data-s-cls=\"3:hl 4:-hl 4:ok\">4</span><span class=\"cel mono\" data-s-cls=\"4:hl\">EOF</span></div><svg viewBox=\"185 20 330 230\" role=\"img\" aria-label=\"AST de 2 + 3 − 4\"><g data-s=\"3\"><line class=\"edge\" x1=\"380\" y1=\"60\" x2=\"280\" y2=\"120\"/><line class=\"edge\" x1=\"380\" y1=\"60\" x2=\"480\" y2=\"120\"/><g data-s-cls=\"4:hl\"><circle class=\"node\" cx=\"380\" cy=\"50\" r=\"20\"/><text class=\"lbl mono\" x=\"380\" y=\"55\" text-anchor=\"middle\">−</text></g><g><circle class=\"node\" cx=\"480\" cy=\"140\" r=\"20\"/><text class=\"lbl mono\" x=\"480\" y=\"145\" text-anchor=\"middle\">4</text></g></g><g data-s=\"2\"><line class=\"edge\" x1=\"280\" y1=\"150\" x2=\"220\" y2=\"200\"/><line class=\"edge\" x1=\"280\" y1=\"150\" x2=\"340\" y2=\"200\"/><g data-s-cls=\"3:dim 4:-dim\"><circle class=\"node\" cx=\"280\" cy=\"140\" r=\"20\"/><text class=\"lbl mono\" x=\"280\" y=\"145\" text-anchor=\"middle\">+</text></g><g><circle class=\"node\" cx=\"340\" cy=\"220\" r=\"20\"/><text class=\"lbl mono\" x=\"340\" y=\"225\" text-anchor=\"middle\">3</text></g></g><g data-s=\"1\"><g><circle class=\"node\" cx=\"220\" cy=\"220\" r=\"20\"/><text class=\"lbl mono\" x=\"220\" y=\"225\" text-anchor=\"middle\">2</text></g></g></svg></div></div><div class=\"msgs\"><div data-s-out=\"1\">Entrada: <span class=\"mono\">2 + 3 − 4 EOF</span>. Cada chamada de term() consome um número e devolve uma folha.</div><div data-s=\"1\" data-s-out=\"2\">expr() chama term(), que consome 2: <span class=\"mono\">esq = NoFolha(2)</span>.</div><div data-s=\"2\" data-s-out=\"3\">expr2(esq): o token é + (OPSOMA). comparar() consome o +, term() consome 3 e nasce <span class=\"mono\">NoInterno(\"expr\", oper=\"+\", esq=2, dir=3)</span>.</div><div data-s=\"3\" data-s-out=\"4\">A chamada <span class=\"mono\">expr2(no)</span> recebe a árvore anterior como esq. Vê o −, consome 4 e cria o nó − com o + <b>à esquerda</b>.</div><div data-s=\"4\">Próximo token é EOF: expr2 devolve o esq. Raiz = −. Árvore: (2 + 3) − 4 = 1. Associatividade à esquerda.</div></div>",
   "notas": "O truque é que o nó recém-criado vira o argumento esq da próxima chamada: cada operador novo \"abraça\" tudo o que já foi lido. Aqui (2+3)−4 e 2+(3−4) dão 1, mas com 8 − 3 − 2 a diferença aparece: à esquerda dá (8−3)−2 = 3; uma árvore associada à direita daria 8−(3−2) = 7, que está errado. É o exercício \"execute na mão 2 + 3 − 4\" dos slides."
  },
  {
   "titulo": "powTerm montando 2 ^ 3 ^ 4 (associa à direita)",
   "html": "<div class=\"lado\"><div><pre><code>def powTerm():\n    esq = factor()\n    if tokenCorrente.tipo == \"OPPOW\":\n        token = comparar()\n        dir = powTerm()   # recursão antes do nó\n        return NoInterno(\"powTerm\", oper=token.valor, esq=esq, dir=dir)\n    else:\n        return esq</code></pre></div><div><div class=\"fita\"><span class=\"cel mono\" data-s-cls=\"1:ok\">2</span><span class=\"cel mono\" data-s-cls=\"1:ok\">^</span><span class=\"cel mono\" data-s-cls=\"2:ok\">3</span><span class=\"cel mono\" data-s-cls=\"2:ok\">^</span><span class=\"cel mono\" data-s-cls=\"3:ok\">4</span></div><svg viewBox=\"165 20 330 230\" role=\"img\" aria-label=\"AST de 2 ^ 3 ^ 4\"><g data-s=\"1\"><g><circle class=\"node\" cx=\"200\" cy=\"140\" r=\"20\"/><text class=\"lbl mono\" x=\"200\" y=\"145\" text-anchor=\"middle\">2</text></g></g><g data-s=\"2\"><g><circle class=\"node\" cx=\"340\" cy=\"220\" r=\"20\"/><text class=\"lbl mono\" x=\"340\" y=\"225\" text-anchor=\"middle\">3</text></g></g><g data-s=\"3\"><g><circle class=\"node\" cx=\"460\" cy=\"220\" r=\"20\"/><text class=\"lbl mono\" x=\"460\" y=\"225\" text-anchor=\"middle\">4</text></g></g><g data-s=\"4\"><line class=\"edge\" x1=\"400\" y1=\"150\" x2=\"340\" y2=\"200\"/><line class=\"edge\" x1=\"400\" y1=\"150\" x2=\"460\" y2=\"200\"/><g data-s-cls=\"4:ok 5:-ok\"><circle class=\"node\" cx=\"400\" cy=\"140\" r=\"20\"/><text class=\"lbl mono\" x=\"400\" y=\"145\" text-anchor=\"middle\">^</text></g></g><g data-s=\"5\"><line class=\"edge\" x1=\"300\" y1=\"60\" x2=\"200\" y2=\"120\"/><line class=\"edge\" x1=\"300\" y1=\"60\" x2=\"400\" y2=\"120\"/><g data-s-cls=\"5:hl\"><circle class=\"node\" cx=\"300\" cy=\"50\" r=\"20\"/><text class=\"lbl mono\" x=\"300\" y=\"55\" text-anchor=\"middle\">^</text></g></g></svg></div></div><div class=\"msgs\"><div data-s-out=\"1\">Entrada: <span class=\"mono\">2 ^ 3 ^ 4</span>. Observe em que momento cada nó é criado.</div><div data-s=\"1\" data-s-out=\"2\">powTerm(): factor() consome 2, vê ^ e chama powTerm() <b>antes</b> de montar qualquer nó. O 2 fica esperando.</div><div data-s=\"2\" data-s-out=\"3\">Segunda chamada: factor() consome 3, vê ^ e chama powTerm() de novo. O 3 também fica esperando.</div><div data-s=\"3\" data-s-out=\"4\">Terceira chamada: factor() consome 4; não há ^, devolve a folha 4.</div><div data-s=\"4\" data-s-out=\"5\">A segunda chamada volta e monta ^(3, 4).</div><div data-s=\"5\">A primeira chamada volta e monta ^(2, ^(3, 4)). Raiz à esquerda, subárvore à direita: 2^(3^4) = 2^81, não (2^3)^4 = 4096.</div></div>",
   "notas": "A diferença para expr2 é onde a recursão acontece. Em expr2 o nó é criado antes da chamada recursiva (o resultado acumulado desce como esq): esquerda. Em powTerm a chamada recursiva acontece antes, e o nó é montado na volta: direita. A regra da gramática POWTERM → FACTOR [^ POWTERM] já tem a recursão à direita."
  },
  {
   "titulo": "Pós-ordem = notação polonesa reversa, avaliada com pilha",
   "html": "<div class=\"lado\"><div><svg viewBox=\"0 0 420 230\" role=\"img\" aria-label=\"AST de (2+3) x 4 com a ordem de visita\"><line class=\"edge\" x1=\"240\" y1=\"50\" x2=\"160\" y2=\"110\"/><line class=\"edge\" x1=\"240\" y1=\"50\" x2=\"320\" y2=\"110\"/><line class=\"edge\" x1=\"160\" y1=\"140\" x2=\"100\" y2=\"190\"/><line class=\"edge\" x1=\"160\" y1=\"140\" x2=\"220\" y2=\"190\"/><g data-s-cls=\"5:hl 6:-hl 6:ok\"><circle class=\"node\" cx=\"240\" cy=\"40\" r=\"20\"/><text class=\"lbl mono\" x=\"240\" y=\"45\" text-anchor=\"middle\">x</text></g><g data-s-cls=\"3:hl 4:-hl 4:ok\"><circle class=\"node\" cx=\"160\" cy=\"130\" r=\"20\"/><text class=\"lbl mono\" x=\"160\" y=\"135\" text-anchor=\"middle\">+</text></g><g data-s-cls=\"4:hl 5:-hl 5:ok\"><circle class=\"node\" cx=\"320\" cy=\"130\" r=\"20\"/><text class=\"lbl mono\" x=\"320\" y=\"135\" text-anchor=\"middle\">4</text></g><g data-s-cls=\"1:hl 2:-hl 2:ok\"><circle class=\"node\" cx=\"100\" cy=\"200\" r=\"20\"/><text class=\"lbl mono\" x=\"100\" y=\"205\" text-anchor=\"middle\">2</text></g><g data-s-cls=\"2:hl 3:-hl 3:ok\"><circle class=\"node\" cx=\"220\" cy=\"200\" r=\"20\"/><text class=\"lbl mono\" x=\"220\" y=\"205\" text-anchor=\"middle\">3</text></g><text class=\"lbl peq muted\" data-s=\"1\" x=\"100\" y=\"168\" text-anchor=\"middle\">1</text><text class=\"lbl peq muted\" data-s=\"2\" x=\"220\" y=\"168\" text-anchor=\"middle\">2</text><text class=\"lbl peq muted\" data-s=\"3\" x=\"190\" y=\"112\" text-anchor=\"middle\">3</text><text class=\"lbl peq muted\" data-s=\"4\" x=\"350\" y=\"98\" text-anchor=\"middle\">4</text><text class=\"lbl peq muted\" data-s=\"5\" x=\"272\" y=\"22\" text-anchor=\"middle\">5</text></svg></div><div><p class=\"muted peq\">saída da pós-ordem (Esq – Dir – Raiz)</p><div class=\"fita\"><span class=\"cel mono ok\" data-s=\"1\">2</span><span class=\"cel mono ok\" data-s=\"2\">3</span><span class=\"cel mono ok\" data-s=\"3\">+</span><span class=\"cel mono ok\" data-s=\"4\">4</span><span class=\"cel mono ok\" data-s=\"5\">x</span></div><p class=\"muted peq\">pilha de avaliação (topo em cima)</p><div class=\"pilha\"><span class=\"slot\"><span class=\"cel mono\" data-s=\"1\" data-s-out=\"3\">2</span><span class=\"cel mono ok\" data-s=\"3\" data-s-out=\"5\">5</span><span class=\"cel mono ok\" data-s=\"5\">20</span></span><span class=\"slot\"><span class=\"cel mono\" data-s=\"2\" data-s-out=\"3\">3</span><span class=\"cel mono\" data-s=\"4\" data-s-out=\"5\">4</span></span></div></div></div><div class=\"msgs\"><div data-s-out=\"1\">Percorremos a AST em pós-ordem: primeiro a subárvore esquerda, depois a direita, por último a raiz.</div><div data-s=\"1\" data-s-out=\"2\">Visita 1: folha 2. Na pós-ordem, imprime e empilha 2.</div><div data-s=\"2\" data-s-out=\"3\">Visita 2: folha 3. Imprime e empilha 3.</div><div data-s=\"3\" data-s-out=\"4\">Visita 3: nó +, depois dos dois filhos. Desempilha 3 e 2, calcula 2 + 3 = 5, empilha 5.</div><div data-s=\"4\" data-s-out=\"5\">Visita 4: folha 4. Imprime e empilha 4.</div><div data-s=\"5\">Visita 5: raiz x. Desempilha 4 e 5, calcula 5 x 4 = 20. Saída: <span class=\"mono\">2 3 + 4 x</span>, sem parênteses e sem ambiguidade.</div></div>",
   "notas": "Exemplo dos slides: (3+4)*5 vira 3 4 + 5 *; ((3−1)*(5/2))+10 vira 3 1 − 5 2 / * 10 +. A pós-ordem garante que, quando um operador é visitado, os valores dos dois operandos já estão no topo da pilha. Pré-ordem daria x + 2 3 4 (notação polonesa, prefixa); em-ordem daria 2 + 3 x 4, que perdeu os parênteses e por isso é ambígua."
  }
 ]
}
);
