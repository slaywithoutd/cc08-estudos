// Questões novas de Arquitetura de Computadores e Sistemas Operacionais, no formato ENADE.
// Substituem as questões de data/arquitetura.js. Contas conferidas com node (escalonamento,
// banqueiro e substituição de páginas simulados).
window.DATA.arquitetura.questoes = [];

// ===================== SEMANA 2 · DESEMPENHO E CACHE =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-e01', semana: 2, topico: 'Desempenho', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O servidor que compila as rotinas do TAPI roda num processador de 2,5 GHz. A equipe testou dois compiladores, X e Y, com o mesmo programa de entrada. Nesse processador, instruções de ULA gastam 1 ciclo, load/store gastam 2 e desvios gastam 3. As instruções executadas foram:</p>
<div class="tabela-rolavel"><table>
<tr><th>Classe</th><th>CPI</th><th>Compilador X</th><th>Compilador Y</th></tr>
<tr><td>ULA</td><td>1</td><td>5,0 × 10<sup>9</sup></td><td>1,0 × 10<sup>9</sup></td></tr>
<tr><td>load/store</td><td>2</td><td>2,0 × 10<sup>9</sup></td><td>3,0 × 10<sup>9</sup></td></tr>
<tr><td>desvio</td><td>3</td><td>1,0 × 10<sup>9</sup></td><td>2,0 × 10<sup>9</sup></td></tr>
<tr><td><b>Total</b></td><td></td><td>8,0 × 10<sup>9</sup></td><td>6,0 × 10<sup>9</sup></td></tr>
</table></div>
<p>Um integrante defende o compilador Y, porque ele gera menos instruções. Qual código termina primeiro, e quais são os CPIs médios?</p>`,
  alternativas: [
    `O de Y, porque executa 25% menos instruções no mesmo clock.`,
    `O de X: CPI médio de 1,5 contra cerca de 2,17 do Y; X leva 4,8 s e Y, 5,2 s.`,
    `O de Y: com CPI médio de 2 nos dois (a média de 1, 2 e 3), Y leva 4,8 s e X, 6,4 s.`,
    `O de X: CPI médio de cerca de 2,17 contra 1,5 do Y; X leva 4,8 s e Y, 5,2 s.`,
    `Os dois empatam em 4,8 s: o que Y economiza em instruções de ULA, gasta em load/store e desvios.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Menos instruções não garante menos tempo: o Y troca instruções de ULA por load/store e desvios, que custam mais ciclos. O tempo depende de IC × CPI, não só de IC.`,
    `Correta. Ciclos de X = 5 + 2×2 + 1×3 = 12 × 10<sup>9</sup>, CPI = 12/8 = 1,5, tempo = 12 × 10<sup>9</sup> / 2,5 × 10<sup>9</sup> = 4,8 s. Ciclos de Y = 1 + 3×2 + 2×3 = 13 × 10<sup>9</sup>, CPI = 13/6 ≈ 2,17, tempo = 5,2 s.`,
    `Errada. O CPI médio é ponderado pela quantidade de cada classe, não a média simples dos CPIs da tabela. Com a média simples, a conta favorece quem executa menos instruções e dá a conclusão errada.`,
    `Errada. Os tempos estão certos, mas os CPIs foram trocados: o X, com mais instruções de ULA (CPI 1), tem o CPI médio menor (1,5).`,
    `Errada. A compensação não é exata: Y gasta 1 + 3×2 + 2×3 = 13 × 10<sup>9</sup> ciclos, contra 12 × 10<sup>9</sup> de X. No mesmo clock, Y leva 5,2 s e X, 4,8 s.`
  ],
  comentario: `Tempo de CPU = IC × CPI / f. Some os ciclos de cada classe (quantidade × CPI) e divida pela frequência. X: 12 × 10<sup>9</sup> ciclos → 4,8 s. Y: 13 × 10<sup>9</sup> ciclos → 5,2 s. O compilador com menos instruções perde porque o CPI dele sobe de 1,5 para 2,17. Comparar só IC (ou só clock) é a armadilha clássica.` },

{ id: 'arq-e02', semana: 2, topico: 'Desempenho', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Na pulseira sensorial, cada amostra do sensor de distância é processada em 4,0 ms no núcleo principal: 2,5 ms no filtro e 1,5 ms nas demais etapas (ler o sensor e decidir a vibração). Para sobrar processador para outras tarefas, a equipe quer que cada amostra leve no máximo 2,0 ms.</p>
<p>A proposta é mover só o filtro para um acelerador de processamento de sinais, que executa o filtro S vezes mais rápido. As demais etapas não mudam.</p>
<p>Qual é o menor valor de S que atende à meta?</p>`,
  alternativas: [
    `S = 2, porque a amostra precisa ficar 2 vezes mais rápida (de 4,0 ms para 2,0 ms).`,
    `S = 3,2, porque a fração do filtro é 0,625 e 0,625 × S precisa valer 2.`,
    `S = 1,25, que basta para o filtro sozinho caber em 2,0 ms.`,
    `S = 5: o filtro precisa cair de 2,5 ms para 0,5 ms.`,
    `Nenhum S atende, porque a Lei de Amdahl limita o ganho a 1/0,625 = 1,6.`
  ],
  correta: 3,
  comentarios: [
    `Errada. 2 é o speedup global pedido, não o do filtro. Com S = 2, o tempo fica 1,5 + 2,5/2 = 2,75 ms, acima da meta, porque a parte que não melhora continua pesando 1,5 ms.`,
    `Errada. Multiplicar a fração por S não é a Lei de Amdahl. O speedup global é 1 / ((1 − F) + F/S), e não F × S.`,
    `Errada. O filtro caber em 2,0 ms não basta: as outras etapas também gastam 1,5 ms. Com S = 1,25, o total é 1,5 + 2,0 = 3,5 ms.`,
    `Correta. 1,5 + 2,5/S ≤ 2,0 → 2,5/S ≤ 0,5 → S ≥ 5. Pela fórmula: F = 2,5/4 = 0,625 e 1 / (0,375 + 0,625/5) = 1/0,5 = 2, o speedup global pedido.`,
    `Errada. O limite de Amdahl é 1/(1 − F) = 1/0,375 ≈ 2,67, e não 1/F. Como a meta pede speedup global de 2, ela é possível, embora exija um filtro 5 vezes mais rápido.`
  ],
  comentario: `Lei de Amdahl: só a fração F do tempo que melhora é dividida por S. Tempo novo = (1 − F) + F/S do original. Aqui é mais simples pensar em milissegundos: 1,5 ms ficam como estão, então o filtro tem só 0,5 ms de orçamento, e 2,5/0,5 = 5. Repare como a parte fixa domina: para ganhar 2× no total, o filtro precisa ganhar 5×, e o máximo possível, com filtro instantâneo, é 4,0/1,5 ≈ 2,67×.` },

{ id: 'arq-e03', semana: 2, topico: 'Desempenho', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Entre 1985 e 2005, a frequência de clock dos processadores de uso geral subiu de dezenas de MHz para cerca de 3 GHz. Desde então ficou praticamente parada, embora o número de transistores por chip tenha continuado a crescer.</p>
<p>Considere as asserções a seguir.</p>
<p>I. A partir de meados dos anos 2000, o ganho de desempenho dos processadores passou a vir principalmente de paralelismo (mais núcleos por chip), e não do aumento do clock.</p>
<p>PORQUE</p>
<p>II. Com o fim do escalonamento de Dennard, a tensão de alimentação deixou de cair a cada geração; como a potência dinâmica cresce com V<sup>2</sup> × f, subir a frequência passou a gerar mais calor do que o chip consegue dissipar.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    `Correta. I é verdadeira: os transistores a mais viraram núcleos, caches e unidades paralelas. II é verdadeira e é a causa de I: sem a tensão caindo, aumentar f esquenta demais o chip, então o caminho para ganhar desempenho passou a ser o paralelismo.`,
    `Errada. As duas são verdadeiras, mas II justifica I: é a barreira de potência que explica por que o clock parou e o paralelismo virou a fonte de ganho.`,
    `Errada. II é verdadeira: potência dinâmica ∝ C × V<sup>2</sup> × f, e o fim do escalonamento de Dennard (por volta de 2005) é o motivo físico da parada do clock.`,
    `Errada. I é verdadeira: o desempenho de uma única thread cresce devagar desde então, e o ganho veio de múltiplos núcleos e outras formas de paralelismo.`,
    `Errada. As duas asserções são verdadeiras.`
  ],
  comentario: `A Lei de Moore (mais transistores) continuou; o escalonamento de Dennard (transistores menores com potência por área constante) acabou. Potência dinâmica ∝ V<sup>2</sup> × f: sem baixar V, subir f esquenta o chip. Daí a virada para multicore, que também explica por que a Lei de Amdahl passou a ser tão citada.` },

