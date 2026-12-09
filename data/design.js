window.DATA = window.DATA || {};
window.DATA.design = {
  id: 'design',
  nome: 'Design / UX — Acessibilidade e Ergonomia',
  curto: 'Design/UX',
  professor: 'Prof. Bruno Rodilha',
  peso: 1,
  cor: '#E0457B',
  semanas: [
    { n: 1, titulo: 'Aula 1 — Acessibilidade e desenho universal' },
    { n: 2, titulo: 'Aula 2 — Prototipação exploratória' },
    { n: 3, titulo: 'Aula 3 — Ergonomia' },
    { n: 4, titulo: 'Aula 4 — Teste de usabilidade moderado' }
  ],
  resumos: [],
  decks: [],
  questoes: []
};

/* =====================================================================
   AULA 1 — Acessibilidade e desenho universal
   ===================================================================== */
window.DATA.design.resumos.push(
{ id: 'des-r-s01-modelos', semana: 1, topico: 'Modelos e tipos de deficiência', titulo: 'O que é deficiência: modelos médico, social e biopsicossocial',
  fonte: 'misto',
  html: `
<p>Antes de projetar qualquer coisa "acessível", a aula começa com uma pergunta que muda o projeto inteiro:
<strong>onde está a deficiência?</strong> No corpo da pessoa, ou na relação entre a pessoa e o ambiente? Cada
resposta é um <em>modelo</em> de deficiência, e cada modelo leva a uma intervenção diferente.</p>

<h3>Os três modelos</h3>
<div class="tabela-rolavel"><table>
<tr><th>Modelo</th><th>Onde está a deficiência</th><th>O que se faz</th><th>De onde vem</th></tr>
<tr><td><strong>Médico</strong></td><td>No corpo: é um atributo da pessoa, um "defeito" a corrigir.</td><td>Tratar, curar, reabilitar, <em>normalizar</em>.</td><td>Tradição clínica.</td></tr>
<tr><td><strong>Social</strong></td><td>Nas <strong>barreiras</strong>. Separa <em>impedimento</em> (do corpo) de <em>deficiência</em> (produzida pelas barreiras).</td><td>Remover barreiras do ambiente, dos produtos e das atitudes.</td><td>Movimento de pessoas com deficiência no Reino Unido: UPIAS (1976) e Mike Oliver.</td></tr>
<tr><td><strong>Biopsicossocial</strong></td><td>Na <strong>interação</strong> entre corpo, atividade, participação, ambiente e fatores pessoais.</td><td>Olhar o conjunto: às vezes reabilitar, às vezes mudar o ambiente, quase sempre os dois.</td><td>CIF — Classificação Internacional de Funcionalidade (OMS, 2001).</td></tr>
</table></div>

<figure class="diagrama"><svg viewBox="0 0 720 230" xmlns="http://www.w3.org/2000/svg">
<defs><marker id="sm1" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" style="fill:var(--edge)"/></marker></defs>
<rect class="box" x="10" y="20" width="220" height="190" rx="10"/>
<text class="lbl" x="120" y="45" text-anchor="middle">Médico</text>
<circle class="node err" cx="120" cy="110" r="38"/>
<text class="lbl peq" x="120" y="106" text-anchor="middle">problema</text>
<text class="lbl peq" x="120" y="122" text-anchor="middle">no corpo</text>
<text class="lbl peq muted" x="120" y="185" text-anchor="middle">→ curar / normalizar</text>
<rect class="box" x="250" y="20" width="220" height="190" rx="10"/>
<text class="lbl" x="360" y="45" text-anchor="middle">Social</text>
<circle class="node" cx="305" cy="110" r="28"/>
<text class="lbl peq" x="305" y="114" text-anchor="middle">pessoa</text>
<rect class="node err" x="370" y="75" width="70" height="70" rx="6"/>
<text class="lbl peq" x="405" y="106" text-anchor="middle">barreira</text>
<text class="lbl peq" x="405" y="122" text-anchor="middle">(escada)</text>
<text class="lbl peq muted" x="360" y="185" text-anchor="middle">→ remover a barreira</text>
<rect class="box" x="490" y="20" width="220" height="190" rx="10"/>
<text class="lbl" x="600" y="45" text-anchor="middle">Biopsicossocial (CIF)</text>
<circle class="node hl" cx="600" cy="80" r="22"/><text class="lbl peq" x="600" y="84" text-anchor="middle">corpo</text>
<circle class="node hl" cx="545" cy="140" r="22"/><text class="lbl peq" x="545" y="144" text-anchor="middle">ambiente</text>
<circle class="node hl" cx="655" cy="140" r="22"/><text class="lbl peq" x="655" y="144" text-anchor="middle">atividade</text>
<line class="edge" x1="588" y1="99" x2="556" y2="121"/><line class="edge" x1="612" y1="99" x2="644" y2="121"/><line class="edge" x1="567" y1="140" x2="633" y2="140"/>
<text class="lbl peq muted" x="600" y="190" text-anchor="middle">→ interação de fatores</text>
</svg><figcaption>Mesmo cadeirante diante de uma escada: o modelo médico olha as pernas; o social olha a escada; o biopsicossocial olha a interação.</figcaption></figure>

<h3>A definição legal brasileira (LBI)</h3>
<div class="box-def" data-titulo="LBI, art. 2º (Lei 13.146/2015)">
<p>Pessoa com deficiência é aquela que tem <strong>impedimento de longo prazo</strong> de natureza física, mental,
intelectual ou sensorial, o qual, <strong>em interação com uma ou mais barreiras</strong>, pode obstruir sua
participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas.</p>
</div>
<p>Repare nas duas metades: "impedimento de longo prazo" (vem do corpo) + "em interação com barreiras" (vem do
ambiente). A LBI incorpora a Convenção da ONU sobre os Direitos das Pessoas com Deficiência (2006) e é
<strong>biopsicossocial</strong>: a deficiência só se completa quando o impedimento encontra uma barreira.</p>

<div class="box-pegadinha">
<p><strong>Modelo social ≠ biopsicossocial.</strong> O social põe o peso todo nas barreiras e separa impedimento de
deficiência. O biopsicossocial (CIF) <em>articula</em> vários fatores (funções e estruturas do corpo, atividades,
participação, fatores ambientais e pessoais). Se a alternativa fala em "CIF" ou em "fatores pessoais", é o
biopsicossocial. Se fala em "UPIAS", "Oliver" ou "a deficiência é produzida pelas barreiras", é o social.</p>
<p><strong>Datas:</strong> UPIAS é de 1976; a CIF é de 2001; a Convenção da ONU é de 2006; a LBI é de 2015.</p>
</div>

<h3>Tipos de deficiência</h3>
<div class="box-fonte">Esta parte vem do autoestudo: no slide da Aula 1 os tipos de deficiência estão só em imagem e não
foram lidos. O conteúdo abaixo segue as categorias usadas na legislação brasileira e na literatura de acessibilidade.</div>
<div class="tabela-rolavel"><table>
<tr><th>Tipo</th><th>O que é</th><th>Barreira digital típica</th><th>O que ajuda</th></tr>
<tr><td><strong>Física</strong> (motora)</td><td>Alteração de membros, tronco ou coordenação: amputação, paralisia, paraplegia, tetraplegia, nanismo, paralisia cerebral.</td><td>Alvos pequenos, gestos de arrastar, exigência de mouse, tempo curto.</td><td>Navegação por teclado, acionadores, voz, alvos grandes, sem limite de tempo.</td></tr>
<tr><td><strong>Auditiva</strong></td><td>Perda parcial ou total da audição; pessoas surdas que usam Libras como primeira língua e pessoas com perda que leem português.</td><td>Vídeo sem legenda, alerta só sonoro, atendimento só por telefone.</td><td>Legendas, transcrição, Libras (intérprete, VLibras/Hand Talk), sinal visual ou vibratório.</td></tr>
<tr><td><strong>Visual</strong></td><td>Cegueira, baixa visão, daltonismo (alteração na percepção de cores).</td><td>Imagem sem texto alternativo, baixo contraste, informação só por cor, layout que quebra no zoom.</td><td>Leitor de tela, ampliação, alto contraste, linha braille.</td></tr>
<tr><td><strong>Intelectual</strong></td><td>Limitações no funcionamento intelectual e no comportamento adaptativo (raciocínio, memória, planejamento).</td><td>Texto complexo, muitos passos, menus ambíguos, pouco tempo.</td><td>Linguagem simples, um passo por vez, ícones + texto, pistas de sequência, tempo livre.</td></tr>
<tr><td><strong>Psicossocial</strong></td><td>Impedimentos ligados a condições de saúde mental de longo prazo (ex.: esquizofrenia, transtorno bipolar) em interação com barreiras.</td><td>Interfaces que estressam: contadores, alertas agressivos, excesso de estímulo.</td><td>Previsibilidade, controle sobre notificações, linguagem acolhedora.</td></tr>
<tr><td><strong>TEA</strong></td><td>Transtorno do espectro autista; no Brasil, a Lei 12.764/2012 considera a pessoa com TEA pessoa com deficiência para todos os efeitos legais.</td><td>Sobrecarga sensorial (som, animação), mudança inesperada de layout, linguagem figurada.</td><td>Consistência, controle de animações e sons, instruções literais.</td></tr>
<tr><td><strong>Múltipla</strong></td><td>Associação de duas ou mais deficiências (ex.: surdocegueira).</td><td>Soma das barreiras e conflitos entre soluções.</td><td>Vários canais ao mesmo tempo (tátil + visual), projeto com a própria pessoa.</td></tr>
</table></div>

<div class="box-dica"><p>Não confunda <strong>tipo de deficiência</strong> com <strong>situação</strong>. Uma pessoa com o braço
engessado ou segurando um bebê tem uma limitação temporária ou situacional (Aula 3), e não uma deficiência no
sentido da LBI (que exige impedimento de <em>longo prazo</em>). Mas o projeto que atende a deficiência
permanente costuma atender também a situação.</p></div>

<div class="box-projeto"><p>No TAPI, as pessoas que seguem a rotina têm <strong>deficiência cognitiva/intelectual</strong>
com motricidade preservada. Pelo modelo social, a barreira não é "ela esquece a ordem das roupas"; é um ambiente
que não dá pista nenhuma de sequência. O dispositivo (luz + som + botão em cada peça) <em>remove essa
barreira</em>, em vez de tentar "consertar" a memória da pessoa.</p></div>
` },

{ id: 'des-r-s01-abordagens', semana: 1, topico: 'Abordagens projetuais', titulo: 'Acessibilidade, inclusão, tecnologia assistiva e desenho universal',
  fonte: 'misto',
  html: `
<p>Quatro palavras que todo mundo usa como sinônimo, mas que respondem a <strong>perguntas diferentes</strong>.
A Atividade 1 da aula era justamente separar cartas de dispositivos e situações nessas quatro caixas. O truque
é decorar a pergunta de cada uma.</p>

<div class="tabela-rolavel"><table>
<tr><th>Conceito</th><th>Definição</th><th>Pergunta que responde</th><th>Exemplo do slide</th></tr>
<tr><td><strong>Acessibilidade</strong></td><td>Condição de alcance e uso, com segurança e autonomia, de espaços, mobiliário, transportes, informação e comunicação, "inclusive seus sistemas e tecnologias" (LBI, art. 3º, I).</td><td><em>"O produto pode ser usado?"</em></td><td>Alto contraste</td></tr>
<tr><td><strong>Inclusão</strong></td><td>Participação efetiva; processo mais amplo que a deficiência, alcançando língua, idade, cultura, renda.</td><td><em>"Quem pode participar?"</em></td><td>Intérprete de Libras</td></tr>
<tr><td><strong>Tecnologia assistiva</strong></td><td>Produtos, recursos, metodologias, estratégias, práticas e serviços que promovem funcionalidade e autonomia (CAT, 2006; LBI, art. 3º, III).</td><td><em>"O que está entre a pessoa e o ambiente ou produto?"</em></td><td>Leitor de tela</td></tr>
<tr><td><strong>Desenho universal</strong></td><td>Projetar produtos e ambientes utilizáveis pelo maior número possível de pessoas, <strong>sem necessidade de adaptação</strong> ou projeto especializado (Ronald Mace).</td><td><em>"Funciona para o maior número sem adaptação?"</em></td><td>Rampa na entrada principal</td></tr>
</table></div>

<div class="box-pegadinha"><p><strong>Tecnologia assistiva não é só equipamento.</strong> A definição brasileira inclui
<em>metodologias, estratégias, práticas e serviços</em>. Uma alternativa que diga "TA são apenas produtos físicos" está errada.
Outra armadilha: TA fica <em>entre</em> a pessoa e o produto (é algo que a pessoa traz ou usa para acessar); desenho
universal está <em>no próprio produto</em>, que já nasce usável sem adaptação.</p></div>

<h3>Desenho universal × design inclusivo × design acessível</h3>
<p>A segunda metade da seção compara três <em>abordagens de projeto</em>. A diferença está em <strong>para quem</strong>,
<strong>onde mora o esforço</strong> (no produto, no processo ou num sistema que se adapta) e <strong>qual é o risco</strong>.</p>
<div class="tabela-rolavel"><table>
<tr><th></th><th>Desenho universal</th><th>Design inclusivo</th><th>Design acessível</th></tr>
<tr><th>Em uma frase</th><td>Projeta para todas as pessoas, sem adaptação.</td><td>Projeta adaptações para que vários grupos possam usar.</td><td>Projeta para necessidades e habilidades de grupos específicos.</td></tr>
<tr><th>Pergunta central</th><td>Funciona para o maior número sem adaptação?</td><td>Quem estamos excluindo, e como?</td><td>O que esta pessoa consegue fazer?</td></tr>
<tr><th>Foco</th><td>O produto</td><td>O processo</td><td>O sistema adaptativo</td></tr>
<tr><th>Como trata a diferença</th><td>Absorve no projeto padrão</td><td>Incorpora pela participação</td><td>Acomoda pela adaptação</td></tr>
<tr><th>Risco</th><td>O "todos" apaga necessidades específicas e conflitantes</td><td>"Estender para muitos" virar justificativa só quando beneficia a maioria</td><td>Coletar dados sobre habilidades e esconder as adaptações</td></tr>
</table></div>

<div class="box-dica"><p>Atalho de memória: <strong>DU = produto</strong> (o objeto final é para todos),
<strong>inclusivo = processo</strong> (trazer quem é excluído para dentro do projeto, co-criação),
<strong>acessível = adaptação</strong> (o sistema se ajusta à pessoa — a mesma ideia do <em>ability-based design</em> da Aula 3).</p></div>

<div class="box-pegadinha"><p>O risco de cada abordagem cai em prova. "Coletar dados sobre habilidades" é risco do
<strong>design acessível</strong> (sistema adaptativo precisa saber o que a pessoa consegue fazer — privacidade e
estigma). "O todos apaga necessidades conflitantes" é do <strong>desenho universal</strong> (ex.: piso tátil ajuda
quem é cego e pode atrapalhar quem usa andador). "Só vale quando beneficia a maioria" é do <strong>inclusivo</strong>.</p></div>

<h3>Acessibilidade × design inclusivo (leitura complementar)</h3>
<div class="box-fonte">Trecho de autoestudo (leitura da Nielsen Norman Group sobre acessibilidade e design inclusivo). Resumo
do conceito, sem citação literal.</div>
<p>Na visão de UX corrente, <strong>acessibilidade</strong> é um <em>resultado verificável</em>: pessoas com deficiência
conseguem perceber, operar e entender o produto, e dá para auditar isso contra critérios (WCAG). Já <strong>design
inclusivo</strong> é uma <em>metodologia</em>: considerar a diversidade humana inteira (deficiência, mas também idade,
idioma, cultura, renda, letramento digital, situação) durante o processo, envolvendo essas pessoas. Um produto pode
passar na auditoria e ainda excluir gente (ex.: linguagem técnica demais para quem tem baixo letramento); e um processo
inclusivo tende a produzir acessibilidade como consequência.</p>
<p>Uma ferramenta muito usada no design inclusivo é o espectro <strong>permanente / temporário / situacional</strong>
(popularizado pelo kit de design inclusivo da Microsoft): ter um braço só (permanente), estar com o braço engessado
(temporário) e estar segurando uma criança no colo (situacional) geram a mesma necessidade — operar com uma mão. Resolver
para o caso permanente beneficia os outros dois.</p>

<div class="box-projeto"><p>Classifique as decisões do TAPI: o <strong>botão grande e iluminado</strong> em cada peça é
pensado para todos que usarem o dispositivo (DU no produto); <strong>chamar terapeutas ocupacionais, cuidadores e as próprias
pessoas atendidas para testar</strong> é design inclusivo (processo); a <strong>terapeuta ajustar o tempo de escalonamento do
alerta</strong> (60 s, 120 s) para cada paciente é design acessível (o sistema se adapta ao que aquela pessoa consegue).</p></div>
` },

{ id: 'des-r-s01-principios', semana: 1, topico: 'Princípios do desenho universal', titulo: 'Os 7 princípios do desenho universal (com exemplos físicos e digitais)',
  fonte: 'misto',
  html: `
<p>O desenho universal foi organizado em <strong>7 princípios</strong> por um grupo de arquitetos, designers e
engenheiros liderado por Ronald Mace (Center for Universal Design, NC State University, 1997). Cada princípio é
uma pergunta que você faz ao seu projeto. A aula trouxe um exemplo do mundo físico e um do digital para cada um.</p>

<div class="box-pegadinha" data-titulo="Pegadinha: a numeração do slide">
<p>O slide da Aula 1 <strong>pula o princípio "Flexibilidade no uso"</strong> e por isso numera errado: mostra
"Uso simples e intuitivo" como Princípio 02 e "Informação perceptível" como 03, e depois salta para o 05. Na lista
oficial, <strong>o 2 é Flexibilidade no uso, o 3 é Uso simples e intuitivo e o 4 é Informação perceptível</strong>.
Se a prova perguntar "qual é o 2º princípio" ou "quantos são", a resposta é a lista canônica abaixo: são 7.</p>
</div>

<div class="tabela-rolavel"><table>
<tr><th>#</th><th>Princípio</th><th>Ideia</th><th>Mundo físico</th><th>Mundo digital</th></tr>
<tr><td>1</td><td><strong>Uso equitativo</strong></td><td>Os mesmos meios de uso para todos: idênticos quando possível, equivalentes quando não. Sem segregar nem estigmatizar.</td><td>Rampa na <em>entrada principal</em>, e não uma porta lateral "para cadeirantes".</td><td>Um único site para todos, em vez de uma "versão acessível" separada.</td></tr>
<tr><td>2</td><td><strong>Flexibilidade no uso</strong><br><span class="pill err">não está no slide</span></td><td>Acomodar uma ampla gama de preferências e habilidades: escolha do método de uso, destros e canhotos, ritmo da pessoa.</td><td>Tesoura que funciona para destros e canhotos; caixa eletrônico com tela, teclado e saída de áudio por fone.</td><td>Operar por mouse, teclado, toque ou voz; ajustar tamanho de fonte; não impor tempo.</td></tr>
<tr><td>3</td><td><strong>Uso simples e intuitivo</strong></td><td>Fácil de entender independentemente de experiência, conhecimento, idioma ou nível de concentração.</td><td>Comandos com função evidente (a forma indica o uso).</td><td>Fluxo linear e linguagem simples, passo a passo, sem ambiguidade.</td></tr>
<tr><td>4</td><td><strong>Informação perceptível</strong></td><td>Comunicar a informação necessária com eficácia, independentemente do ambiente e das habilidades sensoriais.</td><td>Elevador com aviso sonoro <em>e</em> visual (redundância).</td><td>Legendas em vídeo; informação que não depende só de cor.</td></tr>
<tr><td>5</td><td><strong>Tolerância ao erro</strong></td><td>Minimizar riscos e consequências de ações acidentais.</td><td>Proteção (tampa) sobre botões críticos.</td><td>Desfazer (undo) e confirmação antes de ação destrutiva.</td></tr>
<tr><td>6</td><td><strong>Baixo esforço físico</strong></td><td>Uso eficiente e confortável, com mínimo de fadiga.</td><td>Maçaneta de alavanca (sem preensão forte nem torção do pulso).</td><td>Poucos passos, gestos simples, sem arrastar nem segurar pressionado.</td></tr>
<tr><td>7</td><td><strong>Tamanho e espaço para aproximação e uso</strong></td><td>Dimensões adequadas para aproximar, alcançar, manipular e usar, qualquer que seja o corpo ou a postura.</td><td>Balcão com altura acessível para quem está em pé ou em cadeira de rodas.</td><td>Alvos de toque com tamanho mínimo.</td></tr>
</table></div>

<h3>Como diferenciar os que se parecem</h3>
<ul>
<li><strong>Equitativo × Flexível.</strong> Equitativo é sobre <em>não segregar</em> (o mesmo caminho para todos).
Flexível é sobre <em>dar escolha</em> (vários caminhos para o mesmo fim). Site único = equitativo; poder usar por
teclado ou voz = flexível.</li>
<li><strong>Simples × Perceptível.</strong> Simples é sobre <em>entender</em> (carga cognitiva, linguagem).
Perceptível é sobre <em>perceber pelos sentidos</em> (ver, ouvir, sentir). Legenda = perceptível; linguagem
simples = simples e intuitivo.</li>
<li><strong>Baixo esforço × Tamanho e espaço.</strong> Esforço é força/fadiga/repetição; tamanho e espaço é
alcance, dimensão e postura. Maçaneta de alavanca = esforço; altura do balcão = tamanho e espaço. Alvo de toque
pequeno exige <em>precisão</em> e por isso o slide o coloca em tamanho e espaço.</li>
<li><strong>Tolerância ao erro</strong> não é "evitar que a pessoa erre" a qualquer custo: é reduzir a
<em>consequência</em> do erro (desfazer, confirmar, proteger).</li>
</ul>

<div class="box-exemplo" data-titulo="Exemplo: classificando o dispositivo do TAPI">
<ol class="passos">
<li>Luz <strong>e</strong> som juntos indicando a próxima peça → <strong>4. Informação perceptível</strong> (redundância de canais).</li>
<li>A terapeuta pode montar a rotina na IDE digitando a DSL ou por uma interface visual, com mouse ou teclado → <strong>2. Flexibilidade no uso</strong>.</li>
<li>Uma rotina mostra um passo por vez, sempre na mesma ordem e com a mesma pista → <strong>3. Uso simples e intuitivo</strong>.</li>
<li>Se a pessoa aperta o botão da peça errada, o sistema não avança nem apaga nada: repete a pista da peça certa → <strong>5. Tolerância ao erro</strong>.</li>
<li>Botão que aciona com um toque leve, sem força nem giro → <strong>6. Baixo esforço físico</strong>.</li>
<li>Botão grande, alcançável sentado ou em pé → <strong>7. Tamanho e espaço</strong>.</li>
<li>O mesmo dispositivo serve a pessoas com e sem deficiência na casa, sem uma "versão especial" → <strong>1. Uso equitativo</strong>.</li>
</ol>
</div>

<div class="box-fonte">A lista canônica dos 7 princípios e os exemplos de "Flexibilidade no uso" vêm do autoestudo
(Center for Universal Design, 1997), porque o slide pulou esse princípio. Os demais exemplos são os do slide.</div>
` }
);

