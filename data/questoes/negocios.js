// Questões novas de Negócios, no formato ENADE. Substituem as questões de data/negocios.js.
window.DATA.negocios.questoes = [];

/* ---------- Semana 1: terceiro setor ---------- */
window.DATA.negocios.questoes.push(
{ id: 'neg-e01', semana: 1, topico: 'Os três setores', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Em um município, cerca de 40 famílias convivem com uma doença neuromuscular rara. A prefeitura concentra o
orçamento de reabilitação nos serviços que atendem a maior parte da população, como a fisioterapia depois de fraturas, e
afirma que um programa específico para a doença rara "não se justifica para tão poucas pessoas". As famílias fundam então
uma associação, com estatuto e diretoria eleita, que passa a oferecer acompanhamento especializado com doações e trabalho
voluntário.</p>
<p>Qual explicação teórica para a existência de organizações do terceiro setor esse caso ilustra melhor?</p>`,
  alternativas: [
    'Falha contratual (Hansmann): como as famílias não conseguem avaliar a qualidade do acompanhamento, preferem uma entidade que não distribui lucro e, por isso, inspira confiança.',
    'Interdependência (Salamon): diante da omissão da prefeitura, a associação passa a executar um serviço que o Estado poderia financiar, numa divisão de papéis entre os dois setores.',
    'Falha de mercado por bens públicos: como o acompanhamento beneficia toda a comunidade, cada família espera que outra pague por ele, e o problema do carona impede a oferta.',
    'Origens sociais (Salamon e Anheier): onde o gasto social do poder público é baixo, como nesse município, o terceiro setor cresce para ocupar o espaço deixado pelo Estado.',
    'Falha de governo (Weisbrod): o poder público tende a atender as preferências da maioria dos eleitores, e as demandas de grupos pequenos ficam sem resposta.'
  ],
  correta: 4,
  comentarios: [
    'Errada. Hansmann explica a confiança do usuário quando ele não consegue avaliar a qualidade. O caso não fala de desconfiança sobre a qualidade de um serviço: o problema é que o serviço nem é oferecido pelo poder público.',
    'Errada. A interdependência trata das falhas das próprias OSCs e da cooperação com o Estado, que financia enquanto a OSC executa. No caso, o Estado se recusa a atender; não há parceria nem financiamento público, e a teoria não explica por que o Estado deixou o grupo de fora.',
    'Errada. Bem público e carona tratam de algo de uso coletivo pelo qual ninguém paga sozinho. O acompanhamento especializado é um serviço prestado a pessoas identificadas; o que o caso destaca é a escolha do governo de atender a maioria.',
    'Errada. A teoria das origens sociais compara regimes nacionais (gasto social do Estado × tamanho do terceiro setor). Ela não explica a decisão de uma prefeitura sobre um grupo pequeno; e o caso nem diz que o gasto é baixo, e sim que ele vai para os serviços da maioria.',
    'Correta. A prefeitura prioriza o que atende a maioria dos eleitores e deixa descoberta uma demanda minoritária ("tão poucas pessoas"). Weisbrod explica o terceiro setor justamente como resposta a essa falha de governo.'
  ],
  comentario: 'Pistas para cada teoria: "eleitor mediano" ou "demanda minoritária" → Weisbrod (falha de governo); "não consigo avaliar a qualidade" → Hansmann (falha contratual); "OSC sem recursos coopera com o Estado" → Salamon (interdependência); "ninguém paga pelo bem coletivo" → falha de mercado.' },

{ id: 'neg-e02', semana: 1, topico: 'Os três setores', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>O Instituto Vira-Página é uma associação privada que mantém bibliotecas comunitárias. Tem estatuto registrado e um
conselho eleito pelos associados. Firmou com a prefeitura um termo de colaboração, nos moldes do Marco Regulatório das
Organizações da Sociedade Civil (MROSC, Lei 13.019/2014), e também vende cursos de mediação de leitura. O último ano fechou
com sobra de caixa, que foi usada na compra de novos livros.</p>
<p>Considerando a definição estrutural-operacional de organização do terceiro setor e o marco legal brasileiro, avalie as
afirmações.</p>
<p>I. Como passou a executar política pública com recursos do termo de colaboração, o Instituto deixa de atender ao critério de
ser privado e se aproxima de um órgão da administração pública.<br>
II. A sobra de caixa usada na compra de livros não contraria o critério de não distribuição de lucro.<br>
III. Se o Instituto obtivesse a qualificação de OSCIP, o instrumento próprio da parceria com o poder público passaria a ser o
contrato de gestão.<br>
IV. Se a prefeitura passasse a nomear o conselho e a poder vetar as decisões dele, o critério de autogoverno ficaria
comprometido.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'II e IV, apenas.', 'II, III e IV, apenas.'],
  correta: 3,
  comentarios: [
    'Errada. I é falsa: receber verba pública por termo de colaboração não torna a organização estatal. E IV, que é verdadeira, ficou de fora.',
    'Errada. As duas afirmações são falsas: I confunde receber recurso público com ser órgão do Estado, e III troca o instrumento da OSCIP pelo das OS.',
    'Errada. II está certa, mas III é falsa: o contrato de gestão é o instrumento das Organizações Sociais (OS, Lei 9.637/1998); a OSCIP firma termo de parceria (Lei 9.790/1999).',
    'Correta. II: o critério proíbe distribuir o excedente a sócios, não proíbe gerar excedente que volta para a missão. IV: controle externo da direção fere o autogoverno. I é falsa: ser privada significa estar separada do aparelho do Estado, e isso continua valendo para quem recebe verba pública numa parceria. III troca os instrumentos: OSCIP ↔ termo de parceria; OS ↔ contrato de gestão.',
    'Errada. II e IV estão certas, mas III é falsa: o contrato de gestão pertence às OS, e a OSCIP usa o termo de parceria.'
  ],
  comentario: 'Os cinco critérios estrutural-operacionais: organizada, privada, sem distribuição de lucro, autogovernada e voluntária. Pares do marco legal que costumam ser trocados: OS ↔ contrato de gestão; OSCIP ↔ termo de parceria; MROSC ↔ termos de colaboração e de fomento.' },

{ id: 'neg-e03', semana: 1, topico: 'Impacto e tensões', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Uma organização da sociedade civil oferecia oficinas longas de programação para jovens de bairros periféricos. Com
o tempo, quase todo o orçamento passou a vir de um único edital público. Dois anos depois, as oficinas tinham sido trocadas
por cursos curtos sobre os temas que o edital priorizava, porque eram esses cursos que contavam pontos na renovação do
financiamento.</p>
<p>Considere as asserções a seguir.</p>
<p>I. O caso ilustra a tensão de dependência: o financiamento concentrado numa fonte estatal pode capturar a agenda da
organização.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. Diversificar as fontes de recursos, combinando doações de pessoas físicas, receitas próprias e fundos patrimoniais, reduz
a exposição da missão às oscilações do orçamento público.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 1,
  comentarios: [
    'Errada. As duas asserções são verdadeiras, mas II não explica I. A causa da captura é que quem concentra o financiamento passa a definir o que "conta pontos". II é uma recomendação para evitar o problema, não o motivo de ele ter acontecido.',
    'Correta. I é verdadeira: a organização mudou o que fazia para caber no edital, que é a captura de agenda típica da dependência. II também é verdadeira (depender de uma única fonte expõe a missão aos ciclos fiscais), mas é uma medida preventiva, não a razão do que ocorreu no caso.',
    'Errada. II não é falsa. Diversificar fontes é justamente a resposta ao risco de depender de uma só.',
    'Errada. I não é falsa. Trocar as oficinas pelo que o financiador prioriza é o exemplo típico de dependência.',
    'Errada. As duas asserções são verdadeiras.'
  ],
  comentario: 'As cinco tensões do terceiro setor: dependência (o financiador captura a agenda), accountability (prestação de contas desigual), mercantilização (a missão vira indicador de mercado), desigualdade (recursos chegam menos às periferias) e mensuração (impacto difícil de medir). Em asserção-razão, II pode ser verdadeira e ligada ao tema sem ser a causa de I.' },

{ id: 'neg-e04', semana: 1, topico: 'Impacto e tensões', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Uma organização da sociedade civil distribui dispositivos que guiam rotinas diárias de pessoas com dificuldade
cognitiva. O relatório anual lista quatro informações:</p>
<p>1. R$ 300 mil captados em doações e duas terapeutas contratadas;<br>
2. 120 dispositivos entregues e 40 cuidadores treinados para configurá-los;<br>
3. 70 pessoas atendidas passaram a completar a rotina de higiene sem ajuda depois de seis meses de uso;<br>
4. mais autonomia das pessoas atendidas na vida em comunidade e menos sobrecarga dos cuidadores.</p>
<p>Na teoria da mudança, cadeia causal que liga o que se investe ao impacto final, as informações 1, 2, 3 e 4 correspondem,
respectivamente, a</p>`,
  alternativas: [
    'insumos, resultados, produtos e impacto.',
    'insumos, produtos, resultados e impacto.',
    'produtos, insumos, impacto e resultados.',
    'insumos, produtos, impacto e resultados.',
    'impacto, produtos, resultados e insumos.'
  ],
  correta: 1,
  comentarios: [
    'Errada. Troca produtos e resultados. Dispositivos entregues e cuidadores treinados são volume de entrega (produtos); pessoas que passaram a fazer a rotina sozinhas são mudança observada no público (resultado).',
    'Correta. Dinheiro e pessoal são insumos. O que a organização entrega (dispositivos, cuidadores treinados) são produtos. A mudança medida nas pessoas atendidas (completam a rotina sem ajuda) é resultado. A transformação mais ampla e duradoura (autonomia, menos sobrecarga) é impacto.',
    'Errada. Recursos captados não são produto, e sim insumo; e a mudança de longo prazo na vida das pessoas (item 4) é impacto, não resultado.',
    'Errada. Acerta 1 e 2, mas inverte 3 e 4. O item 3 é uma mudança específica e mensurável no curto prazo (resultado); o item 4 é a mudança ampla que a organização quer provocar (impacto).',
    'Errada. Lê a cadeia de trás para a frente: o dinheiro captado é o começo da cadeia (insumo), não o impacto.'
  ],
  comentario: 'Teoria da mudança: insumos → atividades → produtos → resultados → impacto. A armadilha é tratar "cuidadores treinados" como resultado: treinar é algo que a organização entrega (produto). Indicador de resultado ou de impacto mede mudança na vida da pessoa, não volume de entrega.' }
);

