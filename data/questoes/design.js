// Questões novas de Design/UX no formato ENADE. Substituem as questões de data/design.js.
// Cada enunciado traz o contexto completo: nada depende de lembrar o que foi dito em sala.
window.DATA.design.questoes = [];

/* ---------- Semana 1: acessibilidade e desenho universal ---------- */
window.DATA.design.questoes.push(
{ id: 'des-e01', semana: 1, topico: 'Modelos e tipos de deficiência', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Um banco troca seus caixas eletrônicos por modelos que só têm tela sensível ao toque, sem teclado com relevo e sem
saída de áudio por fone. Um cliente cego, que sacava dinheiro sozinho nas máquinas antigas, passa a depender de outra pessoa
para usar o caixa.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Segundo o modelo social da deficiência, a perda de autonomia desse cliente decorre principalmente da barreira criada pelo
novo equipamento, e a intervenção indicada é remover essa barreira.</p>
<p style="text-align:center"><strong>PORQUE</strong></p>
<p>II. O modelo social distingue o impedimento, que é uma característica do corpo, da deficiência, que é produzida pelas
barreiras do ambiente, dos produtos e das atitudes.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    'Correta. I é verdadeira: a cegueira do cliente não mudou; o que mudou foi o caixa, e foi a troca de equipamento que tirou a autonomia dele. II é verdadeira e é exatamente o fundamento de I: como o modelo social separa impedimento (do corpo) de deficiência (efeito das barreiras), a resposta é remover a barreira (teclado com relevo, áudio por fone).',
    'As duas asserções são verdadeiras, mas II justifica I, sim: é a distinção entre impedimento e deficiência que permite dizer que a perda de autonomia vem da barreira e que a intervenção é removê-la.',
    'II é verdadeira: essa distinção é a ideia central do modelo social, formulada pelo movimento de pessoas com deficiência no Reino Unido (UPIAS, 1976).',
    'I é verdadeira. Seria falsa se dissesse que a solução é tratar ou "corrigir" o corpo do cliente; essa é a leitura do modelo médico, e não do social.',
    'As duas asserções são verdadeiras. A situação é o exemplo clássico do modelo social: o mesmo impedimento gera ou não deficiência conforme o produto oferece ou não outro canal de uso.'
  ],
  comentario: 'Modelo médico: a deficiência está no corpo, e a resposta é tratar. Modelo social: a deficiência é produzida pelas barreiras, e a resposta é removê-las. Modelo biopsicossocial (CIF, OMS): a deficiência resulta da interação entre corpo, atividade, participação, ambiente e fatores pessoais.' },

{ id: 'des-e02', semana: 1, topico: 'Abordagens projetuais', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>A prefeitura de uma cidade média está reformando o terminal rodoviário e o aplicativo de transporte público. A equipe
de projeto listou quatro decisões e quer classificá-las.</p>
<p>I. O terminal ganha um elevador numa porta lateral, de uso exclusivo de pessoas em cadeira de rodas, enquanto os demais
passageiros usam a escada da entrada principal. A solução atende ao princípio do uso equitativo do desenho universal.</p>
<p>II. Um passageiro cego usa o leitor de tela instalado no próprio celular para consultar os horários no aplicativo. O leitor de
tela, nesse caso, é tecnologia assistiva: é um recurso que fica entre a pessoa e o produto.</p>
<p>III. O aplicativo passa a aumentar sozinho os botões para quem erra muitos toques, sem avisar a pessoa e sem permitir desfazer
o ajuste. Esconder a adaptação é a prática recomendada no design acessível, porque evita expor quem precisa dela.</p>
<p>IV. A equipe convida passageiros idosos, pessoas surdas e pessoas com pouca familiaridade com celular para oficinas de
cocriação, guiadas pela pergunta "quem estamos deixando de fora, e como?". Essa postura caracteriza o design inclusivo, cujo
foco é o processo de projeto.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['II, apenas.', 'II e IV, apenas.', 'I, II e IV, apenas.', 'III e IV, apenas.', 'I, II, III e IV.'],
  correta: 1,
  comentarios: [
    'IV também é verdadeira: perguntar quem está sendo excluído e trazer essas pessoas para dentro do projeto é a marca do design inclusivo.',
    'Correta. II é verdadeira (o leitor de tela é tecnologia assistiva: a pessoa o traz para acessar o produto). IV é verdadeira (design inclusivo: foco no processo, a diferença entra pela participação). I e III são falsas.',
    'I é falsa. Uma entrada separada para um grupo segrega e estigmatiza, mesmo com elevador. O uso equitativo pede os mesmos meios de uso para todos, como uma rampa ou um elevador na entrada principal.',
    'III é falsa, e II é verdadeira. O design acessível adapta o sistema à pessoa, mas o risco dele é justamente coletar dados sobre habilidades e esconder as adaptações. A pessoa precisa saber o que mudou e poder reverter.',
    'I e III são falsas. I descreve o contrário do uso equitativo (uma rota segregada), e III descreve o risco do design acessível (adaptação escondida).'
  ],
  comentario: 'Tecnologia assistiva: o que a pessoa usa entre ela e o produto. Desenho universal: o próprio produto já serve ao maior número de pessoas, sem adaptação (foco no produto). Design inclusivo: trazer quem é excluído para o processo (foco no processo). Design acessível: o sistema se adapta à pessoa (risco: coletar dados de habilidade e esconder as adaptações).' },

