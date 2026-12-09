// Arquitetura de Computadores e Sistemas Operacionais (Prof. João Luisi)
// Fonte principal: slides S02 (fundamentos e memória; pipelines e paralelismo), S03, S04 e S05.
// Trechos de autoestudo marcados com fonte 'autoestudo' ou 'misto' e com box-fonte.
window.DATA = window.DATA || {};
window.DATA.arquitetura = {
  id: 'arquitetura',
  nome: 'Arquitetura de Computadores e Sistemas Operacionais',
  curto: 'Arquitetura e SO',
  professor: 'Prof. João Luisi',
  peso: 3,
  cor: '#E08A00',
  semanas: [
    { n: 2, titulo: 'Fundamentos, desempenho, memória, pipelines e paralelismo' },
    { n: 3, titulo: 'Processos e threads' },
    { n: 4, titulo: 'Semáforos, sincronização e deadlock' },
    { n: 5, titulo: 'Gerência de recursos: processador, memória, E/S e arquivos' }
  ],
  resumos: [],
  decks: [],
  questoes: []
};

// ===================== RESUMOS · SEMANA 2 · FUNDAMENTOS =====================
window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s02-isa', semana: 2, topico: 'Fundamentos e ISA', titulo: 'Das portas lógicas à ISA: o contrato entre software e hardware',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> Um computador é uma pilha de abstrações. Lá embaixo há transistores; com eles se fazem portas lógicas; com portas se faz processador, memória e E/S; o processador entende uma <b>linguagem de máquina</b> definida pela ISA; e um compilador traduz para essa linguagem o que alguém escreveu em alto nível. No TAPI a pilha fica visível: a terapeuta escreve a rotina numa linguagem do domínio, o compilador gera um código de rotina e o módulo de controle executa esse código.</p>

<figure class="diagrama"><svg viewBox="0 0 720 120">
  <rect class="node" x="5" y="40" width="105" height="44" rx="8"/><text class="lbl peq" x="57" y="66" text-anchor="middle">Rotina (DSL)</text>
  <rect class="node" x="125" y="40" width="105" height="44" rx="8"/><text class="lbl peq" x="177" y="66" text-anchor="middle">Compilador</text>
  <rect class="node hl" x="245" y="40" width="105" height="44" rx="8"/><text class="lbl peq" x="297" y="66" text-anchor="middle">ISA / bytecode</text>
  <rect class="node" x="365" y="40" width="115" height="44" rx="8"/><text class="lbl peq" x="422" y="60" text-anchor="middle">Processador,</text><text class="lbl peq" x="422" y="76" text-anchor="middle">memória, E/S</text>
  <rect class="node" x="495" y="40" width="100" height="44" rx="8"/><text class="lbl peq" x="545" y="66" text-anchor="middle">Portas lógicas</text>
  <rect class="node" x="610" y="40" width="100" height="44" rx="8"/><text class="lbl peq" x="660" y="66" text-anchor="middle">Transistores</text>
  <line class="edge" x1="110" y1="62" x2="123" y2="62" marker-end="url(#seta)"/><line class="edge" x1="230" y1="62" x2="243" y2="62" marker-end="url(#seta)"/>
  <line class="edge" x1="350" y1="62" x2="363" y2="62" marker-end="url(#seta)"/><line class="edge" x1="480" y1="62" x2="493" y2="62" marker-end="url(#seta)"/>
  <line class="edge" x1="595" y1="62" x2="608" y2="62" marker-end="url(#seta)"/>
  <text class="lbl peq muted" x="360" y="20" text-anchor="middle">mais abstrato ←——————————————→ mais concreto</text>
</svg><figcaption>A pilha de abstrações, do jeito que aparece no projeto TAPI.</figcaption></figure>

<h3>1. A NAND basta</h3>
<p>A NAND só dá 0 quando as duas entradas são 1. Com ela se constrói qualquer outra porta:</p>
<div class="box-formula">NOT A = NAND(A, A)<br>A AND B = NOT(NAND(A, B)) = NAND(NAND(A,B), NAND(A,B))<br>A OR B = NAND(NOT A, NOT B)</div>
<p>Por isso NAND (e também NOR) é chamada de <b>universal</b>. O conjunto {AND, OR, NOT} também é suficiente, mas não é mínimo. Num chip real (o slide mostra o OpenTitan, com núcleo Ibex RISC-V) há bilhões de transistores organizados em processador, memórias (ROM, SRAM, memória não volátil), barramento e E/S (GPIO, UART, I2C, SPI, USB).</p>

<h3>2. Von Neumann × Harvard</h3>
<div class="tabela-rolavel"><table>
<tr><th></th><th>Von Neumann (programa armazenado)</th><th>Harvard</th></tr>
<tr><td>Memória</td><td>Instruções e dados na mesma memória, pelo mesmo caminho</td><td>Memórias e caminhos separados para instruções e dados</td></tr>
<tr><td>Vantagem</td><td>Flexível: programa é dado (dá para carregar, gerar, atualizar)</td><td>Busca instrução e dado ao mesmo tempo</td></tr>
<tr><td>Problema</td><td>Uma busca por vez: o <b>gargalo de Von Neumann</b>; dado pode virar código (injeção)</td><td>Rígido: o programa não vira dado com facilidade</td></tr>
<tr><td>Exemplo</td><td>Memória principal de um PC</td><td>AVR do Arduino Uno: só executa instruções da flash</td></tr>
</table></div>
<p>Na prática, processadores de alto desempenho usam <b>Harvard modificada</b>: caches L1 separadas para instruções e dados (no Xeon medido em aula, 32 KB e 48 KB) e L2, L3 e DRAM unificadas.</p>
<div class="box-pegadinha">"Harvard é imune a injeção de código" é falso. Harvard dificulta, mas já houve injeção de código em sensores AVR (Francillon e Castelluccia, 2008). A defesa específica em Von Neumann é o <b>bit NX</b>, que proíbe executar páginas de dados.</div>

<h3>3. ISA: o contrato</h3>
<div class="box-def">A <b>ISA</b> (arquitetura do conjunto de instruções) é o conjunto de instruções visível para quem programa: a interface entre software e hardware. O compilador só precisa conhecer a ISA, não o circuito. A <b>organização</b> (ou microarquitetura) é como um chip implementa a ISA: Intel e AMD implementam a mesma ISA x86 com organizações bem diferentes. O Hennessy chama o conjunto (ISA + organização + hardware) de arquitetura.</div>
<p>As sete dimensões de uma ISA (Hennessy, 1.3):</p>
<ol class="passos">
<li><b>Classe</b>: registrador-memória (x86, qualquer instrução pode acessar a memória) ou load-store (RISC-V, ARM: só load e store acessam a memória).</li>
<li><b>Endereçamento da memória</b>: por byte; algumas ISAs exigem dados alinhados.</li>
<li><b>Modos de endereçamento</b>: registrador, imediato, deslocamento.</li>
<li><b>Tipos e tamanhos de operandos</b>: 8, 16, 32, 64 bits; ponto flutuante IEEE 754.</li>
<li><b>Operações</b>: transferência, aritméticas e lógicas, controle, ponto flutuante.</li>
<li><b>Fluxo de controle</b>: desvios condicionais, saltos, chamadas e retornos.</li>
<li><b>Codificação</b>: tamanho fixo (RISC-V: 32 bits) ou variável (x86: 1 a 15 bytes).</li>
</ol>
<div class="box-exemplo" data-titulo="Exemplo: o mesmo C em quatro ISAs">
<p>A função <code>proximo(passo, total)</code> (devolve o próximo passo da rotina ou −1) foi compilada com clang 18 -O2:</p>
<div class="tabela-rolavel"><table>
<tr><th>ISA</th><th>Instruções</th><th>Bytes</th><th>Observação</th></tr>
<tr><td>x86-64</td><td>5</td><td>14</td><td>tamanho variável, 1 a 5 bytes cada; usa <code>cmovl</code> (sem desvio)</td></tr>
<tr><td>ARM Thumb (Cortex-M0+, RP2040)</td><td>6</td><td>12</td><td>2 bytes cada</td></tr>
<tr><td>RISC-V RV32IM</td><td>5</td><td>20</td><td>4 bytes cada, fixo</td></tr>
<tr><td>AVR (ATmega328P)</td><td>7</td><td>14</td><td>8 bits: um <code>int</code> ocupa 2 registradores</td></tr>
</table></div>
<p>Moral: a mesma função vira de 5 a 7 instruções e de 12 a 20 bytes. A ISA mexe no IC (número de instruções) e no tamanho do código.</p>
</div>

<h3>4. Do código-fonte ao chip</h3>
<p>Código-fonte → <b>compilador</b> → assembly → <b>montador</b> → código-objeto → <b>linker</b> → executável → <b>loader</b> (ou gravador, como o avrdude que grava a flash do Arduino) → memória. O <b>interpretador</b> traduz e executa uma instrução por vez, sem gerar código-objeto: mais lento e mais flexível. O Python mistura os dois: compila para <b>bytecode</b> e interpreta o bytecode. A cadeia de ferramentas também é alvo de ataque: Ken Thompson (1984) mostrou um compilador que insere uma porta dos fundos invisível no código-fonte.</p>

<h3>5. RISC × CISC</h3>
<div class="tabela-rolavel"><table>
<tr><th>RISC (Machado e Maia)</th><th>CISC (Machado e Maia)</th><th>E hoje?</th></tr>
<tr><td>instruções executadas direto pelo hardware</td><td>instruções interpretadas por microcódigo</td><td>o x86 traduz cada instrução em micro-operações estilo RISC desde o Pentium Pro (1995)</td></tr>
<tr><td>formato fixo</td><td>vários formatos</td><td>continua: x86 de 1 a 15 bytes; RISC-V e ARM 4 bytes (ou 2 nas versões compactas)</td></tr>
<tr><td>só load/store acessam a memória; muitos registradores</td><td>qualquer instrução acessa a memória; poucos registradores</td><td>RISC-V: 32 registradores inteiros; x86-64: 16</td></tr>
<tr><td>uso intenso de pipeline</td><td>pouco pipeline</td><td>mudou: núcleos de alto desempenho dos dois tipos são superescalares e fora de ordem</td></tr>
</table></div>

<div class="box-projeto" data-titulo="No projeto: a ISA da rotina">
<p>O módulo de controle executa uma ISA da rotina. Dois estilos, com instruções de 4 bytes (operação, dispositivo, tempo/nível, endereço de desvio):</p>
<ul>
<li><b>Estilo CISC</b>: uma instrução <code>PASSO meia, 60, 120</code> faz o passo inteiro. Rotina de vestir = 4 PASSO + FIM = 5 × 4 = <b>20 bytes</b> → ⌊1024/20⌋ = <b>51 rotinas</b> em 1 KB de EEPROM. Mas o comportamento do passo mora no firmware: mudar (vibrar, avisar dois cuidadores) exige regravar o firmware.</li>
<li><b>Estilo RISC</b>: <code>SINAL</code>, <code>ESPERA</code>, <code>VAI</code>, <code>AVISA</code>, <code>APAGA</code>... A rotina vira 37 instruções × 4 = <b>148 bytes</b> → ⌊1024/148⌋ = <b>6 rotinas</b>. Mais longa, mas comportamento novo é só mudar o compilador.</li>
</ul>
<p>Com bytecode, o módulo pode <b>verificar</b> a rotina antes de rodar (por exemplo, recusar qualquer espera sem limite antes de um AVISA), garantindo que o cuidador sempre será avisado.</p>
</div>

<div class="box-exemplo" data-titulo="Exercício resolvido: onde mora a rotina? (Arduino Uno)">
<p>Flash 32 KB (só ela executa instruções), SRAM 2 KB, EEPROM 1 KB. Bootloader 0,5 KB e firmware com interpretador 12 KB. Rotina: 150 bytes em bytecode ou 750 bytes em código nativo AVR.</p>
<ol class="passos">
<li>Bytecode na EEPROM: 1024 / 150 = 6,8 → <b>6 rotinas</b> (arredonda para baixo: rotina pela metade não serve).</li>
<li>Nativo na flash livre: 32 768 − 512 − 12 288 = 19 968 bytes; 19 968 / 750 = 26,6 → <b>26 rotinas</b>.</li>
<li>Trade-off: bytecode é <b>dado</b> (chega pela USB/rádio sem mexer no firmware, e o interpretador pode recusar rotina inválida); nativo é <b>programa</b> (cada rotina nova é uma regravação da flash, e uma rotina maliciosa roda com controle total do chip).</li>
</ol>
</div>
<div class="box-dica">Na prova, "ISA × organização" aparece como: mesma ISA, desempenho diferente (organização muda o CPI e o clock); ISA diferente muda o IC e também o CPI.</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s02-desempenho', semana: 2, topico: 'Desempenho', titulo: 'Tempo = IC × CPI × T_clock e a Lei de Amdahl',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> "Qual processador é mais rápido?" só tem uma resposta confiável: o que termina o programa real em menos tempo. O clock sozinho engana, porque o tempo depende de <b>quantas</b> instruções o programa executa, de <b>quantos ciclos</b> cada uma leva em média e de <b>quanto dura</b> um ciclo.</p>

<div class="box-formula">Tempo de CPU = IC × CPI × T_clock = IC × CPI / f<br><br>IC: instruções executadas · CPI: ciclos por instrução (média) · T_clock = 1/f</div>

<div class="tabela-rolavel"><table>
<tr><th>Termo</th><th>Depende de (Hennessy, 1.9)</th><th>Exemplo de quem mexe</th></tr>
<tr><td>T_clock</td><td>tecnologia e organização</td><td>processo de fabricação, profundidade do pipeline</td></tr>
<tr><td>CPI</td><td>organização e ISA</td><td>pipeline, cache, previsor de desvio, adiantamento</td></tr>
<tr><td>IC</td><td>ISA e compilador (e o algoritmo)</td><td>otimizações do compilador, escolha do algoritmo, instruções mais poderosas</td></tr>
</table></div>

<div class="box-exemplo" data-titulo="Exemplo: o de 2 GHz ganha do de 3 GHz">
<p>P1: 3 GHz, CPI 1,5, o programa executa 2,0 × 10<sup>9</sup> instruções. P2 (outra ISA): 2 GHz, CPI 1,0, 1,6 × 10<sup>9</sup> instruções.</p>
<ol class="passos">
<li>T(P1) = 2,0×10<sup>9</sup> × 1,5 / 3×10<sup>9</sup> = <b>1,0 s</b>.</li>
<li>T(P2) = 1,6×10<sup>9</sup> × 1,0 / 2×10<sup>9</sup> = <b>0,8 s</b>.</li>
<li>Speedup de P2 sobre P1 = 1,0 / 0,8 = <b>1,25</b>. O de menor clock é 1,25 vez mais rápido.</li>
</ol>
</div>
<div class="box-pegadinha">Comparar processadores pelo clock é a armadilha clássica. Outra ISA muda o IC e o CPI; outra organização muda o CPI. Para o Hennessy (1.8), a única medida confiável é o tempo de execução de programas reais.</div>

<h3>Lei de Amdahl</h3>
<p>Se só uma parte do programa melhora, o ganho total é limitado pela parte que <b>não</b> melhorou.</p>
<div class="box-formula">Speedup = 1 / ((1 − F) + F / S)<br>Limite (S → ∞): Speedup<sub>máx</sub> = 1 / (1 − F)</div>
<p>F: fração do <b>tempo original</b> que pode melhorar. S: quantas vezes essa fração fica mais rápida.</p>
<div class="box-exemplo" data-titulo="Exemplo do quiz: F = 0,5 e S = 10">
<p>Tempo novo = 0,5 (parte intacta) + 0,5/10 = 0,55 do original. Speedup = 1/0,55 ≈ <b>1,8</b>. Mesmo com S infinito, não passa de 1/0,5 = 2.</p>
</div>
<figure class="diagrama"><svg viewBox="0 0 700 120">
  <text class="lbl peq" x="10" y="35">antes</text>
  <rect class="node" x="70" y="18" width="300" height="26"/><rect class="node hl" x="370" y="18" width="300" height="26"/>
  <text class="lbl peq" x="220" y="36" text-anchor="middle">1 − F = 0,5 (não melhora)</text><text class="lbl peq" x="520" y="36" text-anchor="middle">F = 0,5</text>
  <text class="lbl peq" x="10" y="85">depois</text>
  <rect class="node" x="70" y="68" width="300" height="26"/><rect class="node ok" x="370" y="68" width="30" height="26"/>
  <text class="lbl peq" x="220" y="86" text-anchor="middle">0,5</text><text class="lbl peq" x="410" y="86">0,05 → total 0,55 → speedup ≈ 1,8</text>
</svg><figcaption>A parte que não melhora passa a dominar o tempo.</figcaption></figure>

<div class="box-exemplo" data-titulo="Exercício resolvido (slides): o gargalo é a pessoa">
<p>O módulo roda num Cortex-M0+ a 125 MHz. Interpretada, cada instrução da rotina custa 150 instruções de máquina com CPI 1,2. Compilada para nativo, 15 instruções de máquina, mesmo CPI. A rotina tem 40 instruções; a pessoa leva ~40 s por peça, 4 peças.</p>
<ol class="passos">
<li>Uma instrução da rotina, interpretada: 150 × 1,2 / 125×10<sup>6</sup> = <b>1,44 µs</b>. Rotina inteira: 40 × 1,44 µs = <b>57,6 µs</b>.</li>
<li>Nativo: 15 × 1,2 / 125×10<sup>6</sup> = 0,144 µs por instrução → speedup de CPU = <b>10</b>.</li>
<li>Fração do tempo total que é CPU: F = 57,6 µs / (4 × 40 s = 160 s) ≈ 3,6 × 10<sup>−7</sup>.</li>
<li>Amdahl: 1 / ((1 − F) + F/10) ≈ <b>1,0000003</b>. Na prática, nenhum ganho.</li>
</ol>
<p><b>Leitura:</b> o processador passa quase todo o tempo esperando o botão. Nativo × interpretado se decide por memória, atualização, segurança e energia, não por velocidade.</p>
</div>

<h3>Por que o clock parou de subir</h3>
<ul>
<li><b>Lei de Moore</b>: o número de transistores continua subindo, cada vez mais devagar.</li>
<li><b>Fim do escalonamento de Dennard</b> (~2005): a tensão parou de cair, e a potência dinâmica cresce com V² × f. Subir a frequência passou a esquentar demais.</li>
<li>Resultado: o desempenho de uma thread cresce devagar; o ganho vem de <b>paralelismo</b> (mais núcleos).</li>
<li><b>Parede da memória</b>: em 20 anos, a capacidade de cálculo cresceu ×60.000 e a banda da DRAM só ×100 (Gholami et al., 2024). O processador espera a memória, e as caches existem para esconder essa espera.</li>
</ul>
<div class="box-pegadinha">Em Amdahl, F é fração do <b>tempo</b>, não do código. Uma função de 5 linhas pode ser 90% do tempo. E errar a conta como "F × S" (ex.: 0,5 × 10 = 5) é o distrator mais comum: o quiz mostra que a resposta é menos de 2.</div>
<div class="box-dica">Quem mexe em quê: <b>compilador → IC</b> (e um pouco o CPI); <b>organização → CPI e T_clock</b>; <b>tecnologia → T_clock</b>.</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s02-cache', semana: 2, topico: 'Hierarquia de memória e cache', titulo: 'Hierarquia de memória, cache e AMAT',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> Memória rápida é cara e pequena; memória grande é lenta. A solução é uma <b>hierarquia</b>: guardar perto do processador uma cópia pequena do que provavelmente será usado. Isso funciona por causa da <b>localidade</b>:</p>
<ul>
<li><b>Temporal</b>: o que foi usado agora tende a ser usado de novo logo (o laço do interpretador repete as mesmas instruções).</li>
<li><b>Espacial</b>: os vizinhos do que foi usado também tendem a ser usados (percorrer um vetor, instruções em sequência).</li>
</ul>
<div class="tabela-rolavel"><table>
<tr><th>Nível</th><th>Se a L1 levasse 1 s (medido num Xeon)</th></tr>
<tr><td>L1</td><td>1 s</td></tr><tr><td>L2</td><td>3,5 s</td></tr><tr><td>L3</td><td>32 s</td></tr><tr><td>DRAM</td><td>1 min 40 s</td></tr>
</table></div>
<p>Na prática: ~1,7 ns na L1 e ~170 ns na DRAM, cerca de 100 vezes. Essa diferença de tempo também <b>vaza informação</b>: ataques de canal lateral (Flush+Reload, 2014; Spectre, 2018) medem se um dado estava na cache sem lê-lo.</p>

<h3>Cache em quatro perguntas</h3>
<ol class="passos">
<li><b>Onde o bloco pode ficar?</b> Mapeamento direto (um lugar só), associativo por conjunto de n vias (n lugares dentro de um conjunto) ou totalmente associativo (qualquer lugar).</li>
<li><b>Como achar o bloco?</b> O endereço é dividido em <b>tag | índice | deslocamento</b>. O índice escolhe o conjunto; a tag confirma se o bloco guardado é o certo; o deslocamento escolhe o byte dentro do bloco.</li>
<li><b>Quem sai numa falta?</b> LRU (há mais tempo sem uso), aleatório ou FIFO.</li>
<li><b>E na escrita?</b> <b>Write-through</b>: escreve na cache e na memória. <b>Write-back</b>: escreve só na cache e marca o <b>bit sujo</b> (dirty); a memória só recebe quando o bloco sai.</li>
</ol>
<div class="box-formula">deslocamento = log₂(tamanho do bloco)<br>nº de conjuntos = tamanho da cache / (tamanho do bloco × vias)<br>índice = log₂(nº de conjuntos)<br>tag = bits do endereço − índice − deslocamento</div>
<div class="box-exemplo" data-titulo="Exemplo: dividir um endereço">
<p>Cache de 1 KiB, mapeamento direto, blocos de 16 B, endereços de 16 bits.</p>
<ol class="passos">
<li>Deslocamento: log₂ 16 = 4 bits.</li>
<li>Linhas: 1024 / 16 = 64 → índice de 6 bits.</li>
<li>Tag: 16 − 6 − 4 = 6 bits.</li>
<li>Endereço 0x1234 = 4660: deslocamento = 4660 mod 16 = <b>4</b>; índice = ⌊4660/16⌋ mod 64 = 291 mod 64 = <b>35</b>; tag = ⌊4660/1024⌋ = <b>4</b>.</li>
</ol>
<p>Se a mesma cache fosse associativa de 2 vias: 32 conjuntos → índice de 5 bits e tag de 7 bits. Mais vias, menos conjuntos, tag maior.</p>
</div>
<p><b>Os 3 Cs das faltas:</b> <b>compulsória</b> (primeiro acesso ao bloco, inevitável), <b>capacidade</b> (o conjunto de trabalho não cabe na cache) e <b>conflito</b> (blocos disputam o mesmo conjunto, mesmo havendo espaço em outros; some na totalmente associativa).</p>

<h3>AMAT: o tempo médio de acesso</h3>
<div class="box-formula">AMAT = tempo de acerto + taxa de falta × penalidade de falta<br>Dois níveis: AMAT = t<sub>L1</sub> + m<sub>L1</sub> × (t<sub>L2</sub> + m<sub>L2</sub> × penalidade<sub>L2</sub>)</div>
<p>Taxa de falta = faltas ÷ acessos (5 faltas em 100 leituras = 5%).</p>
<div class="box-pegadinha">Esquecer o tempo de acerto: todo acesso paga o acerto, inclusive os que faltam. E se o enunciado der o <b>tempo total</b> de uma falta (ex.: 51 ciclos com acerto de 1), a penalidade é 51 − 1 = 50.</div>
<div class="box-exemplo" data-titulo="Exercício resolvido (slides): a flash fica longe (RP2040)">
<p>O RP2040 não tem flash interna: o programa roda de uma flash externa através de uma cache XIP de 16 KB. Acerto em 1 ciclo; uma falta custa 50 ciclos a mais.</p>
<ol class="passos">
<li>Taxa de falta de 4%: AMAT = 1 + 0,04 × 50 = <b>3 ciclos</b>.</li>
<li>O laço do interpretador (6 KB) cabe inteiro na cache; aquecida, a taxa cai para 0,2%: AMAT = 1 + 0,002 × 50 = <b>1,1 ciclo</b>, quase 3 vezes melhor. Localidade <b>temporal</b>.</li>
<li>Enquanto a flash é gravada, a cache não busca nada nela. A rotina do botão (interrupção) deve morar na <b>SRAM</b> (<code>__not_in_flash_func</code> no SDK do RP2040; <code>IRAM_ATTR</code> no ESP32): tempo de resposta previsível. O AMAT é a média; num dispositivo de apoio à pessoa, o <b>pior caso</b> importa mais.</li>
</ol>
</div>
<div class="box-exemplo" data-titulo="Exemplo: dois níveis">
<p>L1: acerto 1 ciclo, falta 5%. L2: acerto 10 ciclos, falta local 20%. Memória: 100 ciclos.</p>
<p>AMAT = 1 + 0,05 × (10 + 0,20 × 100) = 1 + 0,05 × 30 = <b>2,5 ciclos</b>. Sem a L2 seria 1 + 0,05 × 100 = 6 ciclos.</p>
</div>

<h3>Coerência: duas caches, um dado</h3>
<p>Com vários núcleos, cada um com sua L1, o mesmo endereço pode ter cópias diferentes. O protocolo <b>MESI</b> (Modified, Exclusive, Shared, Invalid) mantém a coerência:</p>
<ol class="passos">
<li>O núcleo 0 quer escrever x = 9: pede exclusividade, e a cópia de x na L1 do núcleo 1 vira <b>I</b> (Invalid).</li>
<li>O núcleo 0 escreve 9 na sua L1, que fica <b>M</b> (Modified).</li>
<li>O núcleo 1 lê x: dá falta e recebe 9 de quem tem a versão nova.</li>
</ol>
<p>Com write-back, a memória principal guarda o 7 antigo por um tempo, e tudo bem: ninguém lê dela enquanto a versão nova está numa cache. É esse vaivém do bloco entre caches que torna caros os contadores disputados por dois núcleos (semana 4).</p>

<h3>Memória virtual e proteção</h3>
<p>Endereço virtual → <b>tabela de páginas</b> → endereço físico. A <b>TLB</b> é uma cache das traduções recentes. Cada página tem permissões (ler, escrever, executar): um programa não enxerga a memória do outro, e o usuário não enxerga a do kernel. Isso é <b>proteção</b>. Máquinas virtuais sobem um nível: o hipervisor isola sistemas operacionais inteiros. (Detalhes de paginação na semana 5.)</p>

