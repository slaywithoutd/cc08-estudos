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
  temas: ['análise léxica', 'AFD de tokens', 'IC × CPI × T', 'Lei de Amdahl', 'serial 8N1 e baud', 'resposta OK/ERR'],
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
      enunciado: `<p>A IDE envia ao módulo, pela serial do cabo USB, um quadro com 4 bytes de cabeçalho, os 148 bytes do bytecode
(37 × 4) e 2 bytes de fim, no formato <b>8N1</b>. O módulo responde com uma linha de texto: <code>OK GRAVADA</code> ou
<code>ERR</code> seguido do motivo.</p>
<ol>
<li>A serial transmite 2 símbolos diferentes (0 e 1). A 115200 baud, quantos bits por segundo passam? E se o sinal tivesse 4
símbolos diferentes, na mesma taxa de baud?</li>
<li>O que significa 8N1? Quantos bits vão no fio para cada byte?</li>
<li>Quanto tempo leva o quadro a 9600 baud? E a 115200 baud?</li>
<li>A IDE abriu a porta a 115200 e o firmware tem <code>Serial.begin(9600)</code>. O que acontece?</li>
<li>Para que serve a resposta <code>OK</code>/<code>ERR</code> do módulo? O que a IDE deve fazer se nenhuma resposta chegar?</li>
</ol>`,
      esperado: `<p><b>1.</b> bps = baud × log₂(M). Com M = 2, log₂ 2 = 1: <b>115200 bps</b> (bps = baud). Com M = 4, log₂ 4 = 2:
115200 × 2 = <b>230400 bps</b>, porque cada símbolo carrega 2 bits.</p>
<p><b>2.</b> 8 bits de dados, sem paridade (N) e 1 bit de parada. Somando o bit de início: 1 + 8 + 1 = <b>10 bits no fio por
byte</b>. Por isso bytes por segundo = baud ÷ 10.</p>
<p><b>3.</b> 4 + 148 + 2 = <b>154 bytes</b>. A 9600 baud passam 960 bytes/s: 154 ÷ 960 ≈ <b>0,16 s (160 ms)</b>. A 115200 baud
passam 11.520 bytes/s: 154 ÷ 11.520 ≈ <b>13,4 ms</b>. Para uma rotina que a terapeuta envia de vez em quando, as duas taxas
servem; 115200 só deixa a IDE mais rápida.</p>
<p><b>4.</b> Os dois lados precisam usar a <b>mesma taxa</b>: cada um mede a duração de cada bit pela sua própria taxa. Com
115200 de um lado e 9600 do outro, o módulo lê os bits nos instantes errados, os bytes chegam trocados (lixo) e o quadro não é
reconhecido: o módulo responde <code>ERR</code> ou não responde. A correção é usar o mesmo valor no <code>open</code> da IDE e
no <code>Serial.begin</code>.</p>
<p><b>5.</b> É o protocolo de comando e resposta: a IDE só mostra "rotina gravada" depois do <code>OK</code>. Com
<code>ERR</code>, mostra o motivo e a terapeuta pode reenviar. Se nada chegar dentro de um tempo limite (por exemplo 2 s, bem
mais que os 160 ms do quadro), a IDE avisa que o envio falhou e <b>não</b> marca a rotina como gravada: sem resposta, ela não
sabe se o módulo recebeu.</p>`,
      rubrica: [
        { criterio: 'Aplica bps = baud × log₂(M): 115200 bps com 2 símbolos e 230400 bps com 4; explica 8N1 com 10 bits no fio por byte.', pontos: 0.75 },
        { criterio: 'Calcula 154 bytes, ≈ 160 ms a 9600 baud (960 bytes/s) e ≈ 13,4 ms a 115200 baud (11.520 bytes/s).', pontos: 1 },
        { criterio: 'Explica que taxas diferentes fazem os bytes chegarem errados e que os dois lados precisam da mesma taxa.', pontos: 0.5 },
        { criterio: 'Usa a resposta OK/ERR para confirmar a gravação e trata a falta de resposta (tempo limite) como falha, sem marcar a rotina como gravada.', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-02',
  titulo: 'TAPI: blocos de repetição, semáforos do módulo e escalada com millis()',
  temas: ['GLC', 'derivação', 'linguagem não regular', 'semáforos', 'DOWN com prazo', 'millis() sem delay'],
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
momento, tudo apaga e o módulo manda <code>OK</code>. Depois explique o que aconteceria com o botão se o pisca fosse feito
com <code>delay(500)</code> e por que, no seu código, piscar, contar o tempo e ler o botão parecem acontecer ao mesmo tempo.</p>`,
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
  unsigned long decorrido = agora - inicioPasso;   // tempo desde o início do passo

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
<p><b>Com <code>delay(500)</code>:</b> o processador fica parado dentro do <code>loop()</code> durante o delay. O botão só é
lido entre um delay e outro, uma vez a cada 500 ms; um aperto curto que começa e termina dentro desse intervalo não é visto, e
o passo não termina. É a versão <b>bloqueante</b>: enquanto espera, ninguém olha o botão.</p>
<p><b>Por que parece simultâneo:</b> cada tarefa (ler o botão, conferir 60 s e 120 s, piscar) só confere "já deu a hora?" com
<code>millis()</code>, faz um pouco e devolve o controle ao <code>loop()</code>. Sem <code>delay()</code> e sem laço de espera,
o <code>loop()</code> roda muitas vezes por segundo, então as tarefas se revezam tão rápido que parecem acontecer ao mesmo
tempo. É a versão <b>não bloqueante</b>, organizada como uma máquina de estados.</p>`,
      rubrica: [
        { criterio: 'Não usa delay(): controla o tempo com millis(), comparando agora − início com o intervalo.', pontos: 1 },
        { criterio: 'Máquina de estados com as transições de 60 s e 120 s e parada ao apertar o botão em qualquer estado (lendo LOW por causa do pull-up).', pontos: 1 },
        { criterio: 'Pisca o LED com período próprio (500 ms) sem travar a leitura do botão.', pontos: 0.5 },
        { criterio: 'Explica que com delay() o botão fica sem leitura e um aperto curto se perde, e que no loop com tarefas curtas elas parecem simultâneas.', pontos: 0.5 }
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
usuário, abre a 115200 baud, envia o bytecode (um <code>Uint8Array</code>) e espera a linha de resposta, devolvendo
<code>true</code> se ela for <code>OK</code>. Explique: (1) o que a página precisa conferir antes e o que
<code>requestPort()</code> faz; (2) por que a resposta precisa ser acumulada até o <code>\\n</code>; (3) por que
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
      if (i >= 0) return buffer.slice(0, i).trim() === 'OK';   // trim tira o \\r do println
    }
  } finally {
    await leitor.cancel();
    await fimDoPipe.catch(() => {});
    await porta.close();
  }
}