{ id: 'des-e03', semana: 1, topico: 'Princípios do desenho universal', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um fabricante redesenhou seu caixa eletrônico seguindo os sete princípios do desenho universal (uso equitativo;
flexibilidade no uso; uso simples e intuitivo; informação perceptível; tolerância ao erro; baixo esforço físico; tamanho e espaço
para aproximação e uso). Quatro decisões do projeto:</p>
<p>1. A pessoa escolhe como operar o caixa: pela tela sensível ao toque ou pelo teclado físico com relevo, e pode ouvir as
instruções por fone de ouvido.</p>
<p>2. A tela e o teclado ficam numa altura e numa inclinação que permitem alcançar e enxergar tanto em pé quanto sentado numa
cadeira de rodas.</p>
<p>3. Cada tela mostra uma única etapa, com frases curtas e sem termos técnicos bancários.</p>
<p>4. O cartão é devolvido antes do dinheiro, e a operação é cancelada com segurança se a pessoa se afastar sem concluir.</p>
<p>Assinale a alternativa que associa cada decisão, na ordem, ao princípio que ela aplica de forma mais direta.</p>`,
  alternativas: [
    '1 – Uso equitativo; 2 – Tamanho e espaço para aproximação e uso; 3 – Uso simples e intuitivo; 4 – Tolerância ao erro.',
    '1 – Flexibilidade no uso; 2 – Baixo esforço físico; 3 – Uso simples e intuitivo; 4 – Tolerância ao erro.',
    '1 – Informação perceptível; 2 – Tamanho e espaço para aproximação e uso; 3 – Uso simples e intuitivo; 4 – Tolerância ao erro.',
    '1 – Flexibilidade no uso; 2 – Tamanho e espaço para aproximação e uso; 3 – Uso simples e intuitivo; 4 – Tolerância ao erro.',
    '1 – Flexibilidade no uso; 2 – Tamanho e espaço para aproximação e uso; 3 – Informação perceptível; 4 – Tolerância ao erro.'
  ],
  correta: 3,
  comentarios: [
    'Erra o item 1. Todos usarem o mesmo caixa é consequência, mas a decisão descrita é dar à pessoa a escolha do meio de uso (toque, teclado, áudio): flexibilidade no uso. Uso equitativo é não segregar, por exemplo não criar um "caixa especial".',
    'Erra o item 2. Altura e inclinação para quem está em pé ou sentado tratam de alcance e postura: tamanho e espaço para aproximação e uso. Baixo esforço físico trata de força, fadiga e repetição, como uma tecla que aciona com toque leve.',
    'Erra o item 1. O fone de áudio é uma das opções oferecidas, mas o centro da decisão é poder escolher entre vários meios para o mesmo fim: flexibilidade no uso. Informação perceptível seria, por exemplo, um aviso ao mesmo tempo sonoro e visual para todos.',
    'Correta. 1: escolha do método de uso (toque, teclado, áudio) é flexibilidade. 2: dimensões para aproximar e alcançar em qualquer postura é tamanho e espaço. 3: uma etapa por tela e linguagem simples é uso simples e intuitivo. 4: reduzir as consequências de uma ação acidental (esquecer o cartão ou abandonar a operação) é tolerância ao erro.',
    'Erra o item 3. Ele trata de compreender a informação (carga cognitiva, linguagem), o que é uso simples e intuitivo. Informação perceptível trata de perceber pelos sentidos, por exemplo um aviso ao mesmo tempo sonoro e visual.'
  ],
  comentario: 'Pares que se confundem: equitativo (não segregar) × flexível (dar escolha); simples (entender) × perceptível (perceber pelos sentidos); baixo esforço (força, fadiga) × tamanho e espaço (alcance, postura). Tolerância ao erro reduz a consequência do erro; não é impedir qualquer erro.' },

{ id: 'des-e04', semana: 1, topico: 'WCAG 2.2 e POUR', dificuldade: 'difícil', formato: 'assercao-razao',
  enunciado: `<p>Uma loja virtual quer declarar seu site em conformidade com a WCAG 2.2 no nível AA. A auditoria verificou que os textos
de tamanho normal têm contraste de 4,5:1, que o foco do teclado é sempre visível, que todas as imagens informativas têm texto
alternativo, que os vídeos gravados têm legendas e que todo o site pode ser operado só pelo teclado. Os vídeos, porém, não têm
janela com intérprete de língua de sinais (Libras).</p>
<p>Considere as asserções a seguir.</p>
<p>I. A ausência de janela de Libras nos vídeos não impede, por si só, que o site seja declarado em conformidade com o nível AA.</p>
<p style="text-align:center"><strong>PORQUE</strong></p>
<p>II. O contraste mínimo de 4,5:1 para texto de tamanho normal é um critério de sucesso de nível AA.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 1,
  comentarios: [
    'As duas são verdadeiras, mas II não explica I. O motivo de a falta de Libras não impedir o AA é outro: a interpretação em língua de sinais é um critério de nível AAA, e a conformidade AA exige apenas os critérios A e AA. O contraste do texto não tem relação com isso.',
    'Correta. I é verdadeira: Libras em vídeo é critério AAA, e deixar de atender um critério AAA não impede a conformidade AA. II é verdadeira: 4,5:1 para texto normal é AA (o contraste aprimorado de 7:1 é AAA). Mas II não justifica I; trata de outro critério.',
    'II é verdadeira. O contraste mínimo de 4,5:1 para texto normal está no nível AA; 7:1 é o contraste aprimorado, de nível AAA. Texto grande tem limiares menores (3:1 no AA).',
    'I é verdadeira. Seria falsa se a falta fosse de um critério A ou AA, como legendas em vídeo gravado (A) ou foco visível (AA). Libras é AAA.',
    'As duas asserções são verdadeiras: Libras é AAA, e o contraste de 4,5:1 é AA.'
  ],
  comentario: 'Os níveis da WCAG são cumulativos: ser AA é atender todos os critérios A e todos os AA. Faltar algo AAA (Libras, contraste de 7:1, ausência total de limite de tempo) não impede o AA. Em asserção-razão, duas frases verdadeiras sobre o mesmo assunto não garantem a relação de causa: pergunte se II é o motivo de I.' }
);