{ id: 'arq-e04', semana: 2, topico: 'Hierarquia de memória e cache', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>O processador de um gateway que recebe dados de pacientes tem uma cache de dados de 4 KiB, com mapeamento direto, blocos de 32 bytes e política de escrita write-back. Os endereços têm 32 bits. Um laço lê a[i] e, em seguida, b[i], para i = 0, 1, 2, …; os elementos têm 4 bytes, o vetor a começa no endereço 0x0000 1000 e o vetor b, no 0x0000 2000.</p>
<p>Avalie as afirmativas.</p>
<p>I. Com write-back, cada escrita feita na cache também é feita imediatamente na memória principal, o que mantém as duas sempre iguais.</p>
<p>II. O endereço se divide em 20 bits de tag, 7 bits de índice e 5 bits de deslocamento.</p>
<p>III. a[i] e b[i] caem sempre na mesma linha da cache, e o laço sofre faltas de conflito, um tipo de falta que não existe numa cache totalmente associativa.</p>
<p>IV. Se a cache passasse a ser associativa de 2 vias, com o mesmo tamanho e o mesmo bloco, o índice passaria a ter 8 bits.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`II, apenas.`, `II e IV, apenas.`, `I e III, apenas.`, `II, III e IV, apenas.`, `II e III, apenas.`],
  correta: 4,
  comentarios: [
    `Errada. A afirmativa III também é verdadeira: os dois vetores estão a 0x1000 = 4096 bytes de distância, exatamente o tamanho da cache, então disputam a mesma linha.`,
    `Errada. IV é falsa: com 2 vias, o número de conjuntos cai pela metade (64), e o índice diminui para 6 bits; quem cresce é a tag (21 bits).`,
    `Errada. I é falsa: o que ela descreve é write-through. No write-back, a escrita fica só na cache (bloco marcado como sujo) e a memória só é atualizada quando o bloco sai.`,
    `Errada. IV é falsa: mais vias com o mesmo tamanho significam menos conjuntos, e portanto menos bits de índice (6, e não 8).`,
    `Correta. II: deslocamento = log<sub>2</sub> 32 = 5; linhas = 4096/32 = 128, índice = 7; tag = 32 − 7 − 5 = 20. III: índice = (endereço / 32) mod 128; 0x1000/32 = 128 e 0x2000/32 = 256, os dois com índice 0, e o mesmo vale para cada i. Cada leitura expulsa o bloco do outro vetor. I (write-back descrito como write-through) e IV (o índice cai para 6 bits) são falsas.`
  ],
  comentario: `Receita: deslocamento = log<sub>2</sub>(bloco); conjuntos = tamanho / (bloco × vias); índice = log<sub>2</sub>(conjuntos); tag = o resto. Dois endereços que diferem por um múltiplo do tamanho de uma cache de mapeamento direto caem na mesma linha: faltas de conflito, que somem com mais associatividade (os 3 Cs: compulsória, capacidade, conflito). Write-through escreve nos dois níveis; write-back só na cache, com bit sujo.` }
);

// ===================== SEMANA 2 · AMAT, PIPELINE E DESVIOS =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-e05', semana: 2, topico: 'Hierarquia de memória e cache', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O RP2040, microcontrolador do módulo de controle do TAPI, executa o programa a partir de uma flash externa, através de uma cache XIP. Um acesso que acerta a cache leva 1 ciclo. Um acesso que falta leva 51 ciclos no total: o ciclo do acerto mais 50 ciclos de penalidade para buscar o bloco na flash.</p>
<p>Durante a rotina de vestir, 96% dos acessos acertam a cache. A equipe quer reorganizar o código para que o tempo médio de acesso (AMAT) caia para 1,5 ciclo.</p>
<p>Qual é o AMAT atual e qual taxa de acerto mínima atinge a meta?</p>`,
  alternativas: [
    `3,0 ciclos; 99%.`,
    `3,04 ciclos; cerca de 99,02%.`,
    `2,0 ciclos; 99%.`,
    `49 ciclos; 99%.`,
    `3,0 ciclos; 97%.`
  ],
  correta: 0,
  comentarios: [
    `Correta. AMAT = acerto + taxa de falta × penalidade = 1 + 0,04 × 50 = 3,0 ciclos. Meta: 1 + m × 50 ≤ 1,5 → m ≤ 0,01, ou seja, acerto ≥ 99%.`,
    `Errada. Usou 51 como penalidade. Os 51 ciclos são o tempo total da falta, que já inclui o ciclo do acerto: a penalidade é 51 − 1 = 50.`,
    `Errada. Esqueceu o tempo de acerto: todo acesso paga 1 ciclo, inclusive os que faltam. 0,04 × 50 = 2 é só a parcela das faltas.`,
    `Errada. Usou a taxa de acerto (0,96) no lugar da taxa de falta (0,04): 1 + 0,96 × 50 = 49. Na fórmula entra a taxa de falta.`,
    `Errada. O AMAT está certo, mas a meta foi resolvida como m ≤ 1,5/50 = 0,03, sem descontar o ciclo de acerto. Com 97% de acerto, o AMAT seria 1 + 0,03 × 50 = 2,5 ciclos.`
  ],
  comentario: `AMAT = tempo de acerto + taxa de falta × penalidade de falta. Atenção a dois detalhes: (1) se o enunciado dá o tempo total de uma falta, a penalidade é esse tempo menos o acerto; (2) para achar a taxa necessária, isole m: 1 + 50m ≤ 1,5 → m ≤ 1%. Ir de 96% para 99% de acerto reduz o AMAT de 3,0 para 1,5 ciclo: pequenas mudanças na taxa de acerto pesam muito porque a penalidade é grande.` },

{ id: 'arq-e06', semana: 2, topico: 'Pipeline', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Um núcleo RISC-V tem pipeline de 5 estágios (IF, ID, EX, MEM, WB) com adiantamento: o resultado da ULA passa para a instrução seguinte sem bolha; o valor de um load só fica pronto no fim do MEM, e por isso a instrução imediatamente seguinte que usa esse valor espera 1 ciclo. Não há desvios no trecho. Os registradores a0 e a1 apontam para regiões de memória que não se sobrepõem.</p>
<pre><code>1  lw   t0, 0(a0)
2  lw   t1, 4(a0)
3  add  t2, t0, t1
4  sw   t2, 8(a0)
5  addi a0, a0, 12
6  lw   t3, 0(a1)
7  add  t4, t3, t2</code></pre>
<p>Quantos ciclos o trecho leva, do IF da instrução 1 ao WB da instrução 7, e qual o menor número de ciclos possível reordenando as instruções sem mudar o resultado?</p>`,
  alternativas: [
    `11 ciclos como está, e 9 ciclos após reordenar.`,
    `12 ciclos como está, e 11 ciclos após reordenar.`,
    `13 ciclos como está, e 11 ciclos após reordenar.`,
    `15 ciclos como está, e 11 ciclos após reordenar.`,
    `13 ciclos como está, e 12 ciclos após reordenar.`
  ],
  correta: 2,
  comentarios: [
    `Errada. 11 seria o trecho sem nenhuma bolha, e 9 ignora o enchimento do pipeline: 7 instruções nunca levam menos que 5 + (7 − 1) = 11 ciclos.`,
    `Errada. Contou só uma bolha. Há duas dependências load-uso adjacentes: lw t1 → add (instruções 2 e 3) e lw t3 → add (6 e 7).`,
    `Correta. Sem bolhas: 5 + 6 = 11. Bolhas: 2→3 (t1) e 6→7 (t3), 1 cada: 13 ciclos. A dependência 1→3 (t0) está a duas instruções de distância e não custa nada. Subindo a 6 para logo depois da 2 (ordem 1, 2, 6, 3, 4, 5, 7), as duas bolhas somem: 11 ciclos, o mínimo.`,
    `Errada. Contou 2 bolhas por load-uso, que é o custo sem adiantamento. Com adiantamento, o load seguido do uso custa 1 bolha.`,
    `Errada. Corresponde a mover a instrução 6 só uma posição (para antes da 5): some a bolha 6→7, mas fica a 2→3. Subindo a 6 até depois da 2, as duas bolhas desaparecem.`
  ],
  comentario: `Receita: ciclos = k + (N − 1) + bolhas. Com adiantamento, só o load seguido imediatamente do uso custa 1 bolha. A reordenação é válida porque a instrução 6 só lê a1 e escreve t3, que nenhuma das instruções 3 a 5 usa, e as regiões de a0 e a1 não se sobrepõem (o load pode passar à frente do sw). Já a instrução 5 não pode subir acima da 4: a 4 lê a0 e a 5 escreve a0 (WAR).` },

