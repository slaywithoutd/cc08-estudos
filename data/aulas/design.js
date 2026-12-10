// data/aulas/design.js — carregado depois de data/design.js
// Aulas em formato de revisão (fichas por tema, sem animação), resumo rápido e glossário.
window.DATA = window.DATA || {};
window.DATA.design = window.DATA.design || {};
window.DATA.design.aulas = [];

// ================================================================
// S1 — Acessibilidade e desenho universal
// ================================================================
window.DATA.design.aulas.push({
  semana: 1,
  titulo: "Acessibilidade e desenho universal",
  resumo: {
    "pontos": [
      "Modelo <b>médico</b>: deficiência no corpo (tratar). <b>Social</b> (UPIAS, Mike Oliver): nas barreiras (remover). <b>Biopsicossocial</b> (CIF, OMS): na interação. A LBI é biopsicossocial.",
      "LBI, art. 2º: impedimento de <b>longo prazo</b> em interação com barreiras. O projeto age sobre a barreira.",
      "Acessibilidade: pode ser usado? Inclusão: quem participa? Tecnologia assistiva: o que a pessoa traz entre ela e o produto. Desenho universal (Ronald Mace): serve ao maior número sem adaptação.",
      "Desenho universal foca o <b>produto</b>; design inclusivo, o <b>processo</b> (quem está excluído participa); design acessível, o <b>sistema que se adapta</b>.",
      "7 princípios do desenho universal: uso equitativo, flexibilidade, simples e intuitivo, informação perceptível, tolerância ao erro, baixo esforço físico, tamanho e espaço.",
      "Independência do dispositivo: qualquer entrada precisa conseguir <b>foco</b> e <b>ativação</b>.",
      "WCAG (W3C): princípios POUR, níveis A, AA e AAA cumulativos. LBI art. 63 obriga; NBR 17225 é a norma técnica; eMAG é o modelo do governo federal."
    ],
    "chave": "A deficiência, pela LBI, surge quando um impedimento de longo prazo encontra uma barreira; acessibilidade, desenho universal e tecnologia assistiva atuam na barreira.",
    "pegadinha": "Trocar modelo social por biopsicossocial, ou dizer que tecnologia assistiva é só equipamento; e AA exige todo o A, mas não exige itens AAA."
  },
  slides: [
      { titulo: 'Modelos de deficiência: médico × social × biopsicossocial',
        html: `<table class="tbl"><tr><th></th><th>Médico</th><th>Social (UPIAS, Mike Oliver)</th><th>Biopsicossocial (CIF, OMS)</th></tr>
  <tr><td>onde está a deficiência</td><td>no corpo da pessoa</td><td>nas barreiras do ambiente</td><td>na interação entre corpo, atividade, participação e ambiente</td></tr>
  <tr><td>o que fazer</td><td>tratar, curar, reabilitar</td><td>remover a barreira</td><td>agir nos dois lados</td></tr>
  <tr><td>palavra que identifica</td><td>"normalizar", "defeito"</td><td>impedimento (corpo) ≠ deficiência (barreira)</td><td>"interação", "fatores ambientais e pessoais"</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">LBI, art. 2º (Lei 13.146/2015)</span>Pessoa com deficiência tem <b>impedimento de longo prazo</b> (físico, mental, intelectual ou sensorial) que, <b>em interação com barreiras</b>, obstrui a participação. É biopsicossocial. O projeto age sobre a barreira.</div>
  <div class="trap"><h4>Social não é biopsicossocial</h4><p>"Só as barreiras produzem a deficiência" é o social. E limitação temporária (braço engessado) não entra na definição da LBI.</p></div></div>` },
  
      { titulo: 'Acessibilidade, inclusão, tecnologia assistiva e desenho universal',
        html: `<table class="tbl"><tr><th>Conceito</th><th>Pergunta que responde</th><th>Exemplo</th></tr>
  <tr><td><b>Acessibilidade</b> (LBI, art. 3º, I)</td><td>O produto pode ser usado, com segurança e autonomia?</td><td>alto contraste, legenda</td></tr>
  <tr><td><b>Inclusão</b></td><td>Quem pode participar? Vai além da deficiência: idade, língua, renda.</td><td>intérprete de Libras no evento</td></tr>
  <tr><td><b>Tecnologia assistiva</b> (LBI, art. 3º, III)</td><td>O que fica entre a pessoa e o produto? Produtos, recursos, metodologias e serviços.</td><td>leitor de tela, cadeira de rodas</td></tr>
  <tr><td><b>Desenho universal</b> (Ronald Mace)</td><td>Funciona para o maior número de pessoas, sem adaptação?</td><td>rampa na entrada principal</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">Como separar</span><ul><li>A tecnologia assistiva a pessoa <b>traz</b>; o desenho universal já está <b>no produto</b>.</li><li>Acessibilidade é um <b>resultado</b> que se audita (WCAG).</li></ul></div>
  <div class="trap"><h4>Tecnologia assistiva não é só equipamento</h4><p>Inclui metodologias, práticas e serviços.</p></div></div>` },
  
      { titulo: 'Desenho universal × design inclusivo × design acessível',
        html: `<table class="tbl"><tr><th></th><th>Desenho universal (Mace)</th><th>Design inclusivo</th><th>Design acessível</th></tr>
  <tr><td>foco</td><td>o <b>produto</b></td><td>o <b>processo</b></td><td>o <b>sistema que se adapta</b></td></tr>
  <tr><td>pergunta</td><td>Funciona para o maior número sem adaptação?</td><td>Quem estamos excluindo?</td><td>O que esta pessoa consegue fazer?</td></tr>
  <tr><td>como trata a diferença</td><td>absorve no projeto padrão</td><td>traz as pessoas excluídas para projetar e testar</td><td>ajusta o sistema a cada pessoa</td></tr>
  <tr><td>risco</td><td>o "todos" apaga necessidades conflitantes</td><td>só valer quando beneficia a maioria</td><td>coletar dados sobre habilidades</td></tr></table>
  <div class="card hl"><span class="lbl">Aplicação</span>Botão grande e iluminado em todo aparelho → <b>universal</b>. Chamar terapeutas e pacientes para testar → <b>inclusivo</b>. A terapeuta ajustar o tempo do alerta para cada paciente → <b>acessível</b>.</div>
  <p>Design inclusivo resolve o caso permanente (um braço só) e atende junto o temporário (braço engessado) e o situacional (bebê no colo).</p>` },
  
      { titulo: 'Os 7 princípios do desenho universal',
        html: `<table class="tbl"><tr><th>Princípio (Center for Universal Design)</th><th>Físico</th><th>Digital</th></tr>
  <tr><td>1. Uso equitativo</td><td>rampa na entrada principal</td><td>um único site para todos</td></tr>
  <tr><td>2. Flexibilidade no uso</td><td>tesoura para destro e canhoto</td><td>mouse, teclado, toque ou voz</td></tr>
  <tr><td>3. Uso simples e intuitivo</td><td>comando de função evidente</td><td>fluxo linear, linguagem simples</td></tr>
  <tr><td>4. Informação perceptível</td><td>elevador com som e luz</td><td>legenda; não depender só de cor</td></tr>
  <tr><td>5. Tolerância ao erro</td><td>tampa sobre botão crítico</td><td>desfazer e confirmar</td></tr>
  <tr><td>6. Baixo esforço físico</td><td>maçaneta de alavanca</td><td>poucos passos, sem arrastar</td></tr>
  <tr><td>7. Tamanho e espaço</td><td>balcão em altura acessível</td><td>alvo de toque com tamanho mínimo</td></tr></table>
  <div class="key">Pares que se confundem: <b>equitativo</b> (não segregar) × <b>flexível</b> (dar escolha); <b>simples</b> (entender) × <b>perceptível</b> (captar pelos sentidos); <b>esforço</b> (força, fadiga) × <b>tamanho</b> (alcance, postura). Tolerância ao erro reduz a consequência do erro, não o impede.</div>` },
  
      { titulo: 'Independência do dispositivo, WCAG 2.2 e leis',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Diversidade de entrada e saída</span><ul><li>Entrada: teclado, mouse de cabeça, eye tracking, toque, voz, acionador.</li><li>Saída: visual (zoom, contraste), sonora (leitor de tela), tátil (braille), Libras.</li><li><b>Independência do dispositivo</b>: toda entrada precisa conseguir <b>foco</b> (chegar ao elemento) e <b>ativação</b> (executar). Depender de hover ou de arrastar deixa só o mouse.</li></ul></div>
  <div class="card"><span class="lbl">Tipos de deficiência</span>Física, auditiva, visual, intelectual, psicossocial, TEA, múltipla. Cada uma encontra uma barreira digital diferente.</div></div>
  <div><div class="rows">
  <div class="row"><b>Perceptível</b><span>foto sem texto alternativo</span></div>
  <div class="row"><b>Operável</b><span>menu que só abre com o mouse</span></div>
  <div class="row"><b>Compreensível</b><span>erro que não diz o que corrigir</span></div>
  <div class="row"><b>Robusto</b><span>leitor de tela não sabe nome, papel e estado</span></div></div>
  <p>WCAG (W3C): princípios <b>POUR</b>, níveis A, AA e AAA <b>cumulativos</b>. AA exige todo o A e todo o AA; faltar item AAA (Libras) não impede o AA.</p>
  <p><b>LBI, art. 63</b> obriga sites acessíveis. <b>NBR 17225</b> é a norma técnica. <b>eMAG</b> é o modelo do governo federal.</p></div></div>` }
  ]
});

// ================================================================
// S2 — Prototipação exploratória
// ================================================================
window.DATA.design.aulas.push({
  semana: 2,
  titulo: "Prototipação exploratória",
  resumo: {
    "pontos": [
      "Duplo diamante (Design Council): <b>Descobrir</b> (diverge) → <b>Definir</b> (converge) → <b>Desenvolver</b> (diverge) → <b>Entregar</b> (converge).",
      "Primeiro diamante acha o problema certo; o segundo, a solução certa. 1 problema = N soluções.",
      "Ideação: brainwriting (escrever em silêncio antes de discutir), 6-3-5 (6 pessoas, 3 ideias, 5 minutos), \"E se…\" (confrontar a ideia), Crazy 8 (8 ideias em 8 minutos).",
      "Princípios da prototipação: experimentar do jeito mais rápido, materiais na velocidade do pensamento, fazer é pensar, divertir-se.",
      "<b>Todo protótipo é um filtro</b>: define o que se aprende e apaga outras possibilidades. Vários de baixa fidelidade no início; a fidelidade sobe quando a pergunta fica específica.",
      "Riscos que o protótipo reduz (Marty Cagan, SVPG): valor, usabilidade, viabilidade técnica e viabilidade de negócio.",
      "Design especulativo (Dunne e Raby): artefato para debater que futuro queremos. Exploratório: investiga um material ou tecnologia."
    ],
    "chave": "O protótipo é instrumento de aprendizagem: cada um responde a uma pergunta e reduz um risco.",
    "pegadinha": "Dizer que Desenvolver converge (é a segunda divergência) ou que alta fidelidade no início evita retrabalho."
  },
  slides: [
      { titulo: 'Duplo diamante: divergir e convergir duas vezes',
        html: `<table class="tbl"><tr><th>Fase</th><th>Movimento</th><th>O que se faz</th><th>Sai dela</th></tr>
  <tr><td><b>Descobrir</b></td><td>diverge</td><td>pesquisar, observar, ouvir usuários</td><td>muitos achados sobre o problema</td></tr>
  <tr><td><b>Definir</b></td><td>converge</td><td>sintetizar e escolher</td><td>um problema bem enunciado</td></tr>
  <tr><td><b>Desenvolver</b></td><td>diverge</td><td>ideação e protótipos rápidos</td><td>muitas soluções possíveis</td></tr>
  <tr><td><b>Entregar</b></td><td>converge</td><td>testar, refinar, escolher</td><td>uma solução testada</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">Para que serve</span><ul><li>Modelo do Design Council. 1º diamante: o <b>problema certo</b>. 2º diamante: a <b>solução certa</b>.</li><li>1 problema = N soluções: abrir antes de fechar evita ficar com a primeira ideia.</li><li>Entre Desenvolver e Entregar há voltas de protótipo e teste.</li></ul></div>
  <div class="trap"><h4>Desenvolver não converge</h4><p>É a segunda divergência. Equipe que já tem a solução sem ter pesquisado pulou o primeiro diamante.</p></div></div>` },
  
      { titulo: 'Técnicas de ideação',
        html: `<table class="tbl"><tr><th>Técnica</th><th>Como funciona</th><th>Quando usar</th></tr>
  <tr><td><b>Brainwriting</b></td><td>cada um escreve ideias em silêncio, por tempo fixo; depois o grupo agrupa e discute</td><td>grupo em que poucos dominam a fala</td></tr>
  <tr><td><b>Brainwriting 6-3-5</b></td><td>6 pessoas, 3 ideias, 5 minutos por rodada; a folha passa e o próximo constrói sobre o que recebeu</td><td>gerar muito volume e combinar ideias</td></tr>
  <tr><td><b>"E se…"</b></td><td>uma pessoa confronta a ideia com "e se…", a outra responde; os papéis rodam</td><td>testar uma ideia contra situações de uso; cada resposta vira requisito</td></tr>
  <tr><td><b>Crazy 8</b></td><td>folha dobrada em 8, 8 minutos, uma ideia por parte</td><td>sair da ideia óbvia rapidamente</td></tr></table>
  <div class="key">Todas são da fase <b>Desenvolver</b> (divergência): quantidade antes de qualidade e escrever antes de falar. Avaliar as ideias durante a geração é o erro; a escolha vem depois, na convergência.</div>` },
  
      { titulo: 'Prototipação: princípios e fidelidade',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Os 4 princípios</span><ul><li>Experimente do jeito mais rápido.</li><li>Use materiais na velocidade do pensamento (parta do que já existe).</li><li>Fazer é a melhor maneira de pensar; documente.</li><li>Divirta-se.</li></ul></div>
  <div class="card"><span class="lbl">Todo protótipo é um filtro</span>Escolher o que prototipar define o que a equipe vai aprender e apaga as outras possibilidades. Por isso: <b>vários protótipos simples</b> no começo, não um único caprichado.</div></div>
  <div><table class="tbl"><tr><th></th><th>Baixa fidelidade</th><th>Alta fidelidade</th></tr>
  <tr><td>exemplo</td><td>papel, bloco de madeira</td><td>tela clicável, kit funcional</td></tr>
  <tr><td>custo</td><td>barato e rápido</td><td>caro e lento</td></tr>
  <tr><td>pergunta</td><td>ampla: a ideia faz sentido?</td><td>específica: este detalhe funciona?</td></tr>
  <tr><td>quando</td><td>início</td><td>depois que a ideia foi escolhida</td></tr></table>
  <div class="trap"><h4>"Alta fidelidade cedo evita retrabalho"</h4><p>Falso: encarece, a equipe se apega à solução e o participante comenta o acabamento, não a ideia.</p></div></div></div>` },
  
      { titulo: 'Propósito do protótipo: riscos e design especulativo',
        html: `<p>O protótipo é instrumento de aprendizagem, não o produto final: cada um responde a <b>uma pergunta</b>.</p>
  <table class="tbl"><tr><th>Risco (Marty Cagan, SVPG)</th><th>Pergunta</th></tr>
  <tr><td><b>Valor</b></td><td>As pessoas vão querer usar ou comprar?</td></tr>
  <tr><td><b>Usabilidade</b></td><td>Conseguem descobrir como usar?</td></tr>
  <tr><td><b>Viabilidade técnica</b></td><td>Conseguimos construir com o que temos?</td></tr>
  <tr><td><b>Viabilidade de negócio</b></td><td>Cabe em custo, vendas e jurídico?</td></tr></table>
  <table class="tbl"><tr><th>Tipo</th><th>Para quê</th></tr>
  <tr><td><b>Exploratório</b></td><td>investigar um material ou tecnologia antes de ter aplicação</td></tr>
  <tr><td><b>Especulativo</b> (Dunne e Raby)</td><td>provocar o debate "queremos esse futuro?"; não é para lançar. Cone de futuros: possível, plausível, provável e preferível</td></tr></table>
  <div class="trap"><h4>Usabilidade ≠ valor</h4><p>Teste em que todos concluem a tarefa reduz o risco de usabilidade. Não prova que alguém vai pagar pelo produto.</p></div>` }
  ]
});

