// Questões novas de Liderança, no formato ENADE. Substituem as questões de data/lideranca.js.
window.DATA.lideranca.questoes = [];

/* ---------- Semana 1: poder, hierarquia, Challenger e ética ---------- */
window.DATA.lideranca.questoes.push(
{ id: 'lid-e01', semana: 1, topico: 'Fontes de poder', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Em uma software house, a desenvolvedora Júlia não tem cargo de liderança e entrou na empresa há poucos meses. Ela é
muito querida: generosa, bem-humorada, sempre ajuda quem está travado. Quando Júlia sugere adotar um padrão para as mensagens
de commit, quase todo o time adere na mesma semana. Perguntados, vários colegas dizem que não sabem bem que vantagem técnica o
padrão traz, mas que "se a Júlia está propondo, eu topo".</p>
<p>Segundo a classificação das bases de poder de French e Raven, a influência de Júlia nesse episódio se apoia principalmente no
poder</p>`,
  alternativas: [
    'legítimo, porque a proposta foi aceita como válida pelo grupo.',
    'de especialista (competência), porque padrões de commit são uma questão técnica.',
    'de informação, porque o conteúdo da proposta convenceu o time por si só.',
    'de referência, porque nasce da admiração e da identificação dos colegas com ela.',
    'de recompensa, porque ajudar quem está travado é uma forma de oferecer algo desejado.'
  ],
  correta: 3,
  comentarios: [
    'Errada. "Legítimo" na classificação não quer dizer "aceito pelo grupo": é o poder que vem do cargo formal. Júlia não ocupa nenhum cargo de liderança.',
    'Errada. O tema é técnico, mas os colegas não aderem pelo domínio técnico de Júlia: ela é nova na empresa e eles nem sabem explicar a vantagem do padrão.',
    'Errada. No poder de informação, o argumento convence por si, não importa quem o apresente. Aqui ocorre o contrário: os colegas não conhecem a vantagem e aderem por causa de quem propôs.',
    'Correta. O time segue Júlia porque gosta dela e se identifica com ela ("se a Júlia está propondo, eu topo"). Influência baseada em admiração e identificação é o poder de referência (referente).',
    'Errada. O poder de recompensa depende de controlar algo desejado e oferecê-lo em troca de uma conduta ("se fizer, ganha"). Júlia não condiciona sua ajuda à adesão ao padrão.'
  ],
  comentario: 'Bases de poder: legítimo (cargo), recompensa (dar algo desejado), coercitivo (punir), referência (admiração e identificação), especialista ou competência (saber técnico reconhecido) e informação (o conteúdo convence por si). Para classificar, pergunte por que as pessoas obedecem: pelo cargo, pelo prêmio, pelo medo, pela pessoa, pelo saber dela ou pelo argumento.' },

{ id: 'lid-e02', semana: 1, topico: 'Caso Challenger', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>É a véspera da implantação, em hospitais, de um sistema que controla a dosagem de medicamentos. O engenheiro de testes
mostra que, sob carga alta, o sistema às vezes registra a mesma dose duas vezes. O gerente responde: "Só adio se você me provar,
com dados de produção, que isso vai acontecer com pacientes reais. Sem essa prova, implantamos amanhã."</p>
<p>Considere as asserções a seguir.</p>
<p>I. A fala do gerente inverte o critério de segurança, transferindo o ônus da prova de quem quer lançar para quem aponta o
risco.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. Num protocolo de segurança adequado a sistemas críticos, quem quer lançar precisa demonstrar que é seguro lançar; na
dúvida, não se lança.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    'Correta. II é verdadeira e é o padrão que permite reconhecer o erro: o ônus da prova deve ficar com quem quer lançar ("prove que é seguro"). I é verdadeira justamente por isso: exigir que o engenheiro prove o dano com dados de produção, que só existiriam depois do lançamento, é passar para "prove que não é seguro". Foi a mesma inversão da noite anterior ao lançamento do Challenger, em 1986.',
    'Errada. As duas são verdadeiras e há relação: só se pode falar em inversão porque existe o critério correto descrito em II.',
    'Errada. II é verdadeira; é o protocolo original de segurança.',
    'Errada. I é verdadeira. O gerente exige que quem aponta o risco prove que ele vai se concretizar.',
    'Errada. As duas asserções são verdadeiras.'
  ],
  comentario: 'Protocolo correto: "prove que é seguro lançar" (o ônus é de quem quer lançar). Protocolo invertido: "prove que não é seguro" (o ônus passa para quem alerta). A inversão não é um erro técnico; é uma decisão gerencial e de poder. Em TI, ela costuma aparecer como "a gente corrige em produção".' },

{ id: 'lid-e03', semana: 1, topico: 'Lentes sociológicas do poder', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma startup se apresenta como "flat": não há chefes, cada squad escolhe linguagem, arquitetura e ferramentas, e a
sexta-feira tem cerveja e puff. Em toda daily, um painel exibe as tarefas fechadas por pessoa, e os próprios colegas passaram a
cobrar quem fecha menos. Quando os investidores pediram para antecipar o lançamento, a nova data chegou pronta dos fundadores.
Uma desenvolvedora que discordava do novo prazo acabou dizendo que "aqui todo mundo veste a camisa" e passou a fazer horas extras
sem receber, como os demais, sem que ninguém a tivesse ameaçado.</p>
<p>Avalie as afirmações.</p>
<p>I. A desenvolvedora que passa a tratar horas extras não pagas como algo natural ilustra o poder coercitivo, já que a pressão
do grupo e do prazo funcionou como punição implícita.<br>
II. Como o squad decide linguagem, arquitetura e ferramentas sem consultar ninguém, a startup tem de fato uma estrutura
horizontal, e a antecipação da data foi uma exceção pontual.<br>
III. O painel e a cobrança entre colegas ilustram a vigilância panóptica descentralizada: o controle não desaparece, ele se
distribui pelo próprio grupo.<br>
IV. A decisão sobre a data, tomada pelos fundadores, mostra que a autonomia do squad é tática, e não estratégica.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['III, apenas.', 'III e IV, apenas.', 'I e III, apenas.', 'II e IV, apenas.', 'I, III e IV, apenas.'],
  correta: 1,
  comentarios: [
    'Errada. IV também está correta: o time escolhe o "como" (linguagem, arquitetura), mas a decisão de lançar vem de cima.',
    'Correta. III: métricas públicas e cobrança entre pares são a vigilância panóptica descentralizada (cada um vigia todos). IV: autonomia sobre o código não inclui a decisão de negócio, que é reimplantada de cima sob pressão de investidores. I é falsa: ninguém a ameaçou; ela internalizou a lógica dominante, o que é violência simbólica (Bourdieu), não poder coercitivo. II é falsa: a horizontalidade fica restrita ao nível operacional e some justamente quando há pressão de investidores; não é exceção, é o padrão.',
    'Errada. I é falsa. O enunciado diz que não houve ameaça; aceitar como natural a lógica de quem domina é violência simbólica, não coerção.',
    'Errada. II é falsa. Autonomia para escolher a técnica não faz a estrutura ser horizontal: quando surgem pressões de investidores, a hierarquia vertical volta, como no caso da data.',
    'Errada. Inclui I, que é falsa: sem ameaça de punição, não há poder coercitivo; o caso é de violência simbólica.'
  ],
  comentario: 'Foucault: o poder circula em rede, inclusive como vigilância entre pares. Bourdieu: violência simbólica é a dominação aceita como natural pelo dominado. O "mito da gestão horizontal": a horizontalidade costuma ficar no nível operacional; autonomia tática não é autonomia estratégica. Expressões como "vestir a camisa" funcionam como dispositivos simbólicos que escondem conflitos de interesse.' },

{ id: 'lid-e04', semana: 1, topico: 'Hierarquia saudável', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Numa reunião de planejamento, um desenvolvedor pleno aponta que a arquitetura escolhida não suporta o pico de acessos
previsto para a campanha de fim de ano. A tech lead, que tinha defendido essa arquitetura, para a apresentação, ouve com atenção,
faz perguntas e reconhece que não tinha considerado aquele cenário. Em seguida, diz ao time: "Não quero impor nada. Vocês votam
e decidem entre adiar a campanha ou lançar assim; se der errado, a decisão foi do time."</p>
<p>Lindred Greer propõe, entre os pilares de uma hierarquia saudável, reduzir a distância de poder entre o líder e o time. À luz
desse pilar, assinale a análise correta da conduta da tech lead.</p>`,
  alternativas: [
    'Agiu bem nos dois momentos: ouviu o risco com humildade e, ao levar a escolha ao voto, incluiu o time numa decisão que afeta diretamente o trabalho dele.',
    'Errou ao recuar: ao admitir diante do time que não tinha considerado o cenário, enfraqueceu a autoridade técnica que sustenta a liderança baseada em especialização.',
    'O problema é de forma da estrutura: numa carreira em pirâmide de base larga, o pleno teria apontado o risco antes, e a líder não precisaria recuar.',
    'Agiu bem nos dois momentos, pois reduzir a distância de poder significa justamente dividir com o time o peso das decisões difíceis.',
    'Acertou no passo atrás, ao ouvir o risco, e errou no passo à frente: devia assumir a decisão difícil em vez de transferir o risco ao time.'
  ],
  correta: 4,
  comentarios: [
    'Errada. Soa participativo, mas liderança participativa não é consenso absoluto nem votação de tudo. Entregar a decisão de risco ao voto, com o aviso "se der errado, a decisão foi do time", só tira da líder a responsabilidade pela escolha.',
    'Errada. Recuar para ouvir quem aponta um risco é exatamente o que o pilar pede (escuta ativa e humildade epistêmica). A especialização dá autoridade a quem tem competência real, não a quem nunca admite um erro; insistir para "não perder autoridade" leva ao silêncio do time.',
    'Errada. Pirâmide × escada trata da competição entre colegas por cada degrau. O pleno falou e foi ouvido; o problema está na segunda metade da conduta da líder, não na forma da carreira.',
    'Errada. É a leitura invertida do pilar. Reduzir a distância de poder é ouvir (passo atrás) e, depois, avançar e assumir o peso da escolha (passo à frente), sem terceirizar o risco para a equipe.',
    'Correta. O pilar tem duas metades. Um passo atrás: recuar para ouvir o risco, mesmo contra o próprio plano (ela fez). Um passo à frente: avançar com firmeza e assumir a decisão difícil, sem terceirizar o risco para a equipe (ela não fez, ao delegar a escolha e a culpa ao voto).'
  ],
  comentario: 'Pilares de Greer: liderança baseada em especialização; áreas de domínio e autonomia real; pirâmide, não escada; reduzir a distância de poder (um passo atrás para ouvir, um passo à frente para assumir). A pegadinha é achar que "reduzir a distância" é o líder sumir ou decidir tudo por votação.' }
);

