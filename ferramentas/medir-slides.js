/* Mede se todos os slides cabem. Rode no console do site aberto num navegador com a janela em 1280 × 720:
     const s = document.createElement('script'); s.src = 'ferramentas/medir-slides.js'; document.body.append(s);
     await medirSlides();            // todas as matérias
     await medirSlides(['design']);  // só uma
   Para cada slide da matéria inteira (#/aula/<id>), mostra o slide completo (↓) e confere:
   - corpo: a fonte que coube (mínimo 16 px) e se precisou de zoom (data-nao-cabe);
   - título (h2) em no máximo 2 linhas; capa com título e roteiro inteiros (sem corte);
   - nada saindo do slide nem cortado dentro de código, tabela ou figura. */
(function () {
  'use strict';
  const tecla = (k) => document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true }));
  const espera = (ms) => new Promise((r) => setTimeout(r, ms));

  function medirUm(slide) {
    const prob = [];
    const r0 = slide.getBoundingClientRect();
    const k = r0.width / 1280 || 1;
    const corpo = slide.querySelector('.corpo');
    if (slide.dataset.naoCabe) prob.push('corpo não coube nem em 16 px');
    let fonte = null;
    if (corpo) {
      fonte = parseFloat(corpo.style.fontSize) || null;
      for (const el of corpo.querySelectorAll('pre, .tabela-rolavel, table, .diagram, .fig, svg, .card, .row, .cols > *, .grid > *')) {
        if (el.scrollWidth > el.clientWidth + 3 && getComputedStyle(el).overflowX !== 'visible') prob.push(`${el.tagName.toLowerCase()}${el.className && typeof el.className === 'string' ? '.' + el.className.split(' ')[0] : ''} cortado na largura`);
      }
    }
    const h2 = slide.querySelector('h2');
    if (h2) {
      const lh = parseFloat(getComputedStyle(h2).lineHeight);
      const linhas = Math.round(h2.getBoundingClientRect().height / k / lh);
      if (linhas > 2) prob.push(`título em ${linhas} linhas`);
    }
    for (const el of slide.querySelectorAll('h1, .sub, .capa-lista li span')) {
      if (el.scrollHeight > el.clientHeight + parseFloat(getComputedStyle(el).fontSize) * 0.4) prob.push(`${el.tagName.toLowerCase()}${el.className ? '.' + el.className : ''} cortado`);
    }
    // nada fora do slide (o que está escondido por passo não conta)
    for (const el of slide.querySelectorAll('*')) {
      const r = el.getBoundingClientRect();
      if (!r.width || !r.height) continue;
      if (r.right > r0.right + 2 || r.bottom > r0.bottom + 2 || r.left < r0.left - 2 || r.top < r0.top - 2) {
        if (el.closest('.corpo') && el.closest('.corpo') !== el && corpo && corpo.scrollHeight <= corpo.clientHeight + 2) continue;
        prob.push(`${el.tagName.toLowerCase()}.${String(el.className.baseVal ?? el.className).split(' ')[0]} sai do slide`);
        break;
      }
    }
    // capa: o roteiro não pode encostar no rodapé
    const lista = slide.querySelector('.capa-lista'), profs = slide.querySelector('.profs');
    if (lista && profs && lista.getBoundingClientRect().bottom > profs.getBoundingClientRect().top - 8 * k) prob.push('roteiro da capa encosta no rodapé');
    return { fonte, prob };
  }

  // ids: matérias (deck da matéria inteira) ou ids de decks de tópico ('prog-d-afd'); 'decks' = todos os decks de tópico.
  window.medirSlides = async function (ids) {
    const materias = Object.keys(window.DATA).filter((id) => (window.DATA[id].aulas || []).length);
    if (ids === 'decks') ids = materias.flatMap((id) => (window.DATA[id].decks || []).map((d) => d.id));
    ids = ids || materias;
    const rel = { slides: 0, problemas: [], fontes: {} };
    for (const id of ids) {
      const m = window.DATA[id];
      const deck = m ? null : materias.flatMap((x) => window.DATA[x].decks || []).find((d) => d.id === id);
      const nome = m ? m.nome : deck ? deck.titulo : id;
      location.hash = m ? `#/aula/${id}` : `#/deck/${id}`;
      for (let t = 0; t < 80 && document.title.indexOf(nome) !== 0; t++) await espera(100);
      if (document.title.indexOf(nome) !== 0) { rel.problemas.push(`${id}: não abriu`); continue; }
      tecla('Home'); await espera(50);
      const total = Number((document.querySelector('.hud-num')?.textContent || '0/0').split('/')[1]);
      for (let n = 0; n < total; n++) {
        tecla('ArrowDown');
        const slide = document.querySelector('.apres .slide');
        const { fonte, prob } = medirUm(slide);
        rel.slides++;
        if (fonte) { const f = Math.floor(fonte); rel.fontes[f] = (rel.fontes[f] || 0) + 1; }
        if (prob.length) rel.problemas.push(`${id} #${n + 1} ${(slide.querySelector('h2, h1')?.textContent || '').slice(0, 60)} → ${prob.join('; ')}`);
        tecla('ArrowRight');
      }
    }
    return rel;
  };
})();
