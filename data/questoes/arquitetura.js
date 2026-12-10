// Questões de Arquitetura de Computadores e Sistemas Operacionais no padrão da prova do Inteli:
// cenário curto, 4 alternativas, decisão ou diagnóstico justificado. Contas conferidas com node.
window.DATA.arquitetura.questoes = [];

// ===================== SEMANA 2 · FUNDAMENTOS, DESEMPENHO, MEMÓRIA, PIPELINE =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-p01', semana: 2, topico: 'Fundamentos de arquitetura', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma startup de automação residencial usa um microcontrolador em que o <b>programa fica gravado em uma memória</b> e as <b>variáveis ficam em outra memória</b>, cada uma com seu próprio barramento. Por isso, o processador consegue buscar a próxima instrução ao mesmo tempo em que lê ou grava um dado.</p>
<p>Assinale a opção que classifica corretamente essa organização.</p>`,
  alternativas: [
    `É uma arquitetura de Von Neumann, pois o processador executa um programa armazenado em memória, uma instrução depois da outra.`,
    `É uma arquitetura Harvard, pois instruções e dados ficam em memórias separadas e podem ser acessados ao mesmo tempo.`,
    `É uma arquitetura de Von Neumann, pois ter duas memórias com barramentos próprios é o que caracteriza o gargalo de Von Neumann.`,
    `É uma arquitetura Harvard, pois nela o programa é executado direto do código-fonte, sem passar por tradução para instruções.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Programa armazenado existe nas duas arquiteturas. O que define Von Neumann é programa e dados na mesma memória e no mesmo barramento.`,
    `Correta. Harvard separa a memória de instruções da memória de dados, o que permite buscar instrução e dado ao mesmo tempo.`,
    `Errada. O gargalo de Von Neumann vem do contrário: uma única memória e um único barramento, com uma busca por vez.`,
    `Errada. Harvard trata de como a memória é organizada, não de como o código é traduzido. O microcontrolador executa instruções de máquina.`
  ] },

{ id: 'arq-p02', semana: 2, topico: 'Fundamentos de arquitetura', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um laboratório de pesquisa vai trocar os computadores por modelos de <b>outro fabricante</b>. Os processadores novos têm projeto interno diferente (mais estágios de pipeline, cache maior), mas implementam a <b>mesma ISA</b> dos antigos. A equipe quer saber se os programas já compilados precisam ser recompilados.</p>
<p>Assinale a opção que apresenta a resposta correta e a justificativa.</p>`,
  alternativas: [
    `Precisam ser recompilados, pois o número de estágios do pipeline faz parte da ISA e muda o código de máquina gerado.`,
    `Precisam ser recompilados, pois cada fabricante define a própria organização e o binário depende do projeto interno do chip.`,
    `Não precisam, pois os processadores atuais interpretam o código-fonte e a ISA só importa para programas em linguagem de montagem.`,
    `Não precisam, pois a ISA é o que o software enxerga, e a organização interna pode mudar sem afetar o binário.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Pipeline e cache são organização (como o chip executa), não ISA. Mudam o desempenho, não as instruções aceitas.`,
    `Errada. O binário depende da ISA. Uma mesma ISA pode ter várias organizações, de fabricantes diferentes.`,
    `Errada. A conclusão está certa, mas o motivo não: o processador executa instruções de máquina da ISA, não código-fonte.`,
    `Correta. A ISA é o contrato entre software e hardware. Se ela é a mesma, o binário roda, mesmo com organização interna diferente.`
  ] },

{ id: 'arq-p03', semana: 2, topico: 'Fundamentos de arquitetura', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma equipe de ciência de dados escreve <i>scripts</i> curtos, que mudam várias vezes por dia e são executados logo depois de cada alteração. Outra equipe da mesma empresa mantém um <b>simulador numérico</b> que quase não muda e passa <b>horas executando</b> o mesmo laço de cálculo.</p>
<p>Assinale a opção que indica a forma de tradução mais adequada para o simulador e o motivo.</p>`,
  alternativas: [
    `Compilação, pois o programa inteiro é traduzido uma vez, antes de rodar, e a execução fica mais rápida.`,
    `Interpretação, pois traduzir cada instrução no momento em que ela roda evita repetir a tradução nas iterações do laço.`,
    `Interpretação, pois o interpretador gera um executável otimizado que pode ser reaproveitado nas execuções seguintes.`,
    `Compilação, pois o compilador traduz enquanto o programa roda e por isso se adapta melhor a programas que mudam pouco.`
  ],
  correta: 0,
  comentarios: [
    `Correta. O compilador traduz tudo antes da execução. Para um programa estável que roda por horas, o custo de compilar se paga.`,
    `Errada. O interpretador traduz enquanto roda e paga esse custo durante a execução, o que deixa o laço mais lento.`,
    `Errada. Quem gera o executável antes de rodar é o compilador. O interpretador traduz durante a execução.`,
    `Errada. Traduzir enquanto roda é o que faz o interpretador. O compilador traduz o programa inteiro antes.`
  ] },

{ id: 'arq-p04', semana: 2, topico: 'Desempenho', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe de visão computacional vai escolher entre dois processadores de mesma ISA para rodar o mesmo binário, que executa <b>4 × 10<sup>9</sup> instruções</b>.</p>
<ul><li>Processador A: clock de <b>2 GHz</b> e CPI médio <b>2</b>.</li><li>Processador B: clock de <b>4 GHz</b> e CPI médio <b>5</b>.</li></ul>
<p>Um integrante defende o B por ter o clock mais alto. Usando Tempo = IC × CPI / f, qual processador termina o programa primeiro?</p>`,
  alternativas: [
    `O B, pois leva 1 s contra 2 s do A: o tempo é o número de instruções dividido pela frequência do clock.`,
    `O B, pois um clock de 4 GHz executa o dobro de instruções por segundo que um clock de 2 GHz.`,
    `O A, pois leva 4 s contra 5 s do B: o CPI menor compensa o clock mais baixo.`,
    `Os dois empatam, pois têm a mesma ISA e por isso executam o mesmo número de instruções.`
  ],
  correta: 2,
  comentarios: [
    `Errada. A conta ignorou o CPI. Cada instrução gasta vários ciclos, e o B gasta 5 por instrução.`,
    `Errada. O clock mede ciclos por segundo, não instruções por segundo. Com CPI 5, o B faz 0,8 × 10<sup>9</sup> instruções por segundo; o A faz 1 × 10<sup>9</sup>.`,
    `Correta. A: 4 × 10<sup>9</sup> × 2 / 2 × 10<sup>9</sup> = 4 s. B: 4 × 10<sup>9</sup> × 5 / 4 × 10<sup>9</sup> = 5 s.`,
    `Errada. O IC é igual, mas o tempo também depende do CPI e da frequência, que são diferentes.`
  ] },