{ id: 'arq-e07', semana: 2, topico: 'Pipeline', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Uma equipe troca o núcleo do módulo de controle, que executava cada instrução inteira (5 etapas, um ciclo por etapa) antes de começar a próxima, por um núcleo com pipeline de 5 estágios (IF, ID, EX, MEM, WB). O período de clock é o mesmo, e o trecho medido não tem hazards.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Com o pipeline, cada instrução, individualmente, passa a ser concluída em menos ciclos do que antes.</p>
<p>PORQUE</p>
<p>II. No pipeline, instruções diferentes ocupam estágios diferentes ao mesmo tempo, e, em regime, uma instrução é concluída a cada ciclo.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    `Errada. I é falsa: a latência de cada instrução continua 5 ciclos (e, em núcleos reais, até cresce um pouco pelos registradores entre estágios).`,
    `Errada. I é falsa, então não cabe dizer que as duas são verdadeiras.`,
    `Errada. Está invertido: I é falsa e II é verdadeira.`,
    `Correta. I é falsa: cada instrução ainda passa pelos 5 estágios, 5 ciclos. II é verdadeira: o que aumenta é a vazão, uma instrução concluída por ciclo em regime. O pipeline acelera o programa, não cada instrução.`,
    `Errada. II é verdadeira: ela descreve exatamente o ganho do pipeline (sobreposição de instruções).`
  ],
  comentario: `Pipeline aumenta a vazão, não reduz a latência. Sem pipeline: N × 5 ciclos. Com pipeline: 5 + (N − 1). Para 100 instruções, 500 contra 104 ciclos (ganho ≈ 4,8), mas cada instrução continua levando 5 ciclos do IF ao WB.` },

{ id: 'arq-e08', semana: 2, topico: 'Dependências e previsão de desvio', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>No laço que interpreta a rotina no módulo de controle, 15% das instruções executadas são desvios condicionais. O pipeline perde 4 ciclos cada vez que um desvio é tratado de forma errada. Sem previsor, o pipeline para os 4 ciclos em todo desvio. A equipe avalia um previsor que acerta 92% dos desvios. Fora os desvios, o CPI é 1.</p>
<p>Qual é o CPI com o previsor, e quantas vezes o laço fica mais rápido em relação ao pipeline sem previsor (mesmo clock, mesmas instruções)?</p>`,
  alternativas: [
    `CPI ≈ 1,048; cerca de 1,53 vez mais rápido.`,
    `CPI ≈ 1,552; cerca de 1,03 vez mais rápido.`,
    `CPI ≈ 1,048; cerca de 1,6 vez mais rápido.`,
    `CPI = 1,32; cerca de 1,21 vez mais rápido.`,
    `CPI ≈ 1,048; cerca de 1,05 vez mais rápido.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Sem previsor: CPI = 1 + 0,15 × 4 = 1,6. Com previsor: CPI = 1 + 0,15 × 0,08 × 4 = 1,048. Ganho = 1,6 / 1,048 ≈ 1,53.`,
    `Errada. Usou a taxa de acerto (0,92) no lugar da taxa de erro (0,08): 1 + 0,15 × 0,92 × 4 = 1,552. Só os erros de previsão custam ciclos.`,
    `Errada. O CPI está certo, mas 1,6 é o CPI sem previsor, não o ganho. O ganho é a razão entre os CPIs: 1,6 / 1,048.`,
    `Errada. Esqueceu a fração de desvios: 1 + 0,08 × 4 = 1,32 supõe que toda instrução é um desvio.`,
    `Errada. Comparou com o CPI ideal (1,0), e não com o pipeline sem previsor (1,6), como o enunciado pede.`
  ],
  comentario: `CPI = 1 + f<sub>desvio</sub> × taxa de erro × penalidade. Taxa de erro = 1 − acerto. Com mesmo clock e mesmo IC, o ganho é a razão dos CPIs. Repare no retorno decrescente: o previsor elimina 92% das bolhas, mas um previsor de 98% só levaria o CPI de 1,048 para 1,012.` }
);

// ===================== SEMANA 2 · PARALELISMO · SEMANA 3 · PROCESSOS =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-e09', semana: 2, topico: 'Dependências e paralelismo', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>O trecho abaixo roda num núcleo superescalar, com execução fora de ordem, renomeação de registradores e SMT (duas threads por núcleo).</p>
<pre><code>1  mul  t0, t1, t2
2  add  t3, t0, t4
3  addi t0, t5, 1
4  sw   t0, 0(a0)</code></pre>
<p>Avalie as afirmativas.</p>
<p>I. Entre 1 e 2 há dependência verdadeira (RAW) em t0; a renomeação não a elimina, pois o valor calculado por 1 precisa chegar a 2.</p>
<p>II. Entre 2 e 3 há antidependência (WAR) em t0; com renomeação, a instrução 3 pode executar antes da 2.</p>
<p>III. Entre 3 e 4 há apenas dependência de nome, que a renomeação elimina, permitindo que o store execute antes da instrução 3.</p>
<p>IV. Com SMT, o núcleo pode emitir no mesmo ciclo instruções das duas threads, ocupando unidades que uma só thread deixaria ociosas.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I e II, apenas.`, `I e III, apenas.`, `II e IV, apenas.`, `I, III e IV, apenas.`, `I, II e IV, apenas.`],
  correta: 4,
  comentarios: [
    `Errada. IV também é verdadeira: emitir instruções de threads diferentes no mesmo ciclo é a definição de SMT.`,
    `Errada. III é falsa: a 4 lê o t0 que a 3 escreve. É RAW, dependência verdadeira; o store precisa do valor calculado pela 3.`,
    `Errada. I também é verdadeira: RAW é a única dependência de dados entre registradores que a renomeação não remove.`,
    `Errada. III é falsa (entre 3 e 4 há RAW) e II, que é verdadeira, ficou de fora.`,
    `Correta. I: RAW em t0 (1 escreve, 2 lê). II: WAR em t0 (2 lê, 3 escreve); com renomeação a 3 escreve num registrador físico novo e pode adiantar. III é falsa: 3 escreve t0 e 4 lê t0, RAW. IV: SMT mistura threads no mesmo ciclo (o multithreading fino troca a cada ciclo; o grosso, em eventos longos).`
  ],
  comentario: `RAW (ler depois de escrever) é dependência verdadeira: o valor precisa passar. WAR e WAW são dependências de nome: somem quando cada escrita ganha um registrador físico novo. Entre 1 e 3 também há WAW em t0, igualmente eliminada. SMT = mesmo ciclo; fino = troca a cada ciclo; grosso = troca em evento longo.` },