window.DATA.design.resumos.push(
{ id: 'des-r-s01-interacao', semana: 1, topico: 'Diversidade de interação', titulo: 'Entradas, saídas e independência do dispositivo (e a vida de quem usa só teclado)',
  fonte: 'misto',
  html: `
<p>Uma interface é um diálogo: a pessoa <strong>age</strong> sobre o produto (entrada) e o produto
<strong>responde</strong> (saída). Quem projeta pensando só em "mouse + tela + olhos" exclui quem age e percebe
por outros canais.</p>

<div class="cols">
<div>
<h4>ENTRADA — como a pessoa age</h4>
<ul>
<li><strong>Teclado</strong>: convencional ou alternativo (ampliado, colmeia, virtual).</li>
<li><strong>Apontadores</strong>: mouse, trackball, mouse de cabeça, rastreamento ocular (eye tracking).</li>
<li><strong>Toque e gestos</strong> em telas sensíveis.</li>
<li><strong>Voz</strong>: Controle por Voz (macOS/iOS), Acesso por Voz (Windows/Android).</li>
<li><strong>Acionadores com varredura</strong>: um ou dois botões (até seletor por mordida); o sistema percorre as opções e a pessoa aciona quando a certa acende. Controle Assistivo (iOS/macOS), Switch Access (Android).</li>
</ul>
</div>
<div>
<h4>SAÍDA — como o produto chega à pessoa</h4>
<ul>
<li><strong>Visual</strong>: ampliação, alto contraste, filtros de cor.</li>
<li><strong>Sonora</strong>: leitores de tela — NVDA, JAWS (Windows), VoiceOver (Apple), TalkBack (Android).</li>
<li><strong>Tátil</strong>: linha braille, vibração.</li>
<li><strong>Em Libras</strong>: intérprete, avatares de tradução (VLibras, Hand Talk).</li>
</ul>
</div>
</div>

<h3>Independência do dispositivo de entrada</h3>
<div class="box-def"><p>O produto deve funcionar <strong>independentemente do dispositivo</strong> usado para
operá-lo. Para isso, qualquer dispositivo precisa conseguir as duas <strong>ações básicas</strong>:</p>
<ul>
<li><strong>Foco</strong> — identificar e navegar (visualmente ou via tecnologia assistiva) até o elemento ativo;</li>
<li><strong>Ativação</strong> — executar a ação do elemento de forma equivalente em qualquer dispositivo.</li>
</ul></div>
<p>Por que só duas? Porque teclado, acionador, voz, controle de videogame adaptado (o slide mostra os controles de
PS5 e Xbox) e eye tracking se reduzem a isso: <em>chegar até</em> o elemento e <em>acionar</em>. Se a interface
expõe foco e ativação de forma padrão (elementos nativos como <code>&lt;button&gt;</code> e <code>&lt;a&gt;</code>), todos os
dispositivos funcionam; se ela depende de <code>hover</code>, de arrastar ou de clique em coordenada, só o mouse funciona.</p>

<h3>As barreiras de quem usa só teclado</h3>
<div class="box-fonte">Esta subseção é autoestudo (barreiras de navegação por teclado). Os números entre parênteses são os
critérios de sucesso da WCAG 2.2 correspondentes.</div>
<p>O teclado é a "entrada universal": acionadores, comandos de voz e muitos leitores de tela emulam teclado. Por isso
testar com <kbd>Tab</kbd>, <kbd>Shift</kbd>+<kbd>Tab</kbd>, <kbd>Enter</kbd>, <kbd>Espaço</kbd>, setas e <kbd>Esc</kbd> é o
teste de acessibilidade mais barato que existe.</p>
<div class="tabela-rolavel"><table>
<tr><th>Barreira</th><th>O que acontece</th><th>Critério WCAG</th></tr>
<tr><td><strong>Elemento inalcançável</strong></td><td>Um "botão" feito com <code>&lt;div onclick&gt;</code> não recebe foco: quem usa teclado nunca chega nele.</td><td>2.1.1 Teclado (A)</td></tr>
<tr><td><strong>Armadilha de foco</strong></td><td>O foco entra num componente (modal, player, editor embutido) e não sai mais com o teclado.</td><td>2.1.2 Sem bloqueio do teclado (A)</td></tr>
<tr><td><strong>Ordem de foco ilógica</strong></td><td>O <kbd>Tab</kbd> pula do cabeçalho para o rodapé e volta ao meio; a sequência não segue o sentido da tela.</td><td>2.4.3 Ordem do foco (A)</td></tr>
<tr><td><strong>Foco invisível</strong></td><td>O CSS remove o contorno (<code>outline: none</code>) e a pessoa não sabe onde está.</td><td>2.4.7 Foco visível (AA)</td></tr>
<tr><td><strong>Foco escondido</strong></td><td>O elemento focado fica atrás de um cabeçalho fixo ou de um banner de cookies.</td><td>2.4.11 Foco não obscurecido (AA, novo na 2.2)</td></tr>
<tr><td><strong>Atalhos de uma tecla</strong></td><td>Atalhos com uma letra só disparam sem querer (principalmente com voz, que "digita" palavras). Precisa dar para desligar ou remapear.</td><td>2.1.4 Atalhos de teclado por caractere (A)</td></tr>
<tr><td><strong>Sem "pular para o conteúdo"</strong></td><td>A pessoa precisa passar por 40 links de menu em toda página.</td><td>2.4.1 Ignorar blocos (A)</td></tr>
</table></div>

<div class="box-pegadinha"><p><strong>Modal que prende o foco não é sempre armadilha.</strong> Um diálogo modal
<em>deve</em> manter o foco dentro dele enquanto está aberto — a falha é quando não existe saída por teclado
(<kbd>Esc</kbd> ou um botão "Fechar" focável). Armadilha = não dá para sair.</p></div>

<div class="box-projeto"><p>Na IDE do TAPI, a terapeuta monta a rotina. Se a montagem for <strong>só por arrastar
blocos</strong>, quem usa teclado ou acionador não consegue programar — e a WCAG 2.2 trouxe justamente o critério 2.5.7
(Movimentos de arrastar, AA): toda ação de arrastar precisa de alternativa com clique/toque simples (ex.: botões "subir" e
"descer" ao lado de cada passo). Editor de código embutido também é suspeito clássico de armadilha de foco: a tecla
<kbd>Tab</kbd> vira indentação e a pessoa não sai do editor.</p></div>
` },

{ id: 'des-r-s01-wcag', semana: 1, topico: 'WCAG 2.2 e POUR', titulo: 'WCAG 2.2, princípios POUR, níveis A/AA/AAA e a lei brasileira',
  fonte: 'misto',
  html: `
<div class="box-def" data-titulo="WCAG 2.2">
<p><strong>Web Content Accessibility Guidelines</strong> (Diretrizes de Acessibilidade para Conteúdo Web), do W3C.
Versão 2.2, publicada em 2023. Estrutura: <strong>4 princípios → 13 diretrizes → 86 critérios de sucesso</strong>.
Cada critério de sucesso é testável e tem um nível: A, AA ou AAA.</p>
</div>

<h3>POUR: os 4 princípios</h3>
<div class="tabela-rolavel"><table>
<tr><th>Princípio</th><th>Ideia</th><th>Pergunta de auditoria</th></tr>
<tr><td><strong>P</strong>erceptível</td><td>Informação e componentes apresentados de formas que a pessoa consiga perceber por pelo menos um dos sentidos.</td><td>Dá para perceber isso sem ver? Sem ouvir? Sem distinguir cor?</td></tr>
<tr><td><strong>O</strong>perável</td><td>Componentes e navegação operáveis por diferentes meios de entrada, não só mouse.</td><td>Dá para fazer isso só com teclado? Com tempo extra? Sem arrastar?</td></tr>
<tr><td><strong>C</strong>ompreensível (Understandable)</td><td>Informação e funcionamento fáceis de entender.</td><td>A pessoa entende o texto, prevê o que acontece e sabe corrigir o erro?</td></tr>
<tr><td><strong>R</strong>obusto</td><td>Conteúdo interpretado de forma confiável por diferentes navegadores e tecnologias assistivas.</td><td>O leitor de tela sabe o nome, o papel e o estado deste componente?</td></tr>
</table></div>

<h4>Exemplos para treinar a classificação (como na Atividade 2)</h4>
<div class="box-fonte">Os exemplos de POUR do slide (pp. 34–37) estão em imagem e não foram lidos. Os exemplos abaixo são
de autoestudo, com o critério WCAG correspondente.</div>
<div class="tabela-rolavel"><table>
<tr><th>Situação</th><th>Princípio</th><th>Por quê</th></tr>
<tr><td>Foto de produto sem texto alternativo</td><td>Perceptível</td><td>Quem usa leitor de tela não recebe a informação (1.1.1, A).</td></tr>
<tr><td>Vídeo gravado sem legenda</td><td>Perceptível</td><td>Pessoa surda não percebe o áudio (1.2.2, A).</td></tr>
<tr><td>Campo inválido marcado só com borda vermelha</td><td>Perceptível</td><td>Cor como único meio (1.4.1, A).</td></tr>
<tr><td>Texto cinza-claro sobre branco (2:1)</td><td>Perceptível</td><td>Contraste mínimo 4,5:1 (1.4.3, AA).</td></tr>
<tr><td>Menu que só abre passando o mouse por cima</td><td>Operável</td><td>Inacessível por teclado (2.1.1, A).</td></tr>
<tr><td>Sessão que expira em 2 min sem aviso nem opção de estender</td><td>Operável</td><td>Tempo ajustável (2.2.1, A).</td></tr>
<tr><td>Animação piscando muitas vezes por segundo</td><td>Operável</td><td>Risco de convulsão (2.3.1, A).</td></tr>
<tr><td>Erro "Falha 0x3F" sem dizer o que corrigir</td><td>Compreensível</td><td>Identificação e sugestão de erro (3.3.1 A, 3.3.3 AA).</td></tr>
<tr><td>Mudar um seletor já envia o formulário e troca de página</td><td>Compreensível</td><td>Comportamento imprevisível (3.2.2, A).</td></tr>
<tr><td>Página sem idioma declarado: o leitor lê português com pronúncia inglesa</td><td>Compreensível</td><td>Idioma da página (3.1.1, A).</td></tr>
<tr><td>"Botão" feito de <code>&lt;div&gt;</code> que o leitor de tela anuncia só como "clicável"</td><td>Robusto</td><td>Nome, função e valor (4.1.2, A).</td></tr>
<tr><td>Mensagem de "salvo com sucesso" que aparece na tela mas não é anunciada pelo leitor</td><td>Robusto</td><td>Mensagens de status (4.1.3, AA).</td></tr>
</table></div>

<div class="box-pegadinha"><p><strong>Operável × Robusto.</strong> "Não funciona com teclado" é Operável. "Funciona, mas a
tecnologia assistiva não sabe o que é aquilo" (sem nome, papel ou estado) é Robusto. <strong>Perceptível ×
Compreensível:</strong> não <em>ver/ouvir</em> é Perceptível; ver e não <em>entender</em> é Compreensível.</p></div>

<h3>Níveis de conformidade</h3>
<div class="tabela-rolavel"><table>
<tr><th>Nível</th><th>Papel</th><th>Exemplos do slide</th><th>Outros exemplos</th></tr>
<tr><td><strong>A</strong> (mínimo)</td><td>Sem ele, o conteúdo fica <em>totalmente inacessível</em> para alguns grupos.</td><td>Texto alternativo em imagens; navegação por teclado; legendas em vídeos gravados.</td><td>Sem armadilha de foco; cor não é o único meio; ordem de foco.</td></tr>
<tr><td><strong>AA</strong> (padrão)</td><td>Referência exigida em leis, políticas e contratos públicos.</td><td>Contraste de texto 4,5:1; redimensionar texto até 200%; foco visível.</td><td>Alvo de toque mínimo 24×24 px (2.5.8, novo na 2.2); legendas ao vivo; alternativa a arrastar.</td></tr>
<tr><td><strong>AAA</strong> (avançado)</td><td>Máximo; nem sempre aplicável a todo conteúdo.</td><td>Contraste aprimorado 7:1; interpretação em Libras/língua de sinais; sem limite de tempo.</td><td>Alvo de 44×44 px (2.5.5).</td></tr>
</table></div>

<div class="box-pegadinha"><p><strong>Os níveis são cumulativos.</strong> Estar em conformidade AA significa atender
<em>todos</em> os critérios A <em>e</em> todos os AA. Um site com contraste perfeito (AA) mas imagens sem texto
alternativo (A) <strong>não</strong> é AA. E faltar algo AAA (Libras, 7:1) não impede a conformidade AA.</p>
<p><strong>Contraste:</strong> 4,5:1 é AA para texto normal; 7:1 é AAA. Texto grande tem limiares menores (3:1 no AA, 4,5:1 no AAA).</p></div>

<div class="box-exemplo" data-titulo="Exemplo: auditoria da IDE do TAPI contra o AA">
<p>Achados: (1) texto de ajuda com contraste 3:1; (2) tutorial em vídeo sem Libras; (3) foco do teclado invisível;
(4) texto do editor com contraste 5:1; (5) ícones de "excluir passo" sem nome acessível.</p>
<ol class="passos">
<li>(1) 3:1 &lt; 4,5:1 em texto normal → falha AA. <strong>Impede.</strong></li>
<li>(2) Libras é AAA → <strong>não</strong> impede o AA.</li>
<li>(3) Foco visível é AA → <strong>impede.</strong></li>
<li>(4) 5:1 ≥ 4,5:1 → passa no AA (só não chega ao AAA de 7:1).</li>
<li>(5) Componente sem nome é falha A (1.1.1 / 4.1.2), e A está contido no AA → <strong>impede.</strong></li>
</ol>
<p>Conclusão: 1, 3 e 5 impedem a conformidade AA.</p>
</div>

<h3>No Brasil</h3>
<ul>
<li><strong>LBI, art. 63</strong>: é obrigatória a acessibilidade nos sites mantidos por empresas com sede ou
representação comercial no país e por órgãos de governo — <em>públicos e privados</em> — conforme as melhores práticas
e diretrizes internacionais.</li>
<li><strong>ABNT NBR 17225</strong>: norma brasileira de acessibilidade em conteúdo e aplicações web, que traz os
requisitos da WCAG para o contexto nacional.</li>
<li><strong>eMAG</strong> (ver abaixo).</li>
</ul>

<h3>eMAG — Modelo de Acessibilidade em Governo Eletrônico</h3>
<div class="box-fonte">eMAG é tópico de autoestudo (gov.br); não aparece nos slides.</div>
<p>O <strong>eMAG</strong> é o modelo de acessibilidade do governo federal brasileiro para sites e portais públicos.
Ele é <strong>baseado na WCAG</strong> (a versão 3.1, de 2014, partiu da WCAG 2.0), mas foi escrito como um conjunto de
recomendações práticas e em português, adaptado à realidade dos sites de governo. Pontos que costumam aparecer:</p>
<ul>
<li>Recomendações agrupadas por área: marcação (HTML), comportamento (teclado, tempo), conteúdo/informação,
apresentação/design (contraste, cor), multimídia e formulários.</li>
<li>Padronização de atalhos de teclado e de uma <strong>barra de acessibilidade</strong> no topo dos sites
gov.br (ir para o conteúdo, ir para o menu, ir para a busca, alto contraste).</li>
<li>É de <strong>uso obrigatório</strong> nos sites do governo federal; para empresas privadas a referência legal é a
LBI (art. 63), que remete às diretrizes internacionais (WCAG).</li>
</ul>
<div class="box-dica"><p>Relação para a prova: <strong>WCAG</strong> = padrão internacional do W3C;
<strong>eMAG</strong> = versão de governo brasileira baseada na WCAG; <strong>NBR 17225</strong> = norma técnica
brasileira; <strong>LBI art. 63</strong> = obrigação legal.</p></div>
` }
);

/* =====================================================================
   AULA 2 — Prototipação como método exploratório
   ===================================================================== */
