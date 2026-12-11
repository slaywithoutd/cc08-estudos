// Questões de Programação (Linguagens Formais e Compiladores) no padrão da prova do Inteli:
// 4 alternativas, cenário curto e decisão justificada. Carregado depois de data/programacao.js
// e substitui a lista de questões da matéria.
window.DATA = window.DATA || {};
window.DATA.programacao.questoes = [];

// ---------- Semana 1: linguagens formais e autômatos ----------
window.DATA.programacao.questoes.push(
  { id: 'prog-p01', semana: 1, topico: 'Alfabeto, cadeia e linguagem', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Um laboratório de robótica controla um braço mecânico por um painel com apenas dois botões, que enviam os símbolos <code>0</code> e <code>1</code>. Cada sequência de botões é uma cadeia sobre o alfabeto <b>Σ = {0, 1}</b>. Para montar o plano de testes, a equipe quer listar <b>todas as cadeias de comprimento no máximo 2</b>, contando também o caso em que nenhum botão é pressionado.</p>
<p>Quantas cadeias entram nessa lista e por quê?</p>`,
    alternativas: [
      `São 6 cadeias, pois há 2 de comprimento 1 e 4 de comprimento 2, e a ausência de símbolos não forma uma cadeia.`,
      `São 7 cadeias, pois há 1 de comprimento 0 (a cadeia vazia ε), 2 de comprimento 1 e 4 de comprimento 2.`,
      `São 4 cadeias, pois o limite de comprimento 2 sobre um alfabeto de 2 símbolos resulta em 2 × 2 combinações.`,
      `São 8 cadeias, pois um alfabeto de 2 símbolos com comprimento até 2 produz 2³ sequências diferentes.`
    ],
    correta: 1,
    comentarios: [
      `Errada. A cadeia vazia ε é uma cadeia válida, de comprimento 0, e pertence a Σ*. Sem ela a conta dá 6, mas o enunciado pede para contar o caso sem botão pressionado.`,
      `Correta. |Σ⁰| = 1 (só ε), |Σ¹| = 2 e |Σ²| = 2² = 4. Somando: 1 + 2 + 4 = 7.`,
      `Errada. 2 × 2 = 4 conta apenas as cadeias de comprimento exatamente 2 (00, 01, 10, 11) e deixa de fora ε, 0 e 1.`,
      `Errada. 2³ = 8 é a quantidade de cadeias de comprimento exatamente 3, que não entram na lista.`
    ] },

  { id: 'prog-p02', semana: 1, topico: 'Autômatos finitos', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>Uma fábrica valida a sequência de sinais de uma esteira com um AFD sobre Σ = {a, b}. O estado inicial é <b>q0</b> e o único estado final é <b>q2</b>. A tabela de transição é:</p>
<table><tr><th>Estado</th><th>lendo a</th><th>lendo b</th></tr>
<tr><td>q0</td><td>q1</td><td>q0</td></tr>
<tr><td>q1</td><td>q1</td><td>q2</td></tr>
<tr><td>q2</td><td>q1</td><td>q0</td></tr></table>
<p>Simulando o autômato a partir de q0, qual das cadeias a seguir é <b>aceita</b>?</p>`,
    alternativas: [
      `<code>abba</code>, pois a leitura passa por q2 no meio da cadeia e isso já é suficiente para a aceitação.`,
      `<code>aabb</code>, pois a cadeia contém a sequência ab e o autômato chega a q2 ao lê-la.`,
      `<code>baba</code>, pois a cadeia tem a mesma quantidade de a e de b e a leitura para em q2.`,
      `<code>baab</code>, pois a leitura percorre q0, q0, q1, q1 e termina em q2 depois do último símbolo.`
    ],
    correta: 3,
    comentarios: [
      `Errada. abba percorre q1, q2, q0, q1 e termina em q1. Passar por um estado final no meio não conta: o que vale é o estado depois do último símbolo.`,
      `Errada. aabb percorre q1, q1, q2, q0 e termina em q0. O último b tira o autômato de q2.`,
      `Errada. baba percorre q0, q1, q2, q1 e termina em q1. Esse AFD não conta símbolos; ele aceita as cadeias que terminam em ab.`,
      `Correta. b mantém q0, a leva a q1, a mantém q1, b leva a q2. A cadeia acabou num estado final, então é aceita (o AFD aceita cadeias que terminam em ab).`
    ] },

  { id: 'prog-p03', semana: 1, topico: 'AFN e equivalência com AFD', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Uma equipe de sistemas embarcados desenhou um <b>AFN com transições ε</b> de 4 estados para reconhecer comandos válidos de um controle remoto. O firmware, porém, só consegue estar em <b>um estado por vez</b>. Um integrante propôs descartar o desenho, alegando que um autômato não determinístico reconhece linguagens que um determinístico não reconhece.</p>
<p>Qual é a decisão mais adequada?</p>`,
    alternativas: [
      `Converter o AFN em um AFD equivalente, pois os dois modelos reconhecem as mesmas linguagens, mesmo que o AFD precise de mais estados.`,
      `Descartar o AFN e redesenhar a linguagem do controle, pois o não determinismo reconhece uma classe de linguagens maior do que a dos AFDs.`,
      `Trocar o AFN por um autômato de pilha, pois as transições ε exigem uma memória auxiliar para registrar os ramos em aberto.`,
      `Manter o AFN e remover as transições ε do desenho, pois sem elas o autômato passa a ser determinístico sem outra alteração.`
    ],
    correta: 0,
    comentarios: [
      `Correta. Todo AFN tem um AFD equivalente (cada estado do AFD representa um conjunto de estados do AFN). O preço possível é o número de estados, não o poder de reconhecimento.`,
      `Errada. AFN e AFD têm o mesmo poder: ambos reconhecem exatamente as linguagens regulares.`,
      `Errada. Transição ε não é memória; é só uma mudança de estado sem consumir símbolo. Pilha só é necessária para linguagens livres de contexto.`,
      `Errada. Mesmo sem ε, um AFN pode ter vários destinos (ou nenhum) para o mesmo símbolo. Tirar as transições ε não o torna determinístico.`
    ] },

  { id: 'prog-p04', semana: 1, topico: 'AFN e equivalência com AFD', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Em uma startup de segurança, um filtro de mensagens foi modelado como um <b>AFN</b>. Ao simular a cadeia <code>0110</code>, a estagiária encontrou <b>três ramos</b> de computação: o primeiro <b>trava</b> no terceiro símbolo, por falta de transição; o segundo lê a cadeia inteira e termina em um estado <b>não final</b>; o terceiro lê a cadeia inteira e termina em um estado <b>final</b>.</p>
<p>Qual é a conclusão correta sobre a cadeia?</p>`,
    alternativas: [
      `A cadeia é rejeitada, pois em um AFN todos os ramos precisam terminar em estado final para haver aceitação.`,
      `A cadeia é rejeitada, pois a maioria dos ramos não chegou a um estado final ao fim da leitura.`,
      `A cadeia é aceita, pois basta que um dos ramos leia toda a entrada e termine em um estado final.`,
      `A cadeia fica indefinida, pois um ramo que trava impede o autômato de concluir a computação.`
    ],
    correta: 2,
    comentarios: [
      `Errada. A exigência é de pelo menos um ramo de aceitação, não de todos.`,
      `Errada. Não há votação entre ramos. Um único ramo que aceita é suficiente.`,
      `Correta. O AFN aceita a cadeia se existe algum ramo que consome toda a entrada e para em estado final. O terceiro ramo faz isso.`,
      `Errada. Um ramo sem transição disponível simplesmente morre; os outros ramos continuam valendo.`
    ] },

  { id: 'prog-p05', semana: 1, topico: 'Hierarquia de Chomsky', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Uma empresa de logística recebe arquivos de configuração em que blocos são abertos com <code>{</code> e fechados com <code>}</code>. Os blocos podem ficar <b>um dentro do outro, sem limite de profundidade</b>, e cada abertura precisa do seu fechamento. A equipe tentou validar o arquivo com uma <b>expressão regular</b> e o validador falha em arquivos com muitos níveis.</p>
<p>Qual é o diagnóstico correto e a decisão mais adequada?</p>`,
    alternativas: [
      `A linguagem é regular e o defeito está na expressão escrita; a equipe deve acrescentar mais repetições para cobrir todos os níveis que faltam.`,
      `A linguagem é sensível ao contexto, pois cada fechamento depende de uma abertura distante; a equipe deve usar uma máquina de Turing.`,
      `A linguagem é livre de contexto, pois o aninhamento sem limite exige uma pilha; a equipe deve usar uma gramática ou um autômato de pilha.`,
      `A linguagem é regular, pois usa apenas dois símbolos; a equipe deve trocar a expressão regular por um AFD com mais estados.`
    ],
    correta: 2,
    comentarios: [
      `Errada. Qualquer expressão regular cobre só uma profundidade limitada; a memória de um autômato finito é fixa e o aninhamento não tem limite.`,
      `Errada. Uma única comparação aninhada (abre/fecha) é o caso típico de linguagem livre de contexto. Sensível ao contexto seria preciso para comparações cruzadas, como aⁿbⁿcⁿ.`,
      `Correta. Para casar cada fechamento com a abertura mais recente é preciso lembrar uma quantidade ilimitada de aberturas, na ordem inversa: isso é uma pilha.`,
      `Errada. O tamanho do alfabeto não define a classe. Um AFD tem a mesma limitação da expressão regular: número fixo de estados.`
    ] },

  { id: 'prog-p06', semana: 1, topico: 'Autômato de pilha', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Um protocolo de um laboratório de redes define que uma transmissão válida tem <b>n sinais de início</b> (<code>a</code>) seguidos de exatamente <b>n sinais de término</b> (<code>b</code>), com n ≥ 1, ou seja, a linguagem <b>aⁿbⁿ</b>. A equipe vai reconhecer as transmissões com um <b>autômato de pilha</b>.</p>
<p>Qual estratégia de uso da pilha reconhece essa linguagem?</p>`,
    alternativas: [
      `Empilhar um símbolo para cada <code>a</code> e outro para cada <code>b</code>, aceitando quando a pilha tiver altura par ao fim da entrada.`,
      `Empilhar um símbolo para cada <code>a</code>, desempilhar um para cada <code>b</code> e aceitar se a entrada acabar com a pilha de volta ao marcador <code>$</code>.`,
      `Guardar a quantidade de <code>a</code> lidos no estado atual e dispensar a pilha, pois a contagem cabe nos estados do autômato.`,
      `Desempilhar um símbolo para cada <code>a</code> e empilhar um para cada <code>b</code>, aceitando quando a pilha estiver cheia ao fim da entrada.`
    ],
    correta: 1,
    comentarios: [
      `Errada. Altura par só mostra que o total de símbolos é par; aceitaria aaab ou abab, que não têm a forma aⁿbⁿ.`,
      `Correta. A pilha conta os a; cada b cancela um a. Se sobra só o marcador $ quando a entrada termina, as quantidades são iguais.`,
      `Errada. O número de estados é fixo e n não tem limite. É por isso que aⁿbⁿ não é regular e precisa da pilha.`,
      `Errada. No início a pilha só tem o marcador, então não há o que desempilhar ao ler a. E pilha "cheia" não existe: ela não tem limite.`
    ] },

  { id: 'prog-p07', semana: 1, topico: 'Hierarquia de Chomsky', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>Uma equipe que projeta um formato de dados precisa escolher o reconhecedor mais simples para três partes do formato:</p>
<ul><li><b>Códigos de produto</b>: uma letra seguida de um ou mais dígitos.</li>
<li><b>Fórmulas</b>: expressões com parênteses balanceados, aninhados sem limite.</li>
<li><b>Lotes</b>: n marcas de entrada, depois n de conferência, depois n de saída (<b>aⁿbⁿcⁿ</b>).</li></ul>
<p>Com base na hierarquia de Chomsky, assinale a opção que classifica corretamente as três partes.</p>`,
    alternativas: [
      `Códigos são regulares; fórmulas são regulares; lotes são livres de contexto, pois uma pilha consegue comparar as três quantidades.`,
      `Códigos são livres de contexto; fórmulas são sensíveis ao contexto; lotes são recursivamente enumeráveis, pois exigem contagem.`,
      `Códigos são regulares; fórmulas são sensíveis ao contexto; lotes são livres de contexto, pois os lotes não têm aninhamento.`,
      `Códigos são regulares; fórmulas são livres de contexto; lotes são sensíveis ao contexto, pois comparam três quantidades entre si.`
    ],
    correta: 3,
    comentarios: [
      `Errada. Parênteses balanceados não são regulares (exigem pilha), e aⁿbⁿcⁿ não é livre de contexto: depois de casar os a com os b, a pilha já esvaziou e não há como conferir os c.`,
      `Errada. Tudo foi classificado um nível acima do necessário. Letra seguida de dígitos se resolve com memória fixa, portanto é regular.`,
      `Errada. As duas últimas estão trocadas: o aninhamento dos parênteses é livre de contexto, e a comparação de três quantidades é que pede sensível ao contexto.`,
      `Correta. Memória fixa basta para os códigos (regular); uma comparação aninhada pede pilha (livre de contexto); duas comparações ligadas, como em aⁿbⁿcⁿ, estão além da pilha (sensível ao contexto).`
    ] },

  { id: 'prog-p08', semana: 1, topico: 'Lema do bombeamento', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Ao revisar o projeto de um validador de entradas, uma equipe discutiu quais linguagens podem ser reconhecidas por um autômato finito e registrou as afirmações a seguir.</p>
<p>I. Toda linguagem com um número <b>finito</b> de cadeias é regular.</p>
<p>II. A linguagem <b>aⁿbⁿ</b> é regular, pois é descrita pela expressão regular <code>a*b*</code>.</p>
<p>III. O lema do bombeamento é usado para provar que uma linguagem <b>não</b> é regular.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: [`I e III, apenas.`, `I e II, apenas.`, `III, apenas.`, `I, II e III.`],
    correta: 0,
    comentarios: [
      `Correta. I: basta um autômato com um caminho para cada cadeia. III: o lema dá uma propriedade de toda linguagem regular; mostrar que ela falha prova que a linguagem não é regular. II é falsa.`,
      `Errada. II é falsa: <code>a*b*</code> aceita qualquer quantidade de a seguida de qualquer quantidade de b (por exemplo, aab), sem exigir quantidades iguais.`,
      `Errada. III é verdadeira, mas I também é: uma linguagem finita se reconhece listando as cadeias, sem precisar de memória ilimitada.`,
      `Errada. II é falsa. Igualar as quantidades de a e b exige contar sem limite, o que um autômato finito não faz.`
    ] },

  { id: 'prog-p09', semana: 1, topico: 'Autômato de pilha', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>Um sistema de telemetria envia cada mensagem <b>duas vezes seguidas</b>, na mesma ordem, para detectar erros: a transmissão válida tem a forma <b>ww</b> (por exemplo, <code>abbabb</code>). A equipe já tem um <b>autômato de pilha</b> que reconhece <b>wwᴿ</b> (a mensagem seguida do seu reverso, como <code>abbbba</code>) e pretende adaptá-lo para ww.</p>
<p>Qual é o diagnóstico correto?</p>`,
    alternativas: [
      `A adaptação funciona, pois ww e wwᴿ têm o mesmo comprimento e a pilha só precisa conferir se as duas metades têm exatamente o mesmo tamanho.`,
      `A adaptação não funciona, pois a pilha devolve os símbolos na ordem inversa; ww não é livre de contexto e pede um modelo mais poderoso.`,
      `A adaptação é desnecessária, pois ww é uma linguagem regular e um AFD com um estado por símbolo da mensagem já resolve o caso.`,
      `A adaptação não funciona, pois um autômato de pilha não consegue adivinhar o meio da cadeia, nem em ww nem em wwᴿ.`
    ],
    correta: 1,
    comentarios: [
      `Errada. Não basta conferir tamanhos: os símbolos precisam coincidir posição a posição, e a pilha entrega o último empilhado primeiro.`,
      `Correta. Em wwᴿ o primeiro símbolo da segunda metade casa com o topo da pilha. Em ww ele teria de casar com o fundo. A linguagem ww está fora das livres de contexto (é sensível ao contexto).`,
      `Errada. A mensagem w tem tamanho livre; um AFD precisaria lembrar w inteiro com um número fixo de estados.`,
      `Errada. O autômato de pilha é não determinístico e "adivinha" o meio abrindo ramos; é assim que ele reconhece wwᴿ. O obstáculo em ww é a ordem de saída da pilha.`
    ] }
);

