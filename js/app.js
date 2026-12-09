/* Roteador por hash e telas: início, matéria, resumo, deck, revisão, configurações. */
(function () {
  'use strict';
  const { esc } = U;
  const raizMain = document.getElementById('conteudo');
  // Cada navegação ganha um contêiner novo: assim os eventos de uma tela não vazam para a próxima.
  let main = null;
  let limpar = null; // função de limpeza da tela anterior (ex.: teclas do deck)

  // ---------- roteamento ----------
  function lerRota() {
    const h = decodeURI(location.hash.replace(/^#\/?/, ''));
    const [caminho, qs] = h.split('?');
    const partes = caminho.split('/').filter(Boolean);
    const params = Object.fromEntries(new URLSearchParams(qs || ''));
    return { partes, params };
  }
  let rotaAnterior = location.hash;
  function navegar() {
    if (Simulado.emAndamento() && !/^#\/simulado/.test(location.hash)) {
      if (!confirm('Você está no meio de um simulado. Sair agora? (O simulado continua quando você voltar para a aba Simulado.)')) {
        history.replaceState(null, '', rotaAnterior);
        return;
      }
    }
    rotaAnterior = location.hash;
    if (limpar) { try { limpar(); } catch (e) {} limpar = null; }
    main = document.createElement('div');
    raizMain.replaceChildren(main);
    const { partes, params } = lerRota();
    const [p0, p1, p2] = partes;
    U.$$('.menu a').forEach((a) => a.classList.toggle('ativo', a.getAttribute('href') === '#/' + (p0 || '') || (a.getAttribute('href') === '#/' && !p0)));
    try {
      if (!p0) home();
      else if (p0 === 'm' && U.materia(p1)) materia(U.materia(p1), { resumos: 'aulas', decks: 'aulas' }[p2] || p2 || 'aulas', params);
      else if (p0 === 'r' && U.resumo(p1)) resumo(U.resumo(p1));
      else if (p0 === 'r') { // os artigos viraram aulas: leva para o resumo rápido da matéria
        const pre = String(p1 || '').split('-')[0];
        const m = Object.values(window.DATA || {}).find((x) => x && (x.decks || []).some((d) => d.id.split('-')[0] === pre));
        location.replace(m ? `#/m/${m.id}/resumo` : '#/'); return;
      }
      else if (p0 === 'deck' && U.deck(p1)) { const { d, m } = U.deck(p1); limpar = Deck.montar(d, m, main, { slide: Number(params.s) || 0 }); }
      else if (p0 === 'aula' && U.materia(p1) && (U.materia(p1).aulas || []).length) limpar = Deck.materia(U.materia(p1), main, { slide: Number(params.s) || 0 });
      else if (p0 === 'simulado') Simulado.pagina(main);
      else if (p0 === 'discursivas') Disc.pagina(main, params);
      else if (p0 === 'revisar') revisar();
      else if (p0 === 'checklist') paginaChecklist();
      else if (p0 === 'config') config();
      else naoAchei();
    } catch (e) {
      console.error(e);
      main.innerHTML = `<p class="aviso">Algo deu errado ao montar esta tela: ${esc(e.message)}</p>`;
    }
    if (p0 !== 'deck' && p0 !== 'aula') window.scrollTo({ top: 0 });
    raizMain.focus({ preventScroll: true });
    document.title = (main.dataset.titulo || U.$('h1', main)?.textContent || 'Estudos') + ' · CC08';
  }
  window.addEventListener('hashchange', navegar);

  // ---------- tema (segue o sistema; o botão alterna e guarda a escolha) ----------
  const btnTema = document.querySelector('.tema');
  const escuroSistema = window.matchMedia('(prefers-color-scheme: dark)');
  function temaAtual() { return document.documentElement.dataset.tema || (escuroSistema.matches ? 'escuro' : 'claro'); }
  function pintarBotaoTema() { if (btnTema) btnTema.textContent = temaAtual() === 'escuro' ? '☀ Tema claro' : '☾ Tema escuro'; }
  if (btnTema) btnTema.addEventListener('click', () => {
    const novo = temaAtual() === 'escuro' ? 'claro' : 'escuro';
    document.documentElement.dataset.tema = novo;
    try { localStorage.setItem('cc08-tema', novo); } catch (e) {}
    pintarBotaoTema();
  });
  escuroSistema.addEventListener('change', pintarBotaoTema);
  pintarBotaoTema();
  window.addEventListener('beforeunload', (ev) => { if (Simulado.emAndamento()) { ev.preventDefault(); ev.returnValue = ''; } });

  function naoAchei() {
    main.innerHTML = `<h1>Página não encontrada</h1><p><a href="#/">Voltar ao início</a></p>`;
  }

  // ---------- início ----------
  function home() {
    const ms = U.materias();
    const s = P.carregar();
    let tq = 0, tr = 0, tc = 0, td = 0, tdv = 0;
    for (const m of ms) { const e = P.estatMateria(m); tq += e.total; tr += e.resp; tc += e.certas; td += e.totalDecks; tdv += e.decks; }
    const fracos = [];
    for (const m of ms) for (const t of P.porTopico(m)) if (t.resp >= 2 && t.certas / t.resp < 0.6) fracos.push({ m, ...t });
    fracos.sort((a, b) => a.certas / a.resp - b.certas / b.resp);
    const ultimo = s.simulados[0];
    const ck = contarChecklist(ms);
    main.innerHTML = `<section class="hero">
        <div><div class="eyebrow">Turma 2026-2B-T15 · revisão para a prova</div><h1>Prova do <span>Módulo 8</span></h1><p>As sete matérias em aulas de slides, com resumo rápido, glossário e questões estilo ENADE, mais simulado cronometrado e as duas discursivas.</p></div>
        <div class="linha"><a class="btn prim grande" href="#/simulado">Simulado da prova</a><a class="btn grande" href="#/discursivas">Discursivas</a></div>
      </section>
      ${ms.length ? '' : '<p class="aviso">Nenhum arquivo de dados foi carregado. Confira a pasta <code>data/</code>.</p>'}
      <div class="estat">
        <div class="card"><span>Questões respondidas</span><b>${tr} / ${tq}</b></div>
        <div class="card"><span>Acerto</span><b>${tr ? U.pct(tc, tr) + '%' : '—'}</b></div>
        <div class="card"><span>Questões certas</span><b>${tc}</b></div>
        <div class="card"><span>Para revisar</span><b><a href="#/revisar">${Object.keys(s.revisar).filter((id) => U.questao(id)).length}</a></b></div>
        <div class="card"><span>Checklist</span><b><a href="#/checklist">${ck.feitos} / ${ck.total}</a></b></div>
        <div class="card"><span>Último simulado</span><b>${ultimo ? U.pct(ultimo.acertos, ultimo.total) + '%' : '—'}</b></div>
      </div>
      <h2>Matérias</h2>
      <div class="grade">
        ${ms.map((m) => {
          const e = P.estatMateria(m);
          return `<a class="card card-link materia-card" style="--cor-m:${esc(m.cor)}" href="#/m/${esc(m.id)}">
            <h3><span class="cor" style="background:${esc(m.cor)}"></span>${esc(m.curto)}</h3>
            <div class="muted peq">${esc(m.professor || '')}${m.peso > 1 ? ` · peso ${m.peso} no simulado` : ''}</div>
            <div class="nums">${e.aulas ? `<span>${e.aulas} aulas</span>` : ''}<span>${e.total} questões</span>${(m.glossario || []).length ? `<span>${m.glossario.length} termos</span>` : ''}</div>
            <div class="barra" title="Questões respondidas"><span style="width:${U.pct(e.resp, e.total)}%"></span></div>
            <div class="muted peq" style="margin-top:6px">${e.resp} respondidas · ${e.resp ? U.pct(e.certas, e.resp) + '% de acerto' : 'nenhuma ainda'}${e.pctAula ? ` · aula assistida até ${e.pctAula}%` : ''}</div>
          </a>`;
        }).join('')}
      </div>
      ${fracos.length ? `<h2>Pontos fracos</h2><p class="muted">Tópicos com menos de 60% de acerto (pelo menos 2 respondidas).</p>
        <ul class="lista-itens">${fracos.slice(0, 8).map((f) => `<li><a href="#/m/${esc(f.m.id)}/questoes?topico=${encodeURIComponent(f.topico)}"><span>${esc(f.m.curto)} · ${esc(f.topico)}</span><span class="muted peq">${f.certas}/${f.resp}</span></a></li>`).join('')}</ul>` : ''}
      <p class="muted peq" style="margin-top:32px">Atalhos: nas questões, <kbd>A</kbd>–<kbd>E</kbd> respondem; nas aulas, clique ou <kbd>→</kbd> adianta, <kbd>←</kbd> volta, <kbd>I</kbd> abre o índice e <kbd>Esc</kbd> sai. Passe o mouse nas palavras sublinhadas para ver o glossário. O progresso fica salvo neste navegador.</p>`;
  }

  // ---------- matéria ----------
  const estadoPratica = {}; // filtros por matéria
  function materia(m, aba, params) {
    const e = P.estatMateria(m);
    const temAulas = (m.aulas || []).length > 0;
    const abas = [['aulas', temAulas ? `Aulas (${m.aulas.length})` : `Animações (${e.totalDecks})`], ['resumo', 'Resumo rápido'], ['questoes', `Questões (${e.total})`], ['glossario', `Glossário (${(m.glossario || []).length})`], ['checklist', 'Checklist'], ['desempenho', 'Desempenho']];
    main.innerHTML = `<div class="migalha"><a href="#/">Início</a> › ${esc(m.curto)}</div>
      <h1 class="titulo-materia" style="--cor-m:${esc(m.cor)}">${esc(m.nome)}</h1>
      <p class="muted">${esc(m.professor || '')}</p>
      <div class="barra" style="max-width:420px"><span style="width:${U.pct(e.resp, e.total)}%"></span></div>
      <p class="muted peq">${e.resp}/${e.total} questões respondidas · ${e.resp ? U.pct(e.certas, e.resp) : 0}% de acerto${e.pctAula ? ` · aula assistida até ${e.pctAula}%` : ''}</p>
      <div class="abas" role="tablist">${abas.map(([k, n]) => `<button role="tab" aria-selected="${aba === k}" data-aba="${k}">${n}</button>`).join('')}</div>
      <div class="painel"></div>`;
    U.$$('.abas button', main).forEach((b) => b.addEventListener('click', () => { location.hash = `#/m/${m.id}/${b.dataset.aba}`; }));
    const painel = U.$('.painel', main);
    if (aba === 'questoes') limpar = abaQuestoes(m, painel, params);
    else if (aba === 'desempenho') abaDesempenho(m, painel);
    else if (aba === 'resumo') abaResumoRapido(m, painel);
    else if (aba === 'glossario') abaGlossario(m, painel, params);
    else if (aba === 'checklist') checklist([m], painel, { umaMateria: true });
    else abaAulas(m, painel);
  }

  const porSemana = (itens) => {
    const mapa = new Map();
    for (const x of itens) { if (!mapa.has(x.semana)) mapa.set(x.semana, []); mapa.get(x.semana).push(x); }
    return [...mapa.entries()].sort((a, b) => a[0] - b[0]);
  };
  const tagFonte = (f) => (f === 'autoestudo' ? '<span class="tag fonte-a">autoestudo</span>' : f === 'misto' ? '<span class="tag fonte-a">slides + autoestudo</span>' : '');

  function abaResumos(m, el) {
    const s = P.carregar();
    const grupos = porSemana(m.resumos || []);
    if (!grupos.length) { el.innerHTML = '<p class="vazio">Sem resumos ainda.</p>'; return; }
    el.innerHTML = grupos.map(([n, rs]) => `<div class="semana-bloco"><h3>${esc(U.nomeSemana(m, n))}</h3>
      <ul class="lista-itens">${rs.map((r) => `<li><a href="#/r/${esc(r.id)}"><span>${esc(r.titulo)} <span class="muted peq">· ${esc(r.topico)}</span> ${tagFonte(r.fonte)}</span>${s.resumos[r.id] ? '<span class="lido">✓ lido</span>' : ''}</a></li>`).join('')}</ul></div>`).join('');
  }

  // Aulas: o deck da matéria inteira, com entrada por aula.
  function abaAulas(m, el) {
    if (!(m.aulas || []).length) return abaDecks(m, el);
    const info = Deck.inicioDasAulas(m);
    const pos = P.lerPosicaoAula(m.id);
    const aulas = m.aulas.slice().sort((a, b) => a.semana - b.semana);
    const animacoes = new Map((m.decks || []).map((d) => [d.id, d]));
    el.innerHTML = `<div class="aula-play">
        <div><span class="eyebrow">Matéria inteira · ${aulas.length} aulas · ${info.contagem} slides</span>
          <h2>Assistir a ${esc(m.curto)} do começo ao fim</h2>
          <p>Abre em tela cheia. As animações tocam sozinhas; clique ou <kbd>→</kbd> para adiantar, <kbd>←</kbd> volta, <kbd>I</kbd> mostra o índice, <kbd>Esc</kbd> sai.</p></div>
        <div class="linha">
          ${pos && pos.i > 0 && pos.i < info.total - 1 ? `<a class="btn prim grande" href="#/aula/${esc(m.id)}?s=${pos.i}">▶ Continuar do slide ${pos.i + 1}</a><a class="btn grande" href="#/aula/${esc(m.id)}">Do início</a>`
            : `<a class="btn prim grande" href="#/aula/${esc(m.id)}">▶ Começar</a>`}
        </div>
      </div>
      <ol class="lista-aulas">${aulas.map((a, k) => {
        const ini = info.inicio[a.semana] || 0;
        const anims = a.slides.filter((s) => s.deck && animacoes.has(s.deck)).map((s) => animacoes.get(s.deck));
        const nSlides = a.slides.filter((s) => !s.deck).length + anims.reduce((x, d) => x + d.slides.length, 0);
        return `<li><a class="card card-link" href="#/aula/${esc(m.id)}?s=${ini}">
          <span class="num">${String(k + 1).padStart(2, '0')}</span>
          <span class="corpo-aula"><span class="muted peq">${esc(U.nomeSemana(m, a.semana).split(' — ')[0])} · ${nSlides} slides</span>
            <b>${esc(a.titulo)}</b>
            ${anims.length ? `<span class="muted peq">Animações: ${anims.map((d) => esc(d.titulo)).join(' · ')}</span>` : ''}</span>
          <span class="ir">▶</span></a></li>`;
      }).join('')}</ol>`;
  }

  // Resumo rápido: uma ficha por aula.
  function abaResumoRapido(m, el) {
    const aulas = (m.aulas || []).filter((a) => a.resumo).sort((a, b) => a.semana - b.semana);
    if (!aulas.length) { el.innerHTML = '<p class="vazio">O resumo rápido desta matéria ainda não está pronto.</p>'; return; }
    const info = Deck.inicioDasAulas(m);
    el.innerHTML = `<p class="muted">O essencial de cada aula numa ficha. Para ver com calma, abra a aula.</p>
      <div class="fichas">${aulas.map((a, k) => `<section class="ficha">
        <div class="ficha-cab"><span class="eyebrow">Aula ${String(k + 1).padStart(2, '0')} · ${esc(U.semanaCurta(m, a.semana))}</span><h3>${esc(a.titulo)}</h3></div>
        <ul>${a.resumo.pontos.map((p) => `<li>${p}</li>`).join('')}</ul>
        ${a.resumo.chave ? `<div class="key">${a.resumo.chave}</div>` : ''}
        ${a.resumo.pegadinha ? `<div class="trap"><h4>Pegadinha</h4><p>${a.resumo.pegadinha}</p></div>` : ''}
        <a class="btn peq" href="#/aula/${esc(m.id)}?s=${info.inicio[a.semana] || 0}">▶ Ver a aula</a>
      </section>`).join('')}</div>`;
    U.$$('.ficha', el).forEach((f) => Glos.marcar(f, m));
  }

  // Glossário da matéria, com busca.
  function abaGlossario(m, el, params) {
    const gs = (m.glossario || []).slice().sort((a, b) => a.termo.localeCompare(b.termo, 'pt-BR'));
    if (!gs.length) { el.innerHTML = '<p class="vazio">O glossário desta matéria ainda não está pronto.</p>'; return; }
    el.innerHTML = `<div class="filtros"><div class="campo" style="flex:1;max-width:420px"><label for="g-busca">Buscar termo</label><input type="text" id="g-busca" placeholder="ex.: ${esc(gs[0].termo)}" value="${esc(params.q || '')}"></div></div>
      <dl class="glossario">${gs.map((g) => `<div class="g-item" data-busca="${esc((g.termo + ' ' + (g.sinonimos || []).join(' ') + ' ' + g.def).toLocaleLowerCase('pt-BR'))}"><dt>${esc(g.termo)}${(g.sinonimos || []).length ? ` <span class="muted peq">(${esc(g.sinonimos.join(', '))})</span>` : ''}</dt><dd>${esc(g.def)}</dd></div>`).join('')}</dl>
      <p class="vazio" hidden>Nenhum termo encontrado.</p>`;
    const inp = U.$('#g-busca', el);
    const filtrar = () => {
      const q = inp.value.trim().toLocaleLowerCase('pt-BR');
      let n = 0;
      U.$$('.g-item', el).forEach((x) => { const ok = !q || x.dataset.busca.includes(q); x.hidden = !ok; if (ok) n++; });
      U.$('.vazio', el).hidden = n > 0;
    };
    inp.addEventListener('input', filtrar);
    filtrar();
  }

  function abaDecks(m, el) {
    const s = P.carregar();
    const ds = m.decks || [];
    if (!ds.length) { el.innerHTML = '<p class="vazio">Sem decks ainda.</p>'; return; }
    el.innerHTML = `<p class="muted">Apresentações animadas: use <kbd>←</kbd> <kbd>→</kbd> ou os botões. Cada slide revela as coisas por partes.</p>
      <div class="grade">${ds.map((d) => `<a class="card card-link" href="#/deck/${esc(d.id)}">
        <h3>${esc(d.titulo)}</h3><p class="muted peq">${esc(U.semanaCurta(m, d.semana))} · ${esc(d.topico || '')} · ${d.slides.length} slides</p>
        ${d.descricao ? `<p class="peq">${esc(d.descricao)}</p>` : ''}${s.decks[d.id] ? '<span class="lido">✓ visto</span>' : ''}</a>`).join('')}</div>`;
  }

  function abaDesempenho(m, el) {
    const ts = P.porTopico(m);
    const todos = [...new Set((m.questoes || []).map((q) => q.topico))];
    const resp = new Map(ts.map((t) => [t.topico, t]));
    el.innerHTML = `<p class="muted">Acerto por tópico, contando a última resposta de cada questão. Clique para treinar o tópico.</p>
      <div class="tabela-rolavel"><table><thead><tr><th>Tópico</th><th>Questões</th><th>Respondidas</th><th>Acerto</th><th style="width:30%"></th></tr></thead><tbody>
      ${todos.map((t) => {
        const n = (m.questoes || []).filter((q) => q.topico === t).length;
        const r = resp.get(t);
        return `<tr><td><a href="#/m/${esc(m.id)}/questoes?topico=${encodeURIComponent(t)}">${esc(t)}</a></td><td>${n}</td><td>${r ? r.resp : 0}</td><td>${r ? U.pct(r.certas, r.resp) + '%' : '—'}</td>
          <td>${r ? `<div class="barra ok"><span style="width:${U.pct(r.certas, r.resp)}%"></span></div>` : ''}</td></tr>`;
      }).join('')}</tbody></table></div>`;
  }

  // Treino de questões com filtros; uma por vez.
  function abaQuestoes(m, el, params) {
    const st = estadoPratica[m.id] = Object.assign({ semana: '', topico: '', dif: '', situacao: 'todas', embaralhar: false }, estadoPratica[m.id] || {});
    if (params.topico !== undefined) { st.topico = params.topico; st.semana = ''; }
    const qs = m.questoes || [];
    const semanas = [...new Set(qs.map((q) => q.semana))].sort((a, b) => a - b);
    const topicos = [...new Set(qs.filter((q) => !st.semana || q.semana === Number(st.semana)).map((q) => q.topico))];
    el.innerHTML = `<div class="filtros">
        <div class="campo"><label for="f-sem">Semana</label><select id="f-sem"><option value="">Todas</option>${semanas.map((n) => `<option value="${n}" ${String(st.semana) === String(n) ? 'selected' : ''}>${esc(U.nomeSemana(m, n))}</option>`).join('')}</select></div>
        <div class="campo"><label for="f-top">Tópico</label><select id="f-top"><option value="">Todos</option>${topicos.map((t) => `<option ${st.topico === t ? 'selected' : ''}>${esc(t)}</option>`).join('')}</select></div>
        <div class="campo"><label for="f-dif">Dificuldade</label><select id="f-dif"><option value="">Todas</option>${['fácil', 'média', 'difícil'].map((d) => `<option ${st.dif === d ? 'selected' : ''}>${d}</option>`).join('')}</select></div>
        <div class="campo"><label for="f-sit">Situação</label><select id="f-sit">
          ${[['todas', 'Todas'], ['novas', 'Não respondidas'], ['erradas', 'Errei na última vez'], ['revisar', 'Marcadas para revisar']].map(([v, n]) => `<option value="${v}" ${st.situacao === v ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        <label class="linha" style="font-weight:400"><input type="checkbox" id="f-emb" ${st.embaralhar ? 'checked' : ''}> Embaralhar</label>
      </div>
      <div class="pratica"></div>`;
    const ler = () => {
      st.semana = U.$('#f-sem', el).value; st.topico = U.$('#f-top', el).value; st.dif = U.$('#f-dif', el).value;
      st.situacao = U.$('#f-sit', el).value; st.embaralhar = U.$('#f-emb', el).checked;
    };
    U.$$('select, input', el).forEach((x) => x.addEventListener('change', () => {
      const semanaMudou = x.id === 'f-sem';
      ler();
      if (semanaMudou) st.topico = '';
      history.replaceState(null, '', `#/m/${m.id}/questoes`);
      limparPratica();
      limparPratica = abaQuestoes(m, el, {});
      limpar = limparPratica;
    }));
    const s = P.carregar();
    let lista = qs.filter((q) => (!st.semana || q.semana === Number(st.semana)) && (!st.topico || q.topico === st.topico) && (!st.dif || q.dificuldade === st.dif)
      && (st.situacao === 'todas' || (st.situacao === 'novas' && !s.respostas[q.id]) || (st.situacao === 'erradas' && s.respostas[q.id] && !s.respostas[q.id].certa) || (st.situacao === 'revisar' && s.revisar[q.id])));
    if (st.embaralhar) lista = U.embaralhar(lista);
    let limparPratica = pratica(U.$('.pratica', el), lista.map((q) => ({ q, m })), {});
    return () => limparPratica();
  }

  /* Componente de prática: mapa de questões + uma questão por vez + navegação. */
  function pratica(el, itens, opts) {
    if (!itens.length) { el.innerHTML = `<p class="vazio">${opts.vazio || 'Nenhuma questão com esses filtros.'}</p>`; return () => {}; }
    let i = 0;
    const s = P.carregar();
    el.innerHTML = `<div class="linha entre"><span class="muted peq contagem"></span><span class="muted peq">Teclas: <kbd>A</kbd>–<kbd>E</kbd> respondem · <kbd>N</kbd> próxima · <kbd>P</kbd> anterior</span></div>
      <div class="mapa-q" aria-label="Questões">${itens.map((_, k) => `<button data-k="${k}" aria-label="Questão ${k + 1}">${k + 1}</button>`).join('')}</div>
      <div class="q-area"></div>
      <div class="nav-q"><button class="btn" data-acao="ant">← Anterior</button><button class="btn prim" data-acao="prox">Próxima →</button></div>`;
    const area = U.$('.q-area', el);
    function pintarMapa() {
      U.$$('.mapa-q button', el).forEach((b, k) => {
        const r = s.respostas[itens[k].q.id];
        b.className = (k === i ? 'atual ' : '') + (r ? (r.certa ? 'ok' : 'err') : '') + (s.revisar[itens[k].q.id] ? ' rev' : '');
      });
      const resp = itens.filter((x) => s.respostas[x.q.id]).length;
      const cert = itens.filter((x) => s.respostas[x.q.id] && s.respostas[x.q.id].certa).length;
      U.$('.contagem', el).textContent = `${itens.length} questões · ${resp} respondidas · ${cert} certas (última tentativa)`;
    }
    function mostrar(k) {
      i = Math.max(0, Math.min(itens.length - 1, k));
      const { q, m } = itens[i];
      Quiz.render(q, m, area, { modo: 'imediato', numero: i + 1, total: itens.length, mostrarMateria: !!opts.mostrarMateria, onResponder: pintarMapa, onRevisar: pintarMapa });
      U.$('[data-acao=ant]', el).disabled = i === 0;
      U.$('[data-acao=prox]', el).disabled = i === itens.length - 1;
      pintarMapa();
    }
    el.addEventListener('click', (ev) => {
      const b = ev.target.closest('button');
      if (!b) return;
      if (b.dataset.k !== undefined) { mostrar(Number(b.dataset.k)); area.scrollIntoView({ block: 'start' }); }
      else if (b.dataset.acao === 'prox') { mostrar(i + 1); area.scrollIntoView({ block: 'start' }); }
      else if (b.dataset.acao === 'ant') { mostrar(i - 1); area.scrollIntoView({ block: 'start' }); }
    });
    function tecla(ev) {
      if (ev.target.closest?.('input, textarea, select')) return;
      if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
      const k = ev.key.toLowerCase();
      if (k === 'n') { mostrar(i + 1); return; }
      if (k === 'p') { mostrar(i - 1); return; }
      Quiz.atalhos(ev, area);
    }
    document.addEventListener('keydown', tecla);
    mostrar(0);
    return () => document.removeEventListener('keydown', tecla);
  }

  // ---------- resumo ----------
  function resumo({ r, m }) {
    const ordem = (m.resumos || []).slice().sort((a, b) => a.semana - b.semana);
    const k = ordem.indexOf(r);
    const ant = ordem[k - 1], prox = ordem[k + 1];
    const nq = (m.questoes || []).filter((q) => q.topico === r.topico).length;
    const decks = (m.decks || []).filter((d) => d.semana === r.semana);
    main.innerHTML = `<div class="migalha"><a href="#/">Início</a> › <a href="#/m/${esc(m.id)}/resumos">${esc(m.curto)}</a> › ${esc(U.nomeSemana(m, r.semana))}</div>
      <article class="resumo">
        <h1>${esc(r.titulo)}</h1>
        <p class="linha"><span class="tag">${esc(U.semanaCurta(m, r.semana))}</span><span class="tag">${esc(r.topico)}</span>${tagFonte(r.fonte)}</p>
        ${r.html}
        <hr>
        <div class="linha">
          ${nq ? `<a class="btn" href="#/m/${esc(m.id)}/questoes?topico=${encodeURIComponent(r.topico)}">Treinar ${nq} questão(ões) de “${esc(r.topico)}”</a>` : ''}
          ${decks.map((d) => `<a class="btn" href="#/deck/${esc(d.id)}">▶ Deck: ${esc(d.titulo)}</a>`).join('')}
        </div>
        <nav class="nav-resumo">
          ${ant ? `<a class="btn" href="#/r/${esc(ant.id)}">← ${esc(ant.titulo)}</a>` : '<span></span>'}
          ${prox ? `<a class="btn" href="#/r/${esc(prox.id)}">${esc(prox.titulo)} →</a>` : ''}
        </nav>
      </article>`;
    P.resumoLido(r.id);
  }

  // ---------- checklist de assuntos ----------
  const itensChecklist = (m) => ((window.CHECKLIST || {})[m.id] || []).flatMap((g) => g.itens);
  function contarChecklist(ms) {
    const feito = P.lerChecklist();
    const itens = ms.flatMap(itensChecklist);
    return { total: itens.length, feitos: itens.filter(([id]) => feito[id]).length };
  }
  function paginaChecklist() {
    main.innerHTML = `<div class="migalha"><a href="#/">Início</a> › Checklist</div>
      <h1>Checklist da prova</h1>
      <p class="muted">Todos os assuntos das sete matérias, aula por aula. Marque o que você já consegue explicar sem olhar. As marcações ficam salvas neste navegador.</p>
      <div class="ck-todo"></div>`;
    checklist(U.materias(), U.$('.ck-todo', main), {});
  }
  function checklist(ms, el, opts) {
    const ck = window.CHECKLIST || {};
    ms = ms.filter((m) => (ck[m.id] || []).length);
    if (!ms.length) { el.innerHTML = '<p class="vazio">O checklist desta matéria ainda não está pronto.</p>'; return; }
    const feito = P.lerChecklist();
    const barra = (f, t) => `<div class="barra ok"><span style="width:${U.pct(f, t)}%"></span></div>`;
    const geral = contarChecklist(ms);
    el.innerHTML = `<div class="ck-geral">
        <div class="ck-placar"><b class="ck-num">${geral.feitos} / ${geral.total}</b> <span class="muted">assuntos marcados</span>${barra(geral.feitos, geral.total)}</div>
        <div class="ck-filtros">
          <label><input type="checkbox" class="ck-ocultar"> Esconder o que já marquei</label>
          <label><input type="checkbox" class="ck-auto"> Só o que vem do autoestudo</label>
        </div>
      </div>
      <p class="muted peq"><span class="tag fonte-a">autoestudo</span> = assunto que não aparece nos slides das aulas, só no material de autoestudo.${ms.some((m) => m.id === 'embarcados') ? ' Embarcados não teve slides: a matéria inteira vem do autoestudo.' : ''}</p>
      ${ms.map((m) => {
        const aulas = (m.aulas || []).slice().sort((a, b) => a.semana - b.semana);
        const info = aulas.length ? Deck.inicioDasAulas(m) : { inicio: {} };
        const c = contarChecklist([m]);
        const grupos = ck[m.id].map((g) => {
          const k = aulas.findIndex((a) => a.semana === g.semana);
          const a = aulas[k];
          return `<div class="ck-aula">
            <div class="ck-aula-cab"><h3>${a ? `Aula ${String(k + 1).padStart(2, '0')} · ` : ''}${esc(a ? a.titulo : U.nomeSemana(m, g.semana))} <span class="muted peq">${esc(U.semanaCurta(m, g.semana))}</span></h3>
              ${a ? `<a class="btn peq" href="#/aula/${esc(m.id)}?s=${info.inicio[g.semana] || 0}">▶ Ver a aula</a>` : ''}</div>
            <ul class="ck-lista">${g.itens.map(([id, t, f]) => `<li data-auto="${f === 'a' || m.id === 'embarcados' ? 1 : 0}"><label><input type="checkbox" value="${esc(id)}" ${feito[id] ? 'checked' : ''}><span>${esc(t)}${f === 'a' ? ' <span class="tag fonte-a">autoestudo</span>' : ''}</span></label></li>`).join('')}</ul>
          </div>`;
        }).join('');
        return `<section class="ck-materia" data-m="${esc(m.id)}" style="--cor-m:${esc(m.cor)}">
          ${opts.umaMateria ? '' : `<div class="ck-materia-cab"><h2><span class="cor" style="background:${esc(m.cor)}"></span><a href="#/m/${esc(m.id)}">${esc(m.curto)}</a></h2><span class="muted ck-cont">${c.feitos} / ${c.total}</span></div>`}
          ${grupos}
          <div class="linha"><a class="btn peq" href="#/m/${esc(m.id)}/questoes">Treinar as questões de ${esc(m.curto)} →</a><a class="btn peq" href="#/m/${esc(m.id)}/resumo">Resumo rápido →</a></div>
        </section>`;
      }).join('')}
      <p class="vazio ck-vazio" hidden>Nada para mostrar com esses filtros.</p>`;
    const filtrar = () => {
      const ocultar = U.$('.ck-ocultar', el).checked, soAuto = U.$('.ck-auto', el).checked;
      let algum = false;
      U.$$('.ck-lista li', el).forEach((li) => { li.hidden = (ocultar && U.$('input', li).checked) || (soAuto && li.dataset.auto !== '1'); });
      U.$$('.ck-aula', el).forEach((g) => { g.hidden = !U.$$('li', g).some((li) => !li.hidden); });
      U.$$('.ck-materia', el).forEach((sec) => { sec.hidden = !U.$$('.ck-aula', sec).some((g) => !g.hidden); if (!sec.hidden) algum = true; });
      U.$('.ck-vazio', el).hidden = algum;
    };
    el.addEventListener('change', (ev) => {
      const inp = ev.target;
      if (inp.classList.contains('ck-ocultar') || inp.classList.contains('ck-auto')) return filtrar();
      if (!inp.value || inp.type !== 'checkbox') return;
      P.marcarChecklist(inp.value, inp.checked);
      const g = contarChecklist(ms);
      U.$('.ck-num', el).textContent = `${g.feitos} / ${g.total}`;
      U.$('.ck-geral .barra > span', el).style.width = U.pct(g.feitos, g.total) + '%';
      const sec = inp.closest('.ck-materia'), cont = sec && U.$('.ck-cont', sec);
      if (cont) { const c = contarChecklist([U.materia(sec.dataset.m)]); cont.textContent = `${c.feitos} / ${c.total}`; }
      if (U.$('.ck-ocultar', el).checked) setTimeout(filtrar, 350);
    });
  }

  // ---------- revisão ----------
  function revisar() {
    const s = P.carregar();
    const todas = U.todasQuestoes();
    const marcadas = todas.filter(({ q }) => s.revisar[q.id]);
    const erradas = todas.filter(({ q }) => s.respostas[q.id] && !s.respostas[q.id].certa && !s.revisar[q.id]);
    main.innerHTML = `<div class="migalha"><a href="#/">Início</a> › Revisar</div>
      <h1>Revisar</h1>
      <p class="muted">Questões que você marcou com ☆ e questões que errou na última tentativa. Acertou de novo? Ela sai da lista de erradas. Desmarque a estrela para tirar da lista de revisão.</p>
      <div class="abas" role="tablist">
        <button role="tab" data-l="todas" aria-selected="true">Tudo (${marcadas.length + erradas.length})</button>
        <button role="tab" data-l="marcadas" aria-selected="false">Marcadas (${marcadas.length})</button>
        <button role="tab" data-l="erradas" aria-selected="false">Erradas (${erradas.length})</button>
      </div><div class="pratica"></div>`;
    const montar = (qual) => {
      if (limpar) limpar();
      const l = qual === 'marcadas' ? marcadas : qual === 'erradas' ? erradas : [...marcadas, ...erradas];
      limpar = pratica(U.$('.pratica', main), l, { mostrarMateria: true, vazio: 'Nada para revisar. Marque questões com ☆ ou responda algumas primeiro.' });
      U.$$('.abas button', main).forEach((b) => b.setAttribute('aria-selected', b.dataset.l === qual));
    };
    U.$$('.abas button', main).forEach((b) => b.addEventListener('click', () => montar(b.dataset.l)));
    montar('todas');
  }

  // ---------- configurações ----------
  function config() {
    const cfg = U.config();
    main.innerHTML = `<div class="migalha"><a href="#/">Início</a> › Configurações</div>
      <h1>Configurações</h1>
      <section class="card">
        <h2 style="margin-top:0">IA (opcional)</h2>
        <p>Com uma chave da API da Anthropic, aparecem os botões <strong>Gerar nova discursiva com IA</strong> e <strong>Corrigir com IA</strong>. Sem chave, o site funciona igual, só sem esses botões.</p>
        <p class="muted peq">A chave fica guardada só neste navegador (localStorage) e é enviada apenas para <code>api.anthropic.com</code>. Cada uso é cobrado na sua conta da API. Não use este recurso num computador compartilhado. Crie a chave em console.anthropic.com → API Keys.</p>
        <div class="filtros">
          <div class="campo" style="flex:1;min-width:260px"><label for="cfg-key">Chave da API</label><input type="password" id="cfg-key" autocomplete="off" spellcheck="false" placeholder="sk-ant-…" value="${esc(cfg.apiKey || '')}"></div>
          <div class="campo"><label for="cfg-mod">Modelo</label><select id="cfg-mod">${IA.MODELOS.map((x) => `<option value="${x.id}" ${IA.modelo() === x.id ? 'selected' : ''}>${esc(x.nome)}</option>`).join('')}</select></div>
        </div>
        <div class="linha"><button class="btn prim" data-acao="salvar">Salvar</button><button class="btn" data-acao="testar">Testar chave</button><button class="btn perigo" data-acao="remover">Remover chave</button></div>
        <p class="status-ia" aria-live="polite"></p>
      </section>
      <section class="card" style="margin-top:16px">
        <h2 style="margin-top:0">Progresso</h2>
        <p class="muted">Respostas, acertos por tópico, decks vistos, resumos lidos, questões marcadas, notas de discursivas e simulados ficam salvos neste navegador.</p>
        <div class="linha">
          <button class="btn" data-acao="exportar">Exportar progresso (.json)</button>
          <label class="btn" for="cfg-imp" style="cursor:pointer">Importar progresso</label><input type="file" id="cfg-imp" accept="application/json,.json" hidden>
          <button class="btn perigo" data-acao="zerar">Zerar todo o progresso</button>
        </div>
        <p class="status-prog" aria-live="polite"></p>
      </section>`;
    const stIA = U.$('.status-ia', main), stP = U.$('.status-prog', main);
    main.addEventListener('click', async (ev) => {
      const a = ev.target.closest('[data-acao]');
      if (!a) return;
      const acao = a.dataset.acao;
      if (acao === 'salvar') {
        U.salvarConfig(Object.assign(U.config(), { apiKey: U.$('#cfg-key', main).value.trim(), modelo: U.$('#cfg-mod', main).value }));
        stIA.textContent = 'Salvo.';
      } else if (acao === 'remover') {
        const c = U.config(); delete c.apiKey; U.salvarConfig(c); U.$('#cfg-key', main).value = ''; stIA.textContent = 'Chave removida deste navegador.';
      } else if (acao === 'testar') {
        U.salvarConfig(Object.assign(U.config(), { apiKey: U.$('#cfg-key', main).value.trim(), modelo: U.$('#cfg-mod', main).value }));
        stIA.innerHTML = '<span class="carregando">Testando</span>';
        try { await IA.testarChave(); stIA.textContent = 'Funcionou: a chave está válida.'; }
        catch (e) { stIA.textContent = e.message; }
      } else if (acao === 'zerar') {
        if (confirm('Apagar todo o progresso salvo neste navegador? Isso não pode ser desfeito (a não ser que você tenha exportado antes).')) { P.zerar(); stP.textContent = 'Progresso zerado.'; }
      } else if (acao === 'exportar') {
        const blob = new Blob([P.exportar()], { type: 'application/json' });
        const link = document.createElement('a');
        link.href = URL.createObjectURL(blob);
        link.download = `progresso-cc08-${new Date().toISOString().slice(0, 10)}.json`;
        link.click();
        setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      }
    });
    U.$('#cfg-imp', main).addEventListener('change', async (ev) => {
      const f = ev.target.files[0];
      if (!f) return;
      try { P.importar(await f.text()); stP.textContent = 'Progresso importado.'; }
      catch (e) { stP.textContent = 'Arquivo inválido.'; }
    });
  }

  navegar();
})();
