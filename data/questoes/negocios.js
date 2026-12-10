// Questões de Negócios no padrão da prova do Inteli: cenário curto, 4 alternativas, decisão justificada.
window.DATA.negocios.questoes = [];

/* ---------- Semana 1: terceiro setor ---------- */
window.DATA.negocios.questoes.push(
{ id: 'neg-p01', semana: 1, topico: 'Os três setores', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Moradores de um bairro fundaram uma associação, com <b>estatuto e diretoria eleita</b>, que mantém um curso
preparatório gratuito para jovens. A associação recebe verba da prefeitura por <b>termo de fomento</b> (MROSC) e também vende
apostilas. O último ano fechou com <b>sobra de caixa</b>, usada para comprar computadores. Um vereador afirma que ela "virou
órgão da prefeitura"; um comerciante diz que "quem tem sobra é empresa".</p>
<p>Com base na divisão em três setores e nos cinco critérios de Salamon e Anheier, assinale a opção que classifica
corretamente a associação.</p>`,
  alternativas: [
    `É do primeiro setor, pois passou a executar política pública com verba da prefeitura, como faz um órgão do Estado.`,
    `É do terceiro setor, pois continua privada e autogovernada, tem fins públicos e reinveste a sobra em vez de distribuí-la.`,
    `É do segundo setor, pois vende apostilas e fechou o ano com sobra, o que caracteriza a busca de fins privados.`,
    `Deixou de ser do terceiro setor, pois uma organização sem fins lucrativos não pode vender nem fechar o ano com sobra de caixa.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Receber verba pública por termo de fomento não torna a organização estatal: ela segue separada do Estado (critério "privada") e com diretoria própria.`,
    `Correta. Ela passa nos cinco critérios (organizada, privada, sem lucro distribuído, autogovernada, voluntária) e tem fins públicos. A sobra voltou para a missão.`,
    `Errada. O segundo setor (mercado) tem fins privados e distribui lucro aos donos. Aqui a sobra virou computadores para o curso, não foi para sócios.`,
    `Errada. "Sem fins lucrativos" significa não distribuir o excedente, e não deixar de tê-lo. A organização pode vender e ter sobra.`
  ] },

{ id: 'neg-p02', semana: 1, topico: 'Os três setores', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p><i>"Quando quem paga não consegue avaliar o que recebe, a proibição de distribuir lucros funciona como uma proteção
para o consumidor."</i> (adaptado de HANSMANN, 1980)</p>
<p>Três irmãos que moram em outra cidade precisam contratar uma casa de repouso para a mãe, que tem demência. Eles <b>não
conseguem acompanhar o cuidado do dia a dia</b>, e a mãe não consegue relatar como é tratada. Entre uma empresa mais barata e uma
instituição filantrópica, escolhem a filantrópica: "lá ninguém ganha dinheiro economizando no cuidado".</p>
<p>Assinale a opção que indica a teoria sobre a existência do terceiro setor que explica essa escolha.</p>`,
  alternativas: [
    `Falha de governo, de Weisbrod, pois o Estado atende o eleitor mediano e deixa descoberta a demanda de um grupo minoritário.`,
    `Interdependência, de Salamon, pois a instituição tem recursos limitados e depende do Estado para financiar o serviço.`,
    `Falha de mercado, pois o cuidado é um bem público e cada família espera que outra pague por ele (problema do carona).`,
    `Falha contratual, de Hansmann, pois a família não verifica a qualidade e a não distribuição de lucro sinaliza confiança.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Weisbrod explica por que o Estado não oferece o serviço a minorias. O caso não trata de omissão do Estado, e sim de em quem confiar.`,
    `Errada. A interdependência trata das falhas das próprias OSCs e da cooperação com o Estado. Não há parceria nem financiamento público no caso.`,
    `Errada. O cuidado é prestado a uma pessoa identificada e paga pela família; não há bem coletivo nem carona.`,
    `Correta. O sinal é a assimetria de informação: quem paga não consegue verificar a qualidade, e não distribuir lucro tira o incentivo de cortar qualidade.`
  ] },

{ id: 'neg-p03', semana: 1, topico: 'Impacto e tensões', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma organização da sociedade civil de reabilitação tem <b>90% da receita</b> vinda de uma única parceria com o
governo estadual. Nos últimos dois anos, trocou parte dos atendimentos pelos que a parceria prioriza. A diretora prepara um
relatório para o conselho com três afirmações:</p>
<p>I. Se a organização for qualificada como OSCIP, o instrumento da parceria com o Estado passará a ser o contrato de gestão.<br>
II. Na classificação de regimes de Salamon e Anheier, um país com gasto social alto do Estado e terceiro setor pequeno é
social-democrata; com gasto social baixo e terceiro setor grande, é liberal.<br>
III. A situação da organização ilustra a tensão de dependência, e combinar doações, receitas próprias e fundo patrimonial reduz
esse risco.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `I e II, apenas.`, `II e III, apenas.`, `I, II e III.`],
  correta: 2,
  comentarios: [
    `Errada. I é falsa: a OSCIP firma termo de parceria; o contrato de gestão é o instrumento das Organizações Sociais (OS).`,
    `Errada. II é verdadeira, mas I troca os pares: OS ↔ contrato de gestão; OSCIP ↔ termo de parceria; MROSC ↔ termos de colaboração e de fomento.`,
    `Correta. II descreve os dois eixos dos regimes (gasto social × tamanho do terceiro setor). III: uma fonte só captura a agenda; diversificar reduz a exposição.`,
    `Errada. II e III são verdadeiras, mas I é falsa: contrato de gestão pertence às OS, não à OSCIP.`
  ] },