window.DATA.design.resumos.push(
{ id: 'des-r-s02-diamante', semana: 2, topico: 'Duplo diamante e ideação', titulo: 'Duplo diamante e dinâmicas de ideação',
  fonte: 'slides',
  html: `
<p>A Aula 2 abre com uma ideia simples: <strong>1 problema = N soluções</strong>. Se a equipe agarra a primeira solução que
aparece, nunca descobre as outras. O <strong>duplo diamante</strong> é o mapa que obriga a abrir (divergir) antes de fechar
(convergir) — duas vezes.</p>

<figure class="diagrama"><svg viewBox="0 0 720 220" xmlns="http://www.w3.org/2000/svg">
<polygon class="node hl" points="20,110 190,30 360,110 190,190"/>
<polygon class="node ok" points="360,110 530,30 700,110 530,190"/>
<line class="edge" x1="190" y1="30" x2="190" y2="190" stroke-dasharray="5 5"/>
<line class="edge" x1="530" y1="30" x2="530" y2="190" stroke-dasharray="5 5"/>
<text class="lbl" x="110" y="115" text-anchor="middle">Descobrir</text>
<text class="lbl" x="270" y="115" text-anchor="middle">Definir</text>
<text class="lbl" x="450" y="115" text-anchor="middle">Desenvolver</text>
<text class="lbl" x="615" y="115" text-anchor="middle">Entregar</text>
<text class="lbl peq muted" x="105" y="210" text-anchor="middle">diverge</text>
<text class="lbl peq muted" x="275" y="210" text-anchor="middle">converge</text>
<text class="lbl peq muted" x="445" y="210" text-anchor="middle">diverge</text>
<text class="lbl peq muted" x="615" y="210" text-anchor="middle">converge</text>
<text class="lbl peq hl" x="190" y="18" text-anchor="middle">o problema certo</text>
<text class="lbl peq ok" x="530" y="18" text-anchor="middle">a solução certa</text>
</svg><figcaption>Primeiro diamante: entender e escolher o problema. Segundo: gerar e escolher soluções.</figcaption></figure>

<div class="tabela-rolavel"><table>
<tr><th>Fase</th><th>Movimento</th><th>O que se faz</th><th>No TAPI</th></tr>
<tr><td><strong>Descobrir</strong></td><td>Divergir</td><td>Pesquisar, observar, ouvir; abrir o entendimento do problema.</td><td>Acompanhar terapeutas e famílias; ver como a rotina de vestir acontece hoje.</td></tr>
<tr><td><strong>Definir</strong></td><td>Convergir</td><td>Sintetizar e escolher o problema a atacar.</td><td>"A pessoa perde a sequência das peças, não a capacidade de se vestir."</td></tr>
<tr><td><strong>Desenvolver</strong></td><td>Divergir (criar, propor)</td><td>Gerar muitas soluções, ideação, protótipos rápidos.</td><td>Crazy 8 de formas de indicar a próxima peça: luz, som, vibração, figura…</td></tr>
<tr><td><strong>Entregar</strong></td><td>Convergir</td><td>Testar, refinar e escolher; lançar e aprender.</td><td>Testar a luz + som + botão com terapeutas e chegar a uma versão.</td></tr>
</table></div>
<div class="box-pegadinha"><p>O duplo diamante tem <strong>duas</strong> divergências. É comum a prova dizer que "a fase de
Desenvolver é convergente" — errado: Desenvolver é a divergência do segundo diamante (o slide escreve "CRIAR" e "propositiva" ali).
Também não confunda a <em>ordem</em>: Descobrir → Definir → Desenvolver → Entregar.</p></div>

<h3>Dinâmicas de ideação (para a fase de divergir)</h3>
<div class="tabela-rolavel"><table>
<tr><th>Dinâmica</th><th>Como funciona (slide)</th><th>Por que funciona</th></tr>
<tr><td><strong>Brainwriting individual</strong></td><td>1) apresenta-se o problema; 2) cada um escreve suas ideias num tempo fixo; 3) unificam-se as ideias semelhantes em conceitos; 4) discussão coletiva.</td><td>As ideias nascem <em>individualmente</em> antes de serem confrontadas: quem fala mais alto não domina, e não há ancoragem na primeira ideia dita.</td></tr>
<tr><td><strong>Brainwriting 6-3-5</strong></td><td>Seis pessoas, três ideias, cinco minutos: cada pessoa escreve 3 ideias na folha e passa para a próxima, que pode construir sobre as anteriores; depois tudo é discutido.</td><td>Combina produção individual com construção sobre a ideia do outro, em silêncio.</td></tr>
<tr><td><strong>"E se…"</strong></td><td>Seleciona-se uma ideia; uma pessoa a confronta com "e se…"; a seguinte responde e é confrontada em seguida; repete-se até todos passarem pelas duas situações.</td><td>Confronto constante: estressa a ideia, revela premissas escondidas.</td></tr>
<tr><td><strong>Crazy 8</strong></td><td>Folha dobrada em 8 partes; 8 minutos para desenhar 1 ideia em cada parte; apresentação e discussão no final.</td><td>Um minuto por ideia: não dá tempo de refinar, então a pessoa passa da ideia óbvia e chega nas "malucas".</td></tr>
</table></div>
<div class="box-dica"><p>No formato clássico do 6-3-5, cada um dos seis tem a própria folha, escreve 3 ideias em 5 minutos e passa;
depois de 6 rodadas, saem 6 × 3 × 6 = 108 ideias em 30 minutos. O slide descreve uma versão simplificada (uma folha
circulando). O que importa para a prova é o espírito: <strong>quantidade antes de qualidade, escrever antes de falar</strong>.</p></div>
<p>O slide também indica caixas de ferramentas prontas para design de serviços e negócios: <em>Service Design Tools</em>,
<em>Hyper Island Toolbox</em> e <em>Design a Better Business</em>. A Atividade 1 pedia rodar uma ou mais dinâmicas e sair com
pelo menos <strong>2 ideias de protótipo</strong>.</p>
<div class="box-projeto"><p>Um "E se…" no TAPI: <em>"E se a pessoa estiver de costas para a luz?"</em> → "aí o som toca junto". <em>"E se
houver barulho na casa?"</em> → "aí a luz pisca mais forte". <em>"E se ela apertar o botão da peça errada?"</em> → "não avança e
repete a pista". Cada resposta vira requisito — e várias delas reaparecem como princípios do desenho universal (perceptível,
tolerância ao erro).</p></div>
` },

{ id: 'des-r-s02-prototipo', semana: 2, topico: 'Prototipação', titulo: 'Princípios da prototipação, o protótipo como filtro, SVPG e design especulativo',
  fonte: 'misto',
  html: `
<p>Protótipo, nesta aula, não é "a versão quase pronta do produto". É um <strong>instrumento de aprendizagem</strong>:
a forma mais barata de fazer uma pergunta ao mundo e ouvir a resposta.</p>

<h3>Os 4 princípios da prototipação (slide)</h3>
<ol class="passos">
<li><strong>Encontre a maneira mais rápida de experimentar.</strong> Protótipos iniciais devem ser toscos, rápidos e
certeiros. Quanto menos tempo você perde refinando, mais tempo tem para tentar novas ideias.</li>
<li><strong>Use materiais que acompanhem a velocidade do seu pensamento.</strong> Não reinvente a roda; use produtos
existentes como ponto de partida; combine materiais, desmonte coisas.</li>
<li><strong>Fazer é a melhor maneira de pensar.</strong> Desistir e quebrar faz parte; documente sempre, para não passar
pelo mesmo lugar duas vezes; lembre que o protótipo é instrumento de aprendizagem, e não o produto final.</li>
<li><strong>Divirta-se!</strong></li>
</ol>

<h3>Dois exemplos do slide</h3>
<ul>
<li><strong>Protótipo do Palmtop (anos 1990)</strong>: um bloco de madeira com a interface impressa, carregado no bolso. A pessoa
"usava" o bloco no dia a dia e registrava os toques para simular as interações. Pergunta respondida: <em>isso cabe na rotina?</em>
— sem um único circuito.</li>
<li><strong>Light painting wi-fi (Oslo)</strong>: uma haste com luzes que acendem conforme a força do sinal wi-fi, fotografada em
longa exposição pela cidade. Não é produto: é um protótipo que <em>torna visível</em> o invisível e explora os limites da tecnologia.</li>
</ul>

<div class="box-def" data-titulo="Todo protótipo é um filtro">
<p>Todo protótipo <strong>define possibilidades de futuro e apaga outras</strong>. Ao escolher <em>o que</em> prototipar
(e com que material, com que fidelidade), a equipe já está decidindo quais perguntas pode fazer e quais respostas consegue ouvir.</p>
</div>
<p>Consequência prática: se o primeiro protótipo do TAPI for um app de celular, a equipe vai aprender sobre telas e notificações — e
nunca vai descobrir se um objeto físico preso à roupa funcionaria melhor. Por isso o slide insiste em vários protótipos toscos
<em>no começo</em>, e não em um único protótipo caprichado.</p>

<div class="box-pegadinha"><p>"Protótipo de alta fidelidade logo no início evita retrabalho" — falso no espírito da aula. Alta
fidelidade cedo <strong>custa caro, apaixona a equipe pela solução</strong> e faz o participante comentar acabamento em vez da ideia.
Fidelidade deve subir conforme a pergunta fica mais específica.</p></div>

<h3>Para que serve um protótipo? (SVPG)</h3>
<div class="box-fonte">Autoestudo: artigo/visão do Silicon Valley Product Group (Marty Cagan) sobre o propósito da prototipação.
Resumo do conceito, sem citação literal.</div>
<p>Na visão do SVPG, o produto só deve ir para engenharia "de verdade" depois de reduzir <strong>quatro riscos</strong>. Protótipos
são a ferramenta para reduzi-los rápido e barato, cada tipo mirando um risco:</p>
<div class="tabela-rolavel"><table>
<tr><th>Risco</th><th>Pergunta</th><th>Protótipo típico</th><th>No TAPI</th></tr>
<tr><td><strong>Valor</strong></td><td>As pessoas vão querer usar / comprar / escolher isso?</td><td>Protótipo para mostrar a clientes, teste de demanda, "mágico de Oz" (uma pessoa simula o sistema por trás).</td><td>Clínicas e famílias adotariam o dispositivo? Ele substitui algo que hoje é feito com cartões e lembretes?</td></tr>
<tr><td><strong>Usabilidade</strong></td><td>As pessoas conseguem descobrir como usar?</td><td>Protótipo de usuário (baixa ou alta fidelidade, clicável) testado com usuários.</td><td>A terapeuta consegue montar a rotina na IDE sem ajuda?</td></tr>
<tr><td><strong>Viabilidade técnica</strong></td><td>Conseguimos construir com o tempo, a tecnologia e as pessoas que temos?</td><td>Protótipo de viabilidade: código descartável só para provar a parte técnica arriscada.</td><td>O microcontrolador acende a luz, toca o som e lê o botão com latência aceitável? A bateria dura?</td></tr>
<tr><td><strong>Viabilidade de negócio</strong></td><td>Funciona para o resto do negócio (custo, vendas, jurídico, regulação, parceiros)?</td><td>Validação com as áreas: custo de produção, modelo de receita, aspectos legais.</td><td>O custo por kit cabe no orçamento de uma clínica? Há exigência regulatória para um dispositivo usado em terapia?</td></tr>
</table></div>
<div class="box-pegadinha"><p>Usabilidade ≠ valor. "Conseguir usar" não prova que "vale a pena usar" — a mesma frase aparece na Aula 4.
Um protótipo clicável testado com 5 terapeutas reduz risco de <strong>usabilidade</strong>; não diz se clínicas vão pagar pelo kit (<strong>valor</strong>).</p></div>

<h3>Design especulativo e exploratório</h3>
<div class="box-fonte">Autoestudo. Referência central do tema: Anthony Dunne e Fiona Raby (livro <em>Speculative Everything</em>, 2013).</div>
<p>No design "afirmativo" (o de mercado), o protótipo responde "como fazemos isso funcionar?". No <strong>design especulativo</strong>,
o artefato serve para <strong>provocar perguntas</strong> sobre futuros possíveis: "que mundo é esse em que isso existe? Queremos esse mundo?".
O protótipo vira um instrumento de debate, e não um passo rumo ao lançamento.</p>
<ul>
<li>Uma imagem usada é o <strong>cone de futuros</strong>: a partir do presente, abrem-se futuros <em>prováveis</em> (o que vai
acontecer se nada mudar), <em>plausíveis</em>, <em>possíveis</em> — e, atravessando-os, os <em>preferíveis</em> (os que queremos).
O design especulativo trabalha fora do "provável" para discutir o "preferível".</li>
<li>O <strong>design exploratório</strong> (como o light painting wi-fi do slide) usa protótipos para investigar um material ou uma
tecnologia — entender o que ela é capaz de fazer antes de ter uma aplicação.</li>
</ul>
<div class="box-projeto"><p>Uma pergunta especulativa para o TAPI: <em>num futuro em que toda peça de roupa tem um chip, quem decide a rotina de
uma pessoa com deficiência cognitiva — ela, a terapeuta, a família ou o algoritmo?</em> Um protótipo provocativo (ex.: um guarda-roupa
que "trava" a peça fora de ordem) ajuda a discutir autonomia × controle antes de alguém construir isso de verdade.</p></div>
` }
);

/* =====================================================================
   AULA 3 — Fundamentos da Ergonomia
   ===================================================================== */