{ id: 'arq-p05', semana: 2, topico: 'Desempenho', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O relatório mensal de uma empresa de logística leva <b>100 s</b> para ser gerado. A medição mostrou que <b>80 s</b> são gastos em um cálculo que pode ser dividido entre núcleos e <b>20 s</b> em leitura de arquivo, que continua sequencial. A equipe vai usar um servidor em que a parte do cálculo fica <b>4 vezes mais rápida</b>.</p>
<p>Com base na Lei de Amdahl, qual é o ganho no tempo total do relatório?</p>`,
  alternativas: [
    `4 vezes, pois o cálculo é a maior parte do programa e o ganho dele vale para o tempo total.`,
    `2,5 vezes, pois os 80 s caem para 20 s e os outros 20 s não mudam: 100 / 40.`,
    `3,2 vezes, pois 80% do programa fica 4 vezes mais rápido: 0,8 × 4.`,
    `5 vezes, pois a parte que não melhora é 1/5 do tempo: 1 / (1 − 0,8).`
  ],
  correta: 1,
  comentarios: [
    `Errada. Só a fração melhorada é dividida por 4. Os 20 s de leitura continuam inteiros.`,
    `Correta. Tempo novo = 20 + 80/4 = 40 s. Ganho = 100/40 = 2,5.`,
    `Errada. Não se multiplica a fração pelo ganho. A conta é 1 / ((1 − F) + F/s) = 1 / (0,2 + 0,2).`,
    `Errada. 5 é o ganho máximo, que só seria atingido se o cálculo ficasse instantâneo.`
  ] },

{ id: 'arq-p06', semana: 2, topico: 'Hierarquia de memória e cache', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma equipe projeta um registrador de temperatura para câmaras frias. O aparelho precisa <b>manter as configurações e as últimas leituras mesmo depois de ficar sem energia</b>. As gravações são poucas (uma a cada 10 minutos) e a velocidade de escrita não é crítica.</p>
<p>Qual tipo de memória é o mais adequado para guardar esses dados?</p>`,
  alternativas: [
    `SRAM, pois é a mais rápida das três e não precisa de refresh para manter o conteúdo.`,
    `DRAM, pois é barata por bit e é a memória usada como memória principal dos computadores atuais.`,
    `Flash, pois não perde os dados sem energia, e a escrita lenta não pesa com poucas gravações.`,
    `SRAM, pois é a memória usada na cache e a cache preserva os dados usados recentemente.`
  ],
  correta: 2,
  comentarios: [
    `Errada. A SRAM é rápida, mas é volátil: perde o conteúdo quando a energia acaba.`,
    `Errada. A DRAM também é volátil e ainda precisa de refresh periódico.`,
    `Correta. A flash é não volátil. Seus pontos fracos (escrita lenta e desgaste) não atrapalham com poucas gravações.`,
    `Errada. "Usados recentemente" se refere à localidade temporal, não a manter dados sem energia. A cache é volátil.`
  ] },

{ id: 'arq-p07', semana: 2, topico: 'Hierarquia de memória e cache', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um programa de processamento de áudio percorre dois vetores, <code>A</code> e <code>B</code>, alternando os acessos: <code>A[0], B[0], A[1], B[1], ...</code>. A cache é de <b>mapeamento direto</b> e os endereços de <code>A[i]</code> e <code>B[i]</code> caem <b>na mesma linha</b>. A medição mostra falta em quase todos os acessos, embora a maior parte da cache esteja vazia.</p>
<p>Qual é o diagnóstico correto e a medida que corrige a causa?</p>`,
  alternativas: [
    `Faltas de conflito, pois os dois blocos disputam o mesmo lugar; a medida é usar uma cache associativa de 2 vias.`,
    `Faltas de capacidade, pois os dados usados não cabem na cache; a medida é aumentar o tamanho total da cache.`,
    `Faltas compulsórias, pois é o primeiro acesso a cada bloco; a medida é trocar write-through por write-back.`,
    `Falta de localidade espacial, pois os acessos são sequenciais; a medida é reduzir o tamanho do bloco da cache.`
  ],
  correta: 0,
  comentarios: [
    `Correta. No mapeamento direto cada bloco só tem um lugar. A e B se expulsam a cada acesso; com 2 vias no conjunto, os dois cabem.`,
    `Errada. A cache está quase vazia, então não falta espaço. O problema é onde os blocos podem ficar.`,
    `Errada. Os blocos são acessados várias vezes, não só na primeira. A política de escrita não muda onde o bloco é colocado.`,
    `Errada. Acesso sequencial tem boa localidade espacial. Bloco menor não impede que A e B caiam na mesma linha.`
  ] },

{ id: 'arq-p08', semana: 2, topico: 'Hierarquia de memória e cache', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>O processador de um servidor de banco de dados tem cache com tempo de acerto de <b>1 ns</b>, taxa de falta de <b>5%</b> e penalidade de falta de <b>100 ns</b>. A equipe só tem orçamento para uma das melhorias:</p>
<ul><li><b>X:</b> uma cache maior, que reduz a taxa de falta para <b>2%</b>.</li><li><b>Y:</b> uma memória principal mais rápida, que reduz a penalidade para <b>60 ns</b>.</li></ul>
<p>Com base em AMAT = acerto + taxa de falta × penalidade, qual melhoria deve ser escolhida?</p>`,
  alternativas: [
    `A Y, pois ela tira 40 ns de cada acesso à memória, enquanto a X só muda 3% dos acessos.`,
    `A X, pois o AMAT cai de 5 ns para 2 ns, já que o tempo de acerto só é pago nos acessos sem falta.`,
    `Nenhuma faz diferença, pois o AMAT é dominado pelo tempo de acerto, que é pago em todos os acessos.`,
    `A X, pois o AMAT cai de 6 ns para 3 ns, contra 4 ns da Y.`
  ],
  correta: 3,
  comentarios: [
    `Errada. A penalidade só é paga nas faltas (5% dos acessos). Com Y, o AMAT é 1 + 0,05 × 60 = 4 ns.`,
    `Errada. A escolha está certa, mas a conta não: o tempo de acerto é pago em todos os acessos. O AMAT atual é 6 ns e o de X é 3 ns.`,
    `Errada. Hoje o AMAT é 1 + 0,05 × 100 = 6 ns: 5 dos 6 ns vêm das faltas.`,
    `Correta. Atual: 1 + 0,05 × 100 = 6 ns. X: 1 + 0,02 × 100 = 3 ns. Y: 1 + 0,05 × 60 = 4 ns.`
  ] },

