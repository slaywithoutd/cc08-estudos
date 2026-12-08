// Discursivas integradoras de Computação (CC08).
// Formato da prova: um cenário e três itens: (a) linguagens formais e compiladores,
// (b) arquitetura de computadores e sistemas operacionais, (c) sistemas embarcados e comunicação.
// Todas as contas foram conferidas com node. A soma das rubricas de cada cenário é 10.
window.DATA = window.DATA || {};
window.DATA.discursivas = [];

// ---------------------------------------------------------------------------
// disc-01 a disc-03: módulo de rotinas do TAPI
// ---------------------------------------------------------------------------
window.DATA.discursivas.push(
{
  id: 'disc-01',
  titulo: 'TAPI: do texto da terapeuta ao bytecode no módulo',
  temas: ['análise léxica', 'AFD de tokens', 'IC × CPI × T', 'Lei de Amdahl', 'UART 8N1'],
  contexto: `<p>No projeto TAPI, a terapeuta ocupacional escreve a rotina numa DSL, dentro da IDE. O compilador
traduz a rotina para um <b>bytecode</b> (a "ISA da rotina", com instruções de 4 bytes), que a IDE envia por um
cabo USB-serial ao <b>módulo de controle</b>: um Arduino Uno (ATmega328P a 16 MHz). No módulo, um interpretador
executa o bytecode: acende a luz e toca o som do dispositivo da peça, espera o botão e, se a pessoa demora,
escala o alerta (0 s pisca, 60 s luz forte e som, 120 s avisa o cuidador).</p>
<pre><code>1  rotina vestir_manha {
2    passo meia;
3    passo calca;
4    passo camisa;
5    passo blusa;
6    reforco 60s;
7    cuidador 120s;
8  }</code></pre>
<p>Tipos de token da DSL: palavras reservadas (ROTINA, PASSO, REFORCO, CUIDADOR), <b>ID</b> (uma letra minúscula
seguida de zero ou mais letras minúsculas ou <code>_</code>), <b>TEMPO</b> (um ou mais dígitos seguidos da letra
<code>s</code>), ABRECHAVE, FECHACHAVE e PONTOVIRGULA. A DSL <b>não</b> tem token de número solto.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Sobre a análise léxica dessa rotina:</p>
<ol>
<li>Escreva a lista de tokens no formato ⟨tipo, valor, linha⟩ das linhas 1, 2 e 6.</li>
<li>Desenhe (ou dê por tabela de transição) <b>um único AFD</b> que reconheça os lexemas de ID e de TEMPO.
Indique o estado inicial, os estados finais (e qual token cada um produz) e o estado de erro.</li>
<li>As palavras <code>passo</code> e <code>meia</code> casam com a mesma expressão regular de ID. Explique como o
analisador léxico decide que a primeira é PASSO e a segunda é ID.</li>
<li>Diga o que o seu analisador faz com o lexema <code>60 s</code> (com espaço) e com <code>2meias</code>.</li>
</ol>`,
      esperado: `<p><b>1. Tokens.</b></p>
<ul>
<li>Linha 1: ⟨ROTINA, "rotina", 1⟩, ⟨ID, "vestir_manha", 1⟩, ⟨ABRECHAVE, "{", 1⟩</li>
<li>Linha 2: ⟨PASSO, "passo", 2⟩, ⟨ID, "meia", 2⟩, ⟨PONTOVIRGULA, ";", 2⟩</li>
<li>Linha 6: ⟨REFORCO, "reforco", 6⟩, ⟨TEMPO, "60s", 6⟩, ⟨PONTOVIRGULA, ";", 6⟩</li>
</ul>
<p><b>2. AFD.</b> Expressões regulares: ID = <code>[a-z][a-z_]*</code> e TEMPO = <code>[0-9][0-9]*s</code>.
AFD M = (Q, Σ, δ, q0, F) com Q = {q0, qID, qNUM, qT, qE}, F = {qID, qT}:</p>
<div class="tabela-rolavel"><table>
<tr><th>estado</th><th>letra (a–z)</th><th><code>_</code></th><th>dígito</th><th>outro símbolo</th><th>papel</th></tr>
<tr><td>→ q0</td><td>qID</td><td>qE</td><td>qNUM</td><td>qE</td><td>inicial</td></tr>
<tr><td>qID</td><td>qID</td><td>qID</td><td>qE</td><td>qE</td><td>final: emite ID</td></tr>
<tr><td>qNUM</td><td>só <code>s</code> → qT; outra letra → qE</td><td>qE</td><td>qNUM</td><td>qE</td><td>não final (dígitos sem o <code>s</code>)</td></tr>
<tr><td>qT</td><td>qE</td><td>qE</td><td>qE</td><td>qE</td><td>final: emite TEMPO</td></tr>
<tr><td>qE</td><td>qE</td><td>qE</td><td>qE</td><td>qE</td><td>estado de erro (armadilha)</td></tr>
</table></div>
<p>Note que de q0 a letra <code>s</code> vai para qID (um ID como <code>sapato</code>), e só de qNUM ela vai para
qT: o AFD continua determinístico. Na prática, o analisador lê símbolos enquanto existe transição para um estado
que não é o de erro; quando para (espaço, <code>;</code>, fim de linha), emite o token se o estado é final.</p>
<p><b>3. Palavras reservadas.</b> O analisador reconhece o maior lexema que casa com ID e, antes de emitir, consulta
uma tabela de palavras reservadas {rotina, passo, reforco, cuidador}: se o lexema está nela, o tipo vira o da
palavra (PASSO); se não, fica ID. (Também vale montar no AFD um caminho próprio p→a→s→s→o, mas ele fica com muito
mais estados.)</p>
<p><b>4. Casos de erro.</b> <code>60 s</code>: lê 6 e 0 e para em qNUM ao encontrar o espaço; qNUM não é final,
então é <b>erro léxico</b> na linha (não existe número solto na DSL). <code>2meias</code>: q0 –2→ qNUM –m→ qE,
<b>erro léxico</b>. Se a DSL tivesse um token INTEIRO, <code>2meias</code> poderia virar INTEIRO seguido de ID e o
erro passaria a ser sintático: como lembram os slides, a detecção de erro léxico depende da implementação.</p>`,
      rubrica: [
        { criterio: 'Lista os 9 tokens com tipo, valor e linha corretos (ROTINA/ID/ABRECHAVE; PASSO/ID/PONTOVIRGULA; REFORCO/TEMPO/PONTOVIRGULA).', pontos: 1 },
        { criterio: 'AFD determinístico com estado inicial, um estado final para ID, outro para TEMPO, um estado intermediário NÃO final depois dos dígitos e o estado de erro.', pontos: 1.25 },
        { criterio: 'Explica a palavra reservada: reconhece como ID e consulta a tabela de palavras reservadas (ou caminho próprio no AFD).', pontos: 0.75 },
        { criterio: 'Trata "60 s" e "2meias" como erro léxico, justificando pelo estado não final ou pelo estado de erro.', pontos: 0.5 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>No interpretador do módulo, cada instrução do bytecode custa em média <b>180 instruções de máquina</b>
do AVR, com <b>CPI = 1,25</b>, a <b>16 MHz</b>. A rotina de vestir, no estilo RISC, tem <b>37 instruções</b> de
bytecode (9 por peça mais um FIM).</p>
<ol>
<li>Calcule o tempo de CPU de uma instrução do bytecode e da rotina inteira.</li>
<li>Um colega propõe compilar a rotina para código nativo: cada instrução do bytecode viraria 20 instruções de
máquina, com o mesmo CPI. Qual o speedup do processamento? Qual termo de Tempo = IC × CPI × T<sub>clock</sub>
mudou?</li>
<li>A pessoa leva em média 45 s para vestir cada uma das 4 peças. Use a Lei de Amdahl para estimar o ganho da
rotina inteira e conclua: vale trocar bytecode por nativo por causa de desempenho?</li>
</ol>`,
      esperado: `<p><b>1.</b> T<sub>clock</sub> = 1 / 16 MHz = 62,5 ns. Ciclos por instrução do bytecode = 180 × 1,25 = 225 ciclos.
Tempo = 225 × 62,5 ns = <b>14,06 µs</b>. Rotina: 37 × 14,06 µs = <b>520 µs ≈ 0,52 ms</b>.</p>
<p><b>2.</b> Nativo: 20 × 1,25 = 25 ciclos = 1,5625 µs por instrução do bytecode. Speedup = 225 / 25 = <b>9</b>.
Só mudou o <b>IC</b> (número de instruções executadas): CPI e T<sub>clock</sub> são os mesmos.</p>
<p><b>3.</b> A rotina inteira dura ≈ 4 × 45 s = 180 s de espera pela pessoa mais 0,52 ms de CPU. A fração que
melhora é F = 0,00052 / 180,00052 ≈ 2,9 × 10<sup>−6</sup>.</p>
<div class="box-formula">Speedup = 1 / ((1 − F) + F / 9) ≈ 1 / (1 − 2,57 × 10<sup>−6</sup>) ≈ 1,0000026</div>
<p>Na prática, ganho zero: o gargalo é a pessoa, não o processador. A escolha entre bytecode e nativo se decide
por outros critérios: o bytecode é <b>dado</b> (vai para a EEPROM sem regravar o firmware, ocupa menos e o
módulo pode verificá-lo antes de rodar, por exemplo recusando rotina sem aviso ao cuidador); o nativo é
<b>programa</b> (cada rotina nova é uma regravação da flash e, se vier errada ou maliciosa, roda com controle total
do chip).</p>`,
      rubrica: [
        { criterio: 'Calcula 225 ciclos por instrução do bytecode e ≈ 14,06 µs, usando T = 62,5 ns a 16 MHz.', pontos: 1 },
        { criterio: 'Calcula a rotina inteira: 37 × 14,06 µs ≈ 0,52 ms.', pontos: 0.5 },
        { criterio: 'Obtém speedup 9 e identifica que só o IC mudou.', pontos: 0.75 },
        { criterio: 'Aplica Amdahl com F ≈ 2,9 × 10⁻⁶ e chega a speedup ≈ 1,000003 (≈ 1).', pontos: 0.75 },
        { criterio: 'Conclui que o gargalo é a pessoa e cita ao menos um critério que decide de fato (verificação/segurança, EEPROM, atualização sem regravar firmware).', pontos: 0.5 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>A IDE envia ao módulo um quadro com 4 bytes de cabeçalho, os 148 bytes do bytecode (37 × 4) e 2 bytes de
checksum, por <b>UART 8N1</b>.</p>
<ol>
<li>O que significa 8N1? Quantos bits vão na linha para cada byte?</li>
<li>Quanto tempo leva o quadro a 9600 bps? E a 115200 bps?</li>
<li>Como ligar os fios entre o conversor USB-serial e o Arduino? Por que a UART não precisa de um fio de clock?</li>
<li>Para que servem o checksum e uma resposta "OK"/"ERRO" do módulo? O checksum impede que alguém envie uma
rotina maliciosa?</li>
</ol>`,
      esperado: `<p><b>1.</b> 8 bits de dados, sem paridade (N) e 1 stop bit. Somando o start bit: 1 + 8 + 0 + 1 =
<b>10 bits por byte</b>.</p>
<p><b>2.</b> 4 + 148 + 2 = 154 bytes → 154 × 10 = 1540 bits. A 9600 bps: 1540 / 9600 = <b>0,160 s ≈ 160 ms</b>.
A 115200 bps: 1540 / 115200 = <b>13,4 ms</b>. Para uma rotina que a terapeuta envia de vez em quando, os dois
servem; 115200 só deixa a IDE mais ágil.</p>
<p><b>3.</b> TX de um lado no RX do outro (cruzados) e GND em comum. A UART é <b>assíncrona</b>: cada lado tem seu
relógio e os dois combinam o baud rate. A borda de descida do start bit sincroniza a amostragem de cada byte, por
isso os dois lados precisam estar no mesmo baud rate (aceita-se um erro pequeno, de poucos por cento).</p>
<p><b>4.</b> O checksum detecta bytes corrompidos no caminho: o módulo recalcula, e se não bater responde ERRO,
não grava e a IDE reenvia; OK confirma que a rotina íntegra foi gravada. Somado à verificação da rotina antes de
rodar, evita executar bytecode quebrado. Mas o checksum <b>não autentica</b> a origem: qualquer um calcula o
checksum de uma rotina falsa. Para isso seria preciso autenticação (por exemplo, uma assinatura ou MAC com chave
que só a IDE da terapeuta tem).</p>`,
      rubrica: [
        { criterio: 'Explica 8N1 e conta 10 bits por byte (start + 8 dados + stop).', pontos: 0.75 },
        { criterio: 'Calcula 1540 bits → ≈ 160 ms a 9600 bps e ≈ 13,4 ms a 115200 bps.', pontos: 1 },
        { criterio: 'TX↔RX cruzados, GND comum e sincronização pelo start bit com o mesmo baud rate nos dois lados.', pontos: 0.75 },
        { criterio: 'Checksum + OK/ERRO detectam corrupção e evitam gravar rotina quebrada; reconhece que checksum não autentica a origem.', pontos: 0.5 }
      ]
    }
  ]
},
{
  id: 'disc-02',
  titulo: 'TAPI: blocos de repetição, semáforos do módulo e escalada com millis()',
  temas: ['GLC', 'derivação', 'linguagem não regular', 'semáforos', 'DOWN com prazo', 'millis()'],
  contexto: `<p>A equipe do TAPI estendeu a DSL: agora a terapeuta pode repetir um trecho e dar um limite próprio a um
passo. Exemplo de rotina de escovar os dentes:</p>
<pre><code>1  rotina dentes {
2    repita 2 {
3      passo escova;
4    }
5    passo enxagua ate 30s;
6  }</code></pre>
<p>Tipos de token: ROTINA, REPITA, PASSO, ATE, ID, NUM, TEMPO, ABRECHAVE, FECHACHAVE, PONTOVIRGULA.</p>
<p>O módulo de controle agora roda um pequeno sistema operacional de tempo real com várias tarefas: o
<b>interpretador</b>, a <b>rotina de interrupção (ISR) do botão</b>, a tarefa do <b>rádio</b>, que a cada 1 s lê o
passo atual para mostrar no app do cuidador, e a tarefa de <b>aviso ao cuidador</b>. O módulo tem <b>2 canais de
som</b> divididos entre os dispositivos.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<ol>
<li>Escreva uma gramática livre de contexto G = (V, Σ, R, S) para a DSL: uma rotina tem uma lista (possivelmente
vazia) de comandos; um comando é um <code>passo</code> com limite opcional (<code>ate TEMPO</code>) ou um
<code>repita NUM { … }</code> com uma lista de comandos dentro, podendo aninhar.</li>
<li>Mostre a derivação mais à esquerda (ou a árvore sintática) do programa do cenário, usando os tipos de token.</li>
<li>Um colega quer validar a rotina só com uma expressão regular dentro do analisador léxico. Mostre por que é
impossível garantir, com qualquer profundidade de aninhamento, que toda <code>{</code> aberta tenha o seu
<code>}</code>. Que etapa do compilador deve fazer essa verificação?</li>
</ol>`,
      esperado: `<p><b>1.</b> V = {ROT, LISTA, CMD, LIM}, S = ROT, Σ = os tipos de token, e R:</p>
<pre><code>ROT   → ROTINA ID ABRECHAVE LISTA FECHACHAVE
LISTA → CMD LISTA | ε
CMD   → PASSO ID LIM PONTOVIRGULA
      | REPITA NUM ABRECHAVE LISTA FECHACHAVE
LIM   → ATE TEMPO | ε</code></pre>
<p><b>2.</b> Derivação mais à esquerda (abreviando ABRECHAVE = {, FECHACHAVE = }, PONTOVIRGULA = ;):</p>
<pre><code>ROT ⇒ ROTINA ID { LISTA }
    ⇒ ROTINA ID { CMD LISTA }
    ⇒ ROTINA ID { REPITA NUM { LISTA } LISTA }
    ⇒ ROTINA ID { REPITA NUM { CMD LISTA } LISTA }
    ⇒ ROTINA ID { REPITA NUM { PASSO ID LIM ; LISTA } LISTA }
    ⇒ ROTINA ID { REPITA NUM { PASSO ID ; LISTA } LISTA }          (LIM → ε)
    ⇒ ROTINA ID { REPITA NUM { PASSO ID ; } LISTA }                (LISTA → ε)
    ⇒ ROTINA ID { REPITA NUM { PASSO ID ; } CMD LISTA }
    ⇒ ROTINA ID { REPITA NUM { PASSO ID ; } PASSO ID LIM ; LISTA }
    ⇒ ROTINA ID { REPITA NUM { PASSO ID ; } PASSO ID ATE TEMPO ; LISTA }
    ⇒ ROTINA ID { REPITA NUM { PASSO ID ; } PASSO ID ATE TEMPO ; }</code></pre>
<p><b>3.</b> Apagando tudo que não é chave, as rotinas válidas com aninhamento máximo têm a forma
{<sup>n</sup> }<sup>n</sup>, que é a linguagem a<sup>n</sup>b<sup>n</sup> dos slides: <b>não regular</b>. Um AFD
tem um número finito k de estados; lendo k + 1 prefixos {<sup>0</sup>, {<sup>1</sup>, …, {<sup>k</sup>, dois deles,
{<sup>i</sup> e {<sup>j</sup> com i ≠ j, caem no mesmo estado. Daí em diante o AFD não distingue os dois e daria a
mesma resposta para {<sup>i</sup>}<sup>i</sup> (válida) e {<sup>j</sup>}<sup>i</sup> (inválida). Contar a
profundidade exige memória ilimitada: uma pilha. A verificação é do <b>analisador sintático</b>, que trata a
linguagem como livre de contexto (autômato de pilha, ou a pilha de chamadas do analisador descendente recursivo).
O léxico continua só classificando os lexemas.</p>`,
      rubrica: [
        { criterio: 'Gramática com variável inicial e regras que geram rotina, lista com ε, passo com limite opcional e repita com bloco recursivo (LISTA dentro de CMD).', pontos: 1.5 },
        { criterio: 'Derivação (ou árvore) correta do programa: repita contendo a lista do passo escova com LIM → ε, e o passo enxagua com LIM → ATE TEMPO.', pontos: 1 },
        { criterio: 'Mostra que o aninhamento equivale a aⁿbⁿ, não regular (AFD tem memória finita; argumento da casa dos pombos ou do exemplo dos slides).', pontos: 0.75 },
        { criterio: 'Atribui a verificação ao analisador sintático (GLC / autômato de pilha / recursão).', pontos: 0.25 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>No módulo há três situações de compartilhamento: (1) o interpretador escreve e o rádio lê a variável
<code>passo_atual</code>; (2) o interpretador espera o botão, e quem percebe o aperto é a ISR do botão; (3) os 2
canais de som são divididos entre os dispositivos.</p>
<ol>
<li>Para cada situação, diga o mecanismo (semáforo e para quê) e o valor inicial.</li>
<li>Escreva o pseudocódigo do interpretador para <b>um passo</b>, com DOWN e UP e uma operação
<code>DOWN_ATE(s, t)</code> que desiste depois de t segundos e devolve falso. Implemente: 0 s pisca; 60 s luz forte e
som; 120 s avisa o cuidador (pela fila da tarefa de aviso).</li>
<li>Por que a ISR do botão faz UP num semáforo, e não pode usar um mutex nem fazer DOWN?</li>
<li>Que problema aparece se a pessoa apertar o botão duas vezes no mesmo passo (ou se o botão repicar)? Como
evitar?</li>
</ol>`,
      esperado: `<p><b>1.</b> Os três usos do semáforo, pelo valor inicial:</p>
<div class="tabela-rolavel"><table>
<tr><th>situação</th><th>mecanismo</th><th>valor inicial</th></tr>
<tr><td>passo_atual (interpretador e rádio)</td><td>exclusão mútua: <code>trava</code></td><td>1</td></tr>
<tr><td>esperar o botão</td><td>semáforo de evento: <code>botao</code>, UP na ISR</td><td>0</td></tr>
<tr><td>2 canais de som</td><td>semáforo contador: <code>canais</code></td><td>2</td></tr>
</table></div>
<p>O aviso ao cuidador vai por troca de mensagens (uma fila que começa vazia).</p>
<p><b>2.</b></p>
<pre><code>para cada passo p da rotina:
    DOWN(trava); passo_atual = p; UP(trava)
    zera(botao)                      // descarta aperto antigo (item 4)
    acende(p, PISCA)                 // 0 s
    se DOWN_ATE(botao, 60):          // apertou em até 60 s
        apaga(p); continue
    acende(p, FORTE)                 // 60 s
    DOWN(canais); toca_bipe(p); UP(canais)
    se DOWN_ATE(botao, 60):          // apertou entre 60 s e 120 s
        apaga(p); continue
    envia(fila_cuidador, p)          // 120 s: avisa o cuidador
    DOWN(botao)                      // agora espera sem prazo
    apaga(p)</code></pre>
<p>O canal de som é pego só durante o bipe; segurá-lo durante os 60 s de espera tiraria o som dos outros
dispositivos sem necessidade.</p>
<p><b>3.</b> A ISR não pode dormir: ela interrompe quem estava rodando e não é uma tarefa que o escalonador possa
pôr em espera; um DOWN que bloqueasse travaria o sistema. Por isso ela só faz UP, que nunca bloqueia. E o UP precisa
ser num <b>semáforo</b>, que não tem dono: o UP pode vir de outra tarefa ou de uma interrupção. Um <b>mutex</b> tem
dono (só quem travou destrava), então não serve para sinalizar um evento entre a ISR e o interpretador.</p>
<p><b>4.</b> Dois UPs deixam <code>botao = 1</code> "sobrando". No passo seguinte, o DOWN_ATE retorna na hora e o
passo é dado como feito sem a pessoa ter vestido a peça. O repique mecânico do botão causa o mesmo. Soluções:
zerar o semáforo no início de cada passo (ou consumir os UPs pendentes com DOWN_ATE(botao, 0) até falhar), fazer
debounce na ISR (ignorar bordas a menos de ~50 ms da anterior) e só dar UP quando o interpretador estiver esperando.</p>`,
      rubrica: [
        { criterio: 'Associa trava = 1 (exclusão mútua), botao = 0 (evento, UP na ISR) e canais = 2 (contador).', pontos: 1 },
        { criterio: 'Pseudocódigo protege passo_atual com DOWN/UP(trava) e implementa a escalada com DOWN_ATE de 60 s + 60 s e aviso aos 120 s, seguido de espera sem prazo.', pontos: 1.25 },
        { criterio: 'Usa DOWN/UP(canais) só em volta do som, sem segurar o canal durante a espera.', pontos: 0.25 },
        { criterio: 'Explica que a ISR não pode bloquear e que o semáforo, sem dono, aceita UP vindo da interrupção (mutex tem dono).', pontos: 0.5 },
        { criterio: 'Identifica o UP sobrando (aperto duplo ou repique) e propõe zerar o semáforo no início do passo ou fazer debounce.', pontos: 0.5 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Antes do sistema operacional, o protótipo de um dispositivo de peça era um Arduino sozinho: LED no pino 9,
buzzer no pino 8 e botão no pino 2 (com <code>INPUT_PULLUP</code>). Escreva o código Arduino de <b>um passo</b>, sem
usar <code>delay()</code>: o LED pisca (500 ms ligado, 500 ms desligado) desde o início; aos 60 s fica aceso direto e
o buzzer toca; aos 120 s o módulo manda <code>CUIDADOR</code> pela serial; quando o botão é apertado, em qualquer
momento, tudo apaga e o módulo manda <code>OK</code>. Depois explique por que <code>delay()</code> não serve aqui e
por que a sua conta de tempo continua certa quando <code>millis()</code> volta a zero.</p>`,
      esperado: `<pre><code>const int BOTAO = 2, LED = 9, BUZZER = 8;
enum Estado { PISCANDO, FORTE, CUIDADOR, FEITO };
Estado estado = PISCANDO;
unsigned long inicioPasso, ultimoPisca = 0;
bool ledLigado = false;

void setup() {
  pinMode(BOTAO, INPUT_PULLUP);      // solto = HIGH, apertado = LOW
  pinMode(LED, OUTPUT);
  pinMode(BUZZER, OUTPUT);
  Serial.begin(9600);
  inicioPasso = millis();
}

void loop() {
  unsigned long agora = millis();
  unsigned long decorrido = agora - inicioPasso;   // unsigned: certo mesmo após o estouro

  if (estado != FEITO &amp;&amp; digitalRead(BOTAO) == LOW) {
    estado = FEITO;
    digitalWrite(LED, LOW);
    noTone(BUZZER);
    Serial.println("OK");
  }
  if (estado == PISCANDO &amp;&amp; decorrido >= 60000UL) {
    estado = FORTE;
    digitalWrite(LED, HIGH);
    tone(BUZZER, 880);
  }
  if (estado == FORTE &amp;&amp; decorrido >= 120000UL) {
    estado = CUIDADOR;                 // luz e som continuam
    Serial.println("CUIDADOR");
  }
  if (estado == PISCANDO &amp;&amp; agora - ultimoPisca >= 500) {
    ultimoPisca = agora;
    ledLigado = !ledLigado;
    digitalWrite(LED, ledLigado ? HIGH : LOW);
  }
}</code></pre>
<p><b>Por que não <code>delay()</code>:</b> <code>delay(500)</code> para o processador dentro do <code>loop()</code>;
durante esse tempo ninguém lê o botão, e um aperto curto se perde. Com <code>millis()</code>, o <code>loop()</code>
roda milhares de vezes por segundo, cada volta só confere "já deu a hora?" e segue: é uma máquina de estados não
bloqueante.</p>
<p><b>Estouro:</b> <code>millis()</code> é um <code>unsigned long</code> de 32 bits e volta a zero depois de
2<sup>32</sup> ms ≈ 49,7 dias. Como a conta é <code>agora − inicio</code> em aritmética sem sinal (módulo
2<sup>32</sup>), a diferença continua certa mesmo se o estouro acontecer no meio do passo. Comparar
<code>agora >= inicio + 60000</code> é que falharia.</p>`,
      rubrica: [
        { criterio: 'Não usa delay(): controla o tempo com millis() e subtração (agora − início) em unsigned long.', pontos: 1 },
        { criterio: 'Máquina de estados com as transições de 60 s e 120 s e parada ao apertar o botão em qualquer estado (lendo LOW por causa do pull-up).', pontos: 1 },
        { criterio: 'Pisca o LED com período próprio (500 ms) sem travar a leitura do botão.', pontos: 0.5 },
        { criterio: 'Explica que delay() perde o aperto do botão e que a subtração sem sinal sobrevive ao estouro de millis() (~49,7 dias).', pontos: 0.5 }
      ]
    }
  ]
},
{
  id: 'disc-03',
  titulo: 'TAPI: o analisador sintático, a bolha do load e a IDE com Web Serial',
  temas: ['analisador descendente recursivo', 'NoInterno/NoFolha', 'hazard load-use', 'reordenação', 'Web Serial', 'async/await'],
  contexto: `<p>O compilador do TAPI é escrito em Python, no estilo das aulas: um analisador léxico gera a lista de objetos
<code>Token(tipo, valor, linha)</code> e um analisador sintático descendente recursivo, organizado em classe, monta a
AST com <code>NoInterno(op, **kwargs)</code> e <code>NoFolha(op, valor, linha)</code>. A classe tem
<code>tokenCorrente</code>, <code>proximoToken()</code> e <code>comparar(tipo)</code>, que confere o tipo do token
corrente, avança e <b>devolve o token consumido</b> (ou lança erro sintático).</p>
<p>Trecho da gramática (o último token da lista é sempre EOF):</p>
<pre><code>&lt;lista&gt;  ::= &lt;passo&gt; &lt;lista&gt; | ε
&lt;passo&gt;  ::= PASSO ID &lt;limite&gt; PONTOVIRGULA
&lt;limite&gt; ::= ATE TEMPO | ε</code></pre>
<p>No módulo, o interpretador do bytecode roda num núcleo RISC-V com <b>pipeline de 5 estágios com adiantamento</b>.
A IDE é uma página web que envia o bytecode ao módulo pela <b>Web Serial API</b>; o firmware responde uma linha
<code>OK</code> ou <code>ERRO</code> terminada em <code>\\n</code>.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<ol>
<li>Escreva os métodos <code>lista()</code>, <code>passo()</code> e <code>limite()</code> do analisador, devolvendo
nós da AST (use <code>None</code> para o que for vazio).</li>
<li>Mostre a AST construída para as linhas 2 e 3 abaixo (a lista termina na linha 4, num <code>}</code>):
<pre><code>2    passo meia ate 60s;
3    passo calca;</code></pre></li>
<li>Para a linha <code>passo meia 60s;</code>, qual a mensagem de erro e em que método ela nasce?</li>
<li>Como <code>lista()</code> decide entre a regra recursiva e ε, sem voltar atrás?</li>
</ol>`,
      esperado: `<p><b>1.</b></p>
<pre><code>def comparar(self, tipoEsperado):
    token = self.tokenCorrente
    if token.tipo == tipoEsperado:
        self.proximoToken()
        return token
    raise Exception(f"Erro sintático na linha {token.linha}: "
                    f"esperava {tipoEsperado}, obtive {token.tipo}")

def lista(self):
    if self.tokenCorrente.tipo == "PASSO":      # &lt;lista&gt; -> &lt;passo&gt; &lt;lista&gt;
        noPasso = self.passo()
        prox = self.lista()
        return NoInterno("lista", passo=noPasso, prox=prox)
    return None                                  # &lt;lista&gt; -> ε

def passo(self):
    self.comparar("PASSO")
    tokId = self.comparar("ID")
    noLimite = self.limite()
    self.comparar("PONTOVIRGULA")
    return NoInterno("passo", peca=NoFolha("id", tokId.valor, tokId.linha),
                     limite=noLimite)

def limite(self):
    if self.tokenCorrente.tipo == "ATE":         # &lt;limite&gt; -> ATE TEMPO
        self.comparar("ATE")
        tokT = self.comparar("TEMPO")
        return NoFolha("tempo", tokT.valor, tokT.linha)
    return None                                  # &lt;limite&gt; -> ε</code></pre>
<p><b>2.</b></p>
<pre><code>NoInterno(op="lista",
  passo=NoInterno(op="passo",
          peca=NoFolha(op="id", valor="meia", linha=2),
          limite=NoFolha(op="tempo", valor="60s", linha=2)),
  prox=NoInterno(op="lista",
          passo=NoInterno(op="passo",
                  peca=NoFolha(op="id", valor="calca", linha=3),
                  limite=None),
          prox=None))</code></pre>
<p>PASSO, ATE e PONTOVIRGULA não viram nós: a AST guarda só o que as próximas etapas usam.</p>
<p><b>3.</b> Em <code>passo()</code>: depois do ID, <code>limite()</code> vê TEMPO (não ATE) e devolve None (ε); em
seguida <code>comparar("PONTOVIRGULA")</code> encontra TEMPO e lança <b>"Erro sintático na linha 2: esperava
PONTOVIRGULA, obtive TEMPO"</b>. O <code>60s</code> é um lexema válido: o erro é de estrutura, não léxico.</p>
<p><b>4.</b> Olhando um token à frente (o <code>tokenCorrente</code>): toda derivação de &lt;passo&gt; começa com
PASSO, então se o token corrente é PASSO aplica a regra recursiva; se não, aplica ε (o que pode vir depois de uma
lista é FECHACHAVE ou EOF, que nunca começam um passo). É a ideia de FIRST e FOLLOW de um analisador LL(1).</p>`,
      rubrica: [
        { criterio: 'Cada terminal é consumido por comparar(), que avança com proximoToken() ou lança erro sintático.', pontos: 0.75 },
        { criterio: 'lista() recursiva que escolhe pela olhada no tokenCorrente (PASSO → regra recursiva; senão ε).', pontos: 1 },
        { criterio: 'passo() e limite() espelham as regras de produção, com o limite opcional decidido pelo token ATE.', pontos: 0.75 },
        { criterio: 'AST correta com NoInterno/NoFolha, valor e linha nas folhas e None nos opcionais vazios.', pontos: 1 },
        { criterio: 'Indica o erro "esperava PONTOVIRGULA, obtive TEMPO" na linha 2, lançado em passo() depois de limite() devolver ε.', pontos: 0.5 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Começo do laço do interpretador, no pipeline de 5 estágios (IF, ID, EX, MEM, WB) com adiantamento:</p>
<pre><code>1  lw   t0, 0(a0)      # lê a próxima instrução da rotina
2  srli t1, t0, 24     # separa o código da operação (byte mais alto)
3  lw   t2, 4(a1)      # lê o tempo limite do dispositivo (outra tabela)
4  add  t3, t2, s0     # prazo = agora + limite
5  addi a0, a0, 4      # avança para a próxima instrução da rotina</code></pre>
<ol>
<li>Quais são as dependências verdadeiras (RAW)? Diga o par de instruções e o registrador.</li>
<li>Onde aparecem bolhas? Quantos ciclos as 5 instruções levam, do primeiro IF ao último WB?</li>
<li>Reordene, sem mudar o resultado, para tirar as bolhas. Quantos ciclos agora? Que instrução não pode subir para
antes da 1, e por quê?</li>
</ol>`,
      esperado: `<p><b>1.</b> RAW de 1 → 2 em <code>t0</code> e de 3 → 4 em <code>t2</code>. As duas são do tipo
<b>load-use</b>: o valor só existe no fim do MEM do <code>lw</code>.</p>
<p><b>2.</b> Sem bolhas, 5 instruções levariam k + (N − 1) = 5 + 4 = 9 ciclos. Mesmo com adiantamento, cada uso logo
depois de um load custa <b>1 bolha</b>: uma entre a 1 e a 2 e outra entre a 3 e a 4. Total: 9 + 2 =
<b>11 ciclos</b>.</p>
<p><b>3.</b> Uma ordem sem bolhas: <b>1, 3, 2, 4, 5</b>.</p>
<pre><code>1  lw   t0, 0(a0)
3  lw   t2, 4(a1)      # independente: separa a 1 da 2
2  srli t1, t0, 24     # t0 chega por adiantamento a tempo
4  add  t3, t2, s0     # a 2 separa a 3 da 4
5  addi a0, a0, 4</code></pre>
<p>Agora há sempre uma instrução entre o load e o uso: <b>9 ciclos</b>. A instrução 5 não pode subir para antes da
1: a 1 <b>lê</b> <code>a0</code> e a 5 <b>escreve</b> <code>a0</code> (antidependência WAR); trocadas, a 1 leria o
endereço da instrução seguinte. (Pôr a 5 entre a 1 e a 2 também resolve a primeira bolha, mas a 3 e a 4 continuam
precisando de alguém no meio.)</p>`,
      rubrica: [
        { criterio: 'Aponta as RAW 1→2 (t0) e 3→4 (t2), ambas load-use.', pontos: 0.75 },
        { criterio: 'Calcula 9 ciclos ideais (5 + 4) mais 2 bolhas = 11 ciclos.', pontos: 1 },
        { criterio: 'Reordena sem mudar o resultado (ex.: 1, 3, 2, 4, 5) e chega a 9 ciclos.', pontos: 0.75 },
        { criterio: 'Justifica que a 5 não pode subir acima da 1 por causa da WAR em a0.', pontos: 0.5 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Escreva a função assíncrona da IDE que, ao clique do botão "Enviar ao módulo", pede a porta serial ao
usuário, abre a 115200 bps, envia o bytecode (um <code>Uint8Array</code>) e espera a linha de resposta, devolvendo
<code>true</code> se ela for <code>OK</code>. Explique: (1) por que a função precisa ser chamada a partir de um clique
e em que tipo de página ela funciona; (2) por que a resposta precisa ser acumulada até o <code>\\n</code>; (3) por que
o <code>await</code> não congela a interface.</p>`,
      esperado: `<pre><code>async function enviarRotina(bytecode) {
  const porta = await navigator.serial.requestPort();   // abre o seletor de portas
  await porta.open({ baudRate: 115200 });                // igual ao Serial.begin(115200)

  const escritor = porta.writable.getWriter();
  await escritor.write(bytecode);
  escritor.releaseLock();

  const decodificador = new TextDecoderStream();
  const fimDoPipe = porta.readable.pipeTo(decodificador.writable);
  const leitor = decodificador.readable.getReader();
  let buffer = '';
  try {
    while (true) {
      const { value, done } = await leitor.read();       // Promise: resolve quando chega algo
      if (done) return false;
      buffer += value;
      const i = buffer.indexOf('\\n');
      if (i >= 0) return buffer.slice(0, i).trim() === 'OK';
    }
  } finally {
    await leitor.cancel();
    await fimDoPipe.catch(() => {});
    await porta.close();
  }
}

document.querySelector('#enviar').addEventListener('click', () => {
  enviarRotina(bytecode)
    .then(ok => mostrar(ok ? 'Rotina gravada' : 'O módulo recusou a rotina'))
    .catch(erro => mostrar('Falha na serial: ' + erro.message));
});</code></pre>
<p><b>1.</b> <code>requestPort()</code> só funciona em resposta a um <b>gesto do usuário</b> (clique) e em
<b>contexto seguro</b> (HTTPS ou localhost): o navegador não deixa uma página abrir portas do computador sozinha.</p>
<p><b>2.</b> A serial entrega um fluxo de bytes, não mensagens: <code>read()</code> pode devolver <code>"O"</code> e,
na volta seguinte, <code>"K\\n"</code>. Por isso o protocolo de linha: acumula no buffer e só interpreta quando chega o
<code>\\n</code>.</p>
<p><b>3.</b> Cada <code>await</code> devolve o controle ao event loop enquanto a Promise não resolve; a função fica
suspensa, mas cliques, desenho da tela e outros eventos continuam sendo tratados. Quando os dados chegam, a Promise
resolve e a função continua da linha seguinte. Erros (porta ocupada, usuário cancelou o seletor) viram rejeição da
Promise, tratada no <code>.catch</code>.</p>`,
      rubrica: [
        { criterio: 'Chama requestPort() a partir de um clique, em contexto seguro (HTTPS/localhost), e abre com o mesmo baudRate do firmware.', pontos: 0.75 },
        { criterio: 'Envia os bytes com getWriter()/write() e libera o writer.', pontos: 0.5 },
        { criterio: 'Lê com laço await reader.read() acumulando em buffer até "\\n", reconhecendo que a resposta pode chegar em pedaços.', pontos: 1 },
        { criterio: 'Explica que o await suspende só a função assíncrona (Promise) sem travar o event loop, e trata erro com try/catch ou .catch.', pontos: 0.75 }
      ]
    }
  ]
}
);