<h3>SRAM, DRAM, flash</h3>
<div class="tabela-rolavel"><table>
<tr><th>Tipo</th><th>Célula</th><th>Características</th><th>Uso</th></tr>
<tr><td>SRAM</td><td>6 transistores por bit</td><td>rápida, cara, sem refresh</td><td>cache, RAM de microcontrolador</td></tr>
<tr><td>DRAM</td><td>1 transistor + 1 capacitor</td><td>densa, barata; a carga vaza → precisa de refresh</td><td>memória principal</td></tr>
<tr><td>Flash</td><td>não volátil</td><td>lê rápido, grava devagar, desgasta</td><td>programa do microcontrolador, SSD</td></tr>
</table></div>
<p><b>Rowhammer</b>: ler a mesma linha de DRAM centenas de milhares de vezes faz bits virarem nas linhas vizinhas (Kim et al., 2014: erros em 110 de 129 módulos). Em 2015, o Project Zero do Google usou isso para ganhar privilégio de kernel. Arquitetura também é segurança.</p>
<div class="box-dica">Para resolver AMAT na prova: (1) identifique acerto e penalidade de cada nível; (2) comece do nível mais baixo para o mais alto; (3) confira se a penalidade dada é "a mais" ou "total".</div>
`
});

// ===================== RESUMOS · SEMANA 2 · PIPELINES E PARALELISMO =====================
window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s02-pipeline', semana: 2, topico: 'Pipeline', titulo: 'Pipeline de 5 estágios, hazards, adiantamento e load-use',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> Uma lavanderia com lavadora, secadora e passadeira: enquanto a 1ª cesta seca, a 2ª já lava. Nenhuma cesta fica pronta mais cedo, mas sai uma cesta pronta a cada etapa. O pipeline faz isso com instruções.</p>
<div class="box-def"><b>Pipeline</b>: a execução é dividida em estágios, como numa linha de montagem. A cada ciclo, uma instrução entra e outra sai, e cada estágio trabalha numa instrução diferente.</div>
<div class="tabela-rolavel"><table>
<tr><th>IF</th><th>ID</th><th>EX</th><th>MEM</th><th>WB</th></tr>
<tr><td>busca a instrução</td><td>decodifica e lê os registradores</td><td>executa na ULA</td><td>acessa a memória de dados</td><td>escreve o resultado no registrador</td></tr>
</table></div>
<table class="pipe">
<tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
<tr><th>i1</th><td class="IF">IF</td><td class="ID">ID</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td><td></td><td></td><td></td><td></td></tr>
<tr><th>i2</th><td></td><td class="IF">IF</td><td class="ID">ID</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td><td></td><td></td><td></td></tr>
<tr><th>i3</th><td></td><td></td><td class="IF">IF</td><td class="ID">ID</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td><td></td><td></td></tr>
<tr><th>i4</th><td></td><td></td><td></td><td class="IF">IF</td><td class="ID">ID</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td><td></td></tr>
<tr><th>i5</th><td></td><td></td><td></td><td></td><td class="IF">IF</td><td class="ID">ID</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td></tr>
</table>
<p>No ciclo 5, cinco instruções estão no pipeline, uma em cada estágio. Cinco instruções levam 5 + 4 = 9 ciclos.</p>
<div class="box-formula">Sem pipeline: N × k ciclos &nbsp;·&nbsp; Com pipeline: k + (N − 1) ciclos<br>Latência de cada instrução: k ciclos · Vazão: 1 instrução por ciclo<br>Ganho → k quando N é grande (1 bilhão de instruções em 5 estágios: ganho → 5)</div>
<div class="box-exemplo" data-titulo="Exemplo: 100 instruções, 5 estágios">
<p>Sem pipeline: 100 × 5 = 500 ciclos. Com pipeline: 5 + 99 = 104 ciclos. Ganho = 500/104 ≈ 4,8 (menor que 5 por causa do enchimento inicial).</p>
</div>
<div class="box-pegadinha">O pipeline <b>não</b> acelera cada instrução: a latência não cai (até sobe um pouco, pelos registradores entre estágios). O que sobe é a <b>vazão</b>. E pipeline mais fundo não é sempre melhor: cada estágio a mais aumenta a penalidade de um erro de previsão e a espera do load. O Pentium 4 chegou a 31 estágios; a Intel recuou para 14 no Core.</div>

<h3>Hazards: o que quebra o ritmo</h3>
<ul>
<li><b>Estrutural</b>: duas instruções querem o mesmo recurso no mesmo ciclo (ex.: uma memória só para buscar instrução e fazer o load). Solução: separar ou duplicar o recurso, como as L1 de instruções e de dados.</li>
<li><b>De dados</b>: a instrução precisa de um resultado que ainda não foi escrito. <code>add t0, t1, t2</code> seguida de <code>and t3, t0, t4</code>: a segunda lê t0 antes de a primeira terminar.</li>
<li><b>De controle</b>: depois de um desvio, a próxima instrução só é conhecida quando ele é resolvido; o que já entrou pode ter de ser descartado.</li>
</ul>
<p>Uma <b>bolha</b> (stall) é um ciclo em que um estágio fica parado, esperando. Cada bolha soma um ciclo.</p>
<div class="box-formula">CPI real = 1 + ciclos de bolha por instrução<br>Ganho do pipeline = profundidade / (1 + bolhas por instrução)</div>

<h3>Adiantamento (forwarding) e a bolha do load</h3>
<p>No pipeline clássico do Hennessy, o banco de registradores é escrito na primeira metade do ciclo e lido na segunda. Sem adiantamento, a instrução dependente precisa fazer o ID no mesmo ciclo do WB da produtora: <b>2 bolhas</b>. Com <b>adiantamento</b>, o resultado sai da ULA direto para a entrada da ULA da instrução seguinte, sem esperar o WB.</p>
<div class="tabela-rolavel"><table>
<tr><th>Caso</th><th>Sem adiantamento</th><th>Com adiantamento</th></tr>
<tr><td>ULA → ULA (add → and)</td><td>2 bolhas</td><td>0</td></tr>
<tr><td>load → uso (lw → and)</td><td>2 bolhas</td><td><b>1 bolha</b></td></tr>
</table></div>
<p><b>Load-use</b>: o dado do load só existe no fim do MEM. Quem o usa logo em seguida precisaria dele no começo do seu EX, que é o mesmo ciclo: não dá. Espera 1 ciclo, mesmo com adiantamento.</p>
<table class="pipe">
<tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th></tr>
<tr><th>lw t0, 0(a0)</th><td class="IF">IF</td><td class="ID">ID</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td><td></td><td></td></tr>
<tr><th>and t3, t0, t4</th><td></td><td class="IF">IF</td><td class="ID">ID</td><td class="stall">bolha</td><td class="EX fwd">EX</td><td class="MEM">MEM</td><td class="WB">WB</td></tr>
</table>
<p>O compilador ajuda: coloca uma instrução independente entre o load e o uso, e a bolha some (Hennessy 3.2).</p>

<div class="box-exemplo" data-titulo="Exercício resolvido (slides): a bolha do load no interpretador">
<pre><code>1 lw   t0, 0(a0)     # lê a próxima instrução da rotina
2 andi t1, t0, 255   # separa o código da operação
3 addi a0, a0, 4     # avança para a seguinte
4 slli t1, t1, 2     # código × 4: posição na tabela de saltos</code></pre>
<ol class="passos">
<li>RAW: 1 → 2 (t0) e 2 → 4 (t1).</li>
<li>A bolha está entre 1 e 2 (load-use). Total: 4 instruções = 5 + 3 = 8 ciclos, + 1 bolha = <b>9 ciclos</b>.</li>
<li>Reordenar: subir a 3 para logo depois da 1 (ordem 1, 3, 2, 4). Agora há uma instrução entre o load e o uso: <b>8 ciclos</b>.</li>
<li>Cuidado: a 3 não pode subir acima da 1, porque a 1 lê a0 e a 3 escreve a0 (WAR).</li>
</ol>
<table class="pipe">
<tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr>
<tr><th>1 lw</th><td class="IF">IF</td><td class="ID">ID</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td><td></td><td></td><td></td><td></td></tr>
<tr><th>2 andi</th><td></td><td class="IF">IF</td><td class="ID">ID</td><td class="stall">bolha</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td><td></td><td></td></tr>
<tr><th>3 addi</th><td></td><td></td><td class="IF">IF</td><td class="stall">bolha</td><td class="ID">ID</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td><td></td></tr>
<tr><th>4 slli</th><td></td><td></td><td></td><td class="stall">bolha</td><td class="IF">IF</td><td class="ID">ID</td><td class="EX">EX</td><td class="MEM">MEM</td><td class="WB">WB</td></tr>
</table>
<p>As três bolhas da coluna 4 são o <b>mesmo</b> ciclo perdido: o pipeline inteiro atrás do andi para junto.</p>
</div>
<div class="box-dica">Receita para contar ciclos: (1) k + (N − 1); (2) some 1 ciclo por load-use com adiantamento (ou 2 por dependência adjacente sem adiantamento; 1 se houver uma instrução entre elas); (3) dependência a 2 ou mais instruções de distância com adiantamento não custa nada.</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s02-dependencias', semana: 2, topico: 'Dependências e previsão de desvio', titulo: 'RAW, WAR, WAW, renomeação e previsão de desvio',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> Nem toda "dependência" obriga a esperar. Se uma instrução precisa do <b>valor</b> calculado por outra, não há como fugir: o valor tem de chegar. Mas se duas instruções só disputam o mesmo <b>nome</b> de registrador, basta dar nomes diferentes.</p>
<div class="tabela-rolavel"><table>
<tr><th>Tipo</th><th>Hazard</th><th>O que acontece (i antes de j)</th><th>Renomeação resolve?</th></tr>
<tr><td>Dados (verdadeira)</td><td>RAW</td><td>j lê o valor que i escreve</td><td>Não: o valor tem de chegar</td></tr>
<tr><td>Antidependência (de nome)</td><td>WAR</td><td>j escreve um registrador que i ainda vai ler</td><td>Sim</td></tr>
<tr><td>De saída (de nome)</td><td>WAW</td><td>i e j escrevem o mesmo registrador</td><td>Sim</td></tr>
<tr><td>De controle</td><td>desvio</td><td>j só executa se o desvio mandar</td><td>Não: previsão e especulação contornam</td></tr>
</table></div>
<div class="box-exemplo" data-titulo="Exemplo: renomeação">
<pre><code>1 mul  t0, t1, t2
2 add  t3, t0, t4   # RAW em t0 (de 1)
3 addi t0, t5, 1    # WAW com a 1 (t0), WAR com a 2 (t0)</code></pre>
<p>Depois da renomeação (P1, P2, P3 são registradores físicos novos, um por escrita):</p>
<pre><code>1 mul  P1, t1, t2
2 add  P2, P1, t4   # só a RAW fica
3 addi P3, t5, 1    # livre: pode executar antes</code></pre>
</div>
<div class="box-exemplo" data-titulo="Exercício resolvido (slides): dois temporizadores">
<pre><code>1 lw   t0, 0(a0)   # dispositivo 1
2 addi t0, t0, 1
3 sw   t0, 0(a0)
4 lw   t0, 4(a0)   # dispositivo 2
5 addi t0, t0, 1
6 sw   t0, 4(a0)</code></pre>
<ol class="passos">
<li>RAW: 1 → 2 → 3 e 4 → 5 → 6, todas em t0. Entre os blocos, só o nome: WAR de 3 para 4 (a 3 lê t0, a 4 escreve) e WAW de 2 para 4. Na memória, 0(a0) e 4(a0) são endereços diferentes: sem dependência.</li>
<li>Trocando t0 por t1 no segundo bloco, somem as WAR e WAW entre blocos; os blocos ficam independentes.</li>
<li>Num superescalar de 2 vias fora de ordem (resultado pronto no ciclo seguinte): ciclo 1: lw t0 | lw t1; ciclo 2: addi t0 | addi t1; ciclo 3: sw t0 | sw t1. <b>3 ciclos, IPC = 6/3 = 2</b>.</li>
</ol>
</div>
<p>O mesmo fenômeno foi medido: somar 4096 doubles com 1 acumulador faz cada soma esperar a anterior (RAW); com 4 acumuladores independentes, o speedup foi 3,89×; com 8, 3,95× (o limite passa a ser quantas somas o núcleo começa por ciclo).</p>

<h3>Previsão de desvio</h3>
<div class="box-formula">CPI = 1 + f<sub>desvio</sub> × taxa de erro × penalidade<br>taxa de erro = 1 − taxa de acerto</div>
<div class="box-exemplo" data-titulo="Exercício resolvido (slides): quanto vale um previsor?">
<p>Pipeline de 5 estágios; 25% das instruções do laço do interpretador são desvios; cada erro custa 2 ciclos.</p>
<ol class="passos">
<li>Sem previsão (para em todo desvio): CPI = 1 + 0,25 × 2 = <b>1,5</b>.</li>
<li>Previsor de 85%: CPI = 1 + 0,25 × 0,15 × 2 = <b>1,075</b>. De 95%: 1 + 0,25 × 0,05 × 2 = <b>1,025</b>.</li>
<li>Nenhum → 85%: 1,5/1,075 ≈ <b>1,40×</b>. 85% → 95%: 1,075/1,025 ≈ <b>1,05×</b>.</li>
<li>Retorno decrescente: o primeiro previsor tira 85% das bolhas; o segundo só mexe nos 15% que sobraram.</li>
</ol>
</div>
<p><b>Contador de 2 bits</b>: estados "fortemente tomado", "fracamente tomado", "fracamente não tomado", "fortemente não tomado". Só troca de aposta depois de <b>dois erros seguidos</b>, então um desvio de laço que erra só na saída não estraga a previsão da próxima execução.</p>
<p>Evolução (Hennessy 3.3): 2 bits por desvio → <b>correlação</b> (olha os últimos desvios, ex.: gshare) → <b>torneio</b> (escolhe entre dois previsores) → <b>TAGE</b> (várias tabelas com históricos de tamanhos diferentes; usado no BOOM v3 e no XiangShan). Mais história, mais acerto, mais área.</p>
<div class="box-pegadinha">Na fórmula do CPI entra a taxa de <b>erro</b>, não a de acerto. Usar 0,85 no lugar de 0,15 é o distrator certo de aparecer. E a "dependência de nome" (WAR/WAW) não é dependência de dados: nenhum valor passa de uma instrução para a outra.</div>
<div class="box-projeto" data-titulo="No projeto: a rotina também tem dependências">
<p>Na rotina de vestir com sapato, "sapato depois de meia e calça" é dependência <b>verdadeira</b>; "camisa antes da calça" pode ser só costume (dependência falsa). Com as setas meia → sapato, calça → sapato e camisa → blusa, há <b>20</b> ordens válidas das 120 possíveis (120 × 1/3 × 1/2). O compilador deve recusar <b>ciclos</b> no grafo ("meia depois de sapato" e "sapato depois de meia"): a rotina nunca terminaria. Acender o próximo dispositivo antes do botão seria <b>especular</b>; se errar, apaga e corrige.</p>
</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s02-paralelismo', semana: 2, topico: 'Paralelismo', titulo: 'Superescalar, fora de ordem, especulação, multithreading e Flynn',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> Depois do pipeline, o caminho para fazer mais por ciclo foi: buscar <b>várias</b> instruções por ciclo, executá-las <b>fora de ordem</b> assim que os operandos estão prontos, <b>apostar</b> no caminho dos desvios e, quando nada disso enche o núcleo, misturar instruções de <b>outras threads</b>.</p>
<ul>
<li><b>Superescalar</b>: busca, decodifica e despacha várias instruções por ciclo (IPC pode passar de 1).</li>
<li><b>Fora de ordem</b> (Tomasulo, 1967): cada instrução espera numa fila até ter os operandos e executa assim que pode.</li>
<li><b>Renomeação</b>: cada escrita ganha um registrador físico novo; WAR e WAW somem.</li>
<li><b>ROB</b> (buffer de reordenação): guarda os resultados e confirma (<b>commit</b>) na ordem do programa. Busca e commit em ordem; execução fora de ordem.</li>
</ul>
<div class="box-def"><b>Execução especulativa</b>: o processador executa o caminho previsto antes de saber se é o certo. Os resultados ficam pendentes no ROB; se a previsão errou, são descartados e nada chega aos registradores nem à memória (o estado da <b>arquitetura</b> não muda).</div>
<div class="box-pegadinha">O descarte desfaz registradores, mas <b>não</b> desfaz o estado da <b>microarquitetura</b> (cache, previsor, TLB). Spectre e Meltdown (2018) exploram exatamente isso: a execução especulativa deixa rastros na cache, medidos por tempo. Meltdown lê memória do kernel a partir de um programa comum; Spectre engana o previsor para um programa vazar os próprios segredos.</div>

<h3>Várias threads no mesmo núcleo</h3>
<div class="tabela-rolavel"><table>
<tr><th>Tipo</th><th>Como troca</th></tr>
<tr><td>Superescalar sem multithreading</td><td>uma thread só; slots vazios quando ela espera</td></tr>
<tr><td>Grossa (coarse-grained)</td><td>troca de thread num evento longo (ex.: falta na cache)</td></tr>
<tr><td>Fina (fine-grained)</td><td>troca a cada ciclo</td></tr>
<tr><td><b>SMT</b></td><td>instruções de threads diferentes no <b>mesmo ciclo</b> (Hyper-Threading da Intel; em geral 2 threads por núcleo)</td></tr>
</table></div>
<p>As threads de um núcleo dividem caches e unidades, e uma pode medir a outra: o PortSmash (2018) recuperou uma chave privada do OpenSSL assim, e o OpenBSD desligou o SMT por padrão.</p>

<h3>Quatro modos de paralelismo e Flynn</h3>
<ul>
<li><b>Instrução (ILP)</b>: pipeline, superescalar, especulação. Invisível para o programador.</li>
<li><b>Dados</b>: vetores e GPUs; uma instrução opera muitos dados (SIMD).</li>
<li><b>Thread</b>: SMT e vários núcleos com memória compartilhada.</li>
<li><b>Requisição</b>: muitas tarefas independentes (servidores, nuvem).</li>
</ul>
<div class="tabela-rolavel"><table>
<tr><th></th><th>1 fluxo de dados</th><th>vários fluxos de dados</th></tr>
<tr><th>1 fluxo de instruções</th><td><b>SISD</b>: uniprocessador (com ILP, até o fora de ordem)</td><td><b>SIMD</b>: vetores, SSE/AVX, GPUs</td></tr>
<tr><th>vários fluxos de instruções</th><td><b>MISD</b>: nenhum processador comercial</td><td><b>MIMD</b>: vários núcleos, cada um com seu programa; clusters</td></tr>
</table></div>
<p>A taxonomia de Flynn (1966) é grosseira: chips reais misturam as classes.</p>

<h3>Do núcleo simples ao agressivo</h3>
<ul>
<li><b>Ibex</b> (OpenTitan): 2 estágios, em ordem.</li>
<li><b>Hazard3</b> (RP2350): 3 estágios, em ordem.</li>
<li><b>CVA6</b>: 6 estágios, em ordem, 64 bits, roda Linux.</li>
<li><b>XiangShan Kunminghu</b>: fora de ordem, decodifica 6 por ciclo, ROB de 160 entradas, previsor TAGE.</li>
</ul>
<p>Mais desempenho por ciclo custa mais área, mais energia e <b>tempo menos previsível</b>, o que pesa em sistemas com prazo (como a pulseira da ponderada).</p>
<div class="box-projeto" data-titulo="No projeto">
<p>O interpretador confere, a cada instrução da rotina, se o botão foi apertado. Manter o <code>if</code> é quase de graça quando o previsor acerta e caro quando erra; um código sem desvio tem sempre o mesmo tempo. Em sistemas com prazo, previsibilidade costuma valer mais que a média.</p>
</div>
<div class="box-dica">Para a prova: SMT = mesmo ciclo; fina = troca a cada ciclo; grossa = troca em evento longo. GPU/AVX = SIMD; multicore = MIMD; MISD não existe comercialmente.</div>
`
});

// ===================== RESUMOS · SEMANA 3 =====================
window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s03-processo', semana: 3, topico: 'Processos', titulo: 'Processo, PCB, troca de contexto e estados',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> O programa é a receita (um arquivo no disco); o processo é alguém cozinhando a receita, com a panela no fogo e o dedo marcando a linha onde parou. Para pausar e retomar sem que o processo perceba, o sistema precisa guardar tudo isso.</p>
<div class="box-def"><b>Processo</b>: um programa em execução e tudo o que o sistema precisa para pausá-lo e retomá-lo depois, sem que ele perceba (Machado e Maia, 5.2). Tem três partes:</div>
<div class="tabela-rolavel"><table>
<tr><th>Parte</th><th>O que guarda</th></tr>
<tr><td><b>Contexto de hardware</b></td><td>os registradores: gerais, PC (onde parou), SP (topo da pilha) e status</td></tr>
<tr><td><b>Contexto de software</b></td><td>identificação (PID, UID, processo-pai), <b>quotas</b> (limites: nº de arquivos abertos, de processos...) e <b>privilégios</b> (o que pode fazer consigo, com os outros e com o sistema)</td></tr>
<tr><td><b>Espaço de endereçamento</b></td><td>código, dados, heap e pilha: a memória só dele, protegida dos outros</td></tr>
</table></div>
<p>Tudo isso é descrito no <b>PCB</b> (bloco de controle do processo). No Linux, o PCB é a <code>struct task_struct</code>, com mais de 800 linhas: estado, ponteiro para o espaço de endereçamento (<code>mm</code>), <code>pid</code>, pai, credenciais (UID e privilégios), arquivos abertos, sinais, nome, e os contadores <code>nvcsw</code> e <code>nivcsw</code> (trocas voluntárias e involuntárias).</p>
<div class="box-exemplo" data-titulo="A troca de contexto">
<ol class="passos">
<li>O processador executa A.</li>
<li>O sistema salva os registradores de A no PCB de A.</li>
<li>Carrega os registradores do PCB de B.</li>
<li>O processador executa B, do ponto onde B parou. Quem decide a hora é o SO; o processo não percebe.</li>
</ol>
</div>
<p>Quotas na prática: no Xeon da aula, até 32.045 processos por usuário e 20.000 arquivos abertos por processo (<code>ulimit</code>). Uma <i>fork bomb</i> esbarra na quota de processos. Mandar <code>kill</code> a processo de outro usuário exige privilégio (root/administrator podem tudo).</p>

<h3>Estados do processo</h3>
<figure class="diagrama"><svg viewBox="0 0 720 230">
  <rect class="node" x="10" y="20" width="110" height="40" rx="18"/><text class="lbl" x="65" y="45" text-anchor="middle">Criação</text>
  <rect class="node hl" x="200" y="20" width="110" height="40" rx="18"/><text class="lbl" x="255" y="45" text-anchor="middle">Pronto</text>
  <rect class="node ok" x="440" y="20" width="120" height="40" rx="18"/><text class="lbl" x="500" y="45" text-anchor="middle">Execução</text>
  <rect class="node" x="600" y="160" width="110" height="40" rx="18"/><text class="lbl" x="655" y="185" text-anchor="middle">Terminado</text>
  <rect class="node warn" x="300" y="160" width="110" height="40" rx="18"/><text class="lbl" x="355" y="185" text-anchor="middle">Espera</text>
  <line class="edge" x1="120" y1="40" x2="198" y2="40" marker-end="url(#seta)"/><text class="lbl peq" x="160" y="32" text-anchor="middle">admitido</text>
  <path class="edge" d="M310 32 L438 32" marker-end="url(#seta)"/><text class="lbl peq" x="374" y="22" text-anchor="middle">escalonador escolhe</text>
  <path class="edge" d="M440 52 L312 52" marker-end="url(#seta)"/><text class="lbl peq" x="376" y="72" text-anchor="middle">fim da fatia / preempção</text>
  <path class="edge" d="M490 60 L400 158" marker-end="url(#seta)"/><text class="lbl peq" x="510" y="120">pede E/S ou evento</text>
  <path class="edge" d="M310 170 L260 62" marker-end="url(#seta)"/><text class="lbl peq" x="190" y="125">evento acontece</text>
  <path class="edge" d="M540 60 L640 158" marker-end="url(#seta)"/><text class="lbl peq" x="610" y="95">termina</text>
</svg><figcaption>Pronto: só falta o processador. Espera: falta um evento (E/S, tempo, recurso).</figcaption></figure>
<div class="box-pegadinha">Não existe transição direta <b>espera → execução</b>: quando o evento acontece, o processo vai para <b>pronto</b> e disputa o processador. E num único núcleo só <b>um</b> processo está em execução em cada instante; a impressão de simultaneidade vem das trocas rápidas.</div>
<p><b>Duas formas de sair do processador</b>: <b>por conta própria</b> (execução → espera: pede E/S ou um tempo) ou <b>tirado pelo sistema</b> (execução → pronto: acabou a fatia ou chegou alguém de prioridade maior, a <b>preempção</b>). O Linux conta as duas (nvcsw e nivcsw).</p>
<div class="tabela-rolavel"><table>
<tr><th>Medido em 5 s (Xeon)</th><th>Saiu por conta própria</th><th>Foi tirado</th><th>CPU usada</th></tr>
<tr><td>I/O-bound (calcula um pouco e espera 2 ms)</td><td>2.310</td><td>0</td><td>0,08 s</td></tr>
<tr><td>CPU-bound (só calcula, dividindo o núcleo)</td><td>1</td><td>1.360</td><td>2,4 s</td></tr>
</table></div>
<p>CPU-bound: quase sempre em execução ou pronto. I/O-bound: quase sempre em espera.</p>

<div class="box-exemplo" data-titulo="Exercício resolvido (slides): a vida do alerta">
<div class="tabela-rolavel"><table>
<tr><th>#</th><th>Evento</th><th>Estado depois</th></tr>
<tr><td>1</td><td>O módulo liga; o sistema cria o alerta, que ainda não pode ser escolhido</td><td>Criação</td></tr>
<tr><td>2</td><td>Entra na fila de prontos</td><td>Pronto</td></tr>
<tr><td>3</td><td>O escalonador o escolhe; acende a luz da meia</td><td>Execução</td></tr>
<tr><td>4</td><td>O processo do botão, de prioridade maior, fica pronto e toma o processador</td><td>Pronto (preempção)</td></tr>
<tr><td>5</td><td>É escolhido de novo</td><td>Execução</td></tr>
<tr><td>6</td><td>Pede para dormir até o botão ou 60 s</td><td>Espera</td></tr>
<tr><td>7</td><td>A pessoa aperta o botão</td><td>Pronto</td></tr>
<tr><td>8</td><td>O escalonador o escolhe</td><td>Execução</td></tr>
<tr><td>9</td><td>Apaga a luz, registra e encerra</td><td>Terminado</td></tr>
</table></div>
<p>Saiu por conta própria no evento 6 (e ao encerrar, no 9); foi tirado pelo sistema no evento 4.</p>
</div>

<h3>Criar, esperar e sinalizar (Unix)</h3>
<pre><code>pid_t pid = fork();          // agora são dois processos
if (pid == 0) {              // no filho:
    execlp("ls", "ls", NULL);  // troca de programa (mantém o PID)
} else {                     // no pai:
    waitpid(pid, NULL, 0);     // espera o filho terminar
}</code></pre>
<ul>
<li><b>fork</b>: o filho nasce como cópia do pai, com outro PID e outro espaço de endereçamento. Retorna 0 no filho e o PID do filho no pai.</li>
<li><b>exec</b>: o processo troca de programa e <b>mantém o PID</b>. Se der certo, não retorna: o código depois do exec só roda se o exec falhar.</li>
<li><b>wait</b>: o pai espera o filho terminar e pode ler o código de saída.</li>
</ul>
<div class="tabela-rolavel"><table>
<tr><th>Ação</th><th>Sinal</th><th>Pode tratar/ignorar?</th></tr>
<tr><td>Ctrl-C</td><td>SIGINT</td><td>sim</td></tr>
<tr><td><code>kill PID</code></td><td>SIGTERM</td><td>sim</td></tr>
<tr><td><code>kill -9 PID</code></td><td>SIGKILL</td><td><b>não</b></td></tr>
</table></div>
<p>O sinal está para o processo como a interrupção está para o sistema operacional (5.11).</p>
<div class="box-dica">Para questões de <code>fork</code>: cada fork dobra o número de processos que o executam. <code>fork(); fork();</code> → 4 processos executam o que vem depois.</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s03-threads', semana: 3, topico: 'Threads', titulo: 'Threads: custos, modo usuário × kernel × híbrido e isolamento',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> Um processo é uma casa (memória, arquivos, permissões). Threads são as pessoas morando nela: cada uma com seu próprio "onde estou" (registradores e pilha), mas todas usando a mesma cozinha. É barato pôr mais uma pessoa na casa; mas se uma bagunça a cozinha, todas sofrem.</p>
<div class="box-def"><b>Processo</b>: unidade de <b>alocação de recursos</b>. <b>Thread</b>: unidade de <b>escalonamento</b> (6.3). Threads do mesmo processo dividem o espaço de endereçamento (código, dados, heap) e o contexto de software; cada thread tem seus registradores (contexto de hardware) e sua pilha.</div>
<p>No Linux, thread e processo usam a mesma estrutura (<code>task_struct</code>); muda só o que cada uma divide com as outras.</p>

<h3>Quanto custa (medido no Xeon)</h3>
<div class="tabela-rolavel"><table>
<tr><th>Operação</th><th>Tempo</th></tr>
<tr><td>Criar processo com outro programa (<code>posix_spawn</code>)</td><td>813 µs</td></tr>
<tr><td>Criar processo (<code>fork</code>)</td><td>61 µs</td></tr>
<tr><td>Criar thread (<code>pthread_create</code>)</td><td>11,8 µs</td></tr>
<tr><td>Trocar entre processos (pipe, mesmo núcleo)</td><td>1,47 µs</td></tr>
<tr><td>Trocar entre threads (pipe, mesmo núcleo)</td><td>1,37 µs</td></tr>
<tr><td>Trocar em modo usuário (sem o kernel)</td><td>13 ns</td></tr>
</table></div>
<ul>
<li><b>Criar</b>: fork ≈ 5× uma thread; carregar outro programa ≈ 70× uma thread.</li>
<li><b>Trocar</b>: processos e threads quase empatam; o que pesa é <b>passar pelo kernel</b> (trocar de espaço de endereçamento somou só 0,1 µs).</li>
<li><b>Sem o kernel</b>: a troca em modo usuário sai ~100× mais rápida.</li>
</ul>

<h3>Modo usuário × modo kernel × híbrido</h3>
<div class="tabela-rolavel"><table>
<tr><th></th><th>Modo usuário (N:1)</th><th>Modo kernel (1:1)</th><th>Híbrido (N:M)</th></tr>
<tr><td>Quem vê as threads</td><td>só uma biblioteca; o kernel vê só o processo</td><td>o kernel vê cada thread (TMK)</td><td>várias de usuário sobre algumas de kernel</td></tr>
<tr><td>Vantagem</td><td>criar e trocar não passam pelo kernel: rápido</td><td>uma thread bloqueada não trava as outras; usa vários núcleos</td><td>flexível: o programador escolhe quantas TMK</td></tr>
<tr><td>Problema</td><td>uma chamada bloqueante trava o processo inteiro; não usa dois núcleos ao mesmo tempo</td><td>cada operação é chamada ao sistema, mais cara</td><td>herda problemas dos dois (6.5.3)</td></tr>
</table></div>
<p>Hoje: Linux e Windows usam 1:1; Go e Java 21 (threads virtuais) voltaram ao híbrido, com até milhões de threads leves.</p>
<div class="box-exemplo" data-titulo="Exercício resolvido (slides): a leitura que bloqueia tudo">
<p>O módulo tem 3 threads: botões, interpretador e aviso. A dos botões faz uma leitura <b>bloqueante</b> de 15 ms, 20 vezes por segundo; as outras quase sempre têm trabalho.</p>
<ol class="passos">
<li>Modo usuário: a leitura bloqueante bloqueia o processo inteiro. 20 × 15 ms = <b>300 ms por segundo</b> com as outras duas paradas, mesmo prontas (30% do tempo).</li>
<li>Modo kernel: <b>0 ms</b>; o kernel escalona as outras enquanto a dos botões espera.</li>
<li>Com 2 núcleos: modo usuário continua com <b>1</b> thread executando por vez (o kernel só vê um fluxo); modo kernel, <b>2</b> ao mesmo tempo.</li>
</ol>
</div>

<h3>O processo como fronteira de segurança</h3>
<ul>
<li>Cada processo tem seu espaço de endereçamento; um não enxerga o do outro. Threads do mesmo processo <b>não</b> têm essa proteção: uma thread com defeito ou invadida alcança a memória de todas.</li>
<li><b>Chrome</b>: o processo do navegador (broker) guarda os privilégios; o conteúdo das páginas roda em processos separados, numa <b>sandbox</b> com o mínimo de permissões.</li>
<li><b>Site Isolation</b> (2018): um processo por site, defesa contra o Spectre (que lê memória dentro do mesmo processo).</li>
<li>O preço: mais memória e mais trocas de contexto, pagos em troca de isolamento.</li>
</ul>
<div class="box-pegadinha">"Thread é sempre melhor que processo" e "mais threads, mais rápido" são falsas. Threads só ajudam se houver o que fazer em paralelo (esperas de E/S, núcleos livres); threads demais gastam tempo criando e trocando. E o Chrome/Firefox usam processos de propósito, pelo isolamento.</div>
<div class="box-projeto" data-titulo="No projeto: o módulo faz várias coisas ao mesmo tempo">
<p>Ler botões (espera o aperto), interpretar a rotina (espera o próximo evento), controlar alertas (espera 60 s/120 s), avisar o cuidador (espera a rede), receber rotinas (USB/Wi-Fi) e registrar demoras (espera a flash): <b>todas I/O-bound</b>. A concorrência no módulo não é para ganhar velocidade, e sim para que uma espera (a rede) não trave as outras (o botão). Dois jeitos: microcontrolador com RTOS (tarefas = threads que dividem toda a memória, troca em µs, um defeito corrompe todos) ou placa com Linux (processos separados por pipe/socket; se a rede travar a rotina continua; custa memória, energia e tempo de boot).</p>
</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s03-corrida', semana: 3, topico: 'Condição de corrida', titulo: 'Condição de corrida, região crítica e o piloto do Seu Antônio',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> Duas pessoas abrem a mesma planilha com saldo 100. A primeira soma 10 e salva: 110. A segunda, que abriu antes, tira 20 da cópia dela e salva: 80. A soma da primeira sumiu, sem erro nenhum na tela. Com threads é igual, só que em nanossegundos.</p>
<div class="box-def"><b>Condição de corrida</b>: duas ou mais threads (ou processos) mexem no mesmo dado, e o resultado depende da ordem em que as instruções se intercalam (7.4). <b>Região crítica</b> (7.5): o trecho de código que mexe nesse dado; enquanto uma thread está nele, nenhuma outra pode mexer no mesmo dado.</div>
<p>Por que acontece: <code>X = X + 1</code> vira três instruções de máquina: <b>LOAD</b> (copia X para um registrador), <b>ADD</b> (soma no registrador; X não muda) e <b>STORE</b> (grava de volta). Uma troca de contexto, ou outro núcleo, pode entrar entre elas.</p>
<div class="box-exemplo" data-titulo="O exemplo do livro: X = 2, A faz X+1 e B faz X−1">
<div class="tabela-rolavel"><table>
<tr><th>Passo</th><th>Processo</th><th>Instrução</th><th>X</th><th>Ra</th><th>Rb</th></tr>
<tr><td>1</td><td>A</td><td>LOAD X, Ra</td><td>2</td><td>2</td><td>*</td></tr>
<tr><td>2</td><td>A</td><td>ADD 1, Ra</td><td>2</td><td>3</td><td>*</td></tr>
<tr><td>3</td><td>B</td><td>LOAD X, Rb</td><td>2</td><td>*</td><td>2</td></tr>
<tr><td>4</td><td>B</td><td>SUB 1, Rb</td><td>2</td><td>*</td><td>1</td></tr>
<tr><td>5</td><td>A</td><td>STORE Ra, X</td><td>3</td><td>3</td><td>*</td></tr>
<tr><td>6</td><td>B</td><td>STORE Rb, X</td><td>1</td><td>*</td><td>1</td></tr>
</table></div>
<p>(* = registrador de quem não está rodando, guardado no PCB.) Resultado: X = 1, e o certo era 2. Testando todas as 20 intercalações possíveis das 6 instruções, o X final pode ser <b>1, 2 ou 3</b>: depende de onde caem as trocas.</p>
</div>
<div class="box-exemplo" data-titulo="Exercício resolvido (slides): as doses do remédio">
<p>Duas threads fazem <code>restantes := restantes − 1</code>, com restantes = 10. Ordem: A LOAD (Ra=10), A SUB (Ra=9), B LOAD (Rb=10), A STORE (restantes=9), B SUB (Rb=9), B STORE (restantes=9).</p>
<ol class="passos">
<li>Valor final <b>9</b>; deveria ser <b>8</b>. O cuidador vê uma dose a mais restando (uma confirmação sumiu).</li>
<li>Região crítica: o trecho LOAD-SUB-STORE de <code>restantes</code>.</li>
<li>Mil testes com 1 s de diferença entre as confirmações <b>não provam</b> nada: com 1 s de folga, as instruções nunca se intercalam. A corrida aparece quando as duas chegam juntas.</li>
</ol>
</div>
<div class="box-pegadinha">"O teste passou, então não tem corrida" é falso. A corrida depende da intercalação e pode aparecer uma vez por mês. No <b>Therac-25</b> (radioterapia), condições de corrida estão entre as causas de seis acidentes com superdosagem (1985–1987). No kernel do xv6, duas CPUs executando <code>l->next = list; list = l;</code> ao mesmo tempo perdem uma inserção.</div>