window.DATA.design.questoes.push(
{ id: 'des-e05', semana: 1, topico: 'Diversidade de interação', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>Uma clínica contratou uma auditoria do seu site de agendamento. Parte do teste foi feita por uma pessoa que navega
apenas pelo teclado (<kbd>Tab</kbd>, <kbd>Shift</kbd> + <kbd>Tab</kbd>, <kbd>Enter</kbd>, <kbd>Espaço</kbd> e <kbd>Esc</kbd>),
como fazem muitos usuários de acionadores e de comandos de voz, que emulam o teclado. Avalie as conclusões do relatório.</p>
<p>I. O botão "Confirmar consulta" foi feito com um <code>&lt;div onclick&gt;</code> que não recebe foco. Quem usa só o teclado
não consegue acionar a função, o que viola o princípio Operável (critério Teclado, nível A).</p>
<p>II. A janela de escolha de horário é um diálogo modal: enquanto está aberta, o foco do teclado circula só dentro dela, e a tecla
<kbd>Esc</kbd> a fecha e devolve o foco à página. Esse comportamento é uma armadilha de foco e viola o critério "sem bloqueio do
teclado".</p>
<p>III. A folha de estilos aplica <code>outline: none</code> a todos os links e botões, sem outro indicador no lugar. Isso viola o
critério Foco visível, de nível AA, e impede a conformidade AA.</p>
<p>IV. O botão de cancelar consulta é um <code>&lt;button&gt;</code> que funciona com o teclado e mostra só um ícone de lixeira,
sem texto nem rótulo acessível; o leitor de tela anuncia apenas "botão". Isso é uma falha de acessibilidade de nível A, porque o
componente não tem nome acessível.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'I e III, apenas.', 'II e IV, apenas.', 'II, III e IV, apenas.', 'I, III e IV, apenas.'],
  correta: 4,
  comentarios: [
    'II é falsa: manter o foco dentro de um modal aberto é o comportamento esperado. Só há armadilha quando não existe saída pelo teclado. E III e IV também são verdadeiras.',
    'Faltou IV. Um botão só com ícone e sem nome acessível falha em critério de nível A (alternativa em texto e nome, função e valor): o leitor de tela não diz o que o botão faz.',
    'II é falsa (o modal tem saída por Esc, então não prende o foco) e I é verdadeira (um div sem foco é inalcançável pelo teclado).',
    'II é falsa e I é verdadeira. Um modal que contém o foco e fecha com Esc está correto; a armadilha de foco é quando o foco entra e não sai mais.',
    'Correta. I: elemento que não recebe foco viola o critério Teclado (2.1.1, A), do princípio Operável. III: sem indicador de foco a pessoa não sabe onde está; Foco visível é 2.4.7 (AA). IV: o botão funciona, mas a tecnologia assistiva não recebe o nome dele (falha de nível A). II é falsa: o modal tem saída pelo teclado.'
  ],
  comentario: 'Qualquer dispositivo de entrada precisa de duas ações: chegar ao elemento (foco) e acioná-lo (ativação). Elementos nativos como &lt;button&gt; e &lt;a&gt; já trazem as duas. Armadilha de foco é não conseguir sair; um modal que segura o foco enquanto está aberto, mas fecha com Esc, está correto.' },