window.DATA.design.resumos.push(
{ id: 'des-r-s03-antropometria', semana: 3, topico: 'Ergonomia e antropometria', titulo: 'Ergonomia, domínios da IEA e antropometria (percentis e estratégias de acomodação)',
  fonte: 'misto',
  html: `
<p>Todo produto, físico ou digital, <strong>exige capacidades</strong> de quem usa: alcance e preensão (chegar e segurar),
precisão do toque (acertar o alvo), força e giro (às vezes os dois ao mesmo tempo), visão e audição (perceber a resposta).
Até um app exige alcance (o polegar chega no botão?), precisão (o alvo é grande o bastante?) e força (o gesto é sustentável?).
A ergonomia é a disciplina que torna essas exigências explícitas.</p>

<div class="box-def" data-titulo="Ergonomia (fatores humanos)">
<p>Disciplina <strong>sistêmica</strong> e <strong>orientada ao projeto</strong> que olha <strong>pessoa, tarefa e ambiente juntos</strong>,
buscando dois resultados ao mesmo tempo: <strong>desempenho</strong> (a tarefa sai, e sai bem) e <strong>bem-estar</strong>
(e o corpo não paga por isso).</p>
</div>
<div class="box-pegadinha"><p>"Medir só o de cima justifica fadiga": se a equipe avalia só desempenho (tempo, acertos), qualquer
produto que faz a pessoa se esforçar mais parece bom. Ergonomia exige os <strong>dois</strong> resultados. Uma alternativa que
defina ergonomia como "aumentar a produtividade" está incompleta.</p></div>

<h3>Os domínios da ergonomia (IEA)</h3>
<div class="box-fonte">Autoestudo: a Associação Internacional de Ergonomia (IEA) divide a área em três domínios. O slide trata só da
ergonomia física.</div>
<div class="tabela-rolavel"><table>
<tr><th>Domínio</th><th>Olha para…</th><th>Temas típicos</th><th>No TAPI</th></tr>
<tr><td><strong>Física</strong></td><td>Características anatômicas, antropométricas, fisiológicas e biomecânicas do corpo em atividade.</td><td>Postura, manuseio de cargas, movimentos repetitivos, distúrbios musculoesqueléticos, layout do posto, segurança.</td><td>Tamanho e força do botão, altura em que os dispositivos ficam no guarda-roupa.</td></tr>
<tr><td><strong>Cognitiva</strong></td><td>Processos mentais: percepção, memória, raciocínio, resposta motora.</td><td>Carga mental, tomada de decisão, desempenho especializado, interação humano-computador, confiabilidade humana, estresse, treinamento.</td><td>Carga mental da terapeuta ao programar a rotina na IDE; a pessoa entender a pista de sequência.</td></tr>
<tr><td><strong>Organizacional</strong></td><td>Sistemas sociotécnicos: estrutura, políticas e processos das organizações.</td><td>Comunicação, trabalho em equipe, desenho do trabalho e de turnos, design participativo, trabalho cooperativo, cultura, gestão da qualidade.</td><td>Quem recebe o alerta dos 120 s, em que turno, e o que o cuidador faz quando recebe.</td></tr>
</table></div>
<p>A definição da IEA casa com o slide: ergonomia estuda as interações entre seres humanos e os outros elementos de um sistema, e
aplica teoria, princípios, dados e métodos para otimizar <em>o bem-estar humano e o desempenho global do sistema</em>.</p>

<h3>Onde entra a ergonomia física</h3>
<p>Em duas frentes: <strong>o corpo</strong> (medidas, forças, posturas) e <strong>os canais</strong> sensoriais e motores (o que entra na
pessoa e o que ela devolve). Medidas → antropometria. Forças e posturas → biomecânica. Canais → entradas, saídas e Fitts.</p>

<h3>Antropometria: medir o corpo</h3>
<div class="box-def" data-titulo="Percentil antropométrico">
<p>O percentil <strong>P<sub>k</sub></strong> de uma medida, numa população, é o valor abaixo do qual estão <strong>k%</strong> das pessoas.
<strong>P5</strong>: só 5% são menores. <strong>P50</strong>: a mediana. <strong>P95</strong>: só 5% são maiores. Entre P5 e P95 estão 90% da população
— naquela <em>uma</em> dimensão.</p>
</div>
<figure class="diagrama"><svg viewBox="0 0 720 200" xmlns="http://www.w3.org/2000/svg">
<path class="edge" d="M40,170 C180,170 240,30 360,30 C480,30 540,170 680,170"/>
<line class="edge" x1="20" y1="170" x2="700" y2="170"/>
<line class="edge err" x1="170" y1="40" x2="170" y2="170" stroke-dasharray="5 4"/>
<line class="edge hl" x1="360" y1="25" x2="360" y2="170" stroke-dasharray="5 4"/>
<line class="edge ok" x1="550" y1="40" x2="550" y2="170" stroke-dasharray="5 4"/>
<text class="lbl err" x="170" y="190" text-anchor="middle">P5</text>
<text class="lbl hl" x="360" y="190" text-anchor="middle">P50</text>
<text class="lbl ok" x="550" y="190" text-anchor="middle">P95</text>
<text class="lbl peq muted" x="95" y="150" text-anchor="middle">5% menores</text>
<text class="lbl peq muted" x="625" y="150" text-anchor="middle">5% maiores</text>
<text class="lbl peq" x="360" y="110" text-anchor="middle">90% entre P5 e P95</text>
</svg><figcaption>Distribuição de uma dimensão (ex.: estatura) numa população.</figcaption></figure>

<div class="box-pegadinha"><p><strong>"Projetar para a média não acomoda quase ninguém."</strong> Primeiro, porque metade da população
fica abaixo do P50 e metade acima. Segundo, porque quase ninguém é "médio" em <em>todas</em> as dimensões ao mesmo tempo — quem tem
estatura média pode ter braço curto e mão grande. Uma cadeira "P50 em tudo" serve para muito pouca gente.</p></div>

<h3>Três estratégias de acomodação</h3>
<div class="tabela-rolavel"><table>
<tr><th>Estratégia</th><th>Ideia</th><th>Exemplo</th></tr>
<tr><td><strong>Projeto para o extremo</strong></td><td>Atende a ponta crítica; o resto é atendido "por tabela".</td><td>Altura de porta pelo <strong>P95</strong> da estatura (se o alto passa, todos passam). Alcance de um botão pelo <strong>P5</strong> do alcance (se quem tem o braço mais curto alcança, todos alcançam).</td></tr>
<tr><td><strong>Faixa ajustável</strong></td><td>O produto se move entre dois limites (tipicamente P5 a P95).</td><td>Banco de carro, cadeira de escritório, mesa com regulagem de altura.</td></tr>
<tr><td><strong>Seleção do usuário</strong></td><td>Escolhe quem cabe — e, portanto, <strong>exclui</strong> os outros.</td><td>"Altura mínima de 1,40 m" no brinquedo do parque; requisitos de estatura para certas funções.</td></tr>
</table></div>

<div class="box-exemplo" data-titulo="Exemplo: que percentil usar?">
<ol class="passos">
<li><strong>Altura máxima de um botão de emergência na parede</strong> (pergunta do slide). A dimensão crítica é o <em>alcance</em> e quem tem mais
dificuldade é quem alcança menos → projetar pelo <strong>P5 do alcance</strong> (de preferência numa população que inclua pessoas em cadeira de rodas).</li>
<li><strong>Altura de uma passagem / porta.</strong> A dimensão crítica é a <em>folga</em> e quem tem mais dificuldade é o mais alto → <strong>P95 da estatura</strong>.</li>
<li><strong>Distância entre o assento e um pedal.</strong> Pessoas pequenas e grandes têm problemas diferentes → <strong>faixa ajustável</strong> de P5 a P95.</li>
</ol>
<p>Regra mental: <em>alcance</em> se projeta pelo menor (P5); <em>folga/espaço</em> se projeta pelo maior (P95).</p>
</div>

<div class="box-pegadinha"><p><strong>"Dado sem população é dado inútil."</strong> O P5 de alcance de adultos brasileiros é diferente do de crianças,
de idosos ou de pessoas em cadeira de rodas. Uma tabela antropométrica sem dizer <em>medido em quem e quando</em> não serve para decidir. O slide
mostra o erro plausível de IA: "largura do polegar: 19 mm" — medido em quem?</p></div>

<div class="box-projeto"><p>A faixa de alcance do polegar (o slide mostra a zona confortável numa tela de celular) vale para a IDE do TAPI se a
terapeuta usar tablet; e a altura em que os dispositivos ficam presos às peças precisa considerar onde a pessoa se veste (sentada? em pé?).</p></div>
` },

{ id: 'des-r-s03-fitts', semana: 3, topico: 'Biomecânica e Lei de Fitts', titulo: 'Biomecânica, canais de entrada/saída e a Lei de Fitts (com conta)',
  fonte: 'slides',
  html: `
<h3>Biomecânica: o que o corpo paga para operar</h3>
<p>Três tipos de carga aparecem no slide:</p>
<ul>
<li><strong>Postura mantida</strong> — a mesma carga, sem pausa (segurar o celular com o braço levantado).</li>
<li><strong>Manuseio e preensão</strong> — picos de força, com folga entre eles (abrir um pote).</li>
<li><strong>Movimento repetitivo</strong> — pouco de cada vez, muitas vezes (cliques, digitação).</li>
</ul>
<p>E duas perguntas: <strong>o que</strong> o corpo consegue (força, alcance, preensão) e <strong>por quanto tempo</strong>. O gráfico do slide mostra a
capacidade caindo com o tempo de uso até cruzar o limite aceitável da tarefa — a partir daí "já não consegue". Uma tarefa que é fácil por 10 segundos
pode ser impossível por 10 minutos.</p>

<div class="box-exemplo" data-titulo="Caso do slide: a tampa à prova de criança">
<p>A tampa exige <strong>força para baixo e giro ao mesmo tempo</strong> — nenhuma das duas sozinha abre. Ela barra a criança, que era o alvo. Mas
<strong>barra junto quem mais precisa do remédio</strong>: pessoas idosas ou com artrite, com menos força e menos giro na mão.</p>
<p>Lição do slide: <em>diga a capacidade exigida, do ponto de vista de quem usa</em>. Não "tampa segura", e sim "exige força axial e torque
simultâneos" — escrito assim, fica óbvio quem fica de fora.</p>
</div>

<h3>Entradas e saídas</h3>
<p>Canais do slide: <strong>visão ↔ luz</strong>, <strong>audição ↔ som</strong>, <strong>força ↔ toque</strong>. O produto pede algo (entrada:
apertar, girar, tocar) e devolve algo (saída: luz, som, vibração). Esses temas já estão normalizados na <strong>ISO 9241</strong> (ergonomia da
interação humano-sistema), que tem partes para dispositivos de entrada física, interação tátil e interação háptica.</p>

<h3>Lei de Fitts</h3>
<p>Intuição: acertar um alvo <strong>longe</strong> e <strong>pequeno</strong> demora mais. Fitts mostrou que o tempo cresce com o
<em>logaritmo</em> da razão distância/largura, e não linearmente.</p>
<div class="box-formula">MT = a + b · log₂(2D / W)

MT   tempo do movimento até o alvo
a, b constantes do modo de entrada (dedo, mouse…) e do tempo de reação
D    distância até o (centro do) alvo
W    largura do alvo, na direção do movimento
ID = log₂(2D/W)   índice de dificuldade, em bits</div>

<div class="box-exemplo" data-titulo="Exemplo resolvido (números redondos)">
<p>Dispositivo com a = 0,1 s e b = 0,1 s/bit. Botão a D = 160 mm, com W = 10 mm.</p>
<ol class="passos">
<li>2D/W = 2·160/10 = 320/10 = <strong>32</strong>.</li>
<li>ID = log₂(32) = <strong>5 bits</strong> (porque 2⁵ = 32).</li>
<li>MT = 0,1 + 0,1·5 = <strong>0,6 s</strong>.</li>
<li>Aumentar o alvo para W = 40 mm: 2·160/40 = 8 → ID = 3 → MT = 0,1 + 0,3 = <strong>0,4 s</strong>.</li>
<li>Sem aumentar o alvo (W = 10), trazer para D = 40 mm: 2·40/10 = 8 → ID = 3 → MT = <strong>0,4 s</strong>.</li>
<li>Os dois juntos (D = 40, W = 40): 2·40/40 = 2 → ID = 1 → MT = <strong>0,2 s</strong>.</li>
</ol>
<p>Repare: <strong>dobrar D soma 1 bit</strong>; <strong>dobrar W tira 1 bit</strong>; dobrar os dois não muda nada (só a razão importa).</p>
</div>

<div class="box-dica"><p>Pergunta do slide: <em>"Que mudança encurta o tempo sem aumentar o alvo?"</em> → <strong>diminuir a distância</strong>
(colocar o alvo onde o dedo/cursor já está: perto do polegar, ao lado do campo que se acabou de preencher, menu de contexto que abre no cursor).
Outra saída clássica: alvos nas <strong>bordas da tela</strong> com mouse — o cursor para na borda, como se o alvo fosse "infinito" naquela direção.</p></div>

<div class="box-pegadinha" data-titulo="Pegadinha: unidades e variantes da fórmula">
<p>O slide mostra o erro plausível de IA: <em>"ID = log₂(D/W + 1)", com D em cm e W em mm — a conta fecha, o número mente.</em></p>
<ul>
<li><strong>Unidades:</strong> D e W precisam estar na <em>mesma</em> unidade (a razão é adimensional). D = 16 cm e W = 10 mm: o certo é
2·160/10 = 32 → 5 bits; misturando unidades, 2·16/10 = 3,2 → 1,7 bit. Número plausível e totalmente errado.</li>
<li><strong>Variante:</strong> log₂(D/W + 1) é a formulação de Shannon (MacKenzie), muito usada em IHC. Ela dá números diferentes de
log₂(2D/W). Na prova, use a fórmula que o enunciado der; se não der, use a do slide (2D/W).</li>
<li><strong>Esquecer o a:</strong> MT = a + b·ID. Responder só b·ID é erro comum.</li>
<li><strong>Linear não:</strong> dobrar a distância <em>não</em> dobra o tempo; soma b (um bit a mais).</li>
</ul>
</div>

<div class="box-projeto"><p>No dispositivo do TAPI, Fitts pesa pouco: a condição é cognitiva, com motricidade preservada, e o botão é grande.
Já na IDE, o botão de "salvar rotina" pequeno e no canto oposto ao editor custa tempo a cada uso — e alvos pequenos falham o critério WCAG 2.5.8 (24×24 px, AA).</p></div>
` },

{ id: 'des-r-s03-ambiente', semana: 3, topico: 'Situação incapacitante e ability-based design', titulo: 'O ambiente que incapacita e o design baseado em habilidades',
  fonte: 'misto',
  html: `
<div class="box-def"><p><strong>A habilidade é uma relação entre pessoa, tarefa e ambiente.</strong> Ela não é uma propriedade fixa da pessoa.</p></div>

<h3>Situação incapacitante</h3>
<p>A mesma pessoa, ao longo do mesmo dia, enfrenta <strong>luz baixa</strong>, <strong>mão ocupada</strong>, <strong>ruído</strong>, <strong>sol na
tela</strong>, <strong>pressa</strong>. A capacidade dela não mudou — <em>a situação mudou</em>. Ler uma tela ao sol é, na prática, uma
deficiência visual temporária; usar o celular segurando uma sacola é uma limitação motora situacional.</p>
<div class="box-dica"><p>Isso conversa com a Aula 1: o <strong>modelo social</strong> diz que a deficiência é produzida por barreiras; a situação
incapacitante mostra que <em>qualquer pessoa</em> encontra barreiras dependendo do contexto. Por isso soluções de acessibilidade (legendas,
alto contraste, operar com uma mão) beneficiam todo mundo.</p></div>

<h3>Quem se adapta: a pessoa ou o sistema?</h3>
<div class="cols">
<div><h4>Arranjo de sempre</h4><p>Pessoa → sistema. O sistema é fixo; <strong>a pessoa se adapta, ou desiste</strong> (ou compra uma tecnologia assistiva para
caber no sistema).</p></div>
<div><h4>Design baseado em habilidades</h4><p>Sistema → pessoa. <strong>O sistema se ajusta ao que a pessoa pode</strong>.</p></div>
</div>

<h3>Ability-Based Design</h3>
<p>O slide traz as três perguntas do <em>ability-based design</em>:</p>
<ol class="passos">
<li>Quais são as <strong>habilidades</strong> do usuário?</li>
<li>Quais são as <strong>circunstâncias</strong> e seus impactos nessas habilidades?</li>
<li>Quais <strong>decisões de projeto</strong> tomar para acomodar essas habilidades?</li>
</ol>
<div class="box-fonte">Complemento de autoestudo: o ability-based design foi proposto por Jacob Wobbrock e colegas (Universidade de Washington,
início dos anos 2010). Resumo dos princípios, sem citação literal.</div>
<ul>
<li><strong>Habilidade</strong>: focar no que a pessoa <em>consegue</em> fazer, e não na deficiência.</li>
<li><strong>Responsabilidade</strong>: se o desempenho é ruim, quem muda é o sistema, não a pessoa.</li>
<li><strong>Adaptação</strong>: a interface pode ser <em>adaptável</em> (a pessoa configura) ou <em>adaptativa</em> (o sistema se ajusta sozinho).</li>
<li><strong>Transparência</strong>: a pessoa deve saber o que o sistema adaptou e poder controlar/reverter.</li>
<li><strong>Desempenho</strong> e <strong>contexto</strong>: o sistema pode medir o desempenho e perceber o contexto (luz, movimento) para se ajustar.</li>
<li><strong>Commodity</strong>: preferir hardware e software comuns e baratos, em vez de equipamento especial e caro.</li>
</ul>
<div class="box-pegadinha"><p>Ability-based design ≠ tecnologia assistiva. Na TA, a <em>pessoa</em> traz um recurso para se adaptar ao produto.
No ability-based, o <em>produto</em> muda para caber na pessoa. Ligue também ao risco do "design acessível" da Aula 1: um sistema que se adapta
precisa <em>saber</em> das habilidades — coletar dados sobre habilidades e esconder as adaptações é o risco.</p></div>

<h3>A devolutiva da aula: a condição decide a barreira</h3>
<p>Na atividade, cada grupo listou as <strong>suposições de habilidade</strong> do objeto que tinha na mão, numa tabela de quatro colunas:</p>
<div class="tabela-rolavel"><table>
<tr><th>Suposição de habilidade</th><th>Categoria antropométrica</th><th>Característica do produto</th><th>Evidência</th></tr>
<tr><td>Exige alcançar com o polegar uma distância de 92 mm</td><td>Alcance do polegar</td><td>Botão de ligar no topo, corpo de 148 mm</td><td>Medido com régua</td></tr>
</table></div>
<p>De cada suposição declarada sai um <strong>requisito</strong>. A pergunta final do slide: <em>quem fica de fora quando a suposição não é declarada?</em></p>

<div class="box-projeto"><p>O TAPI tem <strong>dois usuários</strong> no metaprojeto: o <strong>dispositivo</strong> (luz, som e botão, para a pessoa
na rotina) e a <strong>IDE</strong> (para a terapeuta que programa). A condição do projeto é <strong>cognitiva, com motricidade preservada</strong>;
logo, a barreira principal é <strong>sensorial e de sequência</strong> — não de força nem de alcance. Gastar o esforço de projeto em botão
super-leve e Fitts é otimizar o que não é gargalo; o que importa é a pista ser percebida (luz + som) e a ordem ser inequívoca.</p></div>

<div class="box-pegadinha" data-titulo="Onde a IA erra de forma plausível">
<ul>
<li>Dado antropométrico <strong>sem população</strong> ("largura do polegar: 19 mm" — de quem?).</li>
<li>Fórmula com <strong>unidade errada</strong> (D em cm, W em mm): a conta fecha, o número mente.</li>
</ul>
<p>Moral: a saída parece certa. Confira a fonte e as unidades.</p>
</div>
` }
);

/* =====================================================================
   AULA 4 — Teste de usabilidade moderado
   ===================================================================== */
