// data/aulas/programacao.js — deck da matéria inteira (uma aula por semana), resumo rápido e glossário.
// Carregado depois de data/programacao.js. Formato em ferramentas/FORMATO.md.
window.DATA = window.DATA || {};
window.DATA.programacao = window.DATA.programacao || {};
window.DATA.programacao.aulas = [];

// ---------------------------------------------------------------- S1
window.DATA.programacao.aulas.push({
  semana: 1,
  titulo: 'Linguagens formais, autômatos e hierarquia de Chomsky',
  resumo: {
    pontos: [
      'Linguagem é qualquer subconjunto de Σ*. ε é a cadeia de tamanho 0 (não é símbolo de Σ) e {ε} ≠ ∅.',
      'AFD: δ: Q × Σ → Q, um único destino por (estado, símbolo). Aceita quando leu a cadeia inteira <b>e</b> parou num estado de F.',
      'AFN: δ: Q × Σε → 𝓟(Q). Aceita se <b>algum</b> ramo aceita. AFN e AFD reconhecem as mesmas linguagens: as regulares.',
      'Autômato de pilha = AFN + pilha (só o topo é acessível). "a, b → c": lê a, desempilha b, empilha c. Reconhece as LLCs (aⁿbⁿ, wwᴿ).',
      'Chomsky: regular ⊂ livre de contexto ⊂ sensível ao contexto ⊂ recursivamente enumerável. No compilador: léxico, sintático, semântico.',
      'Não são LLC: aⁿbⁿcⁿ, ww, aⁿbᵐcⁿᵐ. A máquina de Turing (lê, escreve, anda nos dois sentidos) reconhece essas.',
      'Lema do bombeamento: s = xyz, |y| ≥ 1, |xy| ≤ p, xyⁱz ∈ L para todo i ≥ 0. Só serve para provar que uma linguagem <b>não</b> é regular.'
    ],
    chave: 'Classifique pela memória que a leitura exige: memória fixa → regular; uma comparação aninhada (LIFO, cabe numa pilha) → livre de contexto; comparações cruzadas ou cópia na mesma ordem → sensível ao contexto.',
    pegadinha: 'aⁿbᵐ com n e m independentes é regular (a⁺b⁺); aⁿbⁿ não é. E terminar a leitura num estado não final também rejeita, sem passar pelo estado de erro.'
  },
  slides: [
    { titulo: 'A matéria inteira responde uma pergunta: esta cadeia pertence à linguagem?',
      html: `<div class="flow" data-s="1"><div class="card"><span class="lbl">Entrada</span>uma cadeia w</div><span class="arr">→</span><div class="card navy"><span class="lbl">Máquina</span>autômato, lexer ou parser</div><span class="arr">→</span><div class="card"><span class="lbl">Saída</span>aceita ou rejeita</div></div>
<div class="rows" data-s="2">
<div class="row"><b>Alfabeto Σ</b><span>conjunto finito e não vazio de símbolos: {0, 1}, {a, b, c}</span></div>
<div class="row"><b>Cadeia</b><span>sequência finita de símbolos de Σ: 1100. Comprimento |1100| = 4</span></div>
<div class="row"><b>ε</b><span>a cadeia vazia, |ε| = 0. É um conceito, não um símbolo de Σ</span></div>
</div>
<div class="card hl" data-s="3"><span class="lbl">Operações</span>Concatenação: α = 1100, β = aabb ⇒ αβ = 1100aabb. Potência: (ab)³ = ababab, α⁰ = ε. Para toda w: wε = εw = w.</div>` },

    { titulo: 'Σ* reúne todas as cadeias, e uma linguagem é qualquer subconjunto dele',
      html: `<div class="split"><div>
<div class="rows" data-s="1">
<div class="row"><b>Σᵏ</b><span>cadeias de comprimento exatamente k; |Σᵏ| = |Σ|ᵏ</span></div>
<div class="row"><b>Σ*</b><span>Σ⁰ ∪ Σ¹ ∪ Σ² ∪ … (fecho de Kleene, inclui ε)</span></div>
<div class="row"><b>Σ⁺</b><span>Σ* − {ε} (fecho positivo)</span></div>
<div class="row"><b>L ⊆ Σ*</b><span>linguagem: conjunto de cadeias, finito ou infinito</span></div>
</div></div><div>
<div class="card" data-s="2"><span class="lbl">Exemplo resolvido</span>Σ = {a, b}. Quantas cadeias têm comprimento até 3?</div>
<p class="big" data-s="3">1 + 2 + 4 + 8 = 15</p>
<p data-s="4">Σ⁰ tem só ε. Sem ε (pergunta sobre Σ⁺), seriam 14.</p>
</div></div>
<div class="trap" data-s="5"><h4>{ε} ≠ ∅</h4><p>{ε} é uma linguagem com uma cadeia (a vazia); ∅ não tem nenhuma. E Σ é finito, mas Σ* é infinito.</p></div>` },

    { titulo: 'Um AFD é uma 5-upla em que cada par (estado, símbolo) leva a um único estado',
      html: `<div class="split"><div class="diagram" data-s="1"><svg viewBox="0 0 420 200" role="img" aria-label="Porta automática como AFD">
<path class="edge" d="M30,110 L68,110" marker-end="url(#seta)"/>
<path class="edge" d="M148,96 Q210,58 272,96" marker-end="url(#seta)"/><text class="lbl" x="210" y="66" text-anchor="middle">Frente</text>
<path class="edge" d="M272,126 Q210,166 148,126" marker-end="url(#seta)"/><text class="lbl" x="210" y="172" text-anchor="middle">Nenhum</text>
<path class="edge" d="M96,72 C80,22 140,22 124,72" marker-end="url(#seta)"/><text class="lbl" x="110" y="20" text-anchor="middle">Nenhum</text>
<path class="edge" d="M296,72 C280,22 340,22 324,72" marker-end="url(#seta)"/><text class="lbl" x="310" y="20" text-anchor="middle">Frente</text>
<circle class="node" cx="110" cy="110" r="40"/><text class="lbl" x="110" y="115" text-anchor="middle">Fechado</text>
<circle class="node" cx="310" cy="110" r="40"/><text class="lbl" x="310" y="115" text-anchor="middle">Aberto</text>
</svg></div><div>
<p data-s="1">Porta automática: para cada estado e cada estímulo dos tapetes, um próximo estado. Essa tabela é a função δ.</p>
<div class="rows" data-s="2">
<div class="row"><b>Q</b><span>estados (finito)</span></div>
<div class="row"><b>Σ</b><span>alfabeto</span></div>
<div class="row"><b>δ</b><span>Q × Σ → Q</span></div>
<div class="row"><b>q0</b><span>um único estado inicial</span></div>
<div class="row"><b>F ⊆ Q</b><span>finais: zero, um ou vários</span></div>
</div></div></div>
<div class="key" data-s="3">Uma cadeia é aceita quando, ao mesmo tempo, todos os símbolos foram lidos e o AFD parou num estado de F.</div>` },

    { deck: 'prog-d-afd' },

    { titulo: 'Uma linguagem é regular quando algum AFD a reconhece, e toda linguagem finita é regular',
      html: `<div class="diagram" data-s="1"><svg viewBox="0 0 640 140" role="img" aria-label="AFD que aceita as cadeias de tamanho 2">
<path class="edge" d="M10,80 L36,80" marker-end="url(#seta)"/>
<path class="edge" d="M84,80 L176,80" marker-end="url(#seta)"/><text class="lbl mono" x="130" y="70" text-anchor="middle">a, b</text>
<path class="edge" d="M224,80 L316,80" marker-end="url(#seta)"/><text class="lbl mono" x="270" y="70" text-anchor="middle">a, b</text>
<path class="edge" d="M364,80 L456,80" marker-end="url(#seta)"/><text class="lbl mono" x="410" y="70" text-anchor="middle">a, b</text>
<path class="edge" d="M468,58 C455,14 505,14 492,58" marker-end="url(#seta)"/><text class="lbl mono" x="525" y="28">a, b</text>
<circle class="node" cx="60" cy="80" r="24"/><text class="lbl" x="60" y="85" text-anchor="middle">q0</text>
<circle class="node" cx="200" cy="80" r="24"/><text class="lbl" x="200" y="85" text-anchor="middle">q1</text>
<circle class="node ok" cx="340" cy="80" r="24"/><circle class="node" cx="340" cy="80" r="19" style="fill:none"/><text class="lbl" x="340" y="85" text-anchor="middle">q2</text>
<circle class="node err" cx="480" cy="80" r="24"/><text class="lbl" x="480" y="85" text-anchor="middle">q3</text>
<text class="lbl peq muted" x="480" y="125" text-anchor="middle">estado de erro</text>
</svg></div>
<p data-s="2">Esse AFD aceita exatamente {aa, ab, ba, bb}: para uma linguagem finita, basta um caminho de estados por cadeia. Se M reconhece L, escrevemos L(M) = L.</p>
<div class="card hl" data-s="3"><span class="lbl">Teste rápido</span>Leia a cadeia uma vez com um caderno de tamanho fixo. Se dá para decidir, é regular.</div>
<div class="grid g3" data-s="4"><div class="card"><b>aⁿbⁿ</b>: contar n sem limite</div><div class="card"><b>aᵖ, p primo</b>: sem padrão periódico</div><div class="card"><b>ww</b>: lembrar a 1ª metade inteira</div></div>` },

    { titulo: 'Um AFN pode ter vários destinos, nenhum destino, ou mudar de estado sem ler nada',
      html: `<div class="rows" data-s="1">
<div class="row"><b>AFD</b><span>δ: Q × Σ → Q, sempre exatamente um estado</span></div>
<div class="row"><b>AFN</b><span>δ: Q × Σε → 𝓟(Q), com Σε = Σ ∪ {ε}: um conjunto de estados, que pode ser ∅</span></div>
</div>
<div class="split"><div class="card" data-s="2"><span class="lbl">Conjunto das partes</span>𝓟({1, 2, 3}) = {∅, {1}, {2}, {3}, {1,2}, {1,3}, {2,3}, {1,2,3}}. Cada elemento é um conjunto, e |𝓟(A)| = 2<sup>|A|</sup> = 8.</div>
<div class="diagram" data-s="3"><svg viewBox="0 0 520 130" role="img" aria-label="AFN para a^n b^m sem estado de erro">
<path class="edge" d="M15,85 L46,85" marker-end="url(#seta)"/>
<path class="edge" d="M94,85 L216,85" marker-end="url(#seta)"/><text class="lbl mono" x="155" y="75" text-anchor="middle">a</text>
<path class="edge" d="M264,85 L386,85" marker-end="url(#seta)"/><text class="lbl mono" x="325" y="75" text-anchor="middle">b</text>
<path class="edge" d="M228,63 C215,15 265,15 252,63" marker-end="url(#seta)"/><text class="lbl mono" x="240" y="20" text-anchor="middle">a</text>
<path class="edge" d="M398,63 C385,15 435,15 422,63" marker-end="url(#seta)"/><text class="lbl mono" x="410" y="20" text-anchor="middle">b</text>
<circle class="node" cx="70" cy="85" r="24"/><text class="lbl" x="70" y="90" text-anchor="middle">q0</text>
<circle class="node" cx="240" cy="85" r="24"/><text class="lbl" x="240" y="90" text-anchor="middle">q1</text>
<circle class="node ok" cx="410" cy="85" r="24"/><circle class="node" cx="410" cy="85" r="19" style="fill:none"/><text class="lbl" x="410" y="90" text-anchor="middle">q2</text>
</svg><p class="peq">a⁺b⁺ como AFN: sem estado de erro. Transição faltando = ∅, o ramo morre.</p></div></div>
<div class="key" data-s="4">No AFN a aceitação é existencial: basta um ramo terminar a leitura num estado final.</div>` },

    { deck: 'prog-d-afn' },

    { titulo: 'AFN e AFD têm o mesmo poder: cada conjunto de estados ativos vira um estado do AFD',
      html: `<div class="flow" data-s="1"><div class="card"><span class="lbl">AFD → AFN</span>todo AFD já é um AFN (cada δ devolve um conjunto unitário)</div><span class="arr">⇄</span><div class="card"><span class="lbl">AFN → AFD</span>construção dos subconjuntos</div></div>
<div class="card" data-s="2"><span class="lbl">Exemplo resolvido: a construção</span>
<ol class="steps">
<li data-s="2">Estado inicial do AFD = fecho-ε de {q0}.</li>
<li data-s="3">Para cada conjunto e cada símbolo: junte os destinos de todos os estados do conjunto e aplique o fecho-ε.</li>
<li data-s="4">Um conjunto é final se contém algum estado de F.</li>
</ol></div>
<div class="split"><div class="card hl" data-s="5"><span class="lbl">Preço</span>Os estados do AFD são elementos de 𝓟(Q): um AFN com 4 estados pode virar um AFD com até 2⁴ = 16.</div>
<div class="key" data-s="6">AFN e AFD reconhecem exatamente as linguagens regulares. O AFN só é mais fácil de projetar e pode ser menor.</div></div>` },

    { titulo: 'Para contar sem limite, o autômato de pilha soma ao AFN uma pilha em que só o topo é visível',
      html: `<div class="card" data-s="1"><span class="lbl">O problema</span>aⁿbⁿ exige lembrar quantos a vieram, e um número finito de estados não conta até qualquer n.</div>
<p class="big" data-s="2">M = (Q, Σ, Γ, δ, q0, F) &nbsp;·&nbsp; δ: Q × Σε × Γε → 𝓟(Q × Γε)</p>
<div class="grid g4" data-s="3">
<div class="card"><b>Σε</b><br>pode não ler nada da fita</div>
<div class="card"><b>Γε na entrada</b><br>pode não desempilhar</div>
<div class="card"><b>Γε na saída</b><br>pode não empilhar</div>
<div class="card"><b>𝓟(…)</b><br>é não determinístico</div>
</div>
<div class="card hl" data-s="4"><span class="lbl">Por que não determinístico</span>APs determinísticos existem, mas não reconhecem todas as LLCs: wwᴿ precisa "chutar" onde fica o meio.</div>` },

    { deck: 'prog-d-ap' },

    { titulo: 'A hierarquia de Chomsky encaixa as classes, e cada classe vira uma etapa do compilador',
      html: `<div class="diagram"><svg viewBox="0 0 900 300" role="img" aria-label="Hierarquia de Chomsky">
<g data-s="4"><rect class="box roxo" x="10" y="10" width="880" height="280" rx="14"/><text class="lbl" x="25" y="33">Tipo 0 · recursivamente enumeráveis · máquina de Turing</text></g>
<g data-s="3"><rect class="box warn" x="40" y="45" width="820" height="235" rx="12"/><text class="lbl" x="55" y="68">Tipo 1 · sensíveis ao contexto · MT com fita limitada → análise semântica</text><text class="lbl mono" x="750" y="170" text-anchor="middle">aⁿbⁿcⁿ · ww</text><text class="lbl mono" x="750" y="195" text-anchor="middle">aⁿbᵐcⁿᵐ</text></g>
<g data-s="2"><rect class="box hl" x="70" y="82" width="560" height="188" rx="10"/><text class="lbl" x="85" y="105">Tipo 2 · livres de contexto · autômato de pilha → sintática</text><text class="lbl mono" x="520" y="170" text-anchor="middle">aⁿbⁿ · wwᴿ</text><text class="lbl mono" x="520" y="195" text-anchor="middle">aⁿbᵐcⁿ⁺ᵐ</text></g>
<g data-s="1"><rect class="box ok" x="100" y="120" width="300" height="140" rx="8"/><text class="lbl" x="115" y="145">Tipo 3 · regulares</text><text class="lbl" x="115" y="168">AFD / AFN → análise léxica</text><text class="lbl mono" x="115" y="205">finitas · a⁺b⁺</text><text class="lbl mono" x="115" y="230">termina em 0</text></g>
</svg></div>
<div class="key" data-s="5">A hierarquia é de inclusão: toda regular é LLC, toda LLC é sensível ao contexto. A prova pergunta a <b>menor</b> classe.</div>` },

    { titulo: 'Para classificar uma linguagem, pergunte de que memória a leitura precisa',
      html: `<ol class="steps">
<li data-s="1"><b>É finita?</b> Então é regular. Ponto.</li>
<li data-s="2"><b>Basta memória fixa?</b> (começa com, contém 11, contagem módulo k) → regular.</li>
<li data-s="3"><b>Uma comparação aninhada?</b> O último que entra casa com o primeiro que sai (aⁿbⁿ, wwᴿ, parênteses) → LLC.</li>
<li data-s="4"><b>Comparações cruzadas ou cópia na mesma ordem?</b> (aⁿbⁿcⁿ, ww) → sensível ao contexto.</li>
</ol>
<div class="card" data-s="5"><span class="lbl">Exemplo resolvido: aⁿbᵐcⁿ⁺ᵐ</span>Empilhe um X por a e por b; desempilhe um X por c. Uma pilha basta → <b>livre de contexto</b>, não regular.</div>` },

    { titulo: 'A menor classe de cada linguagem sai da memória que ela exige',
      html: `<div class="quiz"><p class="q">(1) aⁿbᵐ com n, m ≥ 1 &nbsp; (2) aⁿbⁿ &nbsp; (3) aⁿbⁿcⁿ &nbsp; (4) {w ∈ {0,1,2}* | o 5º símbolo é 2} &nbsp; (5) aⁱbʲcᵏ com i = j ou i = k</p>
<p class="r" data-s="2">(1) regular: n e m não se comparam, é a⁺b⁺. (2) LLC. (3) sensível ao contexto: a pilha é gasta casando a com b. (4) regular: basta contar até 5. (5) LLC: o AP chuta qual comparação fazer.</p></div>
<div class="trap" data-s="3"><h4>Subconjunto não herda a classe</h4><p>aⁿbⁿ ⊆ a*b*, e a*b* é regular, mas aⁿbⁿ não é. "É infinita, logo não é regular" também é falso: a*b* é infinita e regular.</p></div>` },

    { titulo: 'Lema do bombeamento: numa linguagem regular, toda cadeia longa tem um laço que pode se repetir',
      html: `<div class="diagram" data-s="1"><svg viewBox="0 0 640 150" role="img" aria-label="Laço repetido no AFD">
<path class="edge" d="M10,95 L36,95" marker-end="url(#seta)"/>
<path class="edge" d="M84,95 L276,95" marker-end="url(#seta)"/><text class="lbl mono" x="180" y="85" text-anchor="middle">x</text>
<path class="edge" data-s-cls="2:hl" d="M286,73 C265,15 335,15 314,73" marker-end="url(#seta)"/><text class="lbl mono" x="300" y="22" text-anchor="middle">y (laço)</text>
<path class="edge" d="M324,95 L516,95" marker-end="url(#seta)"/><text class="lbl mono" x="420" y="85" text-anchor="middle">z</text>
<circle class="node" cx="60" cy="95" r="24"/><text class="lbl" x="60" y="100" text-anchor="middle">q0</text>
<circle class="node" data-s-cls="2:hl" cx="300" cy="95" r="24"/><text class="lbl" x="300" y="100" text-anchor="middle">qᵢ</text>
<circle class="node ok" cx="540" cy="95" r="24"/><text class="lbl" x="540" y="100" text-anchor="middle">q_f</text>
<text class="lbl peq muted" x="300" y="140" text-anchor="middle">p estados, |s| ≥ p ⇒ p + 1 visitas ⇒ algum estado se repete (casa dos pombos)</text>
</svg></div>
<p class="big" data-s="3">s = xyz &nbsp;·&nbsp; |y| ≥ 1 &nbsp;·&nbsp; |xy| ≤ p &nbsp;·&nbsp; xyⁱz ∈ L para todo i ≥ 0</p>
<div class="card hl" data-s="4"><span class="lbl">Para que serve</span>É condição necessária para ser regular. Se falha, a linguagem não é regular. Se vale, não prova nada.</div>` },

    { titulo: 'Provar que aⁿbⁿ não é regular é um jogo de quatro jogadas contra um adversário',
      html: `<ol class="steps">
<li data-s="1">Suponha L regular. O adversário escolhe p (trabalhe com p genérico).</li>
<li data-s="2">Você escolhe s = aᵖbᵖ ∈ L, com |s| = 2p ≥ p.</li>
<li data-s="3">Qualquer divisão tem |xy| ≤ p, então y cai só nos a: y = aᵏ, k ≥ 1.</li>
<li data-s="4">Bombeie com i = 2: xy²z = aᵖ⁺ᵏbᵖ, mais a do que b ⇒ ∉ L. Contradição.</li>
</ol>
<div class="fita" data-s="3"><span class="cel">a</span><span class="cel" data-s-cls="3:hl">a</span><span class="cel" data-s-cls="3:hl">a</span><span class="cel">a</span><span class="cel">b</span><span class="cel">b</span><span class="cel">b</span><span class="cel">b</span></div>
<div class="key" data-s="5">Escolha s começando com aᵖ: a condição |xy| ≤ p obriga y a ficar dentro dos a, qualquer que seja a divisão.</div>` },

    { titulo: 'Para linguagens livres de contexto, o lema bombeia dois pedaços ao mesmo tempo',
      html: `<p class="big" data-s="1">s = uvxyz &nbsp;·&nbsp; |vy| ≥ 1 &nbsp;·&nbsp; |vxy| ≤ p &nbsp;·&nbsp; uvⁱxyⁱz ∈ L</p>
<div class="card" data-s="2"><span class="lbl">Intuição</span>Numa árvore sintática alta, alguma variável se repete num caminho da raiz às folhas. A subárvore entre as repetições pode ser copiada: v e y crescem juntos.</div>
<div class="card" data-s="3"><span class="lbl">Exemplo resolvido: aⁿbⁿcⁿ</span>Tome s = aᵖbᵖcᵖ. A janela vxy tem no máximo p símbolos, então não alcança a e c ao mesmo tempo. Bombear aumenta no máximo dois dos três blocos: as contagens deixam de ser iguais. Não é LLC.</div>
<div class="trap" data-s="4"><h4>Quem escolhe o quê</h4><p>Você escolhe s e i. Não escolhe p nem a divisão: o argumento precisa valer para toda divisão válida. i = 0 também vale.</p></div>` },

    { titulo: 'A máquina de Turing lê, escreve e anda nos dois sentidos, e por isso vai além da pilha',
      html: `<div class="card" data-s="1"><span class="lbl">Máquina de Turing</span>Fita infinita; a cabeça lê, escreve e se move para a esquerda ou para a direita. É o modelo do que é computável.</div>
<div class="fita" data-s="2"><span class="cel" data-s-cls="3:ok">a</span><span class="cel">a</span><span class="cel" data-s-cls="3:ok">b</span><span class="cel">b</span><span class="cel" data-s-cls="3:ok">c</span><span class="cel">c</span></div>
<p data-s="3">Para aⁿbⁿcⁿ: marca um a, um b e um c, volta ao início e repete. Aceita se tudo ficar marcado. É a volta que o AP não consegue dar.</p>
<div class="rows" data-s="4">
<div class="row"><b>Sensível ao contexto</b><span>reconhecida por MT com fita limitada ao tamanho da entrada</span></div>
<div class="row"><b>AFN + 2 pilhas</b><span>já tem o poder de uma máquina de Turing</span></div>
</div>` }
  ]
});