{ id: 'des-e06', semana: 2, topico: 'Duplo diamante e ideação', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma equipe desenvolve um aplicativo de agendamento para unidades básicas de saúde, onde muitos pacientes idosos perdem
consultas. O projeto seguiu o modelo do duplo diamante e passou por quatro momentos:</p>
<p>1. Observar a recepção de três unidades e entrevistar pacientes, atendentes e familiares.</p>
<p>2. Resumir o que foi visto numa frase: "os pacientes não esquecem a consulta; eles não conseguem confirmá-la, porque o link
enviado por mensagem não abre no celular deles".</p>
<p>3. Fazer um Crazy 8 com formas diferentes de confirmar a presença (ligação automática, resposta com um número, aviso no
posto, mensagem de voz).</p>
<p>4. Testar três protótipos com pacientes e escolher um para implantar.</p>
<p>Assinale a alternativa que associa corretamente cada momento, na ordem, à fase do duplo diamante e ao movimento dessa fase.</p>`,
  alternativas: [
    '1 – Descobrir, convergir; 2 – Definir, divergir; 3 – Desenvolver, divergir; 4 – Entregar, convergir.',
    '1 – Descobrir, divergir; 2 – Definir, convergir; 3 – Desenvolver, convergir; 4 – Entregar, divergir.',
    '1 – Descobrir, divergir; 2 – Definir, convergir; 3 – Desenvolver, divergir; 4 – Entregar, convergir.',
    '1 – Definir, divergir; 2 – Descobrir, convergir; 3 – Desenvolver, divergir; 4 – Entregar, convergir.',
    '1 – Descobrir, divergir; 2 – Desenvolver, convergir; 3 – Definir, divergir; 4 – Entregar, convergir.'
  ],
  correta: 2,
  comentarios: [
    'Os movimentos das duas primeiras fases estão invertidos: Descobrir abre o entendimento do problema (diverge) e Definir fecha numa formulação (converge).',
    'Desenvolver é a divergência do segundo diamante (gerar muitas soluções, como no Crazy 8), e Entregar é a convergência (testar e escolher). Dizer que Desenvolver converge é o erro mais comum sobre o modelo.',
    'Correta. Primeiro diamante: Descobrir (observar e entrevistar, divergir) e Definir (sintetizar o problema, convergir). Segundo diamante: Desenvolver (gerar alternativas, divergir) e Entregar (testar e escolher, convergir).',
    'A ordem das fases é Descobrir, Definir, Desenvolver, Entregar. Observar e entrevistar vem antes de fechar o problema.',
    'A frase-síntese do momento 2 é a definição do problema (Definir), e o Crazy 8 do momento 3 gera soluções (Desenvolver). A alternativa troca as duas fases.'
  ],
  comentario: 'Duplo diamante: dois ciclos de abrir e fechar. O primeiro escolhe o problema certo (Descobrir diverge, Definir converge). O segundo escolhe a solução certa (Desenvolver diverge, Entregar converge). Dinâmicas de ideação como Crazy 8 e brainwriting servem às fases de divergência.' },

{ id: 'des-e07', semana: 2, topico: 'Prototipação', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Uma equipe começa a projetar um quiosque de autoatendimento para farmácias. Na primeira semana, alguém propõe simular as
telas com folhas de papel: o participante "toca" no papel, e uma pessoa da equipe troca as folhas à mão conforme a escolha dele.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Nessa fase do projeto, o protótipo de papel é adequado para descobrir se o fluxo de compra faz sentido para quem usa o
quiosque.</p>
<p style="text-align:center"><strong>PORQUE</strong></p>
<p>II. Um protótipo só gera aprendizado válido quando é feito com os mesmos materiais e a mesma tecnologia do produto final.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 2,
  comentarios: [
    'II é falsa, então não pode justificar I. Protótipos iniciais devem ser toscos e rápidos justamente porque não precisam do material final para responder à pergunta da fase.',
    'II é falsa. Se fosse verdade que só o material final ensina, nenhum protótipo de papel ou de papelão teria valor, e eles são a forma mais barata de testar um fluxo.',
    'Correta. I é verdadeira: no início, a pergunta é se o fluxo faz sentido, e papel responde a isso em horas, sem programar nada. II é falsa: o protótipo é um instrumento de aprendizagem; o material deve acompanhar a velocidade do pensamento, e não imitar o produto.',
    'I é verdadeira. Um protótipo de papel conduzido por uma pessoa é um meio legítimo e barato de observar o fluxo com usuários.',
    'I é verdadeira. Só II é falsa.'
  ],
  comentario: 'Princípios de prototipação: achar a forma mais rápida de experimentar; usar materiais que acompanhem a velocidade do pensamento; fazer para pensar (o protótipo é instrumento de aprendizagem, e não o produto final). A fidelidade sobe conforme a pergunta fica mais específica.' },

{ id: 'des-e08', semana: 2, topico: 'Prototipação', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma startup cria um aplicativo que lembra pessoas idosas de tomar seus remédios. A equipe montou telas clicáveis no
celular e testou com seis idosos: todos cadastraram um remédio e configuraram o lembrete sem ajuda. Na reunião seguinte, o
gerente conclui: "o teste mostrou que o produto terá adesão; podemos começar a vender".</p>
<p>Considere quatro riscos que um produto precisa reduzir antes de ser construído: <strong>valor</strong> (as pessoas vão querer
usar ou comprar?), <strong>usabilidade</strong> (conseguem descobrir como usar?), <strong>viabilidade técnica</strong>
(conseguimos construir?) e <strong>viabilidade de negócio</strong> (funciona para custos, vendas, aspectos legais?).</p>
<p>Assinale a avaliação correta da conclusão do gerente.</p>`,
  alternativas: [
    'Está correta: os seis idosos concluíram as tarefas sem ajuda, e um bom resultado de usabilidade com o público-alvo já indica que o risco de valor é baixo.',
    'Está incorreta: o teste reduziu o risco de usabilidade; se os idosos vão querer usar o aplicativo no dia a dia e se alguém pagará por ele continua sem evidência.',
    'Está incorreta: o teste reduziu o risco de viabilidade técnica, pois mostrou que o aplicativo funciona; falta repetir o teste com mais idosos para confirmar a usabilidade.',
    'Está incorreta: o teste reduziu o risco de valor, pois os idosos aceitaram usar o aplicativo; a usabilidade só pode ser avaliada com o produto real, e não com telas clicáveis.',
    'Está correta quanto a usabilidade e valor, já que os participantes eram usuários representativos; antes de vender, falta só reduzir o risco de viabilidade de negócio.'
  ],
  correta: 1,
  comentarios: [
    'Conseguir usar não é o mesmo que querer usar. Muita gente consegue operar um aplicativo e o abandona em uma semana, porque ele não resolve um problema que ela sente. Usabilidade não indica valor.',
    'Correta. O teste observou se as pessoas conseguem cadastrar e configurar: isso reduz o risco de usabilidade. Se o produto tem valor (vão querer usar, vão continuar usando, alguém paga?) é outra pergunta, que exige outro tipo de evidência, como um teste de demanda ou um piloto.',
    'Telas clicáveis não provam que o sistema real funciona (notificações confiáveis, integração, bateria). A viabilidade técnica pede um protótipo de viabilidade, em geral código descartável que testa a parte arriscada. E a usabilidade já foi informada pelo teste.',
    'Está invertido. Aceitar participar de uma sessão não mostra que as pessoas querem o produto. E telas clicáveis testadas com usuários são o protótipo típico de usabilidade: é exatamente sobre usabilidade que o teste informa.',
    'Usuários representativos tornam o teste de usabilidade válido, mas não respondem à pergunta de valor. Além disso, a viabilidade técnica também continua aberta.'
  ],
  comentario: 'Cada tipo de protótipo ataca um risco. Valor: teste de demanda, mágico de Oz, piloto. Usabilidade: protótipo de usuário testado com pessoas. Viabilidade técnica: código descartável que prova a parte arriscada. Viabilidade de negócio: custos, modelo de receita, aspectos legais. Usabilidade comprovada não comprova valor.' }
);