{ id: 'neg-p04', semana: 1, topico: 'Impacto e tensões', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Uma organização da sociedade civil distribui dispositivos que guiam a rotina diária de pessoas com dificuldade
cognitiva. O relatório enviado ao financiador diz: "<b>200 dispositivos entregues</b> e <b>60 cuidadores treinados</b>.
Mudamos a vida de centenas de famílias". O financiador pergunta como a organização sabe que as vidas mudaram, e a equipe não
tem nenhum dado sobre o que aconteceu depois da entrega.</p>
<p>Com base na teoria da mudança (insumos → atividades → produtos → resultados → impacto) e nas tensões do terceiro setor,
assinale o diagnóstico correto e a medida mais adequada.</p>`,
  alternativas: [
    `O relatório traz só produtos e a tensão é de mensuração, pois falta medir resultados, como quantas pessoas passaram a fazer a rotina sem ajuda.`,
    `O relatório já traz resultados e a tensão é de dependência, pois a organização deve buscar um financiador que não questione os números apresentados.`,
    `O relatório já traz o impacto e a tensão é de mercantilização, pois entregar mais dispositivos no ano seguinte comprova a mudança na vida das famílias.`,
    `O relatório traz só insumos e a tensão é de desigualdade, pois falta informar quanto dinheiro foi captado e em quais bairros ele foi aplicado.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Dispositivos entregues e cuidadores treinados são volume de entrega (produto). Resultado é a mudança observada nas pessoas; sem medi-la, a alegação de impacto não se sustenta.`,
    `Errada. Entrega não é resultado. E trocar de financiador não resolve a falta de medida; dependência é ter a agenda capturada por uma fonte única.`,
    `Errada. Impacto é a mudança ampla na vida das pessoas, que não foi medida. Entregar mais aumenta o produto, não comprova mudança.`,
    `Errada. Insumos são verba, horas e peças. O relatório fala do que foi entregue, e nada no caso trata de distribuição territorial.`
  ] }
);

/* ---------- Semana 2: negócios sociais e tecnologia assistiva ---------- */
window.DATA.negocios.questoes.push(
{ id: 'neg-p05', semana: 2, topico: 'Deficiência e capacitismo', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma estudante que usa cadeira de rodas frequenta normalmente todos os laboratórios da faculdade. O
<b>elevador do prédio quebra</b> e fica um mês sem conserto; nesse período ela perde as atividades práticas do 3º andar. A
coordenação sugere que ela "faça fisioterapia para tentar subir de muletas".</p>
<p>Com base no modelo social da deficiência, adotado pela Lei Brasileira de Inclusão, assinale a análise correta.</p>`,
  alternativas: [
    `A sugestão da coordenação é adequada, pois a deficiência está no corpo da estudante e a solução é corrigir o impedimento.`,
    `A estudante não tinha deficiência enquanto o elevador funcionava, pois o modelo social nega que exista impedimento no corpo.`,
    `A exclusão vem do encontro do impedimento com uma barreira, pois o corpo não mudou; a solução é remover a barreira.`,
    `A decisão cabe ao especialista em reabilitação, pois no modelo social é ele quem define como a estudante deve participar.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Pôr o problema no corpo e pedir que a pessoa se ajuste é o modelo médico, não o social.`,
    `Errada. O modelo social não nega o impedimento; diz que a deficiência se produz quando ele encontra uma barreira.`,
    `Correta. O impedimento é o mesmo antes e depois; o que mudou foi o ambiente. Deficiência = impedimento + barreira, e a resposta é consertar o elevador ou mudar a atividade de andar.`,
    `Errada. No modelo médico quem decide é o especialista; no modelo social a própria pessoa participa da decisão.`
  ] },

