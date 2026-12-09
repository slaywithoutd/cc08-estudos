/* Apresentação: os decks abrem direto em tela inteira, como uma aula.
   - Só o slide (1280 × 720 em escala). Controles discretos no canto, que somem enquanto ninguém mexe.
   - As animações tocam sozinhas; clicar (ou →, espaço) adianta um passo e, no fim do slide, passa de slide.
   - Dois formatos: um deck de tópico (Deck.montar) e a matéria inteira, aula por aula (Deck.materia).
   Passos declarativos: data-s="n" (aparece), data-s-out="n" (some), data-s-cls="n:classe m:outra".
   Animação só onde ela explica algo: um slide que apenas revelaria blocos de texto aparece inteiro.
   Os passos ficam quando há mudança de estado (data-s-cls, data-s-out), passos dentro de um SVG,
   células de tabela ou fita (pipeline, autômato), script, ou quando o slide pede (anima: true).
   Num slide de pergunta (.quiz), só a resposta espera um pouco. */
(function () {
  'use strict';
  const { esc } = U;
  const LARG = 1280, ALT = 720;
  const FONTE = 23, FONTE_MIN = 16; // fonte do corpo: começa grande (como num projetor) e diminui até caber, nunca abaixo de 16 px
  const reduzido = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function nums(attr, el) {
    return U.$$(`[${attr}]`, el).flatMap((x) => {
      const v = x.getAttribute(attr);
      if (attr === 'data-s-cls') return v.trim().split(/\s+/).map((p) => parseInt(p, 10)).filter((n) => !isNaN(n));
      const n = parseInt(v, 10);
      return isNaN(n) ? [] : [n];
    });
  }
  function totalPassos(el, slide) {
    const declarados = [...nums('data-s', el), ...nums('data-s-out', el), ...nums('data-s-cls', el)];
    return Math.max(0, (slide && slide.passos) || 0, ...declarados);
  }
  function aplicar(el, p) {
    U.$$('[data-s]', el).forEach((x) => x.classList.toggle('on', p >= parseInt(x.getAttribute('data-s'), 10)));
    U.$$('[data-s-out]', el).forEach((x) => x.classList.toggle('off', p >= parseInt(x.getAttribute('data-s-out'), 10)));
    U.$$('[data-s-cls]', el).forEach((x) => {
      const pares = x.getAttribute('data-s-cls').trim().split(/\s+/).map((par) => {
        const [n, ...cls] = par.split(':');
        return { n: parseInt(n, 10), cls: cls.join(':') };
      });
      // "2:hl" liga hl no passo 2; "4:-hl" desliga no passo 4; "2:hl.forte" liga as duas.
      const estado = new Map();
      for (const q of pares.slice().sort((a, b) => a.n - b.n)) {
        const tira = q.cls.startsWith('-');
        for (const c of q.cls.replace(/^-/, '').split('.').filter(Boolean)) {
          if (!estado.has(c)) estado.set(c, false);
          if (p >= q.n) estado.set(c, !tira);
        }
      }
      for (const [c, on] of estado) x.classList.toggle(c, on);
    });
  }

  // 'anim' (passos ficam), 'quiz' (só a resposta espera) ou 'estatico' (tudo aparece de uma vez)
  function modoDoSlide(el, it) {
    const s = it.s || {};
    if (s.anima === true) return 'anim';
    if (s.anima === false) return 'estatico';
    if (typeof s.script === 'function' || (it.deck && typeof it.deck.script === 'function')) return 'anim';
    if (U.$('[data-s-cls], [data-s-out]', el)) return 'anim';
    if (U.$$('[data-s]', el).some((x) => x.closest('svg') || x.matches('td, th, .cel, .token') || x.closest('.fita, .pilha'))) return 'anim';
    if (U.$('.quiz .r[data-s]', el)) return 'quiz';
    return 'estatico';
  }
  function normalizar(el, modo) {
    if (modo === 'anim') return;
    if (modo === 'estatico') { U.$$('[data-s]', el).forEach((x) => x.removeAttribute('data-s')); return; }
    // quiz: a pergunta e o que vem antes aparecem já; a resposta (e o que vem depois dela) num passo só
    const r = U.$('.quiz .r[data-s]', el);
    const nr = parseInt(r.getAttribute('data-s'), 10);
    U.$$('[data-s]', el).forEach((x) => { if (parseInt(x.getAttribute('data-s'), 10) >= nr) x.setAttribute('data-s', '1'); else x.removeAttribute('data-s'); });
  }

  const dois = (n) => String(n).padStart(2, '0');
  const txt = (el) => (el ? el.textContent.replace(/\s+/g, ' ').trim().length : 0);

  // ---------- sequências de slides ----------
  // Cada item: { tipo, html (já montado), deck?, s? (slide de dados), k? (índice no deck), secao, titulo }
  function slidesDeDeck(deck, extra) {
    return deck.slides.map((s, k) => Object.assign({ tipo: 'conteudo', deck, s, k, titulo: s.titulo || '' }, extra || {}));
  }

  function seqDeck(deck, m) {
    const semana = U.semanaCurta(m, deck.semana);
    const secao = deck.topico || m.curto;
    return [
      { tipo: 'capa', titulo: 'Capa', secao, kicker: `Animação · ${m.curto} · ${semana}`, num: '', h1: deck.titulo, sub: deck.descricao || '',
        rotulo: `${deck.slides.length} slides`, topicos: deck.slides.map((s) => s.titulo || ''), rodape: [`${m.professor || ''} · ${m.nome}`, U.nomeSemana(m, deck.semana)] },
      ...slidesDeDeck(deck, { secao, rodapeDir: `${m.professor || m.curto} · ${semana}` }),
      { tipo: 'fim', titulo: 'Fim', secao, m, deck }
    ];
  }

  function seqMateria(m) {
    const aulas = (m.aulas || []).slice().sort((a, b) => a.semana - b.semana);
    const decks = new Map((m.decks || []).map((d) => [d.id, d]));
    const seq = [{ tipo: 'capa', titulo: 'Capa', secao: m.curto, kicker: `Matéria inteira · ${m.professor || ''}`, num: '', h1: m.nome,
      sub: '', rotulo: `${aulas.length} aulas`, numerar: true,
      topicos: aulas.map((a) => a.titulo), rodape: ['Inteli · Ciência da Computação · Módulo 8', 'Clique ou → para avançar · ← volta · I abre o índice'] }];
    aulas.forEach((a, ia) => {
      const semana = U.semanaCurta(m, a.semana);
      const secao = `Aula ${dois(ia + 1)} · ${a.titulo}`;
      const proprios = [];
      for (const s of a.slides) {
        if (s.deck) { const d = decks.get(s.deck); if (d) proprios.push(...slidesDeDeck(d, { secao, aula: a, rodapeDir: `${m.professor || m.curto} · ${semana}` })); }
        else proprios.push({ tipo: 'conteudo', s, k: 0, titulo: s.titulo || '', secao, aula: a, rodapeDir: `${m.professor || m.curto} · ${semana}` });
      }
      seq.push({ tipo: 'secao', titulo: a.titulo, secao, aula: a, kicker: `Aula ${dois(ia + 1)} de ${dois(aulas.length)} · ${semana}`, num: dois(ia + 1), h1: a.titulo,
        rotulo: `Nesta aula · ${proprios.length} slides`, topicos: proprios.map((x) => x.titulo).filter(Boolean), rodape: [`${m.professor || ''} · ${m.curto}`, U.nomeSemana(m, a.semana)] });
      seq.push(...proprios);
      if (a.resumo) seq.push({ tipo: 'fixar', titulo: 'Para fixar', secao, aula: a, resumo: a.resumo, rodapeDir: `${m.professor || m.curto} · ${semana}` });
    });
    seq.push({ tipo: 'fim', titulo: 'Fim', secao: m.curto, m });
    return seq;
  }

  // ---------- HTML de cada tipo ----------
  // No máximo 6 tópicos, espalhados pela aula (dá o roteiro sem virar parede de texto).
  function amostra(lista, n) {
    if (lista.length <= n) return lista.map((t, k) => [k, t]);
    return Array.from({ length: n }, (_, j) => { const k = Math.round((j * (lista.length - 1)) / (n - 1)); return [k, lista[k]]; });
  }
  const CAPA_MAX = 6;
  function htmlCapa(it, n) {
    const tops = amostra(it.topicos.filter(Boolean), n === undefined ? (it.tipo === 'capa' ? 8 : CAPA_MAX) : n);
    const linhas = Math.ceil(tops.length / 2); // lê de cima para baixo, uma coluna depois da outra
    return `<div class="kicker">${esc(it.kicker)}</div>
      <div class="capa-cab${it.num ? ' com-num' : ''}">
        ${it.num ? `<div class="num-aula">${esc(it.num)}</div>` : ''}
        <div class="capa-tit"><h1>${esc(it.h1)}</h1>${it.sub ? `<p class="sub">${esc(it.sub)}</p>` : ''}</div>
      </div>
      ${tops.length ? `<div class="capa-lista"><span class="lbl">${esc(it.rotulo || '')}</span>
        <ol class="${it.numerar ? 'numerada' : ''}" style="grid-template-rows: repeat(${linhas}, auto)">${tops.map(([k, t]) => `<li>${it.numerar ? `<b>${dois(k + 1)}</b>` : ''}<span>${esc(t)}</span></li>`).join('')}</ol></div>` : ''}
      <div class="profs"><span>${esc(it.rodape[0])}</span><span>${esc(it.rodape[1])}</span></div>`;
  }
  function rodape(num, it, m) {
    return `<div class="rodape"><span>${esc(num)} · ${esc(it.secao || m.curto)}</span><span>${esc(it.rodapeDir || m.curto)}</span></div>`;
  }
  function htmlConteudo(it, m, num) {
    return `<div class="kicker">${esc(it.secao || m.curto)}</div>
      ${it.s.titulo ? `<h2>${esc(it.s.titulo)}</h2>` : ''}
      <div class="corpo deck-corpo">${it.s.html}</div>
      ${rodape(num, it, m)}`;
  }
  function htmlFixar(it, m, num) {
    const r = it.resumo;
    return `<div class="kicker">Para fixar · ${esc(it.secao)}</div>
      <h2>O que levar desta aula para a prova</h2>
      <div class="corpo"><div class="fecho">
        <ol class="revisao">${r.pontos.map((p, k) => `<li data-s="${k + 1}">${p}</li>`).join('')}</ol>
        <div class="fecho-lado">
          ${r.chave ? `<div class="key" data-s="${r.pontos.length + 1}">${r.chave}</div>` : ''}
          ${r.pegadinha ? `<div class="trap" data-s="${r.pontos.length + 2}"><h4>Pegadinha</h4><p>${r.pegadinha}</p></div>` : ''}
        </div>
      </div></div>
      ${rodape(num, it, m)}`;
  }
  function htmlFim(it, m) {
    const nq = (m.questoes || []).length;
    return `<div class="kicker">Fim · ${esc(m.curto)}</div>
      <h1>${it.deck ? 'Fim desta animação' : 'Fim da matéria'}</h1>
      <p class="sub">${it.deck ? esc(it.deck.titulo) : 'Agora, teste o que ficou.'}</p>
      <div class="fim-links">
        ${nq ? `<a href="#/m/${esc(m.id)}/questoes">Treinar as ${nq} questões de ${esc(m.curto)} →</a>` : ''}
        <a href="#/m/${esc(m.id)}/resumo">Resumo rápido por aula →</a>
        <a href="#/m/${esc(m.id)}/glossario">Glossário →</a>
        <a href="#/m/${esc(m.id)}">Voltar para ${esc(m.curto)} →</a>
      </div>`;
  }

  // ---------- o apresentador ----------
  function apresentar(seq, m, el, opts) {
    const total = seq.length;
    let i = Math.min(Math.max(0, opts.slide || 0), total - 1);
    let p = 0, max = 0, timer = null, slideNoEndereco = i, modo = 'estatico';
    const rota = opts.rota; // ex.: '#/aula/programacao'
    el.dataset.titulo = opts.titulo || m.curto;
    const cssDecks = [...new Set(seq.filter((x) => x.deck && x.deck.css).map((x) => x.deck))].map((d) => d.css).join('\n');

    el.innerHTML = `${cssDecks ? `<style>${cssDecks}</style>` : ''}
      <div class="apres" tabindex="-1" role="region" aria-roledescription="apresentação" aria-label="${esc(opts.titulo || m.curto)}">
        <section class="slide" aria-live="polite"></section>
        <div class="apres-hud">
          <button type="button" data-acao="ant" title="Slide anterior (←)">←</button>
          <button type="button" data-acao="indice" title="Índice (I)">☰ <span class="hud-num"></span></button>
          <button type="button" data-acao="prox" title="Adiantar (→ ou clique)">→</button>
          <button type="button" data-acao="tela" title="Tela cheia (F)">⛶</button>
          <a href="${esc(opts.sair)}" title="Sair (Esc)">✕</a>
        </div>
        <div class="apres-prog" aria-hidden="true"><span></span></div>
        <nav class="apres-indice" hidden aria-label="Índice dos slides"></nav>
      </div>`;
    const apres = U.$('.apres', el);
    const slide = U.$('.slide', el);
    const prog = U.$('.apres-prog > span', el);
    const hudNum = U.$('.hud-num', el);
    const indiceEl = U.$('.apres-indice', el);
    document.body.classList.add('em-apresentacao');

    // ---------- escala ----------
    let fluido = false;
    function escala() {
      const w = apres.clientWidth, h = apres.clientHeight;
      fluido = w < 700 && h > w;
      apres.classList.toggle('fluido', fluido);
      if (fluido) { slide.style.transform = ''; slide.style.left = ''; slide.style.top = ''; return; }
      const k = Math.min(w / LARG, h / ALT);
      slide.style.transform = `scale(${k})`;
      slide.style.left = Math.max(0, (w - LARG * k) / 2) + 'px';
      slide.style.top = Math.max(0, (h - ALT * k) / 2) + 'px';
    }
    function caber() {
      const corpo = U.$('.corpo', slide);
      if (!corpo) return;
      corpo.style.fontSize = ''; corpo.style.zoom = '';
      if (fluido) return;
      // estoura se o corpo passa da altura ou da largura, ou se uma linha de código não cabe no bloco
      const largos = U.$$('pre', corpo);
      largos.forEach((x) => x.classList.remove('quebra'));
      const codigoLargo = () => largos.some((x) => x.offsetParent && x.scrollWidth > x.clientWidth + 2);
      const estoura = () => corpo.scrollHeight > corpo.clientHeight + 2 || corpo.scrollWidth > corpo.clientWidth + 2 || codigoLargo();
      let f = FONTE;
      corpo.style.fontSize = f + 'px';
      while (estoura() && f > FONTE_MIN) { f -= 0.5; corpo.style.fontSize = f + 'px'; }
      if (estoura() && codigoLargo()) {
        // código que nem em 16 px cabe na largura: quebra a linha em vez de cortar, e mede de novo
        largos.forEach((x) => x.classList.add('quebra'));
        f = FONTE; corpo.style.fontSize = f + 'px';
        while (estoura() && f > FONTE_MIN) { f -= 0.5; corpo.style.fontSize = f + 'px'; }
      }
      // último recurso (não deve acontecer: ferramentas/medir-slides.js acusa esses slides)
      if (estoura()) { slide.dataset.naoCabe = '1'; corpo.style.zoom = Math.max(0.7, Math.min(corpo.clientHeight / corpo.scrollHeight, corpo.clientWidth / corpo.scrollWidth)).toFixed(3); }
      else delete slide.dataset.naoCabe;
    }

    // ---------- desenho ----------
    function desenhar(irParaFim) {
      pararTimer();
      const it = seq[i];
      const num = dois(seq.slice(0, i + 1).filter((x) => x.tipo === 'conteudo' || x.tipo === 'fixar').length);
      const ehCapa = it.tipo === 'capa' || it.tipo === 'secao';
      slide.className = 'slide ' + (ehCapa ? 'capa' : it.tipo === 'fim' ? 'capa fim' : (i % 2 ? '' : 'par')) + (it.deck ? ' ' + it.deck.id : '');
      slide.innerHTML = ehCapa ? htmlCapa(it) : it.tipo === 'fim' ? htmlFim(it, m) : it.tipo === 'fixar' ? htmlFixar(it, m, num) : htmlConteudo(it, m, num);
      if (ehCapa && !fluido) {
        // a capa encolhe o roteiro (menos tópicos) até caber, sem cortar o título
        let n = U.$$('.capa-lista li', slide).length;
        while (n > 0 && capaNaoCabe()) { n = n > 3 ? n - 1 : 0; slide.innerHTML = htmlCapa(it, n); }
      }
      // SVG solto no corpo ganha um cartão branco
      U.$$('.corpo > svg', slide).forEach((svg) => { const f = document.createElement('div'); f.className = 'diagram'; svg.replaceWith(f); f.appendChild(svg); });
      if (window.Glos) Glos.marcar(U.$('.corpo', slide), m);
      modo = it.tipo === 'conteudo' ? modoDoSlide(slide, it) : 'estatico';
      normalizar(slide, modo);
      max = modo === 'estatico' ? 0 : totalPassos(slide, it.s);
      aplicar(slide, max); caber();               // mede com tudo visível
      p = irParaFim || reduzido() ? max : 0;
      aplicar(slide, p);
      rodarScripts();
      atualizar();
      if (p < max) agendar();
    }
    function capaNaoCabe() {
      const r0 = slide.getBoundingClientRect(), k = r0.height / ALT || 1;
      const topo = U.$('.kicker', slide).getBoundingClientRect().top;
      const fim = (U.$('.capa-lista', slide) || U.$('.capa-cab', slide)).getBoundingClientRect().bottom;
      return topo < r0.top + 28 * k || fim > U.$('.profs', slide).getBoundingClientRect().top - 18 * k;
    }
    function rodarScripts() {
      const it = seq[i];
      if (it.tipo !== 'conteudo') return;
      try { if (typeof it.s.script === 'function') it.s.script(slide, p); } catch (e) { console.error('Erro no script do slide', e); }
      try { if (it.deck && typeof it.deck.script === 'function') it.deck.script(slide, p, it.k); } catch (e) { console.error('Erro no script do deck', e); }
    }
    function atualizar() {
      hudNum.textContent = `${i + 1}/${total}`;
      prog.style.width = (((i + (max ? p / max : 1)) / total) * 100).toFixed(2) + '%';
      U.$('[data-acao=ant]', el).disabled = i === 0;
      U.$('[data-acao=prox]', el).disabled = i === total - 1;
      if (opts.aoMudar) opts.aoMudar(i, total);
      if (i === total - 1 && opts.aoTerminar) opts.aoTerminar();
      if (i !== slideNoEndereco) { slideNoEndereco = i; try { history.replaceState(null, '', `${rota}${i ? '?s=' + i : ''}`); } catch (e) {} }
    }

    // ---------- animação automática ----------
    // Ritmo: rápido. O próximo passo espera só o bastante para ver a mudança e ler a frase que veio com ela.
    // Na pergunta, a resposta espera um pouco para dar tempo de pensar (clique mostra na hora).
    function espera(passoAtual) {
      if (modo === 'quiz') return 3200;
      if (passoAtual === 0) return 700;
      const chars = U.$$(`[data-s="${passoAtual}"]`, slide).reduce((a, x) => a + txt(x), 0);
      return Math.max(500, Math.min(1900, 350 + chars * 11));
    }
    function agendar() {
      pararTimer();
      if (p >= max) return;
      timer = setTimeout(() => { irPasso(p + 1); agendar(); }, espera(p));
    }
    function pararTimer() { if (timer) { clearTimeout(timer); timer = null; } }
    function irPasso(np) { p = np; aplicar(slide, p); rodarScripts(); atualizar(); }

    function prox() {
      if (p < max) { irPasso(p + 1); agendar(); }   // adianta um passo e segue tocando
      else if (i < total - 1) { i++; desenhar(false); }
    }
    function ant() { if (i > 0) { i--; desenhar(true); } }
    function irSlide(k) { i = Math.max(0, Math.min(total - 1, k)); fecharIndice(); desenhar(false); }
    function fimDoSlide() { pararTimer(); if (p < max) irPasso(max); }
    function rever() { irPasso(0); agendar(); }

    // ---------- índice ----------
    function abrirIndice() {
      let secao = null, html = '';
      seq.forEach((it, k) => {
        if (it.secao !== secao && (it.tipo === 'secao' || k === 0 || it.tipo === 'capa')) { secao = it.secao; html += `<h3>${esc(it.tipo === 'capa' ? m.curto : it.secao)}</h3>`; }
        else if (it.secao !== secao) { secao = it.secao; html += `<h3>${esc(it.secao)}</h3>`; }
        html += `<button type="button" data-k="${k}" class="${k === i ? 'atual' : ''}"><b>${k + 1}</b>${esc(it.tipo === 'secao' ? 'Capa da aula' : it.titulo || it.tipo)}</button>`;
      });
      indiceEl.innerHTML = `<div class="ind-cab"><span class="lbl">Índice</span><button type="button" data-acao="fechar-indice">Fechar (Esc)</button></div><div class="ind-lista">${html}</div>`;
      indiceEl.hidden = false;
      const atual = U.$('.atual', indiceEl); if (atual) atual.scrollIntoView({ block: 'center' });
    }
    function fecharIndice() { indiceEl.hidden = true; }

    // ---------- eventos ----------
    let hudTimer = null;
    function mostrarHud() { apres.classList.add('hud-on'); clearTimeout(hudTimer); hudTimer = setTimeout(() => apres.classList.remove('hud-on'), 2200); }
    apres.addEventListener('mousemove', mostrarHud);
    apres.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-acao], [data-k]');
      if (b) {
        ev.stopPropagation();
        if (b.dataset.k !== undefined) return irSlide(Number(b.dataset.k));
        const a = b.dataset.acao;
        if (a === 'prox') prox(); else if (a === 'ant') ant();
        else if (a === 'indice') { if (indiceEl.hidden) abrirIndice(); else fecharIndice(); }
        else if (a === 'fechar-indice') fecharIndice();
        else if (a === 'tela') telaCheia();
        return;
      }
      if (!indiceEl.hidden || ev.target.closest('a, input, select, textarea, label, .glos, .apres-hud')) return;
      prox(); // clique em qualquer lugar do slide adianta
    });
    let x0 = null, y0 = null;
    apres.addEventListener('touchstart', (ev) => { x0 = ev.touches[0].clientX; y0 = ev.touches[0].clientY; }, { passive: true });
    apres.addEventListener('touchend', (ev) => {
      if (x0 === null) return;
      const dx = ev.changedTouches[0].clientX - x0, dy = ev.changedTouches[0].clientY - y0; x0 = null;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) { ev.preventDefault(); if (dx < 0) { if (i < total - 1) { i++; desenhar(false); } } else ant(); }
    });
    function telaCheia() {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (apres.requestFullscreen) apres.requestFullscreen().catch(() => {});
    }
    function tecla(ev) {
      if (ev.target.closest?.('input, textarea, select')) return;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const k = ev.key;
      if (k === 'Escape') { if (!indiceEl.hidden) { fecharIndice(); ev.preventDefault(); } else if (!document.fullscreenElement) location.hash = opts.sair; return; }
      if (!indiceEl.hidden && k !== 'i' && k !== 'I') return;
      if (k === 'ArrowRight' || k === 'PageDown' || k === ' ' || k === 'Enter') { ev.preventDefault(); prox(); }
      else if (k === 'ArrowLeft' || k === 'PageUp' || k === 'Backspace') { ev.preventDefault(); ant(); }
      else if (k === 'ArrowDown') { ev.preventDefault(); fimDoSlide(); }
      else if (k === 'ArrowUp' || k === 'r' || k === 'R') { ev.preventDefault(); rever(); }
      else if (k === 'Home') { ev.preventDefault(); irSlide(0); }
      else if (k === 'End') { ev.preventDefault(); irSlide(total - 1); }
      else if (k === 'f' || k === 'F') { ev.preventDefault(); telaCheia(); }
      else if (k === 'i' || k === 'I') { ev.preventDefault(); if (indiceEl.hidden) abrirIndice(); else fecharIndice(); }
      else if (/^[1-9]$/.test(k) && opts.saltos) { const alvo = opts.saltos[Number(k) - 1]; if (alvo !== undefined) { ev.preventDefault(); irSlide(alvo); } }
    }
    document.addEventListener('keydown', tecla);
    const ro = new ResizeObserver(() => { const era = fluido; escala(); if (era !== fluido) desenhar(true); });
    ro.observe(apres);
    escala();
    desenhar(false);
    mostrarHud();
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (slide.isConnected) { const q = p; aplicar(slide, max); caber(); aplicar(slide, q); } });
    apres.focus({ preventScroll: true });
    return function limpar() {
      pararTimer(); clearTimeout(hudTimer);
      document.removeEventListener('keydown', tecla);
      ro.disconnect();
      document.body.classList.remove('em-apresentacao');
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      if (window.Glos) Glos.esconder();
    };
  }

  // Um deck de tópico.
  function montar(deck, m, el, opts = {}) {
    return apresentar(seqDeck(deck, m), m, el, {
      slide: opts.slide, titulo: deck.titulo, rota: `#/deck/${deck.id}`, sair: opts.sair || `#/m/${m.id}/aulas`,
      aoTerminar: () => P.deckVisto(deck.id)
    });
  }
  // A matéria inteira, aula por aula.
  function materia(m, el, opts = {}) {
    const seq = seqMateria(m);
    const saltos = seq.map((x, k) => (x.tipo === 'secao' ? k : -1)).filter((k) => k >= 0);
    return apresentar(seq, m, el, {
      slide: opts.slide, titulo: m.nome, rota: `#/aula/${m.id}`, sair: `#/m/${m.id}/aulas`, saltos,
      aoMudar: (i, total) => P.posicaoAula(m.id, i, total),
      aoTerminar: () => { for (const d of m.decks || []) P.deckVisto(d.id); }
    });
  }
  // Índices úteis para a página da matéria: onde começa cada aula na sequência.
  function inicioDasAulas(m) {
    const seq = seqMateria(m);
    const r = {};
    seq.forEach((x, k) => { if (x.tipo === 'secao' && r[x.aula.semana] === undefined) r[x.aula.semana] = k; });
    return { inicio: r, total: seq.length, contagem: seq.filter((x) => x.tipo === 'conteudo').length };
  }

  window.Deck = { montar, materia, inicioDasAulas, totalPassos, aplicar };
})();