window.DATA.design.questoes.push(
{ id: 'des-e09', semana: 2, topico: 'Prototipação', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma equipe de design trabalha num projeto de mobilidade urbana para uma cidade grande e discute como gerar ideias e
como usar protótipos. Avalie as afirmações feitas na discussão.</p>
<p>I. No brainwriting, cada pessoa escreve as próprias ideias individualmente, num tempo fixo, antes da discussão coletiva. Isso
reduz o peso de quem fala mais alto e a ancoragem do grupo na primeira ideia dita.</p>
<p>II. No design especulativo, o protótipo serve para provocar debate sobre futuros possíveis e desejáveis (por exemplo, um
ponto de ônibus que cobra mais de quem anda devagar, para discutir vigilância e exclusão), e não como etapa rumo ao lançamento
de um produto.</p>
<p>III. Um protótipo que não pode virar produto, como uma haste com luzes que mudam conforme a intensidade do sinal de wi-fi,
fotografada em longa exposição pelas ruas, não tem valor de projeto, pois prototipar serve para validar soluções antes do
lançamento.</p>
<p>IV. Todo protótipo abre certas possibilidades e apaga outras: ao escolher prototipar um aplicativo, e não uma sinalização
física na rua, a equipe já condiciona as perguntas que consegue responder.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'II e III, apenas.', 'I, II e III, apenas.', 'I, II e IV, apenas.', 'I, II, III e IV.'],
  correta: 3,
  comentarios: [
    'Faltou IV. Escolher o que prototipar, com que material e com que fidelidade já decide o que a equipe vai aprender e o que nunca vai ver.',
    'III é falsa, e I é verdadeira. Protótipos exploratórios investigam o que uma tecnologia ou um material é capaz de fazer, mesmo sem aplicação definida; tornar visível um sinal invisível é aprendizado de projeto.',
    'III é falsa. Prototipar não serve só para validar soluções: há protótipos para explorar materiais e tecnologias (design exploratório) e para provocar debate (design especulativo). E IV é verdadeira.',
    'Correta. I: brainwriting separa a produção individual da discussão. II: o design especulativo usa o artefato para discutir que futuro se quer. IV: todo protótipo é um filtro de possibilidades. III é falsa: o design exploratório usa protótipos que não são produto para entender uma tecnologia.',
    'III é falsa. Ela reduz a prototipação ao design afirmativo, voltado ao lançamento, e ignora o design exploratório e o especulativo.'
  ],
  comentario: 'Protótipo é instrumento de aprendizagem. No design afirmativo, ele pergunta "como fazer isso funcionar?". No especulativo, pergunta "queremos esse futuro?". No exploratório, pergunta "do que esse material ou essa tecnologia é capaz?". Em qualquer caso, a escolha do protótipo filtra o que se pode aprender.' },

{ id: 'des-e10', semana: 3, topico: 'Biomecânica e Lei de Fitts', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Num totem de autoatendimento de um pronto-socorro, o botão "Confirmar" tem largura W = 30 mm e fica a uma distância
D = 240 mm do ponto onde a mão do paciente costuma estar. Para esse totem, as constantes são a = 0,2 s e b = 0,15 s/bit. A equipe
propõe manter o tamanho do botão e trazê-lo para D = 60 mm.</p>
<p>Use a Lei de Fitts na forma MT = a + b · log<sub>2</sub>(2D/W), em que MT é o tempo de movimento até o alvo.</p>
<p>O tempo previsto antes e depois da mudança é, respectivamente,</p>`,
  alternativas: ['0,8 s e 0,5 s.', '0,6 s e 0,3 s.', '0,8 s e 0,2 s.', '2,6 s e 0,8 s.', 'aproximadamente 0,68 s e 0,44 s.'],
  correta: 0,
  comentarios: [
    'Correta. Antes: 2D/W = 480/30 = 16, log<sub>2</sub>16 = 4 bits, MT = 0,2 + 0,15 · 4 = 0,8 s. Depois: 2D/W = 120/30 = 4, log<sub>2</sub>4 = 2 bits, MT = 0,2 + 0,15 · 2 = 0,5 s.',
    'Esqueceu a constante a: 0,15 · 4 = 0,6 s e 0,15 · 2 = 0,3 s. O tempo previsto é a + b · ID, e a (tempo de reação e de início do movimento) não some.',
    'Supõe que o tempo cai na mesma proporção da distância (D dividido por 4, logo 0,8 / 4 = 0,2 s). A Lei de Fitts é logarítmica: dividir D por 4 tira 2 bits, e não três quartos do tempo.',
    'Usou a razão 2D/W sem o logaritmo: 0,2 + 0,15 · 16 = 2,6 s e 0,2 + 0,15 · 4 = 0,8 s. O índice de dificuldade é log<sub>2</sub>(2D/W), em bits.',
    'Usou outra fórmula, log<sub>2</sub>(D/W + 1) (formulação de Shannon): log<sub>2</sub>9 ≈ 3,17 e log<sub>2</sub>3 ≈ 1,58. Ela existe, mas o enunciado manda usar log<sub>2</sub>(2D/W).'
  ],
  comentario: 'Lei de Fitts: MT = a + b · log<sub>2</sub>(2D/W). O índice de dificuldade (ID) só depende da razão D/W. Dobrar D soma 1 bit; dividir D por 4 tira 2 bits; dobrar D e W juntos não muda nada. Para encurtar o tempo sem aumentar o alvo, aproxime o alvo de onde a mão ou o cursor já está.' },

{ id: 'des-e11', semana: 3, topico: 'Situação incapacitante e ability-based design', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Os entregadores de moto que usam um aplicativo de entregas não têm deficiência, mas erram muitos toques: operam sob sol
forte, de luvas, com o veículo vibrando e, muitas vezes, com uma só mão livre. A equipe decide aplicar o design baseado em
habilidades (<em>ability-based design</em>), que parte do que a pessoa consegue fazer em cada circunstância.</p>
<p>Qual proposta segue essa abordagem?</p>`,
  alternativas: [
    'Fornecer aos entregadores luvas com ponta condutiva e película antirreflexo, recursos de tecnologia assistiva que permitem usar o aplicativo nas condições reais de trabalho.',
    'Fazer o aplicativo detectar luz e movimento e ampliar sozinho o contraste e os botões, aplicando os ajustes de forma silenciosa para não desviar a atenção do trânsito.',
    'Fazer o aplicativo detectar luz e movimento, ampliar contraste e alvos e aceitar confirmação por voz, informando cada ajuste e permitindo desfazê-lo.',
    'Definir requisitos mínimos de acuidade visual e de precisão de toque para os entregadores cadastrados, para que o aplicativo atenda bem ao público que de fato o usa.',
    'Oferecer um treinamento com exercícios de toque sob sol e de luvas, medindo o desempenho de cada entregador até que ele atinja a taxa de acerto esperada.'
  ],
  correta: 2,
  comentarios: [
    'Aqui a pessoa se adapta ao sistema, recebendo recursos para caber nele. Pode até ajudar, mas é o arranjo de sempre, que o design baseado em habilidades inverte: quem muda é o sistema.',
    'A direção está certa (o sistema se adapta), mas viola a transparência: a pessoa precisa saber o que mudou e poder controlar. Adaptar em silêncio é justamente o risco de sistemas adaptativos.',
    'Correta. O sistema percebe o contexto (luz, movimento), se ajusta ao que a pessoa consegue fazer naquela situação (alvos maiores, voz) e é transparente (informa o ajuste e deixa desfazer). Usa o hardware comum do celular, sem equipamento especial.',
    'É seleção do usuário: escolhe quem cabe no produto e exclui os demais. Além disso, a dificuldade vem da situação (sol, luvas, vibração), e não de uma característica fixa das pessoas.',
    'Outra vez a pessoa se adapta ao sistema. Pelo princípio da responsabilidade do design baseado em habilidades, se o desempenho é ruim, quem deve mudar é o sistema.'
  ],
  comentario: 'Habilidade é uma relação entre pessoa, tarefa e ambiente: sol, luvas e mão ocupada criam uma situação incapacitante em quem não tem deficiência. O design baseado em habilidades pergunta quais são as habilidades, como as circunstâncias as afetam e que decisões de projeto as acomodam. O sistema se adapta, de forma transparente e reversível.' },