<h3>O piloto que deu errado (três casos do Seu Antônio)</h3>
<div class="box-projeto" data-titulo="Caso 1 · semana 1 · um laço só">
<p><b>Sintoma</b>: a luz da camisa demorou ~30 s depois do botão da calça. <b>Pistas</b>: o log mostra o aviso "tentando enviar" às 08:04:10 e, às 08:04:50, "enviado", o aperto do botão e o passo 3 no mesmo segundo; o código é um <code>while(1)</code> que chama <code>avisar_cuidador()</code>, que faz <code>while (!enviar(msg)) sleep(1);</code>; o roteador caiu entre 8h04 e 8h05.</p>
<p><b>Causa</b>: um laço só; o aviso fica tentando enviar até a rede voltar e, enquanto isso, ninguém lê o botão (40 s). <b>Correção</b>: tirar o aviso do caminho do botão (thread em modo kernel, outro processo ou laço que não bloqueia) e mandar o horário na mensagem (quando o aperto chega, sai um segundo aviso: "já vestiu a calça").</p>
</div>
<div class="box-projeto" data-titulo="Caso 2 · semana 2 · uma thread por rotina">
<p><b>Sintoma</b>: o relatório mostrou 4 atrasos; a Rita anotou 5. <b>Pistas</b>: na quarta, às 08:02:00, duas linhas <code>atraso total=4</code> (vestir e remédio) no mesmo segundo; o código tem um <code>int atrasos</code> global e cada thread faz <code>atrasos = atrasos + 1</code>; a equipe testou só a rotina de vestir, 50 vezes, numa placa Linux de 4 núcleos.</p>
<p><b>Causa</b>: condição de corrida: as duas threads intercalam LOAD, ADD e STORE no mesmo contador (3 → as duas leem 3 → as duas gravam 4). <b>Correção</b>: tratar o incremento como região crítica (mutex ou instrução atômica, semana 4) e testar as duas rotinas juntas.</p>
</div>
<div class="box-projeto" data-titulo="Caso 3 · semana 3 · rotinas pelo Wi-Fi">
<p><b>Sintoma</b>: às 3h chegou "Seu Antônio precisa de ajuda", e ele dormia; o registro da semana apareceu num site. <b>Pistas</b>: rotina recebida de 192.168.0.57 às 02:59 (a da terapeuta veio de .23), seguida de aviso e envio de <code>registro.txt</code> para fora; o <code>ps</code> mostra todas as threads (vestir, remédio, aviso, registro, receptor) como <b>root</b>, no mesmo processo; o receptor faz <code>accept → ler_rotina → carregar</code> sem conferir quem mandou.</p>
<p><b>Causa</b>: ninguém autentica a rotina; agravante: tudo como root no mesmo processo, então a rotina falsa alcançou o aviso e o registro. <b>Correção</b>: aceitar só rotina <b>assinada</b> pela IDE da terapeuta (o IP não prova quem mandou) e rodar o interpretador num <b>processo separado, sem root</b>, sem acesso ao registro nem à rede (como a sandbox do Chrome).</p>
</div>
<p><b>Moral do piloto</b>: cada versão consertou um problema e abriu outro. Laço único → bloqueio; threads → corrida; rede → falta de autenticação e isolamento.</p>
`
});

// ===================== RESUMOS · SEMANA 4 =====================
window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s04-exclusao', semana: 4, topico: 'Exclusão mútua', titulo: 'Exclusão mútua: requisitos, hardware, Peterson e espera ocupada',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> Um banheiro com uma chave. Quem quer entrar pega a chave (protocolo de entrada), usa (região crítica) e devolve (protocolo de saída). O problema é implementar "pegar a chave" de forma que duas pessoas nunca peguem ao mesmo tempo.</p>
<pre><code>entra_regiao_critica();   // protocolo de entrada
usa_o_recurso();          // região crítica
sai_regiao_critica();     // protocolo de saída</code></pre>
<div class="box-def">Requisitos de uma boa solução (7.5):
<ol>
<li><b>Só um por vez</b>: nunca dois processos na região crítica do mesmo recurso ao mesmo tempo.</li>
<li><b>Quem está fora não atrapalha</b>: um processo fora da região crítica não pode impedir os outros de entrar.</li>
<li><b>Ninguém espera para sempre</b>: sem <b>starvation</b> (um processo que nunca consegue entrar). Uma fila FIFO de pedidos evita isso.</li>
</ol></div>

<h3>Soluções de hardware</h3>
<ul>
<li><b>Desabilitar interrupções</b>: sem interrupção não há troca de contexto, então ninguém entra no meio. Simples, mas só funciona com <b>um núcleo</b> (outro núcleo continua rodando) e é perigoso dar esse poder ao programa do usuário (se ele esquecer de religar, o sistema para). Usado em trechos curtos do kernel e em microcontroladores (o <code>ATOMIC_BLOCK</code> do AVR faz <code>cli</code>).</li>
<li><b>Test-and-set (TSL)</b>: lê a variável e grava o novo valor numa instrução <b>indivisível</b>. Quem não consegue a trava fica testando em laço: <b>espera ocupada</b>.</li>
</ul>
<div class="tabela-rolavel"><table>
<tr><th>Processador</th><th><code>atomic_fetch_add(&amp;saldo, 1)</code> vira</th><th>Como funciona</th></tr>
<tr><td>x86-64</td><td><code>lock incl saldo</code></td><td>uma instrução indivisível</td></tr>
<tr><td>RISC-V (extensão A)</td><td><code>amoadd.w.aqrl</code></td><td>soma atômica na memória</td></tr>
<tr><td>ARM Cortex-M4</td><td><code>ldrex · adds · strex · bne</code></td><td>tenta; se alguém mexeu, repete</td></tr>
<tr><td>AVR (Arduino Uno)</td><td><code>in r24,SREG · cli · inc · out SREG</code></td><td>desliga as interrupções</td></tr>
<tr><td>ARM Cortex-M0+ (RP2040)</td><td><code>bl __atomic_fetch_add_4</code></td><td>não tem instrução: chama uma rotina (o RP2040 tem 32 travas em hardware)</td></tr>
</table></div>

<h3>Soluções de software: Peterson</h3>
<pre><code>// Processo A (o B é simétrico)
CA := true;                        // quero entrar
Vez := 'B';                        // mas cedo a vez ao B
WHILE (CB and Vez = 'B') DO ;      // espera ocupada
Regiao_Critica_A;
CA := false;                       // saí</code></pre>
<p>Se os dois querem entrar, quem escreveu <code>Vez</code> por último espera: a variável desempata. Dekker e Peterson resolvem para 2 processos; o <b>algoritmo do padeiro</b> de Lamport, para N (cada um pega uma senha). Todos esperam <b>girando</b>.</p>
<div class="box-pegadinha">"O Peterson é provado correto, então funciona em qualquer processador" é falso. A prova supõe leituras e escritas na ordem do programa; processadores modernos reordenam acessos à memória. No Xeon, com 2 núcleos, o Peterson do livro perdeu de 0,5% a 0,8% dos depósitos; com uma <b>barreira de memória</b>, 0%.</div>

<h3>Espera ocupada, medida</h3>
<div class="tabela-rolavel"><table>
<tr><th>Quem espera (uma thread espera a outra trabalhar 1 s)</th><th>Núcleos</th><th>Aviso em</th><th>CPU gasta por quem espera</th></tr>
<tr><td>Girando no laço</td><td>1</td><td>2,04 s</td><td>1,00 s</td></tr>
<tr><td>Girando no laço</td><td>2</td><td>1,02 s</td><td>1,01 s</td></tr>
<tr><td>Num semáforo (bloqueada)</td><td>1 ou 2</td><td>1,01 s</td><td>0,000 s</td></tr>
</table></div>
<p>Num núcleo só, quem gira rouba metade do processador de quem trabalha: o aviso demora o dobro. Com dois núcleos, quem gira desperdiça um núcleo inteiro. Bloqueada, a espera não custa nada.</p>

<h3>Quanto custa sincronizar (ns por depósito, medido)</h3>
<div class="tabela-rolavel"><table>
<tr><th>Mecanismo</th><th>1 thread</th><th>2 threads, 1 núcleo</th><th>2 threads, 2 núcleos</th></tr>
<tr><td>Nenhum (errado)</td><td>2,4</td><td>2,4 e perde 21% a 46%</td><td>1,2 e perde 43% a 49%</td></tr>
<tr><td>Instrução atômica</td><td>8,4</td><td>8,6</td><td>18</td></tr>
<tr><td>Test-and-set (livro)</td><td>9,9</td><td>17</td><td>54</td></tr>
<tr><td>Spinlock (POSIX)</td><td>13</td><td>20</td><td>73</td></tr>
<tr><td>Mutex (POSIX)</td><td>22</td><td>20</td><td>71</td></tr>
<tr><td>Semáforo (POSIX)</td><td>23</td><td>24</td><td>178</td></tr>
</table></div>
<p>Sem disputa, proteger custa de 3 a 10 vezes o depósito, e nada passa pelo kernel. Com disputa em 2 núcleos, o dado vai de uma cache à outra a cada depósito (coerência, semana 2), e no mutex e no semáforo quem perde dorme pelo kernel. Com qualquer mecanismo correto, 0% perdido.</p>
<div class="box-dica">Para um contador simples (o <code>atrasos</code> do Caso 2), a instrução atômica é a mais barata. Para uma região crítica com várias linhas, use mutex.</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s04-semaforos', semana: 4, topico: 'Semáforos e monitores', titulo: 'Semáforos, monitores e troca de mensagens',
  fonte: 'slides',
  html: `
<div class="box-def"><b>Semáforo</b> (Dijkstra, 1965; 7.7): um inteiro não negativo que só muda por duas operações indivisíveis, <b>DOWN</b> e <b>UP</b> (P e V). DOWN num semáforo em 0 põe o processo em <b>espera</b> (sem gastar CPU); UP libera um dos que esperam (ou incrementa o valor, se ninguém espera).</div>
<ul>
<li><b>Binário</b>: só 0 ou 1 (o livro também o chama de mutex).</li>
<li><b>Contador</b>: qualquer valor ≥ 0: quantos recursos iguais ainda estão livres.</li>
</ul>
<pre><code>// Linux (simplificado de kernel/locking/semaphore.c)
void down(struct semaphore *sem) {
    if (sem->count > 0) sem->count--;
    else __down(sem);                 // dorme
}
void up(struct semaphore *sem) {
    if (!sem->first_waiter) sem->count++;
    else __up(sem);                   // acorda um
}</code></pre>

<h3>Três usos, pelo valor inicial</h3>
<div class="tabela-rolavel"><table>
<tr><th>Uso</th><th>Valor inicial</th><th>Código</th><th>No módulo</th></tr>
<tr><td>Exclusão mútua</td><td><b>1</b></td><td><code>DOWN(trava); passo = passo + 1; UP(trava);</code></td><td>várias tarefas leem e escrevem o passo atual</td></tr>
<tr><td>Esperar um evento</td><td><b>0</b></td><td>interpretador: <code>DOWN(botao);</code> · interrupção: <code>UP(botao);</code></td><td>o interpretador dorme até o botão</td></tr>
<tr><td>Contar recursos</td><td><b>N</b></td><td><code>DOWN(canais); toca_o_som(); UP(canais);</code></td><td>2 canais de som</td></tr>
</table></div>
<p>Esperar com prazo: o reforço do alerta é um <b>DOWN com prazo</b>; se ninguém apertar em 60 s, o DOWN desiste e o alerta escala.</p>
<div class="box-pegadinha">Mutex e semáforo binário <b>não</b> são a mesma coisa: o mutex tem <b>dono</b> (só quem travou destrava); o semáforo não tem dono (o UP pode vir de outra thread ou de uma interrupção, como no uso "esperar evento"). E "basta pôr DOWN e UP" é armadilha: um DOWN ou UP fora do lugar trava tudo ou deixa a corrida passar.</div>
<div class="box-exemplo" data-titulo="Exercício resolvido (slides): os canais de som">
<p>Semáforo <code>canais</code> = 2. Se alguém faz UP e há quem espere, o primeiro da fila acorda e fica com o canal (o valor não muda). Fila FIFO.</p>
<div class="tabela-rolavel"><table>
<tr><th>Operação</th><th>canais depois</th><th>Quem espera</th></tr>
<tr><td>A DOWN</td><td>1</td><td>ninguém</td></tr>
<tr><td>B DOWN</td><td>0</td><td>ninguém</td></tr>
<tr><td>A UP</td><td>1</td><td>ninguém</td></tr>
<tr><td>C DOWN</td><td>0</td><td>ninguém</td></tr>
<tr><td>D DOWN</td><td>0</td><td>D</td></tr>
<tr><td>E DOWN</td><td>0</td><td>D, E</td></tr>
<tr><td>B UP</td><td>0</td><td>E (D acorda e toca)</td></tr>
<tr><td>C UP</td><td>0</td><td>ninguém (E acorda e toca)</td></tr>
</table></div>
<p>No final, D e E tocam e canais = 0. Os UPs de B e C não mudaram o valor porque havia quem esperasse; o UP de A subiu para 1 porque ninguém esperava.</p>
</div>

<h3>Monitores (7.8)</h3>
<p>Procedimentos e variáveis num módulo só. O <b>compilador</b> garante que só um processo por vez execute um dos procedimentos; os outros esperam na fila de entrada. <b>WAIT</b> e <b>SIGNAL</b> esperam e sinalizam condições. Em Java:</p>
<pre><code>class Conta {
    private int saldo;
    synchronized void deposita(int v) { saldo = saldo + v; }
}   // wait() e notify() fazem o WAIT e o SIGNAL</code></pre>
<p>O monitor existe porque semáforos espalhados pelo código são fáceis de errar.</p>

<h3>Troca de mensagens (7.9)</h3>
<p>SEND e RECEIVE, <b>sem variável compartilhada</b>. Comunicação direta (para um processo) ou indireta (por <b>mailbox</b>); síncrona (rendezvous: quem envia espera o receptor) ou assíncrona (com fila).</p>
<pre><code>avisos := make(chan string)
go func() { avisos &lt;- "meia: 2 min" }()
msg := &lt;-avisos   // espera</code></pre>
<p>"Não comunique compartilhando memória; compartilhe memória comunicando" (Effective Go). No embarcado: filas de mensagens do Zephyr e do FreeRTOS. No módulo, o aviso ao cuidador sai por outra tarefa através de uma <b>fila</b>: quem detecta o atraso só põe a mensagem na fila e segue.</p>
<div class="box-dica">Pergunta típica: "para que serve esse semáforo?" Olhe o valor inicial: 1 = exclusão mútua, 0 = sinalizar evento, N = contar recursos.</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s04-deadlock', semana: 4, topico: 'Deadlock', titulo: 'Deadlock: Coffman, grafo de alocação, filósofos e banqueiro',
  fonte: 'slides',
  html: `
<div class="box-def"><b>Deadlock</b> (7.10): um processo espera por um recurso que nunca será liberado, ou por um evento que nunca vai acontecer. Ocorre só se as <b>quatro condições de Coffman</b> (1971) valem ao mesmo tempo:
<ol>
<li><b>Exclusão mútua</b>: cada recurso está com um único processo.</li>
<li><b>Espera por recurso</b> (posse e espera): quem já tem recursos pode esperar por outros.</li>
<li><b>Não preempção</b>: um recurso não é tirado de um processo só porque outro o quer.</li>
<li><b>Espera circular</b>: um espera o recurso do outro, e vice-versa.</li>
</ol></div>

<h3>Grafo de alocação de recursos</h3>
<p>Processos em círculo, recursos em quadrado (uma bolinha por unidade). Seta do recurso para o processo: <b>está com ele</b>. Seta do processo para o recurso: <b>está pedindo</b>.</p>
<figure class="diagrama"><svg viewBox="0 0 700 190">
  <circle class="node" cx="110" cy="95" r="28"/><text class="lbl" x="110" y="100" text-anchor="middle">P1</text>
  <rect class="node" x="270" y="20" width="60" height="44"/><text class="lbl" x="300" y="47" text-anchor="middle">R2</text>
  <circle cx="290" cy="58" r="4" style="fill:var(--edge)"/><circle cx="310" cy="58" r="4" style="fill:var(--edge)"/>
  <circle class="node" cx="490" cy="95" r="28"/><text class="lbl" x="490" y="100" text-anchor="middle">P2</text>
  <rect class="node" x="270" y="128" width="60" height="44"/><text class="lbl" x="300" y="155" text-anchor="middle">R1</text>
  <circle cx="300" cy="166" r="4" style="fill:var(--edge)"/>
  <circle class="node ok" cx="630" cy="40" r="28"/><text class="lbl" x="630" y="45" text-anchor="middle">P3</text>
  <line class="edge err" x1="135" y1="82" x2="268" y2="45" marker-end="url(#seta-err)"/>
  <line class="edge err" x1="330" y1="45" x2="463" y2="85" marker-end="url(#seta-err)"/>
  <line class="edge err" x1="465" y1="108" x2="332" y2="148" marker-end="url(#seta-err)"/>
  <line class="edge err" x1="268" y1="150" x2="136" y2="108" marker-end="url(#seta-err)"/>
  <line class="edge ok" x1="330" y1="35" x2="600" y2="38" marker-end="url(#seta-ok)"/>
  <text class="lbl peq" x="470" y="30">R2 → P3 (P3 não pede nada)</text>
</svg><figcaption>Exercício dos slides: P1 → R2 → P2 → R1 → P1 é um ciclo, mas R2 tem 2 unidades e a outra está com P3.</figcaption></figure>
<div class="box-exemplo" data-titulo="Exercício resolvido (slides): ciclo é deadlock?">
<p>R1 tem 1 unidade; R2 tem 2. P1 tem R1 e pede R2; P2 tem uma unidade de R2 e pede R1; P3 tem a outra unidade de R2 e não pede nada.</p>
<ol class="passos">
<li>Há ciclo: P1 → R2 → P2 → R1 → P1.</li>
<li>Não há deadlock: P3 termina e devolve sua unidade de R2; P1 a pega, termina e solta R1; P2 segue.</li>
<li>Se P3 também pedisse R1: P2 e P3 esperam R1 (com P1), e P1 espera R2 (com P2 e P3). <b>Deadlock</b>.</li>
</ol>
<p>Regra: com <b>uma unidade por recurso</b>, ciclo ⇔ deadlock. Com <b>várias unidades</b>, ciclo é necessário mas não suficiente.</p>
</div>

<h3>O jantar dos filósofos (Dijkstra)</h3>
<p>Cinco filósofos, cinco garfos; cada um precisa dos dois garfos ao seu lado. A solução ingênua <code>DOWN(Garfos[I]); DOWN(Garfos[(I+1) MOD 5]);</code> trava se todos pegarem o da esquerda ao mesmo tempo: cada um segura um garfo e espera o do vizinho, que nunca será solto. Ninguém come.</p>
<div class="tabela-rolavel"><table>
<tr><th>Solução</th><th>Condição quebrada</th></tr>
<tr><td>(a) Só quatro à mesa: semáforo contador <code>Lugares = 4</code></td><td>o ciclo não fecha (espera circular): pelo menos um consegue os dois garfos</td></tr>
<tr><td>(b) Pegar um garfo só se o outro também estiver livre (os dois de uma vez)</td><td>espera por recurso (posse e espera)</td></tr>
<tr><td>(c) Ímpares pegam primeiro o da esquerda; pares, o da direita (ou: todos pegam primeiro o garfo de menor número)</td><td>espera circular</td></tr>
</table></div>

<h3>Prevenir, evitar, detectar, corrigir</h3>
<ul>
<li><b>Prevenir</b>: garantir que uma das quatro condições nunca aconteça. Cada condição quebrada tem um preço, por isso é pouco usada (7.10.1). A mais prática: <b>ordem global</b> de aquisição dos recursos (quebra a espera circular).</li>
<li><b>Evitar</b>: algoritmo do banqueiro (Dijkstra, 1965): só atender o pedido que mantém o estado <b>seguro</b>. Exige conhecer o máximo de cada processo antes.</li>
<li><b>Detectar</b>: saber quem está com o quê e quem espera o quê, e procurar ciclos. Quanto mais frequente a busca, mais overhead.</li>
<li><b>Corrigir</b>: eliminar processos do ciclo ou desfazer o que um deles fez (rollback).</li>
</ul>
<div class="box-exemplo" data-titulo="Exercício resolvido (slides): o banqueiro">
<p>12 conexões ao banco de dados. Livres: 12 − (5 + 2 + 2) = 3.</p>
<div class="tabela-rolavel"><table>
<tr><th>Processo</th><th>Máximo</th><th>Está com</th><th>Ainda pode pedir (necessidade)</th></tr>
<tr><td>P1</td><td>10</td><td>5</td><td>5</td></tr>
<tr><td>P2</td><td>4</td><td>2</td><td>2</td></tr>
<tr><td>P3</td><td>9</td><td>2</td><td>7</td></tr>
</table></div>
<ol class="passos">
<li><b>Seguro?</b> Com 3 livres, P2 consegue os 2 que faltam e termina → 5 livres. P1 pega 5 e termina → 10 livres. P3 pega 7 e termina. Ordem segura: <b>P2, P1, P3</b>.</li>
<li><b>P3 pede mais 1.</b> Se atendesse: livres 2, P3 com 3 (precisa de 6). P2 termina → 4 livres; mas P1 precisa de 5 e P3 de 6. Nenhuma ordem garante o fim: <b>inseguro</b>, P3 espera.</li>
</ol>
<p>Inseguro ainda não é deadlock: é perder a <b>garantia</b> de que todos terminam.</p>
</div>
<div class="box-exemplo" data-titulo="Deadlock de verdade no PostgreSQL">
<p>T1 trava a conta 1 e, 1 s depois, pede a 2; T2 trava a 2 e pede a 1. O banco <b>detecta</b> o ciclo (após <code>deadlock_timeout</code> = 1 s), aborta a T1 com <code>ERROR: 40P01: deadlock detected</code> e faz rollback (<b>corrige</b>). As contas, que tinham 100 cada, ficam com 120 e 80: só a transferência de 20 da T2 aconteceu.</p>
</div>
<div class="box-pegadinha">Confusões clássicas: (1) "ciclo no grafo = deadlock" só vale com uma unidade por recurso; (2) "estado inseguro = deadlock" é falso; (3) <b>evitar</b> (banqueiro, decide a cada pedido) ≠ <b>prevenir</b> (quebra uma condição por construção); (4) starvation ≠ deadlock: na starvation o sistema anda, mas alguém nunca é atendido.</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s04-ponderada', semana: 4, topico: 'Ponderada: do pipeline ao deadlock', titulo: 'A pulseira sensorial: orçamento de tempo, pipeline, prioridades e deadlock',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Este resumo vem do autoestudo: integra os conceitos das semanas 2 a 4 no cenário da ponderada "Do pipeline ao deadlock". Os números de cada etapa abaixo são <b>exemplos</b> para treinar o raciocínio, não dados do enunciado; use os do seu grupo.</div>
<p><b>O cenário.</b> Uma pulseira para pessoas com deficiência visual lê um sensor de distância a <b>100 Hz</b> (uma amostra a cada <b>10 ms</b>), precisa processar cada amostra em <b>≤ 5 ms</b> (para vibrar a tempo quando aparece um obstáculo) e manda <b>logs por BLE</b> para um app.</p>

<h3>1. O orçamento de tempo</h3>
<div class="box-formula">Período T = 1 / 100 Hz = 10 ms · Prazo D = 5 ms por amostra<br>Utilização da tarefa do sensor U = C / T (C = tempo de CPU por amostra)</div>
<div class="box-exemplo" data-titulo="Exemplo: o log no caminho crítico estoura o prazo">
<p>Etapas por amostra (exemplo): ler o sensor 0,5 ms; filtrar 2,5 ms; decidir a vibração 1,0 ms; formatar e enviar o log por BLE 2,0 ms.</p>
<ol class="passos">
<li>Tudo em sequência: 0,5 + 2,5 + 1,0 + 2,0 = <b>6,0 ms > 5 ms</b>. Estourou o prazo, embora caiba no período (60% do processador).</li>
<li>Tirar o log do caminho crítico: a thread do sensor faz ler + filtrar + decidir = <b>4,0 ms ≤ 5 ms</b> e só põe a amostra numa fila.</li>
<li>Uma thread de BLE, de <b>prioridade menor</b>, esvazia a fila no tempo que sobra. Utilização total: 6,0 / 10 = 60% &lt; 100%, então há folga para os dois.</li>
</ol>
</div>
<div class="box-pegadinha">"Caber no período" (U ≤ 100%) é necessário, mas não basta: o <b>prazo</b> de 5 ms é mais apertado que o período de 10 ms. A pergunta certa é: no pior caso, a amostra termina em até 5 ms depois de chegar?</div>

<h3>2. Pipeline: vazão não é latência</h3>
<p>É tentador dividir as etapas em estágios, em dois núcleos ou duas threads (núcleo 1 lê e filtra; núcleo 2 decide e loga), como o pipeline da semana 2. Isso aumenta a <b>vazão</b> (mais amostras por segundo), mas <b>não reduz a latência</b> de cada amostra: ela ainda passa por todas as etapas, e ainda soma o custo de passar o dado de um estágio para o outro. Se o requisito é "cada amostra em ≤ 5 ms", o pipeline não resolve; tirar trabalho do caminho crítico, sim. A lição é a mesma da armadilha do pipeline: ele não acelera cada instrução.</p>
<p>Também da semana 2: <b>previsibilidade</b> pesa mais que média. Coloque a rotina de interrupção do sensor na SRAM (não na flash com cache), evite alocação dinâmica e laços de tempo variável no caminho crítico.</p>

<h3>3. Threads e prioridades</h3>
<div class="tabela-rolavel"><table>
<tr><th>Thread</th><th>Acorda por</th><th>Prioridade</th><th>Pode bloquear?</th></tr>
<tr><td>Sensor</td><td>timer de 10 ms (ou interrupção do sensor) → semáforo de evento (valor inicial 0)</td><td><b>alta</b> (fixa, com preempção, como o SCHED_FIFO da semana 5)</td><td>nunca por tempo indeterminado</td></tr>
<tr><td>BLE</td><td>itens na fila de logs</td><td>baixa</td><td>sim: o envio espera o próximo evento de conexão do BLE, cujo intervalo é configurável (de 7,5 ms a segundos)</td></tr>
</table></div>
<p>A comunicação entre elas deve ser uma <b>fila de mensagens</b> (ou um buffer circular protegido por uma trava segurada por poucos microssegundos). Nunca a thread do sensor deve esperar pelo rádio.</p>

<h3>4. O risco de deadlock entre o sensor e o BLE</h3>
<pre><code>// Thread do sensor (alerta urgente)     // Thread do BLE (envia logs)
lock(buf);                               lock(ble);
grava_amostra(buf);                      lock(buf);       // quer ler os logs
lock(ble);   // quer avisar o app já     copia_logs(buf);
envia_alerta();                          unlock(buf);
unlock(ble);                             envia(); unlock(ble);
unlock(buf);</code></pre>
<p>Se o sensor pega <code>buf</code> e, no mesmo instante, o BLE pega <code>ble</code>, cada uma espera a trava da outra para sempre. As quatro condições de Coffman estão presentes: travas exclusivas, posse e espera, ninguém toma a trava de ninguém, e espera circular (sensor → ble → BLE → buf → sensor). A pulseira para de vibrar: falha de segurança para a pessoa.</p>
<div class="box-exemplo" data-titulo="Como quebrar">
<ol class="passos">
<li><b>Ordem global das travas</b> (quebra a espera circular): todos pegam sempre <code>buf</code> antes de <code>ble</code>.</li>
<li><b>Não segurar uma trava enquanto espera outra</b> (quebra a posse e espera): o sensor copia a amostra, solta <code>buf</code> e só então trata o alerta; melhor ainda, o sensor nunca toca em <code>ble</code>: põe um alerta urgente na fila, e só a thread do BLE fala com o rádio.</li>
<li><b>Prazo na espera</b> (<code>trylock</code>/DOWN com timeout): se a thread do sensor não conseguir a trava a tempo, descarta o log daquela amostra e segue; vibrar é mais importante que registrar.</li>
</ol>
</div>
<h3>5. Inversão de prioridade</h3>
<p>Mesmo sem deadlock, há outra armadilha: o BLE (baixa) segura <code>buf</code>; o sensor (alta) fica esperando <code>buf</code>; uma terceira tarefa de prioridade média preempta o BLE, que não termina a região crítica, e o sensor, o mais importante, fica parado por causa da média. Isso é <b>inversão de prioridade</b> (o caso famoso é o da sonda Mars Pathfinder, em 1997). A defesa é o mutex com <b>herança de prioridade</b> (quem segura a trava herda temporariamente a prioridade de quem espera), oferecido pelos mutexes de RTOS como FreeRTOS e Zephyr, e manter as regiões críticas curtíssimas.</p>
<div class="box-dica">Estrutura de uma boa resposta para a ponderada: (1) orçamento com números (C, T, D, U); (2) o que fica no caminho crítico e o que sai; (3) threads, prioridades e mecanismo de comunicação, com valor inicial de cada semáforo; (4) o grafo do pior momento e qual condição de Coffman você garante que falta; (5) o que acontece quando um prazo vence.</div>
`
});

