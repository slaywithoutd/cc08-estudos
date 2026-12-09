window.DATA = window.DATA || {};
window.DATA.design = {
  id: 'design',
  nome: 'Design / UX — Acessibilidade e Ergonomia',
  curto: 'Design/UX',
  professor: 'Prof. Bruno Rodilha',
  peso: 1,
  cor: '#E0457B',
  semanas: [
    { n: 1, titulo: 'Aula 1 — Acessibilidade e desenho universal' },
    { n: 2, titulo: 'Aula 2 — Prototipação exploratória' },
    { n: 3, titulo: 'Aula 3 — Ergonomia' },
    { n: 4, titulo: 'Aula 4 — Teste de usabilidade moderado' }
  ],
  resumos: [],
  decks: [],
  questoes: []
};

/* =====================================================================
   AULA 1 — Acessibilidade e desenho universal
   ===================================================================== */


/* =====================================================================
   AULA 2 — Prototipação como método exploratório
   ===================================================================== */

/* =====================================================================
   AULA 3 — Fundamentos da Ergonomia
   ===================================================================== */

/* =====================================================================
   AULA 4 — Teste de usabilidade moderado
   ===================================================================== */

/* =====================================================================
   DECKS
   ===================================================================== */
window.DATA.design.decks.push(
{ id: 'des-d-processo', titulo: 'Do problema ao protótipo ao teste', semana: 4, topico: 'Teste no processo e tipos de teste',
  descricao: 'Duplo diamante (divergir/convergir), o protótipo como filtro, o teste como volta do ciclo e a cadeia dúvida → pergunta → tarefa → evidência → critério.',
  css: `.des-d-processo .marca { background: var(--err-bg); outline: 1px solid var(--err); border-radius: 3px; }
.des-d-processo .card { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; margin: 8px 0; }
.des-d-processo .card.ruim { border-color: var(--err); }
.des-d-processo .card.bom { border-color: var(--ok); }`,
  slides: [
    { titulo: '1. Duplo diamante: abrir antes de fechar (duas vezes)',
      html: `<svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><polygon class="node hl" points="20,120 190,40 190,200"/><text class="lbl" x="125" y="125" text-anchor="middle">Descobrir</text><text class="lbl peq hl" x="105" y="225" text-anchor="middle">◀ diverge ▶</text></g>
<g data-s="2"><polygon class="node hl" points="190,40 360,120 190,200"/><text class="lbl" x="255" y="125" text-anchor="middle">Definir</text><text class="lbl peq hl" x="275" y="225" text-anchor="middle">▶ converge ◀</text></g>
<g data-s="3"><polygon class="node ok" points="360,120 530,40 530,200"/><text class="lbl" x="465" y="125" text-anchor="middle">Desenvolver</text><text class="lbl peq ok" x="445" y="225" text-anchor="middle">◀ diverge ▶</text></g>
<g data-s="4"><polygon class="node ok" points="530,40 700,120 530,200"/><text class="lbl" x="600" y="125" text-anchor="middle">Entregar</text><text class="lbl peq ok" x="615" y="225" text-anchor="middle">▶ converge ◀</text></g>
<g data-s="5"><text class="lbl hl" x="190" y="25" text-anchor="middle">o problema certo</text><text class="lbl ok" x="530" y="25" text-anchor="middle">a solução certa</text></g>
<g data-s="6"><path class="edge hl" d="M640,205 C620,262 470,262 450,205" marker-end="url(#seta-hl)"/><text class="lbl peq" x="545" y="262" text-anchor="middle">testar → iterar</text></g>
</svg>`,
      notas: 'Passo a passo: <b>Descobrir</b> abre o entendimento (pesquisa, observação); <b>Definir</b> fecha num problema; <b>Desenvolver</b> abre de novo, agora em soluções (o slide chama de "criar", "propositiva"); <b>Entregar</b> fecha numa solução testada. O último passo mostra que entre Desenvolver e Entregar há voltas de teste — é onde entram a prototipação (Aula 2) e o teste moderado (Aula 4). Pegadinha: há <b>duas</b> divergências.' },

    { titulo: '2. Divergir com ideação, convergir em 2 ideias de protótipo',
      html: `<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg">
<text class="lbl peq muted" x="360" y="20" text-anchor="middle">Brainwriting · 6-3-5 · "E se…" · Crazy 8 (8 ideias em 8 minutos)</text>
<g data-s="1">
<rect class="node" data-s-cls="2:dim" x="40" y="40" width="140" height="70" rx="8"/><text class="lbl peq" x="110" y="80" text-anchor="middle" data-s-cls="2:dim">app de lembrete</text>
<rect class="node" data-s-cls="2:ok" x="205" y="40" width="140" height="70" rx="8"/><text class="lbl peq" x="275" y="80" text-anchor="middle">luz na peça</text>
<rect class="node" data-s-cls="2:dim" x="370" y="40" width="140" height="70" rx="8"/><text class="lbl peq" x="440" y="80" text-anchor="middle" data-s-cls="2:dim">cartões com figuras</text>
<rect class="node" data-s-cls="2:dim" x="535" y="40" width="140" height="70" rx="8"/><text class="lbl peq" x="605" y="80" text-anchor="middle" data-s-cls="2:dim">relógio que vibra</text>
<rect class="node" data-s-cls="2:dim" x="40" y="130" width="140" height="70" rx="8"/><text class="lbl peq" x="110" y="170" text-anchor="middle" data-s-cls="2:dim">assistente de voz</text>
<rect class="node" data-s-cls="2:dim" x="205" y="130" width="140" height="70" rx="8"/><text class="lbl peq" x="275" y="170" text-anchor="middle" data-s-cls="2:dim">espelho com tela</text>
<rect class="node" data-s-cls="2:ok" x="370" y="130" width="140" height="70" rx="8"/><text class="lbl peq" x="440" y="170" text-anchor="middle">som + botão na peça</text>
<rect class="node" data-s-cls="2:dim" x="535" y="130" width="140" height="70" rx="8"/><text class="lbl peq" x="605" y="170" text-anchor="middle" data-s-cls="2:dim">cabide numerado</text>
</g>
<text data-s="3" class="lbl ok" x="360" y="240" text-anchor="middle">divergir: muitas ideias → convergir: 2 ideias de protótipo</text>
</svg>`,
      notas: 'Passo 1: um Crazy 8 gera oito ideias rápidas (um minuto cada, sem refinar). Passo 2: a discussão converge em duas ideias de protótipo — o mínimo que a Atividade 1 da Aula 2 pedia. Repare que as duas escolhidas ("luz na peça" e "som + botão") se combinam no que virou o dispositivo do TAPI.' },

    { titulo: '3. Todo protótipo é um filtro',
      html: `<svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg">
<circle class="node hl" cx="60" cy="135" r="34"/><text class="lbl" x="60" y="140" text-anchor="middle">hoje</text>
<g data-s="1">
<g data-s-cls="3:dim"><line class="edge" x1="94" y1="135" x2="520" y2="30"/><text class="lbl peq" x="530" y="34">app de celular</text></g>
<line class="edge" data-s-cls="3:ok" x1="94" y1="135" x2="520" y2="85"/><text class="lbl peq" data-s-cls="3:ok" x="530" y="89">dispositivo preso à roupa</text>
<g data-s-cls="3:dim"><line class="edge" x1="94" y1="135" x2="520" y2="135"/><text class="lbl peq" x="530" y="139">cartões com figuras</text></g>
<line class="edge" data-s-cls="3:ok" x1="94" y1="135" x2="520" y2="185"/><text class="lbl peq" data-s-cls="3:ok" x="530" y="189">guarda-roupa com luzes</text>
<g data-s-cls="3:dim"><line class="edge" x1="94" y1="135" x2="520" y2="240"/><text class="lbl peq" x="530" y="244">assistente de voz</text></g>
</g>
<g data-s="2"><rect class="node warn" x="250" y="20" width="60" height="235" rx="8" opacity=".85"/><text class="lbl peq" x="280" y="140" text-anchor="middle" transform="rotate(-90 280 140)">protótipo: luz + som</text></g>
</svg>`,
      notas: 'Do presente saem vários futuros possíveis (passo 1). Ao escolher o protótipo — aqui, um objeto com luz e som (passo 2) — a equipe passa a aprender sobre alguns futuros e deixa de enxergar outros (passo 3). É isso que o slide quer dizer com "define as possibilidades de futuro e apaga outras". Por isso: protótipos toscos, vários, cedo.' },

    { titulo: '4. O teste é uma volta, e não a etapa final',
      html: `<svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><rect class="node roxo" x="20" y="105" width="140" height="60" rx="10"/><text class="lbl" x="90" y="132" text-anchor="middle">Descoberta</text><text class="lbl peq muted" x="90" y="152" text-anchor="middle">uma vez, no início</text>
<line class="edge" x1="160" y1="135" x2="300" y2="70" marker-end="url(#seta)"/></g>
<g data-s="2"><rect class="node hl" x="300" y="35" width="170" height="60" rx="10"/><text class="lbl" x="385" y="62" text-anchor="middle">Protótipo</text><text class="lbl peq muted" x="385" y="82" text-anchor="middle">algo construído</text></g>
<g data-s="3"><rect class="node ok" x="530" y="175" width="170" height="60" rx="10"/><text class="lbl" x="615" y="202" text-anchor="middle">Teste</text><text class="lbl peq muted" x="615" y="222" text-anchor="middle">observar o uso</text>
<line class="edge" x1="470" y1="70" x2="580" y2="172" marker-end="url(#seta)"/></g>
<g data-s="4"><rect class="node warn" x="250" y="175" width="170" height="60" rx="10"/><text class="lbl" x="335" y="202" text-anchor="middle">Iteração</text><text class="lbl peq muted" x="335" y="222" text-anchor="middle">corrigir o que falhou</text>
<line class="edge" x1="530" y1="205" x2="422" y2="205" marker-end="url(#seta)"/>
<line class="edge" x1="335" y1="175" x2="370" y2="98" marker-end="url(#seta)"/></g>
<text data-s="5" class="lbl hl" x="470" y="140" text-anchor="middle">a cada volta</text>
</svg>`,
      notas: 'A descoberta acontece uma vez; depois o ciclo protótipo → teste → iteração gira várias vezes. Por isso o teste da disciplina é <b>formativo</b> (encontra e corrige problemas), e não somativo (mede e compara com uma referência no fim). E o que se observa é <b>comportamento, não opinião</b>.' },

    { titulo: '5. A cadeia do teste: cada elo responde ao anterior',
      html: `<svg viewBox="0 0 720 290" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><rect class="node" data-s-cls="1:hl 2:-hl" x="10" y="10" width="160" height="38" rx="8"/><text class="lbl" x="90" y="35" text-anchor="middle">Dúvida</text><text class="lbl peq" x="185" y="34">A terapeuta sabe o que fazer quando a pessoa demora?</text></g>
<g data-s="2"><rect class="node" data-s-cls="2:hl 3:-hl" x="10" y="56" width="160" height="38" rx="8"/><text class="lbl" x="90" y="81" text-anchor="middle">Pergunta</text><text class="lbl peq" x="185" y="80">Ela consegue definir a reação à falta de resposta?</text></g>
<g data-s="3"><rect class="node" data-s-cls="3:roxo 4:-roxo" x="10" y="102" width="160" height="38" rx="8"/><text class="lbl" x="90" y="127" text-anchor="middle">Tarefa</text><text class="lbl peq" x="185" y="126">Configurar o que acontece quando ninguém confirma</text></g>
<g data-s="4"><rect class="node" data-s-cls="4:warn 5:-warn" x="10" y="148" width="160" height="38" rx="8"/><text class="lbl" x="90" y="173" text-anchor="middle">Evidência</text><text class="lbl peq" x="185" y="172">Caminho, hesitações e pedidos de ajuda</text></g>
<g data-s="5"><rect class="node" data-s-cls="5:ok 6:-ok" x="10" y="194" width="160" height="38" rx="8"/><text class="lbl" x="90" y="219" text-anchor="middle">Critério</text><text class="lbl peq" x="185" y="218">Alerta intensificado e cuidador avisado, sem ajuda</text></g>
<g data-s="6"><rect class="node" data-s-cls="6:hl" x="10" y="240" width="160" height="38" rx="8"/><text class="lbl" x="90" y="265" text-anchor="middle">Pergunta posterior</text><text class="lbl peq" x="185" y="264">"Quando a pessoa não confirma, o que o sistema faz?"</text></g>
</svg>
<p data-s="7" class="destaque" style="text-align:center">Tarefa sem pergunta de investigação é demonstração, e não teste.</p>`,
      notas: 'O exemplo é o do slide, na IDE do TAPI. A <b>evidência</b> é o que se registra (caminho, hesitação, ajuda); o <b>critério</b> é a linha que define sucesso (estado final certo, sem ajuda). O critério deste exemplo amarra o escalonamento do alerta (luz forte e som aos 60 s, cuidador avisado aos 120 s). Note que nenhum elo é "a terapeuta disse que gostou".' },

    { titulo: '6. O enunciado: o que a pessoa quer, e não onde clicar',
      html: `<div class="card ruim" data-s="1"><b style="color:var(--err)">✕ Ruim</b><br>"Crie uma <span data-s-cls="2:marca">sequência</span> e adicione quatro <span data-s-cls="2:marca">blocos</span>."</div>
<p data-s="2" class="muted">Usa os rótulos da interface (pista) e descreve a ação mecânica — a pessoa só obedece.</p>
<div class="card bom" data-s="3"><b style="color:var(--ok)">✓ Bom</b><br>"<span data-s-cls="4:destaque">Suponha que você atende uma paciente que esquece a ordem das roupas.</span> <span data-s-cls="5:destaque">Use o sistema para guiá-la ao se vestir.</span>"</div>
<p data-s="4" class="muted">Realista: parte de uma situação plausível (cenário).</p>
<p data-s="5" class="muted">Pede ação, sem pistas: diz o objetivo, e não o caminho.</p>`,
      notas: 'Três qualidades de um bom enunciado: <b>realista</b>, <b>pede ação</b> (e não "descreva o que você faria") e <b>sem pistas</b> (não usa os rótulos da tela). O caminho esperado, em etapas, fica só com o moderador — cada etapa vira uma coluna da planilha.' },

    { titulo: '7. A sessão de 45 minutos: metade é tarefa',
      html: `<svg viewBox="0 0 720 170" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><rect class="node" x="10" y="30" width="78" height="60"/><text class="lbl peq" x="49" y="65" text-anchor="middle">5 min</text><text class="lbl peq muted" x="49" y="112" text-anchor="middle">abertura e</text><text class="lbl peq muted" x="49" y="127" text-anchor="middle">consentimento</text></g>
<g data-s="2"><rect class="node hl" x="88" y="30" width="109" height="60"/><text class="lbl peq" x="142" y="65" text-anchor="middle">7 min</text><text class="lbl peq muted" x="142" y="112" text-anchor="middle">perfil e contexto</text></g>
<g data-s="3"><rect class="node ok" x="197" y="30" width="358" height="60"/><text class="lbl" x="376" y="65" text-anchor="middle">23 min — 3 tarefas com perguntas</text><text class="lbl peq muted" x="376" y="112" text-anchor="middle">núcleo: ≈ 51% da sessão</text></g>
<g data-s="4"><rect class="node warn" x="555" y="30" width="155" height="60"/><text class="lbl peq" x="632" y="65" text-anchor="middle">10 min</text><text class="lbl peq muted" x="632" y="112" text-anchor="middle">encerramento</text></g>
<text data-s="5" class="lbl" x="360" y="160" text-anchor="middle">5 + 7 + 23 + 10 = 45 min</text>
</svg>`,
      notas: 'Abertura e consentimento (5 min, 11%) → perfil e contexto (7 min, 16%) → tarefas (23 min, 51%) → encerramento (10 min, 22%). Durante as tarefas, só perguntas curtas e neutras ("O que você está procurando?"). Antes da sessão real: piloto com alguém de fora do grupo. Com 3 a 5 participantes, o produto do teste é a <b>lista de problemas e suas causas</b> — não taxa de sucesso nem SUS.' }
  ] },

{ id: 'des-d-fitts', titulo: 'Lei de Fitts passo a passo', semana: 3, topico: 'Biomecânica e Lei de Fitts',
  descricao: 'Alvo longe e pequeno × perto e grande, com 2D/W, o índice de dificuldade e o tempo calculados a cada passo.',
  css: `.des-d-fitts .conta { font-family: var(--mono); font-size: 1.05rem; margin: 4px 0; }
.des-d-fitts .conta b { color: var(--accent); }
.des-d-fitts .ctrl { display: grid; grid-template-columns: 120px 1fr 70px; gap: 8px; align-items: center; max-width: 560px; margin: 6px auto; }
.des-d-fitts .res { text-align: center; font-family: var(--mono); font-size: 1.1rem; margin-top: 10px; }`,
  slides: [
    { titulo: 'A fórmula',
      html: `<p class="grande-num" style="text-align:center">MT = a + b · log₂(2D / W)</p>
<ul>
<li data-s="1"><b>MT</b> — tempo do movimento até o alvo.</li>
<li data-s="2"><b>D</b> — distância até o centro do alvo. <b>W</b> — largura do alvo (na direção do movimento). <i>Mesma unidade!</i></li>
<li data-s="3"><b>ID = log₂(2D/W)</b> — índice de dificuldade, em bits.</li>
<li data-s="4"><b>a</b> e <b>b</b> — constantes do modo de entrada (dedo, mouse…) e do tempo de reação. Aqui: <b>a = 0,1 s</b>, <b>b = 0,1 s/bit</b>.</li>
</ul>`,
      notas: 'O tempo cresce com o logaritmo da razão D/W. Consequência: só a <b>razão</b> importa — dobrar D e W juntos não muda nada; dobrar só D soma 1 bit; dobrar só W tira 1 bit.' },
    { titulo: 'Cenário 1: longe e pequeno', html: '', notas: 'D = 160 mm e W = 10 mm. 2D/W = 32, e 32 = 2⁵, então ID = 5 bits. MT = 0,1 + 0,1·5 = 0,6 s. Este é o pior caso do deck.' },
    { titulo: 'Cenário 2: alvo maior (mesma distância)', html: '', notas: 'Quadruplicar a largura (10 → 40 mm) divide 2D/W por 4: 32 → 8. log₂ 8 = 3. Perdemos 2 bits — e 0,2 s. Mas aumentar o alvo custa espaço de tela.' },
    { titulo: 'Cenário 3: alvo mais perto (mesmo tamanho)', html: '', notas: 'A pergunta do slide: <i>que mudança encurta o tempo sem aumentar o alvo?</i> Diminuir a distância. D de 160 para 40 mm (÷4) dá o mesmo ganho de quadruplicar W: ID = 3, MT = 0,4 s.' },
    { titulo: 'Cenário 4: perto e grande', html: '', notas: 'Juntando as duas mudanças: 2D/W = 2, ID = 1 bit, MT = 0,2 s. Repare que o tempo nunca cai abaixo de a (0,1 s): é o custo fixo de reagir e começar o movimento.' },
    { titulo: 'O tempo é linear no ID (não em D)',
      html: `<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg">
<line class="edge" x1="80" y1="220" x2="700" y2="220"/><line class="edge" x1="80" y1="220" x2="80" y2="20"/>
<text class="lbl peq muted" x="690" y="242" text-anchor="end">ID (bits)</text><text class="lbl peq muted" x="20" y="30">MT (s)</text>
<text class="lbl peq muted" x="180" y="238" text-anchor="middle">1</text><text class="lbl peq muted" x="380" y="238" text-anchor="middle">3</text><text class="lbl peq muted" x="580" y="238" text-anchor="middle">5</text>
<text class="lbl peq muted" x="70" y="174" text-anchor="end">0,2</text><text class="lbl peq muted" x="70" y="124" text-anchor="end">0,4</text><text class="lbl peq muted" x="70" y="74" text-anchor="end">0,6</text>
<line data-s="1" class="edge hl" x1="80" y1="195" x2="680" y2="45"/>
<g data-s="2"><circle class="node err" cx="580" cy="70" r="9"/><text class="lbl peq" x="595" y="95">longe e pequeno: 5 bits → 0,6 s</text></g>
<g data-s="3"><circle class="node warn" cx="380" cy="120" r="9"/><text class="lbl peq" x="395" y="145">maior OU mais perto: 3 bits → 0,4 s</text></g>
<g data-s="4"><circle class="node ok" cx="180" cy="170" r="9"/><text class="lbl peq" x="195" y="195">perto e grande: 1 bit → 0,2 s</text></g>
<g data-s="5"><circle class="node hl" cx="80" cy="195" r="6"/><text class="lbl peq hl" x="95" y="190">a = 0,1 s (intercepto)</text><text class="lbl peq hl" x="420" y="40">inclinação b = 0,1 s/bit</text></g>
</svg>`,
      notas: 'MT é uma <b>reta</b> em função do ID: intercepto a, inclinação b. Mas em função de D é um logaritmo — por isso dobrar a distância não dobra o tempo, só soma b.' },
    { titulo: 'Onde a conta fecha e o número mente',
      html: `<p data-s="1">Botão a <b>16 cm</b>, com <b>10 mm</b> de largura.</p>
<p data-s="2" class="conta" style="color:var(--err)">✕ 2·16/10 = 3,2 → ID = log₂ 3,2 ≈ 1,7 bit &nbsp;(cm com mm!)</p>
<p data-s="3" class="conta" style="color:var(--ok)">✓ 16 cm = 160 mm → 2·160/10 = 32 → ID = <b>5 bits</b></p>
<p data-s="4" class="conta">Variante de Shannon: log₂(D/W + 1) = log₂(17) ≈ 4,09 bits — outra fórmula, outro número.</p>
<p data-s="5" class="destaque">Regra: mesma unidade em D e W, e a fórmula que o enunciado der (na falta dela, a do slide: 2D/W).</p>`,
      notas: 'Este é o exemplo de "IA que erra de forma plausível" da Aula 3: unidade trocada dá um número com cara de certo. A formulação log₂(D/W + 1) existe (é a de Shannon, comum em IHC), mas não é a mesma conta da do slide.' },
    { titulo: 'Brinque com D e W',
      html: `<div class="ctrl"><label for="fitts-d">D (mm)</label><input id="fitts-d" type="range" min="10" max="320" step="10" value="160"><span class="mono" data-v="d">160</span></div>
<div class="ctrl"><label for="fitts-w">W (mm)</label><input id="fitts-w" type="range" min="5" max="80" step="5" value="10"><span class="mono" data-v="w">10</span></div>
<p class="res" data-v="res">…</p>
<p class="muted" style="text-align:center">a = 0,1 s · b = 0,1 s/bit</p>`,
      notas: 'Tente achar combinações com o mesmo ID (ex.: D = 80, W = 5 e D = 160, W = 10). Só a razão D/W importa.',
      script: function (palco) {
        var d = palco.querySelector('#fitts-d'), w = palco.querySelector('#fitts-w');
        if (!d || !w) return;
        function upd() {
          var D = +d.value, W = +w.value, r = 2 * D / W, id = Math.log2(r), mt = 0.1 + 0.1 * id;
          palco.querySelector('[data-v=d]').textContent = D;
          palco.querySelector('[data-v=w]').textContent = W;
          palco.querySelector('[data-v=res]').textContent = '2D/W = ' + r.toFixed(2).replace('.', ',') + '  →  ID = ' + id.toFixed(2).replace('.', ',') + ' bits  →  MT = ' + mt.toFixed(3).replace('.', ',') + ' s';
        }
        d.oninput = upd; w.oninput = upd; upd();
      } }
  ] }
);