{ id: 'arq-p09', semana: 2, topico: 'Pipeline', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma equipe de sistemas embarcados compara dois processadores para um controlador de esteira: um sem pipeline, que gasta 5 ciclos por instrução, e outro com <b>pipeline de 5 estágios</b>. O teste é um trecho de <b>100 instruções</b>, sem bolhas. A equipe anotou as afirmações a seguir.</p>
<p>I. No processador com pipeline, o trecho termina em 104 ciclos, contra 500 ciclos no processador sem pipeline.</p>
<p>II. O pipeline reduz o tempo que cada instrução leva para atravessar o processador, de 5 ciclos para 1 ciclo.</p>
<p>III. Na execução especulativa, o processador executa o caminho previsto de um desvio e descarta os resultados se a previsão estava errada.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `I e III, apenas.`, `II e III, apenas.`, `I, II e III.`],
  correta: 1,
  comentarios: [
    `Errada. I é verdadeira, mas III também é: especular é executar o caminho previsto e descartar se errou.`,
    `Correta. I: k + (N − 1) = 5 + 99 = 104. III descreve a especulação. II é falsa: cada instrução continua passando pelos 5 estágios.`,
    `Errada. II é falsa: o pipeline aumenta a vazão (instruções terminadas por ciclo), não encurta cada instrução. E I é verdadeira.`,
    `Errada. II é falsa: a latência de cada instrução continua sendo 5 ciclos; o que melhora é a vazão.`
  ] },

{ id: 'arq-p10', semana: 2, topico: 'Dependências e previsão de desvio', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Ao revisar o código de máquina de um filtro digital, uma engenheira encontra duas instruções seguidas em um processador com pipeline de 5 estágios (o primeiro registrador é o destino):</p>
<pre><code>add r1, r2, r3    ; r1 = r2 + r3
sub r4, r1, r5    ; r4 = r1 - r5</code></pre>
<p>Qual é a dependência entre as duas instruções e como o processador a resolve sem parar o pipeline?</p>`,
  alternativas: [
    `Dependência RAW em r1, pois a segunda lê o que a primeira escreve; o adiantamento entrega o valor a tempo.`,
    `Dependência WAW em r1, pois as duas escrevem no mesmo registrador; a renomeação de registradores remove a espera.`,
    `Hazard de controle, pois não se sabe qual é a próxima instrução; a previsão de desvio escolhe um caminho.`,
    `Hazard estrutural, pois as duas instruções usam a ULA; duplicar a ULA permite executar as duas no mesmo ciclo.`
  ],
  correta: 0,
  comentarios: [
    `Correta. <code>sub</code> lê r1 logo depois de <code>add</code> escrever: leitura após escrita (RAW). O adiantamento leva o valor da saída da ULA para a entrada da instrução seguinte.`,
    `Errada. Só a primeira escreve em r1; a segunda escreve em r4. WAW exigiria duas escritas no mesmo registrador.`,
    `Errada. Não há desvio no trecho. Hazard de controle aparece depois de instruções de desvio.`,
    `Errada. No pipeline, cada instrução usa a ULA em um ciclo diferente. O problema é o dado de r1, não o recurso.`
  ] },

{ id: 'arq-p11', semana: 2, topico: 'Dependências e previsão de desvio', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe avalia um processador para um roteador. No programa de teste, <b>20% das instruções são desvios</b>. O preditor de desvio <b>acerta 90%</b> das previsões e cada erro custa <b>5 ciclos</b> de penalidade. Sem erros de previsão, o CPI seria 1.</p>
<p>Usando CPI = 1 + (fração de desvios) × (taxa de erro) × (penalidade), qual é o CPI do programa?</p>`,
  alternativas: [
    `1,9, pois 1 + 0,2 × 0,9 × 5: a penalidade é multiplicada pela taxa do preditor.`,
    `1,5, pois 1 + 0,1 × 5: o preditor erra 10% das instruções do programa.`,
    `1,1, pois 1 + 0,2 × 0,1 × 5: só os desvios previstos errado pagam a penalidade.`,
    `2,0, pois 1 + 0,2 × 5: todo desvio paga a penalidade de 5 ciclos.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Usou a taxa de acerto (0,9) no lugar da taxa de erro (0,1).`,
    `Errada. O preditor erra 10% dos desvios, e os desvios são 20% das instruções: 2% das instruções, não 10%.`,
    `Correta. Taxa de erro = 1 − 0,9 = 0,1. CPI = 1 + 0,2 × 0,1 × 5 = 1,1.`,
    `Errada. Esse seria o CPI sem preditor. Com 90% de acerto, só 10% dos desvios pagam a penalidade.`
  ] },

