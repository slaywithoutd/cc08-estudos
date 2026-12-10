/* Simulado da prova: objetivas sorteadas na proporção do peso de cada matéria,
   1 discursiva de Matemática (gerada) + 1 de Computação, cronômetro opcional,
   resultado com erros por tópico. */
(function () {
  'use strict';
  const { esc, LETRAS } = U;
  let prova = null; // estado do simulado em andamento
  let tique = null;
  let raiz = null;
  // cada tela do simulado ganha um contêiner novo (evita eventos duplicados)
  const fresca = (titulo) => { const d = document.createElement('div'); raiz.replaceChildren(d); if (titulo) document.title = titulo + ' · CC08'; return d; };

  // Divide n questões entre as matérias pelo peso (maiores restos), respeitando o que existe.
  function distribuir(n) {
    const ms = U.materias().filter((m) => (m.questoes || []).length);
    const cota = new Map(ms.map((m) => [m.id, 0]));
    let resta = n;
    let ativas = ms.slice();
    while (resta > 0 && ativas.length) {
      const soma = ativas.reduce((t, m) => t + (m.peso || 1), 0);
      const exatos = ativas.map((m) => ({ m, x: (resta * (m.peso || 1)) / soma }));
      exatos.forEach((e) => { e.base = Math.floor(e.x); e.resto = e.x - e.base; });
      let sobra = resta - exatos.reduce((t, e) => t + e.base, 0);
      exatos.sort((a, b) => b.resto - a.resto).forEach((e) => { if (sobra > 0) { e.base++; sobra--; } });
      let distribuido = 0;
      for (const e of exatos) {
        const livre = e.m.questoes.length - cota.get(e.m.id);
        const dar = Math.min(livre, e.base);
        cota.set(e.m.id, cota.get(e.m.id) + dar);
        distribuido += dar;
      }
      resta -= distribuido;
      ativas = ativas.filter((m) => cota.get(m.id) < m.questoes.length);
      if (!distribuido) break;
    }
    return ms.map((m) => ({ m, n: cota.get(m.id) })).filter((x) => x.n > 0);
  }

  // Sorteia preferindo questões ainda não respondidas e espalhando por semana.
  function sortearDe(m, k) {
    const s = P.carregar();
    const novas = U.embaralhar(m.questoes.filter((q) => !s.respostas[q.id]));
    const velhas = U.embaralhar(m.questoes.filter((q) => s.respostas[q.id]));
    return [...novas, ...velhas].slice(0, k);
  }

  function emAndamento() { return !!(prova && !prova.entregue); }

  function pagina(el) {
    raiz = el;
    if (prova && !prova.entregue) return telaProva();
    if (prova && prova.entregue) return telaResultado();
    telaConfig();
  }

  function telaConfig() {
    const el = fresca('Simulado da prova');
    const total = U.todasQuestoes().length;
    el.innerHTML = `<div class="migalha"><a href="#/">Início</a> › Simulado</div>
      <h1>Simulado da prova</h1>
      <p class="muted">No formato da prova do Inteli: <strong>20 objetivas</strong> de 4 alternativas (3 pontos cada) e <strong>2 discursivas</strong> (20 pontos cada), em 3 horas e sem calculadora. As objetivas são sorteadas na proporção do peso de cada matéria (Computação e Matemática pesam mais). As respostas só são corrigidas quando você entregar.</p>
      ${total ? '' : '<p class="aviso">Ainda não há questões cadastradas.</p>'}
      <div class="card">
        <div class="filtros">
          <div class="campo"><label for="sim-n">Questões objetivas</label>
            <select id="sim-n">${[10, 20, 30, 40].filter((x) => x <= Math.max(10, total)).map((x) => `<option ${x === 20 ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          <div class="campo"><label for="sim-t">Cronômetro</label>
            <select id="sim-t"><option value="0">Sem tempo</option><option value="30">30 min</option><option value="60">1 h</option><option value="90">1 h 30</option><option value="120">2 h</option><option value="180" selected>3 h</option><option value="240">4 h</option></select></div>
          <label class="linha" style="font-weight:400"><input type="checkbox" id="sim-d" checked> Incluir as 2 discursivas</label>
        </div>
        <div class="dist muted peq"></div>
        <button class="btn prim grande" data-acao="comecar" ${total ? '' : 'disabled'}>Começar simulado</button>
      </div>
      ${historico()}`;
    const mostrarDist = () => {
      const d = distribuir(Number(U.$('#sim-n', el).value));
      U.$('.dist', el).innerHTML = 'Distribuição: ' + d.map((x) => `${esc(x.m.curto)} ${x.n}`).join(' · ');
    };
    U.$('#sim-n', el).addEventListener('change', mostrarDist);
    mostrarDist();
    U.$('[data-acao=comecar]', el).addEventListener('click', () => {
      const n = Number(U.$('#sim-n', el).value);
      const min = Number(U.$('#sim-t', el).value);
      const comDisc = U.$('#sim-d', el).checked;
      const itens = [];
      for (const { m, n: k } of distribuir(n)) for (const q of sortearDe(m, k)) itens.push({ q, m, escolha: null });
      const objetivas = U.embaralhar(itens);
      const disc = [];
      if (comDisc) {
        const mat = GeradorMat.gerar(null);
        disc.push(mat);
        const comps = Disc.listaCenarios();
        if (comps.length) { const c = U.sortear(comps); c.materia = 'computacao'; disc.push(c); }
      }
      prova = { objetivas, disc, atual: 0, inicio: Date.now(), limite: min ? Date.now() + min * 60000 : null, entregue: false, ctrls: [] };
      telaProva();
    });
  }

  function historico() {
    const h = P.carregar().simulados;
    if (!h.length) return '';
    return `<h2>Simulados anteriores</h2><div class="tabela-rolavel"><table><thead><tr><th>Quando</th><th>Objetivas</th><th>Acerto</th><th>Tempo</th><th>Discursivas</th></tr></thead><tbody>
      ${h.map((s) => `<tr><td>${U.dataHora(s.ts)}</td><td>${s.acertos} / ${s.total}</td><td>${U.pct(s.acertos, s.total)}%</td><td>${Math.round((s.duracao || 0) / 60000)} min</td>
        <td>${(s.disc || []).map((d) => `${esc(d.tipo)} ${d.pontos === null ? '—' : U.fmt(d.pontos, 1) + '/' + U.fmt(d.max, 0)}`).join(' · ') || '—'}</td></tr>`).join('')}
      </tbody></table></div>`;
  }

  function telaProva() {
    const el = fresca('Simulado em andamento');
    const totalItens = prova.objetivas.length + prova.disc.length;
    el.innerHTML = `<div class="barra-prova">
        <div class="linha entre">
          <strong>Simulado</strong>
          <span class="linha"><span class="timer" aria-live="off"></span>
          <button class="btn perigo" data-acao="entregar">Entregar</button></span>
        </div>
        <div class="mapa-q" role="navigation" aria-label="Questões do simulado">
          ${prova.objetivas.map((_, i) => `<button data-i="${i}" aria-label="Questão ${i + 1}">${i + 1}</button>`).join('')}
          ${prova.disc.map((d, k) => `<button data-i="${prova.objetivas.length + k}" aria-label="Discursiva ${k + 1}" style="width:auto;padding:0 8px">D${k + 1}</button>`).join('')}
        </div>
      </div>
      <div class="area"></div>
      <div class="nav-q"><button class="btn" data-acao="ant">← Anterior</button><span class="muted peq">Teclas A–E escolhem a alternativa · ← → navegam</span><button class="btn prim" data-acao="prox">Próxima →</button></div>
      <div class="discs-ocultas" hidden></div>`;

    // As discursivas ficam montadas o tempo todo (para não perder o texto) e são mostradas/ocultas.
    // O texto digitado fica no sessionStorage, então sobrevive se a tela for redesenhada.
    const navQ = U.$('.nav-q', el);
    prova.ctrls = prova.disc.map((d, k) => {
      const box = document.createElement('div');
      box.className = 'disc-box'; box.dataset.k = k; box.hidden = true;
      navQ.parentNode.insertBefore(box, navQ);
      return Disc.render(d, box, { modo: 'prova', origem: 'simulado' });
    });

    const area = U.$('.area', el);
    function mostrar(i) {
      prova.atual = Math.max(0, Math.min(totalItens - 1, i));
      U.$$('.disc-box', el).forEach((b) => { b.hidden = true; });
      if (prova.atual < prova.objetivas.length) {
        area.hidden = false;
        const it = prova.objetivas[prova.atual];
        Quiz.render(it.q, it.m, area, { modo: 'prova', escolha: it.escolha, numero: prova.atual + 1, total: prova.objetivas.length, mostrarMateria: true,
          onEscolha: (k) => { it.escolha = k; marcarMapa(); } });
      } else {
        area.hidden = true;
        U.$(`.disc-box[data-k="${prova.atual - prova.objetivas.length}"]`, el).hidden = false;
      }
      marcarMapa();
      window.scrollTo({ top: 0 });
    }
    function marcarMapa() {
      U.$$('.mapa-q button', el).forEach((b) => {
        const i = Number(b.dataset.i);
        b.classList.toggle('atual', i === prova.atual);
        if (i < prova.objetivas.length) b.classList.toggle('resp', prova.objetivas[i].escolha !== null);
      });
    }
    el.addEventListener('click', (ev) => {
      const b = ev.target.closest('button');
      if (!b || !el.contains(b)) return;
      if (b.closest('.mapa-q')) mostrar(Number(b.dataset.i));
      else if (b.dataset.acao === 'prox') mostrar(prova.atual + 1);
      else if (b.dataset.acao === 'ant') mostrar(prova.atual - 1);
      else if (b.dataset.acao === 'entregar') {
        const brancas = prova.objetivas.filter((x) => x.escolha === null).length;
        if (confirm(brancas ? `Ainda há ${brancas} objetiva(s) em branco. Entregar mesmo assim?` : 'Entregar o simulado?')) entregar();
      }
    });
    tecla.el = area;
    tecla.mostrar = mostrar;
    document.addEventListener('keydown', tecla);
    iniciarTimer(el);
    mostrar(prova.atual);
  }
  function tecla(ev) {
    if (!emAndamento() || !document.body.contains(tecla.el)) return document.removeEventListener('keydown', tecla);
    if (ev.target.closest?.('input, textarea, select')) return;
    if (ev.key === 'ArrowRight') { tecla.mostrar(prova.atual + 1); return; }
    if (ev.key === 'ArrowLeft') { tecla.mostrar(prova.atual - 1); return; }
    if (!tecla.el.hidden) Quiz.atalhos(ev, tecla.el);
  }

  function iniciarTimer(el) {
    clearInterval(tique);
    const t = U.$('.timer', el);
    const desenhar = () => {
      if (!document.body.contains(t)) return clearInterval(tique);
      const agora = Date.now();
      const ms = prova.limite ? prova.limite - agora : agora - prova.inicio;
      const s = Math.max(0, Math.floor(ms / 1000));
      const hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
      t.textContent = `${prova.limite ? '⏳' : '⏱'} ${hh}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
      if (prova.limite) {
        t.classList.toggle('fim', ms < 5 * 60000);
        if (ms <= 0) { clearInterval(tique); alert('Tempo esgotado! O simulado será entregue.'); entregar(); }
      }
    };
    desenhar();
    tique = setInterval(desenhar, 1000);
  }

  function entregar() {
    clearInterval(tique);
    document.removeEventListener('keydown', tecla);
    prova.entregue = true;
    prova.fim = Date.now();
    prova.respDisc = prova.ctrls.map((c) => c.respostas());
    for (const it of prova.objetivas) if (it.escolha !== null) P.responder(it.q.id, it.escolha, it.q.correta);
    const acertos = prova.objetivas.filter((x) => x.escolha === x.q.correta).length;
    const porTopico = {};
    for (const it of prova.objetivas) {
      const k = `${it.m.curto} · ${it.q.topico}`;
      porTopico[k] = porTopico[k] || { total: 0, erros: 0 };
      porTopico[k].total++;
      if (it.escolha !== it.q.correta) porTopico[k].erros++;
    }
    prova.registro = { acertos, total: prova.objetivas.length, duracao: prova.fim - prova.inicio, porTopico, disc: prova.disc.map((d) => ({ tipo: d.materia === 'matematica' ? 'Matemática' : 'Computação', titulo: d.titulo, pontos: null, max: Disc.pontosMax(d) })) };
    P.salvarSimulado(prova.registro);
    telaResultado();
  }

  function telaResultado() {
    const el = fresca('Resultado do simulado');
    const r = prova.registro;
    const porMat = new Map();
    for (const it of prova.objetivas) {
      const x = porMat.get(it.m.id) || { m: it.m, total: 0, certas: 0 };
      x.total++; if (it.escolha === it.q.correta) x.certas++;
      porMat.set(it.m.id, x);
    }
    const topicos = Object.entries(r.porTopico).filter(([, v]) => v.erros).sort((a, b) => b[1].erros - a[1].erros || b[1].total - a[1].total);
    el.innerHTML = `<div class="migalha"><a href="#/">Início</a> › Simulado › Resultado</div>
      <h1>Resultado do simulado</h1>
      <div class="estat">
        <div class="card"><span class="muted">Objetivas</span><b>${r.acertos} / ${r.total}</b></div>
        <div class="card"><span class="muted">Acerto</span><b>${U.pct(r.acertos, r.total)}%</b></div>
        <div class="card"><span class="muted">Tempo</span><b>${Math.round(r.duracao / 60000)} min</b></div>
        <div class="card"><span class="muted">Em branco</span><b>${prova.objetivas.filter((x) => x.escolha === null).length}</b></div>
      </div>
      <h2>Por matéria</h2>
      <div class="tabela-rolavel"><table><thead><tr><th>Matéria</th><th>Acertos</th><th></th></tr></thead><tbody>
        ${[...porMat.values()].map((x) => `<tr><td>${esc(x.m.curto)}</td><td>${x.certas} / ${x.total}</td><td style="width:40%"><div class="barra ok"><span style="width:${U.pct(x.certas, x.total)}%"></span></div></td></tr>`).join('')}
      </tbody></table></div>
      <h2>Erros por tópico</h2>
      ${topicos.length ? `<div class="tabela-rolavel"><table><thead><tr><th>Tópico</th><th>Erros</th></tr></thead><tbody>
        ${topicos.map(([k, v]) => `<tr><td>${esc(k)}</td><td>${v.erros} de ${v.total}</td></tr>`).join('')}</tbody></table></div>` : '<p>Nenhum erro nas objetivas. 🎉</p>'}
      ${prova.disc.length ? '<h2>Discursivas — autoavaliação</h2><p class="muted">Suas respostas estão abaixo. Compare com a resposta esperada, marque a rubrica e salve a nota de cada uma.</p><div class="discs-res"></div>' : ''}
      <h2>Gabarito comentado</h2>
      <div class="linha"><label style="font-weight:400"><input type="checkbox" id="so-erros" checked> Mostrar só as que errei ou deixei em branco</label></div>
      <div class="gabarito"></div>
      <div class="linha" style="margin-top:24px"><button class="btn prim" data-acao="novo">Fazer outro simulado</button><a class="btn" href="#/revisar">Ir para a revisão</a></div>`;

    const dr = U.$('.discs-res', el);
    if (dr) prova.disc.forEach((d, k) => {
      const box = document.createElement('div');
      dr.appendChild(box);
      const c = Disc.render(d, box, { modo: 'prova', origem: 'simulado', onSalvar: (n) => {
        r.disc[k].pontos = n;
        const s = P.carregar(); if (s.simulados[0]) { s.simulados[0].disc = r.disc; P.salvar(); }
      } });
      // devolve o texto escrito durante a prova
      U.$$('textarea', box).forEach((t, i) => { t.value = (prova.respDisc[k] || [])[i] || t.value; t.readOnly = true; });
      c.revelar();
    });

    const gab = U.$('.gabarito', el);
    const desenharGab = () => {
      const so = U.$('#so-erros', el).checked;
      gab.innerHTML = '';
      prova.objetivas.forEach((it, i) => {
        if (so && it.escolha === it.q.correta) return;
        const d = document.createElement('div');
        d.style.margin = '14px 0';
        gab.appendChild(d);
        Quiz.render(it.q, it.m, d, { modo: 'revisao', escolha: it.escolha === null ? undefined : it.escolha, numero: i + 1, total: prova.objetivas.length, mostrarMateria: true });
      });
      if (!gab.children.length) gab.innerHTML = '<p class="muted">Nada para mostrar.</p>';
    };
    U.$('#so-erros', el).addEventListener('change', desenharGab);
    desenharGab();
    U.$('[data-acao=novo]', el).addEventListener('click', () => { prova.ctrls.forEach((c) => c.limparRascunho()); prova = null; telaConfig(); });
  }

  window.Simulado = { pagina, emAndamento, distribuir };
})();