// ---------- Semana 3: análise léxica e gramáticas ----------
window.DATA.programacao.questoes.push(
  { id: 'prog-p10', semana: 3, topico: 'Etapas do compilador', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma empresa mantém o compilador de uma linguagem própria, que hoje gera código para um <b>único processador</b>. Um cliente pediu suporte a um <b>segundo processador</b>, com outro conjunto de instruções. A <b>linguagem-fonte não muda</b>: mesma sintaxe e mesmas regras de tipos.</p>
<p>Qual parte do compilador precisa ser alterada?</p>`,
    alternativas: [
      `O backend (geração de código), pois é a parte que depende da máquina-alvo; as análises léxica, sintática e semântica são mantidas.`,
      `O analisador léxico, pois os tokens precisam ser redefinidos para cada processador em que o programa será executado.`,
      `O analisador sintático, pois a gramática da linguagem-fonte precisa refletir as instruções disponíveis no novo processador.`,
      `O frontend inteiro, pois as três análises dependem da máquina-alvo e apenas a geração de código pode ser reaproveitada.`
    ],
    correta: 0,
    comentarios: [
      `Correta. O frontend (léxico, sintático, semântico) depende só da linguagem-fonte. O backend traduz para a máquina-alvo, e é ele que muda.`,
      `Errada. Os tokens são definidos pela linguagem-fonte, que não mudou.`,
      `Errada. A gramática descreve o programa-fonte, não as instruções do processador.`,
      `Errada. Está invertido: o frontend é a parte independente da máquina e a geração de código é a dependente.`
    ] },

  { id: 'prog-p11', semana: 3, topico: 'Análise léxica', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Em uma escola técnica, um grupo testa o compilador que está construindo com a linha abaixo, escrita com um parêntese a menos:</p>
<pre>se ( nota &gt; 6 entao aprovado = 1</pre>
<p>O <b>analisador léxico</b> terminou sem acusar erro e entregou a lista de tokens. O grupo concluiu que o léxico está com defeito, já que a linha está errada.</p>
<p>Qual é o diagnóstico correto?</p>`,
    alternativas: [
      `O léxico está com defeito, pois cabe a ele conferir se cada parêntese aberto tem o fechamento correspondente.`,
      `O léxico está correto e o erro será acusado apenas pelo analisador semântico, pois a falta de um parêntese é uma incompatibilidade de tipos.`,
      `O léxico está com defeito, pois deveria ter descartado o token do parêntese aberto ao notar que ele não tem par.`,
      `O léxico está correto, pois cada lexema da linha é válido; a ordem dos tokens é conferida pelo analisador sintático, que acusará o erro.`
    ],
    correta: 3,
    comentarios: [
      `Errada. Casar parênteses exige pilha (linguagem livre de contexto). O léxico trata o código como linguagem regular e olha cada lexema isolado.`,
      `Errada. O semântico cuida de tipos e declarações. A estrutura da frase, incluindo parênteses, é assunto do sintático.`,
      `Errada. O léxico não corrige o programa nem conhece a estrutura; ele só classifica lexemas em tokens.`,
      `Correta. A linha é lexicamente certa e sintaticamente errada: todos os lexemas pertencem à linguagem, mas a sequência de tokens não segue a gramática.`
    ] },

  { id: 'prog-p12', semana: 3, topico: 'Análise léxica', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma equipe documenta a saída do analisador léxico de uma linguagem de scripts. Na <b>linha 7</b> do programa de teste aparece:</p>
<pre>preco = 42</pre>
<p>O léxico da equipe representa cada token como <b>〈tipo, valor, linha〉</b>. Assinale a opção que apresenta o token gerado para o lexema <code>42</code>.</p>`,
    alternativas: [
      `〈42, NUMERO, 7〉, pois o lexema ocupa a posição do tipo e a classe à qual ele pertence fica no campo de valor.`,
      `〈IDENTIFICADOR, 42, 7〉, pois todo lexema que aparece do lado direito de uma atribuição é classificado como identificador.`,
      `〈NUMERO, 42, 7〉, pois o tipo é a classe do lexema, o valor é o texto lido e a linha indica onde ele apareceu.`,
      `〈NUMERO, preco, 7〉, pois o campo de valor guarda o nome da variável que vai receber o número na atribuição.`
    ],
    correta: 2,
    comentarios: [
      `Errada. Os campos estão trocados: o tipo é a classe (NUMERO) e o valor é o lexema (42).`,
      `Errada. O tipo vem do padrão que o lexema casa (dígitos formam um número), não da posição na frase. O léxico nem sabe o que é uma atribuição.`,
      `Correta. Lexema é o texto (42); tipo de token é a classe (NUMERO); o token junta tipo, valor e linha.`,
      `Errada. preco é outro lexema, com seu próprio token 〈IDENTIFICADOR, preco, 7〉. Relacionar os dois é trabalho das etapas seguintes.`
    ] },

  { id: 'prog-p13', semana: 3, topico: 'Análise léxica', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Dois grupos implementaram o analisador léxico da mesma linguagem, em que identificadores começam com letra. Para a entrada <code>2x</code>, o léxico do <b>grupo A</b> acusa <b>erro léxico</b>. O léxico do <b>grupo B</b> emite os tokens <b>NUMERO(2)</b> e <b>IDENTIFICADOR(x)</b>, e o programa só é rejeitado depois, pelo <b>analisador sintático</b>.</p>
<p>Qual avaliação das duas implementações é correta?</p>`,
    alternativas: [
      `Só o grupo A está correto, pois toda sequência de caracteres que não forma um único token precisa ser rejeitada já na etapa de análise léxica.`,
      `As duas são aceitáveis, pois o que conta como erro léxico depende de como os padrões dos tokens foram definidos em cada implementação.`,
      `Só o grupo B está correto, pois o analisador léxico não pode acusar erros; essa função cabe apenas ao analisador sintático.`,
      `Nenhuma está correta, pois <code>2x</code> é um erro semântico e deve ser detectado com a consulta à tabela de símbolos.`
    ],
    correta: 1,
    comentarios: [
      `Errada. Não existe essa regra. Separar 2x em dois tokens válidos é uma leitura legítima; o erro aparece na etapa seguinte.`,
      `Correta. Erros léxicos dependem da implementação: A definiu um padrão que trata "dígito colado em letra" como inválido; B deixou a sequência de tokens para o sintático julgar. Nos dois casos o programa é rejeitado.`,
      `Errada. O léxico acusa erro quando encontra um símbolo ou lexema que não casa com nenhum padrão.`,
      `Errada. Erro semântico envolve significado (declaração, tipos). Aqui o problema é a forma do texto ou a ordem dos tokens.`
    ] },

  { id: 'prog-p14', semana: 3, topico: 'Gramáticas', dificuldade: 'fácil', formato: 'codigo',
    enunciado: `<p>Uma equipe descreveu o formato de um sinal de sincronização com a gramática abaixo, em que <b>S</b> é a variável inicial e <b>ε</b> é a cadeia vazia:</p>
<pre>S → aS | bA
A → bA | ε</pre>
<p>Qual das cadeias a seguir é <b>gerada</b> por essa gramática?</p>`,
    alternativas: [
      `<code>aabb</code>, pela derivação S ⇒ aS ⇒ aaS ⇒ aabA ⇒ aabbA ⇒ aabb.`,
      `<code>aba</code>, pela derivação S ⇒ aS ⇒ abA ⇒ abaS ⇒ aba.`,
      `<code>aaa</code>, pela derivação S ⇒ aS ⇒ aaS ⇒ aaaS ⇒ aaaA ⇒ aaa.`,
      `<code>bab</code>, pela derivação S ⇒ bA ⇒ baS ⇒ babA ⇒ bab.`
    ],
    correta: 0,
    comentarios: [
      `Correta. S gera zero ou mais a e depois obriga um b; A gera zero ou mais b e termina com ε. A linguagem é "vários a seguidos de pelo menos um b".`,
      `Errada. Depois do primeiro b a derivação está em A, e A só gera b ou ε. Não existe regra A → aS.`,
      `Errada. S não tem regra que termine sem passar por bA, então toda cadeia gerada tem pelo menos um b. Não existe S → ε.`,
      `Errada. Depois de um b não há como voltar a gerar a: A não tem regra com a.`
    ] },

  { id: 'prog-p15', semana: 3, topico: 'Ambiguidade e precedência', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>Uma startup criou uma calculadora de preços com a gramática <code>E → E + E | E * E | num</code>. Para a entrada <code>2 + 3 * 4</code>, o sistema devolve <b>14</b> em um servidor e <b>20</b> em outro, pois cada versão do analisador monta uma <b>árvore sintática diferente</b> para a mesma cadeia.</p>
<p>Qual medida corrige a causa do problema?</p>`,
    alternativas: [
      `Exigir que o usuário escreva parênteses em toda operação, pois a gramática atual está correta e o defeito está apenas nas entradas digitadas no sistema.`,
      `Trocar a ordem das alternativas para <code>E → E * E | E + E | num</code>, pois a regra escrita primeiro passa a ter a maior precedência.`,
      `Mover a decisão para o analisador léxico, pois ele pode emitir o token da multiplicação antes do token da soma.`,
      `Reescrever a gramática em níveis, com EXPR para a soma, TERM para a multiplicação e FACTOR para os números, pois isso deixa uma única árvore.`
    ],
    correta: 3,
    comentarios: [
      `Errada. Trata o sintoma. A gramática é ambígua: a mesma cadeia tem duas árvores, e isso é um defeito da gramática.`,
      `Errada. A ordem das alternativas não altera o conjunto de árvores possíveis; a gramática continua ambígua.`,
      `Errada. O léxico entrega os tokens na ordem em que aparecem no texto. Precedência é estrutura, definida pela gramática.`,
      `Correta. Com EXPR → EXPR + TERM | TERM, TERM → TERM * FACTOR | FACTOR, FACTOR → num, a multiplicação fica mais funda na árvore e é calculada antes: só resta a árvore que dá 14.`
    ] },

  { id: 'prog-p16', semana: 3, topico: 'Autômato de pilha', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Um grupo de pesquisa tem a <b>gramática livre de contexto</b> de uma linguagem de consultas e quer obter um <b>autômato de pilha equivalente</b>, que aceite exatamente as cadeias geradas pela gramática. O autômato começa empilhando o marcador <code>$</code> e a variável inicial <b>S</b>.</p>
<p>Como o autômato deve usar a pilha a partir daí?</p>`,
    alternativas: [
      `Se o topo é uma variável, troca-a pelo lado direito de uma de suas regras; se é um terminal, compara-o com a entrada e desempilha.`,
      `Se o topo é uma variável, compara-a com a entrada e desempilha; se é um terminal, troca-o pelo lado direito de uma das regras da gramática.`,
      `Empilha cada símbolo lido da entrada e, ao final, compara o conteúdo da pilha com o lado direito da regra da variável inicial.`,
      `Empilha uma cópia de S para cada símbolo lido da entrada e aceita a cadeia quando a pilha tiver a altura da entrada.`
    ],
    correta: 0,
    comentarios: [
      `Correta. A pilha guarda o que ainda falta derivar. Variável no topo: aplica uma regra (sem ler a entrada). Terminal no topo: tem de ser igual ao próximo símbolo da entrada. Aceita ao chegar em $ com a entrada consumida.`,
      `Errada. Está invertido: variáveis não aparecem na entrada, então não há o que comparar; terminais não têm regras.`,
      `Errada. Isso só copia a entrada para a pilha (invertida) e não simula a derivação, que pode aplicar muitas regras.`,
      `Errada. Contar símbolos não verifica a estrutura da cadeia; aceitaria qualquer entrada.`
    ] }
);

