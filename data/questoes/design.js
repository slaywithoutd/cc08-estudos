// Questões objetivas de Design/UX no padrão da prova do Inteli: cenário curto de uma equipe de produto,
// autor ou modelo citado no enunciado, 4 alternativas no formato "decisão, pois justificativa".
window.DATA.design.questoes = [];

/* ---------- Semana 1: acessibilidade e desenho universal ---------- */
window.DATA.design.questoes.push(
{ id: 'des-p01', semana: 1, topico: 'Modelos e tipos de deficiência', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um banco trocou os caixas eletrônicos por totens que têm <b>apenas tela sensível ao toque</b>, sem teclas com relevo e
sem saída de áudio. Um cliente <b>cego</b>, que sacava dinheiro sozinho nas máquinas antigas, passou a depender de outra pessoa.
A equipe de produto discute o que fazer.</p>
<p>Com base na definição da Lei Brasileira de Inclusão (LBI), em que a deficiência resulta da interação entre um impedimento da
pessoa e as <b>barreiras</b>, assinale a opção que apresenta a decisão de design adequada.</p>`,
  alternativas: [
    `Manter o totem e orientar o cliente a ir acompanhado ao banco, pois a limitação está na visão dele e não no equipamento.`,
    `Incluir no totem saída de áudio por fone e teclas com relevo, pois a barreira está no equipamento e é sobre ela que o projeto atua.`,
    `Abrir um guichê separado para o atendimento de clientes cegos, pois o atendimento especializado substitui a mudança no totem.`,
    `Aumentar os botões da tela sensível ao toque do totem, pois alvos maiores compensam a falta de retorno para quem não enxerga.`
  ],
  correta: 1,
  comentarios: [
    `Errada. É a leitura do modelo médico: põe o problema no corpo do cliente. A visão dele não mudou; o que mudou foi o equipamento.`,
    `Correta. O impedimento é o mesmo de antes; a perda de autonomia veio da barreira criada pelo totem. O projeto remove a barreira oferecendo outro canal (áudio e tato).`,
    `Errada. O guichê separado mantém a barreira no totem e tira a autonomia: o cliente continua sem conseguir usar o mesmo serviço que os demais.`,
    `Errada. Botão maior ajuda quem enxerga pouco ou tem pouca precisão; para quem não enxerga, falta um canal não visual.`
  ] },

{ id: 'des-p02', semana: 1, topico: 'Abordagens projetuais', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma rede municipal de escolas vai contratar uma plataforma de tarefas on-line. A equipe de produto propõe manter o site
principal como está e criar uma <b>versão "acessível" separada</b>, só com texto, atualizada depois da principal. Estudantes que
usam leitor de tela relatam que, nessa versão, as tarefas chegam com atraso e sem os vídeos.</p>
<p>Aplicando o conceito de <b>desenho universal</b> definido por Ronald Mace, assinale a opção que apresenta a decisão de design adequada.</p>`,
  alternativas: [
    `Manter a versão separada em texto e atualizá-la a cada bimestre, pois o desenho universal prevê um produto próprio para cada grupo.`,
    `Exigir que cada estudante instale um leitor de tela mais recente, pois a tecnologia assistiva dispensa mudanças na plataforma.`,
    `Pedir o laudo de cada estudante para liberar as adaptações, pois o desenho universal parte do cadastro das limitações individuais.`,
    `Projetar uma única plataforma utilizável pelo maior número de estudantes, pois o desenho universal dispensa versão especializada.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Produto separado por grupo é o oposto do desenho universal, e é a causa do atraso e da perda de conteúdo relatados.`,
    `Errada. A tecnologia assistiva fica entre a pessoa e o produto, mas só funciona se o produto for compatível com ela. O problema está na plataforma.`,
    `Errada. Coletar dados sobre habilidades para liberar adaptações é o risco do design acessível (sistema que se adapta), e não o desenho universal.`,
    `Correta. Para Mace, desenho universal é projetar para o maior número possível de pessoas, sem adaptação nem projeto especializado: uma plataforma só, com o mesmo conteúdo para todos.`
  ] },

{ id: 'des-p03', semana: 1, topico: 'Princípios do desenho universal', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>No aplicativo de agendamento de uma clínica, o botão <b>"Cancelar consulta"</b> fica colado ao botão "Confirmar presença",
tem o mesmo tamanho e a mesma cor, e o cancelamento é executado <b>no primeiro toque</b>. A central recebe todos os dias ligações de
pacientes que cancelaram a consulta sem querer e perderam o horário.</p>
<p>Aplicando o princípio de <b>tolerância ao erro</b>, um dos sete princípios do desenho universal definidos por Ronald Mace e
colaboradores, assinale a opção que apresenta a decisão de design adequada.</p>`,
  alternativas: [
    `Afastar o botão de cancelar, pedir confirmação e permitir desfazer, pois o projeto deve reduzir o dano de ações acidentais.`,
    `Exibir um tutorial obrigatório na primeira abertura, pois o uso simples e intuitivo se obtém ensinando o paciente a evitar o erro.`,
    `Suspender por um dia a conta de quem cancelar por engano, pois a penalidade leva o paciente a prestar mais atenção aos botões.`,
    `Reduzir o botão de cancelar e deixá-lo na cor do fundo, pois um controle pouco visível deixa de ser acionado sem querer.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Tolerância ao erro é minimizar riscos e consequências de ações acidentais: separar a ação perigosa, avisar antes e permitir voltar atrás.`,
    `Errada. Tutorial transfere o problema para a memória do paciente e não muda a tela que provoca o erro. Uso intuitivo é a tela se explicar sem instrução.`,
    `Errada. Punir o usuário agrava o dano da ação acidental, que é exatamente o que o princípio manda reduzir.`,
    `Errada. Esconder o controle prejudica quem precisa cancelar (fere informação perceptível) e o toque acidental continua sem volta.`
  ] },

{ id: 'des-p04', semana: 1, topico: 'WCAG 2.2 e POUR', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>O portal de matrículas de uma universidade recebeu dois relatos. Estudantes com baixa visão não conseguem ler as
instruções, escritas em <b>cinza-claro sobre fundo branco</b>. Uma estudante que navega <b>somente pelo teclado</b> preenche o
formulário, mas não consegue chegar ao botão "Enviar", que só responde ao clique do mouse.</p>
<p>Aplicando os princípios <b>POUR</b> (perceptível, operável, compreensível e robusto) da WCAG 2.2, do W3C, assinale a opção que
apresenta o diagnóstico correto e a decisão de design adequada.</p>`,
  alternativas: [
    `Reescrever as instruções em linguagem simples e padronizar os menus, pois as duas falhas pertencem ao princípio compreensível.`,
    `Corrigir a marcação do código para os leitores de tela, pois as duas falhas pertencem ao princípio robusto e independem do visual.`,
    `Aumentar o contraste do texto e fazer o botão receber foco e ativação por teclado, pois as falhas são de perceptível e de operável.`,
    `Aumentar o contraste do texto e manter o botão só para mouse, pois o princípio operável trata de quem usa tela sensível ao toque.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Compreensível trata de texto legível e comportamento previsível. Aqui o texto nem chega a ser visto e o botão nem chega a ser alcançado.`,
    `Errada. Robusto trata de compatibilidade com navegadores e tecnologias assistivas. Os relatos são de contraste e de acesso por teclado.`,
    `Correta. Contraste insuficiente impede perceber a informação (perceptível); controle que só funciona com mouse impede operar a interface (operável).`,
    `Errada. Acerta o contraste, mas operável exige que toda função esteja disponível pelo teclado, e não só por mouse ou toque.`
  ] },

{ id: 'des-p05', semana: 1, topico: 'Diversidade de interação', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma biblioteca pública vai lançar um aplicativo de empréstimo de livros. Entre os usuários há pessoas que usam
<b>teclado</b>, <b>acionador</b> (um único botão), <b>comando de voz</b> e <b>leitor de tela</b>. A equipe de produto avalia o protótipo
com base no conceito de <b>independência do dispositivo</b> e considera as afirmativas a seguir.</p>
<p>I. Cada controle do aplicativo precisa poder receber foco e ser ativado pelo dispositivo de entrada que a pessoa usa.</p>
<p>II. Um aviso dado só pela cor, como o campo com erro em vermelho, precisa de outro canal, como um texto ou um ícone.</p>
<p>III. Um gesto de arrastar como única forma de renovar o empréstimo atende a quem usa teclado, desde que venha bem explicado.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [ `I, apenas.`, `I e II, apenas.`, `II e III, apenas.`, `I, II e III.` ],
  correta: 1,
  comentarios: [
    `Errada. I é verdadeira, mas II também: informação dada por um único canal de saída exclui quem não percebe esse canal.`,
    `Correta. I: as duas ações básicas são foco e ativação, com o dispositivo que a pessoa tiver. II: a saída também precisa de mais de um canal. III é falsa.`,
    `Errada. III é falsa: explicar o gesto não o torna executável por teclado ou acionador; é preciso uma alternativa, como um botão "Renovar".`,
    `Errada. III é falsa: ação que depende de um único tipo de entrada (arrastar) quebra a independência do dispositivo.`
  ] }
);

