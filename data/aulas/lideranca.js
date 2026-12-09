// data/aulas/lideranca.js — carregado depois de data/lideranca.js
// Deck da matéria inteira (uma aula por semana), resumo rápido e glossário.
window.DATA.lideranca.aulas = [];

/* =====================================================================
   AULA 1 — Poder, hierarquia e o caso Challenger
   ===================================================================== */
window.DATA.lideranca.aulas.push({
  semana: 1,
  titulo: 'Poder, hierarquia e o caso Challenger',
  resumo: {
    pontos: [
      'Challenger (28/01/1986): o O-ring perde elasticidade perto de 0 °C; os engenheiros alertaram e foram excluídos da decisão. A causa que a aula cobra é a <b>estrutura de poder</b>.',
      'Inversão do ônus da prova: de "prove que é seguro lançar" para "prove que não é seguro"; em TI, "a gente corrige em produção".',
      'Foucault: o poder circula em rede (microfísica); vigilância panóptica descentralizada entre pares. Bourdieu: capital simbólico, violência simbólica (aceita pelo dominado), campo e habitus.',
      'Gestão horizontal é horizontal só no operacional: autonomia tática ≠ estratégica (Ferreira, 2024); três contradições do ágil (Adorno); pop management.',
      'Bases de poder: legítimo, recompensa, coercitivo, referência, especialista (competência) e informação. O poder de competência só funciona com segurança psicológica.',
      'Anomia e hiperburocracia levam ao mesmo silêncio; o equilíbrio é regra clara + canal seguro de denúncia + diálogo aberto.',
      'Quatro pilares de Greer: liderança por especialização, domínios com autonomia real, pirâmide e não escada, reduzir a distância de poder.',
      'Tech lead ético: identificar o poder em jogo, documentar o risco, escalar por canais formais, não excluir a equipe técnica, recusar assinar, negociar com dados.'
    ],
    chave: 'O Challenger não foi só um bug: foi uma falha de poder, em que o ônus da prova passou de quem queria lançar para quem alertava o risco, e quem sabia foi excluído da decisão.',
    pegadinha: 'Confundir violência simbólica (o dominado aceita a dominação como natural) com coerção, ou ler o pilar 4 de Greer como "o líder recua e o time decide o risco sozinho".'
  },
  slides: [
    { titulo: 'Sistemas não falham só por bugs, mas pelas relações de poder da equipe',
      html: `
<div class="card navy" data-s="1"><span class="lbl">Desafio inicial</span>Seu sistema entra em produção amanhã. Na véspera, você acha uma falha crítica. O gestor diz: "sobe assim mesmo". Quem tem o poder de parar o lançamento? E quem <b>deveria</b> ter?</div>
<div class="flow" data-s="2">
<div class="card">Estrutura de poder</div><span class="arr">→</span><div class="card">Ruptura na comunicação</div><span class="arr">→</span><div class="card hl">Catástrofe do sistema</div>
</div>
<p data-s="3"><b>28 de janeiro de 1986:</b> o Challenger explode 73 segundos após o lançamento e mata os sete tripulantes. Os engenheiros já sabiam do risco e foram silenciados pela hierarquia.</p>` },

    { deck: 'lid-d-challenger' },

    { titulo: 'Para Foucault, o poder não fica no topo: circula em rede',
      html: `
<div class="card" data-s="1"><span class="lbl">Microfísica do poder</span>O poder não pertence a alguém: circula como uma rede capilar de relações cotidianas.</div>
<div class="card" data-s="2"><span class="lbl">No Challenger</span>Não foi só Lawrence Mulloy. Foi uma atmosfera de medo, jargões de intimidação e discursos que tornaram ilegítimo o alerta dos engenheiros.</div>
<div class="card hl" data-s="3"><span class="lbl">Silenciamento como dispositivo disciplinar</span>Excluir os engenheiros da reunião final usou o espaço e a exclusão como poder para produzir um <b>"regime de verdade"</b>: era seguro porque a papelada dizia que era.</div>` },

    { titulo: 'Bourdieu explica por que o dominado aceita a dominação',
      html: `
<div class="rows">
<div class="row" data-s="1"><b>Capital simbólico</b><span>prestígio que dá autoridade à palavra: a NASA tornou o saber dos engenheiros "menos legítimo" que a palavra dos executivos</span></div>
<div class="row" data-s="2"><b>Violência simbólica</b><span>dominação aceita pelos dominados: alguns engenheiros concordaram para não "causar problemas"</span></div>
<div class="row" data-s="3"><b>Campo e habitus</b><span>regras tácitas faziam o alinhamento com a gestão parecer natural; o habitus dos engenheiros (dizer a verdade técnica) colidiu com elas</span></div>
</div>
<div class="trap" data-s="4"><h4>Violência simbólica não é ameaça</h4><p>A marca é a <b>aceitação</b>: o dev que defende sozinho as horas extras não pagas como "parte da cultura".</p></div>
<p data-s="5"><b>Complementares</b> (Cappelle, Melo e Brito, 2005): Bourdieu explica a <b>estabilidade</b> das instituições; Foucault, os <b>conflitos e resistências</b> do dia a dia.</p>` },

    { titulo: 'A gestão "horizontal" costuma ser horizontal só no nível operacional',
      html: `
<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">O discurso</span>squads autônomos, organograma flat, todos com voz igual</div>
<div class="card navy" data-s="2"><span class="lbl">A realidade (Ferreira, 2024)</span>sob pressão de investidor ou orçamento, a hierarquia vertical volta de cima</div>
</div>
<p class="big" data-s="3">autonomia tática ≠ autonomia estratégica</p>
<div class="rows" data-s="4">
<div class="row"><b>Horizontalidade híbrida</b><span>código com o time; negócio e orçamento com os fundadores</span></div>
<div class="row"><b>Sobrecarga de papéis</b><span>uma pessoa é dev, Scrum Master e PO sem ganhar por isso</span></div>
<div class="row"><b>Fragilização dos vínculos</b><span>estética descontraída com pejotização e informalidade</span></div>
</div>
<p data-s="5">As três contradições vêm da dialética negativa de Adorno: "quebrar o invólucro" do discurso dominante. "O código é seu; a decisão de lançar não é."</p>` },

    { titulo: 'Sem chefe à vista, o controle se disfarça de estética e se espalha entre pares',
      html: `
<div class="card" data-s="1"><span class="lbl">Pop management</span>Importação acrítica do Vale do Silício (hoodie, puff, cerveja na sexta). "Vestir a camisa" e "somos uma família" obtêm cooperação afetiva e <b>ocultam conflitos</b> entre colaboradores e acionistas.</div>
<div class="card" data-s="2"><span class="lbl">Vigilância entre pares</span>No Scrum, o chefe fiscalizador some, mas o controle passa ao grupo: métricas públicas e dailies expõem quem rende menos, e o time pressiona. Mais eficiente e mais pesado.</div>
<div class="card hl" data-s="3"><span class="lbl">Vigilância panóptica descentralizada</span>Sem observador central: sistemas, gestores, colegas, métricas e a própria pessoa vigiam. Cada um vigia todos; todos vigiam cada um.</div>
<p data-s="4">Num squad do TAPI, um ranking de commits projetado na daily vira esse panóptico. A pergunta não é abolir métricas, e sim para que servem e quem as usa contra quem.</p>` },

    { titulo: 'O poder nas organizações vem de várias fontes além do cargo',
      html: `
<table class="tbl">
<tr><th>Base</th><th>De onde vem</th><th>Num squad</th></tr>
<tr data-s="1"><td><b>Legítimo</b></td><td>do cargo</td><td>a CTO define o prazo porque é a CTO</td></tr>
<tr data-s="1"><td><b>Recompensa</b></td><td>dar algo desejado</td><td>"quem fechar a sprint, indico para promoção"</td></tr>
<tr data-s="1"><td><b>Coercitivo</b></td><td>punir</td><td>"se não subir hoje, sai do projeto"</td></tr>
<tr data-s="2"><td><b>Referência</b></td><td>admiração pela pessoa</td><td>a dev admirada propõe uma convenção e todos seguem</td></tr>
<tr data-s="2"><td><b>Especialista</b></td><td>saber técnico reconhecido</td><td>o sênior diz "isso trava em produção" e o time ouve</td></tr>
<tr data-s="2"><td><b>Informação</b></td><td>o conteúdo convence por si</td><td>um log mostrando a falha convence, venha de quem vier</td></tr>
</table>
<div class="trap" data-s="3"><h4>Especialista ≠ informação; legítimo ≠ justo</h4><p>Especialista: confio em <b>quem</b> fala. Informação: o <b>conteúdo</b> convence. Legítimo é o poder do cargo, não o "correto".</p></div>
<p data-s="4">Slides: Soto (2002) e French e Raven. A lista completa (1959; informação em 1965) vem do autoestudo.</p>` },

    { titulo: 'O poder de competência só funciona onde há segurança psicológica',
      html: `
<div class="card" data-s="1"><span class="lbl">O que é</span>Poder que nasce do domínio técnico, reconhecido pelos pares como legítimo <b>independentemente do cargo</b>. Em times de tecnologia, costuma ser a fonte mais influente.</div>
<div class="card navy" data-s="2"><span class="lbl">A condição</span>Só é exercido se a pessoa puder falar <b>sem medo de retaliação</b>.</div>
<div class="key" data-s="3">No Challenger, os engenheiros tinham competência de sobra; faltou o ambiente para que ela valesse. Competência sem voz não para um lançamento.</div>` },

    { titulo: 'Regras de menos e regras demais produzem o mesmo silêncio',
      html: `
<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Anomia: sem regras</span>"Tudo parece permitido": o poder dos chefes se expande sem limite. Favorece assédio, arbitrariedade e erosão da confiança.</div>
<div class="card" data-s="2"><span class="lbl">Hiperburocracia: regras demais</span>Regulação rígida sufoca criatividade e autonomia e cria cultura do medo: melhor calar do que denunciar.</div>
</div>
<div class="card hl" data-s="3"><span class="lbl">Equilíbrio funcional</span>regras claras de conduta + canais seguros de denúncia + diálogo aberto = o risco técnico pode ser dito sem medo</div>
<div class="trap" data-s="4"><h4>Falta de regra não liberta</h4><p>Ela concentra poder em quem já manda. Os dois extremos chegam ao silêncio por caminhos diferentes.</p></div>` },

    { titulo: 'O assédio moral em TI costuma ser sutil, não escancarado',
      html: `
<p data-s="1">A cultura do medo, em que discordar tecnicamente gera retaliação, transferência ou demissão, destrói a inovação antes de qualquer código (Martiningo Filho e Siqueira, 2008).</p>
<div class="grid g3">
<div class="card" data-s="2"><span class="lbl">Silêncio estratégico</span>quem conhece o risco cala para não ser rotulado de "problemático"</div>
<div class="card" data-s="3"><span class="lbl">Desengajamento gradual</span>decisões técnicas sempre ignoradas levam a burnout silencioso e turnover</div>
<div class="card" data-s="4"><span class="lbl">Normalização da sobrecarga</span>horas extras não pagas, acúmulo de funções e prazos irreais aceitos como "cultura": violência simbólica naturalizada</div>
</div>` },

    { titulo: 'Hierarquias não são o problema; hierarquias disfuncionais são',
      html: `
<p data-s="1">Lindred Greer (UC Berkeley) propõe quatro pilares para uma hierarquia saudável:</p>
<div class="rows">
<div class="row" data-s="2"><b>1. Liderança por especialização</b><span>autoridade a quem tem competência real e sabe lidar com pessoas, não por tempo de casa ou dominância</span></div>
<div class="row" data-s="3"><b>2. Domínios com autonomia real</b><span>cada um decide na sua área (banco, segurança, front) com um líder coordenando o todo</span></div>
<div class="row" data-s="4"><b>3. Pirâmide, não escada</b><span>base larga com apoio entre pares; escada estreita cria feudos e sabotagem</span></div>
<div class="row" data-s="5"><b>4. Reduzir a distância de poder</b><span><b>um passo atrás</b> (escuta ativa) e <b>um passo à frente</b> (assumir a decisão difícil)</span></div>
</div>
<div class="trap" data-s="6"><h4>O pilar 4 tem duas metades</h4><p>Reduzir distância não é o líder sumir nem terceirizar o risco ao time: ele recua para ouvir <b>e</b> avança para assumir a escolha.</p></div>` },

    { titulo: 'Clareza, justiça, voz e bem-estar são as quatro chaves do autoestudo',
      html: `
<table class="tbl">
<tr><th>Chave</th><th>Leitura didática</th><th>Conversa com</th></tr>
<tr data-s="1"><td><b>Clareza</b></td><td>todos sabem quem decide o quê e com que critério</td><td>pilar 2; antídoto da anomia</td></tr>
<tr data-s="2"><td><b>Justiça</b></td><td>posições e recompensas por critérios conhecidos e iguais</td><td>pilares 1 e 3</td></tr>
<tr data-s="3"><td><b>Voz</b></td><td>qualquer um aponta risco sem retaliação</td><td>pilar 4; canais seguros</td></tr>
<tr data-s="4"><td><b>Bem-estar</b></td><td>a estrutura não vive de sobrecarga, medo ou assédio</td><td>prevenção do assédio moral</td></tr>
</table>
<div class="card hl" data-s="5"><span class="lbl">Não misture as listas</span>"Quatro pilares" dos slides = especialização · domínios · pirâmide · distância de poder. "Clareza, justiça, voz, bem-estar" = material de autoestudo.</div>` },

    { titulo: 'Na liderança participativa, o gestor define o quê e o porquê; o time, o como',
      html: `
<p data-s="1">Não é consenso absoluto nem ausência de hierarquia: é incluir de verdade o time nas decisões que afetam seu trabalho. Traz mais engajamento, menos turnover e decisões melhores (Ayesuwa e Okwuokei, 2023).</p>
<ol class="steps">
<li data-s="2"><b>Feedbacks estruturados e frequentes:</b> 1:1s em que se sinaliza risco técnico e interpessoal sem julgamento.</li>
<li data-s="3"><b>Canais seguros de denúncia:</b> ouvidoria independente e política antirretaliação.</li>
<li data-s="4"><b>Decisões bottom-up sobre o técnico:</b> quem vive o código decide sobre o código.</li>
</ol>` },

    { titulo: 'Quando a voz é ignorada, a resistência aparece de quatro formas',
      html: `
<div class="rows">
<div class="row" data-s="1"><b>1. Redes informais</b><span>chats laterais, pair programming não oficial: o saber circula fora dos canais formais</span></div>
<div class="row" data-s="2"><b>2. Adaptação seletiva</b><span>cumpre a norma no papel e adapta o processo real ("fazemos a daily, mas decidimos no Slack")</span></div>
<div class="row" data-s="3"><b>3. Resistência silenciosa</b><span>desengajamento, pedido de transferência, turnover</span></div>
<div class="row" data-s="4"><b>4. Contestação ativa</b><span>questionar prazos irreais, <b>documentar riscos formalmente</b>, usar canais de escalada</span></div>
</div>
<p data-s="5">Só a quarta protege o sistema às claras, e é ela que o checklist do tech lead ético transforma em método.</p>` },

    { titulo: 'No caso PaySafe, "corrigimos em produção" é o Challenger em versão fintech',
      html: `
<div class="card navy" data-s="1"><span class="lbl">Caso</span>A 24 h do go-live de um gateway de pagamentos que garante a sobrevivência da startup, a dev sênior de segurança acha um <b>buffer overflow</b> na biblioteca de criptografia sob alto tráfego. Corrigir exige 3 semanas. CFO e PO: "Se cancelarmos, a empresa fecha. Subam e corrigimos em produção."</div>
<div class="quiz" data-s="2"><p class="q">Que bases de poder estão em jogo, e qual é o paralelo com 1986?</p>
<p class="r" data-s="3"><b>Poder legítimo</b> (o cargo de CFO e PO) somado a <b>pressão coercitiva</b> sobre o time. O paralelo: o ônus da prova passou para quem achou o risco.</p></div>
<div class="key" data-s="4">O tech lead ético documenta o risco, escala por canais formais, não exclui a equipe técnica, recusa assinar o que não é seguro e negocia prazo com dados. Allan McDonald recusou-se a assinar.</div>` }
  ]
});