// ---------- Semana 4: DSL e características de linguagens ----------
window.DATA.programacao.questoes.push(
  { id: 'prog-p17', semana: 4, topico: 'Linguagens de domínio específico', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma seguradora quer que seus <b>analistas de risco</b>, que não são programadores, escrevam e revisem as regras de cálculo de apólices, hoje codificadas em Java pela equipe de TI. As regras usam sempre o <b>mesmo vocabulário</b> (cliente, faixa etária, sinistro, desconto) e não exigem recursos gerais como interface gráfica ou acesso a rede.</p>
<p>Qual escolha de linguagem é a mais adequada para as regras?</p>`,
    alternativas: [
      `Uma linguagem de propósito geral mais recente, pois ela atende a todos os problemas e dispensa os analistas de aprender algo novo.`,
      `Uma linguagem de domínio específico (DSL), pois ela usa os termos do negócio e restringe o que se escreve ao que o domínio precisa.`,
      `Uma linguagem de montagem, pois a proximidade com o processador reduz os erros de interpretação das regras do negócio.`,
      `Uma linguagem de propósito geral com mais bibliotecas, pois a quantidade de recursos disponíveis facilita a leitura por não programadores.`
    ],
    correta: 1,
    comentarios: [
      `Errada. Trocar uma linguagem geral por outra mantém o problema: os analistas continuam sem conseguir ler e escrever as regras.`,
      `Correta. DSL foca em um domínio: é menos geral, mas mais legível e mais fácil de escrever para os especialistas daquele domínio (como SQL para consultas).`,
      `Errada. Linguagem de montagem é a de menor nível de abstração, a mais distante do vocabulário do negócio.`,
      `Errada. Mais recursos gerais aumentam o que o leitor precisa conhecer; não aproximam a linguagem do domínio.`
    ] },

  { id: 'prog-p18', semana: 4, topico: 'Características de linguagens', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Uma fintech adotou uma linguagem que <b>converte tipos automaticamente</b> e não verifica tipos antes da execução. Escrever código ficou rápido, mas em produção uma soma entre um valor monetário e um texto foi executada <b>sem nenhum aviso</b> e gerou saldos errados.</p>
<p>Com base nos critérios de avaliação de linguagens (legibilidade, redigibilidade, confiabilidade e custo), qual é o diagnóstico correto?</p>`,
    alternativas: [
      `A linguagem perdeu em redigibilidade, pois as conversões automáticas obrigam o programador a escrever mais código para cada operação.`,
      `A linguagem perdeu em legibilidade, pois o defeito foi causado por nomes de variáveis pouco claros, e não pelo tratamento dos tipos.`,
      `A linguagem ganhou em redigibilidade e perdeu em confiabilidade, pois sem verificação de tipos o erro só aparece em execução, ou nem aparece.`,
      `A linguagem ganhou em confiabilidade, pois ao converter os tipos ela evita que o programa seja interrompido por um erro.`
    ],
    correta: 2,
    comentarios: [
      `Errada. É o contrário: conversão automática reduz o que se escreve, por isso a redigibilidade aumentou.`,
      `Errada. O cenário aponta a conversão de tipos como causa; nada indica problema de nomes.`,
      `Correta. Confiabilidade é o programa fazer o que foi especificado em todas as condições, e a verificação de tipos é um dos fatores. A facilidade de escrever foi paga com erros silenciosos.`,
      `Errada. Não interromper não é ser confiável. O programa continuou e produziu um resultado errado, que é a pior falha.`
    ] },

  { id: 'prog-p19', semana: 4, topico: 'Linguagens de domínio específico', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Uma equipe de <b>três pessoas</b> precisa entregar em <b>um mês</b> uma DSL para descrever rotinas de irrigação de uma fazenda. Todo o sistema já é escrito em <b>Python</b>, e a equipe não tem experiência em construir analisadores léxicos e sintáticos. Entre as diretrizes de projeto de DSL de <b>Karsai et al.</b> está a de reutilizar linguagens e definições existentes sempre que possível.</p>
<p>Com base nessa diretriz, qual decisão é a mais adequada?</p>`,
    alternativas: [
      `Criar uma DSL externa, pois uma sintaxe própria dispensa a construção de analisador léxico e de analisador sintático.`,
      `Criar uma DSL externa, pois apenas uma linguagem com compilador próprio pode ser considerada de domínio específico.`,
      `Criar uma DSL interna em Python, pois isso obriga a equipe a escrever um novo compilador, o que aumenta o controle da equipe sobre a sintaxe final.`,
      `Criar uma DSL interna em Python, pois ela reaproveita o analisador e as ferramentas da linguagem hospedeira e reduz o esforço de construção.`
    ],
    correta: 3,
    comentarios: [
      `Errada. É o contrário: a DSL externa tem sintaxe própria e por isso exige construir léxico, sintático e o restante do tradutor.`,
      `Errada. DSL interna também é DSL: ela é expressa com os recursos de uma linguagem hospedeira.`,
      `Errada. A decisão está certa, a justificativa não: a DSL interna existe justamente para não escrever um compilador novo.`,
      `Correta. Com prazo curto, equipe pequena e sistema já em Python, reutilizar a hospedeira segue a diretriz e elimina o trabalho de construir o frontend. O custo é ficar limitado à sintaxe do Python.`
    ] }
);

// ---------- Semana 5: análise sintática ----------
window.DATA.programacao.questoes.push(
  { id: 'prog-p20', semana: 5, topico: 'Parser descendente recursivo', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma equipe vai escrever à mão o analisador sintático de uma linguagem de comandos para drones. A gramática é pequena, por exemplo <code>S → a S b | a b</code>, e a equipe escolheu a técnica de <b>análise descendente recursiva</b>.</p>
<p>Assinale a opção que descreve como a gramática é transformada em código nessa técnica.</p>`,
    alternativas: [
      `Cada não terminal vira uma função; no corpo, cada terminal vira uma comparação com o token atual e cada não terminal vira uma chamada de função.`,
      `Cada terminal vira uma função; no corpo, cada não terminal vira uma comparação com o token atual, e a pilha de chamadas do programa não é utilizada.`,
      `Cada regra vira uma linha de uma tabela de estados, e um laço único empilha tokens e os reduz das folhas até a raiz da árvore.`,
      `Cada não terminal vira uma expressão regular, e o analisador léxico passa a reconhecer sozinho toda a estrutura do programa.`
    ],
    correta: 0,
    comentarios: [
      `Correta. Uma função por não terminal; terminal é conferido com comparar/match (que avança para o próximo token); não terminal é chamada, inclusive recursiva. A árvore é montada da raiz para as folhas.`,
      `Errada. Está invertido. Terminais são tokens a conferir, não funções, e a recursão usa a pilha de chamadas.`,
      `Errada. Essa é a descrição da análise ascendente (shift-reduce), não da descendente recursiva.`,
      `Errada. Uma gramática livre de contexto como aⁿbⁿ não cabe em expressão regular; por isso existe o analisador sintático.`
    ] },

  { id: 'prog-p21', semana: 5, topico: 'Parser descendente recursivo', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>Um grupo implementou o parser descendente recursivo abaixo. <code>comparar(t)</code> confere se o token atual é <code>t</code> e avança; se não for, acusa erro. Depois de <code>S()</code>, a entrada precisa ter acabado.</p>
<pre>S(): comparar('a'); A(); comparar('b')

A(): se token == 'c':
         comparar('c'); comparar('d'); A(); comparar('e')
     senão:
         comparar('f')</pre>
<p>Qual das cadeias a seguir é <b>aceita</b> por esse parser?</p>`,
    alternativas: [
      `<code>acdfb</code>, pois depois de <code>c d</code> a função A reconhece <code>f</code> e retorna para S.`,
      `<code>acdeb</code>, pois depois de <code>c d</code> a função A pode retornar sem consumir nenhum token.`,
      `<code>acdfeb</code>, pois A consome <code>c d</code>, chama A para o <code>f</code> e depois confere o <code>e</code>.`,
      `<code>afeb</code>, pois A reconhece <code>f</code> e o <code>e</code> é conferido antes do <code>b</code> final.`
    ],
    correta: 2,
    comentarios: [
      `Errada. Quem entrou pelo ramo do c precisa fechar com e. Depois de c d f, o parser espera e e encontra b.`,
      `Errada. A não tem alternativa vazia: depois de c d, a chamada interna de A exige c ou f, e o token é e.`,
      `Correta. S: a. A (ramo c): c, d, A interno (ramo senão): f, depois e. De volta a S: b. Corresponde a S → aAb, A → cdAe | f.`,
      `Errada. O e só é consumido no ramo que começou com c d. Aqui A consome só f, e S espera b, mas encontra e.`
    ] },

  { id: 'prog-p22', semana: 5, topico: 'LL(1), FIRST e FOLLOW', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Uma equipe transformou a regra <code>E → E + T | T</code> diretamente em uma função de um parser descendente recursivo. No primeiro teste, o programa <b>estourou a pilha de chamadas</b> sem consumir nenhum token: a função <code>E()</code> começa chamando <code>E()</code>.</p>
<p>Qual correção resolve a causa do problema e mantém a mesma linguagem?</p>`,
    alternativas: [
      `Aumentar o limite da pilha de chamadas, pois expressões longas exigem mais níveis de recursão do que o padrão permite.`,
      `Reescrever como <code>E → T E'</code> e <code>E' → + T E' | ε</code>, pois isso elimina a recursão à esquerda sem mudar a linguagem.`,
      `Reescrever como <code>E → T + E + T</code>, pois colocar T no início da regra impede que a função chame a si mesma.`,
      `Fatorar a regra como <code>E → E X</code> e <code>X → + T | ε</code>, pois o prefixo comum das alternativas é a causa do laço.`
    ],
    correta: 1,
    comentarios: [
      `Errada. Trata o sintoma. A recursão não consome entrada, então é infinita com qualquer tamanho de pilha.`,
      `Correta. A → Aα | β vira A → βA', A' → αA' | ε. Aqui α é "+ T" e β é "T". A linguagem continua sendo T + T + … + T.`,
      `Errada. Essa regra muda a linguagem (obriga pelo menos dois sinais de +) e não tem caso base: nunca termina de derivar.`,
      `Errada. Fatoração resolve prefixo comum, mas E → E X continua começando por E: a recursão à esquerda permanece.`
    ] },

  { id: 'prog-p23', semana: 5, topico: 'LL(1), FIRST e FOLLOW', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Na linguagem de automação de uma fábrica, o comando condicional tem duas formas:</p>
<pre>CMD → se COND entao CMD
    | se COND entao CMD senao CMD</pre>
<p>O parser descendente da equipe decide a regra olhando <b>apenas o próximo token</b>. Ao encontrar <code>se</code>, ele não consegue escolher entre as duas alternativas, pois ambas começam igual.</p>
<p>Qual correção deixa a gramática adequada a esse parser?</p>`,
    alternativas: [
      `Eliminar a recursão à esquerda, pois a variável CMD aparece no lado direito das duas alternativas e provoca um laço.`,
      `Passar o reconhecimento do comando para o analisador léxico, pois <code>se</code>, <code>entao</code> e <code>senao</code> são palavras reservadas.`,
      `Remover a alternativa com <code>senao</code>, pois uma gramática LL(1) não admite variáveis com mais de uma regra.`,
      `Fatorar o prefixo comum: <code>CMD → se COND entao CMD RESTO</code> e <code>RESTO → senao CMD | ε</code>, adiando a escolha.`
    ],
    correta: 3,
    comentarios: [
      `Errada. Não há recursão à esquerda: as alternativas começam com o terminal se, não com CMD.`,
      `Errada. O léxico reconhece as palavras, mas a estrutura aninhada do comando é livre de contexto e fica com o sintático.`,
      `Errada. LL(1) admite várias regras por variável, desde que não disputem o mesmo token. E remover a regra mudaria a linguagem.`,
      `Correta. A → αβ1 | αβ2 vira A → αA', A' → β1 | β2. A decisão passa para depois do trecho comum, quando o próximo token (senao ou outro) já a resolve.`
    ] },

  { id: 'prog-p24', semana: 5, topico: 'Análise ascendente', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>Uma empresa de ferramentas de desenvolvimento tem uma gramática de expressões com <b>recursão à esquerda</b> (<code>E → E - T | T</code>), escolhida porque representa diretamente a associatividade à esquerda da subtração. A equipe <b>não quer reescrever a gramática</b> e precisa decidir entre um parser <b>descendente recursivo</b> e um parser <b>ascendente (LR)</b> gerado por ferramenta.</p>
<p>Qual é a decisão mais adequada?</p>`,
    alternativas: [
      `Usar o parser ascendente, pois ele empilha tokens (shift) e reduz pelo lado direito das regras, das folhas à raiz, e aceita recursão à esquerda.`,
      `Usar o parser descendente recursivo, pois ele monta a árvore da raiz às folhas e por isso lida com recursão à esquerda sem ajustes.`,
      `Usar o parser ascendente, pois ele escolhe a regra olhando o próximo token antes de ler o lado direito, exatamente como exige a recursão à esquerda.`,
      `Usar qualquer um dos dois, pois a recursão à esquerda só afeta o analisador léxico e é indiferente para o analisador sintático.`
    ],
    correta: 0,
    comentarios: [
      `Correta. O LR só decide reduzir depois de ter visto o lado direito inteiro na pilha, então E → E - T não causa laço. O descendente exigiria reescrever a gramática.`,
      `Errada. No descendente, a função E chamaria E antes de consumir qualquer token: laço infinito.`,
      `Errada. A decisão está certa, mas a justificativa descreve o parser descendente (preditivo). O ascendente decide depois de ler o lado direito.`,
      `Errada. O léxico nem usa a gramática livre de contexto. A recursão à esquerda é problema específico da análise descendente.`
    ] }
);