/* ---------- Semana 2: negócios sociais e tecnologia assistiva ---------- */
window.DATA.negocios.questoes.push(
{ id: 'neg-e05', semana: 2, topico: 'Deficiência e capacitismo', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Uma clínica lança um site de agendamento de consultas. Os botões são imagens sem texto alternativo, e o formulário
não pode ser preenchido só pelo teclado. Uma paciente cega, que usa leitor de tela todos os dias para trabalhar e estudar, não
consegue marcar consulta por esse site, embora consiga fazer o mesmo em sites acessíveis.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Pelo modelo social da deficiência, a exclusão da paciente é produzida pelo encontro entre o impedimento visual e uma
barreira criada pelo próprio site.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. No modelo social, a deficiência está localizada no corpo da pessoa, e a solução prioritária é corrigir ou compensar o
impedimento.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 2,
  comentarios: [
    'Errada. II é falsa, então não pode justificar I.',
    'Errada. Só seria possível se as duas fossem verdadeiras, e II é falsa.',
    'Correta. I é verdadeira: a mesma paciente consegue agendar em sites acessíveis, o que mostra que a barreira está no site, e o modelo social define deficiência como o encontro entre impedimento e barreira. II é falsa: localizar o problema no corpo e buscar corrigi-lo é o modelo médico, não o social.',
    'Errada. I é verdadeira; o enunciado mostra que a exclusão depende do site, não só da visão da paciente.',
    'Errada. I é verdadeira. Apenas II é falsa.'
  ],
  comentario: 'Modelo médico: problema no corpo, solução é curar ou normalizar, quem decide é o especialista. Modelo social (adotado pela Convenção da ONU e pela Lei Brasileira de Inclusão): deficiência = impedimento + barreira; a solução é remover barreiras e garantir direitos. O modelo social não nega o impedimento; diz que a deficiência só se produz quando ele encontra uma barreira.' },

{ id: 'neg-e06', semana: 2, topico: 'Negócios sociais', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>A Passo Firme é uma empresa que fabrica e vende um dispositivo de apoio a rotinas para clínicas e famílias. A receita
das vendas cobre todos os custos. O estatuto prevê que os investidores recebam de volta apenas o capital que aportaram, sem
dividendos, e que todo o lucro excedente seja reinvestido para baratear o produto e alcançar mais famílias.</p>
<p>Considerando o espectro que vai da ONG tradicional à empresa tradicional e o modelo de negócio social de Muhammad Yunus,
avalie as afirmações.</p>
<p>I. A Passo Firme se enquadra no negócio social do Tipo I: resolve um problema social, se sustenta com as próprias vendas e
não paga dividendos.<br>
II. Se passasse a distribuir dividendos aos investidores, mantendo a missão social, a empresa continuaria sendo negócio social
no sentido de Yunus, pois o que define o modelo é a missão de resolver um problema social, e não o destino do lucro.<br>
III. Se a receita deixasse de cobrir os custos e o déficit passasse a ser coberto de forma permanente por doações, a organização
se afastaria do modelo de Yunus e se aproximaria de uma ONG tradicional.<br>
IV. O negócio social do Tipo II se distingue do Tipo I por não gerar lucro algum.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I, apenas.', 'II e IV, apenas.', 'I, II e III, apenas.', 'III e IV, apenas.', 'I e III, apenas.'],
  correta: 4,
  comentarios: [
    'Errada. I está certa, mas III também: viver de doação de forma permanente afasta do modelo de Yunus, que exige autossustentação, e aproxima da ONG.',
    'Errada. As duas são falsas. II: dividendos afastam do modelo de Yunus. IV: o Tipo II gera lucro; o que o distingue é pertencer às próprias pessoas de baixa renda (como cooperativas).',
    'Errada. Inclui II, que é falsa. No modelo de Yunus, o destino do lucro faz parte da definição: o investidor recupera só o capital, e o excedente é reinvestido.',
    'Errada. III está certa, mas IV é falsa (o Tipo II tem lucro), e I, que é verdadeira, ficou de fora.',
    'Correta. I descreve o Tipo I (problema social, autossustentação, investidor recupera só o capital, lucro reinvestido). III mostra um lado do espectro: dependência permanente de doação aproxima da ONG. II é falsa: com dividendos a empresa sai do modelo de Yunus e se aproxima do negócio de impacto, que busca lucro e impacto ao mesmo tempo. IV é falsa: o Tipo II tem lucro, e os donos são os próprios beneficiários de baixa renda.'
  ],
  comentario: 'Espectro: ONG tradicional (vive de doações) → negócio social de Yunus (vende, cobre custos, reinveste todo o lucro) → negócio de impacto (lucro e impacto juntos) → empresa tradicional (maximiza lucro). Tipo I: ninguém recebe dividendos. Tipo II: tem lucro, mas pertence às pessoas de baixa renda.' },

{ id: 'neg-e07', semana: 2, topico: 'Deficiência e capacitismo', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma empresa lança um assistente de voz para controlar a casa: acender luzes, abrir a porta, ligar para um contato.
O modelo de reconhecimento de fala foi treinado apenas com gravações de fala típica. Pessoas com disartria (alteração na
articulação da fala causada por uma condição neurológica), que estão entre as que mais se beneficiariam do controle por voz,
têm a maior parte dos comandos recusada. A equipe afirma que "nunca teve a intenção de excluir ninguém".</p>
<p>Assinale a análise correta do caso.</p>`,
  alternativas: [
    'Capacitismo tecnológico: o produto foi pensado para um usuário médio, e a exclusão ocorre mesmo sem intenção.',
    'Não há capacitismo, e sim uma limitação técnica do modelo, já que a equipe não pretendia discriminar e pode ampliar os dados de treino numa próxima versão.',
    'Capacitismo linguístico: o produto só reconhece um padrão de fala tido como "correto" e desvaloriza a forma como as pessoas com disartria se comunicam.',
    'Capacitismo atitudinal: a exclusão revela a crença da equipe de que pessoas com disartria não seriam capazes de usar um assistente de voz.',
    'Barreira ligada ao impedimento de quem usa: a resposta adequada é oferecer treino de fala para que essas pessoas usem o produto como as demais.'
  ],
  correta: 0,
  comentarios: [
    'Correta. Produto pensado para o usuário médio e dados de treino que excluem falas diferentes são exemplos típicos de capacitismo tecnológico. Capacitismo não depende de má-fé: o efeito excludente basta.',
    'Errada. Poder corrigir depois não muda a análise do produto lançado. O capacitismo pode ser estrutural ou tecnológico, sem intenção nenhuma; o que conta é o efeito: o produto exclui justamente quem mais precisaria dele.',
    'Errada. Parece certa porque envolve fala, mas capacitismo linguístico está nas palavras e expressões usadas sobre as pessoas (como "deu uma de cego"). Aqui o problema é o desenho da tecnologia e os dados de treino.',
    'Errada. Capacitismo atitudinal aparece em comportamentos e crenças sobre as pessoas, como piedade, infantilização ou "exemplo de superação". O caso não descreve atitude nenhuma da equipe; a exclusão vem da forma como a tecnologia foi construída.',
    'Errada. É a lógica do modelo médico: pôr o problema no corpo e pedir que a pessoa se ajuste. Pelo modelo social, a barreira está no modelo treinado só com fala típica, e é ela que deve ser removida (por exemplo, incluindo falas diversas nos dados de treino).'
  ],
  comentario: 'Quatro formas de capacitismo: estrutural (escadas, serviços sem adaptação), atitudinal (piedade, infantilização), linguístico (expressões) e tecnológico (produto feito para o usuário médio, dados de treino excludentes). Nenhuma depende de intenção.' },

{ id: 'neg-e08', semana: 2, topico: 'Tecnologia assistiva e PNTA', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Compare dois produtos de tecnologia assistiva. O primeiro é um leitor de tela que já vem instalado em todos os
celulares de um grande fabricante. O segundo é um dispositivo dedicado de apoio a rotinas para pessoas com dificuldade
cognitiva, fabricado em pequenos lotes por uma startup.</p>
<p>Considere as asserções a seguir.</p>
<p>I. O dispositivo dedicado tende a ter preço mais alto e reposição de peças mais difícil do que o leitor de tela embutido.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. A tecnologia assistiva especializada atende um mercado pequeno e fragmentado, sem a escala que permite diluir os custos
de desenvolvimento e produção em milhões de unidades.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    'Correta. I é verdadeira: o produto dedicado, feito em pequenos lotes, costuma ser caro e difícil de repor. II é verdadeira e é a causa de I: sem escala, o custo não se dilui. Já o leitor embutido tem o custo diluído em milhões de aparelhos (e ainda evita o estigma, porque todo celular tem).',
    'Errada. As duas são verdadeiras, mas há relação de causa: é a falta de escala (II) que encarece e dificulta a reposição (I).',
    'Errada. II é verdadeira; é a descrição da economia da tecnologia assistiva especializada.',
    'Errada. I é verdadeira; preço alto e reposição difícil são consequências típicas de produção em pequena escala.',
    'Errada. As duas asserções são verdadeiras.'
  ],
  comentario: 'Economia da tecnologia assistiva: embutida em produto de massa = custo diluído e sem estigma; especializada = mercado pequeno, preço alto, pouca escala, reposição difícil. Onde a escala não fecha a conta, alguém precisa fechar: Estado, filantropia ou um negócio social.' }
);

/* ---------- Semana 3: economia da inovação, difusão e abismo ---------- */
window.DATA.negocios.questoes.push(
{ id: 'neg-e09', semana: 3, topico: 'Smith e Schumpeter', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Uma empresa lança um exoesqueleto robótico para reabilitação da marcha, com sensores e algoritmos de controle
inéditos. O preço é alto, e o produto é vendido primeiro aos grandes hospitais de referência, os clientes mais exigentes e
lucrativos do setor.</p>
<p>Considere as asserções a seguir.</p>
<p>I. O lançamento é um exemplo típico de inovação disruptiva, no sentido de Clayton Christensen, porque usa tecnologia muito
mais avançada do que a disponível no mercado.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. Uma inovação disruptiva costuma entrar no mercado mais simples e mais barata, atendendo um público ignorado pelas empresas
líderes, e vai melhorando até alcançar o mercado principal.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    'Errada. I é falsa, então não pode ser justificada por II.',
    'Errada. I é falsa. Ser "muito tecnológico" não torna uma inovação disruptiva.',
    'Errada. Inverte a avaliação: I é a falsa e II é a verdadeira.',
    'Correta. I é falsa: produto caro, de ponta e lançado para o topo do mercado tem a trajetória oposta à da disrupção; tende a ser inovação radical. II é verdadeira: é a definição de Christensen, baseada na trajetória (entra simples e barata, por quem os líderes ignoram, e sobe de mercado).',
    'Errada. II é verdadeira; é a própria definição de inovação disruptiva.'
  ],
  comentario: 'Incremental melhora o que existe; radical cria tecnologia ou mercado novo; disruptiva se define pela trajetória (começa pior e mais barata, num público desprezado pelos líderes, e sobe até tomar o mercado principal). Disruptiva não é sinônimo de "revolucionária".' },

{ id: 'neg-e10', semana: 3, topico: 'Difusão da inovação', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Uma startup vende a clínicas de reabilitação um sistema que guia pacientes em rotinas diárias. Para acelerar a
adoção, ela planeja três ações:</p>
<p>(1) emprestar o kit por duas semanas a cada clínica interessada, sem compromisso de compra;<br>
(2) publicar vídeos em que terapeutas que já usam o sistema mostram a evolução dos pacientes a colegas de outras clínicas;<br>
(3) adaptar o editor de rotinas para usar os mesmos termos e etapas do prontuário que as clínicas já preenchem.</p>
<p>Considerando os atributos de uma inovação que, segundo Everett Rogers, influenciam a velocidade de adoção, avalie as
afirmações.</p>
<p>I. A ação 1 aumenta a testabilidade do sistema.<br>
II. A ação 2 aumenta a testabilidade do sistema, porque permite que outras clínicas vejam como ele funciona na prática.<br>
III. A ação 3 aumenta a compatibilidade do sistema com os valores e a rotina de quem vai usá-lo.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I, apenas.', 'II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
  correta: 2,
  comentarios: [
    'Errada. I está certa, mas III também: usar os termos e etapas que a clínica já usa faz o sistema se encaixar na rotina de quem usa.',
    'Errada. II é a única falsa: assistir a um vídeo não é experimentar; é ver o resultado obtido por outros.',
    'Correta. I: experimentar antes de se comprometer é testabilidade. III: encaixar o sistema no fluxo que a clínica já tem é compatibilidade. II é falsa porque o vídeo torna visíveis os resultados de quem já usa, o que aumenta a observabilidade, e não a testabilidade.',
    'Errada. Inclui II, que é falsa, e deixa de fora I, que é verdadeira.',
    'Errada. II é falsa: troca testabilidade (eu experimento) por observabilidade (os outros veem o resultado).'
  ],
  comentario: 'Os cinco atributos de Rogers: vantagem relativa, compatibilidade, simplicidade (ou, ao contrário, complexidade), testabilidade e observabilidade. A troca mais cobrada é testabilidade × observabilidade.' },

{ id: 'neg-e11', semana: 3, topico: 'Difusão da inovação', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Uma startup criou um aplicativo de comunicação alternativa (pranchas de símbolos no tablet) para crianças não
verbais. Os primeiros clientes foram fonoaudiólogas entusiastas de tecnologia, que ajudaram a desenhar o produto e aceitam
falhas e a falta de manual. Depois de um ano, as vendas pararam de crescer. Em visitas a escolas e clínicas mais tradicionais,
a equipe ouviu perguntas como: "Que escola parecida com a nossa já usa?", "Quem treina nossos educadores?" e "Se der problema,
quem atende?".</p>
<p>Com base na leitura de Geoffrey Moore sobre a difusão de inovações, qual análise e estratégia são mais adequadas?</p>`,
  alternativas: [
    'Já atravessou o abismo ao conquistar inovadores e adotantes iniciais; agora deve ampliar a divulgação para escolas, clínicas e famílias ao mesmo tempo, aproveitando o embalo.',
    'Chegou à maioria tardia, que é cética e adota para não ficar para trás; a saída é reduzir o preço e oferecer descontos por volume às escolas que ainda resistem.',
    'Deve usar as fonoaudiólogas que desenharam o produto, as clientes mais satisfeitas, como principal referência nas visitas, mostrando os resultados que elas já obtiveram.',
    'Está no abismo entre adotantes iniciais e maioria inicial: deve escolher um nicho, entregar ali o produto inteiro (treino, suporte, manual) e dominá-lo antes de expandir.',
    'Deve oferecer testes gratuitos a todas as escolas interessadas, aumentando a testabilidade, que é o atributo que mais pesa para a maioria decidir pela adoção.'
  ],
  correta: 3,
  comentarios: [
    'Errada. As perguntas ("quem já usa?", "quem treina?", "quem atende?") são de pragmáticos que ainda não compraram: a startup está parada justamente no abismo. E divulgar para todos ao mesmo tempo é o contrário do foco num nicho que Moore recomenda.',
    'Errada. A maioria tardia só vem depois da maioria inicial (a partir de 50% de adoção); a startup só tem os primeiros entusiastas. As perguntas ouvidas são de pragmáticos da maioria inicial, que pedem solução completa, não desconto.',
    'Errada. Parece sensato, mas para Moore os primeiros clientes não servem de referência para a maioria: visionários compram a promessa, e o pragmático quer ver outro pragmático (uma escola parecida com a dele) usando.',
    'Correta. Fonoaudiólogas que toleram falhas são visionárias (adotantes iniciais); escolas e clínicas que pedem referência de pares, treinamento e suporte são pragmáticas (maioria inicial). Entre os dois grupos está o abismo, e a receita de Moore é nicho, produto inteiro e domínio do nicho antes de crescer.',
    'Errada. Testar de graça não responde ao que foi perguntado (quem já usa, quem treina, quem dá suporte), e nada indica que a testabilidade seja o atributo decisivo aqui. Espalhar testes por todas as escolas também vai contra o foco num nicho.'
  ],
  comentario: 'Curva de Rogers: inovadores 2,5%, adotantes iniciais 13,5%, maioria inicial 34%, maioria tardia 34%, retardatários 16%. O abismo de Moore fica depois dos primeiros 16% (entre adotantes iniciais e maioria inicial). Visionários compram a promessa; pragmáticos compram a solução completa.' },

{ id: 'neg-e12', semana: 3, topico: 'Ciclos econômicos', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>Uma startup de tecnologia em saúde planeja os próximos anos. O cenário tem juros básicos altos, endividamento das
empresas crescendo há vários anos de expansão e concorrentes que começaram a copiar o produto que ela lançou primeiro, o que
vem reduzindo as margens.</p>
<p>Avalie as afirmações sobre esse cenário.</p>
<p>I. Com juros altos, é esperado que empresas ampliem os gastos com pesquisa e desenvolvimento, porque esse investimento costuma
ser anticíclico: a desaceleração libera recursos e abre espaço para o novo.<br>
II. O endividamento que cresce aos poucos durante a expansão é um risco endógeno: nasce dentro do próprio ciclo econômico e
pode ser monitorado antes de se materializar.<br>
III. A queda das margens com a entrada de imitadores é uma falha de mercado, pois, para Schumpeter, o lucro do inovador deveria
ser permanente.<br>
IV. Uma pandemia que paralisasse de repente a cadeia de fornecedores seria um choque externo, cuja data não pode ser
prevista.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['II e IV, apenas.', 'I, II e IV, apenas.', 'I e III, apenas.', 'II, III e IV, apenas.', 'I, III e IV, apenas.'],
  correta: 0,
  comentarios: [
    'Correta. II: endividamento que se acumula dentro da expansão é risco endógeno, e a resposta é monitorar sinais e se preparar. IV: evento súbito vindo de fora do sistema econômico é choque externo. I é falsa: P&D é pró-cíclico (cresce na expansão e cai na recessão), porque juros altos e caixa curto fazem projetos arriscados deixarem de compensar. III é falsa: o lucro schumpeteriano é temporário por natureza.',
    'Errada. I é falsa. A ideia de que a crise "limpa o terreno" para o novo é schumpeteriana, mas não torna o P&D anticíclico: na prática ele cai quando o juro sobe e o caixa aperta.',
    'Errada. As duas são falsas: P&D é pró-cíclico, e a diluição do lucro pelos imitadores é o funcionamento normal da destruição criativa, não uma falha a corrigir.',
    'Errada. II e IV estão certas, mas III é falsa: no ciclo de Schumpeter, a inovação gera lucro extraordinário (monopólio temporário), os imitadores entram e o lucro se dilui, o que cria o incentivo para a próxima inovação.',
    'Errada. I e III são falsas, e II, que é verdadeira, ficou de fora.'
  ],
  comentario: 'Choque externo: vem de fora e de repente (pandemia, guerra, desastre); a resposta é sobreviver e ter caixa. Risco endógeno: acumula-se dentro do ciclo (inflação, bolhas, endividamento); dá para monitorar. P&D é pró-cíclico. O lucro do inovador é temporário: inovação → lucro extraordinário → imitadores → lucro se dilui.' }
);