{ id: 'arq-p12', semana: 2, topico: 'Paralelismo', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um estúdio de fotografia desenvolve um filtro que aplica <b>a mesma operação de ajuste de brilho a todos os pixels</b> de uma imagem. Para acelerar o filtro, a equipe passa a usar instruções vetoriais, em que <b>uma única instrução opera sobre vários pixels de uma vez</b>.</p>
<p>Com base na taxonomia de Flynn, como se classifica esse tipo de processamento?</p>`,
  alternativas: [
    `SISD, pois existe um único programa em execução e ele trata uma única imagem por vez.`,
    `MIMD, pois vários pixels são processados ao mesmo tempo, como em um processador de vários núcleos.`,
    `MISD, pois várias instruções diferentes do filtro são aplicadas sobre o mesmo pixel.`,
    `SIMD, pois uma única instrução é aplicada a vários dados ao mesmo tempo.`
  ],
  correta: 3,
  comentarios: [
    `Errada. SISD é uma instrução sobre um dado por vez, como em um núcleo sem instruções vetoriais.`,
    `Errada. MIMD são vários fluxos de instruções independentes (multicore). Aqui há um só fluxo, com vários dados.`,
    `Errada. MISD seria várias instruções sobre o mesmo dado. Aqui é a mesma instrução sobre vários dados.`,
    `Correta. SIMD: uma instrução, vários dados. É o caso das instruções vetoriais e das GPUs.`
  ] }
);

// ===================== SEMANA 3 · PROCESSOS E THREADS =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-p13', semana: 3, topico: 'Processos', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Em um servidor de arquivos com um único núcleo, o processo <b>P</b> pede a leitura de um bloco do disco e fica aguardando. Enquanto isso, o processo <b>Q</b> usa a CPU. Em certo instante, o disco termina a leitura pedida por P, e Q <b>continua em execução</b>.</p>
<p>Para qual estado o processo P passa nesse instante, e por quê?</p>`,
  alternativas: [
    `Execução, pois o evento que ele aguardava aconteceu e ele retoma a CPU de onde parou.`,
    `Espera, pois ele só sai desse estado quando o processo Q terminar de usar a CPU.`,
    `Pronto, pois não aguarda mais nenhum evento e só depende de receber a CPU.`,
    `Encerrado, pois a operação de E/S que ele pediu foi concluída pelo disco.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Não existe transição direta de espera para execução. O processo volta para a fila de prontos.`,
    `Errada. Espera é aguardar um evento (aqui, o disco). Aguardar a CPU é o estado pronto.`,
    `Correta. Quando o evento acontece, o processo vai de espera para pronto e aguarda ser escolhido pelo escalonador.`,
    `Errada. Terminar uma operação de E/S não encerra o processo; ele ainda vai usar o dado lido.`
  ] },

{ id: 'arq-p14', semana: 3, topico: 'Threads', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um servidor de chat foi escrito com uma biblioteca de <b>threads de usuário</b> (modelo N:1): o sistema operacional enxerga o servidor como uma única thread. Em produção, a equipe observa dois problemas: quando uma thread faz uma <b>leitura bloqueante de disco, todas as outras param</b>, e o servidor usa só <b>1 dos 8 núcleos</b> da máquina.</p>
<p>Qual medida corrige a causa dos dois problemas?</p>`,
  alternativas: [
    `Usar threads de kernel, pois se uma bloqueia as outras seguem, e elas podem rodar em núcleos diferentes.`,
    `Criar mais threads de usuário, pois com mais threads na biblioteca o sistema passa a distribuí-las entre os 8 núcleos.`,
    `Aumentar a prioridade do processo do servidor, pois assim o sistema entrega a ele os núcleos que estão ociosos.`,
    `Proteger a leitura de disco com um mutex, pois a exclusão mútua impede que uma thread bloqueada pare as outras.`
  ],
  correta: 0,
  comentarios: [
    `Correta. No modelo 1:1 o kernel conhece cada thread. O bloqueio de uma não afeta as outras, e o escalonador as espalha pelos núcleos.`,
    `Errada. O sistema continua vendo uma única thread. Aumentar o número de threads de usuário não muda isso.`,
    `Errada. Prioridade maior dá mais tempo de CPU àquela única thread vista pelo kernel, mas ela continua em um núcleo só.`,
    `Errada. Mutex resolve acesso concorrente a dado compartilhado. O bloqueio aqui é da chamada de E/S, vista pelo kernel como do processo inteiro.`
  ] },

{ id: 'arq-p15', semana: 3, topico: 'Processos', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Em um exercício de laboratório de sistemas operacionais, um estudante compila e executa o programa em C abaixo em um sistema Linux. Nenhuma chamada <code>fork</code> falha.</p>
<pre><code>int main() {
    fork();
    fork();
    fork();
    printf("ok\\n");
    return 0;
}</code></pre>
<p>Quantas linhas <code>ok</code> aparecem na saída?</p>`,
  alternativas: [
    `3, pois cada chamada de fork cria um processo filho e só os filhos executam o printf.`,
    `4, pois o programa tem o processo original e mais um filho para cada uma das três chamadas.`,
    `6, pois cada uma das três chamadas de fork é executada duas vezes, uma no pai e outra no filho.`,
    `8, pois cada fork duplica os processos existentes e todos eles chegam ao printf.`
  ],
  correta: 3,
  comentarios: [
    `Errada. O pai também continua depois do fork e executa o printf. E os filhos também executam os forks seguintes.`,
    `Errada. Os filhos criados no primeiro fork executam o segundo e o terceiro, criando outros processos.`,
    `Errada. O número de processos dobra a cada fork: 2, 4, 8. Não é 3 × 2.`,
    `Correta. n chamadas seguidas de fork geram 2<sup>n</sup> processos: 2<sup>3</sup> = 8, e cada um imprime uma linha.`
  ] },

