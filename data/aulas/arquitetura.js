// data/aulas/arquitetura.js — carregado depois de data/arquitetura.js
// Deck da matéria inteira (uma aula por semana), resumo rápido e glossário.
window.DATA.arquitetura.aulas = [];

// ================================================================
// S2 — Fundamentos, desempenho, memória, pipelines e paralelismo
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 2,
  titulo: 'Fundamentos, desempenho, memória, pipelines e paralelismo',
  resumo: {
    pontos: [
      'A <b>ISA</b> é o contrato entre software e hardware; a organização (microarquitetura) é como cada chip a implementa.',
      'Von Neumann: instruções e dados na mesma memória (flexível, gargalo). Harvard: memórias separadas. Chips reais usam Harvard modificada (L1 separadas).',
      '<b>Tempo = IC × CPI / f</b>. Clock sozinho não decide: outra ISA muda IC e CPI.',
      '<b>Amdahl</b>: speedup = 1 / ((1 − F) + F/S); o teto é 1 / (1 − F). F é fração do <i>tempo</i>.',
      '<b>AMAT</b> = acerto + taxa de falta × penalidade. Cache: tag | índice | deslocamento; faltas compulsória, de capacidade e de conflito.',
      'Pipeline de k estágios: k + (N − 1) ciclos. Aumenta a vazão, não encurta a instrução. Load-use custa 1 bolha mesmo com adiantamento.',
      'Só RAW obriga a esperar; WAR e WAW somem com renomeação. CPI = 1 + f<sub>desvio</sub> × taxa de erro × penalidade.',
      'Superescalar + fora de ordem + ROB + especulação (Spectre). SMT mistura threads no mesmo ciclo. Flynn: GPU = SIMD, multicore = MIMD.'
    ],
    chave: 'Desempenho se compara pelo tempo de execução (IC × CPI / f), e o ganho de qualquer melhoria é limitado pela parte que não melhorou (Amdahl).',
    pegadinha: 'Usar a taxa de acerto no lugar da taxa de erro (CPI de desvio) ou esquecer o tempo de acerto no AMAT.'
  },
  slides: [
    { titulo: 'Um computador é uma pilha de abstrações, e o TAPI tem a pilha inteira',
      html: `<div class="split"><div class="diagram"><svg viewBox="0 0 560 330">
<g data-s="1"><rect class="node" x="10" y="280" width="260" height="44" rx="8"/><text class="lbl" x="140" y="307" text-anchor="middle">Transistores</text>
<rect class="node" x="10" y="228" width="260" height="44" rx="8"/><text class="lbl" x="140" y="255" text-anchor="middle">Portas lógicas</text></g>
<g data-s="2"><rect class="node" x="10" y="176" width="260" height="44" rx="8"/><text class="lbl" x="140" y="203" text-anchor="middle">Processador, memória, E/S</text>
<rect class="node hl" x="10" y="124" width="260" height="44" rx="8"/><text class="lbl" x="140" y="151" text-anchor="middle">ISA (linguagem de máquina)</text></g>
<g data-s="3"><rect class="node" x="10" y="72" width="260" height="44" rx="8"/><text class="lbl" x="140" y="99" text-anchor="middle">Compilador</text>
<rect class="node" x="10" y="20" width="260" height="44" rx="8"/><text class="lbl" x="140" y="47" text-anchor="middle">Linguagem de alto nível</text></g>
<g data-s="4"><text class="lbl hl" x="285" y="47">rotina escrita pela terapeuta</text><text class="lbl hl" x="285" y="99">compilador da DSL</text><text class="lbl hl" x="285" y="151">ISA da rotina (bytecode)</text><text class="lbl hl" x="285" y="203">módulo de controle</text><text class="lbl hl" x="285" y="255">NAND, NOR</text><text class="lbl hl" x="285" y="307">bilhões no chip</text></g>
</svg></div><div>
<div class="card" data-s="5"><span class="lbl">A NAND basta</span>Só dá 0 quando as duas entradas são 1.<br><span class="mono">NOT A = NAND(A, A)<br>A AND B = NOT(NAND(A, B))<br>A OR B = NAND(NOT A, NOT B)</span></div>
<div class="card navy" data-s="6">NAND (e NOR) é <b>universal</b>: sozinha constrói qualquer porta. {AND, OR, NOT} também basta, mas não é mínimo.</div>
</div></div>` },

    { titulo: 'Von Neumann junta programa e dado; Harvard separa; os chips reais misturam os dois',
      html: `<div class="diagram"><svg viewBox="0 0 900 185">
<g data-s="1"><text class="lbl" x="210" y="20" text-anchor="middle">Von Neumann (1945)</text>
<rect class="node" x="150" y="32" width="120" height="44" rx="8"/><text class="lbl" x="210" y="59" text-anchor="middle">CPU</text>
<line class="edge" x1="210" y1="78" x2="210" y2="124" marker-end="url(#seta)"/><text class="lbl peq muted" x="220" y="106">um caminho só</text>
<rect class="node warn" x="80" y="126" width="260" height="50" rx="8"/><text class="lbl" x="210" y="156" text-anchor="middle">Memória: instruções + dados</text></g>
<g data-s="2"><text class="lbl" x="690" y="20" text-anchor="middle">Harvard (Mark I, 1944)</text>
<rect class="node" x="630" y="32" width="120" height="44" rx="8"/><text class="lbl" x="690" y="59" text-anchor="middle">CPU</text>
<line class="edge" x1="665" y1="78" x2="590" y2="124" marker-end="url(#seta)"/><line class="edge" x1="715" y1="78" x2="790" y2="124" marker-end="url(#seta)"/>
<rect class="node ok" x="490" y="126" width="190" height="50" rx="8"/><text class="lbl" x="585" y="156" text-anchor="middle">Instruções</text>
<rect class="node ok" x="700" y="126" width="190" height="50" rx="8"/><text class="lbl" x="795" y="156" text-anchor="middle">Dados</text></g>
</svg></div>
<div class="grid g2" data-s="3"><div class="card">Programa é dado: flexível. Mas é uma busca por vez, o <b>gargalo de Von Neumann</b>.</div><div class="card">Busca instrução e dado ao mesmo tempo, mas é rígido. O AVR do Arduino Uno só executa da flash.</div></div>
<div class="card hl" data-s="4"><b>Harvard modificada</b>, o normal hoje: L1 de instruções e L1 de dados separadas; L2, L3 e DRAM unificadas.</div>
<div class="trap" data-s="5"><h4>"Harvard é imune a injeção de código"</h4><p>Falso: dificulta, mas já houve injeção em sensores AVR (2008). Em Von Neumann, a defesa é o bit NX, que proíbe executar páginas de dados.</p></div>` },

    { titulo: 'A ISA é o contrato: o compilador conhece a ISA, não o circuito',
      html: `<div class="split"><div>
<div class="card" data-s="1"><span class="lbl">ISA × organização</span><b>ISA</b>: as instruções visíveis para quem programa. <b>Organização</b> (microarquitetura): como um chip implementa a ISA. Intel e AMD: mesma ISA x86, organizações diferentes.</div>
<div class="card" data-s="2"><span class="lbl">7 dimensões (Hennessy 1.3)</span>classe (registrador-memória × load-store) · endereçamento · modos · operandos · operações · fluxo de controle · codificação (fixa × variável)</div>
</div><div data-s="3">
<p>A mesma função C <span class="mono">proximo(passo, total)</span>, clang -O2:</p>
<table class="tbl"><tr><th>ISA</th><th>instruções</th><th>bytes</th></tr>
<tr><td>x86-64</td><td>5</td><td>14 (1 a 5 por instrução)</td></tr>
<tr><td>ARM Thumb (RP2040)</td><td>6</td><td>12 (2 cada)</td></tr>
<tr><td>RISC-V RV32IM</td><td>5</td><td>20 (4 cada)</td></tr>
<tr><td>AVR (Arduino Uno)</td><td>7</td><td>14</td></tr></table>
</div></div>
<div class="key" data-s="4">Outra ISA muda o IC (e o tamanho do código) e também o CPI. Mesma ISA com outra organização muda o CPI e o clock.</div>` },

    { titulo: 'Compilar traduz antes de rodar; interpretar traduz enquanto roda',
      html: `<div class="flow" data-s="1"><div class="card">Código-fonte</div><span class="arr">→</span><div class="card">compilador → assembly</div><span class="arr">→</span><div class="card">montador → objeto</div><span class="arr">→</span><div class="card">linker → executável</div><span class="arr">→</span><div class="card">loader ou gravador → memória</div></div>
<div class="grid g2" data-s="2"><div class="card"><span class="lbl">Interpretador</span>Traduz e executa uma instrução por vez, sem código-objeto: mais lento, mais flexível. Python compila para bytecode e interpreta o bytecode.</div><div class="card"><span class="lbl">Confiança</span>A cadeia também é alvo: Thompson (1984) mostrou um compilador que insere uma porta dos fundos invisível no código-fonte.</div></div>
<div class="card hl" data-s="3"><span class="lbl">Exemplo: Arduino Uno</span>Flash 32 KB (só ela executa), EEPROM 1 KB. Bootloader 0,5 KB, firmware com interpretador 12 KB. Rotina: 150 B em bytecode, 750 B nativa.</div>
<ol class="steps"><li data-s="4">Bytecode na EEPROM: 1024 / 150 = 6,8 → <b>6 rotinas</b> (rotina pela metade não serve).</li><li data-s="5">Nativo na flash livre: 32 768 − 512 − 12 288 = 19 968 B; 19 968 / 750 = 26,6 → <b>26 rotinas</b>.</li><li data-s="6">Bytecode é dado: chega sem regravar o firmware e pode ser recusado se inválido. Nativo é programa: cada rotina regrava a flash.</li></ol>` },

    { titulo: 'Na ISA da rotina, PASSO é estilo CISC e SINAL, ESPERA, VAI é estilo RISC',
      html: `<table class="tbl" data-s="1"><tr><th></th><th>RISC</th><th>CISC</th></tr>
<tr><td>execução</td><td>direto no hardware</td><td>microcódigo</td></tr>
<tr><td>formato</td><td>fixo (RISC-V: 4 B)</td><td>variável (x86: 1 a 15 B)</td></tr>
<tr><td>memória</td><td>só load e store</td><td>qualquer instrução</td></tr>
<tr><td>registradores</td><td>muitos (RISC-V: 32)</td><td>poucos (x86-64: 16)</td></tr></table>
<p data-s="2">Hoje: o x86 traduz cada instrução em micro-operações estilo RISC (desde 1995), e núcleos rápidos dos dois tipos são superescalares e fora de ordem.</p>
<div class="grid g2"><div class="card" data-s="3"><span class="lbl">CISC: uma instrução por passo</span><span class="mono">PASSO meia, 60, 120</span><br>4 PASSO + FIM = 5 × 4 B = 20 B → ⌊1024/20⌋ = <b>51 rotinas</b> em 1 KB. Mudar o passo exige regravar o firmware.</div>
<div class="card" data-s="4"><span class="lbl">RISC: instruções simples</span><span class="mono">SINAL, ESPERA, VAI, AVISA, APAGA</span><br>37 × 4 B = 148 B → <b>6 rotinas</b>. Comportamento novo é só mudar o compilador.</div></div>` },

    { titulo: 'O processador mais rápido é o que termina o programa antes, não o de maior clock',
      html: `<p class="big" data-s="1">Tempo = IC × CPI × T<sub>clock</sub> = IC × CPI / f</p>
<div class="rows" data-s="2"><div class="row"><b>IC</b><span>instruções executadas: ISA, compilador, algoritmo</span></div><div class="row"><b>CPI</b><span>ciclos por instrução (média): organização e ISA</span></div><div class="row"><b>T<sub>clock</sub></b><span>1/f: tecnologia e organização</span></div></div>
<div class="card hl" data-s="3"><span class="lbl">Exemplo resolvido</span>P1: 3 GHz, CPI 1,5, 2,0 × 10<sup>9</sup> instruções. P2 (outra ISA): 2 GHz, CPI 1,0, 1,6 × 10<sup>9</sup> instruções.</div>
<ol class="steps"><li data-s="4">T(P1) = 2,0×10<sup>9</sup> × 1,5 / 3×10<sup>9</sup> = <b>1,0 s</b></li><li data-s="5">T(P2) = 1,6×10<sup>9</sup> × 1,0 / 2×10<sup>9</sup> = <b>0,8 s</b></li><li data-s="6">Speedup de P2 = 1,0 / 0,8 = <b>1,25</b>: o de menor clock vence.</li></ol>` },

    { titulo: 'Lei de Amdahl: a parte que não melhora limita o ganho total',
      html: `<p class="big" data-s="1">Speedup = 1 / ((1 − F) + F/S) &nbsp;·&nbsp; teto = 1 / (1 − F)</p>
<div class="quiz" data-s="2"><p class="q">Metade do tempo do programa fica 10 vezes mais rápida. O programa inteiro fica quantas vezes mais rápido? A) 10 · B) 5 · C) menos de 2</p>
<div class="diagram" data-s="3"><svg viewBox="0 0 900 120"><text class="lbl" x="0" y="35">antes</text><rect class="node warn" x="80" y="12" width="350" height="36"/><text class="lbl" x="255" y="36" text-anchor="middle">1 − F = 0,5 (intacta)</text><rect class="node hl" x="430" y="12" width="350" height="36"/><text class="lbl" x="605" y="36" text-anchor="middle">F = 0,5</text>
<text class="lbl" x="0" y="95">depois</text><rect class="node warn" x="80" y="72" width="350" height="36"/><text class="lbl" x="255" y="96" text-anchor="middle">0,5</text><rect class="node hl" x="430" y="72" width="35" height="36"/><text class="lbl" x="475" y="96">0,05</text></svg></div>
<p class="r" data-s="4"><b>C.</b> Tempo novo = 0,5 + 0,5/10 = 0,55 → speedup = 1/0,55 ≈ <b>1,8</b>. Mesmo com S infinito, não passa de 1/0,5 = 2.</p></div>
<div class="trap" data-s="5"><h4>F é fração do tempo, não do código</h4><p>Uma função de 5 linhas pode ser 90% do tempo. E "0,5 × 10 = 5" é o distrator mais comum.</p></div>` },

    { titulo: 'No TAPI, deixar a CPU 10 vezes mais rápida não muda nada: o gargalo é a pessoa',
      html: `<div class="card hl" data-s="1"><span class="lbl">Dados</span>Cortex-M0+ a 125 MHz, CPI 1,2. Interpretada, cada instrução da rotina custa 150 instruções de máquina; nativa, 15. Rotina de 40 instruções; a pessoa leva ~40 s em cada uma das 4 peças.</div>
<ol class="steps"><li data-s="2">Interpretada: 150 × 1,2 / 125×10<sup>6</sup> = 1,44 µs por instrução; 40 × 1,44 µs = <b>57,6 µs</b>.</li>
<li data-s="3">Nativa: 15 × 1,2 / 125×10<sup>6</sup> = 0,144 µs → speedup de CPU = <b>10</b>.</li>
<li data-s="4">Fração de CPU: F = 57,6 µs / (4 × 40 s = 160 s) ≈ <b>3,6 × 10<sup>−7</sup></b>.</li>
<li data-s="5">Amdahl: 1 / ((1 − F) + F/10) ≈ <b>1,0000003</b>. Nenhum ganho perceptível.</li></ol>
<div class="key" data-s="6">O processador passa quase todo o tempo esperando o botão. Nativo × interpretado se decide por memória, atualização, segurança e energia, não por velocidade.</div>` },

    { titulo: 'A hierarquia de memória funciona porque programas repetem e andam em vizinhança',
      html: `<div class="split"><div class="diagram"><svg viewBox="0 0 560 230"><text class="lbl peq muted" x="0" y="14">Se a L1 levasse 1 s (medido num Xeon):</text>
<g data-s="1"><text class="lbl" x="0" y="50">L1</text><rect class="node ok" x="60" y="32" width="5" height="28"/><text class="lbl" x="75" y="52">1 s</text>
<text class="lbl" x="0" y="95">L2</text><rect class="node ok" x="60" y="77" width="17" height="28"/><text class="lbl" x="87" y="97">3,5 s</text></g>
<g data-s="2"><text class="lbl" x="0" y="140">L3</text><rect class="node warn" x="60" y="122" width="154" height="28"/><text class="lbl" x="224" y="142">32 s</text>
<text class="lbl" x="0" y="185">DRAM</text><rect class="node err" x="60" y="167" width="480" height="28"/><text class="lbl" x="300" y="187" text-anchor="middle">1 min 40 s</text></g>
<text class="lbl peq muted" x="0" y="222" data-s="2">na prática: ~1,7 ns na L1, ~170 ns na DRAM</text></svg></div>
<div><div class="card" data-s="3"><span class="lbl">Localidade</span><b>Temporal</b>: o que foi usado volta logo (laço). <b>Espacial</b>: os vizinhos também (vetor, código em sequência).</div>
<div class="card navy" data-s="4">Parede da memória: em 20 anos, cálculo ×60.000 e banda da DRAM só ×100. A cache esconde essa espera.</div></div></div>
<table class="tbl" data-s="5"><tr><th>SRAM</th><th>DRAM</th><th>Flash</th></tr><tr><td>6 transistores/bit, rápida, sem refresh: cache</td><td>1 transistor + 1 capacitor, densa, precisa de refresh: memória principal</td><td>não volátil, grava devagar e desgasta: programa do microcontrolador, SSD</td></tr></table>` },

  ]
});
window.DATA.arquitetura.aulas[0].slides.push(
    { titulo: 'Uma cache responde a quatro perguntas: onde fica, como achar, quem sai e como escrever',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Onde fica?</b><span>mapeamento direto (um lugar só), associativa de n vias (n lugares no conjunto) ou totalmente associativa (qualquer lugar)</span></div>
<div class="row" data-s="2"><b>Como achar?</b><span>endereço = tag | índice | deslocamento. O índice escolhe o conjunto; a tag confirma o bloco; o deslocamento escolhe o byte</span></div>
<div class="row" data-s="3"><b>Quem sai?</b><span>LRU (há mais tempo sem uso), aleatório ou FIFO</span></div>
<div class="row" data-s="4"><b>E a escrita?</b><span>write-through: cache e memória juntas. Write-back: só a cache, com bit sujo (dirty); a memória recebe quando o bloco sai</span></div></div>
<div class="card hl" data-s="5"><span class="lbl">Os 3 Cs das faltas</span><b>Compulsória</b>: primeiro acesso ao bloco. <b>Capacidade</b>: o conjunto de trabalho não cabe. <b>Conflito</b>: blocos disputam o mesmo conjunto (some na totalmente associativa).</div>` },

    { titulo: 'O endereço se divide em tag, índice e deslocamento, e as contas são só logaritmos',
      html: `<div class="split"><div>
<div class="card" data-s="1"><span class="lbl">Cache</span>1 KiB, mapeamento direto, blocos de 16 B, endereços de 16 bits.</div>
<ol class="steps"><li data-s="2">Deslocamento = log₂ 16 = <b>4 bits</b>.</li><li data-s="3">Linhas = 1024 / 16 = 64 → índice de <b>6 bits</b>.</li><li data-s="4">Tag = 16 − 6 − 4 = <b>6 bits</b>.</li></ol>
</div><div>
<div class="diagram" data-s="4"><svg viewBox="0 0 480 90"><rect class="node warn" x="0" y="10" width="180" height="44"/><text class="lbl" x="90" y="38" text-anchor="middle">tag: 6</text><rect class="node hl" x="180" y="10" width="180" height="44"/><text class="lbl" x="270" y="38" text-anchor="middle">índice: 6</text><rect class="node ok" x="360" y="10" width="120" height="44"/><text class="lbl" x="420" y="38" text-anchor="middle">desl.: 4</text><text class="lbl peq muted" x="240" y="80" text-anchor="middle">16 bits de endereço</text></svg></div>
<div class="card" data-s="5"><span class="lbl">0x1234 = 4660</span>desl. = 4660 mod 16 = <b>4</b> · índice = ⌊4660/16⌋ mod 64 = 291 mod 64 = <b>35</b> · tag = ⌊4660/1024⌋ = <b>4</b></div>
</div></div>
<div class="key" data-s="6">Conjuntos = tamanho / (bloco × vias). Com 2 vias: 32 conjuntos, índice de 5 bits, tag de 7. Mais vias, menos conjuntos, tag maior.</div>` },

    { titulo: 'AMAT: todo acesso paga o acerto, e só os que faltam pagam a penalidade',
      html: `<p class="big" data-s="1">AMAT = tempo de acerto + taxa de falta × penalidade</p>
<div class="grid g2"><div class="card hl" data-s="2"><span class="lbl">RP2040: cache XIP da flash externa</span>Acerto 1 ciclo; falta custa 50 a mais.<br>4% de faltas: 1 + 0,04 × 50 = <b>3 ciclos</b>.<br>Laço do interpretador (6 KB) cabe na cache de 16 KB; aquecida, 0,2%: 1 + 0,002 × 50 = <b>1,1 ciclo</b>. Localidade temporal.</div>
<div class="card hl" data-s="3"><span class="lbl">Dois níveis</span>L1: acerto 1, falta 5%. L2: acerto 10, falta local 20%. Memória: 100.<br>AMAT = 1 + 0,05 × (10 + 0,20 × 100) = 1 + 0,05 × 30 = <b>2,5 ciclos</b>.<br>Sem a L2: 1 + 0,05 × 100 = 6.</div></div>
<div class="trap" data-s="4"><h4>"AMAT = taxa de falta × penalidade"</h4><p>Falta o acerto. E se o enunciado der o tempo total de uma falta (51 ciclos, com acerto de 1), a penalidade é 51 − 1 = 50.</p></div>
<p data-s="5">No dispositivo, a média não basta: a interrupção do botão mora na SRAM (<span class="mono">__not_in_flash_func</span>) para ter pior caso previsível.</p>` },

    { titulo: 'Várias caches exigem coerência; vários programas exigem proteção',
      html: `<div class="split"><div class="diagram"><svg viewBox="0 0 520 250">
<rect class="node" x="20" y="10" width="180" height="40" rx="8"/><text class="lbl" x="110" y="36" text-anchor="middle">Núcleo 0</text>
<rect class="node" x="320" y="10" width="180" height="40" rx="8"/><text class="lbl" x="410" y="36" text-anchor="middle">Núcleo 1</text>
<rect class="node" x="20" y="80" width="180" height="44" rx="8" data-s-cls="2:ok"/><text class="lbl" x="110" y="107" text-anchor="middle" data-s-out="2">L1: x = 7</text><text class="lbl" x="110" y="107" text-anchor="middle" data-s="2">L1: x = 9 (M)</text>
<rect class="node" x="320" y="80" width="180" height="44" rx="8" data-s-cls="1:err 3:-err 3:ok"/><text class="lbl" x="410" y="107" text-anchor="middle" data-s-out="1">L1: x = 7</text><text class="lbl" x="410" y="107" text-anchor="middle" data-s="1" data-s-out="3">x = 7 (I) inválida</text><text class="lbl" x="410" y="107" text-anchor="middle" data-s="3">falta → x = 9</text>
<line class="edge err" x1="200" y1="95" x2="318" y2="95" marker-end="url(#seta-err)" data-s="1"/><text class="lbl peq" x="260" y="88" text-anchor="middle" data-s="1">invalida</text>
<line class="edge ok" x1="318" y1="115" x2="200" y2="115" data-s="3"/>
<rect class="node warn" x="20" y="180" width="480" height="44" rx="8"/><text class="lbl" x="260" y="207" text-anchor="middle">L3 e memória: x = 7 (write-back atualiza depois)</text>
</svg></div><div>
<div class="card" data-s="4"><span class="lbl">MESI</span>Para escrever, o núcleo 0 invalida a cópia do outro (I) e fica M. O núcleo 1 dá falta e recebe o 9. Contador disputado por dois núcleos fica caro por esse vaivém.</div>
<div class="card" data-s="5"><span class="lbl">Memória virtual</span>Endereço virtual → tabela de páginas → físico; a <b>TLB</b> guarda traduções recentes. Permissões por página (ler, escrever, executar) isolam programas e kernel.</div></div></div>
<div class="card navy" data-s="6">Arquitetura também é segurança: o tempo da cache vaza dados (Flush+Reload, Spectre) e o Rowhammer vira bits na DRAM vizinha só de ler uma linha muitas vezes.</div>` },

    { titulo: 'O pipeline não acelera a instrução: ele aumenta quantas terminam por ciclo',
      html: `<div class="card" data-s="1"><span class="lbl">Lavanderia</span>Enquanto a 1ª cesta seca, a 2ª já lava. Nenhuma fica pronta mais cedo, mas sai uma pronta a cada etapa.</div>
<p class="big" data-s="2">sem pipeline: N × k &nbsp;·&nbsp; com pipeline: k + (N − 1) ciclos</p>
<div class="card hl" data-s="3"><span class="lbl">Exemplo</span>100 instruções, 5 estágios: 500 contra 5 + 99 = 104 ciclos → ganho ≈ <b>4,8</b> (o teto, 5, só com N muito grande).</div>
<div class="rows" data-s="4"><div class="row"><b>Estrutural</b><span>duas instruções querem o mesmo recurso; solução: duplicar (L1 de instruções e de dados)</span></div><div class="row"><b>De dados</b><span>precisa de um resultado ainda não escrito: o próximo deck mostra ciclo a ciclo</span></div><div class="row"><b>De controle</b><span>depois de um desvio, a próxima instrução ainda é desconhecida</span></div></div>
<p data-s="5">Cada <b>bolha</b> (stall) é um ciclo com um estágio parado: soma um ciclo ao programa.</p>` },

    { deck: 'arq-d-pipeline' },

    { titulo: 'Só a dependência verdadeira obriga a esperar; as de nome somem com renomeação',
      html: `<table class="tbl" data-s="1"><tr><th>Tipo (i antes de j)</th><th>Hazard</th><th>Renomeação resolve?</th></tr>
<tr><td>verdadeira: j lê o que i escreve</td><td>RAW</td><td>não: o valor tem de chegar</td></tr>
<tr><td>antidependência: j escreve o que i ainda lê</td><td>WAR</td><td>sim</td></tr>
<tr><td>de saída: i e j escrevem o mesmo registrador</td><td>WAW</td><td>sim</td></tr>
<tr><td>de controle: j depende do desvio</td><td>desvio</td><td>não: previsão e especulação</td></tr></table>
<div class="grid g2"><pre data-s="2"><code>1 mul  t0, t1, t2
2 add  t3, t0, t4   # RAW em t0
3 addi t0, t5, 1    # WAW com 1, WAR com 2</code></pre>
<pre data-s="3"><code>1 mul  P1, t1, t2
2 add  P2, P1, t4   # só a RAW fica
3 addi P3, t5, 1    # livre: pode ir antes</code></pre></div>
<div class="key" data-s="4">Dependência de nome (WAR, WAW) não passa valor nenhum: um registrador físico novo por escrita elimina. A RAW só se contorna com adiantamento, nunca se elimina.</div>` },

    { titulo: 'Um previsor de desvio vale muito, mas o segundo previsor rende bem menos que o primeiro',
      html: `<p class="big" data-s="1">CPI = 1 + f<sub>desvio</sub> × taxa de erro × penalidade</p>
<div class="card hl" data-s="2"><span class="lbl">Exemplo</span>25% das instruções do interpretador são desvios; cada erro custa 2 ciclos.</div>
<ol class="steps"><li data-s="3">Sem previsão (para em todo desvio): 1 + 0,25 × 2 = <b>1,5</b>.</li><li data-s="4">Acerta 85%: 1 + 0,25 × 0,15 × 2 = <b>1,075</b>. Acerta 95%: 1 + 0,25 × 0,05 × 2 = <b>1,025</b>.</li><li data-s="5">Ganhos: 1,5 / 1,075 ≈ <b>1,40×</b>; 1,075 / 1,025 ≈ <b>1,05×</b>. Retorno decrescente.</li></ol>
<div class="grid g2" data-s="6"><div class="trap"><h4>Taxa de erro, não de acerto</h4><p>Usar 0,85 no lugar de 0,15 é o distrator clássico.</p></div><div class="card">Contador de 2 bits: só troca de aposta após dois erros seguidos. Depois: correlação (gshare), torneio, TAGE. Pipeline mais fundo aumenta a penalidade.</div></div>` },

    { titulo: 'O núcleo moderno busca em ordem, executa fora de ordem e confirma em ordem',
      html: `<div class="flow" data-s="1"><div class="card">busca e decodifica várias por ciclo<br><small>em ordem</small></div><span class="arr">→</span><div class="card hl">filas: executa quem tem operandos<br><small>fora de ordem (Tomasulo, 1967)</small></div><span class="arr">→</span><div class="card">ROB confirma (commit)<br><small>em ordem</small></div></div>
<div class="rows"><div class="row" data-s="2"><b>Superescalar</b><span>várias instruções por ciclo: IPC pode passar de 1</span></div><div class="row" data-s="3"><b>Renomeação</b><span>cada escrita ganha um registrador físico; WAR e WAW somem</span></div><div class="row" data-s="4"><b>Especulação</b><span>executa o caminho previsto; se errou, o ROB descarta e registradores e memória não mudam</span></div></div>
<div class="card navy" data-s="5">O descarte não desfaz a cache. <b>Spectre</b> e <b>Meltdown</b> (2018) leem esse rastro pelo tempo: Meltdown lê memória do kernel; Spectre engana o previsor.</div>
<p data-s="6">Do Ibex (2 estágios, em ordem) ao XiangShan (6 por ciclo, ROB de 160): mais desempenho custa área, energia e previsibilidade.</p>` },

    { titulo: 'SMT mistura threads no mesmo ciclo; Flynn classifica por fluxos de instrução e de dados',
      html: `<div class="split"><div class="diagram">` + (function () {
        const cores = ['box dim', 'node hl', 'node ok', 'node warn', 'node roxo'];
        const tipos = [
          ['Superescalar', [[1,1,0,0],[1,0,0,0],[1,1,1,0],[0,0,0,0],[0,0,0,0],[1,1,0,0]]],
          ['Grossa', [[1,1,0,0],[1,0,0,0],[1,1,1,0],[2,2,0,0],[2,2,2,0],[2,0,0,0]]],
          ['Fina', [[1,1,0,0],[2,2,2,0],[3,0,0,0],[4,4,0,0],[1,0,0,0],[2,2,0,0]]],
          ['SMT', [[1,1,2,3],[2,2,4,4],[1,3,3,4],[1,2,2,4],[3,3,1,0],[4,2,2,1]]]
        ];
        let s = '<svg viewBox="0 0 520 260"><text class="lbl peq muted" x="0" y="252">linha = ciclo · quadrado = vaga de despacho · cor = thread</text>';
        tipos.forEach(function (t, k) {
          const x0 = 10 + k * 128;
          s += '<g data-s="' + (k + 1) + '"><text class="lbl peq" x="' + (x0 + 50) + '" y="14" text-anchor="middle">' + t[0] + '</text>';
          t[1].forEach(function (linha, r) {
            linha.forEach(function (c, i) {
              s += '<rect class="' + cores[c] + '" x="' + (x0 + i * 26) + '" y="' + (24 + r * 34) + '" width="22" height="28" rx="3"/>';
            });
          });
          s += '</g>';
        });
        return s + '</svg>';
      })() + `</div><div>
<div class="card" data-s="5"><span class="lbl">Flynn (1966)</span><b>SISD</b>: uniprocessador (mesmo fora de ordem) · <b>SIMD</b>: vetores, AVX, GPU · <b>MISD</b>: nenhum comercial · <b>MIMD</b>: multicore, clusters</div>
<div class="card" data-s="6"><span class="lbl">Por que paralelismo</span>Por volta de 2005 o clock parou (fim de Dennard: potência ∝ V² × f). O ganho passou a vir de ILP, dados (SIMD), threads e requisições.</div></div></div>
<div class="key" data-s="7">SMT = threads no mesmo ciclo (Hyper-Threading); fina = troca a cada ciclo; grossa = troca num evento longo. GPU = SIMD; multicore = MIMD.</div>` }
);

// ================================================================
// S3 — Processos e threads
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 3,
  titulo: 'Processos e threads',
  resumo: {
    pontos: [
      '<b>Processo</b> = programa em execução: contexto de hardware (registradores, PC, SP), contexto de software (PID, UID, quotas, privilégios) e espaço de endereçamento, descritos no <b>PCB</b>.',
      'Troca de contexto: salva os registradores de A no PCB de A e carrega os de B. Quem decide é o SO.',
      'Estados: criação → pronto ⇄ execução → espera → pronto; execução → terminado. Não existe espera → execução.',
      'Sai do processador por conta própria (execução → espera) ou tirado pelo sistema (execução → pronto: fim da fatia ou preempção).',
      'fork: cópia com outro PID (0 no filho). exec: troca o programa, mantém o PID. wait: espera o filho. SIGKILL não pode ser tratado.',
      '<b>Thread</b>: unidade de escalonamento; divide memória e contexto de software, tem registradores e pilha próprios. Processo: unidade de alocação de recursos.',
      'Modo usuário (N:1): rápido, mas chamada bloqueante trava o processo e não usa dois núcleos. Modo kernel (1:1): robusto e paralelo, operações mais caras.',
      '<b>Condição de corrida</b>: resultado depende da intercalação. Região crítica: trecho que mexe no dado dividido.'
    ],
    chave: 'Processo é a unidade de alocação de recursos e de proteção; thread é a unidade de escalonamento e divide a memória do processo, por isso é mais barata e menos isolada.',
    pegadinha: 'Achar que "o teste passou" prova que não há condição de corrida, ou que existe transição direta de espera para execução.'
  },
  slides: [
    { titulo: 'Programa é a receita; processo é a receita sendo executada, com tudo para pausar e retomar',
      html: `<div class="card" data-s="1"><span class="lbl">Definição</span><b>Processo</b>: um programa em execução e tudo o que o sistema precisa para pausá-lo e retomá-lo depois, sem que ele perceba.</div>
<div class="grid g3"><div class="card hl" data-s="2"><span class="lbl">Contexto de hardware</span>Registradores: gerais, PC (onde parou), SP (topo da pilha), status.</div>
<div class="card hl" data-s="3"><span class="lbl">Contexto de software</span>Identificação (PID, UID, pai), quotas (máx. de arquivos, de processos) e privilégios (root pode tudo).</div>
<div class="card hl" data-s="4"><span class="lbl">Espaço de endereçamento</span>Código, dados, heap e pilha: a memória só dele, protegida dos outros.</div></div>
<div class="key" data-s="5">Tudo isso fica no <b>PCB</b> (bloco de controle do processo). No Linux, o PCB é a <span class="mono">task_struct</span>, com mais de 800 linhas.</div>` },

    { titulo: 'Na troca de contexto, o SO guarda os registradores de A no PCB e carrega os de B',
      html: `<div class="diagram"><svg viewBox="0 0 900 220">
<rect class="node" x="300" y="10" width="300" height="60" rx="10" data-s-cls="1:hl 2:-hl 4:ok"/><text class="lbl" x="450" y="36" text-anchor="middle">CPU: registradores, PC, SP</text>
<text class="lbl peq" x="450" y="58" text-anchor="middle" data-s-out="2">executando A</text><text class="lbl peq" x="450" y="58" text-anchor="middle" data-s="4">executando B, de onde B parou</text>
<rect class="node" x="40" y="140" width="220" height="60" rx="10" data-s-cls="2:warn"/><text class="lbl" x="150" y="175" text-anchor="middle">PCB de A</text>
<rect class="node" x="640" y="140" width="220" height="60" rx="10" data-s-cls="3:ok"/><text class="lbl" x="750" y="175" text-anchor="middle">PCB de B</text>
<line class="edge hl" x1="320" y1="72" x2="200" y2="138" marker-end="url(#seta-hl)" data-s="2"/><text class="lbl" x="215" y="100" data-s="2" text-anchor="end">1. salva os registradores de A</text>
<line class="edge ok" x1="700" y1="138" x2="580" y2="72" marker-end="url(#seta-ok)" data-s="3"/><text class="lbl" x="690" y="100" data-s="3">2. carrega os de B</text>
</svg></div>
<p data-s="5">Quem decide a hora é o sistema operacional; o processo não percebe que parou. Num único núcleo, só um processo executa por vez: a simultaneidade é ilusão das trocas rápidas.</p>` },

    { titulo: 'Pronto espera só o processador; em espera, o processo aguarda um evento',
      html: `<div class="diagram"><svg viewBox="0 0 900 250">
<g data-s="1"><rect class="node hl" x="230" y="30" width="150" height="44" rx="8"/><text class="lbl" x="305" y="57" text-anchor="middle">Pronto</text>
<rect class="node ok" x="520" y="30" width="150" height="44" rx="8"/><text class="lbl" x="595" y="57" text-anchor="middle">Execução</text>
<line class="edge" x1="382" y1="42" x2="516" y2="42" marker-end="url(#seta)"/><text class="lbl peq" x="450" y="30" text-anchor="middle">escalonador escolhe</text>
<line class="edge" x1="518" y1="64" x2="384" y2="64" marker-end="url(#seta)"/><text class="lbl peq" x="450" y="88" text-anchor="middle">fim da fatia ou preempção</text></g>
<g data-s="2"><rect class="node warn" x="375" y="185" width="150" height="44" rx="8"/><text class="lbl" x="450" y="212" text-anchor="middle">Espera</text>
<line class="edge" x1="595" y1="76" x2="505" y2="183" marker-end="url(#seta)"/><text class="lbl peq" x="565" y="150">pede E/S ou um tempo</text>
<line class="edge" x1="395" y1="183" x2="305" y2="78" marker-end="url(#seta)"/><text class="lbl peq" x="335" y="150" text-anchor="end">o evento acontece</text></g>
<g data-s="3"><rect class="node" x="10" y="100" width="130" height="44" rx="8"/><text class="lbl" x="75" y="127" text-anchor="middle">Criação</text>
<line class="edge" x1="140" y1="112" x2="228" y2="70" marker-end="url(#seta)"/>
<rect class="node" x="760" y="100" width="130" height="44" rx="8"/><text class="lbl" x="825" y="127" text-anchor="middle">Terminado</text>
<line class="edge" x1="672" y1="66" x2="758" y2="108" marker-end="url(#seta)"/></g>
</svg></div>
<div class="trap" data-s="4"><h4>Não existe espera → execução</h4><p>Quando o evento acontece, o processo vai para <b>pronto</b> e disputa o processador de novo.</p></div>` },

    { titulo: 'O processo sai do processador por conta própria ou é tirado pelo sistema',
      html: `<div class="grid g2"><div class="card" data-s="1"><span class="lbl">Por conta própria</span>execução → espera: pede E/S ou um tempo. Linux conta em <span class="mono">nvcsw</span>.</div><div class="card" data-s="2"><span class="lbl">Tirado pelo sistema</span>execução → pronto: acabou a fatia ou chegou alguém de prioridade maior (<b>preempção</b>). Linux conta em <span class="mono">nivcsw</span>.</div></div>
<table class="tbl" data-s="3"><tr><th>Medido em 5 s</th><th>por conta própria</th><th>tirado</th><th>CPU usada</th></tr>
<tr><td>I/O-bound (calcula pouco, espera 2 ms)</td><td>2.310</td><td>0</td><td>0,08 s</td></tr>
<tr><td>CPU-bound (só calcula, dividindo o núcleo)</td><td>1</td><td>1.360</td><td>2,4 s</td></tr></table>
<div class="key" data-s="4">CPU-bound vive em execução ou pronto; I/O-bound vive em espera. Todas as tarefas do módulo do TAPI são I/O-bound: esperam botão, tempo, rede ou flash.</div>` },

    { titulo: 'Exercício: a vida do alerta mostra as duas formas de sair do processador',
      html: `<div class="quiz"><table class="tbl"><tr><th>#</th><th>Evento</th><th>Estado</th></tr>
<tr><td>1–2</td><td>o módulo liga e cria o alerta; ele entra na fila</td><td data-s="1">criação → pronto</td></tr>
<tr><td>3</td><td>o escalonador o escolhe; acende a luz da meia</td><td data-s="1">execução</td></tr>
<tr><td>4</td><td>o processo do botão, de prioridade maior, toma o processador</td><td data-s="2">pronto</td></tr>
<tr><td>5–6</td><td>escolhido de novo; pede para dormir até o botão ou 60 s</td><td data-s="2">execução → espera</td></tr>
<tr><td>7–8</td><td>a pessoa aperta o botão; o escalonador o escolhe</td><td data-s="3">pronto → execução</td></tr>
<tr><td>9</td><td>apaga a luz, registra e encerra</td><td data-s="3">terminado</td></tr></table>
<p class="q" data-s="4">Em que evento ele saiu por conta própria, e em qual foi tirado?</p>
<p class="r" data-s="5">Por conta própria no 6 (e ao encerrar, no 9). Tirado no 4: preempção.</p></div>` },

    { titulo: 'fork copia o processo, exec troca o programa e wait espera o filho',
      html: `<div class="split"><pre data-s="1"><code>pid_t pid = fork();      // agora são dois
if (pid == 0) {          // no filho
  execlp("ls", "ls", NULL);
} else {                 // no pai
  waitpid(pid, NULL, 0);
}</code></pre>
<div class="rows" data-s="2"><div class="row"><b>fork</b><span>filho = cópia do pai, outro PID e outro espaço; retorna 0 no filho e o PID do filho no pai</span></div><div class="row"><b>exec</b><span>troca de programa, mantém o PID; se der certo, não retorna</span></div><div class="row"><b>wait</b><span>o pai espera e lê o código de saída</span></div></div></div>
<div class="card hl" data-s="3"><span class="lbl">Exemplo</span><span class="mono">fork(); fork(); printf("oi");</span> → o 1º fork dá 2 processos; cada um faz o 2º: <b>4 "oi"</b>. n forks seguidos: 2<sup>n</sup>.</div>
<table class="tbl" data-s="4"><tr><th>Ctrl-C</th><th>kill PID</th><th>kill -9 PID</th></tr><tr><td>SIGINT: pode tratar</td><td>SIGTERM: pode tratar</td><td>SIGKILL: não pode tratar nem ignorar</td></tr></table>` },

    { titulo: 'Threads dividem a casa: cada uma tem só os seus registradores e a sua pilha',
      html: `<div class="diagram"><svg viewBox="0 0 900 215">
<g data-s="1"><text class="lbl" x="205" y="20" text-anchor="middle">3 processos com 1 thread</text>
<rect class="node hl" x="10" y="35" width="120" height="40"/><text class="lbl peq" x="70" y="60" text-anchor="middle">registradores</text><rect class="node" x="10" y="80" width="120" height="40"/><text class="lbl peq" x="70" y="105" text-anchor="middle">software</text><rect class="node warn" x="10" y="125" width="120" height="50"/><text class="lbl peq" x="70" y="155" text-anchor="middle">memória</text>
<rect class="node hl" x="145" y="35" width="120" height="40"/><text class="lbl peq" x="205" y="60" text-anchor="middle">registradores</text><rect class="node" x="145" y="80" width="120" height="40"/><text class="lbl peq" x="205" y="105" text-anchor="middle">software</text><rect class="node warn" x="145" y="125" width="120" height="50"/><text class="lbl peq" x="205" y="155" text-anchor="middle">memória</text>
<rect class="node hl" x="280" y="35" width="120" height="40"/><text class="lbl peq" x="340" y="60" text-anchor="middle">registradores</text><rect class="node" x="280" y="80" width="120" height="40"/><text class="lbl peq" x="340" y="105" text-anchor="middle">software</text><rect class="node warn" x="280" y="125" width="120" height="50"/><text class="lbl peq" x="340" y="155" text-anchor="middle">memória</text></g>
<g data-s="2"><text class="lbl" x="680" y="20" text-anchor="middle">1 processo com 3 threads</text>
<rect class="node hl" x="470" y="35" width="130" height="40"/><text class="lbl peq" x="535" y="60" text-anchor="middle">regs + pilha</text><rect class="node hl" x="615" y="35" width="130" height="40"/><text class="lbl peq" x="680" y="60" text-anchor="middle">regs + pilha</text><rect class="node hl" x="760" y="35" width="130" height="40"/><text class="lbl peq" x="825" y="60" text-anchor="middle">regs + pilha</text>
<rect class="node" x="470" y="80" width="420" height="40"/><text class="lbl peq" x="680" y="105" text-anchor="middle">contexto de software: um só</text>
<rect class="node warn" x="470" y="125" width="420" height="50"/><text class="lbl peq" x="680" y="155" text-anchor="middle">código, dados e heap: um só</text></g>
</svg></div>
<div class="key" data-s="3">Processo: unidade de <b>alocação de recursos</b>. Thread: unidade de <b>escalonamento</b>. No Linux as duas são <span class="mono">task_struct</span>; muda só o que dividem.</div>` },

    { titulo: 'Criar thread é barato; trocar custa quase o mesmo, porque o caro é passar pelo kernel',
      html: `<div class="diagram"><svg viewBox="0 0 900 250">
<g data-s="1"><text class="lbl peq" x="220" y="28" text-anchor="end">criar processo + programa</text><rect class="node err" x="230" y="14" width="442" height="22"/><text class="lbl peq" x="680" y="30">813 µs</text>
<text class="lbl peq" x="220" y="60" text-anchor="end">criar processo (fork)</text><rect class="node warn" x="230" y="46" width="341" height="22"/><text class="lbl peq" x="579" y="62">61 µs</text>
<text class="lbl peq" x="220" y="92" text-anchor="end">criar thread</text><rect class="node ok" x="230" y="78" width="277" height="22"/><text class="lbl peq" x="515" y="94">11,8 µs</text></g>
<g data-s="2"><text class="lbl peq" x="220" y="124" text-anchor="end">trocar entre processos</text><rect class="node hl" x="230" y="110" width="195" height="22"/><text class="lbl peq" x="433" y="126">1,47 µs</text>
<text class="lbl peq" x="220" y="156" text-anchor="end">trocar entre threads</text><rect class="node hl" x="230" y="142" width="192" height="22"/><text class="lbl peq" x="430" y="158">1,37 µs</text></g>
<g data-s="3"><text class="lbl peq" x="220" y="188" text-anchor="end">trocar em modo usuário</text><rect class="node ok" x="230" y="174" width="10" height="22"/><text class="lbl peq" x="248" y="190">13 ns</text></g>
<line class="edge" x1="230" y1="210" x2="680" y2="210"/><text class="lbl peq muted" x="230" y="232">0,01 µs</text><text class="lbl peq muted" x="680" y="232" text-anchor="end">1000 µs (escala log, Xeon medido)</text>
</svg></div>
<div class="grid g3"><div class="card" data-s="1">fork ≈ <b>5×</b> uma thread; carregar outro programa ≈ <b>70×</b>.</div><div class="card" data-s="2">Trocar: quase empata. Mudar de espaço de endereçamento somou só 0,1 µs.</div><div class="card" data-s="3">Sem o kernel, a troca sai ~<b>100×</b> mais rápida.</div></div>` },

    { titulo: 'Thread em modo usuário é rápida, mas uma chamada bloqueante para o processo inteiro',
      html: `<table class="tbl" data-s="1"><tr><th></th><th>Usuário (N:1)</th><th>Kernel (1:1)</th><th>Híbrido (N:M)</th></tr>
<tr><td>o kernel vê</td><td>só o processo</td><td>cada thread</td><td>algumas threads de kernel</td></tr>
<tr><td>vantagem</td><td>criar e trocar sem kernel</td><td>bloqueio não trava as outras; usa vários núcleos</td><td>escolhe quantas de kernel</td></tr>
<tr><td>problema</td><td>bloqueante trava tudo; 1 núcleo</td><td>toda operação é chamada ao sistema</td><td>herda problemas dos dois</td></tr></table>
<div class="card hl" data-s="2"><span class="lbl">Exemplo</span>3 threads no módulo; a dos botões faz leitura bloqueante de 15 ms, 20 vezes por segundo.</div>
<ol class="steps"><li data-s="3">Modo usuário: 20 × 15 ms = <b>300 ms por segundo</b> com as outras duas paradas, mesmo prontas.</li><li data-s="4">Modo kernel: <b>0 ms</b>; o kernel roda as outras enquanto a dos botões espera.</li><li data-s="5">Com 2 núcleos: modo usuário, <b>1</b> thread por vez; modo kernel, <b>2</b>.</li></ol>
<p data-s="6">Hoje: Linux e Windows usam 1:1; Go e Java 21 voltaram ao híbrido, com milhões de threads leves.</p>` },

    { titulo: 'O processo é uma fronteira de segurança; a thread não é',
      html: `<div class="grid g2"><div class="card" data-s="1"><span class="lbl">Processos</span>Cada um tem seu espaço de endereçamento: um não enxerga o outro.</div><div class="card" data-s="1"><span class="lbl">Threads</span>Uma thread com defeito ou invadida alcança a memória de todas do processo.</div></div>
<div class="card hl" data-s="2"><span class="lbl">Chrome</span>O broker guarda os privilégios; cada página roda num processo em sandbox. Site Isolation (2018): um processo por site, defesa contra o Spectre. O preço: mais memória e mais trocas.</div>
<div class="trap" data-s="3"><h4>"Thread é sempre melhor" e "mais threads, mais rápido"</h4><p>Falsas. Thread é mais barata, mas menos isolada. E só acelera se houver o que fazer em paralelo (E/S, núcleos livres); threads demais gastam criando e trocando.</p></div>` },

    { titulo: 'Condição de corrida: o resultado depende de como as instruções se intercalam',
      html: `<div class="card" data-s="1"><span class="lbl">Definição</span>Duas threads mexem no mesmo dado e o resultado depende da ordem de intercalação. <b>Região crítica</b>: o trecho que mexe nesse dado; só uma thread por vez pode estar nele.</div>
<p data-s="2"><span class="mono">X = X + 1</span> vira três instruções: LOAD (copia para o registrador), ADD (soma só no registrador), STORE (grava de volta). A troca pode cair no meio.</p>
<table class="tbl"><tr><th>#</th><th>quem</th><th>instrução</th><th>X</th><th>Ra</th><th>Rb</th></tr>
<tr data-s="3"><td>1–2</td><td>A</td><td>LOAD X, Ra · ADD 1, Ra</td><td>2</td><td>3</td><td>*</td></tr>
<tr data-s="4"><td>3–4</td><td>B</td><td>LOAD X, Rb · SUB 1, Rb</td><td>2</td><td>*</td><td>1</td></tr>
<tr data-s="5"><td>5</td><td>A</td><td>STORE Ra, X</td><td>3</td><td>3</td><td>*</td></tr>
<tr data-s="5"><td>6</td><td>B</td><td>STORE Rb, X</td><td>1</td><td>*</td><td>1</td></tr></table>
<p data-s="6">X começou em 2; A soma 1, B tira 1: o certo era <b>2</b>, deu <b>1</b>. Conforme a intercalação, dá 1, 2 ou 3. A seguir, o mesmo erro no contador de atrasos do piloto.</p>` },

    { deck: 'arq-d-corrida' },

    { titulo: 'No módulo, concorrência não é velocidade: é não deixar uma espera travar as outras',
      html: `<table class="tbl" data-s="1"><tr><th>Tarefa</th><th>Onde espera</th></tr><tr><td>ler botões</td><td>o aperto da pessoa</td></tr><tr><td>interpretar a rotina</td><td>o próximo evento</td></tr><tr><td>alertas</td><td>o tempo: 60 s, 120 s</td></tr><tr><td>avisar o cuidador</td><td>a rede</td></tr><tr><td>receber rotinas / registrar</td><td>USB ou Wi-Fi / a flash</td></tr></table>
<div class="grid g2"><div class="card" data-s="2"><span class="lbl">Microcontrolador + RTOS</span>Tarefas = threads que dividem toda a memória. Leve, troca em µs. Um defeito pode corromper todas.</div><div class="card" data-s="3"><span class="lbl">Placa com Linux</span>Processos separados por pipe ou socket: se a rede travar, a rotina segue. Custa memória, energia e boot.</div></div>
<div class="key" data-s="4">Nos dois casos, o passo atual da rotina é dividido entre tarefas: todo trecho que mexe nele é região crítica.</div>` },

    { titulo: 'Piloto, caso 1: com um laço só, a rede caída impediu de ler o botão',
      html: `<div class="split"><pre data-s="1"><code>08:04:10 aviso  tentando enviar
08:04:50 aviso  enviado
08:04:50 botão  calça
08:04:50 rotina passo 3: camisa</code></pre>
<pre data-s="2"><code>while (1) {
  checar_alertas();
  if (precisa_avisar) avisar_cuidador();
  ler_botoes(); atualizar_luzes();
}
// avisar_cuidador:
while (!enviar(msg)) sleep(1);</code></pre></div>
<p data-s="3">Sintoma: a luz da camisa demorou ~30 s depois do botão da calça. O roteador caiu entre 8h04 e 8h05.</p>
<div class="card hl" data-s="4"><span class="lbl">Causa e conserto</span>O aviso fica tentando enviar até a rede voltar, e ninguém lê o botão por 40 s. Tirar o aviso do caminho do botão (thread em modo kernel, outro processo ou laço que não bloqueia) e pôr o horário na mensagem.</div>` },

    { titulo: 'Piloto, caso 3: ninguém conferiu quem mandou a rotina, e tudo rodava como root',
      html: `<div class="split"><pre data-s="1"><code># segunda 14:20 rotina de 192.168.0.23
# sexta   02:59 rotina de 192.168.0.57
03:00 aviso: "precisa de ajuda"
03:00 enviar registro.txt para fora</code></pre>
<pre data-s="2"><code>$ ps -T -o user,spid,comm
root 412 modulo    root 415 aviso
root 413 vestir    root 416 registro
root 414 remedio   root 417 receptor
// receptor: accept → ler_rotina → carregar
// quem mandou? ninguém confere.</code></pre></div>
<div class="card hl" data-s="3"><span class="lbl">Causa e conserto</span>Rotina sem autenticação; e, no mesmo processo e como root, a rotina falsa alcançou o aviso e o registro. Aceitar só rotina assinada pela IDE (o IP não prova quem mandou) e rodar o interpretador num processo separado, sem root, sem acesso ao registro nem à rede.</div>
<div class="key" data-s="4">Moral do piloto: laço único → bloqueio; threads → corrida; rede → falta de autenticação e de isolamento. Cada versão consertou um problema e abriu outro.</div>` }
  ]
});

// ================================================================
// S4 — Semáforos, sincronização e deadlock
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 4,
  titulo: 'Semáforos, sincronização e deadlock',
  resumo: {
    pontos: [
      'Exclusão mútua: só um por vez na região crítica; quem está fora não atrapalha; ninguém espera para sempre (sem starvation).',
      'Hardware: desabilitar interrupções (só 1 núcleo) ou instrução atômica (test-and-set). Software: Peterson (2 processos) e padeiro de Lamport (N), com espera ocupada.',
      '<b>Semáforo</b>: DOWN dorme se o valor é 0; UP acorda um da fila ou incrementa. Valor inicial 1 = exclusão mútua, 0 = esperar evento, N = contar recursos.',
      'Mutex tem dono (só quem travou destrava); semáforo não. Monitor: o compilador garante a exclusão. Mensagens: SEND/RECEIVE sem memória compartilhada.',
      '<b>Coffman</b>: exclusão mútua, posse e espera, não preempção, espera circular, as quatro juntas.',
      'Grafo de alocação: com 1 unidade por recurso, ciclo ⇔ deadlock; com várias unidades, ciclo é necessário mas não suficiente.',
      'Prevenir (quebrar uma condição, ex.: ordem global), evitar (<b>banqueiro</b>: só atende se o estado continua seguro), detectar e corrigir (rollback).',
      'Pulseira: prazo de 5 ms por amostra a 100 Hz; tirar o log BLE do caminho crítico; travas em ordem global; herança de prioridade contra inversão.'
    ],
    chave: 'Deadlock só acontece com as quatro condições de Coffman ao mesmo tempo; para resolver, basta garantir que uma delas falte.',
    pegadinha: 'Estado inseguro não é deadlock, e ciclo no grafo só é deadlock quando cada recurso tem uma unidade.'
  },
  slides: [
    { titulo: 'Exclusão mútua: só um por vez na região crítica, com protocolo de entrada e de saída',
      html: `<pre data-s="1"><code>entra_regiao_critica();   // protocolo de entrada: pegar a chave
usa_o_recurso();          // região crítica
sai_regiao_critica();     // protocolo de saída: devolver a chave</code></pre>
<div class="grid g3"><div class="card hl" data-s="2"><span class="lbl">1. Só um por vez</span>Nunca dois na região crítica do mesmo recurso.</div><div class="card hl" data-s="3"><span class="lbl">2. Quem está fora não atrapalha</span>Quem não está na região crítica não impede os outros de entrar.</div><div class="card hl" data-s="4"><span class="lbl">3. Ninguém espera para sempre</span>Sem <b>starvation</b>; uma fila FIFO de pedidos evita.</div></div>
<p data-s="5">O resto da aula é sobre como implementar a entrada e a saída, do hardware ao compilador.</p>` },

    { titulo: 'No hardware, a saída é uma instrução que ninguém interrompe',
      html: `<div class="grid g2"><div class="card" data-s="1"><span class="lbl">Desabilitar interrupções</span>Sem interrupção, não há troca de contexto. Só serve com um núcleo e é perigoso dar ao usuário. Uso: trechos curtos do kernel, microcontroladores.</div><div class="card" data-s="2"><span class="lbl">Test-and-set (TSL)</span>Lê e grava a variável numa instrução indivisível. Quem não pega a trava fica testando em laço: <b>espera ocupada</b>.</div></div>
<table class="tbl" data-s="3"><tr><th>Processador</th><th><span class="mono">atomic_fetch_add(&amp;saldo, 1)</span> vira</th></tr>
<tr><td>x86-64</td><td><span class="mono">lock incl saldo</span>: uma instrução indivisível</td></tr>
<tr><td>RISC-V (extensão A)</td><td><span class="mono">amoadd.w</span>: soma atômica na memória</td></tr>
<tr><td>ARM Cortex-M4</td><td><span class="mono">ldrex · adds · strex · bne</span>: tenta; se alguém mexeu, repete</td></tr>
<tr><td>AVR (Uno)</td><td><span class="mono">cli</span>: desliga as interrupções (ATOMIC_BLOCK)</td></tr>
<tr><td>Cortex-M0+ (RP2040)</td><td>chama uma rotina; o chip tem 32 travas em hardware</td></tr></table>` },

    { titulo: 'Peterson resolve no software, mas espera girando e confia na ordem da memória',
      html: `<div class="split"><pre data-s="1"><code>CA := true;      // quero entrar
Vez := 'B';      // mas cedo a vez
WHILE (CB and Vez = 'B') DO ;  // gira
Regiao_Critica_A;
CA := false;     // saí</code></pre>
<div><p data-s="2">Se os dois querem entrar, quem escreveu <span class="mono">Vez</span> por último espera. Dekker e Peterson: 2 processos; padeiro de Lamport: N.</p>
<table class="tbl" data-s="3"><tr><th>Espera 1 s de trabalho</th><th>aviso em</th><th>CPU de quem espera</th></tr><tr><td>girando, 1 núcleo</td><td>2,04 s</td><td>1,00 s</td></tr><tr><td>girando, 2 núcleos</td><td>1,02 s</td><td>1,01 s</td></tr><tr><td>num semáforo</td><td>1,01 s</td><td>0,000 s</td></tr></table></div></div>
<p data-s="4">Num núcleo, quem gira rouba metade do processador de quem trabalha; com dois, desperdiça um núcleo inteiro.</p>
<div class="trap" data-s="5"><h4>"Peterson é provado correto, então funciona em qualquer processador"</h4><p>Falso: a prova supõe acessos na ordem do programa, e processadores modernos reordenam. No Xeon, perdeu 0,5% a 0,8% dos depósitos; com barreira de memória, 0%.</p></div>` },

    { titulo: 'Semáforo: DOWN dorme quando o valor é zero, e UP acorda quem espera',
      html: `<div class="card" data-s="1"><span class="lbl">Definição (Dijkstra, 1965)</span>Inteiro não negativo que só muda por DOWN e UP (P e V), indivisíveis. Quem espera fica bloqueado, sem gastar CPU.</div>
<div class="split"><pre data-s="2"><code>void down(struct semaphore *s) {
  if (s->count > 0) s->count--;
  else __down(s);          // dorme
}
void up(struct semaphore *s) {
  if (!s->first_waiter) s->count++;
  else __up(s);            // acorda um
}</code></pre>
<div><div class="card hl" data-s="3"><span class="lbl">Binário</span>Só 0 ou 1. O livro também o chama de mutex.</div><div class="card hl" data-s="4"><span class="lbl">Contador</span>Qualquer valor ≥ 0: quantos recursos iguais ainda estão livres.</div></div></div>
<p data-s="5">Repare no UP: se há quem espere, o valor <b>não</b> sobe; o primeiro da fila acorda e já sai com o recurso.</p>` },

    { titulo: 'O valor inicial diz para que o semáforo serve: 1 protege, 0 sinaliza, N conta',
      html: `<div class="grid g3"><div class="card" data-s="1"><span class="lbl">Exclusão mútua: 1</span><span class="mono">DOWN(trava);<br>passo = passo + 1;<br>UP(trava);</span><br>várias tarefas mexem no passo atual</div>
<div class="card" data-s="2"><span class="lbl">Esperar evento: 0</span><span class="mono">// interpretador<br>DOWN(botao);<br>// interrupção<br>UP(botao);</span><br>dorme até o botão</div>
<div class="card" data-s="3"><span class="lbl">Contar recursos: N</span><span class="mono">DOWN(canais);<br>toca_o_som();<br>UP(canais);</span><br>2 canais de som</div></div>
<p data-s="4">O reforço do alerta é um <b>DOWN com prazo</b>: se ninguém apertar em 60 s, o DOWN desiste e o alerta escala.</p>
<div class="key" data-s="5">"Para que serve este semáforo?" Olhe o valor inicial: 1 = exclusão mútua, 0 = sinalizar um evento, N = contar N recursos iguais.</div>` },

    { titulo: 'Exercício: com os canais de som, um UP nem sempre muda o valor',
      html: `<div class="quiz"><p>canais = 2. Se alguém faz UP e há fila, o primeiro acorda e fica com o canal (valor igual). Fila FIFO.</p>
<table class="tbl"><tr><th>op.</th><th>A↓</th><th>B↓</th><th>A↑</th><th>C↓</th><th>D↓</th><th>E↓</th><th>B↑</th><th>C↑</th></tr>
<tr><td>canais</td><td data-s="1">1</td><td data-s="1">0</td><td data-s="2">1</td><td data-s="2">0</td><td data-s="3">0</td><td data-s="3">0</td><td data-s="4">0</td><td data-s="4">0</td></tr>
<tr><td>fila</td><td data-s="1">—</td><td data-s="1">—</td><td data-s="2">—</td><td data-s="2">—</td><td data-s="3">D</td><td data-s="3">D, E</td><td data-s="4">E (D toca)</td><td data-s="4">— (E toca)</td></tr></table>
<p class="q" data-s="5">No final, quem toca e quanto vale canais? Que UPs não mudaram o valor?</p>
<p class="r" data-s="6">D e E tocam; canais = 0. Os UPs de B e C não mudaram o valor porque havia fila. O de A subiu para 1: ninguém esperava.</p></div>` },

    { titulo: 'Mutex tem dono, semáforo não; e proteger custa poucos nanossegundos',
      html: `<div class="grid g2"><div class="card" data-s="1"><span class="lbl">Mutex</span>Só quem travou destrava.</div><div class="card" data-s="1"><span class="lbl">Semáforo</span>Sem dono: o UP pode vir de outra thread ou de uma interrupção.</div></div>
<table class="tbl" data-s="2"><tr><th>ns por depósito (medido)</th><th>1 thread</th><th>2 threads, 2 núcleos</th></tr>
<tr><td>sem proteção (errado)</td><td>2,4</td><td>1,2 e perde 43% a 49%</td></tr>
<tr><td>instrução atômica</td><td>8,4</td><td>18</td></tr>
<tr><td>mutex</td><td>22</td><td>71</td></tr>
<tr><td>semáforo</td><td>23</td><td>178</td></tr></table>
<p data-s="3">Com disputa, o dado vai de uma cache à outra a cada depósito (coerência), e quem perde o mutex dorme pelo kernel. Contador simples: atômica. Várias linhas: mutex.</p>
<div class="trap" data-s="4"><h4>"Basta pôr DOWN e UP"</h4><p>Um DOWN ou UP fora do lugar trava tudo ou deixa a corrida passar, e o erro é difícil de reproduzir.</p></div>` },

    { titulo: 'Monitores e mensagens tiram o semáforo das mãos do programador',
      html: `<div class="grid g2"><div data-s="1"><div class="card"><span class="lbl">Monitor (Hoare, 1974)</span>Procedimentos e variáveis num módulo; o <b>compilador</b> garante um processo por vez lá dentro. WAIT e SIGNAL esperam e sinalizam condições.</div>
<pre><code>class Conta {
  private int saldo;
  synchronized void deposita(int v) {
    saldo = saldo + v; }
}  // wait() e notify()</code></pre></div>
<div data-s="2"><div class="card"><span class="lbl">Troca de mensagens</span>SEND e RECEIVE, sem variável compartilhada. Direta ou por mailbox; síncrona (rendezvous) ou assíncrona (fila).</div>
<pre><code>avisos := make(chan string)
go func() { avisos &lt;- "meia: 2 min" }()
msg := &lt;-avisos   // espera</code></pre></div></div>
<div class="key" data-s="3">No módulo, quem detecta o atraso só põe o aviso numa fila e segue; outra tarefa fala com a rede. "Não comunique compartilhando memória; compartilhe memória comunicando."</div>` },

    { titulo: 'Deadlock exige as quatro condições de Coffman ao mesmo tempo',
      html: `<div class="split"><div class="rows">
<div class="row" data-s="1"><b>1. Exclusão mútua</b><span>cada recurso com um único processo</span></div>
<div class="row" data-s="2"><b>2. Posse e espera</b><span>quem tem recursos pode esperar por outros</span></div>
<div class="row" data-s="3"><b>3. Não preempção</b><span>ninguém tira o recurso de quem o tem</span></div>
<div class="row" data-s="4"><b>4. Espera circular</b><span>um espera o do outro, e vice-versa</span></div></div>
<div class="diagram" data-s="5"><svg viewBox="0 0 520 250">
<rect class="node warn" x="40" y="20" width="80" height="50"/><text class="lbl" x="80" y="51" text-anchor="middle">R1</text>
<rect class="node warn" x="400" y="20" width="80" height="50"/><text class="lbl" x="440" y="51" text-anchor="middle">R2</text>
<circle class="node hl" cx="80" cy="195" r="32"/><text class="lbl" x="80" y="200" text-anchor="middle">P1</text>
<circle class="node hl" cx="440" cy="195" r="32"/><text class="lbl" x="440" y="200" text-anchor="middle">P2</text>
<line class="edge ok" x1="80" y1="72" x2="80" y2="160" marker-end="url(#seta-ok)"/><line class="edge ok" x1="440" y1="72" x2="440" y2="160" marker-end="url(#seta-ok)"/>
<line class="edge err" x1="108" y1="180" x2="398" y2="62" marker-end="url(#seta-err)"/><line class="edge err" x1="412" y1="180" x2="122" y2="62" marker-end="url(#seta-err)"/>
<text class="lbl peq ok" x="88" y="120">está com</text><text class="lbl peq err" x="260" y="150" text-anchor="middle">pede</text>
</svg></div></div>
<p data-s="6">Grafo de alocação: recurso → processo = está com; processo → recurso = está pedindo. Aqui o ciclo fecha.</p>` },

    { titulo: 'Com várias unidades por recurso, ciclo no grafo não basta para haver deadlock',
      html: `<div class="split"><div class="diagram"><svg viewBox="0 0 620 270">
<rect class="node warn" x="40" y="100" width="80" height="60"/><text class="lbl" x="80" y="94" text-anchor="middle">R1</text><circle class="node" cx="80" cy="130" r="7"/>
<rect class="node warn" x="390" y="100" width="100" height="60"/><text class="lbl" x="440" y="94" text-anchor="middle">R2</text><circle class="node" cx="420" cy="130" r="7"/><circle class="node" cx="460" cy="130" r="7"/>
<circle class="node hl" cx="250" cy="45" r="30"/><text class="lbl" x="250" y="50" text-anchor="middle">P1</text>
<circle class="node hl" cx="250" cy="215" r="30"/><text class="lbl" x="250" y="220" text-anchor="middle">P2</text>
<circle class="node hl" cx="575" cy="130" r="30" data-s-cls="3:dim 5:-dim"/><text class="lbl" x="575" y="135" text-anchor="middle">P3</text>
<line class="edge ok" x1="122" y1="105" x2="220" y2="55" marker-end="url(#seta-ok)"/>
<line class="edge err" x1="280" y1="55" x2="388" y2="108" marker-end="url(#seta-err)"/>
<line class="edge ok" x1="390" y1="155" x2="280" y2="205" marker-end="url(#seta-ok)"/>
<line class="edge err" x1="220" y1="205" x2="122" y2="155" marker-end="url(#seta-err)"/>
<line class="edge ok" x1="492" y1="130" x2="543" y2="130" marker-end="url(#seta-ok)"/>
<path class="edge err" d="M575,162 Q575,262 330,262 Q90,262 80,164" stroke-dasharray="6 5" marker-end="url(#seta-err)" data-s="5"/>
</svg></div>
<div><p data-s="1">R1: 1 unidade. R2: 2 unidades. P1 tem R1 e pede R2; P2 tem uma de R2 e pede R1; P3 tem a outra de R2.</p>
<ol class="steps"><li data-s="2">Ciclo: P1 → R2 → P2 → R1 → P1.</li><li data-s="3">Mas P3 não pede nada: termina e devolve sua unidade de R2.</li><li data-s="4">P1 pega, termina e solta R1; P2 segue. <b>Sem deadlock.</b></li><li data-s="5">Se P3 também pedisse R1: todos esperam. <b>Deadlock.</b></li></ol></div></div>
<div class="key" data-s="6">1 unidade por recurso: ciclo ⇔ deadlock. Várias unidades: ciclo é necessário, não suficiente. A seguir, o ciclo clássico com 5 garfos de uma unidade.</div>` },

    { deck: 'arq-d-filosofos' },

    { titulo: 'Contra o deadlock: prevenir, evitar, detectar ou corrigir, e cada um tem um preço',
      html: `<div class="grid g2"><div class="card" data-s="1"><span class="lbl">Prevenir</span>Garantir por construção que uma condição falte. A mais prática: ordem global das travas. Pouco usada no geral: cada condição quebrada custa.</div>
<div class="card" data-s="2"><span class="lbl">Evitar</span>Algoritmo do <b>banqueiro</b>: só atende o pedido que mantém o estado seguro. Exige o máximo de cada processo antes.</div>
<div class="card" data-s="3"><span class="lbl">Detectar</span>Saber quem tem o quê e quem espera o quê; procurar ciclos. Busca frequente = mais overhead.</div>
<div class="card" data-s="4"><span class="lbl">Corrigir</span>Eliminar um processo do ciclo ou desfazer o que ele fez (rollback).</div></div>
<div class="card navy" data-s="5">PostgreSQL: T1 trava a conta 1 e pede a 2; T2 trava a 2 e pede a 1. Após 1 s, o banco acha o ciclo, aborta a T1 (<span class="mono">40P01 deadlock detected</span>) e faz rollback. Contas de 100 viram 120 e 80.</div>
<p data-s="6">Evitar, passo a passo: o banqueiro com 12 conexões ao banco de dados.</p>` },

    { deck: 'arq-d-banqueiro' },

    { titulo: 'Pulseira: caber no período não basta; cada amostra precisa terminar em 5 ms',
      html: `<div class="card hl" data-s="1"><span class="lbl">Ponderada</span>Sensor de distância a 100 Hz (T = 10 ms), prazo D = 5 ms por amostra, logs por BLE. Etapas (exemplo): ler 0,5 · filtrar 2,5 · decidir 1,0 · log BLE 2,0 ms.</div>
<ol class="steps"><li data-s="2">Tudo em sequência: 0,5 + 2,5 + 1,0 + 2,0 = <b>6,0 ms &gt; 5 ms</b>. Estoura o prazo, embora use só 60% do período.</li>
<li data-s="3">Tirar o log do caminho crítico: sensor faz ler + filtrar + decidir = <b>4,0 ms ≤ 5</b> e põe a amostra numa fila.</li>
<li data-s="4">Thread BLE, de prioridade menor, esvazia a fila na folga. U = 6,0 / 10 = 60% &lt; 100%.</li></ol>
<div class="trap" data-s="5"><h4>"Divido em pipeline e resolve"</h4><p>Pipeline aumenta a vazão, não reduz a latência de cada amostra, e ainda soma a passagem entre estágios. O que resolve é tirar trabalho do caminho crítico.</p></div>` },

    { titulo: 'Pulseira: duas travas em ordens opostas fecham o ciclo, e a pulseira para de vibrar',
      html: `<div class="split"><pre data-s="1"><code>// sensor           // BLE
lock(buf);          lock(ble);
grava(buf);         lock(buf);
lock(ble);          copia_logs(buf);
envia_alerta();     ...</code></pre>
<div><p data-s="2">Sensor tem <span class="mono">buf</span> e quer <span class="mono">ble</span>; BLE tem <span class="mono">ble</span> e quer <span class="mono">buf</span>. As quatro condições de Coffman estão presentes.</p>
<ol class="steps"><li data-s="3">Ordem global: todos pegam <span class="mono">buf</span> antes de <span class="mono">ble</span> (quebra a espera circular).</li><li data-s="4">Sensor nunca toca o rádio: põe o alerta na fila (quebra posse e espera).</li><li data-s="5">Trava com prazo: se não conseguir, descarta o log e vibra.</li></ol></div></div>
<div class="card navy" data-s="6"><b>Inversão de prioridade</b>: o BLE (baixa) segura <span class="mono">buf</span>, o sensor (alta) espera, e uma tarefa média preempta o BLE. Defesa: mutex com <b>herança de prioridade</b> e regiões críticas curtas (Mars Pathfinder, 1997).</div>` }
  ]
});

// ================================================================
// S5 — Gerência de recursos: processador, memória, E/S e arquivos
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 5,
  titulo: 'Gerência de recursos: processador, memória, E/S e arquivos',
  resumo: {
    pontos: [
      'Critérios: utilização, throughput, espera, turnaround (término − chegada) e resposta. Espera = turnaround − CPU.',
      'FIFO (ordem de chegada), SJF (menor espera média, exige saber o tempo), circular (fatia: pequena demais é só troca; grande demais vira FIFO).',
      'Prioridade com preempção atende o urgente; risco de starvation, resolvido com aging. Tempo real: prioridade fixa; o que importa é o pior caso.',
      '<b>Paginação</b>: endereço = (página, deslocamento); a tabela troca página por frame e o deslocamento não muda. Bit de validade 0 → page fault. TLB = cache de traduções.',
      'Substituição: ótimo (referência), FIFO (mais antiga), LRU (mais tempo sem uso), relógio (segunda chance). FIFO sofre a <b>anomalia de Belady</b>; LRU não.',
      'Working set que não cabe na RAM → <b>thrashing</b>. Fragmentação interna (dentro do bloco) × externa (entre blocos); segmentação usa base + limite.',
      'E/S em camadas; PIO ocupa a CPU, interrupção avisa por evento, <b>DMA</b> copia o bloco e interrompe uma vez no fim.',
      'Arquivos: alocação contígua (rápida, fragmenta), encadeada (sem acesso direto rápido), indexada (i-node); espaço livre por bitmap.'
    ],
    chave: 'A paginação elimina a fragmentação externa e só mantém na RAM o working set; se ele não cabe, o sistema entra em thrashing.',
    pegadinha: 'Achar que mais frames sempre reduzem as faltas (Belady, no FIFO) ou que fatia menor deixa o sistema sempre mais rápido.'
  },
  slides: [
    { titulo: 'Escalonar é escolher qual critério sacrificar, porque eles conflitam',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Utilização</b><span>quanto o processador fica ocupado: alta</span></div>
<div class="row" data-s="1"><b>Throughput</b><span>processos terminados por unidade de tempo: alto</span></div>
<div class="row" data-s="2"><b>Turnaround</b><span>da chegada ao término: baixo</span></div>
<div class="row" data-s="2"><b>Espera</b><span>tempo total na fila de pronto = turnaround − CPU (sem E/S): baixa</span></div>
<div class="row" data-s="3"><b>Resposta</b><span>do pedido ao início da resposta: baixa (interativos)</span></div></div>
<div class="grid g2"><div class="card" data-s="4"><span class="lbl">Não preemptivo (cooperativo)</span>Quem executa só sai quando termina ou cede (pede E/S).</div><div class="card" data-s="5"><span class="lbl">Preemptivo</span>O sistema tira o processador de quem executa: por tempo (fim da fatia) ou por prioridade.</div></div>` },

    { titulo: 'FIFO, SJF e circular dão esperas médias bem diferentes para os mesmos processos',
      html: `<div class="diagram">` + (function () {
        const cls = { A: 'node hl', B: 'node ok', C: 'node warn' };
        const linhas = [
          ['FIFO', 'AAAAAAAAAABBBBCCC', 'espera média 8', 1],
          ['SJF', 'CCCBBBBAAAAAAAAAA', 'espera média 3,3', 2],
          ['Circular, fatia 2', 'AABBCCAABBCAAAAAA', 'espera média 7', 3]
        ];
        let s = '<svg viewBox="0 0 900 200">';
        linhas.forEach(function (l, r) {
          const y = 12 + r * 62;
          s += '<g data-s="' + l[3] + '"><text class="lbl" x="165" y="' + (y + 24) + '" text-anchor="end">' + l[0] + '</text>';
          let i = 0;
          while (i < l[1].length) {
            let j = i;
            while (j < l[1].length && l[1][j] === l[1][i]) j++;
            s += '<rect class="' + cls[l[1][i]] + '" x="' + (175 + i * 34) + '" y="' + y + '" width="' + ((j - i) * 34) + '" height="36"/>';
            s += '<text class="lbl" x="' + (175 + (i + j) * 17) + '" y="' + (y + 24) + '" text-anchor="middle">' + l[1][i] + '</text>';
            i = j;
          }
          s += '<text class="lbl peq" x="768" y="' + (y + 24) + '">' + l[2] + '</text></g>';
        });
        return s + '<text class="lbl peq muted" x="175" y="196">0</text><text class="lbl peq muted" x="753" y="196" text-anchor="end">17</text></svg>';
      })() + `</div>
<p data-s="1">A = 10, B = 4, C = 3 unidades de CPU; todos chegam em 0, nessa ordem.</p>
<div class="grid g3"><div class="card" data-s="1">FIFO: esperas 0, 10, 14 → <b>8</b>. Um longo na frente prejudica todos.</div><div class="card" data-s="2">SJF: esperas 7, 3, 0 → <b>3,3</b>. Menor média, mas exige saber o tempo; longos podem sofrer starvation.</div><div class="card" data-s="3">Circular: esperas 7, 6, 8 → <b>7</b>. FIFO com fatia; quem não acabou volta ao fim da fila.</div></div>
<p data-s="4">A seguir: o mesmo circular com Backup, Alerta e Relatório, variando a fatia.</p>` },

    { deck: 'arq-d-circular' },

    { titulo: 'Prioridade atende o urgente; no tempo real, o que importa é o pior caso',
      html: `<div class="grid g3"><div class="card" data-s="1"><span class="lbl">Prioridade</span>Sempre roda a maior; quem fica pronto com prioridade maior toma o processador. Risco: <b>starvation</b>; solução: <b>aging</b>.</div>
<div class="card" data-s="2"><span class="lbl">Múltiplas filas</span>Com realimentação: quem gasta a fatia inteira (CPU-bound) desce; I/O-bound fica em cima e responde rápido.</div>
<div class="card" data-s="3"><span class="lbl">Tempo real</span>Cumprir o prazo. Prioridade estática e sem fatia de tempo.</div></div>
<div class="grid g2"><table class="tbl" data-s="4"><tr><th>nice (Linux)</th><th>CPU de cada</th></tr><tr><td>0 e 5</td><td>75% e 25%</td></tr><tr><td>0 e 19</td><td>98% e 2%</td></tr></table>
<table class="tbl" data-s="5"><tr><th>acorda a cada 1 ms</th><th>típico</th><th>pior 1%</th></tr><tr><td>normal</td><td>0,02 ms</td><td>3,4 ms</td></tr><tr><td>SCHED_FIFO</td><td>0,02 ms</td><td>0,2 ms</td></tr></table></div>
<div class="key" data-s="6">Na classe normal, prioridade vira peso. No tempo real, ela é fixa com preempção, e o que cai é o pior caso, que decide o prazo. No módulo: botão acima do registro e do aviso.</div>` },

    { titulo: 'Paginação: a tabela troca o número da página pelo do frame, e o deslocamento fica',
      html: `<div class="diagram"><svg viewBox="0 0 900 170">
<g data-s="1"><text class="lbl peq muted" x="10" y="20">virtual 0x3A7F, páginas de 4 KiB (12 bits)</text><rect class="node hl" x="10" y="30" width="120" height="44"/><text class="lbl mono" x="70" y="58" text-anchor="middle">pág. 3</text><rect class="node ok" x="130" y="30" width="140" height="44"/><text class="lbl mono" x="200" y="58" text-anchor="middle">desl. A7F</text></g>
<g data-s="2"><line class="edge hl" x1="70" y1="76" x2="336" y2="120" marker-end="url(#seta-hl)"/><rect class="node" x="338" y="95" width="260" height="62"/><text class="lbl" x="468" y="118" text-anchor="middle">tabela de páginas</text><text class="lbl mono" x="468" y="143" text-anchor="middle">3 → frame 7, válida 1</text></g>
<g data-s="3"><line class="edge hl" x1="598" y1="118" x2="650" y2="78" marker-end="url(#seta-hl)"/><rect class="node hl" x="640" y="30" width="110" height="44"/><text class="lbl mono" x="695" y="58" text-anchor="middle">frame 7</text><rect class="node ok" x="750" y="30" width="140" height="44"/><text class="lbl mono" x="820" y="58" text-anchor="middle">desl. A7F</text><text class="lbl peq" x="765" y="20" text-anchor="middle">físico 0x7A7F</text>
<text class="lbl peq ok" x="820" y="96" text-anchor="middle">deslocamento igual</text></g>
</svg></div>
<ol class="steps"><li data-s="1">Página = 0x3A7F &gt;&gt; 12 = <b>3</b>; deslocamento = 0x3A7F &amp; 0xFFF = <b>0xA7F</b>.</li><li data-s="3">Físico = 7 × 4096 + 0xA7F = 0x7000 + 0xA7F = <b>0x7A7F</b>.</li><li data-s="4">Bit de validade 0 → <b>page fault</b>: o SO traz a página, atualiza a tabela e reexecuta a instrução.</li></ol>
<p data-s="5"><b>TLB</b>: cache das traduções recentes. Tabela multinível: uma árvore, só os pedaços em uso existem (RISC-V do xv6: 3 níveis).</p>` },

    { titulo: 'Um page fault que vai ao disco custa centenas de vezes um acesso à RAM',
      html: `<table class="tbl" data-s="1"><tr><th>Evento (Xeon)</th><th>Custo</th></tr><tr><td>acesso à RAM</td><td>0,16 µs</td></tr><tr><td>page fault sem disco (só arranjar um frame)</td><td>1,9 µs</td></tr><tr><td>page fault com disco</td><td>37 µs</td></tr></table>
<div class="grid g2"><div class="card" data-s="2"><span class="lbl">1 GiB de memória nova</span>Páginas de 4 KiB: 262.147 faltas, 0,49 s. Páginas de 2 MiB: 515 faltas, 0,15 s, e a TLB cobre mais memória.</div>
<div class="card" data-s="3"><span class="lbl">Arquivo de 256 MiB</span>Por demanda pura: 65.536 faltas com disco, 2,46 s. Com leitura antecipada (padrão do Linux): 0,13 s.</div></div>
<p data-s="4">Microcontroladores como o Uno e o RP2040 em geral não têm MMU: não há page fault, e a rotina cabe na RAM ou não roda.</p>` },

    { titulo: 'Na falta de frame, alguém sai: FIFO tira a mais antiga, LRU a mais tempo sem uso',
      html: `<div class="rows">
<div class="row" data-s="1"><b>Ótimo</b><span>a que vai demorar mais para ser usada de novo; exige o futuro, serve de referência</span></div>
<div class="row" data-s="2"><b>FIFO</b><span>a que está há mais tempo na memória, mesmo que muito usada</span></div>
<div class="row" data-s="3"><b>LRU</b><span>a que está há mais tempo sem ser usada</span></div>
<div class="row" data-s="4"><b>LFU / NRU</b><span>a menos usada (contador) / uma sem uso recente (bits de referência e modificação)</span></div>
<div class="row" data-s="5"><b>Relógio</b><span>FIFO em círculo: bit de referência 1 ganha segunda chance (zera e o ponteiro passa); a primeira com bit 0 sai</span></div></div>
<p data-s="6">No Linux: listas de páginas ativas e inativas aproximam o LRU; desde a 6.1, o multi-gen LRU.</p>` },

    { titulo: 'Exercício: nas mesmas 12 referências, o LRU falta menos que o FIFO',
      html: `<div class="quiz"><p>3 frames vazios; referências: <span class="mono">2 3 2 1 5 2 4 5 3 2 5 2</span>. X = page fault.</p>
<table class="tbl"><tr><th>ref.</th><th>2</th><th>3</th><th>2</th><th>1</th><th>5</th><th>2</th><th>4</th><th>5</th><th>3</th><th>2</th><th>5</th><th>2</th></tr>
<tr data-s="1"><td>FIFO</td><td>X</td><td>X</td><td></td><td>X</td><td>X</td><td>X</td><td>X</td><td></td><td>X</td><td></td><td>X</td><td>X</td></tr>
<tr data-s="2"><td>LRU</td><td>X</td><td>X</td><td></td><td>X</td><td>X</td><td></td><td>X</td><td></td><td>X</td><td>X</td><td></td><td></td></tr></table>
<p class="q" data-s="3">Quantas faltas em cada um? Por que o FIFO errou na 6ª referência (página 2)?</p>
<p class="r" data-s="4">FIFO <b>9</b>, LRU <b>7</b> (o ótimo daria 6). Na 5ª, o FIFO tirou a página 2 por ser a mais antiga, embora usada na 3ª: idade não é uso. Na 10ª, o LRU falta e o FIFO acerta: nenhum algoritmo real ganha sempre.</p></div>` },

    { titulo: 'Anomalia de Belady: no FIFO, mais frames podem dar mais page faults',
      html: `<p data-s="1">Referências: <span class="mono">1 2 3 4 1 2 5 1 2 3 4 5</span></p>
<div class="grid g2"><div class="card hl" data-s="2"><span class="lbl">FIFO, 3 frames</span><b>9 faltas</b> (acerta o 1 e o 2 depois do 5, e o 5 final)</div><div class="card hl" data-s="3"><span class="lbl">FIFO, 4 frames</span><b>10 faltas</b> (acerta só o 1 e o 2 repetidos no começo)</div></div>
<div class="card" data-s="4"><span class="lbl">LRU e ótimo não sofrem</span>São algoritmos de pilha: o que fica com n frames está contido no que fica com n + 1. LRU nessa sequência: 10 faltas com 3 frames, 8 com 4.</div>
<div class="trap" data-s="5"><h4>"Mais memória, sempre menos faltas"</h4><p>Falso para o FIFO (Belady, Nelson e Shedler, 1969). Verdade para LRU e ótimo.</p></div>` },

    { titulo: 'Quando o working set não cabe na memória, o sistema só pagina: thrashing',
      html: `<div class="grid g2"><div class="card" data-s="1"><span class="lbl">Working set (Denning, 1968)</span>As páginas usadas num intervalo recente. Pela localidade, são as próximas.</div><div class="card" data-s="2"><span class="lbl">Thrashing</span>Páginas indo e voltando do disco: o processo passa mais tempo esperando páginas que executando.</div></div>
<table class="tbl" data-s="3"><tr><th>Memória (trabalho de 128 MiB)</th><th>tempo por volta</th><th>leituras do disco</th></tr><tr><td>512 MiB</td><td>&lt; 1 ms</td><td>0</td></tr><tr><td>128 MiB</td><td>22 ms</td><td>539</td></tr><tr><td>96 MiB (falta 1/4)</td><td>0,61 s</td><td>14.575</td></tr><tr><td>64 MiB (falta metade)</td><td>1,08 s</td><td>26.781</td></tr></table>
<div class="trap" data-s="4"><h4>"Mais programas abertos aproveitam melhor a memória" e "SSD é quase RAM"</h4><p>Falsas: working sets somados acima da RAM roubam páginas uns dos outros (mais de mil vezes mais lento). E 4 KiB do disco: 37 µs, contra ~170 ns da DRAM.</p></div>` },

    { titulo: 'Sem paginação, cada programa precisa de um pedaço contíguo, e a memória fragmenta',
      html: `<div class="grid g2"><div class="card" data-s="1"><span class="lbl">Fragmentação interna</span>Sobra <b>dentro</b> do bloco alocado: 3 KB numa partição fixa de 8 KB desperdiça 5 KB.</div><div class="card" data-s="2"><span class="lbl">Fragmentação externa</span>Sobra <b>entre</b> blocos: há memória livre no total, mas nenhum buraco contíguo grande o bastante.</div></div>
<p data-s="3">Buracos de 100, 500, 200, 300 e 600 KB; pedidos de 212, 417, 112 e 426 KB, nessa ordem:</p>
<table class="tbl" data-s="4"><tr><th></th><th>212</th><th>417</th><th>112</th><th>426</th></tr>
<tr><td>first-fit (primeiro que cabe)</td><td>500</td><td>600</td><td>288 (sobra do 500)</td><td><b>espera</b></td></tr>
<tr><td>best-fit (menor que cabe)</td><td>300</td><td>500</td><td>200</td><td>600</td></tr>
<tr><td>worst-fit (maior)</td><td>600</td><td>500</td><td>388 (sobra do 600)</td><td><b>espera</b></td></tr></table>
<p data-s="5">No first-fit sobram 959 KB livres e o pedido de 426 KB espera: fragmentação externa. Remédios: compactar (custa relocar) ou <b>swapping</b> (tirar um processo inteiro para o disco).</p>` },

    { titulo: 'Segmentação divide o programa em pedaços lógicos, cada um com base e limite',
      html: `<div class="card" data-s="1"><span class="lbl">Endereço = (segmento, deslocamento)</span>Segmentos de tamanhos diferentes: código, dados, pilha, uma tabela. A tabela de segmentos guarda base e limite.</div>
<ol class="steps"><li data-s="2">Segmento 2: base 4000, limite 500. Endereço (2, 120) → 4000 + 120 = <b>4120</b>.</li><li data-s="3">Endereço (2, 620): 620 ≥ 500 → <b>exceção</b>: o "segmentation fault".</li></ol>
<table class="tbl" data-s="4"><tr><th></th><th>Paginação</th><th>Segmentação</th></tr><tr><td>blocos</td><td>tamanho fixo</td><td>tamanho variável, lógicos</td></tr><tr><td>visível ao programador</td><td>não</td><td>sim</td></tr><tr><td>fragmentação</td><td>interna (última página)</td><td>externa</td></tr></table>
<div class="key" data-s="5">A paginação elimina a fragmentação externa, não a interna. Segmentação com paginação junta a organização lógica dos segmentos sem a fragmentação externa.</div>` },

    { titulo: 'E/S em camadas: em cima é genérico; só o driver conhece o dispositivo',
      html: `<div class="split"><div class="diagram"><svg viewBox="0 0 520 290">
<g data-s="1"><rect class="node hl" x="10" y="10" width="330" height="44" rx="8"/><text class="lbl" x="175" y="37" text-anchor="middle">Processo: read(), write()</text>
<rect class="node hl" x="10" y="64" width="330" height="44" rx="8"/><text class="lbl" x="175" y="91" text-anchor="middle">Subsistema de E/S</text></g>
<g data-s="2"><rect class="node warn" x="10" y="118" width="330" height="44" rx="8"/><text class="lbl" x="175" y="145" text-anchor="middle">Driver (no núcleo)</text>
<rect class="node" x="10" y="172" width="330" height="44" rx="8"/><text class="lbl" x="175" y="199" text-anchor="middle">Controlador (hardware)</text>
<rect class="node" x="10" y="226" width="330" height="44" rx="8"/><text class="lbl" x="175" y="253" text-anchor="middle">Dispositivo: disco, sensor, botão</text></g>
<text class="lbl peq hl" x="355" y="65" data-s="1">independente</text><text class="lbl peq hl" x="355" y="82" data-s="1">do dispositivo</text>
<text class="lbl peq warn" x="355" y="190" data-s="2">específico</text>
</svg></div>
<table class="tbl" data-s="3"><tr><th>Técnica</th><th>Custo para a CPU</th></tr><tr><td><b>E/S programada</b> (polling): testa o controlador em laço e copia cada palavra</td><td>ocupada a transferência toda</td></tr><tr><td><b>Interrupção</b>: o controlador avisa quando há dado</td><td>uma por evento; livre entre eles</td></tr><tr><td><b>DMA</b>: o controlador copia o bloco e interrompe no fim</td><td>só o começo e o fim do bloco</td></tr></table></div>
<p data-s="4">No módulo: botão por interrupção (raro, precisa de resposta rápida); som por DMA (bloco grande e contínuo); um sensor lido de vez em quando, por polling.</p>` },

    { titulo: 'DMA não deixa a cópia instantânea: ele tira o processador do caminho',
      html: `<div class="card hl" data-s="1"><span class="lbl">Exemplo</span>Copiar um som de alerta de 64 KiB (65.536 B) da flash para a RAM.</div>
<ol class="steps"><li data-s="2">E/S programada, 4 B por cópia, 0,2 µs cada: 65.536 / 4 = 16.384 × 0,2 µs = <b>3,28 ms</b> de CPU.</li>
<li data-s="3">DMA, blocos de 4 KiB, 10 µs por interrupção: 16 × 10 µs = <b>160 µs</b>, cerca de 20 vezes menos.</li>
<li data-s="4">DMA, blocos de 512 B: 128 × 10 µs = <b>1,28 ms</b>: melhor que PIO, 8 vezes pior que 4 KiB.</li></ol>
<div class="quiz" data-s="5"><p class="q">Ler 256 MiB do disco em pedidos de 1 MiB ou de 4 KiB: qual gera mais interrupções?</p><p class="r" data-s="6">4 KiB: 65.536 interrupções e 2,49 s, contra 256 e 0,11 s. Uma interrupção por pedido: pedidos maiores, menos interrupções.</p></div>
<div class="trap" data-s="7"><h4>"Com DMA a transferência é instantânea"</h4><p>O tempo da transferência continua; o que cai é o tempo de processador gasto nela.</p></div>` },

    { titulo: 'O sistema de arquivos responde: onde estão os blocos, como achar pelo nome e o que está livre',
      html: `<table class="tbl" data-s="1"><tr><th>Alocação</th><th>Como guarda</th><th>Ler o bloco 101</th><th>Problema</th></tr>
<tr><td>contígua</td><td>início + tamanho</td><td>direto: 5000 + 100</td><td>fragmentação externa; difícil crescer</td></tr>
<tr><td>encadeada (FAT)</td><td>cada bloco aponta o próximo</td><td>percorre os 100 anteriores</td><td>acesso direto lento; ponteiro corrompido perde o resto</td></tr>
<tr><td>indexada (i-node)</td><td>bloco de índice com a lista</td><td>índice → 101ª entrada</td><td>um bloco de índice por arquivo</td></tr></table>
<div class="grid g2"><div class="card" data-s="2"><span class="lbl">Diretórios</span>Nível único → dois níveis (um por usuário) → árvore, com caminho absoluto ou relativo e links.</div><div class="card" data-s="3"><span class="lbl">Espaço livre</span>Bitmap: 1 bit por bloco. 1 TiB / 4 KiB = 2<sup>28</sup> blocos → 2<sup>28</sup> bits = <b>32 MiB</b>. Ou lista encadeada, ou agrupamento.</div></div>
<p data-s="4">Proteção: dono, grupo e todos (rwx) ou ACL. No módulo, gravar sempre no mesmo bloco desgasta a flash: sistemas como o LittleFS espalham as gravações. E os registros são dado de saúde (LGPD).</p>` }
  ]
});

