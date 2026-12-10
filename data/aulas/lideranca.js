// data/aulas/lideranca.js — carregado depois de data/lideranca.js
// Aulas em formato de revisão (fichas por tema, sem animação), resumo rápido e glossário.
window.DATA = window.DATA || {};
window.DATA.lideranca = window.DATA.lideranca || {};
window.DATA.lideranca.aulas = [];

// ================================================================
// S1 — Poder, hierarquia e o caso Challenger
// ================================================================
window.DATA.lideranca.aulas.push({
  semana: 1,
  titulo: "Poder, hierarquia e o caso Challenger",
  resumo: {
    "pontos": [
      "<b>Challenger</b>: o O-ring não veda no frio, os engenheiros alertaram e foram excluídos da decisão. A causa cobrada é a estrutura de poder.",
      "<b>Inversão do ônus da prova</b>: de \"prove que é seguro lançar\" para \"prove que não é seguro\". Em TI: \"corrigimos em produção\".",
      "<b>Foucault</b>: o poder circula em rede (microfísica) e os pares se vigiam. <b>Bourdieu</b>: capital simbólico, violência simbólica, campo e habitus.",
      "Gestão horizontal só vale no operacional: autonomia tática ≠ estratégica (Ferreira).",
      "<b>French e Raven</b>: legítimo (cargo), recompensa, coercitivo (punição), referência (admiração), competência (saber técnico) e informação.",
      "<b>Anomia</b> (sem regras) e <b>hiperburocracia</b> (regras demais) levam ao mesmo silêncio. Equilíbrio: regra clara, canal seguro, diálogo.",
      "<b>Greer</b>: especialização, áreas de domínio, pirâmide e não escada, reduzir a distância de poder. Autoestudo: clareza, justiça, voz, bem-estar."
    ],
    "chave": "O Challenger foi uma falha de poder na decisão em grupo: quem sabia do risco ficou sem voz e teve de provar que não era seguro.",
    "pegadinha": "Confundir violência simbólica (o dominado aceita) com poder coercitivo (ameaça de punição), ou ler o pilar 4 de Greer como o líder deixar a decisão de risco com o time."
  },
  slides: [
      { titulo: 'Caso Challenger: os fatos e a lição',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>Problema técnico</b><span>O O-ring (anel de borracha que veda a junta do foguete) perde elasticidade perto de 0 °C e não sela. O risco era conhecido.</span></div>
  <div class="row"><b>Alerta</b><span>Na véspera, os engenheiros recomendaram não lançar. Os executivos decidiram <b>sem os engenheiros</b>.</span></div>
  <div class="row"><b>Pressões</b><span>Cronograma, visibilidade pública, discurso presidencial, contratos futuros.</span></div>
  <div class="row"><b>Feynman</b><span>Mostrou o O-ring endurecendo em água gelada: a realidade vem antes das relações públicas.</span></div></div></div>
  <div><table class="tbl"><tr><th>Ônus da prova</th><th>Quem precisa provar</th></tr>
  <tr><td>Protocolo</td><td>quem quer lançar prova que <b>é seguro</b>; na dúvida, não lança</td></tr>
  <tr><td>Na véspera (invertido)</td><td>quem alerta prova que <b>não é seguro</b></td></tr></table>
  <div class="key">Não faltou informação técnica: faltou voz. A causa cobrada é a <b>estrutura de poder</b>, não o defeito da peça.</div></div></div>` },
  
      { titulo: 'Decisão em grupo sob pressão e o tech lead ético',
        html: `<div class="grid g2">
  <div><table class="tbl"><tr><th>Challenger</th><th>Equipe de software</th></tr>
  <tr><td>Engenheiros alertam sobre o O-ring</td><td>Dev acha falha crítica na véspera da entrega</td></tr>
  <tr><td>Pressão de cronograma</td><td>Demo ou go-live amanhã</td></tr>
  <tr><td>"Prove que não é seguro"</td><td>"Sobe assim e corrigimos em produção"</td></tr>
  <tr><td>Reunião sem os engenheiros</td><td>Decisão no chat dos líderes, sem quem achou a falha</td></tr></table>
  <div class="trap"><h4>Tratar como falha técnica</h4><p>A resposta esperada aponta quem decidiu e quem ficou sem voz, não o bug.</p></div></div>
  <div><div class="card"><span class="lbl">Tech lead ético</span><ul>
  <li>Identifica as bases de poder em jogo</li>
  <li>Documenta o risco formalmente</li>
  <li>Escala por canais formais</li>
  <li>Não exclui a equipe técnica da decisão</li>
  <li>Recusa assinar o que não é seguro</li>
  <li>Negocia prazo com dados técnicos</li></ul></div>
  <div class="card hl"><span class="lbl">Sinais de decisão em grupo ruim</span>Quem conhece o risco está fora da sala; o prazo vale mais que o dado; quem discorda precisa de prova irrefutável.</div></div></div>` },
  
      { titulo: 'Foucault × Bourdieu',
        html: `<table class="tbl"><tr><th></th><th>Foucault</th><th>Bourdieu</th></tr>
  <tr><td>Ideia central</td><td><b>Microfísica do poder</b>: o poder não fica no topo, circula em rede nas relações do dia a dia</td><td>A dominação se mantém porque é <b>aceita como natural</b></td></tr>
  <tr><td>Conceitos</td><td><b>Vigilância</b> (panóptico), disciplina, silenciamento</td><td><b>Capital simbólico</b>: prestígio que dá autoridade à fala. <b>Violência simbólica</b>: dominação aceita pelo dominado. <b>Campo</b>: espaço com regras tácitas. <b>Habitus</b>: disposições incorporadas</td></tr>
  <tr><td>Explica</td><td>conflitos e resistências cotidianas</td><td>estabilidade das instituições</td></tr>
  <tr><td>Na equipe</td><td>Ranking de commits na daily: os pares se vigiam, sem chefe fiscalizando</td><td>Dev defende hora extra não paga como "parte da cultura"</td></tr></table>
  <div class="trap"><h4>Violência simbólica não é coerção</h4><p>Não há ameaça: o dominado concorda. Ameaça de punição é poder coercitivo.</p></div>` },
  
      { titulo: 'O mito da gestão horizontal e as contradições do ágil',
        html: `<div class="grid g2">
  <div><table class="tbl"><tr><th>Autonomia</th><th>Decide sobre</th><th>Fica com</th></tr>
  <tr><td><b>Tática</b></td><td>o como: código, técnica, divisão das tarefas</td><td>o time</td></tr>
  <tr><td><b>Estratégica</b></td><td>lançar, prazo, orçamento, prioridade do negócio</td><td>a direção</td></tr></table>
  <div class="key">Para Ferreira, a gestão "horizontal" é horizontal só no operacional. Sob pressão de orçamento, a hierarquia vertical volta.</div>
  <div class="card"><span class="lbl">Pop management</span>Estética informal ("somos uma família") que obtém cooperação e oculta a hierarquia.</div></div>
  <div><div class="rows">
  <div class="row"><b>Horizontalidade híbrida</b><span>código com o time; negócio com os fundadores</span></div>
  <div class="row"><b>Sobrecarga de papéis</b><span>a mesma pessoa é dev, Scrum Master e PO</span></div>
  <div class="row"><b>Vínculos frágeis</b><span>ambiente descontraído com contrato informal</span></div></div>
  <div class="card"><span class="lbl">Vigilância entre pares</span>Sem chefe fiscalizando, métricas públicas e dailies fazem o próprio time pressionar quem rende menos.</div>
  <div class="trap"><h4>Squad autônomo não decide tudo</h4><p>Autonomia sobre o código não inclui a decisão de lançar.</p></div></div></div>` },
  
      { titulo: 'Bases de poder de French e Raven',
        html: `<table class="tbl"><tr><th>Base</th><th>De onde vem</th><th>Na equipe</th></tr>
  <tr><td><b>Legítimo</b></td><td>do cargo</td><td>A CTO define o prazo porque é a CTO</td></tr>
  <tr><td><b>Recompensa</b></td><td>poder dar algo desejado</td><td>"Quem fechar a sprint, indico para promoção"</td></tr>
  <tr><td><b>Coercitivo</b></td><td>poder punir</td><td>"Se não subir hoje, sai do projeto"</td></tr>
  <tr><td><b>Referência</b></td><td>admiração pela pessoa</td><td>A dev admirada propõe uma convenção e todos seguem</td></tr>
  <tr><td><b>Competência</b> (especialista)</td><td>saber técnico reconhecido</td><td>O sênior diz "isso trava em produção" e o time ouve</td></tr>
  <tr><td><b>Informação</b> (incluída depois)</td><td>o conteúdo convence por si</td><td>O log que mostra a falha convence, venha de quem vier</td></tr></table>
  <div class="grid g2">
  <div class="key">O poder de competência só funciona com <b>segurança psicológica</b>: falar sem medo de retaliação.</div>
  <div class="trap"><h4>Pares que se confundem</h4><p>Legítimo é o poder do cargo, não decisão justa. Referência: sigo porque admiro a pessoa, não pelo saber técnico.</p></div></div>` },
  
      { titulo: 'Anomia × hiperburocracia e os pilares de Greer',
        html: `<div class="grid g2">
  <div><table class="tbl"><tr><th></th><th>Anomia</th><th>Hiperburocracia</th></tr>
  <tr><td>O que é</td><td>falta de regras claras</td><td>regras rígidas em excesso</td></tr>
  <tr><td>Efeito</td><td>chefes sem limite, arbitrariedade</td><td>sufoca a autonomia, medo</td></tr>
  <tr><td>Resultado</td><td colspan="2">o mesmo: <b>silêncio</b> sobre o risco</td></tr></table>
  <p><b>Equilíbrio:</b> regra clara + canal seguro de denúncia.</p>
  <div class="card"><span class="lbl">Assédio moral em TI</span>Sutil: silêncio, desengajamento, sobrecarga normalizada.</div>
  <div class="card"><span class="lbl">Liderança participativa</span>Gestor define o quê; o time, o como. Voz ignorada vira <b>resistência</b>: redes informais, adaptação seletiva, silenciosa, contestação ativa.</div></div>
  <div><div class="rows">
  <div class="row"><b>1. Especialização</b><span>lidera quem tem competência real</span></div>
  <div class="row"><b>2. Áreas de domínio</b><span>cada um decide na sua área</span></div>
  <div class="row"><b>3. Pirâmide, não escada</b><span>base larga, apoio entre pares</span></div>
  <div class="row"><b>4. Reduzir a distância de poder</b><span>ouvir o time e assumir a decisão difícil</span></div></div>
  <p>Autoestudo: <b>clareza, justiça, voz e bem-estar</b>.</p>
  <div class="trap"><h4>Pilar 4</h4><p>Não é deixar o risco com o time.</p></div></div></div>` }
  ]
});

// ================================================================
// S2 — Team building, as 5 disfunções e o que motiva um time
// ================================================================
window.DATA.lideranca.aulas.push({
  semana: 2,
  titulo: "Team building, as 5 disfunções e o que motiva um time",
  resumo: {
    "pontos": [
      "<b>Team building</b>: fortalecer os laços para alcançar objetivos comuns. Um grupo só vira time com objetivo comum e confiança.",
      "<b>Atividade</b> tira o time do contexto habitual; <b>facilitação</b> é reunião para refletir com método sobre um desafio real (retrospectiva).",
      "O líder é o guardião dos valores do time.",
      "<b>Lencioni</b>, da base ao topo: ausência de confiança, medo do conflito, falta de comprometimento, fuga da responsabilidade, falta de atenção aos resultados.",
      "Papel do líder em cada uma: mostrar vulnerabilidade, moderar o conflito sem evitar, dar clareza às decisões, fazer os pares se cobrarem, dar o exemplo de foco coletivo.",
      "<b>Pink</b>: motivação 3.0 é intrínseca: autonomia, maestria e propósito. Recompensa \"se-então\" piora tarefas heurísticas.",
      "<b>Sinek</b>: quem inspira comunica por quê → como → o quê."
    ],
    "chave": "Com vários sintomas no time, trate primeiro a disfunção mais baixa da pirâmide, porque cada uma nasce da anterior.",
    "pegadinha": "Achar que a fuga da responsabilidade se resolve com o líder cobrando mais forte: o remédio é os pares se cobrarem."
  },
  slides: [
      { titulo: 'Team building: grupo × time, atividade × facilitação',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Team building</span>Processo de fortalecer os laços entre os membros para que alcancem <b>objetivos comuns</b>. Benefícios: comunicação, motivação, confiança, produtividade, alta performance.</div>
  <table class="tbl"><tr><th></th><th>Grupo</th><th>Time</th></tr>
  <tr><td>Objetivo</td><td>cada um com o seu</td><td>comum, definido junto</td></tr>
  <tr><td>Resultado</td><td>soma de entregas individuais</td><td>coletivo</td></tr>
  <tr><td>Base</td><td>talento individual</td><td>confiança e valores compartilhados</td></tr></table>
  <div class="key">O líder é o <b>guardião dos valores</b> do time: mantém objetivo e valores combinados em prática.</div></div>
  <div><table class="tbl"><tr><th></th><th>Atividade</th><th>Facilitação</th></tr>
  <tr><td>O que é</td><td>tira o time do contexto habitual</td><td>reunião para refletir <b>com método</b> sobre um desafio que o time vive</td></tr>
  <tr><td>Exemplo</td><td>jogo, música, ar livre</td><td>retrospectiva sobre o atraso de uma integração</td></tr>
  <tr><td>Serve para</td><td>criar vínculo e confiança</td><td>resolver um problema real do time</td></tr></table>
  <div class="trap"><h4>Talento não faz um time</h4><p>Reunir os melhores sem objetivo comum continua sendo um grupo. E retrospectiva é facilitação, não atividade.</p></div></div></div>` },
  
      { titulo: 'As 5 disfunções de Lencioni',
        html: `<table class="tbl"><tr><th>Disfunção (da base ao topo)</th><th>Sintoma</th><th>O que o líder faz</th></tr>
  <tr><td><b>1. Ausência de confiança</b></td><td>esconde erros, não pede ajuda</td><td>mostra vulnerabilidade primeiro; cria ambiente seguro</td></tr>
  <tr><td><b>2. Medo do conflito</b></td><td>ninguém discorda na reunião; crítica só no chat lateral</td><td>modera o debate sem evitar; garante todas as vozes</td></tr>
  <tr><td><b>3. Falta de comprometimento</b></td><td>demora para decidir, muda de direção</td><td>dá clareza: revisa as decisões no fim, define prazos</td></tr>
  <tr><td><b>4. Fuga da responsabilidade</b></td><td>tarefa sem dono; todos esperam o líder cobrar</td><td>padrões claros; faz os <b>pares</b> se cobrarem</td></tr>
  <tr><td><b>5. Falta de atenção aos resultados</b></td><td>meta pessoal acima da do time</td><td>metas públicas (gestão à vista); dá o exemplo de foco coletivo</td></tr></table>
  <div class="grid g2">
  <div class="key">Cada disfunção nasce da anterior. Com vários sintomas, trate primeiro a <b>mais baixa</b>.</div>
  <div class="trap"><h4>Erros comuns</h4><p>Na 4, o remédio não é o líder cobrar mais forte. Na 2, harmonia sem debate é sintoma, não sinal de time saudável.</p></div></div>` },
  
      { titulo: 'Pink: autonomia, maestria e propósito',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>Motivação 1.0</b><span>sobrevivência</span></div>
  <div class="row"><b>Motivação 2.0</b><span>extrínseca: recompensa e punição ("se fizer X, ganha Y")</span></div>
  <div class="row"><b>Motivação 3.0</b><span>intrínseca: autonomia, maestria e propósito</span></div></div>
  <table class="tbl"><tr><th>Pilar</th><th>O que é</th></tr>
  <tr><td><b>Autonomia</b></td><td>controle sobre tarefa, tempo, técnica e equipe</td></tr>
  <tr><td><b>Maestria</b></td><td>ficar cada vez melhor em algo que importa</td></tr>
  <tr><td><b>Propósito</b></td><td>trabalhar por algo maior que si mesmo</td></tr></table></div>
  <div><table class="tbl"><tr><th>Tarefa</th><th>Recompensa "se-então"</th></tr>
  <tr><td><b>Algorítmica</b> (roteiro conhecido)</td><td>tende a funcionar</td></tr>
  <tr><td><b>Heurística</b> (exige criar e experimentar)</td><td>estreita o foco e piora o resultado</td></tr></table>
  <div class="card hl"><span class="lbl">Caso</span>Bônus por bug fechado em tarefa heurística gera correções rasas e disputa por bugs fáceis. Melhor: liberdade na abordagem, espaço para aprender, deixar claro a quem o produto serve.</div>
  <div class="trap"><h4>Dois erros</h4><p>Pink não diz para não pagar: salário justo vem primeiro. E autonomia não é decidir tudo: é sobre o como.</p></div></div></div>` },
  
      { titulo: 'Sinek: comece pelo porquê (Golden Circle)',
        html: `<table class="tbl"><tr><th>Círculo</th><th>Pergunta que responde</th><th>Exemplo de pitch</th></tr>
  <tr><td><b>Por quê</b> (centro)</td><td>propósito, causa, crença</td><td>"Acreditamos que a pessoa tem direito de conduzir a própria rotina"</td></tr>
  <tr><td><b>Como</b></td><td>processo, valores, o que diferencia</td><td>"Por isso a terapeuta desenha cada passo com ela"</td></tr>
  <tr><td><b>O quê</b> (borda)</td><td>produto ou serviço</td><td>"O resultado é um dispositivo que guia a rotina"</td></tr></table>
  <div class="grid g2">
  <div><p class="big">por quê → como → o quê</p>
  <div class="card"><span class="lbl">Ordem</span><ul><li>Quem inspira comunica <b>de dentro para fora</b>.</li><li>A maioria faz o inverso: começa pelo produto e nem chega ao porquê.</li><li>As pessoas aderem ao porquê, não ao que você faz.</li></ul></div></div>
  <div><div class="card"><span class="lbl">Ligação com Pink</span>O porquê de Sinek é o que dá conteúdo ao <b>propósito</b> de Pink.</div>
  <div class="trap"><h4>Porquê não é meta nem lucro</h4><p>"Entregar no prazo" e "crescer 20%" são resultado (o quê). O porquê é a causa que justifica o trabalho.</p></div></div></div>` }
  ]
});

// ================================================================
// Glossário
// ================================================================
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
