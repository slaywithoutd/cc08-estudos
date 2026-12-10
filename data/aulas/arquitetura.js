// data/aulas/arquitetura.js — carregado depois de data/arquitetura.js
// Aulas em formato de revisão (fichas por tema, sem animação), resumo rápido e glossário.
window.DATA = window.DATA || {};
window.DATA.arquitetura = window.DATA.arquitetura || {};
window.DATA.arquitetura.aulas = [];

// ================================================================
// S2 — Fundamentos, desempenho, memória, pipelines e paralelismo
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 2,
  titulo: "Fundamentos, desempenho, memória, pipelines e paralelismo",
  resumo: {
    "pontos": [
      "Von Neumann: programa e dados na mesma memória (gargalo de Von Neumann). Harvard: memórias separadas.",
      "<b>ISA</b> é o conjunto de instruções que o software enxerga; a organização é como o chip as executa.",
      "<b>Tempo = IC × CPI / f</b>. Clock maior não garante menos tempo.",
      "<b>Amdahl</b>: S = 1 / ((1 − F) + F/s); o ganho máximo é 1 / (1 − F). F é fração do tempo.",
      "SRAM: cache, rápida, volátil. DRAM: memória principal, volátil. Flash: não volátil, escrita lenta, desgasta.",
      "<b>AMAT</b> = acerto + taxa de falta × penalidade. Endereço na cache: tag | índice | deslocamento.",
      "Pipeline: k + (N − 1) ciclos; aumenta a vazão, não acelera cada instrução. Só a dependência RAW obriga a esperar."
    ],
    "chave": "Desempenho se mede pelo tempo de execução, e o ganho de uma melhoria é limitado pela parte que não melhorou (Amdahl).",
    "pegadinha": "Usar a taxa de acerto no lugar da taxa de erro no CPI de desvio, ou esquecer o tempo de acerto no AMAT."
  },
  slides: [
      { titulo: 'Von Neumann × Harvard, ISA e RISC × CISC',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Von Neumann × Harvard</span><ul>
  <li><b>Von Neumann</b>: programa e dados na mesma memória e no mesmo barramento. Uma busca por vez: é o gargalo de Von Neumann.</li>
  <li><b>Harvard</b>: memória de instruções separada da de dados. Busca os dois ao mesmo tempo.</li>
  <li>Hoje: Harvard só no primeiro nível de cache; o resto é unificado.</li></ul></div>
  <div class="card"><span class="lbl">ISA × organização</span><ul>
  <li><b>ISA</b>: o conjunto de instruções que o software enxerga.</li>
  <li><b>Organização</b>: como o chip executa essas instruções por dentro.</li>
  <li>Uma mesma ISA pode ter várias organizações.</li></ul></div></div>
  <table class="tbl"><tr><th></th><th>RISC</th><th>CISC</th></tr>
  <tr><td>instruções</td><td>simples, tamanho fixo</td><td>complexas, tamanho variável</td></tr>
  <tr><td>acesso à memória</td><td>só load e store</td><td>várias instruções acessam</td></tr>
  <tr><td>registradores</td><td>muitos</td><td>poucos</td></tr></table>
  <div class="key">Compilador traduz o programa inteiro antes de rodar. Interpretador traduz enquanto roda: mais lento, mais flexível.</div>` },
  
      { titulo: 'Desempenho e Lei de Amdahl',
        html: `<div class="grid g2">
  <div><p class="big">Tempo = IC × CPI / f</p>
  <div class="card"><ul><li><b>IC</b>: quantas instruções o programa executa.</li><li><b>CPI</b>: ciclos por instrução, em média.</li><li><b>f</b>: frequência do clock.</li><li>Clock maior não garante menos tempo: IC e CPI também mudam.</li></ul></div></div>
  <div><p class="big">S = 1 / ((1 − F) + F/s)</p>
  <div class="card"><ul><li>F: fração do <b>tempo</b> que melhora; s: quantas vezes ela melhora.</li><li>Ganho máximo (s infinito): 1 / (1 − F).</li></ul></div>
  <div class="card hl"><span class="lbl">Exemplo</span>Metade do tempo fica 10× mais rápida: 1 / (0,5 + 0,05) ≈ <b>1,8</b>. Não é 5.</div></div></div>
  <div class="trap"><h4>A parte que não melhora limita o ganho</h4><p>Com F = 0,5, nem uma melhoria infinita passa de 2×.</p></div>` },
  
      { titulo: 'Tipos de memória e hierarquia',
        html: `<table class="tbl"><tr><th>Memória</th><th>Velocidade</th><th>Perde dados sem energia?</th><th>Uso</th></tr>
  <tr><td><b>SRAM</b></td><td>muito rápida, cara</td><td>sim</td><td>cache</td></tr>
  <tr><td><b>DRAM</b> (a "RAM")</td><td>rápida, barata por bit</td><td>sim; precisa de refresh</td><td>memória principal</td></tr>
  <tr><td><b>Flash</b></td><td>leitura ok, escrita lenta; desgasta com gravações</td><td>não</td><td>programa do microcontrolador, SSD, pendrive</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">Hierarquia</span>Registradores → cache → RAM → disco. Quanto mais perto da CPU, mais rápida, menor e mais cara.</div>
  <div class="card"><span class="lbl">Por que a cache funciona</span><b>Localidade temporal</b>: o que foi usado volta a ser usado logo. <b>Localidade espacial</b>: o vizinho do que foi usado também.</div></div>` },
  
      { titulo: 'Cache: organização, escrita e faltas',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Onde um bloco pode ficar</span><ul>
  <li><b>Mapeamento direto</b>: em um único lugar.</li>
  <li><b>Associativa de n vias</b>: em n lugares de um conjunto.</li>
  <li><b>Totalmente associativa</b>: em qualquer lugar.</li></ul></div>
  <div class="card"><span class="lbl">Escrita</span><ul>
  <li><b>Write-through</b>: grava na cache e na memória.</li>
  <li><b>Write-back</b>: grava só na cache; a memória é atualizada quando o bloco sai.</li></ul></div>
  <div class="card"><span class="lbl">Os 3 tipos de falta</span><ul>
  <li><b>Compulsória</b>: primeiro acesso ao bloco.</li>
  <li><b>Capacidade</b>: os dados usados não cabem na cache.</li>
  <li><b>Conflito</b>: blocos disputam o mesmo lugar.</li></ul></div>
  <div class="card"><span class="lbl">Quem sai</span><b>LRU</b> (o usado há mais tempo), aleatório ou FIFO.</div></div>` },
  
      { titulo: 'Contas de cache: endereço e AMAT',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Endereço = tag | índice | deslocamento</span><ul>
  <li>deslocamento = log₂(tamanho do bloco)</li>
  <li>índice = log₂(número de conjuntos)</li>
  <li>tag = o que sobra</li></ul></div>
  <div class="card hl"><span class="lbl">Exemplo</span>Cache de 1 KiB, mapeamento direto, bloco de 16 B, endereço de 16 bits: 64 linhas → deslocamento <b>4</b>, índice <b>6</b>, tag <b>6</b>.</div></div>
  <div><p class="big">AMAT = acerto + taxa de falta × penalidade</p>
  <div class="card hl"><span class="lbl">Exemplo</span>Acerto 1 ciclo, 4% de faltas, penalidade 50: 1 + 0,04 × 50 = <b>3 ciclos</b>.</div></div></div>
  <div class="trap"><h4>Não esqueça o tempo de acerto</h4><p>Todo acesso paga o acerto; só as faltas pagam a penalidade.</p></div>` },
  
      { titulo: 'Pipeline, hazards e dependências',
        html: `<div class="grid g2">
  <div><p class="big">k + (N − 1) ciclos</p>
  <div class="card"><ul><li>Divide a instrução em k estágios e sobrepõe instruções.</li><li>Aumenta quantas instruções terminam por ciclo; não deixa cada uma mais rápida.</li><li>100 instruções, 5 estágios: 104 ciclos contra 500.</li></ul></div></div>
  <div><div class="rows">
  <div class="row"><b>Estrutural</b><span>duas instruções querem o mesmo recurso</span></div>
  <div class="row"><b>De dados</b><span>precisa de um resultado que ainda não saiu; solução: adiantamento</span></div>
  <div class="row"><b>De controle</b><span>depois de um desvio, não se sabe a próxima instrução</span></div></div>
  <table class="tbl"><tr><th>Dependência</th><th>Precisa esperar?</th></tr>
  <tr><td><b>RAW</b>: lê depois de escrever</td><td>sim, é a verdadeira</td></tr>
  <tr><td><b>WAR</b> e <b>WAW</b></td><td>não: renomear registradores resolve</td></tr></table></div></div>` },
  
      { titulo: 'Previsão de desvio e paralelismo',
        html: `<div class="grid g2">
  <div><p class="big">CPI = 1 + f × erro × penalidade</p>
  <div class="card hl"><span class="lbl">Exemplo</span>25% de desvios, acerta 85%, penalidade 2: 1 + 0,25 × <b>0,15</b> × 2 = 1,075.</div>
  <div class="trap"><h4>Use a taxa de erro</h4><p>Não a de acerto (0,15, não 0,85).</p></div></div>
  <div><div class="rows">
  <div class="row"><b>Superescalar</b><span>executa várias instruções por ciclo</span></div>
  <div class="row"><b>Fora de ordem</b><span>executa quem já tem os operandos e confirma na ordem original</span></div>
  <div class="row"><b>Especulação</b><span>executa o caminho previsto; se errou, descarta</span></div>
  <div class="row"><b>SMT</b><span>várias threads usando o mesmo núcleo no mesmo ciclo</span></div></div>
  <table class="tbl"><tr><th>Flynn</th><th>Exemplo</th></tr><tr><td>SISD</td><td>processador de um núcleo</td></tr><tr><td>SIMD</td><td>GPU, instruções vetoriais</td></tr><tr><td>MIMD</td><td>multicore</td></tr></table></div></div>` }
  ]
});

// ================================================================
// S3 — Processos e threads
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 3,
  titulo: "Processos e threads",
  resumo: {
    "pontos": [
      "<b>Processo</b> = programa em execução, descrito no <b>PCB</b> (registradores, PID, privilégios, memória).",
      "Estados: pronto (espera a CPU), execução, espera (aguarda um evento). Não existe espera → execução.",
      "fork copia o processo (retorna 0 no filho), exec troca o programa e mantém o PID, wait espera o filho. SIGKILL não pode ser tratado.",
      "<b>Thread</b>: unidade de escalonamento. Compartilha a memória do processo; tem registradores e pilha próprios.",
      "Thread de usuário: rápida, mas uma chamada bloqueante para todas. Thread de kernel: uma bloqueia e as outras seguem.",
      "<b>Condição de corrida</b>: o resultado depende da intercalação. <b>Região crítica</b>: trecho que mexe no dado compartilhado."
    ],
    "chave": "Processo é a unidade de alocação de recursos e isola a memória; thread é a unidade de escalonamento e compartilha a memória do processo.",
    "pegadinha": "Achar que \"o teste passou\" prova que não há condição de corrida, ou que existe transição direta de espera para execução."
  },
  slides: [
      { titulo: 'Processo, estados e troca de contexto',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Processo</span>Programa em execução. Tem contexto de hardware (registradores), contexto de software (PID, dono, privilégios) e espaço de endereçamento (sua memória). Tudo fica no <b>PCB</b>.</div>
  <div class="card"><span class="lbl">Troca de contexto</span>O SO salva os registradores do processo A no PCB dele e carrega os do B.</div></div>
  <div><div class="card"><span class="lbl">Estados</span><ul>
  <li><b>Pronto</b>: só espera a CPU.</li>
  <li><b>Execução</b>: está usando a CPU.</li>
  <li><b>Espera</b>: aguarda um evento (E/S, tempo).</li>
  <li>Sai da execução por conta própria (→ espera) ou por <b>preempção</b> (→ pronto).</li></ul></div>
  <div class="card"><span class="lbl">CPU-bound × I/O-bound</span>Um mais calcula; o outro mais espera E/S.</div></div></div>
  <div class="trap"><h4>Não existe espera → execução</h4><p>Quando o evento acontece, o processo volta para pronto.</p></div>` },
  
      { titulo: 'fork, exec, wait e sinais',
        html: `<div class="rows">
  <div class="row"><b>fork</b><span>cria uma cópia do processo. Retorna 0 no filho e o PID do filho no pai</span></div>
  <div class="row"><b>exec</b><span>troca o programa do processo e mantém o PID</span></div>
  <div class="row"><b>wait</b><span>o pai espera o filho terminar</span></div></div>
  <div class="card hl"><span class="lbl">Conta</span>n chamadas de fork seguidas geram 2<sup>n</sup> processos. Dois forks e um printf: 4 impressões.</div>
  <table class="tbl"><tr><th>Sinal</th><th>Origem</th><th>Pode ser tratado?</th></tr>
  <tr><td>SIGINT</td><td>Ctrl-C</td><td>sim</td></tr>
  <tr><td>SIGTERM</td><td>kill PID</td><td>sim</td></tr>
  <tr><td>SIGKILL</td><td>kill -9 PID</td><td>não</td></tr></table>` },
  
      { titulo: 'Threads',
        html: `<table class="tbl"><tr><th></th><th>Processo</th><th>Thread</th></tr>
  <tr><td>é a unidade de</td><td>alocação de recursos</td><td>escalonamento</td></tr>
  <tr><td>memória</td><td>própria, isolada</td><td>compartilhada com as outras threads do processo</td></tr>
  <tr><td>próprio de cada um</td><td>tudo</td><td>registradores e pilha</td></tr>
  <tr><td>criar</td><td>caro</td><td>barato</td></tr></table>
  <table class="tbl"><tr><th>Modelo</th><th>Vantagem</th><th>Problema</th></tr>
  <tr><td><b>Usuário</b> (N:1)</td><td>criar e trocar é rápido</td><td>uma chamada bloqueante para todas; usa um núcleo só</td></tr>
  <tr><td><b>Kernel</b> (1:1)</td><td>uma bloqueia, as outras seguem; usa vários núcleos</td><td>operações mais caras</td></tr></table>
  <div class="key">Processo isola (um não acessa a memória do outro); thread não isola.</div>` },
  
      { titulo: 'Condição de corrida e região crítica',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Condição de corrida</span>Duas threads mexem no mesmo dado e o resultado depende da ordem em que as instruções se intercalam.</div>
  <div class="card"><span class="lbl">Região crítica</span>Trecho de código que acessa o dado compartilhado. Só uma thread por vez pode estar nele.</div></div>
  <div class="card hl"><span class="lbl">Exemplo</span><span class="mono">X = X + 1</span> vira três passos: ler X, somar, gravar X. X = 2; A soma 1 e B subtrai 1 ao mesmo tempo. A lê 2, B lê 2, A grava 3, B grava 1. O certo era 2; pode dar 1, 2 ou 3.</div>
  <div class="trap"><h4>"O teste passou, então não há corrida"</h4><p>A corrida depende da intercalação e pode não aparecer em muitas execuções.</p></div>` }
  ]
});

// ================================================================
// S4 — Semáforos, sincronização e deadlock
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 4,
  titulo: "Semáforos, sincronização e deadlock",
  resumo: {
    "pontos": [
      "Exclusão mútua: só um por vez na região crítica, quem está fora não atrapalha, ninguém espera para sempre.",
      "Soluções: desabilitar interrupções (só com 1 núcleo), instrução atômica, Peterson (2 processos). As duas últimas fazem espera ocupada.",
      "<b>Semáforo</b>: DOWN dorme se o valor é 0; UP acorda quem espera. Valor inicial 1 = exclusão mútua, 0 = esperar evento, N = recursos.",
      "Mutex tem dono; semáforo não. Monitor: a linguagem garante a exclusão. Mensagens: sem memória compartilhada.",
      "<b>Deadlock</b> exige as 4 condições de Coffman: exclusão mútua, posse e espera, não preempção, espera circular.",
      "Tratamento: prevenir (mesma ordem das travas), evitar (banqueiro), detectar, corrigir."
    ],
    "chave": "Deadlock só acontece com as quatro condições de Coffman ao mesmo tempo; para resolver, basta garantir que uma delas falte.",
    "pegadinha": "Estado inseguro não é deadlock, e ciclo no grafo só é deadlock quando cada recurso tem uma unidade."
  },
  slides: [
      { titulo: 'Exclusão mútua',
        html: `<div class="card"><span class="lbl">Requisitos</span>Só um processo por vez na região crítica · quem está fora não impede os outros de entrar · ninguém espera para sempre (sem <b>starvation</b>).</div>
  <table class="tbl"><tr><th>Solução</th><th>Como funciona</th><th>Limitação</th></tr>
  <tr><td>desabilitar interrupções</td><td>sem interrupção, não há troca de processo</td><td>só serve com um núcleo</td></tr>
  <tr><td>instrução atômica (test-and-set)</td><td>lê e grava numa instrução que não pode ser interrompida</td><td>espera ocupada</td></tr>
  <tr><td>Peterson</td><td>em software, para 2 processos</td><td>espera ocupada</td></tr></table>
  <div class="key"><b>Espera ocupada</b>: o processo fica num laço testando se pode entrar, gastando CPU sem fazer trabalho útil.</div>` },
  
      { titulo: 'Semáforo, mutex, monitor e mensagens',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Semáforo</span><ul>
  <li>Inteiro que só muda por <b>DOWN</b> e <b>UP</b>.</li>
  <li>DOWN: se o valor é maior que 0, diminui; se é 0, o processo dorme.</li>
  <li>UP: acorda um processo que espera ou aumenta o valor.</li></ul></div>
  <div class="card hl"><span class="lbl">O valor inicial diz o uso</span><b>1</b>: exclusão mútua · <b>0</b>: esperar um evento · <b>N</b>: controlar N recursos iguais.</div></div>
  <div><div class="card"><span class="lbl">Mutex × semáforo</span>O mutex tem dono: só quem travou destrava. O semáforo não tem dono.</div>
  <div class="card"><span class="lbl">Monitor</span>A linguagem garante um por vez dentro dele (ex.: <span class="mono">synchronized</span> em Java).</div>
  <div class="card"><span class="lbl">Troca de mensagens</span>SEND e RECEIVE, sem memória compartilhada.</div></div></div>` },
  
      { titulo: 'Deadlock: condições e grafo de alocação',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>Exclusão mútua</b><span>recurso usado por um de cada vez</span></div>
  <div class="row"><b>Posse e espera</b><span>segura um recurso e espera outro</span></div>
  <div class="row"><b>Não preempção</b><span>ninguém tira o recurso de quem tem</span></div>
  <div class="row"><b>Espera circular</b><span>A espera B, que espera A</span></div></div>
  <div class="key">Deadlock só acontece com as <b>quatro</b> condições juntas. Basta quebrar uma.</div></div>
  <div><div class="card"><span class="lbl">Grafo de alocação</span><ul>
  <li>Seta recurso → processo: está com o recurso.</li>
  <li>Seta processo → recurso: está pedindo.</li>
  <li>1 unidade por recurso: ciclo = deadlock.</li>
  <li>Várias unidades: ciclo pode não ser deadlock.</li></ul></div>
  <div class="card"><span class="lbl">Jantar dos filósofos</span>Todos pegam o garfo da esquerda e esperam o da direita: deadlock. Solução simples: todos pegam os garfos na mesma ordem.</div></div></div>` },
  
      { titulo: 'Tratar deadlock e inversão de prioridade',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Prevenir</span>Quebrar uma condição por projeto. Ex.: todos pegam as travas na mesma ordem.</div>
  <div class="card"><span class="lbl">Evitar</span>Algoritmo do banqueiro: só atende um pedido se o sistema continua em estado seguro.</div>
  <div class="card"><span class="lbl">Detectar</span>Procurar ciclos de espera de tempos em tempos.</div>
  <div class="card"><span class="lbl">Corrigir</span>Encerrar um processo do ciclo ou desfazer o que ele fez.</div></div>
  <div class="card hl"><span class="lbl">Banqueiro</span>Necessidade = máximo − alocado. Ache um processo cuja necessidade cabe no disponível; ele termina e devolve o que tinha. Se todos conseguem terminar assim, o estado é seguro.</div>
  <div class="trap"><h4>Estado inseguro não é deadlock</h4><p>Significa só que um deadlock pode acontecer. <b>Inversão de prioridade</b>: a tarefa de baixa prioridade segura a trava e a de alta espera; solução: herança de prioridade.</p></div>` }
  ]
});