/* Monta os 4 cenários do deck de Fitts (escala: 1 mm = 3 px). */
(function () {
  var cen = [[160, 10], [160, 40], [40, 10], [40, 40]];
  var deck = window.DATA.design.decks.filter(function (d) { return d.id === 'des-d-fitts'; })[0];
  function fmt(x) { return String(x).replace('.', ','); }
  cen.forEach(function (c, k) {
    var D = c[0], W = c[1], x0 = 60, xc = x0 + 3 * D, w = 3 * W, r = 2 * D / W, id = Math.log2(r), mt = Math.round((0.1 + 0.1 * id) * 100) / 100;
    var cls = id >= 5 ? 'err' : id >= 3 ? 'warn' : 'ok';
    deck.slides[k + 1].html =
      '<svg viewBox="0 0 740 200" xmlns="http://www.w3.org/2000/svg">' +
      '<rect class="node ' + cls + '" x="' + (xc - w / 2) + '" y="50" width="' + w + '" height="80" rx="4"/>' +
      '<circle class="node hl" cx="' + x0 + '" cy="90" r="9"/><text class="lbl peq muted" x="' + x0 + '" y="70" text-anchor="middle">cursor</text>' +
      '<g data-s="1"><line class="edge hl" x1="' + x0 + '" y1="165" x2="' + xc + '" y2="165" marker-start="url(#seta-hl)" marker-end="url(#seta-hl)"/>' +
      '<text class="lbl hl" x="' + ((x0 + xc) / 2) + '" y="188" text-anchor="middle">D = ' + D + ' mm</text></g>' +
      '<g data-s="2"><line class="edge ok" x1="' + (xc - w / 2) + '" y1="38" x2="' + (xc + w / 2) + '" y2="38" marker-start="url(#seta-ok)" marker-end="url(#seta-ok)"/>' +
      '<text class="lbl ok" x="' + xc + '" y="25" text-anchor="middle">W = ' + W + ' mm</text></g>' +
      '</svg>' +
      '<p class="conta" data-s="3">2D/W = 2·' + D + '/' + W + ' = <b>' + r + '</b></p>' +
      '<p class="conta" data-s="4">ID = log₂(' + r + ') = <b>' + id + ' bit' + (id === 1 ? '' : 's') + '</b></p>' +
      '<p class="conta" data-s="5">MT = 0,1 + 0,1·' + id + ' = <b>' + fmt(mt) + ' s</b></p>';
  });
})();