{ id: 'arq-e10', semana: 2, topico: 'Paralelismo', dificuldade: 'difícil', formato: 'assercao-razao',
  enunciado: `<p>Em 2018 foram divulgados ataques (Spectre e Meltdown) em que um programa obtém dados aos quais não deveria ter acesso. O processador atacado faz previsão de desvio e execução especulativa: executa o caminho previsto antes de saber se é o certo e, se a previsão errou, descarta os resultados, que nunca chegam aos registradores nem à memória.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Um ataque desse tipo consegue extrair dados lidos durante a execução especulativa, mesmo que os resultados dessa execução tenham sido descartados.</p>
<p>PORQUE</p>
<p>II. O descarte restaura o estado da arquitetura (registradores e memória), mas não desfaz mudanças na microarquitetura, como blocos trazidos para a cache, que podem ser detectadas medindo o tempo de acesso.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    `Correta. I é verdadeira: é exatamente o que Spectre e Meltdown fazem. II é verdadeira e explica I: a instrução especulativa usa o dado secreto para escolher qual bloco trazer para a cache; depois do descarte, o atacante mede quais endereços respondem rápido e deduz o segredo.`,
    `Errada. As duas são verdadeiras, e II é justamente o mecanismo do ataque: o rastro na cache é o canal por onde o dado vaza.`,
    `Errada. II é verdadeira. Se o descarte desfizesse também o estado da cache, o ataque não funcionaria.`,
    `Errada. I é verdadeira: os ataques funcionaram em processadores reais e levaram a correções no sistema operacional, nos navegadores e no hardware.`,
    `Errada. As duas asserções são verdadeiras.`
  ],
  comentario: `Estado da arquitetura (registradores, memória) × estado da microarquitetura (cache, previsor, TLB). A especulação é invisível para a primeira, mas deixa marcas na segunda, e o tempo de acesso à cache (cerca de 1 ns contra cerca de 100 ns da DRAM) funciona como canal lateral. Desempenho e segurança andam juntos: a defesa custa desempenho.` },

{ id: 'arq-e11', semana: 3, topico: 'Processos', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>O módulo de controle do TAPI tem um só núcleo. O processo do alerta acende a luz da meia e pede ao sistema para dormir até o botão ser apertado ou passarem 60 s. Enquanto ele dorme, outros processos usam o processador. Mais tarde, a pessoa aperta o botão, e o alerta volta a executar. Em outro momento, com o alerta executando, o processo do botão, de prioridade maior, fica pronto e toma o processador.</p>
<p>Avalie as afirmativas.</p>
<p>I. Ao pedir para dormir, o alerta passa de execução para espera (bloqueado), saindo do processador por conta própria.</p>
<p>II. Quando a pessoa aperta o botão, o alerta passa diretamente de espera para execução, pois o evento que ele esperava aconteceu.</p>
<p>III. Quando o processo do botão toma o processador, o alerta passa de execução para pronto: houve preempção.</p>
<p>IV. Nesse módulo, dois processos de mesma prioridade podem estar em execução no mesmo instante.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I e II, apenas.`, `I e III, apenas.`, `II e IV, apenas.`, `I, II e III, apenas.`, `I, III e IV, apenas.`],
  correta: 1,
  comentarios: [
    `Errada. II é falsa: não existe a transição espera → execução. Quando o evento acontece, o processo vai para pronto e disputa o processador.`,
    `Correta. I: pedir E/S ou um tempo leva o processo de execução para espera, por conta própria. III: ser tirado do processador por alguém de prioridade maior leva de execução para pronto (preempção). II e IV são falsas.`,
    `Errada. II e IV são falsas: o evento leva o processo a pronto, e com um só núcleo só um processo executa por vez.`,
    `Errada. II é falsa: o processo acordado vai para a fila de prontos, e só volta a executar quando o escalonador o escolhe.`,
    `Errada. IV é falsa: com um só núcleo, só um processo está em execução em cada instante, qualquer que seja a prioridade. A impressão de simultaneidade vem das trocas rápidas.`
  ],
  comentario: `Estados: criação → pronto ⇄ execução → espera → pronto → … → término. Pronto: só falta o processador. Espera: falta um evento. Duas saídas da execução: por conta própria (vai para espera) ou tirado pelo sistema, por fim de fatia ou preempção por prioridade (vai para pronto).` },

{ id: 'arq-e12', semana: 3, topico: 'Processos', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Considere o programa em C abaixo, num sistema Unix. Todas as chamadas dão certo.</p>
<pre><code>int main(void) {
    int x = 1;
    pid_t p = fork();
    if (p == 0) {           /* filho */
        x = x + 10;
        fork();
    } else {                /* pai */
        wait(NULL);         /* espera um filho terminar */
        x = x * 2;
    }
    printf("x=%d\n", x);
    return 0;
}</code></pre>
<p>Quantas linhas o programa imprime, e com quais valores?</p>`,
  alternativas: [
    `2 linhas: x=11 (filho) e x=2 (pai).`,
    `2 linhas: x=11 (filho) e x=22 (pai).`,
    `3 linhas: x=11 (filho), x=11 (neto) e x=22 (pai).`,
    `4 linhas: x=11 (filho), x=11 (neto), x=2 (pai) e x=2 (segundo filho do pai).`,
    `3 linhas: x=11 (filho), x=11 (neto) e x=2 (pai).`
  ],
  correta: 4,
  comentarios: [
    `Errada. Esqueceu o segundo fork: o filho, já com x = 11, cria um neto, que também imprime x=11.`,
    `Errada. Supõe que o pai enxerga a mudança feita pelo filho. Depois do fork, cada processo tem seu próprio espaço de endereçamento: o x do pai continua 1 e vira 2.`,
    `Errada. A contagem de linhas está certa, mas o pai não vê o x = 11 do filho; ele calcula 1 × 2 = 2.`,
    `Errada. Trata o segundo fork como se estivesse fora do if, executado também pelo pai. Ele está dentro do ramo do filho: só o filho o executa, e são 3 processos (pai, filho e neto).`,
    `Correta. O pai cria o filho. O filho faz x = 11 e cria o neto, que herda x = 11: os dois imprimem x=11. O pai, com seu próprio x = 1, espera o filho e imprime x=2. O x=2 sai depois de pelo menos um x=11, pois o pai espera o filho terminar.`
  ],
  comentario: `fork cria uma cópia do processo: o filho continua do mesmo ponto, com uma cópia das variáveis. Daí em diante, as mudanças de um não aparecem no outro. Para contar processos, siga em que ramo cada fork está: aqui, pai → filho → neto, 3 processos e 3 printf.` }
);

// ===================== SEMANA 3 · THREADS E CONDIÇÃO DE CORRIDA =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-e13', semana: 3, topico: 'Threads', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Um processo tem três threads implementadas por uma biblioteca em modo usuário (modelo N:1): a de leitura dos botões, a do interpretador da rotina e a do aviso ao cuidador. A thread dos botões faz uma chamada de leitura bloqueante ao sistema operacional, que pode demorar 15 ms.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Enquanto essa leitura não termina, as threads do interpretador e do aviso também ficam paradas, mesmo que tenham trabalho a fazer.</p>
<p>PORQUE</p>
<p>II. No modelo N:1, o kernel enxerga cada thread do processo e escalona outra enquanto uma delas está bloqueada.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 2,
  comentarios: [
    `Errada. II é falsa: no modelo N:1 o kernel só enxerga o processo.`,
    `Errada. II é falsa, então não pode haver duas asserções verdadeiras.`,
    `Correta. I é verdadeira: o kernel vê um único fluxo; quando ele bloqueia na chamada, o processo inteiro vai para espera, com as três threads. II é falsa: quem enxerga as threads é só a biblioteca; o que II descreve é o modelo 1:1 (threads de kernel).`,
    `Errada. I é verdadeira: esse é o principal defeito das threads em modo usuário.`,
    `Errada. I é verdadeira.`
  ],
  comentario: `Modo usuário (N:1): criar e trocar threads é muito rápido (sem kernel), mas uma chamada bloqueante para todas, e o processo não usa dois núcleos ao mesmo tempo. Modo kernel (1:1): cada thread é escalonada pelo kernel; uma bloqueada não trava as outras, mas cada operação passa pelo kernel. Se a leitura ocorre 20 vezes por segundo, no N:1 as outras threads perdem 20 × 15 ms = 300 ms a cada segundo.` },

{ id: 'arq-e14', semana: 3, topico: 'Threads', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>O servidor que recebe as rotinas da terapeuta é um único processo com três threads de kernel (modelo 1:1): uma aceita conexões, outra valida as rotinas e a terceira grava o registro em disco.</p>
<p>Avalie as afirmativas.</p>
<p>I. Como as threads são do mesmo processo, a troca de uma para outra é feita sem passar pelo kernel.</p>
<p>II. As três threads compartilham as variáveis globais, o heap e os arquivos abertos do processo.</p>
<p>III. Se a thread de validação corromper o heap com um ponteiro inválido, só ela é afetada, pois cada thread tem seu próprio espaço de endereçamento.</p>
<p>IV. Cada thread tem sua própria pilha e seu próprio contexto de hardware (registradores, incluindo o contador de programa).</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`II e IV, apenas.`, `I e II, apenas.`, `II e III, apenas.`, `I, II e IV, apenas.`, `II, III e IV, apenas.`],
  correta: 0,
  comentarios: [
    `Correta. II e IV descrevem a divisão clássica: o processo é a unidade de recursos (memória, arquivos), compartilhada; a thread é a unidade de escalonamento, com registradores e pilha próprios. I e III são falsas.`,
    `Errada. I é falsa: no modelo 1:1 o kernel escalona cada thread, e a troca passa por ele. Só threads de modo usuário trocam sem o kernel. E IV, verdadeira, ficou de fora.`,
    `Errada. III é falsa: as threads dividem o mesmo espaço de endereçamento, então um heap corrompido afeta todas. E IV, verdadeira, ficou de fora.`,
    `Errada. I é falsa: threads de kernel são trocadas pelo kernel, como os processos (o custo medido é parecido).`,
    `Errada. III é falsa: não há isolamento de memória entre threads do mesmo processo; um ponteiro inválido em uma corrompe o heap de todas.`
  ],
  comentario: `Threads do mesmo processo compartilham código, dados globais, heap e arquivos; cada uma tem pilha e registradores. Por isso são baratas de criar e conversam pela memória, mas não se protegem umas das outras. Para isolar, use processos separados (como a sandbox dos navegadores).` },

{ id: 'arq-e15', semana: 3, topico: 'Condição de corrida', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Duas threads de um mesmo processo rodam num processador de dois núcleos e são criadas ao mesmo tempo:</p>
<pre><code>int saldo = 100;              /* variável global */

void *deposito(void *arg) {   /* thread A */
    saldo = saldo + 50;
    return NULL;
}

void *saque(void *arg) {      /* thread B */
    saldo = saldo - 30;
    return NULL;
}</code></pre>
<p>Cada atribuição vira três instruções de máquina: LOAD (copia saldo para um registrador), a operação no registrador e STORE (grava o registrador em saldo).</p>
<p>Depois que as duas threads terminam, quais valores de saldo são possíveis, e o que garante o valor correto?</p>`,
  alternativas: [
    `Só 120, porque cada linha em C é executada de uma vez.`,
    `120 ou 150; o valor 70 é impossível, porque o saque nunca sobrescreve um depósito.`,
    `70, 120 ou 150; envolver cada atribuição com lock e unlock de um mesmo mutex garante 120.`,
    `70, 120 ou 150; dar a cada thread o seu próprio mutex, travado em volta da atribuição, garante 120.`,
    `70, 120 ou 150; tornar saldo uma variável local de cada thread garante 120.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Uma linha em C não é indivisível: vira LOAD, operação e STORE, e a outra thread pode entrar entre elas (no outro núcleo, inclusive ao mesmo tempo).`,
    `Errada. 70 é possível: A e B leem 100; A grava 150; B grava 70 por cima. O depósito some.`,
    `Correta. Se as execuções não se intercalam, o resultado é 120. Se as duas leem 100 antes de qualquer STORE, vence quem grava por último: 150 (perde o saque) ou 70 (perde o depósito). Com o mesmo mutex, as atribuições viram regiões críticas mutuamente exclusivas e o resultado é sempre 120.`,
    `Errada. Os valores possíveis estão certos, mas mutexes diferentes não excluem nada: cada thread trava o seu e as duas entram juntas. A exclusão mútua exige a mesma trava para o mesmo dado.`,
    `Errada. Os valores estão certos, mas com variáveis locais cada thread mexe na sua cópia, e o saldo compartilhado nem muda. Some a corrida e some também o resultado.`
  ],
  comentario: `Condição de corrida: o resultado depende da intercalação. Enumerando as 20 intercalações das 6 instruções, só aparecem 70, 120 e 150. A região crítica é o trecho LOAD-operação-STORE; protegê-la com a mesma trava (ou usar uma instrução atômica, como atomic_fetch_add) garante 120. Testes que passam não provam a ausência de corrida: a intercalação ruim pode ser rara.` },