{ id: 'des-e12', semana: 3, topico: 'Ergonomia e antropometria', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Um hospital vai instalar botões de chamada de enfermagem na parede, ao lado dos leitos e nos banheiros. Para definir a
altura máxima do botão, a equipe adota a estratégia de projeto para o extremo, com dados antropométricos da população que vai usar
o botão (pacientes adultos, inclusive pessoas em cadeira de rodas).</p>
<p>Considere as asserções a seguir.</p>
<p>I. A altura máxima do botão deve ser definida pelo percentil 95 (P95) do alcance dessa população.</p>
<p style="text-align:center"><strong>PORQUE</strong></p>
<p>II. Quando a dimensão crítica é o alcance, projeta-se para quem alcança menos: se essa pessoa alcança o botão, as demais
também alcançam.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    'I é falsa, então a relação não se aplica. O P95 do alcance é o valor que só 5% superam: um botão nessa altura ficaria fora do alcance de quase toda a população.',
    'I é falsa. II é verdadeira, e é justamente ela que mostra o erro de I: alcance se projeta pelo menor, ou seja, pelo P5.',
    'Está invertido: I é falsa (o P95 do alcance deixaria o botão alto demais) e II é verdadeira.',
    'Correta. I é falsa: usar o P95 do alcance deixaria o botão alto demais para a maioria. II é verdadeira: alcance se projeta pela ponta de quem alcança menos (P5), e quem alcança mais é atendido por tabela.',
    'II é verdadeira: é a regra da estratégia de projeto para o extremo aplicada ao alcance. Só I é falsa.'
  ],
  comentario: 'Projeto para o extremo: alcance se projeta pelo menor (P5 do alcance); folga e espaço se projetam pelo maior (P95 da estatura, por exemplo na altura de uma porta). Quando pessoas pequenas e grandes têm problemas diferentes, usa-se faixa ajustável (P5 a P95). E o dado só vale para a população em que foi medido.' }
);