window.DATA.design.resumos.push(
{ id: 'des-r-s04-tipos', semana: 4, topico: 'Teste no processo e tipos de teste', titulo: 'O que um teste de usabilidade prova (e o que não prova)',
  fonte: 'slides',
  html: `
<p>A aula começa com uma provocação: <em>"Durante o teste, a pesquisadora colabora com a participante. As tarefas são concluídas. O teste é um
sucesso. O produto é incrível!"</em> — <strong>o que esse teste provou?</strong> Nada. Se a pesquisadora ajudou, o teste mediu a pesquisadora, e
não o produto. O resto da aula ensina a não cair nisso.</p>

<h3>O teste no ciclo do produto</h3>
<p>O teste <strong>é uma volta, e não a etapa final</strong>. A descoberta acontece uma vez, no início; depois, a cada volta: <strong>protótipo</strong>
(algo construído) → <strong>teste</strong> (observar o uso) → <strong>iteração</strong> (corrigir o que falhou) → protótipo de novo.</p>

<h3>Comportamento, não opinião</h3>
<div class="tabela-rolavel"><table>
<tr><th></th><th>O que a pessoa <em>faz</em></th><th>O que a pessoa <em>diz</em></th></tr>
<tr><th>Métodos</th><td>Testes moderados, testes não moderados, etnografia, diário de uso, analytics, testes A/B</td><td>Entrevistas, questionários</td></tr>
<tr><th>Tipo de evidência</th><td>Evidência prática: desempenho real, ações executadas</td><td>Percepção declarada: autorrelato, opinião</td></tr>
</table></div>
<p>E um segundo eixo: métodos que respondem <strong>por quê e como?</strong> (qualitativos: entrevistas, testes moderados) e métodos que respondem
<strong>quantos?</strong> (quantitativos: analytics, A/B, questionários em escala).</p>
<div class="box-pegadinha"><p><em>"Ela disse que gostou. Isso é opinião, e não prova que ela consegue usar."</em> Alternativas que concluem
usabilidade a partir de "os participantes afirmaram que acharam fácil" estão erradas.</p></div>

<h3>Formativo × somativo</h3>
<ul>
<li><strong>Formativo</strong>: <em>encontra e corrige</em> problemas, durante o desenvolvimento. É o teste da disciplina.</li>
<li><strong>Somativo</strong>: <em>mede e compara</em> com uma referência (meta, versão anterior, concorrente), geralmente no fim.</li>
</ul>

<h3>Conseguir usar ≠ valer a pena usar</h3>
<p>Ficam <strong>fora do alcance</strong> do teste de usabilidade: se o produto tem <strong>valor</strong> para quem vai usá-lo e, no TAPI, se a rotina
<strong>funciona como terapia</strong>. Isso exige outros estudos (de valor, clínicos, de longo prazo).</p>

<h3>Dois eixos, e não uma lista</h3>
<div class="tabela-rolavel"><table>
<tr><th></th><th>Qualitativo<br><span class="muted">problemas e as causas</span></th><th>Quantitativo<br><span class="muted">taxas, tempos, notas</span></th></tr>
<tr><th>Moderado<br><span class="muted">alguém conduz ao vivo</span></th><td><strong>Descobrir problemas</strong> e as causas deles</td><td><strong>Medir com controle</strong>: alguém conduz cada sessão</td></tr>
<tr><th>Não moderado<br><span class="muted">a pessoa sozinha, gravada</span></th><td><strong>Gravações com fala</strong>: a pessoa pensa em voz alta, sozinha</td><td><strong>Sucesso e tempo</strong> em amostras maiores</td></tr>
</table></div>
<div class="box-pegadinha"><p>Moderado não é sinônimo de qualitativo. São <strong>eixos independentes</strong>: "que tipo de dado se busca?" e
"alguém conduz a sessão?". Existe teste moderado quantitativo (medir com controle) e não moderado qualitativo (gravação com fala).</p></div>

<h3>3 a 5 participantes</h3>
<div class="cols">
<div><h4 class="destaque">Sustenta</h4><p>Os <strong>problemas</strong>, onde aparecem e por quê.</p></div>
<div><h4>Não sustenta</h4><p><strong>Taxa de sucesso</strong> e <strong>SUS</strong> (escala de usabilidade em questionário). Com 5 pessoas, "80% de sucesso" é 4 de 5 — o intervalo de incerteza é enorme.</p></div>
</div>
<div class="box-def" data-titulo="O método"><p><strong>Pessoas representativas</strong> realizam <strong>tarefas representativas</strong>, e alguém
<strong>observa</strong> o que elas fazem. O objetivo é achar onde o design e quem o usa <strong>se desencontram</strong>: fricções, barreiras,
falhas de alinhamento.</p></div>
<div class="box-projeto"><p>Para a IDE do TAPI, "pessoas representativas" são <strong>terapeutas ocupacionais</strong> (não colegas de computação), e
"tarefas representativas" são montar e ajustar rotinas reais de pacientes. Um teste moderado com 5 terapeutas produz uma lista de problemas
priorizada — não um "a IDE tem 90% de sucesso".</p></div>
` },

{ id: 'des-r-s04-moderacao', semana: 4, topico: 'Moderação', titulo: 'Como observar sem interferir: técnicas de moderação',
  fonte: 'slides',
  html: `
<p>Pergunta do capítulo: <strong>como observar sem interferir no que se observa?</strong> O moderador é parte do experimento; tudo o que ele diz
pode mudar o comportamento da pessoa.</p>

<h3>Antes, durante e depois</h3>
<div class="tabela-rolavel"><table>
<tr><th>Antes da sessão</th><th>Durante a sessão</th><th>Depois da sessão</th></tr>
<tr><td>
<strong>Piloto</strong>: o roteiro testado com alguém de fora do grupo.<br>
<strong>Consentimento</strong>: lido e assinado antes da primeira tarefa.<br>
<strong>Papéis</strong>: o moderador conduz; o anotador registra.
</td><td>
<strong>Testa-se o sistema, e não a pessoa.</strong><br>
<strong>O silêncio</strong> é ferramenta, e não constrangimento.<br>
<strong>Sem explicar</strong>: não explicar a interface; não elogiar o acerto.<br>
Ajuda só com <strong>critério combinado antes</strong>, e toda ajuda vira dado.
</td><td>
Separar <strong>observação</strong> ("clicou três vezes no lugar errado") de <strong>interpretação</strong> ("não entendeu a lógica").<br>
A interpretação vem depois, <strong>com todas as sessões juntas</strong>.
</td></tr>
</table></div>

<div class="box-pegadinha"><p><strong>Elogiar o acerto também interfere.</strong> "Isso, muito bem!" diz à pessoa que ela estava certa — ela passa a
buscar aprovação e não explora. E <strong>ajudar não é proibido</strong>: é proibido ajudar <em>sem critério</em>. Se a regra combinada é "depois de 2 min
travada, dar a pista X", a ajuda é registrada e conta como dificuldade/insucesso naquela etapa.</p></div>

<h3>Técnicas de condução</h3>
<div class="tabela-rolavel"><table>
<tr><th>Técnica</th><th>O que é</th><th>Exemplo</th></tr>
<tr><td><strong>Eco</strong></td><td>Repetir a última palavra (ou frase) em tom de pergunta.</td><td>P: "Isso aqui é estranho…" M: "Estranho?"</td></tr>
<tr><td><strong>Bumerangue</strong></td><td>Devolver a pergunta ao participante.</td><td>P: "Eu aperto aqui?" M: "O que você acha que acontece se apertar?"</td></tr>
<tr><td><strong>Columbo</strong></td><td>Fingir não saber e deixar a pessoa completar (como o detetive da TV que se faz de desentendido).</td><td>M: "Então, esse passo aqui… ele serve para…?" (e espera)</td></tr>
</table></div>

<h3>Pergunta que induz × pergunta neutra</h3>
<div class="cols">
<div><h4 style="color:var(--err)">INDUZ</h4><p>"Esse botão ficou claro, né?"<br>Direciona a resposta e enviesa a percepção.</p>
<p class="muted">Outros sinais de indução: "né?", "não achou…?", adjetivos embutidos ("fácil", "confuso"), citar o rótulo da interface,
perguntar "por que você não usou X?" (presume que deveria).</p></div>
<div><h4 style="color:var(--ok)">NEUTRA</h4><p>"O que você espera que aconteça agora?"<br>Deixa a pessoa expressar a expectativa genuína.</p>
<p class="muted">Perguntas abertas, sem juízo de valor, sem pista do caminho.</p></div>
</div>

<h3>Uma pergunta para cada momento</h3>
<div class="tabela-rolavel"><table>
<tr><th>Momento</th><th>Exemplo</th></tr>
<tr><td>Antes</td><td>"Como você organiza hoje o treino de uma rotina?"</td></tr>
<tr><td>Durante</td><td>"O que você está procurando?"</td></tr>
<tr><td>Depois da tarefa</td><td>"O que foi mais difícil aqui?"</td></tr>
<tr><td>No fim</td><td>"Em que situação você não usaria isso?"</td></tr>
</table></div>
<p>Durante a tarefa, <strong>só perguntas curtas e neutras</strong>. Perguntas longas e de opinião ficam para depois.</p>

<div class="box-exemplo" data-titulo="Exemplo: reescrevendo perguntas indutoras">
<ol class="passos">
<li>"Você achou fácil configurar o alerta?" → "Como foi configurar o alerta?"</li>
<li>"Você clicaria em <em>Escalonar</em> agora?" (usa o rótulo da tela) → "O que você faria agora?"</li>
<li>"Esse som não é irritante?" → "O que você achou do som?" — ou, melhor ainda, observar se a terapeuta o mantém ou troca.</li>
</ol>
</div>
` },

{ id: 'des-r-s04-roteiro', semana: 4, topico: 'Roteiro do teste', titulo: 'O esquema (dúvida → critério), o enunciado da tarefa e o roteiro de 45 min',
  fonte: 'slides',
  html: `
<p>Regra-mãe: <strong>toda tarefa responde a uma pergunta</strong>. <em>Tarefa sem pergunta de investigação é demonstração, e não teste.</em></p>

<h3>A cadeia: cada elo responde ao anterior</h3>
<figure class="diagrama"><svg viewBox="0 0 740 110" xmlns="http://www.w3.org/2000/svg">
<rect class="node hl" x="5" y="30" width="105" height="50" rx="8"/><text class="lbl" x="57" y="60" text-anchor="middle">Dúvida</text>
<rect class="node hl" x="128" y="30" width="105" height="50" rx="8"/><text class="lbl" x="180" y="60" text-anchor="middle">Pergunta</text>
<rect class="node roxo" x="251" y="30" width="105" height="50" rx="8"/><text class="lbl" x="303" y="60" text-anchor="middle">Tarefa</text>
<rect class="node warn" x="374" y="30" width="105" height="50" rx="8"/><text class="lbl" x="426" y="60" text-anchor="middle">Evidência</text>
<rect class="node ok" x="497" y="30" width="105" height="50" rx="8"/><text class="lbl" x="549" y="60" text-anchor="middle">Critério</text>
<rect class="node" x="620" y="30" width="115" height="50" rx="8"/><text class="lbl" x="677" y="53" text-anchor="middle">Pergunta</text><text class="lbl peq" x="677" y="70" text-anchor="middle">posterior</text>
<line class="edge" x1="110" y1="55" x2="126" y2="55" marker-end="url(#seta)"/>
<line class="edge" x1="233" y1="55" x2="249" y2="55" marker-end="url(#seta)"/>
<line class="edge" x1="356" y1="55" x2="372" y2="55" marker-end="url(#seta)"/>
<line class="edge" x1="479" y1="55" x2="495" y2="55" marker-end="url(#seta)"/>
<line class="edge" x1="602" y1="55" x2="618" y2="55" marker-end="url(#seta)"/>
</svg><figcaption>Dúvida sobre o protótipo → pergunta de investigação → o que a pessoa faz → o que se observa → quando deu certo → o que perguntar depois.</figcaption></figure>

<div class="tabela-rolavel"><table>
<tr><th>Elo</th><th>O que é</th><th>Na IDE do TAPI (exemplo do slide)</th></tr>
<tr><td><strong>Dúvida</strong></td><td>Incerteza da equipe sobre o protótipo</td><td>A terapeuta sabe o que fazer quando a pessoa demora?</td></tr>
<tr><td><strong>Pergunta</strong></td><td>Pergunta de investigação, respondível por observação</td><td>Ela consegue definir a reação à falta de resposta?</td></tr>
<tr><td><strong>Tarefa</strong></td><td>O que a pessoa faz</td><td>Configurar o que acontece quando ninguém confirma</td></tr>
<tr><td><strong>Evidência</strong></td><td>O que se observa</td><td>Caminho, hesitações e pedidos de ajuda</td></tr>
<tr><td><strong>Critério</strong></td><td>Quando a tarefa conta como cumprida</td><td>Alerta intensificado e cuidador avisado, sem ajuda</td></tr>
<tr><td><strong>Pergunta posterior</strong></td><td>O que perguntar depois da tarefa</td><td>"Quando a pessoa não confirma, o que o sistema faz?"</td></tr>
</table></div>
<div class="box-pegadinha"><p>Não troque <strong>evidência</strong> por <strong>critério</strong>: evidência é <em>o que se registra</em> (caminho, hesitação,
ajuda); critério é <em>a linha que define sucesso</em> (estado final atingido, sem ajuda). E nenhum dos dois é "a participante disse que achou fácil"
— isso é opinião.</p></div>

<h3>Um bom enunciado de tarefa</h3>
<ul>
<li><strong>Realista</strong>: parte de uma situação plausível.</li>
<li><strong>Pede ação</strong>: e não a descrição do que a pessoa faria.</li>
<li><strong>Sem pistas</strong>: não usa os rótulos da interface.</li>
</ul>
<div class="cols">
<div><h4 style="color:var(--err)">✕ Ruim</h4><p>"Crie uma sequência e adicione quatro blocos."<br><span class="muted">Instrução mecânica; usa os rótulos da tela
("sequência", "blocos") e diz onde clicar.</span></p></div>
<div><h4 style="color:var(--ok)">✓ Bom</h4><p>"Suponha que você atende uma paciente que esquece a ordem das roupas. Use o sistema para guiá-la ao se vestir."<br>
<span class="muted">Cenário realista centrado no objetivo da pessoa.</span></p></div>
</div>
<p><strong>A diferença:</strong> o bom diz o que a pessoa quer, e não onde clicar.</p>

<h3>O que cada um vê</h3>
<div class="tabela-rolavel"><table>
<tr><th>O participante recebe</th><th>Só o moderador vê</th></tr>
<tr><td><strong>Cenário</strong>: quem ele é, onde está, o que quer.<br><strong>Enunciado</strong>: "Suponha que você…, use o sistema para…".</td>
<td><strong>Ponto de partida</strong>: a tela em que a tarefa começa.<br><strong>Caminho esperado, em etapas</strong>: cada etapa vira uma coluna da planilha.<br>
<strong>Critério de sucesso</strong>.<br><strong>Resultado</strong>: sucesso, dificuldade ou não conseguiu.</td></tr>
</table></div>

<h3>Roteiro de 45 minutos: as tarefas ocupam metade</h3>
<figure class="diagrama"><svg viewBox="0 0 720 90" xmlns="http://www.w3.org/2000/svg">
<rect class="node" x="10" y="20" width="78" height="40"/><text class="lbl peq" x="49" y="45" text-anchor="middle">5 min</text>
<rect class="node hl" x="88" y="20" width="109" height="40"/><text class="lbl peq" x="142" y="45" text-anchor="middle">7 min</text>
<rect class="node ok" x="197" y="20" width="358" height="40"/><text class="lbl" x="376" y="45" text-anchor="middle">23 min — tarefas (≈51%)</text>
<rect class="node warn" x="555" y="20" width="155" height="40"/><text class="lbl peq" x="632" y="45" text-anchor="middle">10 min</text>
<text class="lbl peq muted" x="49" y="80" text-anchor="middle">abertura</text>
<text class="lbl peq muted" x="142" y="80" text-anchor="middle">perfil</text>
<text class="lbl peq muted" x="376" y="80" text-anchor="middle">núcleo</text>
<text class="lbl peq muted" x="632" y="80" text-anchor="middle">encerramento</text>
</svg><figcaption>5 + 7 + 23 + 10 = 45 min.</figcaption></figure>
<ol class="passos">
<li><strong>Abertura e consentimento (5 min, 11%)</strong>: recepção, expectativas, autorização de gravação.</li>
<li><strong>Perfil e contexto (7 min, 16%)</strong>: rotina, repertório e perfil.</li>
<li><strong>Tarefas com perguntas (23 min, 51%)</strong>: as três tarefas do grupo; perguntas curtas e neutras; observar hesitações, erros e facilidades.</li>
<li><strong>Encerramento e agradecimento (10 min, 22%)</strong>: debriefing, percepções gerais.</li>
</ol>

<h3>Do papel para a planilha</h3>
<ul>
<li><strong>Ficha do anotador</strong> (uma por tarefa, durante a sessão): o que fez, em ordem; onde hesitou ou errou; ajuda recebida; o que disse, entre aspas.</li>
<li><strong>Aba Registro</strong> (uma linha por participante): resultado da tarefa e de cada etapa — sucesso, dificuldade ou não conseguiu.</li>
<li><strong>Aba Ocorrências</strong> (um problema por linha): tipo (usabilidade ou conteúdo), severidade, quem teve, em ordem de prioridade.</li>
</ul>
<div class="box-dica"><p>A atividade do grupo (25 min): 15 min de esquema e três tarefas (com enunciado e caminho esperado em etapas), 5 min montando o roteiro
e 5 min de <strong>piloto cruzado</strong> com alguém de outro grupo — testando só se o enunciado se entende sem ajuda.</p></div>
` },

{ id: 'des-r-s04-acess-teste', semana: 4, topico: 'Acessibilidade em testes', titulo: 'Acessibilidade em testes de usabilidade',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Este resumo inteiro vem do autoestudo (acessibilidade em testes de usabilidade). Os slides da Aula 4 não tratam do tema; aqui
juntamos as práticas mais aceitas na pesquisa com pessoas com deficiência.</div>

<p>Testar acessibilidade só com checklist (WCAG) mostra se o produto está <em>conforme</em>; testar <strong>com pessoas com deficiência</strong> mostra se
ele é <em>usável</em> por elas. As duas coisas são necessárias. E o próprio teste precisa ser acessível — senão a barreira está no método, não no produto.</p>

<h3>Recrutamento</h3>
<ul>
<li><strong>Recrute pessoas com deficiência de verdade</strong>, representativas do público. Simular (vendar os olhos de alguém que enxerga) não reproduz a
experiência de quem usa leitor de tela há anos — mede a falta de prática, não o produto.</li>
<li>Descreva a sessão com antecedência (duração, local, o que vai acontecer) e pergunte <strong>que adaptações a pessoa precisa</strong>.</li>
<li>Associações, instituições e serviços de reabilitação ajudam a chegar nas pessoas; remunere o tempo do participante.</li>
</ul>

<h3>Tecnologia assistiva: a do participante</h3>
<ul>
<li>Deixe a pessoa usar <strong>o próprio equipamento e as próprias configurações</strong> (leitor de tela, velocidade de fala, ampliação, teclado
alternativo, acionador). Um leitor de tela "padrão" instalado no laboratório, com outra voz e outros atalhos, gera erros que são do setup e não do produto.</li>
<li>Por isso, testes <strong>remotos</strong> (a pessoa em casa, com o próprio setup) costumam funcionar bem.</li>
<li>Teste o compartilhamento de tela e o áudio antes: o moderador precisa <em>ouvir</em> o leitor de tela.</li>
</ul>

<h3>Tempo e ritmo</h3>
<ul>
<li>Preveja <strong>tempo extra</strong> e pausas; sessões com tecnologia assistiva costumam ser mais longas.</li>
<li>Não compare o tempo de tarefa de quem usa TA com quem não usa, como se fosse falha — o objetivo é achar barreiras.</li>
<li><strong>Pensar em voz alta</strong> pode competir com o leitor de tela (as duas "falas" se sobrepõem). Alternativa: pedir comentários nas pausas ou fazer
uma conversa retrospectiva depois da tarefa.</li>
</ul>

<h3>Consentimento e comunicação acessíveis</h3>
<ul>
<li>Termo de consentimento em <strong>formato acessível</strong>: documento legível por leitor de tela, versão em <strong>linguagem simples</strong>
(fácil leitura), leitura em voz alta, <strong>Libras</strong> para pessoas surdas.</li>
<li>Com deficiência intelectual ou cognitiva: frases curtas, uma instrução por vez, checar entendimento. Se houver acompanhante ou cuidador,
ele <strong>apoia</strong>, mas as perguntas são dirigidas <strong>à pessoa</strong> — e o consentimento dela importa, além do do responsável legal quando houver.</li>
<li>Local físico acessível (rota, banheiro, mesa na altura certa), intérprete quando necessário.</li>
</ul>

<div class="box-pegadinha"><p>Erros clássicos em questão de prova: (1) "padronizar o equipamento do laboratório para todos" — parece rigor, mas tira a
pessoa da TA que ela domina; (2) "perguntar ao cuidador em vez da pessoa"; (3) "pular a leitura do consentimento para ganhar tempo"; (4) "simular a deficiência
com membros da equipe para não incomodar os usuários".</p></div>

<div class="box-projeto"><p>No TAPI há dois testes diferentes: a <strong>IDE com terapeutas ocupacionais</strong> (usuárias profissionais; se uma delas
usa leitor de tela ou ampliação, ela traz o próprio setup) e o <strong>dispositivo com pessoas com deficiência cognitiva</strong>, onde o consentimento
precisa de linguagem simples e o cuidador está presente, mas quem segue a rotina — e quem é observado — é a pessoa.</p></div>

<h3>Ligação com o eMAG e a WCAG</h3>
<p>Antes de chamar participantes, vale passar uma <strong>verificação automática e manual</strong> (validadores, navegação só com teclado,
leitor de tela) contra a WCAG/eMAG: não faz sentido gastar a sessão de uma pessoa cega descobrindo que as imagens não têm texto alternativo. O teste com
pessoas encontra o que o checklist não pega: fluxo confuso, rótulos ambíguos, ordem de leitura estranha.</p>
` }
);

/* =====================================================================
   DECKS
   ===================================================================== */
window.DATA.design.decks.push(
{ id: 'des-d-processo', titulo: 'Do problema ao protótipo ao teste', semana: 4, topico: 'Teste no processo e tipos de teste',
  descricao: 'Duplo diamante (divergir/convergir), o protótipo como filtro, o teste como volta do ciclo e a cadeia dúvida → pergunta → tarefa → evidência → critério.',
  css: `.des-d-processo .marca { background: var(--err-bg); outline: 1px solid var(--err); border-radius: 3px; }
.des-d-processo .card { background: var(--surface2); border: 1px solid var(--border); border-radius: 10px; padding: 10px 14px; margin: 8px 0; }
.des-d-processo .card.ruim { border-color: var(--err); }
.des-d-processo .card.bom { border-color: var(--ok); }`,
  slides: [
    { titulo: '1. Duplo diamante: abrir antes de fechar (duas vezes)',
      html: `<svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><polygon class="node hl" points="20,120 190,40 190,200"/><text class="lbl" x="125" y="125" text-anchor="middle">Descobrir</text><text class="lbl peq hl" x="105" y="225" text-anchor="middle">◀ diverge ▶</text></g>
<g data-s="2"><polygon class="node hl" points="190,40 360,120 190,200"/><text class="lbl" x="255" y="125" text-anchor="middle">Definir</text><text class="lbl peq hl" x="275" y="225" text-anchor="middle">▶ converge ◀</text></g>
<g data-s="3"><polygon class="node ok" points="360,120 530,40 530,200"/><text class="lbl" x="465" y="125" text-anchor="middle">Desenvolver</text><text class="lbl peq ok" x="445" y="225" text-anchor="middle">◀ diverge ▶</text></g>
<g data-s="4"><polygon class="node ok" points="530,40 700,120 530,200"/><text class="lbl" x="600" y="125" text-anchor="middle">Entregar</text><text class="lbl peq ok" x="615" y="225" text-anchor="middle">▶ converge ◀</text></g>
<g data-s="5"><text class="lbl hl" x="190" y="25" text-anchor="middle">o problema certo</text><text class="lbl ok" x="530" y="25" text-anchor="middle">a solução certa</text></g>
<g data-s="6"><path class="edge hl" d="M640,205 C620,262 470,262 450,205" marker-end="url(#seta-hl)"/><text class="lbl peq" x="545" y="262" text-anchor="middle">testar → iterar</text></g>
</svg>`,
      notas: 'Passo a passo: <b>Descobrir</b> abre o entendimento (pesquisa, observação); <b>Definir</b> fecha num problema; <b>Desenvolver</b> abre de novo, agora em soluções (o slide chama de "criar", "propositiva"); <b>Entregar</b> fecha numa solução testada. O último passo mostra que entre Desenvolver e Entregar há voltas de teste — é onde entram a prototipação (Aula 2) e o teste moderado (Aula 4). Pegadinha: há <b>duas</b> divergências.' },

    { titulo: '2. Divergir com ideação, convergir em 2 ideias de protótipo',
      html: `<svg viewBox="0 0 720 260" xmlns="http://www.w3.org/2000/svg">
<text class="lbl peq muted" x="360" y="20" text-anchor="middle">Brainwriting · 6-3-5 · "E se…" · Crazy 8 (8 ideias em 8 minutos)</text>
<g data-s="1">
<rect class="node" data-s-cls="2:dim" x="40" y="40" width="140" height="70" rx="8"/><text class="lbl peq" x="110" y="80" text-anchor="middle" data-s-cls="2:dim">app de lembrete</text>
<rect class="node" data-s-cls="2:ok" x="205" y="40" width="140" height="70" rx="8"/><text class="lbl peq" x="275" y="80" text-anchor="middle">luz na peça</text>
<rect class="node" data-s-cls="2:dim" x="370" y="40" width="140" height="70" rx="8"/><text class="lbl peq" x="440" y="80" text-anchor="middle" data-s-cls="2:dim">cartões com figuras</text>
<rect class="node" data-s-cls="2:dim" x="535" y="40" width="140" height="70" rx="8"/><text class="lbl peq" x="605" y="80" text-anchor="middle" data-s-cls="2:dim">relógio que vibra</text>
<rect class="node" data-s-cls="2:dim" x="40" y="130" width="140" height="70" rx="8"/><text class="lbl peq" x="110" y="170" text-anchor="middle" data-s-cls="2:dim">assistente de voz</text>
<rect class="node" data-s-cls="2:dim" x="205" y="130" width="140" height="70" rx="8"/><text class="lbl peq" x="275" y="170" text-anchor="middle" data-s-cls="2:dim">espelho com tela</text>
<rect class="node" data-s-cls="2:ok" x="370" y="130" width="140" height="70" rx="8"/><text class="lbl peq" x="440" y="170" text-anchor="middle">som + botão na peça</text>
<rect class="node" data-s-cls="2:dim" x="535" y="130" width="140" height="70" rx="8"/><text class="lbl peq" x="605" y="170" text-anchor="middle" data-s-cls="2:dim">cabide numerado</text>
</g>
<text data-s="3" class="lbl ok" x="360" y="240" text-anchor="middle">divergir: muitas ideias → convergir: 2 ideias de protótipo</text>
</svg>`,
      notas: 'Passo 1: um Crazy 8 gera oito ideias rápidas (um minuto cada, sem refinar). Passo 2: a discussão converge em duas ideias de protótipo — o mínimo que a Atividade 1 da Aula 2 pedia. Repare que as duas escolhidas ("luz na peça" e "som + botão") se combinam no que virou o dispositivo do TAPI.' },

    { titulo: '3. Todo protótipo é um filtro',
      html: `<svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg">
<circle class="node hl" cx="60" cy="135" r="34"/><text class="lbl" x="60" y="140" text-anchor="middle">hoje</text>
<g data-s="1">
<g data-s-cls="3:dim"><line class="edge" x1="94" y1="135" x2="520" y2="30"/><text class="lbl peq" x="530" y="34">app de celular</text></g>
<line class="edge" data-s-cls="3:ok" x1="94" y1="135" x2="520" y2="85"/><text class="lbl peq" data-s-cls="3:ok" x="530" y="89">dispositivo preso à roupa</text>
<g data-s-cls="3:dim"><line class="edge" x1="94" y1="135" x2="520" y2="135"/><text class="lbl peq" x="530" y="139">cartões com figuras</text></g>
<line class="edge" data-s-cls="3:ok" x1="94" y1="135" x2="520" y2="185"/><text class="lbl peq" data-s-cls="3:ok" x="530" y="189">guarda-roupa com luzes</text>
<g data-s-cls="3:dim"><line class="edge" x1="94" y1="135" x2="520" y2="240"/><text class="lbl peq" x="530" y="244">assistente de voz</text></g>
</g>
<g data-s="2"><rect class="node warn" x="250" y="20" width="60" height="235" rx="8" opacity=".85"/><text class="lbl peq" x="280" y="140" text-anchor="middle" transform="rotate(-90 280 140)">protótipo: luz + som</text></g>
</svg>`,
      notas: 'Do presente saem vários futuros possíveis (passo 1). Ao escolher o protótipo — aqui, um objeto com luz e som (passo 2) — a equipe passa a aprender sobre alguns futuros e deixa de enxergar outros (passo 3). É isso que o slide quer dizer com "define as possibilidades de futuro e apaga outras". Por isso: protótipos toscos, vários, cedo.' },

    { titulo: '4. O teste é uma volta, e não a etapa final',
      html: `<svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><rect class="node roxo" x="20" y="105" width="140" height="60" rx="10"/><text class="lbl" x="90" y="132" text-anchor="middle">Descoberta</text><text class="lbl peq muted" x="90" y="152" text-anchor="middle">uma vez, no início</text>
<line class="edge" x1="160" y1="135" x2="300" y2="70" marker-end="url(#seta)"/></g>
<g data-s="2"><rect class="node hl" x="300" y="35" width="170" height="60" rx="10"/><text class="lbl" x="385" y="62" text-anchor="middle">Protótipo</text><text class="lbl peq muted" x="385" y="82" text-anchor="middle">algo construído</text></g>
<g data-s="3"><rect class="node ok" x="530" y="175" width="170" height="60" rx="10"/><text class="lbl" x="615" y="202" text-anchor="middle">Teste</text><text class="lbl peq muted" x="615" y="222" text-anchor="middle">observar o uso</text>
<line class="edge" x1="470" y1="70" x2="580" y2="172" marker-end="url(#seta)"/></g>
<g data-s="4"><rect class="node warn" x="250" y="175" width="170" height="60" rx="10"/><text class="lbl" x="335" y="202" text-anchor="middle">Iteração</text><text class="lbl peq muted" x="335" y="222" text-anchor="middle">corrigir o que falhou</text>
<line class="edge" x1="530" y1="205" x2="422" y2="205" marker-end="url(#seta)"/>
<line class="edge" x1="335" y1="175" x2="370" y2="98" marker-end="url(#seta)"/></g>
<text data-s="5" class="lbl hl" x="470" y="140" text-anchor="middle">a cada volta</text>
</svg>`,
      notas: 'A descoberta acontece uma vez; depois o ciclo protótipo → teste → iteração gira várias vezes. Por isso o teste da disciplina é <b>formativo</b> (encontra e corrige problemas), e não somativo (mede e compara com uma referência no fim). E o que se observa é <b>comportamento, não opinião</b>.' },

    { titulo: '5. A cadeia do teste: cada elo responde ao anterior',
      html: `<svg viewBox="0 0 720 290" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><rect class="node" data-s-cls="1:hl 2:-hl" x="10" y="10" width="160" height="38" rx="8"/><text class="lbl" x="90" y="35" text-anchor="middle">Dúvida</text><text class="lbl peq" x="185" y="34">A terapeuta sabe o que fazer quando a pessoa demora?</text></g>
<g data-s="2"><rect class="node" data-s-cls="2:hl 3:-hl" x="10" y="56" width="160" height="38" rx="8"/><text class="lbl" x="90" y="81" text-anchor="middle">Pergunta</text><text class="lbl peq" x="185" y="80">Ela consegue definir a reação à falta de resposta?</text></g>
<g data-s="3"><rect class="node" data-s-cls="3:roxo 4:-roxo" x="10" y="102" width="160" height="38" rx="8"/><text class="lbl" x="90" y="127" text-anchor="middle">Tarefa</text><text class="lbl peq" x="185" y="126">Configurar o que acontece quando ninguém confirma</text></g>
<g data-s="4"><rect class="node" data-s-cls="4:warn 5:-warn" x="10" y="148" width="160" height="38" rx="8"/><text class="lbl" x="90" y="173" text-anchor="middle">Evidência</text><text class="lbl peq" x="185" y="172">Caminho, hesitações e pedidos de ajuda</text></g>
<g data-s="5"><rect class="node" data-s-cls="5:ok 6:-ok" x="10" y="194" width="160" height="38" rx="8"/><text class="lbl" x="90" y="219" text-anchor="middle">Critério</text><text class="lbl peq" x="185" y="218">Alerta intensificado e cuidador avisado, sem ajuda</text></g>
<g data-s="6"><rect class="node" data-s-cls="6:hl" x="10" y="240" width="160" height="38" rx="8"/><text class="lbl" x="90" y="265" text-anchor="middle">Pergunta posterior</text><text class="lbl peq" x="185" y="264">"Quando a pessoa não confirma, o que o sistema faz?"</text></g>
</svg>
<p data-s="7" class="destaque" style="text-align:center">Tarefa sem pergunta de investigação é demonstração, e não teste.</p>`,
      notas: 'O exemplo é o do slide, na IDE do TAPI. A <b>evidência</b> é o que se registra (caminho, hesitação, ajuda); o <b>critério</b> é a linha que define sucesso (estado final certo, sem ajuda). O critério deste exemplo amarra o escalonamento do alerta (luz forte e som aos 60 s, cuidador avisado aos 120 s). Note que nenhum elo é "a terapeuta disse que gostou".' },

    { titulo: '6. O enunciado: o que a pessoa quer, e não onde clicar',
      html: `<div class="card ruim" data-s="1"><b style="color:var(--err)">✕ Ruim</b><br>"Crie uma <span data-s-cls="2:marca">sequência</span> e adicione quatro <span data-s-cls="2:marca">blocos</span>."</div>
<p data-s="2" class="muted">Usa os rótulos da interface (pista) e descreve a ação mecânica — a pessoa só obedece.</p>
<div class="card bom" data-s="3"><b style="color:var(--ok)">✓ Bom</b><br>"<span data-s-cls="4:destaque">Suponha que você atende uma paciente que esquece a ordem das roupas.</span> <span data-s-cls="5:destaque">Use o sistema para guiá-la ao se vestir.</span>"</div>
<p data-s="4" class="muted">Realista: parte de uma situação plausível (cenário).</p>
<p data-s="5" class="muted">Pede ação, sem pistas: diz o objetivo, e não o caminho.</p>`,
      notas: 'Três qualidades de um bom enunciado: <b>realista</b>, <b>pede ação</b> (e não "descreva o que você faria") e <b>sem pistas</b> (não usa os rótulos da tela). O caminho esperado, em etapas, fica só com o moderador — cada etapa vira uma coluna da planilha.' },

    { titulo: '7. A sessão de 45 minutos: metade é tarefa',
      html: `<svg viewBox="0 0 720 170" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><rect class="node" x="10" y="30" width="78" height="60"/><text class="lbl peq" x="49" y="65" text-anchor="middle">5 min</text><text class="lbl peq muted" x="49" y="112" text-anchor="middle">abertura e</text><text class="lbl peq muted" x="49" y="127" text-anchor="middle">consentimento</text></g>
<g data-s="2"><rect class="node hl" x="88" y="30" width="109" height="60"/><text class="lbl peq" x="142" y="65" text-anchor="middle">7 min</text><text class="lbl peq muted" x="142" y="112" text-anchor="middle">perfil e contexto</text></g>
<g data-s="3"><rect class="node ok" x="197" y="30" width="358" height="60"/><text class="lbl" x="376" y="65" text-anchor="middle">23 min — 3 tarefas com perguntas</text><text class="lbl peq muted" x="376" y="112" text-anchor="middle">núcleo: ≈ 51% da sessão</text></g>
<g data-s="4"><rect class="node warn" x="555" y="30" width="155" height="60"/><text class="lbl peq" x="632" y="65" text-anchor="middle">10 min</text><text class="lbl peq muted" x="632" y="112" text-anchor="middle">encerramento</text></g>
<text data-s="5" class="lbl" x="360" y="160" text-anchor="middle">5 + 7 + 23 + 10 = 45 min</text>
</svg>`,
      notas: 'Abertura e consentimento (5 min, 11%) → perfil e contexto (7 min, 16%) → tarefas (23 min, 51%) → encerramento (10 min, 22%). Durante as tarefas, só perguntas curtas e neutras ("O que você está procurando?"). Antes da sessão real: piloto com alguém de fora do grupo. Com 3 a 5 participantes, o produto do teste é a <b>lista de problemas e suas causas</b> — não taxa de sucesso nem SUS.' }
  ] },

{ id: 'des-d-fitts', titulo: 'Lei de Fitts passo a passo', semana: 3, topico: 'Biomecânica e Lei de Fitts',
  descricao: 'Alvo longe e pequeno × perto e grande, com 2D/W, o índice de dificuldade e o tempo calculados a cada passo.',
  css: `.des-d-fitts .conta { font-family: var(--mono); font-size: 1.05rem; margin: 4px 0; }
.des-d-fitts .conta b { color: var(--accent); }
.des-d-fitts .ctrl { display: grid; grid-template-columns: 120px 1fr 70px; gap: 8px; align-items: center; max-width: 560px; margin: 6px auto; }
.des-d-fitts .res { text-align: center; font-family: var(--mono); font-size: 1.1rem; margin-top: 10px; }`,
  slides: [
    { titulo: 'A fórmula',
      html: `<p class="grande-num" style="text-align:center">MT = a + b · log₂(2D / W)</p>
<ul>
<li data-s="1"><b>MT</b> — tempo do movimento até o alvo.</li>
<li data-s="2"><b>D</b> — distância até o centro do alvo. <b>W</b> — largura do alvo (na direção do movimento). <i>Mesma unidade!</i></li>
<li data-s="3"><b>ID = log₂(2D/W)</b> — índice de dificuldade, em bits.</li>
<li data-s="4"><b>a</b> e <b>b</b> — constantes do modo de entrada (dedo, mouse…) e do tempo de reação. Aqui: <b>a = 0,1 s</b>, <b>b = 0,1 s/bit</b>.</li>
</ul>`,
      notas: 'O tempo cresce com o logaritmo da razão D/W. Consequência: só a <b>razão</b> importa — dobrar D e W juntos não muda nada; dobrar só D soma 1 bit; dobrar só W tira 1 bit.' },
    { titulo: 'Cenário 1: longe e pequeno', html: '', notas: 'D = 160 mm e W = 10 mm. 2D/W = 32, e 32 = 2⁵, então ID = 5 bits. MT = 0,1 + 0,1·5 = 0,6 s. Este é o pior caso do deck.' },
    { titulo: 'Cenário 2: alvo maior (mesma distância)', html: '', notas: 'Quadruplicar a largura (10 → 40 mm) divide 2D/W por 4: 32 → 8. log₂ 8 = 3. Perdemos 2 bits — e 0,2 s. Mas aumentar o alvo custa espaço de tela.' },
    { titulo: 'Cenário 3: alvo mais perto (mesmo tamanho)', html: '', notas: 'A pergunta do slide: <i>que mudança encurta o tempo sem aumentar o alvo?</i> Diminuir a distância. D de 160 para 40 mm (÷4) dá o mesmo ganho de quadruplicar W: ID = 3, MT = 0,4 s.' },
    { titulo: 'Cenário 4: perto e grande', html: '', notas: 'Juntando as duas mudanças: 2D/W = 2, ID = 1 bit, MT = 0,2 s. Repare que o tempo nunca cai abaixo de a (0,1 s): é o custo fixo de reagir e começar o movimento.' },
    { titulo: 'O tempo é linear no ID (não em D)',
      html: `<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg">
<line class="edge" x1="80" y1="220" x2="700" y2="220"/><line class="edge" x1="80" y1="220" x2="80" y2="20"/>
<text class="lbl peq muted" x="690" y="242" text-anchor="end">ID (bits)</text><text class="lbl peq muted" x="20" y="30">MT (s)</text>
<text class="lbl peq muted" x="180" y="238" text-anchor="middle">1</text><text class="lbl peq muted" x="380" y="238" text-anchor="middle">3</text><text class="lbl peq muted" x="580" y="238" text-anchor="middle">5</text>
<text class="lbl peq muted" x="70" y="174" text-anchor="end">0,2</text><text class="lbl peq muted" x="70" y="124" text-anchor="end">0,4</text><text class="lbl peq muted" x="70" y="74" text-anchor="end">0,6</text>
<line data-s="1" class="edge hl" x1="80" y1="195" x2="680" y2="45"/>
<g data-s="2"><circle class="node err" cx="580" cy="70" r="9"/><text class="lbl peq" x="595" y="95">longe e pequeno: 5 bits → 0,6 s</text></g>
<g data-s="3"><circle class="node warn" cx="380" cy="120" r="9"/><text class="lbl peq" x="395" y="145">maior OU mais perto: 3 bits → 0,4 s</text></g>
<g data-s="4"><circle class="node ok" cx="180" cy="170" r="9"/><text class="lbl peq" x="195" y="195">perto e grande: 1 bit → 0,2 s</text></g>
<g data-s="5"><circle class="node hl" cx="80" cy="195" r="6"/><text class="lbl peq hl" x="95" y="190">a = 0,1 s (intercepto)</text><text class="lbl peq hl" x="420" y="40">inclinação b = 0,1 s/bit</text></g>
</svg>`,
      notas: 'MT é uma <b>reta</b> em função do ID: intercepto a, inclinação b. Mas em função de D é um logaritmo — por isso dobrar a distância não dobra o tempo, só soma b.' },
    { titulo: 'Onde a conta fecha e o número mente',
      html: `<p data-s="1">Botão a <b>16 cm</b>, com <b>10 mm</b> de largura.</p>
<p data-s="2" class="conta" style="color:var(--err)">✕ 2·16/10 = 3,2 → ID = log₂ 3,2 ≈ 1,7 bit &nbsp;(cm com mm!)</p>
<p data-s="3" class="conta" style="color:var(--ok)">✓ 16 cm = 160 mm → 2·160/10 = 32 → ID = <b>5 bits</b></p>
<p data-s="4" class="conta">Variante de Shannon: log₂(D/W + 1) = log₂(17) ≈ 4,09 bits — outra fórmula, outro número.</p>
<p data-s="5" class="destaque">Regra: mesma unidade em D e W, e a fórmula que o enunciado der (na falta dela, a do slide: 2D/W).</p>`,
      notas: 'Este é o exemplo de "IA que erra de forma plausível" da Aula 3: unidade trocada dá um número com cara de certo. A formulação log₂(D/W + 1) existe (é a de Shannon, comum em IHC), mas não é a mesma conta da do slide.' },
    { titulo: 'Brinque com D e W',
      html: `<div class="ctrl"><label for="fitts-d">D (mm)</label><input id="fitts-d" type="range" min="10" max="320" step="10" value="160"><span class="mono" data-v="d">160</span></div>
<div class="ctrl"><label for="fitts-w">W (mm)</label><input id="fitts-w" type="range" min="5" max="80" step="5" value="10"><span class="mono" data-v="w">10</span></div>
<p class="res" data-v="res">…</p>
<p class="muted" style="text-align:center">a = 0,1 s · b = 0,1 s/bit</p>`,
      notas: 'Tente achar combinações com o mesmo ID (ex.: D = 80, W = 5 e D = 160, W = 10). Só a razão D/W importa.',
      script: function (palco) {
        var d = palco.querySelector('#fitts-d'), w = palco.querySelector('#fitts-w');
        if (!d || !w) return;
        function upd() {
          var D = +d.value, W = +w.value, r = 2 * D / W, id = Math.log2(r), mt = 0.1 + 0.1 * id;
          palco.querySelector('[data-v=d]').textContent = D;
          palco.querySelector('[data-v=w]').textContent = W;
          palco.querySelector('[data-v=res]').textContent = '2D/W = ' + r.toFixed(2).replace('.', ',') + '  →  ID = ' + id.toFixed(2).replace('.', ',') + ' bits  →  MT = ' + mt.toFixed(3).replace('.', ',') + ' s';
        }
        d.oninput = upd; w.oninput = upd; upd();
      } }
  ] }
);

/* Monta os 4 cenários do deck de Fitts (escala: 1 mm = 3 px). */
(function () {
  var cen = [[160, 10], [160, 40], [40, 10], [40, 40]];
  var deck = window.DATA.design.decks.filter(function (d) { return d.id === 'des-d-fitts'; })[0];
  function fmt(x) { return String(x).replace('.', ','); }
  cen.forEach(function (c, k) {
    var D = c[0], W = c[1], x0 = 60, xc = x0 + 3 * D, w = 3 * W, r = 2 * D / W, id = Math.log2(r), mt = Math.round((0.1 + 0.1 * id) * 100) / 100;
    var cls = id >= 5 ? 'err' : id >= 3 ? 'warn' : 'ok';
    deck.slides[k + 1].html =
      '<svg viewBox="0 0 740 200" xmlns="http://www.w3.org/2000/svg">' +
      '<rect class="node ' + cls + '" x="' + (xc - w / 2) + '" y="50" width="' + w + '" height="80" rx="4"/>' +
      '<circle class="node hl" cx="' + x0 + '" cy="90" r="9"/><text class="lbl peq muted" x="' + x0 + '" y="70" text-anchor="middle">cursor</text>' +
      '<g data-s="1"><line class="edge hl" x1="' + x0 + '" y1="165" x2="' + xc + '" y2="165" marker-start="url(#seta-hl)" marker-end="url(#seta-hl)"/>' +
      '<text class="lbl hl" x="' + ((x0 + xc) / 2) + '" y="188" text-anchor="middle">D = ' + D + ' mm</text></g>' +
      '<g data-s="2"><line class="edge ok" x1="' + (xc - w / 2) + '" y1="38" x2="' + (xc + w / 2) + '" y2="38" marker-start="url(#seta-ok)" marker-end="url(#seta-ok)"/>' +
      '<text class="lbl ok" x="' + xc + '" y="25" text-anchor="middle">W = ' + W + ' mm</text></g>' +
      '</svg>' +
      '<p class="conta" data-s="3">2D/W = 2·' + D + '/' + W + ' = <b>' + r + '</b></p>' +
      '<p class="conta" data-s="4">ID = log₂(' + r + ') = <b>' + id + ' bit' + (id === 1 ? '' : 's') + '</b></p>' +
      '<p class="conta" data-s="5">MT = 0,1 + 0,1·' + id + ' = <b>' + fmt(mt) + ' s</b></p>';
  });
})();

/* Deck 3: modelos de deficiência (cena reaproveitada em 2 slides) */
(function () {
  function cena(pessoa, escada, extra) {
    return '<svg viewBox="0 0 720 250" xmlns="http://www.w3.org/2000/svg">' +
      '<line class="edge" x1="0" y1="200" x2="720" y2="200"/>' +
      '<rect class="box" x="450" y="40" width="210" height="160"/><text class="lbl peq muted" x="555" y="65" text-anchor="middle">biblioteca</text>' +
      '<rect class="node" x="535" y="80" width="40" height="60"/>' +
      '<g><circle class="node" ' + pessoa + ' cx="120" cy="100" r="14"/><rect class="node" ' + pessoa + ' x="104" y="118" width="32" height="40" rx="6"/>' +
      '<circle class="node" ' + pessoa + ' cx="120" cy="178" r="20"/></g>' +
      '<polygon class="node" ' + escada + ' points="330,200 330,180 370,180 370,160 410,160 410,140 450,140 450,200"/>' +
      (extra || '') + '</svg>';
  }
  window.DATA.design.decks.push(
  { id: 'des-d-modelos', titulo: 'Onde está a deficiência? Médico × social × biopsicossocial', semana: 1, topico: 'Modelos e tipos de deficiência',
    descricao: 'A mesma cena — uma pessoa em cadeira de rodas diante de uma escada — lida pelos três modelos de deficiência e pela LBI.',
    css: `.des-d-modelos .marca1 { background: var(--err-bg); border-radius: 3px; }
.des-d-modelos .marca2 { background: var(--warn-bg); border-radius: 3px; }
.des-d-modelos .marca3 { background: var(--ok-bg); border-radius: 3px; }`,
    slides: [
      { titulo: 'A cena',
        html: cena('', '', '<text data-s="1" class="lbl" x="120" y="40" text-anchor="middle">pessoa em cadeira de rodas</text>' +
          '<text data-s="2" class="lbl" x="390" y="120" text-anchor="middle">três degraus</text>' +
          '<text data-s="3" class="lbl hl" x="360" y="235" text-anchor="middle">Ela não entra. Onde está o problema?</text>'),
        notas: 'Guarde a cena: cada modelo vai apontar para um lugar diferente dela.' },
      { titulo: 'Modelo médico: o problema está no corpo',
        html: cena('data-s-cls="1:err"', 'data-s-cls="3:dim"', '<text data-s="1" class="lbl err" x="120" y="40" text-anchor="middle">"o problema é o corpo"</text>' +
          '<text data-s="2" class="lbl" x="360" y="235" text-anchor="middle">intervenção: tratar, curar, reabilitar, normalizar</text>' +
          '<text data-s="3" class="lbl peq muted" x="390" y="120" text-anchor="middle">(a escada nem entra na conversa)</text>'),
        notas: 'No modelo médico, a deficiência é um atributo do corpo. A solução é mudar a pessoa. O ambiente é tomado como dado.' },
      { titulo: 'Modelo social: o problema está na barreira',
        html: cena('', 'data-s-cls="1:err 3:dim"', '<text data-s="1" class="lbl err" x="390" y="120" text-anchor="middle">barreira</text>' +
          '<text data-s="2" class="lbl peq" x="120" y="30" text-anchor="middle">impedimento (do corpo) ≠</text><text data-s="2" class="lbl peq" x="120" y="48" text-anchor="middle">deficiência (das barreiras)</text>' +
          '<polygon data-s="3" class="node ok" points="190,200 450,140 450,200" opacity=".8"/><text data-s="3" class="lbl ok" x="300" y="150" text-anchor="middle">rampa</text>' +
          '<text data-s="4" class="lbl hl" x="360" y="235" text-anchor="middle">tirou a barreira, a pessoa entra — o impedimento continua lá</text>'),
        notas: 'Nascido do movimento de pessoas com deficiência no Reino Unido (UPIAS, 1976; Mike Oliver). Separa <b>impedimento</b> (corpo) de <b>deficiência</b> (produzida pelas barreiras). A intervenção é remover barreiras — físicas, de comunicação, atitudinais, tecnológicas.' },
      { titulo: 'Modelo biopsicossocial: a interação (CIF, OMS 2001)',
        html: `<svg viewBox="0 0 720 270" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><rect class="node hl" x="260" y="10" width="200" height="40" rx="8"/><text class="lbl peq" x="360" y="35" text-anchor="middle">condição de saúde</text></g>
<g data-s="2"><rect class="node" x="20" y="110" width="200" height="50" rx="8"/><text class="lbl peq" x="120" y="132" text-anchor="middle">funções e estruturas</text><text class="lbl peq" x="120" y="150" text-anchor="middle">do corpo</text></g>
<g data-s="3"><rect class="node" x="260" y="110" width="200" height="50" rx="8"/><text class="lbl peq" x="360" y="140" text-anchor="middle">atividades</text></g>
<g data-s="4"><rect class="node" x="500" y="110" width="200" height="50" rx="8"/><text class="lbl peq" x="600" y="140" text-anchor="middle">participação</text></g>
<g data-s="5"><rect class="node ok" x="120" y="215" width="200" height="40" rx="8"/><text class="lbl peq" x="220" y="240" text-anchor="middle">fatores ambientais</text></g>
<g data-s="6"><rect class="node roxo" x="400" y="215" width="200" height="40" rx="8"/><text class="lbl peq" x="500" y="240" text-anchor="middle">fatores pessoais</text></g>
<g data-s="7">
<line class="edge hl" x1="360" y1="50" x2="120" y2="108"/><line class="edge hl" x1="360" y1="50" x2="360" y2="108"/><line class="edge hl" x1="360" y1="50" x2="600" y2="108"/>
<line class="edge hl" x1="220" y1="135" x2="258" y2="135"/><line class="edge hl" x1="460" y1="135" x2="498" y2="135"/>
<line class="edge hl" x1="220" y1="213" x2="300" y2="162"/><line class="edge hl" x1="500" y1="213" x2="420" y2="162"/>
</g>
</svg>`,
        notas: 'A CIF articula funções e estruturas do corpo, atividades, participação, fatores ambientais e fatores pessoais — todos se influenciam (passo 7). Nem só corpo (médico), nem só barreira (social): a funcionalidade é o resultado da interação. Na cena: a cadeira (fator ambiental facilitador), a escada (fator ambiental barreira), o impedimento (corpo), entrar na biblioteca (atividade), estudar com os colegas (participação).' },
      { titulo: 'A lei brasileira junta as metades',
        html: `<div class="box-def" data-titulo="LBI, art. 2º"><p>Pessoa com deficiência é aquela que tem <span data-s-cls="1:marca1">impedimento de longo prazo de natureza física, mental, intelectual ou sensorial</span>, o qual, <span data-s-cls="2:marca2">em interação com uma ou mais barreiras</span>, pode obstruir sua <span data-s-cls="3:marca3">participação plena e efetiva na sociedade em igualdade de condições</span> com as demais pessoas.</p></div>
<p data-s="1"><b style="color:var(--err)">corpo</b> — o impedimento (e de <i>longo prazo</i>: braço engessado não conta).</p>
<p data-s="2"><b style="color:var(--warn)">ambiente</b> — a barreira.</p>
<p data-s="3"><b style="color:var(--ok)">resultado</b> — a participação obstruída.</p>
<div class="box-projeto" data-s="4"><p>No TAPI: impedimento cognitivo (sequenciar passos) + barreira (um ambiente sem pistas de ordem) = a pessoa não consegue se vestir sozinha. O dispositivo atua na <b>barreira</b>: põe pistas de luz e som na própria peça.</p></div>`,
        notas: 'A LBI (Lei 13.146/2015) segue a Convenção da ONU de 2006 e é biopsicossocial: só há deficiência quando impedimento e barreira se encontram. Por isso tirar barreiras (acessibilidade, desenho universal, tecnologia assistiva) é uma obrigação, e não um favor.' }
    ] });
})();

/* =====================================================================
   QUESTÕES — Aula 1
   ===================================================================== */
window.DATA.design.questoes.push(
{ id: 'des-q01', semana: 1, topico: 'Modelos e tipos de deficiência', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Na primeira reunião do projeto TAPI, uma integrante da equipe afirma: "a pessoa atendida não é deficiente por esquecer a ordem
das roupas; ela tem um impedimento cognitivo, e a deficiência aparece porque o ambiente não oferece nenhuma pista de sequência. Nosso papel é
remover essa barreira".</p><p>A fala está alinhada a qual descrição de modelo de deficiência?</p>`,
  alternativas: [
    'Modelo médico: a deficiência é atributo do corpo, e a intervenção adequada é tratar ou normalizar a função comprometida.',
    'Modelo social: distingue impedimento (do corpo) de deficiência (produzida pelas barreiras), e a intervenção é remover barreiras.',
    'Modelo biopsicossocial: proposto pela CIF da OMS em 1976, considera a deficiência um atributo exclusivamente ambiental.',
    'Situação incapacitante: a limitação é passageira e decorre do contexto, como luz baixa ou mão ocupada.',
    'Modelo médico-social: reconhece a barreira, mas atribui a solução à reabilitação da memória da pessoa.'
  ],
  correta: 1,
  comentarios: [
    'Errada. O modelo médico olharia para o "esquecimento" como defeito a corrigir — o oposto da fala, que desloca o foco para a barreira.',
    'CERTA. Separar impedimento de deficiência e dizer que a deficiência é produzida pela barreira é a marca do modelo social (UPIAS, 1976; Oliver).',
    'Errada em dois pontos: a CIF é de 2001 (1976 é a UPIAS), e o biopsicossocial não é "exclusivamente ambiental" — ele articula corpo, atividade, participação, fatores ambientais e pessoais.',
    'Errada. Situação incapacitante (Aula 3) descreve limitações de contexto que qualquer pessoa enfrenta; a fala trata de impedimento de longo prazo.',
    'Errada. Não existe esse modelo na aula; e propor "reabilitar a memória" é a lógica médica, que a fala rejeita.'
  ],
  comentario: 'Palavras-chave: médico → corpo/curar; social → barreira/impedimento ≠ deficiência/UPIAS; biopsicossocial → CIF/interação de fatores.' },

{ id: 'des-q02', semana: 1, topico: 'Abordagens projetuais', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Na Atividade 1 da Aula 1, os grupos classificaram dispositivos e situações em acessibilidade, tecnologia assistiva, desenho
universal e inclusão. Considere as afirmativas:</p>
<p>I. Um leitor de tela (como o NVDA) usado por uma terapeuta cega para operar a IDE do TAPI é um exemplo de tecnologia assistiva: está entre a
pessoa e o produto.</p>
<p>II. Uma rampa na entrada principal de uma clínica, usada por todos pelo mesmo caminho, ilustra o desenho universal.</p>
<p>III. Criar uma "versão acessível" separada do site da clínica, com menos funções, atende ao princípio do uso equitativo.</p>
<p>IV. Pela definição adotada na LBI, tecnologia assistiva abrange produtos, recursos, metodologias, estratégias, práticas e serviços.</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: ['I e II, apenas.', 'I e III, apenas.', 'II e IV, apenas.', 'I, II e IV, apenas.', 'I, II, III e IV.'],
  correta: 3,
  comentarios: [
    'Incompleta: a IV também está correta — a definição brasileira de TA inclui metodologias, práticas e serviços, não só produtos.',
    'Errada: a III é falsa. Uma versão separada e reduzida segrega; uso equitativo pede os mesmos meios para todos (o slide cita "um único site para todos").',
    'Incompleta: a I está correta — o leitor de tela é o exemplo de TA do próprio slide ("o que está entre a pessoa e o ambiente ou produto?").',
    'CERTA. I (TA), II (DU: mesmo caminho para todos) e IV (definição ampla de TA) são verdadeiras; III contraria o uso equitativo.',
    'Errada: a III é falsa, pelos motivos acima.'
  ],
  comentario: 'Decore a pergunta de cada conceito: acessibilidade — "pode ser usado?"; inclusão — "quem pode participar?"; TA — "o que está entre a pessoa e o produto?"; DU — "funciona para o maior número sem adaptação?".' },

{ id: 'des-q03', semana: 1, topico: 'Princípios do desenho universal', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Quatro decisões de projeto do TAPI:</p>
<ol>
<li>A peça da vez acende uma luz <em>e</em> toca um som ao mesmo tempo.</li>
<li>Se a pessoa aperta o botão da peça errada, o sistema não avança nem apaga a rotina: repete a pista da peça certa.</li>
<li>A terapeuta pode montar a rotina digitando na DSL ou por um editor visual, com mouse ou somente com teclado.</li>
<li>O botão de cada peça é acionado com um toque leve, sem força nem giro.</li>
</ol>
<p>Considerando a lista canônica dos 7 princípios do desenho universal, a associação correta é:</p>`,
  alternativas: [
    '1 – Uso simples e intuitivo; 2 – Tolerância ao erro; 3 – Flexibilidade no uso; 4 – Baixo esforço físico.',
    '1 – Informação perceptível; 2 – Uso simples e intuitivo; 3 – Uso equitativo; 4 – Tamanho e espaço para aproximação e uso.',
    '1 – Informação perceptível; 2 – Tolerância ao erro; 3 – Uso equitativo; 4 – Baixo esforço físico.',
    '1 – Informação perceptível; 2 – Tolerância ao erro; 3 – Flexibilidade no uso; 4 – Tamanho e espaço para aproximação e uso.',
    '1 – Informação perceptível; 2 – Tolerância ao erro; 3 – Flexibilidade no uso; 4 – Baixo esforço físico.'
  ],
  correta: 4,
  comentarios: [
    'Errada no item 1: sinais redundantes (luz + som) são o exemplo clássico de informação perceptível (o elevador com aviso sonoro e visual), não de simplicidade.',
    'Errada em três itens: 2 reduz a consequência do erro (tolerância), 3 oferece escolha de método (flexibilidade), 4 é sobre força (baixo esforço).',
    'Errada no item 3: dar várias formas de operar é flexibilidade no uso. Uso equitativo é não segregar (o mesmo meio para todos).',
    'Errada no item 4: força e giro são esforço físico. Tamanho e espaço trata de dimensões, alcance e postura (altura do balcão, tamanho do alvo).',
    'CERTA. Redundância de canais = perceptível; não punir o erro = tolerância; escolha do método = flexibilidade; sem força = baixo esforço físico.'
  ],
  comentario: 'Lembre que o slide pula "Flexibilidade no uso" (o princípio 2 canônico). Ordem oficial: 1 equitativo, 2 flexibilidade, 3 simples e intuitivo, 4 perceptível, 5 tolerância ao erro, 6 baixo esforço, 7 tamanho e espaço.' },

{ id: 'des-q04', semana: 1, topico: 'WCAG 2.2 e POUR', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Numa avaliação da IDE web do TAPI foram encontrados quatro problemas:</p>
<ol>
<li>O vídeo tutorial não tem legendas.</li>
<li>O menu "Nova rotina" só abre quando o ponteiro do mouse passa por cima.</li>
<li>Ao salvar, aparece apenas "Erro E-17", sem indicar o que precisa ser corrigido.</li>
<li>O botão de excluir passo é um <code>&lt;div&gt;</code> com um ícone; o leitor de tela anuncia só "clicável", sem nome nem função.</li>
</ol>
<p>Os princípios POUR da WCAG violados em 1, 2, 3 e 4 são, respectivamente:</p>`,
  alternativas: [
    'Perceptível, Operável, Robusto, Compreensível.',
    'Operável, Operável, Compreensível, Robusto.',
    'Perceptível, Operável, Compreensível, Robusto.',
    'Perceptível, Perceptível, Compreensível, Operável.',
    'Compreensível, Operável, Compreensível, Robusto.'
  ],
  correta: 2,
  comentarios: [
    'Troca 3 e 4: a mensagem de erro que não explica o que corrigir é problema de compreensão; o componente sem nome/papel para a TA é de robustez.',
    'Errada no item 1: vídeo sem legenda impede <em>perceber</em> o áudio — Perceptível, não Operável.',
    'CERTA. 1: não dá para perceber o áudio (Perceptível); 2: não opera por teclado (Operável); 3: não dá para entender/corrigir o erro (Compreensível); 4: a tecnologia assistiva não interpreta nome e função (Robusto, critério 4.1.2).',
    'Errada nos itens 2 e 4: menu só por hover é barreira de operação; e o problema do item 4 não é de operação (o elemento pode até ser clicado), mas de interpretação pela TA.',
    'Errada no item 1: legenda é sobre percepção do conteúdo sonoro, não sobre entender o texto.'
  ],
  comentario: 'Atalho: não percebe → P; não consegue acionar → O; percebe e aciona, mas não entende → C; a tecnologia assistiva não sabe o que é → R.' },

{ id: 'des-q05', semana: 1, topico: 'WCAG 2.2 e POUR', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>A equipe do TAPI quer declarar a IDE em conformidade com a WCAG 2.2 nível AA, referência citada em leis e contratos. Uma auditoria
encontrou:</p>
<ol>
<li>Texto de instruções (tamanho normal) com contraste de 3,5:1.</li>
<li>Vídeos tutoriais sem janela de Libras.</li>
<li>Nenhum indicador visível de foco ao navegar por teclado.</li>
<li>Texto do editor com contraste de 6:1.</li>
<li>Fotos das peças de roupa sem texto alternativo.</li>
</ol>
<p>Quais achados <strong>impedem</strong> a conformidade AA?</p>`,
  alternativas: ['1 e 3, apenas.', '1, 2 e 3, apenas.', '3 e 5, apenas.', '1, 3, 4 e 5, apenas.', '1, 3 e 5, apenas.'],
  correta: 4,
  comentarios: [
    'Esquece o item 5: texto alternativo é critério de nível A, e conformidade AA exige todos os critérios A e AA (os níveis são cumulativos).',
    'Inclui o 2 indevidamente: interpretação em Libras é nível AAA e não impede a conformidade AA. Também esquece o 5.',
    'Esquece o 1: 3,5:1 está abaixo do mínimo de 4,5:1 para texto normal, que é critério AA.',
    'Inclui o 4 indevidamente: 6:1 atende o AA (≥ 4,5:1); só não chega ao AAA (7:1).',
    'CERTA. 1 (contraste &lt; 4,5:1, AA), 3 (foco visível, AA) e 5 (texto alternativo, A — contido no AA). Libras (AAA) e 6:1 não impedem o AA.'
  ],
  comentario: 'Dois raciocínios que a prova cobra: (1) AA inclui A; (2) faltar algo AAA não derruba o AA. Contraste: 4,5:1 (AA) e 7:1 (AAA) para texto normal.' },

{ id: 'des-q06', semana: 1, topico: 'Diversidade de interação', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma terapeuta com deficiência motora opera o computador com um acionador com varredura, que emula comandos de teclado. Na IDE do
TAPI, ao entrar no editor de texto da DSL, a tecla Tab passa a inserir indentação e nenhuma outra tecla devolve o foco ao resto da página. Ela
escreve a rotina, mas nunca consegue chegar ao botão "Salvar". Usuários de mouse não percebem o problema.</p>
<p>Qual o diagnóstico correto?</p>`,
  alternativas: [
    'Armadilha de foco: viola o princípio Operável (critério "sem bloqueio do teclado", nível A); o editor precisa oferecer saída por teclado, como Esc seguido de Tab.',
    'Falha de Perceptível: o contraste do indicador de foco é insuficiente, e por isso ela não encontra o botão "Salvar".',
    'Falha de Robusto que cabe ao fabricante do acionador corrigir, pois a IDE funciona corretamente com mouse e teclado comuns.',
    'Não é falha de acessibilidade, porque a WCAG exige apenas que exista algum meio de operar a função, e o mouse resolve.',
    'Falha de nível AAA, que pode ser deixada para depois sem prejudicar a conformidade AA.'
  ],
  correta: 0,
  comentarios: [
    'CERTA. O foco entra e não sai: é a armadilha de foco (2.1.2, nível A), barreira de operação. Independência do dispositivo exige que foco e ativação funcionem com qualquer entrada.',
    'Errada. O problema não é ver o foco, é não conseguir movê-lo; mesmo com foco visível ela continuaria presa.',
    'Errada. O acionador emula teclado corretamente; quem bloqueia é o componente da IDE. E "teclado comum" também ficaria preso.',
    'Errada. Toda funcionalidade deve ser operável por teclado (2.1.1, A); "o mouse resolve" é exatamente a dependência de dispositivo que a aula condena.',
    'Errada. Sem bloqueio do teclado é nível A — o mínimo; sem ele o conteúdo fica inacessível para alguns grupos.'
  ],
  comentario: 'Teclado é a entrada "universal": acionadores, voz e leitores de tela dependem dele. As barreiras clássicas são elemento sem foco, armadilha de foco, ordem de foco ilógica e foco invisível.' },

{ id: 'des-q07', semana: 1, topico: 'Abordagens projetuais', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>A equipe do TAPI passa a fazer oficinas de co-criação com terapeutas ocupacionais, cuidadores e pessoas atendidas. A cada rodada, a
pergunta-guia é: "quem estamos deixando de fora, e como?".</p><p>Essa postura corresponde a qual abordagem projetual?</p>`,
  alternativas: [
    'Desenho universal, cujo foco é o produto padrão que absorve a diferença sem adaptação.',
    'Design acessível, cujo foco é um sistema adaptativo que acomoda o que cada pessoa consegue fazer.',
    'Design inclusivo, cujo foco é o processo e que incorpora a diferença pela participação.',
    'Tecnologia assistiva, por envolver recursos que ficam entre a pessoa e o produto.',
    'Modelo médico, por envolver profissionais de saúde que avaliam a função de cada pessoa.'
  ],
  correta: 2,
  comentarios: [
    'Errada. A pergunta do desenho universal é "funciona para o maior número sem adaptação?", e o foco é o produto, não a participação.',
    'Errada. A pergunta do design acessível é "o que esta pessoa consegue fazer?", e o foco é a adaptação do sistema.',
    'CERTA. "Quem estamos excluindo, e como?" é a pergunta central do design inclusivo; foco no processo; a diferença entra pela participação.',
    'Errada. TA é um recurso (produto, serviço, prática), e não uma abordagem de processo de projeto.',
    'Errada. A presença de terapeutas não faz do processo um modelo médico; o modelo médico trata a deficiência como defeito do corpo.'
  ],
  comentario: 'DU = produto; inclusivo = processo; acessível = sistema adaptativo.' }
);

/* =====================================================================
   QUESTÕES — Aulas 2 e 3
   ===================================================================== */
window.DATA.design.questoes.push(
{ id: 'des-q08', semana: 2, topico: 'Duplo diamante e ideação', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Depois de semanas acompanhando terapeutas e famílias, a equipe do TAPI fechou o problema: "a pessoa não perde a capacidade de se
vestir; ela perde a sequência das peças". Agora o grupo roda um Crazy 8 para gerar formas de indicar qual é a próxima peça.</p>
<p>Em que fase do duplo diamante a equipe está, e com qual movimento?</p>`,
  alternativas: ['Descobrir — divergência.', 'Definir — convergência.', 'Desenvolver — convergência.', 'Desenvolver — divergência.', 'Entregar — divergência.'],
  correta: 3,
  comentarios: [
    'Errada. Descobrir é a abertura do primeiro diamante (entender o problema), e o problema já foi definido.',
    'Errada. Definir foi a etapa anterior: a frase que fecha o problema é o resultado dessa convergência.',
    'Errada no movimento: gerar oito ideias é abrir, não fechar. A convergência vem quando o grupo escolhe as ideias de protótipo.',
    'CERTA. Com o problema definido, entra o segundo diamante; gerar muitas soluções (Crazy 8) é a divergência de Desenvolver ("criar", "propositiva", no slide).',
    'Errada. Entregar é a convergência final: testar, refinar e escolher a solução.'
  ],
  comentario: 'Descobrir (diverge) → Definir (converge) → Desenvolver (diverge) → Entregar (converge).' },

{ id: 'des-q09', semana: 2, topico: 'Prototipação', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Considere as asserções sobre a primeira rodada de protótipos do dispositivo do TAPI.</p>
<p>I. Nas primeiras rodadas, simular o dispositivo com lanternas, uma caixinha de som e botões de campainha presos às peças é preferível a
fabricar a placa definitiva.</p>
<p style="text-align:center"><strong>PORQUE</strong></p>
<p>II. Protótipos iniciais devem ser toscos, rápidos e certeiros: são instrumentos de aprendizagem, e quanto menos tempo se gasta refinando,
mais ideias se consegue testar.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    'CERTA. I é verdadeira (usar materiais que acompanham a velocidade do pensamento e produtos existentes como ponto de partida) e II é exatamente o princípio que a justifica.',
    'Errada. As duas são verdadeiras, mas II não é um fato solto: é a razão pela qual o protótipo tosco é preferível na primeira rodada.',
    'Errada. II é verdadeira: "toscos, rápidos e certeiros" e "o protótipo é instrumento de aprendizagem, e não o produto final" estão nos princípios do slide.',
    'Errada. I é verdadeira: fabricar a placa final antes de aprender é refinar cedo demais; a Aula 2 recomenda não reinventar a roda.',
    'Errada. Ambas são verdadeiras.'
  ],
  comentario: 'Os 4 princípios: (1) a forma mais rápida de experimentar; (2) materiais na velocidade do pensamento; (3) fazer é a melhor maneira de pensar; (4) divirta-se.' },