// ================================================================
// Glossário
// ================================================================
window.DATA.arquitetura.glossario = [
  { termo: 'ISA', def: 'Arquitetura do conjunto de instruções: as instruções visíveis para quem programa, o contrato entre software e hardware. A organização (microarquitetura) é como cada chip a implementa.', sinonimos: ['arquitetura do conjunto de instruções'] },
  { termo: 'Arquitetura de Von Neumann', def: 'Instruções e dados na mesma memória, pelo mesmo caminho. Flexível (programa é dado), mas faz uma busca por vez: o gargalo de Von Neumann.', sinonimos: ['Von Neumann'] },
  { termo: 'Arquitetura Harvard', def: 'Memórias e caminhos separados para instruções e dados: busca os dois ao mesmo tempo. Chips atuais usam Harvard modificada (L1 separadas, resto unificado).', sinonimos: ['Harvard', 'Harvard modificada'] },
  { termo: 'CPI', def: 'Ciclos por instrução, em média. Tempo de CPU = IC × CPI / f, em que IC é o número de instruções executadas e f a frequência do clock.', sinonimos: ['ciclos por instrução'] },
  { termo: 'Lei de Amdahl', def: 'Speedup = 1 / ((1 − F) + F/S), com F a fração do tempo que melhora e S o quanto ela melhora. O ganho nunca passa de 1 / (1 − F).', sinonimos: ['Amdahl'] },
  { termo: 'Localidade', def: 'Temporal: o que foi usado tende a ser usado de novo logo. Espacial: os vizinhos do que foi usado também. É o que faz cache e memória virtual funcionarem.', sinonimos: ['localidade temporal', 'localidade espacial'] },
  { termo: 'AMAT', def: 'Tempo médio de acesso à memória = tempo de acerto + taxa de falta × penalidade de falta. Todo acesso paga o acerto.', sinonimos: ['tempo médio de acesso'] },
  { termo: 'Coerência de cache', def: 'Garantia de que cópias do mesmo endereço em caches de núcleos diferentes não divergem. No MESI, quem escreve invalida as outras cópias (estado I) e fica M.', sinonimos: ['MESI'] },
  { termo: 'TLB', def: 'Cache das traduções recentes de endereço virtual para físico, para não ler a tabela de páginas na memória a cada acesso.', sinonimos: [] },
  { termo: 'Pipeline', def: 'Execução dividida em estágios (IF, ID, EX, MEM, WB), cada um com uma instrução diferente. N instruções em k estágios levam k + (N − 1) ciclos: sobe a vazão, não cai a latência.', sinonimos: [] },
  { termo: 'Bolha', def: 'Ciclo em que um estágio do pipeline fica parado esperando um dado ou um desvio. CPI real = 1 + bolhas por instrução.', sinonimos: ['stall'] },
  { termo: 'Adiantamento', def: 'Caminho que leva o resultado do fim do EX (ou do MEM) direto para a entrada da ULA da instrução seguinte, sem esperar o WB. Zera a bolha ULA → ULA; o load-use ainda custa 1.', sinonimos: ['forwarding', 'bypassing'] },
  { termo: 'RAW', def: 'Dependência verdadeira (de dados): a instrução lê o valor que outra escreve. O valor tem de chegar; renomeação não resolve, adiantamento só encurta a espera.', sinonimos: ['dependência verdadeira', 'dependência de dados'] },
  { termo: 'Dependência de nome', def: 'WAR (antidependência) e WAW (de saída): duas instruções usam o mesmo registrador sem passar valor. A renomeação elimina as duas.', sinonimos: ['WAR', 'WAW', 'antidependência'] },
  { termo: 'Renomeação de registradores', def: 'Cada escrita ganha um registrador físico novo, o que elimina as dependências de nome (WAR e WAW) e libera instruções para executar fora de ordem.', sinonimos: ['renomeação'] },
  { termo: 'Execução especulativa', def: 'Executar o caminho previsto de um desvio antes de saber se é o certo. Se errou, o ROB descarta os resultados, mas a cache guarda rastros (Spectre, Meltdown).', sinonimos: ['especulação'] },
  { termo: 'ROB', def: 'Buffer de reordenação: guarda os resultados da execução fora de ordem e os confirma (commit) na ordem do programa.', sinonimos: ['buffer de reordenação'] },
  { termo: 'SMT', def: 'Multithreading simultâneo: instruções de threads diferentes no mesmo ciclo do mesmo núcleo (Hyper-Threading). Fina troca a cada ciclo; grossa, num evento longo.', sinonimos: ['Hyper-Threading'] },
  { termo: 'Taxonomia de Flynn', def: 'Classifica por fluxos de instrução e de dados: SISD (uniprocessador), SIMD (vetores, GPU), MISD (nenhum comercial), MIMD (multicore, clusters).', sinonimos: ['Flynn', 'SIMD', 'MIMD'] },
  { termo: 'Processo', def: 'Programa em execução mais tudo o que o sistema precisa para pausá-lo e retomá-lo: contexto de hardware, contexto de software e espaço de endereçamento.', sinonimos: [] },
  { termo: 'PCB', def: 'Bloco de controle do processo: a estrutura do SO que descreve o processo (estado, registradores, PID, arquivos, memória). No Linux, a task_struct.', sinonimos: ['bloco de controle do processo', 'task_struct'] },
  { termo: 'Troca de contexto', def: 'O SO salva os registradores do processo que sai no PCB dele e carrega os do que entra. O processo não percebe que parou.', sinonimos: [] },
  { termo: 'Thread', def: 'Fluxo de execução dentro de um processo: tem registradores e pilha próprios e divide a memória e o contexto de software. É a unidade de escalonamento.', sinonimos: ['threads'] },
  { termo: 'Preempção', def: 'O sistema tira o processador de quem executa, por fim da fatia de tempo ou porque ficou pronto alguém de prioridade maior. O processo volta para pronto.', sinonimos: ['preemptivo'] },
  { termo: 'Condição de corrida', def: 'Duas threads mexem no mesmo dado e o resultado depende da ordem em que suas instruções se intercalam. Pode passar em mil testes e falhar no seguinte.', sinonimos: ['race condition'] },
  { termo: 'Região crítica', def: 'Trecho de código que mexe num dado compartilhado; enquanto uma thread está nele, nenhuma outra pode mexer no mesmo dado.', sinonimos: [] },
  { termo: 'Espera ocupada', def: 'Esperar testando uma condição em laço, gastando processador. Acontece no test-and-set e no Peterson; o semáforo evita, bloqueando quem espera.', sinonimos: ['busy waiting'] },
  { termo: 'Semáforo', def: 'Inteiro não negativo mudado só por DOWN (dorme se é 0) e UP (acorda um ou incrementa). Valor inicial 1 protege, 0 sinaliza evento, N conta recursos.', sinonimos: ['semáforo contador', 'semáforo binário'] },
  { termo: 'Mutex', def: 'Trava de exclusão mútua com dono: só quem travou pode destravar. O semáforo não tem dono (o UP pode vir de outra thread ou de uma interrupção).', sinonimos: [] },
  { termo: 'Deadlock', def: 'Processos esperando para sempre por recursos ou eventos que só outros do grupo liberariam. Exige as quatro condições de Coffman ao mesmo tempo.', sinonimos: ['impasse'] },
  { termo: 'Condições de Coffman', def: 'Exclusão mútua, posse e espera, não preempção e espera circular. As quatro juntas são necessárias para deadlock; quebrar uma basta para preveni-lo.', sinonimos: ['Coffman', 'espera circular'] },
  { termo: 'Algoritmo do banqueiro', def: 'Forma de evitar deadlock: só atende um pedido se, depois dele, ainda existir uma ordem em que todos conseguem terminar (estado seguro). Exige o máximo de cada processo.', sinonimos: ['banqueiro', 'estado seguro'] },
  { termo: 'Starvation', def: 'Um processo nunca é atendido, embora o sistema continue andando (diferente de deadlock). Aparece em prioridades e no SJF; o aging resolve.', sinonimos: ['inanição'] },
  { termo: 'Turnaround', def: 'Tempo da chegada ao término de um processo. Sem E/S, espera = turnaround − tempo de CPU.', sinonimos: [] },
  { termo: 'Page fault', def: 'Acesso a uma página com bit de validade 0 (fora da memória): o SO traz a página, atualiza a tabela e reexecuta a instrução. Com disco, custa dezenas de µs.', sinonimos: ['falta de página'] },
  { termo: 'Working set', def: 'Conjunto de páginas que o processo usou num intervalo recente (Denning). Pela localidade, são as que ele vai usar em seguida.', sinonimos: [] },
  { termo: 'Thrashing', def: 'Quando o working set não cabe na memória, as páginas vão e voltam do disco e o processo passa mais tempo esperando páginas do que executando.', sinonimos: [] },
  { termo: 'Anomalia de Belady', def: 'No FIFO, aumentar o número de frames pode aumentar as faltas de página (1 2 3 4 1 2 5 1 2 3 4 5: 9 faltas com 3 frames, 10 com 4). LRU e ótimo não sofrem.', sinonimos: ['Belady'] },
  { termo: 'Fragmentação externa', def: 'Memória livre suficiente no total, mas em buracos não contíguos pequenos demais. A interna é a sobra dentro do bloco alocado. Paginação elimina só a externa.', sinonimos: ['fragmentação interna', 'fragmentação'] },
  { termo: 'DMA', def: 'Acesso direto à memória: o controlador copia um bloco inteiro para a RAM sem a CPU e interrompe uma vez no fim. A CPU só paga o começo e o fim do bloco.', sinonimos: ['acesso direto à memória'] }
];