{ id: 'arq-e16', semana: 3, topico: 'Threads', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Navegadores como o Chrome dividem o trabalho em vários processos: um processo principal, que guarda os privilégios, e processos de renderização, cada um responsável pelo conteúdo de um site e rodando numa sandbox com o mínimo de permissões. Em um servidor Linux, criar um processo com fork leva cerca de 61 µs, e criar uma thread, cerca de 12 µs.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Rodar o conteúdo de cada site em um processo separado limita o que uma página maliciosa ou com defeito consegue alcançar: ela não lê a memória dos outros sites nem a do processo principal.</p>
<p>PORQUE</p>
<p>II. Criar um processo custa mais do que criar uma thread, porque o novo processo precisa de um espaço de endereçamento próprio.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 1,
  comentarios: [
    `Errada. II é verdadeira, mas não explica I. O custo maior é o preço pago pelo isolamento, e não a razão de ele existir; um custo maior, sozinho, seria até um argumento contra usar processos.`,
    `Correta. I é verdadeira: cada processo tem seu espaço de endereçamento, protegido pelo hardware, e uma página comprometida fica presa na sua sandbox. II é verdadeira: fork é cerca de 5 vezes mais caro que criar uma thread. Mas a razão de I é o isolamento de memória, não o custo de criação.`,
    `Errada. II é verdadeira: os números do enunciado mostram a diferença, e ela vem do espaço de endereçamento novo.`,
    `Errada. I é verdadeira: isolar sites em processos é uma defesa real, reforçada depois do Spectre, que lê memória dentro de um mesmo processo.`,
    `Errada. As duas asserções são verdadeiras.`
  ],
  comentario: `Em asserção-razão, verifique três coisas: I é verdadeira? II é verdadeira? II é a causa de I? Aqui, as duas são verdadeiras, mas II fala do custo, e I depende do isolamento. Processo = fronteira de proteção; thread = barata, mas sem proteção entre as threads do mesmo processo.` }
);

// ===================== SEMANA 4 · SEMÁFOROS E DEADLOCK =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-e17', semana: 4, topico: 'Semáforos e monitores', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Na pulseira sensorial, a thread do sensor põe cada amostra numa fila de 8 posições, e a thread do BLE tira as amostras da fila e as envia ao celular. A equipe escreveu o código abaixo. DOWN num semáforo em 0 bloqueia a thread até alguém fazer UP.</p>
<pre><code>/* semáforos: mutex = 1, vagas = 8, itens = 0 */

