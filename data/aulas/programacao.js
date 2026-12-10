// data/aulas/programacao.js — carregado depois de data/programacao.js
// Aulas em formato de revisão (fichas por tema, sem animação), resumo rápido e glossário.
window.DATA = window.DATA || {};
window.DATA.programacao = window.DATA.programacao || {};
window.DATA.programacao.aulas = [];

// ================================================================
// S1 — Linguagens formais, autômatos e hierarquia de Chomsky
// ================================================================
window.DATA.programacao.aulas.push({
  semana: 1,
  titulo: "Linguagens formais, autômatos e hierarquia de Chomsky",
  resumo: {
    "pontos": [
      "<b>Linguagem</b> é qualquer conjunto de cadeias sobre um alfabeto Σ. ε é a cadeia vazia, e {ε} ≠ ∅.",
      "<b>AFD</b>: um único próximo estado por símbolo. Aceita se leu tudo <b>e</b> parou num estado final.",
      "<b>AFN</b>: vários destinos, nenhum ou transição ε; aceita se algum ramo aceita. Tem o mesmo poder do AFD.",
      "<b>Autômato de pilha</b> = AFN + pilha. Reconhece as livres de contexto, como aⁿbⁿ.",
      "Chomsky: regular ⊂ livre de contexto ⊂ sensível ao contexto ⊂ recursivamente enumerável (máquina de Turing).",
      "<b>Lema do bombeamento</b>: só serve para provar que uma linguagem <b>não</b> é regular."
    ],
    "chave": "Classifique pela memória que a leitura exige: memória fixa é regular, uma comparação aninhada é livre de contexto, comparações cruzadas são sensíveis ao contexto.",
    "pegadinha": "aⁿbᵐ com n e m independentes é regular; aⁿbⁿ não é. E terminar num estado não final já rejeita."
  },
  slides: [
      { titulo: 'Linguagens e autômato finito determinístico (AFD)',
        html: `<div class="grid g2">
  <div class="rows">
  <div class="row"><b>Σ</b><span>alfabeto: conjunto finito de símbolos</span></div>
  <div class="row"><b>Cadeia</b><span>sequência finita de símbolos; ε é a cadeia vazia</span></div>
  <div class="row"><b>Σ*</b><span>todas as cadeias sobre Σ, incluindo ε</span></div>
  <div class="row"><b>Linguagem</b><span>qualquer subconjunto de Σ*</span></div></div>
  <div class="card"><span class="lbl">AFD = (Q, Σ, δ, q0, F)</span><ul>
  <li>δ: Q × Σ → Q: para cada estado e símbolo, <b>um único</b> próximo estado.</li>
  <li><b>Aceita</b> se leu a cadeia inteira <b>e</b> parou num estado final.</li>
  <li>Linguagem <b>regular</b>: reconhecida por algum AFD. Toda linguagem finita é regular.</li></ul></div></div>
  <div class="trap"><h4>Rejeitar sem estado de erro</h4><p>Terminar a leitura num estado não final já rejeita. E {ε} ≠ ∅: a primeira tem uma cadeia, a segunda nenhuma.</p></div>` },
  
      { titulo: 'AFN × AFD',
        html: `<table class="tbl"><tr><th></th><th>AFD</th><th>AFN</th></tr>
  <tr><td>Destinos por símbolo</td><td>exatamente um</td><td>zero, um ou vários</td></tr>
  <tr><td>Transição ε (sem ler)</td><td>não</td><td>sim</td></tr>
  <tr><td>Estado de erro</td><td>necessário</td><td>dispensável: o ramo morre</td></tr>
  <tr><td>Aceita quando</td><td>o único caminho termina em F</td><td><b>algum</b> ramo termina em F</td></tr></table>
  <div class="card"><span class="lbl">AFN → AFD (construção dos subconjuntos)</span>Cada conjunto de estados ativos do AFN vira um estado do AFD. Um AFN com n estados pode virar um AFD com até 2ⁿ.</div>
  <div class="key">AFN e AFD têm o mesmo poder: reconhecem exatamente as linguagens regulares. O AFN só é mais fácil de projetar.</div>` },
  
      { titulo: 'Autômato de pilha e hierarquia de Chomsky',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Autômato de pilha (AP)</span><ul>
  <li>AFN + uma pilha; só o topo é visível.</li>
  <li>Transição "a, b → c": lê a, desempilha b, empilha c.</li>
  <li>aⁿbⁿ: empilha um símbolo por a, desempilha um por b; aceita se a pilha esvazia junto com a entrada.</li>
  <li>Reconhece as linguagens <b>livres de contexto</b> (LLC).</li></ul></div>
  <table class="tbl"><tr><th>Classe</th><th>Máquina</th><th>Exemplo</th></tr>
  <tr><td>Regular</td><td>AFD / AFN</td><td>a⁺b⁺</td></tr>
  <tr><td>Livre de contexto</td><td>autômato de pilha</td><td>aⁿbⁿ, wwᴿ</td></tr>
  <tr><td>Sensível ao contexto</td><td>máquina de Turing com fita limitada</td><td>aⁿbⁿcⁿ, ww</td></tr>
  <tr><td>Recursivamente enumerável</td><td>máquina de Turing</td><td></td></tr></table></div>
  <div class="key">Cada classe contém a anterior. No compilador: léxico = regular, sintático = livre de contexto, semântico = sensível ao contexto.</div>` },
  
      { titulo: 'Classificar uma linguagem e lema do bombeamento',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Qual memória a leitura exige?</span><ol>
  <li>Finita ou memória fixa → <b>regular</b>.</li>
  <li>Uma comparação aninhada (aⁿbⁿ, parênteses) → <b>LLC</b>.</li>
  <li>Comparações cruzadas ou cópia (aⁿbⁿcⁿ, ww) → <b>sensível ao contexto</b>.</li></ol></div>
  <div class="card"><span class="lbl">Lema do bombeamento</span>Se L é regular, toda cadeia longa s = xyz tem um trecho y (|y| ≥ 1, |xy| ≤ p) que pode ser repetido: xyⁱz ∈ L.<br>Só serve para provar que L <b>não</b> é regular.</div></div>
  <div class="card hl"><span class="lbl">aⁿbⁿ não é regular</span>s = aᵖbᵖ. Como |xy| ≤ p, y só tem a. Repetindo y, sobram mais a que b: s sai de L. Contradição.</div>
  <div class="trap"><h4>Subconjunto não herda a classe</h4><p>aⁿbᵐ (n e m independentes) é regular; aⁿbⁿ, que está dentro dela, não é.</p></div>` }
  ]
});