{ id: 'arq-p16', semana: 3, topico: 'Processos', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma clínica roda um serviço de agendamento em um servidor Linux. O serviço mantém dados em memória e tem uma rotina que <b>grava tudo em disco antes de encerrar</b>. Para atualizar o serviço, o administrador costuma usar <code>kill -9</code> (SIGKILL), e depois de cada atualização <b>alguns agendamentos se perdem</b>.</p>
<p>Qual medida corrige a causa da perda de dados?</p>`,
  alternativas: [
    `Enviar SIGKILL duas vezes, pois o primeiro sinal inicia a rotina de gravação e o segundo encerra o processo.`,
    `Enviar SIGTERM, pois esse sinal pode ser tratado: o processo executa a rotina de gravação e encerra.`,
    `Chamar wait no serviço antes do SIGKILL, pois wait faz o processo terminar as gravações pendentes.`,
    `Executar o serviço com exec, pois exec mantém o PID e por isso os dados em memória sobrevivem ao sinal.`
  ],
  correta: 1,
  comentarios: [
    `Errada. SIGKILL não pode ser tratado: o processo é encerrado na hora, sem executar nenhuma rotina.`,
    `Correta. SIGTERM (o <code>kill</code> padrão) pode ser tratado. O serviço captura o sinal, grava os dados e termina.`,
    `Errada. wait é usado pelo pai para esperar o filho terminar. Não faz o processo gravar dados.`,
    `Errada. exec troca o programa do processo. Não protege a memória contra o encerramento por SIGKILL.`
  ] },

{ id: 'arq-p17', semana: 3, topico: 'Threads', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma empresa desenvolve um editor de documentos que aceita <b>extensões escritas por terceiros</b>. Hoje, cada extensão roda como uma <b>thread dentro do processo do editor</b>. Uma extensão com defeito gravou em uma área de memória errada e <b>corrompeu o documento aberto</b>, derrubando o editor inteiro.</p>
<p>Qual mudança de projeto corrige a causa do problema?</p>`,
  alternativas: [
    `Rodar cada extensão em um processo separado, pois cada processo tem memória própria e não acessa a do outro.`,
    `Rodar cada extensão em uma thread de kernel, pois o kernel isola a memória das threads que ele próprio escalona.`,
    `Dar a cada extensão uma pilha maior, pois cada thread tem a sua pilha e isso impede a gravação fora da área correta.`,
    `Proteger o documento com um semáforo, pois assim só uma thread por vez consegue gravar na memória do editor.`
  ],
  correta: 0,
  comentarios: [
    `Correta. O processo é a fronteira de isolamento: memória própria. Uma extensão em outro processo não alcança a memória do editor.`,
    `Errada. Threads de kernel do mesmo processo continuam compartilhando a mesma memória. O que muda é quem as escalona.`,
    `Errada. Pilha própria não isola: a thread ainda pode gravar nos dados e no heap do processo.`,
    `Errada. Semáforo organiza quem acessa quando, mas a extensão com defeito continua podendo gravar na memória errada.`
  ] },

{ id: 'arq-p18', semana: 3, topico: 'Condição de corrida', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>O sistema de uma bilheteria usa <b>duas threads</b> que executam <code>vendidos = vendidos + 1</code> a cada ingresso vendido, sobre a mesma variável. Cada thread registrou <b>1000 vendas</b>, mas o total ficou em <b>1987</b>. A equipe rodou o teste de novo 50 vezes, obteve 2000 em todas e concluiu que foi uma falha passageira do servidor.</p>
<p>Qual é o diagnóstico correto e a medida adequada?</p>`,
  alternativas: [
    `É deadlock, pois as duas threads disputam a mesma variável; a medida é fazer as duas acessarem a variável na mesma ordem.`,
    `É falha passageira, pois 50 execuções corretas mostram que o código está certo; a medida é repetir a operação quando o total divergir.`,
    `É condição de corrida, pois o incremento é ler, somar e gravar; a medida é tratar a linha como região crítica protegida por mutex.`,
    `É starvation, pois uma thread ficou sem CPU e perdeu 13 vendas; a medida é aumentar a prioridade dessa thread.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Em deadlock as threads ficam paradas para sempre. Aqui elas terminam, mas com resultado errado.`,
    `Errada. A corrida depende da intercalação e pode não aparecer em muitas execuções. Teste que passa não prova que ela não existe.`,
    `Correta. Se as duas leem o mesmo valor antes de gravar, um incremento se perde. Com exclusão mútua na região crítica, só uma thread por vez faz os três passos.`,
    `Errada. As duas threads executaram as 1000 vendas. O que se perdeu foram gravações sobrepostas, não tempo de CPU.`
  ] }
);

// ===================== SEMANA 4 · SINCRONIZAÇÃO E DEADLOCK =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-p19', semana: 4, topico: 'Exclusão mútua', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>O firmware de uma balança industrial protegia uma região crítica <b>desabilitando as interrupções</b> na entrada e reabilitando na saída. Funcionou por anos em um microcontrolador de <b>um núcleo</b>. Depois da migração para um chip de <b>dois núcleos</b>, com uma tarefa em cada núcleo, o dado compartilhado passou a ser corrompido de vez em quando.</p>
<p>Qual é a causa do problema e a correção adequada?</p>`,
  alternativas: [
    `As interrupções ficam desabilitadas por tempo demais, pois o chip novo é mais rápido; a correção é encurtar a região crítica.`,
    `As duas tarefas entram em deadlock, pois cada núcleo desabilita as interrupções do outro; a correção é reabilitá-las em ordem fixa.`,
    `A tarefa do segundo núcleo sofre starvation, pois fica sem interrupções; a correção é aplicar aging na prioridade dela.`,
    `Desabilitar interrupções só vale para o próprio núcleo, pois o outro segue rodando; a correção é usar um mutex.`
  ],
  correta: 3,
  comentarios: [
    `Errada. O tamanho da região crítica não é a causa. Mesmo curta, ela pode ser executada pelos dois núcleos ao mesmo tempo.`,
    `Errada. O sintoma é dado corrompido, não tarefas paradas. E desabilitar interrupções em um núcleo não afeta o outro.`,
    `Errada. A tarefa do segundo núcleo roda normalmente. O problema é que ela entra na região crítica junto com a outra.`,
    `Correta. Com um núcleo, sem interrupção não há troca de tarefa. Com dois, a outra tarefa roda em paralelo e entra na região crítica; é preciso uma trava baseada em instrução atômica.`
  ] },