/* ---------- Semana 2: prototipação exploratória ---------- */
window.DATA.design.questoes.push(
{ id: 'des-p06', semana: 2, topico: 'Duplo diamante e ideação', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma startup de entregas de mercado percebeu que muitos clientes <b>abandonam o pedido antes de pagar</b>. Na primeira
reunião, um diretor propõe construir um chat de suporte dentro do aplicativo. Ninguém da equipe <b>conversou com clientes</b> nem
observou onde e por que o abandono acontece.</p>
<p>Com base no modelo do <b>duplo diamante</b>, do Design Council (descobrir, definir, desenvolver e entregar), assinale a opção que
apresenta a decisão adequada para a equipe.</p>`,
  alternativas: [
    `Seguir para a fase de entregar e construir o chat de suporte, pois a primeira solução proposta costuma ser a mais viável.`,
    `Começar pela fase de desenvolver e gerar variações do chat, pois divergir sobre a solução substitui a pesquisa do problema.`,
    `Voltar à fase de descobrir e investigar com os clientes a causa do abandono, pois o problema ainda não foi definido.`,
    `Fechar a fase de definir adotando o chat como solução, pois convergir cedo reduz o custo de explorar outras alternativas.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Entregar é a última convergência. Sem saber a causa do abandono, a equipe pode construir bem a solução do problema errado.`,
    `Errada. Desenvolver diverge sobre soluções, mas já dentro do segundo diamante. As variações seriam todas do chat, sem saber se suporte é a causa.`,
    `Correta. O primeiro diamante trata do problema: descobrir (divergir, pesquisar) e definir (convergir). A equipe pulou direto para a solução.`,
    `Errada. Definir converge sobre o problema, e não sobre a solução; e só se converge depois de ter divergido na descoberta.`
  ] },

{ id: 'des-p07', semana: 2, topico: 'Duplo diamante e ideação', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe de <b>seis pessoas</b> fez uma sessão de ideação falada para repensar a tela inicial de um aplicativo de
academia. <b>Duas pessoas falaram quase o tempo todo</b>, as outras só concordaram, e a sessão terminou com quatro ideias muito
parecidas entre si.</p>
<p>Considerando as dinâmicas de ideação usadas na fase divergente do duplo diamante, como o <b>brainwriting 6-3-5</b>, assinale a
opção que apresenta a decisão adequada para a próxima sessão.</p>`,
  alternativas: [
    `Usar o brainwriting 6-3-5, em que cada pessoa escreve três ideias por rodada, pois isso amplia a quantidade e a variedade.`,
    `Pedir à gerente que escolha a melhor das quatro ideias, pois convergir logo evita que a sessão se disperse em propostas fracas.`,
    `Repetir a discussão falada dando mais tempo aos dois que mais falam, pois eles conhecem o produto melhor do que os colegas.`,
    `Passar ao protótipo de alta fidelidade da ideia mais votada, pois o detalhamento visual substitui a geração de alternativas.`
  ],
  correta: 0,
  comentarios: [
    `Correta. No brainwriting todos escrevem antes de discutir, então a voz dominante não filtra as ideias; no 6-3-5, seis pessoas escrevem três ideias a cada cinco minutos e passam a folha adiante.`,
    `Errada. Escolher entre quatro ideias parecidas é convergir sem ter divergido: o problema da sessão foi a falta de variedade.`,
    `Errada. Reforça a causa do problema, que é a concentração da fala em duas pessoas.`,
    `Errada. Alta fidelidade cedo fixa uma única ideia e apaga as outras possibilidades antes de elas serem geradas.`
  ] },

{ id: 'des-p08', semana: 2, topico: 'Prototipação', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>A equipe que cria o aplicativo de uma feira de produtores locais tem <b>três conceitos diferentes de navegação</b> e
não sabe qual funciona melhor para os clientes. Um designer propõe gastar <b>três semanas</b> em um protótipo de alta fidelidade
de um dos conceitos, com cores e animações finais.</p>
<p>Com base nos princípios da prototipação ("experimentar do jeito mais rápido" e "todo protótipo é um filtro"), assinale a opção
que apresenta a decisão de design adequada.</p>`,
  alternativas: [
    `Fazer o protótipo de alta fidelidade de um só conceito, pois o acabamento visual é o que revela qual navegação funciona melhor.`,
    `Programar a versão final do conceito preferido da equipe, pois o protótipo atrasa a entrega e repete o trabalho da engenharia.`,
    `Escolher o conceito por votação interna e prototipar depois, pois o protótipo serve para apresentar a solução já decidida.`,
    `Fazer protótipos rápidos em papel dos três conceitos e testá-los, pois a baixa fidelidade permite comparar ideias a baixo custo.`
  ],
  correta: 3,
  comentarios: [
    `Errada. A dúvida é de estrutura (qual navegação), e não de acabamento. Três semanas em um conceito descartam os outros dois sem teste.`,
    `Errada. Programar é a forma mais cara de descobrir que o conceito estava errado; o protótipo existe para aprender antes disso.`,
    `Errada. O protótipo é instrumento de aprendizagem, e não de apresentação. Votação interna mostra a preferência da equipe, não o uso pelos clientes.`,
    `Correta. Cada protótipo filtra possibilidades; no começo, vários protótipos simples respondem à pergunta "qual conceito?" e a fidelidade sobe depois.`
  ] },

{ id: 'des-p09', semana: 2, topico: 'Prototipação', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Uma fintech quer lançar um recurso que arredonda cada compra e guarda o troco em uma reserva. A equipe tem duas
dúvidas: se os clientes <b>vão querer usar</b> o recurso e se o banco parceiro <b>consegue processar</b> os arredondamentos em tempo
real. A diretoria propõe seis meses de desenvolvimento e descobrir as respostas no lançamento.</p>
<p>Com base nos riscos de produto descritos por Marty Cagan (SVPG) — <b>valor, usabilidade, viabilidade técnica e viabilidade de
negócio</b> —, assinale a opção que apresenta a decisão adequada.</p>`,
  alternativas: [
    `Construir o produto completo e medir o uso após o lançamento, pois só o produto final permite avaliar valor e viabilidade técnica.`,
    `Testar o interesse com um protótipo para clientes e a integração com um protótipo técnico, pois cada risco se reduz antes da engenharia.`,
    `Fazer um protótipo de alta fidelidade das telas e validá-lo com a diretoria, pois a aprovação interna reduz o risco de valor e o técnico.`,
    `Testar apenas a usabilidade das telas com cinco clientes, pois quem consegue usar o recurso demonstra que ele tem valor e é viável.`
  ],
  correta: 1,
  comentarios: [
    `Errada. É a opção mais cara: os dois riscos só aparecem depois de seis meses de engenharia, quando corrigir custa mais.`,
    `Correta. As dúvidas são de valor (querem usar?) e de viabilidade técnica (dá para construir?). Cada uma pede um protótipo próprio, barato, antes de construir o produto.`,
    `Errada. A diretoria não é o cliente, então não responde ao risco de valor; e telas não testam a integração com o banco.`,
    `Errada. Usabilidade é outro risco: conseguir usar não mostra que vale a pena usar, nem que o banco consegue processar.`
  ] }
);