{ id: 'neg-p06', semana: 2, topico: 'Deficiência e capacitismo', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um cliente cego vai a uma agência bancária abrir uma conta, acompanhado da irmã. A agência tem piso tátil e o
aplicativo do banco funciona bem com leitor de tela. Durante o atendimento, o gerente <b>dirige todas as perguntas à irmã</b>,
fala devagar e em voz alta e, ao final, diz ao cliente que ele é "um exemplo de superação por vir até aqui".</p>
<p>Assinale a opção que identifica corretamente a forma de capacitismo presente no caso.</p>`,
  alternativas: [
    `Atitudinal, pois o gerente infantiliza o cliente e fala com a acompanhante em vez de falar com ele.`,
    `Estrutural, pois a agência não oferece os recursos físicos de que o cliente precisa para ser atendido.`,
    `Tecnológico, pois o aplicativo do banco foi projetado para o usuário médio e exclui quem usa leitor de tela.`,
    `Nenhuma, pois o gerente fez um elogio ao cliente e não teve a intenção de discriminar durante o atendimento.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Infantilização, "exemplo de superação" e falar com o acompanhante são comportamentos típicos do capacitismo atitudinal.`,
    `Errada. Estrutural é a barreira no ambiente ou no serviço (escada, falta de adaptação). O caso diz que a agência é acessível.`,
    `Errada. Tecnológico é o produto feito para o "usuário médio". O caso diz que o aplicativo funciona com leitor de tela.`,
    `Errada. Capacitismo não depende de má-fé: tratar o adulto como incapaz é discriminatório mesmo em tom de elogio.`
  ] },

{ id: 'neg-p07', semana: 2, topico: 'Tecnologia assistiva e PNTA', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma escola técnica adotou três medidas:</p>
<p><b>(1)</b> todos os vídeos das disciplinas passaram a ser produzidos com legenda, para todos os alunos;<br>
<b>(2)</b> comprou um leitor de tela e uma linha braille para um aluno cego usar no laboratório;<br>
<b>(3)</b> a pedido de uma aluna com baixa visão, aplicou a prova dela em fonte ampliada.</p>
<p>Com base nos conceitos da Lei Brasileira de Inclusão, assinale a opção que classifica corretamente as medidas.</p>`,
  alternativas: [
    `(1) tecnologia assistiva, (2) adaptação razoável e (3) desenho universal, pois a legenda é um recurso específico e a prova ampliada serve a todos.`,
    `(1) adaptação razoável, (2) tecnologia assistiva e (3) desenho universal, pois a legenda é um ajuste individual e a prova ampliada serve a todos.`,
    `(1) desenho universal, (2) adaptação razoável e (3) tecnologia assistiva, pois o leitor de tela é um ajuste e a fonte ampliada é um equipamento.`,
    `(1) desenho universal, (2) tecnologia assistiva e (3) adaptação razoável, pois a legenda já nasce para todos e a prova é um ajuste caso a caso.`
  ],
  correta: 3,
  comentarios: [
    `Errada. A legenda em todos os vídeos foi feita para todos desde o início (desenho universal), e a prova ampliada atende uma pessoa, não todos.`,
    `Errada. A legenda não é ajuste para uma pessoa, e a prova ampliada só seria desenho universal se toda prova já fosse feita em formato acessível.`,
    `Errada. Acerta a medida 1, mas inverte 2 e 3: leitor de tela é recurso para uma necessidade funcional (TA); fonte ampliada é ajuste para aquela aluna.`,
    `Correta. Feito para todos desde o início = desenho universal; recurso para uma necessidade funcional específica = TA; ajuste para uma pessoa, sem ônus desproporcional = adaptação razoável.`
  ] },

