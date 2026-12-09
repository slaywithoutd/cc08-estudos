/* Motor dos decks: cada deck vira uma aula em slides 16:9 (1280 × 720, em escala).
   Capa e fecho ("Para fixar") são gerados a partir dos dados; os slides de conteúdo vêm de deck.slides.
   Passos declarativos: data-s="n" (aparece), data-s-out="n" (some), data-s-cls="n:classe m:outra". */
(function () {
  'use strict';
  const { esc } = U;
  const LARG = 1280, ALT = 720;
  const FONTE = 23, FONTE_MIN = 12.5; // fonte do corpo: começa grande (como num projetor) e diminui até caber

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
    return Math.max(0, slide.passos || 0, ...declarados);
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
      // Para cada classe vale o par de maior passo <= p que a menciona.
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

  const dois = (n) => String(n).padStart(2, '0');
  const semTags = (h) => String(h || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();

  function montar(deck, m, el, opts = {}) {
    const n = deck.slides.length;
    const total = n + 2; // capa + conteúdo + fecho
    let i = Math.min(Math.max(0, opts.slide || 0), total - 1);
    let p = 0;
    let max = 0;
    let auto = null;
    let slideNoEndereco = i;
    const semana = U.semanaCurta(m, deck.semana);
    const nomeSemana = U.nomeSemana(m, deck.semana);

    el.innerHTML = `
      <div class="migalha"><a href="#/">Início</a> › <a href="#/m/${esc(m.id)}/decks">${esc(m.curto)}</a> › Aulas</div>
      ${deck.css ? `<style>${deck.css}</style>` : ''}
      <div class="deck aula ${esc(deck.id)}">
        <div class="aula-cab">
          <h1>${esc(deck.titulo)}</h1>
          <span class="tag">${esc(semana)} · ${esc(deck.topico || '')}</span>
        </div>
        <div class="aula-tela" tabindex="0" aria-roledescription="apresentação" aria-label="Aula: ${esc(deck.titulo)}. Use as setas para avançar.">
          <section class="slide" aria-live="polite"></section>
          <div class="aula-prog" aria-hidden="true"></div>
        </div>
        <div class="aula-controles">
          <div class="linha">
            <button class="btn" data-acao="ant" aria-label="Voltar">← Voltar</button>
            <button class="btn prim" data-acao="prox" aria-label="Avançar">Avançar →</button>
            <button class="btn" data-acao="auto" aria-pressed="false">⏵ Automático</button>
            <button class="btn" data-acao="rever">↺ Rever slide</button>
            <button class="btn" data-acao="tela">⛶ Tela cheia</button>
          </div>
          <span class="contador"></span>
        </div>
        <nav class="aula-indice" aria-label="Slides da aula">
          <button data-k="0" title="Capa">Capa</button>
          ${deck.slides.map((s, k) => `<button data-k="${k + 1}" title="${esc(s.titulo || '')}">${dois(k + 1)}</button>`).join('')}
          <button data-k="${total - 1}" title="Para fixar">Fim</button>
        </nav>
        <aside class="aula-notas" hidden><span class="lbl">Fala do professor</span><div class="notas-txt"></div></aside>
        <p class="muted peq">Atalhos: <kbd>→</kbd> ou <kbd>espaço</kbd> avança, <kbd>←</kbd> volta, <kbd>Home</kbd>/<kbd>End</kbd> capa/fim, <kbd>F</kbd> tela cheia.</p>
      </div>`;

    const tela = U.$('.aula-tela', el);
    const slide = U.$('.slide', el);
    const prog = U.$('.aula-prog', el);
    const notas = U.$('.aula-notas', el);
    const notasTxt = U.$('.notas-txt', el);
    const contador = U.$('.contador', el);
    const botoesIdx = U.$$('.aula-indice button', el);
    const btnAuto = U.$('[data-acao=auto]', el);

    // ---------- escala: o slide tem 1280 × 720 e é reduzido para caber ----------
    let fluido = false;
    function escala() {
      const cheia = document.fullscreenElement === tela;
      const w = tela.clientWidth;
      fluido = !cheia && w < 720;
      tela.classList.toggle('fluido', fluido);
      if (fluido) { slide.style.transform = ''; slide.style.left = ''; slide.style.top = ''; return; }
      const h = cheia ? tela.clientHeight : w * ALT / LARG;
      const k = Math.min(w / LARG, h / ALT);
      slide.style.transform = `scale(${k})`;
      slide.style.left = Math.max(0, (w - LARG * k) / 2) + 'px';
      slide.style.top = Math.max(0, (h - ALT * k) / 2) + 'px';
    }
    // Diminui a fonte do corpo do slide até o conteúdo caber; se ainda sobrar, aplica zoom no corpo.
    function caber() {
      const corpo = U.$('.corpo', slide);
      if (!corpo) return;
      corpo.style.fontSize = ''; corpo.style.zoom = '';
      if (fluido) return;
      const estoura = () => corpo.scrollHeight > corpo.clientHeight + 2 || corpo.scrollWidth > corpo.clientWidth + 2;
      let f = FONTE;
      corpo.style.fontSize = f + 'px';
      while (estoura() && f > FONTE_MIN) { f -= 0.5; corpo.style.fontSize = f + 'px'; }
      if (estoura()) {
        const z = Math.max(0.55, Math.min(corpo.clientHeight / corpo.scrollHeight, corpo.clientWidth / corpo.scrollWidth));
        corpo.style.zoom = z.toFixed(3);
      }
    }

    // ---------- montagem de cada tipo de slide ----------
    const rodape = (num) => `<div class="rodape"><span>${num} · ${esc(deck.titulo)}</span><span>${esc(m.professor || m.curto)} · ${esc(semana)}</span></div>`;

    function htmlCapa() {
      return `<div class="kicker">Aula · ${esc(m.curto)}</div>
        <div class="num-aula">${esc(semana.replace(/^S(?=\d)/, ''))}</div>
        <h1>${esc(deck.titulo)}</h1>
        ${deck.descricao ? `<p class="sub">${esc(deck.descricao)}</p>` : ''}
        <div class="topicos">${deck.slides.map((s, k) => `<span><b>${dois(k + 1)}</b>${esc(s.titulo || '')}</span>`).join('')}</div>
        <div class="profs"><span>${esc(m.professor || '')} · ${esc(m.nome)}</span><span>${esc(nomeSemana)} · ${n} slides</span></div>`;
    }
    function htmlConteudo(s, k) {
      return `<div class="kicker">${esc(deck.topico || m.curto)} · ${dois(k + 1)}/${dois(n)}</div>
        ${s.titulo ? `<h2>${esc(s.titulo)}</h2>` : ''}
        <div class="corpo deck-corpo">${s.html}</div>
        ${rodape(dois(k + 1))}`;
    }
    function htmlFecho() {
      const links = [
        (m.questoes || []).length ? `<a href="#/m/${esc(m.id)}/questoes">Treinar as questões de ${esc(m.curto)} →</a>` : '',
        `<a href="#/m/${esc(m.id)}/resumos">Ler os resumos de ${esc(m.curto)} →</a>`,
        `<a href="#/m/${esc(m.id)}/decks">Escolher outra aula →</a>`
      ].join('');
      return `<div class="kicker">Para fixar · ${esc(deck.topico || m.curto)}</div>
        <h2>O que esta aula mostrou, em ${n} slides</h2>
        <div class="corpo"><div class="fecho">
          <ol class="revisao">${deck.slides.map((s) => `<li>${esc(s.titulo || semTags(s.html).slice(0, 80))}</li>`).join('')}</ol>
          <div class="chave"><span class="lbl">Próximo passo</span>${deck.descricao ? `<p style="margin:.2em 0 .6em">${esc(deck.descricao)}</p>` : ''}${links}</div>
        </div></div>
        ${rodape('FIM')}`;
    }

    function desenhar(irParaFim) {
      const tipo = i === 0 ? 'capa' : i === total - 1 ? 'fecho' : 'conteudo';
      const s = tipo === 'conteudo' ? deck.slides[i - 1] : null;
      slide.className = 'slide ' + (tipo === 'capa' ? 'capa' : (i % 2 ? '' : 'par'));
      slide.innerHTML = tipo === 'capa' ? htmlCapa() : tipo === 'fecho' ? htmlFecho() : htmlConteudo(s, i - 1);
      // SVG solto no corpo ganha um cartão branco, como as figuras da aula
      U.$$('.corpo > svg', slide).forEach((svg) => {
        const f = document.createElement('div'); f.className = 'fig';
        svg.replaceWith(f); f.appendChild(svg);
      });
      if (s && s.notas) { notasTxt.innerHTML = s.notas; notas.hidden = false; }
      else { notasTxt.innerHTML = ''; notas.hidden = true; }
      max = s ? Math.max(totalPassos(slide, s), totalPassos(notasTxt, {})) : 0;
      // mede com tudo visível (o tamanho final) e depois volta ao passo certo
      aplicar(slide, max); aplicar(notasTxt, max);
      caber();
      p = irParaFim ? max : 0;
      aplicar(slide, p); aplicar(notasTxt, p);
      rodarScripts();
      atualizar();
    }
    function rodarScripts() {
      const s = deck.slides[i - 1];
      if (!s) return;
      try { if (typeof s.script === 'function') s.script(slide, p); } catch (e) { console.error('Erro no script do slide', e); }
      try { if (typeof deck.script === 'function') deck.script(slide, p, i - 1); } catch (e) { console.error('Erro no script do deck', e); }
    }
    function atualizar() {
      const rot = i === 0 ? 'Capa' : i === total - 1 ? 'Para fixar' : `Slide ${i} de ${n}`;
      contador.textContent = rot + (max ? ` · passo ${p} de ${max}` : '');
      botoesIdx.forEach((b) => { const at = Number(b.dataset.k) === i; b.classList.toggle('atual', at); if (at) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
      const frac = (i + (max ? p / max : 1)) / total;
      prog.style.width = (Math.min(1, frac) * 100).toFixed(1) + '%';
      U.$('[data-acao=ant]', el).disabled = i === 0 && p === 0;
      const fim = i === total - 1;
      U.$('[data-acao=prox]', el).disabled = fim;
      U.$('[data-acao=rever]', el).disabled = !max;
      if (fim) { P.deckVisto(deck.id); pararAuto(); }
      // o endereço guarda o slide atual (só quando o slide muda: o navegador limita replaceState em série)
      if (i !== slideNoEndereco) { slideNoEndereco = i; try { history.replaceState(null, '', `#/deck/${deck.id}${i ? '?s=' + i : ''}`); } catch (e) {} }
    }
    function irPasso(np) { p = np; aplicar(slide, p); aplicar(notasTxt, p); rodarScripts(); atualizar(); }
    function prox() {
      if (p < max) irPasso(p + 1);
      else if (i < total - 1) { i++; desenhar(false); }
    }
    function ant() {
      if (p > 0) irPasso(p - 1);
      else if (i > 0) { i--; desenhar(true); }
    }
    function irSlide(k) { i = Math.max(0, Math.min(total - 1, k)); desenhar(false); }
    function pararAuto() { if (auto) { clearInterval(auto); auto = null; } btnAuto.setAttribute('aria-pressed', 'false'); btnAuto.textContent = '⏵ Automático'; }
    function alternarAuto() {
      if (auto) return pararAuto();
      btnAuto.setAttribute('aria-pressed', 'true'); btnAuto.textContent = '⏸ Pausar';
      auto = setInterval(prox, 2200);
    }
    function telaCheia() {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (tela.requestFullscreen) tela.requestFullscreen();
    }

    el.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-acao], .aula-indice button');
      if (!b) return;
      if (b.dataset.k !== undefined) return irSlide(Number(b.dataset.k));
      const a = b.dataset.acao;
      if (a === 'prox') prox();
      else if (a === 'ant') ant();
      else if (a === 'auto') alternarAuto();
      else if (a === 'rever') irPasso(0);
      else if (a === 'tela') telaCheia();
    });
    // clique na metade direita do slide avança; na esquerda, volta (fora de links e controles)
    tela.addEventListener('click', (ev) => {
      if (ev.target.closest('a, button, input, select, textarea, label')) return;
      const r = tela.getBoundingClientRect();
      if (ev.clientX - r.left > r.width * 0.35) prox(); else ant();
    });
    let x0 = null;
    tela.addEventListener('touchstart', (ev) => { x0 = ev.touches[0].clientX; }, { passive: true });
    tela.addEventListener('touchend', (ev) => {
      if (x0 === null) return;
      const dx = ev.changedTouches[0].clientX - x0; x0 = null;
      if (Math.abs(dx) > 50) { if (dx < 0) prox(); else ant(); }
    });
    function tecla(ev) {
      if (ev.target.closest('input, textarea, select')) return;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const k = ev.key;
      if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !ev.target.closest('button'))) { ev.preventDefault(); prox(); }
      else if (k === 'ArrowLeft' || k === 'PageUp') { ev.preventDefault(); ant(); }
      else if (k === 'Home') { ev.preventDefault(); irSlide(0); }
      else if (k === 'End') { ev.preventDefault(); irSlide(total - 1); }
      else if (k === 'f' || k === 'F') { ev.preventDefault(); telaCheia(); }
    }
    document.addEventListener('keydown', tecla);
    const ro = new ResizeObserver(() => { const era = fluido; escala(); if (era !== fluido) desenhar(p === max && max > 0); });
    ro.observe(tela);
    const aoMudarTela = () => { escala(); };
    document.addEventListener('fullscreenchange', aoMudarTela);
    escala();
    desenhar(false);
    // as fontes da web chegam depois: mede de novo quando carregarem
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (slide.isConnected) { const q = p; aplicar(slide, max); caber(); aplicar(slide, q); } });
    tela.focus({ preventScroll: true });
    return function limpar() {
      document.removeEventListener('keydown', tecla);
      document.removeEventListener('fullscreenchange', aoMudarTela);
      ro.disconnect();
      pararAuto();
    };
  }

  window.Deck = { montar, totalPassos, aplicar };
})();
