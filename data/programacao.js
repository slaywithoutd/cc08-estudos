/* Programação — Linguagens Formais e Compiladores (Prof. Fillipe Resina)
   Conteúdo do site de estudos CC08. Arquivo gerado em blocos; tudo dentro de uma IIFE
   para os helpers dos decks não vazarem para o escopo global. */
(function () {
  'use strict';
  window.DATA = window.DATA || {};
  var P = window.DATA.programacao = {
    id: 'programacao',
    nome: 'Programação — Linguagens Formais e Compiladores',
    curto: 'Programação',
    professor: 'Prof. Fillipe Resina',
    peso: 3,
    cor: '#4F6BD8',
    semanas: [
      { n: 1, titulo: 'Linguagens formais, autômatos e hierarquia de Chomsky' },
      { n: 3, titulo: 'Análise léxica e gramáticas' },
      { n: 4, titulo: 'DSL e características de linguagens' },
      { n: 5, titulo: 'Análise sintática descendente recursiva' },
      { n: 6, titulo: 'Árvore sintática abstrata e expressões' },
      { n: 7, titulo: 'Análise semântica' },
      { n: 8, titulo: 'Geração de código' }
    ],
    resumos: [],
    decks: [],
    questoes: []
  };


  /* ===================== HELPERS (desenho dos autômatos) ===================== */
  function A(st, k) { return st && st[k] ? ' data-s-cls="' + st[k] + '"' : ''; }

  // AFD dos slides para L = {a^n b^m | n,m >= 1}. st: classes por passo de estados (q0..q3) e arestas.
  function afdSVG(st) {
    return '<svg viewBox="0 0 640 340" role="img" aria-label="AFD para a^n b^m">' +
      '<path class="edge" d="M30,120 L72,120" marker-end="url(#seta)"/>' +
      // arestas
      '<path class="edge"' + A(st, 'q0a') + ' d="M128,120 L272,120" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q0a') + ' x="200" y="110" text-anchor="middle">a</text>' +
      '<path class="edge"' + A(st, 'q1a') + ' d="M290,94 C270,40 330,40 310,94" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q1a') + ' x="300" y="44" text-anchor="middle">a</text>' +
      '<path class="edge"' + A(st, 'q1b') + ' d="M328,120 L472,120" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q1b') + ' x="400" y="110" text-anchor="middle">b</text>' +
      '<path class="edge"' + A(st, 'q2b') + ' d="M490,94 C470,40 530,40 510,94" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q2b') + ' x="500" y="44" text-anchor="middle">b</text>' +
      '<path class="edge"' + A(st, 'q0b') + ' d="M123,135 L276,235" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q0b') + ' x="185" y="200" text-anchor="middle">b</text>' +
      '<path class="edge"' + A(st, 'q2a') + ' d="M477,135 L324,235" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q2a') + ' x="415" y="200" text-anchor="middle">a</text>' +
      '<path class="edge"' + A(st, 'q3ab') + ' d="M290,276 C270,330 330,330 310,276" marker-end="url(#seta)"/>' +
      '<text class="lbl mono"' + A(st, 'q3ab') + ' x="345" y="318" text-anchor="start">a, b</text>' +
      // estados
      '<circle class="node"' + A(st, 'q0') + ' cx="100" cy="120" r="28"/><text class="lbl" x="100" y="125" text-anchor="middle">q0</text>' +
      '<circle class="node"' + A(st, 'q1') + ' cx="300" cy="120" r="28"/><text class="lbl" x="300" y="125" text-anchor="middle">q1</text>' +
      '<circle class="node"' + A(st, 'q2') + ' cx="500" cy="120" r="28"/><circle class="node" cx="500" cy="120" r="22" style="fill:none"/><text class="lbl" x="500" y="125" text-anchor="middle">q2</text>' +
      '<circle class="node"' + A(st, 'q3') + ' cx="300" cy="250" r="28"/><text class="lbl" x="300" y="255" text-anchor="middle">q3</text>' +
      '<text class="lbl peq muted" x="370" y="262">estado de erro</text>' +
      '<text class="lbl peq muted" x="540" y="165">final</text>' +
      '</svg>';
  }

  // AP para a^n b^n (slides). st: estados q0..q3 e arestas e01, e11, e12, e22, e23.
  function apSVG(st) {
    return '<svg viewBox="0 0 720 200" role="img" aria-label="Autômato de pilha para a^n b^n">' +
      '<path class="edge" d="M10,130 L52,130" marker-end="url(#seta)"/>' +
      '<path class="edge"' + A(st, 'e01') + ' d="M108,130 L242,130" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e01') + ' x="175" y="120" text-anchor="middle">ε, ε → $</text>' +
      '<path class="edge"' + A(st, 'e11') + ' d="M260,104 C240,50 300,50 280,104" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e11') + ' x="270" y="52" text-anchor="middle">a, ε → a</text>' +
      '<path class="edge"' + A(st, 'e12') + ' d="M298,130 L432,130" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e12') + ' x="365" y="120" text-anchor="middle">b, a → ε</text>' +
      '<path class="edge"' + A(st, 'e22') + ' d="M450,104 C430,50 490,50 470,104" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e22') + ' x="460" y="52" text-anchor="middle">b, a → ε</text>' +
      '<path class="edge"' + A(st, 'e23') + ' d="M488,130 L622,130" marker-end="url(#seta)"/>' +
      '<text class="lbl mono peq"' + A(st, 'e23') + ' x="555" y="120" text-anchor="middle">ε, $ → ε</text>' +
      '<circle class="node"' + A(st, 'q0') + ' cx="80" cy="130" r="28"/><text class="lbl" x="80" y="135" text-anchor="middle">q0</text>' +
      '<circle class="node"' + A(st, 'q1') + ' cx="270" cy="130" r="28"/><text class="lbl" x="270" y="135" text-anchor="middle">q1</text>' +
      '<circle class="node"' + A(st, 'q2') + ' cx="460" cy="130" r="28"/><text class="lbl" x="460" y="135" text-anchor="middle">q2</text>' +
      '<circle class="node"' + A(st, 'q3') + ' cx="650" cy="130" r="28"/><circle class="node" cx="650" cy="130" r="22" style="fill:none"/><text class="lbl" x="650" y="135" text-anchor="middle">q3</text>' +
      '<text class="lbl peq muted" x="270" y="185" text-anchor="middle">empilha um a por a lido</text>' +
      '<text class="lbl peq muted" x="460" y="185" text-anchor="middle">desempilha um a por b lido</text>' +
      '</svg>';
  }
  /* ===================== RESUMOS — SEMANA 1 ===================== */
  P.resumos.push(
  { id: 'prog-r-s01-fundamentos', semana: 1, topico: 'Alfabetos, cadeias e linguagens', titulo: 'Alfabeto, cadeia, Σ* e linguagem: o vocabulário de tudo',
    fonte: 'slides',
    html: `
<p>Toda a teoria da disciplina gira em torno de uma pergunta simples: <b>"esta cadeia pertence a esta linguagem?"</b>.
Um autômato, um analisador léxico ou um parser são, no fundo, máquinas que respondem <i>aceita</i> ou <i>rejeita</i>.
Para fazer a pergunta com precisão, precisamos de um vocabulário mínimo.</p>

<div class="box-def" data-titulo="Definições">
<ul>
<li><b>Alfabeto</b> Σ: conjunto <b>finito</b> e não vazio de símbolos. Ex.: Σ = {0, 1}; Σ = {a, b, c}.</li>
<li><b>Cadeia</b> (palavra, string) sobre Σ: sequência <b>finita</b> de símbolos de Σ. Ex.: 1100 sobre {0,1}; <i>acaba</i> sobre {a,b,c}.</li>
<li><b>Comprimento</b> |w|: número de símbolos. |1100| = 4.</li>
<li><b>Cadeia vazia</b> ε: a cadeia de comprimento 0 (|ε| = 0). ε é um <i>conceito</i>, não um símbolo do alfabeto. Para toda w: wε = εw = w.</li>
<li><b>Concatenação</b>: αβ é α seguida de β. Se α = 1100 e β = aabb, αβ = 1100aabb.</li>
<li><b>Potência de cadeia</b>: α<sup>n</sup> = α concatenada n vezes; α<sup>0</sup> = ε. Se α = 1100, α<sup>3</sup> = 110011001100.</li>
<li><b>Potência de símbolo</b>: a<sup>3</sup>b<sup>2</sup> = aaabb (só abrevia repetições).</li>
</ul>
</div>

<h3>Potências do alfabeto, fecho de Kleene e fecho positivo</h3>
<p>Σ<sup>k</sup> é o conjunto de <b>todas</b> as cadeias de comprimento exatamente k. Com Σ = {0,1}:</p>
<div class="box-formula">Σ⁰ = {ε}
Σ¹ = {0, 1}
Σ² = {00, 01, 10, 11}
Σ³ = {000, 001, 010, 011, 100, 101, 110, 111}
|Σᵏ| = |Σ|ᵏ        (2³ = 8 cadeias de tamanho 3)
Σ* = Σ⁰ ∪ Σ¹ ∪ Σ² ∪ …   (fecho de Kleene: todas as cadeias, inclusive ε)
Σ⁺ = Σ¹ ∪ Σ² ∪ …        (fecho positivo: todas, exceto ε)  ⇒  Σ⁺ = Σ* − {ε}</div>

<h3>Linguagem</h3>
<div class="box-def">Uma <b>linguagem</b> L sobre Σ é qualquer subconjunto de Σ*: <b>L ⊆ Σ*</b>. Ou seja, um conjunto (finito ou infinito) de cadeias.</div>
<p>Exemplos dos slides, todos legítimos como linguagens:</p>
<div class="tabela-rolavel"><table>
<tr><th>Linguagem</th><th>O que contém</th><th>Observação</th></tr>
<tr><td>L1 = {00, 01, 10, 11}</td><td>4 cadeias</td><td>finita (logo, regular)</td></tr>
<tr><td>L2 = {w ∈ {0,1}* | nº de 0s = nº de 1s}</td><td>ε, 01, 10, 0011, 0101…</td><td>infinita; exige contar → não regular</td></tr>
<tr><td>L3 = {aⁿbⁿ | n ≥ 1}</td><td>ab, aabb, aaabbb…</td><td>clássica não regular</td></tr>
<tr><td>L4 = {w ∈ {0,1,2}* | o 5º símbolo é 2}</td><td>00002, 1210201…</td><td>regular (basta contar até 5)</td></tr>
<tr><td>L6 = {w | w é um programa Java sintaticamente correto}</td><td>programas</td><td>linguagens de programação também são linguagens formais!</td></tr>
<tr><td>L7 = {ε}</td><td>só a cadeia vazia</td><td>tem <b>1</b> elemento</td></tr>
<tr><td>L8 = { } = ∅</td><td>nada</td><td>tem <b>0</b> elementos</td></tr>
</table></div>

<div class="box-exemplo" data-titulo="Exemplo resolvido">
<p>Σ = {a, b}. Quantas cadeias têm comprimento até 3 (incluindo ε)?</p>
<ol class="passos">
<li>|Σ⁰| = 1 (só ε).</li>
<li>|Σ¹| = 2, |Σ²| = 4, |Σ³| = 8.</li>
<li>Total: 1 + 2 + 4 + 8 = <b>15</b>. Se a pergunta fosse sobre Σ⁺ (sem ε), seriam 14.</li>
</ol>
</div>

<div class="box-pegadinha">
<ul>
<li><b>{ε} ≠ ∅.</b> {ε} é uma linguagem com uma cadeia (a vazia); ∅ não tem cadeia nenhuma.</li>
<li><b>ε não pertence a Σ.</b> É a cadeia de tamanho zero, não um símbolo. Por isso Σ¹ = Σ e ε ∈ Σ⁰.</li>
<li><b>α³ ≠ a³b³.</b> Potência de cadeia repete a cadeia inteira: (ab)³ = ababab, não aaabbb.</li>
<li>Σ é finito, cada cadeia é finita, mas Σ* é <b>infinito</b> (enumerável). Uma linguagem pode ser infinita mesmo com todas as cadeias finitas.</li>
<li>L ⊆ Σ* sempre. Dizer "L ⊆ Σ*" não diz nada sobre a <i>dificuldade</i> de reconhecer L.</li>
</ul>
</div>

<div class="box-projeto">
<p>No TAPI, o "alfabeto" do analisador léxico são os caracteres do texto que a terapeuta digita; já o alfabeto do analisador sintático são os <b>tipos de token</b> (PASSO, ID, ESPERA, NUM…). A mesma teoria serve nos dois níveis: só muda o que se considera "símbolo".</p>
</div>`
  },

  { id: 'prog-r-s01-afd', semana: 1, topico: 'Autômatos finitos', titulo: 'AFD: a máquina de memória finita',
    fonte: 'slides',
    html: `
<p>Um <b>autômato finito determinístico</b> (AFD) é o modelo de computador mais simples que estudamos: ele lê a entrada
<b>uma vez, da esquerda para a direita</b>, um símbolo por vez, e a única "memória" que tem é o <b>estado</b> em que está.
Exemplos do dia a dia: porta automática, elevador, máquina de refrigerante. Em computação, é o motor por trás de
<b>expressões regulares</b> e dos <b>analisadores léxicos</b>.</p>

<h3>Intuição: a porta automática</h3>
<p>O controlador tem dois estados (Fechado, Aberto) e recebe quatro estímulos dos tapetes: Frente, Retaguarda, Ambos, Nenhum.
Para cada par (estado atual, estímulo) existe exatamente um próximo estado. Ex.: Fechado + Frente → Aberto; qualquer estado + Nenhum → Fechado;
Aberto + Frente → Aberto. Essa tabela é uma <b>função de transição</b> δ(estado, entrada) = novo estado.</p>

<div class="box-def" data-titulo="Definição formal (5-upla)">
<p>M = (Q, Σ, δ, q<sub>0</sub>, F), onde</p>
<ul>
<li>Q: conjunto finito de estados;</li>
<li>Σ: alfabeto (finito);</li>
<li>δ: <b>Q × Σ → Q</b> (função de transição: para cada estado e cada símbolo, <b>um único</b> próximo estado);</li>
<li>q<sub>0</sub> ∈ Q: estado inicial (exatamente um);</li>
<li>F ⊆ Q: estados finais (de aceitação), podem ser vários (ou nenhum).</li>
</ul>
<p>Estado que não é inicial nem final é chamado de <i>intermediário</i>.</p>
</div>

<h3>Quando a cadeia é aceita?</h3>
<p>A cadeia é escrita numa <b>fita</b>, uma célula por símbolo. O AFD começa em q<sub>0</sub>, lê cada célula e aplica δ.
A cadeia é <b>aceita</b> quando, <b>ao mesmo tempo</b>: (1) todos os símbolos foram lidos e (2) a máquina parou num estado de F.
Caso contrário, é rejeitada.</p>

<h3>Exemplo dos slides: L = {aⁿbᵐ | n ≥ 1 e m ≥ 1}</h3>
<figure class="diagrama">${afdSVG('')}
<figcaption>AFD para "um ou mais a, seguidos de um ou mais b". q3 é o estado de erro (armadilha).</figcaption></figure>
<div class="tabela-rolavel"><table>
<tr><th>δ</th><th>a</th><th>b</th></tr>
<tr><td>→ q0</td><td>q1</td><td>q3</td></tr>
<tr><td>q1</td><td>q1</td><td>q2</td></tr>
<tr><td>* q2</td><td>q3</td><td>q2</td></tr>
<tr><td>q3 (erro)</td><td>q3</td><td>q3</td></tr>
</table></div>
<div class="box-exemplo" data-titulo="Rodando à mão">
<ol class="passos">
<li><b>aabb</b>: q0 –a→ q1 –a→ q1 –b→ q2 –b→ q2. Leu tudo e parou em q2 ∈ F → <b>aceita</b>.</li>
<li><b>aba</b>: q0 –a→ q1 –b→ q2 –a→ q3. Parou no estado de erro → <b>rejeita</b>. Depois de cair em q3, nada tira a máquina de lá.</li>
<li><b>aa</b>: q0 –a→ q1 –a→ q1. Leu tudo, mas q1 ∉ F → <b>rejeita</b> (sem passar pelo estado de erro!).</li>
<li><b>ε</b>: não lê nada, fica em q0 ∉ F → rejeita. Regra geral: ε ∈ L(M) se e só se q<sub>0</sub> ∈ F.</li>
</ol>
</div>

<h3>Estado de erro (trap state)</h3>
<p>Como δ é uma <b>função total</b> Q × Σ → Q, todo estado precisa de uma saída para <b>cada</b> símbolo. Quando a entrada já "estragou"
(ex.: um <i>a</i> depois dos <i>b</i>), mandamos para um estado não final que só tem laços para ele mesmo: o <b>estado de erro</b>.
Em muitos diagramas ele é omitido para não poluir o desenho: transição faltando = vai para o erro.</p>

<h3>Simulação em Python (slides)</h3>
<pre><code>def afd(delta, q0, F, cadeia):
    estado = q0                       # comece pelo estado inicial
    for pos in range(len(cadeia)):    # percorre cada caractere da cadeia
        c = cadeia[pos]
        estado = delta[estado][c]     # aplica a função de transição
    return estado in F                # aceitou se terminou num estado final

delta = {'q0': {'a': 'q1', 'b': 'q3'},
         'q1': {'a': 'q1', 'b': 'q2'},
         'q2': {'a': 'q3', 'b': 'q2'},
         'q3': {'a': 'q3', 'b': 'q3'}}
print(afd(delta, 'q0', ['q2'], 'aaabbbb'))   # True</code></pre>
<p>Repare: o laço roda exatamente |w| vezes, sem voltar atrás nem guardar nada além de <code>estado</code>. Isso é "memória finita" na prática.
Um símbolo fora de Σ (ex.: <code>'c'</code>) causaria <code>KeyError</code>: o dicionário só define δ para a e b.</p>

<h3>Linguagens regulares</h3>
<div class="box-def">Uma linguagem é <b>regular</b> se existe algum AFD que a reconhece. Se M reconhece L, escrevemos L(M) = L.</div>
<ul>
<li><b>Toda linguagem finita é regular</b>: basta um caminho de estados para cada cadeia (ex.: L = {aa, ab, ba, bb}).</li>
<li>Linguagens infinitas podem ou não ser regulares. a⁺b⁺ é; aⁿbⁿ não é.</li>
<li><b>Não regulares</b> (slides): {aⁿbⁿ | n ≥ 1} (precisaria contar n sem limite), {aᵖ | p primo} (sem padrão periódico), {ww | w ∈ {a,b}*} (precisaria lembrar a primeira metade inteira).</li>
</ul>
<div class="box-dica">Teste rápido de "é regular?": imagine-se lendo a cadeia uma vez, só com um caderno de tamanho <b>fixo</b> (que não cresce com a entrada). Se você consegue decidir, é regular. "O 5º símbolo é 2" → precisa lembrar até 5: ok. "Mesmo número de a e b" → o número pode crescer sem limite: não regular.</div>

<div class="box-pegadinha">
<ul>
<li>"Rejeitar" não é só "cair no estado de erro": terminar a leitura num estado não final também rejeita (caso <i>aa</i> acima).</li>
<li>Um AFD tem <b>exatamente um</b> estado inicial, mas pode ter <b>zero, um ou vários</b> finais. F = ∅ ⇒ L(M) = ∅.</li>
<li>L ⊆ (linguagem regular) <b>não</b> implica L regular: aⁿbⁿ ⊆ a*b* e aⁿbⁿ não é regular.</li>
<li>Determinístico = para cada (estado, símbolo) há <b>uma única</b> saída. Duas setas com o mesmo símbolo saindo do mesmo estado já é AFN.</li>
</ul>
</div>

<div class="box-projeto">
<p>O módulo de controle do TAPI pode ser pensado como uma máquina de estados: AGUARDANDO_BOTÃO → (60 s sem botão) ALERTA_FORTE → (120 s) AVISA_CUIDADOR,
e "botão pressionado" leva ao próximo passo da rotina. É um sistema de estados finitos: a quantidade de coisas que ele precisa lembrar é limitada.</p>
</div>`
  },

  { id: 'prog-r-s01-afn', semana: 1, topico: 'Autômatos finitos', titulo: 'AFN: não determinismo, transições ε e equivalência com AFD',
    fonte: 'misto',
    html: `
<p>O <b>autômato finito não determinístico</b> (AFN) relaxa duas regras do AFD: de um estado, com o mesmo símbolo, ele pode ir para
<b>vários</b> estados (ou para <b>nenhum</b>), e pode mudar de estado <b>sem ler nada</b> (transição ε). Parece mais poderoso, mas não é:
reconhece exatamente as mesmas linguagens (as regulares). A vantagem é ser <b>mais fácil de projetar</b>.</p>

<div class="box-def" data-titulo="Conjunto das partes">
<p>𝓟(A) é o conjunto de <b>todos os subconjuntos</b> de A. Para A = {1,2,3}:
𝓟(A) = {∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}. Os elementos de 𝓟(A) são <b>conjuntos</b>, e |𝓟(A)| = 2<sup>|A|</sup> (aqui, 2³ = 8).</p>
</div>

<div class="box-def" data-titulo="Definição formal do AFN (5-upla)">
<p>M = (Q, Σ, δ, q<sub>0</sub>, F), igual ao AFD exceto por</p>
<div class="box-formula">δ : Q × Σε → 𝓟(Q)      onde Σε = Σ ∪ {ε}</div>
<ul>
<li>A saída de δ é um <b>conjunto</b> de estados: pode ser ∅ (o ramo "morre"), um estado, ou vários.</li>
<li>Σε permite transições que <b>não consomem</b> símbolo da fita (transições vazias).</li>
</ul>
<p>Compare com o AFD: δ : Q × Σ → Q (um único estado, sempre, e só com símbolos de Σ).</p>
</div>

<h3>Exemplo 1 (slides): L = {aⁿbᵐ | n ≥ 1, m ≥ 1} como AFN</h3>
<div class="tabela-rolavel"><table>
<tr><th>δ</th><th>a</th><th>b</th><th>ε</th></tr>
<tr><td>→ q0</td><td>{q1}</td><td>∅</td><td>∅</td></tr>
<tr><td>q1</td><td>{q1}</td><td>{q2}</td><td>∅</td></tr>
<tr><td>* q2</td><td>∅</td><td>{q2}</td><td>∅</td></tr>
</table></div>
<p>Não precisa do estado de erro: as entradas ∅ fazem o ramo morrer. O AFD da mesma linguagem precisa de q3 (armadilha) porque δ tem de ser total.</p>

<h3>Exemplo 2 (slides): L = {w ∈ {0,1}* | w contém 11 ou 101 como subcadeia}</h3>
<figure class="diagrama"><svg viewBox="0 0 720 190" role="img" aria-label="AFN para cadeias que contêm 11 ou 101">
<path class="edge" d="M20,110 L52,110" marker-end="url(#seta)"/>
<circle class="node" cx="80" cy="110" r="28"/><text class="lbl" x="80" y="115" text-anchor="middle">q1</text>
<circle class="node" cx="270" cy="110" r="28"/><text class="lbl" x="270" y="115" text-anchor="middle">q2</text>
<circle class="node" cx="460" cy="110" r="28"/><text class="lbl" x="460" y="115" text-anchor="middle">q3</text>
<circle class="node" cx="650" cy="110" r="28"/><circle class="node" cx="650" cy="110" r="22"/><text class="lbl" x="650" y="115" text-anchor="middle">q4</text>
<path class="edge" d="M70,84 C50,30 110,30 90,84" marker-end="url(#seta)"/><text class="lbl mono" x="80" y="38" text-anchor="middle">0, 1</text>
<path class="edge" d="M108,110 L242,110" marker-end="url(#seta)"/><text class="lbl mono" x="175" y="100" text-anchor="middle">1</text>
<path class="edge" d="M298,110 L432,110" marker-end="url(#seta)"/><text class="lbl mono" x="365" y="100" text-anchor="middle">0, ε</text>
<path class="edge" d="M488,110 L622,110" marker-end="url(#seta)"/><text class="lbl mono" x="555" y="100" text-anchor="middle">1</text>
<path class="edge" d="M640,84 C620,30 680,30 660,84" marker-end="url(#seta)"/><text class="lbl mono" x="650" y="38" text-anchor="middle">0, 1</text>
<text class="lbl peq muted" x="360" y="175" text-anchor="middle">q1 "chuta" quando começa o padrão; q2→q3 por ε cobre o caso 11, por 0 cobre o caso 101</text>
</svg><figcaption>AFN dos slides. Em q1, ao ler 1, a máquina se divide: fica em q1 <b>e</b> vai para q2.</figcaption></figure>
<div class="tabela-rolavel"><table>
<tr><th>δ</th><th>0</th><th>1</th><th>ε</th></tr>
<tr><td>→ q1</td><td>{q1}</td><td>{q1, q2}</td><td>∅</td></tr>
<tr><td>q2</td><td>{q3}</td><td>∅</td><td>{q3}</td></tr>
<tr><td>q3</td><td>∅</td><td>{q4}</td><td>∅</td></tr>
<tr><td>* q4</td><td>{q4}</td><td>{q4}</td><td>∅</td></tr>
</table></div>

<h3>Como o AFN "computa": árvore de possibilidades</h3>
<p>Cada ponto em que há mais de uma escolha <b>ramifica</b> a computação. A raiz é o início; cada ramo é uma cópia da máquina.
A cadeia é <b>aceita se pelo menos um ramo</b> termina a leitura num estado final. Ramos que caem em ∅ simplesmente morrem.</p>
<p>Uma forma prática de simular é acompanhar o <b>conjunto de estados ativos</b> (todos os ramos de uma vez), lembrando de seguir as setas ε sem ler nada:</p>
<div class="box-exemplo" data-titulo="Simulação de 010110 (conferida em código)">
<div class="tabela-rolavel"><table>
<tr><th>Leu</th><th>Estados ativos depois de ler (já com ε)</th></tr>
<tr><td>(início)</td><td>{q1}</td></tr>
<tr><td>0</td><td>{q1}</td></tr>
<tr><td>1</td><td>{q1, q2, q3}  ← q2 –ε→ q3</td></tr>
<tr><td>0</td><td>{q1, q3}  ← q2 –0→ q3; o q3 antigo morre com 0</td></tr>
<tr><td>1</td><td>{q1, q2, q3, q4}  ← q3 –1→ q4: achou "101"</td></tr>
<tr><td>1</td><td>{q1, q2, q3, q4}</td></tr>
<tr><td>0</td><td>{q1, q3, q4}</td></tr>
</table></div>
<p>Terminou com q4 no conjunto ⇒ <b>aceita</b>.</p>
</div>
<p>Os slides citam três ideias para simular um AFN num computador: <b>paralelismo</b> (uma thread por cópia, mas sincronizar é complexo),
<b>busca em largura</b> na árvore (é o que a tabela acima faz, nível a nível) e <b>busca em profundidade com backtracking</b> (testa um ramo até o fim, volta e tenta outro).</p>

<h3>Equivalência AFN = AFD</h3>
<ul>
<li>Todo AFD já é um AFN (cada δ devolve um conjunto unitário).</li>
<li>Para todo AFN existe um AFD equivalente. Logo os dois modelos têm o <b>mesmo poder computacional</b>: só reconhecem linguagens regulares.</li>
</ul>
<div class="box-fonte">O trecho abaixo (construção dos subconjuntos) é autoestudo: os slides afirmam a equivalência, mas não mostram a construção.</div>
<p><b>Construção dos subconjuntos:</b> cada estado do AFD é um <i>conjunto</i> de estados do AFN (exatamente os conjuntos da tabela de simulação acima).
O estado inicial é o fecho-ε de {q<sub>0</sub>}; um estado-conjunto é final se contém algum estado de F. Como os estados do AFD são elementos de 𝓟(Q),
o AFD pode ter até <b>2<sup>|Q|</sup></b> estados — por isso a equivalência é de <i>poder</i>, não de <i>tamanho</i>.</p>

<div class="box-pegadinha">
<ul>
<li>"O AFN reconhece mais linguagens porque pode chutar": <b>falso</b>. Mesma classe (regulares); muda só a facilidade de projeto e o número de estados.</li>
<li>No AFN, δ devolve um <b>conjunto</b>; ∅ é uma resposta válida (o ramo morre), não um erro do autômato.</li>
<li>Aceitação no AFN é existencial: basta <b>um</b> ramo aceitar. Não é "a maioria" nem "todos".</li>
<li>Transição ε não consome símbolo: ao simular, aplique o fecho-ε depois de cada leitura (e no início).</li>
</ul>
</div>`
  },

  { id: 'prog-r-s01-ap', semana: 1, topico: 'Autômato de pilha', titulo: 'Autômato de pilha: um AFN com memória',
    fonte: 'slides',
    html: `
<p>Para reconhecer aⁿbⁿ precisamos <b>contar</b> quantos a apareceram, e um número finito de estados não consegue contar até qualquer n.
O <b>autômato de pilha</b> (AP) resolve isso acrescentando ao AFN uma <b>pilha</b> (política LIFO) de tamanho ilimitado. Só o <b>topo</b> é acessível:
não há acesso aleatório à memória. Essa limitação é o que define até onde o AP chega.</p>

<div class="box-def" data-titulo="Definição formal (6-upla)">
<p>M = (Q, Σ, Γ, δ, q<sub>0</sub>, F), onde Γ é o <b>alfabeto da pilha</b> e</p>
<div class="box-formula">δ : Q × Σε × Γε → 𝓟(Q × Γε)      Σε = Σ ∪ {ε},  Γε = Γ ∪ {ε}</div>
<ul>
<li>Σε: a transição pode <b>não ler</b> nada da fita;</li>
<li>Γε (na entrada): pode <b>não desempilhar</b> nada;</li>
<li>Γε (na saída): pode <b>não empilhar</b> nada;</li>
<li>𝓟(…): é não determinístico (vários destinos possíveis).</li>
</ul>
</div>

<h3>Notação das transições: "a, b → c"</h3>
<p>Três valores, nesta ordem: <b>símbolo lido da fita</b>, <b>símbolo desempilhado do topo</b>, <b>símbolo empilhado</b>.
Para a transição acontecer, as duas condições valem ao mesmo tempo: o próximo símbolo da fita é <i>a</i> <b>e</b> o topo é <i>b</i> (que é retirado).</p>
<div class="tabela-rolavel"><table>
<tr><th>Transição</th><th>Significado</th></tr>
<tr><td class="mono">a, b → c</td><td>lê a, desempilha b, empilha c</td></tr>
<tr><td class="mono">a, ε → c</td><td>lê a, não desempilha, empilha c (push)</td></tr>
<tr><td class="mono">ε, ε → c</td><td>não lê, não desempilha, empilha c</td></tr>
<tr><td class="mono">a, b → ε</td><td>lê a e desempilha b (pop)</td></tr>
<tr><td class="mono">ε, b → ε</td><td>não lê, só desempilha b</td></tr>
<tr><td class="mono">a, ε → ε</td><td>só lê a: idêntica a uma transição de AFN</td></tr>
<tr><td class="mono">ε, ε → ε</td><td>não faz nada com fita nem pilha: como uma transição ε de AFN</td></tr>
</table></div>

<h3>AP para {aⁿbⁿ | n ≥ 1}</h3>
<figure class="diagrama">${apSVG('')}
<figcaption>O $ marca o fundo da pilha: quando ele volta ao topo, sabemos que a pilha está "vazia". (O JFLAP tem o marcador Z, mas seguimos a literatura.)</figcaption></figure>
<div class="box-exemplo" data-titulo="Rodando aabb">
<div class="tabela-rolavel"><table>
<tr><th>Passo</th><th>Estado</th><th>Resta na fita</th><th>Pilha (topo à direita)</th><th>Transição usada</th></tr>
<tr><td>0</td><td>q0</td><td>aabb</td><td>(vazia)</td><td>—</td></tr>
<tr><td>1</td><td>q1</td><td>aabb</td><td>$</td><td>ε, ε → $</td></tr>
<tr><td>2</td><td>q1</td><td>abb</td><td>$ a</td><td>a, ε → a</td></tr>
<tr><td>3</td><td>q1</td><td>bb</td><td>$ a a</td><td>a, ε → a</td></tr>
<tr><td>4</td><td>q2</td><td>b</td><td>$ a</td><td>b, a → ε</td></tr>
<tr><td>5</td><td>q2</td><td>(nada)</td><td>$</td><td>b, a → ε</td></tr>
<tr><td>6</td><td>q3</td><td>(nada)</td><td>(vazia)</td><td>ε, $ → ε — fita lida e estado final: <b>aceita</b></td></tr>
</table></div>
<p><b>aab</b>: depois do único b, a pilha fica "$ a"; a fita acabou, o topo é a (não $) e não há transição — para em q2, não final ⇒ rejeita.
<b>abb</b>: depois de "ab" o topo é $; o segundo b precisaria desempilhar a, que não existe. O ramo que usa ε,$→ε chega a q3 com um b ainda não lido ⇒ rejeita.</p>
</div>

<h3>Outras LLCs dos slides (como pensar)</h3>
<ul>
<li><b>{0ⁿ1²ⁿ | n ≥ 1}</b> (011, 001111…): para cada 0, empilhe <b>dois</b> X (um estado intermediário com ε,ε→X), e para cada 1 desempilhe um X. Ou: empilhe um X por 0 e desempilhe um X a cada <b>dois</b> 1s.</li>
<li><b>{wwᴿ | w ∈ {a,b}*}</b> (aa, abba, baab…): empilhe os símbolos da primeira metade; num ponto qualquer, <b>chute</b> (ε,ε→ε) que chegou ao meio; daí em diante, cada símbolo lido deve ser igual ao topo. O não determinismo "adivinha" o meio.</li>
<li><b>{aⁱbʲcᵏ | i = j ou i = k}</b>: no início, o AP escolhe de forma não determinística um de dois ramos: um compara a com b (ignora os c), o outro compara a com c (ignora os b).</li>
</ul>
<p>Curiosidade dos slides: existem APs <b>determinísticos</b>, mas eles não reconhecem todas as LLCs (wwᴿ, por exemplo, precisa do chute). Por isso a definição padrão é a não determinística.</p>

<h3>O que o AP não consegue</h3>
<ul>
<li><b>{aⁿbⁿcⁿ}</b>: depois de usar a pilha para casar a com b, a informação sobre n foi consumida; não há como comparar com os c.</li>
<li><b>{ww}</b>: os símbolos empilhados saem em <b>ordem inversa</b>; para comparar a segunda metade na mesma ordem seria preciso uma segunda pilha. (Os slides comentam que isso lembra o problema de saber se uma variável foi declarada antes de ser usada — tarefa da análise semântica.)</li>
<li><b>{aⁿbᵐcᵏ | k = n·m}</b>: exigiria, para cada a, percorrer todos os b marcando c; o acesso só ao topo impede.</li>
</ul>

<div class="box-pegadinha">
<ul>
<li>Na lista de exercícios dos slides aparece L4 = {aⁿbⁿcⁿ} junto com as LLCs; é uma provocação: ela <b>não</b> é livre de contexto (os próprios slides mostram isso no final).</li>
<li>A ordem na notação é sempre <b>lê, desempilha → empilha</b>. "a, ε → a" é push; "b, a → ε" é pop.</li>
<li>Esvaziar a pilha não basta: também é preciso ter lido a fita inteira e (nesta definição) parar num estado final.</li>
<li>AP = AFN + pilha. Um AFN com <b>duas</b> pilhas já é tão poderoso quanto uma máquina de Turing (autoestudo).</li>
</ul>
</div>`
  }
  );
  P.resumos.push(
  { id: 'prog-r-s01-chomsky', semana: 1, topico: 'Hierarquia de Chomsky', titulo: 'Hierarquia de Chomsky: classificar linguagens sem errar',
    fonte: 'misto',
    html: `
<p>Em 1959, o linguista Noam Chomsky organizou as linguagens em níveis encaixados: cada nível contém o anterior, e cada nível tem
um tipo de <b>gramática</b> que a gera e um tipo de <b>máquina</b> que a reconhece. Para a disciplina, o mais importante é a ligação
com o compilador: <b>regular → análise léxica</b>, <b>livre de contexto → análise sintática</b>, <b>sensível ao contexto → análise semântica</b>.</p>

<figure class="diagrama"><svg viewBox="0 0 720 330" role="img" aria-label="Conjuntos encaixados da hierarquia de Chomsky">
<rect class="box" x="10" y="10" width="700" height="310" rx="18"/>
<text class="lbl" x="30" y="38">Tipo 0 — recursivamente enumeráveis (máquina de Turing)</text>
<rect class="box roxo" x="40" y="55" width="640" height="250" rx="16"/>
<text class="lbl" x="60" y="82">Tipo 1 — sensíveis ao contexto (MT com fita limitada) · base da análise semântica</text>
<text class="lbl peq mono muted" x="60" y="102">aⁿbⁿcⁿ · ww · aⁿbᵐcⁿᵐ · aⁿb^(n²)</text>
<rect class="box warn" x="70" y="115" width="580" height="175" rx="14"/>
<text class="lbl" x="90" y="142">Tipo 2 — livres de contexto, LLC (autômato de pilha, GLC) · análise sintática</text>
<text class="lbl peq mono muted" x="90" y="162">aⁿbⁿ · wwᴿ · aⁿbᵐcⁿ⁺ᵐ · aⁱbʲcᵏ (i=j ou i=k) · parênteses balanceados</text>
<rect class="box ok" x="100" y="178" width="520" height="98" rx="12"/>
<text class="lbl" x="120" y="205">Tipo 3 — regulares (AFD/AFN, expressão regular) · análise léxica</text>
<text class="lbl peq mono muted" x="120" y="228">toda linguagem finita · aⁿbᵐ (n,m ≥ 1) · termina em 0</text>
<text class="lbl peq mono muted" x="120" y="250">0ᵏ com k múltiplo de 2 ou 3 · identificadores, números</text>
</svg><figcaption>Cada conjunto contém os de dentro: toda linguagem regular é livre de contexto, toda LLC é sensível ao contexto…</figcaption></figure>

<div class="tabela-rolavel"><table>
<tr><th>Nível</th><th>Reconhecedor</th><th>Gerador</th><th>Exemplos dos slides</th><th>No compilador</th></tr>
<tr><td>Regular (tipo 3)</td><td>AFD / AFN</td><td>gramática regular, expressão regular</td><td>linguagens finitas; aⁿbᵐ (n,m ≥ 1); w termina em 0; 0ᵏ, k múltiplo de 2 ou 3</td><td>léxico</td></tr>
<tr><td>Livre de contexto (tipo 2)</td><td>autômato de pilha (não determinístico)</td><td>GLC: A → β</td><td>aⁿbⁿ; wwᴿ; aⁿbᵐcᵏ com k = n+m; aⁿbᵐcᵏ com n=m ou n=k</td><td>sintático</td></tr>
<tr><td>Sensível ao contexto (tipo 1)</td><td>máquina de Turing com fita linearmente limitada</td><td>gramática sensível ao contexto</td><td>aⁿbⁿcⁿ; ww; aⁿbᵐcᵏ com k = n·m; aⁿbᵐ com m = n²</td><td>semântico</td></tr>
<tr><td>Recursivamente enumerável (tipo 0)</td><td>máquina de Turing</td><td>gramática irrestrita</td><td>—</td><td>—</td></tr>
</table></div>

<h3>Como classificar uma linguagem (roteiro de prova)</h3>
<ol class="passos">
<li><b>É finita?</b> Então é regular. Ponto.</li>
<li><b>Dá para decidir lendo uma vez com memória fixa?</b> (padrões locais, contagem módulo k, "contém subcadeia", "começa/termina com") → regular.</li>
<li><b>Precisa comparar duas quantidades, uma "aninhada" na outra?</b> (aⁿbⁿ, parênteses, palíndromo wwᴿ, aⁿbᵐcⁿ⁺ᵐ) → uma pilha resolve: LLC, não regular.
O teste: a comparação casa o último que entrou com o primeiro que sai (LIFO).</li>
<li><b>Precisa de duas comparações que se cruzam ou de copiar na mesma ordem?</b> (aⁿbⁿcⁿ, ww, aⁿbᵐcⁿᵐ) → uma pilha não basta: sensível ao contexto.</li>
</ol>

<div class="box-exemplo" data-titulo="Exemplos comentados">
<ul>
<li><b>aⁿbᵐcⁿ⁺ᵐ</b>: empilha um X por a e por b; desempilha um X por c. Uma pilha basta → <b>LLC</b>.</li>
<li><b>aⁱbʲcᵏ, i = j ou i = k</b>: o AP chuta qual comparação fazer → <b>LLC</b> (mas não determinística).</li>
<li><b>aⁿbⁿcⁿ</b>: casar a com b consome a pilha; sobra nada para casar com c → <b>não é LLC</b>.</li>
<li><b>aⁿbᵐ com n, m ≥ 1 independentes</b>: não há comparação entre n e m → <b>regular</b> (a⁺b⁺). Cuidado para não confundir com aⁿbⁿ!</li>
<li><b>wwᴿ</b> × <b>ww</b>: o reverso sai naturalmente da pilha (LLC); a cópia na mesma ordem não (não LLC).</li>
</ul>
</div>

<div class="box-fonte">Os níveis 0 e 1 (máquina de Turing, linguagens sensíveis ao contexto) são só citados nos slides ("estudaremos em breve"). O parágrafo abaixo é autoestudo.</div>
<p><b>Máquina de Turing (MT):</b> é um autômato com uma fita infinita onde ela pode <b>ler e escrever</b> e mover a cabeça para a esquerda ou para a direita.
Com isso ela consegue, por exemplo, reconhecer aⁿbⁿcⁿ "marcando" um a, um b e um c a cada volta, e voltando ao início — exatamente a operação que os slides dizem
ser impossível para o AP. A MT é o modelo do que é "computável"; um computador real é, em termos de poder, uma MT (com memória finita na prática).
As linguagens sensíveis ao contexto são as reconhecidas por uma MT cuja fita é limitada a um tamanho proporcional à entrada.</p>

<div class="box-pegadinha">
<ul>
<li>A hierarquia é de <b>inclusão</b>: dizer que aⁿbᵐ é "livre de contexto" não está errado (ela é regular, logo também LLC). A pergunta de prova costuma ser "qual a <b>menor</b> classe".</li>
<li>Um subconjunto de uma linguagem regular pode ser não regular (aⁿbⁿ ⊆ a*b*). Um superconjunto também (Σ* é regular e contém tudo).</li>
<li>"AP determinístico" reconhece só uma parte das LLCs (wwᴿ precisa de não determinismo). Já para autômatos finitos, AFN e AFD são equivalentes.</li>
<li>Semântica é "sensível ao contexto" porque depende de informação de <i>outro lugar</i> do programa (ex.: a declaração da variável) — e uma GLC não captura isso.</li>
</ul>
</div>

<div class="box-projeto">
<p>Na DSL do TAPI: "um identificador é uma sequência de letras" é regular (léxico); "todo <code>rotina … {</code> fecha com <code>}</code>" é livre de contexto (sintático);
"o passo <code>meia</code> referencia um dispositivo cadastrado" ou "não repetir o mesmo nome de rotina" é sensível ao contexto (semântico).</p>
</div>`
  },

  { id: 'prog-r-s01-bombeamento', semana: 1, topico: 'Lema do bombeamento', titulo: 'Lema do bombeamento: provando que algo NÃO é regular (ou LLC)',
    fonte: 'autoestudo',
    html: `
<div class="box-fonte">Este resumo é <b>autoestudo</b>: os slides dizem que aⁿbⁿ, aᵖ (p primo) e ww não são regulares com argumentos de intuição ("precisaria de memória ilimitada"). A ferramenta formal para provar isso é o lema do bombeamento, apresentado aqui no nível de um curso introdutório.</div>

<h3>A intuição (casa dos pombos)</h3>
<p>Um AFD com <b>p</b> estados, ao ler uma cadeia com <b>p ou mais</b> símbolos, passa por p + 1 estados (contando o inicial). Pelo princípio da casa dos pombos,
<b>algum estado se repete</b>. O trecho lido entre as duas visitas forma um <b>laço</b>. Se a cadeia foi aceita, dar esse laço 0, 2, 3… vezes também leva ao
mesmo estado final — logo essas cadeias "bombeadas" também estão na linguagem.</p>

<div class="box-def" data-titulo="Lema do bombeamento para linguagens regulares">
<p>Se L é regular, então existe um inteiro p ≥ 1 (o comprimento de bombeamento) tal que <b>toda</b> cadeia s ∈ L com |s| ≥ p pode ser dividida em s = xyz satisfazendo:</p>
<div class="box-formula">1) |y| ≥ 1          (o laço lê pelo menos um símbolo)
2) |xy| ≤ p         (o laço acontece dentro dos p primeiros símbolos)
3) xyⁱz ∈ L para todo i ≥ 0</div>
</div>

<h3>Como usar: um jogo contra um adversário</h3>
<p>O lema dá uma condição <b>necessária</b> para ser regular. Para provar que L <b>não</b> é regular, mostramos que ela falha:</p>
<ol class="passos">
<li>Suponha, por absurdo, que L é regular. O <b>adversário</b> escolhe p (você não sabe o valor: trabalhe com p genérico).</li>
<li><b>Você</b> escolhe uma cadeia s ∈ L com |s| ≥ p (escolha esperta!).</li>
<li>O <b>adversário</b> escolhe a divisão xyz respeitando |y| ≥ 1 e |xy| ≤ p. Você precisa vencer <b>para todas</b> as divisões possíveis.</li>
<li><b>Você</b> escolhe um i tal que xyⁱz ∉ L. Contradição ⇒ L não é regular.</li>
</ol>

<div class="box-exemplo" data-titulo="L = {aⁿbⁿ | n ≥ 0} não é regular">
<ol class="passos">
<li>Suponha L regular com comprimento de bombeamento p.</li>
<li>Escolha s = aᵖbᵖ ∈ L, |s| = 2p ≥ p.</li>
<li>Como |xy| ≤ p e os p primeiros símbolos são todos a, <b>y = aᵏ</b> com k ≥ 1 (qualquer que seja a divisão).</li>
<li>Bombeie com i = 2: xy²z = aᵖ⁺ᵏbᵖ. Tem mais a do que b ⇒ ∉ L.</li>
<li>Contradição: L não é regular. ∎</li>
</ol>
<p>Note o papel de |xy| ≤ p: foi ele que garantiu que y cai só nos a. Por isso escolhemos s começando com aᵖ.</p>
</div>

<div class="box-exemplo" data-titulo="L = {ww | w ∈ {a,b}*} não é regular">
<p>Escolha s = aᵖb aᵖb (é ww com w = aᵖb). Pela condição 2, y = aᵏ (k ≥ 1) dentro do primeiro bloco de a. Com i = 2, obtemos aᵖ⁺ᵏb aᵖb, que não pode
ser escrita como ww (as metades não batem). Escolher s = aᵖaᵖ seria um erro: aᵖaᵖ = a²ᵖ pode ser bombeada para a²ᵖ⁺² e continuar sendo ww.</p>
</div>

<h3>Versão para linguagens livres de contexto</h3>
<div class="box-def">
<p>Se L é LLC, existe p tal que toda s ∈ L com |s| ≥ p pode ser escrita como s = uvxyz com:</p>
<div class="box-formula">1) |vy| ≥ 1        2) |vxy| ≤ p        3) uvⁱxyⁱz ∈ L para todo i ≥ 0</div>
<p>Intuição: numa árvore sintática alta o suficiente, alguma variável se repete num caminho da raiz às folhas; a subárvore entre as repetições pode ser "copiada" (bombeando v e y juntos).</p>
</div>
<div class="box-exemplo" data-titulo="aⁿbⁿcⁿ não é LLC (esboço)">
<p>Escolha s = aᵖbᵖcᵖ. Como |vxy| ≤ p, a janela vxy não consegue conter a <b>e</b> c ao mesmo tempo (entre eles há p b). Logo, bombear (i = 2) aumenta no máximo
dois dos três tipos de símbolo, e as contagens deixam de ser iguais (ou a ordem a…b…c se quebra, se v ou y misturar símbolos). Contradição.</p>
</div>

<div class="box-pegadinha">
<ul>
<li><b>O lema não prova que uma linguagem é regular.</b> Satisfazer as condições é necessário, não suficiente. "Consegui bombear uma cadeia, logo é regular" é raciocínio inválido.</li>
<li>Você <b>não</b> escolhe a divisão xyz nem o valor de p: precisa argumentar para <b>toda</b> divisão válida e p genérico.</li>
<li>i = 0 também vale (apaga o y) e às vezes é o caminho mais fácil.</li>
<li>Toda linguagem finita satisfaz o lema de forma trivial (basta p maior que a maior cadeia: não há s com |s| ≥ p).</li>
<li>"L é infinita, logo não é regular": falso. a*b* é infinita e regular.</li>
</ul>
</div>`
  }
  );
  /* ===================== RESUMOS — SEMANA 3 ===================== */
  P.resumos.push(
  { id: 'prog-r-s03-lexica', semana: 3, topico: 'Análise léxica', titulo: 'Etapas do compilador e análise léxica: lexema, token e tipo',
    fonte: 'slides',
    html: `
<p>Um compilador é uma linha de montagem: cada etapa recebe a saída da anterior e entrega uma estrutura mais rica. A disciplina implementa
o <b>frontend</b> (independente da máquina de destino) e um gerador de código simples (no projeto, gerando JavaScript/Python).
O <b>backend</b> (otimização e código de máquina) depende da máquina de destino.</p>

<figure class="diagrama"><svg viewBox="0 0 740 170" role="img" aria-label="Etapas do compilador">
<rect class="box" x="5" y="55" width="105" height="50" rx="8"/><text class="lbl peq" x="57" y="78" text-anchor="middle">código-fonte</text><text class="lbl peq muted" x="57" y="95" text-anchor="middle">(texto)</text>
<path class="edge" d="M110,80 L140,80" marker-end="url(#seta)"/>
<rect class="box ok" x="142" y="55" width="120" height="50" rx="8"/><text class="lbl peq" x="202" y="78" text-anchor="middle">Léxico</text><text class="lbl peq muted" x="202" y="95" text-anchor="middle">regular</text>
<path class="edge" d="M262,80 L292,80" marker-end="url(#seta)"/><text class="lbl peq mono" x="277" y="48" text-anchor="middle">tokens</text>
<rect class="box warn" x="294" y="55" width="120" height="50" rx="8"/><text class="lbl peq" x="354" y="78" text-anchor="middle">Sintático</text><text class="lbl peq muted" x="354" y="95" text-anchor="middle">livre de contexto</text>
<path class="edge" d="M414,80 L444,80" marker-end="url(#seta)"/><text class="lbl peq mono" x="429" y="48" text-anchor="middle">árvore</text>
<rect class="box roxo" x="446" y="55" width="130" height="50" rx="8"/><text class="lbl peq" x="511" y="78" text-anchor="middle">Semântico</text><text class="lbl peq muted" x="511" y="95" text-anchor="middle">sensível ao contexto</text>
<path class="edge" d="M576,80 L606,80" marker-end="url(#seta)"/>
<rect class="box hl" x="608" y="55" width="125" height="50" rx="8"/><text class="lbl peq" x="670" y="78" text-anchor="middle">Geração</text><text class="lbl peq muted" x="670" y="95" text-anchor="middle">JS / Python / 3 end.</text>
<text class="lbl peq muted" x="370" y="140" text-anchor="middle">frontend: não depende da máquina de destino · backend (otimização, código de máquina): depende</text>
</svg><figcaption>Cada etapa trata o programa como uma classe diferente da hierarquia de Chomsky.</figcaption></figure>

<div class="tabela-rolavel"><table>
<tr><th>Etapa</th><th>Entrada → saída</th><th>Trata o código como…</th><th>Como funciona</th></tr>
<tr><td>Léxica</td><td>texto → lista de objetos Token</td><td>linguagem regular</td><td>"um grande autômato finito formado por autômatos menores": percorre a string e classifica lexemas</td></tr>
<tr><td>Sintática</td><td>tokens → árvore sintática</td><td>LLC (a ordem dos tokens importa)</td><td>recursão (pilha de chamadas) seguindo a gramática</td></tr>
<tr><td>Semântica</td><td>árvore → árvore verificada (+ tabela de símbolos)</td><td>sensível ao contexto</td><td>percorre a árvore como quiser, com estruturas auxiliares</td></tr>
<tr><td>Geração</td><td>árvore → código</td><td>—</td><td>visita os nós e emite código</td></tr>
</table></div>

<h3>Lexema, token e tipo de token</h3>
<div class="box-def">
<ul>
<li><b>Lexema</b>: o pedaço de texto encontrado no fonte (ex.: <code>60</code>, <code>meia</code>, <code>&gt;=</code>).</li>
<li><b>Tipo de token</b>: a classe a que o lexema pertence (NUM, ID, OPREL…).</li>
<li><b>Token</b>: o objeto que junta as informações: 〈tipo, valor〉 ou 〈tipo, valor, linha〉. O valor é o lexema; a linha serve para mensagens de erro.</li>
</ul>
</div>
<pre><code>class Token:
    def __init__(self, tipo, valor, linha):
        self.tipo = tipo
        self.valor = valor
        self.linha = linha
    def __repr__(self):
        return f"({self.tipo} {self.valor} {self.linha})"</code></pre>
<p>Analogia dos slides com português: "O gato bebe leite." vira
[(ARTIGO, O, 1), (SUBSTANTIVO, gato, 1), (VERBO, bebe, 1), (SUBSTANTIVO, leite, 1), (PONTUAÇÃO, ., 1)].
O léxico "identifica palavras"; quem verifica se a <i>frase</i> está bem formada é o sintático, com uma gramática (S → SN SV . etc.).</p>

<h3>Por que o léxico é "regular" e o sintático não</h3>
<p>Com Σ = {a, b}: o léxico pode ser pensado como reconhecedor de L1 = {aⁿbᵐ | n, m ≥ 1} — só garante que os símbolos são válidos e aparecem num formato local.
O sintático reconhece L2 = {aⁿbⁿ | n ≥ 1}, que exige estrutura (contagem). Note que <b>L2 ⊆ L1</b>: tudo o que é sintaticamente correto é lexicamente correto, mas não o contrário.</p>
<div class="box-exemplo" data-titulo="Lexicamente correto, sintaticamente errado (slides)">
<p><code>x = if 1 &gt;= 2 = x+3 else x + % 2 * y true for</code></p>
<p>Todos os lexemas existem na linguagem (if, &gt;=, =, +, %, true, for, identificadores, inteiros), então o léxico não reclama. A ordem é absurda: o erro só aparece na análise sintática.</p>
</div>

<h3>Implementação: percorrer a string</h3>
<p>Dica dos slides: não é preciso implementar um simulador de AFD. Basta percorrer o texto caractere a caractere, olhando também os <b>próximos</b> caracteres
quando um lexema pode ter mais de um símbolo (ex.: <code>=</code> × <code>==</code>, <code>&gt;</code> × <code>&gt;=</code>). Um contador de linhas é incrementado a cada quebra de linha.
Tabela da dinâmica: <code>=</code> ATRIBUICAO, <code>(</code> ABREPAR, <code>)</code> FECHAPAR, <code>+ -</code> OPSOMA, <code>* /</code> OPMUL, <code>&gt; &lt;</code> OPREL, <code>;</code> PONTOVIRGULA, [abcxyz] IDENTIFICADOR, [0-9] INTEIRO.</p>
<pre><code>PALAVRAS = {'rotina': 'ROTINA', 'passo': 'PASSO', 'espera': 'ESPERA'}
SIMBOLOS = {'{': 'ABRECHAVE', '}': 'FECHACHAVE', ';': 'PONTOVIRGULA'}

def lexer(codigo):
    tokens, i, linha = [], 0, 1
    while i &lt; len(codigo):
        c = codigo[i]
        if c == '\\n':                  # quebra de linha: conta e segue
            linha += 1; i += 1
        elif c in ' \\t':               # espaços não viram token
            i += 1
        elif c.isalpha():              # palavra: lê enquanto for letra
            ini = i
            while i &lt; len(codigo) and codigo[i].isalpha():
                i += 1
            lexema = codigo[ini:i]
            tokens.append(Token(PALAVRAS.get(lexema, 'ID'), lexema, linha))
        elif c.isdigit():              # número: lê enquanto for dígito
            ini = i
            while i &lt; len(codigo) and codigo[i].isdigit():
                i += 1
            tokens.append(Token('NUM', codigo[ini:i], linha))
        elif c in SIMBOLOS:
            tokens.append(Token(SIMBOLOS[c], c, linha)); i += 1
        else:
            raise Exception(f"Erro léxico: '{c}' inválido na linha {linha}")
    tokens.append(Token('EOF', '', linha))
    return tokens</code></pre>
<p>Palavras reservadas são reconhecidas como "palavra" e depois consultadas numa tabela: se estiver lá, é palavra-chave; senão, é ID.
Esse é o "autômato maior feito de autômatos menores": um para palavras, um para números, um para símbolos.</p>

<h3>Erros léxicos dependem da implementação</h3>
<ul>
<li><b><code>2x</code></b>: lexema inválido (erro léxico) <b>ou</b> inteiro 2 seguido do identificador x? No lexer acima, vira NUM(2) + ID(x), sem erro léxico; o sintático é que vai reclamar de dois operandos seguidos.</li>
<li><b><code>IF</code></b> numa linguagem case-sensitive em que <code>if</code> é palavra-chave: <code>IF</code> é um identificador válido. O mesmo vale para <code>whiles</code>, <code>whille</code>, <code>if2</code>: o léxico não "corrige" a palavra.</li>
<li>Erro léxico de verdade: caractere fora do alfabeto (ex.: <code>#</code>, <code>@</code> numa linguagem que não os usa).</li>
</ul>

<div class="box-pegadinha">
<ul>
<li>Lexema ≠ token: o lexema é o texto; o token é o objeto 〈tipo, valor, linha〉.</li>
<li>Duas ocorrências de <code>x</code> geram <b>dois tokens</b> do mesmo tipo (ID), cada um com sua linha.</li>
<li>O léxico não sabe se <code>x</code> foi declarada nem se os parênteses estão balanceados (isso exigiria pilha). Parênteses balanceados é tarefa do sintático; declaração prévia, do semântico.</li>
<li>Espaços e comentários normalmente são descartados pelo léxico e não viram tokens.</li>
</ul>
</div>

<div class="box-projeto">
<p>Na DSL do TAPI, a linha <code>passo meia espera 60;</code> vira
<span class="token"><b>PASSO</b>passo</span><span class="token"><b>ID</b>meia</span><span class="token"><b>ESPERA</b>espera</span><span class="token"><b>NUM</b>60</span><span class="token"><b>PONTOVIRGULA</b>;</span>, todos na linha 1.
Se a terapeuta digitar <code>espera 60s</code>, o lexer acima gera NUM(60) e ID(s) — a decisão de dar erro léxico ou deixar para o sintático é de projeto.</p>
</div>`
  },

  { id: 'prog-r-s03-gramaticas', semana: 3, topico: 'Gramáticas', titulo: 'Gramáticas: G = (V, Σ, R, S), derivação e árvore sintática',
    fonte: 'slides',
    html: `
<p>Autômatos <b>reconhecem</b> linguagens (respondem aceita/rejeita). Gramáticas fazem o caminho contrário: <b>geram</b> as cadeias a partir de regras de reescrita.
São o formalismo usado para escrever a sintaxe de uma linguagem de programação — é por elas que o parser se guia.</p>

<div class="box-def" data-titulo="Definição formal (4-upla)">
<p>G = (V, Σ, R, S), onde</p>
<ul>
<li>V: conjunto finito de <b>variáveis</b> (não terminais), geralmente letras maiúsculas;</li>
<li>Σ: conjunto finito de <b>terminais</b>, disjunto de V (V ∩ Σ = ∅);</li>
<li>R: conjunto de <b>regras de produção</b> (ex.: S → aS);</li>
<li>S ∈ V: a <b>variável inicial</b>.</li>
</ul>
<p>Uma <b>derivação</b> parte de S e, a cada passo (⇒), substitui uma variável pelo lado direito de uma de suas regras, até sobrarem só terminais.</p>
</div>

<h3>Exemplos dos slides</h3>
<div class="tabela-rolavel"><table>
<tr><th>Gramática</th><th>Algumas cadeias</th><th>Linguagem</th></tr>
<tr><td class="mono">S → aS | a</td><td>a, aa, aaa</td><td>a⁺ = {aⁿ | n ≥ 1} (regular)</td></tr>
<tr><td class="mono">S → aA<br>A → aA | bB<br>B → bB | ε</td><td>ab, aab, abb, aaabb</td><td>{aⁿbᵐ | n ≥ 1, m ≥ 1} = a⁺b⁺ (regular)</td></tr>
<tr><td class="mono">S → aAb<br>A → aAb | ε</td><td>ab, aabb, aaabbb</td><td>{aⁿbⁿ | n ≥ 1} (LLC, não regular)</td></tr>
<tr><td class="mono">S → aSa | bSb | ε</td><td>ε, aa, bb, abba, baab</td><td>{wwᴿ | w ∈ {a,b}*}: palíndromos de tamanho <b>par</b> (LLC)</td></tr>
</table></div>
<div class="box-exemplo" data-titulo="Derivando aab em S → aA, A → aA | bB, B → bB | ε">
<p>S ⇒ aA ⇒ aaA ⇒ aabB ⇒ aab (usando B → ε). Repare que é obrigatório ter pelo menos um a (S → aA) e pelo menos um b (o único jeito de sair de A é bB).</p>
</div>

<h3>Gramáticas regulares</h3>
<p>Se todas as regras têm a forma <b>A → a</b>, <b>A → aB</b>, <b>A → ε</b> (ou, simetricamente, <b>A → Ba</b>), com A, B variáveis e a terminal,
a gramática gera uma linguagem <b>regular</b>. Os dois primeiros exemplos acima são assim. Repare: no máximo uma variável, sempre na ponta.</p>
<div class="box-fonte">Detalhe de autoestudo: a definição usual exige que a gramática seja toda "linear à direita" (A → aB) <b>ou</b> toda "linear à esquerda" (A → Ba). Misturar os dois estilos na mesma gramática pode gerar linguagem não regular (ex.: S → aA, A → Sb, S → ε gera aⁿbⁿ).</div>

<h3>Gramáticas livres de contexto (GLC)</h3>
<div class="box-def">Regras do tipo <b>A → β</b>, onde A é uma única variável e β é qualquer sequência de terminais e variáveis. "Livre de contexto" porque A pode ser
substituída independentemente do que está ao redor dela. GLCs geram exatamente as LLCs.</div>

<h3>Árvore sintática</h3>
<p>Gramática G = ({A, B}, {0, 1, #}, R, A) com R: A → 0A1, A → B, B → #. Derivação de 000#111:</p>
<div class="box-formula">A ⇒ 0A1 ⇒ 00A11 ⇒ 000A111 ⇒ 000B111 ⇒ 000#111</div>
<figure class="diagrama"><svg viewBox="0 0 720 300" role="img" aria-label="Árvore sintática de 000#111">
<g class="edge">
<path d="M360,35 L210,72"/><path d="M360,35 L360,72"/><path d="M360,35 L510,72"/>
<path d="M360,85 L260,122"/><path d="M360,85 L360,122"/><path d="M360,85 L460,122"/>
<path d="M360,135 L310,172"/><path d="M360,135 L360,172"/><path d="M360,135 L410,172"/>
<path d="M360,185 L360,222"/><path d="M360,235 L360,262"/>
</g>
<text class="lbl hl" x="360" y="30" text-anchor="middle">A</text>
<text class="lbl mono ok" x="210" y="85" text-anchor="middle">0</text><text class="lbl hl" x="360" y="85" text-anchor="middle">A</text><text class="lbl mono ok" x="510" y="85" text-anchor="middle">1</text>
<text class="lbl mono ok" x="260" y="135" text-anchor="middle">0</text><text class="lbl hl" x="360" y="135" text-anchor="middle">A</text><text class="lbl mono ok" x="460" y="135" text-anchor="middle">1</text>
<text class="lbl mono ok" x="310" y="185" text-anchor="middle">0</text><text class="lbl hl" x="360" y="185" text-anchor="middle">A</text><text class="lbl mono ok" x="410" y="185" text-anchor="middle">1</text>
<text class="lbl hl" x="360" y="235" text-anchor="middle">B</text>
<text class="lbl mono ok" x="360" y="282" text-anchor="middle">#</text>
</svg><figcaption>Nós internos = variáveis; folhas = terminais. Lendo as folhas da esquerda para a direita obtemos a cadeia 000#111.</figcaption></figure>

<h3>Por que gramáticas importam para o compilador</h3>
<ul>
<li>Expressões regulares descrevem só linguagens regulares → servem ao <b>léxico</b> (identificadores, números, operadores).</li>
<li>Gramáticas descrevem LLCs → permitem blocos aninhados (begin/end, if/else), parênteses balanceados: servem ao <b>sintático</b>.</li>
<li>Toda linguagem regular é LLC (toda regex pode virar gramática), mas não o contrário.</li>
</ul>

<div class="box-pegadinha">
<ul>
<li>S → aSa | bSb | ε gera só palíndromos de comprimento <b>par</b>. Para incluir os ímpares (aba, a), faltariam as regras S → a | b.</li>
<li>S → aAb, A → aAb | ε gera aⁿbⁿ com <b>n ≥ 1</b> (ε não é gerada, pois S já coloca um a e um b).</li>
<li>Ter regras recursivas não torna a linguagem não regular: S → aS | a é recursiva e gera a⁺ (regular). O que importa é a <b>forma</b> das regras / a estrutura da linguagem.</li>
<li>V e Σ são disjuntos: um símbolo não pode ser variável e terminal ao mesmo tempo.</li>
</ul>
</div>`
  },

  { id: 'prog-r-s03-ambiguidade', semana: 3, topico: 'Gramáticas', titulo: 'Ambiguidade, precedência e GLC → autômato de pilha',
    fonte: 'slides',
    html: `
<p>Uma gramática pode gerar exatamente as cadeias certas e, mesmo assim, ser inútil para um compilador: se a mesma cadeia tiver <b>duas árvores</b>,
o compilador não sabe qual significado escolher. Isso é <b>ambiguidade</b>.</p>

<h3>A gramática ingênua de expressões</h3>
<div class="box-formula">〈EXPR〉 → 〈EXPR〉 + 〈EXPR〉 | 〈EXPR〉 × 〈EXPR〉 | ( 〈EXPR〉 ) | a</div>
<p>Ela gera a + a, a × a, (a + a) × a, a + a × a… Mas a cadeia <b>a + a × a</b> tem duas derivações mais à esquerda (e duas árvores):</p>
<div class="box-formula">EXPR ⇒ EXPR × EXPR ⇒ EXPR + EXPR × EXPR ⇒ … ⇒ a + a × a     (× na raiz: (a + a) × a)
EXPR ⇒ EXPR + EXPR ⇒ a + EXPR ⇒ a + EXPR × EXPR ⇒ … ⇒ a + a × a  (+ na raiz: a + (a × a))</div>
<figure class="diagrama"><svg viewBox="0 0 720 250" role="img" aria-label="Duas árvores para a + a × a">
<g class="edge">
<path d="M180,32 L80,72"/><path d="M180,32 L180,72"/><path d="M180,32 L280,72"/>
<path d="M80,90 L80,130"/><path d="M280,90 L220,130"/><path d="M280,90 L280,130"/><path d="M280,90 L340,130"/>
<path d="M220,148 L220,188"/><path d="M340,148 L340,188"/>
<path d="M540,32 L440,72"/><path d="M540,32 L540,72"/><path d="M540,32 L640,72"/>
<path d="M640,90 L640,130"/><path d="M440,90 L380,130"/><path d="M440,90 L440,130"/><path d="M440,90 L500,130"/>
<path d="M380,148 L380,188"/><path d="M500,148 L500,188"/>
</g>
<text class="lbl" x="180" y="28" text-anchor="middle">E</text>
<text class="lbl" x="80" y="86" text-anchor="middle">E</text><text class="lbl mono hl" x="180" y="86" text-anchor="middle">+</text><text class="lbl" x="280" y="86" text-anchor="middle">E</text>
<text class="lbl mono" x="80" y="144" text-anchor="middle">a</text><text class="lbl" x="220" y="144" text-anchor="middle">E</text><text class="lbl mono hl" x="280" y="144" text-anchor="middle">×</text><text class="lbl" x="340" y="144" text-anchor="middle">E</text>
<text class="lbl mono" x="220" y="202" text-anchor="middle">a</text><text class="lbl mono" x="340" y="202" text-anchor="middle">a</text>
<text class="lbl" x="540" y="28" text-anchor="middle">E</text>
<text class="lbl" x="440" y="86" text-anchor="middle">E</text><text class="lbl mono err" x="540" y="86" text-anchor="middle">×</text><text class="lbl" x="640" y="86" text-anchor="middle">E</text>
<text class="lbl mono" x="640" y="144" text-anchor="middle">a</text><text class="lbl" x="380" y="144" text-anchor="middle">E</text><text class="lbl mono err" x="440" y="144" text-anchor="middle">+</text><text class="lbl" x="500" y="144" text-anchor="middle">E</text>
<text class="lbl mono" x="380" y="202" text-anchor="middle">a</text><text class="lbl mono" x="500" y="202" text-anchor="middle">a</text>
<text class="lbl peq ok" x="200" y="240" text-anchor="middle">a + (a × a) — o que queremos</text>
<text class="lbl peq err" x="530" y="240" text-anchor="middle">(a + a) × a — precedência errada</text>
</svg><figcaption>Mesma cadeia, duas árvores ⇒ gramática ambígua. Com a = 2: 2 + 2×2 = 6, mas a outra árvore dá (2+2)×2 = 8.</figcaption></figure>
<div class="box-def">Uma gramática é <b>ambígua</b> se alguma cadeia tem duas ou mais derivações diferentes (mais precisamente: duas árvores sintáticas, ou duas derivações mais à esquerda).</div>

<h3>Outro clássico: o <i>dangling else</i></h3>
<div class="box-formula">stmt → if expr then stmt | if expr then stmt else stmt | other</div>
<p><code>if E1 then if E2 then S1 else S2</code> tem duas árvores: o <code>else</code> pode pertencer ao <code>if</code> interno ou ao externo.
As linguagens reais adotam a convenção "o else casa com o <b>if mais próximo</b> ainda sem else" (ou exigem delimitadores como chaves / end).</p>

<h3>Removendo a ambiguidade: um nível por precedência</h3>
<div class="box-formula">〈EXPR〉   → 〈EXPR〉 + 〈TERM〉 | 〈TERM〉
〈TERM〉   → 〈TERM〉 × 〈FACTOR〉 | 〈FACTOR〉
〈FACTOR〉 → ( 〈EXPR〉 ) | a</div>
<ul>
<li>Gera as mesmas cadeias, mas cada uma tem <b>uma única</b> árvore.</li>
<li><b>Precedência</b>: o + só aparece no nível EXPR (mais alto na árvore); o × só no nível TERM (mais baixo). Quanto mais fundo, mais cedo é calculado ⇒ × tem precedência sobre +.</li>
<li><b>Associatividade</b>: EXPR → EXPR + TERM é recursiva <b>à esquerda</b>, então a + a + a agrupa como (a + a) + a.</li>
<li>Parênteses: o FACTOR → (EXPR) "volta ao topo", permitindo forçar outra ordem: (a + a) × a.</li>
</ul>
<p>Os slides alertam: "servirá muito bem… ou quase" — a recursão à esquerda atrapalha o parser descendente recursivo (semana 5), e por isso ela será reescrita como EXPR → TERM EXPR2.</p>

<h3>Para toda GLC existe um AP equivalente</h3>
<p>Ideia da construção: a pilha guarda "o que ainda falta derivar".</p>
<ol class="passos">
<li>Empilhe $ e depois a variável inicial S (ε, ε → $; ε, ε → S).</li>
<li>Se o topo é uma <b>variável</b> A, escolha (não deterministicamente) uma regra A → w e troque A por w na pilha, sem ler nada (ε, A → w). O primeiro símbolo de w deve ficar no topo, então w é empilhada de trás para frente.</li>
<li>Se o topo é um <b>terminal</b> a, ele precisa bater com a entrada: a, a → ε (lê e desempilha).</li>
<li>Se o topo é $ e a fita acabou: ε, $ → ε e aceita.</li>
</ol>
<div class="box-exemplo" data-titulo="S → aSb | ε reconhecendo aabb">
<div class="tabela-rolavel"><table>
<tr><th>Pilha (topo à esquerda)</th><th>Resta</th><th>Ação</th></tr>
<tr><td>S $</td><td>aabb</td><td>expande S → aSb</td></tr>
<tr><td>a S b $</td><td>aabb</td><td>casa a</td></tr>
<tr><td>S b $</td><td>abb</td><td>expande S → aSb</td></tr>
<tr><td>a S b b $</td><td>abb</td><td>casa a</td></tr>
<tr><td>S b b $</td><td>bb</td><td>expande S → ε</td></tr>
<tr><td>b b $</td><td>bb</td><td>casa b, casa b</td></tr>
<tr><td>$</td><td>—</td><td>ε, $ → ε: aceita</td></tr>
</table></div>
<p>É exatamente o que um parser descendente faz: expande variáveis e casa terminais. A diferença é que o parser usa o próximo token para escolher a regra, em vez de "chutar".</p>
</div>

<div class="box-pegadinha">
<ul>
<li>Ambiguidade é propriedade da <b>gramática</b>: a mesma linguagem pode ter uma gramática ambígua e outra não (como as duas de expressões). Existem linguagens "inerentemente ambíguas", em que toda gramática é ambígua, mas são raras (autoestudo).</li>
<li>Duas derivações que diferem só na <b>ordem</b> de substituição (uma mais à esquerda, outra mais à direita) mas produzem a mesma árvore <b>não</b> caracterizam ambiguidade.</li>
<li>Na gramática sem ambiguidade, o operador que fica <b>mais perto da raiz</b> é o calculado por último.</li>
</ul>
</div>`
  }
  );
  /* ===================== RESUMOS — SEMANA 4 (autoestudo) ===================== */
  P.resumos.push(
  { id: 'prog-r-s04-caracteristicas', semana: 4, topico: 'Características de linguagens', titulo: 'Legibilidade, redigibilidade, confiabilidade e custo',
    fonte: 'autoestudo',
    html: `
<div class="box-fonte">A aula da semana 4 não tem slides. Este resumo cobre, em linhas gerais, as características desejáveis de uma linguagem de programação (leitura indicada: Melo, seção 2.4), com a nomenclatura usual em português. Os exemplos e a ligação com o TAPI são nossos.</div>

<p>Quando projetamos uma linguagem (inclusive uma DSL como a do TAPI), cada decisão melhora alguns critérios e piora outros.
A prova costuma dar uma <b>decisão de projeto</b> e perguntar <b>qual critério ela afeta</b>. Os quatro critérios clássicos:</p>

<div class="tabela-rolavel"><table>
<tr><th>Critério</th><th>Pergunta que ele responde</th><th>O que ajuda</th><th>O que atrapalha</th></tr>
<tr><td><b>Legibilidade</b></td><td>É fácil <b>ler e entender</b> um programa escrito por outra pessoa?</td><td>poucas construções, palavras-chave significativas, tipos adequados (booleano de verdade), fechamento explícito de blocos</td><td>muitas formas de fazer a mesma coisa, sobrecarga excessiva de operadores, símbolos crípticos</td></tr>
<tr><td><b>Redigibilidade</b> (facilidade de escrita)</td><td>É fácil <b>escrever</b> o programa que eu quero?</td><td>abstração (funções, laços, módulos), expressividade (construções compactas e convenientes)</td><td>falta de abstração (copiar e colar), construções de baixo nível para tarefas simples</td></tr>
<tr><td><b>Confiabilidade</b></td><td>O programa se comporta como especificado, em todas as condições?</td><td>verificação de tipos (de preferência em compilação), tratamento de exceções, restrições que impedem erros</td><td>aliasing (dois nomes para a mesma memória), conversões implícitas perigosas, construções ambíguas</td></tr>
<tr><td><b>Custo</b></td><td>Quanto custa usar a linguagem ao longo da vida do software?</td><td>linguagem simples (treino curto), boas ferramentas, compilação e execução eficientes, programas fáceis de manter</td><td>linguagem grande e complexa, baixa confiabilidade (falhas custam caro), manutenção difícil</td></tr>
</table></div>

<h3>Os fatores por trás dos critérios</h3>
<ul>
<li><b>Simplicidade</b>: poucas construções básicas e pouca <i>multiplicidade</i> (em C, <code>x = x + 1</code>, <code>x += 1</code>, <code>x++</code> e <code>++x</code> fazem quase a mesma coisa — mais para o leitor aprender).</li>
<li><b>Ortogonalidade</b>: um conjunto pequeno de construções que se combina de forma previsível, sem exceções ("todo tipo pode ser parâmetro, retorno, elemento de vetor…"). Ortogonalidade demais também pode gerar combinações sem sentido.</li>
<li><b>Tipos de dados</b>: ter booleano evita <code>terminou = 1</code> (o que significa 1?).</li>
<li><b>Sintaxe</b>: palavras como <code>end if</code> / <code>end while</code> deixam claro o que está sendo fechado; identificadores com tamanho razoável.</li>
<li><b>Abstração e expressividade</b>: favorecem a escrita (um <code>for</code> é mais conveniente que um <code>while</code> com contador).</li>
<li><b>Verificação de tipos e exceções</b>: favorecem a confiabilidade — erros pegos cedo custam menos.</li>
</ul>

<h3>Os critérios conversam (e brigam)</h3>
<ul>
<li>Legibilidade e redigibilidade contribuem para a confiabilidade: o que é fácil de ler e escrever tende a ter menos erros.</li>
<li><b>Conflito clássico</b>: expressividade demais pode prejudicar a legibilidade (uma linha de "mágica" compacta é rápida de escrever e difícil de ler).</li>
<li>Verificações extras (tipos, limites de vetor) aumentam a confiabilidade, mas podem aumentar o custo de execução ou de compilação.</li>
<li>Custo inclui: treinar programadores, escrever, compilar, executar, implementar a linguagem e <b>manter</b> os programas — a manutenção costuma ser o maior deles, e depende fortemente da legibilidade.</li>
</ul>
<p>Outros critérios citados com frequência: portabilidade (rodar em máquinas diferentes), generalidade (servir a muitos domínios) e boa definição (especificação precisa).</p>

<div class="box-exemplo" data-titulo="Classificando decisões de projeto">
<ol class="passos">
<li>"A DSL usa palavras do vocabulário da terapia (<code>passo</code>, <code>espera</code>) em vez de códigos como <code>P1 W60</code>" → <b>legibilidade</b> (e reduz custo de treino).</li>
<li>"Foi criada a construção <code>repita 3 { … }</code> para não copiar três vezes o mesmo bloco" → <b>redigibilidade</b> (abstração).</li>
<li>"O compilador recusa <code>espera meia;</code> porque espera exige número de segundos" → <b>confiabilidade</b> (verificação de tipos em compilação).</li>
<li>"Um terapeuta aprende a linguagem em uma tarde e o compilador roda em milissegundos" → <b>custo</b>.</li>
</ol>
</div>

<div class="box-pegadinha">
<ul>
<li>Redigibilidade ≠ legibilidade. "Escrever com menos caracteres" melhora a escrita e pode <b>piorar</b> a leitura.</li>
<li>Confiabilidade não é "o programa roda rápido" — é "faz o que deveria, inclusive em condições excepcionais".</li>
<li>Custo não é só o preço do compilador: inclui treinamento, manutenção e o custo de falhas.</li>
<li>Mais recursos não é sinônimo de linguagem melhor: aumenta o tamanho da linguagem e prejudica simplicidade e legibilidade.</li>
</ul>
</div>

<div class="box-projeto">
<p>Os usuários da DSL do TAPI são terapeutas ocupacionais, não programadores. Isso puxa as prioridades: <b>legibilidade</b> (a rotina precisa ser revisada por outra terapeuta) e
<b>confiabilidade</b> (um erro numa rotina afeta a pessoa assistida) pesam mais do que expressividade. Faz sentido aceitar uma linguagem pequena e "verbosa" em troca de mensagens de erro claras.</p>
</div>`
  },

  { id: 'prog-r-s04-dsl', semana: 4, topico: 'DSL', titulo: 'Linguagens de domínio específico (DSL) e diretrizes de projeto',
    fonte: 'autoestudo',
    html: `
<div class="box-fonte">Autoestudo: a semana 4 não tem slides. As diretrizes de projeto de DSL seguem, em linhas gerais e com nossas palavras, o artigo de Karsai et al. ("Design Guidelines for Domain Specific Languages"). Consulte o texto original para a lista completa.</div>

<h3>O que é uma DSL</h3>
<div class="box-def">Uma <b>DSL</b> (<i>domain-specific language</i>) é uma linguagem projetada para um <b>domínio de problema específico</b>, com notação e conceitos desse domínio.
Ela troca generalidade por expressividade naquele domínio. O oposto é a <b>GPL</b> (<i>general-purpose language</i>), como Python, C ou Java.</div>
<div class="tabela-rolavel"><table>
<tr><th></th><th>DSL</th><th>GPL</th></tr>
<tr><td>Escopo</td><td>um domínio (consultas, páginas, rotinas terapêuticas)</td><td>qualquer problema</td></tr>
<tr><td>Usuário típico</td><td>especialista do domínio, muitas vezes não programador</td><td>programador</td></tr>
<tr><td>Tamanho</td><td>poucas construções</td><td>muitas construções</td></tr>
<tr><td>Exemplos</td><td>SQL, HTML/CSS, expressões regulares, Makefile, LaTeX</td><td>Python, Java, C</td></tr>
</table></div>

<h3>DSL interna × externa</h3>
<ul>
<li><b>Interna (embutida)</b>: escrita <i>dentro</i> de uma linguagem hospedeira, aproveitando a sintaxe e o compilador dela (ex.: uma API fluente em Python como <code>rotina("vestir").passo("meia", 60)</code>). Barata de construir, mas herda a sintaxe e as mensagens de erro da hospedeira.</li>
<li><b>Externa</b>: tem sintaxe própria e, portanto, precisa de <b>léxico, parser, análise semântica e gerador</b> próprios — exatamente o que a disciplina constrói. Liberdade total de notação; custo maior de implementação.</li>
</ul>

<h3>Vantagens e riscos</h3>
<ul>
<li><b>+</b> Programas curtos e legíveis para quem é do domínio; especialistas podem escrever/validar sozinhos.</li>
<li><b>+</b> O compilador pode fazer verificações específicas do domínio (ex.: "toda rotina tem ao menos um passo").</li>
<li><b>−</b> Custo de projetar, implementar e manter a linguagem e suas ferramentas (editor, mensagens de erro, documentação).</li>
<li><b>−</b> Risco de a DSL "crescer" até virar uma GPL mal feita, se cada pedido vira um recurso novo.</li>
</ul>

<h3>Diretrizes de projeto (Karsai et al., em linhas gerais)</h3>
<p>O artigo organiza as recomendações em grupos. A ideia de cada grupo:</p>
<div class="tabela-rolavel"><table>
<tr><th>Grupo</th><th>Ideia central</th><th>Exemplos de diretriz (paráfrase)</th></tr>
<tr><td>Propósito da linguagem</td><td>Saber para que e para quem a DSL existe antes de desenhá-la</td><td>identificar cedo os usos da linguagem; perguntar quem vai usar, ler e manter os programas</td></tr>
<tr><td>Realização</td><td>Como a DSL será implementada</td><td>decidir com cuidado entre notação gráfica ou textual; compor e reutilizar linguagens e sistemas de tipos existentes quando possível</td></tr>
<tr><td>Conteúdo</td><td>Que conceitos entram na linguagem</td><td>refletir só os conceitos necessários do domínio; manter simples; evitar generalidade desnecessária; limitar o número de elementos; evitar redundância conceitual</td></tr>
<tr><td>Sintaxe concreta</td><td>Como os programas são escritos</td><td>adotar notações que os especialistas já usam; notação descritiva; elementos distinguíveis; açúcar sintático com moderação; permitir comentários; equilibrar compacidade e compreensão; mesmo estilo em toda a linguagem</td></tr>
<tr><td>Sintaxe abstrata</td><td>A estrutura interna (a árvore)</td><td>alinhar sintaxe abstrata e concreta; permitir modularidade e interfaces entre partes</td></tr>
</table></div>

<div class="box-exemplo" data-titulo="Aplicando ao TAPI: um esboço de DSL de rotinas">
<pre><code>rotina vestir {
    passo meia   espera 60;
    passo calca  espera 60;
    passo camisa espera 90;
    passo blusa  espera 90;
}</code></pre>
<ol class="passos">
<li><b>Propósito</b>: terapeutas descrevem sequências de passos com tempo de espera; quem lê é outra terapeuta ou a equipe técnica.</li>
<li><b>Conteúdo</b>: só rotina, passo, espera (e talvez repetição). Nada de ponteiros, classes ou recursão: generalidade desnecessária.</li>
<li><b>Sintaxe concreta</b>: palavras do vocabulário da terapia, em português; um passo por linha; comentários permitidos.</li>
<li><b>Realização</b>: DSL externa textual → léxico → sintático → semântico (ex.: "a peça <code>meia</code> está cadastrada?") → geração do código de rotina (bytecode) executado pelo módulo de controle.</li>
</ol>
</div>

<div class="box-pegadinha">
<ul>
<li>DSL não é "linguagem pequena qualquer": o que a define é o foco num <b>domínio</b>. SQL é grande e é DSL.</li>
<li>Uma DSL interna não precisa de parser próprio; uma externa precisa.</li>
<li>"Quanto mais recursos de propósito geral, melhor a DSL" contraria as diretrizes: o recomendado é limitar os elementos ao necessário.</li>
<li>Ser DSL não muda a teoria: a sintaxe continua sendo uma GLC e o léxico continua regular.</li>
</ul>
</div>

<div class="box-projeto">
<p>Pergunta de projeto boa para a prova: "por que não deixar a terapeuta escrever a rotina direto em Python?" Resposta esperada: Python é uma GPL — a terapeuta teria de aprender
conceitos que não são do domínio dela (legibilidade e custo pioram) e o compilador da DSL pode checar regras do domínio, como tempos válidos e peças cadastradas (confiabilidade).</p>
</div>`
  }
  );
  /* ===================== RESUMOS — SEMANA 5 ===================== */
  P.resumos.push(
  { id: 'prog-r-s05-descendente', semana: 5, topico: 'Análise sintática descendente recursiva', titulo: 'Parser descendente recursivo: uma função por não terminal',
    fonte: 'slides',
    html: `
<p>O léxico entrega uma lista de tokens, mas uma lista "chapada" não representa a estrutura (blocos, expressões aninhadas). O analisador sintático verifica se a
<b>ordem</b> dos tokens obedece à gramática — tratando o programa como uma <b>LLC</b>. E como LLCs pedem uma pilha, usamos a pilha mais barata que existe:
a <b>pilha de chamadas de função</b> (recursão).</p>

<h3>Exemplo de brinquedo (slides): S → aSb | ab</h3>
<pre><code>def S(cadeia, pos):
    print(cadeia[pos])          # casa o 'a'
    pos += 1
    if cadeia[pos] == "a":      # vem outro 'a'? então é a regra aSb
        pos = S(cadeia, pos)    # &lt;&lt;&lt; RECURSÃO
    if cadeia[pos] == "b":      # casa o 'b'
        print(cadeia[pos])
        pos += 1
    return pos

cadeia = "aaabbb"
posFinal = S(cadeia, 0)
print("Aceita!" if posFinal == len(cadeia) else "Não aceita!")</code></pre>
<p>Para aaabbb, a pilha de chamadas cresce S → S → S (um nível por <i>a</i>) e desce casando um <i>b</i> por nível: exatamente o comportamento do AP de aⁿbⁿ, só que a pilha é a do Python.</p>
<div class="box-pegadinha">Esse código de brinquedo não confere os limites da cadeia: com "aab" ele tenta ler <code>cadeia[3]</code> e dá <code>IndexError</code>. A versão com classe resolve isso com o token especial <b>EOF</b> no fim da lista.</div>

<h3>A estrutura padrão (classe do analisador)</h3>
<ul>
<li><b>Construtor</b>: recebe a lista de tokens, guarda a posição e o <code>tokenCorrente</code> (o "próximo símbolo da fita").</li>
<li><b>proximoToken()</b>: avança uma posição e atualiza o token corrente, <b>sem passar do último</b> (fica parado no EOF).</li>
<li><b>comparar()</b> (match/casar): se o token corrente é do tipo esperado, avança; senão, <b>lança erro sintático</b>.</li>
<li><b>analisar()</b>: chama a função da variável inicial e, no fim, <code>comparar('EOF')</code> — garante que não sobrou lixo depois do programa.</li>
<li><b>Um método por não terminal</b>, espelhando as regras: terminal → <code>comparar</code>; não terminal → chamar o método dele.</li>
</ul>
<pre><code>class Exemplo1:                     # gramática: S -> aSb | ab
    def __init__(self, tokens):
        self.tokens = tokens
        self.tokenCorrente = None
        self.posicao = -1
        self.proximoToken()          # aponta para o 1º token

    def proximoToken(self):
        if self.posicao &lt;= len(self.tokens) - 2:
            self.posicao += 1
            self.tokenCorrente = self.tokens[self.posicao]

    def comparar(self, tipoEsperado):
        if self.tokenCorrente == tipoEsperado:
            self.proximoToken()
        else:
            raise Exception(f"Erro sintático: esperava '{tipoEsperado}', mas obtive '{self.tokenCorrente}'")

    def analisar(self):
        self.S()
        self.comparar('EOF')

    def S(self):
        self.comparar("a")
        if self.tokenCorrente == "a":   # decide a regra olhando o próximo token
            self.S()
        self.comparar("b")

Exemplo1(['a', 'a', 'b', 'b', 'EOF']).analisar()</code></pre>
<div class="box-exemplo" data-titulo="Rastreando a a b b EOF">
<ol class="passos">
<li>analisar → S: comparar(a) ✔ (corrente vira a).</li>
<li>Corrente é a ⇒ chama S de novo: comparar(a) ✔ (corrente vira b). Corrente não é a ⇒ não recursa; comparar(b) ✔ (corrente vira b). Retorna.</li>
<li>De volta ao primeiro S: comparar(b) ✔ (corrente vira EOF). Retorna.</li>
<li>analisar: comparar('EOF') ✔. Programa aceito.</li>
</ol>
<p>Com <code>['a','a','b','EOF']</code>: o S interno casa a e b; o externo tenta comparar(b) mas encontra EOF ⇒ <code>Erro sintático: esperava 'b', mas obtive 'EOF'</code>.</p>
</div>

<h3>Exemplo 2 (slides): S → aAb, A → c d A e | f</h3>
<pre><code>def S(self):
    self.comparar("a")
    self.A()
    self.comparar("b")

def A(self):
    if self.tokenCorrente == 'c':    # FIRST de "c d A e" é c
        self.comparar('c')
        self.comparar('d')
        self.A()
        self.comparar('e')
    else:                            # senão, só pode ser f
        self.comparar('f')</code></pre>
<p>A escolha entre as alternativas é feita olhando <b>um token à frente</b>: se for <i>c</i>, usa a primeira regra; caso contrário, tenta <i>f</i> (e se não for f, <code>comparar</code> acusa o erro).</p>

<h3>Dinâmica: bloco de atribuições</h3>
<div class="box-formula">〈bloco〉           ::= ABREBLOCO 〈lista_atribuicao〉 FECHABLOCO
〈lista_atribuicao〉 ::= 〈atribuicao〉 〈lista_atribuicao〉 | ε
〈atribuicao〉       ::= ID ASSIGN (ID | INT) SEMICOLON</div>
<pre><code>def bloco(self):
    self.comparar('ABREBLOCO')
    self.lista_atribuicao()
    self.comparar('FECHABLOCO')

def lista_atribuicao(self):
    if self.tokenCorrente.tipo == 'ID':   # toda atribuição começa com ID
        self.atribuicao()
        self.lista_atribuicao()
    # senão: produção ε — não consome nada e devolve o controle ao bloco

def atribuicao(self):
    self.comparar('ID')
    self.comparar('ASSIGN')
    if self.tokenCorrente.tipo == 'ID':
        self.comparar('ID')
    else:
        self.comparar('INT')
    self.comparar('SEMICOLON')</code></pre>
<p>Aqui os tokens são objetos <code>Token</code>, por isso o teste é em <code>tokenCorrente.tipo</code> (no Exemplo1 os tokens eram strings).
O ponto delicado é a <b>produção ε</b>: <code>lista_atribuicao</code> não pode chamar <code>comparar('FECHABLOCO')</code> — quem consome o FECHABLOCO é <code>bloco</code>. Ela só decide <i>parar</i>.</p>

<div class="box-pegadinha">
<ul>
<li><b>Recursão à esquerda trava o parser.</b> Para EXPR → EXPR + TERM, a função <code>EXPR()</code> chamaria <code>EXPR()</code> antes de consumir qualquer token: recursão infinita (estouro da pilha). Por isso a gramática é reescrita como EXPR → TERM EXPR2 (semana 6 e resumo de LL(1)).</li>
<li>Esquecer o <code>comparar('EOF')</code> em <code>analisar()</code> faz o parser aceitar programas com tokens sobrando no fim.</li>
<li>O parser sintático não detecta "variável não declarada": a lista de tokens pode estar perfeita e o programa ainda ter erro semântico.</li>
<li>"Descendente" = a árvore é construída da <b>raiz para as folhas</b> (de S para os tokens), usando derivação mais à esquerda.</li>
</ul>
</div>

<div class="box-projeto">
<p>Para a DSL do TAPI, com 〈rotina〉 ::= ROTINA ID ABRECHAVE 〈passos〉 FECHACHAVE e 〈passos〉 ::= 〈passo〉 〈passos〉 | ε, a função <code>passos()</code> segue o mesmo padrão de
<code>lista_atribuicao()</code>: "se o token corrente é PASSO, analisa um passo e chama a si mesma; senão, retorna".</p>
</div>`
  },

  { id: 'prog-r-s05-ll1', semana: 5, topico: 'LL(1)', titulo: 'LL(1): FIRST, FOLLOW, recursão à esquerda e fatoração',
    fonte: 'autoestudo',
    html: `
<div class="box-fonte">Autoestudo: os slides implementam o parser descendente "na mão" e decidem as regras olhando o token corrente. A teoria que diz <b>quando</b> isso funciona (gramáticas LL(1), conjuntos FIRST e FOLLOW) e as transformações de gramática não aparecem nos slides; seguem aqui no nível de um curso introdutório.</div>

<h3>O que significa LL(1)</h3>
<p><b>L</b>: lê a entrada da esquerda (<i>Left</i>) para a direita. <b>L</b>: produz uma derivação mais à esquerda (<i>Leftmost</i>). <b>(1)</b>: decide qual regra usar olhando
<b>1 token</b> à frente (o <code>tokenCorrente</code>). Uma gramática é LL(1) quando essa decisão nunca é ambígua — e aí o parser descendente funciona sem backtracking.</p>

<h3>FIRST e FOLLOW</h3>
<div class="box-def">
<ul>
<li><b>FIRST(α)</b>: terminais que podem <b>começar</b> uma cadeia derivada de α (inclui ε se α ⇒* ε).</li>
<li><b>FOLLOW(A)</b>: terminais que podem aparecer <b>imediatamente depois</b> de A em alguma forma sentencial (inclui $, o fim da entrada, se A pode terminar o programa).</li>
</ul>
</div>
<p>Regras de cálculo (repita até nada mudar):</p>
<ul>
<li>FIRST de um terminal é ele mesmo. Para A → X<sub>1</sub>X<sub>2</sub>…: some FIRST(X<sub>1</sub>) sem ε; se X<sub>1</sub> pode sumir (ε), some também FIRST(X<sub>2</sub>), e assim por diante.</li>
<li>$ ∈ FOLLOW(S). Para B → α A β: FIRST(β) − {ε} ⊆ FOLLOW(A). Se β pode sumir (ou não existe), FOLLOW(B) ⊆ FOLLOW(A).</li>
</ul>
<div class="box-exemplo" data-titulo="Gramática de expressões sem recursão à esquerda (conferido em código)">
<div class="box-formula">E  → T E'
E' → + T E' | ε
T  → F T'
T' → * F T' | ε
F  → ( E ) | id</div>
<div class="tabela-rolavel"><table>
<tr><th>Não terminal</th><th>FIRST</th><th>FOLLOW</th></tr>
<tr><td>E</td><td>{ (, id }</td><td>{ ), $ }</td></tr>
<tr><td>E'</td><td>{ +, ε }</td><td>{ ), $ }</td></tr>
<tr><td>T</td><td>{ (, id }</td><td>{ +, ), $ }</td></tr>
<tr><td>T'</td><td>{ *, ε }</td><td>{ +, ), $ }</td></tr>
<tr><td>F</td><td>{ (, id }</td><td>{ *, +, ), $ }</td></tr>
</table></div>
<p>Por que + ∈ FOLLOW(T)? Em E' → + T E', depois de T vem E', e FIRST(E') contém +. Como E' pode sumir, FOLLOW(E') = { ), $ } também entra em FOLLOW(T).
Por que * ∈ FOLLOW(F)? Em T' → * F T', depois de F vem T', que começa com *.</p>
</div>

<h3>Condição LL(1) e tabela preditiva</h3>
<p>Para cada par de alternativas A → α | β:</p>
<ol class="passos">
<li>FIRST(α) ∩ FIRST(β) = ∅ (não podem começar com o mesmo token);</li>
<li>no máximo uma delas deriva ε;</li>
<li>se β ⇒* ε, então FIRST(α) ∩ FOLLOW(A) = ∅ (a regra vazia é escolhida quando o token corrente está em FOLLOW(A)).</li>
</ol>
<p>Na prática: em E', se o token é + usa "+ T E'"; se é ) ou $, usa ε. É exatamente o <code>if tokenCorrente.tipo == ...</code> que escrevemos nos métodos do parser.
A <b>tabela preditiva</b> M[A, a] guarda, para cada não terminal A e token a, a regra a aplicar; uma célula com duas regras é um <b>conflito</b> ⇒ gramática não é LL(1).</p>

<h3>Eliminando recursão à esquerda</h3>
<div class="box-formula">A → A α | β        vira        A  → β A'
                               A' → α A' | ε</div>
<p>Exemplo: EXPR → EXPR + TERM | TERM vira EXPR → TERM EXPR2; EXPR2 → + TERM EXPR2 | ε. A linguagem é a mesma (TERM seguido de zero ou mais "+ TERM"),
mas agora a função consome um TERM antes de recursar. Atenção: a árvore "natural" dessa gramática pende para a direita; para manter a associatividade à esquerda,
o parser passa o nó já construído como parâmetro (é o <code>expr2(esq)</code> dos slides da semana 6).</p>

<h3>Fatoração à esquerda</h3>
<div class="box-formula">A → α β1 | α β2       vira       A  → α A'
                                 A' → β1 | β2</div>
<p>Exemplo: S → if E then S | if E then S else S tem prefixo comum. Fatorando: S → if E then S S'; S' → else S | ε.
Mesmo assim sobra um conflito em S' (else ∈ FIRST(else S) e else ∈ FOLLOW(S')), porque a gramática é ambígua (<i>dangling else</i>);
os parsers resolvem escolhendo sempre "else S" — o else casa com o if mais próximo.</p>

<div class="box-pegadinha">
<ul>
<li>Gramática ambígua <b>nunca</b> é LL(1). Mas não ser ambígua não basta: EXPR → EXPR + TERM | TERM não é ambígua e não é LL(1) (recursão à esquerda).</li>
<li>FOLLOW nunca contém ε; FIRST pode conter.</li>
<li>Eliminar recursão à esquerda e fatorar <b>não mudam a linguagem</b>, só a gramática (e o formato das árvores).</li>
<li>O "1" de LL(1) é o número de tokens de lookahead, não o número de passadas.</li>
</ul>
</div>`
  },

  { id: 'prog-r-s05-bottomup', semana: 5, topico: 'Análise ascendente', titulo: 'Noção de análise ascendente (bottom-up, shift-reduce, LR)',
    fonte: 'autoestudo',
    html: `
<div class="box-fonte">Autoestudo: os slides tratam só da análise descendente. Este resumo dá a noção de análise ascendente que costuma aparecer em comparações de prova.</div>

<h3>A ideia</h3>
<p>O parser descendente parte da variável inicial e tenta chegar aos tokens (raiz → folhas). O <b>ascendente</b> faz o contrário: parte dos tokens e vai
<b>reduzindo</b> trechos ao lado esquerdo das regras até chegar à variável inicial (folhas → raiz). Ele reconstrói uma <b>derivação mais à direita, de trás para frente</b>.</p>

<h3>Shift-reduce</h3>
<p>Usa uma pilha explícita e quatro ações:</p>
<ul>
<li><b>shift</b> (empilha): move o próximo token da entrada para a pilha;</li>
<li><b>reduce</b> (reduz): o topo da pilha casa com o lado direito de uma regra (o <i>handle</i>); troca esse trecho pelo lado esquerdo;</li>
<li><b>accept</b>: a pilha tem só a variável inicial e a entrada acabou;</li>
<li><b>error</b>: nenhuma ação possível.</li>
</ul>
<div class="box-exemplo" data-titulo="E → E + n | n, entrada n + n + n">
<div class="tabela-rolavel"><table>
<tr><th>Pilha</th><th>Entrada</th><th>Ação</th></tr>
<tr><td>$</td><td>n + n + n $</td><td>shift</td></tr>
<tr><td>$ n</td><td>+ n + n $</td><td>reduce E → n</td></tr>
<tr><td>$ E</td><td>+ n + n $</td><td>shift</td></tr>
<tr><td>$ E +</td><td>n + n $</td><td>shift</td></tr>
<tr><td>$ E + n</td><td>+ n $</td><td>reduce E → E + n</td></tr>
<tr><td>$ E</td><td>+ n $</td><td>shift</td></tr>
<tr><td>$ E +</td><td>n $</td><td>shift</td></tr>
<tr><td>$ E + n</td><td>$</td><td>reduce E → E + n</td></tr>
<tr><td>$ E</td><td>$</td><td>accept</td></tr>
</table></div>
<p>A primeira soma reduzida é a da esquerda: a árvore sai (n + n) + n, associativa à esquerda — e a gramática é recursiva à esquerda <b>sem problema nenhum</b>.</p>
</div>

<h3>Família LR</h3>
<ul>
<li><b>LR(k)</b>: lê da esquerda (<i>Left</i>), derivação mais à direita (<i>Rightmost</i>) ao contrário, k tokens de lookahead. Variantes: LR(0), SLR, LALR(1), LR(1).</li>
<li>A decisão "shift ou reduce?" vem de uma tabela gerada a partir de um autômato finito sobre os prefixos da pilha. Ninguém escreve essas tabelas à mão: ferramentas como <b>yacc/bison</b> geram o parser a partir da gramática.</li>
<li><b>Conflitos</b>: <i>shift/reduce</i> (ex.: dangling else — por convenção escolhe-se shift, casando o else com o if mais próximo) e <i>reduce/reduce</i> (duas regras possíveis).</li>
</ul>

<div class="tabela-rolavel"><table>
<tr><th></th><th>Descendente (LL, recursivo)</th><th>Ascendente (LR, shift-reduce)</th></tr>
<tr><td>Constrói a árvore</td><td>raiz → folhas</td><td>folhas → raiz</td></tr>
<tr><td>Derivação</td><td>mais à esquerda</td><td>mais à direita, invertida</td></tr>
<tr><td>Recursão à esquerda</td><td>proibida (laço infinito)</td><td>aceita sem problema</td></tr>
<tr><td>Implementação</td><td>fácil à mão (uma função por não terminal)</td><td>tabelas geradas por ferramenta</td></tr>
<tr><td>Poder</td><td>gramáticas LL(1)</td><td>classe maior de gramáticas</td></tr>
</table></div>

<div class="box-pegadinha">
<ul>
<li>"Bottom-up lê a entrada da direita para a esquerda": <b>falso</b>. Os dois leem da esquerda para a direita; o R de LR é da derivação (mais à direita).</li>
<li>Shift-reduce também usa pilha — explícita. O descendente recursivo usa a pilha de chamadas.</li>
<li>A disciplina implementa o descendente recursivo porque ele é simples de escrever e depurar à mão.</li>
</ul>
</div>`
  }
  );
  /* ===================== RESUMOS — SEMANA 6 ===================== */
  P.resumos.push(
  { id: 'prog-r-s06-ast', semana: 6, topico: 'Árvore sintática abstrata', titulo: 'AST: a árvore enxuta que o resto do compilador usa',
    fonte: 'slides',
    html: `
<p>Além de dizer "a sintaxe está certa", o parser tem uma segunda missão: <b>construir uma árvore</b> que será a entrada do analisador semântico e do gerador de código.
A árvore é montada <b>durante</b> a análise: cada chamada de função cria o seu "galho" e o devolve para quem chamou, que o pendura num galho maior.</p>

<h3>Árvore sintática × árvore sintática abstrata (AST)</h3>
<p>A árvore sintática (de derivação) tem um nó para cada variável e cada token usados na derivação. A <b>AST</b> é uma versão simplificada: guarda só o que importa
para o significado. A ideia principal: <b>a própria estrutura da árvore já dá a precedência</b> — parênteses, pontos e vírgulas e variáveis "de passagem" (EXPR → TERM → FACTOR) somem.</p>
<figure class="diagrama"><svg viewBox="0 0 720 345" role="img" aria-label="Árvore sintática e AST de (2+3)*4">
<g class="edge">
<path d="M210,25 L210,46"/><path d="M210,65 L120,86"/><path d="M210,65 L260,86"/><path d="M210,65 L340,86"/>
<path d="M120,105 L120,126"/><path d="M340,105 L340,126"/>
<path d="M120,145 L40,166"/><path d="M120,145 L120,166"/><path d="M120,145 L200,166"/>
<path d="M120,185 L60,206"/><path d="M120,185 L120,206"/><path d="M120,185 L180,206"/>
<path d="M60,225 L60,241"/><path d="M180,225 L180,241"/><path d="M60,260 L60,276"/><path d="M180,260 L180,276"/><path d="M60,295 L60,311"/>
<path d="M590,65 L520,126"/><path d="M590,65 L660,126"/><path d="M520,145 L480,206"/><path d="M520,145 L560,206"/>
</g>
<text class="lbl" x="210" y="20" text-anchor="middle">E</text>
<text class="lbl" x="210" y="60" text-anchor="middle">T</text>
<text class="lbl" x="120" y="100" text-anchor="middle">T</text><text class="lbl mono hl" x="260" y="100" text-anchor="middle">*</text><text class="lbl" x="340" y="100" text-anchor="middle">F</text>
<text class="lbl" x="120" y="140" text-anchor="middle">F</text><text class="lbl mono ok" x="340" y="140" text-anchor="middle">4</text>
<text class="lbl mono err" x="40" y="180" text-anchor="middle">(</text><text class="lbl" x="120" y="180" text-anchor="middle">E</text><text class="lbl mono err" x="200" y="180" text-anchor="middle">)</text>
<text class="lbl" x="60" y="220" text-anchor="middle">E</text><text class="lbl mono hl" x="120" y="220" text-anchor="middle">+</text><text class="lbl" x="180" y="220" text-anchor="middle">T</text>
<text class="lbl" x="60" y="255" text-anchor="middle">T</text><text class="lbl" x="180" y="255" text-anchor="middle">F</text>
<text class="lbl" x="60" y="290" text-anchor="middle">F</text><text class="lbl mono ok" x="180" y="290" text-anchor="middle">3</text>
<text class="lbl mono ok" x="60" y="325" text-anchor="middle">2</text>
<text class="lbl peq muted" x="210" y="342" text-anchor="middle">árvore sintática: 18 nós</text>
<text class="lbl mono hl" x="590" y="60" text-anchor="middle">*</text>
<text class="lbl mono hl" x="520" y="140" text-anchor="middle">+</text><text class="lbl mono ok" x="660" y="140" text-anchor="middle">4</text>
<text class="lbl mono ok" x="480" y="220" text-anchor="middle">2</text><text class="lbl mono ok" x="560" y="220" text-anchor="middle">3</text>
<text class="lbl peq muted" x="580" y="270" text-anchor="middle">AST: 5 nós, sem parênteses</text>
<text class="lbl peq muted" x="580" y="290" text-anchor="middle">o + fica abaixo do * ⇒ é calculado antes</text>
</svg><figcaption>(2+3)*4. Na AST não precisamos dos parênteses: o fato de o + ser filho do * já obriga a somar primeiro.</figcaption></figure>

<h3>Como representar os nós em memória</h3>
<p><b>Opção 1: uma classe por não terminal</b> (ex.: para a linguagem W, classes <code>Alg</code>, <code>Declarations</code>, <code>VarDeclarationList</code>…), com um atributo para cada
não terminal filho e atributos para terminais importantes (identificadores, números, operadores). Funciona, mas o <b>número de classes explode</b> numa gramática real.</p>
<p><b>Opção 2 (adotada): duas classes</b>.</p>
<ul>
<li><b>NoInterno(op, c1, …, ck)</b>: <code>op</code> é o rótulo do nó; os k filhos têm nomes. Como guardar um número variável de valores com nome? Com um <b>dicionário</b> (tabela hash) — e o Python entrega isso pronto com <code>**kwargs</code>.</li>
<li><b>NoFolha(op, valor, linha)</b>: guarda o rótulo e as informações léxicas tiradas do Token (valor e linha).</li>
</ul>
<pre><code>def funcao(param1, param2, **kwargs):
    print(param1); print(param2); print(kwargs)

funcao("Valor qualquer", "Outro valor", paramAdicional=1, outroParam="valor associado")
# kwargs == {'paramAdicional': 1, 'outroParam': 'valor associado'}

class NoInterno:
    def __init__(self, op, **kwargs):
        self.op = op
        self.d = {}
        for k, v in kwargs.items():
            self.d[k] = v
    def get(self, k):
        return self.d.get(k)          # devolve None se a chave não existe

class NoFolha:
    def __init__(self, op, valor, linha):
        self.op = op
        self.valor = valor
        self.linha = linha

folhaId = NoFolha("id", "programa_demonstracao", 1)
alg = NoInterno("alg", id=folhaId, declarations="...", block="...")
alg.get("id").valor                   # 'programa_demonstracao'</code></pre>

<h3>Construindo a AST no parser do bloco</h3>
<p>Para o programa <code>{ x = 1; y = 2; z = x; }</code> (com <code>{</code> na linha 1 e uma atribuição por linha), cada método passa a <b>devolver</b> o nó que construiu:</p>
<pre><code>def bloco(self):
    self.comparar('ABREBLOCO')
    lista = self.lista_atribuicao()
    self.comparar('FECHABLOCO')
    return NoInterno('bloco', listaAtribuicao=lista)

def lista_atribuicao(self):
    if self.tokenCorrente.tipo == 'ID':
        no = self.atribuicao()
        prox = self.lista_atribuicao()          # o resto da lista
        return NoInterno('listaAtribuicao', noAtribuicao=no, prox=prox)
    return None                                 # ε: fim da lista

def atribuicao(self):
    t = self.comparar('ID')                     # aqui comparar devolve o token casado
    esq = NoFolha('id', t.valor, t.linha)
    self.comparar('ASSIGN')
    if self.tokenCorrente.tipo == 'ID':
        t2 = self.comparar('ID');  dir = NoFolha('id', t2.valor, t2.linha)
    else:
        t2 = self.comparar('INT'); dir = NoFolha('int', t2.valor, t2.linha)
    self.comparar('SEMICOLON')
    return NoInterno('atribuicao', valorEsq=esq, valorDir=dir)</code></pre>
<p>Saída esperada (slides), indentada:</p>
<pre><code>NoInterno(op="bloco", listaAtribuicao=
  NoInterno(op="listaAtribuicao",
    noAtribuicao=NoInterno(op="atribuicao", valorEsq=NoFolha(op="id", valor="x", linha=2),
                                            valorDir=NoFolha(op="int", valor="1", linha=2)),
    prox=NoInterno(op="listaAtribuicao",
      noAtribuicao=NoInterno(op="atribuicao", valorEsq=NoFolha(op="id", valor="y", linha=3),
                                              valorDir=NoFolha(op="int", valor="2", linha=3)),
      prox=NoInterno(op="listaAtribuicao",
        noAtribuicao=NoInterno(op="atribuicao", valorEsq=NoFolha(op="id", valor="z", linha=4),
                                                valorDir=NoFolha(op="id", valor="x", linha=4)),
        prox=None))))</code></pre>
<p>A lista vira uma <b>lista encadeada</b> (cada nó aponta para o próximo em <code>prox</code>), terminada em <code>None</code> — reflexo direto da regra recursiva 〈lista〉 ::= 〈atribuicao〉 〈lista〉 | ε.</p>

<div class="box-pegadinha">
<ul>
<li><code>NoInterno.get(k)</code> usa <code>dict.get</code>: chave inexistente devolve <code>None</code>, não lança erro.</li>
<li>O valor de uma folha vem do token como <b>string</b> (<code>valor="1"</code>); converter para número é decisão das etapas seguintes.</li>
<li>A AST não guarda parênteses nem ponto e vírgula, mas guarda a <b>linha</b> nas folhas: o semântico precisa dela para as mensagens de erro.</li>
<li>Árvore sintática ≠ AST: na prova, "representa todos os tokens" descreve a árvore sintática; "a estrutura já dá a precedência" descreve a AST.</li>
</ul>
</div>`
  },

  { id: 'prog-r-s06-expressoes', semana: 6, topico: 'Expressões e notação polonesa', titulo: 'Expressões na AST: notação polonesa reversa, percursos e associatividade',
    fonte: 'slides',
    html: `
<h3>Notação polonesa reversa (pós-fixa)</h3>
<p>Proposta por Jan Łukasiewicz (a versão original, pré-fixa, é a "polonesa"; a pós-fixa é a "reversa"). O operador vem <b>depois</b> dos operandos, e com isso
<b>parênteses e regras de precedência deixam de ser necessários</b>: a ordem já está na sequência.</p>
<div class="tabela-rolavel"><table>
<tr><th>Infixa</th><th>Pós-fixa (RPN)</th></tr>
<tr><td>2 + 3</td><td class="mono">2 3 +</td></tr>
<tr><td>(3 + 4) * 5</td><td class="mono">3 4 + 5 *</td></tr>
<tr><td>((3 − 1) * (5 / 2)) + 10</td><td class="mono">3 1 − 5 2 / * 10 +</td></tr>
<tr><td>a * (b + c) / d</td><td class="mono">a b c + * d /</td></tr>
</table></div>
<div class="box-fonte">Avaliar RPN com uma pilha (autoestudo, mas ajuda muito): leia da esquerda para a direita; número → empilha; operador → desempilha dois (o primeiro a sair é o operando da <b>direita</b>), calcula e empilha o resultado.</div>
<div class="box-exemplo" data-titulo="Avaliando 3 1 − 5 2 / * 10 +">
<p>3 → [3]; 1 → [3, 1]; − → [2]; 5 → [2, 5]; 2 → [2, 5, 2]; / → [2, 2.5]; * → [5]; 10 → [5, 10]; + → [15]. Resultado: <b>15</b>.</p>
</div>

<h3>Percursos em árvore binária</h3>
<ul>
<li><b>Pré-ordem</b>: raiz – esquerda – direita.</li>
<li><b>Em-ordem</b>: esquerda – raiz – direita (devolve a infixa, mas <b>sem</b> parênteses — perde a informação de agrupamento).</li>
<li><b>Pós-ordem</b>: esquerda – direita – raiz ⇒ gera <b>exatamente a RPN</b>.</li>
</ul>
<p>Pense recursivamente: ao visitar um nó, as tarefas que faltam (imprimir a raiz, visitar a direita) ficam pendentes na pilha de chamadas.</p>
<div class="box-exemplo" data-titulo="Árvore de (2 + 3) * 4">
<p>Raiz *, filho esquerdo + (com 2 e 3), filho direito 4.</p>
<ul>
<li>Pré-ordem: * + 2 3 4</li>
<li>Em-ordem: 2 + 3 * 4 ← lida sem parênteses, parece outra expressão!</li>
<li>Pós-ordem: <b>2 3 + 4 *</b> ← a RPN</li>
</ul>
<p>Conclusão dos slides: na AST, a parte de expressões aritméticas deve ser uma <b>árvore binária</b> (folhas = operandos, nós internos = operadores), porque o percurso em pós-ordem dela já é a ordem de cálculo.</p>
</div>

<h3>Construindo nós de expressão: associatividade à esquerda (+, −)</h3>
<div class="box-formula">〈EXPR〉  → 〈TERM〉 〈EXPR2〉
〈EXPR2〉 → ('+' | '-') 〈TERM〉 〈EXPR2〉 | ε</div>
<pre><code>def expr():
    esq = term()
    return expr2(esq)

def expr2(esq):                       # recebe a árvore construída ATÉ AGORA
    if tokenCorrente.tipo == "OPSUM":
        token = comparar()
        dir = term()
        no = NoInterno("expr", oper=token.valor, esq=esq, dir=dir)
        return expr2(no)              # o nó novo vira o "esq" da próxima operação
    else:
        return esq</code></pre>
<div class="box-exemplo" data-titulo="Executando à mão: 2 + 3 − 4">
<ol class="passos">
<li><code>expr</code>: esq = term() = folha 2; chama expr2(2).</li>
<li>expr2(2): token +, dir = 3 ⇒ no₁ = (+ 2 3); chama expr2(no₁).</li>
<li>expr2(no₁): token −, dir = 4 ⇒ no₂ = (− no₁ 4); chama expr2(no₂).</li>
<li>expr2(no₂): não há mais OPSUM ⇒ devolve no₂.</li>
</ol>
<p>Árvore final: (2 + 3) − 4 → valor 1. Pós-ordem: 2 3 + 4 −. Se a árvore pendesse para a direita, seria 2 + (3 − 4), que também dá 1 aqui, mas com 10 − 4 − 3 a diferença aparece: (10 − 4) − 3 = 3, enquanto 10 − (4 − 3) = 9.</p>
</div>

<h3>Associatividade à direita (exponenciação)</h3>
<div class="box-formula">〈POWTERM〉 → 〈FACTOR〉 [ '^' 〈POWTERM〉 ]</div>
<pre><code>def powTerm():
    esq = factor()
    if tokenCorrente.tipo == "OPPOW":
        token = comparar()
        dir = powTerm()               # recursão À DIREITA: o resto vira a subárvore direita
        return NoInterno("powTerm", oper=token.valor, esq=esq, dir=dir)
    else:
        return esq</code></pre>
<p>Para 2 ^ 3 ^ 4: esq = 2, e dir = powTerm() analisa "3 ^ 4" inteiro ⇒ árvore 2 ^ (3 ^ 4). Para 2 ^ 3 ^ 2 o valor é 2⁹ = <b>512</b> (e não (2³)² = 64).
(No slide, a chamada recursiva aparece como <code>powerTerm()</code>; é o mesmo <code>powTerm</code>.)</p>

<div class="box-dica">Regra de bolso: <b>laço/acumulador</b> (passar o nó pronto adiante, como em expr2) ⇒ associatividade à esquerda. <b>Recursão no operando da direita</b> (como em powTerm) ⇒ associatividade à direita.
Precedência vem do <b>nível</b> da gramática: quem é chamado mais fundo (term dentro de expr, powTerm dentro de term) liga mais forte.</div>

<div class="box-pegadinha">
<ul>
<li>A RPN de a * (b + c) / d é <b>a b c + * d /</b> (não "a b c * + d /"): os parênteses forçam o + antes do *.</li>
<li>Em-ordem não reproduz a expressão original quando havia parênteses.</li>
<li>Na pilha da RPN, o primeiro valor desempilhado é o operando da <b>direita</b>: em "8 2 /", o resultado é 4, não 0,25.</li>
<li>Subtração e divisão não são associativas: a forma da árvore muda o resultado.</li>
</ul>
</div>`
  }
  );
  /* ===================== RESUMOS — SEMANAS 7 e 8 ===================== */
  P.resumos.push(
  { id: 'prog-r-s07-semantica', semana: 7, topico: 'Análise semântica', titulo: 'Análise semântica: tabela de símbolos e métodos visitantes',
    fonte: 'slides',
    html: `
<p>Recapitulando a escada: o <b>léxico</b> varre lexemas e gera tokens (linguagem regular); o <b>sintático</b> varre tokens e gera a árvore (LLC); o <b>semântico</b>
varre a árvore <b>com o auxílio de uma tabela de símbolos</b> e trata a linguagem como <b>sensível ao contexto</b> — ou seja, cuida de tudo o que uma GLC não consegue expressar.</p>
<p>Do ponto de vista linguístico: a sintaxe olha a <b>forma</b> (relação entre as palavras da frase); a semântica olha o <b>significado</b>. "O leite bebe o gato" é sintaticamente perfeita e semanticamente estranha.</p>

<h3>Erros que o semântico detecta (slides)</h3>
<div class="tabela-rolavel"><table>
<tr><th>Verificação</th><th>Exemplo de erro</th></tr>
<tr><td>Análise contextual (declaração prévia)</td><td>usar <code>y</code> sem ter declarado; chamar função inexistente</td></tr>
<tr><td>Tipos</td><td>atribuir texto a variável inteira; usar <code>+</code> com tipos incompatíveis</td></tr>
<tr><td>Unicidade</td><td>declarar <code>x</code> duas vezes no mesmo escopo</td></tr>
<tr><td>Inicialização</td><td>ler <code>x</code> antes de qualquer atribuição</td></tr>
<tr><td>Controle de fluxo</td><td><code>break</code> ou <code>continue</code> fora de laço</td></tr>
<tr><td>Chamadas de função</td><td>número errado de argumentos</td></tr>
</table></div>
<p>Por que o sintático não pega isso? Porque dependem de informação <b>de outro ponto do programa</b> (a declaração está lá em cima; o laço que envolve o break está alguns níveis acima).
É o mesmo motivo pelo qual {ww} não é LLC: comparar uma coisa com outra que apareceu antes, na mesma ordem.</p>

<h3>Estática × dinâmica</h3>
<ul>
<li><b>Estática</b>: em tempo de <b>compilação</b>; típica de linguagens que exigem declarar variáveis e tipos (C, Java).</li>
<li><b>Dinâmica</b>: em tempo de <b>execução</b>; típica de linguagens em que o tipo vem do uso (Python, Lisp, PHP). Em Python, <code>"a" + 1</code> só dá erro quando a linha executa.</li>
</ul>
<p>Não existe um "modelo padrão" para o semântico como os autômatos são para o léxico e o sintático: cada linguagem tem suas regras (o booleano vira inteiro? posso somar inteiro com string?
variável do bloco vale fora dele?), e a semântica costuma nem ser especificada formalmente. A implementação é <b>quase artesanal</b>.</p>

<h3>Tabela de símbolos</h3>
<p>Percorrer a AST não basta: é preciso <b>lembrar</b> o que já foi visto. A tabela de símbolos é consultada, recebe inserções e é atualizada durante o percurso. Guarda, por exemplo:
variáveis declaradas e seus tipos, quais já foram inicializadas, escopo, quantos parâmetros cada função tem.</p>
<div class="tabela-rolavel"><table>
<tr><th>Valor</th><th>Tipo do token</th><th>Categoria</th><th>Tipo</th><th>Usada</th><th>Qtd. parâmetros</th></tr>
<tr><td>x</td><td>ID</td><td>var</td><td>int</td><td>False</td><td>—</td></tr>
<tr><td>soma</td><td>ID</td><td>func</td><td>—</td><td>—</td><td>2</td></tr>
<tr><td>2</td><td>NUM</td><td>—</td><td>int</td><td>—</td><td>—</td></tr>
</table></div>
<pre><code>class NoTabela:                       # uma linha da tabela (mesma ideia do NoInterno)
    def __init__(self, valor, tipo, **kwargs):
        self.valor = valor
        self.tipo = tipo
        self.d = {}
        for k, v in kwargs.items():
            self.d[k] = v
    def get(self, k):
        return self.d.get(k)</code></pre>

<h3>Métodos visitantes</h3>
<p>Como cada NoInterno sabe o que é (atributo <code>op</code>) e quem são seus filhos (as chaves do dicionário), escrevemos um método <code>visitarX</code> por tipo de nó,
que analisa o nó e passa cada filho ao visitante adequado: <code>visitarAlg</code> chama <code>visitarDeclarations(noDeclarations)</code> e <code>visitarBlock(noBlock)</code>;
<code>visitarDeclarations</code> chama <code>visitarVarDeclaration</code>… e assim por diante. Já as <b>expressões</b> variam demais para um visitante por forma:
são percorridas de modo automático, em <b>pós-ordem</b> (os filhos antes do pai, como na RPN).</p>

<div class="box-exemplo" data-titulo="Dinâmica: semântico do bloco de atribuições">
<div class="box-formula">〈atribuicao〉 ::= ID ASSIGN (ID | INT | 〈booleano〉) SEMICOLON      〈booleano〉 ::= true | false</div>
<p>Regras: (1) usar à direita uma variável ainda não inicializada é erro; (2) uma variável não pode mudar de tipo.</p>
<pre><code>class SemanticException(Exception):
    pass

class AnalisadorSemantico:
    def __init__(self, arvore):
        self.arvore = arvore
        self.tabela = {}                         # nome -> NoTabela

    def analisar(self):
        self.visitarBloco(self.arvore)

    def visitarBloco(self, no):
        self.visitarListaAtribuicao(no.get('listaAtribuicao'))

    def visitarListaAtribuicao(self, no):
        while no is not None:                    # percorre a lista encadeada
            self.visitarAtribuicao(no.get('noAtribuicao'))
            no = no.get('prox')

    def visitarAtribuicao(self, no):
        esq, dir = no.get('valorEsq'), no.get('valorDir')
        if dir.op == 'id':                       # lado direito é variável: já tem valor?
            if dir.valor not in self.tabela:
                raise SemanticException(f'O identificador "{dir.valor}" na linha {dir.linha} não foi inicializado')
            tipo = self.tabela[dir.valor].tipo
        else:
            tipo = dir.op                        # 'int' ou 'booleano'
        if esq.valor in self.tabela and self.tabela[esq.valor].tipo != tipo:
            raise SemanticException(f'O identificador "{esq.valor}" na linha {esq.linha} não pode ter o seu tipo modificado')
        self.tabela[esq.valor] = NoTabela(esq.valor, tipo, linha=esq.linha)</code></pre>
<p>Para <code>{ x = 1; y = x; x = true; }</code> (uma atribuição por linha, começando na 2): x entra como int; y recebe o tipo de x (int); na linha 4, x tentaria virar booleano ⇒
<code>O identificador "x" na linha 4 não pode ter o seu tipo modificado</code>. A análise para no <b>primeiro</b> erro, na ordem do percurso.</p>
</div>

<div class="box-pegadinha">
<ul>
<li>"Variável não declarada" é erro <b>semântico</b>, não sintático: a sequência ID ASSIGN ID SEMICOLON é gramaticalmente válida.</li>
<li><code>break</code> fora de laço também é semântico (controle de fluxo), mesmo parecendo "estrutura".</li>
<li>A tabela de símbolos <b>não</b> é a lista de tokens: ela guarda um registro por <i>identificador</i> (não por ocorrência), com informações acumuladas.</li>
<li>Expressões: visite os filhos antes do pai (pós-ordem) — o tipo de <code>a + b</code> depende dos tipos de a e b.</li>
</ul>
</div>

<div class="box-projeto">
<p>Checagens semânticas naturais para a DSL do TAPI: a peça usada em <code>passo meia</code> existe no cadastro de dispositivos? O tempo de <code>espera</code> é um número positivo? Há duas rotinas com o mesmo nome (unicidade)?
A tabela de símbolos guardaria rotinas e peças, com seus atributos.</p>
</div>`
  },

  { id: 'prog-r-s07-sdt', semana: 7, topico: 'Tradução dirigida por sintaxe', titulo: 'Tradução dirigida por sintaxe, atributos e verificação de tipos',
    fonte: 'autoestudo',
    html: `
<div class="box-fonte">Autoestudo: os slides fazem a análise semântica com visitantes "artesanais". A formalização clássica disso — definições dirigidas por sintaxe com atributos sintetizados e herdados — vem aqui em nível introdutório, ligada ao que já implementamos.</div>

<h3>A ideia</h3>
<p>Na <b>tradução dirigida por sintaxe</b> (SDT/SDD), cada símbolo da gramática carrega <b>atributos</b> (valor, tipo, código gerado, endereço…) e cada regra de produção traz
<b>regras semânticas</b> dizendo como calcular esses atributos. Assim, significado e tradução "seguem" a estrutura sintática.</p>

<div class="box-def">
<ul>
<li><b>Atributo sintetizado</b>: calculado a partir dos atributos dos <b>filhos</b> (a informação sobe na árvore). Ex.: o valor ou o tipo de uma expressão.</li>
<li><b>Atributo herdado</b>: calculado a partir do <b>pai</b> e/ou dos <b>irmãos</b> (a informação desce ou vai para o lado). Ex.: o tipo declarado repassado a cada variável de uma lista.</li>
</ul>
</div>

<div class="box-exemplo" data-titulo="Atributo sintetizado: valor de uma expressão">
<div class="tabela-rolavel"><table>
<tr><th>Produção</th><th>Regra semântica</th></tr>
<tr><td>E → E₁ + T</td><td>E.val = E₁.val + T.val</td></tr>
<tr><td>E → T</td><td>E.val = T.val</td></tr>
<tr><td>T → T₁ * F</td><td>T.val = T₁.val × F.val</td></tr>
<tr><td>T → F</td><td>T.val = F.val</td></tr>
<tr><td>F → num</td><td>F.val = num.valor_léxico</td></tr>
</table></div>
<p>Para 3 * 5 + 4: as folhas dão 3, 5, 4; T.val = 15 (subindo do *); E.val = 15 + 4 = <b>19</b> na raiz. Como só há atributos sintetizados (definição "S-atribuída"),
basta avaliar em <b>pós-ordem</b> — o mesmo percurso que usamos para gerar RPN e código de três endereços.</p>
</div>

<div class="box-exemplo" data-titulo="Atributo herdado: declaração int a, b, c">
<div class="tabela-rolavel"><table>
<tr><th>Produção</th><th>Regra semântica</th></tr>
<tr><td>D → T L</td><td>L.tipo = T.tipo   (herdado: vem do irmão à esquerda)</td></tr>
<tr><td>T → int</td><td>T.tipo = int   (sintetizado)</td></tr>
<tr><td>L → L₁ , id</td><td>L₁.tipo = L.tipo; registra id com L.tipo na tabela</td></tr>
<tr><td>L → id</td><td>registra id com L.tipo na tabela</td></tr>
</table></div>
<p>O tipo nasce em T e <b>desce</b> pela lista L até cada identificador. Definições cujos herdados dependem só do pai e dos irmãos à esquerda ("L-atribuídas") podem ser avaliadas numa única passada descendente.</p>
</div>

<div class="box-dica">Ponte com o nosso código: no parser recursivo, <b>parâmetro de função = atributo herdado</b> e <b>valor de retorno = atributo sintetizado</b>.
Em <code>expr2(esq)</code>, o <code>esq</code> recebido é herdado (a árvore construída à esquerda) e o nó devolvido é sintetizado.</div>

<h3>Verificação de tipos como atributo sintetizado</h3>
<p>Numa linguagem com tipos num e logico (como a Q?JO! do projeto), regras típicas:</p>
<div class="tabela-rolavel"><table>
<tr><th>Expressão</th><th>Exige</th><th>Tipo resultante</th></tr>
<tr><td>e₁ + e₂, e₁ * e₂, …</td><td>e₁ e e₂ num</td><td>num</td></tr>
<tr><td>e₁ &gt; e₂, e₁ == e₂</td><td>e₁ e e₂ do mesmo tipo (num, para &gt;)</td><td>logico</td></tr>
<tr><td>e₁ e e₂, nao e₁</td><td>logico</td><td>logico</td></tr>
<tr><td>id = e</td><td>tipo(e) = tipo declarado de id</td><td>—</td></tr>
</table></div>
<pre><code>def tipoExpr(self, no):                      # pós-ordem: filhos primeiro
    if isinstance(no, NoFolha):
        if no.op == 'id':
            return self.tabela[no.valor].tipo    # (assumindo id já verificado)
        return 'num' if no.op == 'num' else 'logico'
    te = self.tipoExpr(no.get('esq'))
    td = self.tipoExpr(no.get('dir'))
    op = no.get('oper')
    if op in '+-*/%':
        if te == td == 'num':
            return 'num'
    elif op in ('&gt;', '&lt;', '&gt;=', '&lt;=', '=='):
        if te == td:
            return 'logico'
    raise SemanticException(f"tipos incompatíveis para {op}: {te} e {td}")</code></pre>

<div class="box-pegadinha">
<ul>
<li>Sintetizado sobe (filhos → pai); herdado desce/anda para o lado (pai/irmãos → filho). Trocar os dois é o erro mais comum.</li>
<li>Atributos herdados não podem ser calculados "só em pós-ordem": eles precisam do pai antes dos filhos.</li>
<li>Verificar tipo de expressão exige pós-ordem: não dá para saber o tipo de <code>a + b</code> antes de saber os de a e b.</li>
</ul>
</div>`
  },

  { id: 'prog-r-s08-geracao', semana: 8, topico: 'Geração de código', titulo: 'Geração de código: transpilador e código de três endereços',
    fonte: 'slides',
    html: `
<h3>Tradutor, compilador, transpilador</h3>
<ul>
<li><b>Tradutor</b>: software que converte código-fonte de alto nível para código de máquina ou código intermediário, em várias etapas (léxica, sintática, semântica, geração…).</li>
<li><b>Compilador</b> "tradicional": traduz para código de máquina (Assembly) ou para uma representação intermediária executável.</li>
<li><b>Transpilador</b> (transcompilador, <i>source-to-source compiler</i>): traduz para outra linguagem <b>de alto nível</b>. No projeto, a linguagem Q?JO! vira Python (ou JavaScript). Exemplo do mundo real: TypeScript → JavaScript.</li>
</ul>

<h3>Gerador com métodos visitantes</h3>
<p>Mesma técnica do semântico: visitar a AST e, em vez de checar, <b>emitir texto</b>.</p>
<pre><code>class GeradorCodigo:
    def __init__(self, arvoreSintatica):
        self.saida = ""
        self.arvore = arvoreSintatica

    def gerarPython(self):
        self.saida += "import math\\n"
        self.saida += f"\\n# Código gerado a partir do programa \\"{self.arvore.get('id').valor}\\"\\n"
        self.saida += "# Inicialização de variáveis\\n"
        self.visitarDeclarations(self.arvore.get("declarations"))
        self.saida += "# Início do código\\n"
        self.visitarBlock(self.arvore.get("block"))
        return self.saida</code></pre>

<h3>Código de três endereços</h3>
<div class="box-def">Representação intermediária em que cada instrução tem <b>no máximo três operandos</b> (endereços): <b>X = Y op Z</b>. Expressões grandes são quebradas usando <b>variáveis temporárias</b>.</div>
<div class="box-formula">t1 = a + b
t2 = 2 - c
t3 = 5 * 3
t4 = t3 / t2
t5 = t1 > t4      ← operações relacionais/lógicas também
t2 = - t1         ← operador unário: só dois endereços</div>
<p><b>Vantagens</b>: simples e clara; representa construções comuns a várias linguagens; muito próxima de Assembly mas <b>independente de arquitetura</b>; facilita análise de dependências e otimização.
Para o projeto: calcula expressões com a <b>precedência correta</b> e sai naturalmente da <b>notação polonesa reversa</b> (percurso pós-ordem da AST).</p>

<div class="box-exemplo" data-titulo="a = b + c * d">
<pre><code>t1 = c * d
t2 = b + t1
a = t2</code></pre>
<p>Poderia ser otimizado para reutilizar t1 (<code>t1 = c * d; t1 = b + t1; a = t1</code>), mas a disciplina não se preocupa com otimização.</p>
</div>

<h3>Da AST para três endereços, em pós-ordem</h3>
<pre><code>def novoTemp(self):
    self.contTemp += 1
    return f"_TEMP{self.contTemp}"

def visitarExpr(self, no):
    if isinstance(no, NoFolha):          # operando: devolve o próprio valor
        return no.valor
    esq = self.visitarExpr(no.get('esq'))  # 1) subárvore esquerda
    dir = self.visitarExpr(no.get('dir'))  # 2) subárvore direita
    t = self.novoTemp()                    # 3) o nó: uma instrução nova
    self.saida += f"{t} = {esq} {no.get('oper')} {dir}\\n"
    return t                               # o pai usa o temporário</code></pre>
<p>Cada <b>nó interno</b> (operador) gera exatamente <b>uma</b> instrução e um temporário. Logo, o número de temporários = número de operadores binários da expressão.</p>

<div class="box-exemplo" data-titulo="Q?JO! → Python (slides)">
<pre><code>rotina("exemplo1", h) { num x = 0; x = 2 * 3 + 4 * 5 - 1; mostre(x); }</code></pre>
<p>Árvore: (((2 * 3) + (4 * 5)) − 1). Pós-ordem: 2 3 * 4 5 * + 1 −. Código gerado:</p>
<pre><code>def main():
    # Inicialização de variáveis
    x = 0
    # Início do código
    _TEMP1 = 2 * 3
    _TEMP2 = 4 * 5
    _TEMP3 = _TEMP1 + _TEMP2
    _TEMP4 = _TEMP3 - 1
    x = _TEMP4
    print(x)
main()</code></pre>
<p>Exemplo 2: <code>x = (2 * 3) % 4 * 5;</code> ⇒ <code>_TEMP1 = 2 * 3</code>, <code>_TEMP2 = int(_TEMP1 % 4)</code>, <code>_TEMP3 = _TEMP2 * 5</code>, <code>x = _TEMP3</code> (valor 10).
% e * têm a mesma precedência e associam à esquerda: ((2*3) % 4) * 5. O <code>int(...)</code> garante resultado inteiro para o tipo num.</p>
<p>Exemplo 3: um <code>logico</code> vira <code>True/False</code>; <code>q? (b % c == 0) { mostre(a); }</code> vira
<code>_TEMP1 = b % c</code>, <code>_TEMP2 = _TEMP1 == 0</code>, <code>if _TEMP2:</code> e <code>mostre</code> de um lógico imprime "verdadeiro"/"falso".
(Nos slides, a numeração dos temporários recomeça em _TEMP1 no if; reaproveitar um temporário cujo valor não será mais usado não muda o resultado.)</p>
</div>

<div class="box-pegadinha">
<ul>
<li>A ordem das instruções segue a <b>pós-ordem</b>: em 2 * 3 + 4 * 5, os dois produtos vêm antes da soma.</li>
<li>"Três endereços" = até três operandos por instrução, não "exatamente três instruções".</li>
<li>Transpilador gera linguagem <b>de alto nível</b>; gerar Assembly ou bytecode é compilação "tradicional".</li>
<li>A precedência já está resolvida na AST: o gerador não precisa saber que * vem antes de +, só percorrer a árvore.</li>
</ul>
</div>

<div class="box-projeto">
<p>No TAPI, o "gerador de código" traduz a rotina da terapeuta para o <b>código de rotina</b> (bytecode/ISA) que o módulo de controle executa: cada passo vira algo como
"acende LED da peça, toca som, espera botão com tempo-limite, escala alerta". É uma geração para uma máquina-alvo própria, e o percurso da AST é o mesmo.</p>
</div>`
  }
  );
  /* ===================== DECKS — helpers ===================== */
  // Gera "k:cls" / "k:-cls" só nos passos em que o valor muda. arr[k] = ligado no passo k?
  function clsSeq(arr, c) {
    var out = [], prev = false;
    for (var k = 0; k < arr.length; k++) {
      var v = !!arr[k];
      if (v !== prev) { out.push(k + ':' + (v ? '' : '-') + c); prev = v; }
    }
    return out.join(' ');
  }
  function junta() { return Array.prototype.filter.call(arguments, Boolean).join(' '); }
  // Mensagens empilhadas no mesmo lugar: list[k] aparece só no passo k (a última fica).
  function msgs(list) {
    var h = '<div class="msgs">';
    for (var k = 0; k < list.length; k++) {
      var at = (k > 0 ? ' data-s="' + k + '"' : '') + (k < list.length - 1 ? ' data-s-out="' + (k + 1) + '"' : '');
      h += '<div' + at + '>' + list[k] + '</div>';
    }
    return h + '</div>';
  }
  function cssMsgs(id) {
    return '.' + id + ' .msgs{position:relative;min-height:3.6em;margin-top:8px}' +
      '.' + id + ' .msgs>div{position:absolute;left:0;right:0;top:0;padding:8px 12px;border-radius:8px;background:var(--surface2);border:1px solid var(--border)}' +
      '.' + id + ' .fita .cel{min-width:36px}';
  }
  // Fita: célula i é lida no passo i+1 (acende) e fica verde depois.
  function fitaHTML(w, base) {
    base = base || 0;
    var h = '<div class="fita">';
    for (var i = 0; i < w.length; i++) {
      h += '<span class="cel" data-s-cls="' + (base + i + 1) + ':hl ' + (base + i + 2) + ':-hl ' + (base + i + 2) + ':ok">' + w[i] + '</span>';
    }
    return h + '</div>';
  }

  /* ---------- AFD ---------- */
  var DAFD = { q0: { a: 'q1', b: 'q3' }, q1: { a: 'q1', b: 'q2' }, q2: { a: 'q3', b: 'q2' }, q3: { a: 'q3', b: 'q3' } };
  function runAFD(w) {
    var n = w.length, S = ['q0'], E = [null];
    for (var i = 0; i < n; i++) { var s = S[i], c = w[i]; S.push(DAFD[s][c]); E.push(s === 'q3' ? 'q3ab' : s + c); }
    var fin = S[n], aceita = fin === 'q2', T = n + 1, st = {};
    ['q0', 'q1', 'q2', 'q3'].forEach(function (q) {
      var on = []; for (var k = 0; k <= n; k++) on.push(S[k] === q); on.push(false);
      st[q] = junta(clsSeq(on, 'hl'), q === fin ? T + ':' + (aceita ? 'ok' : 'err') : '');
    });
    ['q0a', 'q0b', 'q1a', 'q1b', 'q2a', 'q2b', 'q3ab'].forEach(function (e) {
      var on = [false]; for (var k = 1; k <= n; k++) on.push(E[k] === e); on.push(false);
      st[e] = clsSeq(on, 'hl');
    });
    var M = ['Início: estado <b>q0</b>; a cabeça aponta para o 1º símbolo da fita <span class="mono">' + w + '</span>.'];
    for (var k = 1; k <= n; k++) {
      M.push('Leu <b class="mono">' + w[k - 1] + '</b>: δ(' + S[k - 1] + ', ' + w[k - 1] + ') = <b>' + S[k] + '</b>' +
        (S[k] === 'q3' ? (S[k - 1] === 'q3' ? ' — continua preso no estado de erro.' : ' — <b>estado de erro</b>: daqui não sai mais.') : '.'));
    }
    if (aceita) M.push('Fita lida até o fim e q2 ∈ F ⇒ <span class="pill ok">ACEITA</span>');
    else if (fin === 'q3') M.push('Fita lida, mas a máquina terminou em q3 (erro), que não é final ⇒ <span class="pill err">REJEITA</span>');
    else M.push('Fita lida até o fim, mas ' + fin + ' ∉ F = {q2} ⇒ <span class="pill err">REJEITA</span> (sem passar pelo estado de erro!)');
    return fitaHTML(w) + afdSVG(st) + msgs(M);
  }

  /* ---------- AFN (contém 11 ou 101) ---------- */
  var DAFN = { q1: { '0': ['q1'], '1': ['q1', 'q2'] }, q2: { '0': ['q3'], 'ε': ['q3'] }, q3: { '1': ['q4'] }, q4: { '0': ['q4'], '1': ['q4'] } };
  var KAFN = { q1q1: 'q1l', q1q2: 'q12', q2q3: 'q23', q3q4: 'q34', q4q4: 'q4l' };
  function fechoE(set) {
    var r = set.slice(), mudou = true;
    while (mudou) {
      mudou = false;
      r.slice().forEach(function (q) { ((DAFN[q] || {})['ε'] || []).forEach(function (t) { if (r.indexOf(t) < 0) { r.push(t); mudou = true; } }); });
    }
    return r.sort();
  }
  function afnSVG(st) {
    return '<svg viewBox="0 0 720 170" role="img" aria-label="AFN para cadeias que contêm 11 ou 101">' +
      '<path class="edge" d="M20,110 L52,110" marker-end="url(#seta)"/>' +
      '<path class="edge"' + A(st, 'q1l') + ' d="M70,84 C50,30 110,30 90,84" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q1l') + ' x="80" y="38" text-anchor="middle">0, 1</text>' +
      '<path class="edge"' + A(st, 'q12') + ' d="M108,110 L242,110" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q12') + ' x="175" y="100" text-anchor="middle">1</text>' +
      '<path class="edge"' + A(st, 'q23') + ' d="M298,110 L432,110" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q23') + ' x="365" y="100" text-anchor="middle">0, ε</text>' +
      '<path class="edge"' + A(st, 'q34') + ' d="M488,110 L622,110" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q34') + ' x="555" y="100" text-anchor="middle">1</text>' +
      '<path class="edge"' + A(st, 'q4l') + ' d="M640,84 C620,30 680,30 660,84" marker-end="url(#seta)"/><text class="lbl mono"' + A(st, 'q4l') + ' x="650" y="38" text-anchor="middle">0, 1</text>' +
      '<circle class="node"' + A(st, 'q1') + ' cx="80" cy="110" r="28"/><text class="lbl" x="80" y="115" text-anchor="middle">q1</text>' +
      '<circle class="node"' + A(st, 'q2') + ' cx="270" cy="110" r="28"/><text class="lbl" x="270" y="115" text-anchor="middle">q2</text>' +
      '<circle class="node"' + A(st, 'q3') + ' cx="460" cy="110" r="28"/><text class="lbl" x="460" y="115" text-anchor="middle">q3</text>' +
      '<circle class="node"' + A(st, 'q4') + ' cx="650" cy="110" r="28"/><circle class="node" cx="650" cy="110" r="22" style="fill:none"/><text class="lbl" x="650" y="115" text-anchor="middle">q4</text>' +
      '</svg>';
  }
  function runAFN(w) {
    var n = w.length, S = [fechoE(['q1'])], E = [[]];
    for (var i = 0; i < n; i++) {
      var c = w[i], prox = [], usadas = [];
      S[i].forEach(function (q) {
        ((DAFN[q] || {})[c] || []).forEach(function (t) { if (prox.indexOf(t) < 0) prox.push(t); usadas.push(KAFN[q + t]); });
      });
      var fe = fechoE(prox);
      if (prox.indexOf('q2') >= 0 && prox.indexOf('q3') < 0) usadas.push('q23'); // q3 veio pelo ε
      S.push(fe); E.push(usadas);
    }
    var T = n + 1, aceita = S[n].indexOf('q4') >= 0, st = {};
    ['q1', 'q2', 'q3', 'q4'].forEach(function (q) {
      var on = []; for (var k = 0; k <= n; k++) on.push(S[k].indexOf(q) >= 0); on.push(false);
      st[q] = junta(clsSeq(on, 'hl'), (q === 'q4' && aceita) ? T + ':ok' : '');
    });
    ['q1l', 'q12', 'q23', 'q34', 'q4l'].forEach(function (e) {
      var on = [false]; for (var k = 1; k <= n; k++) on.push(E[k].indexOf(e) >= 0); on.push(false);
      st[e] = clsSeq(on, 'hl');
    });
    var M = ['Início: conjunto de estados ativos = <b>{' + S[0].join(', ') + '}</b>.'];
    for (var k = 1; k <= n; k++) {
      var nota = '';
      if (w[k - 1] === '1' && S[k - 1].indexOf('q1') >= 0) nota = ' q1 se divide (fica em q1 e vai para q2); q2 segue por ε até q3.';
      if (S[k - 1].indexOf('q3') >= 0 && w[k - 1] === '0') nota += ' O ramo em q3 morre (δ(q3, 0) = ∅).';
      if (S[k].indexOf('q4') >= 0 && S[k - 1].indexOf('q4') < 0) nota += ' Um ramo chegou a q4: achou o padrão!';
      M.push('Leu <b class="mono">' + w[k - 1] + '</b> → ativos = <b>{' + S[k].join(', ') + '}</b>.' + nota);
    }
    M.push(aceita ? 'Fim da fita e q4 ∈ conjunto ativo ⇒ pelo menos um ramo aceita ⇒ <span class="pill ok">ACEITA</span>'
      : 'Fim da fita sem q4 no conjunto ⇒ nenhum ramo aceita ⇒ <span class="pill err">REJEITA</span>');
    return fitaHTML(w) + afnSVG(st) + msgs(M);
  }

  /* ---------- AP (a^n b^n) ---------- */
  function apSlide(w, passos) {
    // passos: [{q, e, le (índice lido ou null), msg}], pilha: [{s, de, ate}]
    var n = passos.length, st = {};
    ['q0', 'q1', 'q2', 'q3'].forEach(function (q) {
      var on = [true && q === 'q0']; passos.forEach(function (p) { on.push(p.q === q); });
      st[q] = clsSeq(on, 'hl');
    });
    ['e01', 'e11', 'e12', 'e22', 'e23'].forEach(function (e) {
      var on = [false]; passos.forEach(function (p) { on.push(p.e === e); }); on.push(false);
      st[e] = clsSeq(on, 'hl');
    });
    return { st: st, n: n };
  }

  var stAabb = apSlide('aabb', [{ q: 'q1', e: 'e01' }, { q: 'q1', e: 'e11' }, { q: 'q1', e: 'e11' }, { q: 'q2', e: 'e12' }, { q: 'q2', e: 'e22' }, { q: 'q3', e: 'e23' }]).st;
  stAabb.q3 = junta(stAabb.q3, '6:ok');

  P.decks.push(
  { id: 'prog-d-afd', titulo: 'AFD consumindo uma cadeia', semana: 1, topico: 'Autômatos finitos',
    descricao: 'O AFD dos slides para aⁿbᵐ lendo a fita símbolo a símbolo: uma cadeia aceita, uma que cai no estado de erro e uma que termina fora de F.',
    css: cssMsgs('prog-d-afd'),
    slides: [
      { titulo: 'O autômato: L = {aⁿbᵐ | n ≥ 1, m ≥ 1}',
        html: afdSVG({ q0: '1:hl 2:-hl', q1: '2:hl 3:-hl', q2: '3:ok', q3: '4:err' }) +
          '<div class="cols">' +
          '<div data-s="1"><b>q0</b>: estado inicial (seta de entrada). Ainda não leu nenhum a.</div>' +
          '<div data-s="2"><b>q1</b>: já leu um ou mais a; aceita mais a ou passa para os b.</div>' +
          '<div data-s="3"><b>q2</b> (círculo duplo): final. Já leu a⁺b⁺; aceita mais b.</div>' +
          '<div data-s="4"><b>q3</b>: estado de erro. Um b no início ou um a depois dos b levam para cá, e daqui não se sai.</div>' +
          '</div>',
        notas: 'M = ({q0, q1, q2, q3}, {a, b}, δ, q0, {q2}). Cada estado tem exatamente uma saída para a e uma para b: por isso o estado de erro é necessário (δ é uma função total Q × Σ → Q).' },
      { titulo: 'Cadeia aabb: aceita', html: runAFD('aabb'),
        notas: 'A cada passo o AFD lê um símbolo (a célula acende em azul e depois fica verde) e o estado atual muda conforme δ. Depois do último símbolo, a máquina está em q2, que é final: a cadeia é aceita.' },
      { titulo: 'Cadeia aba: cai no estado de erro', html: runAFD('aba'),
        notas: 'Depois de "ab" a máquina está em q2 (aceitaria "ab"), mas o a seguinte não é permitido depois de b: δ(q2, a) = q3. O estado de erro só tem laços para ele mesmo, então a rejeição está decidida mesmo que a fita continuasse.' },
      { titulo: 'Cadeia aa: rejeitada sem estado de erro', html: runAFD('aa'),
        notas: 'Aqui nada "dá errado" durante a leitura: a máquina fica em q1. Mas aceitar exige duas condições ao mesmo tempo — ter lido tudo E estar num estado final. q1 não é final, então a cadeia é rejeitada. Pegadinha clássica de prova.' },
      { titulo: 'O mesmo AFD em Python',
        html: '<pre><code>def afd(delta, q0, F, cadeia):\n    estado = q0\n    for c in cadeia:              # um passo por símbolo da fita\n        estado = delta[estado][c] # δ(estado, c)\n    return estado in F            # aceitou?\n\ndelta = {\'q0\': {\'a\': \'q1\', \'b\': \'q3\'},\n         \'q1\': {\'a\': \'q1\', \'b\': \'q2\'},\n         \'q2\': {\'a\': \'q3\', \'b\': \'q2\'},\n         \'q3\': {\'a\': \'q3\', \'b\': \'q3\'}}</code></pre>' +
          '<div class="fita"><span class="cel" data-s="1">afd(…, \'aabb\')</span><span class="cel ok" data-s="1">True</span></div>' +
          '<div class="fita"><span class="cel" data-s="2">afd(…, \'aba\')</span><span class="cel err" data-s="2">False</span></div>' +
          '<div class="fita"><span class="cel" data-s="3">afd(…, \'aa\')</span><span class="cel err" data-s="3">False</span></div>' +
          '<div class="fita"><span class="cel" data-s="4">afd(…, \'abc\')</span><span class="cel warn" data-s="4">KeyError: \'c\'</span></div>',
        notas: 'A simulação é um laço que roda |w| vezes e guarda só o estado atual: memória finita na prática. O último caso mostra que um símbolo fora de Σ não tem transição definida no dicionário (KeyError) — num lexer, isso seria tratado como erro léxico.' }
    ] },

  { id: 'prog-d-afn', titulo: 'AFN: vários estados ativos ao mesmo tempo', semana: 1, topico: 'Autômatos finitos',
    descricao: 'O AFN dos slides (contém 11 ou 101) lendo 010110: o conjunto de estados ativos cresce, encolhe e termina contendo o estado final.',
    css: cssMsgs('prog-d-afn'),
    slides: [
      { titulo: 'O AFN e sua tabela',
        html: afnSVG({ q12: '1:hl', q23: '2:hl', q34: '3:hl' }) +
          '<div class="tabela-rolavel"><table><tr><th>δ</th><th>0</th><th>1</th><th>ε</th></tr>' +
          '<tr><td>→ q1</td><td>{q1}</td><td data-s-cls="1:destaque">{q1, q2}</td><td>∅</td></tr>' +
          '<tr><td>q2</td><td>{q3}</td><td>∅</td><td data-s-cls="2:destaque">{q3}</td></tr>' +
          '<tr><td>q3</td><td>∅</td><td data-s-cls="3:destaque">{q4}</td><td>∅</td></tr>' +
          '<tr><td>* q4</td><td>{q4}</td><td>{q4}</td><td>∅</td></tr></table></div>',
        notas: 'δ: Q × Σε → 𝓟(Q). Em q1, ao ler 1, há dois destinos (q1 e q2): a máquina "chuta" que o padrão pode começar ali. De q2, ε leva a q3 sem ler nada (caso 11) e 0 também leva a q3 (caso 101). Entradas ∅ significam que o ramo morre.' },
      { titulo: 'Simulando 010110 com conjuntos de estados', html: runAFN('010110'),
        notas: 'Em vez de seguir um ramo por vez, acompanhamos todos ao mesmo tempo: o conjunto de estados ativos (é o percurso em largura da árvore de possibilidades). Depois de cada leitura aplicamos o fecho-ε. A cadeia é aceita porque, no fim, q4 está no conjunto — basta um ramo aceitar. Cada conjunto que aparece aqui é um estado do AFD equivalente (construção dos subconjuntos).' }
    ] },

  { id: 'prog-d-ap', titulo: 'Autômato de pilha reconhecendo aⁿbⁿ', semana: 1, topico: 'Autômato de pilha',
    descricao: 'A pilha sobe um a por a lido e desce um a por b lido; o $ no fundo diz quando ela esvaziou. Uma cadeia aceita (aabb) e uma rejeitada (aab).',
    css: cssMsgs('prog-d-ap') + '.prog-d-ap .lado{display:flex;gap:24px;align-items:flex-end;justify-content:center;flex-wrap:wrap}.prog-d-ap .pilha{min-height:160px}',
    slides: [
      { titulo: 'Como ler uma transição "a, b → c"',
        html: apSVG({ e01: '1:hl 2:-hl', e11: '2:hl 3:-hl', e12: '3:hl 4:-hl', e22: '3:hl 4:-hl', e23: '4:hl' }) +
          msgs(['Cada transição tem três partes: <b>lê da fita</b>, <b>desempilha do topo</b> → <b>empilha</b>. ε significa "nada".',
            '<span class="mono">ε, ε → $</span>: não lê, não desempilha, empilha $ (marca o fundo da pilha).',
            '<span class="mono">a, ε → a</span>: lê a e empilha a (push). Um a na pilha para cada a lido.',
            '<span class="mono">b, a → ε</span>: lê b e desempilha um a (pop). Só acontece se o topo for a.',
            '<span class="mono">ε, $ → ε</span>: se o topo é $, a pilha "esvaziou": vai para o estado final q3.']),
        notas: 'O AP é um AFN com uma pilha ilimitada, mas só o topo é acessível. δ: Q × Σε × Γε → 𝓟(Q × Γε). O símbolo $ é a convenção da literatura para o fundo da pilha (o JFLAP usa Z).' },
      { titulo: 'aabb: a pilha sobe e desce',
        html: apSVG(stAabb) +
          '<div class="lado"><div>' +
          '<div class="fita"><span class="cel" data-s-cls="2:hl 3:-hl 3:ok">a</span><span class="cel" data-s-cls="3:hl 4:-hl 4:ok">a</span><span class="cel" data-s-cls="4:hl 5:-hl 5:ok">b</span><span class="cel" data-s-cls="5:hl 6:-hl 6:ok">b</span></div>' +
          '<p class="muted peq">fita</p></div>' +
          '<div><div class="pilha"><span class="cel warn" data-s="1" data-s-out="6">$</span><span class="cel hl" data-s="2" data-s-out="5">a</span><span class="cel hl" data-s="3" data-s-out="4">a</span></div><p class="muted peq">pilha (topo em cima)</p></div></div>' +
          msgs(['Início em q0, pilha vazia, nada lido.',
            'ε, ε → $: empilha o marcador de fundo e vai para q1.',
            'Lê o 1º a e empilha a. Pilha: $ a.',
            'Lê o 2º a e empilha a. Pilha: $ a a.',
            'Lê o 1º b, desempilha um a e vai para q2. Pilha: $ a.',
            'Lê o 2º b, desempilha o último a. Pilha: $.',
            'Topo é $: ε, $ → ε leva a q3. Fita lida e estado final ⇒ <span class="pill ok">ACEITA</span>']),
        notas: 'Cada a lido vira um a na pilha; cada b lido apaga um. Se os números baterem, o $ volta ao topo exatamente quando a fita acaba. É assim que o AP "conta" sem limite: a altura da pilha é o contador.' },
      { titulo: 'aab: sobra um a na pilha',
        html: apSVG({ q0: '0:hl 1:-hl', q1: '1:hl 4:-hl', q2: '4:hl 5:-hl 5:err', e01: '1:hl 2:-hl', e11: '2:hl 4:-hl', e12: '4:hl 5:-hl' }) +
          '<div class="lado"><div>' +
          '<div class="fita"><span class="cel" data-s-cls="2:hl 3:-hl 3:ok">a</span><span class="cel" data-s-cls="3:hl 4:-hl 4:ok">a</span><span class="cel" data-s-cls="4:hl 5:-hl 5:ok">b</span></div>' +
          '<p class="muted peq">fita</p></div>' +
          '<div><div class="pilha"><span class="cel warn" data-s="1">$</span><span class="cel hl" data-s="2" data-s-cls="5:err">a</span><span class="cel hl" data-s="3" data-s-out="4">a</span></div><p class="muted peq">pilha (topo em cima)</p></div></div>' +
          msgs(['Início em q0.',
            'ε, ε → $.',
            'Lê a, empilha a.',
            'Lê a, empilha a.',
            'Lê b, desempilha a. Estado q2, pilha: $ a.',
            'A fita acabou, mas o topo é a (não $): a transição ε, $ → ε não pode ser usada. Não há mais movimentos; q2 não é final ⇒ <span class="pill err">REJEITA</span>']),
        notas: 'Rejeitar num AP significa: nenhum ramo de computação termina a leitura da fita num estado final. Aqui o único ramo para em q2 com um a sobrando. Com abb aconteceria o contrário: o $ apareceria no topo com um b ainda não lido.' },
      { titulo: 'Onde a pilha não basta',
        html: '<div class="cols">' +
          '<div data-s="1"><b>0ⁿ1²ⁿ</b> <span class="pill ok">LLC</span><br>empilhe dois X por 0 (um estado auxiliar com ε, ε → X) e desempilhe um X por 1.</div>' +
          '<div data-s="2"><b>wwᴿ</b> <span class="pill ok">LLC</span><br>empilhe a 1ª metade, chute o meio (ε, ε → ε) e compare: a pilha devolve a metade ao contrário — exatamente o que wᴿ pede.</div>' +
          '<div data-s="3"><b>aⁿbⁿcⁿ</b> <span class="pill err">não LLC</span><br>a pilha é gasta casando a com b; não sobra nada para conferir os c.</div>' +
          '<div data-s="4"><b>ww</b> <span class="pill err">não LLC</span><br>a pilha devolve a 1ª metade invertida; para comparar na mesma ordem seria preciso uma segunda pilha.</div>' +
          '</div>',
        notas: 'A regra de ouro: uma pilha casa estruturas aninhadas (o último que entra é o primeiro que sai). Comparações cruzadas ou cópias na mesma ordem ficam fora das LLCs e são o território da máquina de Turing (e, no compilador, da análise semântica).' }
    ] }
  );
})();