// ================================================================
// S3 — Análise léxica e gramáticas
// ================================================================
window.DATA.programacao.aulas.push({
  semana: 3,
  titulo: "Análise léxica e gramáticas",
  resumo: {
    "pontos": [
      "Compilador: <b>léxico</b> (texto → tokens) → <b>sintático</b> (tokens → árvore) → <b>semântico</b> (verifica significado) → <b>geração</b>.",
      "Léxico trata o código como regular; sintático, como livre de contexto; semântico, como sensível ao contexto.",
      "<b>Lexema</b> é o texto; <b>tipo de token</b> é a classe; <b>token</b> é 〈tipo, valor, linha〉.",
      "Erro léxico: símbolo fora da linguagem. Erro sintático: tokens válidos em ordem errada.",
      "Gramática G = (V, Σ, R, S). Na regular, A → a | aB | ε; na livre de contexto, A → qualquer sequência.",
      "<b>Ambígua</b>: alguma cadeia tem duas árvores. Resolve com um nível de gramática por precedência."
    ],
    "chave": "O léxico confere cada palavra isolada; o sintático confere a ordem dos tokens com uma gramática.",
    "pegadinha": "Lexicamente correto não quer dizer sintaticamente correto, e ambiguidade é da gramática, não da linguagem."
  },
  slides: [
      { titulo: 'Etapas do compilador e tokens',
        html: `<table class="tbl"><tr><th>Etapa</th><th>Entrada → saída</th><th>Vê o código como</th></tr>
  <tr><td>Léxica</td><td>texto → tokens</td><td>regular (palavras)</td></tr>
  <tr><td>Sintática</td><td>tokens → árvore</td><td>livre de contexto (estrutura)</td></tr>
  <tr><td>Semântica</td><td>árvore → árvore verificada</td><td>sensível ao contexto (significado)</td></tr>
  <tr><td>Geração</td><td>árvore → código</td><td></td></tr></table>
  <div class="rows">
  <div class="row"><b>Lexema</b><span>o texto como aparece: 60, x, +</span></div>
  <div class="row"><b>Tipo de token</b><span>a classe do lexema: NUM, ID, OPSOMA</span></div>
  <div class="row"><b>Token</b><span>o que o léxico entrega: 〈tipo, valor, linha〉</span></div></div>
  <div class="key">Frontend (léxico, sintático, semântico) não depende da máquina de destino; backend (otimização, código de máquina) depende.</div>` },
  
      { titulo: 'Erro léxico × erro sintático',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Léxico</span><ul>
  <li>Confere cada palavra isolada e a classifica.</li>
  <li>Descarta espaços e comentários; conta as linhas.</li>
  <li>Olha o próximo caractere para separar = de ==; palavra lida é palavra-chave se está na tabela, senão é ID.</li>
  <li>Erro léxico: símbolo que não pertence à linguagem, como k numa linguagem que não o aceita.</li></ul></div>
  <div class="card"><span class="lbl">Sintático</span><ul>
  <li>Confere a ordem dos tokens com a gramática.</li>
  <li>Erro sintático: <span class="mono">= x ( ;</span> tem só lexemas válidos, mas nenhuma regra aceita essa ordem.</li></ul></div></div>
  <div class="card hl"><span class="lbl">Depende da implementação</span><span class="mono">2x</span> pode virar NUM(2) e ID(x), sem erro léxico; quem reclama é o sintático.</div>
  <div class="trap"><h4>Lexicamente certo não é sintaticamente certo</h4><p>Todo programa sintaticamente correto é lexicamente correto; o contrário não vale.</p></div>` },
  
      { titulo: 'Gramáticas, árvore sintática e ambiguidade',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">G = (V, Σ, R, S)</span><ul>
  <li>V: variáveis; Σ: terminais; R: regras; S: variável inicial.</li>
  <li>Derivação: S → aSb | ε gera aⁿbⁿ: S ⇒ aSb ⇒ aaSbb ⇒ aabb.</li>
  <li><b>Regular</b>: A → a | aB | ε. <b>Livre de contexto</b>: A → qualquer sequência.</li>
  <li>Árvore sintática: variáveis nos nós internos, terminais nas folhas.</li></ul></div>
  <div class="card"><span class="lbl">Ambiguidade</span><ul>
  <li>Gramática <b>ambígua</b>: alguma cadeia tem duas árvores. Ex.: a + a × a com E → E + E | E × E | a.</li>
  <li>Solução: um nível por precedência (EXPR → EXPR + TERM, TERM → TERM × FACTOR). O operador mais fundo é calculado antes.</li>
  <li>Dangling else: o else fica com o if mais próximo.</li></ul></div></div>
  <div class="card"><span class="lbl">Expressão regular × gramática</span>Expressão regular descreve tokens (léxico). Gramática livre de contexto descreve a estrutura (sintático); toda GLC tem um autômato de pilha equivalente.</div>
  <div class="trap"><h4>Ambiguidade é da gramática</h4><p>A mesma linguagem pode ter uma gramática ambígua e outra não ambígua.</p></div>` }
  ]
});

// ================================================================
// S4 — DSL e características de linguagens
// ================================================================
window.DATA.programacao.aulas.push({
  semana: 4,
  titulo: "DSL e características de linguagens",
  resumo: {
    "pontos": [
      "<b>Legibilidade</b>: fácil de ler (simplicidade, ortogonalidade, tipos, sintaxe clara).",
      "<b>Redigibilidade</b>: fácil de escrever (abstração, expressividade).",
      "<b>Confiabilidade</b>: faz o especificado em todas as condições (verificação de tipos, exceções).",
      "<b>Custo</b>: treinar, escrever, compilar, executar e manter; a manutenção costuma ser o maior.",
      "<b>DSL</b> foca num domínio (SQL, HTML); <b>GPL</b> serve a qualquer problema (Python, Java).",
      "DSL <b>interna</b> usa uma linguagem hospedeira; <b>externa</b> tem sintaxe e compilador próprios."
    ],
    "chave": "Cada decisão de projeto melhora um critério e pode piorar outro: responda com o critério e o fator por trás dele.",
    "pegadinha": "DSL não é \"linguagem pequena\" (SQL é grande), e mais recursos gerais contrariam as diretrizes de DSL."
  },
  slides: [
      { titulo: 'Critérios de avaliação de linguagens',
        html: `<table class="tbl"><tr><th>Critério</th><th>Pergunta</th><th>Ajuda</th><th>Atrapalha</th></tr>
  <tr><td><b>Legibilidade</b></td><td>é fácil ler?</td><td>simplicidade, ortogonalidade, tipos adequados (booleano), sintaxe clara (end if)</td><td>muitas formas de fazer o mesmo, símbolos crípticos</td></tr>
  <tr><td><b>Redigibilidade</b></td><td>é fácil escrever?</td><td>abstração (funções, laços), expressividade</td><td>falta de abstração</td></tr>
  <tr><td><b>Confiabilidade</b></td><td>faz o especificado em todas as condições?</td><td>verificação de tipos, tratamento de exceções</td><td>aliasing, conversões implícitas</td></tr>
  <tr><td><b>Custo</b></td><td>quanto custa em toda a vida?</td><td colspan="2">treinar, escrever, compilar, executar, manter (em geral o maior)</td></tr></table>
  <div class="trap"><h4>Redigibilidade ≠ legibilidade</h4><p>Uma linha compacta é fácil de escrever e difícil de ler. E confiabilidade não é velocidade.</p></div>` },
  
      { titulo: 'DSL × GPL e DSL interna × externa',
        html: `<table class="tbl"><tr><th></th><th>DSL (domínio específico)</th><th>GPL (propósito geral)</th></tr>
  <tr><td>Escopo</td><td>um domínio</td><td>qualquer problema</td></tr>
  <tr><td>Usuário</td><td>especialista, muitas vezes não programador</td><td>programador</td></tr>
  <tr><td>Exemplos</td><td>SQL, HTML, expressões regulares</td><td>Python, Java, C</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">Interna</span>Escrita dentro de uma linguagem hospedeira e usa o compilador dela. Barata de fazer.</div>
  <div class="card"><span class="lbl">Externa</span>Sintaxe própria; precisa de léxico, parser, semântico e gerador próprios. Custa mais.</div></div>
  <div class="key">DSL se define pelo foco num domínio, não pelo tamanho: SQL é grande e é DSL.</div>` },
  
      { titulo: 'Projeto de DSL: vantagens, riscos e diretrizes',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Vale a pena quando</span><ul>
  <li>Especialistas do domínio escrevem e leem os programas.</li>
  <li>O compilador pode checar regras do domínio.</li>
  <li>Risco: custo de manter a linguagem, e crescer até virar uma GPL mal feita.</li></ul></div>
  <div class="card"><span class="lbl">Diretrizes (Karsai et al.)</span><ul>
  <li><b>Propósito</b>: para que e para quem.</li>
  <li><b>Conteúdo</b>: só os conceitos necessários.</li>
  <li><b>Sintaxe concreta</b>: a notação que o especialista já usa.</li>
  <li><b>Sintaxe abstrata</b>: alinhada com a concreta.</li>
  <li><b>Realização</b>: gráfica ou textual, interna ou externa.</li></ul></div></div>
  <div class="trap"><h4>Mais recursos não é melhor</h4><p>A diretriz é limitar os elementos ao necessário. E só a DSL externa precisa de parser próprio.</p></div>` }
  ]
});

// ================================================================
// S5 — Análise sintática descendente recursiva
// ================================================================
window.DATA.programacao.aulas.push({
  semana: 5,
  titulo: "Análise sintática descendente recursiva",
  resumo: {
    "pontos": [
      "<b>Parser descendente recursivo</b>: uma função por não terminal; terminal vira comparar(), não terminal vira chamada.",
      "A função escolhe a regra olhando o token atual; a produção ε só retorna sem consumir.",
      "<b>Recursão à esquerda</b> causa laço infinito: A → Aα | β vira A → βA', A' → αA' | ε.",
      "<b>Fatoração</b> tira o prefixo comum: A → αβ1 | αβ2 vira A → αA', A' → β1 | β2.",
      "<b>LL(1)</b>: as alternativas de cada variável não disputam o mesmo token (FIRST e FOLLOW).",
      "<b>Ascendente</b> (LR): shift e reduce, das folhas à raiz; aceita recursão à esquerda."
    ],
    "chave": "O descendente monta a árvore da raiz às folhas e decide a regra pelo próximo token; o ascendente monta das folhas à raiz.",
    "pegadinha": "Esquecer comparar('EOF') faz o parser aceitar tokens sobrando; e LR não lê da direita para a esquerda."
  },
  slides: [
      { titulo: 'Parser descendente recursivo',
        html: `<div class="grid g2">
  <div><ul><li>Uma função por não terminal; a pilha de chamadas faz o papel da pilha do autômato.</li>
  <li>Terminal na regra → <b>comparar</b>(token): se bate, avança; senão, erro sintático.</li>
  <li>Não terminal → chama a função dele.</li>
  <li>Para escolher a regra, olha o token atual antes de consumir.</li>
  <li>analisar() chama a variável inicial e depois comparar('EOF').</li></ul></div>
  <pre><code>def S(self):      # S → aSb | ab
      self.comparar("a")
      if self.tokenCorrente == "a":
          self.S()
      self.comparar("b")</code></pre></div>
  <div class="card"><span class="lbl">Produção ε</span>A função não consome nada: só retorna quando o token atual não começa nenhuma outra regra.</div>
  <div class="trap"><h4>Esquecer comparar('EOF')</h4><p>O parser aceita programas com tokens sobrando no fim.</p></div>` },
  
      { titulo: 'Recursão à esquerda e fatoração',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Recursão à esquerda</span>A → Aα | β vira A → βA', A' → αA' | ε.<br>Ex.: EXPR → EXPR + TERM | TERM vira EXPR → TERM EXPR2, EXPR2 → + TERM EXPR2 | ε.<br>Motivo: expr() chamaria expr() sem consumir nada, para sempre.</div>
  <div class="card"><span class="lbl">Fatoração à esquerda</span>A → αβ1 | αβ2 vira A → αA', A' → β1 | β2.<br>Motivo: duas regras com o mesmo começo; o token atual não decide qual usar.</div></div>
  <div class="key">As duas mudam a gramática e o formato da árvore, mas não a linguagem gerada.</div>` },
  
      { titulo: 'LL(1): FIRST e FOLLOW',
        html: `<div class="rows">
  <div class="row"><b>LL(1)</b><span>lê da esquerda, deriva pela esquerda, decide olhando 1 token</span></div>
  <div class="row"><b>FIRST(α)</b><span>terminais que podem começar α (inclui ε se α pode sumir)</span></div>
  <div class="row"><b>FOLLOW(A)</b><span>terminais que podem vir logo depois de A ($ se A termina o programa)</span></div></div>
  <div class="card"><span class="lbl">É LL(1) se, em A → α | β</span>FIRST(α) e FIRST(β) não se cruzam; e, se β pode sumir, FIRST(α) não cruza FOLLOW(A).</div>
  <div class="card hl"><span class="lbl">Exemplo</span>S → A b | c, A → a A | ε. FIRST(S) = {a, b, c}, FOLLOW(A) = {b}. É LL(1).</div>
  <div class="trap"><h4>Não ambígua não basta</h4><p>Gramática ambígua nunca é LL(1). Com recursão à esquerda também não é, mesmo sem ser ambígua.</p></div>` },
  
      { titulo: 'Descendente × ascendente',
        html: `<table class="tbl"><tr><th></th><th>Descendente (LL)</th><th>Ascendente (LR)</th></tr>
  <tr><td>Monta a árvore</td><td>da raiz às folhas</td><td>das folhas à raiz</td></tr>
  <tr><td>Derivação</td><td>mais à esquerda</td><td>mais à direita, invertida</td></tr>
  <tr><td>Recursão à esquerda</td><td>proibida</td><td>aceita</td></tr>
  <tr><td>Feito</td><td>à mão, uma função por regra</td><td>tabelas geradas por ferramenta</td></tr></table>
  <div class="card"><span class="lbl">Ascendente (shift-reduce)</span><b>Shift</b>: empilha o próximo token. <b>Reduce</b>: troca o lado direito de uma regra, no topo, pelo lado esquerdo. Aceita quando sobra só a variável inicial.</div>
  <div class="trap"><h4>LR não lê da direita</h4><p>Os dois leem da esquerda para a direita; o R é da derivação.</p></div>` }
  ]
});

// ================================================================
// S6 — Árvore sintática abstrata e expressões
// ================================================================
window.DATA.programacao.aulas.push({
  semana: 6,
  titulo: "Árvore sintática abstrata e expressões",
  resumo: {
    "pontos": [
      "A <b>AST</b> guarda só o que tem significado; a árvore sintática guarda todos os símbolos da derivação.",
      "Cada função do parser cria o seu nó e o devolve; a forma da árvore já dá a precedência.",
      "Acumular o nó associa à <b>esquerda</b> (10 − 4 − 3 = 3); recursar antes de montar associa à <b>direita</b> (2 ^ 3 ^ 2 = 512).",
      "Quem é chamado mais fundo na gramática liga mais forte.",
      "<b>Pós-ordem</b> = notação polonesa reversa: (3 + 4) * 5 vira 3 4 + 5 *.",
      "RPN se avalia com pilha: número empilha; operador desempilha dois, calcula e empilha."
    ],
    "chave": "Na AST, o operador mais perto da raiz é calculado por último; a pós-ordem calcula os filhos antes do pai.",
    "pegadinha": "O primeiro a sair da pilha é o operando da direita: 8 2 / dá 4, não 0,25."
  },
  slides: [
      { titulo: 'Árvore sintática × AST',
        html: `<table class="tbl"><tr><th></th><th>Árvore sintática</th><th>AST (árvore sintática abstrata)</th></tr>
  <tr><td>Guarda</td><td>todos os símbolos da derivação</td><td>só o que tem significado</td></tr>
  <tr><td>Parênteses, ponto e vírgula</td><td>sim</td><td>não</td></tr>
  <tr><td>a + a × a</td><td>13 nós</td><td>5 nós</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">Como o parser monta</span>Cada função do parser cria o seu nó e o devolve a quem chamou. Ao terminar, a raiz está pronta.</div>
  <div class="card"><span class="lbl">Nós</span><b>NoInterno</b>(op, filhos com nome). <b>NoFolha</b>(op, valor, linha): a linha serve para as mensagens de erro.</div></div>
  <p class="peq">Regra recursiva lista → atribuicao lista | ε vira lista encadeada: cada nó aponta para o próximo e o ε vira None.</p>
  <div class="key">A forma da AST já dá a precedência: o operador mais fundo é calculado antes.</div>` },
  
      { titulo: 'Associatividade e precedência na AST',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Associatividade</span><ul>
  <li><b>À esquerda</b>: o nó já montado vira o filho esquerdo do próximo. 10 − 4 − 3 = (10 − 4) − 3 = 3.</li>
  <li><b>À direita</b>: chama a recursão antes de montar o nó. 2 ^ 3 ^ 2 = 2 ^ 9 = 512.</li></ul></div>
  <div class="card"><span class="lbl">Precedência</span>Vem do nível da gramática: expr (+ −) → term (* /) → potência (^) → fator (número, ( expr )). Quem é chamado mais fundo liga mais forte.</div></div>
  <div class="trap"><h4>A forma muda o resultado</h4><p>Subtração, divisão e potência não são associativas: 10 − (4 − 3) = 9 estaria errado.</p></div>` },
  
      { titulo: 'Notação polonesa reversa e percursos',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>Pré-ordem</b><span>raiz, esquerda, direita</span></div>
  <div class="row"><b>Em-ordem</b><span>esquerda, raiz, direita (perde os parênteses)</span></div>
  <div class="row"><b>Pós-ordem</b><span>esquerda, direita, raiz = <b>RPN</b></span></div></div>
  <div class="card"><span class="lbl">Avaliar RPN com pilha</span>Número: empilha. Operador: desempilha dois, calcula, empilha.</div></div>
  <div class="card hl"><span class="lbl">(3 + 4) * 5</span>RPN: 3 4 + 5 *<br>Pilha: 3, 4 → 7; 5 → 35.<br><br><span class="lbl">a * (b + c) / d</span>RPN: a b c + * d /</div></div>
  <div class="trap"><h4>Ordem dos operandos</h4><p>O primeiro a sair da pilha é o operando da direita: 8 2 / = 4, não 0,25.</p></div>` }
  ]
});

// ================================================================
// S7 — Análise semântica
// ================================================================
window.DATA.programacao.aulas.push({
  semana: 7,
  titulo: "Análise semântica",
  resumo: {
    "pontos": [
      "O <b>semântico</b> percorre a AST com uma tabela de símbolos e checa o que a gramática não expressa.",
      "Erros semânticos: não declarada, tipos incompatíveis, declaração dupla, não inicializada, break fora de laço, argumentos errados.",
      "Verificação <b>estática</b> é em compilação (C, Java); <b>dinâmica</b>, em execução (Python).",
      "A <b>tabela de símbolos</b> tem um registro por identificador, não por ocorrência.",
      "Atributo <b>sintetizado</b> sobe dos filhos; <b>herdado</b> desce do pai ou vem do irmão.",
      "Verificação de tipos é sintetizada: num + num dá num; num &gt; num dá logico."
    ],
    "chave": "O semântico cuida do que depende de outro ponto do programa, como a declaração de uma variável usada adiante.",
    "pegadinha": "Variável não declarada e break fora de laço parecem sintáticos, mas são semânticos."
  },
  slides: [
      { titulo: 'Análise semântica e seus erros',
        html: `<div class="grid g2">
  <div><ul><li>Percorre a AST com uma <b>tabela de símbolos</b> e confere o que a gramática não consegue: o que depende de outro ponto do programa.</li>
  <li><span class="mono">z = y + 1;</span> sem declarar y passa no léxico e no sintático; só o semântico pega.</li></ul></div>
  <table class="tbl"><tr><th>Verificação</th><th>Erro típico</th></tr>
  <tr><td>Declaração</td><td>usar variável não declarada</td></tr>
  <tr><td>Tipos</td><td>somar número com texto</td></tr>
  <tr><td>Unicidade</td><td>declarar x duas vezes no mesmo escopo</td></tr>
  <tr><td>Inicialização</td><td>ler x antes de atribuir</td></tr>
  <tr><td>Controle de fluxo</td><td>break fora de laço</td></tr>
  <tr><td>Chamada</td><td>número errado de argumentos</td></tr></table></div>
  <div class="trap"><h4>Parece sintático, mas é semântico</h4><p>Variável não declarada e break fora de laço: a gramática aceita os dois.</p></div>` },
  
      { titulo: 'Tabela de símbolos e verificação estática × dinâmica',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Estática × dinâmica</span><ul>
  <li><b>Estática</b>: em compilação (C, Java). Erro antes de rodar.</li>
  <li><b>Dinâmica</b>: em execução (Python). "a" + 1 só falha quando a linha roda.</li></ul></div>
  <div class="card"><span class="lbl">Tabela de símbolos</span><ul>
  <li>Um registro por <b>identificador</b> (não por ocorrência): tipo, se foi inicializado, escopo.</li>
  <li>Um método visitante por tipo de nó consulta e atualiza a tabela.</li></ul></div></div>
  <div class="card hl"><span class="lbl">{ x = 1; y = x; x = true; }</span>Linha 2: x é int. Linha 3: y recebe x, int. Linha 4: x é int e receberia booleano → erro "x não pode ter o seu tipo modificado". Para no primeiro erro.</div>` },
  
      { titulo: 'Atributos e verificação de tipos',
        html: `<table class="tbl"><tr><th></th><th>Sintetizado</th><th>Herdado</th></tr>
  <tr><td>Direção</td><td>sobe dos filhos para o pai</td><td>desce do pai ou vem do irmão</td></tr>
  <tr><td>Exemplo</td><td>valor de 3 * 5 + 4: 15, depois 19</td><td>em int a, b, o tipo desce até cada id</td></tr>
  <tr><td>No parser recursivo</td><td>valor de retorno</td><td>parâmetro da função</td></tr></table>
  <div class="card"><span class="lbl">Tradução dirigida por sintaxe</span>Cada regra da gramática tem uma regra de cálculo: E → E₁ + T tem E.val = E₁.val + T.val.</div>
  <div class="card hl"><span class="lbl">Tipos (a, b num; c logico)</span>(a + 1) &gt; b: num &gt; num → logico. a + c: erro, + exige dois num.</div>
  <div class="key">Tipo é atributo sintetizado: calcula-se em pós-ordem, os filhos antes do pai.</div>` }
  ]
});

// ================================================================
// S8 — Geração de código
// ================================================================
window.DATA.programacao.aulas.push({
  semana: 8,
  titulo: "Geração de código",
  resumo: {
    "pontos": [
      "<b>Compilador</b> gera código de máquina ou intermediário; <b>transpilador</b> gera outra linguagem de alto nível.",
      "O gerador percorre a AST como o semântico, mas escreve código em vez de verificar.",
      "<b>Três endereços</b>: no máximo três operandos por instrução, X = Y op Z.",
      "Percorrendo a expressão em pós-ordem, cada operador gera uma instrução com um temporário novo.",
      "Nº de temporários = nº de operadores binários: x = 2 * 3 + 4 * 5 − 1 usa quatro.",
      "Parênteses não geram instrução: só mudam a forma da AST."
    ],
    "chave": "A precedência já está resolvida na AST; o gerador só percorre a árvore em pós-ordem.",
    "pegadinha": "\"Três endereços\" é até três operandos, não exatamente três, e gerar Assembly não é transpilar."
  },
  slides: [
      { titulo: 'Tradutor, compilador e transpilador',
        html: `<table class="tbl"><tr><th></th><th>Traduz para</th><th>Exemplo</th></tr>
  <tr><td>Tradutor</td><td>termo geral: traduz em etapas</td><td></td></tr>
  <tr><td>Compilador</td><td>Assembly, código de máquina ou intermediário</td><td>C → código de máquina</td></tr>
  <tr><td>Transpilador</td><td>outra linguagem de alto nível</td><td>TypeScript → JavaScript</td></tr></table>
  <div class="card"><span class="lbl">Gerador de código</span>Percorre a AST como o semântico, com um método por tipo de nó, mas em vez de verificar, escreve o código de saída. O projeto da disciplina é um transpilador para Python ou JavaScript.</div>
  <div class="trap"><h4>Transpilador gera alto nível</h4><p>Gerar Assembly ou bytecode é compilação tradicional.</p></div>` },
  
      { titulo: 'Código de três endereços',
        html: `<div class="grid g2">
  <div><p class="big">X = Y op Z</p>
  <ul><li><b>No máximo</b> três operandos por instrução.</li>
  <li>Resultados parciais ficam em temporários.</li>
  <li>Perto do Assembly, mas independente da máquina; facilita otimizar.</li></ul></div>
  <div class="card hl"><span class="lbl">a = b + c * d</span><span class="mono">t1 = c * d<br>t2 = b + t1<br>a = t2</span><br>O * vem antes porque é filho do + na AST.</div></div>
  <div class="trap"><h4>"Três endereços"</h4><p>Quer dizer até três operandos, não exatamente três nem três instruções. O menos unário usa dois: t2 = - t1.</p></div>` },
  
      { titulo: 'Gerando temporários a partir da AST',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Método</span><ul>
  <li>Percorre a expressão em <b>pós-ordem</b>.</li>
  <li>Folha: devolve o valor.</li>
  <li>Operador: gera os filhos, cria um temporário novo e devolve o nome dele.</li>
  <li>Nº de temporários = nº de operadores binários.</li></ul></div>
  <div class="card hl"><span class="lbl">x = 2 * 3 + 4 * 5 − 1</span><span class="mono">T1 = 2 * 3<br>T2 = 4 * 5<br>T3 = T1 + T2<br>T4 = T3 - 1<br>x = T4</span>  → 25</div></div>
  <div class="trap"><h4>Quem resolve a precedência é a AST</h4><p>O gerador só percorre a árvore. Parênteses não geram instrução: (2 * 3) % 4 * 5 = ((2 * 3) % 4) * 5 = 10.</p></div>` }
  ]
});

// ================================================================
// Glossário
// ================================================================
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