{ id: 'des-q10', semana: 2, topico: 'Prototipação', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Segundo a visão do Silicon Valley Product Group (SVPG), protótipos servem para reduzir riscos antes de construir o produto. A
equipe do TAPI fez quatro protótipos:</p>
<ol>
<li>Código descartável no microcontrolador, só para medir se luz, som e leitura do botão respondem no tempo necessário.</li>
<li>Telas clicáveis da IDE testadas com cinco terapeutas, observando se elas montam uma rotina sem ajuda.</li>
<li>Uma maquete e um vídeo do kit apresentados a coordenadores de clínicas, registrando quantos aceitam entrar num piloto.</li>
<li>Planilha de custo por kit e consulta sobre exigências regulatórias para um dispositivo usado em terapia.</li>
</ol>
<p>Os riscos atacados por 1, 2, 3 e 4 são, respectivamente:</p>`,
  alternativas: [
    'usabilidade, valor, viabilidade de negócio, viabilidade técnica.',
    'viabilidade técnica, usabilidade, valor, viabilidade de negócio.',
    'viabilidade técnica, valor, usabilidade, viabilidade de negócio.',
    'viabilidade técnica, usabilidade, viabilidade de negócio, valor.',
    'viabilidade de negócio, usabilidade, valor, viabilidade técnica.'
  ],
  correta: 1,
  comentarios: [
    'Errada. O protótipo 1 não envolve usuário nenhum: testa se a tecnologia dá conta — viabilidade técnica. E custo/regulação (4) não é técnico.',
    'CERTA. 1 "conseguimos construir?" (técnica); 2 "conseguem usar?" (usabilidade); 3 "vão querer adotar?" (valor); 4 "funciona para o negócio: custo, regulação?" (viabilidade de negócio).',
    'Troca 2 e 3: observar se as terapeutas montam a rotina sem ajuda mede usabilidade; o interesse das clínicas em aderir mede valor. "Conseguir usar não é o mesmo que valer a pena usar."',
    'Troca 3 e 4: adesão das clínicas é valor; custo e exigência regulatória são viabilidade de negócio.',
    'Troca 1 e 4: medir latência no microcontrolador é técnico; custo e regulação são de negócio.'
  ],
  comentario: 'Quatro riscos do SVPG: valor, usabilidade, viabilidade técnica e viabilidade de negócio. Cada protótipo deve dizer qual risco ataca.' },

{ id: 'des-q11', semana: 2, topico: 'Prototipação', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>A Aula 2 termina com a frase "todo protótipo é um filtro: define as possibilidades de futuro e apaga outras". Avalie:</p>
<p>I. No design especulativo, o protótipo serve para provocar discussão sobre futuros possíveis — por exemplo, um guarda-roupa que trava a peça fora de ordem,
para debater autonomia × controle —, e não para validar um produto pronto para lançar.</p>
<p>II. Ao escolher prototipar um aplicativo de celular em vez de um objeto preso à roupa, a equipe passa a aprender sobre certas soluções e deixa de enxergar outras.</p>
<p>III. Como todo protótipo é um filtro, a equipe deve começar com um único protótipo de alta fidelidade, para não dispersar a atenção dos participantes.</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: ['I, apenas.', 'II, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
  correta: 2,
  comentarios: [
    'Incompleta: a II também é verdadeira — é a própria ideia do filtro.',
    'Incompleta: a I também é verdadeira — é a definição de design especulativo (artefato para provocar perguntas, não para lançar).',
    'CERTA. I descreve o design especulativo; II aplica a ideia do filtro. III tira a conclusão oposta à da aula.',
    'Errada: a III é falsa. Se cada protótipo filtra futuros, a resposta é fazer <em>vários</em> protótipos toscos cedo, e não um único caprichado.',
    'Errada: a III é falsa (alta fidelidade cedo custa caro e estreita a exploração).'
  ],
  comentario: 'O filtro é inevitável; o remédio é variar os protótipos e manter a fidelidade baixa enquanto a pergunta ainda é aberta.' },

{ id: 'des-q12', semana: 3, topico: 'Ergonomia e antropometria', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Na sala de terapia, a equipe precisa definir (a) a altura de uma porta de passagem e (b) a altura máxima de um botão de emergência
na parede, para uma população adulta, usando a estratégia de projeto para o extremo.</p><p>Quais percentis devem orientar (a) e (b)?</p>`,
  alternativas: [
    '(a) P50 da estatura; (b) P50 do alcance — atendem a média da população.',
    '(a) P5 da estatura; (b) P95 do alcance.',
    '(a) P95 da estatura; (b) P95 do alcance.',
    '(a) P5 da estatura; (b) P5 do alcance.',
    '(a) P95 da estatura; (b) P5 do alcance.'
  ],
  correta: 4,
  comentarios: [
    'Errada. "Projetar para a média não acomoda quase ninguém": metade das pessoas bateria a cabeça e metade não alcançaria o botão.',
    'Invertida nos dois itens: porta pelo P5 deixa 95% abaixo do vão; botão pelo P95 fica alto demais para a maioria.',
    'Errada em (b): se o botão está no alcance do P95, só quem tem braço longo o alcança.',
    'Errada em (a): porta pelo P5 da estatura barra quase todo mundo.',
    'CERTA. Folga se projeta pelo maior (P95 da estatura: se o mais alto passa, todos passam); alcance se projeta pelo menor (P5: se quem alcança menos chega, todos chegam).'
  ],
  comentario: 'E lembre: "dado sem população é dado inútil" — o P5 de alcance de adultos em pé é diferente do de pessoas em cadeira de rodas.' },