{ id: 'neg-p08', semana: 2, topico: 'Tecnologia assistiva e PNTA', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma startup fabrica, em <b>pequenos lotes</b>, um dispositivo dedicado de apoio a rotinas para pessoas com
dificuldade cognitiva. O preço é alto, e as famílias comparam o produto com os lembretes que já vêm no celular. A startup
também treina terapeutas para configurar o dispositivo e pretende que ele seja oferecido pelo SUS. Avalie as afirmações.</p>
<p>I. O preço alto se explica em parte pelo mercado pequeno e fragmentado: sem escala, o custo não se dilui, ao contrário do
recurso embutido em um produto de massa.<br>
II. Pelo Decreto 10.645/2021, apenas produtos e equipamentos são tecnologia assistiva; o treinamento dos terapeutas fica fora
da definição.<br>
III. No Plano Nacional de Tecnologia Assistiva, a oferta pelo SUS está ligada ao eixo de acesso e exige atender ao eixo de
regulação e registro.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `I e III, apenas.`, `II e III, apenas.`, `I, II e III.`],
  correta: 1,
  comentarios: [
    `Errada. I é verdadeira, mas III também: inclusão no SUS é do eixo de acesso e passa por regulação e registro.`,
    `Correta. I descreve a economia da TA especializada (pouca escala, preço alto). III liga a rota SUS a dois dos cinco eixos do plano. II é falsa.`,
    `Errada. II é falsa: a definição inclui metodologias, estratégias, práticas e serviços, e não só aparelhos.`,
    `Errada. II é falsa: o treinamento dos terapeutas também é tecnologia assistiva, pois a definição abrange serviços e práticas.`
  ] },

{ id: 'neg-p09', semana: 2, topico: 'Negócios sociais', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p><i>"O negócio social é uma empresa sem perdas e sem dividendos, criada para resolver um problema social."</i>
(adaptado de YUNUS, 2010)</p>
<p>A Lume vende óculos de baixo custo em comunidades rurais, e a <b>receita das vendas cobre todos os custos</b>. Até 2024, o
estatuto previa que os investidores recuperassem só o capital aportado e que todo o lucro fosse reinvestido. Em 2025, com a
entrada de novos sócios, a empresa passou a <b>pagar dividendos anuais aos investidores</b>, mantendo metas de impacto social
medidas e publicadas.</p>
<p>Com base no modelo de Yunus e no espectro que vai da ONG à empresa tradicional, assinale a classificação correta da Lume
antes e depois da mudança.</p>`,
  alternativas: [
    `Antes era uma ONG tradicional e depois virou negócio social, pois só com os novos sócios passou a se sustentar com as próprias vendas.`,
    `Antes e depois é negócio social de Yunus, pois o que define o modelo é a missão de resolver um problema social, e não o destino do lucro.`,
    `Antes era negócio social do Tipo I e depois virou negócio de impacto, pois passou a buscar retorno ao investidor junto com o impacto.`,
    `Antes era negócio social do Tipo II e depois virou empresa tradicional, pois quem distribui dividendos deixa de ter missão social.`
  ],
  correta: 2,
  comentarios: [
    `Errada. A ONG tradicional vive de doações. A Lume já vendia e cobria os custos antes de 2025.`,
    `Errada. No modelo de Yunus o destino do lucro faz parte da definição: o investidor recupera só o capital e o excedente é reinvestido.`,
    `Correta. Vender, se sustentar, devolver só o capital e reinvestir o lucro é o Tipo I. Com dividendos e metas de impacto mantidas, a empresa busca lucro e impacto ao mesmo tempo: negócio de impacto.`,
    `Errada. No Tipo II os donos são as próprias pessoas de baixa renda, o que não é o caso. E a Lume manteve metas de impacto, então não é empresa tradicional.`
  ] }
);

/* ---------- Semana 3: economia da inovação, difusão e abismo ---------- */
window.DATA.negocios.questoes.push(
{ id: 'neg-p10', semana: 3, topico: 'Ciclos econômicos', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>A diretoria de uma fabricante de equipamentos hospitalares analisa dois fatos:</p>
<p><b>Fato 1:</b> ao longo de <b>quatro anos</b> de expansão da economia, o endividamento das empresas do setor cresceu pouco
a pouco e os preços dos imóveis subiram sem parar.<br>
<b>Fato 2:</b> um terremoto fechou, <b>de um dia para o outro</b>, o porto por onde chegam os componentes importados.</p>
<p>Com base na distinção entre choque externo e risco endógeno (Carlsson-Szlezak, Swartz e Reeves), assinale a classificação
correta.</p>`,
  alternativas: [
    `O fato 1 é choque externo e o fato 2 é risco endógeno, pois a dívida vem dos bancos, de fora da empresa, e o terremoto afeta a produção interna.`,
    `O fato 1 é risco endógeno e o fato 2 é choque externo, pois a dívida se acumula dentro do próprio ciclo e o terremoto vem de fora, de repente.`,
    `Os dois fatos são choques externos, pois não dependem de decisões da fabricante e a data em que causam uma crise não pode ser prevista.`,
    `Os dois fatos são riscos endógenos, pois ambos ocorreram na fase de expansão e poderiam ter sido monitorados com antecedência pela diretoria.`
  ],
  correta: 1,
  comentarios: [
    `Errada. "Externo" e "endógeno" se referem ao sistema econômico, não à empresa. Dívida e bolha nascem dentro do ciclo; o terremoto vem de fora dele.`,
    `Correta. Acúmulo gradual de dívida e de preços é risco endógeno (dá para monitorar). Evento súbito vindo de fora da economia é choque externo (resta ter caixa e se adaptar).`,
    `Errada. O fato 1 não é súbito nem vem de fora: ele se forma aos poucos dentro da expansão e emite sinais.`,
    `Errada. Um terremoto não nasce do ciclo econômico nem dá sinais que possam ser acompanhados.`
  ] },

