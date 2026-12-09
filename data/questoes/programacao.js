// Questões novas de Programação (formato ENADE). Carregado depois de data/programacao.js
// e substitui a lista de questões da matéria.
window.DATA = window.DATA || {};
window.DATA.programacao.questoes = [];

// ---------- Semana 1: linguagens formais e autômatos ----------
window.DATA.programacao.questoes.push(
  { id: 'prog-e01', semana: 1, topico: 'Alfabeto, cadeia e linguagem', dificuldade: 'fácil', formato: 'afirmativas',
    enunciado: `<p>Um dispositivo de apoio a rotinas tem três botões, que enviam ao módulo de controle os símbolos <code>a</code>, <code>b</code> e <code>c</code>. Cada sequência de botões pressionados é tratada como uma cadeia sobre o alfabeto Σ = {a, b, c}. Para planejar os testes do firmware, a equipe anotou as afirmações a seguir.</p>
<p>I. O conjunto de todas as cadeias de comprimento no máximo 2, incluindo a cadeia vazia ε, tem 12 elementos.</p>
<p>II. Existem 27 cadeias de comprimento exatamente 3 sobre Σ.</p>
<p>III. A linguagem {ε} é igual à linguagem vazia ∅, pois nenhuma das duas contém símbolos de Σ.</p>
<p>IV. Σ* é um conjunto infinito, embora Σ seja finito e toda cadeia de Σ* tenha comprimento finito.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['I e II, apenas.', 'II e IV, apenas.', 'I e III, apenas.', 'I, II e IV, apenas.', 'II, III e IV, apenas.'],
    correta: 1,
    comentarios: [
      'Errada. II está certa, mas I não: com ε são 1 + 3 + 9 = 13 cadeias. O valor 12 só vale para Σ⁺ (sem a cadeia vazia). Além disso, IV, que está certa, ficou de fora.',
      'Correta. II: |Σ³| = |Σ|³ = 3³ = 27. IV: Σ* reúne cadeias de todos os comprimentos (0, 1, 2, …), então é infinito, mesmo com cada cadeia finita. I erra a conta (são 13) e III confunde {ε} com ∅.',
      'Errada. I e III estão erradas. A conta de I esquece ε (são 13 cadeias), e {ε} tem um elemento, a cadeia vazia, enquanto ∅ não tem nenhum.',
      'Errada. Inclui I. Σ⁰ = {ε}, Σ¹ tem 3 cadeias e Σ² tem 9; somando, 13. Quem chega a 12 esqueceu a cadeia vazia.',
      'Errada. Inclui III. {ε} ≠ ∅: a primeira linguagem contém uma cadeia (a de comprimento zero); a segunda não contém cadeia nenhuma.'
    ],
    comentario: '|Σᵏ| = |Σ|ᵏ. Σ* = Σ⁰ ∪ Σ¹ ∪ Σ² ∪ … inclui ε; Σ⁺ = Σ* − {ε}. E {ε} tem um elemento, ∅ tem zero.' },

  { id: 'prog-e02', semana: 1, topico: 'Autômatos finitos', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>Um sensor envia leituras como números binários, do bit mais significativo para o menos significativo. O firmware filtra as leituras com o simulador de AFD abaixo, em Python.</p>
<pre><code>def afd(delta, q0, F, cadeia):
    estado = q0
    for c in cadeia:
        estado = delta[estado][c]
    return estado in F

delta = {'r0': {'0': 'r0', '1': 'r1'},
         'r1': {'0': 'r2', '1': 'r0'},
         'r2': {'0': 'r1', '1': 'r2'}}

for w in ['110', '1010', '1111', '']:
    print(afd(delta, 'r0', {'r0'}, w))</code></pre>
<p>Qual é a saída do programa, na ordem?</p>`,
    alternativas: [
      '<code>True</code>, <code>False</code>, <code>True</code>, <code>False</code>',
      '<code>True</code>, <code>True</code>, <code>True</code>, <code>False</code>',
      '<code>False</code>, <code>False</code>, <code>True</code>, <code>True</code>',
      '<code>True</code>, <code>False</code>, <code>True</code>, <code>True</code>',
      '<code>True</code>, <code>False</code>, <code>False</code>, <code>True</code>'
    ],
    correta: 3,
    comentarios: [
      'Errada. As três primeiras estão certas, mas a cadeia vazia é aceita: o laço não executa, o estado continua r0, e r0 ∈ F. ε é aceita sempre que o estado inicial é final.',
      'Errada. 1010 termina em r1: r0 –1→ r1 –0→ r2 –1→ r2 –0→ r1. Como r1 ∉ F, a saída é False. Além disso, a cadeia vazia é aceita.',
      'Errada. 110 é aceita: r0 –1→ r1 –1→ r0 –0→ r0, e r0 ∈ F.',
      'Correta. 110: r0→r1→r0→r0 (aceita). 1010: r0→r1→r2→r2→r1 (rejeita). 1111: r0→r1→r0→r1→r0 (aceita). ε: o laço não roda, o estado fica em r0 ∈ F (aceita). O estado guarda o resto da divisão por 3 do número lido até ali: o AFD aceita os múltiplos de 3 (6, 15 e 0 sim; 10 não).',
      'Errada. 1111 é aceita: r0 –1→ r1 –1→ r0 –1→ r1 –1→ r0. É o número 15, múltiplo de 3.'
    ],
    comentario: 'Para rastrear um AFD, aplique δ símbolo a símbolo e olhe só o estado em que a leitura termina. Aqui, δ(r, b) leva ao estado (2r + b) mod 3. Ler um bit dobra o valor e soma o bit, então o estado é o resto do número por 3.' },

  { id: 'prog-e03', semana: 1, topico: 'Autômatos finitos', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>Um controlador industrial recebe, por um canal serial, sequências de bits que representam eventos (1 = peça detectada, 0 = esteira parada). Uma sequência só deve disparar a embalagem se o número de peças detectadas for múltiplo de 3 (zero inclusive) e se a esteira estiver parada no último evento. A equipe vai implementar o teste com um AFD completo (com transição definida para todo par estado/símbolo) sobre Σ = {0, 1} que reconheça</p>
<p class="mono">L = { w ∈ {0,1}* | o número de 1s em w é múltiplo de 3 e w termina em 0 }</p>
<p>Para economizar memória no microcontrolador, o AFD deve ter o menor número possível de estados. Esse número é</p>`,
    alternativas: ['2.', '3.', '4.', '5.', '6.'],
    correta: 2,
    comentarios: [
      'Errada. Dois estados só distinguem "aceita / não aceita agora". Não bastam para lembrar quantos 1s já foram lidos (resto 0, 1 ou 2).',
      'Errada. Três estados guardam o resto por 3, mas não distinguem, com resto 0, se o último símbolo foi 0 (aceita) ou 1 (rejeita). As cadeias 0 e 111 têm o mesmo resto e só a primeira está em L.',
      'Correta. Estados necessários: resto 0 e terminou em 0 (o único final); resto 0 e não terminou em 0 (inclui ε, que é o inicial); resto 1; resto 2. Com resto 1 ou 2 não importa o último símbolo: a cadeia já está fora de L e o próximo símbolo sobrescreve essa informação. Os quatro são distinguíveis (ex.: de resto 0 não final, ler 0 aceita; de resto 1, ler 0 não aceita).',
      'Errada. Não há um quinto estado distinguível. Não é preciso estado de erro: nenhuma cadeia fica definitivamente fora de L, porque sempre dá para completar o número de 1s e terminar com 0.',
      'Errada. Seis é o produto "3 restos × 2 valores do último símbolo", um AFD correto mas não mínimo. Para os restos 1 e 2, as versões "terminou em 0" e "terminou em 1" se comportam igual para qualquer continuação e podem ser fundidas.'
    ],
    comentario: 'Duas cadeias podem cair no mesmo estado quando nenhuma continuação as separa (uma aceita e a outra não). Monte o produto das informações necessárias e depois funda os estados que se comportam igual: aqui, 6 viram 4.' },

  { id: 'prog-e04', semana: 1, topico: 'AFN e equivalência com AFD', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Um engenheiro precisa reconhecer cadeias sobre Σ = {a, b} cujo penúltimo símbolo é <code>a</code>. Ele desenhou o AFN abaixo, com estado inicial q0 e F = {q2}.</p>
<div class="tabela-rolavel"><table><tr><th>δ</th><th>a</th><th>b</th></tr>
<tr><td>→ q0</td><td>{q0, q1}</td><td>{q0}</td></tr>
<tr><td>q1</td><td>{q2}</td><td>{q2}</td></tr>
<tr><td>* q2</td><td>∅</td><td>∅</td></tr></table></div>
<p>Sobre esse autômato, avalie as afirmações.</p>
<p>I. Depois de ler <code>ab</code>, o conjunto de estados ativos é {q0, q2}.</p>
<p>II. A cadeia <code>aba</code> é aceita, porque, durante a leitura, um dos ramos passa por q2.</p>
<p>III. Um AFD equivalente obtido pela construção dos subconjuntos tem no máximo 2³ = 8 estados.</p>
<p>IV. Como q0 tem duas transições possíveis com <code>a</code>, o autômato reconhece uma linguagem que não é regular.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['I e III, apenas.', 'I e II, apenas.', 'II e IV, apenas.', 'I, II e III, apenas.', 'I, III e IV, apenas.'],
    correta: 0,
    comentarios: [
      'Correta. I: {q0} –a→ {q0, q1} –b→ {q0} ∪ {q2} = {q0, q2}. III: cada estado do AFD é um subconjunto de Q = {q0, q1, q2}, e há 2³ = 8 subconjuntos (aqui só 4 são alcançáveis). II e IV estão erradas.',
      'Errada. II está errada: a aceitação olha os estados ativos ao fim da leitura. Depois de aba, os ativos são {q0, q1} (q2 não tem saída com a, e esse ramo morre). Passar por q2 no meio não conta.',
      'Errada. II e IV estão erradas. Além disso, I e III, que estão certas, ficaram de fora.',
      'Errada. Inclui II. Depois de ler aba, o conjunto ativo é {q0, q1}, sem q2: a cadeia é rejeitada (o penúltimo símbolo de aba é b).',
      'Errada. Inclui IV. Todo AFN reconhece uma linguagem regular, pois existe um AFD equivalente. Não determinismo muda a facilidade de projeto, não o poder.'
    ],
    comentario: 'Simule um AFN acompanhando o conjunto de estados ativos. A cadeia é aceita se, ao terminar a leitura, algum estado ativo é final. A construção dos subconjuntos dá um AFD com até 2^|Q| estados.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-e05', semana: 1, topico: 'AFN e equivalência com AFD', dificuldade: 'fácil', formato: 'assercao-razao',
    enunciado: `<p>Uma equipe precisa reconhecer comandos de um protocolo e desenhou primeiro um autômato finito não determinístico (AFN), que ficou menor e mais fácil de entender. Na revisão, discutiu-se se seria possível colocar no firmware um autômato determinístico (AFD), mais simples de executar.</p>
<p>Avalie as asserções a seguir e a relação proposta entre elas.</p>
<p>I. A equipe pode substituir o AFN por um AFD que reconhece exatamente a mesma linguagem.</p>
<p>PORQUE</p>
<p>II. Em um AFN, a cadeia é aceita quando pelo menos um dos ramos da computação termina a leitura em um estado final.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 1,
    comentarios: [
      'Errada. As duas são verdadeiras, mas II só descreve o critério de aceitação do AFN. O que garante I é a construção dos subconjuntos: cada estado do AFD representa um conjunto de estados do AFN.',
      'Correta. I é verdadeira: AFN e AFD têm o mesmo poder (ambos reconhecem as linguagens regulares), e a construção dos subconjuntos produz o AFD equivalente. II também é verdadeira (aceitação existencial), mas não explica por que a conversão existe.',
      'Errada. II é verdadeira: basta um ramo terminar em estado final. Não é "todos os ramos" nem "a maioria".',
      'Errada. I é verdadeira. Para todo AFN existe um AFD equivalente, possivelmente com mais estados (até 2^|Q|).',
      'Errada. As duas asserções são verdadeiras.'
    ],
    comentario: 'Equivalência AFN = AFD é de poder, não de tamanho: o AFD pode precisar de até 2^|Q| estados. A justificativa é a construção dos subconjuntos, não a regra de aceitação.' },

  { id: 'prog-e06', semana: 1, topico: 'Autômato de pilha', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>Um sistema de inventário registra cada movimento como um símbolo: <code>a</code> = caixa grande recebida, <code>b</code> = caixa pequena recebida, <code>c</code> = vaga ocupada na prateleira. O autômato de pilha (AP) abaixo, com F = {q4}, reconhece L₁ = {aⁱbʲcᵏ | i, j, k ≥ 0 e k = i + j}. A notação "x, y → z" significa: lê x da fita, desempilha y, empilha z (ε = nada).</p>
<div class="tabela-rolavel"><table><tr><th>De</th><th>Para</th><th>Transição</th></tr>
<tr><td>q0</td><td>q1</td><td>ε, ε → $</td></tr>
<tr><td>q1</td><td>q1</td><td>a, ε → X</td></tr>
<tr><td>q1</td><td>q2</td><td>ε, ε → ε</td></tr>
<tr><td>q2</td><td>q2</td><td>b, ε → X</td></tr>
<tr><td>q2</td><td>q3</td><td>ε, ε → ε</td></tr>
<tr><td>q3</td><td>q3</td><td>c, X → ε</td></tr>
<tr><td>q3</td><td>q4</td><td>ε, $ → ε</td></tr></table></div>
<p>Como uma caixa grande passou a ocupar duas vagas, a linguagem desejada agora é L₂ = {aⁱbʲcᵏ | i, j, k ≥ 0 e k = 2i + j}. Qual modificação faz o AP reconhecer L₂?</p>`,
    alternativas: [
      'Trocar, em q3, a transição c, X → ε por c, X → X, para que cada c apenas confira a marca do topo sem retirá-la da pilha.',
      'Fazer cada <code>b</code> empilhar dois X: em q2, ler b com b, ε → X indo para um estado auxiliar s, que volta a q2 com ε, ε → X.',
      'Fazer cada <code>c</code> desempilhar dois X: em q3, ler c com c, X → ε indo para um estado auxiliar s, que volta a q3 com ε, X → ε.',
      'Trocar a transição ε, $ → ε, de q3 para q4, por c, $ → ε, para que um c extra seja lido quando o marcador volta ao topo.',
      'Fazer cada <code>a</code> empilhar dois X: em q1, ler a com a, ε → X indo para um estado auxiliar r, que volta a q1 com ε, ε → X.'
    ],
    correta: 4,
    comentarios: [
      'Errada. Com c, X → X a pilha nunca diminui: o $ não volta ao topo enquanto houver X, e o AP só aceitaria a cadeia vazia.',
      'Errada. Dobrar os X de cada b reconhece k = i + 2j: é a caixa pequena que passaria a ocupar duas vagas.',
      'Errada. Se cada c desempilha dois X, o AP reconhece 2k = i + j, ou seja, metade das vagas. É o efeito inverso do desejado.',
      'Errada. Exigir um c a mais para tirar o $ reconhece k = i + j + 1. Não muda o peso de cada a.',
      'Correta. Com dois X por a e um X por b, a pilha guarda 2i + j marcas acima do $. Cada c remove uma, e o $ só volta ao topo quando k = 2i + j. A transição extra ε, ε → X não lê a fita: é o "empilhar o segundo X" sem consumir símbolo.'
    ],
    comentario: 'Num AP de contagem, o que entra na pilha por símbolo define o peso de cada símbolo. A pilha é o contador; o $ marca o fundo e indica quando a contagem zerou.' },

  { id: 'prog-e07', semana: 1, topico: 'Hierarquia de Chomsky', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Ao especificar as camadas de um compilador, uma equipe precisa saber, para cada padrão de entrada, qual é a classe mais restrita da hierarquia de Chomsky que o descreve: isso decide se basta um autômato finito, se é preciso uma pilha ou se nem uma pilha resolve. Avalie as afirmações.</p>
<p>I. L₁ = {w ∈ {a,b}* | w tem número par de <code>a</code> e termina em <code>b</code>} é regular.</p>
<p>II. L₂ = {aⁿbᵐcⁿ⁺ᵐ | n, m ≥ 0} é livre de contexto e não é regular.</p>
<p>III. L₃ = {ww | w ∈ {a,b}*} é livre de contexto, pois um autômato de pilha pode empilhar a primeira metade e conferir a segunda com ela.</p>
<p>IV. L₄ = {aⁿbⁿcⁿ | n ≥ 1} não é livre de contexto.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['I e II, apenas.', 'II e III, apenas.', 'I, III e IV, apenas.', 'I, II e IV, apenas.', 'I, II, III e IV.'],
    correta: 3,
    comentarios: [
      'Errada. I e II estão certas, mas IV também está: depois de casar a com b, a pilha está vazia e não sobra informação para conferir os c.',
      'Errada. III está errada: a pilha devolve os símbolos em ordem inversa, o que serve para wwᴿ, não para ww.',
      'Errada. Inclui III e deixa de fora II, que está certa (um X por a e por b, um X retirado por c).',
      'Correta. I: basta um AFD que guarde a paridade dos a e se o último símbolo lido foi b (memória fixa). II: empilha um X por a e por b e desempilha um por c; uma pilha basta, e a contagem ilimitada impede ser regular. IV: casar a com b consome a contagem, e não sobra nada para os c (é sensível ao contexto).',
      'Errada. III está errada. ww exige comparar a segunda metade na mesma ordem da primeira, e a pilha entrega o reverso. ww não é livre de contexto.'
    ],
    comentario: 'Roteiro: memória fixa basta → regular. Uma comparação aninhada (último que entra casa com o primeiro que sai) → livre de contexto. Duas comparações cruzadas ou cópia na mesma ordem (aⁿbⁿcⁿ, ww) → sensível ao contexto.' },

  { id: 'prog-e08', semana: 1, topico: 'Lema do bombeamento', dificuldade: 'difícil', formato: 'assercao-razao',
    enunciado: `<p>Um sistema de telemetria só aceita rajadas com um número primo de pulsos, ou seja, a linguagem L = {aᵖ | p é primo}. Um estagiário propõe validar as rajadas com um AFD. A revisora responde que isso é impossível e anota:</p>
<p>I. L = {aᵖ | p é primo} não é regular.</p>
<p>PORQUE</p>
<p>II. Se uma linguagem satisfaz as condições do lema do bombeamento para linguagens regulares, então ela é regular.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 2,
    comentarios: [
      'Errada. II é falsa, então não pode justificar I. O lema dá uma condição necessária para ser regular, não suficiente.',
      'Errada. II é falsa. Existem linguagens não regulares que satisfazem as condições do lema; satisfazê-lo não prova nada.',
      'Correta. I é verdadeira: suponha L regular com comprimento de bombeamento p; tome s = aⁿ com n primo e n ≥ p + 2, e y = aᵏ (1 ≤ k ≤ p). Bombeando com i = n − k, o comprimento fica (n − k) + (n − k)k = (n − k)(k + 1), produto de dois fatores maiores que 1, logo não primo: contradição. II é falsa: o lema diz "se é regular, então bombeia". A recíproca não vale.',
      'Errada. I é verdadeira: os comprimentos primos não seguem um padrão periódico, e o lema do bombeamento leva a uma contradição.',
      'Errada. I é verdadeira; só II é falsa.'
    ],
    comentario: 'O lema do bombeamento serve para provar que uma linguagem NÃO é regular (por contradição). Ele é uma implicação "regular ⇒ bombeável"; a recíproca é falsa.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-e09', semana: 1, topico: 'Autômato de pilha', dificuldade: 'média', formato: 'assercao-razao',
    enunciado: `<p>Um formato de pacote de rede é válido quando a carga útil é seguida do seu espelho, sem nenhum marcador no meio: a linguagem é {wwᴿ | w ∈ {a,b}*} (por exemplo, <code>abba</code> e <code>baab</code>). A equipe quer um reconhecedor que nunca precise "voltar atrás" e cogita um autômato de pilha determinístico. Sobre essa ideia, considere:</p>
<p>I. Para toda linguagem livre de contexto existe um autômato de pilha determinístico que a reconhece.</p>
<p>PORQUE</p>
<p>II. Para reconhecer {wwᴿ}, um autômato de pilha precisa "adivinhar" em que ponto termina a primeira metade, já que nada na cadeia marca o meio.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 3,
    comentarios: [
      'Errada. I é falsa. Os autômatos de pilha determinísticos reconhecem só uma parte das linguagens livres de contexto.',
      'Errada. I é falsa, então não há relação de justificativa a avaliar.',
      'Errada. A situação é a inversa: I é falsa e II é verdadeira.',
      'Correta. I é falsa: a definição padrão de AP é não determinística justamente porque a versão determinística não reconhece todas as LLCs. II é verdadeira: o AP empilha a primeira metade e, num ponto escolhido de forma não determinística (ε, ε → ε), passa a comparar cada símbolo lido com o topo. É o exemplo clássico de LLC que exige não determinismo.',
      'Errada. II é verdadeira. Sem marcador central, só o "chute" do meio permite comparar as metades.'
    ],
    comentario: 'Para autômatos finitos, determinismo não muda o poder (AFN = AFD). Para autômatos de pilha, muda: AP determinístico < AP não determinístico. wwᴿ é LLC, mas precisa do não determinismo.' },

// ---------- Semana 3: análise léxica e gramáticas ----------
  { id: 'prog-e10', semana: 3, topico: 'Análise léxica', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma DSL descreve rotinas de autocuidado. O analisador léxico da linguagem é o código Python abaixo; cada token é uma tupla (tipo, valor, linha).</p>
<pre><code>PALAVRAS = {'rotina': 'ROTINA', 'passo': 'PASSO', 'espera': 'ESPERA'}
SIMBOLOS = {'{': 'ABRECHAVE', '}': 'FECHACHAVE', ';': 'PONTOVIRGULA'}

def lexer(codigo):
    tokens, i, linha = [], 0, 1
    while i &lt; len(codigo):
        c = codigo[i]
        if c == '\\n':
            linha += 1; i += 1
        elif c in ' \\t':
            i += 1
        elif c.isalpha():
            ini = i
            while i &lt; len(codigo) and codigo[i].isalpha():
                i += 1
            lexema = codigo[ini:i]
            tokens.append((PALAVRAS.get(lexema, 'ID'), lexema, linha))
        elif c.isdigit():
            ini = i
            while i &lt; len(codigo) and codigo[i].isdigit():
                i += 1
            tokens.append(('NUM', codigo[ini:i], linha))
        elif c in SIMBOLOS:
            tokens.append((SIMBOLOS[c], c, linha)); i += 1
        else:
            raise Exception(f"Erro léxico: '{c}' na linha {linha}")
    tokens.append(('EOF', '', linha))
    return tokens</code></pre>
<p>Uma terapeuta digitou o programa abaixo, escrevendo o tempo como <code>30s</code>:</p>
<pre><code>rotina banho {
    passo toalha espera 30s;
}</code></pre>
<p>O que acontece na análise léxica desse programa?</p>`,
    alternativas: [
      'Lança "Erro léxico: \'s\' na linha 2", pois o lexema 30s começa como número e não termina como número.',
      'Gera (NUM, \'30\', 2) e (ID, \'s\', 2), sem erro léxico; a ordem NUM ID fica para a análise sintática.',
      'Gera um único token (ID, \'30s\', 2), pois o lexema mistura dígitos e letras e por isso não pode ser número.',
      'Gera um único token (NUM, \'30s\', 2), pois o tipo do lexema é decidido pelo primeiro caractere lido.',
      'Gera (NUM, \'30\', 2) e descarta o s, como faz com espaços, já que s sozinho não é palavra reservada.'
    ],
    correta: 1,
    comentarios: [
      'Errada. s é letra, e letras são aceitas (viram ID ou palavra reservada). O lexer só lança erro para caracteres que não se encaixam em nenhum caso, como # ou @.',
      'Correta. Ao ver 3, o lexer lê dígitos enquanto houver (30) e para no s. Na volta do laço, s é letra: vira um lexema de uma letra só, que não é palavra reservada, então é ID. O léxico não sabe se "NUM ID" faz sentido; quem decide isso é a gramática.',
      'Errada. O lexema começa com dígito, então entra no ramo de números, que para no primeiro caractere que não é dígito. Nenhum ramo junta dígitos e letras.',
      'Errada. O ramo de números usa isdigit() no laço: o s encerra o número 30.',
      'Errada. O lexer só descarta espaços, tabulações e quebras de linha. O s vira o token (ID, \'s\', 2).'
    ],
    comentario: 'O analisador léxico reconhece lexemas por padrões locais (letras, dígitos, símbolos) e não julga a ordem entre eles. 30s vira NUM seguido de ID; dar erro léxico nesse caso seria uma decisão de projeto diferente, que este código não implementa.' },

  { id: 'prog-e11', semana: 3, topico: 'Análise léxica', dificuldade: 'fácil', formato: 'assercao-razao',
    enunciado: `<p>Numa linguagem sensível a maiúsculas e minúsculas, <code>while</code> é palavra reservada, e identificadores são sequências de letras. Um programador digitou, por engano:</p>
<pre><code>whille (x &gt; 1) { x = x - 1; }</code></pre>
<p>Considere as asserções sobre a fase de análise léxica desse trecho.</p>
<p>I. O analisador léxico acusa erro em <code>whille</code>, porque essa palavra não é uma palavra reservada da linguagem.</p>
<p>PORQUE</p>
<p>II. O analisador léxico verifica se cada identificador foi declarado antes de ser usado.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 4,
    comentarios: [
      'Errada. As duas asserções são falsas.',
      'Errada. As duas asserções são falsas.',
      'Errada. I é falsa: whille é uma sequência de letras válida e vira um token ID.',
      'Errada. II é falsa: declaração prévia é verificação semântica, que precisa da tabela de símbolos.',
      'Correta. I é falsa: o léxico não "corrige" palavras; whille casa com o padrão de identificador e vira ID. O erro aparece depois, quando o sintático encontra ID seguido de ( onde esperava outra coisa. II é falsa: saber se um nome foi declarado depende de outro ponto do programa, e isso é tarefa da análise semântica.'
    ],
    comentario: 'Erro léxico de verdade é caractere ou lexema que não casa com nenhum padrão (ex.: # numa linguagem que não o usa). Palavra reservada digitada errado vira identificador; declaração prévia é assunto do semântico.' },

  { id: 'prog-e12', semana: 3, topico: 'Análise léxica', dificuldade: 'difícil', formato: 'codigo',
    enunciado: `<p>O analisador léxico abaixo trata <code>if</code> como palavra reservada e usa um caractere de lookahead para distinguir <code>=</code> de <code>==</code> e <code>&gt;</code> de <code>&gt;=</code>.</p>
<pre><code>def lexer(cod):
    toks, i, linha = [], 0, 1
    while i &lt; len(cod):
        c = cod[i]
        if c == '\\n':
            linha += 1; i += 1
        elif c == ' ':
            i += 1
        elif c.isalpha():
            ini = i
            while i &lt; len(cod) and cod[i].isalnum():   # letras ou dígitos
                i += 1
            lex = cod[ini:i]
            toks.append(('IF' if lex == 'if' else 'ID', lex, linha))
        elif c.isdigit():
            ini = i
            while i &lt; len(cod) and cod[i].isdigit():
                i += 1
            toks.append(('NUM', cod[ini:i], linha))
        elif c in '&lt;&gt;=':
            if i + 1 &lt; len(cod) and cod[i + 1] == '=':
                toks.append(('OPREL', c + '=', linha)); i += 2
            elif c == '=':
                toks.append(('ATRIB', c, linha)); i += 1
            else:
                toks.append(('OPREL', c, linha)); i += 1
        else:
            raise Exception(f"Erro léxico: '{c}' na linha {linha}")
    return toks

print(lexer("if if2&gt;=10\\nx==y=3"))</code></pre>
<p>Qual é a sequência de tipos dos tokens gerados?</p>`,
    alternativas: [
      'IF, ID, OPREL, NUM, ID, OPREL, ID, ATRIB, NUM (9 tokens).',
      'IF, IF, NUM, OPREL, NUM, ID, OPREL, ID, ATRIB, NUM (10 tokens).',
      'IF, ID, OPREL, NUM, ID, ATRIB, ATRIB, ID, ATRIB, NUM (10 tokens).',
      'IF, ID, OPREL, ATRIB, NUM, ID, ATRIB, ATRIB, ID, ATRIB, NUM (11 tokens).',
      'Nenhuma: o lexer lança erro léxico em <code>if2</code>, pois o lexema começa com uma palavra reservada.'
    ],
    correta: 0,
    comentarios: [
      'Correta. if → IF. if2: começa com letra e o laço usa isalnum(), então o lexema é if2 inteiro, que não é "if" → ID. &gt;= → OPREL (o lookahead vê o =). 10 → NUM. Na linha 2: x → ID, == → OPREL, y → ID, = seguido de 3 (não de =) → ATRIB, 3 → NUM.',
      'Errada. Separa if2 em if + 2. O laço de identificadores continua enquanto houver letra ou dígito (isalnum), então o lexema é if2, e a consulta é feita no lexema inteiro.',
      'Errada. Trata == como duas atribuições. Ao ver o primeiro =, o lookahead encontra outro = e gera um único OPREL com valor ==, avançando duas posições.',
      'Errada. Ignora o lookahead nos dois operadores: &gt;= vira um único OPREL, e == também.',
      'Errada. Não há regra que proíba identificador começando com as letras de uma palavra reservada. if2 é um identificador válido.'
    ],
    comentario: 'O lexer pega o lexema mais longo possível (if2, &gt;=, ==) e só depois decide o tipo. Palavra reservada é consultada sobre o lexema inteiro.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-e13', semana: 3, topico: 'Gramáticas', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Num protocolo de mensagens, cada <code>a</code> abre uma requisição e cada <code>b</code> confirma uma requisição aberta; pode haver requisições sem confirmação, mas nunca confirmação sobrando. A equipe escreveu a gramática G, com variável inicial S:</p>
<pre><code>S → a S b | A
A → a A | ε</code></pre>
<p>Avalie as afirmações sobre G.</p>
<p>I. G gera a cadeia <code>abb</code>.</p>
<p>II. G gera a cadeia <code>aaab</code>.</p>
<p>III. A linguagem gerada por G é {aⁱbʲ | i ≥ j ≥ 0}.</p>
<p>IV. A linguagem gerada por G é regular, pois cada regra de G tem no máximo uma variável no lado direito.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['II, apenas.', 'I e IV, apenas.', 'I, II e III, apenas.', 'III e IV, apenas.', 'II e III, apenas.'],
    correta: 4,
    comentarios: [
      'Errada. III também está certa: S → aSb coloca um a e um b por vez, e A acrescenta a extras. Resultado: pelo menos tantos a quanto b.',
      'Errada. I e IV estão erradas. Para gerar abb seria preciso mais b do que a, e nenhuma regra acrescenta b sozinho.',
      'Errada. Inclui I. Cada b é gerado junto com um a (S → aSb), então nunca há mais b do que a.',
      'Errada. IV está errada. Ter uma única variável por regra não basta: em S → aSb a variável fica no meio, e a linguagem exige comparar contagens.',
      'Correta. II: S ⇒ aSb ⇒ aAb ⇒ aaAb ⇒ aaaAb ⇒ aaab. III: S → aSb usado j vezes produz aʲ…bʲ, e A preenche o meio com a extras, gerando aⁱbʲ com i ≥ j. I é falsa (mais b do que a) e IV também: {aⁱbʲ | i ≥ j} exige contar sem limite, então não é regular.'
    ],
    comentario: 'Leia uma gramática perguntando o que cada regra acrescenta à cadeia. Regras que colocam símbolos dos dois lados da variável (S → aSb) criam dependência entre contagens, sinal de linguagem livre de contexto e não regular.' },

  { id: 'prog-e14', semana: 3, topico: 'Ambiguidade e precedência', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Uma calculadora embarcada precisa interpretar expressões como <code>n + n * n</code>. Foram propostas duas gramáticas (n representa um número):</p>
<pre><code>G1:  E → E + E | E * E | ( E ) | n

G2:  E → E + T | T
     T → T * F | F
     F → ( E ) | n</code></pre>
<p>Avalie as afirmações.</p>
<p>I. G1 é ambígua, pois a cadeia <code>n + n * n</code> tem duas árvores sintáticas diferentes.</p>
<p>II. G1 e G2 geram a mesma linguagem; portanto, G2 também é ambígua.</p>
<p>III. Em G2, na árvore de <code>n + n * n</code>, o operador + fica mais perto da raiz e, por isso, é calculado por último.</p>
<p>IV. Em G2, a regra F → ( E ) permite gerar <code>(n + n) * n</code> com o + abaixo do * na árvore, forçando a soma a ser calculada primeiro.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['I e II, apenas.', 'III e IV, apenas.', 'I, III e IV, apenas.', 'II, III e IV, apenas.', 'I, II, III e IV.'],
    correta: 2,
    comentarios: [
      'Errada. II está errada, e III e IV, que estão certas, ficaram de fora.',
      'Errada. I também está certa: em G1, n + n * n pode ter + na raiz, n + (n * n), ou * na raiz, (n + n) * n.',
      'Correta. I: duas árvores para a mesma cadeia caracterizam ambiguidade. III: em G2 o + só aparece no nível E e o * no nível T, mais fundo; o que está mais perto da raiz é calculado por último. IV: F → ( E ) volta ao topo da gramática e põe uma soma inteira como operando do *. II erra porque ambiguidade é propriedade da gramática, não da linguagem.',
      'Errada. Inclui II. Duas gramáticas podem gerar a mesma linguagem e só uma delas ser ambígua; G2 dá uma única árvore para cada cadeia.',
      'Errada. II está errada: ambiguidade é propriedade da gramática. G2 gera as mesmas cadeias que G1 sem ambiguidade.'
    ],
    comentario: 'Para remover a ambiguidade de expressões, crie um nível de gramática por precedência: o operador de menor precedência fica no nível mais alto (perto da raiz) e o de maior precedência, mais fundo.' },

  { id: 'prog-e15', semana: 3, topico: 'Gramáticas', dificuldade: 'difícil', formato: 'assercao-razao',
    enunciado: `<p>Para gerar sequências de abertura e fechamento de válvulas, um engenheiro escreveu a gramática abaixo, com variável inicial S, e afirmou que um autômato finito bastaria para reconhecê-la.</p>
<pre><code>S → a A | ε
A → S b</code></pre>
<p>Avalie as asserções.</p>
<p>I. A linguagem gerada por essa gramática é regular.</p>
<p>PORQUE</p>
<p>II. Uma gramática é regular quando cada regra tem no máximo uma variável no lado direito e essa variável fica numa das extremidades.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 4,
    comentarios: [
      'Errada. As duas asserções são falsas.',
      'Errada. As duas asserções são falsas.',
      'Errada. I é falsa. Derivando: S ⇒ aA ⇒ aSb ⇒ aaAb ⇒ aaSbb ⇒ aabb. A gramática gera {aⁿbⁿ | n ≥ 0}, que não é regular.',
      'Errada. II é falsa. A condição de II é necessária, mas não suficiente: a gramática precisa ser toda linear à direita (A → aB) ou toda linear à esquerda (A → Ba).',
      'Correta. I é falsa: a gramática gera ε, ab, aabb, …, ou seja, {aⁿbⁿ | n ≥ 0}, que exige contar sem limite. II é falsa: a regra S → aA é linear à direita e A → Sb é linear à esquerda. Cada regra, sozinha, tem a variável na ponta, mas misturar os dois estilos pode gerar linguagem não regular, como aqui.'
    ],
    comentario: 'Gramática regular: todas as regras no formato A → aB, A → a, A → ε (ou todas no formato espelhado A → Ba). Misturar linear à direita com linear à esquerda permite "um a de cada lado", que é exatamente aⁿbⁿ.' },

// ---------- Semana 4: DSL e características de linguagens ----------
  { id: 'prog-e16', semana: 4, topico: 'Características de linguagens', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma startup de agricultura criou uma linguagem de domínio específico para programar irrigação. Um programa típico é:</p>
<pre><code>regar setor3 por 20 min as 06:00;
regar setor5 por 15 min as 18:30;</code></pre>
<p>Depois de um incidente em que um setor ficou alagado, a equipe alterou o compilador: agora ele recusa, ainda na compilação, qualquer programa com duração negativa ou maior que 120 minutos, com uma mensagem que aponta a linha do erro. O programa só é enviado ao controlador da bomba se passar nessa verificação.</p>
<p>Essa decisão de projeto melhora principalmente qual critério de avaliação de linguagens?</p>`,
    alternativas: ['Legibilidade.', 'Redigibilidade (facilidade de escrita).', 'Confiabilidade.', 'Portabilidade.', 'Ortogonalidade.'],
    correta: 2,
    comentarios: [
      'Errada. A forma de ler os programas não muda: a sintaxe é a mesma. A mudança está no que o compilador aceita.',
      'Errada. Escrever um programa não ficou mais fácil nem mais curto; ao contrário, há mais restrições.',
      'Correta. Confiabilidade é o programa se comportar como especificado em todas as condições. Verificar valores na compilação impede que um erro chegue à bomba, como a verificação de tipos e as restrições que impedem erros.',
      'Errada. Portabilidade é rodar em máquinas diferentes. A decisão não trata de outro controlador ou plataforma.',
      'Errada. Ortogonalidade é combinar poucas construções de forma previsível. Aqui nenhuma construção foi acrescentada ou combinada.'
    ],
    comentario: 'Verificações feitas cedo (tipos, faixas de valores, regras do domínio) aumentam a confiabilidade: o erro é pego antes da execução, quando custa menos.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-e17', semana: 4, topico: 'Linguagens de domínio específico', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Uma equipe de terapia ocupacional vai descrever rotinas de vestir (meia → calça → camisa → blusa) para um dispositivo que acende uma luz em cada peça e espera um botão. Estão em discussão duas opções: uma DSL <b>interna</b>, escrita como API em Python, por exemplo <code>rotina("vestir").passo("meia", 60).passo("calca", 60)</code>, e uma DSL <b>externa</b>, com sintaxe própria, por exemplo <code>passo meia espera 60;</code>. Avalie as afirmações.</p>
<p>I. A DSL interna dispensa analisador léxico e sintático próprios, porque aproveita os da linguagem hospedeira; em troca, herda a sintaxe e as mensagens de erro do Python.</p>
<p>II. A DSL externa dá liberdade total de notação, ao custo de implementar analisador léxico, sintático, semântico e gerador de código.</p>
<p>III. Para não limitar usuários futuros, uma DSL bem projetada deve incluir construções de propósito geral, como ponteiros, classes e recursão.</p>
<p>IV. SQL não é uma DSL, pois é uma linguagem grande, com muitas construções.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['I e II, apenas.', 'I e III, apenas.', 'II e IV, apenas.', 'I, II e III, apenas.', 'I, II e IV, apenas.'],
    correta: 0,
    comentarios: [
      'Correta. I: a DSL interna é código Python válido; quem faz a análise léxica e sintática é o próprio Python, por isso ela é barata de construir e herda a sintaxe da hospedeira. II: a externa tem gramática própria e precisa de todo o frontend e do gerador. III contraria as diretrizes de projeto de DSL (evitar generalidade desnecessária). IV erra o que define uma DSL.',
      'Errada. III está errada: as diretrizes recomendam refletir só os conceitos necessários do domínio e limitar o número de elementos. Construções de propósito geral aproximam a DSL de uma GPL mal feita.',
      'Errada. IV está errada, e I, que está certa, ficou de fora. O que define uma DSL é o foco num domínio (consultas a bancos de dados, no caso do SQL), não o tamanho.',
      'Errada. Inclui III. Generalidade desnecessária prejudica a simplicidade e a legibilidade para quem é do domínio.',
      'Errada. Inclui IV. SQL é o exemplo clássico de DSL, apesar de grande.'
    ],
    comentario: 'DSL interna: barata, sem parser próprio, presa à sintaxe da hospedeira. DSL externa: notação livre, exige compilador completo. Em qualquer caso, a diretriz é limitar a linguagem ao que o domínio precisa.' },

  { id: 'prog-e18', semana: 4, topico: 'Características de linguagens', dificuldade: 'média', formato: 'assercao-razao',
    enunciado: `<p>Uma DSL de rotinas terapêuticas descreve cada passo assim:</p>
<pre><code>passo meia espera 60;
passo calca espera 60;</code></pre>
<p>Um desenvolvedor propõe trocar essa sintaxe por códigos compactos, como <code>P1W60</code> e <code>P2W60</code>, porque os programas ficariam bem menores. As rotinas são escritas e revisadas por terapeutas e mantidas por anos. Avalie as asserções.</p>
<p>I. A troca encurta os programas, mas tende a aumentar o custo total de uso da linguagem ao longo da vida do software.</p>
<p>PORQUE</p>
<p>II. O custo de manutenção, em geral o maior componente do custo de uma linguagem, depende fortemente da legibilidade dos programas.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 0,
    comentarios: [
      'Correta. I é verdadeira: códigos como P1W60 são rápidos de digitar, mas difíceis de ler e revisar, o que aumenta o treinamento e a chance de erro. II é verdadeira e explica I: o custo inclui treinar, escrever, compilar, executar e manter, e a manutenção (que depende de ler o código) costuma pesar mais.',
      'Errada. II não é um fato solto: é exatamente o mecanismo que faz a perda de legibilidade virar aumento de custo.',
      'Errada. II é verdadeira. Manter um programa exige lê-lo; se a leitura é difícil, a manutenção fica cara.',
      'Errada. I é verdadeira. Escrever menos caracteres melhora a redigibilidade, mas pode piorar a legibilidade e, com ela, o custo.',
      'Errada. As duas asserções são verdadeiras.'
    ],
    comentario: 'Redigibilidade e legibilidade podem entrar em conflito: notação compacta é rápida de escrever e lenta de ler. Como a manutenção domina o custo, a legibilidade costuma pesar mais, sobretudo quando quem usa a linguagem não é programador.' },

// ---------- Semana 5: análise sintática ----------
  { id: 'prog-e19', semana: 5, topico: 'Parser descendente recursivo', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>A sintaxe de uma DSL de rotinas é dada pela gramática:</p>
<pre><code>&lt;rotina&gt; ::= ROTINA ID ABRECHAVE &lt;passos&gt; FECHACHAVE
&lt;passos&gt; ::= &lt;passo&gt; &lt;passos&gt; | ε
&lt;passo&gt;  ::= PASSO ID ESPERA NUM PONTOVIRGULA</code></pre>
<p>O analisador sintático descendente recursivo recebe a lista de tipos de token (o último é EOF):</p>
<pre><code>class Parser:
    def __init__(self, tokens):
        self.tokens = tokens
        self.posicao = -1
        self.proximoToken()
    def proximoToken(self):
        if self.posicao &lt;= len(self.tokens) - 2:
            self.posicao += 1
            self.tokenCorrente = self.tokens[self.posicao]
    def comparar(self, esperado):
        if self.tokenCorrente == esperado:
            self.proximoToken()
        else:
            raise Exception(f"Erro sintático: esperava '{esperado}', mas obtive '{self.tokenCorrente}'")
    def analisar(self):
        self.rotina()
        self.comparar('EOF')
    def rotina(self):
        self.comparar('ROTINA'); self.comparar('ID'); self.comparar('ABRECHAVE')
        self.passos()
        self.comparar('FECHACHAVE')
    def passos(self):
        if self.tokenCorrente == 'PASSO':
            self.passo()
            self.passos()
    def passo(self):
        for t in ['PASSO', 'ID', 'ESPERA', 'NUM', 'PONTOVIRGULA']:
            self.comparar(t)</code></pre>
<p>O programa <code>rotina vestir { passo meia espera 60; passo calca 60; }</code> gera os tokens</p>
<pre><code>ROTINA ID ABRECHAVE PASSO ID ESPERA NUM PONTOVIRGULA PASSO ID NUM PONTOVIRGULA FECHACHAVE EOF</code></pre>
<p>O que acontece ao chamar <code>Parser(tokens).analisar()</code>?</p>`,
    alternativas: [
      'O programa é aceito, pois todos os tokens pertencem à linguagem.',
      'É lançado "Erro sintático: esperava \'PONTOVIRGULA\', mas obtive \'NUM\'".',
      'É lançado "Erro sintático: esperava \'FECHACHAVE\', mas obtive \'PASSO\'".',
      'É lançado "Erro sintático: esperava \'ESPERA\', mas obtive \'NUM\'".',
      'O analisador léxico rejeita o programa antes, pois falta a palavra espera no segundo passo.'
    ],
    correta: 3,
    comentarios: [
      'Errada. Todos os tokens serem válidos só garante passar pelo léxico. A ordem PASSO ID NUM não segue a regra de &lt;passo&gt;.',
      'Errada. O erro aparece antes do NUM ser comparado com PONTOVIRGULA: depois de PASSO e ID, o parser espera ESPERA.',
      'Errada. Depois do primeiro passo, passos() vê PASSO como token corrente e chama passo() de novo, em vez de devolver o controle a rotina().',
      'Correta. O primeiro passo é consumido inteiro. passos() se chama de novo, vê PASSO e entra em passo(): compara PASSO ✔, ID ✔ e, ao comparar ESPERA, o token corrente é NUM. comparar lança a exceção com esses dois nomes.',
      'Errada. O léxico só classifica os lexemas e não sabe que espera deveria aparecer ali. Falta de um token na sequência é erro sintático.'
    ],
    comentario: 'No parser descendente recursivo, cada não terminal é uma função e cada terminal é um comparar. O erro é acusado no primeiro comparar cujo token corrente não bate, e a mensagem traz o tipo esperado e o encontrado.' },

  { id: 'prog-e20', semana: 5, topico: 'LL(1), FIRST e FOLLOW', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>Para gerar um parser preditivo (LL(1)), uma ferramenta calcula os conjuntos FIRST e FOLLOW da gramática abaixo, em que S é a variável inicial, minúsculas são terminais e $ marca o fim da entrada.</p>
<pre><code>S → A B d
A → a A | ε
B → b | c B | ε</code></pre>
<p>Quais são, respectivamente, FIRST(S) e FOLLOW(A)?</p>`,
    alternativas: [
      'FIRST(S) = {a}; FOLLOW(A) = {b, c}.',
      'FIRST(S) = {a, b, c, d}; FOLLOW(A) = {b, c, d}.',
      'FIRST(S) = {a, b, c}; FOLLOW(A) = {b, c, d, $}.',
      'FIRST(S) = {a, b, c, ε}; FOLLOW(A) = {b, c}.',
      'FIRST(S) = {a, b, c, d}; FOLLOW(A) = {d, $}.'
    ],
    correta: 1,
    comentarios: [
      'Errada. Esquece que A e B podem derivar ε. Se A some, S pode começar com o que inicia B; se B também some, S começa com d.',
      'Correta. FIRST(S): FIRST(A) − {ε} = {a}; A pode sumir, então entra FIRST(B) − {ε} = {b, c}; B também pode sumir, então entra d. FOLLOW(A): em S → A B d, depois de A vem "B d", cujo FIRST é {b, c, d}. A regra A → aA só repete FOLLOW(A). Nenhuma regra põe $ depois de A.',
      'Errada. FIRST(S) precisa de d (quando A e B somem, a cadeia começa com d). E $ não segue A: depois de A sempre vem pelo menos o d.',
      'Errada. S não deriva ε, porque d é obrigatório; logo ε ∉ FIRST(S). Em FOLLOW(A) falta d, que aparece quando B deriva ε.',
      'Errada. FOLLOW(A) contém o que pode vir logo depois de A, que inclui b e c (início de B). $ só entraria se A pudesse terminar a cadeia, e o d impede isso.'
    ],
    comentario: 'FIRST(X₁X₂…) soma FIRST(X₁) e, enquanto o símbolo atual pode virar ε, soma o do seguinte. FOLLOW(A) olha o que vem depois de A nos lados direitos; FOLLOW nunca contém ε.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-e21', semana: 5, topico: 'LL(1), FIRST e FOLLOW', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Uma equipe quer escrever à mão um parser descendente recursivo, sem retrocesso, para uma linguagem de comandos. Para isso, a gramática precisa ser LL(1). Avalie as afirmações sobre as gramáticas consideradas.</p>
<p>I. A gramática E → E + T | T, T → id não é ambígua, mas também não é LL(1), por causa da recursão à esquerda.</p>
<p>II. A gramática E → T E', E' → + T E' | ε, T → id gera a mesma linguagem que a de I e não tem recursão à esquerda.</p>
<p>III. A gramática S → if C then S | if C then S else S | x, depois de fatorada à esquerda, torna-se LL(1), sem conflitos na tabela preditiva.</p>
<p>IV. Na gramática de II, com E como variável inicial, o parser escolhe a regra E' → ε quando o token corrente pertence a FOLLOW(E') = {$}.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['I e II, apenas.', 'II e III, apenas.', 'I, II e III, apenas.', 'III e IV, apenas.', 'I, II e IV, apenas.'],
    correta: 4,
    comentarios: [
      'Errada. IV também está certa: FOLLOW(E) = {$}, e em E → T E\' o E\' fica no fim, então FOLLOW(E\') herda {$}.',
      'Errada. III está errada, e I e IV, que estão certas, ficaram de fora.',
      'Errada. Inclui III. A fatoração tira o prefixo comum, mas a gramática do if continua ambígua (dangling else), e gramática ambígua nunca é LL(1).',
      'Errada. Inclui III, que está errada, e deixa de fora I e II, que estão certas.',
      'Correta. I: as duas regras de E começam com id (FIRST igual), e a função E() chamaria a si mesma antes de consumir token. II: é a eliminação padrão de recursão à esquerda (T seguido de zero ou mais "+ T"). IV: E\' → ε é escolhida quando o token está em FOLLOW(E\') = {$}. III falha: depois de fatorar (S → if C then S S\'; S\' → else S | ε), sobra conflito em S\', pois else está em FIRST(else S) e em FOLLOW(S\').'
    ],
    comentario: 'Gramática ambígua nunca é LL(1), mas não ser ambígua não basta: recursão à esquerda e prefixos comuns também impedem a decisão com 1 token. Eliminar recursão à esquerda e fatorar mudam a gramática, não a linguagem.' },

  { id: 'prog-e22', semana: 5, topico: 'Análise ascendente', dificuldade: 'média', formato: 'assercao-razao',
    enunciado: `<p>Uma equipe precisa analisar expressões com subtração, como <code>n - n - n</code>, e quer manter a gramática natural, recursiva à esquerda, que já dá a associatividade correta:</p>
<pre><code>E → E - n | n</code></pre>
<p>Em vez de reescrever a gramática para um parser descendente, ela decide usar um gerador de analisadores ascendentes (shift-reduce, família LR). Avalie as asserções.</p>
<p>I. Um analisador ascendente consegue usar diretamente essa gramática recursiva à esquerda.</p>
<p>PORQUE</p>
<p>II. O analisador ascendente lê a entrada da direita para a esquerda.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 2,
    comentarios: [
      'Errada. II é falsa, então não pode justificar I.',
      'Errada. II é falsa. O R de LR vem da derivação mais à direita (reconstruída de trás para frente), não da direção de leitura.',
      'Correta. I é verdadeira: o shift-reduce empilha tokens e reduz o topo quando ele casa com o lado direito de uma regra. Para n - n - n: shift n, reduce E → n, shift -, shift n, reduce E → E - n, e assim por diante, obtendo (n - n) - n sem laço infinito. II é falsa: o ascendente também lê da esquerda para a direita.',
      'Errada. I é verdadeira. A recursão à esquerda só é problema para o parser descendente, cuja função E() chamaria a si mesma antes de consumir um token.',
      'Errada. I é verdadeira; só II é falsa.'
    ],
    comentario: 'Descendente (LL): constrói a árvore da raiz para as folhas e não aceita recursão à esquerda. Ascendente (LR): das folhas para a raiz, aceita recursão à esquerda. Os dois leem a entrada da esquerda para a direita.' },

// ---------- Semana 6: árvore sintática abstrata e expressões ----------
  { id: 'prog-e23', semana: 6, topico: 'Notação polonesa reversa', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma calculadora científica avalia expressões com uma pilha, a partir da notação pós-fixa (polonesa reversa), obtida pelo percurso em pós-ordem da árvore sintática abstrata (AST). Considere a expressão abaixo, com a precedência usual (* e / antes de + e −) e associatividade à esquerda entre operadores de mesma precedência:</p>
<p class="mono">a − b * (c + d) / e</p>
<p>Qual é a notação pós-fixa correspondente?</p>`,
    alternativas: [
      '<code>a b − c d + * e /</code>',
      '<code>a b c + d * e / −</code>',
      '<code>− a / * b + c d e</code>',
      '<code>a b c d + * e / −</code>',
      '<code>a b c d + * − e /</code>'
    ],
    correta: 3,
    comentarios: [
      'Errada. Calcula a − b primeiro, como se a subtração tivesse precedência sobre * e /. Essa sequência corresponde a ((a − b) * (c + d)) / e.',
      'Errada. Ignora os parênteses: soma b + c antes de multiplicar por d. Em (c + d), a soma é um operando inteiro do *.',
      'Errada. Essa é a notação pré-fixa (pré-ordem: raiz, esquerda, direita). A pós-fixa põe cada operador depois dos seus operandos.',
      'Correta. A árvore é a − ((b * (c + d)) / e): * e / associam à esquerda, então o * é feito antes do /, e o − fica na raiz. Pós-ordem: a, depois a subárvore direita (b c d + *, depois e /) e, por fim, o −.',
      'Errada. Faz a subtração antes da divisão: corresponde a (a − b * (c + d)) / e. O / tem precedência sobre o −.'
    ],
    comentario: 'Monte a AST respeitando precedência e associatividade (o operador calculado por último fica na raiz) e percorra em pós-ordem: esquerda, direita, raiz.' },

  { id: 'prog-e24', semana: 6, topico: 'Construção da AST', dificuldade: 'difícil', formato: 'codigo',
    enunciado: `<p>O parser abaixo constrói a AST de expressões com subtração (<code>-</code>) e potência (<code>^</code>). <code>comparar</code> consome o token esperado e o devolve; <code>NoInterno(op, esq=…, dir=…)</code> cria um nó de operador e <code>NoFolha</code>, uma folha.</p>
<pre><code>def expr():
    esq = term()
    return expr2(esq)

def expr2(esq):
    if tokenCorrente.tipo == 'OPSUB':
        comparar('OPSUB')
        dir = term()
        no = NoInterno('-', esq=esq, dir=dir)
        return expr2(no)
    return esq

def term():
    esq = factor()
    if tokenCorrente.tipo == 'OPPOW':
        comparar('OPPOW')
        dir = term()
        return NoInterno('^', esq=esq, dir=dir)
    return esq

def factor():
    t = comparar('NUM')
    return NoFolha('num', t.valor)</code></pre>
<p>Para a entrada <code>2 ^ 3 ^ 2 - 10 - 2</code>, qual é o percurso em pós-ordem da AST construída e o valor da expressão que ela representa?</p>`,
    alternativas: [
      '<code>2 3 ^ 2 ^ 10 - 2 -</code>; valor 52.',
      '<code>2 3 2 ^ ^ 10 2 - -</code>; valor 504.',
      '<code>2 3 ^ 2 ^ 10 2 - -</code>; valor 56.',
      '<code>2 ^ 3 ^ 2 - 10 - 2</code>; valor 500.',
      '<code>2 3 2 ^ ^ 10 - 2 -</code>; valor 500.'
    ],
    correta: 4,
    comentarios: [
      'Errada. Trata a potência como associativa à esquerda, (2³)² = 64. Mas term() chama term() para o operando da direita, então 3 ^ 2 vira a subárvore direita: 2^(3^2) = 2⁹ = 512.',
      'Errada. A potência está certa, mas a subtração não: expr2 passa o nó já pronto como esq da próxima operação, o que dá (512 − 10) − 2, e não 512 − (10 − 2).',
      'Errada. Erra as duas associatividades: potência à esquerda e subtração à direita, dando 64 − (10 − 2) = 56.',
      'Errada. Essa sequência é o percurso em-ordem, que repete a expressão sem parênteses e perde o agrupamento. A pós-ordem põe cada operador depois dos operandos.',
      'Correta. term() analisa 2 ^ 3 ^ 2 como 2 ^ (3 ^ 2) (recursão no operando direito ⇒ associativa à direita) = 512. expr2 acumula: (512 − 10) = 502, depois 502 − 2 = 500 (acumulador ⇒ associativa à esquerda). Pós-ordem: 2 3 2 ^ ^ 10 - 2 -.'
    ],
    comentario: 'Passar o nó pronto adiante (expr2(no)) faz a árvore crescer para a esquerda: associatividade à esquerda. Chamar recursivamente para o operando da direita (dir = term()) faz crescer para a direita: associatividade à direita.' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-e25', semana: 6, topico: 'AST e percursos', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Num compilador, o analisador sintático entrega às etapas seguintes uma árvore sintática abstrata (AST). Para a expressão <code>(2 + 3) * 4</code>, a AST tem raiz <code>*</code>, com filho esquerdo <code>+</code> (cujos filhos são 2 e 3) e filho direito 4. Avalie as afirmações.</p>
<p>I. O percurso em pré-ordem dessa AST produz a notação polonesa reversa <code>2 3 + 4 *</code>.</p>
<p>II. O percurso em-ordem dessa AST produz <code>2 + 3 * 4</code>, que, lida sem parênteses, representa outra expressão.</p>
<p>III. A árvore sintática (de derivação) e a AST de uma mesma expressão têm o mesmo número de nós, pois representam a mesma cadeia.</p>
<p>IV. As folhas da AST guardam, além do valor, a linha do token de origem, que a análise semântica usa nas mensagens de erro.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['I e II, apenas.', 'II e IV, apenas.', 'I, II e IV, apenas.', 'II, III e IV, apenas.', 'III e IV, apenas.'],
    correta: 1,
    comentarios: [
      'Errada. I está errada: pré-ordem visita a raiz primeiro e dá * + 2 3 4. A polonesa reversa vem da pós-ordem. Além disso, IV, que está certa, ficou de fora.',
      'Correta. II: em-ordem (esquerda, raiz, direita) dá 2 + 3 * 4 e perde o agrupamento, que pela precedência usual vale 14, não 20. IV: o NoFolha guarda valor e linha justamente para o semântico apontar onde está o erro. I confunde pré-ordem com pós-ordem e III ignora que a AST é enxuta.',
      'Errada. Inclui I. A pós-ordem (esquerda, direita, raiz) é que gera 2 3 + 4 *; a pré-ordem gera * + 2 3 4.',
      'Errada. Inclui III. A árvore de derivação tem nós para as variáveis de passagem (EXPR, TERM, FACTOR) e para os parênteses; a AST descarta tudo isso, então tem menos nós.',
      'Errada. III está errada, e II, que está certa, ficou de fora.'
    ],
    comentario: 'Pré-ordem: raiz, esquerda, direita. Em-ordem: esquerda, raiz, direita (perde parênteses). Pós-ordem: esquerda, direita, raiz (gera a polonesa reversa). A AST é menor que a árvore de derivação, mas guarda o que as próximas etapas precisam, como a linha.' },

  { id: 'prog-e26', semana: 6, topico: 'AST e percursos', dificuldade: 'fácil', formato: 'assercao-razao',
    enunciado: `<p>Um compilador de uma linguagem de planilhas recebe a fórmula <code>(2 + 3) * 4</code>. O analisador sintático constrói a AST, que será usada pelo gerador de código. A equipe discute se é preciso criar nós para os parênteses. Avalie as asserções.</p>
<p>I. A AST dessa expressão não precisa guardar os parênteses.</p>
<p>PORQUE</p>
<p>II. Nessa AST, o nó <code>+</code> é filho do nó <code>*</code>, e essa posição já obriga a calcular a soma antes da multiplicação.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 0,
    comentarios: [
      'Correta. I é verdadeira: a AST guarda só o que importa para o significado. II é verdadeira e justifica I: para calcular o *, é preciso antes o valor dos filhos; como o + é filho do *, a soma é feita primeiro. A estrutura da árvore substitui os parênteses.',
      'Errada. II é exatamente o motivo de I: a posição na árvore já codifica a ordem que os parênteses indicavam.',
      'Errada. II é verdadeira. Numa AST de expressão, cada operador é pai dos seus operandos, e o + é operando esquerdo do *.',
      'Errada. I é verdadeira. Os parênteses só existem no texto para forçar o agrupamento; depois que a árvore está montada, eles não acrescentam informação.',
      'Errada. As duas asserções são verdadeiras.'
    ],
    comentario: 'Na AST, a precedência e o agrupamento estão na forma da árvore: o que está mais fundo é calculado antes. Por isso parênteses, ponto e vírgula e variáveis de passagem somem.' },

  { id: 'prog-e27', semana: 5, topico: 'Parser descendente recursivo', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Um analisador sintático descendente recursivo trata a gramática abaixo, que descreve um bloco de atribuições. Ele tem um método por não terminal, um método <code>comparar(tipo)</code> que consome o token esperado ou lança erro, e um método <code>analisar()</code> que chama <code>bloco()</code>.</p>
<pre><code>&lt;bloco&gt;           ::= ABREBLOCO &lt;lista_atribuicao&gt; FECHABLOCO
&lt;lista_atribuicao&gt; ::= &lt;atribuicao&gt; &lt;lista_atribuicao&gt; | ε
&lt;atribuicao&gt;       ::= ID ASSIGN (ID | INT) SEMICOLON</code></pre>
<p>Avalie as afirmações sobre esse analisador.</p>
<p>I. Quando o token corrente não é ID, o método <code>lista_atribuicao()</code> deve chamar <code>comparar('FECHABLOCO')</code> antes de retornar.</p>
<p>II. Esse parser rejeita o programa <code>{ y = x; }</code> se <code>x</code> nunca recebeu valor antes.</p>
<p>III. Se <code>analisar()</code> não chamar <code>comparar('EOF')</code> depois de <code>bloco()</code>, o parser aceitará programas com tokens sobrando depois do fechamento do bloco.</p>
<p>IV. A pilha de chamadas de função faz, nesse parser, o papel da pilha de um autômato de pilha.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['III, apenas.', 'I e II, apenas.', 'III e IV, apenas.', 'I, III e IV, apenas.', 'II, III e IV, apenas.'],
    correta: 2,
    comentarios: [
      'Errada. IV também está certa: cada chamada recursiva empilha um contexto que só é retomado quando a parte interna termina, como o AP faz com os símbolos.',
      'Errada. I e II estão erradas. Quem consome FECHABLOCO é bloco(); e variável sem valor é erro semântico.',
      'Correta. III: sem o comparar(\'EOF\') final, o parser para de ler assim que bloco() termina e não percebe o lixo depois. IV: a recursão usa a pilha de chamadas como memória, o que permite tratar linguagens livres de contexto. I e II estão erradas.',
      'Errada. Inclui I. Na produção ε, lista_atribuicao só decide parar e retorna sem consumir nada; se consumisse FECHABLOCO, o comparar de bloco() falharia logo depois.',
      'Errada. Inclui II. A sequência ABREBLOCO ID ASSIGN ID SEMICOLON FECHABLOCO segue a gramática; saber se x tem valor exige a tabela de símbolos, na análise semântica.'
    ],
    comentario: 'Produção ε no parser recursivo: a função testa o token corrente e, se ele não inicia a regra, apenas retorna. Quem consome o terminal seguinte é a função que chamou.' },

// ---------- Semana 7: análise semântica ----------
  { id: 'prog-e28', semana: 7, topico: 'Etapas do compilador', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma DSL de rotinas tem palavras reservadas <code>rotina</code>, <code>passo</code> e <code>espera</code>; identificadores são sequências de letras; números são sequências de dígitos; os símbolos válidos são <code>{</code>, <code>}</code> e <code>;</code>. Cada passo segue a regra <code>passo ID espera NUM ;</code>, e o compilador consulta um cadastro com as peças do dispositivo (meia, calca, camisa, blusa). Considere quatro programas, cada um com um único erro:</p>
<p>(1) <code>rotina vestir { passo meia espera 6#0; }</code></p>
<p>(2) <code>rotina vestir { passo meia 60 espera; }</code></p>
<p>(3) <code>rotina vestir { passo luva espera 60; }</code>, sendo que luva não está no cadastro.</p>
<p>(4) Um arquivo com duas rotinas, ambas chamadas <code>vestir</code>, cada uma bem formada.</p>
<p>Em qual etapa do compilador cada erro é detectado, na ordem (1), (2), (3), (4)?</p>`,
    alternativas: [
      'Léxica, sintática, semântica, semântica.',
      'Léxica, sintática, sintática, semântica.',
      'Sintática, sintática, semântica, semântica.',
      'Léxica, léxica, semântica, sintática.',
      'Léxica, sintática, semântica, sintática.'
    ],
    correta: 0,
    comentarios: [
      'Correta. (1): # não pertence a nenhum padrão de token, erro léxico. (2): todos os tokens são válidos, mas a ordem NUM ESPERA viola a regra do passo, erro sintático. (3): luva é um ID válido na posição certa; só a consulta ao cadastro revela o problema, erro semântico. (4): nome repetido é verificação de unicidade, que exige comparar com uma declaração anterior, erro semântico.',
      'Errada. Em (3), a sequência PASSO ID ESPERA NUM PONTOVIRGULA está correta para a gramática. Saber se a peça existe depende de informação externa à sintaxe.',
      'Errada. Em (1), o caractere # não forma lexema válido, então o léxico para antes de o parser ver qualquer coisa.',
      'Errada. Em (2), cada lexema é válido (passo, meia, 60, espera, ;); o problema é a ordem, que é assunto do sintático. Em (4), cada rotina é bem formada: a repetição do nome é semântica.',
      'Errada. Em (4), cada rotina segue a gramática. Detectar que o nome já foi usado exige lembrar declarações anteriores (tabela de símbolos), o que a gramática livre de contexto não expressa.'
    ],
    comentario: 'Léxico: caracteres e lexemas válidos. Sintático: ordem dos tokens segundo a gramática. Semântico: tudo o que depende de informação de outro ponto do programa ou de fora dele (declarações, tipos, unicidade, cadastros).' }
);

