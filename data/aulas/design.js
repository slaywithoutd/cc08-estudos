// data/aulas/design.js — carregado depois de data/design.js
// Deck da matéria inteira (uma aula por semana), resumo rápido e glossário de Design / UX.
window.DATA.design.aulas = [];

// ============================================================
// AULA 1 — Acessibilidade e desenho universal
// ============================================================
window.DATA.design.aulas.push({
  semana: 1,
  titulo: 'Acessibilidade e desenho universal',
  resumo: {
    pontos: [
      'Três modelos de deficiência: <b>médico</b> (no corpo; tratar e curar), <b>social</b> (nas barreiras; UPIAS 1976, Mike Oliver) e <b>biopsicossocial</b> (na interação; CIF, OMS 2001). A LBI (2015) é biopsicossocial.',
      'Acessibilidade pergunta "pode ser usado?"; inclusão, "quem participa?"; tecnologia assistiva, "o que está entre a pessoa e o produto?" (inclui serviços e metodologias); desenho universal, "funciona para o maior número sem adaptação?".',
      'Desenho universal foca o <b>produto</b>; design inclusivo, o <b>processo</b>; design acessível, o <b>sistema que se adapta</b> (risco: coletar dados sobre habilidades).',
      'Os 7 princípios do DU: uso equitativo, flexibilidade no uso, uso simples e intuitivo, informação perceptível, tolerância ao erro, baixo esforço físico, tamanho e espaço.',
      'Independência do dispositivo: qualquer entrada (teclado, acionador, voz, eye tracking) precisa conseguir <b>foco</b> e <b>ativação</b>.',
      'WCAG 2.2 (W3C, 2023): 4 princípios POUR, 13 diretrizes, 86 critérios de sucesso; níveis A, AA e AAA, cumulativos.',
      'AA: contraste 4,5:1, texto até 200%, foco visível, alvo de 24×24 px. AAA: contraste 7:1, Libras, sem limite de tempo.',
      'No Brasil: LBI art. 63 (obrigação), ABNT NBR 17225 (norma técnica), eMAG (modelo do governo federal, baseado na WCAG).'
    ],
    chave: 'Pela LBI, a deficiência só se completa quando um impedimento de longo prazo encontra uma barreira; o projeto age sobre a barreira.',
    pegadinha: 'Conformidade AA exige todos os critérios A e todos os AA. Faltar Libras ou contraste 7:1 (AAA) não impede o AA; faltar texto alternativo (A) impede.'
  },
  slides: [
    { deck: 'des-d-modelos' },

    { titulo: 'Duas palavras na alternativa já entregam o modelo de deficiência',
      html: `<div class="diagram"><svg viewBox="0 0 900 150" xmlns="http://www.w3.org/2000/svg">
<line class="edge" x1="30" y1="60" x2="870" y2="60" marker-end="url(#seta)"/>
<g data-s="1"><circle class="node hl" cx="120" cy="60" r="11"/><text class="lbl" x="120" y="35" text-anchor="middle">1976</text><text class="lbl" x="120" y="95" text-anchor="middle">UPIAS</text><text class="lbl peq muted" x="120" y="115" text-anchor="middle">modelo social</text></g>
<g data-s="2"><circle class="node roxo" cx="360" cy="60" r="11"/><text class="lbl" x="360" y="35" text-anchor="middle">2001</text><text class="lbl" x="360" y="95" text-anchor="middle">CIF (OMS)</text><text class="lbl peq muted" x="360" y="115" text-anchor="middle">biopsicossocial</text></g>
<g data-s="3"><circle class="node" cx="580" cy="60" r="11"/><text class="lbl" x="580" y="35" text-anchor="middle">2006</text><text class="lbl" x="580" y="95" text-anchor="middle">Convenção da ONU</text></g>
<g data-s="3"><circle class="node ok" cx="790" cy="60" r="11"/><text class="lbl" x="790" y="35" text-anchor="middle">2015</text><text class="lbl" x="790" y="95" text-anchor="middle">LBI (Lei 13.146)</text><text class="lbl peq muted" x="790" y="115" text-anchor="middle">biopsicossocial</text></g>
</svg></div>
<div class="trap" data-s="4"><h4>Social não é biopsicossocial</h4><p>"UPIAS", "Oliver" ou "deficiência produzida pelas barreiras" → <b>social</b>. "CIF", "fatores pessoais" ou "interação entre corpo, atividade e ambiente" → <b>biopsicossocial</b>.</p></div>` },

    { titulo: 'Cada tipo de deficiência esbarra numa barreira digital diferente',
      html: `<table class="tbl">
<tr><th>Tipo</th><th>Barreira típica</th><th>O que ajuda</th></tr>
<tr data-s="1"><td><b>Física</b></td><td>alvo pequeno, arrastar, só mouse</td><td>teclado, voz, alvo grande</td></tr>
<tr data-s="1"><td><b>Auditiva</b></td><td>vídeo sem legenda, alerta só sonoro</td><td>legenda, Libras, sinal visual</td></tr>
<tr data-s="2"><td><b>Visual</b></td><td>imagem sem texto alternativo, só cor</td><td>leitor de tela, contraste, zoom</td></tr>
<tr data-s="2"><td><b>Intelectual</b></td><td>texto complexo, muitos passos</td><td>linguagem simples, um passo por vez</td></tr>
<tr data-s="3"><td><b>Psicossocial</b></td><td>contadores, alertas agressivos</td><td>previsibilidade, controle</td></tr>
<tr data-s="3"><td><b>TEA</b> (Lei 12.764)</td><td>sobrecarga sensorial, layout que muda</td><td>consistência, controlar animação</td></tr>
<tr data-s="3"><td><b>Múltipla</b></td><td>soma das barreiras (ex.: surdocegueira)</td><td>vários canais ao mesmo tempo</td></tr>
</table>
<div class="card hl" data-s="4"><span class="lbl">Não confunda</span>Braço engessado é limitação <b>temporária</b>; a LBI exige impedimento <b>de longo prazo</b>. (Tabela de autoestudo.)</div>` },

    { titulo: 'Acessibilidade, inclusão, TA e desenho universal respondem a perguntas diferentes',
      html: `<div class="grid g4">
<div class="card" data-s="1"><span class="lbl">Acessibilidade</span><b>"O produto pode ser usado?"</b><br>Alcance e uso com segurança e autonomia (LBI, art. 3º, I).<br><i>Ex.: alto contraste</i></div>
<div class="card" data-s="2"><span class="lbl">Inclusão</span><b>"Quem pode participar?"</b><br>Mais ampla que a deficiência: língua, idade, cultura, renda.<br><i>Ex.: intérprete de Libras</i></div>
<div class="card" data-s="3"><span class="lbl">Tecnologia assistiva</span><b>"O que está entre a pessoa e o produto?"</b><br>Produtos, recursos, metodologias, práticas e serviços.<br><i>Ex.: leitor de tela</i></div>
<div class="card" data-s="4"><span class="lbl">Desenho universal</span><b>"Funciona para o maior número sem adaptação?"</b><br>Ronald Mace.<br><i>Ex.: rampa na entrada principal</i></div>
</div>
<div class="trap" data-s="5"><h4>TA não é só equipamento</h4><p>Inclui metodologias e serviços (CAT, 2006; LBI, art. 3º, III). A TA a pessoa traz; o desenho universal está no produto.</p></div>` },

    { titulo: 'Desenho universal mira o produto, o inclusivo mira o processo e o acessível adapta o sistema',
      html: `<table class="tbl">
<tr><th></th><th>Desenho universal</th><th>Design inclusivo</th><th>Design acessível</th></tr>
<tr data-s="1"><td><b>Pergunta</b></td><td>Funciona para o maior número sem adaptação?</td><td>Quem estamos excluindo, e como?</td><td>O que esta pessoa consegue fazer?</td></tr>
<tr data-s="2"><td><b>Foco</b></td><td>o produto</td><td>o processo</td><td>o sistema adaptativo</td></tr>
<tr data-s="3"><td><b>Trata a diferença</b></td><td>absorve no projeto padrão</td><td>incorpora pela participação</td><td>acomoda pela adaptação</td></tr>
<tr data-s="4"><td><b>Risco</b></td><td>o "todos" apaga necessidades conflitantes</td><td>só valer quando beneficia a maioria</td><td>coletar dados sobre habilidades e esconder as adaptações</td></tr>
</table>
<div class="key" data-s="5">DU = produto · inclusivo = processo (co-criação) · acessível = adaptação ao que a pessoa consegue.</div>` },

    { titulo: 'O mesmo projeto do TAPI usa as três abordagens ao mesmo tempo',
      html: `<div class="card navy" data-s="1"><span class="lbl">TAPI</span>Luz e som em cada peça de roupa, na ordem, e um botão para confirmar. Se a pessoa demora, o alerta escala: 60 s luz forte e som, 120 s aviso ao cuidador.</div>
<div class="quiz"><p class="q" data-s="2">Classifique: (a) botão grande e iluminado em toda peça; (b) chamar terapeutas, cuidadores e pacientes para testar; (c) a terapeuta ajustar os 60 s e 120 s a cada paciente.</p>
<p class="r" data-s="3">(a) <b>Desenho universal</b>: no produto, para todos. (b) <b>Inclusivo</b>: traz quem seria excluído para o processo. (c) <b>Acessível</b>: o sistema se ajusta à pessoa.</p></div>` },

    { titulo: 'Acessibilidade é um resultado que se audita; design inclusivo é um jeito de projetar',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Acessibilidade = resultado</span>Pessoas com deficiência conseguem perceber, operar e entender. Dá para auditar contra critérios (WCAG).</div>
<div class="card" data-s="2"><span class="lbl">Design inclusivo = metodologia</span>Considera toda a diversidade (idade, idioma, renda, letramento, situação) e envolve essas pessoas no processo.</div>
</div>
<div class="flow" data-s="3"><div class="card"><span class="lbl">Permanente</span>um braço só</div><span class="arr">·</span><div class="card"><span class="lbl">Temporário</span>braço engessado</div><span class="arr">·</span><div class="card"><span class="lbl">Situacional</span>bebê no colo</div><span class="arr">→</span><div class="card hl">operar com <b>uma mão</b></div></div>
<p data-s="4">Resolver o caso permanente atende os outros dois. Um produto pode passar na auditoria e ainda excluir (linguagem técnica demais, por exemplo). (Leitura de autoestudo.)</p>` },

    { titulo: 'O desenho universal tem 7 princípios, e o slide original pulou um deles',
      html: `<table class="tbl">
<tr><th>#</th><th>Princípio</th><th>Físico</th><th>Digital</th></tr>
<tr data-s="1"><td>1</td><td><b>Uso equitativo</b></td><td>rampa na entrada principal</td><td>um único site para todos</td></tr>
<tr data-s="2" data-s-cls="5:hl"><td>2</td><td><b>Flexibilidade no uso</b></td><td>tesoura para destros e canhotos</td><td>mouse, teclado, toque ou voz</td></tr>
<tr data-s="3"><td>3</td><td><b>Uso simples e intuitivo</b></td><td>comando de função evidente</td><td>fluxo linear, linguagem simples</td></tr>
<tr data-s="3"><td>4</td><td><b>Informação perceptível</b></td><td>elevador com som e luz</td><td>legenda; não depender de cor</td></tr>
<tr data-s="4"><td>5</td><td><b>Tolerância ao erro</b></td><td>tampa sobre botão crítico</td><td>desfazer e confirmar</td></tr>
<tr data-s="4"><td>6</td><td><b>Baixo esforço físico</b></td><td>maçaneta de alavanca</td><td>poucos passos, sem arrastar</td></tr>
<tr data-s="4"><td>7</td><td><b>Tamanho e espaço</b></td><td>balcão em altura acessível</td><td>alvo de toque com tamanho mínimo</td></tr>
</table>
<div class="card hl" data-s="5"><span class="lbl">Atenção</span>O slide original pulou a Flexibilidade e numerou "Simples" como 2. A lista canônica (Center for Universal Design, 1997) tem 7, nesta ordem.</div>` },

    { titulo: 'Os princípios que se parecem se separam por uma pergunta',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Equitativo × Flexível</b><span>não segregar × dar escolha. TAPI: o mesmo dispositivo para todos na casa × montar a rotina digitando a DSL ou pela interface visual.</span></div>
<div class="row" data-s="2"><b>Simples × Perceptível</b><span>entender × perceber pelos sentidos. TAPI: um passo por vez × luz e som juntos.</span></div>
<div class="row" data-s="3"><b>Esforço × Tamanho</b><span>força e fadiga × alcance e postura. Maçaneta de alavanca × altura do balcão.</span></div>
</div>
<div class="trap" data-s="4"><h4>Tolerância ao erro não é impedir o erro</h4><p>É reduzir a consequência. No TAPI, o botão da peça errada não avança nem apaga nada: a pista certa se repete.</p></div>` },

    { titulo: 'Qualquer dispositivo de entrada se reduz a duas ações: foco e ativação',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Entrada</span>teclado (comum ou alternativo), apontadores (mouse de cabeça, eye tracking), toque, voz, acionadores com varredura (até seletor por mordida)</div>
<div class="card" data-s="1"><span class="lbl">Saída</span>visual (ampliação, contraste), sonora (NVDA, JAWS, VoiceOver, TalkBack), tátil (linha braille), Libras (VLibras, Hand Talk)</div>
</div>
<div class="diagram" data-s="2"><svg viewBox="0 0 900 190" xmlns="http://www.w3.org/2000/svg">
<rect class="box" x="10" y="8" width="170" height="34" rx="6"/><text class="lbl" x="95" y="31" text-anchor="middle">teclado</text>
<rect class="box" x="10" y="52" width="170" height="34" rx="6"/><text class="lbl" x="95" y="75" text-anchor="middle">acionador</text>
<rect class="box" x="10" y="96" width="170" height="34" rx="6"/><text class="lbl" x="95" y="119" text-anchor="middle">voz</text>
<rect class="box" x="10" y="140" width="170" height="34" rx="6"/><text class="lbl" x="95" y="163" text-anchor="middle">eye tracking</text>
<line class="edge" x1="185" y1="91" x2="320" y2="55" marker-end="url(#seta)"/><line class="edge" x1="185" y1="91" x2="320" y2="135" marker-end="url(#seta)"/>
<g data-s="3"><rect class="node hl" x="330" y="30" width="190" height="50" rx="8"/><text class="lbl" x="425" y="53" text-anchor="middle">Foco</text><text class="lbl peq" x="425" y="71" text-anchor="middle">chegar até o elemento</text></g>
<g data-s="3"><rect class="node hl" x="330" y="110" width="190" height="50" rx="8"/><text class="lbl" x="425" y="133" text-anchor="middle">Ativação</text><text class="lbl peq" x="425" y="151" text-anchor="middle">executar a ação</text></g>
<g data-s="4"><line class="edge ok" x1="525" y1="55" x2="620" y2="90" marker-end="url(#seta-ok)"/><line class="edge ok" x1="525" y1="135" x2="620" y2="100" marker-end="url(#seta-ok)"/>
<rect class="node ok" x="630" y="65" width="260" height="60" rx="8"/><text class="lbl mono" x="760" y="92" text-anchor="middle">&lt;button&gt; &lt;a&gt; nativos</text><text class="lbl peq" x="760" y="112" text-anchor="middle">todo dispositivo funciona</text></g>
</svg></div>
<p data-s="5">Se a interface depende de hover, de arrastar ou de clique em coordenada, só o mouse funciona.</p>` },

    { titulo: 'Testar só com o teclado é o teste de acessibilidade mais barato',
      html: `<table class="tbl">
<tr><th>Barreira</th><th>O que acontece</th><th>WCAG 2.2</th></tr>
<tr data-s="1"><td><b>Inalcançável</b></td><td>"botão" feito de &lt;div onclick&gt; não recebe foco</td><td>2.1.1 Teclado (A)</td></tr>
<tr data-s="2"><td><b>Armadilha de foco</b></td><td>o foco entra no editor e não sai</td><td>2.1.2 (A)</td></tr>
<tr data-s="3"><td><b>Foco invisível</b></td><td>CSS com outline: none</td><td>2.4.7 Foco visível (AA)</td></tr>
<tr data-s="3"><td><b>Foco escondido</b></td><td>atrás de cabeçalho fixo ou banner</td><td>2.4.11 (AA, nova)</td></tr>
<tr data-s="4"><td><b>Só arrastar</b></td><td>montar a rotina só arrastando blocos</td><td>2.5.7 (AA, nova)</td></tr>
</table>
<div class="trap" data-s="5"><h4>Modal que segura o foco não é armadilha</h4><p>O diálogo deve manter o foco dentro dele. A falha é não ter saída por teclado (Esc ou botão "Fechar" focável).</p></div>` },

    { titulo: 'A WCAG 2.2 organiza 86 critérios testáveis em 4 princípios: POUR',
      html: `<div class="flow" data-s="1"><div class="card"><b>4</b> princípios</div><span class="arr">→</span><div class="card"><b>13</b> diretrizes</div><span class="arr">→</span><div class="card"><b>86</b> critérios de sucesso</div><span class="arr">→</span><div class="card">nível <b>A, AA ou AAA</b></div></div>
<div class="grid g4">
<div class="card" data-s="2"><span class="lbl">Perceptível</span>Dá para perceber sem ver? Sem ouvir? Sem distinguir cor?</div>
<div class="card" data-s="3"><span class="lbl">Operável</span>Dá para fazer só com teclado? Com tempo extra? Sem arrastar?</div>
<div class="card" data-s="4"><span class="lbl">Compreensível</span>A pessoa entende, prevê o que acontece e sabe corrigir o erro?</div>
<div class="card" data-s="5"><span class="lbl">Robusto</span>A tecnologia assistiva sabe o nome, o papel e o estado do componente?</div>
</div>
<p data-s="6">W3C, versão 2.2 publicada em 2023.</p>` },

    { titulo: 'Para classificar no POUR, pergunte onde a pessoa trava',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Foto sem texto alternativo</b><span data-s="2">→ <b>Perceptível</b> (1.1.1, A)</span></div>
<div class="row" data-s="1"><b>Menu que só abre com o mouse por cima</b><span data-s="2">→ <b>Operável</b> (2.1.1, A)</span></div>
<div class="row" data-s="1"><b>Erro "Falha 0x3F" sem dizer o que corrigir</b><span data-s="2">→ <b>Compreensível</b> (3.3.1, A)</span></div>
<div class="row" data-s="1"><b>"Botão" de div que o leitor anuncia só como "clicável"</b><span data-s="2">→ <b>Robusto</b> (4.1.2, A)</span></div>
</div>
<div class="trap" data-s="3"><h4>Operável × Robusto</h4><p>Não funciona com teclado → Operável. Funciona, mas a tecnologia assistiva não sabe o que é (sem nome, papel, estado) → Robusto. Não ver ou ouvir → Perceptível; ver e não entender → Compreensível.</p></div>` },

    { titulo: 'Os níveis são cumulativos: AA exige todo o A e todo o AA',
      html: `<div class="split"><div><div class="diagram"><svg viewBox="0 0 420 300" xmlns="http://www.w3.org/2000/svg">
<rect class="box" x="5" y="5" width="410" height="290" rx="12"/><text class="lbl peq" x="20" y="30">AAA: 7:1, Libras, sem limite de tempo</text>
<rect class="node hl" x="30" y="45" width="360" height="235" rx="12" data-s="1"/><text class="lbl peq" x="45" y="70" data-s="1">AA: 4,5:1, texto 200%, foco visível</text><text class="lbl peq" x="45" y="92" data-s="1">alvo 24×24 px, alternativa a arrastar</text>
<rect class="node ok" x="60" y="110" width="300" height="150" rx="12" data-s="2"/><text class="lbl" x="75" y="140" data-s="2">A: texto alternativo,</text><text class="lbl" x="75" y="164" data-s="2">teclado, legenda gravada,</text><text class="lbl" x="75" y="188" data-s="2">sem armadilha de foco,</text><text class="lbl" x="75" y="212" data-s="2">cor não é o único meio</text>
</svg></div></div>
<div><div class="quiz"><p class="q" data-s="3">Auditoria da IDE do TAPI: (1) texto de ajuda com contraste 3:1; (2) tutorial em vídeo sem Libras; (3) foco do teclado invisível; (4) editor com contraste 5:1. Quais impedem o AA?</p>
<p class="r" data-s="4"><b>1 e 3.</b> 3:1 &lt; 4,5:1 e foco visível é AA. Libras é AAA, e 5:1 ≥ 4,5:1 passa no AA (só não chega a 7:1).</p></div></div></div>` },

    { titulo: 'No Brasil, a lei obriga e as normas dizem como',
      html: `<div class="grid g3">
<div class="card" data-s="1"><span class="lbl">LBI, art. 63</span>Obriga acessibilidade nos sites de empresas com sede ou representação no país e de órgãos de governo, segundo as diretrizes internacionais.</div>
<div class="card" data-s="2"><span class="lbl">ABNT NBR 17225</span>Norma técnica brasileira de acessibilidade web: traz os requisitos da WCAG para o contexto nacional.</div>
<div class="card" data-s="3"><span class="lbl">eMAG (autoestudo)</span>Modelo de acessibilidade do governo federal, baseado na WCAG; obrigatório nos sites gov.br. Barra de acessibilidade e atalhos padronizados.</div>
</div>
<div class="key" data-s="4">WCAG = padrão internacional do W3C · eMAG = modelo do governo brasileiro baseado na WCAG · NBR 17225 = norma técnica · LBI art. 63 = obrigação legal.</div>` }
  ]
});