// ================================================================
// S5 — Gerência de recursos: processador, memória, E/S e arquivos
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 5,
  titulo: "Gerência de recursos: processador, memória, E/S e arquivos",
  resumo: {
    "pontos": [
      "Turnaround = término − chegada. Espera = turnaround − tempo de CPU.",
      "FIFO (ordem de chegada), SJF (menor espera média), circular (fatia de tempo), prioridade (risco de starvation, resolvido com aging).",
      "<b>Paginação</b>: a tabela troca a página pelo frame; o deslocamento não muda. TLB guarda traduções recentes. Page fault: a página não está na RAM.",
      "Substituição: ótimo, FIFO, LRU, relógio. O FIFO sofre a <b>anomalia de Belady</b>; o LRU não.",
      "<b>Thrashing</b>: o working set não cabe na RAM. Fragmentação interna (dentro do bloco) × externa (entre blocos).",
      "E/S programada ocupa a CPU; interrupção avisa quando há dado; <b>DMA</b> copia o bloco sozinho e avisa no fim."
    ],
    "chave": "A paginação elimina a fragmentação externa e só mantém na RAM as páginas em uso; se elas não cabem, o sistema entra em thrashing.",
    "pegadinha": "Achar que mais frames sempre reduzem as faltas (Belady, no FIFO) ou que fatia de tempo menor deixa o sistema sempre mais rápido."
  },
  slides: [
      { titulo: 'Escalonamento de processos',
        html: `<table class="tbl"><tr><th>Algoritmo</th><th>Como escolhe</th><th>Ponto fraco</th></tr>
  <tr><td><b>FIFO</b></td><td>ordem de chegada</td><td>um processo longo atrasa todos</td></tr>
  <tr><td><b>SJF</b></td><td>o mais curto primeiro (menor espera média)</td><td>precisa saber a duração; o longo pode nunca rodar</td></tr>
  <tr><td><b>Circular</b></td><td>FIFO com fatia de tempo</td><td>fatia pequena demais: só troca de contexto</td></tr>
  <tr><td><b>Prioridade</b></td><td>a maior prioridade primeiro</td><td>starvation; solução: <b>aging</b> (prioridade sobe com a espera)</td></tr></table>
  <div class="grid g2">
  <div class="card hl"><span class="lbl">Exemplo: A = 10, B = 4, C = 3</span>Espera média: FIFO <b>8</b>, SJF <b>3,3</b>, circular com fatia 2 <b>7</b>.</div>
  <div class="card"><span class="lbl">Fórmulas</span>Turnaround = término − chegada. Espera = turnaround − tempo de CPU. <b>Preemptivo</b>: o SO pode tirar a CPU do processo.</div></div>` },
  
      { titulo: 'Memória virtual e paginação',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Paginação</span><ul>
  <li>A memória virtual é dividida em <b>páginas</b>; a física, em <b>frames</b> do mesmo tamanho.</li>
  <li>Endereço = número da página + deslocamento.</li>
  <li>A tabela de páginas troca a página pelo frame. O deslocamento não muda.</li>
  <li><b>TLB</b>: cache das traduções mais recentes.</li></ul></div></div>
  <div><div class="card hl"><span class="lbl">Exemplo</span>Página de 4 KiB: deslocamento de 12 bits. Endereço 0x3A7F → página 3, deslocamento 0xA7F. Se a página 3 está no frame 7: <b>0x7A7F</b>.</div>
  <div class="card"><span class="lbl">Page fault</span>A página não está na RAM: o SO a busca no disco, atualiza a tabela e repete a instrução. Ir ao disco é muito mais lento que acessar a RAM.</div></div></div>
  <div class="key">Cada processo tem sua tabela de páginas: assim um não acessa a memória do outro.</div>` },
  
      { titulo: 'Substituição de páginas e thrashing',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>Ótimo</b><span>tira a que vai demorar mais para ser usada. Impossível na prática; serve de referência</span></div>
  <div class="row"><b>FIFO</b><span>tira a que entrou primeiro</span></div>
  <div class="row"><b>LRU</b><span>tira a que está há mais tempo sem uso</span></div>
  <div class="row"><b>Relógio</b><span>FIFO que dá segunda chance a quem foi usada</span></div></div></div>
  <div><div class="card"><span class="lbl">Anomalia de Belady</span>No FIFO, aumentar o número de frames pode <b>aumentar</b> as faltas. LRU e ótimo não têm esse problema.</div>
  <div class="card"><span class="lbl">Thrashing</span>O conjunto de páginas em uso (<b>working set</b>) não cabe na RAM: o sistema passa mais tempo trocando páginas do que executando.</div></div></div>
  <div class="card hl"><span class="lbl">Exemplo</span>3 frames, referências 2 3 2 1 5 2 4 5 3 2 5 2: FIFO <b>9</b> faltas, LRU <b>7</b>, ótimo 6.</div>` },
  
      { titulo: 'Fragmentação e segmentação',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Fragmentação interna</span>Sobra espaço <b>dentro</b> do bloco alocado. Ex.: 3 KB numa partição de 8 KB.</div>
  <div class="card"><span class="lbl">Fragmentação externa</span>Há memória livre no total, mas espalhada em buracos pequenos demais.</div>
  <div class="card"><span class="lbl">Onde alocar</span><b>First-fit</b>: o primeiro buraco que cabe. <b>Best-fit</b>: o menor que cabe. <b>Worst-fit</b>: o maior.</div>
  <div class="card"><span class="lbl">Segmentação</span>Divide o programa em partes lógicas (código, dados, pilha), cada uma com base e limite. Passar do limite gera erro (segmentation fault).</div></div>
  <table class="tbl"><tr><th></th><th>Paginação</th><th>Segmentação</th></tr><tr><td>tamanho dos blocos</td><td>fixo</td><td>variável</td></tr><tr><td>fragmentação</td><td>interna</td><td>externa</td></tr></table>` },
  
      { titulo: 'Entrada e saída e sistema de arquivos',
        html: `<div class="grid g2">
  <div><table class="tbl"><tr><th>Técnica de E/S</th><th>CPU</th></tr>
  <tr><td><b>E/S programada</b>: a CPU testa o dispositivo em laço e copia cada dado</td><td>ocupada o tempo todo</td></tr>
  <tr><td><b>Interrupção</b>: o dispositivo avisa quando tem dado</td><td>livre entre os avisos</td></tr>
  <tr><td><b>DMA</b>: o controlador copia o bloco direto para a memória e avisa no fim</td><td>livre durante a cópia</td></tr></table>
  <div class="card"><span class="lbl">Driver</span>A única camada que conhece o dispositivo; as de cima são genéricas.</div></div>
  <div><table class="tbl"><tr><th>Alocação de arquivo</th><th>Vantagem</th><th>Problema</th></tr>
  <tr><td><b>Contígua</b></td><td>acesso direto rápido</td><td>fragmentação externa</td></tr>
  <tr><td><b>Encadeada</b></td><td>cresce fácil</td><td>para ler um bloco, percorre os anteriores</td></tr>
  <tr><td><b>Indexada</b></td><td>acesso direto pelo índice</td><td>um bloco de índice por arquivo</td></tr></table></div></div>
  <div class="trap"><h4>DMA não deixa a transferência instantânea</h4><p>Ela demora o mesmo; o que muda é que a CPU fica livre.</p></div>` }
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