// ---------------------------------------------------------------- S3
window.DATA.programacao.aulas.push({
  semana: 3,
  titulo: 'Análise léxica e gramáticas',
  resumo: {
    pontos: [
      'Compilador: léxica (texto → tokens) → sintática (tokens → árvore) → semântica (árvore + tabela de símbolos) → geração. O frontend independe da máquina de destino; o backend depende.',
      'O léxico trata o código como linguagem regular; o sintático, como livre de contexto; o semântico, como sensível ao contexto.',
      'Lexema é o texto (60, meia); tipo de token é a classe (NUM, ID); token é o objeto 〈tipo, valor, linha〉.',
      'Erro léxico depende da implementação: 2x pode virar NUM + ID; IF numa linguagem case-sensitive é um ID válido. Lexicamente certo não é sintaticamente certo.',
      'Gramática G = (V, Σ, R, S), com V ∩ Σ = ∅. Gramática regular: A → a | aB | ε. GLC: A → β, com uma única variável à esquerda.',
      'Árvore sintática: variáveis nos nós internos, terminais nas folhas; lidas da esquerda para a direita, as folhas dão a cadeia.',
      'Ambígua: alguma cadeia tem duas árvores (a + a × a; dangling else). EXPR → EXPR + TERM, TERM → TERM × FACTOR, FACTOR → (EXPR) | a resolve com um nível por precedência.',
      'Toda GLC tem um AP equivalente: a pilha guarda o que falta derivar, expande variáveis e casa terminais.'
    ],
    chave: 'O léxico verifica e classifica cada palavra isolada (linguagem regular); o sintático verifica a ordem e o aninhamento dos tokens com uma gramática (linguagem livre de contexto).',
    pegadinha: 'Ambiguidade é propriedade da gramática, não da linguagem: a mesma linguagem de expressões tem uma gramática ambígua e outra que não é.'
  },
  slides: [
    { titulo: 'O compilador é uma linha de montagem: cada etapa entrega uma estrutura mais rica',
      html: `<div class="flow">
<div class="card" data-s="1"><span class="lbl">Léxica</span>texto → lista de tokens</div><span class="arr" data-s="2">→</span>
<div class="card" data-s="2"><span class="lbl">Sintática</span>tokens → árvore sintática</div><span class="arr" data-s="3">→</span>
<div class="card" data-s="3"><span class="lbl">Semântica</span>árvore → árvore verificada</div><span class="arr" data-s="4">→</span>
<div class="card" data-s="4"><span class="lbl">Geração</span>árvore → código</div>
</div>
<div class="grid g2" data-s="5">
<div class="card navy"><span class="lbl">Frontend</span>Independe da máquina de destino. É o que a disciplina implementa, mais um gerador simples (Python ou JavaScript).</div>
<div class="card"><span class="lbl">Backend</span>Otimização e código de máquina. Depende da máquina de destino.</div>
</div>` },

    { titulo: 'Cada etapa trata o programa como uma classe diferente da hierarquia de Chomsky',
      html: `<table class="tbl">
<tr><th>Etapa</th><th>Trata o código como</th><th>Como funciona</th></tr>
<tr data-s="1"><td><b>Léxica</b></td><td>linguagem regular</td><td>"um grande autômato finito formado por autômatos menores"</td></tr>
<tr data-s="2"><td><b>Sintática</b></td><td>livre de contexto: a ordem importa</td><td>recursão (pilha de chamadas) seguindo a gramática</td></tr>
<tr data-s="3"><td><b>Semântica</b></td><td>sensível ao contexto</td><td>percorre a árvore como precisar, com tabela de símbolos</td></tr>
</table>
<div class="key" data-s="4">Léxico: regular, palavras. Sintático: LLC, estrutura. Semântico: sensível ao contexto, significado.</div>` },

    { titulo: 'O léxico identifica as palavras; quem confere se a frase está bem formada é o sintático',
      html: `<p data-s="1">Em português, "O gato bebe leite." vira uma lista de tokens:</p>
<p data-s="2"><span class="token"><b>ARTIGO</b>O</span> <span class="token"><b>SUBSTANTIVO</b>gato</span> <span class="token"><b>VERBO</b>bebe</span> <span class="token"><b>SUBSTANTIVO</b>leite</span> <span class="token"><b>PONTUAÇÃO</b>.</span></p>
<div class="split"><div class="card" data-s="3"><span class="lbl">Gramática da frase</span><span class="mono">S → SN SV .<br>SN → artigo substantivo<br>SV → verbo SN | verbo substantivo</span></div>
<div class="card hl" data-s="4"><span class="lbl">Divisão do trabalho</span>A classificação em tipos é o que deixa o sintático simples: a gramática fala de ARTIGO e VERBO, não de cada palavra possível.</div></div>` },

    { deck: 'prog-d-lexer' },

    { titulo: 'Lexemas de mais de um caractere pedem um olhar à frente, e palavras-chave saem de uma tabela',
      html: `<div class="rows">
<div class="row" data-s="1"><b>= ou ==? &gt; ou &gt;=?</b><span>olhe o próximo caractere antes de fechar o token</span></div>
<div class="row" data-s="2"><b>Palavras</b><span>leia enquanto for letra; depois consulte a tabela: está lá, é palavra-chave; senão, ID</span></div>
<div class="row" data-s="3"><b>Espaços e comentários</b><span>descartados, não viram token; cada quebra de linha soma 1 na linha</span></div>
</div>
<div class="card" data-s="4"><span class="lbl">Exemplo resolvido: DSL do TAPI</span><span class="mono">passo meia espera 60;</span> vira</div>
<p data-s="5"><span class="token"><b>PASSO</b>passo</span> <span class="token"><b>ID</b>meia</span> <span class="token"><b>ESPERA</b>espera</span> <span class="token"><b>NUM</b>60</span> <span class="token"><b>PONTOVIRGULA</b>;</span> &nbsp;todos na linha 1</p>
<p class="peq" data-s="6">Com espera 60s, esse lexer gera NUM(60) e ID(s): dar erro léxico ou deixar para o sintático é decisão de projeto.</p>` },

    { titulo: 'Todo programa sintaticamente correto é lexicamente correto, mas não o contrário',
      html: `<div class="diagram"><svg viewBox="0 0 900 250" role="img" aria-label="L2 contido em L1">
<g data-s="1"><ellipse class="box hl" cx="450" cy="125" rx="430" ry="115"/><text class="lbl" x="130" y="56">L1 = {aⁿbᵐ | n, m ≥ 1} · o que o léxico aceita</text>
<text class="lbl mono" x="130" y="135">aab</text><text class="lbl mono" x="170" y="175">abbb</text><text class="lbl mono" x="700" y="130">aaabb</text><text class="lbl mono" x="680" y="180">abb</text></g>
<g data-s="2"><ellipse class="box ok" cx="450" cy="140" rx="200" ry="70"/><text class="lbl" x="450" y="110" text-anchor="middle">L2 = {aⁿbⁿ | n ≥ 1} · o sintático</text>
<text class="lbl mono" x="380" y="155">ab</text><text class="lbl mono" x="440" y="175">aabb</text><text class="lbl mono" x="500" y="150">aaabbb</text></g>
</svg></div>
<p data-s="3">Em L1 basta usar os símbolos certos num formato local. Em L2 a estrutura importa: é preciso contar.</p>
<div class="key" data-s="4">L2 ⊆ L1. "x = if 1 &gt;= 2 = x+3 else x + % 2 * y true for" só tem lexemas válidos: passa no léxico e falha no sintático.</div>` },

    { titulo: 'Uma gramática G = (V, Σ, R, S) gera cadeias reescrevendo variáveis até sobrarem terminais',
      html: `<div class="rows" data-s="1">
<div class="row"><b>V</b><span>variáveis (não terminais), em geral maiúsculas</span></div>
<div class="row"><b>Σ</b><span>terminais, disjuntos de V: V ∩ Σ = ∅</span></div>
<div class="row"><b>R</b><span>regras de produção, como S → aS</span></div>
<div class="row"><b>S ∈ V</b><span>variável inicial</span></div>
</div>
<div class="card" data-s="2"><span class="lbl">Exemplo resolvido</span><span class="mono">S → aA &nbsp; A → aA | bB &nbsp; B → bB | ε</span></div>
<p class="big" data-s="3">S ⇒ aA ⇒ aaA ⇒ aabB ⇒ aab</p>
<p data-s="4">Cada ⇒ troca uma variável pelo lado direito de uma regra. Pelo menos um a (S → aA) e um b (só bB tira de A): a linguagem é a⁺b⁺.</p>` },

    { titulo: 'Gramáticas pequenas geram as linguagens que já conhecemos dos autômatos',
      html: `<table class="tbl">
<tr><th>Gramática</th><th>Algumas cadeias</th><th>Linguagem</th></tr>
<tr data-s="1"><td class="mono">S → aS | a</td><td>a, aa, aaa</td><td>a⁺ (regular)</td></tr>
<tr data-s="2"><td class="mono">S → aAb &nbsp; A → aAb | ε</td><td>ab, aabb</td><td>aⁿbⁿ, n ≥ 1 (LLC)</td></tr>
</table>
<div class="quiz" data-s="3"><p class="q">Que linguagem S → aSa | bSb | ε gera? aba está nela?</p>
<p class="r" data-s="4">Palíndromos de tamanho par, wwᴿ: ε, aa, abba, baab. É LLC. aba não é gerada: faltariam as regras S → a | b.</p></div>` },

    { titulo: 'Gramática regular tem no máximo uma variável, sempre na ponta; a GLC aceita qualquer lado direito',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Regular</span><span class="mono">A → a &nbsp; A → aB &nbsp; A → Ba &nbsp; A → ε</span><br>Gera linguagem regular.</div>
<div class="card navy" data-s="2"><span class="lbl">Livre de contexto</span><span class="mono">A → β</span><br>Uma variável à esquerda; β é qualquer sequência. A é trocada sem olhar o que está ao redor.</div>
</div>
<div class="trap" data-s="3"><h4>Recursão não é o que decide</h4><p>S → aS | a é recursiva e gera a⁺, regular. E misturar A → aB com A → Ba quebra a garantia: S → aA | ε, A → Sb gera aⁿbⁿ.</p></div>` },

    { titulo: 'A árvore sintática registra a derivação: variáveis nos nós internos, terminais nas folhas',
      html: `<div class="split"><div class="diagram"><svg viewBox="0 0 520 300" role="img" aria-label="Árvore sintática de 000#111">
<g data-s="1"><path class="edge" d="M260,38 L140,68 M260,38 L260,68 M260,38 L380,68"/><circle class="node" cx="260" cy="25" r="16"/><text class="lbl" x="260" y="30" text-anchor="middle">A</text>
<text class="lbl mono" x="140" y="85" text-anchor="middle">0</text><circle class="node" cx="260" cy="80" r="16"/><text class="lbl" x="260" y="85" text-anchor="middle">A</text><text class="lbl mono" x="380" y="85" text-anchor="middle">1</text></g>
<g data-s="2"><path class="edge" d="M260,96 L180,123 M260,96 L260,123 M260,96 L340,123"/><text class="lbl mono" x="180" y="140" text-anchor="middle">0</text><circle class="node" cx="260" cy="135" r="16"/><text class="lbl" x="260" y="140" text-anchor="middle">A</text><text class="lbl mono" x="340" y="140" text-anchor="middle">1</text></g>
<g data-s="3"><path class="edge" d="M260,151 L220,178 M260,151 L260,178 M260,151 L300,178"/><text class="lbl mono" x="220" y="195" text-anchor="middle">0</text><circle class="node" cx="260" cy="190" r="16"/><text class="lbl" x="260" y="195" text-anchor="middle">A</text><text class="lbl mono" x="300" y="195" text-anchor="middle">1</text></g>
<g data-s="4"><path class="edge" d="M260,206 L260,228"/><circle class="node" cx="260" cy="242" r="16"/><text class="lbl" x="260" y="247" text-anchor="middle">B</text></g>
<g data-s="5"><path class="edge" d="M260,258 L260,276"/><text class="lbl mono ok" x="260" y="293" text-anchor="middle">#</text></g>
</svg></div><div>
<p class="mono">A → 0A1 | B &nbsp; B → #</p>
<ol class="steps">
<li data-s="1">A ⇒ 0A1</li><li data-s="2">⇒ 00A11</li><li data-s="3">⇒ 000A111</li><li data-s="4">⇒ 000B111</li><li data-s="5">⇒ 000#111</li>
</ol>
<p data-s="6">Lendo as folhas da esquerda para a direita: 000#111.</p>
</div></div>` },

    { titulo: 'Uma gramática é ambígua quando alguma cadeia tem duas árvores sintáticas',
      html: `<p class="mono" data-s="1">EXPR → EXPR + EXPR | EXPR × EXPR | ( EXPR ) | a &nbsp;&nbsp; cadeia: a + a × a</p>
<div class="diagram"><svg viewBox="0 0 900 250" role="img" aria-label="Duas árvores para a + a × a">
<g data-s="2"><path class="edge" d="M220,38 L120,78 M220,38 L220,78 M220,38 L320,78 M120,102 L60,142 M120,102 L120,142 M120,102 L180,142 M60,166 L60,196 M180,166 L180,196 M320,102 L320,142"/>
<circle class="node hl" cx="220" cy="25" r="14"/><text class="lbl" x="220" y="30" text-anchor="middle">E</text>
<circle class="node" cx="120" cy="90" r="14"/><text class="lbl" x="120" y="95" text-anchor="middle">E</text><text class="lbl mono hl" x="220" y="95" text-anchor="middle">×</text><circle class="node" cx="320" cy="90" r="14"/><text class="lbl" x="320" y="95" text-anchor="middle">E</text>
<circle class="node" cx="60" cy="154" r="14"/><text class="lbl" x="60" y="159" text-anchor="middle">E</text><text class="lbl mono" x="120" y="159" text-anchor="middle">+</text><circle class="node" cx="180" cy="154" r="14"/><text class="lbl" x="180" y="159" text-anchor="middle">E</text><text class="lbl mono" x="320" y="159" text-anchor="middle">a</text>
<text class="lbl mono" x="60" y="213" text-anchor="middle">a</text><text class="lbl mono" x="180" y="213" text-anchor="middle">a</text>
<text class="lbl" x="220" y="242" text-anchor="middle">(a + a) × a · com a = 2 dá 8</text></g>
<g data-s="3"><path class="edge" d="M680,38 L580,78 M680,38 L680,78 M680,38 L780,78 M580,102 L580,142 M780,102 L720,142 M780,102 L780,142 M780,102 L840,142 M720,166 L720,196 M840,166 L840,196"/>
<circle class="node hl" cx="680" cy="25" r="14"/><text class="lbl" x="680" y="30" text-anchor="middle">E</text>
<circle class="node" cx="580" cy="90" r="14"/><text class="lbl" x="580" y="95" text-anchor="middle">E</text><text class="lbl mono hl" x="680" y="95" text-anchor="middle">+</text><circle class="node" cx="780" cy="90" r="14"/><text class="lbl" x="780" y="95" text-anchor="middle">E</text>
<text class="lbl mono" x="580" y="159" text-anchor="middle">a</text><circle class="node" cx="720" cy="154" r="14"/><text class="lbl" x="720" y="159" text-anchor="middle">E</text><text class="lbl mono" x="780" y="159" text-anchor="middle">×</text><circle class="node" cx="840" cy="154" r="14"/><text class="lbl" x="840" y="159" text-anchor="middle">E</text>
<text class="lbl mono" x="720" y="213" text-anchor="middle">a</text><text class="lbl mono" x="840" y="213" text-anchor="middle">a</text>
<text class="lbl" x="680" y="242" text-anchor="middle">a + (a × a) · com a = 2 dá 6</text></g>
</svg></div>
<div class="key" data-s="4">Mesma cadeia, duas árvores (ou duas derivações mais à esquerda) ⇒ gramática ambígua. O compilador não saberia qual significado escolher.</div>` },

    { titulo: 'No dangling else, o mesmo else pode pertencer a dois ifs diferentes',
      html: `<p class="mono" data-s="1">stmt → if expr then stmt | if expr then stmt else stmt | other</p>
<div class="grid g2" data-s="2">
<div class="card"><span class="lbl">Leitura 1</span><pre><code>if E1 then
    if E2 then S1
    else S2</code></pre></div>
<div class="card"><span class="lbl">Leitura 2</span><pre><code>if E1 then
    if E2 then S1
else S2</code></pre></div>
</div>
<p data-s="3">A cadeia é a mesma: if E1 then if E2 then S1 else S2. São duas árvores.</p>
<div class="trap" data-s="4"><h4>A convenção das linguagens</h4><p>O else casa com o if mais próximo que ainda não tem else (leitura 1). A alternativa é exigir delimitadores, como chaves ou end.</p></div>` },

    { titulo: 'Um nível de gramática por precedência elimina a ambiguidade das expressões',
      html: `<pre><code>EXPR   → EXPR + TERM   | TERM
TERM   → TERM × FACTOR | FACTOR
FACTOR → ( EXPR ) | a</code></pre>
<div class="rows">
<div class="row" data-s="1"><b>Precedência</b><span>× só aparece em TERM, mais fundo na árvore, então é calculado antes do +</span></div>
<div class="row" data-s="2"><b>Associatividade</b><span>EXPR → EXPR + TERM é recursiva à esquerda: a + a + a vira (a + a) + a</span></div>
<div class="row" data-s="3"><b>Parênteses</b><span>FACTOR → (EXPR) volta ao topo e força outra ordem</span></div>
</div>
<div class="key" data-s="4">Na gramática sem ambiguidade, o operador mais perto da raiz é o calculado por último. A recursão à esquerda, porém, trava o parser descendente: na semana 5 ela vira EXPR → TERM EXPR2.</div>` },

    { titulo: 'Toda GLC tem um autômato de pilha: a pilha guarda o que ainda falta derivar',
      html: `<div class="split"><div class="rows" data-s="1">
<div class="row"><b>Início</b><span>empilhe $ e a variável inicial S</span></div>
<div class="row"><b>Topo variável</b><span>troque A por um lado direito w, sem ler (ε, A → w)</span></div>
<div class="row"><b>Topo terminal</b><span>tem que bater com a entrada: a, a → ε</span></div>
<div class="row"><b>Topo $</b><span>fita acabou: ε, $ → ε, aceita</span></div>
</div><div>
<p class="mono">S → aSb | ε, entrada aabb</p>
<table class="tbl">
<tr><th>Pilha (topo à esquerda)</th><th>Resta</th><th>Ação</th></tr>
<tr data-s="2"><td class="mono">S $</td><td>aabb</td><td>expande aSb</td></tr>
<tr data-s="3"><td class="mono">a S b $</td><td>aabb</td><td>casa a</td></tr>
<tr data-s="4"><td class="mono">S b $</td><td>abb</td><td>expande aSb, casa a</td></tr>
<tr data-s="5"><td class="mono">S b b $</td><td>bb</td><td>expande ε</td></tr>
<tr data-s="6"><td class="mono">b b $</td><td>bb</td><td>casa b, casa b</td></tr>
<tr data-s="7"><td class="mono">$</td><td>—</td><td>aceita</td></tr>
</table></div></div>` },

    { titulo: 'Expressões regulares descrevem os tokens; gramáticas descrevem a estrutura do programa',
      html: `<div class="flow" data-s="1"><div class="card"><span class="lbl">Expressão regular</span>linguagens regulares</div><span class="arr">→</span><div class="card">autômato finito</div><span class="arr">→</span><div class="card"><span class="lbl">Léxico</span>identificadores, números, operadores</div></div>
<div class="flow" data-s="2"><div class="card navy"><span class="lbl">Gramática</span>linguagens livres de contexto</div><span class="arr">→</span><div class="card">autômato de pilha / recursão</div><span class="arr">→</span><div class="card"><span class="lbl">Sintático</span>blocos begin/end, if/else, parênteses balanceados</div></div>
<div class="key" data-s="3">Toda linguagem descrita por expressão regular pode ser descrita por uma gramática, mas não o contrário: toda regular é LLC.</div>` }
  ]
});

// ---------------------------------------------------------------- S4
window.DATA.programacao.aulas.push({
  semana: 4,
  titulo: 'DSL e características de linguagens',
  resumo: {
    pontos: [
      '<b>Legibilidade</b>: é fácil ler o programa de outra pessoa? Ajudam simplicidade, ortogonalidade, tipos adequados (booleano) e sintaxe clara (end if).',
      '<b>Redigibilidade</b>: é fácil escrever o que eu quero? Ajudam abstração (funções, laços, módulos) e expressividade.',
      '<b>Confiabilidade</b>: o programa faz o especificado, inclusive em condições excepcionais? Ajudam verificação de tipos e exceções; atrapalham aliasing e conversões implícitas.',
      '<b>Custo</b>: treinamento, escrita, compilação, execução, implementação, manutenção (em geral a maior) e falhas.',
      'Os critérios brigam: expressividade demais piora a leitura; verificações extras aumentam a confiabilidade e o custo de execução.',
      'DSL: linguagem focada num domínio (SQL, HTML, regex); troca generalidade por expressividade. Interna usa a sintaxe de uma hospedeira; externa precisa de léxico, parser, semântico e gerador próprios.',
      'Karsai et al.: diretrizes em cinco grupos (propósito, realização, conteúdo, sintaxe concreta, sintaxe abstrata). Limitar os elementos ao necessário; usar a notação que o especialista já usa.'
    ],
    chave: 'Numa DSL para terapeutas, legibilidade e confiabilidade pesam mais que expressividade: vale uma linguagem pequena e verbosa, com erros claros e um compilador que checa as regras do domínio.',
    pegadinha: 'Redigibilidade não é legibilidade: escrever com menos caracteres pode piorar a leitura. E DSL não é "linguagem pequena": SQL é grande e é DSL.'
  },
  slides: [
    { titulo: 'Projetar uma linguagem é escolher: cada decisão melhora um critério e piora outro',
      html: `<div class="grid g4">
<div class="card" data-s="1"><span class="lbl">Legibilidade</span>É fácil ler e entender um programa de outra pessoa?</div>
<div class="card" data-s="2"><span class="lbl">Redigibilidade</span>É fácil escrever o programa que eu quero?</div>
<div class="card" data-s="3"><span class="lbl">Confiabilidade</span>O programa faz o que foi especificado, em todas as condições?</div>
<div class="card" data-s="4"><span class="lbl">Custo</span>Quanto custa usar a linguagem durante toda a vida do software?</div>
</div>
<div class="key" data-s="5">A questão típica dá uma decisão de projeto e pergunta qual critério ela afeta. Responda com o critério e o fator por trás dele.</div>` },

    { titulo: 'Legibilidade cresce com poucas construções, tipos adequados e blocos que dizem o que fecham',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Simplicidade</b><span>em C, x = x + 1, x += 1, x++ e ++x fazem quase o mesmo: quatro formas para o leitor aprender</span></div>
<div class="row" data-s="2"><b>Ortogonalidade</b><span>poucas construções que se combinam de forma previsível, sem exceções. Em excesso, gera combinações sem sentido</span></div>
<div class="row" data-s="3"><b>Tipos</b><span>ter booleano evita terminou = 1 (o que significa 1?)</span></div>
<div class="row" data-s="4"><b>Sintaxe</b><span>end if e end while mostram o que está sendo fechado; palavras-chave com significado</span></div>
</div>
<div class="card hl" data-s="5"><span class="lbl">Atrapalha</span>muitas formas de fazer a mesma coisa, sobrecarga excessiva de operadores, símbolos crípticos.</div>` },

    { titulo: 'Redigibilidade cresce com abstração e expressividade',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Abstração</span>Funções, laços e módulos deixam escrever uma vez e reusar, em vez de copiar e colar.</div>
<div class="card" data-s="2"><span class="lbl">Expressividade</span>Construções compactas e convenientes: um for é mais cômodo que um while com contador.</div>
</div>
<div class="card" data-s="3"><span class="lbl">Atrapalha</span>Falta de abstração e construções de baixo nível para tarefas simples.</div>
<div class="card hl" data-s="4"><span class="lbl">No TAPI</span>Criar <span class="mono">repita 3 { … }</span> para não copiar três vezes o mesmo bloco de passos melhora a redigibilidade.</div>` },

    { titulo: 'Confiabilidade é fazer o que foi especificado, inclusive quando algo dá errado',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Ajuda</span>Verificação de tipos, de preferência em compilação: erro pego cedo custa menos. Tratamento de exceções. Restrições que impedem erros.</div>
<div class="card" data-s="2"><span class="lbl">Atrapalha</span>Aliasing (dois nomes para a mesma memória), conversões implícitas perigosas, construções ambíguas.</div>
</div>
<div class="card hl" data-s="3"><span class="lbl">No TAPI</span>O compilador recusa <span class="mono">espera meia;</span> porque espera exige um número de segundos: confiabilidade por verificação de tipos.</div>
<div class="trap" data-s="4"><h4>Não é velocidade</h4><p>Confiável não quer dizer rápido. Quer dizer que o comportamento segue a especificação, em todas as condições.</p></div>` },

    { titulo: 'O custo vai do treinamento à manutenção, e a manutenção costuma ser o maior',
      html: `<div class="flow" data-s="1"><div class="card">treinar</div><span class="arr">→</span><div class="card">escrever</div><span class="arr">→</span><div class="card">compilar</div><span class="arr">→</span><div class="card">executar</div><span class="arr">→</span><div class="card">implementar a linguagem</div><span class="arr">→</span><div class="card navy">manter</div></div>
<p data-s="2">Manter depende muito da legibilidade. Somam-se o custo das falhas: baixa confiabilidade sai caro.</p>
<div class="card" data-s="3"><span class="lbl">Outros critérios citados</span>Portabilidade (rodar em máquinas diferentes), generalidade (servir a muitos domínios), boa definição (especificação precisa).</div>` },

    { titulo: 'Os critérios se reforçam em alguns pontos e brigam em outros',
      html: `<div class="diagram"><svg viewBox="0 0 900 250" role="img" aria-label="Relações entre os critérios">
<path class="edge ok" data-s="2" d="M240,60 L390,112" marker-end="url(#seta-ok)"/>
<path class="edge ok" data-s="2" d="M240,190 L390,138" marker-end="url(#seta-ok)"/>
<text class="lbl ok" data-s="2" x="395" y="96">menos erros</text>
<path class="edge ok" data-s="3" d="M560,125 L680,125" marker-end="url(#seta-ok)"/>
<text class="lbl" data-s="3" x="620" y="112" text-anchor="middle">falhas custam</text>
<path class="edge ok" data-s="3" d="M200,35 C400,-5 650,10 760,98" marker-end="url(#seta-ok)"/>
<text class="lbl" data-s="3" x="520" y="44" text-anchor="middle">manutenção</text>
<path class="edge err" data-s="4" d="M140,82 L140,168" style="stroke-dasharray:6 5"/>
<text class="lbl err" data-s="4" x="150" y="120">expressividade demais</text><text class="lbl err" data-s="4" x="150" y="140">piora a leitura</text>
<g data-s="1">
<rect class="box" x="60" y="40" width="180" height="42" rx="8"/><text class="lbl" x="150" y="66" text-anchor="middle">Legibilidade</text>
<rect class="box" x="60" y="168" width="180" height="42" rx="8"/><text class="lbl" x="150" y="194" text-anchor="middle">Redigibilidade</text>
<rect class="box" x="390" y="104" width="170" height="42" rx="8"/><text class="lbl" x="475" y="130" text-anchor="middle">Confiabilidade</text>
<rect class="box" x="680" y="104" width="160" height="42" rx="8"/><text class="lbl" x="760" y="130" text-anchor="middle">Custo</text>
</g></svg></div>
<div class="trap" data-s="5"><h4>Redigibilidade ≠ legibilidade</h4><p>Uma linha "mágica" e compacta é rápida de escrever e difícil de ler. E verificações extras aumentam a confiabilidade, mas podem aumentar o custo de execução.</p></div>` },

    { titulo: 'Exemplo resolvido: cada decisão da DSL do TAPI puxa um critério diferente',
      html: `<table class="tbl">
<tr><th>Decisão de projeto</th><th>Critério</th></tr>
<tr data-s="1"><td>Usar passo e espera em vez de códigos como P1 W60</td><td data-s="2"><b>legibilidade</b> (e menos custo de treino)</td></tr>
<tr data-s="3"><td>Criar repita 3 { … } para não copiar o bloco</td><td data-s="4"><b>redigibilidade</b> (abstração)</td></tr>
<tr data-s="5"><td>Recusar espera meia; em compilação</td><td data-s="6"><b>confiabilidade</b> (verificação de tipos)</td></tr>
<tr data-s="7"><td>Terapeuta aprende numa tarde; compila em milissegundos</td><td data-s="8"><b>custo</b></td></tr>
</table>` },

    { titulo: 'Uma DSL troca generalidade por expressividade dentro de um domínio',
      html: `<table class="tbl">
<tr><th></th><th>DSL (domínio específico)</th><th>GPL (propósito geral)</th></tr>
<tr data-s="1"><td><b>Escopo</b></td><td>um domínio: consultas, páginas, rotinas terapêuticas</td><td>qualquer problema</td></tr>
<tr data-s="2"><td><b>Usuário</b></td><td>especialista do domínio, muitas vezes não programador</td><td>programador</td></tr>
<tr data-s="3"><td><b>Tamanho</b></td><td>poucas construções</td><td>muitas construções</td></tr>
<tr data-s="4"><td><b>Exemplos</b></td><td>SQL, HTML/CSS, expressões regulares, Makefile, LaTeX</td><td>Python, Java, C</td></tr>
</table>
<div class="key" data-s="5">O que define a DSL é o foco num domínio, com a notação e os conceitos desse domínio.</div>` },

    { titulo: 'A DSL interna vive dentro de uma linguagem hospedeira; a externa precisa do próprio compilador',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Interna (embutida)</span>Escrita dentro de uma hospedeira, aproveitando sintaxe e compilador dela.<pre><code>rotina("vestir").passo("meia", 60)</code></pre>Barata de construir; herda sintaxe e mensagens de erro da hospedeira.</div>
<div class="card navy" data-s="2"><span class="lbl">Externa</span>Sintaxe própria, liberdade total de notação.<pre><code>passo meia espera 60;</code></pre>Precisa de léxico, parser, semântico e gerador próprios. Custa mais.</div>
</div>
<div class="flow" data-s="3"><div class="card">texto da terapeuta</div><span class="arr">→</span><div class="card">léxico</div><span class="arr">→</span><div class="card">sintático</div><span class="arr">→</span><div class="card">semântico</div><span class="arr">→</span><div class="card">código de rotina</div></div>` },

    { titulo: 'Uma DSL compensa quando especialistas escrevem e o compilador checa as regras do domínio',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Vantagens</span>Programas curtos e legíveis para quem é do domínio; o especialista escreve e valida sozinho. O compilador checa regras do domínio: "toda rotina tem ao menos um passo".</div>
<div class="card hl" data-s="2"><span class="lbl">Riscos</span>Custo de projetar, implementar e manter linguagem, editor, mensagens de erro e documentação. E a DSL pode crescer até virar uma GPL mal feita, se cada pedido vira um recurso novo.</div>
</div>
<div class="key" data-s="3">Ser DSL não muda a teoria: a sintaxe continua sendo uma GLC e o léxico continua regular.</div>` },

    { titulo: 'Karsai et al. organizam as diretrizes de projeto de DSL em cinco grupos',
      html: `<table class="tbl">
<tr><th>Grupo</th><th>Ideia central (em linhas gerais)</th></tr>
<tr data-s="1"><td><b>Propósito</b></td><td>para que e para quem a DSL existe; quem vai usar, ler e manter</td></tr>
<tr data-s="2"><td><b>Realização</b></td><td>como implementar: gráfica ou textual; reusar linguagens e sistemas de tipos existentes</td></tr>
<tr data-s="3"><td><b>Conteúdo</b></td><td>só os conceitos necessários; evitar generalidade desnecessária e redundância; limitar os elementos</td></tr>
<tr data-s="4"><td><b>Sintaxe concreta</b></td><td>notação que o especialista já usa; elementos distinguíveis; açúcar sintático com moderação; comentários; estilo único</td></tr>
<tr data-s="5"><td><b>Sintaxe abstrata</b></td><td>alinhar a estrutura interna com a concreta; permitir modularidade e interfaces</td></tr>
</table>` },

    { titulo: 'Na DSL do TAPI, cada grupo de diretrizes vira uma decisão concreta',
      html: `<div class="split"><pre data-s="1"><code>rotina vestir {
    passo meia   espera 60;
    passo calca  espera 60;
    passo camisa espera 90;
    passo blusa  espera 90;
}</code></pre>
<div class="rows">
<div class="row" data-s="2"><b>Propósito</b><span>terapeutas descrevem passos com tempo; outra terapeuta revisa</span></div>
<div class="row" data-s="3"><b>Conteúdo</b><span>só rotina, passo, espera. Nada de ponteiros, classes ou recursão</span></div>
<div class="row" data-s="4"><b>Sintaxe concreta</b><span>vocabulário da terapia, em português; um passo por linha</span></div>
<div class="row" data-s="5"><b>Realização</b><span>externa e textual, compilada para o código de rotina do módulo de controle</span></div>
</div></div>` },

    { titulo: 'DSL se define pelo foco no domínio, não pelo tamanho nem pela quantidade de recursos',
      html: `<div class="trap" data-s="1"><h4>"DSL é qualquer linguagem pequena"</h4><p>Falso. SQL é grande e é DSL. O que conta é o foco num domínio.</p></div>
<div class="trap" data-s="2"><h4>"Quanto mais recursos de propósito geral, melhor a DSL"</h4><p>Contraria as diretrizes: o recomendado é limitar os elementos ao necessário.</p></div>
<div class="trap" data-s="3"><h4>"Toda DSL precisa de parser próprio"</h4><p>Só a externa. A interna usa o parser da hospedeira.</p></div>` },

    { titulo: 'A terapeuta não escreve a rotina direto em Python por legibilidade, custo e confiabilidade',
      html: `<div class="quiz"><p class="q">Por que não deixar a terapeuta escrever a rotina direto em Python?</p>
<p class="r" data-s="2">Python é GPL: ela teria de aprender conceitos fora do seu domínio (legibilidade e custo de treino pioram). O compilador da DSL pode checar regras do domínio, como tempos válidos e peças cadastradas (confiabilidade).</p></div>
<div class="key" data-s="3">Usuários não programadores puxam as prioridades: legibilidade e confiabilidade acima de expressividade. Uma linguagem pequena e verbosa, com erros claros, é a escolha certa.</div>` }
  ]
});