// ============================================================
// AULA 2 — Prototipação exploratória
// ============================================================
window.DATA.design.aulas.push({
  semana: 2,
  titulo: 'Prototipação exploratória',
  resumo: {
    pontos: [
      '1 problema = N soluções. O duplo diamante abre (diverge) e fecha (converge) duas vezes: Descobrir → Definir → Desenvolver → Entregar.',
      'Desenvolver é a <b>divergência</b> do segundo diamante (o slide escreve "criar", "propositiva"). Definir e Entregar convergem.',
      'Dinâmicas de ideação: brainwriting individual, brainwriting 6-3-5 (seis pessoas, três ideias, cinco minutos), "E se…" e Crazy 8 (8 ideias em 8 minutos).',
      'Os 4 princípios da prototipação: experimentar do jeito mais rápido; materiais na velocidade do pensamento; fazer é a melhor maneira de pensar; divirta-se.',
      'Todo protótipo é um filtro: define possibilidades de futuro e apaga outras. Por isso, vários protótipos toscos no começo, e a fidelidade sobe com a pergunta.',
      'SVPG (autoestudo): protótipos reduzem quatro riscos antes da engenharia: valor, usabilidade, viabilidade técnica e viabilidade de negócio.',
      'Design especulativo (Dunne e Raby): o artefato provoca a pergunta "queremos esse futuro?"; o cone de futuros vai do provável ao preferível. O exploratório investiga um material ou tecnologia.'
    ],
    chave: 'O protótipo é um instrumento de aprendizagem, e não o produto final: cada protótipo responde a uma pergunta e reduz um risco.',
    pegadinha: '"Desenvolver é uma fase convergente" está errado: é a segunda divergência. E protótipo de alta fidelidade logo no início não evita retrabalho, só encarece e apaixona a equipe pela solução.'
  },
  slides: [
    { titulo: 'Um problema tem muitas soluções, e a primeira raramente é a melhor',
      html: `<div class="flow"><div class="card" data-s="1"><span class="lbl">Problema do TAPI</span>A pessoa esquece a ordem das roupas ao se vestir.</div><span class="arr" data-s="2">→</span>
<div class="card" data-s="2"><span class="lbl">Solução óbvia</span>um app de lembrete no celular</div></div>
<div class="grid g4" data-s="3"><div class="card">luz na peça</div><div class="card">cartões com figuras</div><div class="card">relógio que vibra</div><div class="card">assistente de voz</div></div>
<p class="big" data-s="4">1 problema = N soluções</p>
<p data-s="5">Quem agarra a primeira ideia nunca descobre as outras. O método da aula obriga a abrir antes de fechar.</p>` },

    { titulo: 'O duplo diamante diverge e converge duas vezes',
      html: `<table class="tbl">
<tr><th>Fase</th><th>Movimento</th><th>O que se faz</th><th>No TAPI</th></tr>
<tr data-s="1"><td><b>Descobrir</b></td><td>diverge</td><td>pesquisar, observar, ouvir</td><td>acompanhar terapeutas e famílias na hora de vestir</td></tr>
<tr data-s="2"><td><b>Definir</b></td><td>converge</td><td>sintetizar e escolher o problema</td><td>"ela perde a sequência, não a capacidade de se vestir"</td></tr>
<tr data-s="3"><td><b>Desenvolver</b></td><td>diverge</td><td>gerar soluções, ideação, protótipos rápidos</td><td>Crazy 8 de formas de indicar a próxima peça</td></tr>
<tr data-s="4"><td><b>Entregar</b></td><td>converge</td><td>testar, refinar, escolher</td><td>testar luz + som + botão com terapeutas</td></tr>
</table>
<div class="trap" data-s="5"><h4>Desenvolver não converge</h4><p>É a divergência do segundo diamante (o slide escreve "criar" e "propositiva"). Primeiro diamante: o problema certo. Segundo: a solução certa.</p></div>` },

    { titulo: 'No brainwriting, cada um escreve antes de alguém falar',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Brainwriting individual</span><ol class="steps"><li>apresenta-se o problema</li><li>cada um escreve, em tempo fixo</li><li>ideias parecidas viram um conceito</li><li>discussão coletiva</li></ol></div>
<div class="card" data-s="2"><span class="lbl">Brainwriting 6-3-5</span><b>6</b> pessoas, <b>3</b> ideias, <b>5</b> minutos. Cada um escreve 3 ideias na folha e passa para o próximo, que pode construir sobre as anteriores. No fim, o grupo discute tudo.</div>
</div>
<div class="key" data-s="3">Por que funciona: as ideias nascem em silêncio. Quem fala mais alto não domina, e ninguém se ancora na primeira ideia dita.</div>` },

    { titulo: '"E se…" estressa a ideia, e o Crazy 8 força a passar da ideia óbvia',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">"E se…"</span>Uma pessoa confronta a ideia com "e se…"; a seguinte responde e é confrontada. Repete-se até todos passarem pelos dois papéis.</div>
<div class="card" data-s="2"><span class="lbl">Crazy 8</span>Folha dobrada em 8, 8 minutos, uma ideia por parte. Sem tempo para refinar, a pessoa chega nas "malucas".</div>
</div>
<div class="rows" data-s="3">
<div class="row"><b>E se ela estiver de costas para a luz?</b><span>o som toca junto → informação perceptível</span></div>
<div class="row" data-s="4"><b>E se ela apertar o botão da peça errada?</b><span>não avança e repete a pista → tolerância ao erro</span></div>
</div>
<p data-s="5">No TAPI, cada resposta a um "e se" virou requisito.</p>` },

    { titulo: 'O 6-3-5 clássico gera mais de cem ideias em meia hora',
      html: `<div class="quiz"><p class="q" data-s="1">No formato clássico, cada uma das 6 pessoas tem a própria folha, escreve 3 ideias em 5 minutos e passa a folha adiante, até cada folha passar pelas 6 pessoas. Quantas ideias saem, e em quanto tempo?</p>
<p class="r" data-s="2">6 folhas × 6 rodadas × 3 ideias = <b>108 ideias</b>; 6 rodadas × 5 min = <b>30 minutos</b>.</p></div>
<div class="card" data-s="3"><span class="lbl">Nota</span>O slide descreve uma versão simplificada, com uma folha circulando. O espírito é o que cai: quantidade antes de qualidade, escrever antes de falar.</div>
<div class="card" data-s="4"><span class="lbl">Caixas de ferramentas</span>Service Design Tools, Hyper Island Toolbox, Design a Better Business.</div>` },

    { titulo: 'Protótipo bom no começo é tosco, rápido e certeiro',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">1. Experimente do jeito mais rápido</span>Quanto menos tempo refinando, mais tempo para tentar novas ideias.</div>
<div class="card" data-s="2"><span class="lbl">2. Materiais na velocidade do pensamento</span>Não reinvente a roda: parta de produtos existentes, combine, desmonte.</div>
<div class="card" data-s="3"><span class="lbl">3. Fazer é a melhor maneira de pensar</span>Quebrar faz parte. Documente sempre, para não passar duas vezes pelo mesmo lugar.</div>
<div class="card" data-s="4"><span class="lbl">4. Divirta-se!</span></div>
</div>
<div class="key" data-s="5">O protótipo é um instrumento de aprendizagem, e não o produto final.</div>` },

    { titulo: 'Um bloco de madeira já responde se um aparelho cabe na rotina',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Palmtop (anos 1990)</span>Bloco de madeira com a interface impressa, levado no bolso. A pessoa "usava" e registrava os toques.<br><b data-s="2">Pergunta respondida: isso cabe no dia a dia? Sem nenhum circuito.</b></div>
<div class="card" data-s="3"><span class="lbl">Light painting wi-fi (Oslo, 2013)</span>Uma haste de luzes acende conforme o sinal wi-fi e é fotografada em longa exposição pela cidade.<br><b data-s="4">Não é produto: torna visível o invisível e explora os limites da tecnologia.</b></div>
</div>
<p data-s="5">Os dois são baratos e mirados numa pergunta só. O primeiro é um protótipo de uso; o segundo é exploratório.</p>` },

    { titulo: 'Todo protótipo é um filtro: escolher o que prototipar já decide o que se vai aprender',
      html: `<div class="split"><div>
<div class="card" data-s="1"><span class="lbl">Se o primeiro protótipo do TAPI for um app</span>A equipe aprende sobre telas e notificações e nunca descobre se um objeto preso à roupa funcionaria melhor.</div>
<div class="card hl" data-s="2"><span class="lbl">Por isso</span>Vários protótipos toscos no começo, e não um único caprichado.</div>
</div><div>
<div class="diagram" data-s="3"><svg viewBox="0 0 360 250" xmlns="http://www.w3.org/2000/svg">
<line class="edge" x1="30" y1="225" x2="330" y2="225" marker-end="url(#seta)"/><text class="lbl peq muted" x="180" y="246" text-anchor="middle">a pergunta fica mais específica</text>
<rect class="node" x="30" y="165" width="90" height="55" rx="6"/><text class="lbl peq" x="75" y="197" text-anchor="middle">papel</text>
<rect class="node hl" x="130" y="115" width="90" height="105" rx="6" data-s="4"/><text class="lbl peq" x="175" y="172" text-anchor="middle" data-s="4">luz + botão</text>
<rect class="node ok" x="230" y="55" width="90" height="165" rx="6" data-s="5"/><text class="lbl peq" x="275" y="142" text-anchor="middle" data-s="5">kit completo</text>
<text class="lbl peq muted" x="20" y="20">fidelidade</text>
</svg></div></div></div>
<div class="trap" data-s="6"><h4>"Alta fidelidade cedo evita retrabalho"</h4><p>Falso no espírito da aula: custa caro, apaixona a equipe e faz o participante comentar acabamento em vez da ideia.</p></div>` },

    { titulo: 'Para o SVPG, cada protótipo existe para reduzir um risco antes da engenharia',
      html: `<table class="tbl">
<tr><th>Risco</th><th>Pergunta</th><th>No TAPI</th></tr>
<tr data-s="1"><td><b>Valor</b></td><td>As pessoas vão querer usar ou comprar?</td><td>Clínicas e famílias adotariam o kit?</td></tr>
<tr data-s="2"><td><b>Usabilidade</b></td><td>Conseguem descobrir como usar?</td><td>A terapeuta monta a rotina na IDE sem ajuda?</td></tr>
<tr data-s="3"><td><b>Viabilidade técnica</b></td><td>Conseguimos construir com o que temos?</td><td>O microcontrolador lê o botão com latência aceitável? A bateria dura?</td></tr>
<tr data-s="4"><td><b>Viabilidade de negócio</b></td><td>Funciona para custo, vendas, jurídico?</td><td>O custo por kit cabe no orçamento da clínica?</td></tr>
</table>
<p data-s="5">Silicon Valley Product Group, Marty Cagan (autoestudo). Para valor, vale até o "mágico de Oz": uma pessoa simula o sistema por trás.</p>` },

    { titulo: 'Conseguir usar não prova que vale a pena usar',
      html: `<div class="flow"><div class="card" data-s="1"><span class="lbl">Protótipo clicável</span>testado com 5 terapeutas</div><span class="arr" data-s="2">→</span><div class="card ok" data-s="2"><span class="lbl">Reduz</span>risco de <b>usabilidade</b></div><span class="arr" data-s="3">≠</span><div class="card" data-s="3"><span class="lbl">Não responde</span>se as clínicas vão pagar (<b>valor</b>)</div></div>
<div class="trap" data-s="4"><h4>Usabilidade ≠ valor</h4><p>Uma alternativa que conclui "o produto tem valor" a partir de um teste de usabilidade bem-sucedido está errada. A mesma frase volta na Aula 4.</p></div>
<div class="key" data-s="5">Cada risco pede um protótipo diferente: escolha o protótipo pela pergunta que ele responde.</div>` },

    { titulo: 'O design especulativo usa o protótipo para perguntar que futuro queremos',
      html: `<div class="split"><div><div class="diagram"><svg viewBox="0 0 440 280" xmlns="http://www.w3.org/2000/svg">
<circle class="node" cx="40" cy="140" r="12"/><text class="lbl peq" x="40" y="172" text-anchor="middle">hoje</text>
<path class="box" d="M52,140 L420,20 L420,260 Z" data-s="1"/><text class="lbl peq" x="400" y="45" text-anchor="end" data-s="1">possível</text>
<path class="node roxo" d="M52,140 L420,60 L420,220 Z" data-s="2"/><text class="lbl peq" x="400" y="80" text-anchor="end" data-s="2">plausível</text>
<path class="node hl" d="M52,140 L420,105 L420,175 Z" data-s="3"/><text class="lbl peq" x="400" y="145" text-anchor="end" data-s="3">provável</text>
<ellipse class="node ok" cx="250" cy="105" rx="48" ry="20" data-s="4"/><text class="lbl peq" x="250" y="110" text-anchor="middle" data-s="4">preferível</text>
</svg></div></div>
<div><div class="card" data-s="1"><span class="lbl">Design afirmativo</span>"Como fazemos isso funcionar?"</div>
<div class="card hl" data-s="3"><span class="lbl">Design especulativo</span>"Que mundo é esse em que isso existe? Queremos esse mundo?"</div>
<p data-s="5">O cone de futuros (Dunne e Raby, <i>Speculative Everything</i>, 2013): o especulativo trabalha fora do provável para discutir o preferível. Autoestudo.</p></div></div>` },

    { titulo: 'No TAPI, um protótipo provocativo discute autonomia antes de alguém construí-la',
      html: `<div class="card navy" data-s="1"><span class="lbl">Pergunta especulativa</span>Num futuro em que toda roupa tem um chip, quem decide a rotina de uma pessoa com deficiência cognitiva: ela, a terapeuta, a família ou o algoritmo?</div>
<div class="card" data-s="2"><span class="lbl">Protótipo provocativo</span>Um guarda-roupa que <b>trava</b> a peça fora de ordem. Ninguém quer lançar isso; ele serve para o debate de autonomia × controle.</div>
<div class="grid g2" data-s="3"><div class="card"><span class="lbl">Especulativo</span>artefato para debate sobre futuros</div><div class="card"><span class="lbl">Exploratório</span>investiga um material ou tecnologia antes de ter aplicação (ex.: light painting wi-fi)</div></div>` }
  ]
});