// ---------------------------------------------------------------------------
// disc-04 a disc-06: módulo de rotinas do TAPI
// ---------------------------------------------------------------------------
window.DATA.discursivas.push(
{
  id: 'disc-04',
  titulo: 'TAPI: rotina que compila mas não deveria rodar',
  temas: ['análise semântica', 'tabela de símbolos', 'deadlock', 'condições de Coffman', 'I2C × SPI × UART'],
  contexto: `<p>Na versão nova da DSL do TAPI, a terapeuta declara os dispositivos (cada um num canal do módulo) antes da
rotina. O programa abaixo passa pelas análises léxica e sintática <b>sem erro</b>:</p>
<pre><code>1   dispositivo meia   no 1;
2   dispositivo calca  no 2;
3   dispositivo camisa no 2;
4   rotina vestir {
5     passo meia   ate 60s;
6     passo calca  ate 60s;
7     passo blusa  ate 60s;
8     passo calca  ate 60s;
9     cuidador 45s;
10  }</code></pre>
<p>Regras semânticas da DSL: <b>R1</b> toda peça usada num passo precisa ter sido declarada como dispositivo;
<b>R2</b> cada canal tem no máximo um dispositivo; <b>R3</b> uma peça não pode ser pedida duas vezes na mesma rotina;
<b>R4</b> o tempo do cuidador tem de ser maior que o maior <code>ate</code> da rotina (senão o cuidador seria chamado
antes do reforço).</p>
<p>No módulo, os 4 dispositivos de peça ficam na mesma placa, dentro do móvel, a menos de 30 cm do Arduino Uno. O
LED, o buzzer e o botão de cada um passam por um expansor de I/O de 8 pinos. O módulo tem um único alto-falante.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<ol>
<li>Liste todos os erros semânticos do programa, com a linha e a regra violada.</li>
<li>Mostre a tabela de símbolos (linhas do tipo <code>NoTabela</code>: valor, tipo do token, categoria, canal, usada)
ao fim da análise.</li>
<li>Escreva o método visitante <code>visitarPasso(no)</code>, que recebe o <code>NoInterno("passo", peca=NoFolha(...),
limite=NoFolha(...) ou None)</code>, aplica R1 e R3, marca a peça como usada e guarda o que for preciso para checar
R4 depois. Os erros devem ser acumulados (não pare no primeiro).</li>
<li>Por que o analisador sintático não consegue pegar esses erros?</li>
</ol>`,
      esperado: `<p><b>1. Erros.</b></p>
<ul>
<li><b>Linha 3</b> (R2, unicidade): o canal 2 já é de <code>calca</code> (linha 2).</li>
<li><b>Linha 7</b> (R1, declaração prévia): <code>blusa</code> não foi declarada.</li>
<li><b>Linha 8</b> (R3): <code>calca</code> já foi pedida na linha 6.</li>
<li><b>Linha 9</b> (R4): cuidador em 45 s, mas o maior limite é 60 s (45 ≤ 60).</li>
</ul>
<p>Aviso (não é erro pelas regras dadas): <code>camisa</code> foi declarada e nunca usada.</p>
<p><b>2. Tabela de símbolos.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>valor</th><th>tipo do token</th><th>categoria</th><th>canal</th><th>usada</th></tr>
<tr><td>meia</td><td>ID</td><td>dispositivo</td><td>1</td><td>True</td></tr>
<tr><td>calca</td><td>ID</td><td>dispositivo</td><td>2</td><td>True</td></tr>
<tr><td>camisa</td><td>ID</td><td>dispositivo</td><td>2 (conflito, linha 3)</td><td>False</td></tr>
<tr><td>vestir</td><td>ID</td><td>rotina</td><td>–</td><td>–</td></tr>
</table></div>
<p><code>blusa</code> não entra: ela nunca foi declarada. Ao lado da tabela, o analisador guarda o maior limite visto
(60 s) e o conjunto de peças já pedidas na rotina.</p>
<p><b>3. Método visitante.</b></p>
<pre><code>def visitarPasso(self, no):
    folha = no.get("peca")
    simbolo = self.tabela.get(folha.valor)          # dicionário: valor -> NoTabela
    if simbolo is None or simbolo.get("categoria") != "dispositivo":
        self.erros.append(f'O dispositivo "{folha.valor}" na linha {folha.linha} '
                          f'não foi declarado')                     # R1
        return
    if folha.valor in self.pecasDaRotina:
        self.erros.append(f'A peça "{folha.valor}" na linha {folha.linha} '
                          f'já foi pedida nesta rotina')            # R3
    self.pecasDaRotina.add(folha.valor)
    simbolo.d["usada"] = True
    limite = no.get("limite")
    if limite is not None:                                      # guarda para R4
        segundos = int(limite.valor[:-1])                       # "60s" -> 60
        self.maiorAte = max(self.maiorAte, segundos)</code></pre>
<p>Depois de visitar todos os passos, <code>visitarCuidador</code> compara o tempo do cuidador com
<code>self.maiorAte</code> (R4); R2 é checada ao inserir cada dispositivo na tabela.</p>
<p><b>4.</b> O analisador sintático trata a linguagem como <b>livre de contexto</b>: confere a forma (a ordem dos
tokens), aplicando cada regra sem olhar o que apareceu antes. "Declarar antes de usar", "não repetir" e "comparar o
valor de dois tempos" dependem de lembrar um conjunto arbitrário de nomes e valores de outras partes do programa (é o
mesmo tipo de exigência de ww, que não é LLC). Por isso a análise semântica percorre a AST com uma estrutura auxiliar,
a tabela de símbolos, tratando os aspectos sensíveis ao contexto.</p>`,
      rubrica: [
        { criterio: 'Encontra os 4 erros com linha e regra: linha 3 (canal repetido), linha 7 (blusa não declarada), linha 8 (calca repetida), linha 9 (45 s ≤ 60 s).', pontos: 1.5 },
        { criterio: 'Tabela de símbolos coerente (valor, tipo do token, categoria, canal, usada), com camisa usada = False e sem blusa.', pontos: 0.75 },
        { criterio: 'Método visitante consulta a tabela para R1, guarda as peças já pedidas para R3, marca "usada", acumula o maior limite para R4 e acumula os erros em lista.', pontos: 1.25 },
        { criterio: 'Explica que essas regras dependem de contexto (declaração prévia, unicidade, comparação de valores), fora do alcance da GLC/analisador sintático.', pontos: 0.5 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Duas tarefas do módulo usam dois recursos de uma unidade cada, protegidos por semáforos binários:
<code>i2c</code> (o barramento dos expansores) e <code>som</code> (o alto-falante).</p>
<pre><code>Tarefa ALERTA                    Tarefa CONFIRMA
DOWN(som)                        DOWN(i2c)
  toca_alerta()                    le_botoes()
  DOWN(i2c)                        DOWN(som)
    acende_forte(p)                  toca_confirmacao()
  UP(i2c)                          UP(som)
UP(som)                          UP(i2c)</code></pre>
<ol>
<li>Mostre uma intercalação que leva a deadlock e desenhe (em texto) o grafo de alocação nesse momento.</li>
<li>Verifique, nesse caso, cada uma das quatro condições de Coffman.</li>
<li>Proponha uma correção que <b>previne</b> o deadlock, diga qual condição ela quebra e qual é o preço.</li>
<li>Um colega sugere trocar os DOWNs por DOWNs com prazo de 2 s. Isso é prevenção? Que risco fica?</li>
</ol>`,
      esperado: `<p><b>1.</b> ALERTA faz DOWN(som) e pega o alto-falante; troca de contexto; CONFIRMA faz DOWN(i2c) e pega o
barramento; CONFIRMA faz DOWN(som) e dorme; ALERTA faz DOWN(i2c) e dorme. Nenhuma das duas fará UP.</p>
<pre><code>[som] ──alocado──▶ (ALERTA) ──pede──▶ [i2c]
  ▲                                     │
  └──pede── (CONFIRMA) ◀──alocado───────┘</code></pre>
<p>Há um ciclo, e como cada recurso tem <b>uma unidade</b>, ciclo é deadlock (com várias unidades, ciclo não bastaria).</p>
<p><b>2.</b> <b>Exclusão mútua:</b> o barramento e o alto-falante são de um por vez (semáforos binários).
<b>Espera por recurso:</b> cada tarefa segura um recurso enquanto pede o outro. <b>Não preempção:</b> o sistema não
tira o <code>i2c</code> de quem fez DOWN. <b>Espera circular:</b> ALERTA espera CONFIRMA, que espera ALERTA. As quatro
valem ao mesmo tempo.</p>
<p><b>3.</b> Duas saídas aceitas:</p>
<ul>
<li><b>Ordem global</b> de aquisição: todas as tarefas pegam sempre <code>i2c</code> antes de <code>som</code>.
Quebra a <b>espera circular</b>. Preço: ALERTA passa a segurar o barramento durante o som, e a leitura dos botões
espera mais.</li>
<li><b>Não segurar dois</b>: ALERTA toca, faz UP(som) e só então faz DOWN(i2c) (e CONFIRMA lê os botões e libera o
i2c antes de tocar). Quebra a <b>espera por recurso</b>. Preço: o som e a luz forte deixam de ser simultâneos
garantidos (pode haver um pequeno intervalo entre eles).</li>
</ul>
<p><b>4.</b> Não é prevenção: é <b>detectar e corrigir</b> (a tarefa desiste, devolve o que tem e tenta de novo). O
deadlock ainda pode se formar; o prazo só o desfaz. Risco: as duas tarefas desistirem e tentarem de novo em sincronia
(livelock) e, principalmente, o alerta atrasar justamente quando a pessoa precisa dele.</p>`,
      rubrica: [
        { criterio: 'Mostra uma intercalação que trava e o grafo de alocação com ciclo, observando que com 1 unidade por recurso ciclo = deadlock.', pontos: 1 },
        { criterio: 'Verifica as 4 condições de Coffman no caso: exclusão mútua, espera por recurso, não preempção e espera circular.', pontos: 1 },
        { criterio: 'Propõe prevenção que quebra uma condição (ordem global de aquisição ou não segurar dois recursos) e cita o preço.', pontos: 0.75 },
        { criterio: 'Classifica o DOWN com prazo como detecção/recuperação, não prevenção, e aponta o risco (alerta atrasado ou livelock).', pontos: 0.25 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>A equipe compara UART, I2C e SPI para ligar os 4 expansores de I/O ao Arduino Uno.</p>
<ol>
<li>Para cada barramento, quantos pinos do Uno os 4 dispositivos ocupam?</li>
<li>Escolha um barramento e justifique.</li>
<li>Em I2C a 100 kHz, ler os botões de um expansor envia o byte de endereço e recebe 1 byte de dados. Contando 9
bits por byte (8 + ACK) e mais 2 tempos de bit para START e STOP, quanto tempo leva uma leitura? Se o módulo ler os 4
expansores 100 vezes por segundo, que fração do barramento usa?</li>
<li>Que componentes o I2C exige nas linhas, e como 4 expansores iguais são diferenciados?</li>
</ol>`,
      esperado: `<p><b>1.</b> <b>UART:</b> ponto a ponto, TX e RX por dispositivo = 8 pinos; e o Uno tem uma só UART de hardware,
já usada pela USB (precisaria de serial por software). <b>I2C:</b> 2 pinos (SDA e SCL) para todos. <b>SPI:</b> MOSI,
MISO e SCK compartilhados + 1 CS por dispositivo = 3 + 4 = <b>7 pinos</b>.</p>
<p><b>2.</b> <b>I2C</b>: 2 fios para todos, endereçamento no próprio protocolo e velocidade de sobra para botões e
LEDs; a distância (menos de 30 cm, na mesma placa) está dentro do que o I2C aguenta. SPI valeria a pena se fosse
preciso muita velocidade (display, cartão SD); UART não forma barramento.</p>
<p><b>3.</b> 2 bytes × 9 bits = 18 + 2 = <b>20 tempos de bit</b>. A 100 kHz, 1 bit = 10 µs → <b>0,2 ms</b> por leitura.
4 expansores × 100 leituras/s = 400 leituras/s × 0,2 ms = 80 ms por segundo = <b>8%</b> do barramento.</p>
<p><b>4.</b> <b>Resistores de pull-up</b> em SDA e SCL: as linhas são de dreno aberto, os dispositivos só puxam para 0 e
o resistor devolve o 1. Cada escravo tem um <b>endereço de 7 bits</b>; expansores comuns (como o PCF8574) têm 3 pinos
de endereço (A0–A2) que mudam os bits menos significativos, então os 4 ficam, por exemplo, em 0x20, 0x21, 0x22 e 0x23.
O mestre escreve o endereço no começo de cada transação e só o dispositivo dono responde com ACK.</p>`,
      rubrica: [
        { criterio: 'Conta pinos: I2C 2, SPI 3 + 4 CS = 7, UART 2 por dispositivo (8) e observa que o Uno tem só 1 UART de hardware.', pontos: 0.75 },
        { criterio: 'Escolhe I2C (ou outra opção com argumento técnico coerente) com base em pinos, endereçamento e velocidade necessária.', pontos: 0.5 },
        { criterio: 'Calcula 20 tempos de bit → 0,2 ms por leitura e 400 leituras/s → 80 ms/s = 8% do barramento.', pontos: 1 },
        { criterio: 'Cita pull-ups em SDA/SCL (dreno aberto) e endereços distintos de 7 bits configurados por pinos (ex.: 0x20 a 0x23).', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-05',
  titulo: 'TAPI: tempo calculado, tarefas que dividem o processador e o aviso por MQTT',
  temas: ['AST', 'notação polonesa reversa', 'código de 3 endereços', 'escalonamento circular', 'tempo real', 'MQTT QoS'],
  contexto: `<p>A terapeuta pediu para ajustar o reforço ao ritmo de cada paciente. A DSL do TAPI passou a aceitar
variáveis numéricas e uma expressão no tempo do reforço:</p>
<pre><code>num base = 40;      // tempo médio do paciente por peça, em s
num fator = 2;
num atraso = 20;    // tolerância extra observada pela terapeuta
reforco (base + 10) * fator - atraso / 2;</code></pre>
<p>Antes de gerar o bytecode, o compilador produz código intermediário de 3 endereços com temporários
<code>_TEMP1</code>, <code>_TEMP2</code>…, como na aula de geração de código.</p>
<p>No módulo, três tarefas chegam juntas (instante 0, nesta ordem) e disputam um núcleo: <b>Interpretador</b> (5 ms
de processador), <b>Rádio</b> (3 ms) e <b>Log</b> (4 ms). Uma ponte ESP32 liga o módulo ao Wi-Fi e publica mensagens
num broker MQTT, que o app do cuidador assina.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<ol>
<li>Desenhe a AST (árvore binária) da expressão <code>(base + 10) * fator - atraso / 2</code>.</li>
<li>Escreva o percurso em pós-ordem (notação polonesa reversa).</li>
<li>Gere o código de 3 endereços, com <code>_TEMP</code>, na ordem do percurso, terminando com a atribuição a
<code>reforco</code>.</li>
<li>Avalie a notação polonesa reversa com uma pilha (mostre a pilha depois de cada símbolo) e dê o tempo do reforço.</li>
<li>Os parênteses de <code>(base + 10)</code> aparecem na AST? Por quê?</li>
</ol>`,
      esperado: `<p><b>1.</b></p>
<pre><code>              −
           /     \\
          *       /
         / \\     / \\
        +  fator atraso 2
       / \\
    base  10</code></pre>
<p><b>2.</b> <code>base 10 + fator * atraso 2 / −</code></p>
<p><b>3.</b></p>
<pre><code>_TEMP1 = base + 10
_TEMP2 = _TEMP1 * fator
_TEMP3 = atraso / 2          # em Python, int(atraso / 2), como no slide
_TEMP4 = _TEMP2 - _TEMP3
reforco = _TEMP4</code></pre>
<p><b>4.</b> Pilha (topo à direita), com base = 40, fator = 2, atraso = 20:</p>
<div class="tabela-rolavel"><table>
<tr><th>símbolo</th><th>base</th><th>10</th><th>+</th><th>fator</th><th>*</th><th>atraso</th><th>2</th><th>/</th><th>−</th></tr>
<tr><td>pilha</td><td>40</td><td>40 10</td><td>50</td><td>50 2</td><td>100</td><td>100 20</td><td>100 20 2</td><td>100 10</td><td>90</td></tr>
</table></div>
<p>Reforço = <b>90 s</b>.</p>
<p><b>5.</b> Não. A precedência e o agrupamento ficam codificados na <b>forma</b> da árvore: o <code>+</code> está mais
fundo que o <code>*</code>, então é calculado antes. A árvore sintática concreta teria os nós de parênteses; a AST os
dispensa.</p>`,
      rubrica: [
        { criterio: 'AST correta: raiz −; filho esquerdo * (com + de base e 10, e fator); filho direito / (atraso, 2); sem nós de parênteses.', pontos: 1 },
        { criterio: 'Pós-ordem/NPR: base 10 + fator * atraso 2 / −.', pontos: 0.5 },
        { criterio: 'Código de 3 endereços com 4 temporários na ordem do percurso e atribuição final a reforco.', pontos: 1.25 },
        { criterio: 'Avaliação com pilha passo a passo chegando a 90.', pontos: 0.5 },
        { criterio: 'Explica que precedência e parênteses ficam codificados na forma da árvore.', pontos: 0.25 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>As três tarefas do cenário (Interpretador 5 ms, Rádio 3 ms, Log 4 ms, todas chegando em 0 nessa ordem)
são escalonadas de forma <b>circular</b>. Conte uma troca de contexto cada vez que o processador passa de uma tarefa
para outra.</p>
<ol>
<li>Desenhe a linha do tempo com fatia de 2 ms e com fatia de 4 ms.</li>
<li>Em cada caso, dê o instante de término de cada tarefa, a espera média e o número de trocas de contexto.</li>
<li>E com fatia de 5 ms ou mais? Com que política o circular fica igual? Comente o que se ganha e o que se perde ao
diminuir a fatia.</li>
<li>A equipe quer pôr a tarefa de aviso ao cuidador nessa mesma fila circular. Que política os slides recomendam
para uma tarefa com prazo, e por quê?</li>
</ol>`,
      esperado: `<p><b>1 e 2.</b> Como todas chegam em 0, espera = término − duração.</p>
<div class="tabela-rolavel"><table>
<tr><th>fatia</th><th>linha do tempo (ms)</th><th>término</th><th>espera</th><th>média</th><th>trocas</th></tr>
<tr><td>2 ms</td><td>I 0–2 · R 2–4 · L 4–6 · I 6–8 · R 8–9 · L 9–11 · I 11–12</td><td>R 9 · L 11 · I 12</td><td>I 7 · R 6 · L 7</td><td><b>6,67 ms</b></td><td><b>6</b></td></tr>
<tr><td>4 ms</td><td>I 0–4 · R 4–7 · L 7–11 · I 11–12</td><td>R 7 · L 11 · I 12</td><td>I 7 · R 4 · L 7</td><td><b>6 ms</b></td><td><b>3</b></td></tr>
</table></div>
<p><b>3.</b> Com fatia ≥ 5 ms nenhuma tarefa é interrompida: vira <b>FIFO</b> (I 0–5, R 5–8, L 8–12; esperas 0, 5 e 8;
média 4,33 ms; 2 trocas). Fatia menor dá a todas uma vez no processador mais cedo (melhor tempo de resposta), mas cada
fatia termina numa troca de contexto, que custa; fatia pequena demais vira só troca, e grande demais vira FIFO.</p>
<p><b>4.</b> O aviso tem prazo: é tarefa de <b>tempo real</b>. Os slides recomendam <b>prioridade estática alta,
preemptiva e sem fatia de tempo</b> (como o SCHED_FIFO do Linux, que reduz o pior caso): quando o aviso fica pronto,
ele toma o processador na hora, em vez de esperar a vez na fila circular atrás do log.</p>`,
      rubrica: [
        { criterio: 'Linha do tempo correta com fatia 2 (I R L I R L I) e términos R 9, L 11, I 12.', pontos: 1 },
        { criterio: 'Linha do tempo correta com fatia 4 (I R L I) e términos R 7, L 11, I 12.', pontos: 0.75 },
        { criterio: 'Espera média 6,67 ms (fatia 2) e 6 ms (fatia 4), com 6 e 3 trocas de contexto.', pontos: 0.75 },
        { criterio: 'Reconhece que com fatia ≥ 5 ms vira FIFO e discute custo das trocas × tempo de resposta.', pontos: 0.5 },
        { criterio: 'Para o aviso, recomenda prioridade estática alta e preempção (tempo real), não a fila circular.', pontos: 0.5 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>A ponte ESP32 publica três tipos de mensagem: (1) o <b>aviso</b> "precisa de ajuda" aos 120 s; (2) o
<b>estado</b> da rotina (passo atual e nível do alerta), sempre que muda; (3) a <b>bateria</b> do módulo, a cada 30 s.</p>
<ol>
<li>Proponha os tópicos MQTT.</li>
<li>Para cada mensagem, escolha QoS (0, 1 ou 2) e se usa <i>retain</i>, justificando.</li>
<li>O que acontece se o app do cuidador assinar o tópico do aviso com QoS 0?</li>
<li>Como o cuidador fica sabendo que o módulo perdeu a conexão?</li>
<li>Por que publish/subscribe por um broker, em vez de o app perguntar a um servidor HTTP a cada segundo?</li>
</ol>`,
      esperado: `<p><b>1.</b> Hierarquia por módulo, com um identificador aleatório e <b>sem nome do paciente</b> (horários e demoras
são dado de saúde, sensível pela LGPD): <code>tapi/m7f3a2/aviso</code>, <code>tapi/m7f3a2/estado</code>,
<code>tapi/m7f3a2/bateria</code>, <code>tapi/m7f3a2/conexao</code>. O app assina <code>tapi/m7f3a2/#</code>.</p>
<p><b>2.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>mensagem</th><th>QoS</th><th>retain</th><th>por quê</th></tr>
<tr><td>aviso</td><td>1 (ou 2)</td><td>não</td><td>QoS 0 pode perder. QoS 1 garante "pelo menos uma vez"; uma duplicata é descartada por um id no payload (ex.: <code>{"id": 1042, "passo": "calca"}</code>). QoS 2 entrega exatamente uma vez, mas com 4 mensagens (PUBLISH, PUBREC, PUBREL, PUBCOMP). Sem retain: um aviso velho entregue a quem conecta depois seria alarme falso.</td></tr>
<tr><td>estado</td><td>1</td><td>sim</td><td>Quem abre o app recebe o último estado na hora, sem esperar a próxima mudança.</td></tr>
<tr><td>bateria</td><td>0</td><td>opcional</td><td>Perder uma leitura não importa: outra chega em 30 s.</td></tr>
</table></div>
<p><b>3.</b> O QoS vale por trecho: no trecho broker → app, vale o <b>menor</b> entre o QoS da publicação e o da
assinatura. Assinando com QoS 0, o aviso pode se perder entre o broker e o celular, mesmo publicado com QoS 1.</p>
<p><b>4.</b> Com o <b>Last Will and Testament</b>: ao conectar, o ESP32 registra no broker uma mensagem de
"testamento" (por exemplo <code>offline</code> em <code>tapi/m7f3a2/conexao</code>, com retain), e publica
<code>online</code> logo depois. Se a conexão cair sem DISCONNECT (o keep-alive expira), o broker publica o
testamento e o app mostra que o módulo está fora do ar.</p>
<p><b>5.</b> No pub/sub, o broker <b>empurra</b> a mensagem quando ela acontece: latência baixa e nenhum tráfego quando
nada muda. Publicador e assinantes ficam desacoplados (dois celulares de cuidadores assinam o mesmo tópico sem o módulo
saber). O polling HTTP gera uma requisição por segundo quase sempre com resposta vazia (rede e bateria) e a latência
chega a um período inteiro.</p>`,
      rubrica: [
        { criterio: 'Tópicos hierárquicos por módulo, sem nome ou dado pessoal do paciente.', pontos: 0.5 },
        { criterio: 'QoS justificado: aviso com QoS ≥ 1 (e id para descartar duplicata) e sem retain; estado com retain; bateria com QoS 0.', pontos: 1 },
        { criterio: 'Explica que o QoS efetivo até o assinante é o menor entre o da publicação e o da assinatura.', pontos: 0.5 },
        { criterio: 'Usa Last Will (testamento) com keep-alive para avisar a queda do módulo.', pontos: 0.5 },
        { criterio: 'Compara pub/sub (push via broker, desacoplado) com polling HTTP (tráfego vazio, latência de até um período).', pontos: 0.5 }
      ]
    }
  ]
},
{
  id: 'disc-06',
  titulo: 'TAPI: gerando o bytecode, a cache da flash e o app por BLE',
  temas: ['geração de código', 'rótulos e duas passadas', 'AMAT', 'XIP e SRAM', 'BLE GATT', 'notify × polling'],
  contexto: `<p>O backend do compilador do TAPI gera o bytecode da ISA da rotina. Cada instrução tem 4 bytes (operação,
dispositivo, tempo ou nível, endereço do desvio):</p>
<div class="tabela-rolavel"><table>
<tr><th>instrução</th><th>efeito</th></tr>
<tr><td><code>SINAL d, n</code></td><td>acende o dispositivo d no nível n (1 = pisca; 2 = luz forte e som)</td></tr>
<tr><td><code>ESPERA d, t, R</code></td><td>espera o botão de d por até t s; se apertou, segue para a próxima; se o tempo acabou, desvia para R. Com t = 0 espera sem limite (sem R).</td></tr>
<tr><td><code>VAI R</code></td><td>desvio incondicional</td></tr>
<tr><td><code>AVISA cuidador</code></td><td>manda o aviso ao cuidador</td></tr>
<tr><td><code>APAGA d</code> / <code>FIM</code></td><td>apaga o dispositivo / termina a rotina</td></tr>
</table></div>
<p>Código de um passo (reforço aos 60 s, cuidador aos 120 s), como no slide da aula:</p>
<pre><code>        SINAL meia, 1          ; pisca
        ESPERA meia, 60, R1    ; botão em 60 s?
        VAI OK1
R1:     SINAL meia, 2          ; luz forte e som
        ESPERA meia, 60, C1
        VAI OK1
C1:     AVISA cuidador
        ESPERA meia, 0         ; 0 = sem limite
OK1:    APAGA meia</code></pre>
<p>O módulo agora é um RP2040 (Cortex-M0+ a 125 MHz). O firmware roda direto da flash externa por uma cache XIP de
16 KB, e as rotinas novas são gravadas nessa mesma flash. O app do cuidador conversa com o módulo por BLE.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<ol>
<li>Escreva o método visitante <code>visitarPasso(no)</code> do gerador de código que emite as instruções de um
passo, com rótulos únicos por passo. Considere que <code>self.reforco</code> e <code>self.cuidador</code> já guardam
60 e 120.</li>
<li>A rotina de higiene tem 3 passos (escova, enxagua, seca) e termina com FIM. Quantas instruções e quantos bytes?
Quantas rotinas dessas cabem em 1 KiB?</li>
<li>Os rótulos viram endereços em bytes, a partir de 0. Dê os endereços de R2, C2 e OK2. Por que o gerador precisa de
duas passadas (ou de remendos) para escrever <code>VAI OK1</code>?</li>
<li>Que verificação objetiva o compilador (ou o próprio módulo, antes de rodar) pode fazer no bytecode para garantir
que nenhuma pessoa fica esperando sem o cuidador ter sido avisado?</li>
</ol>`,
      esperado: `<p><b>1.</b></p>
<pre><code>def visitarPasso(self, no):
    self.k += 1                                   # número do passo: rótulos únicos
    p = no.get("peca").valor
    R, C, OK = f"R{self.k}", f"C{self.k}", f"OK{self.k}"
    self.emite("SINAL", p, 1)
    self.emite("ESPERA", p, self.reforco, R)      # 60 s
    self.emite("VAI", OK)
    self.rotulo(R)
    self.emite("SINAL", p, 2)
    self.emite("ESPERA", p, self.cuidador - self.reforco, C)   # mais 60 s
    self.emite("VAI", OK)
    self.rotulo(C)
    self.emite("AVISA", "cuidador")
    self.emite("ESPERA", p, 0)
    self.rotulo(OK)
    self.emite("APAGA", p)</code></pre>
<p>A segunda espera é de 120 − 60 = 60 s, porque o tempo do cuidador conta desde o início do passo.</p>
<p><b>2.</b> 9 instruções por passo: 9 × 3 + 1 (FIM) = <b>28 instruções</b> × 4 = <b>112 bytes</b>. 1024 / 112 = 9,14 →
<b>9 rotinas</b>.</p>
<p><b>3.</b> O passo k ocupa os índices 9(k − 1) a 9(k − 1) + 8; R fica em +3, C em +6 e OK em +8. Para k = 2 (base 9):
R2 = índice 12 → <b>48</b>; C2 = índice 15 → <b>60</b>; OK2 = índice 17 → <b>68</b>. (O FIM fica no índice 27, byte 108.)
<code>VAI OK1</code> é uma <b>referência para frente</b>: quando é emitida, o endereço de OK1 ainda não é conhecido. Na
primeira passada o gerador só conta as instruções e monta a tabela de rótulos (rótulo → endereço); na segunda emite o
bytecode já com os endereços. A alternativa é emitir com um "buraco" e anotar numa lista para remendar quando o rótulo
aparecer (<i>backpatching</i>).</p>
<p><b>4.</b> Percorrer o bytecode de cada passo e recusar a rotina se aparecer uma <code>ESPERA d, 0</code> (sem limite)
sem um <code>AVISA cuidador</code> antes dela no mesmo passo. Também dá para conferir que todo endereço de desvio cai
dentro do programa e no início de uma instrução (múltiplo de 4). Como o bytecode é <b>dado</b>, o módulo pode repetir
essa checagem antes de rodar qualquer rotina recebida.</p>`,
      rubrica: [
        { criterio: 'visitarPasso emite as 9 instruções na ordem certa, com rótulos únicos por passo e segunda espera de 120 − 60 = 60 s.', pontos: 1.25 },
        { criterio: '3 passos → 28 instruções, 112 bytes e 9 rotinas em 1 KiB.', pontos: 0.75 },
        { criterio: 'Endereços R2 = 48, C2 = 60 e OK2 = 68 (índices 12, 15 e 17 × 4).', pontos: 0.75 },
        { criterio: 'Explica a referência para frente e as duas passadas (tabela de rótulos) ou o remendo.', pontos: 0.5 },
        { criterio: 'Propõe verificação objetiva: nenhuma ESPERA sem limite antes de um AVISA no passo.', pontos: 0.25 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Na busca de instruções pela cache XIP do RP2040: acerto em 1 ciclo; uma falta custa 40 ciclos a mais.</p>
<ol>
<li>Com a cache fria, a taxa de falta é 6%. Qual o AMAT da busca de instruções?</li>
<li>Aquecida, com o laço do interpretador inteiro na cache, a taxa cai para 0,5%. Qual o novo AMAT? Que localidade
explica a queda?</li>
<li>Uma instrução do bytecode exige, em média, 120 buscas de instrução de máquina. Quanto tempo vai só em buscas, a
125 MHz, com a cache fria e aquecida? E no pior caso, se toda busca falhar?</li>
<li>Enquanto uma rotina nova é gravada na flash, a cache não consegue buscar nada nela. Onde deve morar a rotina de
interrupção do botão, e por quê?</li>
</ol>`,
      esperado: `<p><b>1.</b> AMAT = tempo de acerto + taxa de falta × penalidade = 1 + 0,06 × 40 = <b>3,4 ciclos</b>.</p>
<p><b>2.</b> AMAT = 1 + 0,005 × 40 = <b>1,2 ciclo</b>. <b>Localidade temporal</b>: o laço do interpretador repete as
mesmas instruções o tempo todo (e a espacial ajuda: cada linha trazida da flash contém as instruções vizinhas).</p>
<p><b>3.</b> Ciclo = 1 / 125 MHz = 8 ns. Fria: 120 × 3,4 = 408 ciclos = <b>3,26 µs</b>. Aquecida: 120 × 1,2 = 144 ciclos =
<b>1,15 µs</b>. Pior caso: 120 × (1 + 40) = 4920 ciclos = <b>39,36 µs</b>.</p>
<p><b>4.</b> Na <b>SRAM</b> (no SDK do RP2040, com <code>__not_in_flash_func</code>). Lá o tempo de resposta é previsível
(nunca espera a flash) e a rotina roda mesmo com a flash ocupada pela gravação. O AMAT é uma média; num dispositivo de
apoio à pessoa, o que importa é o <b>pior caso</b>, e colocar a interrupção na SRAM limita esse pior caso.</p>`,
      rubrica: [
        { criterio: 'AMAT = 1 + 0,06 × 40 = 3,4 ciclos e 1 + 0,005 × 40 = 1,2 ciclo, somando o tempo de acerto.', pontos: 1 },
        { criterio: 'Atribui a queda à localidade temporal do laço (e à espacial das linhas).', pontos: 0.5 },
        { criterio: 'Calcula 3,26 µs (fria), 1,15 µs (aquecida) e 39,36 µs no pior caso, com ciclo de 8 ns.', pontos: 0.75 },
        { criterio: 'Põe a ISR na SRAM porque a flash fica indisponível na gravação e porque o pior caso importa mais que a média.', pontos: 0.75 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O módulo é periférico BLE; o app do cuidador é a central. O app mostra o passo atual e o nível do
alerta, e pode cancelar a rotina.</p>
<ol>
<li>Diferencie GAP e GATT nesse cenário.</li>
<li>Proponha o serviço GATT: características, propriedades (read, write, notify, indicate) e UUIDs.</li>
<li>Compare duas estratégias numa rotina de 10 min com 4 peças, em que cada peça passa por até 3 níveis (pisca,
forte, cuidador): o app lê (polling) as duas características de estado a cada 1 s, ou o módulo notifica quando algo
muda. Quantas operações cada uma gera, no máximo? E a latência?</li>
<li>O que o app precisa fazer para começar a receber notificações? Para o aviso dos 120 s, notify ou indicate?</li>
</ol>`,
      esperado: `<p><b>1.</b> <b>GAP</b> cuida de ser encontrado e conectar: o módulo faz <i>advertising</i> (nome, UUID do
serviço), o app faz a varredura e inicia a conexão; define os papéis periférico/central e os parâmetros da conexão.
<b>GATT</b> organiza os dados depois de conectado: o módulo é o <b>servidor</b> (serviços → características →
descritores) e o app é o <b>cliente</b>, que lê, escreve e assina.</p>
<p><b>2.</b> Serviço "Rotina", com <b>UUID próprio de 128 bits</b> (não é um serviço padronizado):</p>
<div class="tabela-rolavel"><table>
<tr><th>característica</th><th>propriedades</th><th>conteúdo</th></tr>
<tr><td>passo_atual</td><td>read, notify</td><td>1 byte: índice da peça</td></tr>
<tr><td>nivel_alerta</td><td>read, notify (ou indicate)</td><td>1 byte: 0 a 3</td></tr>
<tr><td>comando</td><td>write</td><td>1 byte: 1 = cancelar rotina</td></tr>
</table></div>
<p>Cada característica com seu UUID de 128 bits. A bateria pode usar o Battery Service padrão (UUID de 16 bits 0x180F).</p>
<p><b>3.</b> <b>Polling:</b> 10 min = 600 s × 2 características = <b>1200 leituras</b> (cada uma com pedido e resposta), quase
todas devolvendo o mesmo valor; latência de até 1 s. <b>Notify:</b> o passo muda 4 vezes e o nível no máximo 3 vezes por
peça (12): no máximo <b>16 notificações</b>, cada uma enviada no próximo evento de conexão (dezenas de ms). Menos rádio
ligado, menos bateria, resposta mais rápida.</p>
<p><b>4.</b> O app precisa <b>assinar</b>: escrever 0x0001 no descritor CCCD (<i>Client Characteristic Configuration</i>,
UUID 0x2902) da característica. Em Web Bluetooth isso é <code>startNotifications()</code>; no ArduinoBLE, o
<code>subscribe()</code>. Para o aviso dos 120 s, <b>indicate</b>: o cliente confirma cada indicação na camada de
atributos (ATT), e se a confirmação não vier o módulo sabe que o aviso não chegou e pode tentar outro caminho. A
notify não tem essa confirmação.</p>`,
      rubrica: [
        { criterio: 'Diferencia GAP (anúncio, descoberta, conexão, papéis) de GATT (serviços/características, cliente/servidor).', pontos: 0.75 },
        { criterio: 'Serviço com UUID de 128 bits próprio e características com propriedades coerentes (read/notify para estado, write para comando).', pontos: 0.75 },
        { criterio: 'Conta 1200 leituras no polling contra no máximo 16 notificações, e compara a latência (até 1 s × próximo evento de conexão).', pontos: 1 },
        { criterio: 'Habilita notificação escrevendo no descritor CCCD (0x2902) / startNotifications().', pontos: 0.5 },
        { criterio: 'Escolhe indicate (com confirmação) para o aviso crítico, justificando.', pontos: 0.5 }
      ]
    }
  ]
}
);

// ---------------------------------------------------------------------------
// disc-07 a disc-12: outros domínios (saúde, transporte, agro, indústria, casa, educação)
// ---------------------------------------------------------------------------
window.DATA.discursivas.push({
  id: 'disc-07',
  titulo: 'Saúde: a bomba de infusão que recusa a prescrição errada',
  temas: ['erro léxico × sintático × semântico', 'tabela de símbolos', 'polling × interrupção × DMA', 'SPI', 'ADC'],
  contexto: `<p>Num hospital, a enfermagem programa as bombas de infusão a partir de um terminal, numa pequena linguagem de
comandos. O terminal compila cada linha e só envia à bomba o que passar por todas as análises. (Os limites de vazão abaixo
são <b>valores fictícios do exercício</b>, não referência clínica.)</p>
<pre><code>infunde soro_fisiologico 500 mL em 4 h;</code></pre>
<p>Tokens: INFUNDE, EM, ML (<code>mL</code>), H (<code>h</code>), MIN (<code>min</code>), PV (<code>;</code>),
<b>NUM</b> = <code>[0-9]+</code> (só inteiros) e <b>ID</b> = <code>[a-z][a-z0-9_]*</code>. As palavras <code>infunde</code>,
<code>em</code>, <code>h</code> e <code>min</code> são reservadas (reconhecidas como ID e trocadas pela tabela de palavras
reservadas). Qualquer outro caractere (fora espaço) é inválido.</p>
<p>Gramática: <code>cmd → INFUNDE ID NUM ML EM NUM unid PV</code> e <code>unid → H | MIN</code>.</p>
<p>Cadastro da farmácia (carregado na tabela de símbolos antes da compilação), com a vazão máxima de cada droga:
<code>soro_fisiologico</code> 500 mL/h, <code>dipirona</code> 200 mL/h, <code>heparina</code> 25 mL/h.</p>
<p>Dentro da bomba, um microcontrolador a 48 MHz move o motor da seringa, vigia um <b>sensor de bolha de ar</b> (um pino
digital que muda quando passa ar pela linha), lê um <b>sensor de pressão</b> (oclusão) por um ADC externo de 12 bits ligado por
<b>SPI</b> e, de hora em hora, manda à central de enfermagem um log de 4 KiB por UART a 115200 bps (8N1).</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Para cada linha abaixo (compiladas uma de cada vez), diga se ela é aceita ou qual o <b>primeiro</b> erro: léxico,
sintático ou semântico. Justifique dizendo que etapa do compilador detecta e por quê.</p>
<pre><code>L1  infunde soro_fisiologico 500 mL em 4 h;
L2  infunde heparina 50 mL em 1 h;
L3  infunde dipirona 100 mL 30 min;
L4  infunde dipirona 100 mL em 30 mim;
L5  infunde soro# 250 mL em 2 h;
L6  infunde amoxicilina 100 mL em 1 h;
L7  infunde soro_fisiologico 2,5 mL em 1 h;</code></pre>
<ol>
<li>Classifique as sete linhas.</li>
<li>Para as linhas que chegam à análise semântica, mostre a conta da vazão (volume ÷ tempo, em mL/h) e compare com o cadastro.</li>
<li>Que regra semântica, além das do cadastro, o compilador deveria checar para a linha <code>infunde dipirona 100 mL em 0 min;</code>?</li>
<li>A L4 tem um "erro de digitação". Por que ele não é um erro léxico?</li>
</ol>`,
      esperado: `<p><b>1 e 2.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>linha</th><th>resultado</th><th>justificativa</th></tr>
<tr><td>L1</td><td>aceita</td><td>tokens e estrutura corretos; vazão 500 ÷ 4 = <b>125 mL/h</b> ≤ 500 mL/h.</td></tr>
<tr><td>L2</td><td><b>semântico</b></td><td>léxico e sintaxe corretos, mas a vazão é 50 ÷ 1 = <b>50 mL/h</b> &gt; 25 mL/h da heparina. Só a análise semântica, que consulta a tabela de símbolos e calcula com os valores, percebe.</td></tr>
<tr><td>L3</td><td><b>sintático</b></td><td>os tokens são válidos, mas depois de ML a gramática exige EM e vem NUM: "esperava EM, obtive NUM".</td></tr>
<tr><td>L4</td><td><b>sintático</b></td><td><code>mim</code> casa com a expressão de ID (não é reservada), então vira ⟨ID, "mim"⟩. A regra <code>unid</code> esperava H ou MIN e recebeu ID.</td></tr>
<tr><td>L5</td><td><b>léxico</b></td><td><code>#</code> não pertence a nenhum padrão de token: o analisador léxico para ali (ou lê <code>soro</code> como ID e falha no <code>#</code>).</td></tr>
<tr><td>L6</td><td><b>semântico</b></td><td><code>amoxicilina</code> é um ID válido e a forma está certa, mas a droga não está na tabela de símbolos (não cadastrada).</td></tr>
<tr><td>L7</td><td><b>léxico</b></td><td>NUM só aceita dígitos: lê <code>2</code> como NUM e encontra <code>,</code>, caractere inválido. (Se a vírgula fosse um token da linguagem, o erro viraria sintático.)</td></tr>
</table></div>
<p><b>3.</b> Tempo maior que zero: <code>100 mL em 0 min</code> é léxica e sintaticamente perfeito, mas a vazão seria 100 ÷ 0
(indefinida). A semântica deve rejeitar tempo 0 antes de dividir. Também convém converter <code>min</code> para horas (÷ 60)
antes de comparar com o cadastro, que está em mL/h.</p>
<p><b>4.</b> O analisador léxico só reconhece <b>padrões</b>, não significado: <code>mim</code> é uma letra minúscula seguida de
letras, exatamente o padrão de ID. Ele não sabe que ali deveria vir uma unidade; quem sabe a <b>posição</b> esperada é a
gramática, então o erro aparece no analisador sintático. Erro léxico só existe quando nenhum padrão de token casa com o
texto.</p>`,
      rubrica: [
        { criterio: 'Classifica as 7 linhas: L1 aceita; L2 semântico; L3 sintático; L4 sintático; L5 léxico; L6 semântico; L7 léxico (0,25 cada, exceto L1 que vale junto com a conta).', pontos: 1.5 },
        { criterio: 'Calcula 125 mL/h (L1) e 50 mL/h acima de 25 mL/h (L2) comparando com o cadastro.', pontos: 0.5 },
        { criterio: 'Justifica cada etapa: léxico = nenhum padrão casa; sintático = token fora da posição da gramática; semântico = depende da tabela de símbolos ou de valores.', pontos: 0.75 },
        { criterio: 'Aponta a regra tempo maior que zero (divisão por zero) e a conversão de min para h.', pontos: 0.25 },
        { criterio: 'Explica que "mim" casa com ID, por isso o erro é sintático e não léxico.', pontos: 0.5 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>O firmware atual faz tudo num laço: testa o pino do sensor de bolha a cada volta e manda o log byte a byte,
esperando o registrador de transmissão da UART esvaziar antes de escrever o próximo (E/S programada).</p>
<ol>
<li>Quanto tempo o processador fica preso mandando o log de 4 KiB (4096 bytes) desse jeito? Que risco isso cria para a
detecção de bolha?</li>
<li>Compare o custo de processador do envio do log com E/S por <b>interrupção</b> (uma interrupção por byte, 4 µs cada) e com
<b>DMA</b> (programar o DMA e tratar uma interrupção no fim, cerca de 10 µs ao todo). O tempo de transmissão na linha muda?</li>
<li>Escolha a técnica para cada fonte (bolha de ar, log, sensor de pressão lido 1000 vezes por segundo) e justifique.</li>
</ol>`,
      esperado: `<p><b>1.</b> Cada byte leva 10 bits na linha (8N1): 4096 × 10 ÷ 115200 = <b>0,356 s</b>. Com E/S programada o processador
fica esse tempo todo testando o registrador da UART. Como o teste do sensor de bolha está no mesmo laço, ele fica
<b>até 356 ms sem ser lido</b>: uma bolha pode passar sem alarme. O pior caso da detecção passou a depender do log.</p>
<p><b>2.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>técnica</th><th>processador gasto</th></tr>
<tr><td>E/S programada</td><td>≈ 356 ms (o tempo todo da transmissão)</td></tr>
<tr><td>interrupção por byte</td><td>4096 × 4 µs = <b>16,4 ms</b>, espalhados ao longo dos 356 ms</td></tr>
<tr><td>DMA</td><td>≈ <b>10 µs</b> (programar + 1 interrupção no fim)</td></tr>
</table></div>
<p>A transmissão continua levando 0,356 s nos três casos: o limite é o baud rate. O que muda é quanto <b>processador</b> ela
consome; com DMA o controlador copia os bytes da memória para a UART sozinho e o processador fica livre.</p>
<p><b>3.</b></p>
<ul>
<li><b>Bolha de ar → interrupção</b> no pino: evento raro, imprevisível e urgente. A interrupção responde em microssegundos,
qualquer que seja o resto do laço, e não gasta nada enquanto não há bolha. A rotina de interrupção deve ser curta (parar o
motor, marcar o alarme) e deixar o resto para o laço.</li>
<li><b>Log → DMA</b>: bloco grande e contínuo, caso clássico.</li>
<li><b>Pressão a 1000 Hz →</b> um temporizador dispara a leitura e uma interrupção por amostra custa 1000 × 4 µs = 4 ms/s
(<b>0,4%</b> do processador), aceitável; ou DMA juntando amostras em blocos pequenos (ex.: 10 amostras = 10 ms), trocando
um pouco de latência por menos interrupções. Polling puro não serve, pelo mesmo motivo do item 1.</li>
</ul>`,
      rubrica: [
        { criterio: 'Calcula 4096 × 10 / 115200 ≈ 0,356 s de processador preso e aponta que a bolha fica sem leitura nesse intervalo.', pontos: 1 },
        { criterio: 'Compara o custo de CPU: ≈ 356 ms (programada), 16,4 ms (interrupção), ≈ 10 µs (DMA).', pontos: 1 },
        { criterio: 'Reconhece que o tempo na linha (baud rate) não muda; muda só o processador ocupado.', pontos: 0.5 },
        { criterio: 'Associa bolha → interrupção, log → DMA e pressão → temporizador com interrupção ou DMA, com justificativa (raridade/urgência, bloco grande, periodicidade).', pontos: 1 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O ADC de pressão é escravo SPI (modo 0, 1 MHz). Cada leitura é uma transação de 3 bytes com CS baixo: o mestre envia
um byte de comando e dois bytes "vazios"; no segundo byte recebido vêm, nos 4 bits menos significativos, os bits 11–8 do
resultado, e no terceiro byte vêm os bits 7–0. A escala é linear: 0 = 0 mmHg e 4095 = 500 mmHg. O alarme de oclusão dispara
acima de 300 mmHg.</p>
<ol>
<li>Quais fios ligam o microcontrolador ao ADC e qual o papel de cada um? Por que o mestre precisa enviar bytes vazios?</li>
<li>Quanto tempo de barramento leva uma leitura (só os bits) e que fração do barramento as 1000 leituras por segundo ocupam?</li>
<li>Chegaram os bytes <code>0xFF, 0x04, 0xD2</code>. Monte o valor (mostre a operação de bits) e converta para mmHg. Qual o
valor bruto que deve servir de limiar do alarme?</li>
<li>O cabo do ADC solta e o MISO passa a ser lido sempre como 0. O que a bomba "vê", e por que isso é perigoso aqui? Como o
firmware pode perceber a falha?</li>
</ol>`,
      esperado: `<p><b>1.</b> <b>SCK</b> (clock, gerado pelo mestre), <b>MOSI</b> (mestre → ADC: o comando), <b>MISO</b> (ADC → mestre: o
resultado), <b>CS</b> (seleção, ativo em nível baixo; só o ADC selecionado fala) e GND comum. No SPI o clock só existe quando o
mestre transmite, e cada pulso troca um bit em cada sentido ao mesmo tempo (full-duplex, registradores de deslocamento em
anel). Para receber 2 bytes, o mestre precisa gerar 16 pulsos, e para isso envia 2 bytes quaisquer (0x00 ou 0xFF).</p>
<p><b>2.</b> 3 bytes = 24 bits a 1 MHz = <b>24 µs</b> por leitura. 1000 × 24 µs = 24 ms por segundo = <b>2,4%</b> do
barramento (fora o tempo de mexer no CS).</p>
<p><b>3.</b> valor = ((0x04 &amp; 0x0F) &lt;&lt; 8) | 0xD2 = 0x4D2 = <b>1234</b>. Pressão = 1234 ÷ 4095 × 500 ≈ <b>150,7 mmHg</b>:
abaixo do alarme. Limiar bruto = 300 ÷ 500 × 4095 = <b>2457</b>: o firmware compara o valor bruto com 2457 sem precisar de
conta em ponto flutuante a cada amostra. O primeiro byte (0xFF) é descartado: chegou enquanto o comando ainda era enviado.</p>
<p><b>4.</b> O SPI <b>não tem ACK</b>: o mestre gera o clock e lê o que estiver no MISO, sem saber se existe alguém do outro
lado. Com MISO em 0 a bomba lê sempre 0 mmHg, ou seja, "nenhuma oclusão": a falha do sensor desliga o alarme em silêncio,
o pior tipo de falha num equipamento de que o paciente depende. Detecção: checagem de plausibilidade (pressão exatamente 0 ou
4095 por várias leituras seguidas, ou sem nenhuma variação enquanto o motor empurra a seringa, vira <b>alarme técnico</b>);
ler um registrador de identificação ou um padrão de teste conhecido do ADC ao ligar; e, se possível, pull-up no MISO para a
falha aparecer como 4095 (valor que já dispara alarme).</p>`,
      rubrica: [
        { criterio: 'Descreve SCK, MOSI, MISO e CS (ativo em baixo) e explica que o mestre envia bytes vazios porque só ele gera o clock (full-duplex).', pontos: 0.75 },
        { criterio: 'Calcula 24 µs por leitura e 2,4% do barramento a 1000 leituras/s.', pontos: 0.5 },
        { criterio: 'Monta 0x4D2 = 1234 com máscara e deslocamento, converte para ≈ 150,7 mmHg e acha o limiar 2457.', pontos: 1 },
        { criterio: 'Reconhece que sem ACK a falha passa como 0 mmHg (alarme mudo) e propõe detecção (plausibilidade, alarme técnico, registrador de identificação, pull-up).', pontos: 0.75 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-08',
  titulo: 'Transporte: o ônibus que percebe o passageiro na porta fechada',
  temas: ['AFN → AFD', 'construção de subconjuntos', 'minimização', 'paginação', 'TLB', 'nRF24L01'],
  contexto: `<p>Uma empresa de ônibus urbano instalou um sistema de segurança nas portas, pensando principalmente em idosos e
pessoas com mobilidade reduzida, que demoram mais para subir. Cada uma das 3 portas tem um sensor que gera eventos:
<b>a</b> (porta abriu), <b>f</b> (porta fechou) e <b>p</b> (alguém cruzou o vão). O evento perigoso é alguém cruzar o vão
<b>logo depois</b> de a porta fechar (a pessoa ficou presa ou forçou a porta).</p>
<p>Cada porta tem um contador com Arduino Uno e um rádio <b>nRF24L01</b>, que manda os dados ao computador de bordo (Linux
embarcado, páginas de 4 KiB, endereços virtuais de 32 bits). O computador de bordo registra as viagens e mostra um mapa
para o motorista.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Considere Σ = {a, f, p} e a linguagem L das sequências de eventos de uma viagem que contêm um <b>p imediatamente
depois de um f</b>. Quando a sequência entra em L, o computador de bordo registra o incidente.</p>
<ol>
<li>Dê uma expressão regular para L.</li>
<li>Desenhe (ou dê por tabela) um AFN com 3 estados para L.</li>
<li>Converta o AFN em AFD pela construção de subconjuntos, mostrando só os estados alcançáveis e os estados finais.</li>
<li>Minimize o AFD obtido. Quantos estados sobram e por quê?</li>
<li>Simule o AFD mínimo em <code>apfpa</code> e em <code>fap</code>.</li>
</ol>`,
      esperado: `<p><b>1.</b> <code>(a|f|p)* f p (a|f|p)*</code>, ou seja, Σ* fp Σ*.</p>
<p><b>2.</b> AFN N = ({q0, q1, q2}, Σ, δ, q0, {q2}):</p>
<div class="tabela-rolavel"><table>
<tr><th>estado</th><th>a</th><th>f</th><th>p</th></tr>
<tr><td>→ q0</td><td>{q0}</td><td>{q0, q1}</td><td>{q0}</td></tr>
<tr><td>q1</td><td>∅</td><td>∅</td><td>{q2}</td></tr>
<tr><td>* q2</td><td>{q2}</td><td>{q2}</td><td>{q2}</td></tr>
</table></div>
<p>q0 "chuta" que o f lido é o do incidente (vai também para q1); q1 exige o p logo a seguir; q2 aceita o resto.</p>
<p><b>3.</b> Cada estado do AFD é um <b>conjunto</b> de estados do AFN; começa em {q0} e só se criam os alcançáveis:</p>
<div class="tabela-rolavel"><table>
<tr><th>estado do AFD</th><th>a</th><th>f</th><th>p</th><th>final?</th></tr>
<tr><td>→ A = {q0}</td><td>A</td><td>B</td><td>A</td><td>não</td></tr>
<tr><td>B = {q0, q1}</td><td>A</td><td>B</td><td>C</td><td>não</td></tr>
<tr><td>C = {q0, q2}</td><td>C</td><td>D</td><td>C</td><td>sim</td></tr>
<tr><td>D = {q0, q1, q2}</td><td>C</td><td>D</td><td>C</td><td>sim</td></tr>
</table></div>
<p>Finais são os conjuntos que contêm q2. Dos 2<sup>3</sup> = 8 subconjuntos possíveis, só 4 são alcançáveis.</p>
<p><b>4.</b> C e D são finais e, para cada símbolo, vão para estados equivalentes (a → C, f → C ou D, p → C): depois de entrar
em L, nada tira a sequência de L. Então C ≡ D. A e B não são equivalentes (com p, A fica fora e B entra em L), e nenhum
final é equivalente a não final. AFD mínimo com <b>3 estados</b>: A (nada suspeito), B (último evento foi f) e C (incidente,
estado absorvente).</p>
<p><b>5.</b> <code>apfpa</code>: A –a→ A –p→ A –f→ B –p→ C –a→ C: termina em C, <b>aceita</b> (incidente). <code>fap</code>: A
–f→ B –a→ A –p→ A: termina em A, <b>rejeita</b> (a porta abriu de novo antes de a pessoa passar).</p>`,
      rubrica: [
        { criterio: 'Expressão regular Σ* f p Σ* (com Σ = a|f|p).', pontos: 0.5 },
        { criterio: 'AFN de 3 estados correto, com o não determinismo em q0 ao ler f.', pontos: 0.75 },
        { criterio: 'Construção de subconjuntos com os 4 estados alcançáveis {q0}, {q0,q1}, {q0,q2}, {q0,q1,q2}, transições corretas e finais = os que contêm q2.', pontos: 1.25 },
        { criterio: 'Minimiza para 3 estados juntando {q0,q2} e {q0,q1,q2}, com justificativa.', pontos: 0.5 },
        { criterio: 'Simula apfpa (aceita) e fap (rejeita) corretamente.', pontos: 0.5 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>No computador de bordo, as páginas têm 4 KiB e o endereço virtual tem 32 bits. Trecho da tabela de páginas do processo
do mapa (valores em hexadecimal):</p>
<div class="tabela-rolavel"><table>
<tr><th>página</th><th>frame</th><th>válida</th></tr>
<tr><td>0x403</td><td>0x1A2</td><td>1</td></tr>
<tr><td>0x404</td><td>0x0B7</td><td>1</td></tr>
<tr><td>0x405</td><td>–</td><td>0</td></tr>
</table></div>
<ol>
<li>Quantos bits tem o deslocamento? Quantas páginas virtuais existem? Se a tabela fosse de um nível só, com entradas de 4
bytes, quanto ocuparia por processo? Que solução os sistemas usam?</li>
<li>Traduza os endereços virtuais <code>0x00403A10</code> e <code>0x00405F00</code>.</li>
<li>Um acesso à RAM custa 100 ns e consultar a TLB custa 2 ns. Com tabela de um nível (um acesso à RAM para ler a entrada) e
taxa de acerto da TLB de 95%, qual o tempo efetivo de acesso? E se, além disso, 1 em cada 100.000 acessos gerar page fault
que custa 2 ms (leitura da memória flash)?</li>
<li>Em horário de pico, o mapa, o registro de viagens e o rádio juntos passam a usar mais páginas do que a RAM comporta, e o
sistema fica lentíssimo com o processador quase ocioso. Que fenômeno é esse e o que resolve?</li>
</ol>`,
      esperado: `<p><b>1.</b> 4 KiB = 2<sup>12</sup> bytes → <b>12 bits</b> de deslocamento; sobram 32 − 12 = 20 bits de página →
2<sup>20</sup> = <b>1.048.576 páginas</b>. Tabela de um nível: 2<sup>20</sup> × 4 B = <b>4 MiB por processo</b>, mesmo que
o processo use poucas páginas. Solução: <b>tabela multinível</b> (uma árvore em que só os pedaços em uso existem) e a
<b>TLB</b> para não pagar a consulta a cada acesso.</p>
<p><b>2.</b> <code>0x00403A10</code>: página = 0x00403A10 &gt;&gt; 12 = <b>0x403</b>, deslocamento = 0xA10. Frame 0x1A2 →
físico = 0x1A2 × 0x1000 + 0xA10 = <b>0x001A2A10</b> (o deslocamento não muda). <code>0x00405F00</code>: página
<b>0x405</b>, bit de validade 0 → <b>page fault</b>: o SO arranja um frame (tirando outra página, se preciso), traz a página
do armazenamento, atualiza a tabela e reexecuta a instrução.</p>
<p><b>3.</b> Acerto na TLB: 2 + 100 = 102 ns. Falta na TLB: 2 + 100 (tabela) + 100 (dado) = 202 ns.</p>
<div class="box-formula">EAT = 0,95 × 102 + 0,05 × 202 = 96,9 + 10,1 = 107 ns</div>
<p>Com page fault: cada acesso paga, em média, 10<sup>−5</sup> × 2 ms = 10<sup>−5</sup> × 2.000.000 ns = 20 ns a mais →
<b>≈ 127 ns</b>. Uma falta em cada cem mil acessos já piora o acesso médio em quase 20%: a falta é 20.000 vezes mais cara
que um acesso.</p>
<p><b>4.</b> <b>Thrashing</b>: o conjunto de trabalho (working set) dos processos não cabe na RAM, então páginas vão e voltam
do armazenamento o tempo todo; os processos passam mais tempo esperando página do que executando (por isso o processador
parece ocioso). Resolve diminuir a demanda ou aumentar a oferta: suspender ou adiar o que não é essencial (ex.: compactar o
registro de viagens fora do pico), reduzir o uso de memória do mapa (carregar só o trecho da rota) ou pôr mais RAM. Trocar
o algoritmo de substituição não resolve se o working set não cabe.</p>`,
      rubrica: [
        { criterio: '12 bits de deslocamento, 2²⁰ páginas, 4 MiB por processo e cita tabela multinível (e/ou TLB).', pontos: 0.75 },
        { criterio: 'Traduz 0x00403A10 → 0x001A2A10 (deslocamento mantido) e identifica page fault em 0x00405F00, descrevendo o tratamento.', pontos: 1 },
        { criterio: 'EAT = 0,95 × 102 + 0,05 × 202 = 107 ns.', pontos: 0.75 },
        { criterio: 'Acrescenta 10⁻⁵ × 2 ms = 20 ns → ≈ 127 ns.', pontos: 0.5 },
        { criterio: 'Identifica thrashing (working set maior que a RAM) e propõe reduzir a carga ou aumentar a memória.', pontos: 0.5 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Os 3 contadores de porta (transmissores) mandam ao computador de bordo (receptor), por nRF24L01, o estado de cada
porta: número da porta, total de entradas, total de saídas e se houve incidente.</p>
<ol>
<li>Como ligar o nRF24L01 ao Arduino Uno? Que cuidado de alimentação é obrigatório?</li>
<li>Como o receptor sabe de que porta veio cada pacote? Proponha os endereços.</li>
<li>Monte o pacote (campos e tamanhos) e diga se cabe num pacote do nRF24L01.</li>
<li>O que significa <code>radio.write()</code> devolver <code>false</code>? Por que mandar o <b>total acumulado</b> de entradas,
em vez de "entrou mais 1", deixa o sistema robusto a pacote perdido e a pacote repetido?</li>
</ol>`,
      esperado: `<p><b>1.</b> O microcontrolador conversa com o rádio por <b>SPI</b>: SCK, MOSI, MISO e CSN (seleção), mais o pino
<b>CE</b> (liga transmissão/recepção) e, opcionalmente, <b>IRQ</b> (interrupção quando chega pacote ou ACK). A alimentação é de
<b>3,3 V</b> (1,9 a 3,6 V): ligar no 5 V queima o chip. Os pinos de sinal toleram 5 V. É comum pôr um capacitor junto ao VCC
do módulo para os picos de corrente na transmissão.</p>
<p><b>2.</b> Pelos <b>pipes</b>: o receptor escuta até 6 endereços ao mesmo tempo (pipes 0 a 5) e informa de qual pipe veio
cada pacote. Cada porta transmite para o endereço de um pipe. Os pipes 2 a 5 compartilham os bytes mais significativos com o
pipe 1 e diferem só no byte menos significativo, por exemplo: porta 1 → pipe 1 = <code>0xC2C2C2C201</code>, porta 2 →
pipe 2 = <code>0xC2C2C2C202</code>, porta 3 → pipe 3 = <code>0xC2C2C2C203</code>. Todos no mesmo canal e na mesma taxa.</p>
<p><b>3.</b> Por exemplo: porta (1 byte), entradas (2 bytes, <code>uint16_t</code>), saídas (2 bytes), incidente (1 byte) e um
número de sequência (1 byte) = <b>7 bytes</b>, bem abaixo do limite de <b>32 bytes</b> de carga útil. (Incluir a porta no
pacote também ajuda a conferir o pipe.)</p>
<p><b>4.</b> No modo Enhanced ShockBurst o receptor devolve um ACK automático e o transmissor retransmite sozinho (até 15
vezes) se não recebe. <code>write()</code> = <code>false</code> quer dizer que <b>nenhum ACK chegou</b> depois das
retransmissões: o receptor pode estar desligado ou fora de alcance, ou o pacote chegou e o ACK se perdeu. Com o
<b>total acumulado</b> a mensagem é idempotente: se um pacote se perde, o próximo traz o total certo e nada fica para trás;
se o mesmo pacote chega duas vezes (o ACK se perdeu e houve retransmissão), gravar o mesmo total de novo não muda nada. Com
"entrou mais 1", uma perda some com um passageiro da contagem e uma duplicata conta alguém duas vezes.</p>`,
      rubrica: [
        { criterio: 'Liga por SPI (SCK, MOSI, MISO, CSN) + CE (e IRQ opcional) e alimenta em 3,3 V, não em 5 V.', pontos: 0.75 },
        { criterio: 'Usa pipes distintos por porta, com endereços dos pipes 2–5 diferindo do pipe 1 só no byte menos significativo.', pontos: 0.75 },
        { criterio: 'Pacote com campos e tamanhos coerentes, abaixo de 32 bytes.', pontos: 0.5 },
        { criterio: 'Explica auto-ACK/retransmissão, o significado de write() = false e por que o total acumulado é robusto a perda e a duplicata.', pontos: 1 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-09',
  titulo: 'Agro: a regra de irrigação ambígua da cooperativa',
  temas: ['gramática ambígua', 'precedência e associatividade', 'escalonamento por prioridade', 'starvation e aging', 'MQTT: curingas', 'comando retido'],
  contexto: `<p>Uma cooperativa de pequenos produtores de hortaliças divide um reservatório entre 20 estufas. Perder a água ou deixar
uma estufa secar num dia quente compromete a renda de várias famílias. Cada estufa tem um controlador que lê sensores e abre a
válvula de irrigação segundo regras escritas pelos técnicos numa pequena DSL:</p>
<pre><code>se solo_seco e calor ou alerta_manual entao irrigar 15 min;</code></pre>
<p>A gramática das condições, escrita às pressas, é: <code>C → C e C | C ou C | nao C | ( C ) | ATOMO</code>.</p>
<p>O controlador roda um pequeno sistema operacional com prioridades, e todos os controladores falam com um broker
<b>MQTT</b> na sede da cooperativa.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<ol>
<li>Mostre que a gramática é ambígua usando a condição <code>solo_seco e calor ou alerta_manual</code>: dê as duas árvores
sintáticas (ou duas derivações mais à esquerda).</li>
<li>Dê valores para os três átomos em que as duas árvores levam a decisões de irrigação diferentes. Por que isso é grave num
sistema como esse?</li>
<li>Reescreva a gramática sem ambiguidade, com precedência <code>nao</code> &gt; <code>e</code> &gt; <code>ou</code> e
associatividade à esquerda.</li>
<li>Na gramática nova, qual das duas árvores do item 1 é gerada? E como o técnico escreve a outra interpretação?</li>
</ol>`,
      esperado: `<p><b>1.</b> Abreviando os átomos por s, c e m:</p>
<pre><code>Árvore 1: (s e c) ou m          Árvore 2: s e (c ou m)
        ou                              e
       /  \\                            / \\
      e    m                          s   ou
     / \\                                  /  \\
    s   c                                c    m</code></pre>
<p>Derivações mais à esquerda distintas: árvore 1 começa por C ⇒ C ou C ⇒ C e C ou C ⇒ …; árvore 2 começa por C ⇒ C e C ⇒
s e C ⇒ s e C ou C ⇒ …. Uma cadeia com duas árvores (ou duas derivações mais à esquerda) prova que a gramática é ambígua.</p>
<p><b>2.</b> s = falso (solo úmido), c = verdadeiro, m = verdadeiro (o técnico acionou o alerta manual): árvore 1 dá
(F e V) ou V = <b>verdadeiro</b> (irriga); árvore 2 dá F e (V ou V) = <b>falso</b> (não irriga). O significado do programa
passa a depender de qual árvore o analisador montar: o mesmo texto pode irrigar numa versão do compilador e não em outra.
Aqui o alerta manual existe justamente para forçar a irrigação; a leitura 2 o anula, e a estufa pode secar.</p>
<p><b>3.</b> Um não terminal por nível de precedência; recursão à esquerda dá associatividade à esquerda:</p>
<pre><code>C → C ou T | T          (ou: menor precedência)
T → T e F  | F          (e)
F → nao F | ( C ) | ATOMO   (nao e parênteses: maior precedência)</code></pre>
<p><b>4.</b> Gera a <b>árvore 1</b>, (s e c) ou m: o <code>ou</code> só aparece no nível de C, então ele fica na raiz e o
<code>e</code> fica mais fundo (é avaliado antes), como em Python, C e SQL. Para a outra leitura, parênteses:
<code>solo_seco e (calor ou alerta_manual)</code>. (Para um analisador descendente recursivo, a recursão à esquerda ainda
teria de ser trocada por repetição: <code>C → T (ou T)*</code>.)</p>`,
      rubrica: [
        { criterio: 'Duas árvores (ou derivações mais à esquerda) distintas para a mesma condição, concluindo a ambiguidade.', pontos: 1 },
        { criterio: 'Valores em que as árvores divergem (ex.: s = F, c = V, m = V) e explica o risco de o significado depender do analisador.', pontos: 0.75 },
        { criterio: 'Gramática não ambígua com um nível por precedência (ou abaixo de e, e abaixo de nao/parênteses) e recursão à esquerda.', pontos: 1.25 },
        { criterio: 'Identifica que a nova gramática gera (s e c) ou m e que a outra leitura exige parênteses.', pontos: 0.5 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Três tarefas do controlador (tempos em ms; prioridade 1 é a mais alta):</p>
<div class="tabela-rolavel"><table>
<tr><th>tarefa</th><th>chegada</th><th>processador</th><th>prioridade</th></tr>
<tr><td>Log (L): grava o histórico no cartão</td><td>0</td><td>6</td><td>3</td></tr>
<tr><td>Sensores (S): lê umidade e temperatura</td><td>1</td><td>3</td><td>2</td></tr>
<tr><td>Válvula (V): abre ou fecha a válvula</td><td>3</td><td>2</td><td>1</td></tr>
</table></div>
<ol>
<li>Desenhe a linha do tempo com <b>prioridade preemptiva</b> e com <b>FIFO</b>.</li>
<li>Para cada política, dê o término, o turnaround e a espera de cada tarefa, a espera média e o número de trocas de contexto.</li>
<li>A válvula precisa terminar em até 3 ms depois de chegar. Qual política cumpre?</li>
<li>Se a tarefa de sensores passasse a chegar a cada 3 ms, sempre com 3 ms de processador, o que aconteceria com o log na
prioridade preemptiva? Como os slides propõem resolver?</li>
</ol>`,
      esperado: `<p><b>1.</b> Prioridade preemptiva: <code>L 0–1 · S 1–3 · V 3–5 · S 5–6 · L 6–11</code> (S toma o processador de L ao
chegar; V toma de S). FIFO: <code>L 0–6 · S 6–9 · V 9–11</code>.</p>
<p><b>2.</b> turnaround = término − chegada; espera = turnaround − processador.</p>
<div class="tabela-rolavel"><table>
<tr><th>política</th><th>término (L, S, V)</th><th>turnaround</th><th>espera</th><th>média</th><th>trocas</th></tr>
<tr><td>prioridade</td><td>11, 6, 5</td><td>11, 5, 2</td><td>5, 2, 0</td><td><b>7/3 ≈ 2,33 ms</b></td><td><b>4</b> (L→S, S→V, V→S, S→L)</td></tr>
<tr><td>FIFO</td><td>6, 9, 11</td><td>6, 8, 8</td><td>0, 5, 6</td><td><b>11/3 ≈ 3,67 ms</b></td><td><b>2</b></td></tr>
</table></div>
<p><b>3.</b> Prazo da válvula: 3 + 3 = t = 6. Prioridade: termina em <b>5</b>, cumpre. FIFO: termina em <b>11</b>, perde o prazo
por 5 ms, porque espera o log inteiro. Para tarefa com prazo, os slides recomendam prioridade estática alta e preemptiva.</p>
<p><b>4.</b> Sensores ocupariam 3 ms a cada 3 ms (100% do processador) e sempre teriam prioridade maior que o log: o log
<b>nunca</b> executaria (<b>starvation</b>; na prática, só a válvula e os sensores rodariam). Solução dos slides: prioridade
dinâmica com <b>envelhecimento (aging)</b>: a prioridade de quem espera sobe aos poucos até ele conseguir executar. (Aqui
também vale reduzir a carga: 100% de utilização por uma tarefa só é sinal de que o período está mal dimensionado.)</p>`,
      rubrica: [
        { criterio: 'Linha do tempo preemptiva correta (L 0–1, S 1–3, V 3–5, S 5–6, L 6–11) e FIFO (L 0–6, S 6–9, V 9–11).', pontos: 1 },
        { criterio: 'Turnaround e espera corretos, com médias 2,33 ms (prioridade) e 3,67 ms (FIFO).', pontos: 1 },
        { criterio: 'Conta 4 trocas na preemptiva e 2 na FIFO.', pontos: 0.25 },
        { criterio: 'Conclui que só a prioridade cumpre o prazo da válvula (5 ≤ 6; FIFO termina em 11).', pontos: 0.5 },
        { criterio: 'Identifica starvation do log e propõe aging (prioridade dinâmica).', pontos: 0.75 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Os controladores publicam, por exemplo, nos tópicos:</p>
<pre><code>T1  coop/estufa/07/solo/umidade
T2  coop/estufa/12/solo/umidade
T3  coop/estufa/07/ar/temperatura
T4  coop/estufa/07/valvula/cmd</code></pre>
<ol>
<li>Para cada assinatura, diga quais de T1 a T4 ela recebe: <code>S1 = coop/estufa/+/solo/umidade</code>,
<code>S2 = coop/estufa/07/#</code>, <code>S3 = coop/+/07/+</code>, <code>S4 = coop/estufa/+/+/umidade</code>.</li>
<li>O painel da sede manda à estufa 07 o comando <code>liga</code> em T4. Um técnico sugere publicar com <i>retain</i> "para a
válvula não perder o comando". Que problema isso cria?</li>
<li>A válvula usa sessão persistente e QoS 1. Ela fica 3 horas sem rede e, ao voltar, recebe um <code>liga</code> enfileirado.
Proponha um formato de comando e um comportamento do controlador que tornem a irrigação segura mesmo se o broker cair no meio
de uma irrigação.</li>
</ol>`,
      esperado: `<p><b>1.</b> <code>+</code> casa <b>exatamente um</b> nível; <code>#</code> casa zero ou mais níveis e só pode vir no fim.</p>
<div class="tabela-rolavel"><table>
<tr><th>assinatura</th><th>recebe</th><th>por quê</th></tr>
<tr><td>S1 coop/estufa/+/solo/umidade</td><td>T1, T2</td><td>o + cobre o número da estufa; T3 e T4 diferem no 4º nível.</td></tr>
<tr><td>S2 coop/estufa/07/#</td><td>T1, T3, T4</td><td>tudo abaixo de coop/estufa/07; T2 é da estufa 12.</td></tr>
<tr><td>S3 coop/+/07/+</td><td><b>nenhum</b></td><td>os três primeiros níveis até casam (coop, estufa, 07), mas a assinatura tem 4 níveis e os tópicos têm 5: o último + cobre só um nível. Para receber tudo da estufa 07 seria coop/+/07/#.</td></tr>
<tr><td>S4 coop/estufa/+/+/umidade</td><td>T1, T2</td><td>dois níveis livres e o último tem de ser "umidade".</td></tr>
</table></div>
<p><b>2.</b> Com <i>retain</i>, o broker guarda o último <code>liga</code> e o entrega a <b>todo</b> cliente que assinar o tópico
depois, inclusive à própria válvula quando ela reinicia (queda de energia, troca de firmware), dias depois. A válvula
reabriria sozinha um comando velho: desperdiça a água do reservatório que é de todos e pode encharcar a estufa. Comando é
<b>evento</b>, não estado; retain serve para estado (ex.: a última umidade lida).</p>
<p><b>3.</b> Comando com <b>duração</b>, <b>validade</b> e <b>identificador</b>, por exemplo
<code>{"id": 381, "acao": "liga", "min": 15, "emitido": "2026-12-08T14:02Z", "validoAte": "2026-12-08T14:07Z"}</code>.
O controlador: (1) descarta comando vencido (o <code>liga</code> de 3 horas atrás é ignorado e o painel é avisado); (2) descarta
<code>id</code> repetido, porque QoS 1 pode entregar duas vezes; (3) fecha a válvula <b>sozinho</b> quando a duração acaba,
contando o tempo localmente com <code>millis()</code>, sem depender de um <code>desliga</code> pela rede. Assim, se o broker
cair no meio da irrigação, a válvula fecha no tempo combinado. Ele também publica o estado real da válvula (com retain) em
outro tópico, para o painel confirmar.</p>`,
      rubrica: [
        { criterio: 'S1 → T1, T2; S2 → T1, T3, T4; S3 → nenhum (número de níveis); S4 → T1, T2, explicando + (um nível) e # (vários, no fim).', pontos: 1.25 },
        { criterio: 'Explica que retain em comando faz a válvula reexecutar um comando velho ao reconectar; comando é evento, retain é para estado.', pontos: 0.75 },
        { criterio: 'Comando com duração e validade/identificador, descarte de vencidos e duplicatas, e desligamento local por tempo independente da rede.', pontos: 1 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-10',
  titulo: 'Indústria: o braço colaborativo que divide a bancada com o operador',
  temas: ['recursão à esquerda', 'fatoração', 'FIRST e FOLLOW', 'tabela LL(1)', 'hazard de controle', 'previsão de desvio', 'protocolo de linha', 'checksum XOR'],
  contexto: `<p>Numa fábrica de autopeças, um braço robótico colaborativo separa peças numa bancada onde também trabalham operadores.
Os técnicos de processo programam o braço numa DSL de comandos, que o computador da célula compila e envia ao controlador do
braço por uma linha serial. Exemplo:</p>
<pre><code>move x 120; move z 40 ate sensor_peca; garra fecha; espera 200; move x 0</code></pre>
<p>Gramática original (tokens em maiúsculas; <code>$</code> marca o fim da entrada):</p>
<pre><code>seq  → seq ; cmd | cmd
cmd  → MOVE eixo NUM | MOVE eixo NUM ATE ID | ESPERA NUM | GARRA est
eixo → X | Y | Z
est  → ABRE | FECHA</code></pre>
<p>O controlador do braço usa um processador com pipeline de 5 estágios a 200 MHz e precisa reagir à cortina de luz que
detecta a mão do operador.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>A equipe quer um analisador descendente recursivo (LL(1)) para essa gramática.</p>
<ol>
<li>Aponte os dois problemas da gramática para um analisador LL(1) e explique o que aconteceria com cada um.</li>
<li>Reescreva a gramática eliminando a recursão à esquerda e fatorando à esquerda.</li>
<li>Calcule FIRST e FOLLOW dos não terminais da gramática nova.</li>
<li>Monte as linhas da tabela LL(1) para <code>seq'</code> (o novo não terminal da lista) e para o não terminal criado na
fatoração. A gramática nova é LL(1)? Justifique.</li>
</ol>`,
      esperado: `<p><b>1.</b> (i) <b>Recursão à esquerda</b> em <code>seq → seq ; cmd</code>: a função <code>seq()</code> chamaria
<code>seq()</code> antes de consumir qualquer token, recursão infinita (estouro de pilha). (ii) <b>Prefixo comum</b> nas duas
regras de <code>cmd</code> que começam com <code>MOVE eixo NUM</code>: olhando um token (MOVE), o analisador não sabe qual
regra escolher; precisaria voltar atrás.</p>
<p><b>2.</b></p>
<pre><code>seq   → cmd seq'
seq'  → ; cmd seq' | ε
cmd   → MOVE eixo NUM resto | ESPERA NUM | GARRA est
resto → ATE ID | ε
eixo  → X | Y | Z
est   → ABRE | FECHA</code></pre>
<p><b>3.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>não terminal</th><th>FIRST</th><th>FOLLOW</th></tr>
<tr><td>seq</td><td>{MOVE, ESPERA, GARRA}</td><td>{$}</td></tr>
<tr><td>seq'</td><td>{;, ε}</td><td>{$}</td></tr>
<tr><td>cmd</td><td>{MOVE, ESPERA, GARRA}</td><td>{;, $}</td></tr>
<tr><td>resto</td><td>{ATE, ε}</td><td>{;, $}</td></tr>
<tr><td>eixo</td><td>{X, Y, Z}</td><td>{NUM}</td></tr>
<tr><td>est</td><td>{ABRE, FECHA}</td><td>{;, $}</td></tr>
</table></div>
<p>FOLLOW(cmd) = (FIRST(seq') sem ε) ∪ FOLLOW(seq') = {;} ∪ {$}, porque seq' pode sumir. FOLLOW(resto) e FOLLOW(est) herdam
FOLLOW(cmd), pois aparecem no fim de regras de cmd.</p>
<p><b>4.</b></p>
<div class="tabela-rolavel"><table>
<tr><th></th><th>;</th><th>ATE</th><th>$</th></tr>
<tr><td>seq'</td><td>seq' → ; cmd seq'</td><td>–</td><td>seq' → ε</td></tr>
<tr><td>resto</td><td>resto → ε</td><td>resto → ATE ID</td><td>resto → ε</td></tr>
</table></div>
<p>As produções ε entram nas colunas do FOLLOW. É LL(1): em cada não terminal, as alternativas têm FIRST disjuntos (MOVE,
ESPERA, GARRA; X, Y, Z; ABRE, FECHA; ; e ATE), e quando uma alternativa é ε o FOLLOW não cruza com o FIRST da outra
({$} × {;} em seq'; {;, $} × {ATE} em resto). Nenhuma célula da tabela tem duas produções.</p>`,
      rubrica: [
        { criterio: 'Identifica a recursão à esquerda (recursão infinita) e o prefixo comum MOVE eixo NUM (escolha impossível com 1 token).', pontos: 0.75 },
        { criterio: 'Gramática transformada com seq → cmd seq\', seq\' → ; cmd seq\' | ε e cmd → MOVE eixo NUM resto, resto → ATE ID | ε.', pontos: 1 },
        { criterio: 'FIRST e FOLLOW corretos, em especial FOLLOW(cmd) = FOLLOW(resto) = {;, $}.', pontos: 1 },
        { criterio: 'Tabela LL(1) de seq\' e resto com as produções ε nas colunas do FOLLOW e justificativa de que não há conflito.', pontos: 0.75 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>No controlador do braço, o perfil do programa é: 20% de loads, metade deles seguida de uma instrução que usa o valor
(1 bolha mesmo com adiantamento); 15% de desvios, resolvidos no estágio EX, com <b>2 ciclos</b> de penalidade a cada desvio
que faça o pipeline descartar instruções; 60% dos desvios são tomados.</p>
<ol>
<li>Classifique em estrutural, de dados ou de controle: (i) a bolha do load seguido de uso; (ii) a penalidade do desvio;
(iii) uma memória única para buscar instruções e ler dados no mesmo ciclo.</li>
<li>Calcule o CPI e o tempo para 10<sup>6</sup> instruções em três casos: congelar o pipeline em todo desvio; prever sempre
"não tomado"; preditor dinâmico com 90% de acerto.</li>
<li>O desvio do laço que varre os 10 sensores é tomado 9 vezes e não tomado 1 vez (na saída), e o laço roda de novo a cada
ciclo de controle. Quantos erros por execução do laço comete um preditor de 1 bit e um de 2 bits (contador saturado)?</li>
<li>O tempo de reação à cortina de luz é requisito de segurança. Dá para usar o CPI médio do item 2 para garantir esse
tempo? Explique.</li>
</ol>`,
      esperado: `<p><b>1.</b> (i) <b>de dados</b> (RAW: o valor só existe no fim do MEM); (ii) <b>de controle</b> (a próxima instrução
só é conhecida quando o desvio é resolvido); (iii) <b>estrutural</b> (dois usos do mesmo recurso no mesmo ciclo; resolve-se
com caches L1 separadas de instruções e de dados).</p>
<p><b>2.</b> Bolhas de load: 0,20 × 0,5 × 1 = 0,10 por instrução. Período = 1 / 200 MHz = 5 ns.</p>
<div class="tabela-rolavel"><table>
<tr><th>estratégia</th><th>bolhas de desvio por instrução</th><th>CPI</th><th>tempo de 10<sup>6</sup> instruções</th></tr>
<tr><td>congelar sempre</td><td>0,15 × 2 = 0,30</td><td><b>1,40</b></td><td>1,40 × 10<sup>6</sup> × 5 ns = <b>7,00 ms</b></td></tr>
<tr><td>prever não tomado</td><td>0,15 × 0,6 × 2 = 0,18</td><td><b>1,28</b></td><td><b>6,40 ms</b></td></tr>
<tr><td>preditor 90%</td><td>0,15 × 0,1 × 2 = 0,03</td><td><b>1,13</b></td><td><b>5,65 ms</b></td></tr>
</table></div>
<p>Speedup do preditor sobre congelar: 1,40 / 1,13 ≈ <b>1,24</b>. Na fórmula entra a taxa de <b>erro</b> (0,1), não a de acerto.</p>
<p><b>3.</b> <b>1 bit</b> (guarda só o último resultado): erra na saída (previu tomado, foi não tomado) e erra de novo na
primeira volta da execução seguinte (agora prevê não tomado): <b>2 erros</b> em 10, 80% de acerto. <b>2 bits</b>: na saída
cai de "fortemente tomado" para "fracamente tomado", mas continua prevendo tomado; na volta seguinte acerta e volta a
"fortemente": <b>1 erro</b> em 10, 90%.</p>
<p><b>4.</b> Não. O CPI é uma <b>média</b>; segurança exige o <b>pior caso</b>: todos os desvios mal previstos, faltas na
cache, interrupções no meio. O tempo de reação deve ser calculado (ou medido) no pior caso, e o caminho da cortina de luz
deve ser o mais curto e previsível possível: interrupção de alta prioridade, código em memória de acesso previsível e, em
geral, um circuito de segurança em hardware que corta o motor independentemente do software.</p>`,
      rubrica: [
        { criterio: 'Classifica (i) dados, (ii) controle, (iii) estrutural.', pontos: 0.5 },
        { criterio: 'CPIs 1,40, 1,28 e 1,13 (com 0,10 de bolhas de load e taxa de erro, não de acerto).', pontos: 1.25 },
        { criterio: 'Converte para tempo com 5 ns: 7,00 ms, 6,40 ms e 5,65 ms.', pontos: 0.5 },
        { criterio: 'Preditor de 1 bit: 2 erros por execução; de 2 bits: 1 erro, explicando a histerese.', pontos: 0.75 },
        { criterio: 'Explica que segurança exige pior caso, não CPI médio, e cita como garantir.', pontos: 0.5 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O computador da célula manda cada comando compilado ao controlador do braço numa linha de texto pela UART (9600 bps,
8N1), no formato <code>$CORPO*CS\\n</code>, em que CS são dois dígitos hexadecimais com o XOR de todos os bytes do CORPO (entre
<code>$</code> e <code>*</code>). Exemplo: <code>$MOV,X,120*3F\\n</code>.</p>
<ol>
<li>Confira o checksum do exemplo. Quanto tempo a linha leva na serial?</li>
<li>Por ruído, o controlador recebe <code>$MOV,X,12O*3F\\n</code> (a letra O no lugar do zero). O erro é detectado? E se
chegasse <code>$MOV,X,210*3F\\n</code>? Calcule e comente o que isso diz sobre o XOR.</li>
<li>Descreva a máquina de estados que o firmware usa para receber as linhas, incluindo o que fazer com lixo antes do
<code>$</code>, com linha longa demais e com checksum errado.</li>
<li>Por que o controlador deve responder a cada linha (ACK/NAK) e o que fazer se a resposta não vier?</li>
</ol>`,
      esperado: `<p><b>1.</b> XOR dos bytes de <code>MOV,X,120</code>: M 0x4D ⊕ O 0x4F ⊕ V 0x56 ⊕ , 0x2C ⊕ X 0x58 ⊕ , 0x2C ⊕ 1 0x31 ⊕
2 0x32 ⊕ 0 0x30 = <b>0x3F</b>: confere. A linha tem 14 bytes (<code>$</code> + 9 do corpo + <code>*</code> + 2 do CS +
<code>\\n</code>) → 14 × 10 = 140 bits → 140 / 9600 ≈ <b>14,6 ms</b>.</p>
<p><b>2.</b> <code>MOV,X,12O</code>: trocar 0x30 por 0x4F muda o XOR para <b>0x40</b> ≠ 0x3F → <b>detectado</b>, linha
descartada. <code>MOV,X,210</code>: os mesmos bytes em outra ordem; como o XOR é comutativo, dá <b>0x3F</b> de novo → o erro
<b>passa</b>, e o braço iria a 210 em vez de 120. O XOR detecta qualquer erro de um bit, mas não detecta troca de posição de
bytes nem dois erros que se cancelam no mesmo bit. Para comando de movimento perto de pessoas, um CRC (ex.: CRC-16) é a
escolha mais segura, somado a limites de faixa no controlador (rejeitar posição fora da área de trabalho).</p>
<p><b>3.</b> Estados: <b>ESPERA_INICIO</b> (descarta tudo até chegar <code>$</code>; isso ressincroniza depois de lixo ou de
uma linha cortada); <b>CORPO</b> (acumula bytes num buffer e calcula o XOR; ao ver <code>*</code> vai para CS; se o buffer
encher, descarta e volta a ESPERA_INICIO; se chegar <code>$</code> no meio, recomeça); <b>CS1</b> e <b>CS2</b> (lê dois dígitos
hexadecimais; caractere não hexadecimal = linha inválida); <b>FIM</b> (espera <code>\\n</code>; então compara o CS recebido com
o calculado: igual → interpreta o comando; diferente → descarta e responde NAK). O laço lê os bytes disponíveis sem bloquear
(sem <code>delay()</code>), para continuar atendendo a cortina de luz.</p>
<p><b>4.</b> O checksum só faz o receptor <b>descartar</b> a linha ruim; o transmissor não sabe disso. Com ACK/NAK (por exemplo
<code>$ACK,381*CS</code> com o número do comando), o computador da célula reenvia em caso de NAK ou de <b>timeout</b> (sem
resposta em, digamos, 50 ms, mais que o dobro do tempo de ida e volta). Com o número de sequência, um reenvio de comando que
já tinha sido executado (o ACK é que se perdeu) é reconhecido e não é executado duas vezes. Depois de algumas falhas
seguidas, a célula para o braço em estado seguro e avisa o operador.</p>`,
      rubrica: [
        { criterio: 'Confere 0x3F e calcula 14 bytes × 10 bits / 9600 ≈ 14,6 ms.', pontos: 0.75 },
        { criterio: 'Mostra que 12O dá 0x40 (detectado) e 210 dá 0x3F (não detectado), concluindo que o XOR não pega troca de ordem; sugere CRC/validação de faixa.', pontos: 1 },
        { criterio: 'Máquina de estados que ressincroniza no $, limita o tamanho do buffer, confere o CS no fim e não bloqueia o laço.', pontos: 0.75 },
        { criterio: 'ACK/NAK com timeout e número de sequência para reenvio sem execução duplicada (e estado seguro após falhas).', pontos: 0.5 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-11',
  titulo: 'Casa: o lembrete de remédio de quem mora sozinha',
  temas: ['código de 3 endereços com desvios', 'blocos básicos', 'produtor-consumidor', 'condição de corrida', 'BLE advertising', 'consumo de bateria'],
  contexto: `<p>Dona Lúcia, 82 anos, mora sozinha. A filha instalou em casa um <b>hub</b> (um computador pequeno com Linux) que controla um
porta-comprimidos com sensor na tampa e recebe, por BLE, os sinais de um <b>pingente detector de queda</b> que ela usa no
pescoço. As regras do hub são escritas numa pequena linguagem e compiladas para um código intermediário. A regra do remédio
da manhã é:</p>
<pre><code>tentativas = 0;
enquanto (tomou == 0 e tentativas &lt; 3) {
    tocar(lembrete);
    esperar(300);                 // segundos
    tentativas = tentativas + 1;
}
se (tomou == 0) { avisar(filha); }</code></pre>
<p>A variável <code>tomou</code> é posta em 1 por <b>outra thread</b> do hub, quando o sensor da tampa detecta a abertura. No hub,
uma thread de rádio recebe os eventos BLE e os coloca numa fila de 8 posições, de onde uma thread de regras os retira.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<ol>
<li>Gere o código de 3 endereços da regra, com temporários <code>_TEMP</code>, rótulos e desvios no formato
<code>if x goto L</code>, <code>ifFalse x goto L</code> e <code>goto L</code>. Traduza o <code>e</code> em curto-circuito.</li>
<li>Divida o código em blocos básicos (diga quais instruções são líderes) e dê as arestas do grafo de fluxo de controle.</li>
<li>Simule: Dona Lúcia abre a tampa durante a segunda espera. Quantos lembretes tocam e a filha é avisada? E se ela nunca abrir?</li>
<li>Um otimizador percebe que nenhuma instrução do laço escreve em <code>tomou</code> e lê a variável uma vez só, antes do laço.
O que muda no comportamento? O que o compilador precisa saber sobre <code>tomou</code>?</li>
</ol>`,
      esperado: `<p><b>1.</b> (Nos slides, o gerador transpila o <code>if</code> para um <code>if</code> de Python; aqui, como num bytecode,
o controle de fluxo vira desvios para rótulos.)</p>
<pre><code>        tentativas = 0
L1:     _TEMP1 = tomou == 0
        ifFalse _TEMP1 goto L2       # curto-circuito: se o 1º falha, nem testa o 2º
        _TEMP2 = tentativas &lt; 3
        ifFalse _TEMP2 goto L2
        call tocar, lembrete
        call esperar, 300
        _TEMP3 = tentativas + 1
        tentativas = _TEMP3
        goto L1
L2:     _TEMP4 = tomou == 0
        ifFalse _TEMP4 goto L3
        call avisar, filha
L3:     (fim)</code></pre>
<p><b>2.</b> Líderes: a 1ª instrução; todo alvo de desvio (L1, L2, L3); toda instrução logo depois de um desvio
(<code>_TEMP2 = …</code>, <code>call tocar</code>, <code>call avisar</code>).</p>
<div class="tabela-rolavel"><table>
<tr><th>bloco</th><th>conteúdo</th><th>sucessores</th></tr>
<tr><td>B1</td><td>tentativas = 0</td><td>B2</td></tr>
<tr><td>B2</td><td>L1: _TEMP1 = tomou == 0; ifFalse _TEMP1 goto L2</td><td>B3, B5</td></tr>
<tr><td>B3</td><td>_TEMP2 = tentativas &lt; 3; ifFalse _TEMP2 goto L2</td><td>B4, B5</td></tr>
<tr><td>B4</td><td>tocar; esperar; _TEMP3 = tentativas + 1; tentativas = _TEMP3; goto L1</td><td>B2 (aresta de volta: o laço)</td></tr>
<tr><td>B5</td><td>L2: _TEMP4 = tomou == 0; ifFalse _TEMP4 goto L3</td><td>B6, B7</td></tr>
<tr><td>B6</td><td>call avisar, filha</td><td>B7</td></tr>
<tr><td>B7</td><td>L3: fim</td><td>–</td></tr>
</table></div>
<p><b>3.</b> 1ª volta: tomou = 0, tentativas = 0 → toca, espera, tentativas = 1. 2ª volta: toca, e durante a espera tomou vira 1;
tentativas = 2. Em L1, <code>tomou == 0</code> é falso → L2; lá, falso de novo → L3. <b>2 lembretes</b>, filha <b>não</b> é
avisada. Se ela nunca abrir: 3 lembretes (tentativas 0, 1, 2), o teste <code>tentativas &lt; 3</code> falha com 3 e a filha é
avisada depois de 3 × 300 s = <b>15 min</b>.</p>
<p><b>4.</b> Lendo <code>tomou</code> uma vez só, o laço nunca vê a tampa aberta: tocaria os 3 lembretes e <b>avisaria a filha
mesmo com o remédio tomado</b> (alarme falso). A otimização seria correta num programa de uma thread só, mas aqui
<code>tomou</code> é escrita por outra thread. O compilador precisa saber que a variável é compartilhada (em C,
<code>volatile</code> ou, melhor, acesso atômico/sincronizado) para reler a memória a cada teste.</p>`,
      rubrica: [
        { criterio: 'Código de 3 endereços com rótulos, teste no topo do laço, curto-circuito do "e" (dois ifFalse para L2), incremento via _TEMP e goto de volta.', pontos: 1.25 },
        { criterio: 'Líderes e blocos básicos corretos, com as arestas do grafo (incluindo a aresta de volta B4 → B2).', pontos: 1 },
        { criterio: 'Simulação: 2 lembretes e sem aviso; sem abrir, 3 lembretes e aviso após 15 min.', pontos: 0.5 },
        { criterio: 'Explica que a otimização faz o laço ignorar a outra thread (alarme falso) e que a variável precisa ser marcada como compartilhada (volatile/atômica).', pontos: 0.75 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>A thread de rádio (produtora) põe eventos na fila circular de 8 posições; a thread de regras (consumidora) os tira.</p>
<ol>
<li>Escreva o pseudocódigo das duas threads com três semáforos, dando o valor inicial e o papel de cada um.</li>
<li>Um colega inverte, na produtora, a ordem dos dois DOWN (pega o mutex primeiro). Mostre a situação em que o sistema trava.</li>
<li>O hub também conta os eventos recebidos com <code>total++</code>, feito pelas duas threads de rádio (uma para o pingente e
outra para o porta-comprimidos), sem proteção. Mostre, com LOAD, ADD e STORE, como dois eventos podem virar um só no total.</li>
</ol>`,
      esperado: `<p><b>1.</b> <code>vazias = 8</code> (posições livres, semáforo contador), <code>cheias = 0</code> (eventos à espera, contador),
<code>mutex = 1</code> (exclusão mútua nos índices e na fila).</p>
<pre><code>Produtora (rádio)                 Consumidora (regras)
loop:                             loop:
  e = recebe_evento()               DOWN(cheias)     # dorme se a fila está vazia
  DOWN(vazias)  # dorme se cheia    DOWN(mutex)
  DOWN(mutex)                         e = fila[saida]; saida = (saida + 1) % 8
    fila[entrada] = e               UP(mutex)
    entrada = (entrada + 1) % 8     UP(vazias)
  UP(mutex)                         trata(e)
  UP(cheias)</code></pre>
<p><b>2.</b> Fila cheia (vazias = 0). A produtora faz DOWN(mutex) (consegue) e DOWN(vazias) (dorme, <b>segurando o mutex</b>).
A consumidora faz DOWN(cheias) (consegue) e DOWN(mutex) (dorme, porque o mutex está com a produtora). Cada uma espera algo
que só a outra libera: <b>deadlock</b>. Regra: primeiro o semáforo de condição (vazias/cheias), depois o mutex, e nunca
dormir segurando o mutex.</p>
<p><b>3.</b> Com total = 41:</p>
<pre><code>T1 (pingente)          T2 (porta-comprimidos)
LOAD r, total   (41)
                       LOAD r, total   (41)
ADD  r, 1       (42)
                       ADD  r, 1       (42)
STORE total     (42)
                       STORE total     (42)   # um evento sumiu: devia ser 43</code></pre>
<p>É uma <b>condição de corrida</b>: o resultado depende da intercalação. Correção: tornar o incremento uma região crítica
(DOWN/UP de um mutex em volta) ou usar uma instrução atômica de incremento.</p>`,
      rubrica: [
        { criterio: 'vazias = 8, cheias = 0, mutex = 1, com o papel de cada um.', pontos: 0.75 },
        { criterio: 'Pseudocódigo com DOWN(vazias)/DOWN(cheias) antes do DOWN(mutex), UPs corretos e índices circulares % 8.', pontos: 1 },
        { criterio: 'Mostra o deadlock da ordem invertida com a fila cheia (produtora dorme com o mutex, consumidora espera o mutex).', pontos: 1 },
        { criterio: 'Intercalação LOAD/ADD/STORE que perde um incremento (41 → 42 em vez de 43) e correção com mutex ou atômico.', pontos: 0.75 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O pingente funciona com uma bateria de 220 mAh. Para dizer "estou bem", ele <b>não</b> mantém conexão: só faz
<i>advertising</i> periódico. Cada evento de anúncio dura 3 ms a 8 mA; dormindo, consome 2 µA.</p>
<ol>
<li>Por que anunciar sem conectar? O que cabe num pacote de anúncio (legado) e o que você poria nele?</li>
<li>Estime a duração da bateria com intervalo de anúncio de 1 s e de 100 ms.</li>
<li>O hub deve concluir que o pingente "sumiu" (bateria acabou, Dona Lúcia saiu de casa sem ele) quando? Por que não ao primeiro
anúncio perdido?</li>
<li>Ao detectar uma queda, o pingente precisa ter certeza de que o hub recebeu o aviso e ainda mandar 100 bytes de dados do
acelerômetro. Como fazer isso em BLE? Quantas notificações os 100 bytes exigem com o MTU padrão?</li>
</ol>`,
      esperado: `<p><b>1.</b> Anunciar sem conectar (como um <i>beacon</i>) é o modo mais econômico: o rádio liga só alguns milissegundos por
intervalo, não há conexão para manter e qualquer receptor (o hub, ou um segundo hub em outro cômodo) pode ouvir. O pacote de
anúncio legado leva até <b>31 bytes</b> de dados. Exemplo, em "dados do fabricante": identificador do pingente, nível de
bateria, um contador que muda a cada anúncio (para o hub notar repetição e perda) e um bit de "queda detectada". Nada de nome
ou dado pessoal: qualquer celular por perto também recebe o anúncio.</p>
<p><b>2.</b> Corrente média = sono + pico × (duração / intervalo).</p>
<div class="box-formula">1 s: 0,002 + 8 × 0,003 / 1 = 0,026 mA → 220 / 0,026 ≈ 8.460 h ≈ <b>353 dias</b><br>
100 ms: 0,002 + 8 × 0,003 / 0,1 = 0,242 mA → 220 / 0,242 ≈ 909 h ≈ <b>38 dias</b></div>
<p>Anunciar 10 vezes mais rápido custa quase 10 vezes a bateria: o rádio domina o consumo. Para "estou bem", 1 s basta.</p>
<p><b>3.</b> Anúncios podem se perder (interferência do Wi-Fi em 2,4 GHz, o corpo de Dona Lúcia entre o pingente e o hub,
o hub ocupado varrendo outro canal) e o anúncio não tem confirmação. Concluir no primeiro perdido daria alarme falso o
tempo todo. O hub declara "sumiu" depois de várias faltas seguidas (ex.: 30 s sem nenhum anúncio com intervalo de 1 s), um
compromisso entre alarme falso e demora em perceber.</p>
<p><b>4.</b> Anúncio não tem ACK. Na queda, o pingente passa a anunciar rápido (ex.: a cada 20–50 ms) com o bit de queda, o hub
<b>conecta</b> e o aviso vai por GATT com <b>indicate</b> (o hub confirma cada indicação) ou por escrita com resposta; sem a
confirmação, o pingente insiste (e pode vibrar/apitar para pedir ajuda localmente). Os dados: com o MTU padrão cabem 20 bytes
por notificação, então 100 / 20 = <b>5 notificações</b> (ou se negocia um MTU maior).</p>`,
      rubrica: [
        { criterio: 'Justifica o advertising sem conexão (economia, vários receptores), cita o limite de 31 bytes e propõe conteúdo sem dado pessoal.', pontos: 0.75 },
        { criterio: 'Calcula 0,026 mA → ≈ 353 dias (1 s) e 0,242 mA → ≈ 38 dias (100 ms).', pontos: 1 },
        { criterio: 'Exige várias faltas seguidas antes de declarar sumiço, explicando perda de anúncio sem ACK e alarme falso.', pontos: 0.5 },
        { criterio: 'Usa conexão + indicate (ou escrita com resposta) para o aviso confirmado e calcula 5 notificações de 20 bytes.', pontos: 0.75 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-12',
  titulo: 'Educação: o monitor de CO₂ da sala de aula',
  temas: ['hierarquia de Chomsky', 'lema do bombeamento', 'autômato de pilha', 'cache de mapeamento direto', 'falta por conflito', 'I2C: START repetido e NACK'],
  contexto: `<p>Uma escola pública instalou em cada sala um monitor de CO₂: com 35 alunos (alguns com asma) e janelas fechadas, o CO₂ sobe
e indica ar mal renovado. O monitor mostra um semáforo para a professora (nesta escola: verde abaixo de 1000 ppm, amarelo de
1000 a 1500 ppm, vermelho acima de 1500 ppm; são os limiares adotados no exercício) e manda pacotes ao servidor da secretaria,
que gera relatórios por sala.</p>
<p>O monitor usa um microcontrolador com uma pequena cache de dados e lê um sensor de CO₂ por <b>I2C</b>. Cada pacote enviado
ao servidor tem a identificação da sala seguida de leituras, codificadas como símbolos: <b>c</b> (uma leitura de CO₂),
<b>t</b> (temperatura) e <b>u</b> (umidade).</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Considere as linguagens:</p>
<ul>
<li>L1: códigos de sala, uma letra maiúscula seguida de exatamente 3 dígitos (ex.: <code>B204</code>).</li>
<li>L2 = { c<sup>n</sup> t<sup>n</sup> | n ≥ 1 }: n leituras de CO₂ seguidas das n temperaturas correspondentes.</li>
<li>L3 = { c<sup>n</sup> t<sup>n</sup> u<sup>n</sup> | n ≥ 1 }: o mesmo, com as n umidades no fim.</li>
</ul>
<ol>
<li>Classifique cada uma na menor classe da hierarquia de Chomsky a que ela pertence e diga que máquina a reconhece.</li>
<li>Prove, pelo lema do bombeamento, que L2 não é regular.</li>
<li>Construa um autômato de pilha para L2 (transições no formato "lido, desempilhado → empilhado") e mostre a execução em
<code>cctt</code>.</li>
<li>O servidor precisa aceitar pacotes como os de L3. Na prática, como um compilador/validador lida com esse tipo de restrição,
sem construir uma máquina mais poderosa?</li>
</ol>`,
      esperado: `<p><b>1.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>linguagem</th><th>classe</th><th>máquina</th><th>por quê</th></tr>
<tr><td>L1</td><td><b>regular</b> (é até finita: 26 × 10<sup>3</sup> = 26.000 cadeias)</td><td>AFD</td><td>expressão regular <code>[A-Z][0-9][0-9][0-9]</code>; nada a contar além de uma posição fixa.</td></tr>
<tr><td>L2</td><td><b>livre de contexto</b>, não regular</td><td>autômato de pilha</td><td>é a a<sup>n</sup>b<sup>n</sup> dos slides: precisa contar os c, e a pilha conta.</td></tr>
<tr><td>L3</td><td><b>sensível ao contexto</b>, não livre de contexto</td><td>autômato linearmente limitado</td><td>é a a<sup>n</sup>b<sup>n</sup>c<sup>n</sup>: depois de casar c com t, a pilha esvaziou e não sobra o n para comparar com os u.</td></tr>
</table></div>
<p><b>2.</b> Suponha L2 regular, com comprimento de bombeamento p. Escolha s = c<sup>p</sup>t<sup>p</sup> ∈ L2, com |s| = 2p ≥ p.
Qualquer divisão s = xyz com |xy| ≤ p e |y| ≥ 1 tem x e y só com c: y = c<sup>k</sup>, k ≥ 1. Bombeando com i = 2:
xy<sup>2</sup>z = c<sup>p+k</sup>t<sup>p</sup>, com mais c do que t, logo ∉ L2. Contradição com o lema: <b>L2 não é regular</b>.</p>
<p><b>3.</b> M = ({q0, q1, q2, q3}, {c, t}, {C, $}, δ, q0, {q3}):</p>
<pre><code>q0 --ε, ε → $--> q1     marca o fundo da pilha
q1 --c, ε → C--> q1     empilha um C por leitura de CO₂
q1 --t, C → ε--> q2     primeira temperatura: desempilha um C
q2 --t, C → ε--> q2     cada temperatura desempilha um C
q2 --ε, $ → ε--> q3     fundo à vista: aceita (q3 final)</code></pre>
<div class="tabela-rolavel"><table>
<tr><th>passo</th><th>estado</th><th>resta na fita</th><th>pilha (topo à direita)</th><th>transição</th></tr>
<tr><td>0</td><td>q0</td><td>cctt</td><td>(vazia)</td><td>—</td></tr>
<tr><td>1</td><td>q1</td><td>cctt</td><td>$</td><td>ε, ε → $</td></tr>
<tr><td>2</td><td>q1</td><td>ctt</td><td>$ C</td><td>c, ε → C</td></tr>
<tr><td>3</td><td>q1</td><td>tt</td><td>$ C C</td><td>c, ε → C</td></tr>
<tr><td>4</td><td>q2</td><td>t</td><td>$ C</td><td>t, C → ε</td></tr>
<tr><td>5</td><td>q2</td><td>(nada)</td><td>$</td><td>t, C → ε</td></tr>
<tr><td>6</td><td>q3</td><td>(nada)</td><td>(vazia)</td><td>ε, $ → ε: fita lida, estado final, <b>aceita</b></td></tr>
</table></div>
<p><b>4.</b> Separando forma de contagem: o pacote passa a ter um cabeçalho com n (ex.: <code>B204 n=3 ccc ttt uuu</code>), a
gramática aceita qualquer quantidade de c, t e u em blocos (forma regular/livre de contexto) e a <b>análise semântica</b>
confere que os três blocos têm o tamanho declarado, contando com variáveis comuns. É o mesmo que acontece com "declarar antes de
usar": os aspectos sensíveis ao contexto ficam para a semântica, com estruturas auxiliares, e não para a gramática.</p>`,
      rubrica: [
        { criterio: 'Classifica L1 regular (AFD), L2 livre de contexto não regular (AP) e L3 sensível ao contexto não LLC, com justificativa.', pontos: 1 },
        { criterio: 'Prova pelo lema: s = cᵖtᵖ, y só com c por |xy| ≤ p, xy²z com mais c que t ∉ L2.', pontos: 1 },
        { criterio: 'AP correto (marcador $, empilha por c, desempilha por t, aceita ao ver $) e execução em cctt até o estado final.', pontos: 1 },
        { criterio: 'Propõe cabeçalho com n e checagem das contagens na análise semântica.', pontos: 0.5 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>A cache de dados do microcontrolador tem 256 B, mapeamento direto, blocos de 16 B; endereços de 32 bits. O firmware
calcula médias com o laço abaixo, em que <code>co2</code> começa em <code>0x20000000</code> e <code>temp</code> em
<code>0x20000100</code> (inteiros de 4 bytes, 64 elementos cada):</p>
<pre><code>for (i = 0; i &lt; 64; i++) {
    soma_c += co2[i];
    soma_t += temp[i];
}</code></pre>
<ol>
<li>Divida o endereço em tag, índice e deslocamento (quantos bits cada). Dê os três campos de <code>co2[1]</code> e de
<code>temp[1]</code>.</li>
<li>Quantas faltas o laço gera, e de que tipo (3 Cs)? Qual o AMAT dos acessos aos vetores, com acerto de 1 ciclo e penalidade
de 20 ciclos?</li>
<li>Proponha duas correções e calcule as faltas e o AMAT com elas.</li>
</ol>`,
      esperado: `<p><b>1.</b> Deslocamento = log₂ 16 = <b>4 bits</b>; linhas = 256 / 16 = 16 → índice de <b>4 bits</b>; tag = 32 − 4 − 4 =
<b>24 bits</b>.</p>
<ul>
<li><code>co2[1]</code> = 0x20000004: deslocamento 4, índice 0, tag 0x200000.</li>
<li><code>temp[1]</code> = 0x20000104: deslocamento 4, índice (0x104 &gt;&gt; 4) mod 16 = 0x10 mod 16 = <b>0</b>, tag 0x200001.</li>
</ul>
<p>Mesmo índice, tags diferentes: os dois vetores estão a 256 B de distância, exatamente o tamanho da cache.</p>
<p><b>2.</b> A cada volta, <code>co2[i]</code> e <code>temp[i]</code> caem na mesma linha e um expulsa o outro: <b>todos os 128
acessos faltam</b>. Só 32 delas seriam inevitáveis (<b>compulsórias</b>: o primeiro acesso a cada um dos 16 + 16 blocos);
as outras 96 são <b>faltas por conflito</b>, apesar de a cache ter 15 linhas sem uso. AMAT = 1 + 1,0 × 20 =
<b>21 ciclos</b>.</p>
<p><b>3.</b> (i) <b>Deslocar</b> <code>temp</code> em 16 B (começar em 0x20000110, com um enchimento): o bloco de
<code>temp[i]</code> cai na linha seguinte à de <code>co2[i]</code>. (ii) Cache <b>associativa de 2 vias</b>: 8 conjuntos de 2
linhas, e os dois blocos convivem. Nos dois casos sobram só as <b>faltas compulsórias</b>: cada bloco de 16 B guarda 4
inteiros, então 64 / 4 = 16 blocos por vetor → <b>32 faltas em 128 acessos (25%)</b>. AMAT = 1 + 0,25 × 20 = <b>6 ciclos</b>,
3,5 vezes melhor. (Também resolveria intercalar os dados num vetor de estruturas {co2, temp}.)</p>`,
      rubrica: [
        { criterio: 'Divide em 24 bits de tag, 4 de índice e 4 de deslocamento.', pontos: 0.5 },
        { criterio: 'Campos de co2[1] (desl. 4, índice 0, tag 0x200000) e temp[1] (desl. 4, índice 0, tag 0x200001), notando o mesmo índice.', pontos: 0.75 },
        { criterio: '128 faltas em 128 acessos, classificadas como conflito (além das compulsórias), e AMAT = 21 ciclos.', pontos: 1 },
        { criterio: 'Propõe deslocar o vetor (padding) e/ou associatividade (ou vetor de estruturas) e calcula 32 faltas (25%) e AMAT = 6 ciclos.', pontos: 1.25 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O sensor de CO₂ é escravo I2C no endereço <b>0x61</b> (100 kHz). No modelo do exercício, para ler a concentração o
mestre escreve o número do registrador (<code>0x03</code>) e depois lê 2 bytes (mais significativo primeiro), em ppm.</p>
<ol>
<li>Quais bytes de endereço vão no barramento na escrita e na leitura?</li>
<li>Descreva a transação completa, bit de ACK a bit de ACK, até o STOP. Por que usar START repetido em vez de STOP + START?
Quem dá o NACK no fim e por quê?</li>
<li>Chegaram os bytes <code>0x03</code> e <code>0x84</code>. Qual a concentração e a cor do semáforo? Quanto tempo leva a
transação (conte 9 tempos de bit por byte e 1 para cada START, START repetido e STOP)?</li>
<li>Um aluno esbarra no fio e o sensor desconecta. Como o firmware percebe, e o que o semáforo deve mostrar?</li>
</ol>`,
      esperado: `<p><b>1.</b> Byte de endereço = (endereço de 7 bits &lt;&lt; 1) | R/W. Escrita: (0x61 &lt;&lt; 1) | 0 = <b>0xC2</b>. Leitura:
(0x61 &lt;&lt; 1) | 1 = <b>0xC3</b>.</p>
<p><b>2.</b></p>
<pre><code>START · 0xC2 · ACK(sensor) · 0x03 · ACK(sensor)
START repetido · 0xC3 · ACK(sensor)
byte alto (sensor envia) · ACK(mestre) · byte baixo (sensor envia) · NACK(mestre) · STOP</code></pre>
<p>O START repetido emenda "escolher o registrador" e "ler" numa transação só, <b>sem soltar o barramento</b>: outro mestre não
entra no meio e o sensor não perde o contexto do registrador escolhido. Na leitura, quem recebe é que confirma: o mestre dá ACK
para pedir mais um byte e <b>NACK no último</b>, avisando o sensor para parar de mandar e liberar o SDA para o STOP.</p>
<p><b>3.</b> (0x03 &lt;&lt; 8) | 0x84 = 0x0384 = <b>900 ppm</b> → <b>verde</b> (abaixo de 1000). Tempo: 5 bytes × 9 = 45 tempos de
bit + 3 (START, START repetido, STOP) = 48 × 10 µs = <b>0,48 ms</b>.</p>
<p><b>4.</b> Com o sensor desconectado, ninguém puxa o SDA no 9º pulso depois do byte de endereço: o mestre vê <b>NACK</b> (no
Arduino, <code>Wire.endTransmission()</code> devolve um código de erro diferente de 0, ou <code>requestFrom()</code> devolve
0 bytes). O firmware não pode reaproveitar a última leitura nem mostrar "verde": deve indicar <b>falha do sensor</b> (por
exemplo, semáforo apagado ou piscando com mensagem de erro) e avisar a secretaria, porque um "ar bom" falso numa sala com
alunos asmáticos é pior do que nenhum indicador. Também deve tentar reler periodicamente.</p>`,
      rubrica: [
        { criterio: 'Calcula 0xC2 (escrita) e 0xC3 (leitura).', pontos: 0.5 },
        { criterio: 'Sequência START, 0xC2, ACK, 0x03, ACK, START repetido, 0xC3, ACK, dados com ACK/NACK do mestre e STOP; explica o START repetido e o NACK final.', pontos: 1 },
        { criterio: 'Obtém 900 ppm (verde) e 48 tempos de bit = 0,48 ms.', pontos: 0.75 },
        { criterio: 'Detecta o NACK no endereço e mostra estado de falha (não a última leitura nem "verde").', pontos: 0.75 }
      ]
    }
  ]
});