// ---------------------------------------------------------------- S5
window.DATA.programacao.aulas.push({
  semana: 5,
  titulo: 'Análise sintática descendente recursiva',
  resumo: {
    pontos: [
      'O sintático verifica se a ordem dos tokens obedece à gramática (trata o código como LLC) e usa a pilha de chamadas de função como pilha.',
      'Descendente recursivo: um método por não terminal. Terminal na regra → comparar(); não terminal → chamar o método dele.',
      'Peças fixas: proximoToken() (não passa do EOF), comparar() (avança ou lança erro sintático) e analisar() (variável inicial + comparar(\'EOF\')).',
      'A regra é escolhida olhando o token corrente. Produção ε: o método só retorna, sem consumir nada.',
      'Recursão à esquerda (A → Aα | β) faz o método chamar a si mesmo para sempre: reescreva como A → βA\', A\' → αA\' | ε. Prefixo comum: fatore A → αA\'.',
      'LL(1): FIRST das alternativas disjuntos; se uma deriva ε, o FIRST da outra não pode cruzar FOLLOW(A). Gramática ambígua nunca é LL(1).',
      'Ascendente (LR, shift-reduce): pilha explícita, empilha e reduz, das folhas à raiz; reconstrói a derivação mais à direita ao contrário e aceita recursão à esquerda.'
    ],
    chave: 'No parser descendente recursivo cada não terminal vira uma função que casa terminais com comparar() e chama as funções dos não terminais; a regra é escolhida pelo token corrente.',
    pegadinha: 'O R de LR é de derivação mais à direita, não de leitura da direita para a esquerda: LL e LR leem a entrada da esquerda para a direita.'
  },
  slides: [
    { titulo: 'A lista de tokens não mostra a estrutura: o sintático confere a ordem com a gramática e uma pilha',
      html: `<div class="flow" data-s="1"><div class="card"><span class="lbl">Léxico</span>lista "chapada" de tokens</div><span class="arr">→</span><div class="card navy"><span class="lbl">Sintático</span>a ordem obedece à gramática?</div><span class="arr">→</span><div class="card"><span class="lbl">Saída</span>árvore sintática ou erro</div></div>
<div class="grid g2">
<div class="card" data-s="2"><span class="lbl">Por que pilha</span>Blocos e parênteses aninhados são LLC, e LLC pede pilha. A mais barata é a pilha de chamadas de função: recursão.</div>
<div class="card hl" data-s="3"><span class="lbl">Limite</span>O AP também tem limites: "variável não declarada" passa pelo sintático e fica para o semântico.</div>
</div>` },

    { titulo: 'A recursão faz o papel da pilha: S → aSb | ab cabe em poucas linhas de Python',
      html: `<div class="split"><pre data-s="1"><code>def S(cadeia, pos):
    print(cadeia[pos])        # casa o a
    pos += 1
    if cadeia[pos] == "a":
        pos = S(cadeia, pos)  # recursão
    if cadeia[pos] == "b":
        print(cadeia[pos])    # casa o b
        pos += 1
    return pos</code></pre>
<div class="diagram"><svg viewBox="0 0 360 250" role="img" aria-label="Pilha de chamadas para aaabbb">
<text class="lbl mono" x="180" y="22" text-anchor="middle">aaabbb</text>
<g data-s="2"><rect class="box" data-s-cls="7:ok" x="60" y="190" width="240" height="40" rx="6"/><text class="lbl mono" x="180" y="215" text-anchor="middle">S(0): casa a · na volta, b</text></g>
<g data-s="3"><rect class="box" data-s-cls="6:ok" x="60" y="145" width="240" height="40" rx="6"/><text class="lbl mono" x="180" y="170" text-anchor="middle">S(1): casa a · na volta, b</text></g>
<g data-s="4"><rect class="box hl" data-s-cls="5:ok" x="60" y="100" width="240" height="40" rx="6"/><text class="lbl mono" x="180" y="125" text-anchor="middle">S(2): casa a, depois b</text></g>
<text class="lbl peq muted" x="180" y="80" text-anchor="middle" data-s="5">cada retorno casa um b</text>
</svg></div></div>
<div class="card hl" data-s="8"><span class="lbl">Limitação do brinquedo</span>Não confere o fim da cadeia: com aab, tenta ler cadeia[3] e dá IndexError. A versão com classe resolve com o token EOF.</div>` },

    { titulo: 'O analisador vira uma classe com quatro peças fixas e um método por não terminal',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Construtor</b><span>recebe a lista de tokens; guarda a posição e o tokenCorrente, o "próximo símbolo da fita"</span></div>
<div class="row" data-s="2"><b>proximoToken()</b><span>avança uma posição sem passar do último token (fica parado no EOF)</span></div>
<div class="row" data-s="3"><b>comparar()</b><span>(match, casar) se o token corrente é o esperado, avança; senão, lança erro sintático</span></div>
<div class="row" data-s="4"><b>analisar()</b><span>chama o método da variável inicial e depois comparar('EOF')</span></div>
</div>
<div class="key" data-s="5">Cada método espelha as regras do seu não terminal: terminal na regra vira comparar(); não terminal vira chamada do método dele.</div>` },

    { titulo: 'Exemplo resolvido: o método S casa a, decide se recursa e casa b',
      html: `<div class="split"><pre data-s="1"><code>def S(self):      # S → aSb | ab
    self.comparar("a")
    if self.tokenCorrente == "a":
        self.S()
    self.comparar("b")

def analisar(self):
    self.S()
    self.comparar('EOF')</code></pre>
<ol class="steps">
<li data-s="2">Tokens a a b b EOF. S: comparar(a) ✔, corrente = a.</li>
<li data-s="3">Corrente é a: chama S. comparar(a) ✔; corrente = b, não recursa; comparar(b) ✔.</li>
<li data-s="4">De volta ao 1º S: comparar(b) ✔, corrente = EOF.</li>
<li data-s="5">analisar: comparar('EOF') ✔. Aceito.</li>
</ol></div>
<div class="card hl" data-s="6"><span class="lbl">Com a a b EOF</span>O S externo espera b e encontra EOF: "Erro sintático: esperava 'b', mas obtive 'EOF'".</div>` },

    { titulo: 'Para escolher entre duas regras, o método olha o token corrente antes de consumir',
      html: `<div class="split"><div>
<p class="mono" data-s="1">S → a A b &nbsp;&nbsp; A → c d A e | f</p>
<pre data-s="2"><code>def S(self):
    self.comparar("a")
    self.A()
    self.comparar("b")

def A(self):
    if self.tokenCorrente == 'c':
        self.comparar('c')
        self.comparar('d')
        self.A()
        self.comparar('e')
    else:
        self.comparar('f')</code></pre></div>
<div>
<div class="card" data-s="3"><span class="lbl">A decisão</span>A primeira regra de A sempre começa com c. Se o corrente é c, usa c d A e; senão, só pode ser f.</div>
<div class="card hl" data-s="4"><span class="lbl">E se não for f?</span>O próprio comparar('f') acusa o erro sintático. Ninguém precisa testar todos os casos.</div>
</div></div>` },

    { titulo: 'A produção ε não consome nada: o método só decide parar',
      html: `<p class="mono" data-s="1">bloco → ABREBLOCO lista FECHABLOCO &nbsp; lista → atribuicao lista | ε &nbsp; atribuicao → ID ASSIGN (ID | INT) SEMICOLON</p>
<div class="split"><pre data-s="2"><code>def bloco(self):
    self.comparar('ABREBLOCO')
    self.lista_atribuicao()
    self.comparar('FECHABLOCO')

def lista_atribuicao(self):
    if self.tokenCorrente.tipo == 'ID':
        self.atribuicao()
        self.lista_atribuicao()
    # senão: ε, devolve o controle</code></pre>
<div>
<div class="card" data-s="3"><span class="lbl">Quem consome o quê</span>Toda atribuição começa com ID. Sem ID, a lista acaba, e quem consome FECHABLOCO é bloco().</div>
<div class="trap" data-s="4"><h4>Dois esquecimentos clássicos</h4><p>Chamar comparar('FECHABLOCO') dentro da lista. Esquecer comparar('EOF') em analisar(): o parser aceita tokens sobrando no fim.</p></div>
</div></div>` },

    { titulo: 'Recursão à esquerda faz o parser descendente chamar a si mesmo para sempre',
      html: `<div class="split"><div>
<p class="mono" data-s="1">EXPR → EXPR + TERM | TERM</p>
<pre data-s="2"><code>def expr(self):
    self.expr()    # nenhum token consumido
    ...            # estouro da pilha</code></pre></div>
<div class="card" data-s="3"><span class="lbl">Regra de reescrita</span><span class="mono">A → A α | β</span><br>vira<br><span class="mono">A → β A'<br>A' → α A' | ε</span></div></div>
<div class="card" data-s="4"><span class="lbl">Exemplo resolvido</span><span class="mono">EXPR → TERM EXPR2 &nbsp; EXPR2 → + TERM EXPR2 | ε</span>. Mesma linguagem: um TERM seguido de zero ou mais "+ TERM". Agora a função consome um TERM antes de recursar.</div>
<div class="card hl" data-s="5"><span class="lbl">Custo</span>A árvore natural passa a pender para a direita. Para manter (a + b) + c, o parser repassa o nó já montado: é o expr2(esq) da semana 6.</div>` },

    { titulo: 'Fatoração à esquerda tira o prefixo comum que impede a escolha da regra',
      html: `<div class="card" data-s="1"><span class="lbl">Regra</span><span class="mono">A → α β1 | α β2</span> vira <span class="mono">A → α A' &nbsp; A' → β1 | β2</span></div>
<div class="card" data-s="2"><span class="lbl">Exemplo resolvido</span><span class="mono">S → if E then S | if E then S else S</span>: as duas começam igual, o token corrente não decide.<br>Fatorada: <span class="mono">S → if E then S S' &nbsp; S' → else S | ε</span></div>
<div class="trap" data-s="3"><h4>Sobra um conflito</h4><p>Em S', o token else serve às duas opções, porque a gramática é ambígua (dangling else). O parser resolve escolhendo sempre else S: o else casa com o if mais próximo.</p></div>
<div class="key" data-s="4">Eliminar recursão à esquerda e fatorar mudam a gramática e o formato das árvores, não a linguagem.</div>` },

    { titulo: 'LL(1) lê da esquerda, deriva pela esquerda e decide a regra olhando um token',
      html: `<div class="grid g3" data-s="1"><div class="card"><b>L</b>: lê da esquerda para a direita</div><div class="card"><b>L</b>: derivação mais à esquerda</div><div class="card"><b>(1)</b>: um token de lookahead</div></div>
<div class="rows">
<div class="row" data-s="2"><b>FIRST(α)</b><span>terminais que podem começar uma cadeia derivada de α; inclui ε se α ⇒* ε</span></div>
<div class="row" data-s="3"><b>FOLLOW(A)</b><span>terminais que podem vir logo depois de A; inclui $ se A pode terminar o programa</span></div>
</div>
<div class="card" data-s="4"><span class="lbl">Como calcular (repita até nada mudar)</span>Para A → X1X2…: some FIRST(X1) sem ε; se X1 pode sumir, some FIRST(X2), e assim por diante. $ ∈ FOLLOW(S). Em B → αAβ: FIRST(β) − {ε} entra em FOLLOW(A); se β pode sumir, FOLLOW(B) também entra.</div>` },

    { titulo: 'Exemplo resolvido: FIRST e FOLLOW da gramática de expressões sem recursão à esquerda',
      html: `<div class="split"><pre data-s="1"><code>E  → T E'
E' → + T E' | ε
T  → F T'
T' → * F T' | ε
F  → ( E ) | id</code></pre>
<table class="tbl">
<tr><th></th><th>FIRST</th><th>FOLLOW</th></tr>
<tr data-s="2"><td>E</td><td>( id</td><td>) $</td></tr>
<tr data-s="2"><td>E'</td><td>+ ε</td><td>) $</td></tr>
<tr data-s="3"><td>T</td><td>( id</td><td>+ ) $</td></tr>
<tr data-s="3"><td>T'</td><td>* ε</td><td>+ ) $</td></tr>
<tr data-s="4"><td>F</td><td>( id</td><td>* + ) $</td></tr>
</table></div>
<div class="card" data-s="5"><span class="lbl">Por que + ∈ FOLLOW(T)?</span>Em E' → + T E', depois de T vem E', que começa com +. Como E' pode sumir, FOLLOW(E') = { ), $ } também entra em FOLLOW(T).</div>` },

    { titulo: 'Uma gramática é LL(1) quando as alternativas de cada variável nunca disputam o mesmo token',
      html: `<ol class="steps">
<li data-s="1">FIRST(α) ∩ FIRST(β) = ∅: as alternativas não começam com o mesmo token.</li>
<li data-s="2">No máximo uma alternativa deriva ε.</li>
<li data-s="3">Se β ⇒* ε, então FIRST(α) ∩ FOLLOW(A) = ∅: a regra vazia é escolhida quando o token está em FOLLOW(A).</li>
</ol>
<div class="card" data-s="4"><span class="lbl">Na prática</span>Em E': token + → usa + T E'; token ) ou $ → usa ε. É o if tokenCorrente.tipo == … dos métodos. A tabela preditiva M[A, a] guarda essa escolha; célula com duas regras é conflito.</div>
<div class="trap" data-s="5"><h4>Não ambígua não basta</h4><p>Gramática ambígua nunca é LL(1). Mas EXPR → EXPR + TERM | TERM não é ambígua e também não é LL(1): tem recursão à esquerda.</p></div>` },

    { titulo: 'O parser ascendente parte dos tokens e reduz até chegar à variável inicial',
      html: `<div class="split"><div>
<p class="mono" data-s="1">E → E + n | n</p>
<div class="rows" data-s="1">
<div class="row"><b>shift</b><span>empilha o próximo token</span></div>
<div class="row"><b>reduce</b><span>troca o topo que casa com um lado direito (handle) pelo lado esquerdo</span></div>
<div class="row"><b>accept</b><span>só E na pilha e entrada acabou</span></div>
</div></div>
<table class="tbl">
<tr><th>Pilha</th><th>Entrada</th><th>Ação</th></tr>
<tr data-s="2"><td class="mono">$</td><td class="mono">n + n + n $</td><td>shift</td></tr>
<tr data-s="3"><td class="mono">$ n</td><td class="mono">+ n + n $</td><td>reduce E → n</td></tr>
<tr data-s="4"><td class="mono">$ E + n</td><td class="mono">+ n $</td><td>reduce E → E + n</td></tr>
<tr data-s="5"><td class="mono">$ E + n</td><td class="mono">$</td><td>reduce E → E + n</td></tr>
<tr data-s="6"><td class="mono">$ E</td><td class="mono">$</td><td>accept</td></tr>
</table></div>
<div class="key" data-s="7">A primeira soma reduzida é a da esquerda: a árvore sai (n + n) + n, e a recursão à esquerda não atrapalha.</div>` },

    { titulo: 'Descendente e ascendente constroem a árvore em sentidos opostos',
      html: `<table class="tbl">
<tr><th></th><th>Descendente (LL, recursivo)</th><th>Ascendente (LR, shift-reduce)</th></tr>
<tr data-s="1"><td><b>Árvore</b></td><td>raiz → folhas</td><td>folhas → raiz</td></tr>
<tr data-s="2"><td><b>Derivação</b></td><td>mais à esquerda</td><td>mais à direita, invertida</td></tr>
<tr data-s="3"><td><b>Recursão à esquerda</b></td><td>proibida (laço infinito)</td><td>aceita</td></tr>
<tr data-s="4"><td><b>Implementação</b></td><td>à mão, uma função por não terminal</td><td>tabelas geradas por ferramenta (yacc, bison)</td></tr>
<tr data-s="5"><td><b>Poder</b></td><td>gramáticas LL(1)</td><td>classe maior (LR(0), SLR, LALR(1), LR(1))</td></tr>
</table>
<div class="trap" data-s="6"><h4>"LR lê da direita para a esquerda"</h4><p>Falso: os dois leem da esquerda para a direita. O R é da derivação. E shift-reduce também usa pilha, só que explícita.</p></div>` },

    { titulo: 'Com FIRST e FOLLOW em mãos, dá para dizer se o parser decide sem voltar atrás',
      html: `<div class="quiz"><p class="q">S → A b | c &nbsp;&nbsp; A → a A | ε. Calcule FIRST(S) e FOLLOW(A). A gramática é LL(1)?</p>
<p class="r" data-s="2">FIRST(A) = {a, ε}, então FIRST(A b) = {a, b} e FIRST(S) = {a, b, c}. FOLLOW(A) = {b}.</p>
<p class="r" data-s="3">É LL(1): em S, {a, b} ∩ {c} = ∅; em A, FIRST(a A) = {a} não cruza FOLLOW(A) = {b}.</p></div>
<div class="key" data-s="4">Na função A(): se o token é a, usa a A; se é b, usa ε e retorna sem consumir.</div>` }
  ]
});

// ---------------------------------------------------------------- S6
window.DATA.programacao.aulas.push({
  semana: 6,
  titulo: 'Árvore sintática abstrata e expressões',
  resumo: {
    pontos: [
      'O parser também constrói a árvore: cada método devolve o nó que montou, e quem chamou o pendura num galho maior.',
      'Árvore sintática: um nó por variável e por token da derivação. AST: só o essencial; parênteses, ponto e vírgula e variáveis de passagem somem, e a forma da árvore já dá a precedência.',
      'Duas classes: NoInterno(op, **kwargs) guarda os filhos com nome num dicionário (get devolve None se a chave falta); NoFolha(op, valor, linha) guarda os dados do token.',
      'Uma regra recursiva como lista → atribuicao lista | ε vira uma lista encadeada (prox) terminada em None.',
      'Notação polonesa reversa: operador depois dos operandos, sem parênteses. Avalia com pilha; o primeiro desempilhado é o operando da direita.',
      'Pós-ordem (esq, dir, raiz) da árvore de expressão = RPN. Pré-ordem = notação polonesa. Em-ordem perde os parênteses.',
      'expr2(esq) repassa o nó acumulado → associa à esquerda. powTerm recursa no operando da direita → associa à direita. A precedência vem do nível da gramática.'
    ],
    chave: 'Na AST, expressões são árvores binárias (operadores nos nós internos, operandos nas folhas), e o percurso em pós-ordem dá a notação polonesa reversa, que é a ordem de cálculo.',
    pegadinha: 'Em-ordem não devolve a expressão original quando havia parênteses: a AST de (2 + 3) * 4 em em-ordem vira 2 + 3 * 4.'
  },
  slides: [
    { titulo: 'O parser tem uma segunda missão: devolver a árvore que o resto do compilador vai usar',
      html: `<div class="flow"><div class="card" data-s="1"><span class="lbl">Tokens</span>lista do léxico</div><span class="arr" data-s="2">→</span><div class="card navy" data-s="2"><span class="lbl">Parser</span>verifica a sintaxe e monta a árvore ao mesmo tempo</div><span class="arr" data-s="3">→</span><div class="card" data-s="3"><span class="lbl">Árvore</span>entrada do semântico e do gerador</div></div>
<div class="card" data-s="4"><span class="lbl">Como</span>Cada chamada de função cria o seu "galho" e o devolve para quem chamou, que o pendura num galho maior. Quando analisar() termina, a raiz está pronta.</div>` },

    { titulo: 'A AST guarda só o que dá significado: a própria forma da árvore já dá a precedência',
      html: `<div class="split"><div class="rows">
<div class="row" data-s="1"><b>Árvore sintática</b><span>um nó para cada variável e cada token da derivação</span></div>
<div class="row" data-s="2"><b>AST</b><span>somem parênteses, ponto e vírgula e as cadeias EXPR → TERM → FACTOR</span></div>
<div class="row" data-s="4"><b>a + a × a</b><span>13 nós na árvore de derivação pela gramática EXPR/TERM/FACTOR; 5 nós na AST</span></div>
</div>
<div class="diagram" data-s="3"><svg viewBox="0 0 300 180" role="img" aria-label="AST de a + a × a">
<path class="edge" d="M150,30 L80,95 M150,30 L220,95 M220,95 L180,150 M220,95 L260,150"/>
<circle class="node hl" cx="150" cy="30" r="18"/><text class="lbl mono" x="150" y="35" text-anchor="middle">+</text>
<circle class="node" cx="80" cy="95" r="18"/><text class="lbl mono" x="80" y="100" text-anchor="middle">a</text>
<circle class="node hl" cx="220" cy="95" r="18"/><text class="lbl mono" x="220" y="100" text-anchor="middle">×</text>
<circle class="node" cx="180" cy="150" r="18"/><text class="lbl mono" x="180" y="155" text-anchor="middle">a</text>
<circle class="node" cx="260" cy="150" r="18"/><text class="lbl mono" x="260" y="155" text-anchor="middle">a</text>
</svg></div></div>
<div class="key" data-s="5">O × é filho do +, então é calculado antes. Não é preciso guardar regra de precedência: ela está na forma da árvore.</div>` },

    { titulo: 'Uma classe por não terminal funciona, mas o número de classes explode',
      html: `<p class="mono" data-s="1">&lt;alg&gt; ::= ALG ID &lt;declarations&gt; &lt;block&gt;<br>&lt;var_declaration_list&gt; ::= &lt;var_declaration&gt; &lt;var_declaration_list&gt;</p>
<div class="split"><pre data-s="2"><code>class Alg:
    def __init__(self, id, declarations, block):
        self.id = id
        self.declarations = declarations
        self.block = block

class VarDeclarationList:
    def __init__(self, varDeclaration, prox):
        self.varDeclaration = varDeclaration
        self.prox = prox</code></pre>
<div class="card hl" data-s="3"><span class="lbl">O problema</span>Um atributo por não terminal filho, mais atributos para terminais importantes. Numa gramática real (a linguagem W), são dezenas de classes.</div></div>` },

    { titulo: 'Duas classes bastam: NoInterno guarda filhos com nome num dicionário; NoFolha guarda o token',
      html: `<div class="split"><div>
<p data-s="1">Com **kwargs, o Python entrega um dicionário com quantos parâmetros nomeados forem passados.</p>
<pre data-s="2"><code>class NoInterno:
    def __init__(self, op, **kwargs):
        self.op = op
        self.d = {}
        for k, v in kwargs.items():
            self.d[k] = v
    def get(self, k):
        return self.d.get(k)</code></pre></div>
<div><pre data-s="3"><code>class NoFolha:
    def __init__(self, op, valor, linha):
        self.op = op
        self.valor = valor
        self.linha = linha</code></pre>
<pre data-s="4"><code>f = NoFolha("id", "prog", 1)
alg = NoInterno("alg", id=f, block=...)
alg.get("id").valor   # 'prog'</code></pre></div></div>
<div class="card hl" data-s="5"><span class="lbl">Rótulo e filhos</span>op diz o que o nó é; as chaves do dicionário dizem quem são os filhos. get() de chave inexistente devolve None.</div>` },

    { titulo: 'Cada método do parser passa a devolver o nó que construiu',
      html: `<div class="split"><pre data-s="1"><code>def atribuicao(self):
    t = self.comparar('ID')   # devolve o token casado
    esq = NoFolha('id', t.valor, t.linha)
    self.comparar('ASSIGN')
    if self.tokenCorrente.tipo == 'ID':
        t2 = self.comparar('ID')
        dir = NoFolha('id', t2.valor, t2.linha)
    else:
        t2 = self.comparar('INT')
        dir = NoFolha('int', t2.valor, t2.linha)
    self.comparar('SEMICOLON')
    return NoInterno('atribuicao', valorEsq=esq, valorDir=dir)</code></pre>
<div>
<div class="card" data-s="2"><span class="lbl">Somem</span>ASSIGN e SEMICOLON: são casados e descartados.</div>
<div class="card" data-s="3"><span class="lbl">Ficam</span>Valor e linha, nas folhas. O semântico precisa da linha para a mensagem de erro.</div>
<div class="card hl" data-s="4"><span class="lbl">Detalhe</span>valor="1" é string, como veio do token. Converter é decisão das próximas etapas.</div>
</div></div>` },

    { titulo: 'Exemplo resolvido: a lista de atribuições vira uma lista encadeada terminada em None',
      html: `<p class="mono" data-s="1">{ x = 1; y = 2; z = x; } &nbsp;&nbsp; (uma atribuição por linha, a partir da linha 2)</p>
<div class="diagram"><svg viewBox="0 0 900 230" role="img" aria-label="AST do bloco como lista encadeada">
<g data-s="2"><rect class="box roxo" x="40" y="10" width="160" height="40" rx="6"/><text class="lbl" x="120" y="35" text-anchor="middle">bloco</text>
<path class="edge" d="M120,50 L120,86" marker-end="url(#seta)"/><text class="lbl peq muted" x="128" y="74">listaAtribuicao</text></g>
<g data-s="3"><rect class="box hl" x="40" y="90" width="160" height="40" rx="6"/><text class="lbl" x="120" y="115" text-anchor="middle">listaAtribuicao</text>
<path class="edge" d="M120,130 L120,161" marker-end="url(#seta)"/>
<rect class="box" x="40" y="165" width="160" height="50" rx="6"/><text class="lbl" x="120" y="185" text-anchor="middle">atribuicao</text><text class="lbl mono peq" x="120" y="205" text-anchor="middle">id x ← int 1 · linha 2</text></g>
<g data-s="4"><path class="edge" d="M200,110 L296,110" marker-end="url(#seta)"/><text class="lbl peq muted" x="248" y="102" text-anchor="middle">prox</text>
<rect class="box hl" x="300" y="90" width="160" height="40" rx="6"/><text class="lbl" x="380" y="115" text-anchor="middle">listaAtribuicao</text>
<path class="edge" d="M380,130 L380,161" marker-end="url(#seta)"/>
<rect class="box" x="300" y="165" width="160" height="50" rx="6"/><text class="lbl" x="380" y="185" text-anchor="middle">atribuicao</text><text class="lbl mono peq" x="380" y="205" text-anchor="middle">id y ← int 2 · linha 3</text></g>
<g data-s="5"><path class="edge" d="M460,110 L556,110" marker-end="url(#seta)"/><text class="lbl peq muted" x="508" y="102" text-anchor="middle">prox</text>
<rect class="box hl" x="560" y="90" width="160" height="40" rx="6"/><text class="lbl" x="640" y="115" text-anchor="middle">listaAtribuicao</text>
<path class="edge" d="M640,130 L640,161" marker-end="url(#seta)"/>
<rect class="box" x="560" y="165" width="160" height="50" rx="6"/><text class="lbl" x="640" y="185" text-anchor="middle">atribuicao</text><text class="lbl mono peq" x="640" y="205" text-anchor="middle">id z ← id x · linha 4</text></g>
<g data-s="6"><path class="edge" d="M720,110 L796,110" marker-end="url(#seta)"/><text class="lbl peq muted" x="758" y="102" text-anchor="middle">prox</text><text class="lbl mono err" x="805" y="115">None</text></g>
</svg></div>
<div class="key" data-s="7">A regra recursiva lista → atribuicao lista | ε vira, na memória, uma lista encadeada: cada nó aponta para o próximo em prox, e o ε vira None.</div>` },

    { titulo: 'Na notação polonesa reversa o operador vem depois dos operandos, e os parênteses somem',
      html: `<p data-s="1">Proposta a partir das ideias de Jan Łukasiewicz para eliminar parênteses e regras de precedência: a ordem de cálculo já está na sequência.</p>
<table class="tbl">
<tr><th>Infixa</th><th>Pós-fixa (RPN)</th></tr>
<tr data-s="2"><td class="mono">2 + 3</td><td class="mono">2 3 +</td></tr>
<tr data-s="3"><td class="mono">(3 + 4) * 5</td><td class="mono">3 4 + 5 *</td></tr>
<tr data-s="4"><td class="mono">((3 − 1) * (5 / 2)) + 10</td><td class="mono">3 1 − 5 2 / * 10 +</td></tr>
<tr data-s="5"><td class="mono">a * (b + c) / d</td><td class="mono">a b c + * d /</td></tr>
</table>` },

    { titulo: 'Exemplo resolvido: uma pilha avalia a RPN lendo da esquerda para a direita',
      html: `<div class="card" data-s="1"><span class="lbl">Regra</span>Número: empilha. Operador: desempilha dois (o primeiro a sair é o operando da <b>direita</b>), calcula e empilha o resultado.</div>
<p class="mono" data-s="1">3 1 − 5 2 / * 10 +</p>
<div class="rows">
<div class="row" data-s="2"><b>3, 1</b><span class="mono">[3, 1]</span></div>
<div class="row" data-s="3"><b>−</b><span class="mono">3 − 1 = 2 → [2]</span></div>
<div class="row" data-s="4"><b>5, 2, /</b><span class="mono">5 / 2 = 2.5 → [2, 2.5]</span></div>
<div class="row" data-s="5"><b>*</b><span class="mono">2 * 2.5 = 5 → [5]</span></div>
<div class="row" data-s="6"><b>10, +</b><span class="mono">5 + 10 = 15 → [15]</span></div>
</div>
<p class="big" data-s="7">Resultado: 15</p>` },

    { titulo: 'Pré, em e pós-ordem visitam a raiz em momentos diferentes, e só a pós-ordem dá a RPN',
      html: `<div class="split"><div class="diagram" data-s="1"><svg viewBox="0 0 400 230" role="img" aria-label="Árvore de a * (b + c) / d">
<path class="edge" d="M200,30 L120,90 M200,30 L280,90 M120,90 L70,150 M120,90 L170,150 M170,150 L130,205 M170,150 L210,205"/>
<circle class="node hl" cx="200" cy="30" r="18"/><text class="lbl mono" x="200" y="35" text-anchor="middle">/</text>
<circle class="node hl" cx="120" cy="90" r="18"/><text class="lbl mono" x="120" y="95" text-anchor="middle">*</text>
<circle class="node" cx="280" cy="90" r="18"/><text class="lbl mono" x="280" y="95" text-anchor="middle">d</text>
<circle class="node" cx="70" cy="150" r="18"/><text class="lbl mono" x="70" y="155" text-anchor="middle">a</text>
<circle class="node hl" cx="170" cy="150" r="18"/><text class="lbl mono" x="170" y="155" text-anchor="middle">+</text>
<circle class="node" cx="130" cy="205" r="18"/><text class="lbl mono" x="130" y="210" text-anchor="middle">b</text>
<circle class="node" cx="210" cy="205" r="18"/><text class="lbl mono" x="210" y="210" text-anchor="middle">c</text>
</svg><p class="peq">a * (b + c) / d</p></div>
<div class="rows">
<div class="row" data-s="2"><b>Pré (raiz, esq, dir)</b><span class="mono">/ * a + b c d</span></div>
<div class="row" data-s="3"><b>Em (esq, raiz, dir)</b><span class="mono">a * b + c / d</span></div>
<div class="row" data-s="4"><b>Pós (esq, dir, raiz)</b><span class="mono">a b c + * d /</span></div>
</div></div>
<div class="key" data-s="5">Na AST, expressões são árvores binárias: operandos nas folhas, operadores nos nós internos. A pós-ordem é a RPN, que é a ordem de cálculo.</div>` },

    { deck: 'prog-d-ast' },

    { titulo: 'Regra de bolso: acumular o nó associa à esquerda; recursar no operando da direita associa à direita',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">expr2(esq): à esquerda</span>O nó recém-criado vira o esq da próxima operação.<p class="big" data-s="2">10 − 4 − 3 = (10 − 4) − 3 = 3</p><p data-s="2">Pendendo para a direita daria 10 − (4 − 3) = 9: errado.</p></div>
<div class="card" data-s="3"><span class="lbl">powTerm: à direita</span>O resto da expressão vira a subárvore direita.<p class="big" data-s="4">2 ^ 3 ^ 2 = 2 ^ 9 = 512</p><p data-s="4">E não (2 ^ 3) ^ 2 = 64.</p></div>
</div>
<div class="key" data-s="5">Subtração, divisão e potência não são associativas: a forma da árvore muda o resultado.</div>` },

    { titulo: 'A precedência vem do nível da gramática: quem é chamado mais fundo liga mais forte',
      html: `<div class="flow" data-s="1"><div class="card"><span class="lbl">expr</span>+ −</div><span class="arr">→</span><div class="card"><span class="lbl">term</span>* / %</div><span class="arr">→</span><div class="card"><span class="lbl">powTerm</span>^</div><span class="arr">→</span><div class="card navy"><span class="lbl">factor</span>número, id, ( expr )</div></div>
<p data-s="2">expr chama term, que chama powTerm, que chama factor. O nó de ^ nasce mais fundo na árvore e por isso é calculado antes do * e do +.</p>
<div class="card hl" data-s="3"><span class="lbl">Parênteses</span>factor → ( expr ) volta ao topo da cadeia: o que está dentro vira uma subárvore inteira, calculada antes.</div>` },

    { titulo: 'Quatro detalhes de AST e RPN derrubam muita gente na prova',
      html: `<div class="trap" data-s="1"><h4>a * (b + c) / d</h4><p>A RPN é a b c + * d /, e não a b c * + d /. Os parênteses forçam o + antes do *.</p></div>
<div class="trap" data-s="2"><h4>"8 2 /"</h4><p>Dá 4, não 0,25: o primeiro a sair da pilha é o operando da direita.</p></div>
<div class="trap" data-s="3"><h4>Em-ordem</h4><p>(2 + 3) * 4 em em-ordem vira 2 + 3 * 4: perdeu o agrupamento.</p></div>
<div class="trap" data-s="4"><h4>Árvore sintática × AST</h4><p>"Representa todos os tokens" descreve a árvore sintática. "A estrutura já dá a precedência" descreve a AST.</p></div>` },

    { titulo: 'Da expressão à RPN e ao valor, passando pela forma da árvore',
      html: `<div class="quiz"><p class="q">Para (5 − 2) * (4 + 1): qual é a raiz da AST, a pré-ordem, a RPN e o valor?</p>
<p class="r" data-s="2">Raiz *, com − à esquerda e + à direita. Pré-ordem: * − 5 2 + 4 1.</p>
<p class="r" data-s="3">RPN (pós-ordem): 5 2 − 4 1 + *. Pilha: 3, depois 5, depois 3 * 5 = 15.</p></div>
<div class="key" data-s="4">O operador mais perto da raiz é calculado por último; a pós-ordem calcula os filhos antes do pai.</div>` }
  ]
});

// ---------------------------------------------------------------- S7
window.DATA.programacao.aulas.push({
  semana: 7,
  titulo: 'Análise semântica',
  resumo: {
    pontos: [
      'O semântico percorre a AST com uma tabela de símbolos e trata a linguagem como sensível ao contexto: cuida do que a GLC não consegue expressar.',
      'Erros semânticos: declaração prévia, tipos, unicidade no escopo, inicialização, break/continue fora de laço, número de argumentos.',
      'Estática: em compilação (C, Java). Dinâmica: em execução (Python, Lisp, PHP).',
      'Não há modelo padrão como os autômatos: a implementação é quase artesanal e depende das regras de cada linguagem.',
      'Tabela de símbolos: um registro por identificador (tipo, categoria, inicializada, escopo, nº de parâmetros), consultado e atualizado durante o percurso.',
      'Métodos visitantes: um visitarX por tipo de nó, que passa cada filho ao visitante certo. Expressões são percorridas em pós-ordem.',
      'Tradução dirigida por sintaxe: atributo sintetizado sobe (filhos → pai); herdado desce ou vem do irmão. No parser, parâmetro = herdado, retorno = sintetizado.'
    ],
    chave: 'Variável não declarada, tipo incompatível, break fora de laço e número errado de argumentos são erros semânticos: dependem de informação de outro ponto do programa, que uma GLC não captura, e o semântico guarda essa informação na tabela de símbolos.',
    pegadinha: '"Variável não declarada" não é erro sintático: ID ASSIGN ID SEMICOLON é uma sequência válida para a gramática.'
  },
  slides: [
    { titulo: 'O semântico varre a AST com uma tabela de símbolos e cuida do que a gramática não expressa',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Léxico</b><span>varre lexemas, gera tokens · linguagem regular</span></div>
<div class="row" data-s="2"><b>Sintático</b><span>varre tokens, gera a árvore · livre de contexto</span></div>
<div class="row" data-s="3"><b>Semântico</b><span>varre a árvore com uma tabela de símbolos · sensível ao contexto</span></div>
</div>
<div class="key" data-s="4">Semântica = aspectos não livres de contexto: tudo o que depende de informação que está em outro lugar do programa.</div>` },

    { titulo: 'A sintaxe olha a forma; a semântica olha o significado',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Em português</span>"O leite bebe o gato." Artigo, substantivo, verbo, artigo, substantivo: a forma está perfeita. O significado, não.</div>
<div class="card navy" data-s="2"><span class="lbl">Em código</span><span class="mono">z = y + 1;</span> sem y declarado. Tokens válidos, ordem válida: ID ASSIGN ID OPSOMA NUM SEMICOLON.</div>
</div>
<p data-s="3">O léxico e o sintático aprovam. Só quem lembra o que foi declarado antes consegue reclamar.</p>` },

    { titulo: 'Seis famílias de erro só aparecem na análise semântica',
      html: `<table class="tbl">
<tr><th>Verificação</th><th>Exemplo de erro</th></tr>
<tr data-s="1"><td><b>Análise contextual</b></td><td>usar y sem declarar; chamar função inexistente</td></tr>
<tr data-s="2"><td><b>Tipos</b></td><td>atribuir texto a variável inteira; + com tipos incompatíveis</td></tr>
<tr data-s="3"><td><b>Unicidade</b></td><td>declarar x duas vezes no mesmo escopo</td></tr>
<tr data-s="4"><td><b>Inicialização</b></td><td>ler x antes de qualquer atribuição</td></tr>
<tr data-s="5"><td><b>Controle de fluxo</b></td><td>break ou continue fora de laço</td></tr>
<tr data-s="6"><td><b>Chamadas de função</b></td><td>número errado de argumentos</td></tr>
</table>` },

    { titulo: 'Esses erros dependem de outro ponto do programa, como a cópia na linguagem ww',
      html: `<div class="diagram"><svg viewBox="0 0 900 210" role="img" aria-label="Uso ligado à declaração e break ligado ao laço">
<g data-s="1"><text class="lbl mono" x="60" y="30">int x;</text><text class="lbl mono" x="60" y="60">while (x &lt; 10) {</text><text class="lbl mono" x="60" y="90">    x = x + 1;</text><text class="lbl mono" x="60" y="120">    break;</text><text class="lbl mono" x="60" y="150">}</text><text class="lbl mono" x="60" y="180">y = x * 2;</text></g>
<g data-s="2"><path class="edge hl" d="M56,86 C20,86 20,26 56,26" marker-end="url(#seta-hl)"/><text class="lbl hl" x="330" y="90">x: foi declarada? consulta o que veio antes</text></g>
<g data-s="3"><path class="edge ok" d="M160,116 C250,116 250,56 215,56" marker-end="url(#seta-ok)"/><text class="lbl ok" x="330" y="120">break: existe um laço envolvendo? sobe até o while</text></g>
<g data-s="4"><text class="lbl err" x="330" y="180">y: nunca declarada → erro semântico</text></g>
</svg></div>
<div class="key" data-s="5">Comparar um uso com algo que apareceu antes, na mesma ordem, é o mesmo problema de {ww}: não cabe numa pilha, logo não cabe numa GLC.</div>` },

    { titulo: 'A verificação pode ser estática, em compilação, ou dinâmica, em execução',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Estática</span>Em tempo de compilação. Típica de linguagens que exigem declarar variáveis e tipos: C, Java. O erro aparece antes de rodar.</div>
<div class="card navy" data-s="2"><span class="lbl">Dinâmica</span>Em tempo de execução. Típica de linguagens em que o tipo vem do uso: Python, Lisp, PHP.</div>
</div>
<div class="card hl" data-s="3"><span class="lbl">Exemplo</span>Em Python, <span class="mono">"a" + 1</span> só dá erro quando a linha executa. Num ramo que nunca roda, o erro passa despercebido.</div>` },

    { titulo: 'Não existe modelo padrão para o semântico: cada linguagem dita as próprias regras',
      html: `<p data-s="1">Léxico e sintático têm modelos prontos (autômatos e gramáticas). O semântico depende de perguntas que cada linguagem responde do seu jeito:</p>
<ol class="steps">
<li data-s="2">O booleano é convertido implicitamente para inteiro?</li>
<li data-s="3">Posso usar + com um inteiro e uma string?</li>
<li data-s="4">Uma variável declarada num bloco vale fora dele?</li>
</ol>
<div class="key" data-s="5">Em geral a semântica nem é especificada formalmente, então a implementação é quase artesanal.</div>` },

    { titulo: 'A tabela de símbolos guarda um registro por identificador, consultado e atualizado no percurso',
      html: `<table class="tbl" data-s="1">
<tr><th>Valor</th><th>Tipo do token</th><th>Categoria</th><th>Tipo</th><th>Usada</th><th>Qtd. parâmetros</th></tr>
<tr><td>x</td><td>ID</td><td>var</td><td>int</td><td>False</td><td>—</td></tr>
<tr><td>soma</td><td>ID</td><td>func</td><td>—</td><td>—</td><td>2</td></tr>
</table>
<div class="split"><pre data-s="2"><code>class NoTabela:
    def __init__(self, valor, tipo, **kwargs):
        self.valor = valor
        self.tipo = tipo
        self.d = {}
        for k, v in kwargs.items():
            self.d[k] = v
    def get(self, k):
        return self.d.get(k)</code></pre>
<div class="card hl" data-s="3"><span class="lbl">Não é a lista de tokens</span>Um registro por identificador, não por ocorrência, com informação acumulada: tipo, se já foi inicializada, escopo, número de parâmetros.</div></div>` },

    { titulo: 'Um método visitante por tipo de nó; as expressões são percorridas em pós-ordem',
      html: `<div class="flow" data-s="1"><div class="card navy">visitarAlg(no)</div><span class="arr">→</span><div class="card">visitarDeclarations(no.get('declarations'))</div><span class="arr">→</span><div class="card">visitarVarDeclaration(…)</div></div>
<div class="flow" data-s="2"><div class="card navy">visitarAlg(no)</div><span class="arr">→</span><div class="card">visitarBlock(no.get('block'))</div><span class="arr">→</span><div class="card">…</div></div>
<div class="grid g2">
<div class="card" data-s="3"><span class="lbl">Por que funciona</span>Cada NoInterno sabe o que é (op) e quem são os filhos (as chaves do dicionário).</div>
<div class="card hl" data-s="4"><span class="lbl">Expressões</span>Variam demais para um visitante por forma: são percorridas automaticamente em pós-ordem, os filhos antes do pai.</div>
</div>` },

    { titulo: 'Na dinâmica, o semântico barra variável não inicializada e mudança de tipo',
      html: `<p class="mono" data-s="1">atribuicao ::= ID ASSIGN (ID | INT | booleano) SEMICOLON</p>
<pre data-s="2"><code>def visitarAtribuicao(self, no):
    esq, dir = no.get('valorEsq'), no.get('valorDir')
    if dir.op == 'id':                     # lado direito é variável
        if dir.valor not in self.tabela:
            raise SemanticException(f'O identificador "{dir.valor}" na linha {dir.linha} não foi inicializado')
        tipo = self.tabela[dir.valor].tipo
    else:
        tipo = dir.op                      # 'int' ou 'booleano'
    if esq.valor in self.tabela and self.tabela[esq.valor].tipo != tipo:
        raise SemanticException(f'O identificador "{esq.valor}" na linha {esq.linha} não pode ter o seu tipo modificado')
    self.tabela[esq.valor] = NoTabela(esq.valor, tipo, linha=esq.linha)</code></pre>
<p data-s="3">visitarListaAtribuicao percorre a lista encadeada: enquanto no não for None, visita no.get('noAtribuicao') e segue para no.get('prox').</p>` },

    { titulo: 'Exemplo resolvido: em { x = 1; y = x; x = true; } a análise para na linha 4',
      html: `<table class="tbl">
<tr><th>Linha</th><th>Atribuição</th><th>Verificação</th><th>Tabela depois</th></tr>
<tr data-s="1"><td>2</td><td class="mono">x = 1</td><td>lado direito é int</td><td class="mono">x: int</td></tr>
<tr data-s="2"><td>3</td><td class="mono">y = x</td><td>x está na tabela, tipo int</td><td class="mono">x: int, y: int</td></tr>
<tr data-s="3"><td>4</td><td class="mono">x = true</td><td>x é int e receberia booleano</td><td class="mono">—</td></tr>
</table>
<div class="card hl" data-s="4"><span class="lbl">Saída</span>O identificador "x" na linha 4 não pode ter o seu tipo modificado</div>
<p data-s="5">A análise para no primeiro erro, na ordem do percurso. Se a linha 3 fosse y = w, o erro seria "w não foi inicializado".</p>` },

    { titulo: 'Três confusões comuns sobre o que é erro semântico',
      html: `<div class="trap" data-s="1"><h4>Não declarada é sintático?</h4><p>Não. ID ASSIGN ID SEMICOLON é válido para a gramática. Só a tabela de símbolos sabe que o ID não existe.</p></div>
<div class="trap" data-s="2"><h4>break fora de laço "parece estrutura"</h4><p>Mas é semântico (controle de fluxo): a gramática aceita break em qualquer comando.</p></div>
<div class="trap" data-s="3"><h4>Tabela de símbolos = lista de tokens?</h4><p>Não: a lista tem um token por ocorrência; a tabela, um registro por identificador.</p></div>` },

    { titulo: 'Na tradução dirigida por sintaxe, cada regra da gramática traz a conta do seu atributo',
      html: `<div class="split"><table class="tbl" data-s="1">
<tr><th>Produção</th><th>Regra semântica</th></tr>
<tr><td class="mono">E → E₁ + T</td><td class="mono">E.val = E₁.val + T.val</td></tr>
<tr><td class="mono">E → T</td><td class="mono">E.val = T.val</td></tr>
<tr><td class="mono">T → T₁ * F</td><td class="mono">T.val = T₁.val × F.val</td></tr>
<tr><td class="mono">T → F</td><td class="mono">T.val = F.val</td></tr>
<tr><td class="mono">F → num</td><td class="mono">F.val = valor léxico</td></tr>
</table>
<div class="diagram"><svg viewBox="70 0 400 295" role="img" aria-label="Árvore anotada de 3 * 5 + 4">
<path class="edge" d="M300,39 L180,61 M300,39 L300,61 M300,39 L420,61 M180,89 L180,111 M420,89 L420,111 M180,139 L100,161 M180,139 L180,161 M180,139 L260,161 M420,139 L420,163 M100,189 L100,211 M260,189 L260,213 M100,239 L100,263"/>
<circle class="node" cx="300" cy="25" r="14"/><text class="lbl" x="300" y="30" text-anchor="middle">E</text>
<circle class="node" cx="180" cy="75" r="14"/><text class="lbl" x="180" y="80" text-anchor="middle">E</text><text class="lbl mono" x="300" y="80" text-anchor="middle">+</text><circle class="node" cx="420" cy="75" r="14"/><text class="lbl" x="420" y="80" text-anchor="middle">T</text>
<circle class="node" cx="180" cy="125" r="14"/><text class="lbl" x="180" y="130" text-anchor="middle">T</text><circle class="node" cx="420" cy="125" r="14"/><text class="lbl" x="420" y="130" text-anchor="middle">F</text>
<circle class="node" cx="100" cy="175" r="14"/><text class="lbl" x="100" y="180" text-anchor="middle">T</text><text class="lbl mono" x="180" y="180" text-anchor="middle">*</text><circle class="node" cx="260" cy="175" r="14"/><text class="lbl" x="260" y="180" text-anchor="middle">F</text><text class="lbl mono" x="420" y="180" text-anchor="middle">4</text>
<circle class="node" cx="100" cy="225" r="14"/><text class="lbl" x="100" y="230" text-anchor="middle">F</text><text class="lbl mono" x="260" y="230" text-anchor="middle">5</text>
<text class="lbl mono" x="100" y="280" text-anchor="middle">3</text>
<g data-s="2"><text class="lbl ok" x="120" y="230">3</text><text class="lbl ok" x="280" y="180">5</text><text class="lbl ok" x="440" y="130">4</text></g>
<g data-s="3"><text class="lbl ok" x="120" y="180">3</text><text class="lbl ok" x="200" y="130">15</text><text class="lbl ok" x="200" y="80">15</text><text class="lbl ok" x="440" y="80">4</text></g>
<g data-s="4"><text class="lbl ok" x="320" y="30">19</text></g>
</svg></div></div>
<p data-s="5">Para 3 * 5 + 4 os valores sobem das folhas até a raiz: 15 no *, 19 no +. Só sintetizados: basta avaliar em pós-ordem.</p>` },

    { titulo: 'O atributo sintetizado sobe dos filhos; o herdado desce do pai ou vem do irmão',
      html: `<div class="split"><table class="tbl" data-s="1">
<tr><th>Produção</th><th>Regra semântica</th></tr>
<tr><td class="mono">D → T L</td><td class="mono">L.tipo = T.tipo (herdado)</td></tr>
<tr><td class="mono">T → int</td><td class="mono">T.tipo = int (sintetizado)</td></tr>
<tr><td class="mono">L → L₁ , id</td><td class="mono">L₁.tipo = L.tipo; registra id</td></tr>
<tr><td class="mono">L → id</td><td class="mono">registra id com L.tipo</td></tr>
</table>
<div class="card" data-s="2"><span class="lbl">Exemplo resolvido: int a, b</span>O tipo nasce em T (sintetizado) e desce pela lista L até cada identificador (herdado), que é registrado na tabela como int.</div></div>
<div class="key" data-s="3">No parser recursivo, parâmetro da função = atributo herdado; valor de retorno = atributo sintetizado. Em expr2(esq), esq é herdado e o nó devolvido é sintetizado.</div>
<div class="trap" data-s="4"><h4>Ordem de avaliação</h4><p>Herdados precisam do pai antes dos filhos: não dá para calculá-los "só em pós-ordem".</p></div>` },

    { titulo: 'A verificação de tipos é um atributo sintetizado, calculado dos filhos para o pai',
      html: `<table class="tbl" data-s="1">
<tr><th>Expressão</th><th>Exige</th><th>Tipo resultante</th></tr>
<tr><td class="mono">e₁ + e₂, e₁ * e₂</td><td>e₁ e e₂ num</td><td>num</td></tr>
<tr><td class="mono">e₁ &gt; e₂, e₁ == e₂</td><td>mesmo tipo (num, para &gt;)</td><td>logico</td></tr>
<tr><td class="mono">e₁ e e₂, nao e₁</td><td>logico</td><td>logico</td></tr>
</table>
<div class="quiz" data-s="2"><p class="q">Com a e b do tipo num e c do tipo logico: qual o tipo de (a + 1) &gt; b? E de a + c?</p>
<p class="r" data-s="3">(a + 1) é num; num &gt; num dá logico. Já a + c é erro semântico: + exige dois num, e c é logico.</p></div>
<div class="key" data-s="4">Não dá para saber o tipo de a + b antes de saber os de a e de b: verificação de tipos é pós-ordem.</div>` }
  ]
});

// ---------------------------------------------------------------- S8
window.DATA.programacao.aulas.push({
  semana: 8,
  titulo: 'Geração de código',
  resumo: {
    pontos: [
      'Tradutor: converte alto nível para código de máquina ou intermediário, em etapas. Compilador tradicional gera Assembly ou representação intermediária; transpilador (source-to-source) gera outra linguagem de alto nível (Q?JO! → Python, TypeScript → JavaScript).',
      'O gerador usa métodos visitantes sobre a AST, como o semântico, mas em vez de verificar ele emite texto.',
      'Código de três endereços: X = Y op Z, até três operandos por instrução; o menos unário usa dois (t2 = - t1). Perto do Assembly, independente de arquitetura.',
      'Expressões viram temporários na ordem da pós-ordem: cada operador binário gera uma instrução e um temporário novo.',
      'A precedência já está resolvida na AST: o gerador não precisa saber que * vem antes de +, só percorrer a árvore.',
      'x = 2 * 3 + 4 * 5 − 1 vira _TEMP1 = 2 * 3; _TEMP2 = 4 * 5; _TEMP3 = _TEMP1 + _TEMP2; _TEMP4 = _TEMP3 − 1; x = _TEMP4 (valor 25).'
    ],
    chave: 'Percorra a AST da expressão em pós-ordem: cada operador gera uma instrução de três endereços com um temporário novo, e o nó pai usa esse temporário como operando.',
    pegadinha: '"Três endereços" quer dizer até três operandos por instrução, não três instruções. E transpilador gera linguagem de alto nível; gerar Assembly é compilação tradicional.'
  },
  slides: [
    { titulo: 'Tradutor, compilador e transpilador diferem no alvo da tradução',
      html: `<table class="tbl">
<tr><th></th><th>Traduz para</th><th>Exemplo</th></tr>
<tr data-s="1"><td><b>Tradutor</b></td><td>código de máquina ou intermediário, em várias etapas (léxica, sintática, semântica, geração)</td><td>termo geral</td></tr>
<tr data-s="2"><td><b>Compilador tradicional</b></td><td>Assembly ou representação intermediária executável</td><td>C → código de máquina</td></tr>
<tr data-s="3"><td><b>Transpilador</b></td><td>outra linguagem de alto nível (transcompilador, source-to-source)</td><td>Q?JO! → Python; TypeScript → JavaScript</td></tr>
</table>
<div class="key" data-s="4">O projeto da disciplina é um transpilador: a linguagem criada pelo grupo vira Python ou JavaScript.</div>` },

    { titulo: 'O gerador visita a AST como o semântico, mas em vez de verificar, emite texto',
      html: `<div class="split"><pre data-s="1"><code>class GeradorCodigo:
    def __init__(self, arvoreSintatica):
        self.saida = ""
        self.arvore = arvoreSintatica

    def gerarPython(self):
        self.saida += "import math\\n"
        self.saida += "# Inicialização de variáveis\\n"
        self.visitarDeclarations(self.arvore.get("declarations"))
        self.saida += "# Início do código\\n"
        self.visitarBlock(self.arvore.get("block"))
        return self.saida</code></pre>
<div>
<div class="card" data-s="2"><span class="lbl">Mesma técnica</span>Um método visitante por tipo de nó, descendo pelas chaves de cada NoInterno.</div>
<div class="card hl" data-s="3"><span class="lbl">Diferença</span>Cada visita acrescenta linhas em self.saida. No fim, saida é o programa Python.</div>
</div></div>` },

    { titulo: 'No código de três endereços, cada instrução tem no máximo três operandos',
      html: `<p class="big" data-s="1">X = Y op Z</p>
<div class="split"><pre data-s="2"><code>t1 = a + b
t2 = 2 - c
t3 = 5 * 3
t4 = t3 / t2
t5 = t1 &gt; t4</code></pre>
<div>
<div class="card" data-s="3"><span class="lbl">Relacionais e lógicas</span>t5 = t1 &gt; t4 também é uma instrução de três endereços.</div>
<div class="card hl" data-s="4"><span class="lbl">Nem todas usam três</span>O menos unário usa dois: <span class="mono">t2 = - t1</span>.</div>
</div></div>` },

    { titulo: 'Três endereços fica perto do Assembly sem depender da arquitetura',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Vantagens</span>Operações simples e claras; representa construções comuns a várias linguagens; muito próxima de Assembly; independente de arquitetura; facilita análise de dependências e otimização.</div>
<div class="card navy" data-s="2"><span class="lbl">Para o projeto</span>Calcula expressões aritméticas e lógicas com a precedência correta e sai naturalmente da notação polonesa reversa, isto é, da pós-ordem da AST.</div>
</div>` },

    { titulo: 'Expressões grandes viram uma sequência de temporários',
      html: `<div class="card" data-s="1"><span class="lbl">Exemplo resolvido</span><span class="mono">a = b + c * d</span></div>
<div class="split"><pre data-s="2"><code>t1 = c * d
t2 = b + t1
a = t2</code></pre>
<div>
<p data-s="3">O * vem primeiro porque é filho do + na AST. Cada resultado parcial ganha um nome temporário.</p>
<div class="card hl" data-s="4"><span class="lbl">Otimizável</span>t1 = c * d; t1 = b + t1; a = t1 reaproveita t1. A disciplina não se preocupa com otimização.</div>
</div></div>` },

    { titulo: 'A pós-ordem da AST dá a ordem das instruções: um temporário por operador',
      html: `<div class="split"><pre data-s="1"><code>def novoTemp(self):
    self.contTemp += 1
    return f"_TEMP{self.contTemp}"

def visitarExpr(self, no):
    if isinstance(no, NoFolha):
        return no.valor                  # operando
    esq = self.visitarExpr(no.get('esq'))   # 1) esquerda
    dir = self.visitarExpr(no.get('dir'))   # 2) direita
    t = self.novoTemp()                     # 3) o nó
    self.saida += f"{t} = {esq} {no.get('oper')} {dir}\\n"
    return t                         # o pai usa t</code></pre>
<div>
<div class="card" data-s="2"><span class="lbl">Folha</span>Devolve o próprio valor (número ou nome da variável).</div>
<div class="card" data-s="3"><span class="lbl">Nó interno</span>Gera os filhos primeiro, depois uma instrução com um temporário novo, e devolve o temporário.</div>
</div></div>
<div class="key" data-s="4">Número de temporários = número de operadores binários da expressão.</div>` },

    { titulo: 'Exemplo resolvido: x = 2 * 3 + 4 * 5 − 1 vira quatro temporários',
      html: `<div class="split"><div class="diagram"><svg viewBox="0 0 480 215" role="img" aria-label="AST de 2 * 3 + 4 * 5 - 1">
<path class="edge" d="M300,25 L200,80 M300,25 L400,80 M200,80 L120,135 M200,80 L280,135 M120,135 L80,190 M120,135 L160,190 M280,135 L240,190 M280,135 L320,190"/>
<circle class="node" data-s-cls="5:ok" cx="300" cy="25" r="17"/><text class="lbl mono" x="300" y="30" text-anchor="middle">−</text>
<circle class="node" data-s-cls="4:ok" cx="200" cy="80" r="17"/><text class="lbl mono" x="200" y="85" text-anchor="middle">+</text>
<circle class="node" cx="400" cy="80" r="17"/><text class="lbl mono" x="400" y="85" text-anchor="middle">1</text>
<circle class="node" data-s-cls="2:ok" cx="120" cy="135" r="17"/><text class="lbl mono" x="120" y="140" text-anchor="middle">*</text>
<circle class="node" data-s-cls="3:ok" cx="280" cy="135" r="17"/><text class="lbl mono" x="280" y="140" text-anchor="middle">*</text>
<circle class="node" cx="80" cy="190" r="17"/><text class="lbl mono" x="80" y="195" text-anchor="middle">2</text>
<circle class="node" cx="160" cy="190" r="17"/><text class="lbl mono" x="160" y="195" text-anchor="middle">3</text>
<circle class="node" cx="240" cy="190" r="17"/><text class="lbl mono" x="240" y="195" text-anchor="middle">4</text>
<circle class="node" cx="320" cy="190" r="17"/><text class="lbl mono" x="320" y="195" text-anchor="middle">5</text>
<text class="lbl ok peq" data-s="2" x="44" y="128">_TEMP1</text><text class="lbl ok peq" data-s="3" x="302" y="130">_TEMP2</text>
<text class="lbl ok peq" data-s="4" x="135" y="75">_TEMP3</text><text class="lbl ok peq" data-s="5" x="322" y="20">_TEMP4</text>
</svg></div>
<div><p class="mono" data-s="1">pós-ordem: 2 3 * 4 5 * + 1 −</p>
<pre><code><span data-s="2">_TEMP1 = 2 * 3</span>
<span data-s="3">_TEMP2 = 4 * 5</span>
<span data-s="4">_TEMP3 = _TEMP1 + _TEMP2</span>
<span data-s="5">_TEMP4 = _TEMP3 - 1</span>
<span data-s="6">x = _TEMP4</span></code></pre>
<p data-s="7">6 + 20 = 26; 26 − 1 = <b>25</b>. Os dois produtos vêm antes da soma.</p></div></div>` },

    { titulo: 'Operadores de mesma precedência associam à esquerda: (2 * 3) % 4 * 5 dá 10',
      html: `<div class="split"><div>
<p class="mono" data-s="1">x = (2 * 3) % 4 * 5;</p>
<p data-s="2">% e * têm a mesma precedência e associam à esquerda: ((2 * 3) % 4) * 5.</p>
<pre data-s="3"><code>_TEMP1 = 2 * 3
_TEMP2 = int(_TEMP1 % 4)
_TEMP3 = _TEMP2 * 5
x = _TEMP3</code></pre></div>
<div>
<p class="big" data-s="4">6 % 4 = 2 → 2 * 5 = 10</p>
<div class="card hl" data-s="5"><span class="lbl">int(…)</span>Garante resultado inteiro para o tipo num da linguagem. O mesmo vale para b = 20 / 2, que vira _TEMP1 = int(20 / 2).</div>
</div></div>` },

    { titulo: 'Expressões lógicas também viram temporários, e o resultado alimenta o if',
      html: `<div class="split"><pre data-s="1"><code>rotina("exemplo3", h) {
    logico a = falso;
    num b = 0;
    num c = 0;
    a = verdadeiro;
    b = 20 / 2;
    c = 5;
    q? (b % c == 0) {
        mostre(a);
    }
}</code></pre>
<pre data-s="2"><code>a = False
b = 0
c = 0
a = True
_TEMP1 = int(20 / 2)
b = _TEMP1
c = 5
_TEMP1 = b % c
_TEMP2 = _TEMP1 == 0
if _TEMP2:
    print("verdadeiro" if a else "falso")</code></pre></div>
<p data-s="3">logico vira True/False; q? vira if; mostre de um lógico imprime "verdadeiro" ou "falso". Reaproveitar _TEMP1 não muda o resultado, porque o valor antigo não é mais usado.</p>` },

    { titulo: 'Geração de código tem três pegadinhas de nomenclatura e ordem',
      html: `<div class="trap" data-s="1"><h4>"Três endereços"</h4><p>Até três operandos por instrução, e não três instruções nem exatamente três operandos.</p></div>
<div class="trap" data-s="2"><h4>Transpilador × compilador</h4><p>Transpilador gera linguagem de alto nível. Gerar Assembly ou bytecode é compilação tradicional.</p></div>
<div class="trap" data-s="3"><h4>Quem resolve a precedência</h4><p>A AST, construída pelo parser. O gerador só percorre a árvore em pós-ordem.</p></div>` },

    { titulo: 'No TAPI, o gerador traduz a rotina da terapeuta para o código que o módulo de controle executa',
      html: `<div class="flow" data-s="1"><div class="card"><span class="lbl">DSL</span><span class="mono">passo meia espera 60;</span></div><span class="arr">→</span><div class="card navy"><span class="lbl">Compilador</span>léxico, sintático, semântico, gerador</div><span class="arr">→</span><div class="card"><span class="lbl">Código de rotina</span>instruções da máquina-alvo própria</div></div>
<ol class="steps">
<li data-s="2">Acende o LED da peça e toca o som.</li>
<li data-s="3">Espera o botão, com tempo-limite.</li>
<li data-s="4">Escala o alerta: 0 s pisca; 60 s luz forte + som; 120 s avisa o cuidador.</li>
</ol>
<div class="key" data-s="5">É uma geração para uma máquina-alvo própria, mas o método é o mesmo: percorrer a AST e emitir uma instrução por nó.</div>` },

    { titulo: 'O compilador inteiro, de ponta a ponta, numa só linha de código',
      html: `<p class="mono" data-s="1">x = 2 * 3 + 4;</p>
<div class="rows">
<div class="row" data-s="2"><b>Léxico</b><span>ID ASSIGN NUM OPMUL NUM OPSOMA NUM PONTOVIRGULA</span></div>
<div class="row" data-s="3"><b>Sintático</b><span>a ordem segue a gramática; AST com + na raiz da expressão e * como filho</span></div>
<div class="row" data-s="4"><b>Semântico</b><span>x foi declarada? 2, 3 e 4 são num, então a expressão é num, compatível com x</span></div>
<div class="row" data-s="5"><b>Geração</b><span class="mono">_TEMP1 = 2 * 3 · _TEMP2 = _TEMP1 + 4 · x = _TEMP2</span></div>
</div>
<div class="key" data-s="6">Regular → livre de contexto → sensível ao contexto → código: cada etapa recebe a estrutura da anterior e entrega uma mais rica.</div>` },

    { titulo: 'Contar os operadores já diz quantos temporários o gerador vai criar',
      html: `<div class="quiz"><p class="q">Gere o código de três endereços de x = (2 + 3) * 4 − 7. Quantos temporários aparecem e qual o valor final de x?</p>
<p class="r" data-s="2"><span class="mono">_TEMP1 = 2 + 3 · _TEMP2 = _TEMP1 * 4 · _TEMP3 = _TEMP2 - 7 · x = _TEMP3</span></p>
<p class="r" data-s="3">Três operadores binários, três temporários. 5 → 20 → 13: x = 13.</p></div>
<div class="key" data-s="4">Os parênteses não geram instrução: eles só mudam a forma da AST, e a pós-ordem cuida do resto.</div>` }
  ]
});

// ---------------------------------------------------------------- glossário
window.DATA.programacao.glossario = [
  { termo: 'Alfabeto', def: "Conjunto finito e não vazio de símbolos, indicado por Σ, como {0, 1}. Uma cadeia é uma sequência finita de símbolos do alfabeto." },
  { termo: 'Cadeia vazia', def: "A cadeia de comprimento zero, escrita ε. É um conceito, não um símbolo do alfabeto: para toda cadeia w, wε = εw = w." },
  { termo: 'Fecho de Kleene', def: "Σ*, o conjunto de todas as cadeias sobre Σ, incluindo ε. O fecho positivo Σ⁺ é o mesmo conjunto sem ε. Toda linguagem é subconjunto de Σ*." },
  { termo: 'AFD', def: "Autômato finito determinístico, M = (Q, Σ, δ, q0, F) com δ: Q × Σ → Q. Lê a cadeia uma vez e aceita se terminar a leitura num estado final.", sinonimos: ['autômato finito determinístico'] },
  { termo: 'AFN', def: "Autômato finito não determinístico: δ: Q × Σε → 𝓟(Q), com vários destinos, nenhum ou transições ε. Aceita se algum ramo aceita. Reconhece as mesmas linguagens que o AFD.", sinonimos: ['autômato finito não determinístico', 'AFND'] },
  { termo: 'Estado de erro', def: "Estado não final que só tem laços para si mesmo (trap state). Recebe as entradas que já não podem ser aceitas; quem cai nele não sai mais.", sinonimos: ['trap state'] },
  { termo: 'Conjunto das partes', def: "O conjunto de todos os subconjuntos de A, escrito 𝓟(A), com 2 elevado a |A| elementos. É onde δ do AFN devolve seus resultados.", sinonimos: ['conjunto potência'] },
  { termo: 'Linguagem regular', def: "Linguagem reconhecida por algum AFD (ou AFN, ou descrita por expressão regular). Toda linguagem finita é regular. É a classe da análise léxica.", sinonimos: ['linguagens regulares'] },
  { termo: 'Autômato de pilha', def: "AFN com uma pilha ilimitada em que só o topo é acessível. A transição 'a, b → c' lê a, desempilha b e empilha c. Reconhece as linguagens livres de contexto.", sinonimos: ['autômatos de pilha'] },
  { termo: 'Linguagem livre de contexto', def: "Linguagem gerada por uma GLC e reconhecida por um autômato de pilha, como aⁿbⁿ e wwᴿ. É a classe da análise sintática.", sinonimos: ['LLC', 'LLCs', 'livre de contexto', 'livres de contexto'] },
  { termo: 'Hierarquia de Chomsky', def: "Classificação em níveis encaixados: regulares ⊂ livres de contexto ⊂ sensíveis ao contexto ⊂ recursivamente enumeráveis, cada nível com sua gramática e sua máquina." },
  { termo: 'Linguagem sensível ao contexto', def: "Classe acima das LLCs, reconhecida por máquina de Turing com fita limitada ao tamanho da entrada, como aⁿbⁿcⁿ e ww. Base da análise semântica.", sinonimos: ['sensível ao contexto', 'sensíveis ao contexto'] },
  { termo: 'Máquina de Turing', def: "Autômato com fita infinita em que a cabeça lê, escreve e anda nos dois sentidos. É o modelo do que é computável e reconhece aⁿbⁿcⁿ, que o autômato de pilha não reconhece." },
  { termo: 'Lema do bombeamento', def: "Se L é regular, toda cadeia s ∈ L com |s| ≥ p se divide em xyz com |y| ≥ 1 e |xy| ≤ p, e xyⁱz ∈ L para todo i. Serve para provar que L não é regular.", sinonimos: ['bombeamento'] },
  { termo: 'Lexema', def: "O pedaço de texto encontrado no código-fonte, como 60, meia ou >=. O analisador léxico classifica cada lexema num tipo de token." },
  { termo: 'Token', def: "Objeto que o léxico entrega ao sintático: 〈tipo, valor, linha〉. O valor é o lexema; a linha serve para as mensagens de erro.", sinonimos: ['tokens'] },
  { termo: 'Analisador léxico', def: "Primeira etapa do compilador: percorre o texto, descarta espaços e comentários e gera a lista de tokens. Trata o código como linguagem regular.", sinonimos: ['análise léxica', 'lexer'] },
  { termo: 'GLC', def: "Gramática livre de contexto: regras A → β com uma única variável à esquerda, trocada sem olhar o que está ao redor. Gera as linguagens livres de contexto.", sinonimos: ['gramática livre de contexto'] },
  { termo: 'Árvore sintática', def: "Árvore da derivação: variáveis nos nós internos e terminais nas folhas, que lidas da esquerda para a direita dão a cadeia. Tem um nó para cada símbolo usado.", sinonimos: ['árvore de derivação'] },
  { termo: 'Gramática ambígua', def: "Gramática em que alguma cadeia tem duas árvores sintáticas (ou duas derivações mais à esquerda), como a + a × a em EXPR → EXPR + EXPR | EXPR × EXPR | a.", sinonimos: ['ambiguidade'] },
  { termo: 'Dangling else', def: "Ambiguidade de if E1 then if E2 then S1 else S2: o else pode pertencer a qualquer dos dois ifs. Convenção: ele casa com o if mais próximo que ainda não tem else." },
  { termo: 'Parser descendente recursivo', def: "Analisador sintático com uma função por não terminal, que casa terminais com comparar() e chama as funções dos não terminais. Monta a árvore da raiz para as folhas.", sinonimos: ['descendente recursivo', 'análise descendente'] },
  { termo: 'Recursão à esquerda', def: "Regra do tipo A → Aα. Trava o parser descendente, porque a função chama a si mesma sem consumir token. Reescreve-se como A → βA', A' → αA' | ε." },
  { termo: 'Fatoração à esquerda', def: "Reescrita de A → αβ1 | αβ2 como A → αA', A' → β1 | β2, para que o próximo token decida qual regra usar." },
  { termo: 'LL(1)', def: "Gramática em que o parser descendente lê da esquerda, faz derivação mais à esquerda e escolhe a regra olhando 1 token, sem voltar atrás." },
  { termo: 'FIRST', def: "FIRST(α): terminais que podem começar uma cadeia derivada de α; inclui ε se α pode derivar a cadeia vazia." },
  { termo: 'FOLLOW', def: "FOLLOW(A): terminais que podem aparecer logo depois de A em alguma forma sentencial; inclui $ se A pode terminar o programa. Nunca contém ε." },
  { termo: 'Shift-reduce', def: "Análise ascendente com pilha explícita: empilha tokens (shift) e troca um lado direito de regra pelo lado esquerdo (reduce) até chegar à variável inicial. Base dos parsers LR.", sinonimos: ['análise ascendente', 'bottom-up'] },
  { termo: 'AST', def: "Árvore sintática abstrata: versão enxuta da árvore sintática, sem parênteses nem variáveis de passagem. Sua forma já dá a precedência das operações.", sinonimos: ['árvore sintática abstrata'] },
  { termo: 'Notação polonesa reversa', def: "Notação pós-fixa: o operador vem depois dos operandos, como 2 3 + para 2 + 3. Dispensa parênteses e é avaliada com uma pilha.", sinonimos: ['RPN', 'pós-fixa'] },
  { termo: 'Pós-ordem', def: "Percurso em árvore que visita a subárvore esquerda, a direita e só então a raiz. Numa árvore de expressão, produz a notação polonesa reversa.", sinonimos: ['percurso em pós-ordem'] },
  { termo: 'Tabela de símbolos', def: "Estrutura auxiliar do analisador semântico com um registro por identificador: tipo, categoria, se foi inicializado, escopo, número de parâmetros." },
  { termo: 'Método visitante', def: "Método visitarX que trata um tipo de nó da AST e passa cada filho ao visitante adequado. Usado pelo analisador semântico e pelo gerador de código.", sinonimos: ['métodos visitantes'] },
  { termo: 'Atributo sintetizado', def: "Atributo calculado a partir dos filhos: a informação sobe na árvore, como o valor ou o tipo de uma expressão. No parser recursivo, é o valor de retorno." },
  { termo: 'Atributo herdado', def: "Atributo calculado a partir do pai ou dos irmãos: a informação desce ou anda de lado, como o tipo declarado repassado a cada variável. No parser recursivo, é o parâmetro." },
  { termo: 'Transpilador', def: "Compilador que traduz para outra linguagem de alto nível (source-to-source), como Q?JO! para Python ou TypeScript para JavaScript.", sinonimos: ['transcompilador'] },
  { termo: 'Código de três endereços', def: "Representação intermediária com instruções X = Y op Z, de até três operandos. Expressões grandes são quebradas em variáveis temporárias.", sinonimos: ['três endereços'] },
  { termo: 'DSL', def: "Linguagem de domínio específico: feita para um domínio, com a notação dele (SQL, HTML, expressões regulares). Troca generalidade por expressividade. O oposto é a GPL.", sinonimos: ['linguagem de domínio específico'] },
  { termo: 'Redigibilidade', def: "Facilidade de escrever programas na linguagem. Cresce com abstração e expressividade. Não é o mesmo que legibilidade, que é a facilidade de ler." },
  { termo: 'Ortogonalidade', def: "Propriedade de um conjunto pequeno de construções que se combinam de forma previsível, sem exceções. Ajuda a legibilidade; em excesso, gera combinações sem sentido." }
];