/* thread do sensor */          /* thread do BLE */
while (1) {                     while (1) {
    a = ler_sensor();               DOWN(mutex);
    DOWN(vagas);                    DOWN(itens);
    DOWN(mutex);                    a = retira(fila);
    insere(fila, a);                UP(mutex);
    UP(mutex);                      UP(vagas);
    UP(itens);                      envia(a);
}                               }</code></pre>
<p>O que pode dar errado nesse código, e como corrigir?</p>`,
  alternativas: [
    `Condição de corrida: o UP(vagas) do BLE fica fora da região crítica e pode ocorrer durante um insere do sensor. Basta mover o UP(vagas) para antes do UP(mutex).`,
    `Deadlock com a fila vazia: o BLE dorme em itens segurando mutex, e o sensor dorme em mutex antes de chegar ao UP(itens). Basta trocar a ordem dos dois DOWN do BLE.`,
    `Deadlock com a fila cheia: o sensor dorme em vagas segurando mutex, e o BLE dorme em mutex antes de chegar ao UP(vagas). Basta trocar a ordem dos dois DOWN do sensor.`,
    `Estouro da fila: o DOWN(vagas) do sensor fica fora da região crítica, e uma nona amostra pode entrar antes de o BLE retirar alguma. Basta pôr DOWN(vagas) depois de DOWN(mutex).`,
    `Nenhum defeito: cada DOWN tem um UP correspondente nas duas threads, e vagas + itens se mantém em 8; a ordem dos dois DOWN do BLE só afeta o desempenho.`
  ],
  correta: 1,
  comentarios: [
    `Errada. O UP(vagas) não mexe na fila, só no contador, e o próprio UP já é indivisível; não precisa estar dentro do mutex. Colocá-lo lá não muda nada no defeito real, que é o BLE dormir segurando mutex.`,
    `Correta. Se o BLE roda com a fila vazia, faz DOWN(mutex) (1 → 0) e bloqueia em DOWN(itens). O sensor lê, faz DOWN(vagas) e bloqueia em DOWN(mutex). Cada uma espera algo que só a outra pode liberar: deadlock. Com DOWN(itens) antes de DOWN(mutex), o BLE dorme sem segurar a trava.`,
    `Errada. No sensor a ordem já está certa: DOWN(vagas) vem antes de DOWN(mutex), então ele não dorme segurando mutex. Trocar a ordem do sensor criaria justamente esse defeito com a fila cheia. O problema está do lado do BLE.`,
    `Errada. O semáforo vagas, iniciado em 8, já impede a nona inserção: o nono DOWN(vagas) bloqueia até o BLE fazer UP(vagas). Pôr DOWN(vagas) depois de DOWN(mutex) faria o sensor dormir segurando a trava com a fila cheia: deadlock.`,
    `Errada. Ter um UP para cada DOWN não basta: a ordem importa. Com a fila vazia, o BLE dorme segurando mutex e o sistema trava, como mostra a alternativa B.`
  ],
  comentario: `Produtor-consumidor: mutex = 1 (exclusão mútua), vagas = N e itens = 0 (contadores). Regra de ouro: primeiro o DOWN do contador, depois o DOWN do mutex. Quem dorme segurando a trava impede o outro de produzir (ou consumir) o que ele mesmo espera: posse e espera mais espera circular. Para a pulseira, o resultado seria parar de vibrar.` },

{ id: 'arq-e18', semana: 4, topico: 'Deadlock', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>O servidor do TAPI controla dois tipos de recurso com o algoritmo do banqueiro: 10 conexões com o banco de dados (tipo A) e 5 canais de envio de notificações (tipo B). Cada processo declarou antes o máximo que vai usar. O estado atual, que é seguro, é:</p>
<div class="tabela-rolavel"><table>
<tr><th>Processo</th><th>Está com (A, B)</th><th>Máximo (A, B)</th></tr>
<tr><td>P1</td><td>(2, 1)</td><td>(7, 3)</td></tr>
<tr><td>P2</td><td>(3, 0)</td><td>(4, 2)</td></tr>
<tr><td>P3</td><td>(2, 2)</td><td>(5, 3)</td></tr>
<tr><td>P4</td><td>(1, 1)</td><td>(3, 2)</td></tr>
</table></div>
<p>Considere cada pedido abaixo separadamente, a partir desse estado. Qual deles o banqueiro atende imediatamente?</p>`,
  alternativas: [
    `P1 pede (1, 0).`,
    `P2 pede (0, 1).`,
    `P3 pede (1, 0).`,
    `P4 pede (1, 1).`,
    `P2 pede (1, 1).`
  ],
  correta: 3,
  comentarios: [
    `Errada. Disponível ficaria (1, 1). Necessidades: P1 (4, 2), P2 (1, 2), P3 (3, 1), P4 (2, 1). Ninguém consegue terminar: estado inseguro, e P1 espera.`,
    `Errada. Disponível ficaria (2, 0), e todo processo ainda precisa de pelo menos um canal B (P2 passaria a precisar de (1, 1)). Ninguém termina: inseguro.`,
    `Errada. Disponível ficaria (1, 1). P3 passaria a precisar de (2, 1); P4 de (2, 1); P2 de (1, 2); P1 de (5, 2). Nenhum cabe em (1, 1): inseguro.`,
    `Correta. Disponível ficaria (1, 0), e P4 passaria a precisar só de (1, 0): termina e devolve (2, 2), disponível (3, 2). Depois P2 (1, 2) → (6, 2); P3 (3, 1) → (8, 4); P1 (5, 2) → (10, 5). Ordem segura: P4, P2, P3, P1.`,
    `Errada. Disponível ficaria (1, 0). P2 passaria a precisar de (0, 1), mas não há canal B livre; os outros precisam de 2 ou mais conexões A. Inseguro.`
  ],
  comentario: `Disponível = total − alocado = (10, 5) − (8, 4) = (2, 1). Necessidade = máximo − está com: P1 (5, 2), P2 (1, 2), P3 (3, 1), P4 (2, 1). Para cada pedido: (1) ele cabe na necessidade e no disponível? (2) finja que atendeu; (3) procure uma ordem em que todos terminem, devolvendo o que têm. Se existir, atende; se não, o processo espera. Estado inseguro não é deadlock: é perder a garantia de que todos terminam.` },

{ id: 'arq-e19', semana: 4, topico: 'Deadlock', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Num sistema com várias threads que usam travas sobre recursos compartilhados, a equipe discute como lidar com deadlock. Lembre que deadlock exige, ao mesmo tempo, exclusão mútua, posse e espera, não preempção e espera circular.</p>
<p>Avalie as afirmativas.</p>
<p>I. Impor que todas as threads adquiram as travas sempre na mesma ordem global quebra a espera circular e, portanto, impede deadlock entre essas travas.</p>
<p>II. Exigir que cada thread peça todos os recursos de que vai precisar de uma só vez, antes de começar, quebra a condição de não preempção.</p>
<p>III. O algoritmo do banqueiro é uma técnica de prevenção: por construção, ele elimina uma das quatro condições.</p>
<p>IV. No jantar dos filósofos, com cinco filósofos e cinco garfos, permitir no máximo quatro filósofos à mesa ao mesmo tempo (semáforo contador iniciado em 4) garante que pelo menos um deles consiga os dois garfos.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `II e III, apenas.`, `I e IV, apenas.`, `I, II e IV, apenas.`, `II, III e IV, apenas.`],
  correta: 2,
  comentarios: [
    `Errada. IV também é verdadeira: com quatro filósofos e cinco garfos, sobra um garfo, e algum filósofo consegue o par.`,
    `Errada. II e III são falsas: pedir tudo de uma vez quebra posse e espera; o banqueiro evita, a cada pedido, estados inseguros, sem eliminar nenhuma condição.`,
    `Correta. I: com ordem global, nenhuma thread espera por uma trava "anterior" à que já tem, e o ciclo não fecha. IV: quatro filósofos disputando cinco garfos não formam o ciclo completo; pelo menos um come e depois libera os garfos.`,
    `Errada. II é falsa: pedir tudo antes de começar impede que alguém segure recursos enquanto espera outros, ou seja, quebra posse e espera. Não preempção é quebrada quando o sistema pode tomar um recurso de quem o segura.`,
    `Errada. II e III são falsas, e I, verdadeira, ficou de fora.`
  ],
  comentario: `Prevenir = quebrar uma condição por construção (ordem global quebra a espera circular; pedir tudo de uma vez quebra posse e espera; tomar recursos quebra a não preempção). Evitar = decidir a cada pedido se o estado continua seguro (banqueiro). Detectar e corrigir = procurar ciclos e abortar ou desfazer um processo.` },

{ id: 'arq-e20', semana: 4, topico: 'Deadlock', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>No grafo de alocação de recursos de um sistema há dois recursos: R1, com uma unidade, e R2, com duas. P1 está com R1 e pede R2. P2 está com uma unidade de R2 e pede R1. P3 está com a outra unidade de R2 e não pede nada. O grafo tem o ciclo P1 → R2 → P2 → R1 → P1.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Como o grafo tem um ciclo, o sistema está em deadlock.</p>
<p>PORQUE</p>
<p>II. Quando os recursos têm várias unidades, um ciclo no grafo de alocação é condição necessária, mas não suficiente, para haver deadlock.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    `Errada. I é falsa: P3 não espera nada, termina e devolve sua unidade de R2; P1 a recebe, termina e solta R1; P2 segue.`,
    `Errada. I é falsa, então não há duas asserções verdadeiras.`,
    `Errada. Está invertido: I é falsa e II é verdadeira.`,
    `Correta. I é falsa: o ciclo existe, mas R2 tem uma unidade fora dele, com P3, que vai liberá-la. II é verdadeira e é justamente o motivo de I ser falsa: com várias unidades por recurso, ciclo não garante deadlock.`,
    `Errada. II é verdadeira: sem ciclo não há deadlock (necessária), mas um ciclo pode se desfazer quando há unidades com processos fora dele (não suficiente).`
  ],
  comentario: `Regra do grafo: com uma unidade por recurso, ciclo ⇔ deadlock. Com várias unidades, ciclo é necessário, mas não suficiente. Para decidir, simule: ache um processo que pode terminar com o que há livre, devolva os recursos dele e repita. Se P3 também pedisse R1, aí sim haveria deadlock.` }
);