{ id: 'arq-p20', semana: 4, topico: 'Semáforos e monitores', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma gráfica tem <b>3 impressoras iguais</b> ligadas a um servidor. Vários processos de impressão chegam ao mesmo tempo, e cada um precisa de <b>uma impressora qualquer</b> que esteja livre. Se as três estão ocupadas, o processo deve <b>dormir</b> até que uma seja liberada, sem gastar CPU.</p>
<p>Qual mecanismo de sincronização atende a esse controle?</p>`,
  alternativas: [
    `Um semáforo iniciado em 1, pois o valor 1 indica que existe recurso disponível para os processos.`,
    `Um semáforo iniciado em 3, pois cada DOWN ocupa uma impressora e, com o valor em 0, o processo dorme.`,
    `Um semáforo iniciado em 0, pois cada processo deve dormir até que um UP avise que há impressora livre.`,
    `Um laço que testa uma variável de ocupação, pois o processo entra assim que uma impressora é liberada.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Iniciado em 1, o semáforo deixa só um processo passar por vez: duas impressoras ficariam paradas.`,
    `Correta. Semáforo contador com valor inicial N controla N recursos iguais: DOWN para pegar, UP para devolver.`,
    `Errada. Valor inicial 0 serve para esperar um evento. Aqui, os três primeiros processos já podem imprimir sem esperar.`,
    `Errada. Isso é espera ocupada: o processo gasta CPU testando, e o enunciado pede que ele durma.`
  ] },

{ id: 'arq-p21', semana: 4, topico: 'Semáforos e monitores', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe mantém em Java o cadastro de pacientes de um hospital. O acesso à lista compartilhada é protegido por um semáforo, com <code>DOWN</code> no início e <code>UP</code> no fim de cada método. Em alguns <b>caminhos de erro</b>, o programador <b>esqueceu o <code>UP</code></b>: a lista fica travada e as outras threads dormem para sempre.</p>
<p>Qual mudança reduz esse tipo de erro e por quê?</p>`,
  alternativas: [
    `Iniciar o semáforo com um valor maior, pois assim sobram permissões quando algum UP é esquecido.`,
    `Trocar o semáforo por espera ocupada, pois o laço de teste percebe sozinho quando a lista foi liberada.`,
    `Usar um monitor (métodos <code>synchronized</code>), pois a linguagem faz a entrada e a saída da exclusão mútua.`,
    `Usar troca de mensagens entre as threads, pois SEND e RECEIVE funcionam como DOWN e UP na lista.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Com valor maior que 1, mais de uma thread entra na lista ao mesmo tempo: perde-se a exclusão mútua.`,
    `Errada. Sem o UP, a trava continua presa. Espera ocupada só troca threads dormindo por threads gastando CPU.`,
    `Correta. No monitor, quem libera a trava ao sair do método é a linguagem, inclusive nos caminhos de erro.`,
    `Errada. Troca de mensagens evita memória compartilhada, mas não é o mesmo que DOWN e UP sobre a lista existente.`
  ] },

{ id: 'arq-p22', semana: 4, topico: 'Deadlock', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>O sistema de um banco digital faz transferências com duas threads. De vez em quando, as duas param e nunca mais avançam. O trecho de cada uma é:</p>
<pre><code>Thread 1                 Thread 2
lock(contaA);            lock(contaB);
lock(contaB);            lock(contaA);
transfere();             transfere();
unlock(contaB);          unlock(contaA);
unlock(contaA);          unlock(contaB);</code></pre>
<p>Qual correção remove a causa do travamento?</p>`,
  alternativas: [
    `Fazer as duas threads travarem contaA e depois contaB, pois a mesma ordem impede a espera circular.`,
    `Trocar a ordem dos unlock da Thread 2, pois liberar as travas na ordem inversa é o que causa a espera.`,
    `Remover as travas de contaB, pois com uma trava a menos deixa de existir exclusão mútua no trecho.`,
    `Aumentar a prioridade da Thread 1, pois assim ela obtém as duas travas antes de a Thread 2 começar.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Hoje a Thread 1 pode ficar com A esperando B, e a Thread 2 com B esperando A. Com a mesma ordem, quem pega A primeiro pega B também.`,
    `Errada. A ordem de liberação não causa deadlock. O problema está na ordem de aquisição.`,
    `Errada. Sem a trava, o saldo de contaB fica sujeito a condição de corrida. Troca-se um erro por outro.`,
    `Errada. Prioridade não impede que a Thread 2 trave B entre os dois lock da Thread 1 (por exemplo, em outro núcleo).`
  ] },

{ id: 'arq-p23', semana: 4, topico: 'Deadlock', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>A equipe de infraestrutura de uma universidade investiga travamentos no sistema de matrícula e desenha o <b>grafo de alocação de recursos</b> dos processos envolvidos. Durante a análise, com base nas condições de Coffman, foram feitas as afirmações a seguir.</p>
<p>I. Se o grafo tem um ciclo, há deadlock, mesmo quando os recursos do ciclo têm várias unidades.</p>
<p>II. Um estado inseguro não é um deadlock: indica apenas que um deadlock pode vir a acontecer.</p>
<p>III. Permitir que o sistema retire um recurso de um processo que espera por outro quebra a condição de não preempção.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`II, apenas.`, `I e II, apenas.`, `I e III, apenas.`, `II e III, apenas.`],
  correta: 3,
  comentarios: [
    `Errada. II é verdadeira, mas III também: tirar o recurso de quem o segura é exatamente negar a não preempção.`,
    `Errada. I é falsa: com várias unidades por recurso, outro processo fora do ciclo pode liberar uma unidade e desfazer a espera.`,
    `Errada. I é falsa (ciclo só é deadlock certo com uma unidade por recurso) e II é verdadeira.`,
    `Correta. II e III são verdadeiras. I é falsa: ciclo só implica deadlock quando cada recurso tem uma única unidade.`
  ] },

{ id: 'arq-p24', semana: 4, topico: 'Deadlock', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um servidor de renderização tem <b>10 licenças</b> de um programa e usa o <b>algoritmo do banqueiro</b> para distribuí-las. A situação atual é:</p>
<div class="tabela-rolavel"><table>
<tr><th>Processo</th><th>Alocado</th><th>Máximo</th></tr>
<tr><td>P1</td><td>2</td><td>6</td></tr>
<tr><td>P2</td><td>3</td><td>5</td></tr>
<tr><td>P3</td><td>3</td><td>9</td></tr>
</table></div>
<p>Há <b>2 licenças livres</b>. O processo <b>P3 pede mais 1</b>. O que o banqueiro deve fazer?</p>`,
  alternativas: [
    `Atender, pois o pedido de 1 licença é menor que as 2 licenças livres no momento.`,
    `Negar, pois sobraria 1 licença livre, que não cobre nenhuma necessidade: estado inseguro.`,
    `Negar, pois o sistema já está em deadlock: as necessidades somadas passam das licenças livres.`,
    `Atender, pois P3 continua abaixo do máximo de 9 licenças que declarou ao iniciar.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Caber no disponível não basta. O banqueiro só atende se o estado resultante for seguro.`,
    `Correta. Depois do pedido: livre = 1; necessidades = 4 (P1), 2 (P2), 5 (P3). Nenhum processo consegue terminar. Sem atender, P2 termina (livre 5), depois P1 (livre 7), depois P3.`,
    `Errada. O estado atual é seguro (sequência P2, P1, P3). E estado inseguro não é o mesmo que deadlock.`,
    `Errada. Respeitar o máximo declarado é necessário, mas o pedido ainda precisa deixar o sistema em estado seguro.`
  ] }
);