{ id: 'des-q13', semana: 3, topico: 'Biomecânica e Lei de Fitts', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Na tela de tablet da IDE do TAPI, o botão "Salvar rotina" fica a D = 120 mm do ponto onde o dedo da terapeuta costuma estar e tem
W = 15 mm de largura. Para esse dispositivo, a = 50 ms e b = 150 ms/bit.</p>
<p>Pela Lei de Fitts, MT = a + b·log₂(2D/W), o tempo previsto para acertar o botão é:</p>`,
  alternativas: ['500 ms', '≈ 525 ms', '600 ms', '650 ms', '2450 ms'],
  correta: 3,
  comentarios: [
    'Usou D/W = 8 (esqueceu o fator 2): log₂ 8 = 3 → 50 + 450 = 500 ms.',
    'Usou a formulação de Shannon, log₂(D/W + 1) = log₂ 9 ≈ 3,17 → ≈ 525 ms. É outra fórmula; o enunciado deu a de 2D/W.',
    'Esqueceu a constante a: 150·4 = 600 ms. MT = a + b·ID.',
    'CERTA. 2D/W = 240/15 = 16; ID = log₂ 16 = 4 bits; MT = 50 + 150·4 = 650 ms.',
    'Esqueceu o logaritmo: 50 + 150·16 = 2450 ms. O tempo cresce com o log da razão, não com a razão.'
  ],
  comentario: 'Roteiro: (1) mesma unidade em D e W; (2) calcule 2D/W; (3) log₂ (potências de 2 ajudam: 16 = 2⁴); (4) some a.' },

{ id: 'des-q14', semana: 3, topico: 'Biomecânica e Lei de Fitts', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>Sobre a Lei de Fitts na forma MT = a + b·log₂(2D/W), avalie:</p>
<p>I. Dobrar a distância D e, ao mesmo tempo, dobrar a largura W mantém o índice de dificuldade.</p>
<p>II. Dobrar apenas D aumenta o índice de dificuldade em exatamente 1 bit e, portanto, aumenta MT em exatamente b.</p>
<p>III. Aproximar o alvo do ponto onde o dedo ou o cursor já está reduz MT sem aumentar o alvo.</p>
<p>IV. Se D for medido em centímetros e W em milímetros, o resultado continua correto desde que se use log₂(D/W + 1).</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: ['I, II e III, apenas.', 'I e III, apenas.', 'II e IV, apenas.', 'I, II, III e IV.', 'III, apenas.'],
  correta: 0,
  comentarios: [
    'CERTA. I: só a razão D/W importa. II: log₂(2·2D/W) = 1 + log₂(2D/W). III: é a resposta à pergunta do slide ("que mudança encurta o tempo sem aumentar o alvo?"). IV é falsa.',
    'Incompleta: a II também é verdadeira — dobrar o argumento do log₂ soma exatamente 1.',
    'Errada: a IV é falsa e a I e a III são verdadeiras.',
    'Errada: a IV é o erro "a conta fecha, o número mente" do slide; nenhuma fórmula conserta unidades misturadas.',
    'Incompleta: I e II também são verdadeiras.'
  ],
  comentario: 'Propriedade do log: log₂(2x) = 1 + log₂ x. Por isso dobrar a distância não dobra o tempo — soma b.' },

{ id: 'des-q15', semana: 3, topico: 'Situação incapacitante e ability-based design', dificuldade: 'difícil', formato: 'assercao-razao',
  enunciado: `<p>Na devolutiva da Aula 3, o professor discutiu os dois usuários do metaprojeto TAPI: o dispositivo (luz, som e botão, para a pessoa na
rotina) e a IDE (para a terapeuta que programa).</p>
<p>I. No dispositivo, a barreira principal a ser tratada é de força e de alcance, e por isso o esforço de projeto deve se concentrar em reduzir o
índice de dificuldade de Fitts dos botões.</p>
<p style="text-align:center"><strong>PORQUE</strong></p>
<p>II. A condição das pessoas que usam o dispositivo é cognitiva, com motricidade preservada.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    'Errada. I é falsa, então não pode ser justificada.',
    'Errada. I é falsa.',
    'Errada. É o contrário: I é falsa e II é verdadeira.',
    'CERTA. II é verdadeira (condição cognitiva, motricidade preservada). Justamente por isso I é falsa: a barreira é sensorial e de sequência — perceber a pista e seguir a ordem —, e não de força nem de alcance.',
    'Errada. II é verdadeira: é a premissa do projeto apresentada no slide.'
  ],
  comentario: '"A condição decide a barreira." Otimizar Fitts no dispositivo é otimizar o que não é gargalo; o que importa é a pista ser percebida (luz + som) e a sequência ser inequívoca.' },