// ===================== RESUMOS · SEMANA 5 =====================
window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s05-escalonamento', semana: 5, topico: 'Escalonamento', titulo: 'Escalonamento: critérios, FIFO, SJF, circular, prioridades e tempo real',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> O escalonador é o porteiro do processador: decide quem executa agora. Não existe política melhor em tudo: cada uma escolhe qual critério sacrificar.</p>
<div class="tabela-rolavel"><table>
<tr><th>Critério (8.3)</th><th>Definição</th><th>Queremos</th></tr>
<tr><td>Utilização</td><td>o quanto o processador fica ocupado</td><td>alta</td></tr>
<tr><td>Throughput</td><td>processos terminados por unidade de tempo</td><td>alto</td></tr>
<tr><td>Tempo de espera</td><td>total na fila de pronto</td><td>baixo</td></tr>
<tr><td>Turnaround</td><td>da criação ao término</td><td>baixo</td></tr>
<tr><td>Tempo de resposta</td><td>do pedido ao início da resposta</td><td>baixo (interativos)</td></tr>
</table></div>
<div class="box-formula">turnaround = término − chegada &nbsp;·&nbsp; espera = turnaround − tempo de CPU (sem E/S)</div>
<p><b>Não preemptivo</b> (cooperativo, 8.7): quem executa só sai quando termina ou cede (pede E/S). <b>Preemptivo</b> (8.4): o sistema pode tirar o processador de quem executa, por tempo (fim da fatia) ou por prioridade.</p>

<h3>FIFO, SJF e circular: o exemplo do livro</h3>
<p>A = 10, B = 4, C = 3 unidades de tempo, todos chegam em 0 nessa ordem.</p>
<div class="tabela-rolavel"><table>
<tr><th>Política</th><th>Linha do tempo</th><th>Esperas (A, B, C)</th><th>Média</th></tr>
<tr><td>FIFO (8.5)</td><td class="mono">AAAAAAAAAA BBBB CCC</td><td>0, 10, 14</td><td>8</td></tr>
<tr><td>SJF (8.6)</td><td class="mono">CCC BBBB AAAAAAAAAA</td><td>7, 3, 0</td><td>3,3</td></tr>
<tr><td>Circular, fatia 2 (8.8)</td><td class="mono">AA BB CC AA BB C AAAAAA</td><td>7, 6, 8</td><td>7</td></tr>
</table></div>
<ul>
<li><b>FIFO</b>: ordem de chegada, sem preempção. A espera depende de quem está na frente (um processo longo na frente prejudica todos).</li>
<li><b>SJF</b>: escolhe quem precisa de menos CPU. Dá a <b>menor espera média</b>, mas exige saber (ou estimar) o tempo, e os longos podem sofrer starvation.</li>
<li><b>Circular (round-robin)</b>: FIFO com fatia de tempo (quantum); quando a fatia acaba, o processo volta para o <b>fim</b> da fila.</li>
</ul>

<div class="box-exemplo" data-titulo="Exercício resolvido: Backup 6, Alerta 2, Relatório 3 (circular)">
<p>Todos chegam em 0, nessa ordem. Conta-se uma troca a cada vez que o processador passa de um processo para outro. (O exercício dos slides não traz gabarito; os números abaixo foram conferidos por simulação.)</p>
<div class="tabela-rolavel"><table>
<tr><th>Fatia</th><th>Linha do tempo</th><th>Término B / A / R</th><th>Esperas B / A / R</th><th>Espera média</th><th>Turnaround médio</th><th>Trocas</th></tr>
<tr><td>1</td><td class="mono">B A R B A R B R B B B</td><td>11 / 5 / 8</td><td>5 / 3 / 5</td><td>13/3 ≈ 4,33</td><td>24/3 = 8</td><td>8</td></tr>
<tr><td>4</td><td class="mono">BBBB AA RRR BB</td><td>11 / 6 / 9</td><td>5 / 4 / 6</td><td>15/3 = 5</td><td>26/3 ≈ 8,67</td><td>3</td></tr>
<tr><td>6</td><td class="mono">BBBBBB AA RRR</td><td>6 / 8 / 11</td><td>0 / 6 / 8</td><td>14/3 ≈ 4,67</td><td>25/3 ≈ 8,33</td><td>2</td></tr>
</table></div>
<ol class="passos">
<li>O Alerta termina em t = 5 (fatia 1), t = 6 (fatia 4) e t = 8 (fatia 6).</li>
<li>Com fatia 6, nenhum processo é interrompido (o maior precisa de 6): o circular vira <b>FIFO</b>.</li>
<li>Com fatia 1 há 8 trocas: na prática cada troca custa tempo, e a vantagem some se a troca for cara.</li>
<li>A espera média não é monótona na fatia (4,33 → 5 → 4,67): "fatia maior, menos espera" não é regra. Para comparar, SJF daria A, R, B: esperas 0, 2, 5, média 7/3 ≈ 2,33.</li>
</ol>
</div>
<div class="box-pegadinha">"Fatia menor, sistema mais rápido" é armadilha: cada fatia acaba numa troca de contexto, que custa; fatia pequena demais é só troca. E fatia grande demais vira FIFO.</div>

<h3>Prioridades, filas e tempo real</h3>
<ul>
<li><b>Prioridade</b> (8.9): sempre executa o de maior prioridade; quem fica pronto com prioridade maior toma o processador (preempção por prioridade). Risco: <b>starvation</b> dos de baixa prioridade. Solução: prioridade dinâmica com <b>aging</b> (aumenta aos poucos a de quem espera muito).</li>
<li><b>Múltiplas filas</b> (8.11, 8.12): várias filas de pronto, cada uma com uma prioridade. Com <b>realimentação</b>, o processo muda de fila conforme o comportamento: quem gasta a fatia inteira (CPU-bound) desce; os I/O-bound ficam em cima e respondem rápido.</li>
<li><b>Tempo real</b> (8.14): o que importa é cumprir o prazo. O livro recomenda prioridade <b>estática</b> e nenhuma fatia de tempo. Exemplos: controle industrial, tráfego aéreo.</li>
</ul>
<h3>O Linux, medido</h3>
<div class="tabela-rolavel"><table>
<tr><th>nice dos dois processos</th><th>CPU de cada</th></tr>
<tr><td>0 e 1</td><td>55% e 45%</td></tr><tr><td>0 e 5</td><td>75% e 25%</td></tr><tr><td>0 e 10</td><td>90% e 10%</td></tr><tr><td>0 e 19</td><td>98% e 2%</td></tr>
</table></div>
<p>Na classe normal, a prioridade vira <b>peso</b>: menor nice, maior fatia. Na classe de tempo real (<b>SCHED_FIFO</b>: prioridade fixa com preempção), o atraso <b>típico</b> de quem acorda a cada 1 ms é igual (0,02 ms), mas o <b>pior caso</b> (1% das vezes) cai de 3,4 ms para 0,2 ms. É o pior caso que decide se um prazo é cumprido.</p>
<div class="box-projeto" data-titulo="No projeto">
<p>No módulo, a tarefa do botão deve ter prioridade maior que o registro e o aviso ao cuidador. Pergunta para o parceiro: quanto tempo a pessoa pode esperar entre apertar o botão e ver a luz do próximo passo sem se confundir? Esse é o prazo do módulo.</p>
</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s05-paginacao', semana: 5, topico: 'Memória virtual e paginação', titulo: 'Paginação, page fault, substituição de páginas, working set e thrashing',
  fonte: 'slides',
  html: `
<div class="box-def"><b>Paginação</b> (10.4): o espaço virtual e o real são divididos em blocos do mesmo tamanho, <b>páginas</b> (virtuais) e <b>frames</b> (molduras, na memória real). A <b>tabela de páginas</b> de cada processo diz em que frame está cada página.</div>
<div class="box-formula">endereço virtual = (nº da página, deslocamento) · deslocamento = log₂(tamanho da página) bits<br>endereço físico = frame × tamanho da página + deslocamento</div>
<div class="box-exemplo" data-titulo="Exemplo: traduzir um endereço">
<p>Páginas de 4 KiB (deslocamento de 12 bits). Endereço virtual 0x3A7F. A tabela diz: página 3 → frame 7, bit de validade 1.</p>
<ol class="passos">
<li>Página = 0x3A7F >> 12 = <b>3</b>; deslocamento = 0x3A7F & 0xFFF = <b>0xA7F</b>.</li>
<li>Frame 7 → endereço físico = 0x7000 + 0xA7F = <b>0x7A7F</b>. O deslocamento não muda; só a parte da página é trocada.</li>
<li>Se o bit de validade fosse 0: <b>page fault</b>; o SO traz a página para um frame, atualiza a tabela e reexecuta a instrução.</li>
</ol>
</div>
<ul>
<li><b>Bit de validade</b>: 1 = a página está na memória; 0 = não está, e o acesso gera page fault.</li>
<li><b>Tabelas multinível</b> (10.4.7): a tabela vira uma árvore; só os pedaços em uso precisam existir (o RISC-V do xv6 usa 3 níveis).</li>
<li><b>TLB</b> (10.4.8): cache das traduções recentes, para não ler a tabela na memória a cada acesso.</li>
</ul>
<h3>Page fault, medido (Xeon)</h3>
<div class="tabela-rolavel"><table>
<tr><th>Evento</th><th>Custo</th></tr>
<tr><td>Acesso à RAM</td><td>0,16 µs</td></tr>
<tr><td>Page fault sem disco (só arranjar um frame)</td><td>1,9 µs</td></tr>
<tr><td>Page fault com disco</td><td>37 µs</td></tr>
</table></div>
<p>Tocar 1 GiB de memória nova: com páginas de 4 KiB, 262.147 faltas e 0,49 s; com <b>páginas grandes</b> de 2 MiB, 515 faltas e 0,15 s (e a TLB cobre mais memória). Ler um arquivo de 256 MiB: por <b>demanda pura</b> (10.4.1), 65.536 faltas com disco e 2,46 s; com leitura <b>antecipada</b> (padrão do Linux), 1 falta e 0,13 s.</p>

<h3>Substituição: quem sai da memória? (10.4.5)</h3>
<ul>
<li><b>Ótimo</b>: a que vai demorar mais para ser usada de novo. Impossível na prática (exige conhecer o futuro); serve de referência.</li>
<li><b>FIFO</b>: a que está há mais tempo na memória (mesmo que seja muito usada).</li>
<li><b>LRU</b>: a que está há mais tempo <b>sem ser usada</b>.</li>
<li><b>LFU</b>: a menos usada, por contador de referências.</li>
<li><b>NRU</b>: uma sem uso recente, pelos bits de referência e de modificação.</li>
<li><b>Relógio</b> (FIFO circular com segunda chance): o ponteiro gira; página com bit de referência 1 ganha segunda chance (bit vira 0 e o ponteiro passa); a primeira com bit 0 sai.</li>
</ul>
<p>No Linux: listas de páginas ativas e inativas, que aproximam o LRU, e, desde a versão 6.1 (2022), o multi-gen LRU.</p>
<div class="box-exemplo" data-titulo="Exercício resolvido: 3 molduras, referências 2 3 2 1 5 2 4 5 3 2 5 2">
<p>(Sem gabarito nos slides; conferido por simulação.) X = page fault.</p>
<div class="tabela-rolavel"><table>
<tr><th>Ref.</th><th>2</th><th>3</th><th>2</th><th>1</th><th>5</th><th>2</th><th>4</th><th>5</th><th>3</th><th>2</th><th>5</th><th>2</th></tr>
<tr><th>FIFO</th><td>2</td><td>2 3</td><td>2 3</td><td>2 3 1</td><td>3 1 5</td><td>1 5 2</td><td>5 2 4</td><td>5 2 4</td><td>2 4 3</td><td>2 4 3</td><td>4 3 5</td><td>3 5 2</td></tr>
<tr><th>falta</th><td>X</td><td>X</td><td></td><td>X</td><td>X</td><td>X</td><td>X</td><td></td><td>X</td><td></td><td>X</td><td>X</td></tr>
<tr><th>LRU</th><td>2</td><td>2 3</td><td>3 2</td><td>3 2 1</td><td>2 1 5</td><td>1 5 2</td><td>5 2 4</td><td>2 4 5</td><td>4 5 3</td><td>5 3 2</td><td>3 2 5</td><td>3 5 2</td></tr>
<tr><th>falta</th><td>X</td><td>X</td><td></td><td>X</td><td>X</td><td></td><td>X</td><td></td><td>X</td><td>X</td><td></td><td></td></tr>
</table></div>
<p>(Na linha FIFO, as páginas estão na ordem de chegada, a mais antiga à esquerda; na LRU, da menos recente à mais recente.)</p>
<ol class="passos">
<li><b>FIFO: 9 faltas. LRU: 7 faltas.</b> (O ótimo daria 6.)</li>
<li>O FIFO errou e o LRU acertou nas referências 6 (página 2), 11 (página 5) e 12 (página 2).</li>
<li>Na referência 6, o FIFO tinha tirado a página 2 na referência 5 (quando entrou a 5): ela era a mais antiga, embora tivesse acabado de ser usada na referência 3. É o defeito do FIFO: idade não é uso.</li>
<li>Curiosidade: na referência 10 (página 2) o LRU falta e o FIFO acerta. Nenhum algoritmo real ganha sempre.</li>
</ol>
</div>

<h3>Working set e thrashing</h3>
<div class="box-def"><b>Working set</b> (Denning, 1968; 10.4.4): as páginas que o processo usou num intervalo recente. Pela localidade, são as que ele vai usar em seguida. <b>Thrashing</b> (10.8): páginas demais indo e voltando do disco; o processo passa mais tempo esperando páginas do que executando. Acontece quando o working set não cabe na memória.</div>
<div class="tabela-rolavel"><table>
<tr><th>Memória disponível (trabalho de 128 MiB)</th><th>Tempo por volta</th><th>Leituras do disco</th></tr>
<tr><td>512 MiB (sobra)</td><td>&lt; 1 ms</td><td>0</td></tr>
<tr><td>128 MiB (do tamanho do trabalho)</td><td>22 ms</td><td>539</td></tr>
<tr><td>96 MiB (falta um quarto)</td><td>0,61 s</td><td>14.575</td></tr>
<tr><td>64 MiB (falta metade)</td><td>1,08 s</td><td>26.781</td></tr>
</table></div>
<div class="box-pegadinha">"Mais programas abertos aproveitam melhor a memória" é falso: quando os working sets somados passam da RAM, um rouba as páginas do outro, e o sistema só pagina (mais de mil vezes mais lento no medido). E "o SSD é quase uma RAM" também: 37 µs para 4 KiB contra ~170 ns da DRAM.</div>
<div class="box-projeto" data-titulo="No projeto: sem memória virtual">
<p>Microcontroladores pequenos (Arduino Uno, RP2040) em geral não têm MMU: não há page fault, e a rotina ou cabe na RAM ou não roda. Alguns têm MPU, que protege regiões mas não pagina. Arduino Uno: 2 KiB de RAM (um som de alerta não cabe). Pico: 264 KiB de RAM e DMA.</p>
</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s05-es', semana: 5, topico: 'Entrada e saída', titulo: 'E/S em camadas: driver, E/S programada, interrupção e DMA',
  fonte: 'slides',
  html: `
<p><b>A intuição.</b> O programa quer "ler um bloco"; quem sabe falar com o disco, o sensor ou o botão é o driver. As camadas de cima são genéricas; as de baixo, específicas do dispositivo (12.1).</p>
<figure class="diagrama"><svg viewBox="0 0 700 250">
  <rect class="node" x="150" y="5" width="400" height="38" rx="6"/><text class="lbl" x="350" y="29" text-anchor="middle">Processo: read() e write()</text>
  <rect class="node hl" x="150" y="53" width="400" height="38" rx="6"/><text class="lbl" x="350" y="77" text-anchor="middle">Subsistema de E/S: erros, proteção, buffer</text>
  <rect class="node hl" x="150" y="101" width="400" height="38" rx="6"/><text class="lbl" x="350" y="125" text-anchor="middle">Device driver (faz parte do núcleo)</text>
  <rect class="node warn" x="150" y="149" width="400" height="38" rx="6"/><text class="lbl" x="350" y="173" text-anchor="middle">Controlador (hardware: registradores e buffer)</text>
  <rect class="node" x="150" y="197" width="400" height="38" rx="6"/><text class="lbl" x="350" y="221" text-anchor="middle">Dispositivo: disco, sensor, botão</text>
  <text class="lbl peq muted" x="560" y="50">independente do</text><text class="lbl peq muted" x="560" y="64">dispositivo</text>
  <text class="lbl peq muted" x="560" y="175">específico</text>
</svg><figcaption>E/S em camadas (12.1).</figcaption></figure>
<h3>Três jeitos de o dado chegar</h3>
<div class="tabela-rolavel"><table>
<tr><th>Técnica</th><th>Como funciona</th><th>Custo para a CPU</th></tr>
<tr><td><b>E/S programada</b> (PIO, polling)</td><td>a CPU testa o estado do controlador em laço e copia cada palavra</td><td>a CPU fica ocupada durante toda a transferência</td></tr>
<tr><td><b>Por interrupção</b></td><td>o controlador avisa quando há dado; a CPU trata e copia</td><td>uma interrupção por evento/palavra; livre entre eles</td></tr>
<tr><td><b>DMA</b></td><td>a CPU programa o controlador de DMA (origem, destino, tamanho), que copia o bloco inteiro para a memória e interrompe <b>uma vez</b> no fim</td><td>só o começo e o fim de cada bloco</td></tr>
</table></div>
<ol class="passos">
<li>O processo pede a leitura e vai para <b>espera</b>; o driver programa o controlador de DMA.</li>
<li>O processador fica livre para outros processos.</li>
<li>O controlador de DMA copia o bloco para a memória principal.</li>
<li>No fim, uma interrupção avisa o processador, e o processo volta para pronto.</li>
</ol>
<div class="tabela-rolavel"><table>
<tr><th>Ler 256 MiB do disco (O_DIRECT)</th><th>Interrupções</th><th>Tempo</th></tr>
<tr><td>Pedidos de 1 MiB</td><td>256</td><td>0,11 s</td></tr>
<tr><td>Pedidos de 128 KiB</td><td>2.048</td><td>0,17 s</td></tr>
<tr><td>Pedidos de 4 KiB</td><td>65.536</td><td>2,49 s</td></tr>
</table></div>
<p>Uma interrupção por pedido: pedidos maiores, menos interrupções.</p>
<div class="box-exemplo" data-titulo="Exercício resolvido: copiar um som de 64 KiB da flash para a RAM">
<p>(Sem gabarito nos slides; contas conferidas.) 64 KiB = 65.536 bytes.</p>
<ol class="passos">
<li><b>E/S programada</b>, 4 bytes por cópia, 0,2 µs cada: 65.536 / 4 = 16.384 cópias × 0,2 µs = <b>3.276,8 µs ≈ 3,28 ms</b> de processador.</li>
<li><b>DMA</b> em blocos de 4 KiB, 10 µs por interrupção: 65.536 / 4.096 = 16 blocos × 10 µs = <b>160 µs</b>. Cerca de 20 vezes menos.</li>
<li>DMA em blocos de 512 B: 65.536 / 512 = 128 blocos × 10 µs = <b>1.280 µs = 1,28 ms</b>. Ainda melhor que PIO, mas 8 vezes pior que blocos de 4 KiB: blocos menores, mais interrupções.</li>
</ol>
</div>
<div class="box-pegadinha">DMA não deixa a cópia "instantânea": o tempo da transferência continua existindo; o que cai é o <b>tempo de processador</b> gasto nela. E o processador ainda paga a programação do DMA e a interrupção de cada bloco.</div>
<div class="box-projeto" data-titulo="No projeto">
<p>Cada dispositivo do módulo chega ao software por um caminho: <b>botão</b> por interrupção (evento raro, precisa de resposta rápida); <b>som</b> por DMA (bloco grande, contínuo); um sensor lido de vez em quando pode ser por laço de leitura. Leve para a sprint: como cada dispositivo chega e por quê.</p>
</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s05-memoria-real', semana: 5, topico: 'Gerência de memória sem paginação', titulo: 'Partições, fragmentação, swapping, segmentação e a anomalia de Belady',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Este resumo vem do autoestudo (Machado e Maia, cap. 9 e parte do 10): não está nos slides. É a base histórica que explica por que a paginação existe, e ainda é o modelo de memória dos microcontroladores sem MMU.</div>
<p><b>A intuição.</b> Antes da paginação, cada programa precisava de um pedaço <b>contíguo</b> da memória real. O problema é o mesmo de estacionar carros de tamanhos diferentes numa rua sem faixas: sobram vãos que ninguém consegue usar.</p>

<h3>1. Alocação contígua simples</h3>
<p>Memória dividida entre o SO e <b>um</b> programa do usuário. Um registrador de proteção impede o programa de escrever na área do SO. Desperdício: se o programa é pequeno, o resto fica ocioso; se é maior que a memória, usa-se <b>overlay</b> (o programador divide o programa em módulos que se revezam na mesma área).</p>

<h3>2. Partições fixas</h3>
<p>A memória é dividida em partições de tamanho fixo, definidas na inicialização. Na versão <b>absoluta</b>, o programa só roda na partição para a qual foi compilado; na <b>relocável</b>, em qualquer partição livre em que caiba.</p>
<div class="box-def"><b>Fragmentação interna</b>: espaço desperdiçado <b>dentro</b> da área alocada. Um programa de 3 KB numa partição de 8 KB desperdiça 5 KB que ninguém mais pode usar.</div>

<h3>3. Partições dinâmicas (variáveis)</h3>
<p>Cada programa recebe exatamente o que precisa. Some a fragmentação interna, mas, com as entradas e saídas, a memória livre vira vários buracos pequenos.</p>
<div class="box-def"><b>Fragmentação externa</b>: há memória livre suficiente <b>no total</b>, mas nenhum bloco <b>contíguo</b> grande o bastante. Soluções: reunir buracos adjacentes quando um programa sai, ou <b>compactar</b> (relocar os programas para juntar o espaço livre, o que exige relocação dinâmica e custa tempo).</div>
<p>Estratégias para escolher o buraco:</p>
<ul>
<li><b>First-fit</b>: o primeiro buraco em que cabe. Rápido.</li>
<li><b>Best-fit</b>: o menor buraco em que cabe. Deixa sobras minúsculas, quase inúteis.</li>
<li><b>Worst-fit</b>: o maior buraco. Deixa sobras grandes, reaproveitáveis.</li>
</ul>
<div class="box-exemplo" data-titulo="Exemplo: buracos 100, 500, 200, 300, 600 (KB); pedidos 212, 417, 112, 426 (nessa ordem)">
<div class="tabela-rolavel"><table>
<tr><th>Estratégia</th><th>212</th><th>417</th><th>112</th><th>426</th></tr>
<tr><td>First-fit</td><td>500 (sobra 288)</td><td>600 (sobra 183)</td><td>288 (sobra 176)</td><td><b>espera</b></td></tr>
<tr><td>Best-fit</td><td>300 (sobra 88)</td><td>500 (sobra 83)</td><td>200 (sobra 88)</td><td>600 (sobra 174)</td></tr>
<tr><td>Worst-fit</td><td>600 (sobra 388)</td><td>500 (sobra 83)</td><td>388 (sobra 276)</td><td><b>espera</b></td></tr>
</table></div>
<p>No first-fit, sobram 100 + 176 + 200 + 300 + 183 = 959 KB livres, e mesmo assim o pedido de 426 KB espera: isso é fragmentação externa. Neste exemplo o best-fit se saiu melhor, mas nenhuma estratégia é sempre a melhor.</p>
</div>

<h3>4. Swapping</h3>
<p>Quando falta memória, o SO tira um processo inteiro (normalmente um em espera) e o grava no disco (<b>swap out</b>); depois o traz de volta (<b>swap in</b>), possivelmente em outro endereço, o que exige <b>relocação dinâmica</b> (registrador de base somado a cada endereço em tempo de execução). Permite mais processos que a memória comporta, ao preço de muita E/S.</p>

<h3>5. Segmentação</h3>
<p>O espaço do programa é dividido em <b>segmentos</b> lógicos de tamanhos diferentes: código, dados, pilha, uma sub-rotina, uma tabela. O endereço virtual é (segmento, deslocamento); a <b>tabela de segmentos</b> guarda a base e o <b>limite</b> de cada um. Se o deslocamento passa do limite, o hardware gera uma exceção (proteção natural: o segmento de código pode ser só leitura e execução).</p>
<div class="tabela-rolavel"><table>
<tr><th></th><th>Paginação</th><th>Segmentação</th></tr>
<tr><td>Blocos</td><td>tamanho fixo (páginas)</td><td>tamanho variável (segmentos lógicos)</td></tr>
<tr><td>Visível ao programador?</td><td>não</td><td>sim (reflete a estrutura do programa)</td></tr>
<tr><td>Fragmentação</td><td>interna (só na última página)</td><td>externa (buracos entre segmentos)</td></tr>
<tr><td>Proteção e compartilhamento</td><td>por página</td><td>por unidade lógica, mais natural</td></tr>
</table></div>
<p><b>Segmentação com paginação</b>: cada segmento é dividido em páginas; ganha a organização lógica dos segmentos sem a fragmentação externa.</p>
<div class="box-exemplo" data-titulo="Exemplo: tradução com segmentos">
<p>Segmento 2 com base 4000 e limite 500. Endereço (2, 120) → 4000 + 120 = <b>4120</b>. Endereço (2, 620) → 620 ≥ 500: <b>exceção</b> (violação de segmento, o famoso "segmentation fault").</p>
</div>

<h3>6. A anomalia de Belady</h3>
<p>Seria natural esperar que mais frames sempre causassem menos page faults. Com o <b>FIFO</b>, não é verdade (Belady, Nelson e Shedler, 1969).</p>
<div class="box-exemplo" data-titulo="Referências 1 2 3 4 1 2 5 1 2 3 4 5 com FIFO (conferido por simulação)">
<ol class="passos">
<li>Com 3 frames: faltas em 1, 2, 3, 4, 1, 2, 5, 3, 4 → <b>9 faltas</b> (acertos nos 1 e 2 depois do 5 e no 5 final).</li>
<li>Com 4 frames: faltas em 1, 2, 3, 4, 5, 1, 2, 3, 4, 5 → <b>10 faltas</b> (acertos só no primeiro 1 e 2 repetidos).</li>
<li>Mais memória, mais faltas: é a anomalia.</li>
</ol>
<p>O LRU e o ótimo <b>não</b> sofrem a anomalia (são "algoritmos de pilha": o conjunto de páginas com n frames está sempre contido no conjunto com n + 1). Com LRU, a mesma sequência dá 10 faltas com 3 frames e 8 com 4.</p>
</div>
<div class="box-pegadinha">Fragmentação <b>interna</b> = sobra dentro do bloco alocado (partições fixas, última página). Fragmentação <b>externa</b> = sobra entre blocos (partições variáveis, segmentação). A paginação elimina a externa, não a interna.</div>
<div class="box-projeto" data-titulo="No projeto">
<p>Num microcontrolador sem MMU, a alocação dinâmica (<code>malloc</code>) de rotinas e mensagens de tamanhos diferentes pode fragmentar a RAM e, depois de dias ligado, falhar ao alocar um bloco que "cabia" no total. Por isso RTOS e firmware de dispositivos médicos costumam usar <b>pools</b> de blocos de tamanho fixo ou alocação estática.</p>
</div>
`
});

window.DATA.arquitetura.resumos.push({
  id: 'arq-r-s05-arquivos', semana: 5, topico: 'Sistema de arquivos', titulo: 'Sistema de arquivos: arquivos, diretórios, alocação e espaço livre',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Este resumo vem do autoestudo (Machado e Maia, cap. 11, sistema de arquivos): não está nos slides. Cobre os conceitos na profundidade de uma aula introdutória.</div>
<p><b>A intuição.</b> O disco é só uma sequência enorme de blocos numerados. O sistema de arquivos cria a ilusão de "arquivos com nome, dentro de pastas", e precisa responder três perguntas: <b>onde estão os blocos de cada arquivo</b>, <b>como achar o arquivo pelo nome</b> e <b>quais blocos estão livres</b>.</p>

<h3>1. Arquivos</h3>
<ul>
<li><b>Arquivo</b>: conjunto de informações relacionadas, identificado por um nome, guardado em memória não volátil.</li>
<li><b>Organização</b>: sequência de bytes (o SO não interpreta: Unix, Windows), sequência de registros de tamanho fixo ou variável, ou estrutura indexada por chave.</li>
<li><b>Métodos de acesso</b>: <b>sequencial</b> (lê na ordem, como uma fita), <b>direto/aleatório</b> (lê o registro n direto) e <b>indexado</b> (acha o registro por um índice de chaves).</li>
<li><b>Operações</b>: criar, abrir, ler, gravar, posicionar (seek), fechar, apagar, renomear.</li>
<li><b>Atributos</b>: tamanho, dono, proteção, datas de criação/modificação/acesso, tipo.</li>
</ul>

<h3>2. Diretórios</h3>
<div class="tabela-rolavel"><table>
<tr><th>Estrutura</th><th>Como é</th><th>Problema que resolve / cria</th></tr>
<tr><td>Nível único</td><td>um diretório para todos os arquivos</td><td>dois usuários não podem ter arquivos com o mesmo nome</td></tr>
<tr><td>Dois níveis</td><td>um diretório mestre (MFD) com um diretório por usuário (UFD)</td><td>resolve os nomes; não permite organizar em subpastas</td></tr>
<tr><td>Árvore</td><td>diretórios dentro de diretórios; caminho absoluto (<code>/home/rita/rotinas/vestir.r</code>) ou relativo</td><td>a estrutura dos sistemas atuais; links permitem que um arquivo apareça em mais de um lugar</td></tr>
</table></div>

<h3>3. Alocação de espaço em disco</h3>
<div class="tabela-rolavel"><table>
<tr><th>Método</th><th>Como guarda</th><th>Vantagens</th><th>Desvantagens</th></tr>
<tr><td><b>Contígua</b></td><td>blocos consecutivos; o diretório guarda o bloco inicial e o tamanho</td><td>simples; leitura sequencial e direta rápidas</td><td><b>fragmentação externa</b>; difícil crescer o arquivo (precisa saber o tamanho antes)</td></tr>
<tr><td><b>Encadeada</b></td><td>cada bloco aponta para o próximo; o diretório guarda o primeiro</td><td>sem fragmentação externa; arquivo cresce fácil</td><td>acesso direto lento (percorrer a lista); um ponteiro corrompido perde o resto; espaço gasto com ponteiros. A <b>FAT</b> tira os ponteiros dos blocos e os põe numa tabela</td></tr>
<tr><td><b>Indexada</b></td><td>um <b>bloco de índice</b> lista todos os blocos do arquivo (no Unix, o <b>i-node</b>, com ponteiros diretos e indiretos simples, duplos e triplos)</td><td>acesso direto rápido; sem fragmentação externa</td><td>gasta um bloco de índice por arquivo (desperdício em arquivos pequenos); arquivos enormes precisam de níveis de indireção</td></tr>
</table></div>
<div class="box-exemplo" data-titulo="Exemplo: ler o bloco 100 de um arquivo">
<ul>
<li>Contígua, início no bloco 5000: lê o bloco 5000 + 100 = 5100, direto.</li>
<li>Encadeada (sem FAT na memória): precisa ler os 100 blocos anteriores para seguir os ponteiros.</li>
<li>Indexada: lê o bloco de índice (se não estiver em cache), pega a 101ª entrada e lê o bloco.</li>
</ul>
</div>

<h3>4. Gerência do espaço livre</h3>
<ul>
<li><b>Mapa de bits</b> (bitmap): um bit por bloco (1 = livre, 0 = ocupado, ou o contrário). Compacto e fácil de achar blocos contíguos. Um disco de 1 TiB com blocos de 4 KiB tem 2<sup>28</sup> blocos → 2<sup>28</sup> bits = 32 MiB de bitmap.</li>
<li><b>Lista encadeada</b> de blocos livres: cada bloco livre aponta para o próximo; não gasta espaço extra, mas achar vários blocos é lento.</li>
<li><b>Agrupamento / tabela de blocos livres</b>: guarda o primeiro bloco de cada sequência livre e quantos blocos contíguos vêm depois.</li>
</ul>

<h3>5. Proteção e desempenho</h3>
<ul>
<li><b>Proteção</b>: senha por arquivo (pouco prática), grupos de usuários (dono, grupo, todos: o <code>rwx</code> do Unix) e <b>listas de controle de acesso</b> (ACL, por usuário).</li>
<li><b>Cache de disco</b> (buffer cache): blocos lidos recentemente ficam na memória. Com <b>escrita atrasada</b>, uma queda de energia pode perder dados; por isso existem <code>fsync</code> e sistemas com <b>journaling</b>, que registram a operação antes de fazê-la.</li>
</ul>
<div class="box-pegadinha">Contígua tem fragmentação <b>externa</b> (como as partições variáveis da memória); encadeada e indexada não têm. Acesso direto rápido: contígua e indexada; encadeada, não (salvo com FAT em memória).</div>
<div class="box-projeto" data-titulo="No projeto">
<p>O módulo registra horários e demoras na flash. Escrever sempre no mesmo bloco desgasta a flash (que suporta um número limitado de gravações); sistemas de arquivos para flash (como o LittleFS, comum em microcontroladores) espalham as gravações e resistem a quedas de energia. E esses registros são dado pessoal sensível de saúde (LGPD): proteção e quem pode ler importam.</p>
</div>
`
});