// ================================================================
// S3 — Ergonomia
// ================================================================
window.DATA.design.aulas.push({
  semana: 3,
  titulo: "Ergonomia",
  resumo: {
    "pontos": [
      "Ergonomia (IEA): analisa <b>pessoa, tarefa e ambiente</b> juntos e busca <b>desempenho e bem-estar</b>.",
      "Domínios (IEA): física (corpo, postura, cargas), cognitiva (percepção, memória, carga mental), organizacional (equipes, turnos, processos).",
      "Percentil Pk: valor abaixo do qual estão k% da população. <b>P5 para alcance</b>, <b>P95 para folga e espaço</b>; P50 não é critério de projeto.",
      "Três estratégias: projeto para o extremo, faixa ajustável (P5 a P95) e seleção do usuário (exclui).",
      "Biomecânica: postura mantida, manuseio e preensão, movimento repetitivo e fadiga; o que o corpo consegue e por quanto tempo.",
      "Lei de Fitts: alvo maior e mais perto é atingido mais rápido. Ação frequente pede botão grande e próximo.",
      "Situação incapacitante: o contexto limita, não a pessoa. Ability-Based Design (Wobbrock): o sistema se ajusta ao que a pessoa consegue."
    ],
    "chave": "Habilidade é uma relação entre pessoa, tarefa e ambiente: o projeto declara a capacidade que exige, de quem e em que população.",
    "pegadinha": "Projetar pela média, ou usar P95 para alcance: botão de emergência se projeta pelo P5 do alcance."
  },
  slides: [
      { titulo: 'Ergonomia: pessoa, tarefa e ambiente',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Definição (IEA)</span>Disciplina sistêmica e orientada ao projeto. Analisa <b>pessoa, tarefa e ambiente</b> juntos e busca dois resultados ao mesmo tempo: <b>desempenho</b> (a tarefa é feita, e bem) e <b>bem-estar</b> (sem custo para o corpo).</div>
  <div class="card"><span class="lbl">Capacidades que um produto exige</span>Alcance e preensão, precisão do toque, força e giro, visão e audição. O projeto deve declarar o que exige, de quem e em que população.</div>
  <div class="trap"><h4>"Ergonomia é aumentar a produtividade"</h4><p>Incompleto. Medir só desempenho aceita um produto que cansa ou machuca.</p></div></div>
  <div><table class="tbl"><tr><th>Domínio (IEA)</th><th>Olha para</th><th>Exemplo</th></tr>
  <tr><td><b>Física</b></td><td>corpo: medidas, postura, cargas, repetição</td><td>altura da bancada, força do botão</td></tr>
  <tr><td><b>Cognitiva</b></td><td>percepção, memória, carga mental</td><td>painel com alarmes demais</td></tr>
  <tr><td><b>Organizacional</b></td><td>equipes, turnos, processos</td><td>quem recebe o aviso e em que turno</td></tr></table>
  <p>A ergonomia física se divide em <b>antropometria</b> (medidas do corpo) e <b>biomecânica</b> (forças e posturas).</p></div></div>` },
  
      { titulo: 'Antropometria: percentis 5, 50 e 95',
        html: `<p><b>Percentil Pk</b>: valor abaixo do qual estão k% das pessoas, em uma medida e em uma população. Entre P5 e P95 ficam 90%.</p>
  <table class="tbl"><tr><th></th><th>O que é</th><th>Quando usar</th><th>Exemplo</th></tr>
  <tr><td><b>P5</b></td><td>só 5% são menores</td><td><b>alcance</b>: se o menor alcança, os demais alcançam</td><td>altura máxima de botão de emergência, prateleira</td></tr>
  <tr><td><b>P95</b></td><td>só 5% são maiores</td><td><b>folga e espaço</b>: se o maior cabe, os demais cabem</td><td>altura de porta, largura de assento</td></tr>
  <tr><td><b>P50</b></td><td>mediana</td><td>só como referência; não é critério de projeto</td><td>metade fica abaixo dele</td></tr></table>
  <div class="grid g3">
  <div class="card"><span class="lbl">Projeto para o extremo</span>Atende a ponta crítica (P5 ou P95).</div>
  <div class="card"><span class="lbl">Faixa ajustável</span>Regula entre P5 e P95: banco de carro, cadeira.</div>
  <div class="card"><span class="lbl">Seleção do usuário</span>Escolhe quem cabe e exclui o resto: altura mínima no brinquedo.</div></div>
  <div class="trap"><h4>Erros comuns</h4><p>Projetar pela média, ou usar P95 para alcance. E dado sem população não serve: o P5 de adultos não é o de crianças ou de cadeirantes.</p></div>` },
  
      { titulo: 'Biomecânica e Lei de Fitts',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Biomecânica</span>Estuda o que o corpo consegue fazer e <b>por quanto tempo</b>.</div>
  <table class="tbl"><tr><th>Fator</th><th>Exemplo</th></tr>
  <tr><td><b>Postura mantida</b></td><td>segurar o celular com o braço erguido</td></tr>
  <tr><td><b>Manuseio e preensão</b></td><td>pico de força para abrir um pote</td></tr>
  <tr><td><b>Movimento repetitivo</b></td><td>centenas de cliques por hora</td></tr>
  <tr><td><b>Fadiga</b></td><td>tarefa fácil por 10 s pode ser inviável por 10 min</td></tr></table>
  <p>Tampa à prova de criança exige força e giro juntos: barra também idosos e pessoas com artrite.</p></div>
  <div><div class="card"><span class="lbl">Lei de Fitts (Paul Fitts)</span>O tempo para acertar um alvo cresce com a <b>distância</b> e cai com o <b>tamanho</b> do alvo. Alvo maior e mais perto = mais rápido.</div>
  <div class="card hl"><span class="lbl">Aplicação em interface</span><ul><li>Ação frequente: botão grande e perto de onde o cursor ou o polegar já está.</li><li>Bordas e cantos da tela são alvos fáceis com mouse.</li><li>Sem espaço para aumentar o alvo: aproxime-o.</li></ul></div>
  <div class="trap"><h4>Erro comum</h4><p>Botão "salvar" pequeno e no canto oposto ao campo de edição: custa tempo a cada uso.</p></div></div></div>` },
  
      { titulo: 'Situação incapacitante e Ability-Based Design',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Situação incapacitante</span>Limitação causada pelo <b>contexto</b>, não pela pessoa: sol na tela, mão ocupada, ruído, pressa. A capacidade não muda, a situação muda.<br><b>habilidade = pessoa × tarefa × ambiente</b><br>Por isso legenda, contraste e uso com uma mão servem a todos.</div>
  <div class="card"><span class="lbl">Ability-Based Design (Jacob Wobbrock)</span>Foco no que a pessoa <b>consegue</b> fazer. Se o desempenho é ruim, <b>o sistema se ajusta</b>, não a pessoa. Adaptação transparente e reversível, com hardware comum.</div></div>
  <table class="tbl"><tr><th></th><th>Tecnologia assistiva</th><th>Ability-Based Design</th><th>Desenho universal (Mace)</th></tr>
  <tr><td>quem se adapta</td><td>a pessoa traz um recurso para usar o produto</td><td>o produto muda para cada pessoa</td><td>ninguém: um projeto único serve ao maior número</td></tr>
  <tr><td>exemplo</td><td>leitor de tela</td><td>teclado que aumenta as teclas conforme os erros de toque</td><td>botão grande para todos</td></tr></table>
  <div class="trap"><h4>Não confunda</h4><p>Situação incapacitante é temporária e vem do ambiente; não é deficiência pela LBI, que exige impedimento de longo prazo.</p></div>` }
  ]
});

// ================================================================
// S4 — Teste de usabilidade moderado
// ================================================================
window.DATA.design.aulas.push({
  semana: 4,
  titulo: "Teste de usabilidade moderado",
  resumo: {
    "pontos": [
      "Teste de usabilidade: pessoas representativas fazem tarefas representativas e alguém observa. É uma volta do ciclo, não a etapa final.",
      "<b>Comportamento, não opinião</b>: o teste mostra o que a pessoa faz; entrevista e questionário, o que ela diz.",
      "<b>Formativo</b>: encontra e corrige problemas durante o desenvolvimento. <b>Somativo</b>: mede e compara com uma referência, em geral no fim.",
      "Dois eixos independentes: qualitativo × quantitativo e moderado × não moderado. Com 3 a 5 participantes sai a lista de problemas e causas, não uma taxa.",
      "Moderação: piloto, consentimento e papéis antes; durante, silêncio, sem explicar nem elogiar; ajuda só com critério combinado. Técnicas: eco, bumerangue, Columbo.",
      "Pergunta neutra (\"O que você espera que aconteça agora?\") no lugar da indutora (\"ficou claro, né?\"). Enunciado dá cenário e objetivo, sem rótulos da tela nem passos.",
      "Cadeia: dúvida → pergunta → tarefa → evidência → critério. Em testes com pessoas com deficiência, cada um usa a própria tecnologia assistiva."
    ],
    "chave": "O resultado de um teste moderado qualitativo é a lista de problemas observados e suas causas.",
    "pegadinha": "Tratar moderado como sinônimo de qualitativo, ou aceitar \"disseram que acharam fácil\" como evidência de usabilidade."
  },
  slides: [
      { titulo: 'Teste de usabilidade: formativo × somativo',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">O que é</span>Pessoas representativas realizam tarefas representativas e alguém observa <b>o que elas fazem</b>. É uma volta do ciclo protótipo → teste → iteração, não a etapa final.</div>
  <div class="card"><span class="lbl">Comportamento × opinião</span>Teste mostra o que a pessoa <b>faz</b>. Entrevista e questionário mostram o que ela <b>diz</b>. "Ela disse que achou fácil" não é evidência de usabilidade.</div></div>
  <table class="tbl"><tr><th></th><th>Formativo</th><th>Somativo</th></tr>
  <tr><td>objetivo</td><td>encontrar e corrigir problemas</td><td>medir e comparar com uma referência (meta, versão anterior, concorrente)</td></tr>
  <tr><td>quando</td><td>durante o desenvolvimento, várias vezes</td><td>em geral no fim</td></tr>
  <tr><td>resultado</td><td>lista de problemas e causas</td><td>números: taxa de sucesso, tempo, nota</td></tr>
  <tr><td>participantes</td><td>poucos</td><td>amostra maior</td></tr></table>
  <div class="trap"><h4>Conseguir usar ≠ valer a pena usar</h4><p>O teste de usabilidade não responde se o produto tem valor nem se funciona como tratamento. Isso pede outros estudos.</p></div>` },
  
      { titulo: 'Qualitativo × quantitativo, moderado × não moderado',
        html: `<table class="tbl"><tr><th></th><th>Moderado</th><th>Não moderado</th></tr>
  <tr><td>condução</td><td>alguém conduz ao vivo e pode perguntar</td><td>a pessoa faz sozinha; a sessão é gravada</td></tr>
  <tr><td>quando usar</td><td>entender <b>por que</b> o problema acontece; protótipo incompleto</td><td>muitas pessoas, rápido e barato; tarefa clara</td></tr></table>
  <table class="tbl"><tr><th></th><th>Qualitativo</th><th>Quantitativo</th></tr>
  <tr><td>dado</td><td>problemas e causas</td><td>taxas, tempos, notas (SUS)</td></tr>
  <tr><td>amostra</td><td><b>3 a 5 participantes</b></td><td>grande</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">Acessibilidade em testes</span><ul><li>Recrutar pessoas com deficiência; simular (vendar a equipe) não vale.</li><li>Cada um usa a <b>própria</b> tecnologia assistiva.</li><li>Tempo extra, consentimento acessível, perguntar à pessoa e não ao cuidador.</li><li>Antes, verificar WCAG/eMAG.</li></ul></div>
  <div class="trap"><h4>Moderado não é sinônimo de qualitativo</h4><p>São dois eixos independentes. E com 5 pessoas não se conclui "80% de sucesso".</p></div></div>` },
  
      { titulo: 'Moderação: preparo, conduta e técnicas',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Antes da sessão</span><ul><li><b>Piloto</b> com alguém de fora do grupo.</li><li><b>Consentimento</b> lido e assinado antes da 1ª tarefa.</li><li><b>Papéis</b>: moderador conduz, anotador registra.</li></ul></div>
  <div class="card"><span class="lbl">Durante</span><ul><li>Testa-se o <b>sistema</b>, não a pessoa.</li><li><b>Silêncio</b> é ferramenta: espere.</li><li>Não explicar a interface nem elogiar o acerto.</li><li>Ajuda só com critério combinado antes; toda ajuda é registrada como dificuldade.</li></ul></div></div>
  <table class="tbl"><tr><th>Técnica</th><th>O que o moderador faz</th><th>Exemplo</th></tr>
  <tr><td><b>Eco</b></td><td>repete a última palavra em tom de pergunta</td><td>"Isso é estranho." → "Estranho?"</td></tr>
  <tr><td><b>Bumerangue</b></td><td>devolve a pergunta</td><td>"Aperto aqui?" → "O que você acha que acontece?"</td></tr>
  <tr><td><b>Columbo</b></td><td>deixa a frase incompleta para a pessoa completar</td><td>"Então esse passo serve para…?"</td></tr></table>
  <div class="key">As três fazem a pessoa revelar o que pensa sem o moderador entregar a resposta. Se o moderador ajudou, a tarefa concluída não diz nada sobre o produto.</div>` },
  
      { titulo: 'Pergunta neutra, enunciado de tarefa e cadeia do teste',
        html: `<table class="tbl"><tr><th></th><th>Indutora (evitar)</th><th>Neutra (usar)</th></tr>
  <tr><td>pergunta</td><td>"Esse botão ficou claro, né?"<br>"Você achou fácil configurar?"</td><td>"O que você espera que aconteça agora?"<br>"Como foi configurar?"</td></tr>
  <tr><td>sinais</td><td>"né?", adjetivo embutido, rótulo da tela, "por que não usou X?"</td><td>aberta, sem juízo de valor, sem pista do caminho</td></tr>
  <tr><td>enunciado de tarefa</td><td>"Clique em Sequência e adicione quatro blocos": usa rótulos e dita os passos</td><td>cenário + objetivo: "Suponha que você… Use o sistema para…"</td></tr></table>
  <p class="big">dúvida → pergunta → tarefa → evidência → critério</p>
  <div class="rows">
  <div class="row"><b>Evidência</b><span>o que se registra: caminho, hesitações, erros, pedidos de ajuda</span></div>
  <div class="row"><b>Critério</b><span>o que define sucesso: estado final correto, sem ajuda</span></div>
  <div class="row"><b>Roteiro</b><span>participante recebe cenário e enunciado; só o moderador vê caminho esperado e critério</span></div></div>
  <div class="trap"><h4>Erros comuns</h4><p>Tarefa sem pergunta de investigação é demonstração. Anotar interpretação ("não entendeu") no lugar da observação ("clicou três vezes no lugar errado").</p></div>` }
  ]
});

// ================================================================
// Glossário
// ================================================================
window.DATA.design.glossario = [
  { termo: 'Modelo médico', def: 'Vê a deficiência como atributo do corpo, um defeito a tratar, curar ou normalizar. O ambiente fica fora da conversa.' },
  { termo: 'Modelo social', def: 'Nascido do movimento de pessoas com deficiência no Reino Unido (UPIAS, 1976; Mike Oliver). Separa impedimento (do corpo) de deficiência (produzida pelas barreiras).' },
  { termo: 'Modelo biopsicossocial', def: 'Vê a deficiência na interação entre funções do corpo, atividades, participação, fatores ambientais e pessoais. Base da CIF e da LBI.', sinonimos: ['biopsicossocial'] },
  { termo: 'CIF', def: 'Classificação Internacional de Funcionalidade, Incapacidade e Saúde, da OMS (2001). Referência do modelo biopsicossocial.' },
  { termo: 'LBI', def: 'Lei Brasileira de Inclusão (Lei 13.146/2015). Define pessoa com deficiência por impedimento de longo prazo em interação com barreiras; o art. 63 obriga sites acessíveis.', sinonimos: ['Lei Brasileira de Inclusão'] },
  { termo: 'Acessibilidade', def: 'Condição de alcance e uso, com segurança e autonomia, de espaços, produtos, informação e comunicação, inclusive sistemas e tecnologias (LBI, art. 3º, I).' },
  { termo: 'Tecnologia assistiva', def: 'Produtos, recursos, metodologias, estratégias, práticas e serviços que promovem funcionalidade e autonomia. Fica entre a pessoa e o produto. Ex.: leitor de tela.', sinonimos: ['TA'] },
  { termo: 'Desenho universal', def: 'Projetar produtos e ambientes utilizáveis pelo maior número possível de pessoas, sem adaptação nem projeto especializado (Ronald Mace). Tem 7 princípios.', sinonimos: ['DU'] },
  { termo: 'Design inclusivo', def: 'Abordagem centrada no processo: pergunta quem está sendo excluído e incorpora a diversidade pela participação dessas pessoas no projeto.' },
  { termo: 'Design acessível', def: 'Abordagem que projeta para habilidades de grupos específicos, com um sistema que se adapta. Risco: coletar dados sobre habilidades e esconder as adaptações.' },
  { termo: 'Independência do dispositivo', def: 'O produto funciona com qualquer dispositivo de entrada, desde que cada um consiga as duas ações básicas: foco (chegar ao elemento) e ativação (executar a ação).' },
  { termo: 'Leitor de tela', def: 'Tecnologia assistiva que lê em voz alta (ou em braille) o conteúdo e os controles da tela. Ex.: NVDA, JAWS, VoiceOver, TalkBack.' },
  { termo: 'Armadilha de foco', def: 'Quando o foco do teclado entra num componente e não consegue sair. Falha o critério 2.1.2 da WCAG (nível A).' },
  { termo: 'WCAG', def: 'Web Content Accessibility Guidelines, do W3C. A versão 2.2 (2023) tem 4 princípios, 13 diretrizes e 86 critérios de sucesso nos níveis A, AA e AAA.' },
  { termo: 'POUR', def: 'Os 4 princípios da WCAG: Perceptível, Operável, Compreensível (Understandable) e Robusto.' },
  { termo: 'eMAG', def: 'Modelo de Acessibilidade em Governo Eletrônico: recomendações do governo federal, baseadas na WCAG, obrigatórias nos sites gov.br.' },
  { termo: 'NBR 17225', def: 'Norma técnica da ABNT de acessibilidade em conteúdo e aplicações web, que traz os requisitos da WCAG para o contexto brasileiro.' },
  { termo: 'Duplo diamante', def: 'Mapa do processo de design em quatro fases: Descobrir (diverge), Definir (converge), Desenvolver (diverge) e Entregar (converge).' },
  { termo: 'Brainwriting', def: 'Dinâmica de ideação em que cada pessoa escreve suas ideias antes da discussão. Na versão 6-3-5: seis pessoas, três ideias, cinco minutos por rodada.' },
  { termo: 'Crazy 8', def: 'Dinâmica de ideação: folha dobrada em 8 partes e 8 minutos para desenhar uma ideia em cada parte, sem tempo para refinar.' },
  { termo: 'SVPG', def: 'Silicon Valley Product Group (Marty Cagan). Defende usar protótipos para reduzir quatro riscos: valor, usabilidade, viabilidade técnica e de negócio.' },
  { termo: 'Design especulativo', def: 'Usa artefatos para provocar perguntas sobre futuros possíveis e preferíveis, e não para lançar produto (Dunne e Raby, 2013).' },
  { termo: 'Cone de futuros', def: 'Imagem que abre, a partir do presente, os futuros prováveis, plausíveis e possíveis; os preferíveis são os que queremos.' },
  { termo: 'Ergonomia', def: 'Disciplina sistêmica e orientada ao projeto que olha pessoa, tarefa e ambiente juntos, buscando desempenho e bem-estar ao mesmo tempo.' },
  { termo: 'IEA', def: 'Associação Internacional de Ergonomia. Divide a área em três domínios: física, cognitiva e organizacional.' },
  { termo: 'Antropometria', def: 'Medição do corpo humano (estatura, alcance, largura da mão…) numa população, expressa em percentis.' },
  { termo: 'Percentil', def: 'O percentil Pk de uma medida é o valor abaixo do qual estão k% das pessoas da população. P5 e P95 deixam 90% entre eles.' },
  { termo: 'Biomecânica', def: 'Estuda o que o corpo paga para operar: postura mantida, manuseio e preensão, movimento repetitivo, força e fadiga ao longo do tempo.' },
  { termo: 'Lei de Fitts', def: 'O tempo para acertar um alvo é MT = a + b·log₂(2D/W): cresce com o logaritmo da razão entre distância D e largura W.', sinonimos: ['Fitts'] },
  { termo: 'Índice de dificuldade', def: 'Na Lei de Fitts, ID = log₂(2D/W), medido em bits. Dobrar D soma 1 bit; dobrar W tira 1 bit.', sinonimos: ['ID'] },
  { termo: 'ISO 9241', def: 'Norma de ergonomia da interação humano-sistema, com partes para dispositivos de entrada física, interação tátil e háptica.' },
  { termo: 'Situação incapacitante', def: 'Limitação causada pelo contexto (luz baixa, mão ocupada, ruído, pressa), e não pela pessoa: a capacidade não muda, a situação muda.' },
  { termo: 'Ability-based design', def: 'Design baseado em habilidades (Wobbrock): o sistema se ajusta ao que a pessoa consegue fazer, em vez de exigir que ela se adapte.', sinonimos: ['design baseado em habilidades'] },
  { termo: 'Teste formativo', def: 'Teste feito durante o desenvolvimento para encontrar e corrigir problemas. O oposto é o somativo, que mede e compara com uma referência.', sinonimos: ['formativo'] },
  { termo: 'SUS', def: 'System Usability Scale: questionário de 10 itens que dá uma nota de usabilidade. Com 3 a 5 participantes não sustenta conclusão.' }
];
