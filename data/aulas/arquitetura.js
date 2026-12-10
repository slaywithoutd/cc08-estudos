// data/aulas/arquitetura.js — carregado depois de data/arquitetura.js
// Aulas em formato de revisão (fichas por tema, sem animação), resumo rápido e glossário.
window.DATA.arquitetura.aulas = [];

// ================================================================
// S2 — Fundamentos, desempenho, memória, pipelines e paralelismo
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 2,
  titulo: 'Fundamentos, desempenho, memória, pipelines e paralelismo',
  resumo: {
    "pontos": [
      "A <b>ISA</b> é o contrato entre software e hardware; a organização (microarquitetura) é como cada chip a implementa.",
      "Von Neumann: instruções e dados na mesma memória (flexível, gargalo). Harvard: memórias separadas. Chips reais usam Harvard modificada (L1 separadas).",
      "<b>Tempo = IC × CPI / f</b>. Clock sozinho não decide: outra ISA muda IC e CPI.",
      "<b>Amdahl</b>: speedup = 1 / ((1 − F) + F/S); o teto é 1 / (1 − F). F é fração do <i>tempo</i>.",
      "<b>AMAT</b> = acerto + taxa de falta × penalidade. Cache: tag | índice | deslocamento; faltas compulsória, de capacidade e de conflito.",
      "Pipeline de k estágios: k + (N − 1) ciclos. Aumenta a vazão, não encurta a instrução. Load-use custa 1 bolha mesmo com adiantamento.",
      "Só RAW obriga a esperar; WAR e WAW somem com renomeação. CPI = 1 + f<sub>desvio</sub> × taxa de erro × penalidade.",
      "Superescalar + fora de ordem + ROB + especulação (Spectre). SMT mistura threads no mesmo ciclo. Flynn: GPU = SIMD, multicore = MIMD."
    ],
    "chave": "Desempenho se compara pelo tempo de execução (IC × CPI / f), e o ganho de qualquer melhoria é limitado pela parte que não melhorou (Amdahl).",
    "pegadinha": "Usar a taxa de acerto no lugar da taxa de erro (CPI de desvio) ou esquecer o tempo de acerto no AMAT."
  },
  slides: [
      { titulo: 'Base: portas, Von Neumann × Harvard, ISA e tradução',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Portas e arquiteturas</span><ul>
  <li><b>NAND</b> (e NOR) é universal: sozinha monta qualquer porta. NOT A = NAND(A, A).</li>
  <li><b>Von Neumann</b>: instruções e dados na mesma memória → gargalo de Von Neumann.</li>
  <li><b>Harvard</b>: memórias separadas (o AVR do Uno só executa da flash).</li>
  <li>Hoje: <b>Harvard modificada</b>: L1i e L1d separadas; L2, L3 e DRAM unificadas.</li></ul></div>
  <div class="card"><span class="lbl">ISA × organização</span><ul>
  <li><b>ISA</b>: contrato software/hardware (instruções, registradores, endereçamento).</li>
  <li><b>Organização</b> (microarquitetura): como um chip implementa a ISA. Intel e AMD: mesma ISA, organizações diferentes.</li>
  <li>Outra ISA muda IC e CPI; outra organização muda CPI e clock.</li></ul></div>
  <div class="card"><span class="lbl">RISC × CISC</span><ul>
  <li>RISC: formato fixo, só load/store mexe na memória, muitos registradores, execução direta.</li>
  <li>CISC: formato variável, operandos na memória, microcódigo. O x86 traduz para micro-ops RISC.</li></ul></div>
  <div class="card"><span class="lbl">Tradução</span><ul>
  <li>fonte → <b>compilador</b> (assembly) → <b>montador</b> (objeto) → <b>ligador</b> (executável) → <b>carregador</b> (memória).</li>
  <li><b>Interpretador</b>: traduz e executa uma por vez, sem objeto. Python: bytecode interpretado.</li></ul></div></div>
  <div class="trap"><h4>Harvard não é imune a injeção de código</h4><p>Só dificulta. Em Von Neumann, a defesa é o bit NX (página de dados não executa).</p></div>` },
  
      { titulo: 'Desempenho: tempo de execução e Lei de Amdahl',
        html: `<div class="grid g2">
  <div><p class="big">Tempo = IC × CPI / f</p>
  <div class="rows"><div class="row"><b>IC</b><span>ISA, compilador, algoritmo</span></div><div class="row"><b>CPI</b><span>organização e ISA</span></div><div class="row"><b>f (ou T = 1/f)</b><span>tecnologia e organização</span></div></div>
  <div class="card hl"><span class="lbl">Exemplo</span>P1: 3 GHz, CPI 1,5, 2,0×10⁹ instr. → 1,0 s. P2: 2 GHz, CPI 1,0, 1,6×10⁹ → 0,8 s. O de menor clock vence (speedup 1,25).</div></div>
  <div><p class="big">S = 1 / ((1 − F) + F/s)</p>
  <div class="card"><ul><li>F = fração do <b>tempo</b> que melhora; s = quanto ela melhora.</li><li>Teto (s → ∞): <b>1 / (1 − F)</b>.</li><li>F = 0,5 e s = 10 → 1 / 0,55 ≈ <b>1,8</b> (não 5).</li></ul></div>
  <div class="card"><span class="lbl">Tendências</span><ul><li><b>Moore</b>: transistores dobram a cada ~2 anos.</li><li>Fim de <b>Dennard</b> (~2005): o clock parou → multicore.</li><li><b>Parede da memória</b>: CPU cresceu muito mais que a DRAM → caches.</li></ul></div></div></div>
  <div class="trap"><h4>Clock maior não garante menos tempo</h4><p>IC e CPI mudam com ISA e organização. E F é fração do tempo, não do código.</p></div>` },
  
      { titulo: 'Hierarquia de memória e cache',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Por que funciona</span><ul>
  <li><b>Localidade temporal</b>: o que foi usado volta logo (laço).</li>
  <li><b>Localidade espacial</b>: os vizinhos também (vetor, código em sequência).</li>
  <li>L1 ~1 ns · L2 · L3 · DRAM ~100× mais lenta que a L1.</li></ul></div>
  <div class="card"><span class="lbl">Tecnologias</span><ul>
  <li><b>SRAM</b>: 6 transistores/bit, rápida, sem refresh → cache.</li>
  <li><b>DRAM</b>: 1 transistor + 1 capacitor, densa, precisa de refresh → memória principal.</li>
  <li><b>Flash</b>: não volátil, grava devagar e desgasta → firmware, SSD.</li></ul></div>
  <div class="card"><span class="lbl">As 4 perguntas da cache</span><ul>
  <li><b>Onde fica?</b> direto (1 lugar), associativa de n vias, totalmente associativa.</li>
  <li><b>Como achar?</b> tag | índice | deslocamento.</li>
  <li><b>Quem sai?</b> LRU, aleatório, FIFO.</li>
  <li><b>Escrita?</b> write-through (cache + memória) × write-back (só cache, bit sujo).</li></ul></div>
  <div class="card"><span class="lbl">Os 3 Cs das faltas</span><ul>
  <li><b>Compulsória</b>: primeiro acesso ao bloco.</li>
  <li><b>Capacidade</b>: o que o programa usa não cabe na cache.</li>
  <li><b>Conflito</b>: blocos disputam o mesmo conjunto; some na totalmente associativa.</li></ul></div></div>` },
  
      { titulo: 'Contas de cache: divisão do endereço e AMAT',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Divisão do endereço</span><ul>
  <li>deslocamento = log₂(bloco)</li>
  <li>conjuntos = tamanho / (bloco × vias); índice = log₂(conjuntos)</li>
  <li>tag = bits do endereço − índice − deslocamento</li></ul></div>
  <div class="card hl"><span class="lbl">Exemplo</span>1 KiB, direto, bloco 16 B, endereço 16 bits → desl. 4, índice 6 (64 linhas), tag 6. Com 2 vias: 32 conjuntos → índice 5, tag 7.<br>0x1234 = 4660 → desl. 4, índice 35, tag 4.</div></div>
  <div><p class="big">AMAT = acerto + taxa de falta × penalidade</p>
  <div class="card hl"><span class="lbl">Dois níveis</span>AMAT = t<sub>L1</sub> + m<sub>L1</sub> × (t<sub>L2</sub> + m<sub>L2</sub> × t<sub>mem</sub>)<br>1 + 0,05 × (10 + 0,20 × 100) = <b>2,5 ciclos</b> (sem L2: 1 + 0,05 × 100 = 6).</div>
  <div class="card"><span class="lbl">Uma linha</span>Acerto 1, falta 4%, penalidade 50 → 1 + 0,04 × 50 = <b>3 ciclos</b>.</div></div></div>
  <div class="trap"><h4>Erros clássicos</h4><p>Esquecer o tempo de acerto. Se o enunciado der o tempo total da falta (51 com acerto 1), a penalidade é 50. Mais vias → menos conjuntos → tag maior.</p></div>` },
  
      { titulo: 'Memória virtual, coerência e segurança',
        html: `<div class="grid g3">
  <div class="card"><span class="lbl">Memória virtual</span><ul>
  <li>Endereço virtual → tabela de páginas → físico.</li>
  <li><b>TLB</b>: cache das traduções recentes.</li>
  <li>Permissões por página (ler, escrever, executar) isolam processos e kernel.</li></ul></div>
  <div class="card"><span class="lbl">Coerência (MESI)</span><ul>
  <li>Estados: Modified, Exclusive, Shared, Invalid.</li>
  <li>Para escrever, o núcleo invalida as cópias dos outros (I) e fica M.</li>
  <li>Dado disputado por dois núcleos fica caro pelo vaivém entre caches.</li></ul></div>
  <div class="card"><span class="lbl">Ataques pela arquitetura</span><ul>
  <li><b>Canal lateral</b>: o tempo da cache vaza dados (Flush+Reload).</li>
  <li><b>Spectre / Meltdown</b>: a especulação descartada deixa rastro na cache.</li>
  <li><b>Rowhammer</b>: ler uma linha da DRAM muitas vezes vira bits da vizinha.</li></ul></div></div>
  <div class="key">O descarte da especulação desfaz registradores e memória, mas não a cache: por isso o rastro pode ser lido pelo tempo de acesso.</div>` },
  
      { titulo: 'Pipeline, hazards e dependências',
        html: `<div class="grid g2">
  <div><p class="big">k + (N − 1) ciclos</p>
  <div class="card"><ul><li>5 estágios: IF, ID, EX, MEM, WB. Sem pipeline: N × k.</li><li>100 instr., 5 estágios: 104 × 500 ciclos → ganho ≈ <b>4,8</b> (teto 5).</li><li>Aumenta a <b>vazão</b>; não reduz a <b>latência</b> de cada instrução.</li><li>Cada bolha (stall) soma 1 ciclo.</li></ul></div></div>
  <div><div class="rows">
  <div class="row"><b>Estrutural</b><span>dois querem o mesmo recurso → duplicar (L1i e L1d)</span></div>
  <div class="row"><b>De dados</b><span>adiantamento (forwarding); <b>load-use custa 1 bolha</b> mesmo com ele; o compilador reordena</span></div>
  <div class="row"><b>De controle</b><span>próxima instrução desconhecida após desvio → previsão</span></div></div>
  <table class="tbl"><tr><th>Dependência</th><th>Hazard</th><th>Renomeação resolve?</th></tr>
  <tr><td>verdadeira: j lê o que i escreve</td><td>RAW</td><td>não</td></tr>
  <tr><td>antidependência: j escreve o que i lê</td><td>WAR</td><td>sim</td></tr>
  <tr><td>de saída: os dois escrevem</td><td>WAW</td><td>sim</td></tr></table></div></div>` },
  
      { titulo: 'Previsão de desvio, execução fora de ordem e paralelismo',
        html: `<div class="grid g2">
  <div><p class="big">CPI = 1 + f<sub>desvio</sub> × erro × penalidade</p>
  <div class="card hl"><span class="lbl">Exemplo</span>25% desvios, penalidade 2. Sem previsão: 1 + 0,25 × 2 = 1,5. Acerta 85%: 1 + 0,25 × <b>0,15</b> × 2 = 1,075. Acerta 95%: 1,025. Retorno decrescente.</div>
  <div class="card"><ul><li>Contador de 2 bits: troca a aposta só após 2 erros seguidos. Depois: gshare, torneio, TAGE.</li><li>Pipeline mais fundo → penalidade maior.</li></ul></div></div>
  <div><div class="card"><span class="lbl">Núcleo moderno</span><ul><li><b>Superescalar</b>: várias instruções por ciclo (IPC &gt; 1).</li><li>Busca em ordem, <b>executa fora de ordem</b> (Tomasulo), <b>ROB</b> confirma em ordem.</li><li><b>Especulação</b>: executa o caminho previsto; se errou, descarta.</li></ul></div>
  <div class="card"><span class="lbl">Threads e Flynn</span><ul><li><b>Grossa</b>: troca num evento longo. <b>Fina</b>: a cada ciclo. <b>SMT</b>: várias threads no mesmo ciclo.</li><li><b>SISD</b> uniprocessador · <b>SIMD</b> vetor, GPU · <b>MISD</b> nenhum comercial · <b>MIMD</b> multicore.</li></ul></div></div></div>
  <div class="trap"><h4>Taxa de erro, não de acerto</h4><p>Usar 0,85 no lugar de 0,15 é o distrator clássico.</p></div>` }
  ]
});

// ================================================================
// S3 — Processos e threads
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 3,
  titulo: 'Processos e threads',
  resumo: {
    "pontos": [
      "<b>Processo</b> = programa em execução: contexto de hardware (registradores, PC, SP), contexto de software (PID, UID, quotas, privilégios) e espaço de endereçamento, descritos no <b>PCB</b>.",
      "Troca de contexto: salva os registradores de A no PCB de A e carrega os de B. Quem decide é o SO.",
      "Estados: criação → pronto ⇄ execução → espera → pronto; execução → terminado. Não existe espera → execução.",
      "Sai do processador por conta própria (execução → espera) ou tirado pelo sistema (execução → pronto: fim da fatia ou preempção).",
      "fork: cópia com outro PID (0 no filho). exec: troca o programa, mantém o PID. wait: espera o filho. SIGKILL não pode ser tratado.",
      "<b>Thread</b>: unidade de escalonamento; divide memória e contexto de software, tem registradores e pilha próprios. Processo: unidade de alocação de recursos.",
      "Modo usuário (N:1): rápido, mas chamada bloqueante trava o processo e não usa dois núcleos. Modo kernel (1:1): robusto e paralelo, operações mais caras.",
      "<b>Condição de corrida</b>: resultado depende da intercalação. Região crítica: trecho que mexe no dado dividido."
    ],
    "chave": "Processo é a unidade de alocação de recursos e de proteção; thread é a unidade de escalonamento e divide a memória do processo, por isso é mais barata e menos isolada.",
    "pegadinha": "Achar que \"o teste passou\" prova que não há condição de corrida, ou que existe transição direta de espera para execução."
  },
  slides: [
      { titulo: 'Processo, PCB, estados e troca de contexto',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Processo = programa em execução</span><ul>
  <li><b>Contexto de hardware</b>: registradores, PC, SP, status.</li>
  <li><b>Contexto de software</b>: PID, UID, pai, quotas, privilégios.</li>
  <li><b>Espaço de endereçamento</b>: código, dados, heap, pilha.</li>
  <li>Tudo no <b>PCB</b> (Linux: <span class="mono">task_struct</span>).</li></ul></div>
  <div class="card"><span class="lbl">Troca de contexto</span>O SO salva os registradores de A no PCB de A e carrega os de B. É puro custo; o processo não percebe.</div></div>
  <div><div class="card"><span class="lbl">Estados</span><ul>
  <li>criação → <b>pronto</b> ⇄ <b>execução</b> → terminado</li>
  <li>execução → <b>espera</b> (pediu E/S ou tempo) → pronto (o evento aconteceu)</li>
  <li>Pronto espera só a CPU; espera aguarda um evento.</li></ul></div>
  <div class="card"><span class="lbl">Saída da CPU</span><ul>
  <li><b>Por conta própria</b>: execução → espera.</li>
  <li><b>Preempção</b>: execução → pronto (fim da fatia ou prioridade maior).</li>
  <li>CPU-bound vive em execução/pronto; I/O-bound vive em espera.</li></ul></div></div></div>
  <div class="trap"><h4>Não existe espera → execução</h4><p>Quando o evento acontece, o processo volta para pronto e disputa a CPU de novo.</p></div>` },
  
      { titulo: 'fork, exec, wait e sinais',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>fork</b><span>cópia do pai com outro PID e outro espaço; retorna <b>0 no filho</b> e o PID do filho no pai</span></div>
  <div class="row"><b>exec</b><span>troca o programa, <b>mantém o PID</b>; se der certo, não retorna</span></div>
  <div class="row"><b>wait</b><span>o pai espera o filho e lê o código de saída</span></div></div>
  <div class="card hl"><span class="lbl">Conta de forks</span><span class="mono">fork(); fork(); printf("oi");</span> → <b>4 "oi"</b>. n forks seguidos → 2<sup>n</sup> processos.</div></div>
  <div><table class="tbl"><tr><th>Comando</th><th>Sinal</th><th>Pode tratar?</th></tr>
  <tr><td>Ctrl-C</td><td>SIGINT</td><td>sim</td></tr>
  <tr><td>kill PID</td><td>SIGTERM</td><td>sim</td></tr>
  <tr><td>kill -9 PID</td><td>SIGKILL</td><td><b>não</b> (nem ignorar)</td></tr></table>
  <pre><code>pid = fork();
  if (pid == 0) execlp("ls", "ls", NULL);
  else waitpid(pid, NULL, 0);</code></pre></div></div>` },
  
      { titulo: 'Threads: modelos, custos e isolamento',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Processo × thread</span><ul>
  <li>Processo: unidade de <b>alocação de recursos</b> e de proteção.</li>
  <li>Thread: unidade de <b>escalonamento</b>. Divide código, dados, heap e arquivos; tem só registradores e pilha próprios.</li></ul></div>
  <div class="card"><span class="lbl">Custos medidos</span><ul>
  <li>Criar processo ≈ 5× criar thread; com outro programa (exec) ≈ 70×.</li>
  <li>Trocar entre threads ≈ trocar entre processos: o caro é passar pelo kernel. Em modo usuário, ~100× mais rápido.</li></ul></div></div>
  <div><table class="tbl"><tr><th></th><th>Usuário (N:1)</th><th>Kernel (1:1)</th></tr>
  <tr><td>vantagem</td><td>cria e troca sem kernel</td><td>bloqueio não trava as outras; usa vários núcleos</td></tr>
  <tr><td>problema</td><td>chamada bloqueante trava o processo; 1 núcleo</td><td>toda operação é chamada ao sistema</td></tr></table>
  <p>Híbrido (N:M) escolhe quantas de kernel. Linux e Windows: 1:1. Go e Java 21: threads leves sobre poucas de kernel.</p>
  <div class="key">Processo é fronteira de segurança; thread não é. Chrome: uma página por processo em sandbox (Site Isolation contra o Spectre).</div></div></div>
  <div class="trap"><h4>"Mais threads, mais rápido"</h4><p>Só se houver o que fazer em paralelo (E/S, núcleos livres). Threads demais gastam criando e trocando.</p></div>` },
  
      { titulo: 'Condição de corrida e as lições do piloto',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Condição de corrida</span><ul>
  <li>O resultado depende da ordem de intercalação.</li>
  <li><b>Região crítica</b>: o trecho que mexe no dado dividido; só um por vez.</li>
  <li><span class="mono">X = X + 1</span> vira LOAD, ADD, STORE: a troca pode cair no meio.</li></ul></div>
  <div class="card hl"><span class="lbl">Exemplo</span>X = 2; A soma 1, B tira 1, intercalados (A carrega, B carrega, A grava 3, B grava 1). Certo: 2. Pode dar <b>1, 2 ou 3</b>.</div>
  <p>Therac-25: corrida no software da máquina de radioterapia matou pacientes.</p></div>
  <div><div class="rows">
  <div class="row"><b>Laço único</b><span>o aviso ficou tentando a rede caída e ninguém leu o botão por 40 s → tirar o aviso do caminho do botão (thread de kernel, outro processo ou laço que não bloqueia)</span></div>
  <div class="row"><b>Threads</b><span>contador de atrasos sem proteção perde incrementos → região crítica</span></div>
  <div class="row"><b>Rede</b><span>rotina sem autenticação, tudo como root → aceitar só rotina assinada (IP não prova autoria) e rodar o interpretador isolado, sem root</span></div></div>
  <div class="key">Cada versão consertou um problema e abriu outro: bloqueio → corrida → falta de autenticação e de isolamento.</div></div></div>
  <div class="trap"><h4>"O teste passou, então não há corrida"</h4><p>A corrida depende da intercalação: pode não aparecer em mil execuções.</p></div>` }
  ]
});

// ================================================================
// S4 — Semáforos, sincronização e deadlock
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 4,
  titulo: 'Semáforos, sincronização e deadlock',
  resumo: {
    "pontos": [
      "Exclusão mútua: só um por vez na região crítica; quem está fora não atrapalha; ninguém espera para sempre (sem starvation).",
      "Hardware: desabilitar interrupções (só 1 núcleo) ou instrução atômica (test-and-set). Software: Peterson (2 processos) e padeiro de Lamport (N), com espera ocupada.",
      "<b>Semáforo</b>: DOWN dorme se o valor é 0; UP acorda um da fila ou incrementa. Valor inicial 1 = exclusão mútua, 0 = esperar evento, N = contar recursos.",
      "Mutex tem dono (só quem travou destrava); semáforo não. Monitor: o compilador garante a exclusão. Mensagens: SEND/RECEIVE sem memória compartilhada.",
      "<b>Coffman</b>: exclusão mútua, posse e espera, não preempção, espera circular, as quatro juntas.",
      "Grafo de alocação: com 1 unidade por recurso, ciclo ⇔ deadlock; com várias unidades, ciclo é necessário mas não suficiente.",
      "Prevenir (quebrar uma condição, ex.: ordem global), evitar (<b>banqueiro</b>: só atende se o estado continua seguro), detectar e corrigir (rollback).",
      "Pulseira: prazo de 5 ms por amostra a 100 Hz; tirar o log BLE do caminho crítico; travas em ordem global; herança de prioridade contra inversão."
    ],
    "chave": "Deadlock só acontece com as quatro condições de Coffman ao mesmo tempo; para resolver, basta garantir que uma delas falte.",
    "pegadinha": "Estado inseguro não é deadlock, e ciclo no grafo só é deadlock quando cada recurso tem uma unidade."
  },
  slides: [
      { titulo: 'Exclusão mútua: requisitos, hardware e Peterson',
        html: `<div class="grid g3">
  <div class="card"><span class="lbl">Os 3 requisitos</span><ul>
  <li><b>Só um por vez</b> na região crítica.</li>
  <li>Quem está <b>fora não atrapalha</b> quem quer entrar.</li>
  <li><b>Ninguém espera para sempre</b> (sem starvation).</li></ul></div>
  <div class="card"><span class="lbl">Hardware</span><ul>
  <li><b>Desabilitar interrupções</b>: sem interrupção, sem troca. Só com 1 núcleo; perigoso dar ao usuário.</li>
  <li><b>Test-and-set</b>: lê e grava numa instrução indivisível. Quem não pega fica testando: espera ocupada.</li>
  <li>Reais: <span class="mono">lock incl</span> (x86), <span class="mono">amoadd</span> (RISC-V), <span class="mono">ldrex/strex</span> (ARM).</li></ul></div>
  <div class="card"><span class="lbl">Software</span><ul>
  <li><b>Dekker, Peterson</b>: 2 processos. <b>Padeiro de Lamport</b>: N.</li>
  <li>Peterson: "quero entrar" + "cedo a vez"; quem escreveu a vez por último espera.</li>
  <li>Espera ocupada: em 1 núcleo rouba metade da CPU de quem trabalha.</li></ul></div></div>
  <div class="trap"><h4>"Peterson é provado correto, então funciona em qualquer processador"</h4><p>A prova supõe acessos na ordem do programa; processadores modernos reordenam. Precisa de barreira de memória.</p></div>` },
  
      { titulo: 'Semáforo, mutex, monitor e mensagens',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Semáforo (Dijkstra)</span><ul>
  <li>Inteiro ≥ 0 que só muda por <b>DOWN</b> (P) e <b>UP</b> (V), indivisíveis.</li>
  <li>DOWN: se &gt; 0, decrementa; se 0, <b>dorme</b> (sem gastar CPU).</li>
  <li>UP: se há fila, acorda um e o valor <b>não sobe</b>; senão, incrementa.</li>
  <li>Binário (0/1) × contador (N recursos).</li></ul></div>
  <div class="card hl"><span class="lbl">Valor inicial diz o uso</span><b>1</b> = exclusão mútua · <b>0</b> = esperar um evento (DOWN espera, a interrupção faz UP) · <b>N</b> = contar N recursos iguais.</div></div>
  <div><div class="card"><span class="lbl">Mutex × semáforo</span>Mutex tem <b>dono</b>: só quem travou destrava. Semáforo não: o UP pode vir de outra thread ou de uma interrupção.</div>
  <div class="card"><span class="lbl">Custo (ns por incremento, 2 núcleos)</span>sem proteção 1,2 (e perde ~45%) · atômica 18 · mutex 71 · semáforo 178. Contador simples: atômica; várias linhas: mutex.</div>
  <div class="card"><span class="lbl">Monitor e mensagens</span><ul><li><b>Monitor</b>: o compilador garante 1 por vez (Java <span class="mono">synchronized</span>, wait/notify).</li><li><b>Mensagens</b>: SEND/RECEIVE sem memória compartilhada (canais do Go, filas do RTOS).</li></ul></div></div></div>` },
  
      { titulo: 'Deadlock: condições de Coffman e grafo de alocação',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>1. Exclusão mútua</b><span>cada recurso com um único processo</span></div>
  <div class="row"><b>2. Posse e espera</b><span>quem tem recursos pode esperar por outros</span></div>
  <div class="row"><b>3. Não preempção</b><span>ninguém tira o recurso de quem o tem</span></div>
  <div class="row"><b>4. Espera circular</b><span>um espera o do outro, em ciclo</span></div></div>
  <div class="key">Deadlock só com as <b>quatro juntas</b>. Para resolver, basta faltar uma.</div></div>
  <div><div class="card"><span class="lbl">Grafo de alocação</span><ul>
  <li>recurso → processo = <b>está com</b>; processo → recurso = <b>pede</b>.</li>
  <li><b>1 unidade por recurso</b>: ciclo ⇔ deadlock.</li>
  <li><b>Várias unidades</b>: ciclo é necessário, não suficiente.</li></ul></div>
  <div class="card hl"><span class="lbl">Exemplo</span>R1 (1 un.), R2 (2 un.). P1 tem R1 e pede R2; P2 tem uma de R2 e pede R1; P3 tem a outra de R2 e não pede nada. Há ciclo, mas P3 termina e libera: <b>sem deadlock</b>.</div>
  <div class="card"><span class="lbl">Jantar dos filósofos</span>5 garfos de 1 unidade: todos pegam o da esquerda → deadlock. Soluções: ordem global dos garfos, no máximo 4 sentados, pegar os dois de uma vez.</div></div></div>` },
  
      { titulo: 'Tratar deadlock: prevenir, evitar, detectar, corrigir',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Prevenir</span>Garantir por construção que uma condição falte. Mais prática: <b>ordem global das travas</b> (quebra a espera circular).</div>
  <div class="card"><span class="lbl">Evitar: banqueiro</span>Só atende o pedido se o estado continua <b>seguro</b>. Exige saber o máximo de cada processo antes.</div>
  <div class="card"><span class="lbl">Detectar</span>Saber quem tem e quem espera o quê; procurar ciclos. Buscar mais vezes = mais overhead.</div>
  <div class="card"><span class="lbl">Corrigir</span>Eliminar um processo do ciclo ou desfazer o que ele fez (rollback). PostgreSQL: aborta uma transação (<span class="mono">40P01</span>).</div></div>
  <div class="card hl"><span class="lbl">Banqueiro em 3 passos</span>Necessidade = Máximo − Alocado. Procure um processo com Necessidade ≤ Disponível; ele termina e devolve o que tem (Disponível += Alocado dele). Repita. Se todos terminam, o estado é seguro (essa ordem é a sequência segura).</div>
  <div class="trap"><h4>Estado inseguro não é deadlock</h4><p>Inseguro quer dizer que o deadlock <b>pode</b> acontecer, não que já aconteceu.</p></div>` },
  
      { titulo: 'Ponderada da pulseira: prazo, travas e prioridade',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Prazo por amostra</span>100 Hz (T = 10 ms), prazo D = 5 ms. Ler 0,5 + filtrar 2,5 + decidir 1,0 + log BLE 2,0 = <b>6 ms &gt; 5</b>, mesmo usando só 60% do período.</div>
  <div class="card hl"><span class="lbl">Conserto</span>Tirar o log do caminho crítico: o sensor faz 4 ms ≤ 5 e põe a amostra numa fila; a thread BLE, de prioridade menor, esvazia a fila na folga.</div>
  <div class="trap"><h4>"Faço um pipeline e resolve"</h4><p>Pipeline aumenta a vazão, não reduz a latência de cada amostra.</p></div></div>
  <div><div class="card"><span class="lbl">Deadlock das travas</span>Sensor: <span class="mono">lock(buf)</span> e depois <span class="mono">lock(ble)</span>; BLE: <span class="mono">lock(ble)</span> e depois <span class="mono">lock(buf)</span>. As 4 condições presentes.<ul><li>Ordem global: todos pegam buf antes de ble.</li><li>Sensor nunca toca o rádio: põe o alerta na fila.</li><li>Trava com prazo: se não conseguir, descarta o log e vibra.</li></ul></div>
  <div class="card navy"><span class="lbl">Inversão de prioridade</span>A baixa segura a trava, a alta espera, e uma média preempta a baixa. Defesa: mutex com <b>herança de prioridade</b> e regiões críticas curtas (Mars Pathfinder, 1997).</div></div></div>` }
  ]
});

// ================================================================
// S5 — Gerência de recursos: processador, memória, E/S e arquivos
// ================================================================
window.DATA.arquitetura.aulas.push({
  semana: 5,
  titulo: 'Gerência de recursos: processador, memória, E/S e arquivos',
  resumo: {
    "pontos": [
      "Critérios: utilização, throughput, espera, turnaround (término − chegada) e resposta. Espera = turnaround − CPU.",
      "FIFO (ordem de chegada), SJF (menor espera média, exige saber o tempo), circular (fatia: pequena demais é só troca; grande demais vira FIFO).",
      "Prioridade com preempção atende o urgente; risco de starvation, resolvido com aging. Tempo real: prioridade fixa; o que importa é o pior caso.",
      "<b>Paginação</b>: endereço = (página, deslocamento); a tabela troca página por frame e o deslocamento não muda. Bit de validade 0 → page fault. TLB = cache de traduções.",
      "Substituição: ótimo (referência), FIFO (mais antiga), LRU (mais tempo sem uso), relógio (segunda chance). FIFO sofre a <b>anomalia de Belady</b>; LRU não.",
      "Working set que não cabe na RAM → <b>thrashing</b>. Fragmentação interna (dentro do bloco) × externa (entre blocos); segmentação usa base + limite.",
      "E/S em camadas; PIO ocupa a CPU, interrupção avisa por evento, <b>DMA</b> copia o bloco e interrompe uma vez no fim.",
      "Arquivos: alocação contígua (rápida, fragmenta), encadeada (sem acesso direto rápido), indexada (i-node); espaço livre por bitmap."
    ],
    "chave": "A paginação elimina a fragmentação externa e só mantém na RAM o working set; se ele não cabe, o sistema entra em thrashing.",
    "pegadinha": "Achar que mais frames sempre reduzem as faltas (Belady, no FIFO) ou que fatia menor deixa o sistema sempre mais rápido."
  },
  slides: [
      { titulo: 'Escalonamento: critérios e algoritmos',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Critérios</span><ul>
  <li>Utilização e throughput: altos. Turnaround, espera e resposta: baixos.</li>
  <li>Turnaround = término − chegada. <b>Espera = turnaround − CPU</b> (sem E/S).</li>
  <li>Não preemptivo: sai só quando termina ou cede. Preemptivo: o SO tira (fatia ou prioridade).</li></ul></div>
  <div class="card"><span class="lbl">Prioridade e tempo real</span><ul>
  <li>Prioridade com preempção → risco de <b>starvation</b>; solução: <b>aging</b>.</li>
  <li>Múltiplas filas com realimentação: quem gasta a fatia inteira desce; I/O-bound fica em cima.</li>
  <li>Tempo real: prioridade fixa; importa o <b>pior caso</b>. Linux: nice vira peso; SCHED_FIFO corta o pior caso.</li></ul></div></div>
  <div><table class="tbl"><tr><th>A = 10, B = 4, C = 3, chegam em 0</th><th>esperas</th><th>média</th></tr>
  <tr><td><b>FIFO</b>: ordem de chegada</td><td>0, 10, 14</td><td>8</td></tr>
  <tr><td><b>SJF</b>: menor primeiro</td><td>7, 3, 0</td><td>3,3</td></tr>
  <tr><td><b>Circular</b>, fatia 2</td><td>7, 6, 8</td><td>7</td></tr></table>
  <div class="card"><ul><li>FIFO: um longo na frente prejudica todos.</li><li>SJF: menor espera média, mas exige saber o tempo; longos podem sofrer starvation.</li><li>Circular: fatia pequena demais = só troca de contexto; grande demais = vira FIFO.</li></ul></div></div></div>` },
  
      { titulo: 'Paginação, TLB e page fault',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Tradução</span><ul>
  <li>Endereço = (página, deslocamento). A tabela troca página por <b>frame</b>; o deslocamento <b>não muda</b>.</li>
  <li>Páginas de 4 KiB → deslocamento de 12 bits.</li>
  <li><b>TLB</b>: cache das traduções. Tabela <b>multinível</b>: árvore, só os pedaços em uso existem.</li></ul></div>
  <div class="card hl"><span class="lbl">Exemplo</span>Virtual 0x3A7F, 4 KiB: página = 0x3A7F &gt;&gt; 12 = <b>3</b>, desl. = <b>0xA7F</b>. Tabela: 3 → frame 7. Físico = 7 × 4096 + 0xA7F = <b>0x7A7F</b>.</div></div>
  <div><div class="card"><span class="lbl">Page fault</span>Bit de validade 0 → o SO arranja um frame, traz a página, atualiza a tabela e <b>reexecuta</b> a instrução.</div>
  <table class="tbl"><tr><th>Evento</th><th>Custo</th></tr><tr><td>acesso à RAM</td><td>0,16 µs</td></tr><tr><td>page fault sem disco</td><td>1,9 µs</td></tr><tr><td>page fault com disco</td><td>37 µs</td></tr></table>
  <p>Páginas grandes (2 MiB): menos faltas e a TLB cobre mais memória. Microcontroladores sem MMU não têm page fault.</p></div></div>` },
  
      { titulo: 'Substituição de páginas, Belady e thrashing',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>Ótimo</b><span>a que vai demorar mais para ser usada; exige o futuro, é a referência</span></div>
  <div class="row"><b>FIFO</b><span>a mais antiga na memória, mesmo que muito usada</span></div>
  <div class="row"><b>LRU</b><span>a há mais tempo sem uso</span></div>
  <div class="row"><b>LFU / NRU</b><span>a menos usada / sem uso recente (bits R e M)</span></div>
  <div class="row"><b>Relógio</b><span>FIFO circular: bit R = 1 ganha segunda chance</span></div></div>
  <div class="card hl"><span class="lbl">Exemplo: 3 frames</span><span class="mono">2 3 2 1 5 2 4 5 3 2 5 2</span> → FIFO <b>9</b> faltas, LRU <b>7</b>, ótimo 6.</div></div>
  <div><div class="card"><span class="lbl">Anomalia de Belady</span><span class="mono">1 2 3 4 1 2 5 1 2 3 4 5</span> no FIFO: 3 frames → <b>9</b> faltas; 4 frames → <b>10</b>. LRU e ótimo não sofrem (algoritmos de pilha).</div>
  <div class="card"><span class="lbl">Working set e thrashing</span><ul><li><b>Working set</b>: páginas usadas num intervalo recente.</li><li>Se a soma dos working sets não cabe na RAM → <b>thrashing</b>: o sistema só pagina e quase não executa.</li></ul></div>
  <div class="trap"><h4>"Mais memória, sempre menos faltas"</h4><p>Falso no FIFO (Belady). Verdade no LRU e no ótimo.</p></div></div></div>` },
  
      { titulo: 'Memória sem paginação: fragmentação e segmentação',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Fragmentação</span><ul>
  <li><b>Interna</b>: sobra dentro do bloco (3 KB numa partição de 8 KB).</li>
  <li><b>Externa</b>: sobra entre blocos; há memória livre, mas nenhum buraco contíguo que caiba.</li>
  <li>Remédios: compactar (custa relocar) ou <b>swapping</b> (processo inteiro para o disco).</li></ul></div>
  <table class="tbl"><tr><th>Buracos 100, 500, 200, 300, 600</th><th>212</th><th>417</th><th>112</th><th>426</th></tr>
  <tr><td>first-fit (1º que cabe)</td><td>500</td><td>600</td><td>288</td><td>espera</td></tr>
  <tr><td>best-fit (menor que cabe)</td><td>300</td><td>500</td><td>200</td><td>600</td></tr>
  <tr><td>worst-fit (maior)</td><td>600</td><td>500</td><td>388</td><td>espera</td></tr></table></div>
  <div><div class="card"><span class="lbl">Segmentação</span><ul><li>Endereço = (segmento, deslocamento); tabela com <b>base e limite</b>.</li><li>Base 4000, limite 500: (2, 120) → 4120; (2, 620) → <b>exceção</b> (segmentation fault).</li></ul></div>
  <table class="tbl"><tr><th></th><th>Paginação</th><th>Segmentação</th></tr><tr><td>blocos</td><td>fixos</td><td>variáveis, lógicos</td></tr><tr><td>programador vê?</td><td>não</td><td>sim</td></tr><tr><td>fragmentação</td><td>interna</td><td>externa</td></tr></table>
  <div class="key">Paginação elimina a fragmentação externa, não a interna.</div></div></div>` },
  
      { titulo: 'E/S e sistema de arquivos',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Camadas de E/S</span>processo (read/write) → subsistema de E/S (genérico) → <b>driver</b> (só ele conhece o dispositivo) → controlador → dispositivo.</div>
  <table class="tbl"><tr><th>Técnica</th><th>CPU ocupada</th></tr><tr><td><b>E/S programada</b> (polling): copia cada palavra</td><td>a transferência toda</td></tr><tr><td><b>Interrupção</b>: o controlador avisa</td><td>uma por evento</td></tr><tr><td><b>DMA</b>: copia o bloco e interrompe no fim</td><td>começo e fim do bloco</td></tr></table>
  <div class="card hl"><span class="lbl">Exemplo: 64 KiB</span>PIO, 4 B a 0,2 µs: 16.384 cópias = <b>3,28 ms</b>. DMA, blocos de 4 KiB, 10 µs por interrupção: 16 × 10 = <b>160 µs</b>.</div></div>
  <div><table class="tbl"><tr><th>Alocação</th><th>Ler o bloco 101</th><th>Problema</th></tr>
  <tr><td><b>contígua</b></td><td>direto</td><td>fragmentação externa; difícil crescer</td></tr>
  <tr><td><b>encadeada</b> (FAT)</td><td>percorre os 100</td><td>acesso direto lento</td></tr>
  <tr><td><b>indexada</b> (i-node)</td><td>índice → entrada</td><td>um bloco de índice por arquivo</td></tr></table>
  <div class="card"><ul><li>Diretórios: nível único → dois níveis → árvore.</li><li>Espaço livre por <b>bitmap</b>: 1 TiB / 4 KiB = 2<sup>28</sup> bits = 32 MiB.</li><li>Proteção: rwx de dono, grupo e outros, ou ACL.</li></ul></div>
  <div class="trap"><h4>"Com DMA a transferência é instantânea"</h4><p>O tempo de transferir continua; cai o tempo de CPU gasto nela.</p></div></div></div>` }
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