// ---------- Semana 6: árvore sintática abstrata e expressões ----------
window.DATA.programacao.questoes.push(
  { id: 'prog-p25', semana: 6, topico: 'AST e percursos', dificuldade: 'fácil', formato: 'afirmativas',
    enunciado: `<p>Uma equipe que desenvolve um interpretador de fórmulas para planilhas decidiu que o parser devolverá uma <b>árvore sintática abstrata (AST)</b> em vez da árvore sintática completa. Durante a revisão do projeto, foram feitas as afirmações a seguir.</p>
<p>I. A AST não precisa de nós para os parênteses, pois a forma da árvore já registra o agrupamento.</p>
<p>II. Na AST de uma expressão, os nós internos são operadores e as folhas são valores.</p>
<p>III. Na AST de <code>2 + 3 * 4</code>, a raiz é o operador <code>*</code>, pois ele é calculado primeiro.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: [`I, apenas.`, `II e III, apenas.`, `I e II, apenas.`, `I, II e III.`],
    correta: 2,
    comentarios: [
      `Errada. I é verdadeira, mas II também: operadores ficam nos nós internos e números ou identificadores ficam nas folhas.`,
      `Errada. III é falsa (a raiz é +) e I, que é verdadeira, ficou de fora.`,
      `Correta. I e II descrevem a AST: só o que tem significado, com operadores acima dos operandos. III é falsa: o operador calculado primeiro fica mais fundo; a raiz é o +, calculado por último.`,
      `Errada. III é falsa. O operador mais perto da raiz é o último a ser calculado; em 2 + 3 * 4 a raiz é +.`
    ] },

  { id: 'prog-p26', semana: 6, topico: 'Construção da AST', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>O parser de uma calculadora científica usa a gramática abaixo e cria um nó de AST para cada operador:</p>
<pre>EXPR   → EXPR + TERM | TERM
TERM   → TERM * FACTOR | FACTOR
FACTOR → num</pre>
<p>Escrevendo cada nó como <code>operador(filho esquerdo, filho direito)</code>, qual AST o parser produz para a entrada <code>2 + 3 * 4 + 5</code>?</p>`,
    alternativas: [
      `<code>+(2, +(*(3, 4), 5))</code>, pois a soma associa à direita e a multiplicação fica no meio da árvore.`,
      `<code>+(+(2, *(3, 4)), 5)</code>, pois a multiplicação fica mais funda e as somas associam à esquerda.`,
      `<code>+(*(+(2, 3), 4), 5)</code>, pois os operadores são agrupados na ordem em que aparecem.`,
      `<code>*(+(2, 3), +(4, 5))</code>, pois a multiplicação é o operador central e vira a raiz.`
    ],
    correta: 1,
    comentarios: [
      `Errada. O valor seria o mesmo, mas a regra EXPR → EXPR + TERM é recursiva à esquerda: a primeira soma fica no filho esquerdo da segunda.`,
      `Correta. TERM é chamado mais fundo, então 3 * 4 vira um nó só. Depois, EXPR + TERM acumula à esquerda: (2 + 3*4) + 5. Resultado: 19.`,
      `Errada. Agrupar na ordem de leitura ignora a precedência: daria (2 + 3) * 4 + 5 = 25.`,
      `Errada. Isso corresponde a (2 + 3) * (4 + 5) = 45. O operador de maior precedência fica longe da raiz, não nela.`
    ] },

  { id: 'prog-p27', semana: 6, topico: 'Notação polonesa reversa', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>Uma calculadora de bolso trabalha com <b>notação polonesa reversa</b>, avaliada com uma pilha. O compilador da calculadora recebe <code>(8 - 2) * 3</code>, monta a AST <code>*(-(8, 2), 3)</code> e gera a saída percorrendo a árvore em <b>pós-ordem</b> (filho esquerdo, filho direito, nó).</p>
<p>Qual é a sequência gerada e o valor obtido ao avaliá-la?</p>`,
    alternativas: [
      `<code>* - 8 2 3</code>, com valor 18, pois a pós-ordem visita o nó antes dos seus dois filhos.`,
      `<code>8 - 2 * 3</code>, com valor 2, pois a pós-ordem visita o nó entre os seus dois filhos.`,
      `<code>8 2 3 - *</code>, com valor −8, pois os operadores vão ao final na ordem inversa da leitura.`,
      `<code>8 2 - 3 *</code>, com valor 18, pois cada operador aparece logo depois dos seus dois operandos.`
    ],
    correta: 3,
    comentarios: [
      `Errada. Nó antes dos filhos é pré-ordem (notação prefixa), não pós-ordem.`,
      `Errada. Nó entre os filhos é o percurso em ordem, que devolve a expressão infixa sem os parênteses e perde o agrupamento.`,
      `Errada. Essa sequência calcula 2 − 3 = −1 e depois 8 × (−1) = −8: é a expressão 8 * (2 − 3), outra árvore.`,
      `Correta. Pós-ordem: 8, 2, −, 3, *. Na pilha: empilha 8 e 2; o − desempilha os dois e empilha 6; empilha 3; o * dá 18.`
    ] },

  { id: 'prog-p28', semana: 6, topico: 'Ambiguidade e precedência', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>O interpretador de uma startup de finanças calcula <code>10 - 4 - 3</code> e devolve <b>9</b>, quando o esperado é <b>3</b>. A função do parser para a subtração lê o primeiro operando, e, ao encontrar <code>-</code>, <b>chama a si mesma para analisar todo o restante</b> da expressão antes de montar o nó. A potência (<code>2 ^ 3 ^ 2</code>), feita do mesmo jeito, dá o resultado esperado, <b>512</b>.</p>
<p>Qual é o diagnóstico correto e a correção adequada?</p>`,
    alternativas: [
      `A subtração está associando à direita, como 10 − (4 − 3); a função deve acumular o nó em um laço, usando o nó já montado como filho esquerdo.`,
      `A subtração está com precedência menor que a da potência; a função da subtração deve ser chamada mais fundo na gramática do que a função da potência.`,
      `A subtração está associando à esquerda, como (10 − 4) − 3; a função deve recursar antes de montar o nó, como é feito na potência.`,
      `O analisador léxico está lendo <code>- 3</code> como um número negativo; os tokens de sinal e de subtração devem ser separados.`
    ],
    correta: 0,
    comentarios: [
      `Correta. Recursar antes de montar associa à direita: 10 − (4 − 3) = 9. Serve para a potência (2 ^ (3 ^ 2) = 512), não para a subtração. Acumulando em laço, monta-se (10 − 4) − 3 = 3.`,
      `Errada. A expressão só tem subtrações; precedência entre operadores diferentes não entra no cálculo. O defeito é de associatividade.`,
      `Errada. Está invertido: (10 − 4) − 3 daria 3, que é o resultado esperado, e a função já recursa antes de montar.`,
      `Errada. Com − 3 lido como número, faltaria um operador entre 4 e −3 e haveria erro sintático, não o valor 9.`
    ] }
);