// ===================== SEMANA 4 · SEMÁFORO E ESPERA · SEMANA 5 · ESCALONAMENTO E PAGINAÇÃO =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-e21', semana: 4, topico: 'Semáforos e monitores', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>Um gateway BLE aceita no máximo duas conexões simultâneas, controladas por um semáforo contador conexoes, iniciado em 2. Cada tarefa faz DOWN(conexoes) antes de conectar e UP(conexoes) ao desconectar. O semáforo segue estas regras: o valor nunca fica negativo; DOWN num semáforo em 0 põe a tarefa numa fila FIFO; UP com alguém na fila acorda o primeiro, que fica com a conexão, e o valor não muda; UP sem ninguém na fila soma 1.</p>
<p>As operações acontecem nesta ordem: T1 DOWN, T2 DOWN, T3 DOWN, T1 UP, T4 DOWN, T2 UP, T3 UP.</p>
<p>Avalie as afirmativas.</p>
<p>I. Logo depois do DOWN de T3, o valor do semáforo é −1, indicando uma tarefa na fila.</p>
<p>II. Quando T1 faz UP, T3 acorda e passa a usar uma conexão, e o valor do semáforo continua 0.</p>
<p>III. Ao final da sequência, o valor do semáforo é 1, e apenas T4 está conectada.</p>
<p>IV. Se T2 nunca fizesse UP, T4 ficaria bloqueada para sempre.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I e II, apenas.`, `II, apenas.`, `I, III e IV, apenas.`, `II e III, apenas.`, `II, III e IV, apenas.`],
  correta: 3,
  comentarios: [
    `Errada. I é falsa: pelas regras dadas, o valor nunca fica negativo. T3 vai para a fila e o valor fica em 0. (Há implementações que contam a fila com valores negativos, mas não é o caso aqui.)`,
    `Errada. III também é verdadeira: depois do UP de T3, ninguém espera, o valor sobe para 1, e só T4 continua conectada.`,
    `Errada. I e IV são falsas: o valor não fica negativo, e o UP de T3 acordaria T4 mesmo sem o UP de T2.`,
    `Correta. Valores: 2 → 1 (T1) → 0 (T2) → 0 com T3 na fila → T1 UP acorda T3, fica 0 → T4 vai para a fila → T2 UP acorda T4, fica 0 → T3 UP sem fila, 1. Conectada no fim: só T4.`,
    `Errada. IV é falsa: sem o UP de T2, o próximo UP (de T3) encontraria T4 na fila e a acordaria.`
  ],
  comentario: `Semáforo contador: o valor é o número de recursos livres. DOWN pega um (ou dorme se não há); UP devolve um (ou passa direto para quem espera). Para seguir uma sequência, monte uma tabela com três colunas: valor, fila e quem está usando. O valor inicial diz o uso: 1 = exclusão mútua, 0 = esperar evento, N = contar recursos.` },

{ id: 'arq-e22', semana: 4, topico: 'Exclusão mútua', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Num microcontrolador de um só núcleo, com escalonamento preemptivo por fatia de tempo, a tarefa A segura uma trava enquanto faz um cálculo de cerca de 1 s. A tarefa B, de mesma prioridade, precisa da mesma trava. Há duas formas de B esperar: girando num laço que testa a trava sem parar (espera ocupada) ou dormindo num semáforo até A liberá-la.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Com a espera ocupada, A termina o cálculo mais cedo do que se B estivesse dormindo no semáforo, porque B percebe a liberação da trava sem atraso.</p>
<p>PORQUE</p>
<p>II. Durante a espera ocupada, B fica no estado de espera (bloqueada) e não consome tempo de processador.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 4,
  comentarios: [
    `Errada. As duas asserções são falsas.`,
    `Errada. As duas asserções são falsas.`,
    `Errada. I é falsa: B girando divide o único núcleo com A, que passa a ter cerca de metade do processador e leva perto de 2 s.`,
    `Errada. II é falsa: na espera ocupada, B está pronta ou em execução o tempo todo, testando a trava; é isso que a torna cara.`,
    `Correta. I é falsa: com um núcleo só, cada fatia que B gasta girando é tirada de A, que demora cerca do dobro. II é falsa: quem gira está executando; quem fica em espera, sem gastar processador, é quem dorme no semáforo.`
  ],
  comentario: `Espera ocupada (spinlock, test-and-set em laço) só compensa quando a espera é muito curta e há outro núcleo trabalhando. Num núcleo só, girar rouba o processador de quem precisa terminar. Medido: com 1 núcleo, o aviso sai em cerca de 2,04 s com B girando, contra 1,01 s com B bloqueada num semáforo.` },

{ id: 'arq-e23', semana: 5, topico: 'Escalonamento', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Quatro processos chegam ao sistema nos instantes abaixo (em unidades de tempo, u.t.). Não há E/S nem custo de troca de contexto.</p>
<div class="tabela-rolavel"><table>
<tr><th>Processo</th><th>A</th><th>B</th><th>C</th><th>D</th></tr>
<tr><td>Chegada</td><td>0</td><td>1</td><td>2</td><td>4</td></tr>
<tr><td>Tempo de CPU</td><td>6</td><td>3</td><td>7</td><td>2</td></tr>
</table></div>
<p>O escalonador usa SRTF (menor tempo restante primeiro, preemptivo): a cada chegada ou término, executa o processo pronto com menos tempo de CPU restante; empates favorecem quem chegou antes.</p>
<p>Qual é o tempo médio de espera (tempo na fila de prontos)?</p>`,
  alternativas: [`4,5 u.t.`, `6,0 u.t.`, `8,0 u.t.`, `5,25 u.t.`, `3,5 u.t.`],
  correta: 4,
  comentarios: [
    `Errada. 4,5 é o SJF não preemptivo: A roda até 6 sem ser interrompido; depois D (6–8), B (8–11) e C (11–18); esperas 0, 7, 9 e 2.`,
    `Errada. 6,0 é o FIFO: A (0–6), B (6–9), C (9–16), D (16–18); esperas 0, 5, 7 e 12.`,
    `Errada. 8,0 é o turnaround médio do SRTF (11 + 3 + 16 + 2 = 32, dividido por 4), não a espera. Espera = turnaround − tempo de CPU.`,
    `Errada. Calculou término − tempo de CPU sem descontar a chegada: 5, 1, 11 e 4, média 5,25. A espera conta a partir da chegada.`,
    `Correta. Linha do tempo: A (0–1), B chega com 3 &lt; 5 restantes de A e toma o processador (1–4), D chega em 4 com 2 e roda (4–6), A volta (6–11), C (11–18). Esperas: A = 11 − 0 − 6 = 5; B = 4 − 1 − 3 = 0; C = 18 − 2 − 7 = 9; D = 6 − 4 − 2 = 0. Média = 14/4 = 3,5.`
  ],
  comentario: `Fórmulas: turnaround = término − chegada; espera = turnaround − tempo de CPU. Simule em uma linha do tempo, decidindo de novo a cada chegada ou término. O SRTF minimiza a espera média, mas exige conhecer (ou estimar) o tempo restante e pode deixar os longos esperando muito (aqui, C espera 9 u.t.).` },