document.querySelector('#enviar').addEventListener('click', () => {
  if (!('serial' in navigator)) { mostrar('Use Chrome ou Edge no desktop'); return; }
  enviarRotina(bytecode)
    .then(ok => mostrar(ok ? 'Rotina gravada' : 'O módulo recusou a rotina'))
    .catch(erro => mostrar('Falha na serial: ' + erro.message));
});</code></pre>
<p><b>1.</b> A Web Serial API só existe em alguns navegadores (os baseados no Chromium, como Chrome e Edge). A página confere
<code>'serial' in navigator</code> e, se não existir, pede para usar Chrome ou Edge. <code>requestPort()</code> abre o
<b>seletor de portas</b> do navegador: o usuário escolhe a porta do Arduino, por isso a chamada fica no clique do botão.
Depois de escolhida, a porta é aberta com o <b>mesmo baudRate</b> do <code>Serial.begin</code> do firmware.</p>
<p><b>2.</b> A serial entrega bytes em pedaços que não respeitam as mensagens: <code>read()</code> pode devolver
<code>"O"</code> e, na volta seguinte, <code>"K\\r\\n"</code>. Por isso a página junta os pedaços no buffer e só interpreta
quando chega o delimitador <code>\\n</code>.</p>
<p><b>3.</b> Cada <code>await</code> espera uma Promise. Enquanto ela não resolve, só a função assíncrona fica suspensa; a
página continua tratando cliques e desenhando a tela. Quando os dados chegam, a Promise resolve e a função continua da linha
seguinte. Erros (usuário fechou o seletor sem escolher, porta ocupada) rejeitam a Promise e caem no <code>.catch</code>.</p>`,
      rubrica: [
        { criterio: 'Confere o suporte (\'serial\' in navigator → Chrome/Edge), chama requestPort() no clique (seletor de portas) e abre com o mesmo baudRate do Serial.begin.', pontos: 0.75 },
        { criterio: 'Envia os bytes com getWriter()/write() e libera o writer.', pontos: 0.5 },
        { criterio: 'Lê com laço await reader.read() acumulando em buffer até "\\n", reconhecendo que a resposta pode chegar em pedaços.', pontos: 1 },
        { criterio: 'Explica que o await suspende só a função assíncrona (Promise) sem travar a página, e trata erro com try/catch ou .catch.', pontos: 0.75 }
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
  temas: ['análise semântica', 'tabela de símbolos', 'deadlock', 'condições de Coffman', 'UART × I2C × SPI'],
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
      enunciado: `<p>A equipe compara UART, I2C e SPI para ligar os 4 expansores de I/O ao Arduino Uno. A serial do Uno (a
do cabo USB) já é usada para receber as rotinas da IDE.</p>
<ol>
<li>Para cada interface, diga quantos fios de sinal ela usa e se é síncrona ou assíncrona, explicando a diferença.</li>
<li>Quantos pinos do Uno os 4 expansores ocupariam em cada interface?</li>
<li>Escolha uma interface e justifique com os dados do cenário.</li>
<li>Um colega propõe UART "porque é a mesma comunicação que a IDE já usa". Você concorda ou discorda? Justifique.</li>
</ol>`,
      esperado: `<p><b>1.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>interface</th><th>fios de sinal</th><th>tipo</th><th>uso típico</th></tr>