/* ---------- Semana 3: ergonomia ---------- */
window.DATA.design.questoes.push(
{ id: 'des-p10', semana: 3, topico: 'Ergonomia e antropometria', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma rede de farmácias instalou prateleiras de autoatendimento cuja altura máxima foi definida pelo <b>alcance médio
(percentil 50)</b> das clientes adultas. Depois da instalação, muitas clientes mais baixas relatam que <b>não alcançam</b> os produtos
da prateleira de cima.</p>
<p>Com base no uso de <b>percentis antropométricos</b> em projeto, assinale a opção que apresenta a decisão de design adequada.</p>`,
  alternativas: [
    `Definir a altura máxima pelo alcance do percentil 5, pois o que a pessoa de menor alcance atinge as demais também atingem.`,
    `Manter a altura definida pelo percentil 50, pois projetar para a média acomoda a maior parte das clientes adultas da loja.`,
    `Definir a altura máxima pelo alcance do percentil 95, pois as pessoas mais altas são as que têm mais dificuldade de alcance.`,
    `Usar medidas de alcance de outro país com mais dados, pois o percentil de uma medida independe da população em que foi obtido.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Alcance se projeta pelo extremo menor (P5): quem alcança menos define o limite. Folga e espaço, ao contrário, se projetam pelo maior (P95).`,
    `Errada. No P50, metade da população tem alcance menor do que o valor usado: é o que as clientes estão relatando.`,
    `Errada. Inverte a regra: P95 serve para folga (altura de porta, espaço para as pernas). Para alcance, deixaria quase todas sem alcançar.`,
    `Errada. Dado antropométrico vale para a população em que foi medido; usar outra população leva a dimensões erradas.`
  ] },

{ id: 'des-p11', semana: 3, topico: 'Biomecânica e Lei de Fitts', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>No sistema de caixa de uma padaria, usado em um tablet, os operadores registram os itens em uma lista na parte de
baixo da tela. O botão <b>"Finalizar venda"</b> é <b>pequeno</b> e fica no <b>canto superior oposto</b>. Os operadores relatam que
demoram para acertá-lo e que tocam fora dele quando a fila aumenta.</p>
<p>Aplicando a <b>Lei de Fitts</b>, que relaciona o tempo para acertar um alvo com a distância até ele e com a sua largura, assinale
a opção que apresenta a decisão de design adequada.</p>`,
  alternativas: [
    `Reduzir o botão e mantê-lo no canto superior, pois alvos menores exigem mais atenção e por isso são acertados mais rápido.`,
    `Mover o botão para dentro de um menu de três níveis, pois o tempo de acerto depende do número de opções e não do tamanho.`,
    `Trocar a cor do botão para vermelho e manter posição e tamanho, pois o tempo de acerto depende do contraste do alvo com o fundo.`,
    `Aumentar o botão e aproximá-lo da lista de itens, pois o tempo de acerto cai quando a distância diminui e o alvo cresce.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Inverte a lei: quanto menor a largura do alvo, maior o tempo de movimento e maior a chance de errar o toque.`,
    `Errada. Número de opções é assunto de outra lei (tempo de decisão). A Lei de Fitts trata de distância e largura, e o menu ainda acrescenta toques.`,
    `Errada. Cor ajuda a encontrar o botão com os olhos, mas o movimento da mão continua longo e o alvo continua pequeno.`,
    `Correta. Pela Lei de Fitts, o tempo cresce com a razão entre distância e largura: aproximar o botão de onde a mão está e aumentá-lo reduz tempo e erros.`
  ] },

{ id: 'des-p12', semana: 3, topico: 'Ergonomia e antropometria', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Em uma central de atendimento, os operadores relatam <b>dor no punho</b> e cometem mais erros de digitação nas últimas
horas do turno, que não tem pausas programadas. A gerência propõe avaliar o posto de trabalho medindo apenas o <b>número de chamadas
por hora</b>. Com base na definição de ergonomia e nos domínios da Associação Internacional de Ergonomia (IEA), a equipe de design
considera as afirmativas a seguir.</p>
<p>I. Medir apenas as chamadas por hora é suficiente, pois o objetivo da ergonomia é o desempenho do sistema.</p>
<p>II. A análise deve considerar em conjunto a pessoa, a tarefa e o ambiente em que o trabalho acontece.</p>
<p>III. A dor no punho é tema da ergonomia física, e a organização de turnos e pausas, da ergonomia organizacional.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [ `I, apenas.`, `I e II, apenas.`, `II e III, apenas.`, `I, II e III.` ],
  correta: 2,
  comentarios: [
    `Errada. I é falsa: a ergonomia busca desempenho e bem-estar ao mesmo tempo; medir só desempenho acaba justificando a fadiga.`,
    `Errada. II é verdadeira, mas I é falsa: chamadas por hora não mostram a dor nem o custo para o corpo.`,
    `Correta. II: a ergonomia é sistêmica (pessoa, tarefa e ambiente juntos). III: física trata de corpo, postura e esforço; organizacional, de turnos, equipes e processos.`,
    `Errada. I é falsa: o objetivo é duplo, desempenho e bem-estar.`
  ] },

{ id: 'des-p13', semana: 3, topico: 'Situação incapacitante e ability-based design', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Os entregadores de um aplicativo de refeições usam o celular preso à moto, <b>sob sol forte</b>, <b>de luvas</b> e com
uma das mãos no guidão. Eles relatam que erram os botões, pequenos e de baixo contraste, e aceitam corridas sem querer. Um gerente
afirma que não é um caso de acessibilidade, porque nenhum deles tem deficiência.</p>
<p>Com base nos conceitos de <b>situação incapacitante</b> e de <b>ability-based design</b>, proposto por Jacob Wobbrock, assinale a opção
que apresenta a decisão de design adequada.</p>`,
  alternativas: [
    `Manter a interface e treinar os entregadores a parar a moto e tirar as luvas, pois é a pessoa que deve se ajustar ao sistema.`,
    `Oferecer alvos maiores, alto contraste e comando de voz, pois o contexto limita a capacidade e é o sistema que deve se ajustar.`,
    `Manter a interface atual, pois a limitação causada pelo contexto é passageira e a acessibilidade trata de deficiência permanente.`,
    `Criar um aplicativo separado para entregadores com deficiência, pois a limitação relatada decorre do corpo e não do contexto.`
  ],
  correta: 1,
  comentarios: [
    `Errada. É o inverso do ability-based design, que parte do que a pessoa consegue fazer naquela situação e ajusta o sistema a isso.`,
    `Correta. Sol, luva e mão ocupada reduzem visão e precisão sem que a pessoa mude: é situação incapacitante. A resposta é o sistema se ajustar às habilidades disponíveis.`,
    `Errada. A capacidade exigida pelo produto é a mesma, venha a limitação do corpo ou do contexto; as soluções de acessibilidade servem aos dois casos.`,
    `Errada. Os entregadores não mudaram; quem limita é o contexto de uso. E produto separado não resolve o erro de toque no aplicativo atual.`
  ] },

{ id: 'des-p14', semana: 3, topico: 'Biomecânica e Lei de Fitts', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Em um centro de distribuição, os conferentes usam um leitor de código de barras com <b>gatilho duro</b> e precisam
<b>erguer o braço acima do ombro</b> para ler as etiquetas, <b>centenas de vezes por turno</b>. Eles relatam dor no ombro e na mão, e o
número de leituras cai nas últimas horas.</p>
<p>Com base nos conceitos de <b>biomecânica</b> aplicados ao projeto (postura mantida, força de preensão e movimento repetitivo),
assinale a opção que apresenta a decisão de design adequada.</p>`,
  alternativas: [
    `Aumentar a meta de leituras por hora dos conferentes, pois a queda de ritmo no fim do turno indica falta de motivação e não fadiga.`,
    `Aumentar o tamanho da letra na tela do leitor de código, pois a queda de ritmo no fim do turno decorre da carga de percepção visual.`,
    `Suavizar o gatilho e baixar as etiquetas para a altura do cotovelo, pois força, repetição e postura mantida geram fadiga.`,
    `Selecionar apenas os conferentes mais fortes para a função, pois ajustar o equipamento custa mais do que escolher quem o utiliza.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Trata o sintoma como falta de vontade e aumenta a repetição, que é uma das causas da dor.`,
    `Errada. Aplica o conceito vizinho (percepção visual). Os relatos são de dor em ombro e mão, ligados a postura, força e repetição.`,
    `Correta. A biomecânica olha o que o corpo consegue fazer e por quanto tempo: reduzir a força do acionamento e tirar o braço da postura elevada ataca as causas da fadiga.`,
    `Errada. Selecionar o usuário é a estratégia mais excludente e não remove a causa: braço erguido e repetição cansam também quem é forte.`
  ] }
);