{ id: 'neg-p11', semana: 3, topico: 'Ciclos econômicos', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma empresa de software para hospitais enfrenta <b>recessão e juros básicos altos</b>. A diretoria discute
fechar o laboratório de pesquisa e desenvolvimento (P&amp;D). Um conselheiro lembra que o produto líder da empresa já foi
copiado por três concorrentes e que "a economia se move em ondas longas". Avalie as afirmações.</p>
<p>I. Cortar P&amp;D na recessão é o comportamento mais comum das empresas, pois esse investimento é pró-cíclico: cresce na
expansão e cai quando o caixa aperta e os juros sobem.<br>
II. Kondratiev observou as ondas longas, Schumpeter as explicou pela inovação e Carlota Perez as organizou em revoluções
tecnológicas.<br>
III. Para Schumpeter, a entrada dos três concorrentes é uma anomalia, pois o lucro extraordinário de quem inova é
permanente.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I e II, apenas.`, `II, apenas.`, `I e III, apenas.`, `I, II e III.`],
  correta: 0,
  comentarios: [
    `Correta. I: P&amp;D acompanha o ciclo. II: observou, explicou, organizou. III é falsa: o lucro do inovador é temporário; os imitadores entram, o lucro se dilui e isso chama a próxima inovação.`,
    `Errada. II é verdadeira, mas I também: pró-cíclico significa andar junto com o ciclo, e o P&amp;D cai na recessão.`,
    `Errada. III é falsa: a imitação é parte normal da destruição criativa, não uma anomalia.`,
    `Errada. I e II são verdadeiras, mas III é falsa: para Schumpeter o lucro extraordinário dura até os concorrentes copiarem.`
  ] },

{ id: 'neg-p12', semana: 3, topico: 'Smith e Schumpeter', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p><i>"O que mantém o capitalismo em movimento são os novos bens de consumo, os novos métodos de produção, os novos
mercados e as novas formas de organização."</i> (adaptado de SCHUMPETER, 1942)</p>
<p>Em 2015, uma pesquisadora criou em laboratório um <b>medidor de glicose sem agulha</b>, que ficou guardado como protótipo.
Em 2024, uma empresária licenciou a patente, montou a produção e <b>passou a vender o medidor em farmácias</b>; desde então,
parte dos pacientes deixou de comprar tiras de teste.</p>
<p>Com base em Schumpeter, assinale a análise correta do caso.</p>`,
  alternativas: [
    `A inovação ocorreu em 2015 e a pesquisadora é a empreendedora, pois quem cria a ideia é quem realiza a nova combinação.`,
    `A inovação ocorreu em 2024 e é de novos insumos, pois a empresária passou a usar a patente como matéria-prima do negócio.`,
    `Não houve inovação, pois o medidor reduziu as vendas de tiras de teste, e a perda de um mercado anula o ganho do novo.`,
    `A inovação ocorreu em 2024 e é de novo produto, pois a empresária levou a invenção ao mercado; a pesquisadora é a inventora.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Em 2015 houve invenção. Para Schumpeter, invenção que ninguém adota não é inovação, e o empreendedor é quem a põe em prática.`,
    `Errada. Novo insumo é uma nova matéria-prima ou componente na produção. O que chegou ao consumidor foi um bem que ele não conhecia: novo produto.`,
    `Errada. Deslocar o produto antigo é a própria destruição criativa: a inovação destrói para criar.`,
    `Correta. Empreendedor ≠ inventor: a inovação acontece quando a nova combinação (aqui, um novo produto) chega ao mercado.`
  ] },