window.DATA.lideranca.questoes.push(
{ id: 'lid-e05', semana: 1, topico: 'Fontes de poder', dificuldade: 'difícil', formato: 'assercao-razao',
  enunciado: `<p>Numa fintech, a desenvolvedora sênior de segurança é a maior referência técnica da empresa: os colegas costumam
seguir suas recomendações antes mesmo de o gerente opinar. Na véspera de um lançamento, ela identifica uma vulnerabilidade grave,
mas não a menciona na reunião de liberação. Depois, explica a uma colega: "Da última vez que discordei do diretor, fui tirada do
projeto principal."</p>
<p>Considere as asserções a seguir.</p>
<p>I. Nesse caso, o poder de competência da desenvolvedora não bastou para que o risco chegasse à decisão de lançamento.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. O poder de competência é reconhecido pelos pares como legítimo, independentemente do cargo formal que a pessoa ocupa.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 1,
  comentarios: [
    'Errada. As duas são verdadeiras, mas II não explica I. II é a definição do poder de competência e, se algo, sugeriria que ela seria ouvida. O que explica o silêncio é outra coisa: a falta de segurança psicológica, depois da retaliação sofrida.',
    'Correta. I é verdadeira: a vulnerabilidade não chegou à reunião. II é verdadeira: é a definição do poder de competência. Mas II não é a razão de I. O poder de competência só funciona quando existe segurança psicológica para exercê-lo sem medo de retaliação; a causa do silêncio é a punição anterior ("fui tirada do projeto"), um caso de silêncio estratégico.',
    'Errada. II não é falsa; é a definição do poder de competência.',
    'Errada. I não é falsa. A desenvolvedora se calou, e o risco não chegou à decisão.',
    'Errada. As duas asserções são verdadeiras; o ponto é que a relação de causa não vale.'
  ],
  comentario: 'Poder de competência: domínio técnico reconhecido pelos pares, independentemente do cargo; em times de tecnologia costuma ser a fonte mais influente, mas só funciona com segurança psicológica. Quando discordar gera retaliação, aparece o silêncio estratégico, forma sutil de assédio moral em times de TI. Em asserção-razão, desconfie de um II que é só uma definição correta.' },

{ id: 'lid-e06', semana: 1, topico: 'Hierarquia saudável', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Faltam 24 horas para a entrada em produção de um aplicativo de telemedicina. Um teste de intrusão mostra que, em certas
condições, um paciente consegue ver o prontuário de outro. Corrigir e testar de novo leva três semanas. A diretoria exige o
lançamento: "O contrato com o plano de saúde vence amanhã. Subam e corrigimos depois." O tech lead avalia como agir.</p>
<p>I. Uma conduta adequada é levar a decisão final a uma reunião restrita à diretoria e ao tech lead, poupando a equipe técnica da
pressão e permitindo uma negociação mais franca.<br>
II. Uma conduta adequada é registrar formalmente o risco, com o passo a passo para reproduzir a falha e o impacto sobre os dados
dos pacientes, e levá-lo pelos canais formais de escalada.<br>
III. Uma conduta adequada é propor alternativas baseadas em dados técnicos, como lançar sem o módulo de prontuário ou negociar
um novo prazo a partir do tempo estimado de correção.<br>
IV. Uma conduta adequada é assinar a liberação, já que a decisão de negócio cabe à diretoria, desde que a discordância do tech
lead fique registrada na ata da reunião.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['II, apenas.', 'I e IV, apenas.', 'I, II e III, apenas.', 'II e III, apenas.', 'II, III e IV, apenas.'],
  correta: 3,
  comentarios: [
    'Errada. III também é adequada: negociar prazo e escopo com dados técnicos é parte da conduta ética esperada.',
    'Errada. São exatamente as duas condutas inadequadas: excluir a equipe técnica da decisão e assinar o que não é seguro.',
    'Errada. I é inadequada, mesmo com a intenção de proteger a equipe. Decidir sem quem conhece o risco foi o que aconteceu na noite anterior ao lançamento do Challenger, quando executivos se reuniram sem os engenheiros e assinaram a autorização.',
    'Correta. II e III seguem o checklist do tech lead ético: documentar riscos formalmente, usar canais formais de escalada e negociar prazos com dados técnicos. I exclui a equipe técnica da decisão. IV assina uma liberação sabidamente insegura: registrar a discordância em ata não substitui recusar a assinatura.',
    'Errada. IV é inadequada. Ela parece prudente, porque deixa registro, mas o tech lead ético recusa assinar o que não é seguro; a ressalva em ata não protege os pacientes cujos dados ficariam expostos.'
  ],
  comentario: 'Checklist do tech lead ético: identificar as fontes de poder em jogo; documentar os riscos formalmente; usar canais formais de escalada; nunca excluir a equipe técnica da decisão; recusar assinar o que não é seguro; negociar prazos com dados técnicos. O tech lead ético não é o que nunca causa conflito, e sim o que diz não quando o sistema está em risco.' }
);

/* ---------- Semana 2: team building, cinco disfunções e motivação ---------- */
window.DATA.lideranca.questoes.push(
{ id: 'lid-e07', semana: 2, topico: 'Team building', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Cinco desenvolvedores experientes formam um novo time de produto. Cada um entrega a sua parte com qualidade, mas eles
nunca combinaram um objetivo comum nem valores de trabalho, e na primeira entrega integrada o produto falha. A gerente propõe duas
iniciativas: (a) uma tarde de jogos cooperativos ao ar livre, fora do escritório; (b) uma reunião conduzida com método para que o
time reflita sobre por que a integração falhou e como superar o problema.</p>
<p>Avalie as afirmações.</p>
<p>I. O caso mostra que um conjunto de pessoas competentes não forma, por si só, um time: falta alinhamento em torno de um
objetivo comum.<br>
II. A iniciativa (a) tira o grupo do contexto habitual de trabalho, e a (b) organiza a reflexão do grupo sobre um desafio real;
as duas são formas de team building.<br>
III. A iniciativa (b) é uma ferramenta de gestão de projetos, e não de team building, que trabalha os laços do grupo por meio de
experiências fora da rotina de trabalho.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
  correta: 2,
  comentarios: [
    'Errada. II também está correta: tanto as ações fora do contexto habitual quanto as facilitações fazem parte do team building.',
    'Errada. II está certa, mas I também: o caso é o exemplo de que talento individual sem objetivo comum não forma um time.',
    'Correta. I: competência individual sem objetivo comum não faz um time. II: ações fora do contexto habitual e facilitações (reuniões para refletir de forma organizada sobre um desafio) são as duas formas de team building. III é falsa porque a facilitação é parte do team building, não algo fora dele.',
    'Errada. Inclui III, que é falsa, e deixa de fora I, que é verdadeira.',
    'Errada. III é falsa: team building não se limita a experiências fora da rotina; inclui as facilitações.'
  ],
  comentario: 'Team building: processo de fortalecer os laços entre os membros para que, em grupo, alcancem objetivos comuns. Benefícios: comunicação, motivação, confiança, produtividade. Formas: ações fora do contexto habitual (jogos, trabalhos manuais, música, ar livre) e facilitações (reflexão organizada sobre um desafio). Nem todo grupo é um time: falta o objetivo comum.' },

{ id: 'lid-e08', semana: 2, topico: 'As 5 disfunções', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Nas reuniões de um squad, todos concordam com tudo, ninguém contesta a proposta de quem fala primeiro, e as discussões
terminam rápido. O gestor elogia: "Somos um time sem atrito." Mas as mesmas decisões voltam à pauta semanas depois, e ideias
importantes nunca chegam a ser discutidas.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Para manter esse bom funcionamento, o líder deve interromper as discussões que comecem a esquentar e evitar temas polêmicos,
preservando a harmonia do grupo.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. No modelo das cinco disfunções de Patrick Lencioni, a ausência de debate e a concordância geral são sinais de um time
saudável, que já superou a disfunção do conflito.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 4,
  comentarios: [
    'Errada. As duas asserções são falsas; não há o que justificar.',
    'Errada. As duas asserções são falsas.',
    'Errada. I é falsa: interromper ou evitar o conflito é o oposto do papel do líder diante do medo do conflito.',
    'Errada. II é falsa: harmonia sem debate é sintoma da disfunção, não sinal de saúde.',
    'Correta. I é falsa: diante do medo do conflito, o líder deve moderar as discussões de forma construtiva, sem interrompê-las nem evitá-las, e garantir que todas as vozes sejam ouvidas. II é falsa: reuniões repetitivas, ideias importantes não discutidas e decisões superficiais são justamente os sinais do medo do conflito. A "harmonia" do squad é artificial.'
  ],
  comentario: 'Medo do conflito: reuniões improdutivas e repetitivas, ideias importantes ignoradas, decisões superficiais. Remédios: "mineradores" que trazem os problemas à tona e "permissão em tempo real" para validar o debate. O objetivo é conflito produtivo de ideias, não ausência de atrito.' }
);

window.DATA.lideranca.questoes.push(
{ id: 'lid-e09', semana: 2, topico: 'As 5 disfunções', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Num time de produto, as decisões são claras e ficam registradas: cada pessoa sabe o que foi combinado e com que prazo.
Mesmo assim, a integração com o sistema de pagamentos está atrasada há duas sprints. Quando alguém percebe que um colega não
entregou, não comenta nada; todos esperam que a gerente cobre. O padrão de qualidade das entregas varia muito de pessoa para
pessoa.</p>
<p>Segundo o modelo das cinco disfunções de Patrick Lencioni, qual disfunção esses sintomas indicam, e qual conduta da gerente é
coerente com o modelo?</p>`,
  alternativas: [
    'Fuga da responsabilidade; tornar a cobrança coletiva, com padrões claros e revisões regulares, para que os colegas se cobrem entre si.',
    'Fuga da responsabilidade; assumir pessoalmente o acompanhamento de cada entrega, com reuniões individuais semanais, para garantir um padrão único de qualidade.',
    'Falta de comprometimento; revisar ao fim das reuniões o que foi decidido e fixar prazos com cenários de contingência, para que ninguém fique sem saber o que entregar.',
    'Ausência de confiança; criar espaço para que cada um admita dificuldades e peça ajuda, com feedback 360°, já que ninguém expõe os atrasos dos colegas.',
    'Falta de atenção aos resultados; implantar gestão à vista, com metas públicas e recompensas pelo resultado do time, já que cada um segue um padrão próprio.'
  ],
  correta: 0,
  comentarios: [
    'Correta. Prazos perdidos, cobrança delegada ao líder e padrões de desempenho inconsistentes são os sinais da fuga da responsabilidade. O papel do líder é tornar a responsabilização coletiva e fazer os membros se cobrarem entre si, com objetivos e padrões claros, revisões regulares e recompensas coletivas.',
    'Errada. Acerta a disfunção, mas não a conduta, embora pareça zelosa. "A cobrança fica com o líder" é o sintoma; centralizá-la ainda mais reforça o problema, em vez de criar cobrança entre pares.',
    'Errada. Falta de comprometimento aparece como demora para decidir e mudanças frequentes de direção. O enunciado descarta isso: as decisões são claras, registradas e todos sabem o prazo.',
    'Errada. Não comentar o atraso do colega não é esconder a própria fraqueza. Os sinais da falta de confiança (esconder erros, evitar pedir ajuda, tentar impressionar) não aparecem; o problema é que ninguém cobra ninguém.',
    'Errada. Falta de atenção aos resultados é colocar interesses pessoais acima do grupo, o que o caso não descreve. A variação de padrão aqui vem de ninguém cobrar ninguém e de tudo ficar para a gerente.'
  ],
  comentario: 'Pelo sintoma: esconder erros → confiança; evitar discussão → conflito; não decidir ou mudar de rumo → comprometimento; ninguém cobra ninguém (e tudo fica com o líder) → responsabilidade; o eu acima do nós → resultados.' },

{ id: 'lid-e10', semana: 2, topico: 'As 5 disfunções', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>A líder de um time de dados fez um diagnóstico com base no modelo das cinco disfunções de Patrick Lencioni e planejou
uma intervenção para cada problema encontrado.</p>
<p>I. Para a falta de atenção aos resultados, uma intervenção coerente com o modelo é expor as metas do time num painel visível a
todos (gestão à vista) e vincular as recompensas ao resultado coletivo.<br>
II. Para a falta de comprometimento, uma intervenção coerente com o modelo é adiar as decisões até que todo o time chegue a um
consenso pleno, para que ninguém se sinta excluído e todos se comprometam com o resultado.<br>
III. Para a ausência de confiança, uma intervenção coerente com o modelo é a líder evitar admitir os próprios erros diante do
time, para preservar a autoridade que dá segurança ao grupo.<br>
IV. Para o medo do conflito, uma intervenção coerente com o modelo é encarregar alguém de trazer à tona as discordâncias
escondidas e validar, no momento em que o debate acontece, que ele é bem-vindo.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'II e III, apenas.', 'I, II e IV, apenas.', 'I e IV, apenas.', 'III e IV, apenas.'],
  correta: 3,
  comentarios: [
    'Errada. II é incoerente: esperar consenso pleno alimenta a demora para decidir, que é justamente um sintoma da falta de comprometimento. E IV, que é coerente, ficou de fora.',
    'Errada. As duas são incoerentes com o modelo: II adia a decisão em nome do consenso, e III esconde a vulnerabilidade que o líder deveria demonstrar.',
    'Errada. Inclui II, que soa inclusiva, mas contraria o modelo: o remédio para a falta de comprometimento é clareza (revisar decisões ao fim das reuniões, prazos claros, cenários de contingência), e não esperar que todos concordem.',
    'Correta. I é o remédio para a falta de atenção aos resultados (gestão à vista, recompensas por resultado). IV descreve os "mineradores" e a "permissão em tempo real", remédios para o medo do conflito. II é falsa: comprometimento não exige consenso; exige decisões claras, em que todos sabem que suas contribuições foram consideradas. III é o contrário do recomendado: diante da falta de confiança, o líder deve demonstrar vulnerabilidade de forma genuína.',
    'Errada. III é falsa: esconder os próprios erros reforça a invulnerabilidade, sintoma da ausência de confiança. E I, que é coerente, ficou de fora.'
  ],
  comentario: 'Papel do líder em cada disfunção: confiança → demonstrar vulnerabilidade; conflito → moderar sem interromper nem evitar; comprometimento → garantir clareza nas decisões; responsabilidade → tornar a cobrança coletiva; resultados → ser exemplo no foco em resultados coletivos.' },