// ============================================================
// AULA 3 — Ergonomia
// ============================================================
window.DATA.design.aulas.push({
  semana: 3,
  titulo: 'Ergonomia',
  resumo: {
    pontos: [
      'Todo produto, físico ou digital, exige capacidades: alcance e preensão, precisão do toque, força e giro, visão e audição.',
      'Ergonomia: disciplina sistêmica, orientada ao projeto, que olha pessoa, tarefa e ambiente juntos e busca <b>desempenho e bem-estar</b>. Medir só desempenho justifica fadiga.',
      'Domínios da IEA (autoestudo): física (corpo, postura, cargas), cognitiva (percepção, memória, carga mental) e organizacional (equipes, turnos, processos).',
      'Percentil Pk: valor abaixo do qual estão k% das pessoas. Projetar para a média (P50) não acomoda quase ninguém. Estratégias: projeto para o extremo, faixa ajustável, seleção do usuário.',
      'Alcance se projeta pelo menor (P5); folga e espaço, pelo maior (P95). Dado antropométrico sem população é inútil.',
      'Biomecânica: postura mantida, manuseio e preensão, movimento repetitivo; o que o corpo consegue e por quanto tempo. Tampa à prova de criança barra também quem tem pouca força.',
      'Lei de Fitts: MT = a + b·log₂(2D/W), com D e W na mesma unidade. Só a razão D/W importa; para encurtar sem aumentar o alvo, diminua a distância.',
      'Situação incapacitante: a capacidade não muda, a situação muda. Ability-based design: o sistema se ajusta à pessoa, e não o contrário.'
    ],
    chave: 'Habilidade é uma relação entre pessoa, tarefa e ambiente: declare a capacidade que o produto exige, de quem e em que população.',
    pegadinha: 'Botão de emergência se projeta pelo P5 do alcance, e não pelo P95 nem pela média. E em Fitts não esqueça o a: MT = a + b·ID.'
  },
  slides: [
    { titulo: 'Todo produto exige capacidades, e a ergonomia torna essas exigências explícitas',
      html: `<div class="grid g4">
<div class="card" data-s="1"><span class="lbl">Alcance e preensão</span>chegar e segurar</div>
<div class="card" data-s="1"><span class="lbl">Precisão do toque</span>acertar o alvo</div>
<div class="card" data-s="2"><span class="lbl">Força e giro</span>às vezes ao mesmo tempo</div>
<div class="card" data-s="2"><span class="lbl">Visão e audição</span>perceber a resposta</div>
</div>
<div class="card navy" data-s="3"><span class="lbl">Ergonomia</span>Disciplina sistêmica e orientada ao projeto: olha <b>pessoa, tarefa e ambiente</b> juntos e busca dois resultados, <b>desempenho</b> (a tarefa sai, e sai bem) e <b>bem-estar</b> (o corpo não paga por isso).</div>
<div class="trap" data-s="4"><h4>"Ergonomia é aumentar a produtividade"</h4><p>Incompleto. Medir só o desempenho justifica fadiga: um produto que faz a pessoa se esforçar mais parece bom.</p></div>` },

    { titulo: 'A IEA divide a ergonomia em física, cognitiva e organizacional',
      html: `<table class="tbl">
<tr><th>Domínio</th><th>Olha para</th><th>No TAPI</th></tr>
<tr data-s="1"><td><b>Física</b></td><td>corpo em atividade: medidas, postura, cargas, repetição</td><td>tamanho e força do botão; altura dos dispositivos no guarda-roupa</td></tr>
<tr data-s="2"><td><b>Cognitiva</b></td><td>percepção, memória, raciocínio, carga mental, IHC</td><td>carga mental da terapeuta na IDE; a pessoa entender a pista de sequência</td></tr>
<tr data-s="3"><td><b>Organizacional</b></td><td>sistemas sociotécnicos: equipes, turnos, processos</td><td>quem recebe o aviso dos 120 s, em que turno, e o que faz</td></tr>
</table>
<p data-s="4">Autoestudo: o slide da aula trata só da física, em duas frentes. O corpo (medidas → antropometria; forças e posturas → biomecânica) e os canais (entradas, saídas e Fitts).</p>` },

    { titulo: 'Projetar para a média não acomoda quase ninguém',
      html: `<div class="diagram"><svg viewBox="0 0 900 230" xmlns="http://www.w3.org/2000/svg">
<path class="node" d="M60,190 C230,190 300,30 450,30 C600,30 670,190 840,190 Z"/>
<line class="edge" x1="40" y1="190" x2="860" y2="190"/>
<g data-s="1"><line class="edge hl" x1="450" y1="30" x2="450" y2="190"/><text class="lbl hl" x="450" y="212" text-anchor="middle">P50 (mediana)</text></g>
<g data-s="2"><line class="edge err" x1="245" y1="124" x2="245" y2="190"/><text class="lbl err" x="245" y="212" text-anchor="middle">P5</text><text class="lbl peq" x="150" y="165" text-anchor="middle">5% abaixo</text>
<line class="edge err" x1="655" y1="124" x2="655" y2="190"/><text class="lbl err" x="655" y="212" text-anchor="middle">P95</text><text class="lbl peq" x="750" y="165" text-anchor="middle">5% acima</text></g>
<text class="lbl ok" x="450" y="120" text-anchor="middle" data-s="3">90% entre P5 e P95</text>
</svg></div>
<p data-s="4">Pk é o valor abaixo do qual estão k% das pessoas, numa dimensão e numa população. Metade fica abaixo do P50, e quase ninguém é médio em todas as dimensões ao mesmo tempo.</p>` },

    { titulo: 'Há três estratégias para acomodar corpos diferentes',
      html: `<div class="grid g3">
<div class="card" data-s="1"><span class="lbl">Projeto para o extremo</span>Atende a ponta crítica; o resto, por tabela.<br><i>Porta pelo P95 da estatura; botão pelo P5 do alcance.</i></div>
<div class="card" data-s="2"><span class="lbl">Faixa ajustável</span>Move-se entre dois limites (tipicamente P5 a P95).<br><i>Banco de carro, cadeira de escritório.</i></div>
<div class="card" data-s="3"><span class="lbl">Seleção do usuário</span>Escolhe quem cabe e, portanto, exclui.<br><i>"Altura mínima de 1,40 m" no brinquedo.</i></div>
</div>
<div class="key" data-s="4">Alcance se projeta pelo menor (P5); folga e espaço, pelo maior (P95). Quando pequenos e grandes têm problemas diferentes, faixa ajustável.</div>` },

    { titulo: 'O botão de emergência tem de caber no alcance de quem alcança menos',
      html: `<div class="quiz"><p class="q" data-s="1">Que percentil você usa para a altura máxima de um botão de emergência na parede?</p>
<p class="r" data-s="2"><b>P5 do alcance</b>, de preferência numa população que inclua pessoas em cadeira de rodas. Se quem tem o braço mais curto alcança, todos alcançam.</p></div>
<div class="card hl" data-s="3"><span class="lbl">Dado sem população é dado inútil</span>O P5 de alcance de adultos não é o de crianças ou cadeirantes. "Largura do polegar: 19 mm": medido em quem? É o erro plausível de IA do slide.</div>
<p data-s="4">No TAPI, a altura dos dispositivos depende de onde a pessoa se veste: sentada ou em pé.</p>` },

    { titulo: 'A biomecânica pergunta o que o corpo paga e por quanto tempo aguenta',
      html: `<div class="split"><div>
<div class="rows">
<div class="row" data-s="1"><b>Postura mantida</b><span>a mesma carga, sem pausa (celular com o braço erguido)</span></div>
<div class="row" data-s="2"><b>Manuseio e preensão</b><span>picos de força, com folga entre eles (abrir um pote)</span></div>
<div class="row" data-s="3"><b>Movimento repetitivo</b><span>pouco de cada vez, muitas vezes (cliques)</span></div>
</div></div>
<div><div class="diagram" data-s="4"><svg viewBox="0 0 400 260" xmlns="http://www.w3.org/2000/svg">
<line class="edge" x1="40" y1="220" x2="380" y2="220" marker-end="url(#seta)"/><line class="edge" x1="40" y1="220" x2="40" y2="20" marker-end="url(#seta)"/>
<text class="lbl peq" x="210" y="248" text-anchor="middle">tempo de uso</text><text class="lbl peq" x="48" y="18">capacidade</text>
<line class="edge warn" x1="40" y1="130" x2="370" y2="130" stroke-dasharray="6 5"/><text class="lbl peq" x="365" y="122" text-anchor="end">limite aceitável da tarefa</text>
<path class="edge hl" d="M40,50 C140,60 200,110 360,200" data-s="5"/>
<circle class="node err" cx="241" cy="130" r="7" data-s="6"/><text class="lbl err peq" x="245" y="160" data-s="6">aqui já não consegue</text>
</svg></div></div></div>
<p data-s="6">Uma tarefa fácil por 10 segundos pode ser impossível por 10 minutos.</p>` },

    { titulo: 'A tampa à prova de criança barra junto quem mais precisa do remédio',
      html: `<div class="flow"><div class="card" data-s="1"><span class="lbl">Exige</span>força para baixo <b>e</b> giro, ao mesmo tempo</div><span class="arr" data-s="2">→</span>
<div class="card ok" data-s="2"><span class="lbl">Barra</span>a criança (o alvo)</div><span class="arr" data-s="3">+</span>
<div class="card hl" data-s="3"><span class="lbl">Barra junto</span>idosos e pessoas com artrite: menos força e menos giro na mão</div></div>
<div class="key" data-s="4">Diga a capacidade exigida do ponto de vista de quem usa: não "tampa segura", e sim "exige força axial e torque simultâneos". Escrito assim, fica óbvio quem fica de fora.</div>` },

    { titulo: 'O produto pede algo ao corpo e devolve algo aos sentidos',
      html: `<div class="grid g3">
<div class="card" data-s="1"><span class="lbl">Visão ↔ luz</span>o LED que acende na peça</div>
<div class="card" data-s="2"><span class="lbl">Audição ↔ som</span>o bipe que chama a atenção</div>
<div class="card" data-s="3"><span class="lbl">Força ↔ toque</span>o botão que confirma a peça</div>
</div>
<div class="card navy" data-s="4"><span class="lbl">ISO 9241</span>Norma de ergonomia da interação humano-sistema. Já tem partes para dispositivos de entrada física, interação tátil e interação háptica: antes de inventar, veja o que está normalizado.</div>
<p data-s="5">Do lado da entrada, o tempo para acertar um alvo tem uma lei. É a Lei de Fitts, a seguir.</p>` },

    { deck: 'des-d-fitts' },

    { titulo: 'Na conta de Fitts, o erro mais comum é esquecer o a',
      html: `<div class="quiz"><p class="q" data-s="1">Um dispositivo tem a = 0,2 s e b = 0,15 s/bit. O botão está a D = 120 mm e tem W = 15 mm. Qual o tempo de movimento?</p>
<p class="r" data-s="2">2D/W = 240/15 = 16 → ID = log₂ 16 = <b>4 bits</b>.</p>
<p class="r" data-s="3">MT = 0,2 + 0,15 · 4 = 0,2 + 0,6 = <b>0,8 s</b>.</p></div>
<div class="trap" data-s="4"><h4>0,6 s é a alternativa-armadilha</h4><p>É só b·ID, sem o a. O a é o custo fixo de reagir e começar o movimento: o tempo nunca cai abaixo dele.</p></div>` },

    { titulo: 'Para encurtar o tempo sem aumentar o alvo, traga o alvo para perto',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Perto do cursor</b><span>menu de contexto que abre onde o cursor está; botão ao lado do campo recém-preenchido</span></div>
<div class="row" data-s="2"><b>Perto do polegar</b><span>ações principais na faixa de alcance do polegar no celular</span></div>
<div class="row" data-s="3"><b>Nas bordas</b><span>com mouse, o cursor para na borda: o alvo fica "infinito" naquela direção</span></div>
</div>
<div class="card hl" data-s="4"><span class="lbl">No TAPI</span>No dispositivo, Fitts pesa pouco: o botão é grande e a motricidade está preservada. Na IDE pesa: "salvar rotina" pequeno e no canto oposto ao editor custa tempo a cada uso, e alvo menor que 24×24 px falha a WCAG 2.5.8 (AA).</div>` },

    { titulo: 'A capacidade da pessoa não muda ao longo do dia; a situação muda',
      html: `<div class="grid g4">
<div class="card" data-s="1"><span class="lbl">Luz baixa</span>ou sol na tela</div>
<div class="card" data-s="1"><span class="lbl">Mão ocupada</span>sacola, bebê no colo</div>
<div class="card" data-s="2"><span class="lbl">Ruído</span>som que não se ouve</div>
<div class="card" data-s="2"><span class="lbl">Pressa</span>atenção dividida</div>
</div>
<p class="big" data-s="3">habilidade = pessoa × tarefa × ambiente</p>
<p data-s="4">Ler ao sol é, na prática, uma limitação visual temporária. Isso conversa com o modelo social da Aula 1: qualquer pessoa encontra barreiras, conforme o contexto. Por isso legenda, alto contraste e operar com uma mão beneficiam todos.</p>` },

    { titulo: 'No design baseado em habilidades, quem se adapta é o sistema',
      html: `<div class="diagram"><svg viewBox="0 0 900 170" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><text class="lbl muted" x="20" y="30">arranjo de sempre</text>
<rect class="node" x="200" y="10" width="160" height="40" rx="8"/><text class="lbl" x="280" y="36" text-anchor="middle">a pessoa</text>
<line class="edge err" x1="365" y1="30" x2="535" y2="30" marker-end="url(#seta-err)"/>
<rect class="node" x="540" y="10" width="160" height="40" rx="8"/><text class="lbl" x="620" y="36" text-anchor="middle">o sistema</text>
<text class="lbl err peq" x="720" y="35">a pessoa se adapta, ou desiste</text></g>
<g data-s="2"><text class="lbl hl" x="20" y="120">ability-based design</text>
<rect class="node hl" x="200" y="100" width="160" height="40" rx="8"/><text class="lbl" x="280" y="126" text-anchor="middle">o sistema</text>
<line class="edge ok" x1="365" y1="120" x2="535" y2="120" marker-end="url(#seta-ok)"/>
<rect class="node ok" x="540" y="100" width="160" height="40" rx="8"/><text class="lbl" x="620" y="126" text-anchor="middle">a pessoa</text>
<text class="lbl ok peq" x="720" y="125">o sistema se ajusta</text></g>
</svg></div>
<ol class="steps" data-s="3"><li>Quais são as habilidades do usuário?</li><li>Quais são as circunstâncias e seus impactos nas habilidades?</li><li>Que decisões de projeto acomodam essas habilidades?</li></ol>
<p data-s="4">Proposto por Jacob Wobbrock e colegas (autoestudo): foco no que a pessoa consegue; se o desempenho é ruim, quem muda é o sistema; adaptação transparente e reversível; hardware comum e barato.</p>` },

    { titulo: 'No TAPI, a condição decide a barreira: é sequência, e não força',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Usuário 1: o dispositivo</span>luz, som e botão, para a pessoa na rotina</div>
<div class="card" data-s="1"><span class="lbl">Usuário 2: a IDE</span>para a terapeuta que programa</div>
</div>
<div class="flow" data-s="2"><div class="card">condição <b>cognitiva</b>, motricidade preservada</div><span class="arr">→</span><div class="card hl">barreira <b>sensorial e de sequência</b>, não de força nem alcance</div></div>
<div class="trap" data-s="3"><h4>Ability-based design não é tecnologia assistiva</h4><p>Na TA, a pessoa traz um recurso para caber no produto. No ability-based, o produto muda para caber na pessoa.</p></div>
<p data-s="4">Cada suposição declarada ("alcançar 92 mm com o polegar", medido com régua) vira requisito. Quem fica de fora quando ela não é declarada?</p>` }
  ]
});

