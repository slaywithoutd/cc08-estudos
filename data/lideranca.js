window.DATA = window.DATA || {};
window.DATA.lideranca = {
  id: 'lideranca',
  nome: 'Liderança — Poder, Hierarquia e Times',
  curto: 'Liderança',
  professor: 'Prof. Marcelo Gonçalves',
  peso: 1,
  cor: '#9ee6ff',
  semanas: [
    { n: 1, titulo: 'Aula 1 — Poder, hierarquia e o caso Challenger' },
    { n: 2, titulo: 'Aula 2 — Team building e as 5 disfunções' }
  ],
  resumos: [],
  decks: [],
  questoes: []
};

/* =====================================================================
   SEMANA 1 — Poder, hierarquia e o caso Challenger (aula de 30/10)
   ===================================================================== */
window.DATA.lideranca.resumos.push(
{ id: 'lid-r-s01-challenger', semana: 1, topico: 'Caso Challenger', titulo: 'Challenger: um bug de engenharia ou uma falha de poder?',
  fonte: 'slides',
  html: `
<p>A aula abre com um desafio: <b>seu sistema entra em produção amanhã; na noite anterior você encontra uma falha crítica;
seu gestor diz "sobe assim mesmo".</b> Quem tem o poder de parar um lançamento? E quem deveria ter? A tese do professor:
<b>sistemas não falham apenas por bugs, mas por patologias nas relações de poder das equipes.</b> A cadeia é
<i>estrutura de poder → ruptura na comunicação → catástrofe do sistema</i>.</p>

<h3>28 de janeiro de 1986</h3>
<p>O ônibus espacial Challenger explodiu <b>73 segundos</b> após o lançamento, matando os <b>sete</b> tripulantes. A
investigação mostrou que engenheiros <b>já sabiam do risco</b> e foram silenciados pela hierarquia nas horas anteriores ao voo.</p>

<h3>A falha técnica: os O-rings</h3>
<p>Os anéis de vedação (O-rings) das juntas dos foguetes auxiliares (SRB) eram de borracha sintética. Perto de <b>0 °C</b>, o
material perde elasticidade e não sela a junta na ignição (primeiros <b>0,6 s</b>). Resultado: vazamento de gás quente,
deterioração estrutural e explosão do tanque externo.</p>

<h3>A noite anterior (Morton Thiokol × NASA)</h3>
<div class="tabela-rolavel"><table>
<tr><th>Hora</th><th>O que aconteceu</th></tr>
<tr><td><b>18h00</b></td><td>Os engenheiros Allan McDonald e Roger Boisjoly alertam: a temperatura prevista (0 °C) inviabiliza o lançamento com segurança.</td></tr>
<tr><td><b>21h00</b></td><td>A NASA reage com pressão. Lawrence Mulloy ironiza ("querem que eu lance em abril?"), <b>invertendo o ônus da prova</b>.</td></tr>
<tr><td><b>23h00</b></td><td>Executivos da Thiokol se reúnem <b>sem os engenheiros</b> e assinam a autorização. McDonald <b>recusa-se a assinar</b>.</td></tr>
<tr><td><b>07h38</b></td><td>Challenger decola.</td></tr>
<tr><td><b>+73 s</b></td><td>A falha prevista ocorre exatamente como os engenheiros alertaram.</td></tr>
</table></div>

<h3>As quatro pressões institucionais</h3>
<ul>
<li><b>Cronograma</b>: meta de 48 missões/ano para justificar orçamentos; atrasos ameaçavam o financiamento.</li>
<li><b>Visibilidade pública</b>: a professora Christa McAuliffe estava a bordo; lançamento ao vivo, com a mídia nacional.</li>
<li><b>Discurso presidencial</b>: Reagan planejava citar a missão no discurso do Estado da União naquela noite.</li>
<li><b>Contratos futuros</b>: a Thiokol dependia da NASA como cliente principal.</li>
</ul>

<h3>O ponto crítico: a inversão do critério de segurança</h3>
<div class="cols">
<div class="box-def" data-titulo="Protocolo original">"Prove que é <b>seguro</b> lançar." O ônus da prova recai sobre
<b>quem quer lançar</b>. Na dúvida, não se lança.</div>
<div class="box-pegadinha" data-titulo="Protocolo da noite do Challenger">"Prove que <b>não</b> é seguro lançar." Os
engenheiros passam a ter que provar o risco de forma irrefutável, diante de gestores hostis e sem tempo.</div>
</div>
<p>O slide insiste: essa inversão <b>não foi um erro técnico</b>, foi uma <b>decisão política, gerencial e de poder</b>.</p>
<div class="box-pegadinha">Na prova, a "causa" do Challenger que a aula quer ouvir não é "a borracha" (isso é o mecanismo
físico), e sim a <b>estrutura de poder</b> que silenciou quem sabia. Alternativa que reduz o caso a "falta de dados técnicos"
está errada: os engenheiros tinham o alerta; o que faltou foi voz.</div>

<h3>Feynman e a água gelada</h3>
<p>Na comissão investigadora, Richard Feynman mergulhou um pedaço do O-ring em água gelada e mostrou, ao vivo, que ele perdia
a elasticidade. A conclusão dele, em paráfrase: para a tecnologia funcionar, a <b>realidade</b> precisa vir antes das
<b>relações públicas</b>, porque a natureza não pode ser enganada.</p>

<h3>Transposição para TI</h3>
<div class="tabela-rolavel"><table>
<tr><th>Challenger</th><th>Time de software</th></tr>
<tr><td>Engenheiros alertam sobre o O-ring</td><td>Dev alerta sobre dívida técnica crítica antes do deploy</td></tr>
<tr><td>Pressão por cronograma presidencial</td><td>Pressão pela entrega da sprint e pelos investidores</td></tr>
<tr><td>"Prove que não é seguro"</td><td>"A gente corrige em produção na próxima sprint"</td></tr>
</table></div>
<div class="box-projeto">No TAPI, imagine que o teste de bancada mostra que, quando dois botões são apertados quase juntos, o
módulo de controle às vezes não dispara a escalada dos 120 s (o cuidador não é avisado). Na véspera da demo para a FMUSP,
alguém diz: "Mostra um caso real em que isso deu problema; senão a gente apresenta assim." É a mesma inversão: o ônus foi
transferido de <b>quem quer liberar</b> para <b>quem aponta o risco</b>.</div>
`},

{ id: 'lid-r-s01-lentes', semana: 1, topico: 'Lentes sociológicas do poder', titulo: 'Foucault, Bourdieu, o mito da gestão horizontal e a vigilância entre pares',
  fonte: 'slides',
  html: `
<h3>Foucault: a microfísica do poder</h3>
<p>Para Michel Foucault, o poder <b>não pertence a alguém</b> nem fica só no topo: ele <b>circula</b> como uma rede capilar
de relações cotidianas. No Challenger, o poder não foi só de Lawrence Mulloy; foi de toda uma atmosfera de medo, jargões de
intimidação e discursos que tornaram o alerta dos engenheiros ilegítimo.</p>
<p>Ao excluir os engenheiros da reunião final, a gestão usou o <b>espaço e a exclusão</b> como dispositivo disciplinar para
produzir um <b>"regime de verdade"</b> conveniente: o lançamento era seguro porque a papelada dizia que era.</p>

<h3>Bourdieu: capital simbólico, violência simbólica, campo e habitus</h3>
<div class="tabela-rolavel"><table>
<tr><th>Conceito</th><th>Ideia</th><th>No Challenger</th></tr>
<tr><td><b>Capital simbólico</b></td><td>Prestígio e reconhecimento que dão autoridade à palavra de alguém</td><td>A NASA usou seu prestígio para tornar o saber técnico dos engenheiros "menos legítimo" que a palavra dos executivos</td></tr>
<tr><td><b>Violência simbólica</b></td><td>Dominação que os dominados aceitam como natural (internalizam)</td><td>Alguns engenheiros da Thiokol acabaram concordando para não "causar problemas"</td></tr>
<tr><td><b>Campo</b> e <b>habitus</b></td><td>Campo: espaço social com regras tácitas; habitus: disposições incorporadas de um grupo</td><td>O campo da NASA fazia o alinhamento com a gestão parecer "natural"; o habitus dos engenheiros (dizer a verdade técnica) colidiu com ele</td></tr>
</table></div>
<div class="box-pegadinha">A marca da <b>violência simbólica</b> é a <b>aceitação pelo dominado</b>: ninguém precisa ameaçar,
a pessoa já pensa com a lógica de quem domina. Se a questão descreve um dev que defende, por conta própria, horas extras não
pagas como "parte da cultura", é violência simbólica — não coerção.</div>
<p><b>Complementares, não concorrentes</b> (Cappelle, Melo &amp; Brito, 2005): Bourdieu explica a <b>estabilidade</b> das
instituições (campos, habitus, dominação simbólica); Foucault, os <b>conflitos, negociações e resistências cotidianas</b>
(micropoder, disciplina, táticas locais).</p>

<h3>O mito da gestão horizontal em tecnologia</h3>
<p>O discurso: squads autônomos, organograma "flat", todos com voz igual. A realidade (Ferreira, 2024): estruturas puramente
horizontais praticamente não existem; o que existe é <b>horizontalidade restrita ao nível operacional</b>. Quando aparecem
pressões de investidores ou orçamento, a hierarquia vertical é reimplantada de cima.</p>
<div class="box-def"><b>Autonomia tática ≠ autonomia estratégica.</b> "O código é seu; a decisão de lançar não é."</div>

<h3>Dialética negativa no ágil: três contradições (Adorno, via Ferreira)</h3>
<p>A dialética negativa de Theodor Adorno propõe "quebrar o invólucro" dos discursos dominantes para revelar contradições
internas. Aplicada ao ágil/Scrum:</p>
<ol class="passos">
<li><b>Horizontalidade híbrida</b>: decisões de código são delegadas ao time; decisões de negócio e orçamento ficam
centralizadas nos fundadores. A autonomia é real, mas seletiva.</li>
<li><b>Sobrecarga de papéis</b>: a mesma pessoa acumula dev, Scrum Master e Product Owner; a "autonomia" disfarça a
terceirização de responsabilidades sem remuneração equivalente.</li>
<li><b>Fragilização dos vínculos</b>: a estética descontraída convive com pejotização e informalidade.</li>
</ol>

<h3>Pop management</h3>
<p>Importação acrítica da estética gerencial do Vale do Silício (hoodie, puff, cerveja na sexta) que cria a ilusão de ambiente
sem hierarquia. Expressões como "vestir a camisa" e "somos uma família" funcionam como dispositivos simbólicos para obter
cooperação afetiva e <b>ocultar conflitos reais</b> entre colaboradores e acionistas.</p>

<h3>Hierarquias ocultas: a vigilância entre pares</h3>
<p>No Scrum, o "chefe fiscalizador" some, mas o controle <b>não some: é transferido para o grupo</b>. Métricas públicas de
sprint e dailies tornam o rendimento de cada um visível a todos; a equipe passa a identificar, pressionar e cobrar quem rende
menos. É mais eficiente e <b>psicologicamente mais pesado</b> que a supervisão direta.</p>
<div class="box-def" data-titulo="Vigilância panóptica descentralizada">Forma contemporânea de vigilância em que o monitoramento
não depende de um observador central: a visibilidade se distribui entre sistemas digitais, gestores, colegas, métricas e a
<b>própria pessoa</b>, que ajusta sua conduta porque sabe que pode ser registrada e avaliada. Cada um vigia todos, e todos
vigiam cada um.</div>
<div class="box-projeto">No squad do TAPI, um quadro com "tarefas fechadas por pessoa" projetado na daily e um ranking de
commits no README podem virar exatamente esse panóptico: ninguém manda, mas todos se vigiam. Isso não significa abolir
métricas; significa perguntar para que elas servem e quem as usa contra quem.</div>
`},

{ id: 'lid-r-s01-bases-poder', semana: 1, topico: 'Fontes de poder', titulo: 'As bases de poder, as regras e o assédio moral em TI',
  fonte: 'misto',
  html: `
<h3>As bases de poder de French &amp; Raven</h3>
<p>O slide 19 apresenta Soto (2002) e French &amp; Raven: o poder nas organizações <b>não emana só do cargo formal</b>, e
entender qual fonte está em jogo é fundamental para agir com integridade num time técnico.</p>
<div class="box-fonte">Os slides 19 e 27 da aula 1 eram imagem e não puderam ser lidos. A lista completa abaixo vem do
autoestudo (French &amp; Raven, 1959, e o acréscimo de Raven, 1965); dos slides, só o "poder de competência" tem explicação
própria.</div>
<div class="tabela-rolavel"><table>
<tr><th>Base</th><th>De onde vem</th><th>Exemplo num squad</th></tr>
<tr><td><b>Legítimo</b></td><td>Do cargo: a crença de que quem ocupa a posição tem o direito de decidir</td><td>A CTO define o prazo da release porque é a CTO</td></tr>
<tr><td><b>Recompensa</b></td><td>Da capacidade de dar algo desejado (bônus, promoção, projeto bom)</td><td>O PO promete indicar para promoção quem fechar a sprint</td></tr>
<tr><td><b>Coercitivo</b></td><td>Da capacidade de punir (demissão, remoção do projeto, avaliação ruim)</td><td>"Se não subir hoje, você sai do projeto"</td></tr>
<tr><td><b>Referência</b> (referente)</td><td>Da admiração e identificação com a pessoa</td><td>A dev que todos admiram propõe uma convenção de commits e todos seguem</td></tr>
<tr><td><b>Especialista</b> (competência)</td><td>Do conhecimento técnico reconhecido pelos outros</td><td>O sênior diz "essa arquitetura trava em produção" e o time o ouve antes do gerente</td></tr>
<tr><td><b>Informação</b> (Raven, 1965)</td><td>Do conteúdo de uma informação ou argumento que convence por si</td><td>Um log de teste mostrando a falha convence, independentemente de quem o mostra</td></tr>
</table></div>
<div class="box-pegadinha">Especialista × informação: no poder <b>especialista</b>, o time aceita porque confia em <b>quem</b>
fala; no poder de <b>informação</b>, aceita porque o <b>conteúdo</b> convence (qualquer um que mostrasse aquele log teria o
mesmo efeito). E <b>legítimo</b> não é "justo": é o poder que vem do cargo.</div>
<div class="box-pegadinha">Recompensa e coerção são duas faces do mesmo controle de resultados: "se fizer, ganha" é
recompensa; "se não fizer, perde" é coerção. No caso PaySafe, "se cancelarmos, a empresa fecha" combina poder legítimo
(CFO/PO) com pressão coercitiva sobre o time.</div>

<h3>O poder de competência (slide 20)</h3>
<p>É o poder que emerge do <b>domínio técnico especializado</b>, reconhecido pelos pares como legítimo
<b>independentemente do cargo</b>. Em times de tecnologia, costuma ser a fonte mais influente. Mas há uma condição: <b>ele só
funciona quando existe segurança psicológica</b> para ser exercido sem medo de retaliação. No Challenger, os engenheiros tinham
competência de sobra; faltou o ambiente para que ela valesse.</p>

<h3>Regras no trabalho: proteção ou controle?</h3>
<div class="cols">
<div class="box-pegadinha" data-titulo="Anomia: ausência de regras">"Tudo parece permitido": sem regras claras, o poder dos
chefes <b>se expande sem limites</b>. Favorece assédio moral, decisões arbitrárias e erosão da confiança.</div>
<div class="box-pegadinha" data-titulo="Hiperburocracia: excesso de regras">Regulação rígida sufoca a criatividade e a
autonomia e gera cultura do medo: as pessoas preferem o silêncio a arriscar denunciar.</div>
</div>
<div class="box-def" data-titulo="O equilíbrio funcional">Regras claras de conduta + canais seguros de denúncia + estímulo ao
diálogo aberto = ambiente onde o risco técnico pode ser dito sem medo.</div>
<div class="box-dica">Contraintuitivo e cobrado: a <b>falta</b> de regras não liberta o time; ela concentra poder em quem já
manda. Os dois extremos produzem o mesmo resultado (silêncio), por caminhos diferentes.</div>

<h3>Assédio moral em times de TI (Martiningo Filho &amp; Siqueira, 2008)</h3>
<p>A cultura do medo (discordância técnica gera retaliação, transferência ou demissão) destrói a inovação antes de qualquer
código. O assédio em TI costuma ser <b>sutil</b>:</p>
<ul>
<li><b>Silêncio estratégico</b>: quem conhece o risco prefere não falar para não ser rotulado de "problemático".</li>
<li><b>Desengajamento gradual</b>: decisões técnicas repetidamente ignoradas levam a burnout silencioso e turnover.</li>
<li><b>Normalização da sobrecarga</b>: horas extras não pagas, acúmulo de funções e prazos irreais aceitos como "cultura" —
violência simbólica naturalizada.</li>
</ul>
`},

{ id: 'lid-r-s01-hierarquia-saudavel', semana: 1, topico: 'Hierarquia saudável', titulo: 'Hierarquia saudável: os 4 pilares de Greer, as 4 chaves e o tech lead ético',
  fonte: 'misto',
  html: `
<p>Depois do diagnóstico, a pergunta construtiva: <b>é possível ter uma hierarquia saudável e eficiente?</b> A frase-guia,
atribuída no slide a Lindred Greer (UC Berkeley): hierarquias não são o problema; <b>hierarquias disfuncionais</b> são.</p>

<h3>Base (slides): os quatro pilares de Greer</h3>
<div class="tabela-rolavel"><table>
<tr><th>Pilar</th><th>Princípio</th><th>Na prática em TI</th></tr>
<tr><td><b>1. Liderança baseada em especialização</b></td><td>Autoridade a quem demonstra competência real e capacidade de gestão interpessoal — não por tempo de casa, autopromoção ou dominância</td><td>O tech lead respeitado sabe revisar código, entende trade-offs e media conflitos sem coerção. O perigo inverso: gestor sem saber técnico decide arquitetura e prazo sem consultar quem executa → dívida técnica silenciosa, resistência passiva, padrão Challenger</td></tr>
<tr><td><b>2. Áreas de domínio e autonomia real</b></td><td>Cada dev decide de verdade sobre sua área (banco, segurança, front) sem validação hierárquica para cada micro-escolha</td><td>Coordenação vertical clara (um líder para o todo) + papéis horizontais bem definidos. Domínios claros transformam disputa por território em colaboração</td></tr>
<tr><td><b>3. Pirâmide, não escada</b></td><td>Base larga: pares se apoiam, há mentoria, e promoção não exige eliminar um colega</td><td>Escada estreita cria competição por cada degrau: feudos, sabotagem silenciosa, clima tóxico</td></tr>
<tr><td><b>4. Reduzir a distância de poder</b></td><td><b>Um passo atrás</b> (escuta ativa, humildade epistêmica) e <b>um passo à frente</b> (assumir a decisão difícil sem terceirizar o risco)</td><td>Ninguém tem medo de dizer "isso não está pronto para produção" — o ambiente que torna o padrão Challenger impossível</td></tr>
</table></div>
<div class="box-pegadinha">Pilar 4 tem <b>duas</b> metades. Reduzir distância de poder <b>não</b> é o líder sumir ou decidir
tudo por consenso: ele recua para ouvir <b>e</b> avança para assumir o peso da escolha. Alternativa que diga "o líder deve
delegar ao time a responsabilidade pela decisão de risco" contraria a segunda metade.</div>
<div class="box-pegadinha">Pilar 3 é sobre a <b>forma</b> da estrutura (quantas pessoas por nível), não sobre ter menos
níveis. "Pirâmide" não significa "hierarquia mais alta"; significa base larga, onde o colega é aliado e não concorrente pelo
próximo degrau.</div>
<div class="box-fonte">"Distância de poder" é um termo que ficou conhecido pelos estudos de cultura de Geert Hofstede (quanto
os membros menos poderosos aceitam que o poder seja distribuído de forma desigual). O slide usa a expressão no sentido de Greer,
aplicada à relação líder–time.</div>

<h3>Complemento (autoestudo): as "quatro chaves" de uma hierarquia saudável</h3>
<div class="box-fonte">O material de autoestudo fala em <b>quatro chaves</b>: <b>clareza, justiça, voz e bem-estar</b>. Elas
<b>não aparecem nos slides</b>, que usam os quatro pilares acima; aqui elas entram como complemento, e a fonte é o material de
autoestudo. As descrições abaixo são uma leitura didática de cada palavra, não citação.</div>
<div class="tabela-rolavel"><table>
<tr><th>Chave</th><th>Leitura didática</th><th>Conversa com</th></tr>
<tr><td><b>Clareza</b></td><td>Todos sabem quem decide o quê, com que critério e quem é dono de cada área</td><td>Pilar 2 (domínios) e o antídoto contra anomia</td></tr>
<tr><td><b>Justiça</b></td><td>Posições e recompensas atribuídas por critérios conhecidos e aplicados igualmente</td><td>Pilar 1 (especialização, não tempo de casa) e pilar 3 (sem disputa predatória)</td></tr>
<tr><td><b>Voz</b></td><td>Qualquer pessoa pode apontar risco ou discordar sem retaliação</td><td>Pilar 4 (passo atrás), canais seguros de denúncia</td></tr>
<tr><td><b>Bem-estar</b></td><td>A estrutura não se sustenta à custa de sobrecarga, medo ou assédio</td><td>Prevenção do assédio moral e da normalização da sobrecarga</td></tr>
</table></div>
<div class="box-dica">Na prova, se a questão citar "os quatro pilares do slide", pense em <b>especialização · domínios ·
pirâmide · distância de poder</b>. Se citar "clareza, justiça, voz, bem-estar", é o material de autoestudo. Não misture as listas.</div>

<h3>Liderança participativa na prática</h3>
<p>Não é consenso absoluto nem ausência de hierarquia: é <b>inclusão genuína do time nas decisões que afetam seu trabalho</b>.
Segundo Ayesuwa &amp; Okwuokei (2023), traz mais engajamento, menos turnover e decisões melhores. Três práticas:</p>
<ol class="passos">
<li><b>Feedbacks estruturados e frequentes</b>: 1:1s onde se sinaliza risco técnico e interpessoal sem julgamento.</li>
<li><b>Canais seguros de denúncia</b>: ouvidorias independentes, políticas antirretaliação.</li>
<li><b>Decisões bottom-up sobre o técnico</b>: gestores definem o <b>"o quê"</b> e o <b>"por quê"</b>; o time define o <b>"como"</b>.</li>
</ol>

<h3>Como a resistência aparece no cotidiano do dev</h3>
<div class="tabela-rolavel"><table>
<tr><th>Forma</th><th>Como aparece</th></tr>
<tr><td>1. Redes informais</td><td>Chats laterais, pair programming não oficial: o saber prático circula fora dos canais formais</td></tr>
<tr><td>2. Adaptação seletiva</td><td>Cumpre a norma no papel e adapta o processo real ("fazemos a daily, mas decidimos no Slack")</td></tr>
<tr><td>3. Resistência silenciosa</td><td>Desengajamento, pedido de transferência, turnover quando a voz é ignorada</td></tr>
<tr><td>4. Contestação ativa</td><td>Questionar prazos irreais, <b>documentar riscos formalmente</b>, usar canais de escalada</td></tr>
</table></div>

<h3>Caso PaySafe e o checklist do tech lead ético</h3>
<p>A fintech PaySafe está a 24 h do go-live de um gateway de pagamentos (contrato que garante a sobrevivência e a próxima
rodada). Nos testes de estresse, a dev sênior de segurança acha um <b>buffer overflow</b> na biblioteca de criptografia sob
alto tráfego; corrigir e retestar exige <b>três semanas</b>. O CFO e o PO exigem o deploy: "subam e corrigimos em produção".
É o Challenger em versão fintech: pressão de cronograma e de dinheiro + "prove que não é seguro".</p>
<div class="box-def" data-titulo="Checklist do tech lead ético">
<ol>
<li>Identificar as fontes de poder em jogo.</li>
<li>Documentar os riscos técnicos formalmente.</li>
<li>Usar canais formais de escalada.</li>
<li>Nunca excluir a equipe técnica da decisão.</li>
<li>Recusar assinar o que não é seguro.</li>
<li>Negociar prazos com dados técnicos.</li>
</ol></div>
<p>Allan McDonald recusou-se a assinar, perdeu promoções e sofreu represálias — e a história o reconheceu como quem tentou
evitar a tragédia. O tech lead ético não é quem nunca causa conflito; é quem, com o sistema em risco, tem coragem de dizer não.</p>
<div class="box-projeto">No TAPI, aplicar o checklist à falha da escalada dos 120 s seria: registrar a falha numa issue com o
passo a passo para reproduzir e o impacto (cuidador não é avisado); levar ao professor-orientador e à equipe da FMUSP, em vez de
decidir só entre alunos; propor alternativas com dados (demo com a escalada desligada e avisada, ou adiar a parte do alerta); e
não apresentar o recurso como pronto.</div>
<div class="box-fonte">A referência Tajra &amp; Santos (2021), <i>Planejamento e liderança</i> (Senac), aparece nas
referências da aula e no autoestudo (seção 9.4). Não temos o conteúdo exato dessa seção; fica como leitura indicada.</div>
`}
);