/* ---------- Semana 4: teste de usabilidade moderado ---------- */
window.DATA.design.questoes.push(
{ id: 'des-p15', semana: 4, topico: 'Teste no processo e tipos de teste', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma empresa de cursos on-line aplicou um questionário a 200 alunos, e <b>90% responderam que o cadastro é "fácil"</b>.
Os registros do sistema, porém, mostram que <b>metade das pessoas abandona o cadastro</b> na terceira etapa. A equipe de produto
precisa entender o que acontece nessa etapa.</p>
<p>Com base na diferença entre <b>comportamento e opinião</b> nos métodos de pesquisa com usuários, assinale a opção que apresenta
a decisão adequada.</p>`,
  alternativas: [
    `Reaplicar o questionário a um número maior de alunos, pois uma amostra maior de opiniões mostra em que ponto o cadastro falha.`,
    `Manter o cadastro como está, pois a opinião favorável da maioria indica que o abandono tem causa externa ao design das telas.`,
    `Fazer um grupo focal para discutir o cadastro, pois a conversa em grupo revela o comportamento de cada pessoa diante da tela.`,
    `Observar algumas pessoas fazendo o cadastro em um teste de usabilidade, pois o teste mostra o que elas fazem e não o que dizem.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Mais respostas dão mais opinião, e não comportamento. O questionário já mostrou que o que as pessoas dizem não coincide com o que fazem.`,
    `Errada. O dado de comportamento (abandono na etapa 3) contradiz a opinião; ignorá-lo é escolher a evidência mais fraca.`,
    `Errada. Grupo focal também coleta o que as pessoas dizem, com a influência do grupo. Ninguém é observado usando a tela.`,
    `Correta. Teste de usabilidade é pessoa representativa fazendo tarefa representativa enquanto alguém observa: mostra onde e por que o cadastro trava.`
  ] },

{ id: 'des-p16', semana: 4, topico: 'Moderação', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Em um teste de usabilidade moderado do protótipo de um aplicativo de exames laboratoriais, a participante para em uma
tela e pergunta: <b>"É aqui que eu clico para ver o resultado?"</b>. Nas sessões anteriores, o moderador respondeu "isso, no botão
azul" e elogiou cada acerto. A equipe notou que essas sessões <b>quase não revelaram problemas</b>.</p>
<p>Com base nas técnicas de moderação de testes de usabilidade (<b>eco, bumerangue e Columbo</b>), assinale a opção que apresenta a
conduta adequada do moderador.</p>`,
  alternativas: [
    `Devolver a pergunta, como em "o que você espera que aconteça se clicar aí?", pois explicar o caminho esconde o problema da tela.`,
    `Indicar o botão correto assim que a participante hesitar, pois a tarefa precisa ser concluída para que a sessão produza dados.`,
    `Elogiar cada acerto da participante, pois o reforço positivo deixa a pessoa à vontade e torna o comportamento dela mais natural.`,
    `Encerrar a tarefa e explicar como a tela funciona, pois o objetivo do teste é avaliar se a participante aprende a usar o sistema.`
  ],
  correta: 0,
  comentarios: [
    `Correta. É a técnica do bumerangue: a pergunta volta para a participante, de forma neutra, e a dúvida dela vira evidência sobre a tela.`,
    `Errada. A hesitação é o dado. Se o moderador mostra o caminho, a tarefa termina, mas ninguém descobre por que a tela não se explicou.`,
    `Errada. Elogio sinaliza o caminho "certo" e faz a pessoa buscar aprovação; o moderador não explica nem elogia.`,
    `Errada. O teste avalia o sistema, e não a participante. Explicar a tela encerra a observação justamente onde o problema apareceu.`
  ] },

{ id: 'des-p17', semana: 4, topico: 'Roteiro do teste', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>Uma equipe prepara o teste de usabilidade moderado do aplicativo de recarga do cartão de transporte de uma cidade,
com <b>cinco participantes</b>. O rascunho do roteiro traz a tarefa <b>"Toque em 'Recarga' no menu e depois em 'Pix' para colocar
R$ 20 no cartão"</b> e, logo depois dela, a pergunta <b>"Você achou fácil, né?"</b>. Ao revisar o roteiro, a equipe considera as
afirmativas a seguir.</p>
<p>I. O enunciado da tarefa deve dar apenas o objetivo, como "coloque R$ 20 no seu cartão", sem citar os nomes dos botões, pois o
caminho é o que se quer observar.</p>
<p>II. A pergunta feita depois da tarefa está adequada, pois confirma com a pessoa a impressão que o moderador teve.</p>
<p>III. Com cinco participantes, o resultado esperado é a lista de problemas e de suas causas, e não uma taxa de sucesso que
represente todos os usuários.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [ `I, apenas.`, `II, apenas.`, `I e II, apenas.`, `I e III, apenas.` ],
  correta: 3,
  comentarios: [
    `Errada. I é verdadeira, mas III também: teste qualitativo com poucas pessoas encontra problemas e causas, e não mede taxa.`,
    `Errada. II é falsa: "achou fácil, né?" é pergunta indutora, que já traz a resposta. A neutra seria "como foi fazer essa tarefa?".`,
    `Errada. II é falsa (pergunta indutora) e III, que ficou de fora, é verdadeira.`,
    `Correta. I: tarefa que dita os botões vira demonstração e não mostra se a pessoa acha o caminho. III: 3 a 5 participantes bastam para achar problemas, não para medir. II é falsa.`
  ] },

{ id: 'des-p18', semana: 4, topico: 'Teste no processo e tipos de teste', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma ONG desenvolve um aplicativo para agendar doações de alimentos. O cronograma prevê <b>um único teste com usuários,
na véspera do lançamento</b>, depois de tudo programado, "para validar o produto". Em um projeto anterior da mesma equipe, os problemas
encontrados nesse momento <b>não puderam ser corrigidos</b> a tempo.</p>
<p>Com base no papel do <b>teste formativo</b> no ciclo de design (protótipo, teste e iteração), assinale a opção que apresenta a
decisão adequada.</p>`,
  alternativas: [
    `Testar protótipos desde cedo, corrigir e testar de novo, pois o teste formativo serve para encontrar problemas durante o projeto.`,
    `Manter o teste único na véspera do lançamento, pois o teste é a etapa final que confirma a qualidade do que foi construído.`,
    `Trocar o teste por uma revisão feita pelos desenvolvedores, pois quem construiu o sistema reconhece melhor as falhas de uso.`,
    `Testar desde cedo com um questionário de satisfação, pois o teste formativo mede a nota do produto e a compara com uma referência.`
  ],
  correta: 0,
  comentarios: [
    `Correta. O teste é uma volta do ciclo, e não a etapa final: testar cedo, com protótipo, encontra o problema quando corrigir ainda é barato.`,
    `Errada. Repete o que deu errado no projeto anterior: achar o problema quando já não há tempo de corrigir.`,
    `Errada. Quem construiu já conhece o caminho e não erra onde o usuário erra; o teste precisa de pessoas representativas do público.`,
    `Errada. Medir e comparar com uma referência é o teste somativo; e questionário coleta opinião, não comportamento.`
  ] }
);