{ id: 'lid-e11', semana: 2, topico: 'Motivação e propósito', dificuldade: 'difícil', formato: 'assercao-razao',
  enunciado: `<p>Para acelerar a investigação de uma falha intermitente que derruba um serviço de mensagens sem padrão aparente, a
gestora oferece um bônus em dinheiro a quem encontrar a causa até sexta-feira.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Segundo Daniel Pink, em tarefas como essa, que exigem experimentar e criar uma solução nova, recompensas do tipo "se fizer
isso, ganha aquilo" podem piorar o desempenho, porque estreitam o foco.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. Na chamada motivação 3.0, descrita por Pink, o principal motor do comportamento é a combinação de recompensas e punições
externas.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 2,
  comentarios: [
    'Errada. II é falsa, então não pode justificar I.',
    'Errada. Só seria possível com as duas verdadeiras; II é falsa.',
    'Correta. I é verdadeira: a tarefa é heurística (não há roteiro conhecido), e Pink argumenta que prêmios condicionados funcionam em tarefas algorítmicas, mas podem atrapalhar nas heurísticas, porque estreitam o foco. II é falsa: recompensa e punição ("cenoura e chicote") definem a motivação 2.0; a 3.0 é intrínseca, movida por autonomia, maestria e propósito.',
    'Errada. I é verdadeira; é o argumento central de Pink sobre tarefas heurísticas.',
    'Errada. I é verdadeira. Apenas II é falsa.'
  ],
  comentario: 'Pink: motivação 1.0 (sobrevivência), 2.0 (recompensa e punição) e 3.0 (intrínseca: autonomia, maestria, propósito). Tarefa algorítmica segue um roteiro conhecido; tarefa heurística exige criar uma solução nova. Pink não propõe deixar de pagar: propõe pagar de forma justa para "tirar o dinheiro da mesa".' },

{ id: 'lid-e12', semana: 2, topico: 'Motivação e propósito', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe vai apresentar a diretores de hospitais um sistema de triagem para o pronto-socorro e escreveu cinco
versões para a abertura da apresentação.</p>
<p>Segundo o Golden Circle de Simon Sinek, qual abertura comunica "de dentro para fora", como fazem os líderes e as organizações
que inspiram?</p>`,
  alternativas: [
    '"Nosso sistema usa aprendizado de máquina, integra-se a qualquer prontuário e mostra a fila em tempo real. Ele organiza o atendimento por gravidade. Por isso, acreditamos que ninguém precisará esperar sem saber se está em risco."',
    '"Acreditamos que ninguém deveria esperar horas sem saber se está em risco. Por isso, classificamos cada paciente pela gravidade desde a chegada. O resultado é um sistema de triagem com a fila em tempo real."',
    '"Somos a empresa com mais hospitais clientes no país. Temos o menor custo por leito, implantação em uma semana e suporte 24 horas. Nosso sistema de triagem organiza a fila por gravidade e se integra ao prontuário."',
    '"Nosso sistema de triagem custa menos que os concorrentes e é instalado em uma semana. Ele classifica os pacientes pela gravidade. Acreditamos que ninguém deveria esperar horas sem saber se está em risco."',
    '"Classificamos cada paciente pela gravidade desde a chegada e mostramos a fila em tempo real. Acreditamos que ninguém deveria esperar horas sem saber se está em risco. Por isso, criamos este sistema de triagem."'
  ],
  correta: 1,
  comentarios: [
    'Errada. Tem as três camadas, mas na ordem errada: começa pelo produto e pelas funções (o quê), passa pelo funcionamento (como) e só no fim chega à crença (por quê). É a comunicação de fora para dentro, que Sinek associa à maioria das organizações.',
    'Correta. A ordem é por quê (a crença de que ninguém deveria esperar sem saber se está em risco) → como (classificar pela gravidade desde a chegada) → o quê (o sistema de triagem). É o Golden Circle de dentro para fora.',
    'Errada. Soa convincente, mas fala só de posição de mercado, preço, prazo e funções (o quê). Não há propósito nenhum na abertura.',
    'Errada. Começa pelo preço e pelo produto (o quê) e deixa o propósito para o fim: ordem de fora para dentro.',
    'Errada. Tem as três camadas, mas começa pelo como e só depois traz o por quê. Na comunicação de dentro para fora, o propósito vem primeiro.'
  ],
  comentario: 'Golden Circle: por quê (propósito, causa, crença) no centro, depois como (processo, valores, diferencial) e, por fora, o quê (produto). A tese de Sinek: as pessoas não compram o que você faz, compram por que você faz. Ele liga o "o quê" à parte racional da decisão e o "por quê" à parte emocional, que move confiança e lealdade.' }
);
