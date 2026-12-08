/* Discursivas: componente que mostra um cenário com itens a/b/c, caixa de resposta,
   resposta esperada, rubrica para autoavaliação e (opcional) correção por IA.
   Também a página #/discursivas. */
(function () {
  'use strict';
  const { esc } = U;

  const pontosMax = (d) => d.itens.reduce((t, it) => t + it.rubrica.reduce((u, r) => u + (Number(r.pontos) || 0), 0), 0);

  /* Mostra a discursiva. opts.modo: 'treino' (botão de revelar) | 'prova' (revela por fora).
     Devolve { revelar(), respostas(), nota(), salvar() }. */
  function render(d, raiz, opts = {}) {
    const modo = opts.modo || 'treino';
    const rascunho = (i) => `cc08-rasc-${d.id}-${i}`;
    const max = pontosMax(d);
    // Os eventos ficam no <article>, que é recriado a cada render (o contêiner é reaproveitado).
    raiz.innerHTML = `<article class="card disc" data-id="${esc(d.id)}">
      <div class="linha entre"><h2 style="margin:0">${esc(d.titulo)}</h2>
        <span class="linha">${(d.temas || []).map((t) => `<span class="tag">${esc(t)}</span>`).join('')}${d.geradaPorIA ? '<span class="tag fonte-a">gerada por IA</span>' : ''}</span></div>
      ${d.semente ? `<p class="muted peq">Questão gerada com números sorteados (semente ${d.semente}).</p>` : ''}
      <div class="contexto">${d.contexto}</div>
      ${d.itens.map((it, i) => `<section class="disc-item" data-i="${i}">
          <p class="enunciado-item"><span class="pill hl">${esc(it.letra)})</span> ${it.area ? `<span class="muted peq">${esc(it.area)}</span>` : ''}</p>
          <div>${it.enunciado}</div>
          <label class="muted peq" for="resp-${esc(d.id)}-${i}">Sua resposta ao item ${esc(it.letra)}</label>
          <textarea id="resp-${esc(d.id)}-${i}" placeholder="Escreva como escreveria na prova: contas, justificativas, código.">${esc(sessionStorage.getItem(rascunho(i)) || '')}</textarea>
          <div class="revelado" hidden></div>
        </section>`).join('')}
      <div class="linha acoes-disc">
        ${modo === 'treino' ? '<button class="btn prim" data-acao="revelar">Mostrar resposta esperada e rubrica</button>' : ''}
        ${IA.temChave() ? '<button class="btn" data-acao="ia-corrigir" hidden>Corrigir com IA</button>' : ''}
      </div>
      <div class="ia-res" aria-live="polite"></div>
      <div class="placar" hidden></div>
    </article>`;
    const el = raiz.firstElementChild;

    const areas = U.$$('textarea', el);
    areas.forEach((t, i) => t.addEventListener('input', () => sessionStorage.setItem(rascunho(i), t.value)));
    let revelado = false;
    let salvo = false;

    function revelar() {
      if (revelado) return;
      revelado = true;
      d.itens.forEach((it, i) => {
        const box = U.$(`.disc-item[data-i="${i}"] .revelado`, el);
        box.hidden = false;
        box.innerHTML = `<h4>Resposta esperada</h4><div class="esperado">${it.esperado}</div>
          <h4>Rubrica — marque o que a sua resposta cumpriu</h4>
          <ul class="rubrica">${it.rubrica.map((r, k) => `<li><label><input type="checkbox" data-pts="${Number(r.pontos) || 0}" data-k="${k}">
            <span>${esc(r.criterio)}<span class="just-ia muted peq"></span></span><span class="pts">${U.fmt(r.pontos, 2)} pt</span></label></li>`).join('')}</ul>`;
      });
      const placar = U.$('.placar', el);
      placar.hidden = false;
      placar.innerHTML = `<hr><div class="linha entre"><span class="nota-final">Nota: <span class="valor">0</span> / ${U.fmt(max, 2)}</span>
        <button class="btn prim" data-acao="salvar">Salvar nota</button></div><p class="muted peq status-salvo"></p>`;
      el.addEventListener('change', (ev) => { if (ev.target.matches('.rubrica input')) atualizarNota(); });
      const b = U.$('[data-acao=revelar]', el); if (b) b.remove();
      const bia = U.$('[data-acao=ia-corrigir]', el); if (bia) bia.hidden = false;
      atualizarNota();
    }
    function nota() { return U.$$('.rubrica input:checked', el).reduce((t, c) => t + Number(c.dataset.pts), 0); }
    function atualizarNota() { const v = U.$('.placar .valor', el); if (v) v.textContent = U.fmt(nota(), 2); }
    function respostas() { return areas.map((t) => t.value.trim()); }
    function salvar() {
      const n = nota();
      P.salvarDiscursiva({ id: d.id, titulo: d.titulo, tipo: d.materia === 'matematica' ? 'Matemática' : 'Computação', pontos: n, max, origem: opts.origem || 'treino' });
      salvo = true;
      const s = U.$('.status-salvo', el);
      if (s) s.textContent = `Nota ${U.fmt(n, 2)} / ${U.fmt(max, 2)} salva em ${U.dataHora(Date.now())}.`;
      if (opts.onSalvar) opts.onSalvar(n, max);
    }

    async function corrigirIA() {
      const btn = U.$('[data-acao=ia-corrigir]', el);
      const saida = U.$('.ia-res', el);
      btn.disabled = true;
      saida.innerHTML = '<p class="carregando">Corrigindo com IA</p>';
      try {
        const r = await IA.corrigir(d, respostas());
        (r.itens || []).forEach((ri, i) => {
          const item = U.$(`.disc-item[data-i="${i}"]`, el);
          if (!item) return;
          for (const c of ri.criterios || []) {
            const cb = U.$(`.rubrica input[data-k="${c.indice}"]`, item);
            if (!cb) continue;
            cb.checked = !!c.atendido;
            const j = cb.parentElement.querySelector('.just-ia');
            j.textContent = ` — IA: ${c.atendido ? 'atendido' : 'não atendido'}. ${c.justificativa || ''}`;
          }
          if (ri.comentario) {
            let p = U.$('.coment-ia', item);
            if (!p) { p = document.createElement('div'); p.className = 'ia-saida coment-ia'; U.$('.revelado', item).appendChild(p); }
            p.textContent = 'Comentário da IA: ' + ri.comentario;
          }
        });
        saida.innerHTML = `<div class="ia-saida"><strong>Comentário geral da IA:</strong> ${esc(r.comentario_geral || '')}</div>
          <p class="muted peq">A IA marcou a rubrica acima. Revise as marcações (você pode mudar) antes de salvar a nota.</p>`;
        atualizarNota();
      } catch (e) {
        saida.innerHTML = `<p class="aviso">${esc(e.message)}</p>`;
      } finally { btn.disabled = false; }
    }

    el.addEventListener('click', (ev) => {
      const a = ev.target.closest('[data-acao]');
      if (!a || !el.contains(a)) return;
      if (a.dataset.acao === 'revelar') revelar();
      else if (a.dataset.acao === 'salvar') salvar();
      else if (a.dataset.acao === 'ia-corrigir') corrigirIA();
    });
    return { revelar, respostas, nota, max, salvar, foiSalvo: () => salvo, limparRascunho: () => areas.forEach((_, i) => sessionStorage.removeItem(rascunho(i))) };
  }

  // ---------------- página #/discursivas ----------------
  let abaAtual = 'mat';
  function pagina(el, params) {
    if (params && params.aba) abaAtual = params.aba;
    el.innerHTML = `<div class="migalha"><a href="#/">Início</a> › Discursivas</div>
      <h1>Discursivas</h1>
      <p class="muted">Na prova são duas: uma de Matemática (criptografia, sem calculadora) e uma integradora de Computação com itens a, b e c sobre o mesmo cenário. Escreva a resposta, revele a resposta esperada e marque na rubrica o que você cumpriu. A nota fica salva no histórico.</p>
      <div class="abas" role="tablist">
        <button role="tab" data-aba="mat" aria-selected="${abaAtual === 'mat'}">Matemática (gerador)</button>
        <button role="tab" data-aba="comp" aria-selected="${abaAtual === 'comp'}">Computação (cenários)</button>
        <button role="tab" data-aba="hist" aria-selected="${abaAtual === 'hist'}">Histórico</button>
      </div>
      <div class="painel"></div>`;
    U.$$('.abas button', el).forEach((b) => b.addEventListener('click', () => { abaAtual = b.dataset.aba; pagina(el); }));
    const painel = U.$('.painel', el);
    if (abaAtual === 'mat') painelMat(painel);
    else if (abaAtual === 'comp') painelComp(painel);
    else painelHist(painel);
  }

  function painelMat(el) {
    const tipos = GeradorMat.TIPOS;
    el.innerHTML = `<div class="filtros">
        <div class="campo"><label for="tipo-mat">Tipo de questão</label>
          <select id="tipo-mat"><option value="">Sortear um tipo</option>${Object.entries(tipos).map(([k, t]) => `<option value="${k}">${esc(t.nome)}</option>`).join('')}</select></div>
        <button class="btn prim" data-acao="gerar">Gerar questão</button>
      </div>
      <p class="muted peq">Os números mudam a cada geração e todas as contas cabem à mão, como na prova. Notação do Prof. Mundim: A = 0 … Z = 25 e reduções escritas como a = q·n + r.</p>
      <div class="area-q"></div>`;
    const gerar = () => {
      const q = GeradorMat.gerar(U.$('#tipo-mat', el).value || null);
      render(q, U.$('.area-q', el), { modo: 'treino' });
    };
    U.$('[data-acao=gerar]', el).addEventListener('click', gerar);
    gerar();
  }

  function listaCenarios() {
    return [...U.discursivasComp(), ...IA.cenariosIA()];
  }
  function painelComp(el) {
    const lista = listaCenarios();
    el.innerHTML = `<div class="filtros">
        <div class="campo"><label for="cen">Cenário</label>
          <select id="cen"><option value="">Sortear um cenário</option>
          ${lista.map((d) => `<option value="${esc(d.id)}">${d.geradaPorIA ? 'IA · ' : ''}${esc(d.titulo)}</option>`).join('')}</select></div>
        <button class="btn prim" data-acao="abrir">Abrir</button>
        ${IA.temChave() ? '<button class="btn" data-acao="gerar-ia">✦ Gerar nova discursiva com IA</button>' : ''}
      </div>
      ${lista.length ? '' : '<p class="vazio">Nenhum cenário cadastrado ainda em data/discursivas.js.</p>'}
      <div class="ia-status" aria-live="polite"></div>
      <div class="area-q"></div>`;
    const area = U.$('.area-q', el);
    const abrir = (d) => { if (d) { d.materia = 'computacao'; render(d, area, { modo: 'treino' }); } };
    U.$('[data-acao=abrir]', el).addEventListener('click', () => {
      const id = U.$('#cen', el).value;
      abrir(id ? lista.find((d) => d.id === id) : U.sortear(lista));
    });
    const bia = U.$('[data-acao=gerar-ia]', el);
    if (bia) bia.addEventListener('click', async () => {
      const st = U.$('.ia-status', el);
      bia.disabled = true;
      st.innerHTML = '<p class="carregando">Gerando um cenário novo (pode levar um minuto)</p>';
      try {
        const d = await IA.gerarCenario();
        st.innerHTML = '<p class="muted peq">Cenário gerado e guardado na lista (aparece com "IA ·"). Confira as contas da resposta esperada: a IA pode errar.</p>';
        abrir(d);
      } catch (e) { st.innerHTML = `<p class="aviso">${esc(e.message)}</p>`; }
      finally { bia.disabled = false; }
    });
    if (lista.length) abrir(U.sortear(lista));
  }

  function painelHist(el) {
    const h = P.carregar().discursivas;
    if (!h.length) { el.innerHTML = '<p class="vazio">Nenhuma nota salva ainda.</p>'; return; }
    const media = (tipo) => { const l = h.filter((x) => x.tipo === tipo); return l.length ? (10 * l.reduce((t, x) => t + x.pontos / (x.max || 10), 0)) / l.length : null; };
    const mm = media('Matemática'), mc = media('Computação');
    el.innerHTML = `<div class="estat">
        <div class="card"><span class="muted">Média Matemática</span><b>${mm === null ? '—' : U.fmt(mm, 1)}</b></div>
        <div class="card"><span class="muted">Média Computação</span><b>${mc === null ? '—' : U.fmt(mc, 1)}</b></div>
        <div class="card"><span class="muted">Discursivas feitas</span><b>${h.length}</b></div></div>
      <div class="tabela-rolavel"><table><thead><tr><th>Quando</th><th>Tipo</th><th>Questão</th><th>Nota</th><th>Onde</th></tr></thead><tbody>
      ${h.map((x) => `<tr><td>${U.dataHora(x.ts)}</td><td>${esc(x.tipo)}</td><td>${esc(x.titulo)}</td><td>${U.fmt(x.pontos, 2)} / ${U.fmt(x.max, 2)}</td><td>${x.origem === 'simulado' ? 'simulado' : 'treino'}</td></tr>`).join('')}
      </tbody></table></div>`;
  }

  window.Disc = { render, pagina, listaCenarios, pontosMax };
})();