/* =====================================================================
   SEMANA 2 — Team building e as 5 disfunções (aula de 25/11)
   ===================================================================== */
window.DATA.lideranca.resumos.push(
{ id: 'lid-r-s02-team-building', semana: 2, topico: 'Team building', titulo: 'Team building: de grupo a time',
  fonte: 'slides',
  html: `
<h3>Objetivos da aula</h3>
<ul>
<li>Compreender que construir <b>relações eficazes</b> entre os membros do time melhora a capacidade de responder mais rápido a
<b>mudanças e conflitos</b>.</li>
<li>Perceber que um grupo precisa estabelecer <b>objetivos compartilhados</b>.</li>
</ul>

<h3>O aquecimento: bola no copo</h3>
<p>Cada grupo tinha que definir, antes de jogar: um <b>objetivo comum</b> ("sonho"), os <b>valores do time</b>, o <b>nível de
disciplina</b>, uma <b>pessoa guardiã dos valores</b> e a <b>estratégia</b>. Cada integrante tinha duas chances de acertar a
bola na caneca a 1 m; cada acerto valia 2 pontos; vencia quem fizesse mais acertos em 10 minutos ou quem terminasse antes com
todos os integrantes tendo pelo menos um acerto.</p>
<p>A leitura do professor: o grupo construiu relações eficazes durante o jogo, respondeu rápido a mudanças e conflitos e
percebeu a necessidade de objetivos compartilhados. E isso contribui para a construção de times <b>na obtenção da confiança,
que é a base de um time</b>.</p>
<div class="box-dica">Repare no detalhe da regra: vencer terminando antes exige que <b>todos</b> acertem pelo menos uma vez.
O jogo premia o time que garante a participação de cada um, não só o que tem o melhor arremessador. É o "foco no resultado
coletivo" em miniatura.</div>

<h3>Por que "scrum"?</h3>
<p>A aula retoma a origem do nome no rúgbi. O scrum serve para <b>retomar a bola em disputa</b> (os blocos se agrupam e
empurram juntos), <b>premiar a equipe não infratora</b> (quem não fez a falta introduz a bola) e <b>gerar pressão tática e
espaço</b> para os jogadores de linha atacarem. A metáfora: o time avança como um bloco, e não como indivíduos.</p>

<h3>O que é team building</h3>
<div class="box-def">Team building é o processo de <b>fortalecimento dos laços</b> entre os membros de uma equipe para melhorar
comunicação, integração, desempenho, trabalho em equipe e liderança; é o processo de construção de times que busca envolver
todos os indivíduos para que, em grupo, alcancem <b>objetivos comuns</b>.</div>
<p><b>Benefícios</b>: melhoria da comunicação, aumento da motivação, fortalecimento da confiança, incremento da produtividade,
construção de equipes de alta performance.</p>
<div class="cols">
<div class="box-def" data-titulo="Atividades">Situações <b>fora do contexto habitual</b> da equipe: atividades lúdicas, jogos,
trabalhos manuais, música, atividades ao ar livre.</div>
<div class="box-def" data-titulo="Facilitações">Reuniões para o grupo <b>refletir de forma organizada</b> sobre uma questão ou
desafio que está vivendo, para superá-lo.</div>
</div>
<div class="box-pegadinha">Retrospectiva de sprint conduzida para o time discutir, com método, por que a integração do compilador
com o módulo de controle atrasou é <b>facilitação</b>, não "atividade". Atividade é o que tira o time do contexto habitual
(o jogo da bola no copo).</div>

<h3>Nem todo grupo de pessoas forma um time</h3>
<p>O slide compara a seleção brasileira de 1994 (tetracampeã) com a de 2006 (eliminada nas quartas de final): talento
individual não basta; é preciso alinhamento em torno de um <b>objetivo comum</b>. A frase do slide, atribuída a Bernardo
Rezende (Bernardinho): <b>"o líder é um guardião de valores"</b>.</p>
<div class="box-projeto">No squad do TAPI, "guardião de valores" é concreto: se o time combinou que nenhum recurso da rotina vai
para a demo sem teste do caminho de escalada (0 s → 60 s → 120 s), o guardião é quem lembra disso quando o prazo aperta —
inclusive para o próprio líder.</div>

<h3>O exercício</h3>
<p>Cada equipe preencheu um <b>assessment</b> (planilha) com sua percepção do grupo, identificou a <b>disfunção principal</b> (as
5 disfunções de Lencioni, no próximo resumo) e desenhou e realizou uma sessão de team building voltada a ela.</p>
`},

{ id: 'lid-r-s02-lencioni', semana: 2, topico: 'As 5 disfunções', titulo: 'As 5 disfunções de Lencioni: identificar, melhorar, papel do líder',
  fonte: 'misto',
  html: `
<p>Fonte do slide: Patrick Lencioni, <i>Os 5 desafios das equipes: uma história sobre liderança</i>. Todo time pode ter cinco
disfunções, e elas se empilham como uma <b>pirâmide</b>: cada uma se apoia na de baixo.</p>
<figure class="diagrama"><svg viewBox="0 0 700 300">
<polygon points="170,290 530,290 498,236 202,236" class="err"/>
<polygon points="205,232 495,232 463,178 237,178" class="warn"/>
<polygon points="240,174 460,174 428,120 272,120" class="roxo"/>
<polygon points="275,116 425,116 393,62 307,62" class="hl"/>
<polygon points="310,58 390,58 350,8" class="ok"/>
<text class="lbl" x="350" y="268" text-anchor="middle">1. Ausência de confiança</text>
<text class="lbl" x="350" y="210" text-anchor="middle">2. Medo do conflito</text>
<text class="lbl peq" x="350" y="152" text-anchor="middle">3. Falta de comprometimento</text>
<text class="lbl peq" x="350" y="94" text-anchor="middle">4. Fuga da responsabilidade</text>
<text class="lbl peq" x="350" y="48" text-anchor="middle">5. Resultados</text>
<text class="lbl peq muted" x="560" y="270">base</text>
<text class="lbl peq muted" x="420" y="30">topo: falta de atenção aos resultados</text>
</svg><figcaption>A pirâmide: sem confiança não há conflito produtivo; sem conflito, não há comprometimento real; sem
comprometimento, ninguém cobra ninguém; sem cobrança, cada um olha para o próprio resultado.</figcaption></figure>

<h3>A lógica da pirâmide em uma frase por nível</h3>
<ol class="passos">
<li>Sem <b>confiança</b>, as pessoas escondem fraquezas e não se expõem.</li>
<li>Quem não se expõe <b>evita o conflito</b> de ideias: as discussões ficam superficiais.</li>
<li>Quem não debateu de verdade <b>não se compromete</b> de verdade com a decisão.</li>
<li>Quem não se comprometeu <b>não aceita ser cobrado</b> nem cobra o colega.</li>
<li>Sem cobrança entre pares, cada um prioriza <b>o próprio interesse</b> e não o resultado do time.</li>
</ol>

<h3>Cada disfunção: como identificar, como melhorar, papel do líder (slides)</h3>
<div class="tabela-rolavel"><table>
<tr><th>Disfunção</th><th>Como identificar</th><th>Como melhorar</th><th>Papel do líder</th></tr>
<tr><td><b>1. Falta de confiança</b></td><td>Escondem erros e fraquezas; guardam mágoas e evitam pedir ajuda; focam em impressionar</td><td>Histórias pessoais, perfis de personalidade, feedback 360°; exercício de eficiência da equipe (cada um analisa contribuições e pontos de melhoria dos outros)</td><td><b>Demonstrar vulnerabilidade</b> de forma genuína; criar ambiente seguro para se abrir</td></tr>
<tr><td><b>2. Medo do conflito</b></td><td>Reuniões improdutivas e repetitivas; ideias importantes não consideradas; decisões superficiais</td><td>"<b>Mineradores</b>" que trazem problemas à tona; "<b>permissão em tempo real</b>" para validar a discussão</td><td>Moderar conflitos de forma construtiva, <b>sem interromper ou evitar</b>; garantir que todas as vozes sejam ouvidas</td></tr>
<tr><td><b>3. Falta de comprometimento</b></td><td>Demora para decidir; membros desorientados quanto aos objetivos; mudanças de direção frequentes</td><td>Revisar decisões no fim das reuniões; prazos claros e cenários de contingência; "<b>terapia de exposição ao baixo risco</b>"</td><td>Garantir <b>clareza</b> nas decisões e prioridades; mostrar que as contribuições de todos foram consideradas</td></tr>
<tr><td><b>4. Fuga da responsabilidade</b></td><td>Prazos perdidos e tarefas sem responsável; <b>cobrança delegada ao líder</b>; padrões de desempenho inconsistentes</td><td>Objetivos e padrões claros; revisões regulares de progresso; recompensas coletivas</td><td>Tornar a responsabilização <b>coletiva</b>; estimular que os membros <b>se cobrem mutuamente</b>, sem centralizar</td></tr>
<tr><td><b>5. Falta de atenção aos resultados</b></td><td>Interesses pessoais acima do grupo; estagnação; nenhuma celebração de sucesso nem aprendizado com fracasso</td><td><b>Gestão à vista</b> com declaração pública de metas; recompensas baseadas em resultados</td><td>Ser exemplo no foco em resultados <b>coletivos</b>; reconhecer só contribuições reais; manter o foco nos objetivos principais</td></tr>
</table></div>

<div class="box-pegadinha">Na fuga da responsabilidade, o sintoma "a cobrança fica delegada ao líder" tem como remédio o líder
<b>deixar de ser o único que cobra</b>, não cobrar mais forte. Alternativa que diga "o líder deve centralizar a cobrança para
garantir padrão" vai contra o slide.</div>
<div class="box-pegadinha">Medo do conflito não se resolve com "evitar discussões para preservar o clima". O objetivo é conflito
<b>produtivo</b> de ideias; o líder modera, mas não interrompe. Harmonia sem debate é sintoma, não solução.</div>
<div class="box-dica">Para diagnosticar, ataque a disfunção <b>mais baixa</b> que aparecer. Metas públicas (antídoto do nível 5)
rendem pouco num time onde ninguém admite que não entendeu a tarefa (nível 1).</div>

<div class="box-fonte" data-titulo="Complemento (livro de Lencioni)">No livro, cada disfunção também tem um "rótulo de sintoma":
<b>invulnerabilidade</b> (confiança), <b>harmonia artificial</b> (conflito), <b>ambiguidade</b> (comprometimento), <b>padrões
baixos</b> (responsabilidade) e <b>status e ego</b> (resultados). Esses rótulos não estão nos slides; servem para reconhecer
as disfunções quando aparecem com esses nomes.</div>

<div class="box-projeto" data-titulo="Diagnóstico de um squad TAPI">
<ul>
<li>Ninguém admite na daily que não entendeu como o compilador gera o bytecode da rotina → <b>confiança</b>.</li>
<li>A reunião de arquitetura se repete toda semana e ninguém contesta a proposta de quem fala mais alto → <b>conflito</b>.</li>
<li>Ao fim da reunião, metade acha que a escalada é aos 60 s e metade aos 90 s; na sprint seguinte, mudam de novo → <b>comprometimento</b>.</li>
<li>O driver do botão atrasou duas sprints; todos esperam o tech lead cobrar o colega → <b>responsabilidade</b>.</li>
<li>Cada um capricha na sua ponderada individual, e o protótipo integrado não roda na demo → <b>resultados</b>.</li>
</ul></div>
`},

{ id: 'lid-r-s02-pink-sinek', semana: 2, topico: 'Motivação e propósito', titulo: 'Pink (Drive) e Sinek (Start with Why): motivação e propósito',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Todo este resumo vem do autoestudo (Daniel Pink, <i>Drive</i>, 2009; Simon Sinek, <i>Start with Why</i>,
2009, e a palestra TED do Golden Circle). Os slides da aula 2 não tratam desses autores; aqui está o conteúdo em nível
introdutório, sem citações literais.</div>

<h3>Daniel Pink: o que realmente motiva</h3>
<p>Pink organiza a história da motivação como "versões de sistema operacional":</p>
<div class="tabela-rolavel"><table>
<tr><th>Versão</th><th>Motor</th><th>Ideia</th></tr>
<tr><td><b>Motivação 1.0</b></td><td>Sobrevivência</td><td>Impulsos biológicos: comer, abrigar-se, reproduzir</td></tr>
<tr><td><b>Motivação 2.0</b></td><td>Recompensa e punição ("cenoura e chicote")</td><td>Pessoas respondem a estímulos externos: "se fizer X, ganha Y"</td></tr>
<tr><td><b>Motivação 3.0</b></td><td>Intrínseca</td><td>Pessoas querem dirigir a própria vida, melhorar no que importa e fazer parte de algo maior</td></tr>
</table></div>

<h3>Tarefas algorítmicas × heurísticas</h3>
<div class="cols">
<div class="box-def" data-titulo="Algorítmica">Segue um roteiro conhecido até um resultado previsível (ex.: preencher uma
planilha padrão, aplicar a mesma migração em 50 tabelas). Aqui recompensas "se-então" tendem a funcionar.</div>
<div class="box-def" data-titulo="Heurística">Exige experimentar e criar uma solução nova (ex.: desenhar a gramática da DSL de
rotinas, depurar um travamento intermitente). Aqui recompensas "se-então" podem <b>atrapalhar</b>: estreitam o foco e
reduzem a criatividade.</div>
</div>
<p>Pink usa experimentos com o "problema da vela" para ilustrar: quando a solução exige pensar fora do óbvio, um prêmio
condicionado ao desempenho pode deixar as pessoas mais lentas. A recomendação dele não é "não pagar": é pagar de forma justa e
suficiente para <b>tirar o dinheiro da mesa</b>, e então cuidar dos três elementos abaixo.</p>

<h3>Os três elementos da motivação 3.0</h3>
<ol class="passos">
<li><b>Autonomia</b>: controle sobre a tarefa, o tempo, a técnica e a equipe.</li>
<li><b>Maestria</b>: o desejo de ficar cada vez melhor em algo que importa (um caminho sem fim, que exige esforço).</li>
<li><b>Propósito</b>: fazer o trabalho a serviço de algo maior do que si mesmo.</li>
</ol>
<div class="box-pegadinha">"Autonomia" em Pink não é "fazer o que quiser sem prestar contas". Lembre do slide de Ferreira:
<b>autonomia tática ≠ estratégica</b>. Um time pode ter autonomia real sobre o "como" (técnica) e ainda responder a um
"o quê" e "por quê" definidos com a liderança — é exatamente a prática de liderança participativa da aula 1.</div>
<div class="box-projeto">Num squad TAPI, oferecer um bônus "por bug fechado" no compilador é motivação 2.0 aplicada a tarefa
heurística: tende a gerar correções rasas e disputa por bugs fáceis. O alinhamento com Pink seria dar autonomia sobre a
abordagem, espaço para aprender (maestria) e lembrar o propósito: uma pessoa que volta a se vestir sozinha.</div>

<h3>Simon Sinek: o Golden Circle</h3>
<p>Três círculos concêntricos, de dentro para fora:</p>
<figure class="diagrama"><svg viewBox="0 0 700 230">
<circle cx="170" cy="115" r="105" class="box"/>
<circle cx="170" cy="115" r="70" class="roxo"/>
<circle cx="170" cy="115" r="35" class="hl"/>
<text class="lbl" x="170" y="120" text-anchor="middle">Por quê</text>
<text class="lbl peq" x="170" y="68" text-anchor="middle">Como</text>
<text class="lbl peq" x="170" y="32" text-anchor="middle">O quê</text>
<text class="lbl peq" x="310" y="70"><tspan font-weight="700">Por quê</tspan>: propósito, causa, crença. Por que existimos?</text>
<text class="lbl peq" x="310" y="115"><tspan font-weight="700">Como</tspan>: o processo, os valores, o que nos diferencia.</text>
<text class="lbl peq" x="310" y="160"><tspan font-weight="700">O quê</tspan>: o produto ou serviço que entregamos.</text>
</svg><figcaption>Golden Circle: líderes que inspiram comunicam de dentro para fora.</figcaption></figure>
<p>A tese de Sinek: a maioria das organizações comunica <b>de fora para dentro</b> (o quê → como → às vezes o porquê), enquanto
líderes e organizações que inspiram comunicam <b>de dentro para fora</b> (por quê → como → o quê). A ideia resumida na palestra é
que as pessoas não compram o que você faz, compram <b>por que</b> você faz. Ele associa o "o quê" à parte racional da decisão e o
"por quê"/"como" à parte emocional, que move confiança e lealdade.</p>
<div class="box-exemplo" data-titulo="Exemplo: o pitch do TAPI nas duas ordens">
<p><b>De fora para dentro:</b> "Fizemos um dispositivo com LEDs, botões e uma DSL compilada para bytecode. Ele tem alerta em três
níveis. Quer usar?"</p>
<p><b>De dentro para fora:</b> "Acreditamos que uma pessoa com dificuldade cognitiva tem o direito de conduzir a própria rotina
(<b>por quê</b>). Por isso, a terapeuta desenha cada passo com ela, e o apoio só cresce quando é preciso (<b>como</b>). O resultado
é um dispositivo que guia a rotina com luz, som e botão (<b>o quê</b>)."</p>
</div>
<div class="box-dica">Ligação com Negócios: Sinek usa a própria curva de difusão de Rogers para argumentar que é o "porquê" que
atrai inovadores e adotantes iniciais — os que acreditam no que você acredita — e que eles levam a ideia à maioria.</div>
<div class="box-dica">Pink e Sinek se encontram no <b>propósito</b>: o "por quê" de Sinek é o que sustenta o "propósito" de Pink.
E os dois conversam com o slide do team building: um time precisa de <b>objetivo comum</b>, e o líder é guardião dos valores
(o "como" do Golden Circle).</div>
`}
);

/* =====================================================================
   DECKS
   ===================================================================== */
window.DATA.lideranca.decks.push(
{ id: 'lid-d-challenger',
  titulo: 'A véspera do Challenger: do alerta à explosão',
  semana: 1, topico: 'Caso Challenger',
  descricao: 'O O-ring no frio, a linha do tempo 18h → 21h → 23h → 07h38 → 73 s com as pressões e a inversão do ônus da prova acendendo, e a transposição para um squad de software.',
  css: `
.lid-ch .termo { fill: var(--accent); }
.lid-ch .termo.frio { transform: translate(0, 133px) scale(1, 0.3); }
.lid-ch .anel { fill: var(--ok-bg); stroke: var(--ok); stroke-width: 3; }
.lid-ch .anel.duro { fill: var(--err-bg); stroke: var(--err); transform: scale(0.8); transform-box: fill-box; transform-origin: center; }
.lid-ch .pressao.warn { fill: var(--warn-bg); stroke: var(--warn); }
.lid-ch .pressao { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.lid-ch .selo { fill: var(--err-bg); stroke: var(--err); stroke-width: 2; }
.lid-lista li { margin: 4px 0; }
`,
  slides: [
    { titulo: 'O problema físico: borracha no frio',
      html: `<svg class="lid-ch" viewBox="0 0 760 280">
<rect x="250" y="40" width="110" height="200" class="box"/>
<rect x="400" y="40" width="110" height="200" class="box"/>
<text class="lbl peq muted" x="305" y="260" text-anchor="middle">segmento do SRB</text>
<text class="lbl peq muted" x="455" y="260" text-anchor="middle">segmento do SRB</text>
<circle cx="380" cy="140" r="18" class="anel" data-s-cls="2:duro"/>
<text class="lbl peq" x="380" y="30" text-anchor="middle">junta de campo + O-ring</text>
<rect x="80" y="40" width="24" height="160" rx="12" class="box"/>
<rect x="86" y="60" width="12" height="130" rx="6" class="termo" data-s-cls="1:frio"/>
<text class="lbl peq" x="60" y="220">temperatura</text>
<text class="lbl warn" x="120" y="120" data-s="1">≈ 0 °C</text>
<text class="lbl peq err" x="560" y="120" data-s="2">perde elasticidade:</text>
<text class="lbl peq err" x="560" y="138" data-s="2">não sela a junta</text>
<g data-s="3"><path class="edge err" d="M380,100 L380,60 L560,60" marker-end="url(#seta-err)"/>
<text class="lbl peq err" x="565" y="64">gás quente vaza</text>
<text class="lbl peq" x="565" y="82">nos primeiros 0,6 s</text></g>
<text class="lbl" x="380" y="200" text-anchor="middle" data-s="4">o risco era conhecido pelos engenheiros</text>
</svg>`,
      notas: 'Passo 1: a previsão para a manhã do lançamento era perto de 0 °C. Passo 2: nessa temperatura, o O-ring de borracha sintética perde elasticidade e não sela a junta de campo dos foguetes auxiliares (SRB) na ignição. Passo 3: nos primeiros 0,6 s, gás quente vaza; isso leva à deterioração estrutural e à explosão do tanque externo. Passo 4: o ponto da aula — o mecanismo físico era conhecido. A pergunta é por que o alerta não parou o lançamento.' },

    { titulo: 'A véspera, hora a hora',
      html: `<svg class="lid-ch" viewBox="0 0 760 330">
<rect class="pressao" data-s-cls="2:warn" x="15" y="12" width="172" height="48" rx="6"/>
<rect class="pressao" data-s-cls="2:warn" x="200" y="12" width="172" height="48" rx="6"/>
<rect class="pressao" data-s-cls="2:warn" x="385" y="12" width="172" height="48" rx="6"/>
<rect class="pressao" data-s-cls="2:warn" x="570" y="12" width="172" height="48" rx="6"/>
<text class="lbl peq" x="101" y="32" text-anchor="middle">Cronograma</text><text class="lbl peq muted" x="101" y="50" text-anchor="middle">48 missões/ano</text>
<text class="lbl peq" x="286" y="32" text-anchor="middle">Visibilidade</text><text class="lbl peq muted" x="286" y="50" text-anchor="middle">ao vivo, professora a bordo</text>
<text class="lbl peq" x="471" y="32" text-anchor="middle">Discurso presidencial</text><text class="lbl peq muted" x="471" y="50" text-anchor="middle">Estado da União, à noite</text>
<text class="lbl peq" x="656" y="32" text-anchor="middle">Contratos futuros</text><text class="lbl peq muted" x="656" y="50" text-anchor="middle">Thiokol depende da NASA</text>
<g data-s="2"><path class="edge err" d="M101,62 L230,150" marker-end="url(#seta-err)"/><path class="edge err" d="M286,62 L250,150" marker-end="url(#seta-err)"/>
<path class="edge err" d="M471,62 L380,150" marker-end="url(#seta-err)"/><path class="edge err" d="M656,62 L400,150" marker-end="url(#seta-err)"/></g>
<g data-s="2"><rect class="selo" x="150" y="84" width="300" height="30" rx="6"/>
<text class="lbl peq err" x="300" y="104" text-anchor="middle">ÔNUS INVERTIDO: "prove que NÃO é seguro"</text></g>
<line class="edge" x1="40" y1="170" x2="725" y2="170"/>
<text class="lbl peq muted" x="90" y="140" text-anchor="middle">18h00</text>
<text class="lbl peq muted" x="240" y="140" text-anchor="middle">21h00</text>
<text class="lbl peq muted" x="390" y="140" text-anchor="middle">23h00</text>
<text class="lbl peq muted" x="540" y="140" text-anchor="middle">07h38</text>
<text class="lbl peq muted" x="680" y="140" text-anchor="middle">+73 s</text>
<circle cx="90" cy="170" r="13" class="node" data-s-cls="1:hl"/>
<circle cx="240" cy="170" r="13" class="node" data-s-cls="2:err"/>
<circle cx="390" cy="170" r="13" class="node" data-s-cls="3:err"/>
<circle cx="540" cy="170" r="13" class="node" data-s-cls="4:warn"/>
<circle cx="680" cy="170" r="13" class="node" data-s-cls="5:err"/>
<g data-s="1"><text class="lbl peq" x="90" y="205" text-anchor="middle">McDonald e Boisjoly:</text><text class="lbl peq" x="90" y="221" text-anchor="middle">0 °C inviabiliza</text><text class="lbl peq" x="90" y="237" text-anchor="middle">lançar com segurança</text></g>
<g data-s="2"><text class="lbl peq" x="240" y="205" text-anchor="middle">NASA pressiona:</text><text class="lbl peq" x="240" y="221" text-anchor="middle">"lançar em abril?"</text><text class="lbl peq err" x="240" y="237" text-anchor="middle">o ônus muda de lado</text></g>
<g data-s="3"><text class="lbl peq" x="390" y="205" text-anchor="middle">Executivos decidem</text><text class="lbl peq err" x="390" y="221" text-anchor="middle">sem os engenheiros</text><text class="lbl peq" x="390" y="237" text-anchor="middle">McDonald não assina</text></g>
<g data-s="4"><text class="lbl peq" x="540" y="205" text-anchor="middle">Challenger decola</text></g>
<g data-s="5"><text class="lbl peq err" x="680" y="205" text-anchor="middle">a falha prevista</text><text class="lbl peq err" x="680" y="221" text-anchor="middle">acontece: 7 mortos</text></g>
<text class="lbl" x="380" y="300" text-anchor="middle" data-s="6">Não faltou informação técnica. Faltou voz.</text>
</svg>`,
      notas: 'Passo 1 (18h): os engenheiros Allan McDonald e Roger Boisjoly alertam que 0 °C inviabiliza o lançamento. Passo 2 (21h): as quatro pressões acendem — cronograma (48 missões/ano para justificar orçamento), visibilidade (a professora Christa McAuliffe a bordo, ao vivo), discurso de Reagan naquela noite, e a dependência da Thiokol em relação à NASA. Lawrence Mulloy ironiza ("querem que eu lance em abril?") e o ônus da prova se inverte. Passo 3 (23h): executivos da Thiokol se reúnem sem os engenheiros e assinam; McDonald recusa-se. Passo 4 (07h38): decolagem. Passo 5: 73 segundos depois, a falha ocorre exatamente como previsto. Passo 6: a lição da aula.' },

    { titulo: 'A inversão do ônus da prova',
      html: `<svg class="lid-ch" viewBox="0 0 760 290">
<g data-s="1"><g data-s-cls="3:dim"><rect x="30" y="30" width="320" height="140" rx="10" class="ok"/>
<text class="lbl" x="190" y="65" text-anchor="middle">Protocolo original</text>
<text class="lbl ok" x="190" y="100" text-anchor="middle">"Prove que é SEGURO lançar"</text>
<text class="lbl peq" x="190" y="130" text-anchor="middle">o ônus é de quem quer lançar</text></g></g>
<g data-s="2"><text class="lbl peq ok" x="190" y="155" text-anchor="middle" data-s-cls="3:dim">na dúvida, não se lança</text></g>
<g data-s="3"><rect x="410" y="30" width="320" height="140" rx="10" class="err"/>
<text class="lbl" x="570" y="65" text-anchor="middle">Noite do Challenger</text>
<text class="lbl err" x="570" y="100" text-anchor="middle">"Prove que NÃO é seguro"</text>
<text class="lbl peq" x="570" y="130" text-anchor="middle">o ônus passa para quem alerta</text>
<path class="edge err" d="M355,100 L405,100" marker-end="url(#seta-err)"/></g>
<g data-s="4"><text class="lbl peq" x="570" y="155" text-anchor="middle">prova irrefutável, gestores hostis, sem tempo</text></g>
<g data-s="5"><rect x="130" y="200" width="500" height="60" rx="10" class="warn"/>
<text class="lbl" x="380" y="226" text-anchor="middle">Não foi um erro técnico.</text>
<text class="lbl peq" x="380" y="247" text-anchor="middle">Foi uma decisão política, gerencial e de poder.</text></g>
</svg>`,
      notas: 'Passo 1: o protocolo de segurança coloca o ônus em quem quer lançar. Passo 2: consequência — na dúvida, não se lança; o critério protege vidas acima de cronogramas. Passo 3: na noite do Challenger, a pressão hierárquica inverteu a lógica, e o protocolo original perde força (fica apagado). Passo 4: os engenheiros passam a ter que provar o risco de forma irrefutável, diante de gestores hostis e sem tempo. Passo 5: a conclusão do slide — a inversão foi uma decisão de poder, e custou sete vidas.' },

    { titulo: 'Feynman e o copo de água gelada',
      html: `<svg class="lid-ch" viewBox="0 0 760 260">
<path d="M300,60 L320,220 L440,220 L460,60" class="box"/>
<rect x="306" y="110" width="148" height="105" class="hl" data-s="1"/>
<text class="lbl peq" x="380" y="50" text-anchor="middle">água gelada</text>
<circle cx="380" cy="165" r="22" class="anel" data-s-cls="2:duro"/>
<text class="lbl peq err" x="480" y="160" data-s="2">pedaço do O-ring perde</text>
<text class="lbl peq err" x="480" y="176" data-s="2">a elasticidade, ao vivo</text>
<text class="lbl" x="380" y="250" text-anchor="middle" data-s="3">a realidade precisa vir antes das relações públicas</text>
</svg>`,
      notas: 'Passo 1: na comissão investigadora, o físico Richard Feynman mergulhou um pedaço do anel de borracha num copo de água gelada. Passo 2: mostrou ao vivo que ele perdia a elasticidade — exatamente o que os engenheiros tinham alertado. Passo 3: a conclusão dele, em paráfrase: para a tecnologia funcionar, a realidade deve ter precedência sobre as relações públicas, porque a natureza não pode ser enganada. O experimento era simples; a dificuldade nunca foi técnica.' },

    { titulo: 'O mesmo padrão num squad de software',
      html: `<div class="tabela-rolavel"><table>
<tr><th>Challenger (1986)</th><th>Squad do TAPI (exemplo)</th></tr>
<tr data-s="1"><td>Engenheiros alertam sobre o O-ring</td><td>Dev mostra que, com dois botões apertados quase juntos, a escalada dos 120 s às vezes não avisa o cuidador</td></tr>
<tr data-s="2"><td>Pressão do cronograma e do discurso</td><td>Demo para a FMUSP amanhã; nota da sprint; "o professor vai ver"</td></tr>
<tr data-s="3"><td>"Prove que não é seguro lançar"</td><td>"Me mostra um caso real em que deu problema; senão a gente apresenta assim"</td></tr>
<tr data-s="4"><td>Reunião sem os engenheiros</td><td>Decisão tomada no chat dos líderes, sem quem achou o bug</td></tr>
</table></div>
<div class="box-def" data-titulo="Checklist do tech lead ético" data-s="5"><ol class="lid-lista">
<li>Identificar as fontes de poder em jogo</li><li>Documentar o risco formalmente (issue com passos e impacto)</li>
<li>Usar canais formais de escalada (orientador, equipe da FMUSP)</li><li>Nunca excluir a equipe técnica da decisão</li>
<li>Recusar assinar o que não é seguro</li><li>Negociar prazo com dados técnicos</li></ol></div>`,
      notas: 'A transposição do slide 14 da aula (Challenger → TI), aplicada a um exemplo do projeto. Passos 1 a 4: cada elemento do Challenger reaparece num squad — o alerta técnico, a pressão de prazo, a inversão do ônus ("a gente corrige depois") e a exclusão de quem sabe. Passo 5: o checklist do tech lead ético, do último slide da aula. O exemplo do bug da escalada é ilustrativo, não um fato do projeto.' }
  ] },

{ id: 'lid-d-lencioni',
  titulo: 'A pirâmide das 5 disfunções de Lencioni',
  semana: 2, topico: 'As 5 disfunções',
  descricao: 'A pirâmide montada de baixo para cima com o sintoma e o antídoto de cada nível, o papel do líder em cada disfunção e um diagnóstico de squad do TAPI.',
  css: `
.lid-pir .nv { stroke-width: 2; }
.lid-pir .cab { font-weight: 700; letter-spacing: .05em; }
.lid-grupo { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.lid-grupo > div { border: 1px solid var(--border); border-radius: 8px; padding: 12px; background: var(--surface2); }
.lid-casos li { margin: 6px 0; }
`,
  slides: [
    { titulo: 'Nem todo grupo de pessoas forma um time',
      html: `<div class="lid-grupo">
<div data-s="1"><span class="pill ok">1994</span> Seleção tetracampeã.</div>
<div data-s="1"><span class="pill err">2006</span> Eliminada nas quartas de final.</div>
</div>
<p data-s="2" style="margin-top:14px">Talento individual não basta: é preciso <span class="destaque">objetivo comum</span>. A confiança é a base de um time.</p>
<p data-s="3"><span class="destaque">"O líder é um guardião de valores"</span> — frase atribuída no slide a Bernardo Rezende.</p>
<div class="lid-grupo" data-s="4">
<div><b>Atividades</b><br>fora do contexto habitual: jogos, música, ar livre (a bola no copo)</div>
<div><b>Facilitações</b><br>reuniões para o grupo refletir com método sobre um desafio que está vivendo</div>
</div>`,
      notas: 'Passo 1: o slide compara as seleções de 1994 e 2006 — talento parecido, resultados opostos. Passo 2: a definição de team building — envolver todos para alcançar objetivos comuns; o aquecimento da aula concluiu que o jogo contribui para a confiança, base do time. Passo 3: a frase do slide sobre o líder como guardião de valores. Passo 4: as duas formas de fazer team building. A seguir, o modelo que a aula usou para diagnosticar times: as 5 disfunções de Lencioni.' },

    { titulo: 'A pirâmide, de baixo para cima: sintoma e antídoto',
      html: `<svg class="lid-pir" viewBox="0 0 760 360">
<text class="lbl peq muted cab" x="8" y="30">SINTOMA</text>
<text class="lbl peq muted cab" x="560" y="30">ANTÍDOTO</text>
<g data-s="1"><polygon class="nv err" points="210,340 550,340 521,286 239,286"/>
<text class="lbl" x="380" y="318" text-anchor="middle">1. Confiança</text>
<text class="lbl peq" x="8" y="308">esconde erros, não pede ajuda,</text><text class="lbl peq" x="8" y="324">foca em impressionar</text>
<text class="lbl peq" x="560" y="308">líder mostra vulnerabilidade;</text><text class="lbl peq" x="560" y="324">histórias pessoais, feedback 360°</text></g>
<g data-s="2"><polygon class="nv warn" points="241,282 519,282 490,228 270,228"/>
<text class="lbl" x="380" y="260" text-anchor="middle">2. Conflito</text>
<text class="lbl peq" x="8" y="250">reuniões repetitivas,</text><text class="lbl peq" x="8" y="266">ideias ignoradas, decisões rasas</text>
<text class="lbl peq" x="560" y="250">"mineradores" de conflito;</text><text class="lbl peq" x="560" y="266">permissão em tempo real</text></g>
<g data-s="3"><polygon class="nv roxo" points="272,224 488,224 459,170 301,170"/>
<text class="lbl peq" x="380" y="202" text-anchor="middle">3. Comprometimento</text>
<text class="lbl peq" x="8" y="192">demora para decidir,</text><text class="lbl peq" x="8" y="208">muda de direção toda hora</text>
<text class="lbl peq" x="560" y="192">revisar decisões no fim;</text><text class="lbl peq" x="560" y="208">prazos claros, contingência</text></g>
<g data-s="4"><polygon class="nv hl" points="303,166 457,166 428,112 332,112"/>
<text class="lbl peq" x="380" y="144" text-anchor="middle">4. Responsabilidade</text>
<text class="lbl peq" x="8" y="134">tarefa sem dono; cobrança</text><text class="lbl peq" x="8" y="150">delegada ao líder</text>
<text class="lbl peq" x="560" y="134">padrões claros; os pares</text><text class="lbl peq" x="560" y="150">se cobram mutuamente</text></g>
<g data-s="5"><polygon class="nv ok" points="334,108 426,108 380,54"/>
<text class="lbl peq" x="380" y="96" text-anchor="middle">5. Result.</text>
<text class="lbl peq" x="8" y="76">interesse pessoal acima do</text><text class="lbl peq" x="8" y="92">time; nada se celebra</text>
<text class="lbl peq" x="560" y="76">gestão à vista, metas</text><text class="lbl peq" x="560" y="92">públicas, foco coletivo</text></g>
<text class="lbl peq hl" x="380" y="24" text-anchor="middle" data-s="6">↑ cada nível se apoia no de baixo</text>
</svg>`,
      notas: 'Cada passo coloca um nível da pirâmide, de baixo para cima, com o sintoma (como identificar, à esquerda) e o antídoto (como melhorar, à direita), conforme os slides. 1) Ausência de confiança: as pessoas escondem erros e não pedem ajuda; antídoto: vulnerabilidade do líder, histórias pessoais, perfis, feedback 360°. 2) Medo do conflito: reuniões repetitivas e decisões superficiais; antídoto: "mineradores" e permissão em tempo real. 3) Falta de comprometimento: demora e mudanças de direção; antídoto: revisar decisões ao fim das reuniões, prazos claros, terapia de exposição ao baixo risco. 4) Fuga da responsabilidade: tarefas sem responsável e cobrança delegada ao líder; antídoto: padrões claros, revisões, recompensas coletivas. 5) Falta de atenção aos resultados: interesses pessoais acima do grupo; antídoto: gestão à vista com metas públicas. Passo 6: a lógica da pirâmide — sem a base, os níveis de cima não param em pé.' },

    { titulo: 'O papel do líder em cada nível',
      html: `<svg class="lid-pir" viewBox="0 0 760 360">
<polygon class="nv box" points="210,340 550,340 521,286 239,286" data-s-cls="1:err 2:-err"/>
<polygon class="nv box" points="241,282 519,282 490,228 270,228" data-s-cls="2:warn 3:-warn"/>
<polygon class="nv box" points="272,224 488,224 459,170 301,170" data-s-cls="3:roxo 4:-roxo"/>
<polygon class="nv box" points="303,166 457,166 428,112 332,112" data-s-cls="4:hl 5:-hl"/>
<polygon class="nv box" points="334,108 426,108 380,54" data-s-cls="5:ok"/>
<text class="lbl peq" x="380" y="318" text-anchor="middle">Confiança</text>
<text class="lbl peq" x="380" y="260" text-anchor="middle">Conflito</text>
<text class="lbl peq" x="380" y="202" text-anchor="middle">Comprometimento</text>
<text class="lbl peq" x="380" y="144" text-anchor="middle">Responsabilidade</text>
<text class="lbl peq" x="380" y="96" text-anchor="middle">Result.</text>
<text class="lbl peq muted cab" x="560" y="30">PAPEL DO LÍDER</text>
<g data-s="1" data-s-out="2"><text class="lbl peq" x="560" y="300">Demonstrar vulnerabilidade</text><text class="lbl peq" x="560" y="316">de forma genuína; criar</text><text class="lbl peq" x="560" y="332">ambiente seguro</text></g>
<g data-s="2" data-s-out="3"><text class="lbl peq" x="560" y="242">Moderar o conflito sem</text><text class="lbl peq" x="560" y="258">interromper nem evitar;</text><text class="lbl peq" x="560" y="274">todas as vozes ouvidas</text></g>
<g data-s="3" data-s-out="4"><text class="lbl peq" x="560" y="184">Clareza nas decisões e</text><text class="lbl peq" x="560" y="200">prioridades; mostrar que todos</text><text class="lbl peq" x="560" y="216">foram considerados</text></g>
<g data-s="4" data-s-out="5"><text class="lbl peq" x="560" y="126">Responsabilização coletiva:</text><text class="lbl peq" x="560" y="142">os membros se cobram,</text><text class="lbl peq err" x="560" y="158">sem centralizar no líder</text></g>
<g data-s="5"><text class="lbl peq" x="560" y="70">Exemplo no foco coletivo;</text><text class="lbl peq" x="560" y="86">reconhecer só contribuições</text><text class="lbl peq" x="560" y="102">reais; manter o foco</text></g>
</svg>`,
      notas: 'Um nível por passo, com o papel do líder segundo os slides. Atenção ao passo 4: na fuga da responsabilidade, o sintoma é a cobrança ficar delegada ao líder — então o papel dele é fazer os membros se cobrarem mutuamente, e não cobrar mais forte. E ao passo 2: moderar o conflito não é evitá-lo; conflito produtivo de ideias é desejável.' },

    { titulo: 'Diagnóstico: o squad do TAPI',
      html: `<svg class="lid-pir" viewBox="150 48 460 296" style="max-height:260px">
<polygon class="nv box" points="210,340 550,340 521,286 239,286" data-s-cls="1:err 2:-err"/>
<polygon class="nv box" points="241,282 519,282 490,228 270,228" data-s-cls="2:warn 3:-warn"/>
<polygon class="nv box" points="272,224 488,224 459,170 301,170" data-s-cls="3:roxo 4:-roxo"/>
<polygon class="nv box" points="303,166 457,166 428,112 332,112" data-s-cls="4:hl 5:-hl"/>
<polygon class="nv box" points="334,108 426,108 380,54" data-s-cls="5:ok"/>
<text class="lbl peq" x="380" y="318" text-anchor="middle">Confiança</text>
<text class="lbl peq" x="380" y="260" text-anchor="middle">Conflito</text>
<text class="lbl peq" x="380" y="202" text-anchor="middle">Comprometimento</text>
<text class="lbl peq" x="380" y="144" text-anchor="middle">Responsabilidade</text>
<text class="lbl peq" x="380" y="96" text-anchor="middle">Result.</text>
</svg>
<ol class="lid-casos">
<li data-s="1">Na daily, ninguém admite que não entendeu como o compilador gera o bytecode da rotina. → <b>confiança</b></li>
<li data-s="2">A reunião de arquitetura se repete toda semana; ninguém contesta quem fala mais alto. → <b>conflito</b></li>
<li data-s="3">Metade do time acha que a escalada é aos 60 s, metade aos 90 s; na sprint seguinte mudam de novo. → <b>comprometimento</b></li>
<li data-s="4">O driver do botão atrasou duas sprints e todos esperam o tech lead cobrar. → <b>responsabilidade</b></li>
<li data-s="5">Cada um capricha na sua ponderada individual e o protótipo integrado não roda na demo. → <b>resultados</b></li>
</ol>`,
      notas: 'Exemplos construídos para estudo (não estão nos slides). Cada passo acende o nível que a situação revela — repare que o nível anterior apaga quando o próximo acende. Dica do modelo: quando vários sintomas aparecem juntos, trate primeiro a disfunção mais baixa, porque os níveis de cima dependem dela.' }
  ] }
);

/* =====================================================================
   QUESTÕES — Semana 1 (poder, hierarquia, Challenger)
   ===================================================================== */
window.DATA.lideranca.questoes.push(
{ id: 'lid-q01', semana: 1, topico: 'Caso Challenger', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Véspera da demonstração do TAPI para a equipe de Terapia Ocupacional, com usuários reais. A dev de firmware descobre que,
quando dois botões são pressionados quase ao mesmo tempo, o módulo de controle às vezes pula um passo da rotina e <b>não avisa o
cuidador aos 120 s</b>. Corrigir e retestar leva uma semana. O PO responde:</p>
<p><i>"Só adio se você me provar, com dados, que isso vai acontecer na demo. Senão, sobe e a gente corrige em produção na próxima sprint."</i></p>
<p>O tech lead é chamado para decidir com o PO e a coordenação.</p>
<p>Com base no caso Challenger e no checklist do tech lead ético vistos em aula, qual alternativa traz a <b>leitura correta</b> da fala do
PO e uma <b>conduta coerente</b> para o tech lead?</p>`,
  alternativas: [
    `Leitura: é um pedido legítimo de evidência, pois o ônus da prova é sempre de quem aponta o risco. Conduta: exigir que a dev reproduza a falha diante do PO antes de qualquer outra conversa.`,
    `Leitura: o critério de segurança foi invertido, de "prove que é seguro" para "prove que não é seguro". Conduta: documentar formalmente o risco com os dados de teste, levar a decisão pelos canais formais com a dev presente, negociar o prazo com dados técnicos e não assinar a liberação enquanto ela não for segura.`,
    `Leitura: o critério de segurança foi invertido. Conduta: resolver a questão numa reunião só entre gestores, sem a dev, para poupá-la da pressão e decidir mais rápido.`,
    `Leitura: é um choque entre o poder de competência da dev e o cargo do PO, que se resolve pela hierarquia. Conduta: acatar o PO, já que a decisão de lançar é estratégica, e registrar a falha no backlog.`,
    `Leitura: o critério de segurança foi invertido. Conduta: liberar a versão, mas combinar num chat lateral que o time corrige "por fora" antes da demo, sem registrar nada formalmente.`
  ],
  correta: 1,
  comentarios: [
    `Errada. É justamente a lógica que a aula condena. No protocolo original, o ônus recai sobre quem quer lançar ("prove que é SEGURO"); exigir que quem alerta prove o dano é a inversão da noite do Challenger.`,
    `Correta. A fala do PO repete a inversão do ônus da prova (slide 10) e a frase "a gente corrige em produção na próxima sprint" é a transposição para TI mostrada no slide 14. A conduta reúne itens do checklist: documentar riscos formalmente, usar canais formais de escalada, nunca excluir a equipe técnica, negociar prazos com dados e recusar assinar o que não é seguro.`,
    `Errada. A leitura está certa, mas a conduta repete o erro da Thiokol: às 23h os executivos se reuniram sem os engenheiros e assinaram. O checklist diz "nunca excluir a equipe técnica da decisão".`,
    `Errada. "Autonomia tática ≠ autonomia estratégica" é um diagnóstico crítico do slide sobre gestão horizontal, não uma recomendação para obedecer. Acatar e mandar a falha para o backlog é o padrão Challenger.`,
    `Errada. A leitura está certa, mas a conduta é uma resistência informal (adaptação seletiva): sem documentação, o risco fica invisível e, se a correção não ficar pronta, a falha vai para a demo. O checklist pede registro formal e escalada.`
  ],
  comentario: `Pergunte sempre: quem tem o ônus da prova? Num lançamento seguro, quem quer lançar precisa mostrar que é seguro. Depois, compare a conduta com o checklist: identificar o poder em jogo, documentar, escalar formalmente, incluir a equipe técnica, recusar assinar, negociar com dados.` },

{ id: 'lid-q02', semana: 1, topico: 'Fontes de poder', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Numa reunião sobre o compilador da DSL do TAPI, três falas mudam o rumo da conversa:</p>
<ol>
<li>A diretora: <i>"Quem não entregar o compilador até sexta sai do projeto e perde a vaga no próximo semestre."</i></li>
<li>O coordenador: <i>"Quem fechar a sprint no prazo ganha minha indicação para a bolsa de pesquisa."</i></li>
<li>Uma dev sênior, sem nenhum cargo de liderança, diz: <i>"Essa gramática é ambígua; o parser vai escolher a derivação errada no
<code>if</code> aninhado."</i> O time muda o plano antes mesmo de o gerente opinar.</li>
</ol>
<p>Segundo a classificação de bases de poder de French &amp; Raven, citada em aula, qual base o <b>conteúdo</b> de cada fala aciona, na
ordem 1, 2 e 3?</p>`,
  alternativas: [
    `Legítimo, legítimo e competência (especialista).`,
    `Coercitivo, recompensa e referência.`,
    `Recompensa, coercitivo e competência (especialista).`,
    `Coercitivo, recompensa e competência (especialista).`,
    `Coercitivo, recompensa e legítimo.`
  ],
  correta: 3,
  comentarios: [
    `Errada. A diretora e o coordenador têm cargo, mas o que as falas acionam é outra coisa: uma ameaça de punição (1) e uma promessa de prêmio (2). Poder legítimo é aceitar a decisão só porque vem de quem ocupa o cargo.`,
    `Errada. 1 e 2 estão certas, mas 3 não é referência. Poder de referência vem da admiração e identificação com a pessoa; aqui o time segue a dev pelo domínio técnico que ela demonstra.`,
    `Errada. Inverte as duas primeiras: "sai do projeto" é ameaça de punição (coercitivo) e "ganha indicação para a bolsa" é prêmio (recompensa).`,
    `Correta. Ameaça de punição = coercitivo; promessa de prêmio = recompensa; domínio técnico reconhecido pelos pares independentemente do cargo = poder de competência (especialista), que o slide 20 aponta como frequentemente o mais influente em times de tecnologia.`,
    `Errada. O slide diz que o poder de competência é reconhecido "como legítimo" pelos pares, mas ele não é o poder <i>legítimo</i> da classificação: este vem do cargo formal, e a dev não tem cargo de liderança.`
  ],
  comentario: `Dos slides vem o poder de competência e a lista "coercitivo, legítimo, de recompensa" usada no caso PaySafe; a tabela completa das bases (incluindo referência e informação) está no resumo, como autoestudo. Para classificar, olhe o mecanismo: punição, prêmio, cargo, admiração ou saber técnico.` },

{ id: 'lid-q03', semana: 1, topico: 'Lentes sociológicas do poder', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Uma startup se apresenta como "flat": não há chefes, os squads escolhem livremente linguagem, arquitetura e ferramentas. Na semana
do lançamento, os investidores pedem a data antecipada, e a decisão chega pronta dos fundadores.</p>
<p>Considere as asserções:</p>
<p>I. Num squad que se declara "flat", ter autonomia para escolher a arquitetura do sistema não garante ao time voz sobre a decisão de lançar o produto.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. Segundo Ferreira (2024), citado em aula, estruturas puramente horizontais praticamente não existem: a horizontalidade costuma ficar
restrita ao nível operacional, e a hierarquia vertical é reimplantada quando surgem pressões de investidores ou de orçamento.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    `Correta. I é a síntese do slide 15 ("autonomia tática ≠ autonomia estratégica: o código é seu, a decisão de lançar não é") e II é exatamente o achado de Ferreira (2024) que explica por que isso acontece: a horizontalidade é só operacional e a hierarquia volta sob pressão.`,
    `Errada. As duas são verdadeiras, mas II não é um fato solto: ela é o motivo de I. É por a horizontalidade ser restrita ao operacional que a autonomia técnica não se estende à decisão estratégica.`,
    `Errada. II é verdadeira: está no slide 15 com essa formulação.`,
    `Errada. I é verdadeira; o cenário mostra isso, e o slide resume com "o código é seu, a decisão de lançar não é".`,
    `Errada. As duas estão nos slides da aula 1.`
  ],
  comentario: `Na asserção-razão, decida primeiro se cada frase é verdadeira; só depois pergunte se II explica I. Aqui II é a causa estrutural de I.` },

{ id: 'lid-q04', semana: 1, topico: 'Lentes sociológicas do poder', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>Numa software house, o gerente deixou de cobrar cada pessoa: o burndown e o número de tickets de cada dev ficam num painel
público, e a própria equipe passou a pressionar quem fecha menos tickets. Na mesma empresa, uma dev que tinha alertado sobre uma falha no
módulo de pagamentos acabou concordando com o deploy "para não causar problemas", e todos acham natural que a palavra da diretoria prevaleça
sobre a análise técnica. Enquanto isso, parte do time cumpre a daily formalmente, mas decide as questões técnicas num chat paralelo.</p>
<p>Avalie as afirmativas.</p>
<p>I. O painel público e a cobrança entre pares ilustram o que a aula, com base em Foucault, chamou de vigilância panóptica descentralizada: o
controle não desaparece, ele é transferido para o próprio grupo.</p>
<p>II. A dev que concorda com o deploy para "não causar problemas", aceitando como natural a lógica dominante, ilustra a violência simbólica
de Bourdieu: a dominação é aceita pelos próprios dominados.</p>
<p>III. Como Foucault e Bourdieu são teorias concorrentes, a análise deve escolher uma delas; Bourdieu é a mais adequada para explicar
resistências cotidianas como o chat paralelo, enquanto Foucault explica melhor a estabilidade das instituições.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `II, apenas.`, `I e III, apenas.`, `I, II e III.`, `I e II, apenas.`],
  correta: 4,
  comentarios: [
    `Errada. Deixa de fora II, que também está correta: concordar "para não causar problemas" é o exemplo de violência simbólica do slide 13.`,
    `Errada. Deixa de fora I, que descreve o slide 18: métricas públicas e dailies tornam o rendimento visível e o grupo passa a cobrar o integrante de menor rendimento.`,
    `Errada. III está errada duas vezes, então nenhuma combinação com ela serve.`,
    `Errada. III é falsa: o slide 30 diz que as teorias são complementares, não concorrentes, e inverte os papéis delas.`,
    `Correta. I e II reproduzem os slides 18 e 13. III é falsa: o slide 30 diz "complementares, não concorrentes", com Bourdieu (campo, habitus, dominação simbólica) explicando a estabilidade das instituições e Foucault (micropoder, disciplina, táticas locais) explicando conflitos, negociações e resistências cotidianas, como o chat paralelo (adaptação seletiva).`
  ],
  comentario: `Associe: Foucault = poder que circula em rede, disciplina, vigilância, resistências locais. Bourdieu = capital simbólico, campo, habitus, violência simbólica, estabilidade. A aula pede usar as duas juntas.` }
);

window.DATA.lideranca.questoes.push(
{ id: 'lid-q05', semana: 1, topico: 'Hierarquia saudável', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma empresa reorganizou a carreira do time que desenvolve o TAPI: agora há uma única trilha júnior → pleno → sênior → tech lead,
com <b>uma só vaga por degrau</b>, e só sobe quem "vencer" o colega do mesmo nível. Desde então os devs pararam de fazer pair programming,
escondem conhecimento de quem concorre à mesma vaga e surgiram "feudos" no código.</p>
<p>Segundo os quatro pilares de hierarquia saudável de Lindred Greer, apresentados em aula, qual pilar a reorganização violou?</p>`,
  alternativas: [
    `Liderança baseada em especialização: o problema é promover por tempo de casa, e a solução é exigir certificações técnicas a cada degrau.`,
    `Áreas de domínio e autonomia real: o problema é que os módulos do código não têm donos definidos.`,
    `Pirâmide, não escada: uma escada estreita cria competição direta por cada degrau e transforma o colega em concorrente; uma base ampla permite apoio mútuo e mentoria.`,
    `Reduzir a distância de poder: o problema é a falta de escuta ativa do CTO, que se resolve com 1-on-1s semanais.`,
    `Nenhum: segundo Greer, a própria hierarquia é o problema, e a solução é eliminar os níveis e tornar o time totalmente horizontal.`
  ],
  correta: 2,
  comentarios: [
    `Errada. O cenário não fala de critério de promoção (tempo de casa, autopromoção), e sim do <i>formato</i> da carreira: uma vaga por degrau.`,
    `Errada. Domínios claros reduzem disputas por território, mas a causa descrita é outra: a reorganização mudou a forma da hierarquia, não a divisão de módulos.`,
    `Correta. É o pilar 3 (slide 26): a escada estreita faz o colega deixar de ser aliado e virar concorrente, com feudos, sabotagem silenciosa e clima tóxico; a pirâmide de base ampla abre espaço para colaboração e mentoria sem que cada promoção exija eliminar alguém.`,
    `Errada. Escuta ativa e humildade epistêmica são o pilar 4, mas os sintomas (pair programming abandonado, conhecimento escondido entre pares) vêm da competição entre colegas, não da distância até o CTO.`,
    `Errada. Contradiz a frase central do slide 23: hierarquias não são o problema; hierarquias disfuncionais são. Além disso, a aula mostra que "horizontalidade total" praticamente não existe.`
  ],
  comentario: `Os quatro pilares (slides 24 a 28): especialização, áreas de domínio, pirâmide e não escada, reduzir a distância de poder. Ache o pilar pelo sintoma: competição entre pares = forma da estrutura.` },

{ id: 'lid-q06', semana: 1, topico: 'Fontes de poder', dificuldade: 'difícil', formato: 'assercao-razao',
  enunciado: `<p>A CEO de uma startup anuncia: "Aqui não queremos burocracia. A partir de hoje, sem código de conduta e sem canal de denúncia;
cada um resolve seus problemas diretamente com o seu líder."</p>
<p>Considere as asserções:</p>
<p>I. Ao eliminar o código de conduta e o canal de denúncia para dar "liberdade total" ao time, a startup tende a reduzir o risco de assédio
moral, já que deixam de existir regras rígidas que gerem medo.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. O excesso de regulação rígida sufoca a criatividade e a autonomia e gera uma cultura do medo, em que as pessoas preferem o silêncio a
arriscar denunciar irregularidades.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    `Errada. I é falsa, então não pode ser justificada por II.`,
    `Errada. I é falsa: a ausência de regras (anomia) favorece o assédio.`,
    `Errada. Inverte a avaliação: I é a falsa e II a verdadeira.`,
    `Correta. II descreve a hiperburocracia (slide 21) e é verdadeira. I é falsa: sem regras claras estamos na anomia, em que "tudo parece permitido", o poder dos chefes se expande sem limites e isso favorece o assédio moral, decisões arbitrárias e erosão da confiança. Tirar o canal de denúncia ainda elimina o que o slide aponta como parte do equilíbrio.`,
    `Errada. II é verdadeira; é a descrição do excesso de regras no slide 21.`
  ],
  comentario: `Os dois extremos levam ao silêncio por caminhos diferentes: a anomia concentra poder em quem já manda; a hiperburocracia gera medo. O equilíbrio do slide: regras claras de conduta + canais seguros de denúncia + diálogo aberto. A pegadinha é que II é verdadeira e "soa" como justificativa.` }
);

/* =====================================================================
   QUESTÕES — Semana 2 (team building, Lencioni, Pink, Sinek)
   ===================================================================== */
window.DATA.lideranca.questoes.push(
{ id: 'lid-q07', semana: 2, topico: 'Team building', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um grupo de cinco estudantes muito competentes desenvolve o TAPI. Cada um entrega sua parte com qualidade (DSL, compilador,
firmware, app da terapeuta e documentação), mas eles nunca combinaram um objetivo comum nem valores de trabalho. Na integração, a demo falha,
e cada um repete: "a minha parte funcionava".</p>
<p>À luz da aula de team building, qual é a melhor leitura da situação?</p>`,
  alternativas: [
    `O problema é só técnico (faltaram testes de integração); team building não se aplica, porque trata apenas de atividades lúdicas de integração.`,
    `Eles são um grupo, mas não um time: falta o alinhamento em torno de um objetivo comum, e o team building busca justamente envolver todos para alcançar objetivos comuns, com valores definidos e alguém que os guarde.`,
    `Eles já são um time, porque um time é a soma de competências individuais; falta apenas o líder cobrar mais de cada um.`,
    `A solução é premiar individualmente quem entregar a melhor parte, para aumentar a motivação de cada membro.`,
    `A solução é uma facilitação, entendida como uma atividade lúdica ao ar livre, já que reuniões de reflexão não fazem parte do team building.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Pode até faltar teste de integração, mas a aula define team building como construção de times (comunicação, confiança, objetivos comuns), não só jogos. E o sintoma "a minha parte funcionava" é de falta de objetivo compartilhado.`,
    `Correta. "Nem todo grupo de pessoas forma um time. É necessário que as pessoas estejam alinhadas em prol de um objetivo comum." Na dinâmica da bola no copo, cada grupo definiu objetivo comum, valores, nível de disciplina e uma pessoa guardiã dos valores; a aula cita que "o líder é um guardião de valores".`,
    `Errada. É exatamente o que a aula nega: competência individual sem objetivo comum não forma time. E centralizar a cobrança no líder é um sintoma de disfunção (fuga da responsabilidade).`,
    `Errada. Premiar o indivíduo reforça interesses pessoais acima do grupo, o sintoma da falta de atenção aos resultados; Lencioni sugere recompensas coletivas e baseadas no resultado do time.`,
    `Errada. Troca as definições: atividades são situações fora do contexto habitual (jogos, atividades ao ar livre); facilitações são reuniões para o grupo refletir de forma organizada sobre um desafio. As duas fazem parte do team building.`
  ],
  comentario: `Grupo ≠ time: o que transforma um no outro é o objetivo comum (mais valores e confiança). Guarde também a diferença entre atividades (lúdicas, fora do contexto) e facilitações (reuniões de reflexão).` },

{ id: 'lid-q08', semana: 2, topico: 'As 5 disfunções', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>No squad do TAPI, as reuniões sobre o tempo de escalada do alerta são francas: todos defendem abertamente suas posições, há
discordância e ninguém se cala. Ainda assim, ao fim de cada reunião ninguém sabe ao certo o que ficou decidido, a decisão demora sprints
para sair e, quando sai, o time muda de direção na sprint seguinte. Parte do time implementa a escalada aos 60 s e parte aos 90 s.</p>
<p>Segundo o modelo de Lencioni visto em aula, qual disfunção esses sintomas indicam e qual medida está entre as recomendadas para ela?</p>`,
  alternativas: [
    `Ausência de confiança; realizar exercícios de histórias pessoais e feedback 360º.`,
    `Medo do conflito; usar "mineradores" para trazer os problemas à tona.`,
    `Fuga da responsabilidade; fazer revisões regulares de progresso e oferecer recompensas coletivas.`,
    `Falta de atenção aos resultados; implantar gestão à vista com declaração pública de metas.`,
    `Falta de comprometimento; revisar as decisões ao final de cada reunião para garantir alinhamento e estabelecer prazos claros com cenários de contingência.`
  ],
  correta: 4,
  comentarios: [
    `Errada. Os sintomas de falta de confiança são esconder erros, evitar pedir ajuda e tentar impressionar; nada disso aparece. O time até debate abertamente.`,
    `Errada. O enunciado descarta essa disfunção: o conflito existe e é aberto. Medo do conflito apareceria como discussões evitadas e decisões superficiais.`,
    `Errada. Fuga da responsabilidade é perder prazos sem responsáveis claros e deixar a cobrança para o líder. Aqui o problema vem antes: nem há uma decisão clara para cobrar.`,
    `Errada. Seria o caso se o time colocasse interesses pessoais acima do grupo ou não celebrasse resultados; o sintoma descrito é indecisão e mudança de rumo.`,
    `Correta. Demora para decidir, membros desorientados quanto aos objetivos e mudanças frequentes de direção são os sinais de falta de comprometimento no slide. As medidas indicadas incluem revisar decisões ao fim das reuniões, prazos claros e análise de cenários de contingência (e a "terapia de exposição ao baixo risco").`
  ],
  comentario: `Pelo sintoma: esconder erros → confiança; evitar discussão → conflito; não decidir/mudar de rumo → comprometimento; ninguém cobra ninguém → responsabilidade; o eu acima do nós → resultados.` }
);

window.DATA.lideranca.questoes.push(
{ id: 'lid-q09', semana: 2, topico: 'As 5 disfunções', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Depois de preencher o assessment da aula, a tech lead de um squad do TAPI quer agir conforme o <b>papel do líder</b> que os slides
atribuem a cada disfunção de Lencioni. Ela anota três intenções:</p>
<p>I. Diante da falta de confiança, demonstrar vulnerabilidade de forma genuína, por exemplo admitindo na retrospectiva um erro próprio no
desenho do bytecode, para encorajar o time a fazer o mesmo.</p>
<p>II. Diante da fuga da responsabilidade, concentrar em si toda a cobrança de prazos, para que os colegas não precisem se cobrar entre si e
o clima seja preservado.</p>
<p>III. Diante do medo do conflito, moderar as discussões de forma construtiva, sem interrompê-las nem evitá-las, e garantir que todas as
vozes sejam ouvidas.</p>
<p>Está de acordo com o papel do líder apresentado em aula o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `II, apenas.`, `I e III, apenas.`, `II e III, apenas.`, `I, II e III.`],
  correta: 2,
  comentarios: [
    `Errada. III também está de acordo com o slide do medo do conflito.`,
    `Errada. II é justamente a única que contraria o slide.`,
    `Correta. I e III reproduzem o papel do líder nos slides de falta de confiança e de medo do conflito. II é o oposto do recomendado para a fuga da responsabilidade: o líder deve tornar a responsabilização uma prática coletiva e estimular os membros a se cobrarem mutuamente, evitando centralizar essa função.`,
    `Errada. Inclui II, que contraria o slide, e deixa de fora I, que está correta.`,
    `Errada. II é falsa: "cobrança de responsabilidades delegada ao líder" aparece no slide como um <i>sintoma</i> da fuga da responsabilidade, não como solução.`
  ],
  comentario: `Pegadinha clássica: o que parece "proteger o clima" (o líder cobra tudo sozinho) é exatamente um sinal de disfunção. Em Lencioni, a cobrança madura é entre pares.` },

{ id: 'lid-q10', semana: 2, topico: 'As 5 disfunções', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>No squad do TAPI aparecem, ao mesmo tempo, três sintomas:</p>
<ul>
<li>devs escondem os bugs que introduziram no compilador e evitam pedir ajuda;</li>
<li>nas reuniões de arquitetura, ninguém contesta a proposta da pessoa mais experiente, e as decisões saem superficiais;</li>
<li>cada um capricha na própria entrega individual, e o protótipo integrado não roda na demo.</li>
</ul>
<p>A tech lead só tem fôlego para uma intervenção nesta sprint. Considerando a lógica do modelo de Lencioni apresentado em aula, por onde
ela deve começar?</p>`,
  alternativas: [
    `Pela falta de confiança, com exercícios de histórias pessoais e a líder demonstrando vulnerabilidade, porque os níveis de cima (conflito, comprometimento, responsabilidade e resultados) se apoiam nessa base.`,
    `Pela falta de atenção aos resultados, com gestão à vista e metas públicas, porque é o sintoma mais visível para a terapeuta e, resolvido o topo, os demais se ajustam.`,
    `Pelo medo do conflito, com "mineradores" e "permissão em tempo real", porque o conflito produtivo é a base da pirâmide.`,
    `Pela fuga da responsabilidade, com a tech lead passando a cobrar pessoalmente cada entrega, porque falta de cobrança é a causa comum aos três sintomas.`,
    `Por uma única partida de bola no copo, porque as cinco disfunções são independentes e uma atividade lúdica resolve todas ao mesmo tempo.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Os três sintomas são, de baixo para cima, falta de confiança, medo do conflito e falta de atenção aos resultados. No modelo de Lencioni, as disfunções se empilham como uma pirâmide e a confiança é a base (a aula concluiu que a dinâmica contribui "na obtenção da confiança, que é a base de um time"). Sem confiança, ninguém expõe erros nem contesta ideias, e o resto não se sustenta.`,
    `Errada. Começar pelo topo trata o sintoma mais visível, mas os níveis de cima dependem dos de baixo: sem confiança e debate, metas públicas viram mais uma fonte de medo.`,
    `Errada. As ferramentas são de fato as do medo do conflito, mas a base da pirâmide é a confiança; conflito produtivo só acontece entre pessoas que confiam umas nas outras.`,
    `Errada duas vezes: a responsabilidade não é a base, e centralizar a cobrança no líder é ela mesma um sintoma de disfunção.`,
    `Errada. As disfunções não são independentes (formam uma pirâmide), e team building não se reduz a uma atividade lúdica: precisa partir da disfunção principal do time, como pedia o exercício da aula.`
  ],
  comentario: `Quando vários sintomas aparecem juntos, ache o nível mais baixo comprometido e comece por ele. Ordem de baixo para cima: confiança → conflito → comprometimento → responsabilidade → resultados.` },

{ id: 'lid-q11', semana: 2, topico: 'Motivação e propósito', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Para acelerar a correção de bugs no compilador da DSL do TAPI, tarefa que exige investigar causas desconhecidas e criar soluções
novas, a coordenação propõe um bônus fixo <b>por bug fechado</b>.</p>
<p>Com base no autoestudo sobre Daniel Pink (<i>Drive</i>), qual avaliação da proposta é a mais adequada?</p>`,
  alternativas: [
    `É adequada, porque recompensas externas aumentam o desempenho em qualquer tipo de tarefa.`,
    `Tende a ser contraproducente: é uma recompensa "se-então" (motivação 2.0) aplicada a uma tarefa heurística, o que estreita o foco e pode reduzir a criatividade, incentivando correções rasas; Pink sugere pagar de forma justa e investir em autonomia, maestria e propósito.`,
    `É adequada, porque corrigir bugs de compilador é uma tarefa algorítmica, em que recompensas "se-então" funcionam bem.`,
    `É inadequada, porque Pink recomenda eliminar qualquer remuneração variável e fixa, para que apenas a motivação intrínseca atue.`,
    `Seria melhor trocar o bônus por uma punição para cada bug reaberto, pois punir é o mecanismo central da motivação 3.0.`
  ],
  correta: 1,
  comentarios: [
    `Errada. É a premissa da motivação 2.0 que Pink questiona: em tarefas que exigem criatividade, prêmios condicionados podem piorar o desempenho.`,
    `Correta. A tarefa é heurística (exige experimentar e criar). Para Pink, recompensas "se-então" funcionam melhor em tarefas algorítmicas e podem atrapalhar nas heurísticas. A proposta ainda incentiva fechar bugs fáceis e de forma superficial. O caminho é tirar o dinheiro da mesa com pagamento justo e cuidar de autonomia, maestria e propósito.`,
    `Errada. O enunciado descreve a tarefa como investigar causas desconhecidas e criar soluções novas, que é a definição de tarefa heurística, não algorítmica (seguir um roteiro conhecido até um resultado previsível).`,
    `Errada. Pink não propõe deixar de pagar; propõe pagar de forma justa e suficiente para que o dinheiro deixe de ser o assunto.`,
    `Errada. Recompensa e punição ("cenoura e chicote") são juntas a motivação 2.0. A 3.0 é intrínseca: autonomia, maestria e propósito.`
  ],
  comentario: `Pink não está nos slides da aula 2; o conteúdo vem do autoestudo indicado. Primeiro classifique a tarefa (algorítmica × heurística), depois o tipo de motivação (2.0 extrínseca × 3.0 intrínseca).` },

{ id: 'lid-q12', semana: 2, topico: 'Motivação e propósito', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>O squad prepara o pitch do TAPI para um grupo de terapeutas ocupacionais e decide abrir com: "Acreditamos que toda pessoa tem o
direito de conduzir a própria rotina". Em seguida explica como a terapeuta desenha cada passo junto com o paciente e, só no fim, mostra o
dispositivo com luz, som e botão.</p>
<p>Considere as asserções, com base no autoestudo sobre Simon Sinek (<i>Start with Why</i>):</p>
<p>I. A sequência do pitch segue o Golden Circle de Sinek, comunicando de dentro para fora: por quê → como → o quê.</p>
<p style="text-align:center"><b>PORQUE</b></p>
<p>II. Para Sinek, o "o quê" é a camada ligada à parte emocional da decisão, que gera confiança e lealdade, enquanto o "por quê" se liga à
parte racional e analítica.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 2,
  comentarios: [
    `Errada. II é falsa (inverte as camadas), então não pode justificar I.`,
    `Errada. II é falsa; não basta I ser verdadeira.`,
    `Correta. I é verdadeira: o pitch começa pelo propósito (por quê), passa pelo processo (como) e termina no produto (o quê). II é falsa porque inverte Sinek: ele associa o "o quê" à parte racional da decisão e o "por quê" (e o "como") à parte emocional, que move confiança e lealdade.`,
    `Errada. I é verdadeira; é a ordem de dentro para fora do Golden Circle.`,
    `Errada. I é verdadeira.`
  ],
  comentario: `Sinek não está nos slides da aula 2; o conteúdo vem do autoestudo indicado. Golden Circle, de dentro para fora: por quê (propósito) → como (processo, valores) → o quê (produto). A tese: as pessoas não compram o que você faz, compram por que você faz.` }
);