// ===================== SEMANA 5 · PROCESSADOR, MEMÓRIA, E/S =====================
window.DATA.arquitetura.questoes.push(
{ id: 'arq-p25', semana: 5, topico: 'Escalonamento', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>O servidor de uma escola de programação atende dezenas de estudantes em <b>terminais interativos</b> e usa escalonamento <b>FIFO</b>. Sempre que alguém inicia uma <b>compilação longa</b>, os outros terminais ficam sem resposta por vários segundos, até a compilação terminar.</p>
<p>Qual algoritmo de escalonamento corrige a causa do problema?</p>`,
  alternativas: [
    `Circular (round-robin), pois ao fim da fatia de tempo a CPU passa para o próximo processo da fila.`,
    `SJF não preemptivo, pois ele dá a menor espera média e interrompe a compilação quando chega um comando curto.`,
    `FIFO com mais memória, pois a demora vem da falta de frames para os processos dos terminais interativos.`,
    `Prioridade fixa com a compilação no nível mais alto, pois ela termina antes e libera a CPU para os terminais.`
  ],
  correta: 0,
  comentarios: [
    `Correta. No FIFO, um processo longo atrasa todos os que vêm depois. O circular é preemptivo: ao fim da fatia, a CPU passa para o próximo.`,
    `Errada. SJF não preemptivo não interrompe quem já está na CPU, e exige saber a duração de cada processo.`,
    `Errada. O sintoma é de CPU ocupada por um processo só. Não há indício de falta de memória.`,
    `Errada. Priorizar a compilação mantém os terminais esperando por ela, que é exatamente o problema.`
  ] },

{ id: 'arq-p26', semana: 5, topico: 'Escalonamento', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Em um sistema de processamento em lote de uma seguradora, três processos chegam no instante 0, na ordem <b>A, B, C</b>. Os tempos de CPU são <b>A = 6 ms</b>, <b>B = 3 ms</b> e <b>C = 3 ms</b>. Não há E/S, e o tempo de troca de contexto é desprezado.</p>
<p>Qual é o <b>tempo médio de espera</b> com FIFO e com SJF (em caso de empate, vale a ordem de chegada)?</p>`,
  alternativas: [
    `FIFO 9 ms e SJF 7 ms, pois a espera de cada processo é o instante em que ele termina.`,
    `FIFO 5 ms e SJF 5 ms, pois o tempo total de CPU é 12 ms nas duas ordens de execução.`,
    `FIFO 5 ms e SJF 3 ms, pois executar os curtos primeiro reduz a espera de quem vem depois.`,
    `FIFO 3 ms e SJF 5 ms, pois no SJF o processo longo espera por todos os outros.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Esses valores são o turnaround médio (término − chegada). Espera = turnaround − tempo de CPU.`,
    `Errada. O tempo total é o mesmo, mas a ordem muda quanto cada processo espera.`,
    `Correta. FIFO (A, B, C): esperas 0, 6 e 9 → média 5. SJF (B, C, A): esperas 0, 3 e 6 → média 3.`,
    `Errada. Os valores estão trocados. O SJF é o que dá a menor espera média.`
  ] },

{ id: 'arq-p27', semana: 5, topico: 'Escalonamento', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O servidor de uma loja virtual usa escalonamento por <b>prioridade fixa</b>. As requisições dos clientes têm prioridade alta e chegam sem parar. A rotina de <b>backup</b>, de prioridade baixa, está pronta para executar <b>há três dias</b> e ainda não recebeu a CPU nenhuma vez.</p>
<p>Qual é o diagnóstico correto e a medida que corrige a causa?</p>`,
  alternativas: [
    `Deadlock, pois o backup espera um recurso que as requisições seguram; a medida é encerrar uma das requisições.`,
    `Thrashing, pois o backup não cabe na memória junto com as requisições; a medida é instalar mais memória RAM.`,
    `Condição de corrida, pois backup e requisições disputam a CPU; a medida é proteger o backup com um mutex.`,
    `Starvation, pois sempre há processo de prioridade maior; a medida é elevar a prioridade de quem espera (aging).`
  ],
  correta: 3,
  comentarios: [
    `Errada. Em deadlock há espera circular por recursos e ninguém avança. Aqui as requisições avançam normalmente.`,
    `Errada. Thrashing é excesso de faltas de página. O backup está pronto; só não é escolhido pelo escalonador.`,
    `Errada. Condição de corrida é resultado errado por acesso concorrente a um dado. Aqui o problema é não receber a CPU.`,
    `Correta. Com prioridade fixa, o processo de baixa prioridade pode nunca rodar. Com aging, a prioridade sobe com o tempo de espera até ele ser escolhido.`
  ] },

{ id: 'arq-p28', semana: 5, topico: 'Memória virtual e paginação', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Um sistema usa paginação com páginas de <b>4 KiB</b> (deslocamento de 12 bits, ou seja, os três últimos dígitos hexadecimais do endereço). A tabela de páginas de um processo é:</p>
<div class="tabela-rolavel"><table>
<tr><th>Página</th><th>Frame</th><th>Válida</th></tr>
<tr><td>0</td><td>5</td><td>sim</td></tr>
<tr><td>1</td><td>3</td><td>sim</td></tr>
<tr><td>2</td><td>9</td><td>sim</td></tr>
<tr><td>3</td><td>—</td><td>não</td></tr>
</table></div>
<p>O processo acessa o endereço virtual <code>0x2ABC</code>. Qual é o resultado da tradução?</p>`,
  alternativas: [
    `Endereço físico 0x9000, pois a página 2 está no frame 9 e o frame começa no deslocamento zero.`,
    `Endereço físico 0x9ABC, pois a página 2 é trocada pelo frame 9 e o deslocamento 0xABC é mantido.`,
    `Page fault, pois o endereço 0x2ABC é maior que 4 KiB e por isso ultrapassa o tamanho da página.`,
    `Endereço físico 0x2ABC, pois a página 2 é válida e páginas válidas têm o mesmo endereço na RAM.`
  ],
  correta: 1,
  comentarios: [
    `Errada. 0x9000 é só o início do frame. O deslocamento dentro da página precisa ser mantido.`,
    `Correta. 0x2ABC = página 2, deslocamento 0xABC. A tabela leva a página 2 ao frame 9: 0x9ABC.`,
    `Errada. O endereço é dividido em página e deslocamento; o deslocamento 0xABC cabe em 12 bits. Page fault ocorreria na página 3, que é inválida.`,
    `Errada. "Válida" significa que a página está na RAM, em algum frame. O frame é o que a tabela indica: 9.`
  ] },

{ id: 'arq-p29', semana: 5, topico: 'Memória virtual e paginação', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>O servidor de análises de um laboratório ficou muito lento depois que a equipe passou a rodar <b>mais programas ao mesmo tempo</b>. O monitor mostra <b>RAM cheia</b>, <b>disco de paginação em 100% de atividade</b> e <b>CPU com apenas 10% de uso</b>. Vendo a CPU ociosa, um técnico propõe iniciar ainda mais programas para aproveitá-la.</p>
<p>Qual é o diagnóstico correto e a decisão mais adequada?</p>`,
  alternativas: [
    `É thrashing, pois as páginas em uso não cabem na RAM; a decisão é rodar menos programas ao mesmo tempo.`,
    `É deadlock, pois os programas estão parados esperando o disco; a decisão é encerrar um deles para desfazer o ciclo.`,
    `É CPU ociosa, pois faltam processos prontos; a decisão é seguir a proposta do técnico e iniciar mais programas.`,
    `É starvation, pois os programas não recebem a CPU; a decisão é reduzir a fatia de tempo do escalonador.`
  ],
  correta: 0,
  comentarios: [
    `Correta. A soma dos working sets passou da RAM: os processos passam o tempo em page fault, esperando o disco. Menos programas (ou mais RAM) faz as páginas em uso caberem.`,
    `Errada. Não há espera circular por recursos: os processos avançam, só que muito devagar, por causa das faltas de página.`,
    `Errada. A CPU está ociosa porque os processos esperam o disco. Mais programas pedem mais memória e pioram as faltas.`,
    `Errada. A CPU está sobrando. Fatia menor só aumentaria as trocas de contexto, sem resolver a falta de memória.`
  ] },

{ id: 'arq-p30', semana: 5, topico: 'Gerência de memória', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma empresa de telemetria revisa o projeto do sistema operacional de seus coletores de dados. Na reunião sobre gerência de memória e de entrada e saída, foram registradas as afirmações a seguir.</p>
<p>I. A paginação evita a fragmentação externa, mas pode deixar espaço sem uso dentro da última página de um processo (fragmentação interna).</p>
<p>II. Com DMA, a cópia de um bloco do disco para a memória passa a ser instantânea, e por isso a CPU fica livre.</p>
<p>III. Com substituição de páginas FIFO, aumentar o número de frames reduz o número de faltas de página em todos os casos.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I e II, apenas.`, `II e III, apenas.`, `I, apenas.`, `I e III, apenas.`],
  correta: 2,
  comentarios: [
    `Errada. II é falsa: a transferência demora o mesmo. A CPU fica livre porque o controlador faz a cópia e só avisa no fim.`,
    `Errada. II e III são falsas, e I é verdadeira.`,
    `Correta. I é verdadeira: blocos de tamanho fixo não deixam buracos entre si, mas a última página pode sobrar. II e III são falsas.`,
    `Errada. III é falsa: no FIFO, mais frames podem gerar mais faltas (anomalia de Belady).`
  ] }
);