// ===================== DECKS =====================
window.DATA.arquitetura.decks.push({
  id: "arq-d-pipeline", titulo: "Pipeline de 5 estágios: do ideal à bolha do load", semana: 2, topico: "Pipeline",
  descricao: "A tabela de ciclos sendo preenchida: pipeline ideal, hazard de dados com bolhas, adiantamento e o load-use que ainda custa 1 bolha.",
  css: `.pl-nota { text-align:center; margin-top:8px; } .pl-cod { font-family: var(--mono); }`,
  slides: [
    { titulo: "Os cinco estágios",
      html: `<svg viewBox="0 0 720 170"><rect class="node" x="15" y="30" width="120" height="60" rx="8" data-s-cls="1:hl 2:-hl"/><text class="lbl" x="75" y="66" text-anchor="middle">IF</text><text class="lbl peq muted" x="75" y="112" text-anchor="middle">busca a instrução</text><line class="edge" x1="135" y1="60" x2="153" y2="60" marker-end="url(#seta)"/><rect class="node" x="155" y="30" width="120" height="60" rx="8" data-s-cls="2:hl 3:-hl"/><text class="lbl" x="215" y="66" text-anchor="middle">ID</text><text class="lbl peq muted" x="215" y="112" text-anchor="middle">decodifica e lê registradores</text><line class="edge" x1="275" y1="60" x2="293" y2="60" marker-end="url(#seta)"/><rect class="node" x="295" y="30" width="120" height="60" rx="8" data-s-cls="3:hl 4:-hl"/><text class="lbl" x="355" y="66" text-anchor="middle">EX</text><text class="lbl peq muted" x="355" y="112" text-anchor="middle">executa na ULA</text><line class="edge" x1="415" y1="60" x2="433" y2="60" marker-end="url(#seta)"/><rect class="node" x="435" y="30" width="120" height="60" rx="8" data-s-cls="4:hl 5:-hl"/><text class="lbl" x="495" y="66" text-anchor="middle">MEM</text><text class="lbl peq muted" x="495" y="112" text-anchor="middle">acessa a memória de dados</text><line class="edge" x1="555" y1="60" x2="573" y2="60" marker-end="url(#seta)"/><rect class="node" x="575" y="30" width="120" height="60" rx="8" data-s-cls="5:hl 6:-hl"/><text class="lbl" x="635" y="66" text-anchor="middle">WB</text><text class="lbl peq muted" x="635" y="112" text-anchor="middle">escreve no registrador</text><text class="lbl" x="360" y="155" text-anchor="middle" data-s="6">Sem pipeline: a próxima instrução só começa quando esta termina o WB.</text></svg>`,
      notas: "Cada instrução passa por IF, ID, EX, MEM e WB, um estágio por ciclo. Sem pipeline, uma instrução ocupa a máquina inteira por 5 ciclos e só então a próxima começa: N instruções levam 5N ciclos. A ideia do pipeline é ocupar cada estágio com uma instrução diferente, como numa linha de montagem." },
    { titulo: "Pipeline ideal: uma instrução termina por ciclo",
      html: `<table class="pipe"><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr><tr><th>lw t0, 0(a0)</th><td class="IF" data-s="1">IF</td><td class="ID" data-s="2">ID</td><td class="EX" data-s="3">EX</td><td class="MEM" data-s="4">MEM</td><td class="WB" data-s="5">WB</td><td></td><td></td><td></td><td></td></tr><tr><th>addi a1, a1, 4</th><td></td><td class="IF" data-s="2">IF</td><td class="ID" data-s="3">ID</td><td class="EX" data-s="4">EX</td><td class="MEM" data-s="5">MEM</td><td class="WB" data-s="6">WB</td><td></td><td></td><td></td></tr><tr><th>add t2, t3, t4</th><td></td><td></td><td class="IF" data-s="3">IF</td><td class="ID" data-s="4">ID</td><td class="EX" data-s="5">EX</td><td class="MEM" data-s="6">MEM</td><td class="WB" data-s="7">WB</td><td></td><td></td></tr><tr><th>sub t5, t6, s1</th><td></td><td></td><td></td><td class="IF" data-s="4">IF</td><td class="ID" data-s="5">ID</td><td class="EX" data-s="6">EX</td><td class="MEM" data-s="7">MEM</td><td class="WB" data-s="8">WB</td><td></td></tr><tr><th>or s2, s3, s4</th><td></td><td></td><td></td><td></td><td class="IF" data-s="5">IF</td><td class="ID" data-s="6">ID</td><td class="EX" data-s="7">EX</td><td class="MEM" data-s="8">MEM</td><td class="WB" data-s="9">WB</td></tr></table><p class="pl-nota" data-s="5">No ciclo 5 há cinco instruções no pipeline, uma em cada estágio.</p><p class="pl-nota" data-s="9"><b>5 instruções em 5 + (5 − 1) = 9 ciclos</b>, contra 25 sem pipeline. Cada instrução continua levando 5 ciclos (latência); o que melhora é a vazão.</p>`,
      notas: "Avance ciclo a ciclo: a cada passo aparece uma coluna. As instruções são independentes (nenhuma lê o que a anterior escreveu), então nada para. Fórmula: k + (N − 1) ciclos para N instruções em k estágios. Com N muito grande, o ganho tende a k = 5." },
    { titulo: "Hazard de dados sem adiantamento: 2 bolhas",
      html: `<p class="pl-cod pl-nota">add t0, t1, t2 → and t3, <b>t0</b>, t4 (RAW em t0)</p><table class="pipe"><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr><tr><th>add t0, t1, t2</th><td class="IF" data-s="1">IF</td><td class="ID" data-s="2">ID</td><td class="EX" data-s="3">EX</td><td class="MEM" data-s="4">MEM</td><td class="WB" data-s="5">WB</td><td></td><td></td><td></td><td></td></tr><tr><th>and t3, t0, t4</th><td></td><td class="IF" data-s="2">IF</td><td class="ID" data-s="3">ID</td><td class="stall" data-s="4">bolha</td><td class="stall" data-s="5">bolha</td><td class="EX" data-s="6">EX</td><td class="MEM" data-s="7">MEM</td><td class="WB" data-s="8">WB</td><td></td></tr><tr><th>or t5, t6, s1</th><td></td><td></td><td class="IF" data-s="3">IF</td><td class="stall" data-s="4">bolha</td><td class="stall" data-s="5">bolha</td><td class="ID" data-s="6">ID</td><td class="EX" data-s="7">EX</td><td class="MEM" data-s="8">MEM</td><td class="WB" data-s="9">WB</td></tr></table><p class="pl-nota" data-s="5">O add só escreve t0 no WB (ciclo 5, primeira metade). O and só pode ler t0 no ciclo 5 (segunda metade): fica parado nos ciclos 4 e 5.</p><p class="pl-nota" data-s="9"><b>9 ciclos em vez de 7</b>: 2 bolhas. O or, atrás do and, também espera.</p>`,
      notas: "Sem adiantamento, o valor só fica disponível depois de passar pelo banco de registradores. No pipeline clássico do Hennessy o registrador é escrito na primeira metade do ciclo e lido na segunda, por isso o ID útil do and coincide com o WB do add. As colunas listradas são bolhas: ciclos em que o estágio não faz trabalho útil." },
    { titulo: "Com adiantamento: a bolha some",
      html: `<p class="pl-cod pl-nota">add t0, t1, t2 → and t3, <b>t0</b>, t4</p><table class="pipe"><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr><tr><th>add t0, t1, t2</th><td class="IF" data-s="1">IF</td><td class="ID" data-s="2">ID</td><td class="EX" data-s="3">EX</td><td class="MEM" data-s="4">MEM</td><td class="WB" data-s="5">WB</td><td></td><td></td><td></td><td></td></tr><tr><th>and t3, t0, t4</th><td></td><td class="IF" data-s="2">IF</td><td class="ID" data-s="3">ID</td><td class="EX fwd" data-s="4">EX</td><td class="MEM" data-s="5">MEM</td><td class="WB" data-s="6">WB</td><td></td><td></td><td></td></tr><tr><th>or t5, t6, s1</th><td></td><td></td><td class="IF" data-s="3">IF</td><td class="ID" data-s="4">ID</td><td class="EX" data-s="5">EX</td><td class="MEM" data-s="6">MEM</td><td class="WB" data-s="7">WB</td><td></td><td></td></tr></table><p class="pl-nota" data-s="4">Ciclo 4: o resultado do add sai do EX (ciclo 3) e vai <b>direto</b> para a entrada da ULA do and (borda verde), sem esperar o WB.</p><p class="pl-nota" data-s="7"><b>7 ciclos: nenhuma bolha</b>, o ideal para 3 instruções.</p>`,
      notas: "Adiantamento (forwarding ou bypassing) é um caminho extra de fios do fim do EX (e do MEM) de volta para a entrada da ULA. Para dependências ULA → ULA, ele elimina as 2 bolhas." },
    { titulo: "Load-use: mesmo com adiantamento, 1 bolha",
      html: `<p class="pl-cod pl-nota">lw t0, 0(a0) → and t3, <b>t0</b>, t4</p><table class="pipe"><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr><tr><th>lw t0, 0(a0)</th><td class="IF" data-s="1">IF</td><td class="ID" data-s="2">ID</td><td class="EX" data-s="3">EX</td><td class="MEM" data-s="4">MEM</td><td class="WB" data-s="5">WB</td><td></td><td></td><td></td><td></td></tr><tr><th>and t3, t0, t4</th><td></td><td class="IF" data-s="2">IF</td><td class="ID" data-s="3">ID</td><td class="stall" data-s="4">bolha</td><td class="EX fwd" data-s="5">EX</td><td class="MEM" data-s="6">MEM</td><td class="WB" data-s="7">WB</td><td></td><td></td></tr><tr><th>or t5, t6, s1</th><td></td><td></td><td class="IF" data-s="3">IF</td><td class="stall" data-s="4">bolha</td><td class="ID" data-s="5">ID</td><td class="EX" data-s="6">EX</td><td class="MEM" data-s="7">MEM</td><td class="WB" data-s="8">WB</td><td></td></tr></table><p class="pl-nota" data-s="4">O dado do load só existe no <b>fim do MEM</b> (ciclo 4). O and precisaria dele no começo do EX do ciclo 4: impossível. Espera 1 ciclo.</p><p class="pl-nota" data-s="8"><b>8 ciclos: 1 bolha</b>. Sem adiantamento seriam 2.</p>`,
      notas: "O adiantamento leva o valor do fim do MEM do lw para a entrada da ULA do and no ciclo 5. Resumo da tabela dos slides: ULA → ULA custa 2 bolhas sem adiantamento e 0 com; load → uso custa 2 sem e 1 com." },
    { titulo: "O compilador tira a bolha",
      html: `<div class="cols"><div><p class="pl-cod">1 lw t0, 0(a0)<br>2 andi t1, t0, 255<br>3 addi a0, a0, 4<br>4 slli t1, t1, 2</p><p data-s="1">Antes: bolha entre 1 e 2 → <b>9 ciclos</b>.</p></div><div data-s="2"><p class="pl-cod">1 lw t0, 0(a0)<br><b>3 addi a0, a0, 4</b><br>2 andi t1, t0, 255<br>4 slli t1, t1, 2</p><p>Depois: a 3 sobe para entre o load e o uso.</p></div></div><table class="pipe"><tr><th></th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th></tr><tr><th>1 lw t0, 0(a0)</th><td class="IF" data-s="3">IF</td><td class="ID" data-s="4">ID</td><td class="EX" data-s="5">EX</td><td class="MEM" data-s="6">MEM</td><td class="WB" data-s="7">WB</td><td></td><td></td><td></td><td></td></tr><tr><th>3 addi a0, a0, 4</th><td></td><td class="IF" data-s="4">IF</td><td class="ID" data-s="5">ID</td><td class="EX" data-s="6">EX</td><td class="MEM" data-s="7">MEM</td><td class="WB" data-s="8">WB</td><td></td><td></td><td></td></tr><tr><th>2 andi t1, t0, 255</th><td></td><td></td><td class="IF" data-s="5">IF</td><td class="ID" data-s="6">ID</td><td class="EX fwd" data-s="7">EX</td><td class="MEM" data-s="8">MEM</td><td class="WB" data-s="9">WB</td><td></td><td></td></tr><tr><th>4 slli t1, t1, 2</th><td></td><td></td><td></td><td class="IF" data-s="6">IF</td><td class="ID" data-s="7">ID</td><td class="EX fwd" data-s="8">EX</td><td class="MEM" data-s="9">MEM</td><td class="WB" data-s="10">WB</td><td></td></tr></table><p class="pl-nota" data-s="11"><b>8 ciclos, sem bolha.</b> Cuidado: a 3 não pode subir acima da 1 (a 1 lê a0, a 3 escreve a0: WAR).</p>`,
      notas: "Exercício 2 dos slides (começo do laço do interpretador da rotina). As dependências verdadeiras são 1 → 2 (t0) e 2 → 4 (t1). Com uma instrução independente entre o load e o uso, o valor carregado chega a tempo pelo adiantamento. A addi é independente da andi e da slli, mas não pode passar a lw por causa do nome a0." },
    { titulo: "Quanto custa a bolha no total",
      html: `<div class="box-formula">CPI real = 1 + bolhas por instrução<br>ganho do pipeline = profundidade / CPI real</div><p data-s="1">Suponha que 20% das instruções sejam loads seguidos imediatamente do uso, cada um com 1 bolha:</p><p data-s="2" class="pl-nota"><span class="grande-num">CPI = 1 + 0,2 × 1 = 1,2</span></p><p data-s="3" class="pl-nota">Ganho sobre a versão sem pipeline: 5 / 1,2 ≈ <b>4,17</b>, em vez do teto de 5.</p><p data-s="4" class="pl-nota">Com o compilador reordenando metade desses casos: CPI = 1,1 e ganho ≈ 4,55.</p>`,
      notas: "Bolhas são ciclos a mais por instrução. Por isso o ganho real do pipeline fica abaixo da profundidade. Desvios mal previstos entram na mesma conta: CPI = 1 + f × taxa de erro × penalidade." }
  ]
});
window.DATA.arquitetura.decks.push({
  id: "arq-d-filosofos", titulo: "Jantar dos filósofos: do deadlock à solução", semana: 4, topico: "Deadlock",
  descricao: "Cada filósofo pega o garfo da esquerda, o grafo fecha um ciclo e ninguém come; depois, duas soluções: limitar a 4 lugares e ordenar os recursos.",
  slides: [
    { titulo: "O problema",
      html: `<svg viewBox="0 0 720 340"><circle cx="360" cy="170" r="62" class="box"/><line x1="322.4" y1="118.2" x2="305.9" y2="95.6" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="333" y="136.8" text-anchor="middle">G0</text><line x1="397.6" y1="118.2" x2="414.1" y2="95.6" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="387" y="136.8" text-anchor="middle">G1</text><line x1="420.9" y1="189.8" x2="447.5" y2="198.4" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="403.7" y="188.2" text-anchor="middle">G2</text><line x1="360" y1="234" x2="360" y2="262" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="360" y="220" text-anchor="middle">G3</text><line x1="299.1" y1="189.8" x2="272.5" y2="198.4" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="316.3" y="188.2" text-anchor="middle">G4</text><circle cx="360" cy="50" r="24" class="node"/><text class="lbl" x="360" y="55" text-anchor="middle">F0</text><circle cx="474.1" cy="132.9" r="24" class="node"/><text class="lbl" x="474.1" y="137.9" text-anchor="middle">F1</text><circle cx="430.5" cy="267.1" r="24" class="node"/><text class="lbl" x="430.5" y="272.1" text-anchor="middle">F2</text><circle cx="289.5" cy="267.1" r="24" class="node"/><text class="lbl" x="289.5" y="272.1" text-anchor="middle">F3</text><circle cx="245.9" cy="132.9" r="24" class="node"/><text class="lbl" x="245.9" y="137.9" text-anchor="middle">F4</text><text class="lbl peq" x="12" y="20">verde: está com o garfo</text><text class="lbl peq" x="12" y="38">vermelho tracejado: pede o garfo</text></svg><pre><code>FILOSOFO(I):
  DOWN(Garfos[I]);            // o da esquerda
  DOWN(Garfos[(I+1) MOD 5]);  // o da direita
  Comendo;
  UP(Garfos[I]); UP(Garfos[(I+1) MOD 5]);</code></pre>`,
      notas: "Cinco filósofos, cinco garfos (cada garfo é um semáforo binário que começa em 1). O filósofo I precisa do garfo I (esquerda) e do garfo I+1 mod 5 (direita). O código parece correto: cada garfo só fica com um filósofo por vez." },
    { titulo: "Todos pegam o garfo da esquerda",
      html: `<svg viewBox="0 0 720 340"><circle cx="360" cy="170" r="62" class="box"/><line x1="322.4" y1="118.2" x2="305.9" y2="95.6" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="333" y="136.8" text-anchor="middle">G0</text><line x1="397.6" y1="118.2" x2="414.1" y2="95.6" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="387" y="136.8" text-anchor="middle">G1</text><line x1="420.9" y1="189.8" x2="447.5" y2="198.4" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="403.7" y="188.2" text-anchor="middle">G2</text><line x1="360" y1="234" x2="360" y2="262" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="360" y="220" text-anchor="middle">G3</text><line x1="299.1" y1="189.8" x2="272.5" y2="198.4" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="316.3" y="188.2" text-anchor="middle">G4</text><line x1="305.9" y1="95.6" x2="360" y2="74" class="edge ok" style="stroke-width:3" data-s="1"/><line x1="414.1" y1="95.6" x2="451.3" y2="140.3" class="edge ok" style="stroke-width:3" data-s="2"/><line x1="447.5" y1="198.4" x2="416.4" y2="247.7" class="edge ok" style="stroke-width:3" data-s="3"/><line x1="360" y1="262" x2="303.6" y2="247.7" class="edge ok" style="stroke-width:3" data-s="4"/><line x1="272.5" y1="198.4" x2="268.7" y2="140.3" class="edge ok" style="stroke-width:3" data-s="5"/><line x1="360" y1="74" x2="415.3" y2="94" class="edge err" style="stroke-dasharray:6 4" marker-end="url(#seta-err)" data-s="6"/><line x1="451.3" y1="140.3" x2="449.4" y2="199" class="edge err" style="stroke-dasharray:6 4" marker-end="url(#seta-err)" data-s="6"/><line x1="416.4" y1="247.7" x2="360" y2="264" class="edge err" style="stroke-dasharray:6 4" marker-end="url(#seta-err)" data-s="6"/><line x1="303.6" y1="247.7" x2="270.6" y2="199" class="edge err" style="stroke-dasharray:6 4" marker-end="url(#seta-err)" data-s="6"/><line x1="268.7" y1="140.3" x2="304.7" y2="94" class="edge err" style="stroke-dasharray:6 4" marker-end="url(#seta-err)" data-s="6"/><circle cx="360" cy="50" r="24" class="node" data-s-cls="1:hl 7:-hl 7:err"/><text class="lbl" x="360" y="55" text-anchor="middle">F0</text><circle cx="474.1" cy="132.9" r="24" class="node" data-s-cls="2:hl 7:-hl 7:err"/><text class="lbl" x="474.1" y="137.9" text-anchor="middle">F1</text><circle cx="430.5" cy="267.1" r="24" class="node" data-s-cls="3:hl 7:-hl 7:err"/><text class="lbl" x="430.5" y="272.1" text-anchor="middle">F2</text><circle cx="289.5" cy="267.1" r="24" class="node" data-s-cls="4:hl 7:-hl 7:err"/><text class="lbl" x="289.5" y="272.1" text-anchor="middle">F3</text><circle cx="245.9" cy="132.9" r="24" class="node" data-s-cls="5:hl 7:-hl 7:err"/><text class="lbl" x="245.9" y="137.9" text-anchor="middle">F4</text><text class="lbl peq" x="12" y="20">verde: está com o garfo</text><text class="lbl peq" x="12" y="38">vermelho tracejado: pede o garfo</text><text class="lbl err" x="610" y="300" text-anchor="middle" data-s="7">DEADLOCK: ninguém come</text></svg>`,
      notas: "Passos 1 a 5: cada filósofo consegue o garfo da esquerda (traço verde = o garfo está com ele). Passo 6: todos fazem DOWN no garfo da direita, que está com o vizinho (seta vermelha = pedido). Passo 7: ninguém solta nada, porque ninguém comeu. É um deadlock." },
    { titulo: "O ciclo e as quatro condições",
      html: `<p class="pill err">F0 → G1 → F1 → G2 → F2 → G3 → F3 → G4 → F4 → G0 → F0</p><ol class="passos"><li data-s="1"><b>Exclusão mútua</b>: um garfo, um filósofo.</li><li data-s="2"><b>Posse e espera</b>: cada um segura o da esquerda e espera o da direita.</li><li data-s="3"><b>Não preempção</b>: ninguém arranca o garfo da mão do vizinho.</li><li data-s="4"><b>Espera circular</b>: o ciclo acima, no grafo de alocação.</li></ol><p data-s="5">As quatro ao mesmo tempo (Coffman, 1971). Como cada garfo tem <b>uma unidade</b>, ciclo no grafo = deadlock. Para resolver, basta quebrar <b>uma</b> condição.</p>`,
      notas: "No grafo de alocação, a seta do garfo para o filósofo significa \"está com ele\" e a do filósofo para o garfo, \"está pedindo\". Com recursos de uma unidade, ciclo é deadlock; com várias unidades, ciclo é necessário mas não suficiente (exercício 2 dos slides)." },
    { titulo: "Solução (a): só quatro à mesa",
      html: `<svg viewBox="0 0 720 340"><circle cx="360" cy="170" r="62" class="box"/><line x1="322.4" y1="118.2" x2="305.9" y2="95.6" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="333" y="136.8" text-anchor="middle">G0</text><line x1="397.6" y1="118.2" x2="414.1" y2="95.6" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="387" y="136.8" text-anchor="middle">G1</text><line x1="420.9" y1="189.8" x2="447.5" y2="198.4" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="403.7" y="188.2" text-anchor="middle">G2</text><line x1="360" y1="234" x2="360" y2="262" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="360" y="220" text-anchor="middle">G3</text><line x1="299.1" y1="189.8" x2="272.5" y2="198.4" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="316.3" y="188.2" text-anchor="middle">G4</text><line x1="305.9" y1="95.6" x2="360" y2="74" class="edge ok" style="stroke-width:3" data-s="1" data-s-out="9"/><line x1="414.1" y1="95.6" x2="451.3" y2="140.3" class="edge ok" style="stroke-width:3" data-s="2" data-s-out="8"/><line x1="447.5" y1="198.4" x2="416.4" y2="247.7" class="edge ok" style="stroke-width:3" data-s="3" data-s-out="7"/><line x1="360" y1="262" x2="303.6" y2="247.7" class="edge ok" style="stroke-width:3" data-s="4" data-s-out="6"/><line x1="272.5" y1="198.4" x2="303.6" y2="247.7" class="edge ok" style="stroke-width:3" data-s="5" data-s-out="6"/><line x1="360" y1="262" x2="416.4" y2="247.7" class="edge ok" style="stroke-width:3" data-s="6" data-s-out="7"/><line x1="447.5" y1="198.4" x2="451.3" y2="140.3" class="edge ok" style="stroke-width:3" data-s="7" data-s-out="8"/><line x1="414.1" y1="95.6" x2="360" y2="74" class="edge ok" style="stroke-width:3" data-s="8" data-s-out="9"/><line x1="272.5" y1="198.4" x2="268.7" y2="140.3" class="edge ok" style="stroke-width:3" data-s="9"/><line x1="305.9" y1="95.6" x2="268.7" y2="140.3" class="edge ok" style="stroke-width:3" data-s="9"/><circle cx="360" cy="50" r="24" class="node" data-s-cls="1:hl 8:ok 8:-hl 9:-ok"/><text class="lbl" x="360" y="55" text-anchor="middle">F0</text><circle cx="474.1" cy="132.9" r="24" class="node" data-s-cls="2:hl 7:ok 7:-hl 8:-ok"/><text class="lbl" x="474.1" y="137.9" text-anchor="middle">F1</text><circle cx="430.5" cy="267.1" r="24" class="node" data-s-cls="3:hl 6:ok 6:-hl 7:-ok"/><text class="lbl" x="430.5" y="272.1" text-anchor="middle">F2</text><circle cx="289.5" cy="267.1" r="24" class="node" data-s-cls="4:hl 5:ok 5:-hl 6:-ok"/><text class="lbl" x="289.5" y="272.1" text-anchor="middle">F3</text><circle cx="245.9" cy="132.9" r="24" class="node" data-s-cls="0:dim 9:-dim 9:ok"/><text class="lbl" x="245.9" y="137.9" text-anchor="middle">F4</text><text class="lbl peq" x="12" y="20">verde: está com o garfo</text><text class="lbl peq" x="12" y="38">vermelho tracejado: pede o garfo</text><text class="lbl " x="610" y="280" text-anchor="middle" data-s="1" data-s-out="5">F4 espera o lugar</text><text class="lbl ok" x="610" y="280" text-anchor="middle" data-s="5" data-s-out="6">G4 livre: F3 come</text><text class="lbl ok" x="610" y="280" text-anchor="middle" data-s="6" data-s-out="9">quem come solta 2 garfos</text><text class="lbl ok" x="610" y="280" text-anchor="middle" data-s="9">F0 sai; F4 senta e come</text></svg>`,
      notas: "Um semáforo contador Lugares = 4: antes de pegar garfos, DOWN(Lugares). Com só 4 filósofos sentados e 5 garfos, sobra pelo menos um garfo (aqui o G4), e o ciclo não fecha. Passo 5: F3 pega o G4 e come. Passo 6: F3 solta G3 e G4, e F2 completa o par. A cadeia anda até F0, que sai (UP em Lugares) e libera o lugar para F4." },
    { titulo: "Solução (c): ordem global dos recursos",
      html: `<svg viewBox="0 0 720 340"><circle cx="360" cy="170" r="62" class="box"/><line x1="322.4" y1="118.2" x2="305.9" y2="95.6" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="333" y="136.8" text-anchor="middle">G0</text><line x1="397.6" y1="118.2" x2="414.1" y2="95.6" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="387" y="136.8" text-anchor="middle">G1</text><line x1="420.9" y1="189.8" x2="447.5" y2="198.4" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="403.7" y="188.2" text-anchor="middle">G2</text><line x1="360" y1="234" x2="360" y2="262" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="360" y="220" text-anchor="middle">G3</text><line x1="299.1" y1="189.8" x2="272.5" y2="198.4" class="edge" style="stroke-width:6" /><text class="lbl peq muted" x="316.3" y="188.2" text-anchor="middle">G4</text><line x1="305.9" y1="95.6" x2="360" y2="74" class="edge ok" style="stroke-width:3" data-s="1" data-s-out="9"/><line x1="414.1" y1="95.6" x2="451.3" y2="140.3" class="edge ok" style="stroke-width:3" data-s="2" data-s-out="8"/><line x1="447.5" y1="198.4" x2="416.4" y2="247.7" class="edge ok" style="stroke-width:3" data-s="3" data-s-out="7"/><line x1="360" y1="262" x2="303.6" y2="247.7" class="edge ok" style="stroke-width:3" data-s="4" data-s-out="6"/><line x1="272.5" y1="198.4" x2="303.6" y2="247.7" class="edge ok" style="stroke-width:3" data-s="6" data-s-out="7"/><line x1="360" y1="262" x2="416.4" y2="247.7" class="edge ok" style="stroke-width:3" data-s="7" data-s-out="8"/><line x1="447.5" y1="198.4" x2="451.3" y2="140.3" class="edge ok" style="stroke-width:3" data-s="8" data-s-out="9"/><line x1="414.1" y1="95.6" x2="360" y2="74" class="edge ok" style="stroke-width:3" data-s="9"/><line x1="268.7" y1="140.3" x2="304.7" y2="94" class="edge err" style="stroke-dasharray:6 4" marker-end="url(#seta-err)" data-s="5" data-s-out="9"/><circle cx="360" cy="50" r="24" class="node" data-s-cls="1:hl 9:ok 9:-hl"/><text class="lbl" x="360" y="55" text-anchor="middle">F0</text><circle cx="474.1" cy="132.9" r="24" class="node" data-s-cls="2:hl 8:ok 8:-hl 9:-ok"/><text class="lbl" x="474.1" y="137.9" text-anchor="middle">F1</text><circle cx="430.5" cy="267.1" r="24" class="node" data-s-cls="3:hl 7:ok 7:-hl 8:-ok"/><text class="lbl" x="430.5" y="272.1" text-anchor="middle">F2</text><circle cx="289.5" cy="267.1" r="24" class="node" data-s-cls="4:hl 6:ok 6:-hl 7:-ok"/><text class="lbl" x="289.5" y="272.1" text-anchor="middle">F3</text><circle cx="245.9" cy="132.9" r="24" class="node" data-s-cls="5:warn"/><text class="lbl" x="245.9" y="137.9" text-anchor="middle">F4</text><text class="lbl peq" x="12" y="20">verde: está com o garfo</text><text class="lbl peq" x="12" y="38">vermelho tracejado: pede o garfo</text><text class="lbl " x="610" y="270" text-anchor="middle" data-s="5" data-s-out="6">F4 quer G0 primeiro (0 < 4)</text><text class="lbl " x="610" y="290" text-anchor="middle" data-s="5" data-s-out="6">e espera sem segurar nada</text><text class="lbl ok" x="610" y="280" text-anchor="middle" data-s="6" data-s-out="9">G4 ficou livre: F3 come</text><text class="lbl ok" x="610" y="280" text-anchor="middle" data-s="9">a cadeia anda até F0</text></svg>`,
      notas: "Regra: cada um pega primeiro o garfo de menor número. Para F0 a F3 isso é o da esquerda; para F4, que usa G4 e G0, é o G0. F4 disputa o G0 com F0 e espera sem segurar nada (amarelo). O G4 fica livre, F3 come e a cadeia anda. A espera circular é impossível: ninguém segura um garfo de número maior esperando um de número menor. É a mesma ideia de \"ímpares pegam primeiro a esquerda, pares a direita\" do slide." },
    { titulo: "Resumo: qual condição cada solução quebra",
      html: `<div class="tabela-rolavel"><table><tr><th>Solução</th><th>Condição quebrada</th></tr><tr data-s="1"><td>(a) Lugares = 4 (semáforo contador)</td><td>espera circular: o ciclo não fecha</td></tr><tr data-s="2"><td>(b) pegar os dois garfos de uma vez, só se ambos estiverem livres</td><td>posse e espera</td></tr><tr data-s="3"><td>(c) ordem global (menor número primeiro; ou ímpares/pares)</td><td>espera circular</td></tr><tr data-s="4"><td>detectar o ciclo e obrigar um filósofo a soltar o garfo (rollback)</td><td>não preempção (é detectar e corrigir, como o PostgreSQL)</td></tr></table></div><p data-s="5" class="box-projeto">No projeto: se a thread do sensor e a do BLE da pulseira pegam duas travas em ordens opostas, é o jantar com dois filósofos. Ordem global das travas resolve.</p>`,
      notas: "Prevenir = garantir por construção que uma condição falte. A ordem global de travas é a técnica mais usada em código real porque é barata: só exige disciplina. O banqueiro (evitar) é outra família: decide a cada pedido se o estado continua seguro." }
  ]
});
window.DATA.arquitetura.decks.push({
  id: "arq-d-circular", titulo: "Escalonamento circular: Gantt, espera e turnaround", semana: 5, topico: "Escalonamento",
  descricao: "Backup (6), Alerta (2) e Relatório (3) no round-robin com fatias 1, 4 e 6: a linha do tempo sendo desenhada e as contas de espera, turnaround e trocas.",
  slides: [
    { titulo: "O cenário",
      html: `<div class="tabela-rolavel"><table><tr><th>Processo</th><th>CPU (u.t.)</th><th>Chegada</th></tr><tr><td>Backup</td><td>6</td><td>0</td></tr><tr><td>Alerta</td><td>2</td><td>0</td></tr><tr><td>Relatório</td><td>3</td><td>0</td></tr></table></div><ol class="passos"><li data-s="1">Ordem na fila: Backup, Alerta, Relatório.</li><li data-s="2">Circular: cada um roda no máximo uma <b>fatia</b> (quantum); se não terminou, volta para o <b>fim</b> da fila.</li><li data-s="3">Turnaround = término − chegada. Espera = turnaround − tempo de CPU (ninguém faz E/S).</li><li data-s="4">Troca de contexto: cada vez que o processador passa de um processo para outro.</li></ol>`,
      notas: "É o Exercício 1 da aula de gerência de recursos. Os slides não trazem gabarito; as contas deste deck foram conferidas por simulação." },
    { titulo: "Fatia = 1",
      html: `<svg viewBox="0 0 720 170"><text class="lbl peq muted" x="40" y="92" text-anchor="middle">0</text><text class="lbl peq muted" x="96" y="92" text-anchor="middle">1</text><text class="lbl peq muted" x="152" y="92" text-anchor="middle">2</text><text class="lbl peq muted" x="208" y="92" text-anchor="middle">3</text><text class="lbl peq muted" x="264" y="92" text-anchor="middle">4</text><text class="lbl peq muted" x="320" y="92" text-anchor="middle">5</text><text class="lbl peq muted" x="376" y="92" text-anchor="middle">6</text><text class="lbl peq muted" x="432" y="92" text-anchor="middle">7</text><text class="lbl peq muted" x="488" y="92" text-anchor="middle">8</text><text class="lbl peq muted" x="544" y="92" text-anchor="middle">9</text><text class="lbl peq muted" x="600" y="92" text-anchor="middle">10</text><text class="lbl peq muted" x="656" y="92" text-anchor="middle">11</text><g data-s="1"><rect x="40" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="68" y="58" text-anchor="middle">B</text></g><g data-s="2"><rect x="96" y="30" width="56" height="44" class="node warn"/><text class="lbl" x="124" y="58" text-anchor="middle">A</text></g><g data-s="3"><rect x="152" y="30" width="56" height="44" class="node roxo"/><text class="lbl" x="180" y="58" text-anchor="middle">R</text></g><g data-s="4"><rect x="208" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="236" y="58" text-anchor="middle">B</text></g><g data-s="5"><rect x="264" y="30" width="56" height="44" class="node warn"/><text class="lbl" x="292" y="58" text-anchor="middle">A</text></g><g data-s="6"><rect x="320" y="30" width="56" height="44" class="node roxo"/><text class="lbl" x="348" y="58" text-anchor="middle">R</text></g><g data-s="7"><rect x="376" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="404" y="58" text-anchor="middle">B</text></g><g data-s="8"><rect x="432" y="30" width="56" height="44" class="node roxo"/><text class="lbl" x="460" y="58" text-anchor="middle">R</text></g><g data-s="9"><rect x="488" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="516" y="58" text-anchor="middle">B</text></g><g data-s="10"><rect x="544" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="572" y="58" text-anchor="middle">B</text></g><g data-s="11"><rect x="600" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="628" y="58" text-anchor="middle">B</text></g><text class="lbl" x="40" y="125" data-s="1" data-s-out="2">t = 1: fila de prontos → A(2) R(3) B(5)</text><text class="lbl" x="40" y="125" data-s="2" data-s-out="3">t = 2: fila de prontos → R(3) B(5) A(1)</text><text class="lbl" x="40" y="125" data-s="3" data-s-out="4">t = 3: fila de prontos → B(5) A(1) R(2)</text><text class="lbl" x="40" y="125" data-s="4" data-s-out="5">t = 4: fila de prontos → A(1) R(2) B(4)</text><text class="lbl" x="40" y="125" data-s="5" data-s-out="6">t = 5: fila de prontos → R(2) B(4)</text><text class="lbl" x="40" y="125" data-s="6" data-s-out="7">t = 6: fila de prontos → B(4) R(1)</text><text class="lbl" x="40" y="125" data-s="7" data-s-out="8">t = 7: fila de prontos → R(1) B(3)</text><text class="lbl" x="40" y="125" data-s="8" data-s-out="9">t = 8: fila de prontos → B(3)</text><text class="lbl" x="40" y="125" data-s="9" data-s-out="10">t = 9: fila de prontos → B(2)</text><text class="lbl" x="40" y="125" data-s="10" data-s-out="11">t = 10: fila de prontos → B(1)</text><text class="lbl" x="40" y="125" data-s="11">t = 11: fila de prontos → (vazia)</text><text class="lbl peq ok" x="656" y="22" text-anchor="middle" data-s="11">B acaba</text><text class="lbl peq ok" x="320" y="22" text-anchor="middle" data-s="5">A acaba</text><text class="lbl peq ok" x="488" y="22" text-anchor="middle" data-s="8">R acaba</text><text class="lbl peq muted" x="40" y="158">Entre parênteses: quanto falta. B = Backup (6), A = Alerta (2), R = Relatório (3).</text></svg>`,
      notas: "Avance uma unidade de tempo por passo. Embaixo, a fila de prontos depois de cada fatia. O Alerta, curto, termina em t = 5; o Relatório em t = 8; a partir de t = 8 só sobra o Backup, que roda sozinho até t = 11 sem trocas (não há para quem trocar)." },
    { titulo: "Fatia = 1: as contas",
      html: `<div class="tabela-rolavel"><table><tr><th>Processo</th><th>CPU</th><th>Término (= turnaround, chegou em 0)</th><th>Espera = turnaround − CPU</th></tr><tr data-s="1"><td>Backup</td><td>6</td><td>11</td><td>11 − 6 = 5</td></tr><tr data-s="2"><td>Alerta</td><td>2</td><td>5</td><td>5 − 2 = 3</td></tr><tr data-s="3"><td>Relatório</td><td>3</td><td>8</td><td>8 − 3 = 5</td></tr></table></div><p data-s="4"><b>Espera média</b> = (5 + 3 + 5) / 3 = 4,33 · <b>turnaround médio</b> = (11 + 5 + 8) / 3 = 8 · <b>trocas de contexto</b> = 8</p><p data-s="5">Trocas: B→A, A→R, R→B, B→A, A→R, R→B, B→R, R→B = 8.</p>`,
      notas: "Como todos chegam em 0, turnaround = instante de término. A espera é o tempo em que o processo estava pronto mas não executando. Fatia pequena dá boa resposta aos processos curtos, mas multiplica as trocas de contexto, que na vida real custam tempo." },
    { titulo: "Fatia = 4",
      html: `<svg viewBox="0 0 720 170"><text class="lbl peq muted" x="40" y="92" text-anchor="middle">0</text><text class="lbl peq muted" x="96" y="92" text-anchor="middle">1</text><text class="lbl peq muted" x="152" y="92" text-anchor="middle">2</text><text class="lbl peq muted" x="208" y="92" text-anchor="middle">3</text><text class="lbl peq muted" x="264" y="92" text-anchor="middle">4</text><text class="lbl peq muted" x="320" y="92" text-anchor="middle">5</text><text class="lbl peq muted" x="376" y="92" text-anchor="middle">6</text><text class="lbl peq muted" x="432" y="92" text-anchor="middle">7</text><text class="lbl peq muted" x="488" y="92" text-anchor="middle">8</text><text class="lbl peq muted" x="544" y="92" text-anchor="middle">9</text><text class="lbl peq muted" x="600" y="92" text-anchor="middle">10</text><text class="lbl peq muted" x="656" y="92" text-anchor="middle">11</text><g data-s="1"><rect x="40" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="68" y="58" text-anchor="middle">B</text></g><g data-s="2"><rect x="96" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="124" y="58" text-anchor="middle">B</text></g><g data-s="3"><rect x="152" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="180" y="58" text-anchor="middle">B</text></g><g data-s="4"><rect x="208" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="236" y="58" text-anchor="middle">B</text></g><g data-s="5"><rect x="264" y="30" width="56" height="44" class="node warn"/><text class="lbl" x="292" y="58" text-anchor="middle">A</text></g><g data-s="6"><rect x="320" y="30" width="56" height="44" class="node warn"/><text class="lbl" x="348" y="58" text-anchor="middle">A</text></g><g data-s="7"><rect x="376" y="30" width="56" height="44" class="node roxo"/><text class="lbl" x="404" y="58" text-anchor="middle">R</text></g><g data-s="8"><rect x="432" y="30" width="56" height="44" class="node roxo"/><text class="lbl" x="460" y="58" text-anchor="middle">R</text></g><g data-s="9"><rect x="488" y="30" width="56" height="44" class="node roxo"/><text class="lbl" x="516" y="58" text-anchor="middle">R</text></g><g data-s="10"><rect x="544" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="572" y="58" text-anchor="middle">B</text></g><g data-s="11"><rect x="600" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="628" y="58" text-anchor="middle">B</text></g><text class="lbl" x="40" y="125" data-s="4" data-s-out="6">t = 4: fila de prontos → A(2) R(3) B(2)</text><text class="lbl" x="40" y="125" data-s="6" data-s-out="9">t = 6: fila de prontos → R(3) B(2)</text><text class="lbl" x="40" y="125" data-s="9" data-s-out="11">t = 9: fila de prontos → B(2)</text><text class="lbl" x="40" y="125" data-s="11">t = 11: fila de prontos → (vazia)</text><text class="lbl peq ok" x="656" y="22" text-anchor="middle" data-s="11">B acaba</text><text class="lbl peq ok" x="376" y="22" text-anchor="middle" data-s="6">A acaba</text><text class="lbl peq ok" x="544" y="22" text-anchor="middle" data-s="9">R acaba</text><text class="lbl peq muted" x="40" y="158">Entre parênteses: quanto falta. B = Backup (6), A = Alerta (2), R = Relatório (3).</text></svg><div class="tabela-rolavel"><table><tr><th>Processo</th><th>CPU</th><th>Término (= turnaround, chegou em 0)</th><th>Espera = turnaround − CPU</th></tr><tr data-s="12"><td>Backup</td><td>6</td><td>11</td><td>11 − 6 = 5</td></tr><tr data-s="13"><td>Alerta</td><td>2</td><td>6</td><td>6 − 2 = 4</td></tr><tr data-s="14"><td>Relatório</td><td>3</td><td>9</td><td>9 − 3 = 6</td></tr></table></div><p data-s="15"><b>Espera média</b> = (5 + 4 + 6) / 3 = 5 · <b>turnaround médio</b> = (11 + 6 + 9) / 3 = 8,67 · <b>trocas de contexto</b> = 3</p>`,
      notas: "O Backup usa a fatia inteira (4 u.t.) e volta para o fim da fila com 2 restando. Alerta (2) e Relatório (3) terminam dentro da fatia. Só 3 trocas, mas o Alerta, que é o processo urgente, só termina em t = 6, e a espera média sobe para 5." },
    { titulo: "Fatia = 6: virou FIFO",
      html: `<svg viewBox="0 0 720 170"><text class="lbl peq muted" x="40" y="92" text-anchor="middle">0</text><text class="lbl peq muted" x="96" y="92" text-anchor="middle">1</text><text class="lbl peq muted" x="152" y="92" text-anchor="middle">2</text><text class="lbl peq muted" x="208" y="92" text-anchor="middle">3</text><text class="lbl peq muted" x="264" y="92" text-anchor="middle">4</text><text class="lbl peq muted" x="320" y="92" text-anchor="middle">5</text><text class="lbl peq muted" x="376" y="92" text-anchor="middle">6</text><text class="lbl peq muted" x="432" y="92" text-anchor="middle">7</text><text class="lbl peq muted" x="488" y="92" text-anchor="middle">8</text><text class="lbl peq muted" x="544" y="92" text-anchor="middle">9</text><text class="lbl peq muted" x="600" y="92" text-anchor="middle">10</text><text class="lbl peq muted" x="656" y="92" text-anchor="middle">11</text><g data-s="1"><rect x="40" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="68" y="58" text-anchor="middle">B</text></g><g data-s="2"><rect x="96" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="124" y="58" text-anchor="middle">B</text></g><g data-s="3"><rect x="152" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="180" y="58" text-anchor="middle">B</text></g><g data-s="4"><rect x="208" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="236" y="58" text-anchor="middle">B</text></g><g data-s="5"><rect x="264" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="292" y="58" text-anchor="middle">B</text></g><g data-s="6"><rect x="320" y="30" width="56" height="44" class="node hl"/><text class="lbl" x="348" y="58" text-anchor="middle">B</text></g><g data-s="7"><rect x="376" y="30" width="56" height="44" class="node warn"/><text class="lbl" x="404" y="58" text-anchor="middle">A</text></g><g data-s="8"><rect x="432" y="30" width="56" height="44" class="node warn"/><text class="lbl" x="460" y="58" text-anchor="middle">A</text></g><g data-s="9"><rect x="488" y="30" width="56" height="44" class="node roxo"/><text class="lbl" x="516" y="58" text-anchor="middle">R</text></g><g data-s="10"><rect x="544" y="30" width="56" height="44" class="node roxo"/><text class="lbl" x="572" y="58" text-anchor="middle">R</text></g><g data-s="11"><rect x="600" y="30" width="56" height="44" class="node roxo"/><text class="lbl" x="628" y="58" text-anchor="middle">R</text></g><text class="lbl" x="40" y="125" data-s="6" data-s-out="8">t = 6: fila de prontos → A(2) R(3)</text><text class="lbl" x="40" y="125" data-s="8" data-s-out="11">t = 8: fila de prontos → R(3)</text><text class="lbl" x="40" y="125" data-s="11">t = 11: fila de prontos → (vazia)</text><text class="lbl peq ok" x="376" y="22" text-anchor="middle" data-s="6">B acaba</text><text class="lbl peq ok" x="488" y="22" text-anchor="middle" data-s="8">A acaba</text><text class="lbl peq ok" x="656" y="22" text-anchor="middle" data-s="11">R acaba</text><text class="lbl peq muted" x="40" y="158">Entre parênteses: quanto falta. B = Backup (6), A = Alerta (2), R = Relatório (3).</text></svg><div class="tabela-rolavel"><table><tr><th>Processo</th><th>CPU</th><th>Término (= turnaround, chegou em 0)</th><th>Espera = turnaround − CPU</th></tr><tr data-s="12"><td>Backup</td><td>6</td><td>6</td><td>6 − 6 = 0</td></tr><tr data-s="13"><td>Alerta</td><td>2</td><td>8</td><td>8 − 2 = 6</td></tr><tr data-s="14"><td>Relatório</td><td>3</td><td>11</td><td>11 − 3 = 8</td></tr></table></div><p data-s="15"><b>Espera média</b> = (0 + 6 + 8) / 3 = 4,67 · <b>turnaround médio</b> = (6 + 8 + 11) / 3 = 8,33 · <b>trocas de contexto</b> = 2</p>`,
      notas: "Com fatia maior ou igual ao maior tempo de CPU, ninguém é interrompido: o circular se comporta exatamente como FIFO. O Alerta espera o Backup inteiro e só termina em t = 8." },
    { titulo: "Comparando",
      html: `<div class="tabela-rolavel"><table><tr><th>Política</th><th>Alerta termina em</th><th>Espera média</th><th>Turnaround médio</th><th>Trocas</th></tr><tr data-s="1"><td>Circular, fatia 1</td><td>5</td><td>4,33</td><td>8</td><td>8</td></tr><tr data-s="2"><td>Circular, fatia 4</td><td>6</td><td>5</td><td>8,67</td><td>3</td></tr><tr data-s="3"><td>Circular, fatia 6 (= FIFO)</td><td>8</td><td>4,67</td><td>8,33</td><td>2</td></tr><tr data-s="4"><td>SJF (A, R, B)</td><td>2</td><td>2,33</td><td>6</td><td>2</td></tr></table></div><ul><li data-s="5">A espera média <b>não</b> cai sempre que a fatia cresce (4,33 → 5 → 4,67).</li><li data-s="6">Fatia pequena demais: só troca de contexto. Grande demais: vira FIFO.</li><li data-s="7">SJF dá a menor espera média, mas exige saber o tempo de CPU de antemão.</li></ul>`,
      notas: "Ponto de prova: a escolha da fatia é um compromisso entre tempo de resposta (fatia pequena) e custo de trocas (fatia grande). No módulo do TAPI, o Alerta tem prazo: em vez de depender da fatia, o certo é dar a ele prioridade maior (preempção por prioridade)." }
  ]
});
window.DATA.arquitetura.decks.push({
  id: "arq-d-corrida", titulo: "Condição de corrida no contador atrasos (e o mutex)", semana: 3, topico: "Condição de corrida",
  descricao: "O Caso 2 do piloto do Seu Antônio: duas threads incrementam o mesmo contador, a intercalação perde um atraso, e o mutex conserta.",
  css: `.corrida tr.ruim td { background: var(--err-bg); } .corrida tr.bom td { background: var(--ok-bg); } .corrida tr.esp td { background: var(--warn-bg); }`,
  slides: [
    { titulo: "O código da versão 2",
      html: `<pre><code>int atrasos = 0;              // um só, global
void *rotina(void *r) {
    ...
    if (passou_do_prazo(r))
        atrasos = atrasos + 1;   // LOAD, ADD, STORE
    ...
}
nova_thread(rotina, &amp;vestir);
nova_thread(rotina, &amp;remedio);</code></pre><p data-s="1">Na quarta-feira, às 08:02:00, as duas rotinas passaram do prazo <b>no mesmo segundo</b>. Antes disso, <code>atrasos</code> = 3.</p><p data-s="2">A placa roda Linux com <b>4 núcleos</b>: as duas threads podem executar ao mesmo tempo, de verdade.</p>`,
      notas: "Uma linha de C vira três instruções de máquina: LOAD (copia da memória para um registrador da thread), ADD (soma no registrador; a memória não muda) e STORE (grava de volta). Cada thread tem seus próprios registradores." },
    { titulo: "Se uma terminar antes da outra começar",
      html: `<div class="corrida"><div class="tabela-rolavel"><table><tr><th>#</th><th>Thread</th><th>Instrução</th><th>atrasos (memória)</th><th>R da vestir</th><th>R da remédio</th></tr><tr data-s="1"><td>1</td><td>vestir</td><td class="mono">LOAD atrasos, R</td><td><b>3</b></td><td>3</td><td>*</td></tr><tr data-s="2"><td>2</td><td>vestir</td><td class="mono">ADD 1, R</td><td><b>3</b></td><td>4</td><td>*</td></tr><tr data-s="3" data-s-cls="3:bom"><td>3</td><td>vestir</td><td class="mono">STORE R, atrasos</td><td><b>4</b></td><td>4</td><td>*</td></tr><tr data-s="4"><td>4</td><td>remédio</td><td class="mono">LOAD atrasos, R</td><td><b>4</b></td><td>*</td><td>4</td></tr><tr data-s="5"><td>5</td><td>remédio</td><td class="mono">ADD 1, R</td><td><b>4</b></td><td>*</td><td>5</td></tr><tr data-s="6" data-s-cls="6:bom"><td>6</td><td>remédio</td><td class="mono">STORE R, atrasos</td><td><b>5</b></td><td>*</td><td>5</td></tr></table></div><p data-s="6">Uma depois da outra: 3 → 4 → 5. <b>Certo.</b></p></div>`,
      notas: "Sem sobreposição, tudo certo. É o que aconteceu nos 50 testes de bancada da equipe, que rodaram só a rotina de vestir: com uma thread só, não há com quem disputar." },
    { titulo: "A intercalação que perde um atraso",
      html: `<div class="corrida"><div class="tabela-rolavel"><table><tr><th>#</th><th>Thread</th><th>Instrução</th><th>atrasos (memória)</th><th>R da vestir</th><th>R da remédio</th></tr><tr data-s="1"><td>1</td><td>vestir</td><td class="mono">LOAD atrasos, R</td><td><b>3</b></td><td>3</td><td>*</td></tr><tr data-s="2" data-s-cls="2:ruim"><td>2</td><td>remédio</td><td class="mono">LOAD atrasos, R</td><td><b>3</b></td><td>3</td><td>3</td></tr><tr data-s="3"><td>3</td><td>vestir</td><td class="mono">ADD 1, R</td><td><b>3</b></td><td>4</td><td>3</td></tr><tr data-s="4"><td>4</td><td>remédio</td><td class="mono">ADD 1, R</td><td><b>3</b></td><td>4</td><td>4</td></tr><tr data-s="5"><td>5</td><td>vestir</td><td class="mono">STORE R, atrasos</td><td><b>4</b></td><td>4</td><td>4</td></tr><tr data-s="6" data-s-cls="6:ruim"><td>6</td><td>remédio</td><td class="mono">STORE R, atrasos</td><td><b>4</b></td><td>4</td><td>4</td></tr></table></div><p data-s="6" class="pill err">Final: atrasos = 4. Deveria ser 5. O STORE da remédio gravou 4 por cima do 4 da vestir.</p><p data-s="6">No log: duas linhas <code>atraso total=4</code> no mesmo segundo.</p></div>`,
      notas: "As duas leem 3 antes de qualquer uma gravar. Cada uma soma 1 no seu registrador e grava 4. Uma soma apagou a outra, sem erro nenhum. Este é o mesmo padrão do exemplo X = 2 do livro e das doses do remédio." },
    { titulo: "Por que o teste não pegou",
      html: `<ul><li data-s="1">Das <b>20</b> intercalações possíveis das 6 instruções, só <b>2</b> dão 5 (uma thread inteira antes da outra). As outras 18 dão 4.</li><li data-s="2">Mas, na prática, as duas threads quase nunca chegam ao incremento no mesmo instante: o erro é <b>raro</b>, e por isso é traiçoeiro.</li><li data-s="3">O teste rodou <b>uma</b> rotina por vez: nunca houve duas threads no trecho.</li><li data-s="4">"Rodei 50 vezes e deu certo" não prova ausência de corrida. No Therac-25, condições de corrida estão entre as causas de seis acidentes.</li></ul><p data-s="5" class="destaque">O trecho LOAD-ADD-STORE de atrasos é a região crítica.</p>`,
      notas: "Contar intercalações não dá a probabilidade real (as threads não se intercalam ao acaso), mas mostra que, quando há sobreposição, quase todas as ordens erram. Para testar, rode as duas rotinas juntas, muitas vezes, de preferência forçando a coincidência." },
    { titulo: "O conserto: mutex na região crítica",
      html: `<pre><code>pthread_mutex_lock(&amp;m);
atrasos = atrasos + 1;
pthread_mutex_unlock(&amp;m);</code></pre><div class="corrida"><div class="tabela-rolavel"><table><tr><th>#</th><th>Thread</th><th>Instrução</th><th>atrasos (memória)</th><th>R da vestir</th><th>R da remédio</th></tr><tr data-s="1" data-s-cls="1:bom"><td>1</td><td>vestir</td><td class="mono">lock(m) → consegue</td><td><b>3</b></td><td></td><td></td></tr><tr data-s="2"><td>2</td><td>vestir</td><td class="mono">LOAD atrasos, R</td><td><b>3</b></td><td>3</td><td></td></tr><tr data-s="3" data-s-cls="3:esp"><td>3</td><td>remédio</td><td class="mono">lock(m) → <b>bloqueia</b> (espera)</td><td><b>3</b></td><td>3</td><td></td></tr><tr data-s="4"><td>4</td><td>vestir</td><td class="mono">ADD 1, R</td><td><b>3</b></td><td>4</td><td></td></tr><tr data-s="5"><td>5</td><td>vestir</td><td class="mono">STORE R, atrasos</td><td><b>4</b></td><td>4</td><td></td></tr><tr data-s="6" data-s-cls="6:bom"><td>6</td><td>vestir</td><td class="mono">unlock(m) → acorda a remédio</td><td><b>4</b></td><td></td><td></td></tr><tr data-s="7"><td>7</td><td>remédio</td><td class="mono">LOAD atrasos, R</td><td><b>4</b></td><td></td><td>4</td></tr><tr data-s="8"><td>8</td><td>remédio</td><td class="mono">ADD 1, R</td><td><b>4</b></td><td></td><td>5</td></tr><tr data-s="9"><td>9</td><td>remédio</td><td class="mono">STORE R, atrasos</td><td><b>5</b></td><td></td><td>5</td></tr><tr data-s="10" data-s-cls="10:bom"><td>10</td><td>remédio</td><td class="mono">unlock(m)</td><td><b>5</b></td><td></td><td></td></tr></table></div><p data-s="10" class="pill ok">Final: atrasos = 5. A remédio só lê depois que a vestir gravou.</p></div>`,
      notas: "Com o mutex, a remédio tenta entrar enquanto a vestir está dentro e é bloqueada (vai para espera, sem gastar CPU). Quando a vestir faz unlock, a remédio acorda, lê 4 e grava 5. O mutex tem dono: só a vestir, que travou, pode destravar." },
    { titulo: "Alternativas e custo",
      html: `<div class="tabela-rolavel"><table><tr><th>Opção</th><th>Como</th><th>Custo medido (ns por incremento, 1 thread)</th></tr><tr data-s="1"><td>Instrução atômica</td><td><code>atomic_fetch_add(&amp;atrasos, 1)</code> → <code>lock incl</code> no x86</td><td>8,4</td></tr><tr data-s="2"><td>Mutex (POSIX)</td><td>lock / incremento / unlock</td><td>22</td></tr><tr data-s="3"><td>Semáforo binário (valor inicial 1)</td><td>DOWN / incremento / UP</td><td>23</td></tr><tr data-s="4"><td>Sem proteção (errado)</td><td>como na versão 2</td><td>2,4, e perde de 43% a 49% com 2 núcleos</td></tr></table></div><p data-s="5">Para um contador simples, a atômica é a escolha mais barata. Para várias linhas (atualizar contador <b>e</b> gravar o log juntos), mutex.</p>`,
      notas: "Números medidos pelo professor no Xeon (semana 4). Proteger custa poucos nanossegundos sem disputa; o que não pode é ficar sem proteção." }
  ]
});
window.DATA.arquitetura.decks.push({
  id: "arq-d-banqueiro", titulo: "Algoritmo do banqueiro: estado seguro passo a passo", semana: 4, topico: "Deadlock",
  descricao: "As 12 conexões do servidor de rotinas: verificar se o estado é seguro e decidir se um pedido pode ser atendido agora.",
  css: `.banq tr.fim td { background: var(--ok-bg); } .banq tr.trav td { background: var(--err-bg); } .banq tr.vez td { background: var(--accent-bg); }`,
  slides: [
    { titulo: "O estado atual",
      html: `<div class="tabela-rolavel banq"><table><tr><th>Processo</th><th>Máximo</th><th>Está com</th><th>Necessidade (máx − está com)</th></tr><tr><td>P1</td><td>10</td><td>5</td><td><span data-s="2">5</span></td></tr><tr><td>P2</td><td>4</td><td>2</td><td><span data-s="2">2</span></td></tr><tr><td>P3</td><td>9</td><td>2</td><td><span data-s="2">7</span></td></tr></table></div><p data-s="1" class="pl">Livres = 12 − (5 + 2 + 2) = <span class="grande-num">3</span></p><p data-s="3">Pergunta do banqueiro: existe <b>alguma ordem</b> em que cada processo consiga o que ainda pode pedir, termine e devolva tudo?</p>`,
      notas: "O servidor que recebe rotinas da IDE tem 12 conexões com o banco. Cada processo declarou antes o máximo que vai usar (é a exigência do banqueiro). Necessidade = máximo − o que já tem." },
    { titulo: "Procurando uma ordem segura",
      html: `<div class="tabela-rolavel banq"><table><tr><th>Processo</th><th>Máximo</th><th>Está com</th><th>Necessidade (máx − está com)</th></tr><tr data-s-cls="3:vez 4:-vez 4:fim"><td>P1</td><td>10</td><td>5</td><td>5</td></tr><tr data-s-cls="1:vez 2:-vez 2:fim"><td>P2</td><td>4</td><td>2</td><td>2</td></tr><tr data-s-cls="5:vez 6:-vez 6:fim"><td>P3</td><td>9</td><td>2</td><td>7</td></tr></table></div><ol class="passos"><li data-s="1">Livres 3: P2 precisa de 2 ≤ 3. Atende.</li><li data-s="2">P2 termina e devolve 4 → livres = 3 − 2 + 4 = <b>5</b>.</li><li data-s="3">P1 precisa de 5 ≤ 5. Atende.</li><li data-s="4">P1 termina e devolve 10 → livres = <b>10</b>.</li><li data-s="5">P3 precisa de 7 ≤ 10. Atende.</li><li data-s="6">P3 termina → livres = 12. <b>Ordem segura: P2, P1, P3.</b> Estado seguro.</li></ol>`,
      notas: "Atalho útil: quando um processo termina, os livres aumentam exatamente o que ele já tinha (livres + está com). P2: 3 + 2 = 5. P1: 5 + 5 = 10. P3: 10 + 2 = 12." },
    { titulo: "P3 pede mais 1 conexão",
      html: `<div class="tabela-rolavel banq"><table><tr><th>Processo</th><th>Máximo</th><th>Está com</th><th>Necessidade (máx − está com)</th></tr><tr data-s-cls="4:trav"><td>P1</td><td>10</td><td>5</td><td>5</td></tr><tr data-s-cls="2:vez 3:-vez 3:fim"><td>P2</td><td>4</td><td>2</td><td>2</td></tr><tr data-s-cls="5:trav"><td>P3</td><td>9</td><td>2 → <b>3</b></td><td>7 → <b>6</b></td></tr></table></div><ol class="passos"><li data-s="1">Simula o atendimento: livres = 3 − 1 = <b>2</b>.</li><li data-s="2">P2 precisa de 2 ≤ 2. Atende.</li><li data-s="3">P2 termina → livres = 2 + 2 = <b>4</b>.</li><li data-s="4">P1 precisa de 5 &gt; 4. Não dá.</li><li data-s="5">P3 precisa de 6 &gt; 4. Não dá.</li><li data-s="6"><b>Nenhuma ordem garante o fim: estado inseguro.</b> O banqueiro <b>não</b> atende agora; P3 espera.</li></ol>`,
      notas: "O banqueiro finge que atendeu e testa se o estado resultante continua seguro. Se não continua, desfaz a simulação e põe o processo para esperar. Note que o pedido cabia nos livres (1 ≤ 3): caber não basta." },
    { titulo: "Inseguro não é deadlock",
      html: `<ul><li data-s="1"><b>Inseguro</b>: o sistema perdeu a <b>garantia</b> de que todos terminam. Pode ser que P1 nem chegue a pedir o máximo, e tudo termine bem.</li><li data-s="2"><b>Deadlock</b>: já há processos esperando uns pelos outros para sempre.</li><li data-s="3">Seguro ⇒ sem deadlock. Inseguro ⇒ <i>talvez</i> deadlock.</li><li data-s="4">Preço do banqueiro: exige o máximo de cada processo antes, um número fixo de processos e recursos, e pode deixar recursos ociosos por cautela.</li></ul><div class="box-dica" data-s="5">Na prova: monte a coluna de necessidade, procure quem cabe nos livres, some o que ele tinha ao terminar e repita. Para um pedido, primeiro subtraia dos livres e some no "está com", depois teste.</div>`,
      notas: "O banqueiro é evitar (decide a cada pedido), diferente de prevenir (quebrar uma condição de Coffman por construção) e de detectar e corrigir (o que o PostgreSQL faz)." }
  ]
});

