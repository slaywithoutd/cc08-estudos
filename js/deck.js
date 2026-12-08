/* Motor dos decks animados.
   Passos declarativos: data-s="n" (aparece), data-s-out="n" (some), data-s-cls="n:classe m:outra". */
(function () {
  'use strict';
  const { esc } = U;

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

  function montar(deck, m, el, opts = {}) {
    let i = Math.min(Math.max(0, opts.slide || 0), deck.slides.length - 1);
    let p = 0;
    let max = 0;
    let auto = null;

    el.innerHTML = `
      <div class="migalha"><a href="#/">Início</a> › <a href="#/m/${esc(m.id)}/decks">${esc(m.curto)}</a> › Decks</div>
      <div class="linha entre"><h1 style="margin:.2em 0">${esc(deck.titulo)}</h1>
        <span class="tag">${esc(U.semanaCurta(m, deck.semana))} · ${esc(deck.topico || '')}</span></div>
      ${deck.descricao ? `<p class="muted">${esc(deck.descricao)}</p>` : ''}
      ${deck.css ? `<style>${deck.css}</style>` : ''}
      <div class="deck ${esc(deck.id)}">
        <div class="deck-barra" aria-hidden="true"><span></span></div>
        <section class="deck-palco" aria-live="polite" tabindex="0" aria-label="Slide do deck. Use as setas para avançar."></section>
        <div class="deck-controles">
          <div class="linha">
            <button class="btn" data-acao="ant" aria-label="Voltar">◀ Voltar</button>
            <button class="btn prim" data-acao="prox" aria-label="Avançar">Avançar ▶</button>
            <button class="btn" data-acao="auto" aria-pressed="false">⏵ Automático</button>
            <button class="btn" data-acao="rever">↺ Rever slide</button>
            <button class="btn" data-acao="tela">⛶ Tela cheia</button>
          </div>
          <div class="linha"><span class="muted peq contador"></span></div>
        </div>
        <div class="deck-pontos" role="tablist" aria-label="Slides">
          ${deck.slides.map((s, k) => `<button role="tab" aria-label="Slide ${k + 1}: ${esc(s.titulo || '')}" data-k="${k}"></button>`).join('')}
        </div>
        <p class="muted peq">Atalhos: <kbd>→</kbd> ou <kbd>espaço</kbd> avança, <kbd>←</kbd> volta, <kbd>Home</kbd>/<kbd>End</kbd> primeiro/último slide.</p>
      </div>`;

    const palco = U.$('.deck-palco', el);
    const contador = U.$('.contador', el);
    const barra = U.$('.deck-barra > span', el);
    const pontos = U.$$('.deck-pontos button', el);
    const btnAuto = U.$('[data-acao=auto]', el);

    function desenhar(irParaFim) {
      const s = deck.slides[i];
      palco.innerHTML = `${s.titulo ? `<h2>${esc(s.titulo)}</h2>` : ''}<div class="deck-corpo">${s.html}</div>${s.notas ? `<div class="deck-notas">${s.notas}</div>` : ''}`;
      max = totalPassos(palco, s);
      p = irParaFim ? max : 0;
      // força o estado inicial sem animação e depois aplica o passo
      aplicar(palco, irParaFim ? max : 0);
      rodarScripts();
      atualizar();
    }
    function rodarScripts() {
      const s = deck.slides[i];
      try { if (typeof s.script === 'function') s.script(palco, p); } catch (e) { console.error('Erro no script do slide', e); }
      try { if (typeof deck.script === 'function') deck.script(palco, p, i); } catch (e) { console.error('Erro no script do deck', e); }
    }
    function atualizar() {
      contador.textContent = `Slide ${i + 1} de ${deck.slides.length}` + (max ? ` · passo ${p} de ${max}` : '');
      pontos.forEach((b, k) => { b.classList.toggle('atual', k === i); b.setAttribute('aria-selected', k === i); });
      const frac = (i + (max ? p / max : 1)) / deck.slides.length;
      barra.style.width = Math.round(frac * 100) + '%';
      U.$('[data-acao=ant]', el).disabled = i === 0 && p === 0;
      const fim = i === deck.slides.length - 1 && p === max;
      U.$('[data-acao=prox]', el).disabled = fim;
      if (fim) { P.deckVisto(deck.id); pararAuto(); }
    }
    function irPasso(np) { p = np; aplicar(palco, p); rodarScripts(); atualizar(); }
    function prox() {
      if (p < max) irPasso(p + 1);
      else if (i < deck.slides.length - 1) { i++; desenhar(false); }
    }
    function ant() {
      if (p > 0) irPasso(p - 1);
      else if (i > 0) { i--; desenhar(true); }
    }
    function irSlide(k) { i = Math.max(0, Math.min(deck.slides.length - 1, k)); desenhar(false); }
    function pararAuto() { if (auto) { clearInterval(auto); auto = null; } btnAuto.setAttribute('aria-pressed', 'false'); btnAuto.textContent = '⏵ Automático'; }
    function alternarAuto() {
      if (auto) return pararAuto();
      btnAuto.setAttribute('aria-pressed', 'true'); btnAuto.textContent = '⏸ Pausar';
      auto = setInterval(prox, 1800);
    }

    el.addEventListener('click', (ev) => {
      const b = ev.target.closest('[data-acao], .deck-pontos button');
      if (!b) return;
      if (b.dataset.k !== undefined) return irSlide(Number(b.dataset.k));
      const a = b.dataset.acao;
      if (a === 'prox') prox();
      else if (a === 'ant') ant();
      else if (a === 'auto') alternarAuto();
      else if (a === 'rever') irPasso(0);
      else if (a === 'tela') {
        const alvo = U.$('.deck', el);
        if (document.fullscreenElement) document.exitFullscreen(); else if (alvo.requestFullscreen) alvo.requestFullscreen();
      }
    });
    function tecla(ev) {
      if (ev.target.closest('input, textarea, select')) return;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const k = ev.key;
      if (k === 'ArrowRight' || k === 'PageDown' || (k === ' ' && !ev.target.closest('button'))) { ev.preventDefault(); prox(); }
      else if (k === 'ArrowLeft' || k === 'PageUp') { ev.preventDefault(); ant(); }
      else if (k === 'Home') { ev.preventDefault(); irSlide(0); }
      else if (k === 'End') { ev.preventDefault(); irSlide(deck.slides.length - 1); }
    }
    document.addEventListener('keydown', tecla);
    desenhar(false);
    palco.focus({ preventScroll: true });
    return function limpar() { document.removeEventListener('keydown', tecla); pararAuto(); };
  }

  window.Deck = { montar, totalPassos, aplicar };
})();