window.DATA.design.questoes.push(
{ id: 'des-e13', semana: 3, topico: 'Ergonomia e antropometria', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma empresa fez uma análise ergonômica da sua central de atendimento telefônico. A Associação Internacional de
Ergonomia (IEA) divide a área em três domínios: física, cognitiva e organizacional. Avalie as conclusões da análise.</p>
<p>I. A escala de turnos não prevê pausas, e as metas de tempo por ligação são definidas sem participação dos atendentes. Como o
efeito final é cansaço do corpo, esses são problemas de ergonomia física.</p>
<p>II. Os monitores ficam bem abaixo da linha dos olhos, e os atendentes passam horas com o pescoço flexionado. É um problema de
ergonomia física, ligado à postura mantida.</p>
<p>III. Para registrar um único atendimento, o atendente alterna entre cinco sistemas, cada um com códigos diferentes, e comete
erros por excesso de informação a lembrar. É um problema de ergonomia cognitiva.</p>
<p>IV. Uma mudança que aumente os atendimentos por hora, mas eleve as queixas de dor e de estresse, não cumpre o objetivo da
ergonomia, que busca desempenho e bem-estar ao mesmo tempo.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['II e III, apenas.', 'I e II, apenas.', 'I e IV, apenas.', 'I, II e III, apenas.', 'II, III e IV, apenas.'],
  correta: 4,
  comentarios: [
    'Faltou IV. Ergonomia mede dois resultados juntos, desempenho e bem-estar; medir só a produtividade justifica a fadiga.',
    'I é falsa. Turnos, pausas, metas e participação dos trabalhadores nas decisões são temas da ergonomia organizacional, ainda que o efeito apareça no corpo. E III é verdadeira.',
    'I é falsa (é ergonomia organizacional), e II e III são verdadeiras (postura mantida é ergonomia física; memória e carga mental, ergonomia cognitiva).',
    'I é falsa. O domínio se define pelo que se analisa (a organização do trabalho), e não pelo sintoma final. E IV é verdadeira.',
    'Correta. II: postura mantida é biomecânica, ergonomia física. III: memória e carga mental são ergonomia cognitiva. IV: o objetivo é otimizar desempenho e bem-estar juntos. I é falsa: turnos, pausas e metas definidas sem participação são ergonomia organizacional.'
  ],
  comentario: 'Domínios da IEA. Física: corpo, postura, cargas, movimentos repetitivos, layout do posto. Cognitiva: percepção, memória, raciocínio, carga mental, interação humano-computador. Organizacional: estrutura, turnos, comunicação, trabalho em equipe, design participativo. Ergonomia busca desempenho e bem-estar ao mesmo tempo.' },

{ id: 'des-e14', semana: 3, topico: 'Situação incapacitante e ability-based design', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>A equipe de um aplicativo de mensagens discute se vale implementar legendas automáticas para mensagens de voz e um modo
de uso com uma só mão. Um integrante argumenta contra, com as duas afirmações abaixo.</p>
<p>I. Legendas e operação com uma só mão beneficiam apenas pessoas com deficiência permanente e, por isso, atendem a um público
pequeno.</p>
<p style="text-align:center"><strong>PORQUE</strong></p>
<p>II. A capacidade de uma pessoa é uma propriedade fixa do corpo, que não muda com a tarefa nem com o ambiente.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 4,
  comentarios: [
    'As duas asserções são falsas, então não há como II justificar I.',
    'Nenhuma das duas é verdadeira. Legendas servem a quem está num ônibus barulhento ou numa reunião, e não só a pessoas surdas.',
    'I é falsa. Além da deficiência permanente, há limitações temporárias (braço engessado) e situacionais (segurar uma criança no colo, ruído, sol na tela) que geram as mesmas necessidades.',
    'II é falsa. A habilidade é uma relação entre pessoa, tarefa e ambiente: a mesma pessoa, no mesmo dia, enfrenta luz baixa, mão ocupada, ruído e pressa.',
    'Correta. I é falsa: legendas e uso com uma mão servem também a limitações temporárias e situacionais, ou seja, a quase todo mundo em algum momento. II é falsa: a capacidade depende da tarefa e do ambiente; o que incapacita, muitas vezes, é a situação.'
  ],
  comentario: 'Situação incapacitante: a capacidade da pessoa não mudou, a situação mudou (ruído, mão ocupada, sol na tela). Por isso, resolver para o caso permanente (ter um braço só) atende também o temporário (braço engessado) e o situacional (segurando uma criança).' },

{ id: 'des-e15', semana: 4, topico: 'Roteiro do teste', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma equipe prepara um teste de usabilidade moderado do aplicativo de vacinação de uma prefeitura. A dúvida que motivou o
teste é: "pais e mães conseguem encontrar um horário compatível com a própria rotina e agendar a dose dos filhos?". Na tela do
aplicativo, o caminho passa pelos itens "Agendar", "Vacinas" e "Horários disponíveis".</p>
<p>Qual enunciado de tarefa é o mais adequado para entregar ao participante?</p>`,
  alternativas: [
    '"Você quer vacinar sua filha num sábado. Toque em Agendar, escolha Vacinas e, em Horários disponíveis, selecione o primeiro horário da manhã."',
    '"Sua filha precisa da segunda dose da vacina da gripe e só pode ir num sábado de manhã. Conte como você faria para agendar isso pelo aplicativo."',
    '"Imagine que você acabou de instalar o aplicativo da prefeitura. Explore as telas com calma, do jeito que preferir, e no final conte o que achou dele."',
    '"Sua filha de 9 anos precisa da segunda dose da vacina da gripe, e você só pode levá-la num sábado de manhã. Use o aplicativo para resolver isso."',
    '"Sua filha precisa da segunda dose da vacina da gripe. Encontre o botão Horários disponíveis, no alto da tela, e marque um horário de sábado."'
  ],
  correta: 3,
  comentarios: [
    'Tem um cenário, mas vira instrução mecânica: usa os rótulos da interface e diz onde tocar. O teste deixa de observar se a pessoa encontra o caminho, que era a dúvida.',
    'O cenário é bom, mas pede uma descrição, e não uma ação. O teste observa o que a pessoa faz; o que ela diz que faria é outra coisa.',
    'Não há tarefa nem pergunta de investigação: vira demonstração seguida de opinião. Toda tarefa precisa responder a uma dúvida da equipe.',
    'Correta. É realista (uma situação plausível com restrição de horário), pede uma ação ("use o aplicativo para resolver") e não dá pistas, pois não usa os rótulos da tela. Responde direto à dúvida sobre encontrar um horário compatível.',
    'O cenário é bom, mas entrega o rótulo e a posição do botão, que são justamente o que se quer saber se a pessoa encontra sozinha.'
  ],
  comentario: 'Um bom enunciado de tarefa é realista, pede ação e não traz pistas (não usa os rótulos da interface). Ele diz o que a pessoa quer, e não onde clicar. Toda tarefa responde a uma pergunta de investigação; sem ela, o teste vira demonstração.' },

{ id: 'des-e16', semana: 4, topico: 'Teste no processo e tipos de teste', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>Uma equipe que desenvolve o sistema de matrícula on-line de uma universidade discute como planejar e registrar os testes
de usabilidade. Avalie as afirmações.</p>
<p>I. Um teste moderado é, por natureza, qualitativo: medidas como tempo de tarefa e taxa de sucesso exigem um teste não
moderado, em que ninguém conduz a sessão.</p>
<p>II. O teste somativo é feito no início do desenvolvimento, com o objetivo de encontrar problemas e corrigi-los antes da
próxima versão.</p>
<p>III. Um teste formativo com cinco participantes é adequado para encontrar os principais problemas e entender por que eles
ocorrem, mas não para estimar com precisão a taxa de sucesso de toda a população de estudantes.</p>
<p>IV. Durante a sessão, o anotador deve registrar "a participante não entendeu a lógica do menu", e não "clicou três vezes no
item errado", porque a interpretação feita na hora economiza tempo de análise.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e III, apenas.', 'III, apenas.', 'II e III, apenas.', 'III e IV, apenas.', 'I, II e III, apenas.'],
  correta: 1,
  comentarios: [
    'I é falsa. Ser moderado (alguém conduz?) e ser qualitativo ou quantitativo (que dado se busca?) são eixos independentes: existe teste moderado quantitativo, que mede com controle das condições, e teste não moderado qualitativo, com gravação e fala.',
    'Correta. III: cinco participantes sustentam a lista de problemas e as causas, e não taxas nem notas ("4 de 5" tem margem de incerteza enorme). I, II e IV são falsas.',
    'II é falsa. O que a afirmação descreve é o teste formativo. O somativo mede e compara com uma referência (meta, versão anterior, concorrente), em geral perto do fim.',
    'IV é falsa. Durante a sessão, registra-se a observação ("clicou três vezes no item errado"). A interpretação vem depois, com todas as sessões juntas; feita na hora, ela mistura a opinião do anotador com o dado.',
    'I e II são falsas. A alternativa confunde moderação com tipo de dado e troca formativo por somativo.'
  ],
  comentario: 'Dois eixos: moderado × não moderado (alguém conduz?) e qualitativo × quantitativo (que dado se busca?). Formativo encontra e corrige problemas durante o desenvolvimento; somativo mede contra uma referência. Na sessão, registre o que a pessoa fez; interprete depois, com todas as sessões.' }
);

window.DATA.design.questoes.push(
{ id: 'des-e17', semana: 4, topico: 'Moderação', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Num teste de usabilidade moderado do aplicativo de um banco, a participante conclui sem ajuda a etapa de cadastrar um
novo destinatário de transferência. O moderador, satisfeito, pensa em dizer: "Isso, muito bem!".</p>
<p>Considere as asserções a seguir.</p>
<p>I. Durante a tarefa, o moderador deve evitar elogiar o acerto da participante.</p>
<p style="text-align:center"><strong>PORQUE</strong></p>
<p>II. O elogio sinaliza à participante que ela está no caminho certo, o que pode levá-la a buscar a aprovação do moderador em vez
de explorar a interface, interferindo no comportamento que o teste quer observar.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    'Correta. I é verdadeira: não se explica a interface nem se elogia o acerto. II é verdadeira e é o motivo de I: o moderador faz parte do experimento, e o elogio muda o comportamento observado; o teste passaria a medir a interação com o moderador, e não com o produto.',
    'As duas são verdadeiras, e II é exatamente a razão de I. Não há outro motivo mais direto para evitar o elogio.',
    'II é verdadeira. Qualquer reação do moderador, positiva ou negativa, dá pistas à participante sobre o caminho certo.',
    'I é verdadeira. Elogiar parece gentileza, mas interfere. A cordialidade cabe na abertura e no encerramento, e não durante a tarefa.',
    'As duas asserções são verdadeiras. Testa-se o sistema, e não a pessoa; elogiar o acerto transforma a sessão numa avaliação da participante.'
  ],
  comentario: 'O moderador observa sem interferir: não explica a interface, não elogia o acerto, usa o silêncio e faz perguntas neutras ("O que você espera que aconteça agora?"). Ajuda só com critério combinado antes, e toda ajuda é registrada como dado.' },

{ id: 'des-e18', semana: 4, topico: 'Acessibilidade em testes', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma equipe vai fazer testes moderados de um aplicativo de banco com duas participantes: uma mulher cega, que usa leitor de
tela no próprio celular há dez anos, com velocidade de fala e gestos configurados por ela; e uma jovem com deficiência intelectual,
que virá acompanhada da mãe. Avalie as decisões de planejamento.</p>
<p>I. A participante cega fará o teste no próprio celular, com o leitor de tela configurado por ela, de preferência de forma remota
ou em local acessível, com tempo extra previsto.</p>
<p>II. Como pensar em voz alta o tempo todo pode competir com a fala do leitor de tela, o moderador pedirá comentários nas pausas
ou fará uma conversa sobre a tarefa logo depois dela.</p>
<p>III. Se uma participante ficar travada, o moderador poderá dar uma pista, desde que siga um critério combinado antes (por
exemplo, depois de dois minutos sem avanço) e que a ajuda seja registrada como dado.</p>
<p>IV. Na sessão da jovem com deficiência intelectual, para ganhar tempo, as perguntas serão dirigidas à mãe, que conhece melhor
a filha, e só a mãe assinará o termo de consentimento.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'III e IV, apenas.', 'I, II e III, apenas.', 'II, III e IV, apenas.', 'I, II, III e IV.'],
  correta: 2,
  comentarios: [
    'Faltou III. Ajudar não é proibido; é proibido ajudar sem critério. Com regra definida antes e registro, a ajuda vira dado (dificuldade naquela etapa).',
    'IV é falsa, e I e II são verdadeiras. A participante é a jovem: as perguntas são dirigidas a ela, com frases curtas e uma instrução por vez, e o consentimento dela importa além do da responsável.',
    'Correta. I: a pessoa usa a própria tecnologia assistiva; um leitor de tela padrão de laboratório gera erros do setup, e não do produto. II: adaptar o pensar em voz alta evita sobrepor duas falas. III: ajuda com critério combinado e registrada é aceitável. IV é falsa: o acompanhante apoia, mas quem é observada e consultada é a participante.',
    'IV é falsa. Dirigir as perguntas à mãe troca o comportamento e a opinião da usuária pelos de outra pessoa. E I é verdadeira.',
    'IV é falsa. Falar com o acompanhante em vez da pessoa e pular o consentimento dela são erros clássicos em testes com pessoas com deficiência.'
  ],
  comentario: 'Teste acessível: recrutar pessoas com deficiência de verdade, deixar cada uma usar a própria tecnologia assistiva, prever tempo e pausas, oferecer consentimento em formato acessível (linguagem simples, leitura em voz alta, Libras) e dirigir-se sempre à participante, mesmo com acompanhante.' }
);