// ===================== QUESTÕES · SEMANA 2 =====================
window.DATA.arquitetura.questoes.push({
  id: 'arq-q01', semana: 2, topico: 'Desempenho', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Na pulseira sensorial da ponderada, cada amostra do sensor de distância passa por quatro etapas, em sequência, no mesmo núcleo:</p>
<div class="tabela-rolavel"><table><tr><th>Etapa</th><th>Tempo por amostra</th></tr><tr><td>ler o sensor</td><td>0,5 ms</td></tr><tr><td>filtrar</td><td>2,5 ms</td></tr><tr><td>decidir a vibração</td><td>1,0 ms</td></tr><tr><td>formatar e enviar o log</td><td>2,0 ms</td></tr></table></div>
<p>O total, 6,0 ms, estoura o prazo de 5 ms. Um colega reescreve o filtro e o deixa <b>5 vezes</b> mais rápido; o resto não muda.</p>
<p>Pela Lei de Amdahl, qual é o speedup do processamento de uma amostra, e o prazo de 5 ms passa a ser cumprido?</p>`,
  alternativas: [
    `Speedup 5; a amostra passa a levar 1,2 ms e cumpre o prazo com folga.`,
    `Speedup 2,4; a amostra passa a levar 2,5 ms e cumpre o prazo.`,
    `Speedup 1,5; a amostra passa a levar 4,0 ms e cumpre o prazo.`,
    `Speedup 1,5; a amostra passa a levar 4,0 ms, mas ainda não cumpre o prazo, porque o speedup ficou abaixo de 2.`,
    `Speedup 1,71; a amostra passa a levar 3,5 ms e cumpre o prazo.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Aplicou o fator 5 ao programa inteiro. Só a fração do filtro (2,5 de 6,0 ms) melhorou; o resto continua custando 3,5 ms.`,
    `Errada. 6,0 / 2,5 = 2,4 trata o filtro como se fosse o tempo novo inteiro. O tempo novo é 3,5 + 2,5/5 = 4,0 ms.`,
    `Correta. F = 2,5/6 ≈ 0,417 e S = 5: speedup = 1 / (0,583 + 0,083) = 1,5. Tempo novo = 3,5 + 0,5 = 4,0 ms ≤ 5 ms.`,
    `Errada. A conta está certa, mas a conclusão não: o critério é o tempo absoluto (4,0 ms ≤ 5 ms), não o speedup chegar a 2.`,
    `Errada. 1,71 = 1/(1 − F) é o teto de Amdahl, com o filtro infinitamente rápido (tempo 3,5 ms). Com S = 5 o filtro ainda custa 0,5 ms.`
  ],
  comentario: 'Amdahl: Speedup = 1 / ((1 − F) + F/S). Faça também a conta direta do tempo novo: (parte que não melhorou) + (parte que melhorou)/S. Repare que a solução do resumo da ponderada é outra (tirar o log do caminho crítico), e as duas podem ser combinadas.'
}, {
  id: 'arq-q02', semana: 2, topico: 'Desempenho', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe compara dois processadores para rodar o compilador da DSL do TAPI, compilando a mesma rotina de teste. Cada processador tem uma ISA diferente, e o compilador foi gerado para cada uma:</p>
<div class="tabela-rolavel"><table><tr><th></th><th>Clock</th><th>Instruções executadas (IC)</th><th>CPI médio</th></tr><tr><td>Processador X</td><td>3 GHz</td><td>1,2 × 10<sup>9</sup></td><td>2,0</td></tr><tr><td>Processador Y</td><td>2 GHz</td><td>1,0 × 10<sup>9</sup></td><td>1,5</td></tr></table></div>
<p>Qual processador termina antes, e com que tempos de CPU?</p>`,
  alternativas: [
    `X, porque tem o clock 1,5 vez maior: 0,8 s contra 1,2 s.`,
    `Y: 0,75 s contra 0,80 s de X.`,
    `X: 0,40 s contra 0,50 s de Y.`,
    `Empatam, porque o clock maior de X compensa exatamente o CPI maior.`,
    `Y: 0,50 s contra 0,80 s de X, porque executa menos instruções.`
  ],
  correta: 1,
  comentarios: [
    `Errada. É a armadilha do clock. O tempo depende de IC × CPI / f; o 1,2 s não sai de conta nenhuma dos dados.`,
    `Correta. X: 1,2×10⁹ × 2,0 / 3×10⁹ = 0,80 s. Y: 1,0×10⁹ × 1,5 / 2×10⁹ = 0,75 s. Y é cerca de 1,07 vez mais rápido, apesar do clock menor.`,
    `Errada. Dividiu IC por f e esqueceu o CPI (1,2/3 = 0,4 e 1,0/2 = 0,5). Sem o CPI a conta mede ciclos de instrução que não existem.`,
    `Errada. Não empatam: 0,80 s contra 0,75 s. A compensação seria exata só se IC × CPI / f desse o mesmo valor nos dois.`,
    `Errada. Usou só IC / f para Y (1,0/2 = 0,5) e a conta completa para X. É preciso aplicar IC × CPI / f aos dois.`
  ],
  comentario: 'Tempo = IC × CPI × T_clock = IC × CPI / f. Outra ISA muda o IC e o CPI; por isso comparar pelo clock engana. Para o Hennessy, a medida confiável é o tempo de execução de programas reais.'
}, {
  id: 'arq-q03', semana: 2, topico: 'Hierarquia de memória e cache', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>O módulo de controle do TAPI roda o laço do interpretador a partir da cache de 16 KB do RP2040 (XIP: o programa fica numa flash externa). Sobre hierarquia de memória e cache, avalie as afirmativas.</p>
<p>I. A taxa de falta cai quando o laço do interpretador cabe inteiro na cache, porque o laço repete as mesmas instruções o tempo todo: é a localidade temporal.</p>
<p>II. Numa cache write-back, a escrita vai só para a cache; a memória recebe o dado quando o bloco sai, e o bit sujo (dirty) indica quais blocos precisam ser gravados.</p>
<p>III. O tempo médio de acesso é AMAT = taxa de falta × penalidade de falta, pois quem acerta na cache não paga tempo nenhum.</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: [
    `I e II, apenas.`,
    `I, apenas.`,
    `II e III, apenas.`,
    `I e III, apenas.`,
    `I, II e III.`
  ],
  correta: 0,
  comentarios: [
    `Correta. I descreve a localidade temporal (o exemplo do slide: falta cai de 4% para 0,2% com o laço aquecido) e II descreve o write-back. III é a armadilha do AMAT.`,
    `Errada. II também está certa: write-back escreve só na cache e usa o dirty bit para gravar na memória quando o bloco é substituído.`,
    `Errada. I está certa, e III está errada: todo acesso paga o tempo de acerto.`,
    `Errada. III é exatamente a armadilha listada nos slides: AMAT = tempo de acerto + taxa de falta × penalidade.`,
    `Errada. III esquece o tempo de acerto, que todo acesso paga, inclusive os que faltam.`
  ],
  comentario: 'Localidade temporal: o que foi usado agora tende a ser usado de novo. Espacial: os vizinhos também. AMAT sempre começa pelo tempo de acerto.'
}, {
  id: 'arq-q04', semana: 2, topico: 'Hierarquia de memória e cache', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um processador tem dois níveis de cache, com os valores abaixo (em ciclos):</p>
<div class="tabela-rolavel"><table><tr><th>Nível</th><th>Tempo de acerto</th><th>Taxa de falta</th></tr><tr><td>L1</td><td>1</td><td>5%</td></tr><tr><td>L2</td><td>10</td><td>20% (dos acessos que chegam à L2)</td></tr><tr><td>Memória principal</td><td colspan="2">penalidade de falta da L2: 100</td></tr></table></div>
<p>Qual é o tempo médio de acesso à memória (AMAT)?</p>`,
  alternativas: [
    `1,5 ciclo.`,
    `2,0 ciclos.`,
    `21,5 ciclos.`,
    `1,1 ciclo.`,
    `2,5 ciclos.`
  ],
  correta: 4,
  comentarios: [
    `Errada. 1 + 0,05 × 10 = 1,5 esquece que 20% dos acessos que chegam à L2 também faltam e vão à memória. (Também dá 1,5 quem calcula 0,05 × 30 e esquece o acerto da L1.)`,
    `Errada. 1 + 0,05 × 0,2 × 100 = 2,0 esquece o tempo de acerto da L2, que todo acesso que chega lá paga.`,
    `Errada. 1 + 0,05 × 10 + 0,2 × 100 aplica a taxa de falta da L2 a todos os acessos, como se ela fosse global. Ela é local: só vale para os 5% que chegam à L2.`,
    `Errada. Não sai dos dados; lembra o AMAT da XIP do exercício dos slides, com outros números.`,
    `Correta. AMAT = t_L1 + m_L1 × (t_L2 + m_L2 × penalidade_L2) = 1 + 0,05 × (10 + 0,2 × 100) = 1 + 0,05 × 30 = 2,5 ciclos.`
  ],
  comentario: 'Com dois níveis, a penalidade de falta da L1 é o AMAT da L2: t_L2 + m_L2 × penalidade_L2. Resolva de dentro para fora.'
});

window.DATA.arquitetura.questoes.push({
  id: 'arq-q05', semana: 2, topico: 'Pipeline', dificuldade: 'fácil', formato: 'assercao-razao', correta: 3,
  enunciado: `<p>A equipe do TAPI troca o núcleo do módulo de controle por um com pipeline clássico de 5 estágios (IF, ID, EX, MEM, WB), no mesmo clock. Um integrante afirma:</p>
<p>I. Com o pipeline de 5 estágios, cada instrução do interpretador passa a ser executada 5 vezes mais rápido do que no núcleo sem pipeline.</p>
<p>PORQUE</p>
<p>II. No pipeline, a cada ciclo cada estágio trabalha numa instrução diferente, de modo que, em regime, uma instrução termina por ciclo.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  comentarios: [
    `Errada. I é falsa, então não pode ser justificada por II.`,
    `Errada. I é falsa: a latência de cada instrução não cai (continua passando pelos 5 estágios e até sobe um pouco, pelos registradores entre estágios).`,
    `Errada. É o contrário: I é falsa e II é verdadeira.`,
    `Correta. I é a armadilha do slide: o pipeline não encurta a instrução. II descreve corretamente o que ele faz: aumenta a vazão para uma instrução terminada por ciclo (k + N − 1 ciclos para N instruções).`,
    `Errada. II é verdadeira: é a própria definição de pipeline como linha de montagem.`
  ],
  comentario: 'Pipeline aumenta a vazão, não reduz a latência. O ganho ideal sobre a versão sem pipeline tende à profundidade (N × k contra k + N − 1), e bolhas e desvios comem parte disso.'
}, {
  id: 'arq-q06', semana: 2, topico: 'Pipeline', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>O interpretador da rotina roda num pipeline de 5 estágios (IF, ID, EX, MEM, WB) <b>com adiantamento</b> (o valor da ULA passa direto para a instrução seguinte; o de um load só existe no fim do MEM). Considere o trecho:</p>
<pre><code>1  lw   t0, 0(a0)      # código da instrução da rotina
2  add  t1, t0, t2     # soma a base da tabela
3  lw   t3, 4(a0)      # operando (dispositivo)
4  sub  t4, t3, t1
5  sw   t4, 8(a0)</code></pre>
<p>Quantos ciclos o trecho leva, do primeiro IF ao último WB? E se a instrução 3 for movida para logo depois da 1 (sem mudar o resultado), quantos ciclos passa a levar?</p>`,
  alternativas: [
    `9 ciclos; a reordenação não muda nada, porque o adiantamento já elimina todas as bolhas.`,
    `11 ciclos; reordenado, 9 ciclos.`,
    `13 ciclos; reordenado, 9 ciclos.`,
    `11 ciclos; reordenado, 10 ciclos, porque a dependência entre a add e a sub, agora vizinhas, ainda custa 1 bolha.`,
    `10 ciclos; reordenado, 9 ciclos.`
  ],
  correta: 1,
  comentarios: [
    `Errada. O adiantamento não elimina a bolha load-use: o dado do lw só existe no fim do MEM, e quem usa logo em seguida espera 1 ciclo. Aqui isso acontece duas vezes (1→2 em t0 e 3→4 em t3).`,
    `Correta. Sem bolhas seriam 5 + (5 − 1) = 9 ciclos; há duas bolhas load-use (1→2 e 3→4), total 11. Reordenado (1, 3, 2, 4, 5), cada load tem uma instrução entre ele e o uso, e a add→sub é ULA→ULA, resolvida pelo adiantamento: 9 ciclos.`,
    `Errada. Contou 2 bolhas por load-use, que é o custo sem adiantamento. Com adiantamento, o load-use custa 1 bolha.`,
    `Errada. ULA→ULA com adiantamento não gera bolha: o resultado sai da ULA direto para a entrada da instrução seguinte.`,
    `Errada. Viu só uma das duas dependências load-use. A 3→4 (t3) também é load seguido de uso imediato.`
  ],
  comentario: 'Monte a tabela: EX(i) ≥ EX(i−1) + 1; se i usa o resultado de um load imediatamente anterior, EX(i) ≥ EX(load) + 2. Total = 5 + (N − 1) + bolhas. A reordenação é válida porque a lw t3 não lê nem escreve t0, t1 ou t2.'
}, {
  id: 'arq-q07', semana: 2, topico: 'Dependências e previsão de desvio', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>No laço do interpretador do módulo, 20% das instruções executadas são desvios. O pipeline perde 3 ciclos a cada desvio mal resolvido. Sem previsor, o pipeline para os 3 ciclos em <b>todo</b> desvio. Com um previsor de 2 bits, a taxa de acerto é de 90%. Considere CPI ideal = 1 e que acertar a previsão não custa nada.</p>
<p>Qual é o CPI com o previsor, o ganho em relação a não ter previsor e o efeito de trocar por um previsor que acerta 95%?</p>`,
  alternativas: [
    `CPI = 1,06; ganho ≈ 1,51; com 95% de acerto o ganho dobra de novo, porque a taxa de erro cai pela metade.`,
    `CPI = 1,6; ganho ≈ 1,51; com 95% o CPI cai para 1,3.`,
    `CPI = 1,54; ganho ≈ 1,04; com 95% o CPI cai para 1,57.`,
    `CPI = 1,06; ganho de 6%; com 95% o ganho sobe para 3%.`,
    `CPI = 1,06; ganho ≈ 1,51; ir de 90% para 95% acelera só ≈ 1,03 vez, pois mexe apenas nos erros que sobraram.`
  ],
  correta: 4,
  comentarios: [
    `Errada. Primeira parte certa, conclusão errada: com 95%, CPI = 1 + 0,2 × 0,05 × 3 = 1,03, e 1,06/1,03 ≈ 1,03. Reduzir pela metade os erros que restam rende pouco.`,
    `Errada. 1,6 é o CPI sem previsor (1 + 0,2 × 3), não com ele.`,
    `Errada. 1 + 0,2 × 0,9 × 3 = 1,54 usou a taxa de acerto no lugar da taxa de erro. A penalidade é paga quando erra (10%).`,
    `Errada. Leu o CPI como se fosse o ganho. O ganho é a razão dos CPIs: 1,6 / 1,06 ≈ 1,51.`,
    `Correta. Com previsor: CPI = 1 + 0,2 × 0,10 × 3 = 1,06. Sem previsor: 1,6. Ganho = 1,6/1,06 ≈ 1,51. Com 95%: CPI = 1,03 e 1,06/1,03 ≈ 1,03: retorno decrescente.`
  ],
  comentario: 'CPI = 1 + f_desvio × taxa de erro × penalidade. O primeiro previsor tira a maior parte das bolhas; o seguinte só mexe no que sobrou. E um pipeline mais fundo aumenta a penalidade.'
}, {
  id: 'arq-q08', semana: 2, topico: 'Dependências e previsão de desvio', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Um núcleo superescalar fora de ordem, com renomeação de registradores, executa o trecho:</p>
<pre><code>1  lw    t0, 0(a0)
2  add   t1, t0, t2
3  addi  t0, a1, 4
4  sub   t3, t1, t0</code></pre>
<p>Sobre as dependências entre as instruções, assinale a alternativa correta.</p>`,
  alternativas: [
    `Entre a 2 e a 3 há uma antidependência (WAR) em t0; com a renomeação, a 3 escreve num registrador físico novo e pode executar antes da 2.`,
    `Entre a 2 e a 3 há uma dependência verdadeira (RAW) em t0, que a renomeação não elimina: a 3 só pode executar depois da 2.`,
    `Entre a 2 e a 3 há uma dependência de saída (WAW) em t0, porque as duas usam t0.`,
    `Entre a 2 e a 3 há WAR em t0, mas só o adiantamento a resolve; a renomeação trata apenas RAW.`,
    `Entre a 3 e a 4 há WAR em t0, que a renomeação elimina, permitindo executar a 4 antes da 3.`
  ],
  correta: 0,
  comentarios: [
    `Correta. A 2 lê t0 e a 3 escreve t0: WAR, dependência de nome. Nenhum valor passa da 2 para a 3; com t0 da 3 renomeado (P novo), a 3 fica livre e pode ir antes.`,
    `Errada. RAW seria a 3 ler um valor que a 2 escreve. A 2 escreve t1, e a 3 não lê t1. Sobre t0, a 2 lê e a 3 escreve: WAR.`,
    `Errada. WAW é quando as duas escrevem o mesmo registrador. A 2 só lê t0. Há WAW em t0, sim, mas entre a 1 e a 3.`,
    `Errada. É o contrário: renomeação elimina WAR e WAW (dependências de nome); RAW é dependência verdadeira, que nenhuma renomeação elimina.`,
    `Errada. A 4 lê o t0 que a 3 escreve: é RAW (verdadeira). A 4 precisa esperar a 3.`
  ],
  comentario: 'Pergunte sempre: algum valor passa de uma para a outra? Se sim, RAW (verdadeira). Se só o nome se repete, WAR ou WAW, e a renomeação resolve. RAW aqui: 1→2 (t0), 2→4 (t1), 3→4 (t0). WAW: 1→3 (t0). WAR: 2→3 (t0).'
});

window.DATA.arquitetura.questoes.push({
  id: 'arq-q09', semana: 2, topico: 'Paralelismo', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Ao escolher o hardware do módulo de controle, a equipe discute arquitetura e tendências de desempenho. Avalie as afirmativas.</p>
<p>I. O Arduino Uno (ATmega328P) segue a arquitetura Harvard: só executa instruções que estão na flash, e os dados ficam na SRAM. Por isso uma rotina guardada como bytecode na EEPROM precisa de um interpretador, que está na flash, para ser executada.</p>
<p>II. Na taxonomia de Flynn, uma GPU é classificada como MISD, pois muitos núcleos aplicam instruções diferentes ao mesmo dado.</p>
<p>III. A frequência dos processadores parou de subir perto de 2005 porque a tensão parou de cair (fim do escalonamento de Dennard) e a potência dinâmica cresce com V² × f; desde então o ganho vem sobretudo de paralelismo.</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: [
    `I, apenas.`,
    `II, apenas.`,
    `I e III, apenas.`,
    `II e III, apenas.`,
    `I, II e III.`
  ],
  correta: 2,
  comentarios: [
    `Errada. III também está certa: é a leitura do gráfico de 50 anos dos slides (transistores sobem, frequência para, núcleos sobem).`,
    `Errada. II é falsa: GPU é SIMD (uma instrução sobre muitos dados). MISD não tem processador comercial.`,
    `Correta. I: AVR é Harvard e só executa da flash, então a rotina em EEPROM é dado e precisa do interpretador. III: fim do Dennard, potência ∝ V² × f, ganho vem de paralelismo. II confunde SIMD com MISD.`,
    `Errada. I está certa e II está errada (GPU é SIMD, não MISD).`,
    `Errada. II é falsa: na taxonomia de Flynn, vetores, SSE/AVX e GPUs são SIMD; vários núcleos com programas próprios são MIMD.`
  ],
  comentario: 'Flynn: SISD (uniprocessador), SIMD (vetores, GPUs), MISD (nenhum comercial), MIMD (multinúcleo, clusters). Harvard separa instruções e dados; os chips reais usam Harvard modificada (L1-I e L1-D separadas, resto unificado).'
});

// ===================== QUESTÕES · SEMANA 3 =====================
window.DATA.arquitetura.questoes.push({
  id: 'arq-q10', semana: 3, topico: 'Processos', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>No módulo de controle do TAPI, o processo do <b>alerta</b> já está na fila de prontos. Acontecem, em ordem, os eventos:</p>
<ol class="passos"><li>O escalonador escolhe o alerta, que acende a luz da meia.</li><li>O processo do botão, de prioridade maior, fica pronto e toma o processador.</li><li>O alerta, escolhido de novo, pede para dormir até o botão ser apertado ou passarem 60 s.</li><li>A pessoa aperta o botão.</li></ol>
<p>Qual é o estado do alerta logo depois de cada evento (1, 2, 3 e 4)?</p>`,
  alternativas: [
    `Execução, espera, espera, execução.`,
    `Execução, pronto, espera, execução.`,
    `Execução, espera, pronto, pronto.`,
    `Execução, pronto, espera, pronto.`,
    `Pronto, pronto, espera, pronto.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Ao perder o processador por preempção, o alerta não espera evento nenhum: só falta o processador, então vai para pronto. E o botão o leva para pronto, não direto para execução.`,
    `Errada. Os três primeiros estão certos, mas o evento (o botão) leva de espera para pronto. Quem decide quando ele volta a executar é o escalonador.`,
    `Errada. Trocou os estados: preempção leva a pronto; pedir para dormir até um evento leva a espera.`,
    `Correta. 1: escolhido → execução. 2: preempção por prioridade → pronto (o sistema o tirou). 3: pede para esperar um evento → espera (saída voluntária). 4: o evento acontece → pronto.`,
    `Errada. No evento 1 o escalonador escolheu o alerta: ele está em execução.`
  ],
  comentario: 'Pronto: só falta o processador. Espera: falta um evento (E/S, tempo, recurso). Não existe transição espera → execução: quem acorda vai para pronto.'
}, {
  id: 'arq-q11', semana: 3, topico: 'Condição de corrida', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Duas threads do servidor do TAPI dividem a variável X, que começa em 5. A thread A faz X := X + 3 e a thread B faz X := X × 2. Cada linha vira três instruções de máquina (LOAD, operação, STORE), e aconteceu esta intercalação:</p>
<div class="tabela-rolavel"><table><tr><th>Passo</th><th>Thread</th><th>Instrução</th></tr><tr><td>1</td><td>A</td><td>LOAD X, Ra</td></tr><tr><td>2</td><td>B</td><td>LOAD X, Rb</td></tr><tr><td>3</td><td>A</td><td>ADD 3, Ra</td></tr><tr><td>4</td><td>A</td><td>STORE Ra, X</td></tr><tr><td>5</td><td>B</td><td>MUL 2, Rb</td></tr><tr><td>6</td><td>B</td><td>STORE Rb, X</td></tr></table></div>
<p>Qual é o valor final de X e o que ele revela?</p>`,
  alternativas: [
    `10. Executando uma depois da outra, X terminaria em 16 (A antes de B) ou 13 (B antes de A); a gravação de B apagou a de A, sem erro nenhum.`,
    `16, porque A gravou primeiro e B multiplicou o valor já atualizado.`,
    `13, o mesmo que executar B antes de A, que é uma ordem válida.`,
    `8, porque a gravação de A, no passo 4, é a que vale.`,
    `10, e isso não é condição de corrida, pois cada thread executou as suas três instruções na ordem certa.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Ra = 5 e Rb = 5 (os dois leem antes de qualquer gravação). A grava 8; B grava 5 × 2 = 10 por cima. Nenhuma ordem em série dá 10: a soma de A sumiu.`,
    `Errada. B leu X no passo 2, antes de A gravar (passo 4). Ele multiplica o 5 velho que está no registrador dele, não o 8.`,
    `Errada. Em série, B antes de A daria 5 × 2 + 3 = 13. O resultado intercalado é 10, que não corresponde a nenhuma ordem em série.`,
    `Errada. O 8 de A foi sobrescrito no passo 6 pela gravação de B.`,
    `Errada. Condição de corrida é o resultado depender da intercalação entre as threads, mesmo que cada uma rode as suas instruções em ordem. É exatamente o caso.`
  ],
  comentario: 'Quem lê antes de o outro gravar opera sobre um valor velho. O trecho LOAD–operação–STORE é região crítica: só uma thread por vez pode estar nele.'
}, {
  id: 'arq-q12', semana: 3, topico: 'Threads', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O processo do módulo tem três threads: a dos botões, a do interpretador e a do aviso ao cuidador. A thread dos botões faz uma leitura <b>bloqueante</b> de 15 ms, 20 vezes por segundo. As outras duas quase sempre têm trabalho pronto.</p>
<p>(i) Com threads em modo usuário, quanto tempo, a cada segundo, as outras duas ficam paradas, mesmo prontas? (ii) E com threads em modo kernel? (iii) Num processador de 2 núcleos, quantas threads do processo podem executar ao mesmo tempo em cada modo?</p>`,
  alternativas: [
    `(i) 300 ms; (ii) 300 ms; (iii) 1 nos dois modos.`,
    `(i) 15 ms; (ii) 0; (iii) 1 em modo usuário e 2 em modo kernel.`,
    `(i) 300 ms; (ii) 0; (iii) 2 nos dois modos.`,
    `(i) 0; (ii) 0; (iii) 1 em modo usuário e 2 em modo kernel.`,
    `(i) 300 ms; (ii) 0; (iii) 1 em modo usuário e 2 em modo kernel.`
  ],
  correta: 4,
  comentarios: [
    `Errada. Em modo kernel o sistema enxerga cada thread: a dos botões bloqueia sozinha, e as outras seguem. E com 2 núcleos o modo kernel usa os dois.`,
    `Errada. 15 ms é uma leitura só; são 20 por segundo: 20 × 15 = 300 ms.`,
    `Errada. Em modo usuário o kernel só enxerga o processo, que é escalonado como uma unidade: não usa dois núcleos ao mesmo tempo.`,
    `Errada. Em modo usuário a chamada bloqueante trava o processo inteiro, porque o kernel não sabe que há outras threads.`,
    `Correta. Modo usuário: cada leitura bloqueante trava o processo todo, 20 × 15 ms = 300 ms por segundo. Modo kernel: só a thread dos botões bloqueia (0 ms). Com 2 núcleos: 1 thread por vez em modo usuário; 2 em modo kernel.`
  ],
  comentario: 'Modo usuário: rápido para criar e trocar, mas uma chamada bloqueante trava o processo e ele não usa dois núcleos. Modo kernel: robusto e paralelo, mas cada operação é uma chamada ao sistema. Linux e Windows usam 1:1; Go e Java 21 voltaram ao híbrido.'
});