window.DATA.programacao.questoes.push(
  { id: 'prog-e29', semana: 7, topico: 'Análise semântica', dificuldade: 'média', formato: 'assercao-razao',
    enunciado: `<p>O compilador de uma DSL de rotinas recebeu um arquivo com duas rotinas chamadas <code>vestir</code>. Cada rotina, isoladamente, está bem formada, e o arquivo passou sem erros pelas análises léxica e sintática. Avalie as asserções.</p>
<p>I. Declarar duas vezes a mesma rotina no mesmo escopo é um erro que deve ser apontado pela análise semântica (verificação de unicidade).</p>
<p>PORQUE</p>
<p>II. O analisador semântico percorre a árvore sintática abstrata (AST), e não a lista de tokens.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 1,
    comentarios: [
      'Errada. As duas são verdadeiras, mas II só diz qual estrutura o semântico percorre. O motivo de I é outro: detectar a repetição exige comparar um nome com uma declaração feita em outro ponto do programa, o que uma gramática livre de contexto não expressa.',
      'Correta. I é verdadeira: unicidade é uma das verificações semânticas, feita com a tabela de símbolos (ao declarar vestir pela segunda vez, o nome já está lá). II também é verdadeira, mas não justifica I: percorrer a AST não explica por que esse erro escapa da sintaxe.',
      'Errada. II é verdadeira: o semântico recebe a árvore produzida pelo sintático e a percorre com métodos visitantes.',
      'Errada. I é verdadeira. Como cada rotina é bem formada, a gramática aceita o arquivo; só a comparação com a declaração anterior revela o erro.',
      'Errada. As duas asserções são verdadeiras.'
    ],
    comentario: 'O semântico trata do que depende de contexto: declaração prévia, tipos, unicidade, inicialização. A ferramenta é a tabela de símbolos, preenchida e consultada enquanto a AST é percorrida.' },

  { id: 'prog-e30', semana: 7, topico: 'Tradução dirigida por sintaxe', dificuldade: 'difícil', formato: 'afirmativas',
    enunciado: `<p>Um compilador usa uma definição dirigida por sintaxe, em que cada símbolo da gramática carrega atributos e cada regra calcula esses atributos:</p>
<div class="tabela-rolavel"><table><tr><th>Produção</th><th>Regra semântica</th></tr>
<tr><td>E → E₁ + T</td><td>E.val = E₁.val + T.val</td></tr>
<tr><td>E → T</td><td>E.val = T.val</td></tr>
<tr><td>T → T₁ * F</td><td>T.val = T₁.val × F.val</td></tr>
<tr><td>T → F</td><td>T.val = F.val</td></tr>
<tr><td>F → num</td><td>F.val = valor do token num</td></tr>
<tr><td>D → Tipo L</td><td>L.tipo = Tipo.tipo</td></tr>
<tr><td>L → L₁ , id</td><td>L₁.tipo = L.tipo; registra id com L.tipo na tabela de símbolos</td></tr>
<tr><td>L → id</td><td>registra id com L.tipo na tabela de símbolos</td></tr></table></div>
<p>Avalie as afirmações.</p>
<p>I. Para a entrada <code>3 * 5 + 4</code>, o atributo val da raiz vale 19, e val é um atributo sintetizado, pois é calculado a partir dos filhos.</p>
<p>II. Atributos herdados podem ser calculados em um único percurso em pós-ordem, visitando todos os filhos antes do pai.</p>
<p>III. Na regra D → Tipo L, o atributo tipo de L é herdado, pois vem de um irmão à esquerda.</p>
<p>IV. Ao verificar o tipo de <code>a + b</code>, o analisador pode fixar o tipo do resultado antes de visitar <code>a</code> e <code>b</code>, pois o operador + já determina esse tipo.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: ['I, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, III e IV, apenas.', 'I, II e IV, apenas.'],
    correta: 1,
    comentarios: [
      'Errada. III também está certa: L.tipo é calculado a partir de Tipo, irmão à esquerda de L. A informação desce e anda para o lado, característica de atributo herdado.',
      'Correta. I: as folhas dão 3, 5 e 4; T.val = 3 × 5 = 15 sobe para E₁, e a raiz faz 15 + 4 = 19. Como val só depende dos filhos, é sintetizado. III: L.tipo vem do irmão Tipo, então é herdado. II e IV estão erradas.',
      'Errada. II está errada: um atributo herdado depende do pai ou dos irmãos e precisa estar pronto antes de visitar o filho, o que não acontece se o pai só é tratado depois dos filhos. Além disso, I, que está certa, ficou de fora.',
      'Errada. Inclui IV. O tipo de a + b depende dos tipos de a e b (num + num dá num; num + logico é erro), então a verificação é em pós-ordem: filhos primeiro.',
      'Errada. II e IV estão erradas, e III, que está certa, ficou de fora.'
    ],
    comentario: 'Sintetizado sobe (dos filhos para o pai) e é avaliado em pós-ordem. Herdado desce ou anda para o lado (do pai e dos irmãos à esquerda para o filho) e precisa ser calculado antes de visitar o filho.' },

// ---------- Semana 8: geração de código ----------
  { id: 'prog-e31', semana: 8, topico: 'Código de três endereços', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Um transpilador gera Python a partir de uma linguagem de projeto. Para expressões, o gerador percorre a AST em pós-ordem e emite código de três endereços: cada nó de operador vira uma instrução <code>tN = x op y</code>, com um temporário novo. Os temporários são numerados na ordem em que são criados (t1, t2, …), e a precedência e a associatividade são as usuais (* e / antes de + e −, à esquerda).</p>
<p class="mono">y = (a + b) * (a - c) / 2;</p>
<p>Qual é o código gerado?</p>`,
    alternativas: [
      '<code>t1 = a + b</code>; <code>t2 = t1 * a</code>; <code>t3 = t2 - c</code>; <code>t4 = t3 / 2</code>; <code>y = t4</code>',
      '<code>t1 = a + b</code>; <code>t2 = a - c</code>; <code>t3 = t1 * t2 / 2</code>; <code>y = t3</code>',
      '<code>t1 = a - c</code>; <code>t2 = t1 / 2</code>; <code>t3 = a + b</code>; <code>t4 = t3 * t2</code>; <code>y = t4</code>',
      '<code>t1 = a + b</code>; <code>t2 = a - c</code>; <code>t3 = t1 * t2</code>; <code>t4 = t3 / 2</code>; <code>y = t4</code>',
      '<code>t1 = a - c</code>; <code>t2 = a + b</code>; <code>t3 = t2 * t1</code>; <code>t4 = t3 / 2</code>; <code>y = t4</code>'
    ],
    correta: 3,
    comentarios: [
      'Errada. Ignora os parênteses de (a - c): multiplica t1 por a e só depois subtrai c, calculando ((a + b) * a − c) / 2.',
      'Errada. t3 = t1 * t2 / 2 tem dois operadores e quatro endereços. No código de três endereços cada instrução tem no máximo um operador binário.',
      'Errada. Faz a divisão antes da multiplicação, como se * e / associassem à direita: (a + b) * ((a − c) / 2). Com * e / à esquerda, a árvore é ((a + b) * (a − c)) / 2.',
      'Correta. AST: / na raiz, com filho esquerdo * (filhos a + b e a − c) e filho direito 2. Pós-ordem: a b + a c − * 2 /. Cada operador, na ordem da pós-ordem, gera uma instrução: +, −, *, /. Quatro operadores, quatro temporários.',
      'Errada. Visita a subárvore direita antes da esquerda. A pós-ordem é esquerda, direita, raiz: (a + b) gera o primeiro temporário.'
    ],
    comentario: 'Código de três endereços sai da pós-ordem da AST: cada nó de operador gera uma instrução e um temporário, e o pai usa os temporários dos filhos. Número de temporários = número de operadores binários.' },

  { id: 'prog-e32', semana: 8, topico: 'Código de três endereços', dificuldade: 'fácil', formato: 'assercao-razao',
    enunciado: `<p>Um transpilador traduz uma DSL para Python. Seu gerador percorre a AST de cada expressão em pós-ordem e emite código de três endereços, sem nenhuma otimização (expressões repetidas não são reaproveitadas). Para a atribuição abaixo, a equipe discute quantos temporários serão criados.</p>
<p class="mono">x = (b + c) * (b + c);</p>
<p>I. O código gerado para essa atribuição usa exatamente 2 temporários.</p>
<p>PORQUE</p>
<p>II. Nesse gerador, cada nó de operador binário da AST gera exatamente uma instrução e um temporário novo.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
    correta: 3,
    comentarios: [
      'Errada. I é falsa, então não há justificativa a avaliar.',
      'Errada. I é falsa: são 3 temporários.',
      'Errada. A situação é a inversa: I é falsa e II é verdadeira.',
      'Correta. I é falsa: a AST tem três operadores (os dois + e o *), e sem otimização cada um vira uma instrução: t1 = b + c, t2 = b + c, t3 = t1 * t2, x = t3. II é verdadeira: o visitante de expressão cria um temporário por nó de operador e devolve esse temporário ao pai. Reaproveitar t1 seria uma otimização, que este gerador não faz.',
      'Errada. II é verdadeira. É ela que permite contar os temporários: 3 operadores, 3 temporários.'
    ],
    comentario: 'Sem otimização, número de temporários = número de operadores binários na AST, mesmo que duas subexpressões sejam iguais. Eliminar a subexpressão comum (calcular b + c uma vez só) é tarefa de otimização.' }
);