// ---------- Semana 7: análise semântica ----------
window.DATA.programacao.questoes.push(
  { id: 'prog-p29', semana: 7, topico: 'Análise semântica', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Em uma linguagem que <b>exige declaração</b> de variáveis antes do uso, um estudante compilou o programa abaixo. A variável <code>y</code> <b>não foi declarada</b> em nenhum ponto.</p>
<pre>inteiro x;
x = y + 1;</pre>
<p>Em qual etapa do compilador o erro é detectado e por quê?</p>`,
    alternativas: [
      `Na análise léxica, pois <code>y</code> não casa com o padrão de nenhum token conhecido pela linguagem.`,
      `Na análise semântica, pois tokens e estrutura estão corretos e só a tabela de símbolos mostra que <code>y</code> não existe.`,
      `Na análise sintática, pois a gramática da linguagem lista os nomes das variáveis que cada programa pode utilizar.`,
      `Na geração de código, pois só ao reservar memória o compilador percebe que falta um endereço para <code>y</code>.`
    ],
    correta: 1,
    comentarios: [
      `Errada. y é um identificador perfeitamente válido para o léxico, que olha cada lexema isolado.`,
      `Correta. Saber se y foi declarada depende de outro ponto do programa. O semântico percorre a AST, registra as declarações na tabela de símbolos e acusa o uso de um nome ausente.`,
      `Errada. x = y + 1; segue a gramática de uma atribuição. Uma gramática livre de contexto não consegue ligar uso e declaração.`,
      `Errada. A geração de código só acontece depois que o programa passou pelas verificações do frontend.`
    ] },

  { id: 'prog-p30', semana: 7, topico: 'Análise semântica', dificuldade: 'média', formato: 'afirmativas',
    enunciado: `<p>Uma equipe está implementando o analisador semântico de uma linguagem com <b>verificação estática</b> de tipos. Para alinhar o projeto, os integrantes registraram as afirmações a seguir.</p>
<p>I. A tabela de símbolos guarda um registro para <b>cada ocorrência</b> de um identificador no programa.</p>
<p>II. Com verificação estática, somar um número com um valor lógico é acusado <b>em compilação</b>, antes de o programa rodar.</p>
<p>III. Um <code>break</code> fora de laço é um erro <b>semântico</b>: a frase é aceita pela gramática, mas não faz sentido naquele ponto.</p>
<p>É correto o que se afirma em</p>`,
    alternativas: [`I e II, apenas.`, `III, apenas.`, `II e III, apenas.`, `I, II e III.`],
    correta: 2,
    comentarios: [
      `Errada. I é falsa: a tabela tem um registro por identificador declarado (nome, tipo, escopo), consultado a cada ocorrência.`,
      `Errada. III é verdadeira, mas II também: estática quer dizer verificada em compilação, como em C e Java.`,
      `Correta. II descreve a verificação estática (a dinâmica só acusaria em execução, como em Python). III é um dos erros semânticos clássicos. I confunde registro por identificador com registro por ocorrência.`,
      `Errada. I é falsa. Se x aparece dez vezes, a tabela continua com um único registro de x.`
    ] },

  { id: 'prog-p31', semana: 7, topico: 'Tradução dirigida por sintaxe', dificuldade: 'difícil', formato: 'multipla',
    enunciado: `<p>Em um compilador didático, a equipe anota os nós da árvore com atributos. Há dois casos em discussão:</p>
<ul><li><b>Caso 1</b>: o tipo do nó <code>a + b</code> é calculado a partir dos tipos dos nós <code>a</code> e <code>b</code>.</li>
<li><b>Caso 2</b>: na declaração <code>inteiro a, b</code>, o tipo <code>inteiro</code> é repassado para a lista de nomes, que fica ao lado dele na árvore.</li></ul>
<p>Com base na tradução dirigida por sintaxe, assinale a opção que classifica corretamente os atributos.</p>`,
    alternativas: [
      `Os dois casos usam atributo sintetizado, pois toda informação de tipo é calculada das folhas em direção à raiz da árvore.`,
      `O caso 1 usa atributo herdado, pois o nó recebe os tipos dos filhos; o caso 2 usa sintetizado, pois o tipo é produzido pela declaração.`,
      `Os dois casos usam atributo herdado, pois em ambos o valor do atributo vem de outro nó da árvore, e não do próprio nó.`,
      `O caso 1 usa atributo sintetizado, pois o valor sobe dos filhos; o caso 2 usa herdado, pois o valor vem do nó irmão ou do pai.`
    ],
    correta: 3,
    comentarios: [
      `Errada. No caso 2 o tipo não sobe das folhas: ele sai de um nó (inteiro) e é levado para os nós vizinhos da lista.`,
      `Errada. Está invertido. Receber dos filhos é a definição de sintetizado; receber do pai ou do irmão é herdado.`,
      `Errada. Todo atributo calculado depende de outros nós. O que distingue é a direção: dos filhos (sintetizado) ou do pai/irmão (herdado).`,
      `Correta. Verificação de tipos de expressões é sintetizada (num + num dá num). Distribuir o tipo de uma declaração pelos nomes é o exemplo típico de atributo herdado.`
    ] }
);

// ---------- Semana 8: geração de código ----------
window.DATA.programacao.questoes.push(
  { id: 'prog-p32', semana: 8, topico: 'Tradutor, compilador e transpilador', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma startup escreve seu sistema web em uma linguagem de alto nível com tipos. Antes da publicação, uma ferramenta lê esse código e produz <b>código-fonte em outra linguagem de alto nível</b>, que é a que os navegadores executam. A saída continua legível por pessoas e <b>não é código de máquina</b>.</p>
<p>Como essa ferramenta é classificada?</p>`,
    alternativas: [
      `Transpilador, pois traduz de uma linguagem de alto nível para outra linguagem de alto nível (fonte para fonte).`,
      `Compilador tradicional, pois toda ferramenta que traduz programas gera código de máquina para um processador.`,
      `Analisador léxico, pois a ferramenta apenas separa o texto do programa em tokens e os entrega ao navegador.`,
      `Interpretador, pois a ferramenta executa o programa linha a linha no momento em que o usuário abre a página.`
    ],
    correta: 0,
    comentarios: [
      `Correta. Tradutor é o termo geral. Compilador costuma gerar código de máquina ou intermediário; transpilador (source-to-source) gera outra linguagem de alto nível.`,
      `Errada. O enunciado diz que a saída não é código de máquina, e nem todo tradutor gera código de máquina.`,
      `Errada. O léxico é só a primeira etapa de um tradutor; aqui há tradução completa do programa.`,
      `Errada. A ferramenta não executa nada: ela produz outro programa, que será executado depois pelo navegador.`
    ] },

  { id: 'prog-p33', semana: 8, topico: 'Código de três endereços', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>O gerador de código de um compilador percorre a AST em pós-ordem e emite <b>código de três endereços</b>: cada instrução tem no máximo um operador, e cada operador binário recebe um <b>temporário novo</b>. A instrução a traduzir, com a precedência usual, é:</p>
<pre>x = a + b * c - d</pre>
<p>Qual sequência o gerador produz?</p>`,
    alternativas: [
      `<pre>t1 = a + b
t2 = t1 * c
t3 = t2 - d
x = t3</pre>`,
      `<pre>t1 = b * c
t2 = t1 - d
t3 = a + t2
x = t3</pre>`,
      `<pre>t1 = b * c
t2 = a + t1
t3 = t2 - d
x = t3</pre>`,
      `<pre>t1 = b * c
t2 = a + t1 - d
x = t2</pre>`
    ],
    correta: 2,
    comentarios: [
      `Errada. Calcula na ordem de leitura e ignora a precedência: equivale a ((a + b) * c) − d.`,
      `Errada. Aqui a soma e a subtração foram associadas à direita: a + ((b * c) − d). O valor coincide neste caso, mas a AST é (a + b*c) − d, e a pós-ordem emite a soma antes da subtração.`,
      `Correta. A AST é −(+(a, *(b, c)), d). Em pós-ordem: primeiro b * c, depois a soma, depois a subtração. Três operadores binários, três temporários.`,
      `Errada. A segunda instrução tem dois operadores e quatro operandos; código de três endereços admite só um operador por instrução.`
    ] },

  { id: 'prog-p34', semana: 6, topico: 'Notação polonesa reversa', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Os técnicos de uma fábrica usam uma calculadora de bancada que só aceita <b>notação polonesa reversa</b>, para não
precisar digitar parênteses. Um técnico precisa calcular <code>a * (b + c) / d</code>, com <code>*</code> e <code>/</code> avaliados da
esquerda para a direita.</p>
<p>Qual sequência ele deve digitar?</p>`,
    alternativas: [
      `<code>a b + c * d /</code>, pois os operandos são digitados na ordem em que aparecem e cada operador vai logo depois do seu par.`,
      `<code>a b c + * d /</code>, pois a soma fica entre os operandos b e c, e cada operador vem logo depois dos dois valores que usa.`,
      `<code>* a + b c / d</code>, pois na notação polonesa o operador é escrito antes dos seus operandos, o que dispensa os parênteses.`,
      `<code>a * b c + d /</code>, pois só a parte entre parênteses precisa ser reescrita, e o resto da expressão continua infixo.`
    ],
    correta: 1,
    comentarios: [
      `Errada. Essa sequência calcula (a + b) * c / d: a soma pegou a e b, e não b e c.`,
      `Correta. A AST é /(*(a, +(b, c)), d). Em pós-ordem: a, b, c, +, *, d, /. Na pilha, o + soma b e c, o * multiplica a pelo resultado e o / divide por d.`,
      `Errada. Operador antes dos operandos é a notação prefixa (polonesa), obtida pela pré-ordem. A reversa põe o operador depois.`,
      `Errada. Misturar infixo e pós-fixo não é uma notação válida: a pilha não saberia o que fazer com o * antes do segundo operando.`
    ] },

  { id: 'prog-p35', semana: 6, topico: 'Notação polonesa reversa', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>O interpretador de uma planilha guarda cada fórmula em <b>notação polonesa reversa</b> e a avalia com uma pilha: um
número é empilhado; um operador desempilha dois valores (o topo é o operando da direita), aplica a operação e empilha o resultado.</p>
<pre>6 2 4 + * 3 /</pre>
<p>Qual é o valor da fórmula e quantos elementos a pilha chega a ter ao mesmo tempo?</p>`,
    alternativas: [
      `Cerca de 0,083, com no máximo 2 elementos, pois na divisão o valor do topo é o dividendo: 3 ÷ 36.`,
      `Cerca de 5,33, com no máximo 2 elementos, pois o * é aplicado assim que existem dois números: (6 × 2 + 4) ÷ 3.`,
      `12, com no máximo 3 elementos, pois 6, 2 e 4 ficam empilhados até o + aparecer.`,
      `12, com no máximo 2 elementos, pois cada operador consome dois valores e a pilha nunca guarda mais que um par.`
    ],
    correta: 2,
    comentarios: [
      `Errada. O topo é o operando da direita: quando o / aparece, a pilha é [36, 3] e a conta é 36 ÷ 3.`,
      `Errada. Os operadores são aplicados na ordem em que aparecem na sequência. O primeiro é o +, que soma 2 e 4.`,
      `Correta. Pilha: [6] → [6, 2] → [6, 2, 4] → + → [6, 6] → * → [36] → [36, 3] → / → [12]. O máximo é 3, antes do +.`,
      `Errada. O valor está certo, mas a pilha chega a [6, 2, 4]: os números ficam empilhados até aparecer um operador.`
    ] },

  { id: 'prog-p36', semana: 6, topico: 'Notação polonesa reversa', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>No interpretador de uma DSL de automação, as expressões chegam ao avaliador como texto infixo, por exemplo
<code>t + 2 * (n - 1)</code>. Hoje o avaliador lê o texto da esquerda para a direita e erra várias contas. A equipe propõe que o parser
monte a AST, gere a <b>notação polonesa reversa</b> pela pós-ordem e só então avalie.</p>
<p>Qual justificativa sustenta essa proposta?</p>`,
    alternativas: [
      `Na polonesa reversa a ordem das operações já vem fixada pela árvore, e o avaliador só precisa de uma pilha.`,
      `A polonesa reversa é avaliada da direita para a esquerda, o que garante que a multiplicação seja sempre calculada antes da soma.`,
      `A polonesa reversa dispensa a pilha na avaliação, pois cada operador aparece logo ao lado dos operandos que usa.`,
      `A polonesa reversa elimina a necessidade de análise sintática, pois o texto infixo pode ser convertido nela caractere por caractere.`
    ],
    correta: 0,
    comentarios: [
      `Correta. A precedência e os parênteses são resolvidos uma vez, quando o parser monta a AST. A pós-ordem já sai na ordem de cálculo, e o avaliador só empilha e desempilha.`,
      `Errada. A sequência é lida da esquerda para a direita. A multiplicação vem primeiro porque a árvore a colocou mais funda, não pela direção da leitura.`,
      `Errada. A pilha é justamente o que a avaliação usa: ela guarda os valores até aparecer o operador.`,
      `Errada. Para gerar a polonesa reversa é preciso a AST, e a AST vem do analisador sintático. Precedência e parênteses não se resolvem caractere por caractere.`
    ] },

  { id: 'prog-p37', semana: 6, topico: 'Notação polonesa reversa', dificuldade: 'difícil', formato: 'codigo',
    enunciado: `<p>Ao depurar um compilador, uma desenvolvedora encontrou no log a pós-ordem da AST de uma expressão, sem a expressão
original:</p>
<pre>x 2 y * - 4 +</pre>
<p>Qual expressão infixa gerou essa árvore, considerando a precedência usual e operadores associativos à esquerda?</p>`,
    alternativas: [
      `<code>x - (2 * y + 4)</code>, pois o + é o último operador da sequência e por isso soma 4 ao produto antes da subtração.`,
      `<code>(x - 2) * y + 4</code>, pois x e 2 são os dois primeiros operandos e por isso são subtraídos primeiro.`,
      `<code>x - 2 * y + 4</code>, pois o * usa 2 e y, o − usa x e esse produto, e o + soma 4 ao resultado.`,
      `<code>x - 2 * (y + 4)</code>, pois os operadores aparecem na ordem inversa e o + é calculado antes do *.`
    ],
    correta: 2,
    comentarios: [
      `Errada. x − (2 * y + 4) gera <code>x 2 y * 4 + -</code>: o − seria o último. Na sequência dada, o último é o +, que é a raiz.`,
      `Errada. (x − 2) * y + 4 gera <code>x 2 - y * 4 +</code>: o − viria logo depois de x e 2.`,
      `Correta. Avaliando com a pilha: 2 * y, depois x − (2y), depois + 4. A raiz é o +, e a expressão é (x − 2 * y) + 4, escrita sem parênteses.`,
      `Errada. x − 2 * (y + 4) gera <code>x 2 y 4 + * -</code>. A sequência é lida na ordem em que está, não invertida.`
    ] },

  { id: 'prog-p38', semana: 8, topico: 'Código de três endereços', dificuldade: 'fácil', formato: 'multipla',
    enunciado: `<p>Uma empresa tem um compilador para a sua DSL de controle de máquinas que gera <b>código de três endereços</b> e só no
fim traduz esse código para o Assembly do microcontrolador atual. Agora a empresa vai trocar de microcontrolador, com outro conjunto de
instruções.</p>
<p>Qual decisão aproveita melhor a estrutura desse compilador?</p>`,
    alternativas: [
      `Reescrever o analisador léxico e o sintático, pois o código de três endereços é gerado a partir dos tokens do processador de destino.`,
      `Reescrever só a etapa que traduz o código de três endereços para o Assembly novo, pois esse código intermediário não depende do processador.`,
      `Gravar o código de três endereços direto no microcontrolador novo, pois ele já é a linguagem de máquina de qualquer processador.`,
      `Refazer o compilador inteiro, pois cada etapa usa os registradores do processador e nenhuma parte pode ser aproveitada.`
    ],
    correta: 1,
    comentarios: [
      `Errada. Léxico e sintático dependem da DSL, não do processador. Eles continuam iguais.`,
      `Correta. O código de três endereços é independente de arquitetura. Léxico, sintático, semântico e a geração do intermediário são reaproveitados; muda só o fim.`,
      `Errada. Código de três endereços é uma representação intermediária. Ele fica perto do Assembly, mas nenhum processador o executa diretamente.`,
      `Errada. Usar um intermediário independente de arquitetura serve justamente para não refazer tudo ao trocar de processador.`
    ] },

  { id: 'prog-p39', semana: 8, topico: 'Código de três endereços', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>O gerador de código de um compilador percorre a AST em pós-ordem e emite <b>código de três endereços</b>, com um
temporário novo para cada operador. Os operadores <code>*</code> e <code>/</code> têm a mesma precedência e são associativos à
esquerda, e a divisão é <b>inteira</b>. A instrução a traduzir é:</p>
<pre>y = (a - b) * (c + d) / e</pre>
<p>Qual sequência o gerador produz?</p>`,
    alternativas: [
      `<pre>t1 = a - b
t2 = t1 * c
t3 = t2 + d
t4 = t3 / e
y = t4</pre>`,
      `<pre>t1 = a - b
t2 = c + d
t3 = t2 / e
t4 = t1 * t3
y = t4</pre>`,
      `<pre>t1 = (a - b) * (c + d)
t2 = t1 / e
y = t2</pre>`,
      `<pre>t1 = a - b
t2 = c + d
t3 = t1 * t2
t4 = t3 / e
y = t4</pre>`
    ],
    correta: 3,
    comentarios: [
      `Errada. Ignora os parênteses de (c + d): calcula ((a − b) * c + d) / e.`,
      `Errada. Associa à direita: (a − b) * ((c + d) / e). Com divisão inteira o valor muda; por exemplo, com a − b = 3, c + d = 5 e e = 2 dá 3 × 2 = 6, e não 15 / 2 = 7.`,
      `Errada. A primeira instrução tem dois operadores e parênteses. No código de três endereços, cada instrução tem no máximo um operador.`,
      `Correta. A AST é /(*(−(a, b), +(c, d)), e). Em pós-ordem: a subtração, a soma, a multiplicação dos dois e, por último, a divisão por e.`
    ] },

  { id: 'prog-p40', semana: 8, topico: 'Código de três endereços', dificuldade: 'média', formato: 'multipla',
    enunciado: `<p>Na revisão do gerador de código intermediário de um compilador, um estagiário disse que o <b>código de três endereços</b>
"só serve para contas aritméticas com exatamente três operandos". A equipe precisa corrigir a afirmação antes de documentar o formato.</p>
<p>Qual descrição do código de três endereços está correta?</p>`,
    alternativas: [
      `Aceita também comparações, como <code>t5 = t1 &gt; t4</code>, e o menos unário, como <code>t2 = - t1</code>, que usa só dois endereços.`,
      `Aceita só operações aritméticas binárias; comparações e o menos unário precisam ficar no código de máquina gerado depois.`,
      `Depende do processador de destino, por isso cada processador tem um formato próprio de três endereços.`,
      `Permite vários operadores por instrução, desde que cada instrução use no máximo três variáveis.`
    ],
    correta: 0,
    comentarios: [
      `Correta. "Três endereços" é o máximo (x = y op z). Comparações guardam o resultado lógico num temporário, e o menos unário usa dois endereços.`,
      `Errada. Operações relacionais e o menos unário também são representadas no código de três endereços.`,
      `Errada. O código de três endereços é independente de arquitetura; só a tradução final depende do processador.`,
      `Errada. O limite é um operador por instrução, e não o número de variáveis.`
    ] },

  { id: 'prog-p41', semana: 8, topico: 'Código de três endereços', dificuldade: 'média', formato: 'codigo',
    enunciado: `<p>Um transpilador traduz uma DSL para Python, passando por código de três endereços com temporários
<code>_TEMP1</code>, <code>_TEMP2</code>… A precedência é a usual: aritméticos antes de relacionais. O trecho da DSL é:</p>
<pre>se (x * 2 &gt; y + 1) { mostre(x); }</pre>
<p>Qual tradução está correta?</p>`,
    alternativas: [
      `<pre>_TEMP1 = x * 2
_TEMP2 = _TEMP1 &gt; y
_TEMP3 = _TEMP2 + 1
if _TEMP3:
    print(x)</pre>`,
      `<pre>_TEMP1 = x * 2 &gt; y + 1
if _TEMP1:
    print(x)</pre>`,
      `<pre>_TEMP1 = x * 2
_TEMP2 = y + 1
_TEMP3 = _TEMP1 &gt; _TEMP2
if _TEMP3:
    print(x)</pre>`,
      `<pre>_TEMP1 = x * 2
_TEMP2 = y + 1
if _TEMP1:
    print(x)</pre>`
    ],
    correta: 2,
    comentarios: [
      `Errada. Aplica o &gt; antes do + 1, como se fosse (x * 2 &gt; y) + 1. O relacional tem precedência menor e fica na raiz da condição.`,
      `Errada. Uma instrução com três operadores não é código de três endereços.`,
      `Correta. Os dois lados aritméticos viram temporários, a comparação vira um terceiro temporário lógico, e o if testa esse temporário.`,
      `Errada. A comparação sumiu: o if testa só x * 2, e o _TEMP2 nunca é usado.`
    ] },

  { id: 'prog-p42', semana: 8, topico: 'Código de três endereços', dificuldade: 'difícil', formato: 'codigo',
    enunciado: `<p>Um gerador de código lê a <b>notação polonesa reversa</b> de uma expressão e emite código de três endereços com uma
pilha: um operando é empilhado; um operador desempilha dois itens (o topo é o operando da direita), emite <code>tN = esq op dir</code>
com um temporário novo e empilha <code>tN</code>. A entrada é:</p>
<pre>a b c * + d -</pre>
<p>Que instrução o gerador emite ao ler o último símbolo, o <code>-</code>?</p>`,
    alternativas: [
      `<code>t3 = d - t2</code>, pois d foi o último operando empilhado e por isso é o primeiro a sair da pilha.`,
      `<code>t3 = t1 - d</code>, pois o resultado do * ainda está na pilha e é usado pelo próximo operador.`,
      `<code>t2 = a + t1 - d</code>, pois a soma e a subtração têm a mesma precedência e saem na mesma instrução.`,
      `<code>t3 = t2 - d</code>, pois a pilha contém o resultado da soma e d, e o topo é o operando da direita.`
    ],
    correta: 3,
    comentarios: [
      `Errada. d sai primeiro, mas como operando da direita. Inverter a ordem calcula d − (a + b * c).`,
      `Errada. O + já consumiu t1 e empilhou t2 = a + t1. Quando chega o −, a pilha é [t2, d].`,
      `Errada. Cada operador emite uma instrução com um operador só. A soma já gerou t2 antes.`,
      `Correta. Emissões: t1 = b * c, t2 = a + t1 e, ao ler o −, a pilha é [t2, d]: t3 = t2 − d.`
    ] }
);