{ id: 'neg-p13', semana: 3, topico: 'Smith e Schumpeter', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma fintech lançou uma conta digital <b>sem tarifa e com poucos serviços</b> (sem crédito e sem investimentos)
para pequenos comerciantes que os grandes bancos consideravam <b>pouco rentáveis</b>. Nos cinco anos seguintes, acrescentou
serviços e passou a atrair também os clientes de alta renda dos bancos líderes.</p>
<p>Com base na classificação de tipos de inovação e na definição de Clayton Christensen, assinale a opção correta.</p>`,
  alternativas: [
    `É disruptiva, pois entrou mais simples e barata, por um público que os líderes ignoravam, e subiu até o mercado principal.`,
    `É radical, pois usa tecnologia digital avançada e criou um mercado bancário que não existia antes do lançamento da conta.`,
    `É incremental, pois a conta digital é uma melhoria da conta-corrente que os grandes bancos já ofereciam aos seus clientes.`,
    `É disruptiva, pois toda inovação com tecnologia de ponta lançada para os melhores clientes dos líderes rompe o mercado.`
  ],
  correta: 0,
  comentarios: [
    `Correta. O que define a disrupção é a trajetória: começa simples e barata, em quem os líderes desprezam, e sobe de mercado.`,
    `Errada. Radical cria tecnologia ou mercado novo. Contas bancárias já existiam; a novidade foi por onde a fintech entrou.`,
    `Errada. Incremental é a melhoria feita em quem já é atendido. A fintech entrou com produto mais limitado, por outro público, e deslocou os líderes.`,
    `Errada. Acerta o nome com a justificativa oposta: tecnologia de ponta lançada no topo do mercado tende a ser radical, não disruptiva.`
  ] },

{ id: 'neg-p14', semana: 3, topico: 'Difusão da inovação', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p><i>"Os visionários compram a promessa; os pragmáticos querem ver a solução completa funcionando em alguém parecido
com eles."</i> (adaptado de MOORE, 1991)</p>
<p>Uma startup vende um prontuário por voz para um mercado de <b>1.000 clínicas</b>. Em dois anos, <b>150 clínicas</b>
adotaram o produto: entusiastas de tecnologia e donos visionários, que aceitam falhas e a falta de manual. Há seis meses as
vendas pararam. As clínicas visitadas agora perguntam: "que clínica como a nossa já usa?" e "quem dá suporte se der
problema?".</p>
<p>Com base na curva de adoção de Rogers e na leitura de Moore, assinale o diagnóstico e a estratégia mais adequados.</p>`,
  alternativas: [
    `Está na maioria inicial, pois 15% já ultrapassa os inovadores; deve reduzir o preço para convencer os céticos da maioria tardia.`,
    `Está ainda entre os inovadores, pois 15% é pouco; deve ampliar a divulgação para todos os tipos de clínica ao mesmo tempo.`,
    `Está no fim dos adotantes iniciais, diante do abismo; deve focar um nicho e entregar ali o produto inteiro, com suporte.`,
    `Está no fim dos adotantes iniciais e já cruzou o abismo; deve usar as clínicas visionárias como referência para as demais.`
  ],
  correta: 2,
  comentarios: [
    `Errada. A maioria inicial só começa em 16% (2,5 + 13,5). E quem pergunta por referência e suporte é pragmático, que quer solução completa, não desconto.`,
    `Errada. Os inovadores são só os primeiros 2,5%; 15% já cobre quase todos os adotantes iniciais. Divulgar para todos é o contrário do foco em um nicho.`,
    `Correta. 150 de 1.000 = 15%, pouco antes dos 16% em que fica o abismo. As perguntas são de pragmáticos (maioria inicial): nicho, produto inteiro e domínio do nicho antes de crescer.`,
    `Errada. Vendas paradas diante dos pragmáticos mostram que o abismo não foi cruzado, e visionários não servem de referência: o pragmático quer ver outro pragmático usando.`
  ] }
);
