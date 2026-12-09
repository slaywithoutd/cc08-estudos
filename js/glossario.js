/* Glossário: sublinha termos da matéria no texto e mostra a definição ao passar o mouse (ou tocar). */
(function () {
  'use strict';
  const { esc } = U;
  const cache = new Map(); // id da matéria -> { re, mapa }
  const PULA = 'svg, code, pre, kbd, a, button, input, textarea, select, .glos, .alt, .lbl, h1, .kicker, .rodape, .apres-hud, .apres-indice';
  const normal = (s) => s.toLocaleLowerCase('pt-BR');
  const reEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

  function dados(m) {
    if (!m || !m.glossario || !m.glossario.length) return null;
    if (cache.has(m.id)) return cache.get(m.id);
    const mapa = new Map();     // forma normalizada -> item
    const sensiveis = new Set(); // siglas curtas em maiúsculas: só casam exatamente
    const formas = [];
    for (const g of m.glossario) {
      for (const f of [g.termo, ...(g.sinonimos || [])]) {
        if (!f || f.length < 2) continue;
        const k = normal(f);
        if (mapa.has(k)) continue;
        mapa.set(k, g);
        if (f.length <= 4 && f === f.toUpperCase() && /[A-Z]/.test(f)) sensiveis.add(f);
        formas.push(f);
      }
    }
    formas.sort((a, b) => b.length - a.length);
    const re = new RegExp(`(?<![\\p{L}\\p{N}_])(${formas.map(reEsc).join('|')})(?![\\p{L}\\p{N}_])`, 'giu');
    const d = { re, mapa, sensiveis };
    cache.set(m.id, d);
    return d;
  }

  // Envolve a primeira ocorrência de cada termo dentro de raiz.
  function marcar(raiz, m) {
    const d = dados(m);
    if (!raiz || !d) return;
    const vistos = new Set();
    const walker = document.createTreeWalker(raiz, NodeFilter.SHOW_TEXT, {
      acceptNode: (n) => (n.nodeValue.trim().length < 2 || (n.parentElement && n.parentElement.closest(PULA)) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT)
    });
    const nos = [];
    while (walker.nextNode()) nos.push(walker.currentNode);
    for (const no of nos) {
      const texto = no.nodeValue;
      d.re.lastIndex = 0;
      let ultimo = 0, mudou = false;
      const frag = document.createDocumentFragment();
      let r;
      while ((r = d.re.exec(texto))) {
        const forma = r[1];
        const k = normal(forma);
        const g = d.mapa.get(k);
        if (!g) continue;
        const sensivel = [...d.sensiveis].some((s) => normal(s) === k);
        if (sensivel && !d.sensiveis.has(forma)) continue;
        if (vistos.has(g.termo)) continue;
        vistos.add(g.termo);
        frag.appendChild(document.createTextNode(texto.slice(ultimo, r.index)));
        const span = document.createElement('span');
        span.className = 'glos'; span.tabIndex = 0; span.textContent = forma;
        span.dataset.termo = g.termo; span.dataset.mat = m.id;
        frag.appendChild(span);
        ultimo = r.index + forma.length; mudou = true;
      }
      if (!mudou) continue;
      frag.appendChild(document.createTextNode(texto.slice(ultimo)));
      no.replaceWith(frag);
    }
  }

  // ---------- balão ----------
  let balao = null, alvoAtual = null;
  function item(span) {
    const m = U.materia(span.dataset.mat);
    return m && (m.glossario || []).find((g) => g.termo === span.dataset.termo);
  }
  function mostrar(span) {
    const g = item(span);
    if (!g) return;
    if (!balao) { balao = document.createElement('div'); balao.className = 'glos-balao'; balao.setAttribute('role', 'tooltip'); document.body.appendChild(balao); }
    balao.innerHTML = `<b>${esc(g.termo)}</b>${esc(g.def)}`;
    balao.hidden = false;
    alvoAtual = span;
    const r = span.getBoundingClientRect();
    const bw = Math.min(340, window.innerWidth - 16);
    balao.style.width = bw + 'px';
    let x = Math.min(Math.max(8, r.left + r.width / 2 - bw / 2), window.innerWidth - bw - 8);
    balao.style.left = x + 'px';
    const bh = balao.offsetHeight;
    const y = r.bottom + 8 + bh < window.innerHeight ? r.bottom + 8 : Math.max(8, r.top - bh - 8);
    balao.style.top = y + 'px';
  }
  function esconder() { if (balao) balao.hidden = true; alvoAtual = null; }

  document.addEventListener('mouseover', (ev) => { const s = ev.target.closest && ev.target.closest('.glos'); if (s) mostrar(s); });
  document.addEventListener('mouseout', (ev) => { const s = ev.target.closest && ev.target.closest('.glos'); if (s && !s.contains(ev.relatedTarget)) esconder(); });
  document.addEventListener('focusin', (ev) => { const s = ev.target.closest && ev.target.closest('.glos'); if (s) mostrar(s); });
  document.addEventListener('focusout', (ev) => { if (ev.target.closest && ev.target.closest('.glos')) esconder(); });
  // toque: o primeiro toque mostra, tocar fora esconde (e não conta como "avançar" no slide)
  document.addEventListener('click', (ev) => {
    const s = ev.target.closest && ev.target.closest('.glos');
    if (s) { ev.preventDefault(); if (alvoAtual === s && balao && !balao.hidden) esconder(); else mostrar(s); }
    else if (balao && !balao.hidden) esconder();
  }, true);
  window.addEventListener('scroll', esconder, true);

  window.Glos = { marcar, esconder };
})();