{ id: 'des-q16', semana: 3, topico: 'Ergonomia e antropometria', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>A Associação Internacional de Ergonomia (IEA) divide a ergonomia em três domínios: física, cognitiva e organizacional. Três problemas
foram observados num piloto do TAPI:</p>
<ol>
<li>Para montar rotinas longas, a terapeuta precisa lembrar códigos da DSL e se perde no meio da tarefa.</li>
<li>Numa clínica com troca de turno, o alerta dos 120 s chega ao cuidador, mas ninguém sabe quem deve atendê-lo.</li>
<li>O dispositivo fica preso a um cabide alto, obrigando a pessoa a manter os braços elevados enquanto procura a peça.</li>
</ol>
<p>Os domínios de 1, 2 e 3 são, respectivamente:</p>`,
  alternativas: [
    'cognitiva, física, organizacional.',
    'cognitiva, organizacional, física.',
    'organizacional, cognitiva, física.',
    'física, organizacional, cognitiva.',
    'cognitiva, organizacional, organizacional.'
  ],
  correta: 1,
  comentarios: [
    'Troca 2 e 3: quem atende o alerta é questão de processo e trabalho em equipe (organizacional); braços elevados é postura (física).',
    'CERTA. 1: memória e carga mental (cognitiva). 2: turnos, papéis e comunicação na organização (organizacional). 3: postura mantida (física).',
    'Troca 1 e 2: lembrar códigos é carga mental (cognitiva), e não estrutura da organização.',
    'Errada em 1 e 3: digitar a DSL não é um problema de força; postura com braços elevados não é cognitiva.',
    'Errada em 3: postura mantida é o exemplo típico de ergonomia física (biomecânica), visto no slide.'
  ],
  comentario: 'Física = corpo (medidas, forças, posturas); cognitiva = mente (percepção, memória, decisão, carga mental, IHC); organizacional = sistema sociotécnico (turnos, equipes, comunicação).' }
);

/* =====================================================================
   QUESTÕES — Aula 4
   ===================================================================== */
window.DATA.design.questoes.push(
{ id: 'des-q17', semana: 4, topico: 'Moderação', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Durante um teste moderado da IDE do TAPI, a terapeuta para no meio da tarefa de configurar o alerta e fica olhando a tela, em
silêncio, por alguns segundos.</p><p>Qual intervenção do moderador é uma pergunta <strong>neutra</strong>?</p>`,
  alternativas: [
    '"Esse botão de escalonar ficou claro, né?"',
    '"Você clicaria em \'Adicionar alerta\' agora?"',
    '"O que você está procurando?"',
    '"Não achou essa tela meio confusa?"',
    '"Por que você não usou o menu lateral?"'
  ],
  correta: 2,
  comentarios: [
    'Induz: o "né?" pede concordância e o enunciado já afirma que ficou claro — é o exemplo de pergunta indutora do slide.',
    'Induz e dá pista: cita o rótulo da interface e sugere o caminho. Vira demonstração, não teste.',
    'CERTA. Curta, aberta e sem juízo — é o exemplo de pergunta "durante" do slide. Também seria aceitável simplesmente esperar: o silêncio é ferramenta.',
    'Induz: embute a avaliação ("confusa") e convida a pessoa a concordar.',
    'Induz: presume que ela deveria ter usado o menu lateral, revelando o caminho esperado e soando como correção.'
  ],
  comentario: 'Neutra: "O que você espera que aconteça agora?", "O que você está procurando?". Indutora: tem "né?", adjetivo embutido, rótulo da tela ou pressupõe o caminho certo.' },

{ id: 'des-q18', semana: 4, topico: 'Moderação', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Trecho de uma sessão de teste:</p>
<p><em>Participante:</em> "Eu aperto aqui para salvar?"<br><em>Moderador:</em> "O que você acha que acontece se apertar aí?"</p>
<p>O moderador usou qual técnica de condução?</p>`,
  alternativas: [
    'Eco.',
    'Columbo.',
    'Ajuda com critério combinado antes.',
    'Pergunta indutora.',
    'Bumerangue.'
  ],
  correta: 4,
  comentarios: [
    'Errada. Eco é repetir a última palavra em tom de pergunta (ex.: "Salvar?").',
    'Errada. Columbo é fingir não saber e deixar a pessoa completar a frase (ex.: "Então esse botão… ele serve para…?").',
    'Errada. O moderador não deu ajuda nenhuma; ajuda seria indicar o caminho, e então ela viraria dado.',
    'Errada. A resposta não sugere sim nem não; ela devolve a decisão à pessoa sem pista.',
    'CERTA. Bumerangue é devolver a pergunta ao participante — e assim se descobre o modelo mental dele sem interferir.'
  ],
  comentario: 'Eco (repete), bumerangue (devolve), Columbo (finge não saber). Nenhuma das três explica a interface ou elogia o acerto.' },

{ id: 'des-q19', semana: 4, topico: 'Teste no processo e tipos de teste', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>A equipe fez um teste de usabilidade <strong>moderado e formativo</strong> da IDE do TAPI com cinco terapeutas ocupacionais. O relatório
traz quatro conclusões:</p>
<p>I. "A IDE atingiu 80% de taxa de sucesso e SUS 82; está aprovada para lançamento."</p>
<p>II. "Três das cinco terapeutas procuraram a configuração do alerta no menu do paciente; o rótulo 'Escalonamento' não foi associado a 'o que fazer quando a pessoa demora'."</p>
<p>III. "As terapeutas disseram que gostaram muito da IDE, o que comprova que conseguem usá-la."</p>
<p>IV. "O teste não permite afirmar que a rotina programada funciona como terapia."</p>
<p>São conclusões sustentadas por esse teste:</p>`,
  alternativas: ['I e II, apenas.', 'II e IV, apenas.', 'I, II e IV, apenas.', 'II, III e IV, apenas.', 'IV, apenas.'],
  correta: 1,
  comentarios: [
    'Errada: I não se sustenta. Com 3 a 5 participantes, taxa de sucesso e SUS não têm precisão (80% é 4 de 5), e um teste formativo não "aprova" nada — encontra problemas.',
    'CERTA. II é o produto típico de um teste qualitativo com poucas pessoas: o problema, onde aparece e por quê. IV reconhece o limite do teste ("conseguir usar não é o mesmo que valer a pena usar"; terapia está fora do alcance).',
    'Errada: inclui I, que extrapola o tamanho da amostra e o tipo de teste.',
    'Errada: III confunde opinião com comportamento. "Ela disse que gostou" não prova que consegue usar.',
    'Incompleta: II também é sustentada — é justamente o que o teste moderado com poucas sessões produz.'
  ],
  comentario: '3–5 participantes sustentam: os problemas, onde aparecem e por quê. Não sustentam: taxa de sucesso e SUS. E o teste mede comportamento, não opinião.' },

{ id: 'des-q20', semana: 4, topico: 'Roteiro do teste', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Esquema de uma tarefa do roteiro de teste da IDE:</p>
<ul>
<li><strong>Dúvida:</strong> a terapeuta sabe o que fazer quando a pessoa demora?</li>
<li><strong>Pergunta:</strong> ela consegue definir a reação à falta de resposta?</li>
<li><strong>Tarefa:</strong> configurar o que acontece quando ninguém confirma.</li>
<li><strong>Evidência:</strong> caminho, hesitações e pedidos de ajuda.</li>
<li><strong>Critério:</strong> ______</li>
</ul>
<p>Qual opção preenche adequadamente o <strong>critério</strong>?</p>`,
  alternativas: [
    'Alerta intensificado e cuidador avisado configurados, sem ajuda do moderador.',
    'A terapeuta afirmar, ao final, que achou a configuração fácil.',
    'Registrar o caminho percorrido e os pontos de hesitação da terapeuta.',
    'A terapeuta concluir a tarefa em menos tempo que a média dos desenvolvedores da equipe.',
    'O moderador explicar a tela de alertas e a terapeuta repetir o procedimento corretamente.'
  ],
  correta: 0,
  comentarios: [
    'CERTA. Critério é a linha que define quando a tarefa conta como cumprida: o estado final certo (alerta escalonado e cuidador avisado) atingido sem ajuda — é o critério do slide.',
    'Errada. É opinião (o que a pessoa diz), não comportamento; e "fácil" não define estado final nenhum.',
    'Errada. Isso é a evidência — o que se observa e registra —, que já está no elo anterior.',
    'Errada. A referência (desenvolvedores) não é representativa, e com poucas sessões o teste é qualitativo; tempo comparado com referência seria um teste somativo.',
    'Errada. Com explicação do moderador, o teste vira demonstração: mede a explicação, não a interface.'
  ],
  comentario: 'Dúvida → pergunta → tarefa → evidência → critério → pergunta posterior. "Tarefa sem pergunta de investigação é demonstração, e não teste."' },

{ id: 'des-q21', semana: 4, topico: 'Acessibilidade em testes', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma das cinco terapeutas recrutadas para testar a IDE do TAPI é cega e usa o leitor de tela NVDA no próprio computador, com
velocidade de fala e atalhos configurados por ela. A equipe está planejando a sessão.</p>
<p>Qual prática é a mais adequada?</p>`,
  alternativas: [
    'Instalar no laboratório um leitor de tela com as configurações de fábrica e usá-lo com todas as participantes, para padronizar as condições.',
    'Comparar o tempo de tarefa dela com o das outras quatro e registrar a diferença como problema de desempenho da participante.',
    'Permitir que ela participe com o próprio computador e leitor de tela (por exemplo, remotamente), prever tempo extra e enviar antes um termo de consentimento em formato acessível.',
    'Substituí-la por um integrante da equipe com os olhos vendados, para não constrangê-la e manter a amostra homogênea.',
    'Exigir que ela pense em voz alta sem pausas durante toda a tarefa, como as demais, já que o protocolo precisa ser idêntico.'
  ],
  correta: 2,
  comentarios: [
    'Errada. Parece rigor, mas tira a pessoa da tecnologia assistiva que ela domina; os erros passam a ser do setup, não da IDE.',
    'Errada. "Testa-se o sistema, e não a pessoa"; e diferença de tempo de quem usa TA não é defeito da participante.',
    'CERTA. Tecnologia assistiva e configurações da própria participante, tempo extra e consentimento acessível são as práticas básicas de um teste acessível.',
    'Errada. Simulação com pessoa vendada mede a falta de prática de quem nunca usou leitor de tela, e exclui justamente a usuária representativa.',
    'Errada. Pensar em voz alta compete com a fala do leitor de tela; o protocolo deve se adaptar (comentários nas pausas ou retrospectivos).'
  ],
  comentario: 'Teste acessível: recrutar pessoas com deficiência reais, TA da própria pessoa, tempo extra e pausas, consentimento em formato acessível, local acessível.' }
);