/* ===================== QUESTÕES (banco objetivo) ===================== */
window.DATA.programacao.questoes.push(
  { id: 'prog-q01', semana: 1, topico: 'Alfabetos, cadeias e linguagens', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>No projeto TAPI, cada botão de peça envia um único caractere ao módulo de controle: <code>a</code> (meia), <code>b</code> (calça) ou <code>c</code> (camisa). Assim, o alfabeto da comunicação é Σ = {a, b, c}. Para testar o firmware, a equipe quer gerar <b>todas</b> as cadeias de Σ* com comprimento <b>no máximo 2</b>, incluindo o caso em que nenhum botão é apertado.</p><p>Quantas cadeias a equipe precisa gerar?</p>`,
    alternativas: ['6', '9', '12', '13', '27'],
    correta: 3,
    comentarios: [
      'Errada. 6 = 3 × 2 multiplica o tamanho do alfabeto pelo comprimento máximo; não é assim que se conta cadeias. Cada posição tem 3 escolhas independentes, então o número cresce como potência.',
      'Errada. 9 = |Σ²| conta só as cadeias de comprimento exatamente 2; faltam as de comprimento 1 (a, b, c) e a cadeia vazia.',
      'Errada. 12 = |Σ¹| + |Σ²| = 3 + 9 é o erro de esquecer ε. "Nenhum botão apertado" é a cadeia vazia, que pertence a Σ* (Σ⁰ = {ε}). 12 seria a resposta se a pergunta fosse sobre Σ⁺.',
      'Correta. |Σ⁰| + |Σ¹| + |Σ²| = 1 + 3 + 9 = 13. Σ⁰ = {ε} tem um elemento (a cadeia vazia), Σ¹ = {a, b, c} tem 3 e Σ² tem 3² = 9.',
      'Errada. 27 = 3³ = |Σ³|, o número de cadeias de comprimento 3. Confunde "comprimento até 2" com a potência seguinte.'
    ],
    comentario: 'Σᵏ tem |Σ|ᵏ cadeias. Σ* = Σ⁰ ∪ Σ¹ ∪ Σ² ∪ … inclui ε; Σ⁺ = Σ* − {ε} não inclui. Pegadinha clássica: |Σ⁰| = 1, não 0, porque Σ⁰ = {ε} e não ∅.' },

  { id: 'prog-q02', semana: 1, topico: 'Autômatos finitos', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>O simulador de AFD visto em aula foi usado com a tabela de transição abaixo (F = {q2}):</p>
<pre><code>def afd(delta, q0, F, cadeia):
    estado = q0
    for pos in range(len(cadeia)):
        c = cadeia[pos]
        estado = delta[estado][c]
    return estado in F

delta = {'q0': {'a': 'q1', 'b': 'q0'},
         'q1': {'a': 'q1', 'b': 'q2'},
         'q2': {'a': 'q1', 'b': 'q0'}}

print([afd(delta, 'q0', ['q2'], w) for w in ['ab', 'aab', 'abb', '', 'bab']])</code></pre>
<p>Qual é a saída do programa?</p>`,
    alternativas: [
      '<code>[True, True, True, False, True]</code>',
      '<code>[True, True, False, False, True]</code>',
      '<code>[True, False, False, False, True]</code>',
      '<code>[True, True, False, True, True]</code>',
      '<code>[True, True, False, False, False]</code>'
    ],
    correta: 1,
    comentarios: [
      'Errada. Marca <code>abb</code> como aceita, raciocinando "contém ab". Mas o AFD lê até o fim: q0 →a→ q1 →b→ q2 →b→ q0, e q0 ∉ F. Esse autômato reconhece cadeias que <b>terminam</b> em ab, não que contêm ab.',
      'Correta. ab: q0→q1→q2 (aceita). aab: q0→q1→q1→q2 (aceita). abb: …→q2→q0 (rejeita). ε: o laço não executa, o estado fica q0 ∉ F (rejeita). bab: q0→q0→q1→q2 (aceita). A linguagem é {w ∈ {a,b}* | w termina em ab}.',
      'Errada. Rejeita <code>aab</code>, como se um segundo a "estragasse" a leitura. Porém δ(q1, a) = q1: ler outro a continua no estado "último símbolo foi a", e o b final leva a q2.',
      'Errada. Aceita a cadeia vazia. Com ε o <code>for</code> não roda nenhuma vez e a função devolve <code>q0 in F</code>, que é False. ε só é aceita quando o estado inicial é final.',
      'Errada. Rejeita <code>bab</code>, talvez achando que a cadeia precisa começar com a. δ(q0, b) = q0 simplesmente descarta o b inicial; o sufixo ab leva a q2.'
    ],
    comentario: 'Simule símbolo a símbolo e só decida no fim: aceitar exige ler a cadeia toda e parar em estado final. Passar por q2 no meio da leitura não conta.' },

  { id: 'prog-q03', semana: 1, topico: 'Autômatos finitos', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Uma colega está revisando conceitos de autômatos finitos determinísticos (AFD) para a ponderada e escreveu as afirmações abaixo.</p>
<p>I. Como no AFD a função de transição é δ: Q × Σ → Q, todo par (estado, símbolo) precisa ter exatamente um destino; por isso, o diagrama completo costuma incluir um estado de erro (<i>trap state</i>), que leva a si mesmo com qualquer símbolo.</p>
<p>II. Um AFD aceita uma cadeia se, em algum momento da leitura, ele passar por um estado final, mesmo que termine em um estado não final.</p>
<p>III. Toda linguagem com um número finito de cadeias é regular.</p>
<p>IV. A linguagem L = {aⁿbⁿ | 1 ≤ n ≤ 1000} é regular.</p>
<p>É correto o que se afirma em:</p>`,
    alternativas: ['I e II, apenas.', 'I e III, apenas.', 'II e IV, apenas.', 'I, II e III, apenas.', 'I, III e IV, apenas.'],
    correta: 4,
    comentarios: [
      'Errada. I está certa, mas II está errada: a aceitação depende do estado em que o AFD está quando termina de ler a cadeia toda. Passar por um estado final no meio não basta.',
      'Errada. I e III estão certas, mas IV também está. Quem descarta IV costuma reagir a "aⁿbⁿ" como se fosse sempre não regular, sem notar o limite n ≤ 1000.',
      'Errada. II está errada (só vale o estado final ao fim da leitura) e deixa de fora I e III, que estão certas.',
      'Errada. Inclui II, que está errada. Pelos slides, a cadeia é aceita quando todos os símbolos foram lidos e, ao mesmo tempo, o autômato parou em um estado final.',
      'Correta. I: δ é uma função total Q × Σ → Q, e o estado de erro absorve as leituras que nunca mais podem levar à aceitação. III: está nos slides, pois dá para montar um caminho de estados para cada cadeia. IV: com n limitado a 1000, L tem 1000 cadeias, logo é finita e portanto regular. aⁿbⁿ só deixa de ser regular quando n é ilimitado.'
    ],
    comentario: 'O que torna aⁿbⁿ não regular é precisar de memória ilimitada para contar os a. Se a contagem é limitada, um número finito de estados dá conta.' },

  { id: 'prog-q04', semana: 1, topico: 'Autômatos finitos', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>O AFN dos slides para L = {w ∈ {0,1}* | w contém 11 ou 101 como subcadeia} tem estado inicial q1, F = {q4} e a tabela:</p>
<div class="tabela-rolavel"><table><tr><th>δ</th><th>0</th><th>1</th><th>ε</th></tr>
<tr><td>q1</td><td>{q1}</td><td>{q1, q2}</td><td>∅</td></tr>
<tr><td>q2</td><td>{q3}</td><td>∅</td><td>{q3}</td></tr>
<tr><td>q3</td><td>∅</td><td>{q4}</td><td>∅</td></tr>
<tr><td>q4</td><td>{q4}</td><td>{q4}</td><td>∅</td></tr></table></div>
<p>Simule o AFN acompanhando o conjunto de estados ativos, sempre incluindo os estados alcançáveis por transições ε. Qual é o conjunto de estados ativos depois de ler a cadeia <code>010</code>, e a cadeia <code>0101</code> é aceita?</p>`,
    alternativas: [
      '{q1, q3}; <code>0101</code> é aceita.',
      '{q1, q2, q3}; <code>0101</code> é aceita.',
      '{q1, q3}; <code>0101</code> é rejeitada, pois não contém 11.',
      '{q1}; <code>0101</code> é rejeitada.',
      '{q3}; <code>0101</code> é aceita.'
    ],
    correta: 0,
    comentarios: [
      'Correta. Início {q1}. Lendo 0: {q1}. Lendo 1: {q1, q2} e, pela ε de q2, {q1, q2, q3}. Lendo 0: q1→q1, q2→q3, q3 não tem saída com 0, então {q1, q3}. Lendo o último 1: q1→{q1, q2}, q3→q4, e o fecho ε acrescenta q3, dando {q1, q2, q3, q4}. Contém q4, então aceita (0101 contém 101).',
      'Errada. {q1, q2, q3} é o conjunto depois de "01", não de "010". Ao ler o último 0, q2 vai para q3, q3 não tem transição com 0 (o ramo morre) e q2 não se mantém.',
      'Errada. O conjunto está certo, mas a conclusão não: a linguagem aceita 11 <b>ou</b> 101, e 0101 contém 101. Pelo menos um ramo chega a q4.',
      'Errada. Esquece os ramos abertos pelo não determinismo: ler 1 em q1 leva a {q1, q2}, e daí a ε leva a q3. Um AFN mantém todos os ramos vivos ao mesmo tempo.',
      'Errada. Descarta q1, mas q1 tem laço com 0 e com 1 (δ(q1, 0) = {q1}), então ele continua ativo o tempo todo. É o ramo que "espera" o início da subcadeia.'
    ],
    comentario: 'Simular um AFN equivale a percorrer a árvore de possibilidades em largura: guarde o conjunto de estados ativos e aplique o fecho ε depois de cada símbolo. É a mesma ideia da construção por subconjuntos (AFN → AFD).' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-q05', semana: 1, topico: 'Autômatos finitos', dificuldade: 'fácil', formato: 'assercao-razao',
    enunciado: `<p>Ao projetar o reconhecedor de comandos do TAPI, a equipe desenhou primeiro um AFN, que é mais fácil de escrever, e depois discutiu se precisaria de um modelo "mais poderoso" para alguma linguagem regular. Avalie as asserções a seguir e a relação proposta entre elas.</p>
<p>I. AFNs e AFDs têm o mesmo poder computacional: toda linguagem reconhecida por algum AFN também é reconhecida por algum AFD.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. A função de transição de um AFN devolve um conjunto de estados, isto é, um elemento de 𝓟(Q), e, como 𝓟(Q) é finito (|𝓟(Q)| = 2<sup>|Q|</sup>), é possível construir um AFD cujos estados representam esses conjuntos.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 0,
    comentarios: [
      'Correta. I é a equivalência AFN = AFD dos slides. II dá o motivo: um AFD pode ter um estado para cada conjunto de estados ativos do AFN (construção por subconjuntos). Como há no máximo 2<sup>|Q|</sup> conjuntos, o AFD resultante continua finito. É exatamente isso que prova I.',
      'Errada. As duas são verdadeiras, mas II não é um fato solto: é a razão de I. A finitude de 𝓟(Q) garante que o AFD da construção por subconjuntos tem um número finito de estados.',
      'Errada. II é verdadeira: δ: Q × Σε → 𝓟(Q) está na definição formal, e |𝓟(A)| = 2<sup>|A|</sup> também está nos slides.',
      'Errada. I é verdadeira. O não determinismo deixa o AFN mais fácil de desenhar, mas não o deixa reconhecer linguagens que um AFD não reconheça: os dois reconhecem exatamente as linguagens regulares.',
      'Errada. As duas asserções estão nos slides: a equivalência AFN = AFD e a definição de δ com o conjunto das partes.'
    ],
    comentario: 'O AFN é mais cômodo de escrever, mas não é mais poderoso. O preço da conversão é que o AFD pode ter até 2ⁿ estados.' },

  { id: 'prog-q06', semana: 1, topico: 'Autômato de pilha', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>O AP dos slides para {aⁿbⁿ | n ≥ 1} usa a notação "símbolo lido, desempilha → empilha" e o marcador $ no fundo da pilha: ε, ε → $ no início; a, ε → A para cada a; b, A → ε para cada b; e ε, $ → ε para ir ao estado final.</p>
<p>Deseja-se adaptar a ideia para L = {0ⁿ1²ⁿ | n ≥ 1}, cujas cadeias incluem <code>011</code> e <code>001111</code>. Qual estratégia produz um AP que reconhece <b>exatamente</b> L?</p>`,
    alternativas: [
      'Empilhar um X para cada 0 lido e desempilhar dois X para cada 1 lido; aceitar quando o $ voltar ao topo com a fita toda lida.',
      'Para cada 0 lido, empilhar dois X (o segundo com uma transição ε, ε → X saindo de um estado auxiliar); para cada 1 lido, desempilhar um X; aceitar quando o $ voltar ao topo com a fita toda lida.',
      'Não é possível construir um AP para L, pois seria necessário contar os 0 duas vezes, o que exige uma segunda pilha.',
      'Empilhar um X para cada 0 lido e desempilhar um X para cada 1 lido; aceitar quando o $ voltar ao topo com a fita toda lida.',
      'Empilhar os símbolos lidos, "chutar" de forma não determinística o meio da cadeia e, a partir daí, desempilhar comparando cada símbolo lido com o topo.'
    ],
    correta: 1,
    comentarios: [
      'Errada. Desempilhar dois X por 1 exige o dobro de 0 em relação aos 1: aceitaria 0²ⁿ1ⁿ (ex.: <code>001</code>) e rejeitaria <code>011</code>. A proporção ficou invertida.',
      'Correta. Cada 0 deixa dois X na pilha, então depois de n zeros há 2n X. Cada 1 consome um, e o $ só volta ao topo depois de exatamente 2n uns. Como uma transição empilha um símbolo só, o segundo X vem de um estado auxiliar com ε, ε → X.',
      'Errada. L é livre de contexto (está nos exercícios dos slides). Uma pilha só basta, porque a comparação é aninhada: o último X empilhado é o primeiro consumido. A segunda pilha seria necessária para ww, não aqui.',
      'Errada. Esse é o AP de 0ⁿ1ⁿ: aceitaria <code>01</code> e rejeitaria <code>011</code>, pois depois do primeiro 1 o $ já estaria no topo com um 1 ainda na fita.',
      'Errada. Essa é a estratégia de wwᴿ (palíndromos de tamanho par). Ela compara símbolos iguais em ordem invertida e rejeitaria <code>011</code>, que não é palíndromo.'
    ],
    comentario: 'Num AP, a proporção entre empilhar e desempilhar define a relação entre as contagens. Para k·n símbolos no fim, empilhe k marcas por símbolo inicial, usando estados auxiliares com ε, pois cada transição empilha um símbolo só.' },

  { id: 'prog-q07', semana: 1, topico: 'Autômato de pilha', dificuldade: 'difícil', formato: 'afirmativas',
    enunciado: `<p>Um autômato de pilha (AP) é a 6-upla M = (Q, Σ, Γ, δ, q0, F), com δ: Q × Σε × Γε → 𝓟(Q × Γε). Considere as afirmações:</p>
<p>I. A transição "ε, ε → ε" não lê a fita, não desempilha e não empilha nada, e por isso se comporta como uma transição ε de um AFN.</p>
<p>II. Toda linguagem livre de contexto é reconhecida por algum AP determinístico; o não determinismo serve só para simplificar o desenho.</p>
<p>III. Para L = {wwᴿ | w ∈ {a,b}*}, o AP empilha a primeira metade, "chuta" de forma não determinística onde fica o meio e, a partir daí, desempilha comparando cada símbolo lido com o topo.</p>
<p>IV. {aⁿbⁿcⁿ | n ≥ 1} é reconhecida por um AP que empilha um A para cada a; para cada b, usa a transição b, A → B (desempilha um A e empilha um B); e, para cada c, usa c, B → ε.</p>
<p>É correto o que se afirma em:</p>`,
    alternativas: ['I, apenas.', 'II e IV, apenas.', 'I, II e III, apenas.', 'I e III, apenas.', 'I, III e IV, apenas.'],
    correta: 3,
    comentarios: [
      'Errada. I está certa, mas III também: é a construção dos slides para wwᴿ ("o não determinismo foi útil para chutar onde fica o meio").',
      'Errada. As duas estão erradas. II contradiz os slides: APs determinísticos não reconhecem todas as LLCs. IV falha na simulação: com aabbcc o AP já trava no segundo b (veja o comentário da alternativa E).',
      'Errada. Inclui II. Os slides dizem que existem APs determinísticos, mas que eles <b>não</b> reconhecem todas as LLCs. wwᴿ é o exemplo típico: sem chutar o meio, não há como saber quando começar a desempilhar.',
      'Correta. I descreve a transição que não mexe em nada, análoga à ε do AFN. III é a construção não determinística de wwᴿ. II é falsa (APs determinísticos são menos poderosos) e IV é falsa (aⁿbⁿcⁿ não é livre de contexto).',
      'Errada. IV parece engenhosa, mas não funciona. Com aabbcc a pilha fica $AA. O primeiro b troca o topo: $AB. No segundo b o topo é B, não A, e a transição b, A → B não se aplica: o AP trava. A pilha só dá acesso ao topo, então não há como "trocar" os A que estão embaixo. aⁿbⁿcⁿ não é LLC.'
    ],
    comentario: 'Num AP, só o topo da pilha é acessível. Uma pilha resolve uma comparação aninhada (aⁿbⁿ, wwᴿ). Duas comparações encadeadas (aⁿbⁿcⁿ) ou uma cópia na mesma ordem (ww) já estão fora das LLCs.' },

  { id: 'prog-q08', semana: 1, topico: 'Hierarquia de Chomsky', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Considere as linguagens:</p>
<ul><li>L1 = {w ∈ {0,1}* | w termina em 0}</li>
<li>L2 = {aⁿbᵐcᵏ | n, m ≥ 0 e k = n + m}</li>
<li>L3 = {ww | w ∈ {a,b}*}</li></ul>
<p>Classifique cada uma no nível <b>mais restrito</b> da hierarquia de Chomsky a que ela pertence.</p>`,
    alternativas: [
      'L1 regular; L2 sensível ao contexto (não LLC); L3 livre de contexto.',
      'L1 regular; L2 regular; L3 livre de contexto.',
      'L1 livre de contexto (não regular); L2 livre de contexto; L3 sensível ao contexto.',
      'L1 regular; L2 livre de contexto; L3 livre de contexto, pois é análoga a wwᴿ.',
      'L1 regular; L2 livre de contexto (não regular); L3 sensível ao contexto (não LLC).'
    ],
    correta: 4,
    comentarios: [
      'Errada. Inverte L2 e L3. L2 é LLC: basta empilhar um símbolo por a e por b e desempilhar um por c. L3 = ww é que não é LLC.',
      'Errada. L2 não é regular: exige contar a + b e conferir com os c, o que precisa de memória ilimitada (como aⁿbⁿ). Um AFD não faz isso.',
      'Errada. L1 é regular: um AFD com dois estados ("último símbolo foi 0" ou não) a reconhece, e ela é um dos exemplos de regular nos slides. Toda regular também é LLC, mas a pergunta pede o nível mais restrito.',
      'Errada. ww não é análoga a wwᴿ. A pilha devolve a primeira metade invertida, o que serve para wᴿ, mas para comparar na mesma ordem (ww) seria preciso uma segunda pilha. Os slides citam ww como não LLC.',
      'Correta. L1: AFD de dois estados, logo regular. L2: um AP empilha uma marca por a e por b e desempilha uma por c (LLC, e não regular porque exige contagem ilimitada). L3: ww aparece nos slides no nível sensível ao contexto, porque a pilha inverte a ordem.'
    ],
    comentario: 'Roteiro para classificar: (1) dá para decidir com memória finita? Então é regular. (2) As comparações são aninhadas, do tipo "último que entra, primeiro que sai"? Então é LLC. (3) Há comparações cruzadas, cópia na mesma ordem ou produto (ww, aⁿbⁿcⁿ, k = n·m)? Então é sensível ao contexto.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-q09', semana: 1, topico: 'Lema do bombeamento', dificuldade: 'difícil', formato: 'assercao-razao',
    enunciado: `<p>Para justificar que o reconhecedor de "abre e fecha bloco" da DSL não pode ser um AFD, um aluno escreveu:</p>
<p>I. A linguagem L = {aⁿbⁿ | n ≥ 1} não é regular.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. O lema do bombeamento garante que, se uma linguagem satisfaz as condições do lema (existe um p tal que toda cadeia de comprimento ≥ p pode ser escrita como xyz, com |xy| ≤ p e |y| ≥ 1, e xyⁱz pertence à linguagem para todo i ≥ 0), então ela é regular.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 2,
    comentarios: [
      'Errada. II é falsa, então não pode justificar I. O lema dá uma condição necessária, não suficiente, para uma linguagem ser regular.',
      'Errada. Para B, II precisaria ser verdadeira. Ela inverte o sentido do lema: "regular ⇒ bombeável" é o teorema, e "bombeável ⇒ regular" não vale (existem linguagens não regulares que satisfazem as condições).',
      'Correta. I é verdadeira (está nos slides: seria preciso memória ilimitada para contar os a). II é falsa: o lema diz "se L é regular, então toda cadeia longa pode ser bombeada". Ele serve para provar que uma linguagem <b>não</b> é regular, por contradição: com w = aᵖbᵖ, como |xy| ≤ p, y só tem a; bombear (i = 2) deixa mais a que b, e a cadeia sai de L.',
      'Errada. I é verdadeira. aⁿbⁿ com n ilimitado é o exemplo clássico de não regular, tanto nos slides quanto na prova pelo lema.',
      'Errada. I é verdadeira. Só II está errada, porque troca o sentido da implicação.'
    ],
    comentario: 'O lema do bombeamento é uma implicação: L regular ⇒ L bombeável. Use a contrapositiva (não bombeável ⇒ não regular) para provar que algo NÃO é regular. Mostrar que uma linguagem é bombeável não prova que ela é regular; para isso, construa um AFD, um AFN ou uma expressão regular.' },

  { id: 'prog-q10', semana: 3, topico: 'Análise léxica', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Na dinâmica da aula de análise léxica, a tabela de tokens era:</p>
<div class="tabela-rolavel"><table><tr><th>Lexema</th><td>=</td><td>(</td><td>)</td><td>+ −</td><td>* /</td><td>&gt; &lt;</td><td>;</td><td>[abcxyz]</td><td>[0-9]</td></tr>
<tr><th>Tipo</th><td>ATRIBUICAO</td><td>ABREPAR</td><td>FECHAPAR</td><td>OPSOMA</td><td>OPMUL</td><td>OPREL</td><td>PONTOVIRGULA</td><td>IDENTIFICADOR</td><td>INTEIRO</td></tr></table></div>
<p>Qual é a sequência de <b>tipos de token</b> gerada para a linha <code>x = (y + 2) * z;</code>?</p>`,
    alternativas: [
      'IDENTIFICADOR OPREL ABREPAR IDENTIFICADOR OPSOMA INTEIRO FECHAPAR OPMUL IDENTIFICADOR PONTOVIRGULA',
      'IDENTIFICADOR ATRIBUICAO IDENTIFICADOR OPSOMA INTEIRO OPMUL IDENTIFICADOR PONTOVIRGULA',
      'IDENTIFICADOR ATRIBUICAO ABREPAR IDENTIFICADOR OPSOMA INTEIRO FECHAPAR OPMUL IDENTIFICADOR PONTOVIRGULA',
      'IDENTIFICADOR ATRIBUICAO ABREPAR IDENTIFICADOR OPSOMA INTEIRO FECHAPAR OPSOMA IDENTIFICADOR PONTOVIRGULA',
      'Nenhuma: o analisador léxico deve gerar erro, porque y e z não foram declaradas antes do uso.'
    ],
    correta: 2,
    comentarios: [
      'Errada. Classifica = como operador relacional. Na tabela, = é ATRIBUICAO. A comparação de igualdade (==) seria outro lexema.',
      'Errada. Omite os parênteses. Para o léxico, ( e ) são lexemas como os outros e geram ABREPAR e FECHAPAR. É o analisador sintático que usa esses tokens para montar a estrutura (e a AST pode descartá-los depois).',
      'Correta. Dez lexemas, dez tokens: x (IDENTIFICADOR), = (ATRIBUICAO), ( (ABREPAR), y (IDENTIFICADOR), + (OPSOMA), 2 (INTEIRO), ) (FECHAPAR), * (OPMUL), z (IDENTIFICADOR), ; (PONTOVIRGULA).',
      'Errada. Classifica * como OPSOMA. Na tabela, + e − são OPSOMA, e * e / são OPMUL. Separar os dois grupos é o que permite à gramática dar precedência maior à multiplicação.',
      'Errada. Verificar se uma variável foi declarada ou inicializada é tarefa da análise semântica, com a tabela de símbolos. O léxico só verifica se cada lexema pertence à linguagem e o classifica.'
    ],
    comentario: 'Lexema é o pedaço de texto ("y"), tipo de token é a classe (IDENTIFICADOR) e token é o par ou a tupla 〈tipo, valor, linha〉. O léxico trabalha lexema a lexema e não olha estrutura nem significado.' },

  { id: 'prog-q11', semana: 3, topico: 'Análise léxica', dificuldade: 'média', formato: 'assercao-razao',
    enunciado: `<p>Os slides mostram a linha abaixo, em que todos os lexemas (if, else, for, true, operadores, identificadores e inteiros) pertencem à linguagem:</p>
<pre><code>x = if 1 &gt;= 2 = x+3 else x + % 2 * y true for</code></pre>
<p>I. Essa linha passa pela análise léxica sem erro, gerando uma lista de tokens.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. O analisador léxico trata o código como uma linguagem regular: verifica se cada lexema pertence à linguagem e o classifica, sem verificar a ordem dos tokens, que é papel da análise sintática.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 0,
    comentarios: [
      'Correta. I: a linha pertence a Σ* (com Σ = conjunto de lexemas válidos), ou seja, está lexicamente correta, embora sintaticamente errada. II é a razão: o léxico se comporta como um grande autômato finito que reconhece palavras, e quem verifica a estrutura (a ordem) é o sintático, que trata os tokens como uma LLC.',
      'Errada. II não é um fato paralelo: é exatamente o que explica I. A linha só passa no léxico porque ele não olha a ordem dos tokens.',
      'Errada. II é verdadeira. É a divisão de tarefas dos slides: léxico = linguagem regular, sintático = livre de contexto, semântico = sensível ao contexto.',
      'Errada. I é verdadeira. A linha não tem nenhum lexema inválido: "lexicamente certo, sintaticamente errado" é o ponto do exemplo nos slides.',
      'Errada. As duas são verdadeiras. Quem acha que o léxico rejeita essa linha está atribuindo a ele o papel da análise sintática.'
    ],
    comentario: 'Cada fase enxerga a linguagem num nível da hierarquia de Chomsky: o léxico como regular (palavras), o sintático como LLC (estrutura) e o semântico como sensível ao contexto (significado, com tabela de símbolos).' },

  { id: 'prog-q12', semana: 3, topico: 'Análise léxica', dificuldade: 'difícil', formato: 'codigo',
    enunciado: `<p>Uma linguagem <i>case sensitive</i> tem as palavras reservadas <code>if</code> e <code>while</code> (minúsculas). Seu analisador léxico, que usa a classe <code>Token</code> dos slides (<code>__repr__</code> imprime <code>(tipo valor linha)</code>), é:</p>
<pre><code>PALAVRAS = {'if': 'IF', 'while': 'WHILE'}

def lexer(codigo):
    tokens, i, linha = [], 0, 1
    while i &lt; len(codigo):
        c = codigo[i]
        if c == '\\n':
            linha += 1; i += 1
        elif c == ' ':
            i += 1
        elif c.isdigit():
            j = i
            while j &lt; len(codigo) and codigo[j].isdigit(): j += 1
            tokens.append(Token('INTEIRO', codigo[i:j], linha)); i = j
        elif c.isalpha():
            j = i
            while j &lt; len(codigo) and codigo[j].isalnum(): j += 1
            lex = codigo[i:j]
            tokens.append(Token(PALAVRAS.get(lex, 'ID'), lex, linha)); i = j
        elif c == '=':
            if codigo[i+1:i+2] == '=':
                tokens.append(Token('OPREL', '==', linha)); i += 2
            else:
                tokens.append(Token('ATRIB', '=', linha)); i += 1
        else:
            raise Exception(f'Erro léxico: {c!r} na linha {linha}')
    return tokens

print(lexer("IF x == 2x\\nwhile1 = 3"))</code></pre>
<p>Qual é a saída?</p>`,
    alternativas: [
      '<code>Exception: Erro léxico: \'x\' na linha 1</code>, pois <code>2x</code> não é um lexema válido.',
      '<code>[(ID IF 1), (ID x 1), (OPREL == 1), (INTEIRO 2 1), (ID x 1), (ID while1 2), (ATRIB = 2), (INTEIRO 3 2)]</code>',
      '<code>[(IF IF 1), (ID x 1), (OPREL == 1), (INTEIRO 2 1), (ID x 1), (ID while1 2), (ATRIB = 2), (INTEIRO 3 2)]</code>',
      '<code>[(ID IF 1), (ID x 1), (OPREL == 1), (INTEIRO 2 1), (ID x 1), (WHILE while 2), (INTEIRO 1 2), (ATRIB = 2), (INTEIRO 3 2)]</code>',
      '<code>[(ID IF 1), (ID x 1), (ATRIB = 1), (ATRIB = 1), (INTEIRO 2 1), (ID x 1), (ID while1 2), (ATRIB = 2), (INTEIRO 3 2)]</code>'
    ],
    correta: 1,
    comentarios: [
      'Errada. Esse código não trata <code>2x</code> como lexema inválido. O laço de dígitos para no x e gera INTEIRO 2; na volta seguinte, o x vira ID. É a outra escolha que os slides descrevem: "um inteiro seguido de um identificador", e o erro fica para o analisador sintático.',
      'Correta. "IF" não está em PALAVRAS (a busca diferencia maiúsculas), então vira ID. "==" é lido de uma vez como OPREL. "2x" gera INTEIRO 2 e ID x. O \\n incrementa a linha. "while1" é consumido inteiro pelo laço isalnum e, como não é exatamente "while", vira ID. Depois vêm ATRIB e INTEIRO 3, na linha 2.',
      'Errada. Em linguagem case sensitive, <code>IF</code> ≠ <code>if</code>. <code>PALAVRAS.get("IF", "ID")</code> devolve "ID". Os slides dão este exemplo: IF pode ser um identificador válido.',
      'Errada. O laço <code>while … isalnum()</code> consome letras e dígitos até o fim do lexema (casamento mais longo), então "while1" é um lexema só, e não é palavra reservada. Os slides citam whiles, whille e if2 como identificadores.',
      'Errada. O código olha o próximo caractere (<code>codigo[i+1:i+2] == "="</code>) e, achando outro =, gera um único OPREL "==" e avança 2. Ler == como duas atribuições é o erro de quem não faz lookahead em lexemas com |w| > 1.'
    ],
    comentario: 'A detecção de erros léxicos depende da implementação: casamento mais longo (while1 vira um só ID), lookahead para lexemas de 2 caracteres (==) e sensibilidade a maiúsculas decidem o que vira token e o que vira erro.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-q13', semana: 3, topico: 'Gramáticas', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Considere a gramática G = ({S}, {a, b}, R, S), com as regras:</p>
<pre><code>S -&gt; aSa | bSb | ε</code></pre>
<p>Gerando algumas cadeias (ε, aa, bb, abba, baab, aabbaa…), qual linguagem G gera?</p>`,
    alternativas: [
      'Todos os palíndromos sobre {a, b}.',
      '{ww | w ∈ {a,b}*}',
      '{aⁿbⁿ | n ≥ 0}',
      '{wwᴿ | w ∈ {a,b}*}, isto é, os palíndromos de comprimento par.',
      '{a, b}*, todas as cadeias sobre {a, b}.'
    ],
    correta: 3,
    comentarios: [
      'Errada. Palíndromos de comprimento ímpar, como <code>a</code> ou <code>aba</code>, não são gerados: cada regra acrescenta dois símbolos, e a derivação termina com ε. Seria preciso também S → a | b.',
      'Errada. ww repete a primeira metade na mesma ordem (ex.: abab). G gera abba, que não é da forma ww, e não gera abab. Além disso, ww nem é livre de contexto.',
      'Errada. aⁿbⁿ seria gerada por S → aSb | ε. Em G, o símbolo à esquerda é sempre igual ao da direita (aSa, bSb), o que produz espelhamento, e não "a antes de b".',
      'Correta. Cada passo coloca o mesmo símbolo nas duas pontas, então a segunda metade é a primeira invertida. Sem regra para um símbolo central, o comprimento é sempre par. É o exemplo 4 dos slides, gerado pelo AP que "chuta o meio".',
      'Errada. Cadeias como <code>ab</code> não são geradas: as pontas são sempre iguais.'
    ],
    comentario: 'Gere 4 ou 5 cadeias e procure a invariante: que propriedade toda regra preserva? Aqui, o primeiro e o último símbolo são sempre iguais, e o comprimento cresce de 2 em 2.' },

  { id: 'prog-q14', semana: 3, topico: 'Gramáticas', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Para eliminar a ambiguidade das expressões aritméticas, os slides reescrevem a gramática assim:</p>
<pre><code>〈EXPR〉   -&gt; 〈EXPR〉 + 〈TERM〉 | 〈TERM〉
〈TERM〉   -&gt; 〈TERM〉 x 〈FACTOR〉 | 〈FACTOR〉
〈FACTOR〉 -&gt; (〈EXPR〉) | a</code></pre>
<p>Sobre a árvore sintática da cadeia <code>a x a + a</code> nessa gramática, é correto afirmar:</p>`,
    alternativas: [
      'A raiz usa EXPR → EXPR + TERM; o EXPR da esquerda deriva <code>a x a</code> (por EXPR → TERM e TERM → TERM x FACTOR) e o TERM da direita deriva <code>a</code>.',
      'A raiz usa EXPR → TERM, e o + aparece dentro da subárvore de TERM, abaixo do x.',
      'A raiz usa TERM → TERM x FACTOR, porque a multiplicação tem precedência maior e, por isso, fica no topo da árvore.',
      'Existem duas árvores possíveis, uma com o + e outra com o x mais perto da raiz, porque a cadeia mistura dois operadores.',
      'A raiz usa EXPR → EXPR + TERM; o EXPR da esquerda deriva só o primeiro <code>a</code>, e o TERM da direita deriva o restante, <code>a + a</code>, com o x acima dele.'
    ],
    correta: 0,
    comentarios: [
      'Correta. A raiz é sempre EXPR, e o único jeito de aparecer um + fora de parênteses é EXPR → EXPR + TERM. Tudo à esquerda do + (a x a) vem do EXPR filho, via TERM → TERM x FACTOR. O que está à direita (a) vem de TERM → FACTOR → a. O x fica mais fundo e por isso é avaliado antes: precedência maior.',
      'Errada. TERM só gera x, FACTOR, parênteses e a. Um + sem parênteses nunca nasce dentro de TERM. Foi assim que a gramática "travou" a precedência.',
      'Errada. A raiz é a variável inicial (EXPR), não TERM. E a intuição está invertida: na árvore, o operador de maior precedência fica mais <b>embaixo</b>, porque é calculado primeiro na pós-ordem. O de menor precedência fica mais perto da raiz.',
      'Errada. Isso valia para a gramática ambígua EXPR → EXPR + EXPR | EXPR x EXPR | (EXPR) | a. A versão com EXPR, TERM e FACTOR foi construída justamente para que cada cadeia tenha uma única árvore.',
      'Errada. Essa divisão nem corresponde à cadeia: em <code>a x a + a</code>, à esquerda do + está <code>a x a</code>, e não só um a. Além disso, TERM não gera + sem parênteses, então não poderia derivar <code>a + a</code>. Quem marca esta alternativa costuma estar pensando na cadeia <code>a + a x a</code>.'
    ],
    comentario: 'Numa gramática em camadas (EXPR, TERM, FACTOR), quanto menor a precedência do operador, mais perto da raiz ele fica. A recursão à esquerda (EXPR → EXPR + TERM) dá associatividade à esquerda.' },

  { id: 'prog-q15', semana: 3, topico: 'Gramáticas', dificuldade: 'difícil', formato: 'afirmativas',
    enunciado: `<p>Analise as afirmações sobre gramáticas livres de contexto (GLC):</p>
<p>I. A gramática <code>stmt -&gt; if expr then stmt | if expr then stmt else stmt | other</code> é ambígua, pois a cadeia <code>if E1 then if E2 then S1 else S2</code> tem duas árvores sintáticas: o else pode ficar ligado a qualquer um dos dois if.</p>
<p>II. Para toda GLC existe um AP que reconhece a mesma linguagem. Na construção, a pilha guarda a parte da forma sentencial ainda não casada: uma transição ε troca a variável do topo pelo lado direito de uma de suas regras, e a leitura de um terminal da fita desempilha esse mesmo terminal.</p>
<p>III. Toda linguagem livre de contexto é regular, pois toda gramática pode ser convertida em uma expressão regular equivalente.</p>
<p>IV. Reescrever a gramática de expressões em camadas (EXPR, TERM, FACTOR) elimina a ambiguidade, mas o preço é a linguagem perder cadeias como <code>a + a x a</code>, que passam a exigir parênteses.</p>
<p>É correto o que se afirma em:</p>`,
    alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'I, II e IV, apenas.', 'II, III e IV, apenas.'],
    correta: 2,
    comentarios: [
      'Errada. II também está correta: é o resultado dos slides "para toda GLC existe um AP que reconhece suas cadeias", com a construção que empilha os lados direitos das regras.',
      'Errada. I também está correta: o <i>dangling else</i> é o exemplo de ambiguidade dos slides.',
      'Correta. I: o else pode pertencer ao if interno ou ao externo, o que dá duas árvores. II: o AP simula derivações mais à esquerda na pilha (ε, A → lado direito; a, a → ε). III é falsa: vale o contrário, pois toda regular é LLC, mas aⁿbⁿ é LLC e não é regular. IV é falsa: a reescrita gera exatamente as mesmas cadeias, agora com uma única árvore para cada uma.',
      'Errada. IV é falsa. Os slides destacam que a nova gramática gera "todas as cadeias que criamos anteriormente", com uma única derivação. a + a x a continua sendo gerada, sem parênteses.',
      'Errada. III inverte a inclusão: as regulares estão contidas nas LLCs, e não o contrário. IV também é falsa. Só II está correta nessa combinação.'
    ],
    comentario: 'Desambiguar uma gramática muda a estrutura das árvores, não o conjunto de cadeias. E a relação entre as classes é: regulares ⊂ livres de contexto ⊂ sensíveis ao contexto.' },

  { id: 'prog-q16', semana: 4, topico: 'Características de linguagens', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Na DSL de rotinas do TAPI, a terapeuta escreve, por exemplo, <code>passo meia espera 60;</code>. A equipe decidiu que o compilador deve <b>recusar</b> o programa <code>passo meia espera meia;</code>, com a mensagem "espera exige um número de segundos", antes que a rotina seja enviada ao dispositivo da pessoa assistida.</p>
<p>Essa decisão de projeto favorece principalmente qual característica da linguagem?</p>`,
    alternativas: ['Legibilidade.', 'Redigibilidade (facilidade de escrita).', 'Confiabilidade.', 'Custo de execução.', 'Portabilidade.'],
    correta: 2,
    comentarios: [
      'Errada. Legibilidade é a facilidade de ler e entender um programa. A decisão não muda como a rotina é lida, mas o que acontece quando ela está errada.',
      'Errada. Redigibilidade é a facilidade de escrever (abstração, expressividade). Recusar programas até torna a escrita um pouco mais exigente, mas não é esse o objetivo.',
      'Correta. Confiabilidade é o programa se comportar como especificado, e a verificação de tipos em tempo de compilação é um dos fatores que mais a favorecem. O erro é barrado antes de chegar ao dispositivo, em vez de causar um comportamento estranho na rotina de uma pessoa.',
      'Errada. A verificação acontece na compilação e não mexe no desempenho da rotina em execução. Se mexesse em custo, seria para aumentar um pouco o tempo de compilação.',
      'Errada. Portabilidade é rodar em máquinas diferentes sem mudanças; não tem relação com recusar valores de tipo errado.'
    ],
    comentario: 'Associação rápida: palavras do domínio e blocos claros favorecem a legibilidade; abstração (funções, repita N) favorece a redigibilidade; verificação de tipos e tratamento de exceções favorecem a confiabilidade; treinamento, ferramentas e manutenção entram no custo.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-q17', semana: 4, topico: 'DSL', dificuldade: 'média', formato: 'assercao-razao',
    enunciado: `<p>Para um protótipo rápido, a equipe do TAPI cogitou uma DSL <b>interna</b>, escrita como uma API fluente em Python: <code>rotina("vestir").passo("meia", 60).passo("calca", 60)</code>. Avalie:</p>
<p>I. Essa DSL interna exige que a equipe implemente analisador léxico e analisador sintático próprios, como os construídos na disciplina.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. Toda DSL, por definição, precisa ter sintaxe própria, diferente da sintaxe de qualquer linguagem de propósito geral.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 4,
    comentarios: [
      'Errada. As duas asserções são falsas, então não há justificativa possível.',
      'Errada. Para B, as duas precisariam ser verdadeiras. Uma DSL interna reaproveita o léxico e o parser da linguagem hospedeira, então I é falsa.',
      'Errada. I é falsa: o código acima é Python válido e quem o analisa é o próprio interpretador Python. Escrever léxico e parser próprios é o custo da DSL <b>externa</b>.',
      'Errada. II é falsa. Existem DSLs internas (embutidas), que usam a sintaxe da linguagem hospedeira. O que define uma DSL é o foco num domínio, não ter sintaxe própria.',
      'Correta. I é falsa: uma DSL interna roda "dentro" da hospedeira e herda dela a sintaxe, o parser e as mensagens de erro (essa é a vantagem de custo, e também a limitação). II é falsa: ter sintaxe própria caracteriza só a DSL externa. O que define uma DSL é o foco num domínio específico.'
    ],
    comentario: 'DSL interna: barata, mas limitada à sintaxe da hospedeira. DSL externa: notação livre, mas exige léxico, sintático, semântico e gerador próprios, que é o caminho que a disciplina constrói.' },

  { id: 'prog-q18', semana: 4, topico: 'DSL', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>A equipe vai projetar a linguagem que as terapeutas ocupacionais usarão para descrever rotinas. Com base nas diretrizes de projeto de DSL de Karsai et al., avalie as recomendações:</p>
<p>I. Incluir na linguagem apenas os conceitos necessários do domínio (rotina, passo, espera), limitando o número de elementos.</p>
<p>II. Adotar notações e termos que as especialistas do domínio já usam, como o vocabulário da terapia em português.</p>
<p>III. Incluir desde o início o máximo possível de recursos de propósito geral (classes, ponteiros, recursão), para que a DSL não fique limitada quando surgirem novos pedidos.</p>
<p>IV. Permitir comentários nos programas, para que outra terapeuta entenda as decisões tomadas numa rotina.</p>
<p>Estão de acordo com as diretrizes:</p>`,
    alternativas: ['I e II, apenas.', 'I e III, apenas.', 'III e IV, apenas.', 'I, II e III, apenas.', 'I, II e IV, apenas.'],
    correta: 4,
    comentarios: [
      'Errada. IV também é uma diretriz: o grupo de sintaxe concreta recomenda permitir comentários.',
      'Errada. Inclui III, que contraria as diretrizes, e deixa de fora II e IV, que estão de acordo.',
      'Errada. III contraria as diretrizes, e I, que é central no grupo de conteúdo, ficou de fora.',
      'Errada. III vai contra a ideia de DSL. As diretrizes pedem para evitar generalidade desnecessária e limitar os elementos. Acrescentar recursos de propósito geral faz a DSL virar uma GPL mal feita e piora a legibilidade para quem não é programador.',
      'Correta. I (conteúdo: só os conceitos necessários, poucos elementos), II (sintaxe concreta: notações que os especialistas já usam) e IV (sintaxe concreta: permitir comentários) seguem as diretrizes. III é o anti-padrão: generalidade desnecessária.'
    ],
    comentario: 'Uma DSL troca generalidade por expressividade num domínio. Em questões de projeto, desconfie de "quanto mais recursos, melhor": isso fere simplicidade, legibilidade e custo.' },

  { id: 'prog-q19', semana: 5, topico: 'Análise sintática descendente recursiva', dificuldade: 'fácil', formato: 'codigo',
    enunciado: `<p>O analisador sintático dos slides para a gramática <code>S -&gt; aSb | ab</code> é:</p>
<pre><code>class Exemplo1:
    def __init__(self, tokens):
        self.tokens = tokens
        self.tokenCorrente = None
        self.posicao = -1
        self.proximoToken()

    def proximoToken(self):
        if self.posicao &lt;= len(self.tokens) - 2:
            self.posicao += 1
            self.tokenCorrente = self.tokens[self.posicao]

    def comparar(self, tipoEsperado):
        print(f"  comparar: {tipoEsperado}")
        if self.tokenCorrente == tipoEsperado:
            self.proximoToken()
        else:
            raise Exception(f"Erro sintático: esperava '{tipoEsperado}', mas obtive '{self.tokenCorrente}'")

    def analisar(self):
        self.S()
        self.comparar('EOF')

    def S(self):
        self.comparar("a")
        if self.tokenCorrente == "a":
            self.S()
        self.comparar("b")

Exemplo1(['a', 'a', 'b', 'EOF']).analisar()</code></pre>
<p>O que acontece ao executar a última linha?</p>`,
    alternativas: [
      'A análise termina sem exceção: a cadeia é aceita.',
      'É lançada a exceção "Erro sintático: esperava \'EOF\', mas obtive \'b\'".',
      'É lançada uma <code>IndexError</code>, pois <code>proximoToken</code> tenta ler além do fim da lista.',
      'É lançada a exceção "Erro sintático: esperava \'b\', mas obtive \'EOF\'".',
      'Ocorre recursão infinita (<code>RecursionError</code>), pois S chama S.'
    ],
    correta: 3,
    comentarios: [
      'Errada. "aab" não pertence à linguagem {aⁿbⁿ | n ≥ 1}: há dois a e um b só. O parser descobre isso ao procurar o segundo b.',
      'Errada. Essa mensagem apareceria com sobra de b, por exemplo em ["a", "b", "b", "EOF"]: S terminaria e <code>analisar</code> esperaria EOF. Aqui acontece o contrário: falta b.',
      'Errada. <code>proximoToken</code> só avança se <code>posicao &lt;= len - 2</code>. Ao chegar no último elemento (EOF), ele para de avançar e o token corrente fica EOF. Os slides pedem exatamente isso: não avançar além da última posição.',
      'Correta. S(): casa o 1º a; o corrente é a, então chama S(). O S interno casa o 2º a; o corrente é b, não chama S, e casa b (o corrente vira EOF). Volta ao S externo, que executa <code>comparar("b")</code> com o corrente EOF e lança a exceção. Antes disso, foram impressos: comparar: a, comparar: a, comparar: b, comparar: b.',
      'Errada. A recursão só acontece quando o token corrente é a, e cada chamada consome um a antes de recursar. Como a entrada é finita, a recursão também é.'
    ],
    comentario: 'No parser descendente recursivo, a pilha de chamadas faz o papel da pilha do AP: cada chamada de S "lembra" que deve um b. Ao simular, acompanhe o token corrente e o ponto de retorno de cada chamada.' },

  { id: 'prog-q20', semana: 5, topico: 'Análise sintática descendente recursiva', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>Gramática da dinâmica de análise sintática:</p>
<pre><code>&lt;bloco&gt;           ::= ABREBLOCO &lt;lista_atribuicao&gt; FECHABLOCO
&lt;lista_atribuicao&gt; ::= &lt;atribuicao&gt; &lt;lista_atribuicao&gt; | ε
&lt;atribuicao&gt;       ::= ID ASSIGN (ID | INT) SEMICOLON</code></pre>
<p>Os métodos <code>bloco()</code> (casa ABREBLOCO, chama <code>lista_atribuicao()</code> e casa FECHABLOCO) e <code>atribuicao()</code> já estão corretos, e <code>self.tokenCorrente.tipo</code> dá o tipo do token corrente. Qual implementação de <code>lista_atribuicao()</code> está correta para entradas como <code>{ x = 1; y = x; }</code> e <code>{ }</code>?</p>`,
    alternativas: [
      `<pre><code>def lista_atribuicao(self):
    if self.tokenCorrente.tipo == 'ID':
        self.atribuicao()
        self.lista_atribuicao()</code></pre>`,
      `<pre><code>def lista_atribuicao(self):
    self.atribuicao()
    self.lista_atribuicao()</code></pre>`,
      `<pre><code>def lista_atribuicao(self):
    while self.tokenCorrente.tipo != 'EOF':
        self.atribuicao()</code></pre>`,
      `<pre><code>def lista_atribuicao(self):
    if self.tokenCorrente.tipo == 'FECHABLOCO':
        self.comparar('FECHABLOCO')
    else:
        self.atribuicao()
        self.lista_atribuicao()</code></pre>`,
      `<pre><code>def lista_atribuicao(self):
    self.lista_atribuicao()
    if self.tokenCorrente.tipo == 'ID':
        self.atribuicao()</code></pre>`
    ],
    correta: 0,
    comentarios: [
      'Correta. Toda atribuição começa com ID (FIRST), então, se o corrente é ID, usa a regra &lt;atribuicao&gt; &lt;lista_atribuicao&gt;. Caso contrário, aplica ε e retorna sem consumir nada, deixando FECHABLOCO para <code>bloco()</code> casar. Com <code>{ }</code>, retorna direto.',
      'Errada. Nunca escolhe a regra ε. Depois da última atribuição, chama <code>atribuicao()</code> com FECHABLOCO no corrente, e o <code>comparar("ID")</code> lança erro sintático. Falha também em <code>{ }</code>.',
      'Errada. O laço só para em EOF, mas o bloco termina em FECHABLOCO: o parser tentaria ler "}" como uma atribuição e daria erro. A condição de parada da regra ε deve olhar o que pode vir depois da lista (FECHABLOCO), não o fim do arquivo.',
      'Errada. Consome o FECHABLOCO dentro da lista. Quando <code>bloco()</code> executar o seu <code>comparar("FECHABLOCO")</code>, o corrente já será EOF, o que gera erro. Cada token deve ser casado pelo método cuja regra o contém.',
      'Errada. Recursão à esquerda: a função chama a si mesma antes de consumir qualquer token, sem mudar o estado, e entra em recursão infinita (<code>RecursionError</code>).'
    ],
    comentario: 'Para implementar A → α | ε num parser descendente: se o token corrente está em FIRST(α), siga α; senão, retorne sem consumir (os tokens de FOLLOW(A) ficam para quem chamou). Nunca chame a si mesmo antes de consumir um token.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-q21', semana: 5, topico: 'Análise sintática descendente recursiva', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>O Exemplo 2 dos slides implementa a gramática abaixo (S é a variável inicial):</p>
<pre><code>S -&gt; a A b
A -&gt; c d A e | f

def S(self):
    self.comparar("a"); self.A(); self.comparar("b")

def A(self):
    if self.tokenCorrente == 'c':
        self.comparar('c'); self.comparar('d'); self.A(); self.comparar('e')
    else:
        self.comparar('f')</code></pre>
<p>Com <code>analisar()</code> chamando <code>S()</code> e depois <code>comparar('EOF')</code>, qual das cadeias de tokens abaixo (seguida de EOF) é <b>aceita</b>?</p>`,
    alternativas: ['<code>acfdeb</code>', '<code>acdcdfeeb</code>', '<code>acdeb</code>', '<code>acdcdfeb</code>', '<code>acdfebb</code>'],
    correta: 1,
    comentarios: [
      'Errada. Depois do c, A exige d imediatamente (<code>comparar("d")</code>), mas vem f. A ordem dos terminais na regra é rígida: c d A e.',
      'Correta. S casa a e chama A. A vê c: casa c, d e chama A. O segundo A vê c: casa c, d e chama A. O terceiro A vê f e casa f. Na volta, cada A pendente casa o seu e (dois e). S casa b e analisar casa EOF. Derivação: S ⇒ aAb ⇒ acdAeb ⇒ acdcdAeeb ⇒ acdcdfeeb.',
      'Errada. Depois de "cd", A é chamado recursivamente e precisa de c ou f. Vem e, que cai no <code>else</code> e falha em <code>comparar("f")</code>. Não há regra A → ε.',
      'Errada. Há dois "cd", então duas chamadas recursivas ficam devendo um e cada. Com um e só, a chamada externa encontra b quando espera e.',
      'Errada. "acdfeb" seria aceita, mas sobra um b: depois de S, <code>analisar</code> espera EOF e encontra b.'
    ],
    comentario: 'Cada "c d" abre uma chamada que só fecha com "e", como parênteses. A pilha de chamadas guarda quantos e faltam, do mesmo jeito que a pilha do AP.' },

  { id: 'prog-q22', semana: 5, topico: 'LL(1)', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Para decidir qual regra aplicar olhando só o token corrente, um parser LL(1) usa os conjuntos FIRST e FOLLOW. Considere a gramática (S é a variável inicial e $ marca o fim da entrada):</p>
<pre><code>S -&gt; A B c
A -&gt; a A | ε
B -&gt; b | ε</code></pre>
<p>Quais são FIRST(S) e FOLLOW(A)?</p>`,
    alternativas: [
      'FIRST(S) = {a}; FOLLOW(A) = {b}',
      'FIRST(S) = {a, b, c, ε}; FOLLOW(A) = {b, c, $}',
      'FIRST(S) = {a, b}; FOLLOW(A) = {b, c}',
      'FIRST(S) = {a, b, c}; FOLLOW(A) = {b, c, ε}',
      'FIRST(S) = {a, b, c}; FOLLOW(A) = {b, c}'
    ],
    correta: 4,
    comentarios: [
      'Errada. Olha só o primeiro símbolo de cada regra, sem considerar que A e B podem derivar ε. Se A some, o primeiro token vem de B; se B também some, vem o c. O mesmo vale para FOLLOW(A): se B some, o c vem logo depois de A.',
      'Errada. S não deriva ε (o c é obrigatório), então ε ∉ FIRST(S). E $ ∉ FOLLOW(A): A nunca aparece no fim de S, porque depois dele vem sempre B c.',
      'Errada. Esquece o caso em que A e B derivam ε ao mesmo tempo: a cadeia "c" pertence à linguagem, então c ∈ FIRST(S).',
      'Errada. FOLLOW nunca contém ε. Ele guarda terminais (e $) que podem aparecer depois da variável. Quando B pode sumir, o que entra em FOLLOW(A) é o símbolo seguinte (c), e não ε.',
      'Correta. FIRST(A) = {a, ε}, FIRST(B) = {b, ε}. FIRST(S) = FIRST(A) − ε ∪ FIRST(B) − ε ∪ {c} = {a, b, c}, já que A e B podem sumir e c não. FOLLOW(A): em S → A B c, vem FIRST(B c) = {b, c}. Em A → a A, A está no fim da regra, então FOLLOW(A) ⊇ FOLLOW(A), o que não acrescenta nada. Resultado: {b, c}.'
    ],
    comentario: 'Para FIRST: some o FIRST do primeiro símbolo e só avance para o próximo se o anterior pode virar ε. Para FOLLOW: olhe o que vem depois da variável em cada regra, e se o resto pode sumir, acrescente o FOLLOW do lado esquerdo. ε pode estar em FIRST, nunca em FOLLOW.' },

  { id: 'prog-q23', semana: 5, topico: 'LL(1)', dificuldade: 'difícil', formato: 'assercao-razao',
    enunciado: `<p>Um aluno tentou implementar, num parser descendente recursivo, a gramática de somas:</p>
<pre><code>E -&gt; E + T | T
T -&gt; id</code></pre>
<p>I. Essa gramática não pode ser usada diretamente num analisador descendente recursivo (nem é LL(1)) sem antes ser transformada.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. Essa gramática é ambígua: a cadeia <code>id + id + id</code> tem duas árvores sintáticas distintas.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 2,
    comentarios: [
      'Errada. II é falsa, então não pode justificar I. O problema real é outro: recursão à esquerda.',
      'Errada. Para B, as duas precisariam ser verdadeiras. A gramática não é ambígua: a recursão à esquerda força uma única árvore, ((id + id) + id).',
      'Correta. I é verdadeira: a função E() começaria chamando E() sem consumir token (recursão à esquerda) e entraria em recursão infinita. Além disso, FIRST(E + T) ∩ FIRST(T) = {id}, o que fere a condição LL(1). II é falsa: só há uma árvore para id + id + id. A solução é eliminar a recursão à esquerda: E → T E2; E2 → + T E2 | ε.',
      'Errada. I é verdadeira. Os slides da semana 6 já usam a forma transformada (〈EXPR〉 → 〈TERM〉 〈EXPR2〉) justamente porque a original não funciona num parser descendente.',
      'Errada. I é verdadeira; só II é falsa.'
    ],
    comentario: 'Gramática ambígua nunca é LL(1), mas não ser LL(1) não implica ambiguidade. Recursão à esquerda e prefixos comuns também quebram o LL(1). Elimine a recursão à esquerda (A → Aα | β vira A → βA\', A\' → αA\' | ε) e fatore os prefixos comuns.' },

  { id: 'prog-q24', semana: 5, topico: 'Análise ascendente', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Um analisador ascendente (<i>shift-reduce</i>) usa uma pilha explícita e as ações <b>shift</b> (empilha o próximo token), <b>reduce</b> (troca o lado direito de uma regra, no topo da pilha, pelo seu lado esquerdo) e <b>accept</b>. Considere a gramática:</p>
<pre><code>E -&gt; E * F | F
F -&gt; id</code></pre>
<p>Qual sequência de ações reconhece corretamente a entrada <code>id * id</code>?</p>`,
    alternativas: [
      'shift, reduce F→id, shift, shift, reduce F→id, reduce E→E*F, accept',
      'shift, shift, shift, reduce F→id, reduce E→E*F, accept',
      'shift, reduce F→id, reduce E→F, shift, shift, reduce F→id, reduce E→F, accept',
      'shift, reduce F→id, reduce E→F, shift, shift, reduce F→id, reduce E→E*F, accept',
      'shift, reduce F→id, reduce E→F, accept'
    ],
    correta: 3,
    comentarios: [
      'Errada. Falta reduzir o primeiro F a E. A pilha chega a "F * F", e nenhuma regra tem esse lado direito: E → E * F exige E à esquerda do *.',
      'Errada. Empilhar tudo antes de reduzir deixa "id * id" na pilha. Reduzir o id do topo dá "id * F", que não casa com nenhuma regra. O handle certo (o primeiro id) precisava ter sido reduzido antes, quando estava no topo.',
      'Errada. Reduz o segundo F a E, e a pilha vira "E * E", que não casa com nenhum lado direito (a regra pede E * F). Nem todo trecho que casa com uma regra é o handle correto.',
      'Correta. Pilha: id → F → E (agora a entrada começa com *) → E * → E * id → E * F → E. Com a entrada esgotada e só a variável inicial na pilha: accept. São 3 shifts e 4 reduces.',
      'Errada. Aceita com "* id" ainda na entrada. Accept exige pilha só com a variável inicial <b>e</b> entrada esgotada.'
    ],
    comentario: 'A análise ascendente constrói a árvore das folhas para a raiz e reconstrói a derivação mais à direita de trás para frente. A gramática é recursiva à esquerda e isso não atrapalha em nada: é o descendente que não aceita recursão à esquerda.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-q25', semana: 6, topico: 'Expressões e notação polonesa', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Na AST, as expressões aritméticas são árvores binárias (folhas = operandos, nós internos = operadores), e o percurso em pós-ordem produz a notação polonesa reversa (pós-fixa). Considere a expressão, com a precedência usual (* e / antes de + e −) e associatividade à esquerda:</p>
<pre><code>(a + b) * c - d / e</code></pre>
<p>Qual é a sua notação polonesa reversa?</p>`,
    alternativas: [
      '<code>a b c * + d e / -</code>',
      '<code>a b + c * d e / -</code>',
      '<code>a b + c * d - e /</code>',
      '<code>- * + a b c / d e</code>',
      '<code>a + b * c - d / e</code>'
    ],
    correta: 1,
    comentarios: [
      'Errada. Ignora os parênteses e calcula b * c primeiro, como se fosse a + b * c. Na pós-fixa os parênteses somem, mas a ordem que eles impõem continua lá: a soma vem antes do *.',
      'Correta. A raiz é o − (menor precedência, fora dos parênteses). À esquerda fica (a + b) * c, que vira a b + c *. À direita fica d / e, que vira d e /. Pós-ordem (esq, dir, raiz): a b + c * d e / −.',
      'Errada. Corresponde a ((a + b) * c − d) / e: a divisão foi aplicada sobre a subtração. Como / tem precedência maior que −, d / e precisa ser calculado antes de subtrair.',
      'Errada. Essa é a notação polonesa (prefixa), obtida pelo percurso em pré-ordem: o operador vem antes dos operandos. A reversa é a pós-ordem.',
      'Errada. Esse é o percurso em ordem (esq, raiz, dir) sem parênteses, que perde a informação de precedência. Por isso a avaliação usa a pós-ordem.'
    ],
    comentario: 'Pré-ordem dá a polonesa (prefixa), em-ordem dá a infixa (precisa de parênteses) e pós-ordem dá a polonesa reversa, que é a ordem natural de cálculo e de geração de código de 3 endereços.' },

  { id: 'prog-q26', semana: 6, topico: 'Expressões e notação polonesa', dificuldade: 'difícil', formato: 'codigo',
    enunciado: `<p>O parser constrói os nós de expressão como nos slides da semana 6 (soma e subtração em <code>expr2</code>, exponenciação em <code>powTerm</code>; <code>term()</code> chama <code>powTerm()</code>):</p>
<pre><code>def expr():
    esq = term()
    return expr2(esq)

def expr2(esq):
    if tokenCorrente.tipo == "OPSUM":
        token = comparar()
        dir = term()
        no = NoInterno("expr", oper=token.valor, esq=esq, dir=dir)
        return expr2(no)
    else:
        return esq

def powTerm():
    esq = factor()
    if tokenCorrente.tipo == "OPPOW":
        token = comparar()
        dir = powTerm()
        return NoInterno("powTerm", oper=token.valor, esq=esq, dir=dir)
    else:
        return esq</code></pre>
<p>As ASTs geradas para <code>8 - 3 - 2</code> e para <code>2 ^ 3 ^ 2</code> são avaliadas em pós-ordem. Quais são os resultados, respectivamente?</p>`,
    alternativas: ['3 e 512', '7 e 64', '3 e 64', '7 e 512', 'Não há resultado: <code>expr2</code> chama a si mesma e entra em recursão infinita.'],
    correta: 0,
    comentarios: [
      'Correta. <code>expr2</code> recebe o nó já montado como <code>esq</code> e o "embrulha" num nó novo, então a árvore pende para a esquerda: ((8 − 3) − 2) = 3. Já <code>powTerm</code> chama a si mesmo para montar o lado <b>direito</b>, então a árvore pende para a direita: 2 ^ (3 ^ 2) = 2 ^ 9 = 512. Pós-fixas: 8 3 − 2 − e 2 3 2 ^ ^.',
      'Errada. Inverte as duas associatividades: 7 = 8 − (3 − 2) e 64 = (2 ^ 3) ^ 2. Vale olhar para onde vai a recursão: em expr2, o nó novo vira o <code>esq</code> da próxima chamada (esquerda); em powTerm, a recursão produz o <code>dir</code> (direita).',
      'Errada. Acerta a subtração, mas trata a exponenciação como associativa à esquerda. Em <code>powTerm</code>, o <code>dir</code> é o resultado de outra chamada a <code>powTerm()</code>, que consome todo o "3 ^ 2" restante, então 3 ^ 2 é calculado primeiro.',
      'Errada. Acerta a exponenciação, mas não a subtração: expr2 constrói (8 − 3) primeiro e o passa como <code>esq</code> da próxima chamada. 7 seria 8 − (3 − 2).',
      'Errada. <code>expr2</code> só chama a si mesma depois de consumir um operador e um termo, então avança na entrada a cada chamada. Quando o token corrente deixa de ser OPSUM, ela devolve <code>esq</code>. Recursão infinita aconteceria com recursão à esquerda sem consumo, o que não é o caso.'
    ],
    comentario: 'Associatividade à esquerda: um laço ou recursão de cauda que acumula o nó em esq (expr2(no)). Associatividade à direita: recursão que constrói o filho direito (dir = powTerm()). A pós-ordem respeita a forma da árvore.' },

  { id: 'prog-q27', semana: 6, topico: 'Árvore sintática abstrata', dificuldade: 'fácil', formato: 'codigo',
    enunciado: `<p>As classes da AST vistas em aula são:</p>
<pre><code>class NoInterno:
    def __init__(self, op, **kwargs):
        self.op = op
        self.d = {}
        for k, v in kwargs.items():
            self.d[k] = v
    def get(self, k):
        return self.d.get(k)

class NoFolha:
    def __init__(self, op, valor, linha):
        self.op = op
        self.valor = valor
        self.linha = linha

no = NoInterno("atribuicao",
               valorEsq=NoFolha("id", "x", 2),
               valorDir=NoFolha("int", "1", 2))
print(no.op, no.get("valorDir").valor, no.get("prox"))</code></pre>
<p>Qual é a saída?</p>`,
    alternativas: [
      '<code>atribuicao x None</code>',
      '<code>atribuicao int None</code>',
      '<code>atribuicao 1 None</code>',
      '<code>KeyError: \'prox\'</code>',
      'Erro: <code>NoInterno</code> só aceita o parâmetro declarado <code>op</code>, então a chamada com <code>valorEsq</code> e <code>valorDir</code> falha.'
    ],
    correta: 2,
    comentarios: [
      'Errada. "x" é o valor de <code>valorEsq</code>. O código pede <code>valorDir</code>, que é a folha do inteiro.',
      'Errada. "int" é o <code>op</code> (rótulo) da folha. O código acessa <code>.valor</code>, que guarda o valor léxico "1".',
      'Correta. <code>op</code> é "atribuicao". <code>get("valorDir")</code> devolve o NoFolha do inteiro, cujo <code>valor</code> é "1". <code>get("prox")</code> usa <code>dict.get</code>, que devolve None para chave inexistente, sem erro.',
      'Errada. <code>self.d.get(k)</code> é o método <code>get</code> do dicionário, que devolve None quando a chave não existe. KeyError só aconteceria com <code>self.d[k]</code>.',
      'Errada. O <code>**kwargs</code> recebe qualquer quantidade de argumentos nomeados como um dicionário. É por isso que uma única classe NoInterno serve para todos os não terminais, cada um com os filhos que tiver.'
    ],
    comentario: 'A abordagem de duas classes (NoInterno com **kwargs e NoFolha com op, valor e linha) evita escrever uma classe por não terminal. Os filhos ficam num dicionário e são acessados por nome com get.' },

  { id: 'prog-q28', semana: 7, topico: 'Análise semântica', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma linguagem tem a função <code>soma(a, b)</code> declarada com <b>dois</b> parâmetros, e <code>@</code> não é um lexema válido. Considere três programas, cada um com um único erro:</p>
<p>(1) <code>x = 3 @ 2;</code><br>(2) <code>y = soma(1, 2, 3);</code><br>(3) <code>z = (3 + ;</code></p>
<p>Em qual fase do compilador cada erro é detectado?</p>`,
    alternativas: [
      '(1) léxica; (2) sintática; (3) semântica.',
      '(1) sintática; (2) sintática; (3) sintática.',
      '(1) léxica; (2) semântica; (3) semântica.',
      '(1) semântica; (2) semântica; (3) sintática.',
      '(1) léxica; (2) semântica; (3) sintática.'
    ],
    correta: 4,
    comentarios: [
      'Errada. Troca (2) e (3). <code>soma(1, 2, 3)</code> é sintaticamente perfeita (uma chamada com lista de argumentos). O problema está no significado: o número de argumentos não bate com a declaração. Já <code>(3 + ;</code> tem estrutura quebrada.',
      'Errada. O analisador sintático recebe tokens prontos. Um caractere que não forma lexema (<code>@</code>) é barrado antes, no léxico. E a contagem de argumentos depende de informação guardada em outro ponto do programa (a declaração), o que fica fora do alcance de uma GLC.',
      'Errada. (3) não é semântico: falta um operando e o fecha-parênteses, que é um erro de estrutura (ordem dos tokens) e portanto sintático.',
      'Errada. (1) não chega ao semântico: o léxico já rejeita <code>@</code> por não pertencer ao alfabeto de lexemas.',
      'Correta. (1) léxico: <code>@</code> não é lexema da linguagem. (2) semântico: "a função foi chamada com o número correto de argumentos?" é um dos exemplos de erro semântico dos slides, verificado com a tabela de símbolos. (3) sintático: a sequência de tokens não segue a gramática.'
    ],
    comentario: 'Pergunta-guia: o lexema existe? (léxico). A ordem dos tokens segue a gramática? (sintático). Faz sentido no contexto, considerando declarações, tipos, inicialização, escopo, break fora de laço e número de argumentos? (semântico).' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-q29', semana: 7, topico: 'Análise semântica', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Sobre a análise semântica, terceira etapa do compilador, avalie:</p>
<p>I. Ela pode ser estática, em tempo de compilação (comum em linguagens que exigem declaração de tipos, como C e Java), ou dinâmica, em tempo de execução (como em Python, Lisp e PHP).</p>
<p>II. A tabela de símbolos é a estrutura auxiliar em que o analisador consulta, insere e atualiza informações enquanto percorre a árvore, como o tipo de cada variável, se ela já foi inicializada, o seu escopo e a quantidade de parâmetros de cada função.</p>
<p>III. Assim como as fases léxica e sintática, a análise semântica segue uma arquitetura padronizada, baseada em um tipo de autômato, que pode ser gerada automaticamente a partir da especificação formal da linguagem.</p>
<p>IV. As subárvores de expressões aritméticas devem ser percorridas em pré-ordem, porque o tipo do operador precisa ser conhecido antes do tipo dos operandos.</p>
<p>É correto o que se afirma em:</p>`,
    alternativas: ['I, apenas.', 'III, apenas.', 'II e IV, apenas.', 'I e II, apenas.', 'I, II e III, apenas.'],
    correta: 3,
    comentarios: [
      'Errada. II também está correta: a tabela de símbolos é a estrutura auxiliar essencial da análise semântica, e os campos citados são os exemplos dos slides.',
      'Errada. III é justamente a afirmação falsa: os slides dizem que implementar o analisador semântico é "quase artesanal".',
      'Errada. II está correta, mas IV não: o tipo (ou o valor) de <code>a + b</code> depende dos tipos de a e de b, então os filhos são visitados antes do pai. Os slides pedem pós-ordem, a mesma da notação polonesa reversa.',
      'Correta. I e II reproduzem os slides (análise estática × dinâmica; conteúdo e papel da tabela de símbolos). III é falsa: cada linguagem tem regras próprias, a semântica em geral não é especificada formalmente e não existe arquitetura única e automatizada. IV é falsa: as expressões são percorridas em pós-ordem.',
      'Errada. Inclui III. Diferente do léxico (autômato finito) e do sintático (gramática e pilha), o semântico não tem um modelo padrão: os visitantes são escritos à mão, de acordo com as regras de cada linguagem.'
    ],
    comentario: 'Léxico = autômato finito; sintático = gramática (GLC) e pilha; semântico = visitantes "artesanais" mais a tabela de símbolos, tratando o que é sensível ao contexto (declaração, tipos, unicidade, inicialização, break fora de laço, número de argumentos).' },

  { id: 'prog-q30', semana: 7, topico: 'Tradução dirigida por sintaxe', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>Na linguagem do projeto, uma declaração como <code>num x, y, z;</code> é descrita por uma definição dirigida por sintaxe:</p>
<div class="tabela-rolavel"><table><tr><th>Produção</th><th>Regra semântica</th></tr>
<tr><td>D → T L</td><td>L.tipo = T.tipo</td></tr>
<tr><td>T → num</td><td>T.tipo = num</td></tr>
<tr><td>L → L₁ , id</td><td>L₁.tipo = L.tipo; registra id com L.tipo na tabela de símbolos</td></tr>
<tr><td>L → id</td><td>registra id com L.tipo na tabela de símbolos</td></tr></table></div>
<p>Nas expressões, o tipo de <code>e₁ + e₂</code> é calculado a partir dos tipos de e₁ e e₂ (ambos devem ser num). Assinale a alternativa correta.</p>`,
    alternativas: [
      'L.tipo é um atributo sintetizado, pois é definido numa regra semântica da produção D → T L, em que L aparece no lado direito.',
      'L.tipo é herdado (vem do irmão T e desce pela lista até cada id), enquanto o tipo de e₁ + e₂ é sintetizado (sobe a partir dos filhos); por isso, a verificação de tipos das expressões é feita em pós-ordem.',
      'Tanto L.tipo quanto o tipo de e₁ + e₂ são atributos herdados, pois ambos são calculados a partir de outros símbolos da mesma produção.',
      'Atributos herdados, como L.tipo, podem ser calculados com um percurso em pós-ordem simples, pois dependem apenas dos filhos do nó.',
      'No parser recursivo, o parâmetro <code>esq</code> de <code>expr2(esq)</code> corresponde a um atributo sintetizado, e o nó devolvido pela função, a um atributo herdado.'
    ],
    correta: 1,
    comentarios: [
      'Errada. O critério não é "em que regra aparece", e sim de onde vem a informação. L.tipo é calculado a partir de T, que é irmão de L (e o pai, D, é quem tem a regra). Informação que vem do pai ou dos irmãos é herdada. Sintetizado seria calculado a partir dos filhos de L.',
      'Correta. O tipo nasce em T (sintetizado: T.tipo = num) e é repassado a L, que o propaga a L₁ e a cada id: informação que desce ou vai para o lado é atributo herdado. Já o tipo de e₁ + e₂ depende dos tipos dos filhos, então é sintetizado e só pode ser calculado depois deles, em pós-ordem.',
      'Errada. O tipo de e₁ + e₂ é o exemplo típico de atributo sintetizado: o nó + calcula o seu tipo a partir dos filhos e₁ e e₂. "Mesma produção" não decide nada; o que decide é a direção (filhos → pai é sintetizado; pai ou irmãos → filho é herdado).',
      'Errada. Isso descreve atributos sintetizados. Os herdados dependem do pai ou de irmãos, então precisam ser calculados antes de descer ao filho (no estilo pré-ordem ou numa passada descendente). Uma pós-ordem simples só dá conta de definições S-atribuídas.',
      'Errada. Está invertido. <code>esq</code> é recebido de quem chamou (a árvore construída à esquerda), ou seja, é um atributo herdado. O nó que a função devolve sobe para quem chamou: atributo sintetizado.'
    ],
    comentario: 'Sintetizado: filhos → pai (valor, tipo de expressão), calculável em pós-ordem. Herdado: pai ou irmãos → filho (tipo declarado repassado à lista, contexto). No parser recursivo, parâmetro = herdado e retorno = sintetizado.' },

  { id: 'prog-q31', semana: 8, topico: 'Geração de código', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>O gerador de código percorre a AST da expressão em pós-ordem e emite código de três endereços com temporários (<code>t1</code>, <code>t2</code>, …), como no exemplo dos slides <code>a = b + c * d</code> ⇒ <code>t1 = c * d; t2 = b + t1; a = t2</code>. Com a precedência usual e associatividade à esquerda, qual sequência é gerada para:</p>
<pre><code>a = (b + c) * (d - e) / f</code></pre>`,
    alternativas: [
      '<code>t1 = b + c; t2 = d - e; t3 = t1 * t2; t4 = t3 / f; a = t4</code>',
      '<code>t1 = b + c; t2 = t1 * d; t3 = t2 - e; t4 = t3 / f; a = t4</code>',
      '<code>t1 = b + c; t2 = d - e; t3 = t2 / f; t4 = t1 * t3; a = t4</code>',
      '<code>t1 = b + c * d - e / f; a = t1</code>',
      '<code>t1 = b + c; t2 = d - e; t3 = t1 * t2; t4 = f / t3; a = t4</code>'
    ],
    correta: 0,
    comentarios: [
      'Correta. A AST é / ( * (+ b c) (− d e) ) f, porque * e / têm a mesma precedência e associam à esquerda. A pós-ordem dá b c + d e − * f /, e cada operador vira uma instrução com um temporário novo: 4 operadores, 4 temporários e, no fim, a cópia para a.',
      'Errada. Ignora os parênteses de (d − e): calcula (b + c) * d e só depois subtrai e. Os parênteses não aparecem na AST, mas definem a forma dela.',
      'Errada. Faz a divisão antes da multiplicação, como se fosse (b + c) * ((d − e) / f). Com associatividade à esquerda, a raiz é a /, e o * fica no seu filho esquerdo. Com inteiros (divisão truncada, como o <code>int(...)</code> dos slides), o resultado pode até mudar.',
      'Errada. Não é código de três endereços: cada instrução deve ter no máximo um operador (X = Y op Z). Expressões longas são quebradas em temporários.',
      'Errada. Inverte os operandos da divisão. Na pós-ordem, o filho esquerdo vem primeiro: o código é <code>t3 / f</code>, e não <code>f / t3</code>. Em operadores não comutativos (− e /), a ordem importa.'
    ],
    comentario: 'Código de 3 endereços = pós-ordem da AST + um temporário por operador. É simples, próximo de Assembly e independente de arquitetura, o que facilita otimizações e a tradução para a máquina-alvo.' },

  { id: 'prog-q32', semana: 8, topico: 'Geração de código', dificuldade: 'fácil', formato: 'assercao-razao',
    enunciado: `<p>Na disciplina, o compilador da linguagem do projeto (como a Q?JO! dos slides) gera código Python. Por exemplo, <code>x = 2 * 3 + 4 * 5 - 1;</code> vira <code>_TEMP1 = 2 * 3</code>, <code>_TEMP2 = 4 * 5</code>, <code>_TEMP3 = _TEMP1 + _TEMP2</code>, <code>_TEMP4 = _TEMP3 - 1</code>, <code>x = _TEMP4</code>.</p>
<p>I. Esse gerador é um transpilador (compilador fonte a fonte).</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. O código de três endereços é uma representação intermediária próxima de instruções Assembly e independente de arquitetura.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 1,
    comentarios: [
      'Errada. As duas são verdadeiras, mas II não explica I. O gerador é um transpilador porque a saída é código em outra linguagem de alto nível (Python). Usar ou não código de três endereços no meio do caminho não muda isso.',
      'Correta. I: um transpilador traduz código-fonte de uma linguagem de alto nível para outra (Q?JO! → Python), em vez de gerar código de máquina. II: é uma das vantagens do código de três endereços citadas nos slides. Mas o que torna o gerador um transpilador é a natureza da saída, e não a forma intermediária usada.',
      'Errada. II é verdadeira: proximidade de Assembly e independência de arquitetura estão entre as vantagens listadas nos slides.',
      'Errada. I é verdadeira. A saída é Python, uma linguagem de alto nível, e esse é o caso típico de transpilador ou <i>source-to-source compiler</i>.',
      'Errada. As duas são verdadeiras, como explicado nas outras alternativas.'
    ],
    comentario: 'Em asserção-razão, primeiro julgue cada asserção isoladamente e só depois pergunte: "II explica por que I é verdadeira?". Duas verdades sobre o mesmo assunto não formam, automaticamente, uma relação de causa.' }
);