/* =====================================================================
   AULA 2 — Team building, as 5 disfunções, Pink e Sinek
   ===================================================================== */
window.DATA.lideranca.aulas.push({
  semana: 2,
  titulo: 'Team building, as 5 disfunções e o que motiva um time',
  resumo: {
    pontos: [
      'Team building: fortalecer os laços para que o grupo alcance objetivos comuns. Benefícios: comunicação, motivação, confiança, produtividade, alta performance.',
      '<b>Atividades</b> tiram o time do contexto habitual (jogos, música, ar livre); <b>facilitações</b> são reuniões para refletir com método sobre um desafio.',
      'Nem todo grupo é time (seleção de 1994 × 2006): falta objetivo comum. "O líder é um guardião de valores."',
      'Lencioni, de baixo para cima: ausência de confiança, medo do conflito, falta de comprometimento, fuga da responsabilidade, falta de atenção aos resultados.',
      'Papel do líder: mostrar vulnerabilidade; moderar o conflito sem evitá-lo; dar clareza às decisões; tornar a cobrança coletiva; ser exemplo de foco no resultado do time.',
      'Pink: motivação 1.0 (sobrevivência), 2.0 (recompensa e punição) e 3.0 (intrínseca: autonomia, maestria e propósito). Recompensa "se-então" atrapalha tarefas heurísticas.',
      'Sinek (Golden Circle): quem inspira comunica de dentro para fora, por quê → como → o quê.'
    ],
    chave: 'Sem confiança não há conflito produtivo; sem conflito não há comprometimento; sem comprometimento ninguém se cobra; sem cobrança cada um olha o próprio resultado. Trate primeiro a disfunção mais baixa.',
    pegadinha: 'Achar que o remédio da fuga da responsabilidade é o líder cobrar mais forte: é fazer os pares se cobrarem, sem centralizar no líder.'
  },
  slides: [
    { titulo: 'Um grupo começa a virar time quando define junto um objetivo comum',
      html: `
<div class="split">
<div class="card" data-s="1"><span class="lbl">Antes de jogar, cada grupo definiu</span>objetivo comum ("sonho") · valores do time · nível de disciplina · uma pessoa guardiã dos valores · a estratégia</div>
<div class="card" data-s="2"><span class="lbl">Bola no copo</span>a 1 m da caneca, 2 chances por pessoa, 2 pontos por acerto. Vence quem acertar mais em 10 min, ou quem terminar antes com <b>todos</b> tendo ao menos um acerto.</div>
</div>
<p data-s="3">A regra premia o time que garante a participação de cada um, não só o melhor arremessador.</p>
<div class="card hl" data-s="4"><span class="lbl">Leitura da aula</span>O grupo construiu relações eficazes, respondeu rápido a mudanças e conflitos e viu a necessidade de objetivos compartilhados. Isso gera <b>confiança, a base de um time</b>.</div>` },

    { titulo: 'No rúgbi, o scrum faz o time avançar como um bloco',
      html: `
<div class="grid g3">
<div class="card" data-s="1"><span class="lbl">Retomar a bola em disputa</span>os blocos se agrupam e empurram juntos enquanto a bola é disputada</div>
<div class="card" data-s="2"><span class="lbl">Premiar a equipe não infratora</span>quem não cometeu a falta introduz a bola e mantém a vantagem</div>
<div class="card" data-s="3"><span class="lbl">Gerar pressão e espaço</span>um scrum forte empurra o adversário e abre campo para os jogadores de linha</div>
</div>
<p data-s="4">A metáfora que dá nome ao método ágil: ninguém avança sozinho; o bloco inteiro empurra na mesma direção.</p>` },

    { titulo: 'Team building fortalece laços para que o grupo alcance objetivos comuns',
      html: `
<div class="card navy" data-s="1"><span class="lbl">Definição</span>Processo de fortalecer os laços entre os membros para melhorar comunicação, integração, desempenho, trabalho em equipe e liderança, envolvendo todos para alcançar <b>objetivos comuns</b>.</div>
<p data-s="2"><b>Benefícios:</b> melhor comunicação · mais motivação · mais confiança · mais produtividade · equipes de alta performance.</p>
<div class="trap" data-s="3"><h4>Retrospectiva é facilitação</h4><p>Uma reunião para o squad discutir, com método, por que a integração do compilador com o módulo de controle atrasou é <b>facilitação</b>. <b>Atividade</b> é o que tira o time do contexto habitual, como o jogo da bola no copo.</p></div>` },

    { deck: 'lid-d-lencioni' },

    { titulo: 'Cada disfunção nasce da que está embaixo dela',
      html: `
<div class="flow">
<div class="card" data-s="1"><span class="lbl">1</span>sem <b>confiança</b>, ninguém se expõe</div><span class="arr" data-s="2">→</span>
<div class="card" data-s="2"><span class="lbl">2</span>quem não se expõe <b>evita o conflito</b></div><span class="arr" data-s="3">→</span>
<div class="card" data-s="3"><span class="lbl">3</span>quem não debateu <b>não se compromete</b></div><span class="arr" data-s="4">→</span>
<div class="card" data-s="4"><span class="lbl">4</span>quem não se comprometeu <b>não aceita cobrança</b></div><span class="arr" data-s="5">→</span>
<div class="card" data-s="5"><span class="lbl">5</span>sem cobrança, cada um olha <b>o próprio resultado</b></div>
</div>
<div class="key" data-s="6">Para diagnosticar, ataque a disfunção mais baixa que aparecer: metas públicas (nível 5) rendem pouco num time em que ninguém admite que não entendeu a tarefa (nível 1).</div>` },

    { titulo: 'Cada disfunção tem um rótulo no livro e uma técnica que a denuncia',
      html: `
<table class="tbl">
<tr><th>Disfunção</th><th>Rótulo no livro</th><th>Técnica dos slides</th></tr>
<tr data-s="1"><td>1. Ausência de confiança</td><td>invulnerabilidade</td><td>histórias pessoais, perfis, feedback 360°, exercício de eficiência da equipe</td></tr>
<tr data-s="2"><td>2. Medo do conflito</td><td>harmonia artificial</td><td>"mineradores" de conflito, "permissão em tempo real"</td></tr>
<tr data-s="3"><td>3. Falta de comprometimento</td><td>ambiguidade</td><td>revisar decisões no fim da reunião, prazos claros, "terapia de exposição ao baixo risco"</td></tr>
<tr data-s="4"><td>4. Fuga da responsabilidade</td><td>padrões baixos</td><td>padrões claros, revisões de progresso, recompensas coletivas</td></tr>
<tr data-s="5"><td>5. Falta de atenção aos resultados</td><td>status e ego</td><td>gestão à vista com metas públicas, recompensa por resultado</td></tr>
</table>
<p data-s="6">Os rótulos vêm do livro de Lencioni (<i>Os 5 desafios das equipes</i>), não dos slides; servem para reconhecer a disfunção quando aparece com esse nome.</p>` },

    { titulo: 'Harmonia sem debate é sintoma, e cobrança só do líder também',
      html: `
<div class="quiz"><p class="q">Na reunião de arquitetura do squad, ninguém discorda da proposta do tech lead. Depois, no chat lateral, todos a criticam. Que disfunção é, e o que o líder faz?</p>
<p class="r" data-s="2"><b>Medo do conflito</b> (harmonia artificial). O líder modera o debate <b>sem interromper nem evitar</b>, garante que todas as vozes sejam ouvidas e usa "mineradores" e "permissão em tempo real".</p></div>
<div class="trap" data-s="3"><h4>Fuga da responsabilidade</h4><p>Se o sintoma é "a cobrança fica com o líder", o remédio é os pares se cobrarem, e não o líder cobrar mais forte.</p></div>` },

    { titulo: 'Para Pink, a motivação 3.0 troca a cenoura e o chicote pelo impulso interno',
      html: `
<div class="rows">
<div class="row" data-s="1"><b>Motivação 1.0</b><span>sobrevivência: impulsos biológicos (comer, abrigar-se, reproduzir)</span></div>
<div class="row" data-s="2"><b>Motivação 2.0</b><span>recompensa e punição, "cenoura e chicote": "se fizer X, ganha Y"</span></div>
<div class="row" data-s="3"><b>Motivação 3.0</b><span>intrínseca: dirigir a própria vida, melhorar no que importa, fazer parte de algo maior</span></div>
</div>
<p data-s="4">Daniel Pink, <i>Drive</i> (2009), conteúdo do autoestudo. Ele organiza a história da motivação como versões de um sistema operacional.</p>` },

    { titulo: 'Recompensa "se-então" ajuda na tarefa algorítmica e atrapalha na heurística',
      html: `
<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Algorítmica</span>roteiro conhecido, resultado previsível: aplicar a mesma migração em 50 tabelas. Recompensa "se-então" tende a funcionar.</div>
<div class="card navy" data-s="2"><span class="lbl">Heurística</span>exige experimentar e criar: desenhar a gramática da DSL de rotinas, depurar um travamento intermitente. O prêmio estreita o foco e reduz a criatividade.</div>
</div>
<p data-s="3">Pink ilustra com experimentos do "problema da vela": com prêmio condicionado, quem precisava pensar fora do óbvio ficou mais lento.</p>
<div class="card hl" data-s="4"><span class="lbl">Então não pagar?</span>Não: pagar de forma justa e suficiente para <b>tirar o dinheiro da mesa</b>, e então cuidar da motivação intrínseca.</div>` },

    { titulo: 'Autonomia, maestria e propósito sustentam a motivação 3.0',
      html: `
<div class="grid g3">
<div class="card" data-s="1"><span class="lbl">Autonomia</span>controle sobre a tarefa, o tempo, a técnica e a equipe</div>
<div class="card" data-s="2"><span class="lbl">Maestria</span>ficar cada vez melhor em algo que importa: caminho sem fim, que exige esforço</div>
<div class="card" data-s="3"><span class="lbl">Propósito</span>trabalhar a serviço de algo maior que si mesmo</div>
</div>
<div class="trap" data-s="4"><h4>Autonomia não é fazer o que quiser</h4><p>Lembre de Ferreira: autonomia <b>tática</b> ≠ estratégica. O time decide o "como"; o "o quê" e o "por quê" se definem com a liderança.</p></div>
<div class="card hl" data-s="5"><span class="lbl">No TAPI</span>Bônus "por bug fechado" no compilador é motivação 2.0 em tarefa heurística: gera correções rasas e disputa por bugs fáceis. Melhor: autonomia na abordagem, espaço para aprender e o propósito de uma pessoa que volta a se vestir sozinha.</div>` },

    { titulo: 'Para Sinek, quem inspira comunica de dentro para fora',
      html: `
<div class="diagram"><svg viewBox="0 0 900 280">
<g data-s="3"><circle cx="160" cy="140" r="125" class="box"/><text class="lbl peq" x="160" y="38" text-anchor="middle">O quê</text></g>
<g data-s="2"><circle cx="160" cy="140" r="82" class="roxo"/><text class="lbl peq" x="160" y="82" text-anchor="middle">Como</text></g>
<g data-s="1"><circle cx="160" cy="140" r="40" class="hl"/><text class="lbl" x="160" y="146" text-anchor="middle">Por quê</text></g>
<g data-s="1"><text class="lbl" x="330" y="60">Por quê: propósito, causa, crença</text></g>
<g data-s="2"><text class="lbl" x="330" y="100">Como: processo, valores, o que diferencia</text></g>
<g data-s="3"><text class="lbl" x="330" y="140">O quê: o produto ou serviço</text></g>
<g data-s="4"><text class="lbl peq muted" x="330" y="200">A maioria comunica de fora para dentro: o quê → como → (por quê)</text></g>
<g data-s="5"><text class="lbl peq hl" x="330" y="235">Quem inspira: por quê → como → o quê</text></g>
</svg></div>
<p data-s="6">Simon Sinek, <i>Start with Why</i> (2009), autoestudo. A ideia: as pessoas não compram o que você faz, compram <b>por que</b> você faz.</p>` },

    { titulo: 'O mesmo pitch do TAPI convence mais quando começa pelo porquê',
      html: `
<div class="card" data-s="1"><span class="lbl">De fora para dentro</span>"Fizemos um dispositivo com LEDs, botões e uma DSL compilada. Ele tem alerta em três níveis. Quer usar?"</div>
<div class="card hl" data-s="2"><span class="lbl">De dentro para fora</span>"Acreditamos que uma pessoa com dificuldade cognitiva tem direito de conduzir a própria rotina (<b>por quê</b>). Por isso a terapeuta desenha cada passo com ela, e o apoio só cresce quando é preciso (<b>como</b>). O resultado é um dispositivo que guia a rotina com luz, som e botão (<b>o quê</b>)."</div>
<p data-s="3">Sinek usa a curva de Rogers: o porquê atrai inovadores e adotantes iniciais, que acreditam no que você acredita e levam a ideia à maioria.</p>` },

    { titulo: 'Confiança, objetivo comum e propósito são o que transforma um grupo em time',
      html: `
<ol class="steps">
<li data-s="1"><b>Team building</b> constrói confiança, a base da pirâmide de Lencioni.</li>
<li data-s="2"><b>Objetivo comum</b> e valores dão direção; o líder é o guardião deles.</li>
<li data-s="3"><b>Pink e Sinek</b> se encontram no propósito: o porquê de Sinek sustenta o propósito de Pink.</li>
</ol>
<div class="key" data-s="4">Um time se constrói de baixo para cima: confiança permite conflito produtivo, que gera comprometimento, cobrança entre pares e foco no resultado coletivo. O líder mostra vulnerabilidade e não centraliza a cobrança.</div>` }
  ]
});