/* Deck 3: modelos de deficiência (cena reaproveitada em 2 slides) */
(function () {
  function cena(pessoa, escada, extra) {
    return '<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg">' +
      '<line class="edge" x1="0" y1="200" x2="720" y2="200"/>' +
      '<rect class="box" x="450" y="40" width="210" height="160"/><text class="lbl peq muted" x="555" y="65" text-anchor="middle">biblioteca</text>' +
      '<rect class="node" x="535" y="80" width="40" height="60"/>' +
      '<g><circle class="node" ' + pessoa + ' cx="120" cy="100" r="14"/><rect class="node" ' + pessoa + ' x="104" y="118" width="32" height="40" rx="6"/>' +
      '<circle class="node" ' + pessoa + ' cx="120" cy="178" r="20"/></g>' +
      '<polygon class="node" ' + escada + ' points="330,200 330,180 370,180 370,160 410,160 410,140 450,140 450,200"/>' +
      (extra || '') + '</svg>';
  }
  window.DATA.design.decks.push(
  { id: 'des-d-modelos', titulo: 'Onde está a deficiência? Médico × social × biopsicossocial', semana: 1, topico: 'Modelos e tipos de deficiência',
    descricao: 'A mesma cena — uma pessoa em cadeira de rodas diante de uma escada — lida pelos três modelos de deficiência e pela LBI.',
    css: `.des-d-modelos .marca1 { background: var(--err-bg); border-radius: 3px; }
.des-d-modelos .marca2 { background: var(--warn-bg); border-radius: 3px; }
.des-d-modelos .marca3 { background: var(--ok-bg); border-radius: 3px; }`,
    slides: [
      { titulo: 'A cena',
        html: cena('', '', '<text data-s="1" class="lbl" x="120" y="40" text-anchor="middle">pessoa em cadeira de rodas</text>' +
          '<text data-s="2" class="lbl" x="390" y="120" text-anchor="middle">três degraus</text>' +
          '<text data-s="3" class="lbl hl" x="360" y="235" text-anchor="middle">Ela não entra. Onde está o problema?</text>'),
        notas: 'Guarde a cena: cada modelo vai apontar para um lugar diferente dela.' },
      { titulo: 'Modelo médico: o problema está no corpo',
        html: cena('data-s-cls="1:err"', 'data-s-cls="3:dim"', '<text data-s="1" class="lbl err" x="120" y="40" text-anchor="middle">"o problema é o corpo"</text>' +
          '<text data-s="2" class="lbl" x="360" y="235" text-anchor="middle">intervenção: tratar, curar, reabilitar, normalizar</text>' +
          '<text data-s="3" class="lbl peq muted" x="390" y="120" text-anchor="middle">(a escada nem entra na conversa)</text>'),
        notas: 'No modelo médico, a deficiência é um atributo do corpo. A solução é mudar a pessoa. O ambiente é tomado como dado.' },
      { titulo: 'Modelo social: o problema está na barreira',
        html: cena('', 'data-s-cls="1:err 3:dim"', '<text data-s="1" class="lbl err" x="390" y="120" text-anchor="middle">barreira</text>' +
          '<text data-s="2" class="lbl peq" x="120" y="30" text-anchor="middle">impedimento (do corpo) ≠</text><text data-s="2" class="lbl peq" x="120" y="48" text-anchor="middle">deficiência (das barreiras)</text>' +
          '<polygon data-s="3" class="node ok" points="190,200 450,140 450,200" opacity=".8"/><text data-s="3" class="lbl ok" x="300" y="150" text-anchor="middle">rampa</text>' +
          '<text data-s="4" class="lbl hl" x="360" y="235" text-anchor="middle">tirou a barreira, a pessoa entra — o impedimento continua lá</text>'),
        notas: 'Nascido do movimento de pessoas com deficiência no Reino Unido (UPIAS, 1976; Mike Oliver). Separa <b>impedimento</b> (corpo) de <b>deficiência</b> (produzida pelas barreiras). A intervenção é remover barreiras — físicas, de comunicação, atitudinais, tecnológicas.' },
      { titulo: 'Modelo biopsicossocial: a interação (CIF, OMS 2001)',
        html: `<svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><rect class="node hl" x="260" y="10" width="200" height="40" rx="8"/><text class="lbl peq" x="360" y="35" text-anchor="middle">condição de saúde</text></g>
<g data-s="2"><rect class="node" x="20" y="110" width="200" height="50" rx="8"/><text class="lbl peq" x="120" y="132" text-anchor="middle">funções e estruturas</text><text class="lbl peq" x="120" y="150" text-anchor="middle">do corpo</text></g>
<g data-s="3"><rect class="node" x="260" y="110" width="200" height="50" rx="8"/><text class="lbl peq" x="360" y="140" text-anchor="middle">atividades</text></g>
<g data-s="4"><rect class="node" x="500" y="110" width="200" height="50" rx="8"/><text class="lbl peq" x="600" y="140" text-anchor="middle">participação</text></g>
<g data-s="5"><rect class="node ok" x="120" y="215" width="200" height="40" rx="8"/><text class="lbl peq" x="220" y="240" text-anchor="middle">fatores ambientais</text></g>
<g data-s="6"><rect class="node roxo" x="400" y="215" width="200" height="40" rx="8"/><text class="lbl peq" x="500" y="240" text-anchor="middle">fatores pessoais</text></g>
<g data-s="7">
<line class="edge hl" x1="360" y1="50" x2="120" y2="108"/><line class="edge hl" x1="360" y1="50" x2="360" y2="108"/><line class="edge hl" x1="360" y1="50" x2="600" y2="108"/>
<line class="edge hl" x1="220" y1="135" x2="258" y2="135"/><line class="edge hl" x1="460" y1="135" x2="498" y2="135"/>
<line class="edge hl" x1="220" y1="213" x2="300" y2="162"/><line class="edge hl" x1="500" y1="213" x2="420" y2="162"/>
</g>
</svg>`,
        notas: 'A CIF articula funções e estruturas do corpo, atividades, participação, fatores ambientais e fatores pessoais — todos se influenciam (passo 7). Nem só corpo (médico), nem só barreira (social): a funcionalidade é o resultado da interação. Na cena: a cadeira (fator ambiental facilitador), a escada (fator ambiental barreira), o impedimento (corpo), entrar na biblioteca (atividade), estudar com os colegas (participação).' },
      { titulo: 'A lei brasileira junta as metades',
        html: `<div class="box-def" data-titulo="LBI, art. 2º"><p>Pessoa com deficiência é aquela que tem <span data-s-cls="1:marca1">impedimento de longo prazo de natureza física, mental, intelectual ou sensorial</span>, o qual, <span data-s-cls="2:marca2">em interação com uma ou mais barreiras</span>, pode obstruir sua <span data-s-cls="3:marca3">participação plena e efetiva na sociedade em igualdade de condições</span> com as demais pessoas.</p></div>
<p data-s="1"><b style="color:var(--err)">corpo</b> — o impedimento (e de <i>longo prazo</i>: braço engessado não conta).</p>
<p data-s="2"><b style="color:var(--warn)">ambiente</b> — a barreira.</p>
<p data-s="3"><b style="color:var(--ok)">resultado</b> — a participação obstruída.</p>
<div class="box-projeto" data-s="4"><p>No TAPI: impedimento cognitivo (sequenciar passos) + barreira (um ambiente sem pistas de ordem) = a pessoa não consegue se vestir sozinha. O dispositivo atua na <b>barreira</b>: põe pistas de luz e som na própria peça.</p></div>`,
        notas: 'A LBI (Lei 13.146/2015) segue a Convenção da ONU de 2006 e é biopsicossocial: só há deficiência quando impedimento e barreira se encontram. Por isso tirar barreiras (acessibilidade, desenho universal, tecnologia assistiva) é uma obrigação, e não um favor.' }
    ] });
})();

/* =====================================================================
   QUESTÕES — Aula 1
   ===================================================================== */

/* =====================================================================
   QUESTÕES — Aulas 2 e 3
   ===================================================================== */

/* =====================================================================
   QUESTÕES — Aula 4
   ===================================================================== */