{ id: 'arq-e24', semana: 5, topico: 'Memória virtual e paginação', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um processo recebe 3 quadros (frames), vazios no início, e referencia as páginas na ordem abaixo. A página 1 contém o laço principal do programa, por isso aparece com frequência.</p>
<p class="mono">1 &nbsp;2 &nbsp;3 &nbsp;1 &nbsp;4 &nbsp;1 &nbsp;5 &nbsp;2 &nbsp;1 &nbsp;4 &nbsp;3 &nbsp;1</p>
<p>Quantos page faults ocorrem com FIFO, com LRU e com o algoritmo ótimo, respectivamente, contando as três primeiras cargas?</p>`,
  alternativas: [`8, 10 e 7.`, `9, 8 e 7.`, `10, 8 e 7.`, `10, 10 e 7.`, `10, 8 e 6.`],
  correta: 2,
  comentarios: [
    `Errada. FIFO e LRU estão trocados. O FIFO é o pior aqui porque tira a página 1 por ser a mais antiga, mesmo sendo a mais usada.`,
    `Errada. O FIFO dá 10, não 9: ele só acerta duas referências (a 4ª e a 9ª).`,
    `Correta. FIFO: só acerta a 4ª e a 9ª referências; nas 5ª e 6ª ele tira a página 1 e logo precisa dela de novo: 10 faltas. LRU: acerta a 4ª, 6ª, 9ª e 12ª: 8 faltas. Ótimo: acerta a 4ª, 6ª, 8ª, 9ª e 12ª: 7 faltas.`,
    `Errada. O LRU nunca expulsa a página 1, que é usada a cada poucas referências; por isso acerta 4 vezes e fica com 8 faltas.`,
    `Errada. O ótimo dá 7: além das 3 cargas, faltam 4 (páginas 4, 5, 4 e 3). Não há como acertar mais de 5 das 12 referências com 3 quadros.`
  ],
  comentario: `FIFO tira a que entrou há mais tempo; LRU, a que está há mais tempo sem uso; ótimo, a que vai demorar mais para ser usada (referência teórica). Aqui o FIFO sofre o defeito clássico: idade não é uso. Na 5ª referência (página 4) ele expulsa a 1, que tinha acabado de ser usada, e falta de novo logo na 6ª. Simulação: FIFO 1F 2F 3F 1 4F 1F 5F 2F 1 4F 3F 1F; LRU 1F 2F 3F 1 4F 1 5F 2F 1 4F 3F 1.` }
);

// ===================== SEMANA 5 · MEMÓRIA E E/S =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-e25', semana: 5, topico: 'Memória virtual e paginação', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Um programa aloca 1 GiB de memória nova e escreve em toda ela. O sistema traz cada página para a memória física no primeiro acesso (paginação por demanda). Com páginas de 4 KiB, a medição mostrou cerca de 262 mil page faults e 0,49 s; com páginas grandes de 2 MiB, cerca de 500 page faults e 0,15 s.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Para esse programa, usar páginas de 2 MiB em vez de 4 KiB reduz drasticamente o número de page faults, porque cada falta traz para a memória uma região 512 vezes maior.</p>
<p>PORQUE</p>
<p>II. Páginas maiores eliminam a fragmentação interna, pois cada processo passa a receber exatamente a quantidade de memória de que precisa.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 2,
  comentarios: [
    `Errada. II é falsa, então não pode justificar I.`,
    `Errada. II é falsa: páginas maiores aumentam a fragmentação interna.`,
    `Correta. I é verdadeira: 1 GiB / 4 KiB = 262.144 páginas, contra 1 GiB / 2 MiB = 512; cada falta cobre 2 MiB / 4 KiB = 512 vezes mais memória. II é falsa: a última página de cada região fica, em média, meio vazia, e com 2 MiB essa sobra pode chegar a quase 2 MiB. Página grande reduz faltas e pressão na TLB, ao preço de mais fragmentação interna.`,
    `Errada. I é verdadeira: os números do enunciado confirmam a queda de cerca de 262 mil para cerca de 500 faltas.`,
    `Errada. I é verdadeira; só II é falsa.`
  ],
  comentario: `Tamanho de página é um compromisso. Páginas grandes: menos faltas, tabelas menores, uma entrada da TLB cobre mais memória. Páginas pequenas: menos desperdício na última página (fragmentação interna) e carga mais fina. A paginação elimina a fragmentação externa, nunca a interna.` },

{ id: 'arq-e26', semana: 5, topico: 'Entrada e saída', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>O módulo de controle do TAPI lida com três dispositivos: um botão, apertado poucas vezes por minuto, que exige resposta rápida; um som de alerta de 32 KiB, copiado da flash para o periférico de áudio; e um sensor de temperatura, lido uma vez por minuto.</p>
<p>Avalie as afirmativas sobre as técnicas de E/S.</p>
<p>I. Com DMA, a cópia do som passa a ser instantânea, pois o controlador de DMA transfere o bloco sem usar o barramento de memória.</p>
<p>II. Na E/S programada (polling), o processador fica ocupado durante toda a transferência, testando o estado do controlador e copiando cada palavra.</p>
<p>III. Com DMA, o processador programa a transferência (origem, destino e tamanho), fica livre durante a cópia e é avisado por uma interrupção no fim do bloco.</p>
<p>IV. Para o botão, interrupção é mais adequada que um laço de polling contínuo, pois o evento é raro e o processador não precisa testar o pino o tempo todo.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`II e III, apenas.`, `II, III e IV, apenas.`, `I e IV, apenas.`, `I, II e III, apenas.`, `I, II, III e IV.`],
  correta: 1,
  comentarios: [
    `Errada. IV também é verdadeira: interrupção é o caminho natural para eventos raros que pedem resposta rápida.`,
    `Correta. II descreve a E/S programada; III, o DMA; IV, o uso típico de interrupção. I é falsa: o DMA usa o barramento e a transferência continua levando tempo; o que cai é o tempo de processador gasto com ela.`,
    `Errada. I é falsa, e II e III, verdadeiras, ficaram de fora.`,
    `Errada. I é falsa: a transferência por DMA não é instantânea e usa o barramento de memória (disputando-o com o processador). E IV, verdadeira, ficou de fora.`,
    `Errada. I é falsa: DMA tira a cópia das mãos do processador, mas não a torna instantânea nem dispensa o barramento.`
  ],
  comentario: `E/S programada: CPU ocupada o tempo todo. Interrupção: CPU livre entre eventos, uma interrupção por evento ou palavra. DMA: CPU só programa o início e trata uma interrupção no fim de cada bloco. Exemplo de conta: 32 KiB copiados de 4 em 4 bytes são 8.192 cópias pela CPU; com DMA em blocos de 4 KiB, são 8 interrupções.` },

{ id: 'arq-e27', semana: 5, topico: 'Memória virtual e paginação', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Um processo referencia as páginas na ordem 1 2 3 4 1 2 5 1 2 3 4 5. Com o algoritmo FIFO de substituição, a simulação deu 9 page faults com 3 quadros e 10 page faults com 4 quadros. Com LRU, a mesma sequência deu 10 faults com 3 quadros e 8 com 4.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Com FIFO, dar mais quadros a um processo pode aumentar o número de page faults.</p>
<p>PORQUE</p>
<p>II. O LRU é um algoritmo de pilha: para qualquer sequência, as páginas que ele mantém com n quadros estão sempre contidas nas que manteria com n + 1 quadros.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 1,
  comentarios: [
    `Errada. As duas são verdadeiras, mas II fala do LRU, e I, do FIFO. A propriedade de pilha explica por que o LRU não sofre a anomalia; não explica por que o FIFO sofre.`,
    `Correta. I é verdadeira: é a anomalia de Belady, confirmada pela simulação (9 faltas com 3 quadros, 10 com 4). II é verdadeira: o LRU (como o ótimo) é algoritmo de pilha, e por isso mais quadros nunca aumentam suas faltas (10 → 8). Mas II não justifica I: a causa da anomalia é o FIFO não ter essa propriedade.`,
    `Errada. II é verdadeira: as páginas mantidas pelo LRU com n quadros são as n usadas mais recentemente, sempre contidas nas n + 1 mais recentes.`,
    `Errada. I é verdadeira: os próprios números do enunciado mostram 9 faltas com 3 quadros e 10 com 4.`,
    `Errada. As duas asserções são verdadeiras.`
  ],
  comentario: `Anomalia de Belady: com FIFO, mais memória pode dar mais faltas, porque o conjunto de páginas com 4 quadros não contém necessariamente o conjunto com 3. LRU e ótimo são algoritmos de pilha e não sofrem a anomalia. Em asserção-razão, duas verdades sobre assuntos vizinhos não bastam: II precisa ser a causa de I.` },

{ id: 'arq-e28', semana: 5, topico: 'Gerência de memória', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Um sistema usa paginação com páginas de 4 KiB (deslocamento de 12 bits). Na tabela de páginas de um processo, a página 5 está no frame 0x12, com bit de validade 1. Outro sistema, sem paginação, usa segmentação: o segmento 3 de um processo tem base 8000 e limite 600 (em bytes).</p>
<p>Avalie as afirmativas.</p>
<p>I. Quando a soma dos working sets dos processos passa da memória física, admitir mais processos aumenta a utilização do processador, pois há mais processos prontos para executar.</p>
<p>II. No segundo sistema, o endereço lógico (3, 650) é traduzido para o endereço físico 8650.</p>
<p>III. No primeiro sistema, o endereço virtual 0x5C3A corresponde ao endereço físico 0x12C3A.</p>
<p>IV. A paginação elimina a fragmentação externa, mas mantém a fragmentação interna, em geral na última página de cada região.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`III e IV, apenas.`, `II e III, apenas.`, `I e IV, apenas.`, `II, III e IV, apenas.`, `I, III e IV, apenas.`],
  correta: 0,
  comentarios: [
    `Correta. III: página = 0x5C3A >> 12 = 5; deslocamento = 0xC3A; físico = 0x12 × 0x1000 + 0xC3A = 0x12C3A. IV: blocos de tamanho fixo não deixam buracos entre si, mas a última página de cada região raramente fica cheia. I e II são falsas.`,
    `Errada. II é falsa: o deslocamento 650 passa do limite 600, e o hardware gera uma exceção (violação de segmento) em vez de traduzir. E IV, verdadeira, ficou de fora.`,
    `Errada. I é falsa: é a receita do thrashing. Os processos roubam páginas uns dos outros e passam mais tempo esperando o disco do que executando, e a utilização do processador cai. E III, verdadeira, ficou de fora.`,
    `Errada. II é falsa: antes de somar a base, o hardware compara o deslocamento com o limite, e 650 ≥ 600 gera exceção.`,
    `Errada. I é falsa: com os working sets somados maiores que a memória, o sistema entra em thrashing, e a utilização do processador cai em vez de subir.`
  ],
  comentario: `Tradução por paginação: separe página e deslocamento, troque a página pelo frame, mantenha o deslocamento. Segmentação: confira deslocamento &lt; limite e só então some a base. Fragmentação interna = sobra dentro do bloco (última página); externa = sobra entre blocos (partições variáveis, segmentação). Thrashing aparece quando os working sets somados não cabem na memória.` }
);