/* =====================================================================
   GLOSSÁRIO
   ===================================================================== */
window.DATA.lideranca.glossario = [
  { termo: 'O-ring', def: 'Anel de borracha sintética que vedava as juntas dos foguetes auxiliares do Challenger; perto de 0 °C perde elasticidade e não sela a junta na ignição.', sinonimos: ['O-rings', 'anéis de vedação'] },
  { termo: 'Ônus da prova', def: 'Quem precisa provar. No protocolo de segurança, quem quer lançar prova que é seguro; na noite do Challenger, os engenheiros passaram a ter de provar que não era.' },
  { termo: 'Microfísica do poder', def: 'Ideia de Foucault: o poder não pertence a alguém nem fica só no topo; circula como uma rede capilar de relações cotidianas.' },
  { termo: 'Regime de verdade', def: 'Para Foucault, o conjunto de discursos e práticas que define o que conta como verdadeiro. No Challenger: era seguro porque a papelada dizia que era.' },
  { termo: 'Capital simbólico', def: 'Para Bourdieu, prestígio e reconhecimento que dão autoridade à palavra de alguém, como o da NASA diante do saber técnico dos engenheiros.' },
  { termo: 'Violência simbólica', def: 'Para Bourdieu, dominação que os dominados aceitam como natural, sem coerção aberta. Ex.: aceitar horas extras não pagas como "parte da cultura".' },
  { termo: 'Habitus', def: 'Para Bourdieu, disposições incorporadas por um grupo que orientam como ele age e pensa. O habitus dos engenheiros era dizer a verdade técnica.' },
  { termo: 'Vigilância panóptica descentralizada', def: 'Vigilância sem observador central: sistemas, gestores, colegas, métricas e a própria pessoa monitoram a conduta. Cada um vigia todos e todos vigiam cada um.' },
  { termo: 'Pop management', def: 'Importação acrítica da estética gerencial do Vale do Silício (hoodie, puff, "somos uma família") que cria a ilusão de ambiente sem hierarquia e oculta conflitos.' },
  { termo: 'Dialética negativa', def: 'Abordagem de Theodor Adorno que "quebra o invólucro" de um discurso dominante para revelar suas contradições internas; Ferreira (2024) a aplica ao ágil.' },
  { termo: 'Autonomia tática', def: 'Liberdade de decidir o como (código, técnica) sem poder sobre decisões estratégicas, como lançar ou orçamento. "O código é seu; a decisão de lançar não é."' },
  { termo: 'Poder legítimo', def: 'Base de poder que vem do cargo: a crença de que quem ocupa a posição tem o direito de decidir. Não quer dizer que a decisão seja justa.' },
  { termo: 'Poder coercitivo', def: 'Base de poder que vem da capacidade de punir: demissão, remoção do projeto, avaliação ruim.' },
  { termo: 'Poder de recompensa', def: 'Base de poder que vem da capacidade de dar algo desejado: bônus, promoção, um projeto melhor.' },
  { termo: 'Poder de referência', def: 'Base de poder que vem da admiração e da identificação com a pessoa; os outros seguem porque se espelham nela.', sinonimos: ['poder referente'] },
  { termo: 'Poder de competência', def: 'Poder que nasce do domínio técnico reconhecido pelos pares, independentemente do cargo. Só funciona quando há segurança psicológica.', sinonimos: ['poder especialista'] },
  { termo: 'Poder de informação', def: 'Base acrescentada por Raven (1965): o conteúdo de uma informação ou argumento convence por si, não importa quem o apresenta.' },
  { termo: 'Segurança psicológica', def: 'Clima em que as pessoas podem apontar riscos, admitir erros e discordar sem medo de punição ou humilhação.' },
  { termo: 'Anomia', def: 'Ausência de regras claras: "tudo parece permitido", e o poder dos chefes se expande sem limite, favorecendo assédio e decisões arbitrárias.' },
  { termo: 'Hiperburocracia', def: 'Excesso de regras rígidas que sufoca criatividade e autonomia e gera cultura do medo, em que as pessoas preferem calar a denunciar.' },
  { termo: 'Assédio moral', def: 'Conduta abusiva e repetida que humilha ou isola alguém no trabalho. Em TI costuma ser sutil: silêncio estratégico, desengajamento e sobrecarga normalizada.' },
  { termo: 'Distância de poder', def: 'No pilar 4 de Greer, o afastamento entre líder e time. Reduzi-la é dar um passo atrás (escutar) e um passo à frente (assumir a decisão difícil).' },
  { termo: 'Liderança participativa', def: 'Inclusão real do time nas decisões que afetam seu trabalho, sem ser consenso absoluto: o gestor define o quê e o porquê; o time, o como.' },
  { termo: 'Team building', def: 'Processo de fortalecer os laços entre os membros de uma equipe para que, juntos, alcancem objetivos comuns; feito com atividades e facilitações.' },
  { termo: 'Facilitação', def: 'Reunião em que o grupo reflete com método sobre um desafio que está vivendo para superá-lo, como uma retrospectiva bem conduzida.', sinonimos: ['facilitações'] },
  { termo: 'Harmonia artificial', def: 'Rótulo de Lencioni para o medo do conflito: o time evita discordar em público e as decisões ficam superficiais.' },
  { termo: 'Gestão à vista', def: 'Deixar metas e resultados visíveis e públicos para todo o time; antídoto de Lencioni para a falta de atenção aos resultados.' },
  { termo: 'Motivação 3.0', def: 'Para Daniel Pink, a motivação intrínseca, movida por autonomia, maestria e propósito, em oposição à 2.0 (recompensa e punição).' },
  { termo: 'Tarefa heurística', def: 'Tarefa sem roteiro pronto, que exige experimentar e criar. Nela, recompensas "se-então" tendem a atrapalhar (Pink).' },
  { termo: 'Golden Circle', def: 'Modelo de Simon Sinek com três círculos (por quê, como, o quê): quem inspira comunica de dentro para fora, começando pelo propósito.' }
];