<tr><td>UART</td><td>2: Tx e Rx (cruzados), mais o GND</td><td><b>assíncrona</b>: não há fio de clock; os dois lados combinam a taxa (baud)</td><td>ligar duas placas, ou placa e computador</td></tr>
<tr><td>I2C</td><td>2: SDA (dados) e SCL (clock)</td><td><b>síncrona</b>: o clock vai num fio, gerado pelo mestre</td><td>vários sensores e expansores lentos no mesmo par de fios, cada um com seu endereço</td></tr>
<tr><td>SPI</td><td>4: SCK (clock), MOSI, MISO e CS (seleção)</td><td><b>síncrona</b></td><td>periféricos rápidos (display, cartão SD, o rádio nRF24L01)</td></tr>
</table></div>
<p><b>2.</b> <b>UART:</b> liga só dois lados (ponto a ponto), então 2 pinos por expansor = <b>8 pinos</b>. <b>I2C:</b>
<b>2 pinos</b> para todos, pois os 4 dividem SDA e SCL e são escolhidos pelo endereço. <b>SPI:</b> SCK, MOSI e MISO são
divididos, mas cada expansor precisa do seu CS: 3 + 4 = <b>7 pinos</b>.</p>
<p><b>3.</b> <b>I2C</b>: usa 2 pinos para os 4 expansores, cada um responde pelo seu endereço, botões e LEDs pedem pouca
velocidade e a distância é curta (mesma placa, menos de 30 cm). SPI só valeria a pena se fosse preciso muita velocidade, e
custaria 7 pinos.</p>
<p><b>4.</b> <b>Discordo.</b> A UART é ponto a ponto: cada expansor precisaria de um par Tx/Rx próprio (8 pinos). E a serial
do Uno já está ocupada com a IDE: ligar os expansores nela misturaria os bytes das rotinas com os dos expansores. Ser "a mesma
comunicação" não a torna adequada para um barramento com vários dispositivos.</p>`,
      rubrica: [
        { criterio: 'Dá os fios de sinal (UART 2, I2C 2, SPI 4) e classifica UART como assíncrona e I2C/SPI como síncronas (clock num fio).', pontos: 0.75 },
        { criterio: 'Conta os pinos: UART 8, I2C 2, SPI 3 + 4 CS = 7.', pontos: 0.75 },
        { criterio: 'Escolhe I2C (ou outra opção com argumento coerente) usando pinos, endereço, velocidade e distância do cenário.', pontos: 0.75 },
        { criterio: 'Discorda da UART: ponto a ponto e serial já ocupada pela IDE.', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-05',
  titulo: 'TAPI: tempo calculado, tarefas que dividem o processador e o aviso como evento na serial',
  temas: ['AST', 'notação polonesa reversa', 'código de 3 endereços', 'escalonamento circular', 'tempo real', 'comando, resposta e evento'],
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
      enunciado: `<p>O módulo (o Arduino) e a ponte ESP32 conversam por um cabo serial a 115200 baud, com um protocolo de texto:
uma mensagem por linha terminada em <code>\\n</code>, letras maiúsculas e argumentos separados por espaço. Toda resposta começa
com <code>OK</code> ou <code>ERR</code>; mensagens que o módulo manda sem ter sido perguntado começam com <code>READY</code> ou
<code>EVT</code>.</p>
<ol>
<li>Escreva a mensagem e diga se é <b>comando</b>, <b>resposta</b> ou <b>evento</b>: (i) a ponte pergunta o estado da rotina;
(ii) o módulo responde que está no passo 2, com alerta no nível 1; (iii) o módulo acabou de ligar; (iv) deu 120 s sem o botão no
passo da calça; (v) a ponte manda <code>BATERIA</code>, que o firmware não conhece.</li>
<li>Um colega propõe tirar os eventos: a ponte mandaria <code>STATUS</code> a cada 1 s e descobriria o aviso dos 120 s pela
resposta. Numa rotina de 10 min, quantas linhas essa solução gera no cabo, e quanto o aviso pode atrasar? Você concorda ou
discorda?</li>
<li>O módulo manda o aviso com <code>Serial.println("EVT AVISO CALCA")</code>. Quantos bytes vão no cabo e quanto tempo isso
leva?</li>
</ol>`,
      esperado: `<p><b>1.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>situação</th><th>mensagem</th><th>tipo</th></tr>
<tr><td>(i) ponte pergunta o estado</td><td><code>STATUS</code></td><td>comando</td></tr>
<tr><td>(ii) módulo responde</td><td><code>OK STATUS 2 1</code></td><td>resposta</td></tr>
<tr><td>(iii) módulo ligou</td><td><code>READY TAPI</code></td><td>evento (ninguém perguntou)</td></tr>
<tr><td>(iv) 120 s sem botão</td><td><code>EVT AVISO CALCA</code></td><td>evento</td></tr>
<tr><td>(v) comando desconhecido</td><td><code>ERR COMANDO_DESCONHECIDO</code></td><td>resposta</td></tr>
</table></div>
<p><b>2.</b> 10 min = 600 s: 600 comandos <code>STATUS</code> + 600 respostas = <b>1200 linhas</b>, quase todas repetindo o
mesmo estado, e o aviso pode chegar com até <b>1 s</b> de atraso (a ponte só descobre na pergunta seguinte). Com evento, o
módulo manda <b>uma linha</b> no instante em que o aviso acontece, e nada quando nada muda. <b>Discordo:</b> o aviso é a
mensagem mais importante do sistema; o evento existe justamente para o módulo avisar sem esperar ser perguntado.</p>
<p><b>3.</b> "EVT AVISO CALCA" tem 15 caracteres, e o <code>println</code> acrescenta <code>\\r\\n</code>: <b>17 bytes</b>.
Em 8N1 são 10 bits por byte, então a 115200 baud passam 11.520 bytes/s: 17 ÷ 11.520 ≈ <b>1,48 ms</b>. É desprezível perto dos
120 s da escalada.</p>`,
      rubrica: [
        { criterio: 'Escreve e classifica as 5 mensagens: STATUS (comando), OK ... (resposta), READY (evento), EVT AVISO (evento), ERR COMANDO_DESCONHECIDO (resposta). 0,25 cada.', pontos: 1.25 },
        { criterio: 'Conta 1200 linhas no polling e atraso de até 1 s, contra uma linha na hora com o evento, e discorda justificando.', pontos: 1 },
        { criterio: 'Conta 17 bytes (com \\r\\n) e calcula ≈ 1,48 ms a 115200 baud.', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-06',
  titulo: 'TAPI: gerando o bytecode, a cache da flash e o TAPI como sistema ciberfísico',
  temas: ['geração de código', 'rótulos e duas passadas', 'AMAT', 'XIP e SRAM', 'sistema embarcado × CPS', 'sensores × atuadores'],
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
      enunciado: `<p>Na apresentação do TAPI, um avaliador diz: "isso é só um sistema embarcado: um microcontrolador que acende
luzes".</p>
<ol>
<li>Diferencie sistema embarcado de sistema ciberfísico (CPS). Você concorda com o avaliador? Justifique com o TAPI.</li>
<li>Classifique como sensor ou atuador: o botão de cada dispositivo de peça, a luz, o som, e um sensor de força resistivo (FSR)
que a equipe quer pôr sob a peça para saber se ela foi tirada do lugar.</li>
<li>Para cada particularidade de um CPS (o tempo de resposta importa; os itens ficam distribuídos e expostos; a rede sofre
interferência do ambiente), dê um exemplo no TAPI e uma medida.</li>
<li>Escolha um par de requisitos contraditórios (alto desempenho × baixa energia, ou alta conectividade × segurança e
privacidade), mostre onde ele aparece no TAPI e que decisão você tomaria.</li>
</ol>`,
      esperado: `<p><b>1.</b> Um <b>sistema embarcado</b> é um sistema computacional (CPU, memória, interfaces) ligado a um sistema
físico por <b>sensores</b> (do físico para a entrada) e <b>atuadores</b> (da saída para o físico). Um <b>CPS</b> junta vários
módulos desses, cada um com seus sensores e atuadores, ligados por uma rede, e depende da integração contínua entre a parte
computacional e a parte física (CPS = sistema embarcado + ambiente físico). <b>Discordo</b> do avaliador: o módulo RP2040
sozinho é um sistema embarcado, mas o TAPI tem os dispositivos espalhados nas peças, o app do cuidador por rádio, e o seu
funcionamento depende do mundo físico: a pessoa pega a peça, aperta o botão, e só então a rotina avança.</p>
<p><b>2.</b> Botão: <b>sensor</b>. Luz: <b>atuador</b>. Som (buzzer): <b>atuador</b>. FSR: <b>sensor</b> (lê a pressão da peça
e vira um sinal de entrada).</p>
<p><b>3.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>particularidade</th><th>no TAPI</th><th>medida</th></tr>
<tr><td>tempo importa</td><td>a escalada precisa acontecer aos 60 s e aos 120 s, e um aperto curto do botão não pode ser perdido</td><td>firmware não bloqueante (tarefas curtas no laço, sem <code>delay()</code>) e conferir o tempo com o relógio da placa</td></tr>
<tr><td>distribuído e exposto</td><td>dispositivos espalhados pelo quarto; alguém pode mandar ao módulo uma rotina ou um comando de cancelar que não veio da terapeuta</td><td>aceitar comandos só de quem foi autorizado e verificar a rotina antes de rodar</td></tr>
<tr><td>interferência</td><td>o rádio de 2,4 GHz divide o ar com o Wi-Fi da casa e o micro-ondas</td><td>confirmar as mensagens importantes (o aviso) e repetir se a confirmação não vier; a rotina continua no módulo mesmo se o app cair</td></tr>
</table></div>
<p><b>4.</b> Exemplo: <b>alta conectividade × segurança e privacidade</b>. Mandar tudo ao app (horários, demoras, cada aperto)
ajuda o cuidador, mas expõe dado de saúde da pessoa. Decisão: enviar só o necessário (passo atual e aviso), sem nome. Outro
exemplo: <b>alto desempenho × baixa energia</b> nos dispositivos de peça a bateria: o rádio ligado o tempo todo responde mais
rápido e gasta a bateria; decisão: rádio ligado só para eventos.</p>`,
      rubrica: [
        { criterio: 'Diferencia sistema embarcado (computador + sensores e atuadores) de CPS (vários módulos em rede + integração com o físico) e discorda do avaliador com elementos do TAPI.', pontos: 0.75 },
        { criterio: 'Botão e FSR = sensores; luz e som = atuadores, justificando pelo sentido (do físico para a entrada × da saída para o físico).', pontos: 0.75 },
        { criterio: 'Aplica as três particularidades (tempo, distribuído e exposto, interferência) com exemplo e medida coerentes (0,5 cada).', pontos: 1.5 },
        { criterio: 'Mostra um par de requisitos contraditórios no TAPI e toma uma decisão justificada.', pontos: 0.5 }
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
  temas: ['erro léxico × sintático × semântico', 'tabela de símbolos', 'polling × interrupção × DMA', 'monitor serial com Web Serial', 'linhas em pedaços'],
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
      enunciado: `<p>O terminal de enfermagem é uma página web que fala com a bomba pelo cabo USB (Web Serial). A bomba responde
<code>OK ...</code> ou <code>ERR ...</code> e manda eventos como <code>EVT BOLHA</code>, sempre com <code>Serial.println</code>.
Laço de leitura da página:</p>
<pre><code>async function readLoop() {
  const decoder = new TextDecoder();
  let buffer = '';
  while (true) {
    const { value, done } = await reader.read();
    if (done) break;
    buffer += decoder.decode(value, { stream: true });
    const lines = buffer.split(/\\r?\\n/);
    buffer = lines.pop();
    for (const linha of lines) trataLinha(linha);
  }
  reader.releaseLock();
}</code></pre>
<ol>
<li>Três leituras seguidas devolvem os pedaços <code>"OK INF"</code>, <code>"UNDE\\r\\nEVT BO"</code> e <code>"LHA\\r\\n"</code>.
Mostre <code>lines</code> e <code>buffer</code> depois de cada leitura e quais linhas vão para <code>trataLinha</code>.</li>
<li>Para que serve <code>buffer = lines.pop()</code>? Por que separar por <code>/\\r?\\n/</code>?</li>
<li>Um colega quer trocar o laço por um <code>setInterval</code> que, a cada 1 s, pega o que chegou e trata como uma mensagem
inteira. Você concorda ou discorda?</li>
<li>O cabo USB da bomba é desconectado com a página aberta. O que a página deve fazer?</li>
</ol>`,
      esperado: `<p><b>1.</b></p>
<div class="tabela-rolavel"><table>
<tr><th>leitura</th><th>buffer antes do split</th><th>lines (depois do pop)</th><th>buffer guardado</th><th>vai para trataLinha</th></tr>
<tr><td>"OK INF"</td><td>"OK INF"</td><td>[ ]</td><td>"OK INF"</td><td>nada</td></tr>
<tr><td>"UNDE\\r\\nEVT BO"</td><td>"OK INFUNDE\\r\\nEVT BO"</td><td>["OK INFUNDE"]</td><td>"EVT BO"</td><td>OK INFUNDE</td></tr>
<tr><td>"LHA\\r\\n"</td><td>"EVT BOLHA\\r\\n"</td><td>["EVT BOLHA"]</td><td>"" (vazio)</td><td>EVT BOLHA</td></tr>
</table></div>
<p><b>2.</b> O último pedaço do <code>split</code> é o que veio depois do último fim de linha: uma linha <b>incompleta</b>
(ou vazia). O <code>pop()</code> tira esse pedaço da lista e o guarda no buffer, para ser completado na próxima leitura. A
separação usa <code>\\r?\\n</code> porque o <code>println</code> termina cada linha com <code>\\r\\n</code>; separando só por
<code>\\n</code>, cada linha ficaria com um <code>\\r</code> no fim e <code>"OK INFUNDE\\r"</code> não seria igual a
<code>"OK INFUNDE"</code>.</p>
<p><b>3.</b> <b>Discordo.</b> A serial entrega bytes em pedaços que não respeitam as mensagens. A cada 1 s a página pegaria, por
exemplo, <code>"UNDE\\r\\nEVT BO"</code>: metade de uma mensagem e o começo de outra. O <code>EVT BOLHA</code> chegaria partido
e não seria reconhecido, justamente o alarme mais importante. Só o delimitador <code>\\n</code> diz onde a mensagem termina. Além
disso, o evento esperaria até 1 s para ser tratado.</p>
<p><b>4.</b> Tratar o evento <code>disconnect</code> de <code>navigator.serial</code>: mostrar o status "Dispositivo
removido", encerrar a leitura e não mostrar a bomba como conectada ou como programada, pois a página não recebe mais respostas
nem eventos de bolha dela. Para fechar a porta de propósito, o botão Desconectar faz <code>reader.cancel()</code>, espera o
<code>readLoop</code> terminar e chama <code>port.close()</code>.</p>`,
      rubrica: [
        { criterio: 'Simula as três leituras: buffer "OK INF", depois linha OK INFUNDE com buffer "EVT BO", depois linha EVT BOLHA com buffer vazio.', pontos: 1 },
        { criterio: 'Explica que o pop guarda a linha incompleta e que o split por \\r?\\n é por causa do \\r\\n do println.', pontos: 0.75 },
        { criterio: 'Discorda do setInterval: os pedaços não respeitam as mensagens e só o \\n delimita a linha.', pontos: 0.75 },
        { criterio: 'Trata o evento disconnect (status "Dispositivo removido") e não mostra a bomba como conectada.', pontos: 0.5 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-08',
  titulo: 'Transporte: o ônibus que percebe o passageiro na porta fechada',
  temas: ['AFN → AFD', 'construção de subconjuntos', 'minimização', 'paginação', 'TLB', 'gateway nRF24L01 e IDs de módulo'],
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
      enunciado: `<p>A equipe vai usar a mesma arquitetura de um protótipo com rádio: o computador de bordo, pela USB serial,
ligado a um Arduino com nRF24L01 que serve de <b>gateway</b>; os 3 contadores de porta (Arduino + nRF24L01) falam por rádio de
2,4 GHz com o gateway.</p>
<ol>
<li>Em que trecho a comunicação é serial e em que trecho é rádio? Que interface liga o nRF24L01 ao Arduino em cada placa?</li>
<li>Cada contador tem um número próprio (ID). Um técnico gravou o mesmo firmware, com ID 2, nas portas 2 e 3. O que acontece?
Como evitar?</li>
<li>O gateway passa ao computador de bordo uma linha por mensagem, por exemplo <code>[Porta 2] ENTRADAS 57 SAIDAS 41</code>,
com até 32 bytes contando o <code>\\r\\n</code>, a 9600 baud (8N1). Quantas linhas por segundo cabem? Os 3 contadores mandando
uma linha por segundo cada cabem?</li>
<li>Por que o contador deve mandar o <b>total acumulado</b> de entradas, e não "entrou mais 1"? Relacione com uma
particularidade de sistemas ciberfísicos.</li>
</ol>`,
      esperado: `<p><b>1.</b> <b>Serial:</b> computador de bordo ⇄ gateway, pelo cabo USB. <b>Rádio:</b> gateway ⇄ contadores, pelo
nRF24L01 em 2,4 GHz, nos dois sentidos. Em cada placa, o nRF24L01 é ligado ao Arduino por <b>SPI</b>.</p>
<p><b>2.</b> Dois módulos com o mesmo número respondem juntos e atrapalham a comunicação: as mensagens das portas 2 e 3 chegam
com o mesmo ID, o computador de bordo soma as duas portas como se fossem uma, e um comando para a porta 2 é atendido pelas duas.
Para evitar: cada contador recebe um ID único na gravação (por exemplo, o número da porta), e a equipe confere a lista de IDs
pedindo ao gateway que procure os módulos e liste os que responderem.</p>
<p><b>3.</b> 8N1: 10 bits por byte, então 9600 baud = 960 bytes/s. 960 ÷ 32 = <b>30 linhas por segundo</b>. Os 3 contadores
geram 3 linhas/s = 96 bytes/s, cerca de <b>10%</b> da capacidade: cabem com folga.</p>
<p><b>4.</b> Num CPS a rede fica mais sujeita a <b>interferências do ambiente</b> (o ônibus anda por ruas cheias de Wi-Fi, a
lataria atrapalha o sinal) e mensagens se perdem ou se repetem. Com o total acumulado, se uma mensagem se perde, a próxima traz o
total certo; se chega repetida, gravar o mesmo total de novo não muda nada. Com "entrou mais 1", cada perda some com um
passageiro da contagem e cada repetição conta alguém duas vezes.</p>`,
      rubrica: [
        { criterio: 'Serial entre computador e gateway (USB), rádio entre gateway e contadores, nRF24L01 ligado ao Arduino por SPI.', pontos: 0.75 },
        { criterio: 'Explica que IDs repetidos fazem os dois módulos responderem juntos (portas misturadas) e propõe ID único por contador, conferido pela listagem do gateway.', pontos: 0.75 },
        { criterio: 'Calcula 960 bytes/s, 30 linhas/s e 3 linhas/s ≈ 10% da capacidade.', pontos: 0.75 },
        { criterio: 'Liga a interferência (perda e repetição de mensagens) ao uso do total acumulado.', pontos: 0.75 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-09',
  titulo: 'Agro: a regra de irrigação ambígua da cooperativa',
  temas: ['gramática ambígua', 'precedência e associatividade', 'escalonamento por prioridade', 'starvation e aging', 'sensores × atuadores', 'requisitos contraditórios de CPS'],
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
      enunciado: `<ol>
<li>Classifique como sensor ou atuador: umidade do solo, temperatura do ar, válvula de irrigação e o botão de alerta manual. Por
que o conjunto das 20 estufas com a sede é um sistema ciberfísico, e não só 20 sistemas embarcados?</li>
<li>A diretoria sugere tirar as regras dos controladores: cada estufa só mandaria as leituras à sede, e a sede decidiria e mandaria
abrir ou fechar a válvula. Você concorda ou discorda? Use o par de requisitos contraditórios "economia de escala (decidir tudo num
lugar central, na nuvem) × localização (decidir perto do físico)" e as particularidades de um CPS: o tempo de resposta importa,
os itens ficam distribuídos e expostos, e a rede sofre interferência do ambiente.</li>
<li>Aponte outro par de requisitos contraditórios que aparece no cenário e a decisão que você tomaria.</li>
</ol>`,
      esperado: `<p><b>1.</b> Umidade do solo e temperatura do ar: <b>sensores</b>. Válvula: <b>atuador</b>. Botão de alerta manual:
<b>sensor</b> (entrada que vem do mundo físico, o técnico). Cada controlador sozinho é um sistema embarcado; o conjunto é um
<b>CPS</b> porque vários módulos computacionais, cada um com sensores e atuadores, estão ligados por uma rede e agem juntos sobre
um sistema físico comum: a água do reservatório e as plantas.</p>
<p><b>2.</b> <b>Discordo</b> de tirar a decisão do controlador (ou concordo só em parte):</p>
<ul>
<li><b>Interferência e distribuição:</b> as estufas ficam espalhadas e a rede até a sede pode cair. Se a válvula depender de um
"fecha" vindo da sede, uma queda da rede no meio da irrigação deixa a válvula aberta e gasta a água de todos.</li>
<li><b>Tempo:</b> num dia quente a estufa não pode esperar a rede voltar para irrigar.</li>
<li><b>Exposição:</b> com tudo comandado pela rede, quem invadir a sede abre ou fecha as 20 válvulas de uma vez.</li>
<li><b>O que a sede faz bem (economia de escala):</b> ver as 20 estufas juntas e dividir a água do reservatório.</li>
</ul>
<p>Decisão: cada controlador decide localmente com suas regras e fecha a válvula sozinho quando o tempo de irrigação acaba; a sede
recebe as leituras, mostra o painel e ajusta parâmetros das regras (por exemplo, limitar quantas estufas irrigam ao mesmo
tempo).</p>
<p><b>3.</b> Exemplos: <b>alta conectividade × segurança</b> (mais acesso remoto às válvulas, mais risco de comando indevido:
decisão de exigir autorização para comandos remotos); <b>escalabilidade × confiabilidade</b> (passar de 20 para 100 estufas sem
que um ponto central derrube todas: decisão de manter as regras locais); <b>alto desempenho × baixa energia</b> (controladores
em estufas sem tomada: ler os sensores com menos frequência à noite).</p>`,
      rubrica: [
        { criterio: 'Classifica umidade, temperatura e botão como sensores e válvula como atuador, e justifica o CPS (vários módulos em rede agindo sobre o mesmo sistema físico).', pontos: 0.75 },
        { criterio: 'Discorda (ou concorda em parte) usando o par central × local e pelo menos duas particularidades (rede que cai ou sofre interferência, tempo, exposição a ataques), com uma proposta que mantém a decisão perto da válvula.', pontos: 1.5 },
        { criterio: 'Aponta outro par de requisitos contraditórios presente no cenário e uma decisão coerente.', pontos: 0.75 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-10',
  titulo: 'Indústria: o braço colaborativo que divide a bancada com o operador',
  temas: ['recursão à esquerda', 'fatoração', 'FIRST e FOLLOW', 'tabela LL(1)', 'hazard de controle', 'previsão de desvio', 'juntar pedaços até o fim de linha', 'firmware não bloqueante'],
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
      enunciado: `<p>O controlador do braço recebe os comandos compilados como linhas de texto pela serial, uma por linha
terminada em <code>\\n</code> (por exemplo <code>MOVE X 120</code>), e responde <code>OK ...</code> ou <code>ERR ...</code>.
Ao mesmo tempo, o <code>loop()</code> do firmware precisa verificar a cortina de luz.</p>
<ol>
<li>Três voltas seguidas do <code>loop()</code> encontram no buffer de entrada os pedaços <code>MOVE X 1</code>,
<code>20\\nGARRA FE</code> e <code>CHA\\n</code>. Que comandos o firmware executa e em que volta?</li>
<li>Escreva a função <code>recebeSerial()</code>, chamada a cada volta do <code>loop()</code>, usando
<code>Serial.available()</code> e <code>Serial.read()</code>, sem <code>delay()</code> e sem laço que espere a linha chegar.</li>
<li>A primeira versão do firmware usava <code>String cmd = esperaComando();</code>, que só retorna quando chega o
<code>\\n</code>. Por que isso é perigoso nesse cenário?</li>
<li>Que resposta o firmware deve dar a <code>MOVE W 10</code> (eixo que não existe) e a <code>PULA</code>? Por que responder a
toda linha?</li>
</ol>`,
      esperado: `<p><b>1.</b> Volta 1: guarda <code>"MOVE X 1"</code>, nenhum comando completo. Volta 2: completa
<code>MOVE X 120</code> ao ler o <code>\\n</code> e o <b>executa</b>; guarda <code>"GARRA FE"</code>. Volta 3: completa
<code>GARRA FECHA</code> e o <b>executa</b>. Os pedaços não respeitam as mensagens; quem separa os comandos é o delimitador.</p>
<p><b>2.</b></p>
<pre><code>String linha = "";

void recebeSerial() {
  while (Serial.available() > 0) {   // só os bytes que já chegaram
    char c = Serial.read();
    if (c == '\\n') {                  // fim da mensagem
      trataComando(linha);            // executa e responde OK ou ERR
      linha = "";
    } else if (c != '\\r') {
      linha += c;                     // linha incompleta fica guardada
    }
  }
}

void loop() {
  recebeSerial();
  verificaCortina();   // a cada volta, sem esperar a serial
  moveEixos();
}</code></pre>
<p>O <code>while</code> só consome o que já está no buffer de entrada e termina; ele não fica esperando bytes novos. A linha
incompleta continua guardada em <code>linha</code> até a próxima volta.</p>
<p><b>3.</b> É a versão <b>bloqueante</b>: enquanto o <code>\\n</code> não chega, o programa fica parado dentro de
<code>esperaComando()</code> e <code>verificaCortina()</code> não roda. Se o computador da célula demora para mandar o próximo
comando, ou uma linha chega cortada, o braço continua se movendo sem ninguém olhar a cortina de luz, com o operador ao lado.</p>
<p><b>4.</b> <code>MOVE W 10</code>: <code>ERR VALOR_INVALIDO</code>. <code>PULA</code>: <code>ERR COMANDO_DESCONHECIDO</code>.
Com uma resposta para cada linha, o computador da célula sabe se o comando foi executado (<code>OK</code>) ou recusado
(<code>ERR</code>) e só manda o próximo depois disso; se a resposta não vier dentro de um tempo limite, ele para a sequência
e avisa o operador, em vez de seguir mandando movimentos sem saber o que o braço fez.</p>`,
      rubrica: [
        { criterio: 'Executa MOVE X 120 na 2ª volta e GARRA FECHA na 3ª, guardando o pedaço incompleto entre as voltas.', pontos: 0.75 },
        { criterio: 'recebeSerial() com available()/read(), acumula até o \\n, trata o \\r, sem delay() e sem laço que espere bytes novos; loop() chama a cortina a cada volta.', pontos: 1 },
        { criterio: 'Explica que a versão bloqueante deixa a cortina de luz sem verificação enquanto espera a linha.', pontos: 0.75 },
        { criterio: 'Responde ERR VALOR_INVALIDO e ERR COMANDO_DESCONHECIDO e explica que a resposta a cada linha permite ao computador saber o que foi feito.', pontos: 0.5 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-11',
  titulo: 'Casa: o lembrete de remédio de quem mora sozinha',
  temas: ['código de 3 endereços com desvios', 'blocos básicos', 'produtor-consumidor', 'condição de corrida', 'Promise com tempo limite', 'async/await'],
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
      enunciado: `<p>Na versão nova, o hub roda as regras em JavaScript. O porta-comprimidos é um Arduino ligado ao hub pela USB
serial: ele manda a linha <code>EVT TAMPA ABERTA</code> quando a tampa abre e toca o lembrete quando recebe <code>BIPE</code>.
Cada linha recebida chega à função <code>receberLinha(linha)</code>, e <code>enviarLinha(texto)</code> manda uma linha ao
Arduino.</p>
<ol>
<li>Escreva <code>aguardarTampa(duracao)</code>, que devolve uma <b>Promise</b>: resolve com <code>'ABERTA'</code> se a tampa
abrir antes de <code>duracao</code> milissegundos, ou com <code>null</code> se o tempo acabar. Escreva também o trecho de
<code>receberLinha</code> que a resolve.</li>
<li>Reescreva a regra do remédio da manhã como uma função <code>async</code> que usa <code>await aguardarTampa(...)</code>.</li>
<li>Por que <code>clearTimeout</code> quando a tampa abre? E por que o <code>await</code> de 5 minutos não trava o hub?</li>
</ol>`,
      esperado: `<p><b>1.</b></p>
<pre><code>let esperando = null;   // resolve de quem espera a tampa
let timer = null;

function aguardarTampa(duracao) {
  return new Promise((resolve) => {
    esperando = resolve;
    timer = setTimeout(() => {         // o tempo acabou
      esperando = null;
      resolve(null);
    }, duracao);
  });
}

function receberLinha(linha) {
  if (linha.trim() === 'EVT TAMPA ABERTA' &amp;&amp; esperando) {
    clearTimeout(timer);               // cancela o tempo limite
    const r = esperando;
    esperando = null;
    r('ABERTA');
  }
}</code></pre>
<p><b>2.</b></p>
<pre><code>async function remedioManha() {
  for (let tentativas = 0; tentativas &lt; 3; tentativas++) {
    enviarLinha('BIPE');                      // tocar(lembrete)
    const r = await aguardarTampa(300000);    // até 300 s = 5 min
    if (r === 'ABERTA') return;               // tomou: fim da regra
  }
  avisar('filha');                            // 3 lembretes sem abrir
}</code></pre>
<p>A variável <code>tomou</code>, escrita por outra thread, deixa de existir: a abertura da tampa chega como evento e resolve a
Promise. Se ela nunca abrir, são 3 lembretes e o aviso sai depois de 3 × 5 = 15 min.</p>
<p><b>3.</b> Quando a tampa abre, a espera acabou; o <code>clearTimeout</code> cancela o timer que não é mais necessário. Sem
ele, o timer ainda dispararia minutos depois e, neste código, apagaria <code>esperando</code>, que talvez já pertença à espera
seguinte: a próxima abertura da tampa seria ignorada. O <code>await</code> não trava porque só a função
<code>remedioManha</code> fica suspensa até a Promise resolver; enquanto isso o hub continua recebendo linhas (inclusive a da
tampa) e rodando as outras regras.</p>`,
      rubrica: [
        { criterio: 'aguardarTampa devolve uma Promise com setTimeout que resolve null; receberLinha reconhece EVT TAMPA ABERTA, faz clearTimeout e resolve com ABERTA.', pontos: 1.25 },
        { criterio: 'Regra async com até 3 lembretes, await aguardarTampa(300000), saída ao abrir e aviso à filha depois de 3 tentativas.', pontos: 0.75 },
        { criterio: 'Explica o clearTimeout (timer esquecido dispara depois e atrapalha a espera seguinte) e que o await suspende só a função, sem travar o hub.', pontos: 1 }
      ]
    }
  ]
});

window.DATA.discursivas.push({
  id: 'disc-12',
  titulo: 'Educação: o monitor de CO₂ da sala de aula',
  temas: ['hierarquia de Chomsky', 'lema do bombeamento', 'autômato de pilha', 'cache de mapeamento direto', 'falta por conflito', 'bloqueante × não bloqueante', 'sensores × atuadores'],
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
      enunciado: `<p>O firmware atual do monitor de CO₂ é este (o botão "silenciar" vai do pino 2 ao GND, com
<code>INPUT_PULLUP</code>):</p>
<pre><code>void loop() {
  int ppm = leCO2();                 // lê o sensor
  atualizaSemaforo(ppm);             // acende verde, amarelo ou vermelho
  enviaLeitura(ppm);                 // manda a leitura ao servidor
  inverteLedVida();                  // deveria piscar a cada 1 s
  if (digitalRead(2) == LOW) silenciaBipe();
  delay(10000);                      // espera 10 s
}</code></pre>
<p>A professora reclama que o botão "silenciar" quase nunca funciona, e a equipe nota que o LED de vida só muda a cada 10 s.</p>
<ol>
<li>Classifique como sensor ou atuador: o sensor de CO₂, os LEDs do semáforo, o bipe e o botão silenciar.</li>
<li>Explique a causa dos dois sintomas.</li>
<li>Reescreva o <code>loop()</code> de forma não bloqueante: leitura a cada 10 s, LED de vida a cada 1 s e botão a cada volta.
Que regra as tarefas seguem?</li>
<li>Um colega propõe só trocar <code>delay(10000)</code> por <code>delay(100)</code>. Você concorda ou discorda?</li>
</ol>`,
      esperado: `<p><b>1.</b> Sensor de CO₂: <b>sensor</b>. LEDs do semáforo: <b>atuadores</b>. Bipe: <b>atuador</b>. Botão silenciar:
<b>sensor</b> (entrada).</p>
<p><b>2.</b> O <code>delay(10000)</code> deixa o programa parado 10 s em cada volta. O botão só é lido no instante entre um delay
e outro, uma vez a cada 10 s: só funciona se a professora estiver apertando exatamente nesse instante. O LED de vida também só
muda quando a volta acontece, a cada 10 s. É a versão <b>bloqueante</b>: enquanto espera, nenhuma outra tarefa roda.</p>
<p><b>3.</b></p>
<pre><code>unsigned long ultimaLeitura = 0, ultimoPisca = 0;

void loop() {
  unsigned long agora = millis();
  if (agora - ultimaLeitura >= 10000) {     // a cada 10 s
    ultimaLeitura = agora;
    int ppm = leCO2();
    atualizaSemaforo(ppm);
    enviaLeitura(ppm);
  }
  if (agora - ultimoPisca >= 1000) {        // a cada 1 s
    ultimoPisca = agora;
    inverteLedVida();
  }
  if (digitalRead(2) == LOW) silenciaBipe();   // a cada volta
}</code></pre>
<p>Regra: nenhum <code>delay()</code> e nenhum laço que espere algo acontecer. Cada tarefa confere com <code>millis()</code> se
já deu o seu tempo, faz um pouco e devolve o controle ao <code>loop()</code>, que roda muitas vezes por segundo.</p>
<p><b>4.</b> <b>Discordo.</b> O programa continuaria bloqueante: o botão seria lido a cada 100 ms (melhora, mas um aperto curto
ainda pode cair dentro do delay), e o LED de vida passaria a mudar a cada 100 ms, não a cada 1 s. Pior: o sensor seria lido e a
leitura enviada ao servidor 10 vezes por segundo, 100 vezes mais do que o necessário. Cada tarefa precisa do seu próprio
intervalo, o que o <code>millis()</code> resolve.</p>`,
      rubrica: [
        { criterio: 'Sensor de CO₂ e botão = sensores; LEDs e bipe = atuadores.', pontos: 0.5 },
        { criterio: 'Atribui os dois sintomas ao delay(10000) bloqueante (botão lido uma vez a cada 10 s, LED só muda a cada volta).', pontos: 0.75 },
        { criterio: 'loop() não bloqueante com millis(): leitura a cada 10 s, LED a cada 1 s, botão a cada volta, enunciando a regra (sem delay, sem laço de espera).', pontos: 1.25 },
        { criterio: 'Discorda do delay(100): continua bloqueante e muda o ritmo de todas as tarefas juntas (leituras e envios demais).', pontos: 0.5 }
      ]
    }
  ]
});