// Decks escritos à parte (lexer e AST).
window.DATA.programacao.decks.push(
{
 "id": "prog-d-lexer",
 "titulo": "O analisador léxico lendo um programa",
 "semana": 3,
 "topico": "Análise léxica",
 "descricao": "O lexer simplificado da aula percorre o código caractere por caractere, descarta espaços, conta linhas e entrega a lista de tokens 〈tipo, valor, linha〉; depois, os casos que são e que não são erro léxico.",
 "css": ".prog-d-lexer .msgs{position:relative;min-height:4.4em;margin-top:10px}.prog-d-lexer .msgs>div{position:absolute;left:0;right:0;top:0;padding:8px 12px;border-radius:8px;background:var(--surface2);border:1px solid var(--border)}.prog-d-lexer .fita .cel{min-width:34px;text-align:center}.prog-d-lexer .toks{display:flex;flex-wrap:wrap;gap:6px;min-height:2.4em;margin:8px 0}.prog-d-lexer .slot{display:grid}.prog-d-lexer .slot>*{grid-area:1/1}.prog-d-lexer .lado{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}.prog-d-lexer .lado>*{flex:1 1 300px;min-width:0}",
 "slides": [
  {
   "titulo": "A tabela de tokens da dinâmica",
   "html": "<div class=\"tabela-rolavel\"><table><tr><th>Lexema</th><th>Tipo de token</th></tr><tr data-s=\"1\"><td class=\"mono\">=</td><td class=\"mono\">ATRIBUICAO</td></tr><tr data-s=\"1\"><td class=\"mono\">(</td><td class=\"mono\">ABREPAR</td></tr><tr data-s=\"1\"><td class=\"mono\">)</td><td class=\"mono\">FECHAPAR</td></tr><tr data-s=\"1\"><td class=\"mono\">+  −</td><td class=\"mono\">OPSOMA</td></tr><tr data-s=\"1\"><td class=\"mono\">*  /</td><td class=\"mono\">OPMUL</td></tr><tr data-s=\"1\"><td class=\"mono\">&gt;  &lt;</td><td class=\"mono\">OPREL</td></tr><tr data-s=\"1\"><td class=\"mono\">;</td><td class=\"mono\">PONTOVIRGULA</td></tr><tr data-s=\"2\"><td class=\"mono\">[abcxyz]</td><td class=\"mono\">IDENTIFICADOR</td></tr><tr data-s=\"2\"><td class=\"mono\">[0-9]</td><td class=\"mono\">INTEIRO</td></tr></table></div><div class=\"cols\"><div data-s=\"3\"><b>Lexema</b>: o pedaço de texto como aparece no código (<span class=\"mono\">+</span>, <span class=\"mono\">x</span>, <span class=\"mono\">3</span>).</div><div data-s=\"3\"><b>Tipo de token</b>: a classe a que o lexema pertence (<span class=\"mono\">OPSOMA</span>). Vários lexemas, um tipo: + e − são ambos OPSOMA.</div><div data-s=\"4\"><b>Token</b>: o objeto que o léxico entrega ao sintático, <span class=\"mono\">〈tipo, valor, linha〉</span>, por exemplo <span class=\"token\"><b>OPSOMA</b>+ · 1</span>.</div></div>",
   "notas": "É a tabela da dinâmica de análise léxica (inteiros de 1 dígito, identificadores só com a, b, c, x, y, z). O léxico \"identifica palavras\": verifica se cada lexema pertence à linguagem e o classifica. Quem verifica a ordem dos tokens é o sintático."
  },
  {
   "titulo": "Varrendo x = (a+3)*y; e z = x>2;",
   "html": "<div class=\"fita\"><span class=\"cel mono\" data-s-cls=\"1:hl 2:-hl 2:ok\">x</span><span class=\"cel mono\" data-s-cls=\"2:hl 3:-hl 3:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"3:hl 4:-hl 4:ok\">=</span><span class=\"cel mono\" data-s-cls=\"4:hl 5:-hl 5:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"5:hl 6:-hl 6:ok\">(</span><span class=\"cel mono\" data-s-cls=\"6:hl 7:-hl 7:ok\">a</span><span class=\"cel mono\" data-s-cls=\"7:hl 8:-hl 8:ok\">+</span><span class=\"cel mono\" data-s-cls=\"8:hl 9:-hl 9:ok\">3</span><span class=\"cel mono\" data-s-cls=\"9:hl 10:-hl 10:ok\">)</span><span class=\"cel mono\" data-s-cls=\"10:hl 11:-hl 11:ok\">*</span><span class=\"cel mono\" data-s-cls=\"11:hl 12:-hl 12:ok\">y</span><span class=\"cel mono\" data-s-cls=\"12:hl 13:-hl 13:ok\">;</span><span class=\"cel mono\" data-s-cls=\"13:hl 14:-hl 14:dim\">⏎</span><span class=\"cel mono\" data-s-cls=\"14:hl 15:-hl 15:ok\">z</span><span class=\"cel mono\" data-s-cls=\"15:hl 16:-hl 16:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"16:hl 17:-hl 17:ok\">=</span><span class=\"cel mono\" data-s-cls=\"17:hl 18:-hl 18:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"18:hl 19:-hl 19:ok\">x</span><span class=\"cel mono\" data-s-cls=\"19:hl 20:-hl 20:ok\">&gt;</span><span class=\"cel mono\" data-s-cls=\"20:hl 21:-hl 21:ok\">2</span><span class=\"cel mono\" data-s-cls=\"21:hl 22:-hl 22:ok\">;</span></div><p class=\"muted peq\" style=\"text-align:center\">código-fonte, caractere por caractere (␣ = espaço, ⏎ = quebra de linha) · <span class=\"slot\" style=\"display:inline-grid\"><span class=\"pill\" data-s-out=\"13\">linha = 1</span><span class=\"pill\" data-s=\"13\">linha = 2</span></span></p><div class=\"toks\"><span class=\"token\" data-s=\"1\"><b>IDENTIFICADOR</b>x · 1</span><span class=\"token\" data-s=\"3\"><b>ATRIBUICAO</b>= · 1</span><span class=\"token\" data-s=\"5\"><b>ABREPAR</b>( · 1</span><span class=\"token\" data-s=\"6\"><b>IDENTIFICADOR</b>a · 1</span><span class=\"token\" data-s=\"7\"><b>OPSOMA</b>+ · 1</span><span class=\"token\" data-s=\"8\"><b>INTEIRO</b>3 · 1</span><span class=\"token\" data-s=\"9\"><b>FECHAPAR</b>) · 1</span><span class=\"token\" data-s=\"10\"><b>OPMUL</b>* · 1</span><span class=\"token\" data-s=\"11\"><b>IDENTIFICADOR</b>y · 1</span><span class=\"token\" data-s=\"12\"><b>PONTOVIRGULA</b>; · 1</span><span class=\"token\" data-s=\"14\"><b>IDENTIFICADOR</b>z · 2</span><span class=\"token\" data-s=\"16\"><b>ATRIBUICAO</b>= · 2</span><span class=\"token\" data-s=\"18\"><b>IDENTIFICADOR</b>x · 2</span><span class=\"token\" data-s=\"19\"><b>OPREL</b>&gt; · 2</span><span class=\"token\" data-s=\"20\"><b>INTEIRO</b>2 · 2</span><span class=\"token\" data-s=\"21\"><b>PONTOVIRGULA</b>; · 2</span></div><div class=\"msgs\"><div data-s-out=\"1\">Início: cursor antes do primeiro caractere, <b>linha = 1</b>, lista de tokens vazia.</div><div data-s=\"1\" data-s-out=\"2\"><span class=\"mono\">x</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, x, 1〉</span></div><div data-s=\"2\" data-s-out=\"3\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"3\" data-s-out=\"4\"><span class=\"mono\">=</span> está na tabela de tokens → <span class=\"mono\">〈ATRIBUICAO, =, 1〉</span></div><div data-s=\"4\" data-s-out=\"5\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"5\" data-s-out=\"6\"><span class=\"mono\">(</span> está na tabela de tokens → <span class=\"mono\">〈ABREPAR, (, 1〉</span></div><div data-s=\"6\" data-s-out=\"7\"><span class=\"mono\">a</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, a, 1〉</span></div><div data-s=\"7\" data-s-out=\"8\"><span class=\"mono\">+</span> está na tabela de tokens → <span class=\"mono\">〈OPSOMA, +, 1〉</span></div><div data-s=\"8\" data-s-out=\"9\"><span class=\"mono\">3</span> casa com [0-9] → <span class=\"mono\">〈INTEIRO, 3, 1〉</span></div><div data-s=\"9\" data-s-out=\"10\"><span class=\"mono\">)</span> está na tabela de tokens → <span class=\"mono\">〈FECHAPAR, ), 1〉</span></div><div data-s=\"10\" data-s-out=\"11\"><span class=\"mono\">*</span> está na tabela de tokens → <span class=\"mono\">〈OPMUL, *, 1〉</span></div><div data-s=\"11\" data-s-out=\"12\"><span class=\"mono\">y</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, y, 1〉</span></div><div data-s=\"12\" data-s-out=\"13\"><span class=\"mono\">;</span> está na tabela de tokens → <span class=\"mono\">〈PONTOVIRGULA, ;, 1〉</span></div><div data-s=\"13\" data-s-out=\"14\"><span class=\"mono\">⏎</span> quebra de linha: não vira token, mas o contador passa a <b>linha = 2</b>. É daqui que sai o número de linha das mensagens de erro.</div><div data-s=\"14\" data-s-out=\"15\"><span class=\"mono\">z</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, z, 2〉</span></div><div data-s=\"15\" data-s-out=\"16\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"16\" data-s-out=\"17\"><span class=\"mono\">=</span> está na tabela de tokens → <span class=\"mono\">〈ATRIBUICAO, =, 2〉</span></div><div data-s=\"17\" data-s-out=\"18\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"18\" data-s-out=\"19\"><span class=\"mono\">x</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, x, 2〉</span></div><div data-s=\"19\" data-s-out=\"20\"><span class=\"mono\">&gt;</span> está na tabela de tokens → <span class=\"mono\">〈OPREL, &gt;, 2〉</span></div><div data-s=\"20\" data-s-out=\"21\"><span class=\"mono\">2</span> casa com [0-9] → <span class=\"mono\">〈INTEIRO, 2, 2〉</span></div><div data-s=\"21\" data-s-out=\"22\"><span class=\"mono\">;</span> está na tabela de tokens → <span class=\"mono\">〈PONTOVIRGULA, ;, 2〉</span></div><div data-s=\"22\">Fim da string: <b>16 tokens</b>. Repare que nenhum token foi gerado para espaço ou quebra de linha, mas cada token guarda a linha em que apareceu.</div></div>",
   "notas": "A dica dos slides: não é preciso simular um AFD. Basta percorrer a string e comparar cada caractere (e, numa linguagem maior, olhar o próximo caractere para lexemas com mais de um símbolo, como >= ou ==). A saída é exatamente a de print(lexer(...)) no último slide: (IDENTIFICADOR x 1), (ATRIBUICAO = 1), …, (PONTOVIRGULA ; 2)."
  },
  {
   "titulo": "2x é erro léxico? E k?",
   "html": "<div class=\"fita\"><span class=\"cel mono\" data-s-cls=\"1:hl 2:-hl 2:ok\">y</span><span class=\"cel mono\" data-s-cls=\"2:hl 3:-hl 3:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"3:hl 4:-hl 4:ok\">=</span><span class=\"cel mono\" data-s-cls=\"4:hl 5:-hl 5:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"5:hl 6:-hl 6:ok\">2</span><span class=\"cel mono\" data-s-cls=\"6:hl 7:-hl 7:ok\">x</span><span class=\"cel mono\" data-s-cls=\"7:hl 8:-hl 8:ok\">;</span><span class=\"cel mono\" data-s-cls=\"8:hl 9:-hl 9:dim\">⏎</span><span class=\"cel mono\" data-s-cls=\"9:hl 10:-hl 10:ok\">b</span><span class=\"cel mono\" data-s-cls=\"10:hl 11:-hl 11:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"11:hl 12:-hl 12:ok\">=</span><span class=\"cel mono\" data-s-cls=\"12:hl 13:-hl 13:dim\">␣</span><span class=\"cel mono\" data-s-cls=\"13:err\">k</span><span class=\"cel mono\" data-s-cls=\"14:hl 15:-hl 15:ok\">+</span><span class=\"cel mono\" data-s-cls=\"15:hl 16:-hl 16:ok\">1</span><span class=\"cel mono\" data-s-cls=\"16:hl 17:-hl 17:ok\">;</span></div><p class=\"muted peq\" style=\"text-align:center\">código-fonte, caractere por caractere (␣ = espaço, ⏎ = quebra de linha) · <span class=\"slot\" style=\"display:inline-grid\"><span class=\"pill\" data-s-out=\"8\">linha = 1</span><span class=\"pill\" data-s=\"8\">linha = 2</span></span></p><div class=\"toks\"><span class=\"token\" data-s=\"1\"><b>IDENTIFICADOR</b>y · 1</span><span class=\"token\" data-s=\"3\"><b>ATRIBUICAO</b>= · 1</span><span class=\"token\" data-s=\"5\"><b>INTEIRO</b>2 · 1</span><span class=\"token\" data-s=\"6\"><b>IDENTIFICADOR</b>x · 1</span><span class=\"token\" data-s=\"7\"><b>PONTOVIRGULA</b>; · 1</span><span class=\"token\" data-s=\"9\"><b>IDENTIFICADOR</b>b · 2</span><span class=\"token\" data-s=\"11\"><b>ATRIBUICAO</b>= · 2</span><span class=\"pill err\" data-s=\"13\">erro léxico: 'k' na linha 2</span><span class=\"token\" data-s=\"14\"><b>OPSOMA</b>+ · 2</span><span class=\"token\" data-s=\"15\"><b>INTEIRO</b>1 · 2</span><span class=\"token\" data-s=\"16\"><b>PONTOVIRGULA</b>; · 2</span></div><div class=\"msgs\"><div data-s-out=\"1\">Início: cursor antes do primeiro caractere, <b>linha = 1</b>, lista de tokens vazia.</div><div data-s=\"1\" data-s-out=\"2\"><span class=\"mono\">y</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, y, 1〉</span></div><div data-s=\"2\" data-s-out=\"3\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"3\" data-s-out=\"4\"><span class=\"mono\">=</span> está na tabela de tokens → <span class=\"mono\">〈ATRIBUICAO, =, 1〉</span></div><div data-s=\"4\" data-s-out=\"5\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"5\" data-s-out=\"6\"><span class=\"mono\">2</span> casa com [0-9] → <span class=\"mono\">〈INTEIRO, 2, 1〉</span></div><div data-s=\"6\" data-s-out=\"7\"><span class=\"mono\">x</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, x, 1〉</span></div><div data-s=\"7\" data-s-out=\"8\"><span class=\"mono\">;</span> está na tabela de tokens → <span class=\"mono\">〈PONTOVIRGULA, ;, 1〉</span></div><div data-s=\"8\" data-s-out=\"9\"><span class=\"mono\">⏎</span> quebra de linha: não vira token, mas o contador passa a <b>linha = 2</b>. É daqui que sai o número de linha das mensagens de erro.</div><div data-s=\"9\" data-s-out=\"10\"><span class=\"mono\">b</span> casa com [abcxyz] → <span class=\"mono\">〈IDENTIFICADOR, b, 2〉</span></div><div data-s=\"10\" data-s-out=\"11\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"11\" data-s-out=\"12\"><span class=\"mono\">=</span> está na tabela de tokens → <span class=\"mono\">〈ATRIBUICAO, =, 2〉</span></div><div data-s=\"12\" data-s-out=\"13\"><span class=\"mono\">␣</span> espaço: o léxico <b>descarta</b>, não vira token.</div><div data-s=\"13\" data-s-out=\"14\"><span class=\"mono\">k</span> não está na tabela nem em [abcxyz] nem em [0-9]: <b>erro léxico na linha 2</b>.</div><div data-s=\"14\" data-s-out=\"15\"><span class=\"mono\">+</span> está na tabela de tokens → <span class=\"mono\">〈OPSOMA, +, 2〉</span></div><div data-s=\"15\" data-s-out=\"16\"><span class=\"mono\">1</span> casa com [0-9] → <span class=\"mono\">〈INTEIRO, 1, 2〉</span></div><div data-s=\"16\" data-s-out=\"17\"><span class=\"mono\">;</span> está na tabela de tokens → <span class=\"mono\">〈PONTOVIRGULA, ;, 2〉</span></div><div data-s=\"17\">Resumo: <span class=\"mono\">2x</span> virou dois tokens válidos (INTEIRO, IDENTIFICADOR) e <b>não</b> deu erro léxico; quem vai reclamar é o sintático. Já <span class=\"mono\">k</span> não pertence ao alfabeto da linguagem: erro léxico na linha 2.</div></div>",
   "notas": "Os slides dizem que a detecção de erros léxicos depende da implementação. Aqui, como inteiros têm 1 dígito, \"2x\" é lido como inteiro seguido de identificador: nada de erro léxico, o problema fica para o sintático. Outra implementação (que lê o lexema inteiro até o separador) poderia acusar \"2x\" como lexema inválido. Do mesmo jeito, IF numa linguagem case-sensitive pode ser um identificador válido, não a palavra reservada if."
  },
  {
   "titulo": "Lexicamente certo, sintaticamente errado",
   "html": "<div class=\"fita\"><span class=\"cel mono\">=</span><span class=\"cel mono\">␣</span><span class=\"cel mono\">x</span><span class=\"cel mono\">␣</span><span class=\"cel mono\">(</span><span class=\"cel mono\">␣</span><span class=\"cel mono\">;</span></div><div class=\"toks\"><span class=\"token\" data-s=\"1\"><b>ATRIBUICAO</b>= · 1</span><span class=\"token\" data-s=\"1\"><b>IDENTIFICADOR</b>x · 1</span><span class=\"token\" data-s=\"1\"><b>ABREPAR</b>( · 1</span><span class=\"token\" data-s=\"1\"><b>PONTOVIRGULA</b>; · 1</span></div><p data-s=\"2\"><span class=\"pill ok\">léxico: OK</span> todos os lexemas estão na tabela.</p><p data-s=\"3\"><span class=\"pill err\">sintático: erro</span> nenhuma regra da gramática começa com ATRIBUICAO; e ( não foi fechado.</p><p data-s=\"4\" class=\"muted\">Por isso os slides dizem que o léxico trata o código como linguagem <b>regular</b> (cada palavra isolada) e o sintático, como <b>livre de contexto</b> (a ordem importa, e há aninhamento como parênteses).</p>",
   "notas": "Exemplo dos slides: \"x = if 1 >= 2 = x+3 else x + % 2 * y true for\" faz parte de Σ* (só lexemas válidos), então passa pelo léxico, mas não é um programa. Pegadinha de prova: \"lexicamente correto\" não diz nada sobre a estrutura."
  },
  {
   "titulo": "O mesmo lexer em Python",
   "html": "<pre><code>class Token:\n    def __init__(self, tipo, valor, linha):\n        self.tipo = tipo\n        self.valor = valor\n        self.linha = linha\n\nTABELA = {'=': 'ATRIBUICAO', '(': 'ABREPAR', ')': 'FECHAPAR',\n          '+': 'OPSOMA', '-': 'OPSOMA', '*': 'OPMUL', '/': 'OPMUL',\n          '&gt;': 'OPREL', '&lt;': 'OPREL', ';': 'PONTOVIRGULA'}\n\ndef lexer(codigo):\n    tokens, linha = [], 1\n    for c in codigo:                 # percorre a string, sem simular AFD\n        if c == '\\n':\n            linha += 1                 # conta linhas\n        elif c == ' ':\n            continue                   # descarta espaço\n        elif c in TABELA:\n            tokens.append(Token(TABELA[c], c, linha))\n        elif c in 'abcxyz':\n            tokens.append(Token('IDENTIFICADOR', c, linha))\n        elif c.isdigit():\n            tokens.append(Token('INTEIRO', c, linha))\n        else:\n            raise SyntaxError(f\"erro léxico: '{c}' na linha {linha}\")\n    return tokens</code></pre><div class=\"fita\"><span class=\"cel\" data-s=\"1\">lexer(\"y = 2x;\")</span><span class=\"cel ok\" data-s=\"1\">[(IDENTIFICADOR y 1), (ATRIBUICAO = 1), (INTEIRO 2 1), (IDENTIFICADOR x 1), (PONTOVIRGULA ; 1)]</span></div><div class=\"fita\"><span class=\"cel\" data-s=\"2\">lexer(\"y = 2x;\\nb = k+1;\")</span><span class=\"cel err\" data-s=\"2\">SyntaxError: erro léxico: 'k' na linha 2</span></div>",
   "notas": "A classe Token é a dos slides (tipo, valor, linha). O dicionário TABELA é a tabela de tokens; os dois testes com elif cobrem as classes [abcxyz] e [0-9]. Numa linguagem com lexemas de mais de um caractere (==, >=, while), o laço precisa olhar à frente (lookahead) antes de decidir o token."
  }
 ]
},
{
 "id": "prog-d-ast",
 "titulo": "Da árvore sintática à AST e à notação polonesa reversa",
 "semana": 6,
 "topico": "Árvore sintática abstrata",
 "descricao": "A árvore de derivação de (2+3) x 4 encolhendo até a AST; expr/expr2 montando 2 + 3 − 4 associativo à esquerda; powTerm montando 2 ^ 3 ^ 4 à direita; e a pós-ordem que vira notação polonesa reversa e é avaliada com uma pilha.",
 "css": ".prog-d-ast .msgs{position:relative;min-height:4.4em;margin-top:10px}.prog-d-ast .msgs>div{position:absolute;left:0;right:0;top:0;padding:8px 12px;border-radius:8px;background:var(--surface2);border:1px solid var(--border)}.prog-d-ast .fita .cel{min-width:34px;text-align:center}.prog-d-ast .toks{display:flex;flex-wrap:wrap;gap:6px;min-height:2.4em;margin:8px 0}.prog-d-ast .slot{display:grid}.prog-d-ast .slot>*{grid-area:1/1}.prog-d-ast .lado{display:flex;gap:20px;flex-wrap:wrap;align-items:flex-start}.prog-d-ast .lado>*{flex:1 1 300px;min-width:0}",
 "slides": [
  {
   "titulo": "Árvore sintática × AST: (2 + 3) x 4",
   "html": "<svg viewBox=\"0 0 760 370\" role=\"img\" aria-label=\"Árvore sintática e AST de (2+3) x 4\"><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"200\" y1=\"28\" x2=\"200\" y2=\"48\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"200\" y1=\"68\" x2=\"110\" y2=\"88\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"200\" y1=\"68\" x2=\"210\" y2=\"88\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"200\" y1=\"68\" x2=\"300\" y2=\"88\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"108\" x2=\"110\" y2=\"128\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"300\" y1=\"108\" x2=\"300\" y2=\"128\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"148\" x2=\"40\" y2=\"168\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"148\" x2=\"110\" y2=\"168\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"148\" x2=\"185\" y2=\"168\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"188\" x2=\"50\" y2=\"208\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"188\" x2=\"120\" y2=\"208\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"110\" y1=\"188\" x2=\"190\" y2=\"208\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"50\" y1=\"228\" x2=\"50\" y2=\"248\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"190\" y1=\"228\" x2=\"190\" y2=\"248\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"50\" y1=\"268\" x2=\"50\" y2=\"288\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"190\" y1=\"268\" x2=\"190\" y2=\"288\"/><line class=\"edge\" data-s-cls=\"1:dim\" x1=\"50\" y1=\"308\" x2=\"50\" y2=\"328\"/><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"200\" y=\"27\" text-anchor=\"middle\">EXPR</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"200\" y=\"67\" text-anchor=\"middle\">TERM</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"110\" y=\"107\" text-anchor=\"middle\">TERM</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"210\" y=\"107\" text-anchor=\"middle\" style=\"font-weight:700\">x</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"300\" y=\"107\" text-anchor=\"middle\">FACTOR</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"110\" y=\"147\" text-anchor=\"middle\">FACTOR</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"300\" y=\"147\" text-anchor=\"middle\" style=\"font-weight:700\">4</text><text class=\"lbl mono\" data-s-cls=\"1:dim\" x=\"40\" y=\"187\" text-anchor=\"middle\">(</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"110\" y=\"187\" text-anchor=\"middle\">EXPR</text><text class=\"lbl mono\" data-s-cls=\"1:dim\" x=\"185\" y=\"187\" text-anchor=\"middle\">)</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"50\" y=\"227\" text-anchor=\"middle\">EXPR</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"120\" y=\"227\" text-anchor=\"middle\" style=\"font-weight:700\">+</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"190\" y=\"227\" text-anchor=\"middle\">TERM</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"50\" y=\"267\" text-anchor=\"middle\">TERM</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"190\" y=\"267\" text-anchor=\"middle\">FACTOR</text><text class=\"lbl peq muted\" data-s-cls=\"1:dim\" x=\"50\" y=\"307\" text-anchor=\"middle\">FACTOR</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"190\" y=\"307\" text-anchor=\"middle\" style=\"font-weight:700\">3</text><text class=\"lbl mono\" data-s-cls=\"1:ok\" x=\"50\" y=\"347\" text-anchor=\"middle\" style=\"font-weight:700\">2</text><line class=\"edge\" x1=\"395\" y1=\"20\" x2=\"395\" y2=\"350\" style=\"stroke-dasharray:4 6\"/><text class=\"lbl peq muted\" x=\"200\" y=\"366\" text-anchor=\"middle\">árvore sintática (derivação)</text><g data-s=\"2\"><text class=\"lbl peq muted\" x=\"590\" y=\"366\" text-anchor=\"middle\">AST (árvore sintática abstrata)</text><line class=\"edge\" x1=\"590\" y1=\"80\" x2=\"520\" y2=\"150\"/><line class=\"edge\" x1=\"590\" y1=\"80\" x2=\"670\" y2=\"150\"/><line class=\"edge\" x1=\"520\" y1=\"170\" x2=\"470\" y2=\"240\"/><line class=\"edge\" x1=\"520\" y1=\"170\" x2=\"570\" y2=\"240\"/><g data-s-cls=\"3:hl\"><circle class=\"node\" cx=\"590\" cy=\"60\" r=\"20\"/><text class=\"lbl mono\" x=\"590\" y=\"65\" text-anchor=\"middle\">x</text></g><g data-s-cls=\"3:ok\"><circle class=\"node\" cx=\"520\" cy=\"150\" r=\"20\"/><text class=\"lbl mono\" x=\"520\" y=\"155\" text-anchor=\"middle\">+</text></g><g><circle class=\"node\" cx=\"670\" cy=\"150\" r=\"20\"/><text class=\"lbl mono\" x=\"670\" y=\"155\" text-anchor=\"middle\">4</text></g><g><circle class=\"node\" cx=\"470\" cy=\"240\" r=\"20\"/><text class=\"lbl mono\" x=\"470\" y=\"245\" text-anchor=\"middle\">2</text></g><g><circle class=\"node\" cx=\"570\" cy=\"240\" r=\"20\"/><text class=\"lbl mono\" x=\"570\" y=\"245\" text-anchor=\"middle\">3</text></g></g></svg><div class=\"msgs\"><div data-s-out=\"1\">À esquerda, a árvore de derivação pela gramática EXPR → EXPR + TERM | TERM, TERM → TERM x FACTOR | FACTOR, FACTOR → (EXPR) | a (com números no lugar de a).</div><div data-s=\"1\" data-s-out=\"2\">O que importa de verdade são os operadores e operandos (em verde). As cadeias EXPR → TERM → FACTOR e os parênteses só existiam para a gramática decidir a precedência.</div><div data-s=\"2\" data-s-out=\"3\">A AST guarda só a estrutura: operadores nos nós internos, operandos nas folhas.</div><div data-s=\"3\">Os parênteses sumiram, mas a informação continua lá: o + ficou mais fundo que o x, então será calculado antes. (2 + 3) x 4 = 20.</div></div>",
   "notas": "Árvore sintática (concreta) = registro completo da derivação, um nó por símbolo da gramática. AST = só o que as próximas fases (semântica, geração de código) precisam. Nos slides, a AST é montada com NoInterno(op, **kwargs) para operadores e estruturas e NoFolha(op, valor, linha) para identificadores e constantes, com o valor e a linha vindos do Token."
  },
  {
   "titulo": "expr / expr2 montando 2 + 3 − 4 (associa à esquerda)",
   "html": "<div class=\"lado\"><div><pre><code>def expr():\n    esq = term()\n    return expr2(esq)\n\ndef expr2(esq):\n    if tokenCorrente.tipo == \"OPSOMA\":\n        token = comparar()\n        dir = term()\n        no = NoInterno(\"expr\", oper=token.valor, esq=esq, dir=dir)\n        return expr2(no)  # o nó vira o esq\n    else:\n        return esq</code></pre></div><div><div class=\"fita\"><span class=\"cel mono\" data-s-cls=\"1:hl 2:-hl 2:ok\">2</span><span class=\"cel mono\" data-s-cls=\"2:hl 3:-hl 3:ok\">+</span><span class=\"cel mono\" data-s-cls=\"2:hl 3:-hl 3:ok\">3</span><span class=\"cel mono\" data-s-cls=\"3:hl 4:-hl 4:ok\">−</span><span class=\"cel mono\" data-s-cls=\"3:hl 4:-hl 4:ok\">4</span><span class=\"cel mono\" data-s-cls=\"4:hl\">EOF</span></div><svg viewBox=\"185 20 330 230\" role=\"img\" aria-label=\"AST de 2 + 3 − 4\"><g data-s=\"3\"><line class=\"edge\" x1=\"380\" y1=\"60\" x2=\"280\" y2=\"120\"/><line class=\"edge\" x1=\"380\" y1=\"60\" x2=\"480\" y2=\"120\"/><g data-s-cls=\"4:hl\"><circle class=\"node\" cx=\"380\" cy=\"50\" r=\"20\"/><text class=\"lbl mono\" x=\"380\" y=\"55\" text-anchor=\"middle\">−</text></g><g><circle class=\"node\" cx=\"480\" cy=\"140\" r=\"20\"/><text class=\"lbl mono\" x=\"480\" y=\"145\" text-anchor=\"middle\">4</text></g></g><g data-s=\"2\"><line class=\"edge\" x1=\"280\" y1=\"150\" x2=\"220\" y2=\"200\"/><line class=\"edge\" x1=\"280\" y1=\"150\" x2=\"340\" y2=\"200\"/><g data-s-cls=\"3:dim 4:-dim\"><circle class=\"node\" cx=\"280\" cy=\"140\" r=\"20\"/><text class=\"lbl mono\" x=\"280\" y=\"145\" text-anchor=\"middle\">+</text></g><g><circle class=\"node\" cx=\"340\" cy=\"220\" r=\"20\"/><text class=\"lbl mono\" x=\"340\" y=\"225\" text-anchor=\"middle\">3</text></g></g><g data-s=\"1\"><g><circle class=\"node\" cx=\"220\" cy=\"220\" r=\"20\"/><text class=\"lbl mono\" x=\"220\" y=\"225\" text-anchor=\"middle\">2</text></g></g></svg></div></div><div class=\"msgs\"><div data-s-out=\"1\">Entrada: <span class=\"mono\">2 + 3 − 4 EOF</span>. Cada chamada de term() consome um número e devolve uma folha.</div><div data-s=\"1\" data-s-out=\"2\">expr() chama term(), que consome 2: <span class=\"mono\">esq = NoFolha(2)</span>.</div><div data-s=\"2\" data-s-out=\"3\">expr2(esq): o token é + (OPSOMA). comparar() consome o +, term() consome 3 e nasce <span class=\"mono\">NoInterno(\"expr\", oper=\"+\", esq=2, dir=3)</span>.</div><div data-s=\"3\" data-s-out=\"4\">A chamada <span class=\"mono\">expr2(no)</span> recebe a árvore anterior como esq. Vê o −, consome 4 e cria o nó − com o + <b>à esquerda</b>.</div><div data-s=\"4\">Próximo token é EOF: expr2 devolve o esq. Raiz = −. Árvore: (2 + 3) − 4 = 1. Associatividade à esquerda.</div></div>",
   "notas": "O truque é que o nó recém-criado vira o argumento esq da próxima chamada: cada operador novo \"abraça\" tudo o que já foi lido. Aqui (2+3)−4 e 2+(3−4) dão 1, mas com 8 − 3 − 2 a diferença aparece: à esquerda dá (8−3)−2 = 3; uma árvore associada à direita daria 8−(3−2) = 7, que está errado. É o exercício \"execute na mão 2 + 3 − 4\" dos slides."
  },
  {
   "titulo": "powTerm montando 2 ^ 3 ^ 4 (associa à direita)",
   "html": "<div class=\"lado\"><div><pre><code>def powTerm():\n    esq = factor()\n    if tokenCorrente.tipo == \"OPPOW\":\n        token = comparar()\n        dir = powTerm()   # recursão antes do nó\n        return NoInterno(\"powTerm\", oper=token.valor, esq=esq, dir=dir)\n    else:\n        return esq</code></pre></div><div><div class=\"fita\"><span class=\"cel mono\" data-s-cls=\"1:ok\">2</span><span class=\"cel mono\" data-s-cls=\"1:ok\">^</span><span class=\"cel mono\" data-s-cls=\"2:ok\">3</span><span class=\"cel mono\" data-s-cls=\"2:ok\">^</span><span class=\"cel mono\" data-s-cls=\"3:ok\">4</span></div><svg viewBox=\"165 20 330 230\" role=\"img\" aria-label=\"AST de 2 ^ 3 ^ 4\"><g data-s=\"1\"><g><circle class=\"node\" cx=\"200\" cy=\"140\" r=\"20\"/><text class=\"lbl mono\" x=\"200\" y=\"145\" text-anchor=\"middle\">2</text></g></g><g data-s=\"2\"><g><circle class=\"node\" cx=\"340\" cy=\"220\" r=\"20\"/><text class=\"lbl mono\" x=\"340\" y=\"225\" text-anchor=\"middle\">3</text></g></g><g data-s=\"3\"><g><circle class=\"node\" cx=\"460\" cy=\"220\" r=\"20\"/><text class=\"lbl mono\" x=\"460\" y=\"225\" text-anchor=\"middle\">4</text></g></g><g data-s=\"4\"><line class=\"edge\" x1=\"400\" y1=\"150\" x2=\"340\" y2=\"200\"/><line class=\"edge\" x1=\"400\" y1=\"150\" x2=\"460\" y2=\"200\"/><g data-s-cls=\"4:ok 5:-ok\"><circle class=\"node\" cx=\"400\" cy=\"140\" r=\"20\"/><text class=\"lbl mono\" x=\"400\" y=\"145\" text-anchor=\"middle\">^</text></g></g><g data-s=\"5\"><line class=\"edge\" x1=\"300\" y1=\"60\" x2=\"200\" y2=\"120\"/><line class=\"edge\" x1=\"300\" y1=\"60\" x2=\"400\" y2=\"120\"/><g data-s-cls=\"5:hl\"><circle class=\"node\" cx=\"300\" cy=\"50\" r=\"20\"/><text class=\"lbl mono\" x=\"300\" y=\"55\" text-anchor=\"middle\">^</text></g></g></svg></div></div><div class=\"msgs\"><div data-s-out=\"1\">Entrada: <span class=\"mono\">2 ^ 3 ^ 4</span>. Observe em que momento cada nó é criado.</div><div data-s=\"1\" data-s-out=\"2\">powTerm(): factor() consome 2, vê ^ e chama powTerm() <b>antes</b> de montar qualquer nó. O 2 fica esperando.</div><div data-s=\"2\" data-s-out=\"3\">Segunda chamada: factor() consome 3, vê ^ e chama powTerm() de novo. O 3 também fica esperando.</div><div data-s=\"3\" data-s-out=\"4\">Terceira chamada: factor() consome 4; não há ^, devolve a folha 4.</div><div data-s=\"4\" data-s-out=\"5\">A segunda chamada volta e monta ^(3, 4).</div><div data-s=\"5\">A primeira chamada volta e monta ^(2, ^(3, 4)). Raiz à esquerda, subárvore à direita: 2^(3^4) = 2^81, não (2^3)^4 = 4096.</div></div>",
   "notas": "A diferença para expr2 é onde a recursão acontece. Em expr2 o nó é criado antes da chamada recursiva (o resultado acumulado desce como esq): esquerda. Em powTerm a chamada recursiva acontece antes, e o nó é montado na volta: direita. A regra da gramática POWTERM → FACTOR [^ POWTERM] já tem a recursão à direita."
  },
  {
   "titulo": "Pós-ordem = notação polonesa reversa, avaliada com pilha",
   "html": "<div class=\"lado\"><div><svg viewBox=\"0 0 420 230\" role=\"img\" aria-label=\"AST de (2+3) x 4 com a ordem de visita\"><line class=\"edge\" x1=\"240\" y1=\"50\" x2=\"160\" y2=\"110\"/><line class=\"edge\" x1=\"240\" y1=\"50\" x2=\"320\" y2=\"110\"/><line class=\"edge\" x1=\"160\" y1=\"140\" x2=\"100\" y2=\"190\"/><line class=\"edge\" x1=\"160\" y1=\"140\" x2=\"220\" y2=\"190\"/><g data-s-cls=\"5:hl 6:-hl 6:ok\"><circle class=\"node\" cx=\"240\" cy=\"40\" r=\"20\"/><text class=\"lbl mono\" x=\"240\" y=\"45\" text-anchor=\"middle\">x</text></g><g data-s-cls=\"3:hl 4:-hl 4:ok\"><circle class=\"node\" cx=\"160\" cy=\"130\" r=\"20\"/><text class=\"lbl mono\" x=\"160\" y=\"135\" text-anchor=\"middle\">+</text></g><g data-s-cls=\"4:hl 5:-hl 5:ok\"><circle class=\"node\" cx=\"320\" cy=\"130\" r=\"20\"/><text class=\"lbl mono\" x=\"320\" y=\"135\" text-anchor=\"middle\">4</text></g><g data-s-cls=\"1:hl 2:-hl 2:ok\"><circle class=\"node\" cx=\"100\" cy=\"200\" r=\"20\"/><text class=\"lbl mono\" x=\"100\" y=\"205\" text-anchor=\"middle\">2</text></g><g data-s-cls=\"2:hl 3:-hl 3:ok\"><circle class=\"node\" cx=\"220\" cy=\"200\" r=\"20\"/><text class=\"lbl mono\" x=\"220\" y=\"205\" text-anchor=\"middle\">3</text></g><text class=\"lbl peq muted\" data-s=\"1\" x=\"100\" y=\"168\" text-anchor=\"middle\">1</text><text class=\"lbl peq muted\" data-s=\"2\" x=\"220\" y=\"168\" text-anchor=\"middle\">2</text><text class=\"lbl peq muted\" data-s=\"3\" x=\"190\" y=\"112\" text-anchor=\"middle\">3</text><text class=\"lbl peq muted\" data-s=\"4\" x=\"350\" y=\"98\" text-anchor=\"middle\">4</text><text class=\"lbl peq muted\" data-s=\"5\" x=\"272\" y=\"22\" text-anchor=\"middle\">5</text></svg></div><div><p class=\"muted peq\">saída da pós-ordem (Esq – Dir – Raiz)</p><div class=\"fita\"><span class=\"cel mono ok\" data-s=\"1\">2</span><span class=\"cel mono ok\" data-s=\"2\">3</span><span class=\"cel mono ok\" data-s=\"3\">+</span><span class=\"cel mono ok\" data-s=\"4\">4</span><span class=\"cel mono ok\" data-s=\"5\">x</span></div><p class=\"muted peq\">pilha de avaliação (topo em cima)</p><div class=\"pilha\"><span class=\"slot\"><span class=\"cel mono\" data-s=\"1\" data-s-out=\"3\">2</span><span class=\"cel mono ok\" data-s=\"3\" data-s-out=\"5\">5</span><span class=\"cel mono ok\" data-s=\"5\">20</span></span><span class=\"slot\"><span class=\"cel mono\" data-s=\"2\" data-s-out=\"3\">3</span><span class=\"cel mono\" data-s=\"4\" data-s-out=\"5\">4</span></span></div></div></div><div class=\"msgs\"><div data-s-out=\"1\">Percorremos a AST em pós-ordem: primeiro a subárvore esquerda, depois a direita, por último a raiz.</div><div data-s=\"1\" data-s-out=\"2\">Visita 1: folha 2. Na pós-ordem, imprime e empilha 2.</div><div data-s=\"2\" data-s-out=\"3\">Visita 2: folha 3. Imprime e empilha 3.</div><div data-s=\"3\" data-s-out=\"4\">Visita 3: nó +, depois dos dois filhos. Desempilha 3 e 2, calcula 2 + 3 = 5, empilha 5.</div><div data-s=\"4\" data-s-out=\"5\">Visita 4: folha 4. Imprime e empilha 4.</div><div data-s=\"5\">Visita 5: raiz x. Desempilha 4 e 5, calcula 5 x 4 = 20. Saída: <span class=\"mono\">2 3 + 4 x</span>, sem parênteses e sem ambiguidade.</div></div>",
   "notas": "Exemplo dos slides: (3+4)*5 vira 3 4 + 5 *; ((3−1)*(5/2))+10 vira 3 1 − 5 2 / * 10 +. A pós-ordem garante que, quando um operador é visitado, os valores dos dois operandos já estão no topo da pilha. Pré-ordem daria x + 2 3 4 (notação polonesa, prefixa); em-ordem daria 2 + 3 x 4, que perdeu os parênteses e por isso é ambígua."
  }
 ]
}
);
