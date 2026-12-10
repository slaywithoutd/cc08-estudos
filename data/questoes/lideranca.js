// Questões de Liderança no padrão da prova do Inteli: cenário curto, 4 alternativas, decisão justificada.
// Substituem as questões de data/lideranca.js.
window.DATA.lideranca.questoes = [];

/* ---------- Semana 1: poder, hierarquia, Challenger e ética ---------- */
window.DATA.lideranca.questoes.push(
{ id: 'lid-p01', semana: 1, topico: 'Fontes de poder', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma empresa de logística vai migrar o banco de dados do sistema de faturamento. Rafael é analista pleno, <b>não tem cargo de chefia</b> e é quem mais conhece o banco legado. Na reunião de planejamento ele diz: "se a migração rodar em horário comercial, o faturamento trava". Ele não apresenta dados naquele momento, mas o time e a gerente <b>mudam o plano na hora</b>, porque "o Rafael entende disso como ninguém".</p>
<p>Com base nas bases de poder de French e Raven, assinale a opção que identifica o poder exercido por Rafael.</p>`,
  alternativas: [
    `Poder legítimo, pois o time acatou a recomendação e a tratou como uma decisão válida para o projeto de migração.`,
    `Poder de especialista (competência), pois o time confia no domínio técnico que reconhece em Rafael, mesmo sem cargo.`,
    `Poder de referência, pois os colegas seguem Rafael por admiração pessoal e pelo desejo de se identificar com a figura dele.`,
    `Poder de recompensa, pois ao evitar a falha Rafael entrega ao time algo que todos desejam, que é cumprir o prazo.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Poder legítimo é o que vem do cargo formal, e Rafael não tem cargo de chefia. "Legítimo" não significa "aceito pelo grupo".`,
    `Correta. O time segue Rafael por causa do saber técnico reconhecido nele ("entende disso como ninguém"), independentemente de cargo: poder de especialista.`,
    `Errada. Referência é seguir alguém por admiração e identificação com a pessoa. Aqui o motivo declarado é o conhecimento do banco legado.`,
    `Errada. Recompensa exige controlar algo desejado e oferecê-lo em troca de uma conduta ("se fizer, ganha"). Rafael não oferece nada em troca.`
  ] },

{ id: 'lid-p02', semana: 1, topico: 'Caso Challenger', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Na véspera do lançamento do ônibus espacial Challenger, engenheiros alertaram que o frio comprometia os anéis de vedação. A gestão exigiu que eles provassem que o lançamento falharia e os deixou fora da decisão final.</p>
<p>Uma healthtech vai implantar amanhã um sistema de prescrição em hospitais. A analista de testes mostra que, <b>sob carga alta, a mesma dose às vezes é registrada duas vezes</b>. O diretor responde: "<b>só adio se você provar</b> que isso vai acontecer com um paciente real".</p>
<p>Com base no caso Challenger, assinale a opção com o diagnóstico correto e a conduta que corrige a causa.</p>`,
  alternativas: [
    `Falha de comunicação técnica, pois o relatório de testes era pouco claro; a analista deve refazer o relatório com mais gráficos.`,
    `Excesso de cautela da área de testes, pois falhas raras são aceitáveis; o diretor deve manter a data e corrigir em produção.`,
    `Falta de motivação da equipe, pois o time não se sente dono da entrega; o diretor deve oferecer bônus a quem cumprir a data.`,
    `Inversão do ônus da prova, pois quem aponta o risco teve de prová-lo; quem quer implantar deve demonstrar que é seguro.`
  ],
  correta: 3,
  comentarios: [
    `Errada. O alerta foi entendido; o problema é a regra de decisão imposta pelo diretor, não a clareza do relatório.`,
    `Errada. "Corrigir em produção" repete o erro do Challenger: aceita o risco sem que ninguém tenha demonstrado que é seguro.`,
    `Errada. Não há sinal de desmotivação: a analista fez o trabalho dela. Bônus por data aumentaria a pressão para calar o risco.`,
    `Correta. O critério de segurança é "prove que é seguro lançar". O diretor trocou por "prove que não é seguro", como na véspera do Challenger.`
  ] },

{ id: 'lid-p03', semana: 1, topico: 'Lentes sociológicas do poder', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Em uma agência digital, o contrato prevê 40 horas semanais, mas os desenvolvedores trabalham em quase todos os fins de semana <b>sem receber por isso</b>. Ninguém foi ameaçado nem recebeu ordem da direção. São <b>os próprios desenvolvedores</b> que dizem "quem é bom de verdade vira a noite, faz parte da nossa cultura" e que criticam o colega que sai no horário.</p>
<p>Com base nos conceitos de Pierre Bourdieu, assinale a opção que explica o que acontece nessa equipe.</p>`,
  alternativas: [
    `Violência simbólica, pois a dominação é aceita como natural pelos próprios dominados, sem que exista uma ameaça aberta.`,
    `Poder coercitivo, pois os desenvolvedores trabalham além do horário por medo de uma punição que foi anunciada pela direção da agência.`,
    `Capital simbólico, pois os desenvolvedores acumulam prestígio técnico que lhes dá autoridade nas decisões da agência.`,
    `Anomia, pois a falta de regra escrita sobre a jornada de trabalho permite que cada pessoa defina o próprio horário.`
  ],
  correta: 0,
  comentarios: [
    `Correta. A marca da violência simbólica é a aceitação: quem é prejudicado defende a prática como "cultura" e cobra os colegas.`,
    `Errada. Coerção depende de ameaça de punição, e o cenário diz que ninguém foi ameaçado. Confundir os dois é o erro mais comum.`,
    `Errada. Capital simbólico é o prestígio que dá peso à palavra de alguém. O cenário mostra aceitação de sobrecarga, não ganho de autoridade.`,
    `Errada. Há regra (contrato de 40 horas) e ninguém escolhe livremente o horário: o grupo pressiona quem sai na hora.`
  ] },

{ id: 'lid-p04', semana: 1, topico: 'Lentes sociológicas do poder', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma fintech se apresenta como "empresa sem chefes", organizada em squads autônomos. Dois fatos ocorreram no mesmo mês:</p>
<ul><li><b>Fato 1:</b> o squad escolhe linguagem, arquitetura e divisão de tarefas, mas, quando um investidor pressionou, os fundadores <b>anteciparam a data de lançamento sem consultar o time</b>.</li>
<li><b>Fato 2:</b> a daily passou a exibir um <b>ranking de tarefas concluídas por pessoa</b>, e os colegas começaram a cobrar quem aparece no fim da lista.</li></ul>
<p>Com base na crítica à gestão horizontal (Ferreira) e na ideia de vigilância de Foucault, avalie as afirmativas.</p>
<p>I. O fato 1 mostra que o time tem autonomia tática (decide o como), mas não tem autonomia estratégica (data de lançamento, orçamento).</p>
<p>II. O fato 2 mostra que, na ausência de um chefe fiscalizador, o controle sobre o trabalho das pessoas deixou de existir.</p>
<p>III. O fato 2 é um exemplo de vigilância descentralizada: o controle passa a ser exercido pelos pares e pelas métricas públicas.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [
    `I, apenas.`,
    `II, apenas.`,
    `I e III, apenas.`,
    `I, II e III.`
  ],
  correta: 2,
  comentarios: [
    `Errada. I é verdadeira, mas III também: o ranking transfere a fiscalização para o próprio grupo.`,
    `Errada. II é falsa: o controle não sumiu, mudou de mãos. Sem chefe fiscalizando, os pares e as métricas fazem esse papel.`,
    `Correta. I: a horizontalidade vale só no operacional (autonomia tática ≠ estratégica). III: vigilância panóptica descentralizada, entre pares.`,
    `Errada. II é falsa: a ausência do chefe fiscalizador não elimina o controle, que passa a ser exercido pelo grupo.`
  ] },

{ id: 'lid-p05', semana: 1, topico: 'Hierarquia saudável', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma startup de jogos com 15 pessoas se orgulha de <b>não ter regras de conduta nem canal de denúncia</b>: "aqui tudo se resolve na conversa". Depois que um desenvolvedor discordou de um sócio em uma reunião, o sócio passou a tirar tarefas dele e a fazer piadas humilhantes na frente do time. Ninguém reclama, porque <b>ninguém sabe a quem recorrer</b>.</p>
<p>Com base nos conceitos de anomia, hiperburocracia e liderança participativa, avalie as afirmativas.</p>
<p>I. A falta de regras formais protege o time, pois sem normas escritas o poder dos sócios fica mais limitado.</p>
<p>II. O caso é de anomia, e o equilíbrio vem de regras claras de conduta, canal seguro de denúncia e diálogo aberto.</p>
<p>III. A correção é adotar liderança participativa, entendida como decidir tudo por consenso e extinguir a hierarquia.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [
    `I, apenas.`,
    `II, apenas.`,
    `I e III, apenas.`,
    `II e III, apenas.`
  ],
  correta: 1,
  comentarios: [
    `Errada. I é falsa: sem regras, o poder de quem já manda se expande sem limite, o que favorece arbitrariedade e assédio.`,
    `Correta. Só II é verdadeira: ausência de regras é anomia, e o remédio é regra clara + canal seguro + diálogo, sem cair no excesso de regras.`,
    `Errada. I é falsa (falta de regra concentra poder) e III também (liderança participativa não é consenso absoluto).`,
    `Errada. III é falsa: na liderança participativa a hierarquia continua; o gestor define o quê e o porquê, e o time decide o como.`
  ] },

{ id: 'lid-p06', semana: 1, topico: 'Hierarquia saudável', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Em uma empresa de automação industrial, a engenheira júnior Bia percebeu um erro no cálculo do tempo de <b>parada de emergência</b> de uma esteira. Ela não falou na reunião, porque o gerente <b>costuma ironizar quem discorda</b> e decide tudo sozinho em poucos minutos. O erro só apareceu nos testes em campo, com retrabalho de duas semanas.</p>
<p>Com base no pilar "reduzir a distância de poder", de Lindred Greer, e na condição para o poder de competência funcionar, assinale a conduta do gerente que corrige a causa do problema.</p>`,
  alternativas: [
    `Ouvir o time sem retaliar quem discorda e depois assumir a decisão final, pois a competência só atua onde há segurança para falar.`,
    `Entregar ao time a decisão sobre o risco e sair das reuniões, pois reduzir a distância de poder significa o líder deixar de decidir.`,
    `Nomear a pessoa mais antiga da equipe como revisora dos cálculos, pois a autoridade técnica deve acompanhar o tempo de casa.`,
    `Exigir que toda discordância seja registrada em formulário assinado, pois regras mais rígidas fazem os alertas chegarem ao líder.`
  ],
  correta: 0,
  comentarios: [
    `Correta. O pilar tem duas metades: um passo atrás (escuta ativa) e um passo à frente (assumir a decisão). Sem segurança psicológica, quem sabe se cala.`,
    `Errada. Reduzir a distância não é o líder sumir nem terceirizar o risco: ele recua para ouvir e avança para assumir a escolha.`,
    `Errada. Para Greer, a autoridade vai para quem tem competência real, não para quem tem mais tempo de casa. E o medo de falar continuaria.`,
    `Errada. Mais burocracia aumenta o custo de discordar e reforça o silêncio; a causa é o medo de retaliação, não a falta de formulário.`
  ] },

{ id: 'lid-p07', semana: 1, topico: 'Caso Challenger', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Faltam 24 horas para o go-live do gateway de pagamentos de uma startup. A desenvolvedora de segurança encontra uma <b>falha na biblioteca de criptografia sob alto tráfego</b>; a correção leva três semanas. O diretor financeiro decide: "Subam assim e corrigimos em produção. <b>Quem travar a entrega sai do projeto</b>." Ele também pede à tech lead Marina que a desenvolvedora não participe da reunião final.</p>
<p>Com base nas bases de poder de French e Raven e na conduta esperada de um tech lead ético, assinale a opção com o diagnóstico e a ação corretos.</p>`,
  alternativas: [
    `O diretor usa poder de especialista; Marina deve acatar, pois quem ocupa a diretoria tem o conhecimento para avaliar o risco técnico.`,
    `O diretor usa poder legítimo e coercitivo; Marina deve documentar o risco, escalar por canal formal e negociar o prazo com dados.`,
    `O diretor usa poder de referência; Marina deve corrigir a falha em segredo após o go-live, pois assim evita conflito com a diretoria.`,
    `O diretor usa poder de recompensa; Marina deve tirar a desenvolvedora da reunião final, pois o alerta dela atrasa a decisão do grupo.`
  ],
  correta: 1,
  comentarios: [
    `Errada. O diretor decide pelo cargo, não por saber técnico; quem tem o poder de especialista é a desenvolvedora de segurança.`,
    `Correta. Cargo (legítimo) + ameaça de punição (coercitivo). O tech lead ético documenta, escala, mantém a equipe técnica na decisão e negocia com dados.`,
    `Errada. Não há admiração em jogo, e sim ameaça. Corrigir em segredo depois do go-live mantém os clientes expostos ao risco.`,
    `Errada. Ameaçar tirar do projeto é punição, não recompensa. Excluir quem achou o risco repete o que foi feito com os engenheiros do Challenger.`
  ] }
);

/* ---------- Semana 2: team building, disfunções, motivação e propósito ---------- */
window.DATA.lideranca.questoes.push(
{ id: 'lid-p08', semana: 2, topico: 'Team building', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>A equipe de suporte de uma empresa de software atrasou três entregas por <b>falhas na passagem de turno</b>. A coordenadora quer reunir o grupo para <b>analisar, com um roteiro definido, por que as passagens falham</b> e combinar ações. O RH sugeriu, no lugar disso, um dia de jogos ao ar livre.</p>
<p>Com base na distinção entre atividades e facilitações de team building, assinale a opção que classifica corretamente o que a coordenadora propõe.</p>`,
  alternativas: [
    `Atividade, pois uma reunião de análise tira o grupo do contexto habitual e por isso conta como dinâmica de integração.`,
    `Atividade, pois a proposta leva o grupo a competir em um jogo e a discutir depois as causas das falhas na passagem.`,
    `Facilitação, pois a proposta é um encontro fora do ambiente de trabalho, com jogos que aproximam os integrantes.`,
    `Facilitação, pois é uma reunião em que o grupo reflete com método sobre um desafio que está vivendo para superá-lo.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Atividade é o que tira o time do contexto habitual (jogos, música, ar livre). Uma reunião de análise do próprio trabalho não faz isso.`,
    `Errada. A coordenadora não propõe jogo algum; quem sugeriu jogos foi o RH, e isso sim seria uma atividade.`,
    `Errada. O nome está certo, mas a justificativa descreve uma atividade (sair do ambiente e jogar), que é a sugestão do RH.`,
    `Correta. Facilitação é a reunião conduzida com método para o grupo refletir sobre um desafio real, como uma retrospectiva.`
  ] },

{ id: 'lid-p09', semana: 2, topico: 'As 5 disfunções', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Na reunião de arquitetura de um squad, o tech lead apresenta sua proposta e <b>ninguém discorda</b>; a reunião termina em dez minutos. Logo depois, em um <b>chat paralelo</b>, quase todos criticam a proposta e apontam riscos que não foram ditos na reunião.</p>
<p>Com base no modelo das 5 disfunções de equipe, de Patrick Lencioni, assinale a opção que identifica a disfunção e o papel do líder para tratá-la.</p>`,
  alternativas: [
    `Medo do conflito; o líder deve estimular e moderar o debate na reunião, sem evitá-lo, para que todas as posições apareçam.`,
    `Falta de atenção aos resultados; o líder deve expor as metas do trimestre em um painel visível para toda a equipe.`,
    `Fuga da responsabilidade; o líder deve cobrar pessoalmente cada integrante que criticou a proposta fora da reunião.`,
    `Medo do conflito; o líder deve proibir o chat paralelo, pois as críticas feitas fora da reunião são a verdadeira causa do problema.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Concordância na reunião e crítica por fora é harmonia artificial. O líder busca o debate e o modera, sem interromper nem evitar.`,
    `Errada. Nada no cenário trata de metas ou de ego individual; o sintoma é a discordância que não aparece na reunião.`,
    `Errada. Fuga da responsabilidade é não cobrar os pares pelo combinado. E punir quem criticou aumentaria o medo de discordar.`,
    `Errada. A disfunção está certa, mas a medida trata o sintoma: sem o chat, as críticas continuam existindo e passam a não ser ditas em lugar nenhum.`
  ] },

{ id: 'lid-p10', semana: 2, topico: 'As 5 disfunções', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um time de e-commerce combinou, com a participação de todos, que nenhum código sobe <b>sem testes e sem revisão</b>. Dois integrantes passaram a entregar sem testes. Os colegas percebem, <b>não dizem nada a eles</b> e esperam que a gerente resolva. Hoje, a gerente é a única pessoa que cobra o combinado.</p>
<p>Com base no modelo de Lencioni, assinale a opção que identifica a disfunção e a medida que corrige a causa.</p>`,
  alternativas: [
    `Fuga da responsabilidade; a gerente deve cobrar com mais rigor e frequência, pois a cobrança é uma atribuição exclusiva de quem lidera o time.`,
    `Ausência de confiança; a gerente deve substituir os dois integrantes, pois o time não confia em quem entrega sem testes.`,
    `Fuga da responsabilidade; a gerente deve deixar os padrões explícitos e fazer os pares se cobrarem, sem centralizar em si.`,
    `Falta de comprometimento; a gerente deve refazer a votação dos padrões, pois o time ainda não decidiu o que vai seguir.`
  ],
  correta: 2,
  comentarios: [
    `Errada. A disfunção está certa, mas o remédio agrava a causa: se só a líder cobra, os pares continuam sem se cobrar.`,
    `Errada. Ausência de confiança é não se mostrar vulnerável (não admitir erro, não pedir ajuda). O cenário é de pares que não se cobram.`,
    `Correta. Na fuga da responsabilidade, o líder torna os padrões claros e faz a cobrança ser coletiva, entre pares, sem ser a única fonte dela.`,
    `Errada. O padrão foi decidido com a participação de todos e está claro; o que falta é alguém além da gerente cobrar o cumprimento.`
  ] },

{ id: 'lid-p11', semana: 2, topico: 'As 5 disfunções', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>O diretor de uma startup de educação instalou um <b>painel com as metas do time</b> e criou um bônus pelo resultado coletivo. Três meses depois, nada mudou. Nas reuniões, <b>ninguém admite erro nem pede ajuda</b>; as dificuldades só aparecem quando o prazo estoura, e as discordâncias não são ditas.</p>
<p>Lencioni organiza as 5 disfunções em uma pirâmide, em que cada uma depende da que está abaixo. Com base nesse modelo, assinale a opção que explica por que a medida não funcionou e o que o diretor deve fazer.</p>`,
  alternativas: [
    `A medida tratou a disfunção certa, mas com pouca força; o diretor deve aumentar o valor do bônus atrelado às metas exibidas no painel.`,
    `O problema é a falta de comprometimento; o diretor deve definir prazos mais curtos, pois a pressão de tempo faz o time aderir às metas.`,
    `O problema é o medo do conflito; o diretor deve decidir sozinho os temas polêmicos, pois assim poupa o time do desgaste do debate.`,
    `A medida tratou o topo da pirâmide, mas a causa está na base, a ausência de confiança; o diretor deve admitir os próprios erros primeiro.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Metas públicas tratam a falta de atenção aos resultados (topo). Aumentar o bônus insiste no nível errado.`,
    `Errada. Comprometimento vem de debate aberto e decisões claras, não de prazo curto; e o debate não acontece porque falta confiança.`,
    `Errada. O medo do conflito existe, mas nasce da falta de confiança. E o líder deve moderar o conflito, não evitá-lo decidindo sozinho.`,
    `Correta. Não admitir erro nem pedir ajuda é ausência de confiança, a base. Trata-se primeiro a disfunção mais baixa; o líder dá o exemplo de vulnerabilidade.`
  ] },

{ id: 'lid-p12', semana: 2, topico: 'As 5 disfunções', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Em um squad de uma transportadora, as reuniões terminam <b>sem definir quem faz o quê nem até quando</b>, e os mesmos temas voltam duas semanas depois. Além disso, cada desenvolvedor destaca nas apresentações <b>os números do próprio módulo</b>, embora o produto como um todo não atinja a meta.</p>
<p>Com base no modelo das 5 disfunções de Lencioni, avalie as afirmativas.</p>
<p>I. A volta dos mesmos temas indica excesso de debate; o líder deve encurtar as discussões para que o time se comprometa.</p>
<p>II. As decisões ambíguas indicam falta de comprometimento; o líder deve revisar as decisões ao fim da reunião, com responsáveis e prazos claros.</p>
<p>III. O destaque aos números individuais indica falta de atenção aos resultados; o líder deve tornar públicas as metas do time e dar o exemplo de foco no resultado coletivo.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [
    `I, apenas.`,
    `I e II, apenas.`,
    `II e III, apenas.`,
    `I, II e III.`
  ],
  correta: 2,
  comentarios: [
    `Errada. I é falsa: o comprometimento nasce do debate em que todos são ouvidos; cortar a discussão piora a adesão.`,
    `Errada. II é verdadeira, mas I é falsa: o problema não é debate demais, e sim decisão sem clareza.`,
    `Correta. II: ambiguidade se trata com decisão revisada, responsável e prazo. III: status e ego se tratam com metas coletivas visíveis e exemplo do líder.`,
    `Errada. I é falsa: Lencioni liga a falta de comprometimento à falta de debate e de clareza, não ao excesso de discussão.`
  ] },

{ id: 'lid-p13', semana: 2, topico: 'Motivação e propósito', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma empresa de robótica criou um <b>bônus por bug fechado</b> no firmware de seus robôs. Em dois meses, os desenvolvedores passaram a disputar os bugs fáceis e a entregar correções superficiais. O defeito mais grave, um <b>travamento intermitente que exige investigação</b>, continua parado, porque ninguém quer assumi-lo.</p>
<p>Com base em Daniel Pink (<i>Drive</i>), assinale a opção com a decisão mais adequada para a liderança.</p>`,
  alternativas: [
    `Aumentar o valor do bônus por bug, pois a recompensa condicionada foi baixa demais para estimular a equipe a resolver os casos mais difíceis.`,
    `Pagar de forma justa e dar autonomia, maestria e propósito, pois o prêmio condicionado reduz a criatividade em tarefa heurística.`,
    `Trocar o bônus por multa a quem deixar bug aberto, pois a punição direciona o esforço da equipe melhor do que a recompensa.`,
    `Reduzir o salário fixo e ampliar a parte variável, pois a motivação intrínseca aparece quando a renda depende do resultado.`
  ],
  correta: 1,
  comentarios: [
    `Errada. O problema não é o valor: recompensa "se-então" estreita o foco e atrapalha tarefas que exigem investigar e criar.`,
    `Correta. Depurar um travamento intermitente é tarefa heurística. Pink propõe tirar o dinheiro da mesa com pagamento justo e cuidar da motivação intrínseca.`,
    `Errada. Multa é a outra metade da motivação 2.0 (recompensa e punição) e tem o mesmo efeito sobre tarefas criativas.`,
    `Errada. Renda condicionada ao resultado é motivação extrínseca. A intrínseca vem de autonomia, maestria e propósito.`
  ] },

{ id: 'lid-p14', semana: 2, topico: 'Motivação e propósito', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma startup criou um dispositivo que guia a rotina de pessoas com dificuldade cognitiva. No pitch para clínicas, a equipe abre com "<b>temos um aparelho com LEDs, botões e alerta em três níveis</b>", depois explica como ele é configurado e encerra sem dizer por que o projeto existe. As clínicas elogiam a tecnologia, mas <b>não se envolvem</b>.</p>
<p>Com base no Golden Circle, de Simon Sinek, assinale a opção que descreve a mudança que torna a comunicação capaz de inspirar o público.</p>`,
  alternativas: [
    `Começar pelo que o produto é e detalhar mais as funções, pois o público decide pela quantidade de recursos técnicos oferecidos.`,
    `Começar por como o aparelho é configurado, pois o processo é o círculo central do modelo e é o que gera identificação.`,
    `Começar pelo porquê, a causa em que a equipe acredita, e só então explicar o como e o quê, pois é o propósito que inspira.`,
    `Começar pelo preço e pelas condições de compra, pois o propósito só interessa ao público depois que a venda foi fechada.`
  ],
  correta: 2,
  comentarios: [
    `Errada. É o que a equipe já faz: comunicar de fora para dentro (o quê → como), que informa mas não inspira.`,
    `Errada. O círculo central é o porquê; o como fica no círculo do meio.`,
    `Correta. Quem inspira comunica de dentro para fora: por quê → como → o quê. As pessoas aderem ao porquê, não à lista de funções.`,
    `Errada. Preço faz parte do "o quê". Para Sinek, o propósito vem primeiro e é o que leva as pessoas a aderir.`
  ] }
);