window.DATA.arquitetura.questoes.push({
  id: 'arq-q13', semana: 3, topico: 'Threads', dificuldade: 'fácil', formato: 'assercao-razao', correta: 0,
  enunciado: `<p>Navegadores como o Chrome poderiam rodar cada aba como uma thread do mesmo processo, que é mais barata de criar. Considere as asserções:</p>
<p>I. O Chrome roda o conteúdo das páginas em processos separados, numa sandbox com o mínimo de permissões, aceitando pagar mais memória e mais trocas de contexto.</p>
<p>PORQUE</p>
<p>II. Cada processo tem o seu espaço de endereçamento protegido, de modo que uma página invadida fica presa no seu processo; já threads do mesmo processo dividem a memória, e uma thread invadida alcança a memória de todas.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  comentarios: [
    `Correta. I é o modelo de processos do Chrome (broker com privilégios, páginas em processos na sandbox; Site Isolation contra o Spectre). II é o motivo: o processo é uma fronteira de segurança, a thread não.`,
    `Errada. II não é um fato solto: é exatamente a razão pela qual o Chrome paga o custo extra de usar processos.`,
    `Errada. II é verdadeira: threads dividem o espaço de endereçamento, e é isso que as torna baratas e menos isoladas.`,
    `Errada. I é verdadeira: é a arquitetura descrita nos slides (sandbox do Chromium).`,
    `Errada. As duas são verdadeiras. A armadilha "thread é sempre melhor que processo" ignora o isolamento.`
  ],
  comentario: 'Thread é mais barata (criar um processo com fork custou umas 5 vezes uma thread no Xeon medido), mas divide a memória. Isolar em processos é trocar custo por segurança.'
}, {
  id: 'arq-q14', semana: 3, topico: 'Processos', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>O servidor do TAPI valida cada rotina recebida chamando um verificador externo:</p>
<pre><code>int erros = 0;                       /* variável global */
int main(void) {
    pid_t pid = fork();
    if (pid == 0) {                  /* filho */
        erros = 99;
        execlp("tapi-check", "tapi-check", "rotina.bin", NULL);
        printf("falhou\n");
        exit(1);
    } else {                         /* pai */
        int st;
        waitpid(pid, &amp;st, 0);
        printf("pai: erros = %d\n", erros);
    }
}</code></pre>
<p>Considere que <code>tapi-check</code> existe e executa normalmente. Avalie as afirmativas.</p>
<p>I. "falhou" não é impresso, porque, se o execlp dá certo, o filho troca de programa e não volta ao código seguinte.</p>
<p>II. Depois do execlp, o filho passa a ter um PID novo, diferente do que o fork devolveu ao pai.</p>
<p>III. O pai imprime "pai: erros = 0", porque o filho nasce com uma cópia do espaço de endereçamento do pai, e a alteração feita pelo filho não aparece no pai.</p>
<p>IV. Se o pai instalar um tratador de sinal, ele pode ignorar um <code>kill -9</code> recebido enquanto espera o filho.</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: [
    `I, apenas.`,
    `I e II, apenas.`,
    `I e III, apenas.`,
    `II e IV, apenas.`,
    `I, III e IV, apenas.`
  ],
  correta: 2,
  comentarios: [
    `Errada. III também está certa: depois do fork, pai e filho têm espaços de endereçamento separados.`,
    `Errada. II é falsa: o exec troca o programa e mantém o PID. Quem cria PID novo é o fork.`,
    `Correta. I: o exec bem-sucedido não retorna. III: o filho é uma cópia, com outro espaço de endereçamento; o erros = 99 dele não chega ao pai. II e IV são falsas.`,
    `Errada. As duas são falsas: o exec mantém o PID, e o SIGKILL (kill -9) não pode ser tratado nem ignorado.`,
    `Errada. IV é falsa: o processo pode tratar ou ignorar SIGINT e SIGTERM, mas não SIGKILL.`
  ],
  comentario: 'fork: o filho nasce como cópia do pai, com outro PID e outro espaço de endereçamento. exec: troca de programa e mantém o PID. wait: o pai espera e lê o código de saída. SIGKILL não se trata nem se ignora.'
});

// ===================== QUESTÕES · SEMANA 4 =====================
window.DATA.arquitetura.questoes.push({
  id: 'arq-q15', semana: 4, topico: 'Semáforos e monitores', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>No módulo de controle, a equipe vai usar semáforos em três situações:</p>
<ol class="passos"><li>Várias tarefas leem e escrevem o <b>passo atual</b> da rotina (exclusão mútua).</li><li>O interpretador dorme até a <b>interrupção do botão</b> avisar que a pessoa apertou (esperar um evento).</li><li>O módulo tem <b>2 canais de som</b>, e cada dispositivo pega um antes de tocar (contar recursos).</li></ol>
<p>Quais devem ser os valores iniciais dos semáforos das situações 1, 2 e 3, respectivamente?</p>`,
  alternativas: [
    `1, 1 e 2.`,
    `1, 0 e 2.`,
    `0, 1 e 2.`,
    `1, 0 e 1.`,
    `0, 0 e 2.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Com o semáforo do botão começando em 1, o primeiro DOWN do interpretador passaria direto, como se a pessoa já tivesse apertado.`,
    `Correta. Exclusão mútua começa em 1 (um pode entrar). Evento começa em 0 (quem faz DOWN dorme até alguém fazer UP; aqui, a interrupção). Contador começa em N = 2, o número de canais livres.`,
    `Errada. Trocou os dois primeiros: com a trava em 0, ninguém entra na região crítica; com o evento em 1, o interpretador não espera o botão.`,
    `Errada. São 2 canais iguais: o contador começa em 2. Com 1, só um dispositivo tocaria por vez.`,
    `Errada. Uma trava de exclusão mútua em 0 bloqueia a primeira tarefa que tenta entrar, e todas as outras depois dela.`
  ],
  comentario: 'O valor inicial diz para que o semáforo serve: 1 para exclusão mútua, 0 para esperar um evento, N para contar recursos. Para o botão, use semáforo e não mutex: o mutex tem dono (só quem travou destrava), e o UP aqui vem de uma interrupção.'
}, {
  id: 'arq-q16', semana: 4, topico: 'Semáforos e monitores', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O semáforo contador <code>canais</code> controla os 2 canais de som do módulo e começa em 2. Cada dispositivo faz DOWN antes de tocar e UP quando termina. Regra: se alguém faz UP e há quem espere, o primeiro da fila (ordem de chegada) acorda e fica com o canal na hora, e o valor não muda.</p>
<p>Sequência de operações: A faz DOWN; B faz DOWN; C faz DOWN; A faz UP; D faz DOWN; B faz UP; E faz DOWN; C faz UP.</p>
<p>Ao final, qual é o valor de <code>canais</code>, quem está tocando, e quantos dos três UP mudaram o valor do semáforo?</p>`,
  alternativas: [
    `canais = −1; D toca e E espera; nenhum UP mudou o valor.`,
    `canais = 2; ninguém toca, porque três UP devolveram mais canais do que os DOWN pegaram.`,
    `canais = 0; C e E tocam e D espera; um UP mudou o valor.`,
    `canais = 0; D e E tocam, ninguém espera; nenhum dos três UP mudou o valor.`,
    `canais = 1; só E toca; o UP de A subiu o valor para 1.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Neste modelo (o do livro e dos slides) o semáforo é um inteiro não negativo: um DOWN em 0 põe o processo em espera, e o valor fica em 0.`,
    `Errada. Cada UP com alguém na fila entrega o canal a quem espera, sem mexer no valor. Os canais não "sobram".`,
    `Errada. C já terminou (fez UP no fim). E a fila é por ordem de chegada: D chegou antes de E.`,
    `Correta. Valores: 1, 0, 0 (C espera), 0 (A sai, C acorda), 0 (D espera), 0 (B sai, D acorda), 0 (E espera), 0 (C sai, E acorda). Em todo UP havia alguém esperando.`,
    `Errada. Quando A faz UP, C já está esperando (fez DOWN antes): C acorda com o canal, e o valor continua 0.`
  ],
  comentario: 'Monte a tabela operação a operação: valor depois e fila de espera. UP só incrementa o valor quando a fila está vazia.'
});

window.DATA.arquitetura.questoes.push({
  id: 'arq-q17', semana: 4, topico: 'Semáforos e monitores', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Na pulseira sensorial, a thread do sensor põe cada amostra numa fila de 8 posições, e a thread do BLE tira as amostras da fila e as envia ao app. A equipe escreveu:</p>
<pre><code>/* semáforos: vagas = 8, itens = 0, trava = 1 */

void sensor(void) {             /* a cada 10 ms */
    DOWN(vagas);
    DOWN(trava);
    poe_na_fila(amostra);
    UP(trava);
    UP(itens);
}

void ble(void) {
    while (1) {
        DOWN(trava);
        DOWN(itens);
        log = tira_da_fila();
        UP(trava);
        UP(vagas);
        envia(log);
    }
}</code></pre>
<p>A pulseira liga com a fila vazia, e a thread do BLE é a primeira a executar. O que acontece?</p>`,
  alternativas: [
    `Nada de errado: o BLE dorme em DOWN(itens) até o sensor produzir a primeira amostra e então segue normalmente.`,
    `Há condição de corrida na fila, porque a trava começa em 1 e deixa as duas threads entrarem juntas.`,
    `Há espera ocupada: o BLE fica girando em DOWN(itens) e rouba processador do sensor, que atrasa mas não trava.`,
    `Só há problema quando a fila enche: o sensor fica preso em DOWN(vagas) segurando a trava, e o BLE não consegue esvaziar a fila.`,
    `Deadlock: o BLE pega a trava e dorme em DOWN(itens) segurando-a; o sensor dorme em DOWN(trava) e nunca produz. A correção é, no BLE, fazer DOWN(itens) antes de DOWN(trava).`
  ],
  correta: 4,
  comentarios: [
    `Errada. O BLE dorme em DOWN(itens) depois de já ter feito DOWN(trava): ele dorme segurando a trava, e o sensor não consegue entrar para produzir.`,
    `Errada. Uma trava que começa em 1 deixa entrar só um por vez: é o valor certo para exclusão mútua. O problema é a ordem dos DOWN, não o valor.`,
    `Errada. Semáforo não gira: DOWN num semáforo em 0 põe a thread em espera, sem gastar CPU. Espera ocupada é a do Peterson ou da test-and-set.`,
    `Errada. O sensor faz DOWN(vagas) antes de pegar a trava, então, se a fila enche, ele dorme sem segurar nada, e o BLE esvazia a fila normalmente. O lado do sensor está certo.`,
    `Correta. Posse e espera mais espera circular: BLE tem a trava e espera itens; itens só sobe quando o sensor entra, e o sensor espera a trava. Primeiro espere a condição (itens), depois pegue a trava, como o sensor já faz com vagas.`
  ],
  comentario: 'Regra do produtor-consumidor: o DOWN do contador (vagas ou itens) vem antes do DOWN da trava, e a trava fica com a thread só pelo tempo de mexer na fila. É a armadilha "basta pôr DOWN e UP": um DOWN fora do lugar trava tudo, e numa pulseira de apoio isso é falha de segurança para a pessoa.'
}, {
  id: 'arq-q18', semana: 4, topico: 'Deadlock', dificuldade: 'média', formato: 'assercao-razao', correta: 1,
  enunciado: `<p>Um grupo desenha o grafo de alocação de recursos do módulo para procurar deadlocks. Considere as asserções:</p>
<p>I. Se o grafo de alocação tem um ciclo e cada recurso do ciclo tem uma única unidade, há deadlock.</p>
<p>PORQUE</p>
<p>II. Com recursos de várias unidades, um ciclo no grafo não basta para haver deadlock: um processo fora do ciclo pode terminar e devolver uma unidade que destrava o ciclo.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  comentarios: [
    `Errada. As duas são verdadeiras, mas II fala de recursos com várias unidades e não explica I, que trata do caso de uma unidade por recurso.`,
    `Correta. I é verdadeira: com uma unidade por recurso, o ciclo é a espera circular e as quatro condições de Coffman estão presentes. II também é verdadeira (é o Exercício 2 dos slides: P3 termina e libera R2), mas trata de outro caso e não justifica I.`,
    `Errada. II é verdadeira: no exercício dos slides, com R2 de 2 unidades, há ciclo e não há deadlock.`,
    `Errada. I é verdadeira: com recursos de unidade única, ciclo no grafo equivale a deadlock.`,
    `Errada. As duas são verdadeiras. A regra "ciclo = deadlock" só falha quando algum recurso do ciclo tem mais de uma unidade.`
  ],
  comentario: 'No grafo, seta de recurso para processo: está com ele; de processo para recurso: está pedindo. Uma unidade por recurso: ciclo ⇔ deadlock. Várias unidades: ciclo é necessário, mas não suficiente.'
}, {
  id: 'arq-q19', semana: 4, topico: 'Deadlock', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>O servidor do TAPI tem 10 conexões com o banco de dados, controladas pelo algoritmo do banqueiro. Cada processo declarou o máximo que vai usar:</p>
<div class="tabela-rolavel"><table><tr><th>Processo</th><th>Máximo</th><th>Está com</th></tr><tr><td>P1</td><td>7</td><td>3</td></tr><tr><td>P2</td><td>5</td><td>2</td></tr><tr><td>P3</td><td>4</td><td>2</td></tr><tr><td>P4</td><td>6</td><td>1</td></tr></table></div>
<p>Chegam, separadamente, os pedidos abaixo. Qual deles o banqueiro atende agora?</p>`,
  alternativas: [
    `P1 pede mais 1 conexão.`,
    `P2 pede mais 1 conexão.`,
    `P3 pede mais 1 conexão.`,
    `P4 pede mais 1 conexão.`,
    `Nenhum: o estado atual já é inseguro, então o banqueiro recusa qualquer pedido.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Sobraria 1 livre; as necessidades ficariam P1 = 3, P2 = 3, P3 = 2, P4 = 5. Ninguém cabe em 1: estado inseguro, P1 espera.`,
    `Errada. Sobraria 1 livre; P2 ainda precisaria de 2 e P3 de 2. Ninguém termina: inseguro.`,
    `Correta. Livres hoje: 10 − 8 = 2. Atendendo P3: 1 livre, e P3 precisa de só mais 1, termina e devolve 4 (fica 4 livre). Aí P1 (precisa de 4) termina: 7. P2 (3): 9. P4 (5): 10. Existe ordem segura: P3, P1, P2, P4.`,
    `Errada. Sobraria 1 livre; P4 ainda precisaria de 4, e o menor pedido restante (P3) é 2. Inseguro.`,
    `Errada. O estado atual é seguro: com 2 livres, P3 termina (4 livres), depois P2 (6), P1 (9) e P4 (10).`
  ],
  comentario: 'Necessidade = máximo − está com: P1 4, P2 3, P3 2, P4 5. Para cada pedido: subtraia dos livres, some no "está com" e procure uma ordem em que todos terminam. Inseguro não é deadlock: é perder a garantia de que todos terminam.'
}, {
  id: 'arq-q20', semana: 4, topico: 'Deadlock', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>No jantar dos filósofos de Dijkstra, cinco filósofos sentam em volta de uma mesa com cinco garfos, e cada um precisa dos dois garfos ao seu lado para comer. No código ingênuo, cada um faz DOWN no garfo da esquerda e depois no da direita. Avalie as afirmativas.</p>
<p>I. Se os cinco pegam ao mesmo tempo o garfo da esquerda, ninguém come: é um deadlock.</p>
<p>II. Deixar só quatro filósofos sentarem à mesa, com um semáforo contador lugares = 4, impede que o ciclo de espera se feche.</p>
<p>III. Fazer os filósofos ímpares pegarem primeiro o garfo da esquerda e os pares, o da direita, resolve o problema porque quebra a condição de não preempção.</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: [
    `I, apenas.`,
    `III, apenas.`,
    `I e III, apenas.`,
    `I e II, apenas.`,
    `I, II e III.`
  ],
  correta: 3,
  comentarios: [
    `Errada. II também está certa: com quatro à mesa, pelo menos um consegue os dois garfos, come e libera.`,
    `Errada. III está errada no motivo, e I e II estão certas.`,
    `Errada. A ordem alternada resolve, mas quebrando a espera circular, não a não preempção: ninguém tira o garfo da mão de ninguém.`,
    `Correta. I: cada um segura um garfo e espera o do vizinho para sempre. II: com lugares = 4 o ciclo não fecha. III erra a condição quebrada: é a espera circular.`,
    `Errada. III atribui a solução à condição errada. Não preempção continua valendo na solução alternada.`
  ],
  comentario: 'As três soluções dos slides: (a) só quatro à mesa (o ciclo não fecha); (b) pegar um garfo só se o outro também estiver livre (sem posse e espera); (c) ordem alternada (sem espera circular).'
});