// ============================================================
// AULA 4 — Teste de usabilidade moderado
// ============================================================
window.DATA.design.aulas.push({
  semana: 4,
  titulo: 'Teste de usabilidade moderado',
  resumo: {
    pontos: [
      'O teste é uma volta do ciclo (protótipo → teste → iteração), e não a etapa final. O teste da disciplina é <b>formativo</b>: encontra e corrige problemas.',
      'Comportamento, não opinião: teste mostra o que a pessoa faz; entrevista e questionário, o que ela diz.',
      'Conseguir usar não é o mesmo que valer a pena usar: valor e efeito terapêutico ficam fora do alcance do teste.',
      'Dois eixos independentes: qualitativo × quantitativo e moderado × não moderado. Com 3 a 5 participantes saem os problemas e as causas, e não taxa de sucesso nem SUS.',
      'Moderação: piloto, consentimento e papéis antes; durante, testa-se o sistema, o silêncio é ferramenta, não se explica nem se elogia, e ajuda só com critério combinado (toda ajuda vira dado).',
      'Técnicas: eco, bumerangue e Columbo. Pergunta neutra ("O que você espera que aconteça agora?") no lugar da indutora ("ficou claro, né?").',
      'Cadeia dúvida → pergunta → tarefa → evidência → critério → pergunta posterior. Tarefa sem pergunta de investigação é demonstração.',
      'Acessibilidade em testes (autoestudo): recrutar pessoas com deficiência de verdade, deixar cada uma usar a própria tecnologia assistiva, prever tempo extra e consentimento acessível.'
    ],
    chave: 'Pessoas representativas realizam tarefas representativas, e alguém observa o que elas fazem: o resultado é a lista de problemas e as causas deles.',
    pegadinha: 'Moderado não é sinônimo de qualitativo, e "os participantes disseram que acharam fácil" é opinião, e não evidência de usabilidade.'
  },
  slides: [
    { titulo: 'Se a pesquisadora ajudou, o teste mediu a pesquisadora',
      html: `<div class="card navy" data-s="1"><span class="lbl">A cena</span>Durante o teste, a pesquisadora colabora com a participante. As tarefas são concluídas. O teste é um sucesso. O produto é incrível!</div>
<div class="quiz"><p class="q" data-s="2">O que esse teste provou?</p>
<p class="r" data-s="3"><b>Nada sobre o produto.</b> Com ajuda, a tarefa concluída mostra o que a dupla consegue, e não o que a pessoa faria sozinha com a interface.</p></div>
<p data-s="4">O resto da aula ensina a observar sem interferir, começando por onde o teste entra no processo.</p>` },

    { deck: 'des-d-processo' },

    { titulo: 'Para saber se a pessoa consegue, observe o que ela faz, e não o que ela diz',
      html: `<div class="diagram"><svg viewBox="0 0 900 250" xmlns="http://www.w3.org/2000/svg">
<line class="edge" x1="450" y1="10" x2="450" y2="240"/><line class="edge" x1="20" y1="125" x2="880" y2="125"/>
<text class="lbl muted" x="230" y="245" text-anchor="middle">o que dizem</text><text class="lbl muted" x="670" y="245" text-anchor="middle">o que fazem</text>
<text class="lbl muted" x="25" y="22">por que e como?</text><text class="lbl muted" x="25" y="145">quantos?</text>
<g data-s="1"><rect class="node" x="150" y="45" width="160" height="40" rx="8"/><text class="lbl" x="230" y="71" text-anchor="middle">entrevistas</text>
<rect class="node" x="150" y="165" width="160" height="40" rx="8"/><text class="lbl" x="230" y="191" text-anchor="middle">questionários</text></g>
<g data-s="2"><rect class="node hl" x="490" y="30" width="180" height="40" rx="8"/><text class="lbl" x="580" y="56" text-anchor="middle">testes moderados</text>
<rect class="node" x="690" y="30" width="180" height="40" rx="8"/><text class="lbl" x="780" y="56" text-anchor="middle">etnografia, diário</text>
<rect class="node" x="580" y="85" width="200" height="34" rx="8"/><text class="lbl" x="680" y="108" text-anchor="middle">testes não moderados</text>
<rect class="node" x="560" y="165" width="240" height="40" rx="8"/><text class="lbl" x="680" y="191" text-anchor="middle">analytics, testes A/B</text></g>
</svg></div>
<div class="key" data-s="3">"Ela disse que gostou." Isso é opinião, e não prova que ela consegue usar. Teste dá evidência prática; entrevista e questionário dão percepção declarada.</div>` },

    { titulo: 'O teste da disciplina é formativo e não responde se o produto vale a pena',
      html: `<div class="grid g2">
<div class="card hl" data-s="1"><span class="lbl">Formativo</span>Encontra e corrige problemas, durante o desenvolvimento. É o teste da disciplina.</div>
<div class="card" data-s="2"><span class="lbl">Somativo</span>Mede e compara com uma referência (meta, versão anterior, concorrente), em geral no fim.</div>
</div>
<p class="big" data-s="3">conseguir usar ≠ valer a pena usar</p>
<div class="grid g2" data-s="4"><div class="card"><span class="lbl">Fora do alcance</span>se o produto tem valor para quem vai usá-lo</div><div class="card"><span class="lbl">Fora do alcance</span>no TAPI, se a rotina funciona como terapia</div></div>
<p data-s="5">Essas perguntas pedem outros estudos: de valor, clínicos, de longo prazo.</p>` },

    { titulo: 'Tipo de dado e condução são dois eixos independentes',
      html: `<table class="tbl">
<tr><th></th><th>Qualitativo: problemas e causas</th><th>Quantitativo: taxas, tempos, notas</th></tr>
<tr data-s="1"><td><b>Moderado</b>: alguém conduz ao vivo</td><td data-s-cls="3:hl">descobrir problemas e as causas deles</td><td>medir com controle, alguém conduz cada sessão</td></tr>
<tr data-s="2"><td><b>Não moderado</b>: sozinha, gravada</td><td>gravações com fala: pensa em voz alta, sozinha</td><td>sucesso e tempo em amostras maiores</td></tr>
</table>
<p data-s="3">O teste da aula é o quadrante destacado: moderado e qualitativo.</p>
<div class="trap" data-s="4"><h4>Moderado não é sinônimo de qualitativo</h4><p>As perguntas são outras: "que tipo de dado se busca?" e "alguém conduz a sessão?". Existe teste moderado quantitativo e não moderado qualitativo.</p></div>` },

    { titulo: 'Com 3 a 5 participantes, o resultado é a lista de problemas, e não uma taxa',
      html: `<div class="grid g2">
<div class="card ok" data-s="1"><span class="lbl">Sustenta</span>os problemas, onde aparecem e por quê</div>
<div class="card" data-s="2"><span class="lbl">Não sustenta</span>taxa de sucesso e SUS (nota de usabilidade em questionário)</div>
</div>
<div class="card hl" data-s="3"><span class="lbl">Por quê</span>"80% de sucesso" com 5 pessoas é 4 de 5. Esse resultado é compatível com uma taxa real entre cerca de 36% e 98% (intervalo de 95%, Wald ajustado).</div>
<div class="key" data-s="4">Pessoas representativas realizam tarefas representativas, e alguém observa. Na IDE do TAPI: terapeutas ocupacionais (e não colegas de computação) montando rotinas reais de pacientes.</div>` },

    { titulo: 'O moderador faz parte do experimento: tudo o que ele diz muda o comportamento',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Antes da sessão</span><ol class="steps"><li><b>Piloto</b> com alguém de fora do grupo</li><li><b>Consentimento</b> lido e assinado antes da 1ª tarefa</li><li><b>Papéis</b>: moderador conduz, anotador registra</li></ol></div>
<div class="card" data-s="2"><span class="lbl">Durante a sessão</span><ol class="steps"><li>Testa-se o <b>sistema</b>, e não a pessoa</li><li>O <b>silêncio</b> é ferramenta</li><li>Não explicar a interface, não elogiar o acerto</li></ol></div>
</div>
<div class="trap" data-s="3"><h4>Elogiar também interfere, e ajudar não é proibido</h4><p>"Isso, muito bem!" faz a pessoa buscar aprovação. Ajuda só com critério combinado antes (ex.: travou 2 min → pista X), e toda ajuda vira dado: conta como dificuldade naquela etapa.</p></div>` },

    { titulo: 'Eco, bumerangue e Columbo devolvem a palavra ao participante',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Eco</b><span>repetir a última palavra em tom de pergunta. P: "Isso aqui é estranho…" M: "Estranho?"</span></div>
<div class="row" data-s="2"><b>Bumerangue</b><span>devolver a pergunta. P: "Eu aperto aqui?" M: "O que você acha que acontece se apertar?"</span></div>
<div class="row" data-s="3"><b>Columbo</b><span>fingir não saber e deixar a pessoa completar. M: "Então, esse passo aqui… ele serve para…?" (e espera)</span></div>
</div>
<p data-s="4">As três têm o mesmo objetivo: a pessoa revela o modelo mental dela, sem que o moderador entregue a resposta.</p>` },

    { titulo: 'Pergunta neutra abre a expectativa; pergunta indutora entrega a resposta',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Induz</span>"Esse botão ficou claro, né?"<br>Sinais: "né?", adjetivo embutido ("fácil"), rótulo da tela, "por que você não usou X?"</div>
<div class="card ok" data-s="2"><span class="lbl">Neutra</span>"O que você espera que aconteça agora?"<br>Aberta, sem juízo de valor, sem pista do caminho.</div>
</div>
<div class="quiz"><p class="q" data-s="3">Reescreva de forma neutra: "Você achou fácil configurar o alerta?" e "Você clicaria em Escalonar agora?"</p>
<p class="r" data-s="4">"Como foi configurar o alerta?" e "O que você faria agora?" (a segunda usava o rótulo da tela como pista).</p></div>` },

    { titulo: 'Na sessão se registra o que aconteceu; a interpretação vem depois',
      html: `<div class="flow"><div class="card ok" data-s="1"><span class="lbl">Observação</span>"Clicou três vezes no lugar errado"</div><span class="arr" data-s="2">≠</span><div class="card" data-s="2"><span class="lbl">Interpretação</span>"Não entendeu a lógica"</div></div>
<div class="key" data-s="3">Na análise, a interpretação vem depois, com todas as sessões juntas. Uma sessão sozinha não explica a causa.</div>
<p data-s="4">E nem a observação nem o critério de sucesso são "ela disse que achou fácil": isso é opinião.</p>` },

    { titulo: 'Evidência é o que se registra; critério é a linha que define sucesso',
      html: `<div class="card navy" data-s="1"><span class="lbl">Tarefa na IDE do TAPI</span>Configurar o que acontece quando ninguém confirma a peça.</div>
<div class="rows">
<div class="row" data-s="2"><b>Caminho, hesitações e pedidos de ajuda</b><span data-s="3" data-s-cls="3:ok">→ <b>evidência</b></span></div>
<div class="row" data-s="2"><b>Alerta intensificado (60 s) e cuidador avisado (120 s), sem ajuda</b><span data-s="4">→ <b>critério</b></span></div>
<div class="row" data-s="2"><b>"A terapeuta disse que foi tranquilo"</b><span data-s="5">→ <b>nenhum dos dois</b>: opinião</span></div>
</div>
<p data-s="6">Sem a dúvida e a pergunta antes da tarefa, ela vira demonstração, e não teste.</p>` },

    { titulo: 'O participante recebe o objetivo; o caminho fica só com o moderador',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">O participante recebe</span><b>Cenário</b>: quem ele é, onde está, o que quer.<br><b>Enunciado</b>: "Suponha que você…, use o sistema para…"</div>
<div class="card" data-s="2"><span class="lbl">Só o moderador vê</span>Ponto de partida · caminho esperado em etapas (cada etapa vira coluna da planilha) · critério de sucesso · resultado: sucesso, dificuldade ou não conseguiu</div>
</div>
<table class="tbl" data-s="3">
<tr><th>Antes</th><th>Durante</th><th>Depois da tarefa</th><th>No fim</th></tr>
<tr><td>"Como você organiza hoje o treino de uma rotina?"</td><td>"O que você está procurando?"</td><td>"O que foi mais difícil aqui?"</td><td>"Em que situação você não usaria isso?"</td></tr>
</table>` },

    { titulo: 'A ficha do anotador alimenta as duas abas da planilha',
      html: `<div class="diagram"><svg viewBox="0 0 900 210" xmlns="http://www.w3.org/2000/svg">
<g data-s="1"><rect class="node" x="10" y="40" width="270" height="140" rx="10"/><text class="lbl" x="145" y="65" text-anchor="middle">Ficha do anotador</text>
<text class="lbl peq" x="25" y="92">uma por tarefa, na sessão</text><text class="lbl peq" x="25" y="114">o que fez, em ordem</text><text class="lbl peq" x="25" y="134">onde hesitou ou errou</text><text class="lbl peq" x="25" y="154">ajuda recebida; falas entre aspas</text></g>
<g data-s="2"><line class="edge" x1="285" y1="90" x2="440" y2="55" marker-end="url(#seta)"/>
<rect class="node hl" x="450" y="10" width="440" height="80" rx="10"/><text class="lbl" x="670" y="38" text-anchor="middle">Aba Registro: uma linha por participante</text>
<text class="lbl peq" x="670" y="66" text-anchor="middle">resultado da tarefa e de cada etapa: sucesso, dificuldade, não conseguiu</text></g>
<g data-s="3"><line class="edge" x1="285" y1="130" x2="440" y2="160" marker-end="url(#seta)"/>
<rect class="node roxo" x="450" y="115" width="440" height="80" rx="10"/><text class="lbl" x="670" y="143" text-anchor="middle">Aba Ocorrências: um problema por linha</text>
<text class="lbl peq" x="670" y="171" text-anchor="middle">usabilidade ou conteúdo, severidade, quem teve, prioridade</text></g>
</svg></div>
<p data-s="4">Atividade do grupo (25 min): 15 min de esquema e três tarefas, 5 min de roteiro, 5 min de piloto cruzado com alguém de outro grupo, só para ver se o enunciado se entende sem ajuda.</p>` },

    { titulo: 'Testar com pessoas com deficiência exige que o próprio teste seja acessível',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Recrutamento</span>Pessoas com deficiência de verdade. Vendar quem enxerga mede falta de prática, e não o produto.</div>
<div class="card" data-s="2"><span class="lbl">A TA é a do participante</span>O próprio leitor de tela, voz e atalhos. Teste remoto costuma funcionar bem.</div>
<div class="card" data-s="3"><span class="lbl">Tempo e ritmo</span>Tempo extra e pausas. Falar em voz alta compete com o leitor de tela: comente depois.</div>
<div class="card" data-s="4"><span class="lbl">Consentimento acessível</span>Linguagem simples, leitura em voz alta, Libras. Pergunte à pessoa, e não ao cuidador.</div>
</div>
<p data-s="5">Autoestudo. Passe antes a verificação WCAG/eMAG: a sessão não serve para achar imagem sem texto alternativo.</p>` },

    { titulo: 'O que parece rigor muitas vezes tira a pessoa da tecnologia que ela domina',
      html: `<div class="trap" data-s="1"><h4>Quatro erros clássicos de prova</h4><p>(1) Padronizar o equipamento do laboratório para todos. (2) Perguntar ao cuidador em vez da pessoa. (3) Pular a leitura do consentimento para ganhar tempo. (4) Simular a deficiência com a equipe para não incomodar os usuários.</p></div>
<div class="grid g2">
<div class="card" data-s="2"><span class="lbl">TAPI, teste 1: a IDE</span>Com terapeutas. Quem usa leitor de tela traz o próprio setup.</div>
<div class="card" data-s="3"><span class="lbl">TAPI, teste 2: o dispositivo</span>Consentimento em linguagem simples; o cuidador acompanha, mas quem é observado é a pessoa.</div>
</div>
<div class="key" data-s="4">Checklist (WCAG) mostra conformidade; teste com pessoas mostra uso real. As duas coisas são necessárias.</div>` }
  ]
});

// ============================================================
// GLOSSÁRIO
// ============================================================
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
