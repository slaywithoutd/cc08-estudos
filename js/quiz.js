/* Renderização de uma questão objetiva.
   modos: 'imediato' (treino: corrige na hora), 'prova' (só marca), 'revisao' (mostra gabarito comentado). */
(function () {
  'use strict';
  const { esc, LETRAS } = U;
  const NOME_FORMATO = { multipla: 'múltipla escolha', 'assercao-razao': 'asserção-razão', afirmativas: 'análise de afirmativas', codigo: 'código', 'vf-soma': 'V/F soma' };

  function cabecalho(q, m, opts) {
    const marcado = P.marcadoRevisar(q.id);
    const fonte = opts.mostrarMateria ? `<span class="tag" style="border-color:${esc(m.cor)}">${esc(m.curto)}</span>` : '';
    return `<div class="meta">
      ${opts.numero ? `<strong>Questão ${opts.numero}${opts.total ? ' de ' + opts.total : ''}</strong>` : ''}
      ${fonte}
      <span class="tag">${esc(U.semanaCurta(m, q.semana))}</span>
      <span class="tag">${esc(q.topico)}</span>
      <span class="tag ${U.slugDif(q.dificuldade)}">${esc(q.dificuldade)}</span>
      <span class="tag">${esc(NOME_FORMATO[q.formato] || q.formato)}</span>
      <button type="button" class="btn peq btn-revisar ${marcado ? 'marcado' : ''}" aria-pressed="${marcado}" style="margin-left:auto">
        ${marcado ? '★ Marcada para revisar' : '☆ Revisar depois'}</button>
    </div>`;
  }

  function render(q, m, el, opts = {}) {
    const modo = opts.modo || 'imediato';
    const alts = U.alternativas(q);
    const anterior = P.resposta(q.id);
    // o mesmo contêiner é reaproveitado entre questões: a marca da questão anterior não vale para esta
    delete el.dataset.respondida;
    el.innerHTML = `<article class="questao" data-qid="${esc(q.id)}">
      ${cabecalho(q, m, opts)}
      <div class="enunciado">${q.enunciado}</div>
      <ol class="alts" role="list">
        ${alts.map((a, i) => `<li><button type="button" class="alt" data-i="${i}" aria-label="Alternativa ${LETRAS[i]}">
            <span class="letra" aria-hidden="true">${LETRAS[i]}</span>
            <span class="txt">${a}<span class="coment"></span></span></button></li>`).join('')}
      </ol>
      <div class="resultado" aria-live="polite"></div>
      ${modo === 'imediato' && anterior ? `<p class="muted peq">Você já respondeu esta questão antes (${anterior.certa ? 'acertou' : 'errou'} na última vez). Pode tentar de novo.</p>` : ''}
    </article>`;

    if (window.Glos) Glos.marcar(el.querySelector('.enunciado'), m);
    const btnRev = el.querySelector('.btn-revisar');
    btnRev.addEventListener('click', () => {
      const on = P.alternarRevisar(q.id);
      btnRev.classList.toggle('marcado', on);
      btnRev.setAttribute('aria-pressed', on);
      btnRev.textContent = on ? '★ Marcada para revisar' : '☆ Revisar depois';
      if (opts.onRevisar) opts.onRevisar(on);
    });

    const botoes = Array.from(el.querySelectorAll('.alt'));
    if (modo === 'revisao') { corrigir(el, q, opts.escolha); return; }
    if (modo === 'prova' && Number.isInteger(opts.escolha)) botoes[opts.escolha].classList.add('escolhida');

    botoes.forEach((b) => b.addEventListener('click', () => escolher(Number(b.dataset.i))));
    function escolher(i) {
      if (modo === 'prova') {
        botoes.forEach((b) => b.classList.remove('escolhida'));
        botoes[i].classList.add('escolhida');
        if (opts.onEscolha) opts.onEscolha(i);
        return;
      }
      if (el.dataset.respondida) return;
      el.dataset.respondida = '1';
      P.responder(q.id, i, q.correta);
      corrigir(el, q, i);
      if (opts.onResponder) opts.onResponder(i === q.correta);
    }
    el._escolher = escolher;
  }

  function corrigir(el, q, escolha) {
    const botoes = Array.from(el.querySelectorAll('.alt'));
    botoes.forEach((b, i) => {
      b.disabled = true;
      if (i === q.correta) b.classList.add('certa');
      else if (i === escolha) b.classList.add('errada');
      // tira um "Correta."/"Incorreta." que já venha no texto, para não repetir
      const c = String((q.comentarios || [])[i] || '').replace(/^\s*(<(strong|b)>)?\s*((in)?corret[ao]s?|errad[ao]s?|cert[ao]s?)(?![a-zà-ú])\s*[.:!—–-]*\s*(<\/(strong|b)>)?\s*[.:—–-]?\s*/i, '');
      if (c) b.querySelector('.coment').innerHTML = `<strong>${i === q.correta ? 'Correta.' : 'Incorreta.'}</strong> ${c}`;
    });
    const res = el.querySelector('.resultado');
    const acertou = escolha === q.correta;
    const semResposta = !Number.isInteger(escolha);
    res.innerHTML = `<div class="feedback ${acertou ? 'ok' : 'err'}">${semResposta ? `Sem resposta. Gabarito: ${LETRAS[q.correta]}.` : acertou ? `Acertou! Gabarito: ${LETRAS[q.correta]}.` : `Errou: você marcou ${LETRAS[escolha]}, o gabarito é ${LETRAS[q.correta]}.`}</div>
      ${q.comentario ? `<div class="comentario-geral card"><strong>Comentário:</strong> ${q.comentario}</div>` : ''}`;
  }

  // Teclas A–E / 1–5 escolhem a alternativa da questão visível.
  function atalhos(ev, el) {
    if (ev.target.closest?.('input, textarea, select')) return false;
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return false;
    const k = ev.key.toUpperCase();
    let i = LETRAS.indexOf(k);
    if (i < 0 && /^[1-5]$/.test(k)) i = Number(k) - 1;
    if (i >= 0 && el._escolher) { el._escolher(i); return true; }
    return false;
  }

  window.Quiz = { render, corrigir, atalhos, NOME_FORMATO };
})();
