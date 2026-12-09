// data/checklist.js — checklist de todos os assuntos da prova, por matéria e por aula (semana).
// Cada item: [id, texto, fonte?]. fonte 'a' = só no autoestudo (não está nos slides das aulas).
// Os ids ficam salvos no progresso: nunca reutilize um id para outro assunto.
window.CHECKLIST = {
  programacao: [
    { semana: 1, itens: [
      ['prog-c01', 'Alfabeto Σ, cadeia, ε, comprimento, concatenação e potência de cadeias'],
      ['prog-c02', 'Σᵏ, Σ* e Σ⁺; linguagem como subconjunto de Σ*; {ε} ≠ ∅'],
      ['prog-c03', 'AFD como 5-upla (Q, Σ, δ, q0, F), δ: Q × Σ → Q, estado de erro; simular um AFD numa cadeia'],
      ['prog-c04', 'AFN: δ: Q × Σε → 𝓟(Q), transição ε, aceita se algum ramo aceita; AFN e AFD são equivalentes'],
      ['prog-c05', 'Linguagens regulares: toda linguagem finita é regular; aⁿbⁿ, aᵖ (p primo) e ww não são'],
      ['prog-c06', 'Autômato de pilha: 6-upla, notação "a, b → c", marcador $; APs para aⁿbⁿ, 0ⁿ1²ⁿ e wwᴿ'],
      ['prog-c07', 'Não são livres de contexto: aⁿbⁿcⁿ, ww, aⁿbᵐcⁿᵐ'],
      ['prog-c08', 'Hierarquia de Chomsky: regular ⊂ livre de contexto ⊂ sensível ao contexto ⊂ recursivamente enumerável, com um exemplo de cada'],
      ['prog-c09', 'Classificar uma linguagem pela memória que a leitura exige'],
      ['prog-c10', 'Lema do bombeamento (regular e livre de contexto) para provar que uma linguagem não é regular', 'a'],
      ['prog-c11', 'Máquina de Turing e linguagens sensíveis ao contexto', 'a']
    ] },
    { semana: 3, itens: [
      ['prog-c12', 'Etapas do compilador: frontend × backend; léxica → sintática → semântica → geração de código'],
      ['prog-c13', 'Lexema × token × tipo de token; token 〈tipo, valor, linha〉'],
      ['prog-c14', 'O léxico trata o código como linguagem regular; código lexicamente certo e sintaticamente errado'],
      ['prog-c15', 'Erros léxicos dependem da implementação (2x, IF numa linguagem case-sensitive)'],
      ['prog-c16', 'Gramática G = (V, Σ, R, S), derivação e árvore sintática; gramáticas regulares'],
      ['prog-c17', 'Ambiguidade: a + a × a e o dangling else; gramática EXPR/TERM/FACTOR sem ambiguidade'],
      ['prog-c18', 'Converter uma gramática livre de contexto num autômato de pilha equivalente']
    ] },
    { semana: 4, itens: [
      ['prog-c19', 'Características desejáveis de uma linguagem: legibilidade, redigibilidade, confiabilidade e custo', 'a'],
      ['prog-c20', 'DSL × linguagem de propósito geral; diretrizes de projeto de DSL (Karsai et al.)', 'a']
    ] },
    { semana: 5, itens: [
      ['prog-c21', 'Análise sintática descendente recursiva: uma função por não-terminal, proximoToken, comparar/match, EOF'],
      ['prog-c22', 'Escrever o parser de S → aSb | ab e de S → aAb, A → cdAe | f'],
      ['prog-c23', 'LL(1), FIRST e FOLLOW; eliminar recursão à esquerda e fatorar', 'a'],
      ['prog-c24', 'Análise ascendente: shift-reduce e LR', 'a']
    ] },
    { semana: 6, itens: [
      ['prog-c25', 'Árvore sintática × AST; nós internos (operador) e folhas (valor, linha)'],
      ['prog-c26', 'Percursos pré-ordem, em ordem e pós-ordem; notação polonesa reversa'],
      ['prog-c27', 'Associatividade: expr/expr2 (à esquerda) × potência (à direita) e precedência na gramática']
    ] },
    { semana: 7, itens: [
      ['prog-c28', 'Erros semânticos: declaração prévia, tipos, unicidade, inicialização, break fora de laço, número de argumentos'],
      ['prog-c29', 'Análise estática × dinâmica; por que a semântica é "sensível ao contexto"'],
      ['prog-c30', 'Tabela de símbolos e o visitante que percorre a AST em pós-ordem'],
      ['prog-c31', 'Tradução dirigida por sintaxe; atributos sintetizados e herdados', 'a']
    ] },
    { semana: 8, itens: [
      ['prog-c32', 'Tradutor × compilador × transpilador (source-to-source)'],
      ['prog-c33', 'Código de 3 endereços com temporários; traduzir uma árvore para 3 endereços']
    ] }
  ],

  arquitetura: [
    { semana: 2, itens: [
      ['arq-c01', 'NAND como porta universal; Von Neumann × Harvard × Harvard modificada (o AVR é Harvard)'],
      ['arq-c02', 'ISA como contrato software/hardware; ISA × organização; RISC × CISC'],
      ['arq-c03', 'Compilador → montador → ligador → carregador; interpretador e bytecode'],
      ['arq-c04', 'Lei de Moore, fim do escalonamento de Dennard e parede da memória'],
      ['arq-c05', 'Tempo = IC × CPI × T; quem mexe em cada termo; Lei de Amdahl com conta'],
      ['arq-c06', 'Hierarquia de memória e localidade temporal/espacial'],
      ['arq-c07', 'Cache: mapeamento, tag/índice/offset, substituição, os 3 Cs, write-through × write-back'],
      ['arq-c08', 'AMAT = acerto + taxa de falta × penalidade (1 e 2 níveis); coerência (MESI)'],
      ['arq-c09', 'Memória virtual, TLB e proteção; SRAM × DRAM × flash; Rowhammer e bit NX'],
      ['arq-c10', 'Pipeline de 5 estágios; tempo k + (N − 1); latência × vazão'],
      ['arq-c11', 'Hazards estrutural, de dados e de controle; bolha, adiantamento, load-use (1 bolha)'],
      ['arq-c12', 'Dependências RAW, WAR, WAW e de controle; renomeação de registradores'],
      ['arq-c13', 'Previsão de desvio: CPI = 1 + f × erro × penalidade; preditor de 2 bits'],
      ['arq-c14', 'Superescalar, execução fora de ordem, ROB, especulação; Spectre e Meltdown'],
      ['arq-c15', 'Multithreading (grossa, fina, SMT) e taxonomia de Flynn (SISD, SIMD, MISD, MIMD)']
    ] },
    { semana: 3, itens: [
      ['arq-c16', 'Processo: contexto de hardware, contexto de software e espaço de endereçamento; PCB; troca de contexto'],
      ['arq-c17', 'Estados do processo e transições; CPU-bound × I/O-bound; preempção'],
      ['arq-c18', 'fork, exec e wait; sinais SIGINT, SIGTERM e SIGKILL'],
      ['arq-c19', 'Thread × processo (alocação × escalonamento); threads de usuário, de kernel e híbridas'],
      ['arq-c20', 'Condição de corrida e região crítica; o exemplo X = 2; Therac-25'],
      ['arq-c21', 'Processo como fronteira de segurança (sandbox); os casos do piloto do dispositivo de rotinas']
    ] },
    { semana: 4, itens: [
      ['arq-c22', 'Requisitos da exclusão mútua; starvation; desabilitar interrupções; test-and-set'],
      ['arq-c23', 'Peterson, Dekker e padeiro de Lamport; custo da espera ocupada'],
      ['arq-c24', 'Semáforo (DOWN/UP), binário × contador; os 3 usos pelo valor inicial (1, 0, N); mutex tem dono'],
      ['arq-c25', 'Monitores (synchronized, wait/notify) e troca de mensagens'],
      ['arq-c26', 'Deadlock: as 4 condições de Coffman; grafo de alocação; ciclo nem sempre é deadlock'],
      ['arq-c27', 'Jantar dos filósofos e suas soluções; prevenir, evitar (banqueiro), detectar e recuperar'],
      ['arq-c28', 'Algoritmo do banqueiro: decidir se um estado é seguro']
    ] },
    { semana: 5, itens: [
      ['arq-c29', 'Critérios de escalonamento; preemptivo × não preemptivo'],
      ['arq-c30', 'FIFO, SJF, circular (Gantt, espera e turnaround), prioridade com aging, múltiplas filas, tempo real'],
      ['arq-c31', 'Paginação, bit de validade, tabelas multinível, TLB, page fault, páginas grandes'],
      ['arq-c32', 'Substituição de páginas: ótimo, FIFO, LRU, LFU, NRU, relógio; working set e thrashing'],
      ['arq-c33', 'E/S em camadas, driver; E/S programada × interrupção × DMA'],
      ['arq-c34', 'Partições, fragmentação, swapping, segmentação e anomalia de Belady', 'a'],
      ['arq-c35', 'Sistema de arquivos', 'a']
    ] }
  ],

  embarcados: [
    { semana: 1, itens: [
      ['emb-c01', 'Qualidade do repositório de um projeto embarcado: estrutura de pastas, README, licença, como rodar']
    ] },
    { semana: 4, itens: [
      ['emb-c02', 'Web Serial API: requestPort(), open({ baudRate }), streams, TextDecoderStream; contexto seguro e gesto do usuário'],
      ['emb-c03', 'Serial do Arduino: Serial.begin, Serial.available, leitura bloqueante × não bloqueante, protocolo de linha (\\n)'],
      ['emb-c04', 'delay() × millis() e máquina de estados no loop()'],
      ['emb-c05', 'UART: baud rate, quadro 8N1 (start, dados, paridade, stop), assíncrona, TX e RX cruzados']
    ] },
    { semana: 6, itens: [
      ['emb-c06', 'nRF24L01: 2,4 GHz, ligação por SPI, pipes e endereços; simulação de circuitos'],
      ['emb-c07', 'Sistemas ciber-físicos: definição e aplicações']
    ] },
    { semana: 7, itens: [
      ['emb-c08', 'I2C: SDA/SCL, endereço de 7 bits, ACK, pull-up, mestre/escravo; ler uma transação bit a bit'],
      ['emb-c09', 'SPI: MOSI, MISO, SCK, CS, full-duplex; I2C × SPI × UART'],
      ['emb-c10', 'Promises, async/await e event loop']
    ] },
    { semana: 8, itens: [
      ['emb-c11', 'BLE: GAP × GATT, serviços, características, UUID, read/write/notify; Web Bluetooth'],
      ['emb-c12', 'MQTT: broker, publish/subscribe, tópicos, QoS 0/1/2; MQTT × HTTP; WebSockets']
    ] }
  ],

  matematica: [
    { semana: 6, itens: [
      ['mat-c01', 'Criptologia = criptografia + criptoanálise; Alice, Bob, Eve (passiva) e Mallory (ativo)'],
      ['mat-c02', 'Serviços: confidencialidade, integridade, autenticação e irretratabilidade'],
      ['mat-c03', 'Princípio de Kerckhoffs; cifra simétrica C = E(K, M), M = D(K, C)'],
      ['mat-c04', 'Algoritmo da divisão, resto nunca negativo (−11 mod 7 = 3), congruência e Zₙ'],
      ['mat-c05', 'Função injetora, sobrejetora e bijetora; só a bijetora tem inversa'],
      ['mat-c06', 'Cifra de César em Z₂₆ e força bruta; monoalfabética (26! chaves) e análise de frequência'],
      ['mat-c07', 'Inverso multiplicativo: existe ⟺ mdc(a, n) = 1; algoritmo de Euclides'],
      ['mat-c08', 'Cifra afim E = (aM + b) mod 26: decifrar, chaves válidas (312), inversa da composição'],
      ['mat-c09', 'Hill, Vigenère e one-time pad'],
      ['mat-c10', 'Euclides estendido para achar o inverso', 'a']
    ] },
    { semana: 7, itens: [
      ['mat-c11', 'Hash H: {0,1}* → {0,1}ⁿ; hexadecimal (4 bits por dígito); efeito avalanche'],
      ['mat-c12', 'Casa dos pombos: toda hash tem colisão; hashes de brinquedo (soma mod 10, XOR)'],
      ['mat-c13', 'Resistência à pré-imagem, à segunda pré-imagem e à colisão; custos 2ⁿ e 2ⁿ/²'],
      ['mat-c14', 'Paradoxo do aniversário: q(q − 1)/2 pares; 23 pessoas ≈ 50%'],
      ['mat-c15', 'Merkle–Damgård: calcular a cadeia de brinquedo f(h, m) = (3h + m) mod 10; padding'],
      ['mat-c16', 'Hash sozinho não autentica; MAC; ataque de extensão de comprimento'],
      ['mat-c17', 'HMAC = H(K2 ‖ H(K1 ‖ M)); o que o HMAC não dá (sigilo, não repúdio)'],
      ['mat-c18', 'Sal e armazenamento de senhas; família SHA (SHA-1 retirado, SHA-3)'],
      ['mat-c19', 'Pepper e números aleatórios', 'a']
    ] },
    { semana: 10, itens: [
      ['mat-c20', 'Números primos, φ(n) e a matemática do RSA', 'a'],
      ['mat-c21', 'RSA com números pequenos: gerar chaves, cifrar e decifrar à mão', 'a'],
      ['mat-c22', 'Chave pública × simétrica; assinatura digital e não repúdio', 'a']
    ] }
  ],

  design: [
    { semana: 1, itens: [
      ['des-c01', 'Modelos de deficiência: médico, social e biopsicossocial (CIF); LBI art. 2º'],
      ['des-c02', 'Acessibilidade × inclusão × tecnologia assistiva × desenho universal'],
      ['des-c03', 'Desenho universal × design inclusivo × design acessível'],
      ['des-c04', 'Os 7 princípios do desenho universal com exemplo físico e digital'],
      ['des-c05', 'Diversidade de entrada e saída; independência do dispositivo'],
      ['des-c06', 'WCAG 2.2: POUR, níveis A/AA/AAA; LBI art. 63 e NBR 17225'],
      ['des-c07', 'Tipos de deficiência', 'a']
    ] },
    { semana: 2, itens: [
      ['des-c08', 'Duplo diamante (divergir e convergir duas vezes)'],
      ['des-c09', 'Técnicas de ideação: brainwriting, 6-3-5, "E se…", Crazy 8'],
      ['des-c10', 'Princípios da prototipação: fidelidade, "todo protótipo é um filtro"'],
      ['des-c11', 'Propósito da prototipação e design especulativo', 'a']
    ] },
    { semana: 3, itens: [
      ['des-c12', 'Ergonomia: pessoa, tarefa e ambiente; desempenho e bem-estar'],
      ['des-c13', 'Antropometria: percentis P5/P50/P95 e as 3 estratégias de acomodação'],
      ['des-c14', 'Biomecânica: postura, manuseio, repetição e fadiga'],
      ['des-c15', 'Lei de Fitts MT = a + b · log₂(2D/W): calcular e aplicar em interface'],
      ['des-c16', 'Situação incapacitante e Ability-Based Design'],
      ['des-c17', 'Domínios da ergonomia: física, cognitiva e organizacional', 'a']
    ] },
    { semana: 4, itens: [
      ['des-c18', 'Teste no ciclo de design; comportamento × opinião; formativo × somativo'],
      ['des-c19', 'Qualitativo × quantitativo e moderado × não moderado; 3 a 5 participantes'],
      ['des-c20', 'Moderação: piloto, consentimento, papéis, silêncio, eco, bumerangue, Columbo'],
      ['des-c21', 'Pergunta neutra × indutora; enunciado de tarefa bom × ruim'],
      ['des-c22', 'Cadeia dúvida → pergunta → tarefa → evidência → critério; roteiro de teste'],
      ['des-c23', 'Acessibilidade em testes de usabilidade; eMAG', 'a']
    ] }
  ],

  negocios: [
    { semana: 1, itens: [
      ['neg-c01', 'Os três setores (meios e fins); o terceiro setor e seu peso no PIB'],
      ['neg-c02', 'Os 5 critérios de Salamon & Anheier'],
      ['neg-c03', 'Por que o terceiro setor existe: falha de mercado, falha de governo (Weisbrod), contratual (Hansmann), interdependência (Salamon)'],
      ['neg-c04', 'Marco legal: OS, OSCIP, MROSC, fundos patrimoniais'],
      ['neg-c05', 'Fontes de recursos; os 4 regimes (social-democrata, corporativista, estatista, liberal); dimensões de impacto e tensões']
    ] },
    { semana: 2, itens: [
      ['neg-c06', 'Modelo médico × social; capacitismo estrutural, atitudinal, linguístico e tecnológico'],
      ['neg-c07', 'Tecnologia assistiva × desenho universal × adaptação razoável; economia da TA'],
      ['neg-c08', 'Plano Nacional de Tecnologia Assistiva (Decreto 10.645/2021)'],
      ['neg-c09', 'Espectro ONG → negócio social → negócio de impacto → empresa; negócio social de Yunus (tipos I e II) e críticas']
    ] },
    { semana: 3, itens: [
      ['neg-c10', 'Ciclo econômico (expansão, pico, recessão, vale); choque externo × risco endógeno'],
      ['neg-c11', 'Ondas longas (Kondratiev, Schumpeter, Perez); P&D pró-cíclico'],
      ['neg-c12', 'Schumpeter: destruição criativa, as 5 novas combinações, empreendedor ≠ inventor'],
      ['neg-c13', 'Inovação incremental × radical × disruptiva'],
      ['neg-c14', 'Curva de Rogers (2,5 / 13,5 / 34 / 34 / 16%), os 5 atributos e o abismo de Moore']
    ] }
  ],

  lideranca: [
    { semana: 1, itens: [
      ['lid-c01', 'Caso Challenger: O-rings, pressões, inversão do ônus da prova, Feynman'],
      ['lid-c02', 'Foucault: microfísica do poder e vigilância; Bourdieu: capital simbólico, violência simbólica, campo e habitus'],
      ['lid-c03', 'O mito da gestão horizontal e as contradições do ágil'],
      ['lid-c04', 'Bases de poder de French & Raven (legítimo, recompensa, coerção, referência, competência)'],
      ['lid-c05', 'Anomia × hiperburocracia; assédio moral em TI'],
      ['lid-c06', 'Os 4 pilares de Greer: especialização, áreas de domínio, pirâmide e não escada, reduzir a distância de poder'],
      ['lid-c07', 'Liderança participativa, formas de resistência e o tech lead ético'],
      ['lid-c08', 'Clareza, justiça, voz e bem-estar', 'a']
    ] },
    { semana: 2, itens: [
      ['lid-c09', 'Team building: definição, benefícios, atividades × facilitações; o líder como guardião de valores'],
      ['lid-c10', 'As 5 disfunções de Lencioni: identificar cada uma, como melhorar e o papel do líder'],
      ['lid-c11', 'Pink (Drive): autonomia, maestria e propósito', 'a'],
      ['lid-c12', 'Sinek: comece pelo porquê (Golden Circle)', 'a']
    ] }
  ]
};