window.DATA.arquitetura.questoes.push({
  id: 'arq-q21', semana: 4, topico: 'Ponderada: do pipeline ao deadlock', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>A pulseira sensorial roda três threads com prioridade fixa e preempção: <b>sensor</b> (alta, precisa terminar cada amostra em ≤ 5 ms), <b>estatísticas</b> (média, calcula por dezenas de ms) e <b>BLE</b> (baixa, envia os logs). O sensor e o BLE dividem o buffer de logs, protegido por um mutex comum.</p>
<p>No teste, aconteceu: o BLE pegou o mutex; o sensor acordou, tentou pegar o mutex e bloqueou; a thread de estatísticas ficou pronta, tomou o processador do BLE e rodou 30 ms. Só depois o BLE terminou a região crítica e soltou o mutex, e o sensor perdeu o prazo.</p>
<p>Qual é o fenômeno e qual a defesa adequada?</p>`,
  alternativas: [
    `Inversão de prioridade; usar mutex com herança de prioridade (o BLE herda a prioridade do sensor enquanto segura o buffer) e manter a região crítica curtíssima.`,
    `Deadlock; impor uma ordem global para pegar as travas.`,
    `Starvation do BLE; aplicar aging para aumentar aos poucos a prioridade dele.`,
    `Condição de corrida no buffer; trocar o mutex por um semáforo binário.`,
    `Espera ocupada do sensor; trocar o mutex por um spinlock, que acorda mais rápido.`
  ],
  correta: 0,
  comentarios: [
    `Correta. A tarefa de prioridade média atrasou a de alta, indiretamente, ao preemptar a de baixa que segurava o recurso. Com herança de prioridade, o BLE não seria preemptado pela média enquanto segura o mutex. É o caso da Mars Pathfinder (1997).`,
    `Errada. Não há espera circular: o BLE não espera nada que o sensor tenha, e o sistema anda sozinho depois de 30 ms. É atraso, não deadlock.`,
    `Errada. Quem sofreu foi o sensor, de prioridade alta, e por um intervalo limitado. Aging trata de quem espera indefinidamente.`,
    `Errada. O mutex funcionou: só um por vez mexeu no buffer. E trocar por semáforo binário perde o dono, que é justamente o que permite a herança de prioridade.`,
    `Errada. O sensor bloqueou (dormiu), não girou. Num núcleo só, um spinlock na thread de alta prioridade pioraria: ela giraria sem deixar o BLE rodar.`
  ],
  comentario: 'Este cenário vem do autoestudo da ponderada "Do pipeline ao deadlock". Defesas: mutex com herança de prioridade (FreeRTOS, Zephyr), regiões críticas curtas e, melhor ainda, o sensor só põe dados numa fila e nunca espera pelo rádio.'
});

// ===================== QUESTÕES · SEMANA 5 =====================
window.DATA.arquitetura.questoes.push({
  id: 'arq-q22', semana: 5, topico: 'Escalonamento', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Quatro processos chegam juntos (instante 0), nesta ordem, com os tempos de processador abaixo (em unidades de tempo, u.t.). Não há E/S.</p>
<div class="tabela-rolavel"><table><tr><th>Processo</th><th>A</th><th>B</th><th>C</th><th>D</th></tr><tr><td>Tempo de CPU</td><td>5</td><td>3</td><td>8</td><td>2</td></tr></table></div>
<p>Qual é o tempo médio de espera com FIFO, com SJF e com escalonamento circular de fatia 2 u.t., respectivamente?</p>`,
  alternativas: [
    `7,25; 4,25 e 7,25 u.t.`,
    `11,75; 8,75 e 12,75 u.t.`,
    `7,25; 4,25 e 6,25 u.t.`,
    `4,25; 7,25 e 8,25 u.t.`,
    `7,25; 4,25 e 8,25 u.t.`
  ],
  correta: 4,
  comentarios: [
    `Errada. Supôs que o circular dá a mesma média do FIFO. Com fatia 2 há preempção, e aqui a espera média piora para 8,25.`,
    `Errada. Esses são os turnarounds médios (término − chegada), não as esperas. Espera = turnaround − tempo de CPU.`,
    `Errada. FIFO e SJF certos; no circular, refaça a linha do tempo: AA BB CC DD AA B CC A CCCC, com esperas 9, 8, 10 e 6.`,
    `Errada. Trocou as duas primeiras: o SJF é que dá a menor espera média (4,25).`,
    `Correta. FIFO (A B C D): esperas 0, 5, 8, 16 → 7,25. SJF (D B A C): 0, 2, 5, 10 → 4,25. Circular q = 2: AA BB CC DD AA B CC A CCCC; términos A 14, B 11, C 18, D 8; esperas 9, 8, 10, 6 → 33/4 = 8,25.`
  ],
  comentario: 'Espera = término − chegada − tempo de CPU. O SJF dá a menor espera média (mas exige estimar o tempo e pode deixar os longos em starvation). O circular melhora o tempo de resposta, não necessariamente a espera média.'
}, {
  id: 'arq-q23', semana: 5, topico: 'Escalonamento', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>No módulo de controle, três tarefas chegam juntas, nesta ordem: <b>Interpretador</b> (5 u.t. de processador), <b>Aviso</b> ao cuidador (2 u.t.) e <b>Registro</b> das demoras (4 u.t.). O escalonamento é circular com fatia de <b>2 u.t.</b>. Conte uma troca de contexto a cada vez que o processador passa de uma tarefa para outra.</p>
<p>Em que instante o Aviso termina, qual é a espera média e quantas trocas de contexto acontecem?</p>`,
  alternativas: [
    `Aviso termina em 5; espera média 5 u.t.; 10 trocas.`,
    `Aviso termina em 4; espera média ≈ 4,67 u.t.; 5 trocas.`,
    `Aviso termina em 4; espera média ≈ 4,67 u.t.; 3 trocas.`,
    `Aviso termina em 7; espera média 4 u.t.; 2 trocas.`,
    `Aviso termina em 2; espera média ≈ 2,67 u.t.; 2 trocas.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Esses são os números da fatia de 1 u.t. (I V R I V R I R I R I). Com fatia 2, cada tarefa roda até 2 u.t. por vez.`,
    `Correta. Linha do tempo: II VV RR II RR I. Términos: Aviso 4, Registro 10, Interpretador 11. Esperas: I = 11 − 5 = 6, V = 4 − 2 = 2, R = 10 − 4 = 6, média 14/3 ≈ 4,67. Trocas: I→V, V→R, R→I, I→R, R→I = 5.`,
    `Errada. Contou só as trocas da primeira volta. Depois de R, o processador ainda passa para I, de I para R e de R para I de novo.`,
    `Errada. Isso é o circular com fatia 5 (igual ao FIFO aqui): IIIII VV RRRR. Com fatia 2 o Interpretador é interrompido.`,
    `Errada. Esses números são do SJF (VV RRRR IIIII), que ordena pelo tempo; o circular respeita a ordem de chegada.`
  ],
  comentario: 'Desenhe a linha do tempo antes de calcular. Fatia pequena demais é só troca de contexto (com fatia 1: 10 trocas); fatia grande demais vira FIFO.'
}, {
  id: 'arq-q24', semana: 5, topico: 'Escalonamento', dificuldade: 'média', formato: 'assercao-razao', correta: 2,
  enunciado: `<p>A pulseira sensorial roda Linux, e a thread do sensor precisa terminar cada amostra em ≤ 5 ms, a cada 10 ms. Nas medições dos slides, um processo que acorda a cada 1 ms, com dois processos calculando no mesmo núcleo, teve atraso típico de 0,02 ms nas duas classes; em 1% das vezes, o atraso passou de 3,4 ms na classe normal e de 0,2 ms em SCHED_FIFO.</p>
<p>I. Para a thread do sensor, é melhor usar a classe de tempo real (SCHED_FIFO, prioridade fixa com preempção) do que apenas reduzir o nice dela na classe normal.</p>
<p>PORQUE</p>
<p>II. Na classe de tempo real, o atraso típico de quem acorda cai muito em relação à classe normal.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  comentarios: [
    `Errada. II é falsa, então não pode justificar I.`,
    `Errada. II é falsa: o atraso típico foi igual nas duas classes (0,02 ms).`,
    `Correta. I é verdadeira: o que decide se o prazo de 5 ms é cumprido é o pior caso, que caiu de 3,4 ms para 0,2 ms com SCHED_FIFO. II é falsa: o atraso típico não mudou. Na classe normal, o nice só vira peso na divisão do processador.`,
    `Errada. I é verdadeira: com prazo apertado, a prioridade fixa com preempção é a recomendação para tempo real (o livro sugere prioridade estática e nenhuma fatia).`,
    `Errada. I é verdadeira pelo pior caso, mesmo que II seja falsa.`
  ],
  comentario: 'Em tempo real a pergunta não é "quanto demora em média", e sim "quanto demora no pior caso". É a mesma lição da SRAM contra a flash na semana 2: limitar o pior caso.'
});

window.DATA.arquitetura.questoes.push({
  id: 'arq-q25', semana: 5, topico: 'Memória virtual e paginação', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um processo tem 3 quadros (frames), vazios no início, e referencia as páginas nesta ordem:</p>
<p style="font-family:monospace">7 &nbsp;0 &nbsp;1 &nbsp;2 &nbsp;0 &nbsp;3 &nbsp;0 &nbsp;4 &nbsp;2 &nbsp;3 &nbsp;0 &nbsp;3 &nbsp;2</p>
<p>Quantos page faults ocorrem com os algoritmos de substituição FIFO, LRU e ótimo, respectivamente (contando as faltas dos quadros vazios)?</p>`,
  alternativas: [
    `9, 10 e 7.`,
    `10, 9 e 6.`,
    `10, 10 e 7.`,
    `10, 9 e 7.`,
    `7, 6 e 4.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Trocou FIFO e LRU. Aqui o FIFO erra mais: tira a página 0 duas vezes, logo antes de ela ser usada.`,
    `Errada. O ótimo dá 7: 3 faltas para encher os quadros e mais 4 (páginas 2, 3, 4 e 0); não dá para fazer menos.`,
    `Errada. O LRU dá 9: ele acerta a segunda referência à página 0 depois do 3 (o 0 tinha sido usado logo antes), e o FIFO, não.`,
    `Correta. FIFO: faltas em 7, 0, 1, 2, 3, 0, 4, 2, 3, 0 (10; acerta só o primeiro 0 repetido e os 3 e 2 finais). LRU: 7, 0, 1, 2, 3, 4, 2, 3, 0 (9). Ótimo: 7, 0, 1, 2, 3, 4, 0 (7), tirando sempre a página que vai demorar mais para ser usada.`,
    `Errada. Descontou as 3 faltas compulsórias (quadros vazios). O enunciado manda contá-las.`
  ],
  comentario: 'Monte a tabela quadro a quadro. FIFO tira a que entrou há mais tempo; LRU, a que está há mais tempo sem uso; ótimo, a que vai demorar mais para ser usada (é só referência: exige conhecer o futuro). O ótimo é sempre o mínimo.'
}, {
  id: 'arq-q26', semana: 5, topico: 'Gerência de memória sem paginação', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Para decidir quanta RAM reservar, a equipe simula a sequência de referências abaixo com 3 e com 4 quadros, usando FIFO e LRU:</p>
<p style="font-family:monospace">1 &nbsp;2 &nbsp;3 &nbsp;5 &nbsp;1 &nbsp;2 &nbsp;4 &nbsp;1 &nbsp;2 &nbsp;5 &nbsp;3 &nbsp;5 &nbsp;4</p>
<p>Assinale a alternativa correta.</p>`,
  alternativas: [
    `FIFO: 9 faltas com 3 quadros e 10 com 4 (anomalia de Belady). LRU: 10 com 3 e 7 com 4; o LRU não sofre essa anomalia.`,
    `FIFO: 9 com 3 e 8 com 4; LRU: 10 com 3 e 7 com 4. Mais quadros sempre reduzem as faltas, em qualquer algoritmo.`,
    `FIFO: 9 com 3 e 10 com 4; LRU: 9 com 3 e 10 com 4. Os dois sofrem a anomalia de Belady.`,
    `FIFO: 10 com 3 e 9 com 4; LRU: 10 com 3 e 7 com 4.`,
    `FIFO: 9 com 3 e 10 com 4; LRU: 7 com 3 e 7 com 4. O LRU sempre faz menos faltas que o FIFO com o mesmo número de quadros.`
  ],
  correta: 0,
  comentarios: [
    `Correta. FIFO com 4 quadros: depois de 4, 1 e 2 entrarem, cada página é tirada pouco antes de voltar, e são 10 faltas contra 9 com 3. Mais memória, mais faltas: anomalia de Belady. O LRU (algoritmo de pilha) cai de 10 para 7.`,
    `Errada. Com FIFO, 4 quadros dão 10 faltas, mais que as 9 com 3. É exatamente o contraexemplo de "mais memória, menos faltas".`,
    `Errada. O LRU não sofre a anomalia: o conjunto de páginas com n quadros está sempre contido no conjunto com n + 1. Aqui ele vai de 10 para 7.`,
    `Errada. Inverteu o FIFO: são 9 faltas com 3 quadros e 10 com 4.`,
    `Errada. Com 3 quadros o LRU faz 10 faltas, mais que as 9 do FIFO. LRU costuma ser melhor, mas não em toda sequência.`
  ],
  comentario: 'Anomalia de Belady (1969): com FIFO, aumentar os quadros pode aumentar as faltas. LRU e ótimo são algoritmos de pilha e não sofrem a anomalia. Este tópico vem do autoestudo (não está nos slides).'
}, {
  id: 'arq-q27', semana: 5, topico: 'Entrada e saída', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O módulo de controle (um Raspberry Pi Pico) copia da flash para a RAM um som de alerta de 32 KiB.</p>
<p>(i) Com E/S controlada por programa, o processador copia 4 bytes por vez e gasta 0,25 µs em cada cópia. (ii) Com DMA em blocos de 2 KiB, o processador só trata uma interrupção por bloco, gastando 8 µs em cada. (iii) Com DMA em blocos de 256 bytes, mesmo custo por interrupção.</p>
<p>Quanto tempo de processador a cópia consome em cada caso?</p>`,
  alternativas: [
    `(i) 2,048 ms; (ii) 8 µs; (iii) 8 µs.`,
    `(i) 2,048 ms; (ii) 128 µs; (iii) 1,024 ms.`,
    `(i) 8,192 ms; (ii) 128 µs; (iii) 1,024 ms.`,
    `(i) 2,048 ms; (ii) 128 µs; (iii) 16 µs.`,
    `(i) 2,048 ms; (ii) 0; (iii) 0, pois com DMA o processador não participa da transferência.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Há uma interrupção por bloco, não uma por transferência inteira: 32 KiB / 2 KiB = 16 blocos.`,
    `Correta. (i) 32 768 / 4 = 8192 cópias × 0,25 µs = 2048 µs. (ii) 16 blocos × 8 µs = 128 µs, 16 vezes menos. (iii) 32 768 / 256 = 128 blocos × 8 µs = 1024 µs: blocos menores, mais interrupções.`,
    `Errada. Contou uma cópia por byte (32 768 × 0,25). O enunciado diz 4 bytes por cópia.`,
    `Errada. Inverteu o efeito do tamanho do bloco: blocos 8 vezes menores geram 8 vezes mais interrupções, não menos.`,
    `Errada. Com DMA o processador não copia os dados, mas programa o controlador e trata a interrupção no fim de cada bloco.`
  ],
  comentario: 'Com DMA, o processador trabalha só no começo e no fim de cada pedido; pedidos maiores pedem menos interrupções (nos slides: ler 256 MiB em pedidos de 4 KiB gerou 65 536 interrupções e 2,49 s; em pedidos de 1 MiB, 256 e 0,11 s).'
}, {
  id: 'arq-q28', semana: 5, topico: 'Memória virtual e paginação', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Sobre gerência de memória, avalie as afirmativas.</p>
<p>I. A TLB é uma cache das traduções de endereço mais recentes: com ela, o endereço virtual é traduzido sem ler a tabela de páginas na memória.</p>
<p>II. Na paginação há fragmentação externa, porque as páginas de cada processo têm tamanhos diferentes e sobram buracos entre elas na memória.</p>
<p>III. Quando a soma dos working sets dos processos passa do tamanho da RAM, o sistema entra em thrashing: passa mais tempo trazendo páginas do disco do que executando.</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: [
    `I, apenas.`,
    `II, apenas.`,
    `I e II, apenas.`,
    `II e III, apenas.`,
    `I e III, apenas.`
  ],
  correta: 4,
  comentarios: [
    `Errada. III também está certa: é a definição de thrashing, medida nos slides (com metade da memória, a mesma volta ficou mais de mil vezes mais lenta).`,
    `Errada. II é a única falsa: páginas e frames têm todos o mesmo tamanho.`,
    `Errada. II é falsa: a paginação elimina a fragmentação externa; o que sobra é fragmentação interna, na última página do processo.`,
    `Errada. I está certa (é a resposta do quiz dos slides) e II está errada.`,
    `Correta. I: TLB = cache de traduções. III: working sets somados maiores que a RAM levam a thrashing. II confunde: na paginação o espaço é dividido em blocos iguais, então não há buraco entre blocos (fragmentação externa), só sobra dentro da última página (interna).`
  ],
  comentario: 'Fragmentação externa aparece com partições variáveis e segmentação (tamanhos diferentes); a interna, com partições fixas e na última página da paginação.'
});
