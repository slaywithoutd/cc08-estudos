// Discursivas integradoras de Computação (CC08).
// Formato da prova: um cenário e três itens, um por professor: (a) linguagens formais e compiladores,
// (b) arquitetura de computadores e sistemas operacionais, (c) sistemas embarcados e comunicação.
// Cada item tem um pedido central (uma decisão justificada), como na prova do Módulo 7.
// Todas as contas foram conferidas com node. A soma das rubricas de cada cenário é 10.
window.DATA = window.DATA || {};
window.DATA.discursivas = [];

window.DATA.discursivas.push(
{
  id: 'disc-01',
  titulo: 'TAPI: do texto da terapeuta ao bytecode no módulo',
  temas: ['análise léxica', 'palavra reservada', 'IC × CPI × T', 'Lei de Amdahl', 'serial 8N1 e baud'],
  contexto: `<p>No projeto TAPI, a terapeuta ocupacional escreve a rotina numa DSL, dentro da IDE. O compilador
traduz a rotina para um <b>bytecode</b>, que a IDE envia por um cabo USB-serial ao <b>módulo de controle</b>: um
Arduino Uno (ATmega328P a 16 MHz). No módulo, um interpretador executa o bytecode: acende a luz e toca o som do
dispositivo da peça, espera o botão e, se a pessoa demora, escala o alerta (0 s pisca, 60 s luz forte e som,
120 s avisa o cuidador).</p>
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
      enunciado: `<p>Analise a linha 6 (<code>reforco 60s;</code>) como o analisador léxico faria: liste os tokens que
ele entrega ao analisador sintático, no formato ⟨tipo, valor, linha⟩, explique como ele decide que
<code>reforco</code> é a palavra reservada REFORCO e não um ID (as duas casam com a mesma expressão regular) e diga
o que acontece se a terapeuta digitar <code>60 s</code>, com espaço.</p>`,
      esperado: `<p><b>Tokens da linha 6:</b> ⟨REFORCO, "reforco", 6⟩, ⟨TEMPO, "60s", 6⟩, ⟨PONTOVIRGULA, ";", 6⟩.</p>
<p><b>Palavra reservada:</b> o analisador lê o maior lexema que casa com a expressão de ID (<code>reforco</code>) e,
antes de emitir o token, consulta a <b>tabela de palavras reservadas</b> {rotina, passo, reforco, cuidador}. Se o
lexema está na tabela, o tipo vira o da palavra (REFORCO); se não está (como <code>meia</code>), fica ID.</p>
<p><b><code>60 s</code> com espaço:</b> o analisador lê 6 e 0 e encontra o espaço antes do <code>s</code>. O lexema
<code>60</code> não casa com TEMPO (falta o <code>s</code>) e a DSL não tem número solto, então é <b>erro léxico</b>
na linha 6, e a IDE deve mostrar o erro com o número da linha.</p>`,
      rubrica: [
        { criterio: 'Lista os três tokens da linha 6 com tipo, valor e linha corretos (REFORCO, TEMPO "60s", PONTOVIRGULA).', pontos: 1.5 },
        { criterio: 'Explica que o lexema é reconhecido como ID e depois conferido na tabela de palavras reservadas.', pontos: 1.25 },
        { criterio: 'Classifica "60 s" como erro léxico, justificando que "60" sem o s não forma nenhum token da DSL.', pontos: 0.75 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Hoje, cada instrução do bytecode custa <b>180 instruções de máquina</b> do AVR dentro do interpretador,
e a CPU gasta <b>menos de 1 ms</b> por rotina. Um colega propõe trocar o bytecode por código nativo: cada instrução
do bytecode viraria <b>20 instruções de máquina</b>, com o mesmo CPI e o mesmo clock. Ele diz que assim "a rotina de
vestir vai ficar muito mais rápida". A pessoa leva cerca de <b>3 minutos</b> para vestir as quatro peças. Você
concorda com o colega? Justifique calculando o ganho do processamento com Tempo = IC × CPI × T e o ganho da rotina
inteira com a Lei de Amdahl.</p>`,
      esperado: `<p><b>Processamento:</b> CPI e T não mudam; só o IC cai de 180 para 20 instruções de máquina por instrução
do bytecode. Speedup do processamento = 180 / 20 = <b>9</b>.</p>
<p><b>Rotina inteira:</b> a parte que melhora é o tempo de CPU, menos de 1 ms em cerca de 180 s. Então
F &lt; 0,001 / 180 ≈ 0,000006, praticamente zero.</p>
<div class="box-formula">S = 1 / ((1 − F) + F / 9) ≈ 1 / (1 − 0,000005) ≈ 1</div>
<p><b>Conclusão: discordo.</b> O processamento fica 9 vezes mais rápido, mas a rotina continua durando os mesmos
3 minutos, porque o gargalo é a pessoa vestindo as peças, não o processador. A troca para nativo não se justifica
por desempenho. (Se quiser ir além: o bytecode ainda tem a vantagem de trocar a rotina sem regravar o firmware.)</p>`,
      rubrica: [
        { criterio: 'Calcula o speedup 9 do processamento, identificando que só o IC mudou (CPI e T iguais).', pontos: 1.25 },
        { criterio: 'Aplica Amdahl com F muito pequeno (CPU < 1 ms em ~180 s) e chega a speedup ≈ 1 na rotina inteira.', pontos: 1.5 },
        { criterio: 'Discorda do colega, justificando que o gargalo é o tempo da pessoa, não o do processador.', pontos: 0.75 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>A IDE envia a rotina ao módulo num quadro de <b>192 bytes</b>, pela serial no formato <b>8N1</b>. A equipe
precisa escolher a taxa entre <b>9600</b> e <b>115200 baud</b>. Escolha uma, justificando com o tempo que o quadro
leva em cada taxa, e diga o que o firmware do módulo precisa ter para que o envio funcione na taxa escolhida.</p>`,
      esperado: `<p><b>Bits por byte:</b> 8N1 = 1 bit de início + 8 de dados + nenhum de paridade + 1 de parada =
<b>10 bits no fio por byte</b>. O quadro tem 192 × 10 = 1920 bits.</p>
<ul>
<li>A 9600 baud: 1920 / 9600 = <b>0,2 s</b>.</li>
<li>A 115200 baud: 1920 / 115200 = 1/60 s ≈ <b>17 ms</b>.</li>
</ul>
<p><b>Escolha:</b> qualquer uma serve se for justificada. A terapeuta envia a rotina de vez em quando, então 0,2 s já é
aceitável; 115200 só deixa o envio 12 vezes mais rápido. 9600 é mais tolerante a cabo longo e ruído.</p>
<p><b>Firmware:</b> o módulo precisa abrir a serial na <b>mesma taxa</b> da IDE (<code>Serial.begin(115200)</code> ou
<code>Serial.begin(9600)</code>). Cada lado mede a duração de cada bit pela própria taxa; com taxas diferentes os bytes
chegam trocados (lixo) e o quadro não é reconhecido.</p>`,
      rubrica: [
        { criterio: 'Usa 10 bits no fio por byte no 8N1 (início + 8 dados + parada).', pontos: 0.75 },
        { criterio: 'Calcula 0,2 s a 9600 baud e ≈ 17 ms a 115200 baud.', pontos: 1.25 },
        { criterio: 'Escolhe uma taxa com justificativa ligada ao cenário (envio eventual, velocidade ou robustez).', pontos: 0.5 },
        { criterio: 'Diz que o firmware precisa de Serial.begin na mesma taxa da IDE, senão os bytes chegam errados.', pontos: 0.5 }
      ]
    }
  ]
},
{
  id: 'disc-02',
  titulo: 'TAPI: blocos de repetição, semáforos do módulo e o botão que não responde',
  temas: ['GLC e aninhamento', 'linguagem não regular', 'semáforos', 'mutex × semáforo na ISR', 'delay() × millis()'],
  contexto: `<p>A equipe do TAPI estendeu a DSL: agora a terapeuta pode repetir um trecho com <code>repita</code>, e um
<code>repita</code> pode ficar dentro de outro. Exemplo de rotina de escovar os dentes:</p>
<pre><code>1  rotina dentes {
2    repita 2 {
3      passo escova;
4    }
5    passo enxagua ate 30s;
6  }</code></pre>
<p>Tipos de token: ROTINA, REPITA, PASSO, ATE, ID, NUM, TEMPO, ABRECHAVE, FECHACHAVE, PONTOVIRGULA.</p>
<p>O módulo de controle agora roda um pequeno sistema operacional de tempo real com várias tarefas: o
<b>interpretador</b>, a <b>rotina de interrupção (ISR) do botão</b> e a tarefa do <b>rádio</b>, que a cada 1 s lê o
passo atual para mostrar no app do cuidador. O módulo tem <b>2 canais de som</b> divididos entre os dispositivos. Antes
do sistema operacional, o protótipo de cada dispositivo era um Arduino sozinho, com LED no pino 9 e botão no pino 2
(<code>INPUT_PULLUP</code>: solto = HIGH, apertado = LOW).</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Um colega quer garantir que toda <code>{</code> aberta por um <code>repita</code> tenha o seu
<code>}</code> usando <b>só uma expressão regular</b> dentro do analisador léxico, "porque é mais simples". Você concorda?
Justifique considerando que um <code>repita</code> pode ficar dentro de outro sem limite de profundidade, diga qual etapa
do compilador deve fazer essa verificação e mostre a regra da gramática que permite esse aninhamento.</p>`,
      esperado: `<p><b>Discordo.</b> Apagando tudo que não é chave, as rotinas com <code>repita</code> aninhados têm a forma
{<sup>n</sup> }<sup>n</sup>, a mesma estrutura de a<sup>n</sup>b<sup>n</sup>, que <b>não é regular</b>. Uma expressão
regular equivale a um AFD, que tem um número finito de estados; ele não consegue contar quantas chaves estão abertas
quando a profundidade não tem limite. Contar exige memória ilimitada: uma <b>pilha</b>.</p>
<p><b>Etapa:</b> o <b>analisador sintático</b>, que trata a linguagem como livre de contexto (autômato de pilha, ou a
pilha de chamadas do analisador descendente recursivo). Chave faltando é erro sintático; o léxico só classifica os
lexemas.</p>
<p><b>Regra que permite aninhar:</b> o bloco do <code>repita</code> contém de novo uma lista de comandos.</p>
<pre><code>LISTA → CMD LISTA | ε
CMD   → PASSO ID LIM PONTOVIRGULA
      | REPITA NUM ABRECHAVE LISTA FECHACHAVE</code></pre>
<p>Como CMD gera LISTA e LISTA gera CMD, um <code>repita</code> pode conter outro em qualquer profundidade.</p>`,
      rubrica: [
        { criterio: 'Discorda e mostra que o aninhamento tem a forma {ⁿ}ⁿ (aⁿbⁿ), não regular, porque um AFD tem memória finita.', pontos: 1.5 },
        { criterio: 'Atribui a verificação ao analisador sintático (GLC, autômato de pilha ou recursão).', pontos: 1 },
        { criterio: 'Mostra uma regra recursiva em que o bloco do repita contém LISTA (CMD → REPITA NUM { LISTA }).', pontos: 1 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>No módulo há três situações de compartilhamento: (1) o interpretador escreve e o rádio lê a variável
<code>passo_atual</code>; (2) o interpretador espera o botão, e quem percebe o aperto é a ISR do botão; (3) os
<b>2 canais de som</b> são divididos entre os dispositivos. Um colega propôs usar um <b>mutex</b> nas três situações. Você
concorda? Justifique indicando, para cada situação, o mecanismo que você usaria e o seu valor inicial.</p>`,
      esperado: `<p><b>Discordo:</b> o mutex só serve para a situação 1.</p>
<div class="tabela-rolavel"><table>
<tr><th>situação</th><th>mecanismo</th><th>valor inicial</th></tr>
<tr><td>(1) passo_atual</td><td>exclusão mútua: mutex ou semáforo binário <code>trava</code></td><td>1</td></tr>
<tr><td>(2) esperar o botão</td><td>semáforo de evento <code>botao</code>: o interpretador faz DOWN, a ISR faz UP</td><td>0</td></tr>
<tr><td>(3) 2 canais de som</td><td>semáforo contador <code>canais</code></td><td>2</td></tr>
</table></div>
<p><b>Por que o mutex não serve no botão:</b> o mutex tem dono, só quem travou pode destravar, e a ISR não é quem
travou. Além disso, a ISR não pode bloquear (ela interrompe quem estava rodando e não pode ser posta para dormir). O
semáforo não tem dono: a ISR faz UP, que nunca bloqueia, e o interpretador, que fez DOWN com o valor 0, acorda.</p>
<p><b>Por que o mutex não serve nos canais:</b> ele deixa entrar um de cada vez, então um dos dois canais ficaria sempre
parado. O contador começa em 2 e deixa dois dispositivos tocarem ao mesmo tempo; o terceiro espera.</p>`,
      rubrica: [
        { criterio: 'Exclusão mútua para passo_atual (mutex ou semáforo) com valor inicial 1.', pontos: 0.75 },
        { criterio: 'Semáforo de evento com valor inicial 0 para o botão, com UP na ISR e DOWN no interpretador.', pontos: 1 },
        { criterio: 'Explica que o mutex não serve no botão: tem dono e a ISR não pode bloquear.', pontos: 1 },
        { criterio: 'Semáforo contador com valor inicial 2 para os canais, explicando que o mutex desperdiçaria um canal.', pontos: 0.75 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>No protótipo, o passo era tratado assim:</p>
<pre><code>void loop() {
  digitalWrite(LED, HIGH);
  delay(500);
  digitalWrite(LED, LOW);
  delay(500);
  if (digitalRead(BOTAO) == LOW) terminaPasso();
}</code></pre>
<p>A pessoa aperta o botão por cerca de <b>0,3 s</b> e às vezes o passo não termina. Explique por que, dizendo de quanto
em quanto tempo o botão é lido, e descreva como reescrever o pisca com <code>millis()</code> para que o botão seja lido a
cada passada do <code>loop()</code>.</p>`,
      esperado: `<p><b>Causa:</b> <code>delay()</code> é <b>bloqueante</b>: o processador fica parado dentro dele. Cada passada do
<code>loop()</code> tem dois <code>delay(500)</code>, então o botão é lido uma vez a cada <b>1 s</b>. Um aperto de 0,3 s
que começa e termina entre duas leituras não é visto, e o passo não termina.</p>
<p><b>Correção (não bloqueante):</b></p>
<pre><code>unsigned long ultimoPisca = 0;
bool ledLigado = false;

void loop() {
  if (digitalRead(BOTAO) == LOW) terminaPasso();   // lido em toda passada
  if (millis() - ultimoPisca >= 500) {              // já deu a hora de trocar?
    ultimoPisca = millis();
    ledLigado = !ledLigado;
    digitalWrite(LED, ledLigado ? HIGH : LOW);
  }
}</code></pre>
<p>Sem <code>delay()</code>, o <code>loop()</code> roda milhares de vezes por segundo: o botão é lido o tempo todo, e o LED
só troca de estado quando <code>millis()</code> mostra que passaram 500 ms desde a última troca.</p>`,
      rubrica: [
        { criterio: 'Identifica o delay() como bloqueante e diz que o botão só é lido a cada 1 s (dois delays de 500 ms).', pontos: 1.25 },
        { criterio: 'Usa millis() com o instante da última troca, comparando millis() − ultimoPisca com 500.', pontos: 1 },
        { criterio: 'Lê o botão em toda passada do loop(), sem nenhum delay no caminho.', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-03',
  titulo: 'TAPI: o analisador sintático, a bolha do load e a IDE com Web Serial',
  temas: ['analisador descendente recursivo', 'erro sintático × léxico', 'hazard load-use', 'reordenação de instruções', 'Web Serial e async/await'],
  contexto: `<p>O compilador do TAPI é escrito em Python, no estilo das aulas: o analisador léxico gera a lista de objetos
<code>Token(tipo, valor, linha)</code>, e um analisador sintático descendente recursivo monta a AST. O método
<code>comparar(tipo)</code> confere o tipo do <code>tokenCorrente</code>: se for o esperado, avança e devolve o token; se
não, lança <code>"Erro sintático na linha L: esperava X, obtive Y"</code>. Regras e métodos do passo:</p>
<pre><code>&lt;passo&gt;  ::= PASSO ID &lt;limite&gt; PONTOVIRGULA
&lt;limite&gt; ::= ATE TEMPO | ε

def passo(self):
    self.comparar("PASSO")
    tokId = self.comparar("ID")
    noLimite = self.limite()
    self.comparar("PONTOVIRGULA")
    return NoInterno("passo", peca=NoFolha("id", tokId.valor, tokId.linha), limite=noLimite)

def limite(self):
    if self.tokenCorrente.tipo == "ATE":
        self.comparar("ATE")
        tokT = self.comparar("TEMPO")
        return NoFolha("tempo", tokT.valor, tokT.linha)
    return None</code></pre>
<p>No módulo, o interpretador do bytecode roda num núcleo RISC-V com <b>pipeline de 5 estágios (IF, ID, EX, MEM, WB)
com adiantamento</b>. A IDE é uma página web que envia o bytecode ao módulo pela <b>Web Serial API</b>; o firmware
responde com <code>Serial.println("OK")</code> ou <code>Serial.println("ERRO")</code>.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Na linha 2 de uma rotina, a terapeuta esqueceu o <code>ate</code> e escreveu
<code>passo meia 60s;</code>. Mostre como o analisador trata essa linha: siga as chamadas de <code>passo()</code> e
<code>limite()</code> até o erro, dê a mensagem que a IDE mostra e explique por que esse erro é sintático e não léxico.</p>`,
      esperado: `<p><b>Tokens da linha:</b> PASSO, ID ("meia"), TEMPO ("60s"), PONTOVIRGULA.</p>
<p><b>Chamadas:</b></p>
<ul>
<li><code>comparar("PASSO")</code>: confere e avança.</li>
<li><code>comparar("ID")</code>: confere <code>meia</code> e avança; o token corrente passa a ser TEMPO.</li>
<li><code>limite()</code>: o token corrente é TEMPO, não ATE, então aplica a regra ε e devolve <code>None</code>.</li>
<li><code>comparar("PONTOVIRGULA")</code>: encontra TEMPO e lança o erro.</li>
</ul>
<p><b>Mensagem:</b> "Erro sintático na linha 2: esperava PONTOVIRGULA, obtive TEMPO". O erro nasce em
<code>passo()</code>, não em <code>limite()</code>, porque para <code>limite()</code> a ausência de ATE é válida (o limite é
opcional).</p>
<p><b>Por que é sintático:</b> todos os lexemas formam tokens válidos (<code>60s</code> casa com TEMPO), então o léxico não
tem o que reclamar. O problema é a <b>ordem</b> dos tokens: a gramática não permite TEMPO logo depois do ID sem o ATE.</p>`,
      rubrica: [
        { criterio: 'Segue as chamadas: PASSO e ID consumidos, limite() vê TEMPO e devolve None (ε).', pontos: 1.25 },
        { criterio: 'Dá a mensagem "esperava PONTOVIRGULA, obtive TEMPO" na linha 2, lançada pelo comparar em passo().', pontos: 1.25 },
        { criterio: 'Explica que é sintático porque 60s é um token TEMPO válido e o erro está na ordem dos tokens.', pontos: 1 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Começo do laço do interpretador:</p>
<pre><code>1  lw   t0, 0(a0)      # lê a próxima instrução da rotina
2  srli t1, t0, 24     # separa o código da operação
3  lw   t2, 4(a1)      # lê o tempo limite do dispositivo
4  add  t3, t2, s0     # prazo = agora + limite
5  addi a0, a0, 4      # avança para a próxima instrução da rotina</code></pre>
<p>Um colega disse que, como o pipeline tem adiantamento, esse trecho roda <b>sem nenhuma bolha</b>. Você concorda?
Justifique contando os ciclos das 5 instruções, do primeiro IF ao último WB, e, se houver bolhas, mostre uma ordem que
as elimine sem mudar o resultado.</p>`,
      esperado: `<p><b>Discordo.</b> Há duas dependências <b>load-use</b>: 1 → 2 em <code>t0</code> e 3 → 4 em <code>t2</code>.
O valor de um <code>lw</code> só existe no fim do MEM; a instrução seguinte precisa dele no EX. O adiantamento não volta
no tempo, então cada uso logo depois de um load custa <b>1 bolha</b>, mesmo com adiantamento.</p>
<p><b>Ciclos:</b> sem bolhas, 5 + (5 − 1) = 9 ciclos. Com as 2 bolhas: <b>11 ciclos</b>.</p>
<p><b>Reordenação:</b> 1, 3, 2, 4, 5.</p>
<pre><code>1  lw   t0, 0(a0)
3  lw   t2, 4(a1)      # independente: separa a 1 da 2
2  srli t1, t0, 24
4  add  t3, t2, s0     # a 2 separa a 3 da 4
5  addi a0, a0, 4</code></pre>
<p>Sempre há uma instrução entre o load e o uso, e o adiantamento entrega o valor a tempo: <b>9 ciclos</b>. A 5 não pode
subir para antes da 1, porque a 1 lê <code>a0</code> e a 5 escreve <code>a0</code>: a 1 leria o endereço errado.</p>`,
      rubrica: [
        { criterio: 'Discorda e aponta as dependências load-use 1→2 (t0) e 3→4 (t2), que custam 1 bolha mesmo com adiantamento.', pontos: 1.25 },
        { criterio: 'Calcula 9 ciclos ideais (5 + 4) mais 2 bolhas = 11 ciclos.', pontos: 1 },
        { criterio: 'Reordena sem mudar o resultado (ex.: 1, 3, 2, 4, 5) e chega a 9 ciclos, sem pôr a 5 antes da 1.', pontos: 1.25 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Depois de enviar o bytecode, a IDE lê a resposta assim:</p>
<pre><code>async function lerResposta(porta) {
  const decodificador = new TextDecoderStream();
  porta.readable.pipeTo(decodificador.writable);
  const leitor = decodificador.readable.getReader();
  const { value } = await leitor.read();
  return value === 'OK';
}</code></pre>
<p>O módulo grava a rotina, mas a IDE às vezes mostra "O módulo recusou a rotina". Explique a causa e mostre como
corrigir a leitura, dizendo também por que o <code>await</code> não congela a página enquanto espera a resposta.</p>`,
      esperado: `<p><b>Causa:</b> <code>read()</code> devolve um <b>pedaço</b> do que chegou, não uma linha inteira. Pode vir
<code>"O"</code> numa leitura e <code>"K\\r\\n"</code> na seguinte. Além disso, o <code>println</code> manda
<code>"OK\\r\\n"</code>: mesmo quando tudo chega junto, <code>value</code> não é igual a <code>'OK'</code>.</p>
<p><b>Correção:</b> acumular num buffer até chegar o <code>\\n</code> e comparar sem o fim de linha.</p>
<pre><code>let buffer = '';
while (true) {
  const { value, done } = await leitor.read();
  if (done) return false;
  buffer += value;
  const i = buffer.indexOf('\\n');
  if (i >= 0) return buffer.slice(0, i).trim() === 'OK';   // trim tira o \\r
}</code></pre>
<p><b>Por que não congela:</b> <code>read()</code> devolve uma Promise. O <code>await</code> suspende só a função
assíncrona até a Promise resolver; enquanto isso, a página continua tratando cliques e desenhando a tela. Quando chega
um pedaço, a função continua da linha seguinte.</p>`,
      rubrica: [
        { criterio: 'Explica que read() devolve pedaços e que o println manda \\r\\n, então value pode não ser igual a "OK".', pontos: 1.25 },
        { criterio: 'Corrige com laço de read() acumulando em buffer até "\\n" e comparando sem o fim de linha (trim).', pontos: 1 },
        { criterio: 'Explica que o await suspende só a função assíncrona (Promise), sem travar a página.', pontos: 0.75 }
      ]
    }
  ]
},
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
<b>R4</b> o tempo do cuidador tem de ser maior que o maior <code>ate</code> da rotina.</p>
<p>No módulo, os 4 dispositivos de peça ficam na mesma placa, a menos de 30 cm do Arduino Uno. O LED, o buzzer e o
botão de cada um passam por um <b>expansor de I/O</b> (4 expansores no total). A única serial do Uno (a do cabo USB) já
recebe as rotinas da IDE. O módulo tem um único alto-falante.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Um colega diz que, se o programa passou pelo analisador sintático, ele está correto e pode ser enviado
ao módulo. Você concorda? Justifique apontando os erros do programa (linha e regra violada) e explicando por que o
analisador sintático não consegue detectá-los e que estrutura a análise semântica usa para isso.</p>`,
      esperado: `<p><b>Discordo.</b> O programa tem quatro erros semânticos:</p>
<ul>
<li><b>Linha 3</b> (R2): o canal 2 já é de <code>calca</code> (linha 2).</li>
<li><b>Linha 7</b> (R1): <code>blusa</code> não foi declarada.</li>
<li><b>Linha 8</b> (R3): <code>calca</code> já foi pedida na linha 6.</li>
<li><b>Linha 9</b> (R4): o cuidador está em 45 s, mas o maior <code>ate</code> é 60 s (45 ≤ 60).</li>
</ul>
<p><b>Por que o sintático não pega:</b> ele trata a linguagem como livre de contexto e confere só a forma, a ordem dos
tokens, aplicando cada regra sem lembrar o que apareceu antes. "Declarar antes de usar", "não repetir" e "comparar dois
tempos" dependem de nomes e valores de outras partes do programa.</p>
<p><b>Estrutura:</b> a análise semântica percorre a AST usando a <b>tabela de símbolos</b>: ao ler cada
<code>dispositivo</code>, insere o nome e o canal (e acusa R2 se o canal já está ocupado); em cada passo, consulta a
tabela (R1), confere as peças já pedidas (R3) e guarda o maior <code>ate</code> para comparar com o cuidador (R4).</p>`,
      rubrica: [
        { criterio: 'Encontra os 4 erros com linha e regra: 3 (R2), 7 (R1), 8 (R3), 9 (R4).', pontos: 1.5 },
        { criterio: 'Explica que o analisador sintático confere só a forma (GLC) e não lembra declarações e valores anteriores.', pontos: 1 },
        { criterio: 'Indica a tabela de símbolos consultada na análise semântica, ligando-a a pelo menos duas regras.', pontos: 1 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Duas tarefas do módulo usam o barramento dos expansores (<code>i2c</code>) e o alto-falante
(<code>som</code>), cada um protegido por um semáforo binário:</p>
<pre><code>Tarefa ALERTA                Tarefa CONFIRMA
DOWN(som)                    DOWN(i2c)
  DOWN(i2c)                    DOWN(som)
    alerta(p)                    confirma(p)
  UP(i2c)                      UP(som)
UP(som)                      UP(i2c)</code></pre>
<p>Às vezes as duas tarefas param para sempre. Um colega propôs trocar cada DOWN por um DOWN com prazo de 2 s, que desiste
e libera o que tem. Você concorda que isso <b>previne</b> o travamento? Justifique mostrando a intercalação que trava e
proponha uma correção que impeça o travamento, dizendo qual condição de Coffman ela quebra.</p>`,
      esperado: `<p><b>Intercalação que trava:</b> ALERTA faz DOWN(som) e pega o alto-falante; troca de contexto; CONFIRMA faz
DOWN(i2c) e pega o barramento; CONFIRMA faz DOWN(som) e dorme; ALERTA faz DOWN(i2c) e dorme. Cada uma segura um recurso
e espera o da outra: <b>deadlock</b>, com espera circular.</p>
<p><b>Discordo de que seja prevenção.</b> Com o prazo, o deadlock ainda se forma; depois de 2 s uma tarefa desiste e o
desfaz. Isso é <b>detectar e recuperar</b>. Fica o risco de o alerta atrasar justamente quando a pessoa precisa dele, e
de as duas desistirem e tentarem de novo ao mesmo tempo, repetidamente (livelock).</p>
<p><b>Correção que previne:</b> <b>ordem global de aquisição</b>. As duas tarefas pegam sempre <code>i2c</code> antes de
<code>som</code> (CONFIRMA já faz isso; ALERTA passa a fazer DOWN(i2c) e depois DOWN(som)). Quebra a <b>espera
circular</b>: quem pegou o <code>i2c</code> sempre consegue o <code>som</code> depois. Também é aceito não segurar os dois
ao mesmo tempo (usar um, liberar, pegar o outro), que quebra a <b>posse e espera</b>.</p>`,
      rubrica: [
        { criterio: 'Mostra a intercalação em que cada tarefa segura um recurso e espera o outro (deadlock).', pontos: 1.25 },
        { criterio: 'Classifica o DOWN com prazo como recuperação, não prevenção, citando um risco (alerta atrasado ou livelock).', pontos: 1 },
        { criterio: 'Propõe ordem global de aquisição (quebra a espera circular) ou não segurar dois recursos (quebra a posse e espera), nomeando a condição.', pontos: 1.25 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Para ligar os 4 expansores de I/O ao Uno, um colega propôs <b>UART</b>, "porque é a mesma comunicação que
a IDE já usa". Você concorda? Justifique comparando quantos pinos do Uno os 4 expansores ocupariam em UART, I2C e SPI, e
indique a interface que você usaria.</p>`,
      esperado: `<p><b>Discordo.</b> A UART é ponto a ponto: cada expansor precisaria de um par Tx/Rx próprio, e a única serial
do Uno já está ocupada pela IDE; ligar os expansores nela misturaria os bytes das rotinas com os dos expansores.</p>
<ul>
<li><b>UART:</b> 2 pinos por expansor = <b>8 pinos</b>.</li>
<li><b>I2C:</b> SDA e SCL divididos pelos 4, cada um com seu endereço = <b>2 pinos</b>.</li>
<li><b>SPI:</b> SCK, MOSI e MISO divididos, mais um CS por expansor = 3 + 4 = <b>7 pinos</b>.</li>
</ul>
<p><b>Escolha: I2C.</b> Usa 2 pinos para os 4 expansores, cada um responde pelo seu endereço (os endereços precisam ser
diferentes), botões e LEDs pedem pouca velocidade e a distância é curta (mesma placa, menos de 30 cm). SPI só valeria se
fosse preciso muita velocidade, e gastaria 7 pinos.</p>`,
      rubrica: [
        { criterio: 'Discorda da UART: ponto a ponto e serial do Uno já ocupada pela IDE.', pontos: 0.75 },
        { criterio: 'Conta os pinos: UART 8, I2C 2, SPI 3 + 4 CS = 7.', pontos: 1.25 },
        { criterio: 'Escolhe I2C (ou outra com argumento coerente) usando pinos, endereço, velocidade ou distância do cenário.', pontos: 1 }
      ]
    }
  ]
},
{
  id: 'disc-05',
  titulo: 'TAPI: tempo calculado, tarefas que dividem o processador e o aviso como evento na serial',
  temas: ['AST e precedência', 'código de 3 endereços', 'escalonamento circular', 'troca de contexto', 'comando, resposta e evento'],
  contexto: `<p>A terapeuta pediu para ajustar o reforço ao ritmo de cada paciente. A DSL do TAPI passou a aceitar
variáveis numéricas e uma expressão no tempo do reforço:</p>
<pre><code>num base = 40;      // tempo médio do paciente por peça, em s
num fator = 2;
num atraso = 20;    // tolerância extra observada pela terapeuta
reforco (base + 10) * fator - atraso / 2;</code></pre>
<p>Antes de gerar o bytecode, o compilador produz código intermediário de 3 endereços com temporários
<code>_TEMP1</code>, <code>_TEMP2</code>…, como na aula de geração de código.</p>
<p>No módulo, três tarefas chegam juntas (instante 0, nesta ordem) e disputam um núcleo: <b>Interpretador</b> (5 ms
de processador), <b>Rádio</b> (3 ms) e <b>Log</b> (4 ms). O módulo conversa com uma ponte ESP32 (que leva as mensagens ao
app do cuidador) por um cabo serial, com um protocolo de texto: uma mensagem por linha, terminada em <code>\\n</code>.
Toda resposta começa com <code>OK</code> ou <code>ERR</code>; mensagens que o módulo manda sem ter sido perguntado
(eventos) começam com <code>EVT</code>.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Um colega calculou o reforço da esquerda para a direita, operação por operação, e disse que ele vai dar
<b>40 s</b>. Você concorda? Justifique mostrando a AST da expressão <code>(base + 10) * fator - atraso / 2</code> e o código
de 3 endereços que o compilador gera a partir dela, e dê o tempo correto do reforço.</p>`,
      esperado: `<p><b>Discordo.</b> Da esquerda para a direita daria ((40 + 10) × 2 − 20) / 2 = 40, mas a divisão tem precedência
sobre a subtração. A AST mostra a ordem certa:</p>
<pre><code>              −
           /     \\
          *       /
         / \\     / \\
        +  fator atraso 2
       / \\
    base  10</code></pre>
<p>O <code>/</code> é filho do <code>−</code>, então <code>atraso / 2</code> é calculado antes da subtração. Os
parênteses não viram nó: o agrupamento fica na forma da árvore (o <code>+</code> está abaixo do <code>*</code>).</p>
<p><b>Código de 3 endereços</b> (percorrendo a árvore em pós-ordem):</p>
<pre><code>_TEMP1 = base + 10        # 50
_TEMP2 = _TEMP1 * fator   # 100
_TEMP3 = atraso / 2       # 10
_TEMP4 = _TEMP2 - _TEMP3  # 90
reforco = _TEMP4</code></pre>
<p><b>Reforço = 90 s.</b></p>`,
      rubrica: [
        { criterio: 'AST correta: raiz −; à esquerda * (com + de base e 10, e fator); à direita / (atraso, 2).', pontos: 1.25 },
        { criterio: 'Código de 3 endereços com um operador por instrução, na ordem da árvore, e atribuição final a reforco.', pontos: 1.25 },
        { criterio: 'Discorda e chega a 90 s, explicando que a divisão é feita antes da subtração.', pontos: 1 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>As três tarefas do cenário (Interpretador 5 ms, Rádio 3 ms, Log 4 ms, todas chegando em 0 nessa ordem)
são escalonadas de forma <b>circular</b>, e a equipe precisa escolher a fatia de tempo entre <b>2 ms</b> e <b>4 ms</b>.
Escolha uma, justificando com a espera média e o número de trocas de contexto de cada opção (conte uma troca cada vez que
o processador passa de uma tarefa para outra).</p>`,
      esperado: `<p>Como todas chegam em 0, espera = término − duração.</p>
<div class="tabela-rolavel"><table>
<tr><th>fatia</th><th>linha do tempo (ms)</th><th>término</th><th>espera</th><th>média</th><th>trocas</th></tr>
<tr><td>2 ms</td><td>I 0–2 · R 2–4 · L 4–6 · I 6–8 · R 8–9 · L 9–11 · I 11–12</td><td>I 12 · R 9 · L 11</td><td>I 7 · R 6 · L 7</td><td><b>6,67 ms</b></td><td><b>6</b></td></tr>
<tr><td>4 ms</td><td>I 0–4 · R 4–7 · L 7–11 · I 11–12</td><td>I 12 · R 7 · L 11</td><td>I 7 · R 4 · L 7</td><td><b>6 ms</b></td><td><b>3</b></td></tr>
</table></div>
<p><b>Escolha esperada: 4 ms.</b> A espera média é menor (6 contra 6,67 ms) e há metade das trocas de contexto (3 contra
6); cada troca gasta processador sem fazer trabalho útil. Também é aceito escolher <b>2 ms</b> se a justificativa for o
tempo de resposta: com 2 ms, o Rádio começa em 2 ms e o Log em 4 ms (com 4 ms, só em 4 e 7 ms), à custa do dobro de
trocas.</p>`,
      rubrica: [
        { criterio: 'Linha do tempo correta com fatia 2 (I R L I R L I) e com fatia 4 (I R L I).', pontos: 1.25 },
        { criterio: 'Espera média 6,67 ms (fatia 2) e 6 ms (fatia 4).', pontos: 1 },
        { criterio: 'Conta 6 e 3 trocas de contexto.', pontos: 0.5 },
        { criterio: 'Escolha coerente com os números: 4 ms (menos espera e menos trocas) ou 2 ms (tempo de resposta), citando o custo da troca.', pontos: 0.75 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Hoje, quando a pessoa passa <b>120 s</b> sem apertar o botão, o módulo manda um evento à ponte. Um colega
propôs tirar os eventos: a ponte mandaria o comando <code>STATUS</code> a <b>cada 1 s</b> e descobriria o aviso pela
resposta. Você concorda? Justifique com o número de linhas que essa solução gera no cabo numa rotina de <b>10 min</b> e com
o atraso que o aviso pode ter, e escreva a linha que o módulo mandaria no seu protocolo quando der 120 s no passo da
calça.</p>`,
      esperado: `<p><b>Discordo.</b></p>
<ul>
<li><b>Linhas:</b> 10 min = 600 s. São 600 comandos <code>STATUS</code> + 600 respostas = <b>1200 linhas</b>, quase todas
repetindo o mesmo estado.</li>
<li><b>Atraso:</b> a ponte só descobre o aviso na pergunta seguinte, então ele pode chegar até <b>1 s</b> depois.</li>
<li><b>Com evento:</b> o módulo manda <b>uma linha</b> no instante em que o aviso acontece, e nada quando nada muda.</li>
</ul>
<p>O aviso é a mensagem mais importante do sistema, e o evento existe justamente para o módulo avisar sem esperar ser
perguntado. <b>Linha:</b> <code>EVT AVISO CALCA</code> (começa com EVT porque ninguém perguntou).</p>`,
      rubrica: [
        { criterio: 'Conta 1200 linhas (600 comandos + 600 respostas) em 10 min.', pontos: 1 },
        { criterio: 'Aponta o atraso de até 1 s no polling, contra o envio na hora com o evento.', pontos: 1 },
        { criterio: 'Discorda e escreve a linha de evento (ex.: EVT AVISO CALCA), justificando que é mensagem não perguntada.', pontos: 1 }
      ]
    }
  ]
},
{
  id: 'disc-06',
  titulo: 'TAPI: gerando o bytecode, a cache da flash e o TAPI como sistema ciberfísico',
  temas: ['geração de código', 'rótulos e referência para frente', 'AMAT e pior caso', 'XIP e SRAM', 'sistema embarcado × CPS', 'sensores × atuadores'],
  contexto: `<p>O backend do compilador do TAPI gera o bytecode da rotina. Cada instrução ocupa <b>4 bytes</b>. <code>SINAL d, n</code>
acende o dispositivo d no nível n (1 = pisca; 2 = luz forte e som); <code>ESPERA d, t, R</code> espera o botão de d por até
t s e, se o tempo acabar, desvia para o rótulo R (com t = 0 espera sem limite); <code>VAI R</code> é desvio incondicional;
<code>AVISA cuidador</code> manda o aviso; <code>APAGA d</code> apaga o dispositivo. Código de um passo (reforço aos 60 s,
cuidador aos 120 s):</p>
<pre><code>        SINAL meia, 1          ; pisca
        ESPERA meia, 60, R1    ; botão em 60 s?
        VAI OK1
R1:     SINAL meia, 2          ; luz forte e som
        ESPERA meia, 60, C1
        VAI OK1
C1:     AVISA cuidador
        ESPERA meia, 0         ; 0 = sem limite
OK1:    APAGA meia</code></pre>
<p>O módulo agora é um <b>RP2040</b> (Cortex-M0+ a <b>125 MHz</b>, ciclo de 8 ns). O firmware roda direto da flash externa
por uma <b>cache XIP</b> de 16 KB, e as rotinas novas são gravadas nessa mesma flash. Cada dispositivo de peça tem um botão
e uma luz com som; o app do cuidador conversa com o módulo por BLE.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Um colega propõe que o gerador escreva o bytecode do passo acima numa <b>passada só</b>, de cima para baixo,
porque "cada instrução só depende do que já foi lido". Você concorda? Justifique dando o endereço em bytes de
<code>R1</code>, <code>C1</code> e <code>OK1</code> (a primeira instrução fica no byte 0) e explique como o gerador deve
resolver os desvios.</p>`,
      esperado: `<p><b>Endereços:</b> as instruções ficam nos índices 0 a 8, e o endereço é índice × 4. R1 é a 4ª instrução (índice
3) → <b>byte 12</b>; C1 é o índice 6 → <b>byte 24</b>; OK1 é o índice 8 → <b>byte 32</b>.</p>
<p><b>Discordo.</b> <code>ESPERA meia, 60, R1</code> está no byte 4 e precisa do endereço 12; <code>VAI OK1</code> está no
byte 8 e precisa do endereço 32. São <b>referências para frente</b>: quando o gerador emite essas instruções, ainda não
passou pelos rótulos e não sabe os endereços. Numa passada só, de cima para baixo, ele não consegue preenchê-los.</p>
<p><b>Solução:</b> <b>duas passadas</b>. Na primeira o gerador só conta as instruções e monta a <b>tabela de rótulos</b>
(R1 → 12, C1 → 24, OK1 → 32); na segunda emite o bytecode com os endereços. Também é aceito o <b>remendo</b>
(<i>backpatching</i>): emitir o desvio com o endereço vazio, anotar a posição numa lista e preencher quando o rótulo
aparecer.</p>`,
      rubrica: [
        { criterio: 'Calcula R1 = 12, C1 = 24 e OK1 = 32 (índice × 4 bytes).', pontos: 1.25 },
        { criterio: 'Discorda, identificando que ESPERA ... R1 e VAI OK1 apontam para rótulos que ainda não apareceram (referência para frente).', pontos: 1.25 },
        { criterio: 'Propõe duas passadas com tabela de rótulos ou o remendo (backpatching).', pontos: 1 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Na cache XIP, um acerto custa <b>1 ciclo</b> e uma falta custa <b>40 ciclos a mais</b>. A rotina de interrupção
do botão faz <b>100 buscas</b> de instrução. Com a cache aquecida, a taxa de falta é <b>0,5%</b>. Gravar uma rotina nova na
flash leva cerca de <b>50 ms</b>, e nesse tempo a cache não consegue buscar nada na flash. Um colega diz que, como o AMAT
fica perto de 1 ciclo, a rotina de interrupção do botão pode continuar na flash. Você concorda? Justifique calculando o
tempo médio e o tempo do pior caso das 100 buscas e considerando o que acontece durante a gravação.</p>`,
      esperado: `<p><b>Tempo médio:</b> AMAT = acerto + taxa de falta × penalidade = 1 + 0,005 × 40 = <b>1,2 ciclo</b>. 100 buscas
× 1,2 = 120 ciclos × 8 ns = <b>0,96 µs</b>.</p>
<p><b>Pior caso</b> (todas as buscas falham, por exemplo depois de outro código ter ocupado a cache): 100 × (1 + 40) =
4100 ciclos × 8 ns = <b>32,8 µs</b>, cerca de 34 vezes a média.</p>
<p><b>Durante a gravação</b> a flash fica indisponível: se o botão for apertado nesse momento, a rotina de interrupção não
consegue nem começar e espera até <b>50 ms</b>.</p>
<p><b>Conclusão: discordo.</b> O AMAT é uma média; o aperto do botão precisa de resposta garantida no pior caso. A rotina de
interrupção deve ficar na <b>SRAM</b> (no SDK do RP2040, com <code>__not_in_flash_func</code>), onde o tempo não depende da
cache e ela roda mesmo com a flash ocupada pela gravação.</p>`,
      rubrica: [
        { criterio: 'AMAT = 1 + 0,005 × 40 = 1,2 ciclo e 100 buscas ≈ 0,96 µs, usando ciclo de 8 ns.', pontos: 1 },
        { criterio: 'Pior caso: 100 × 41 = 4100 ciclos = 32,8 µs.', pontos: 0.75 },
        { criterio: 'Aponta que durante a gravação a interrupção na flash fica bloqueada (até 50 ms).', pontos: 0.75 },
        { criterio: 'Discorda e põe a rotina na SRAM, justificando que o que importa é o pior caso e não a média.', pontos: 1 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>A equipe quer pôr um <b>sensor de força resistivo (FSR)</b> sob cada peça, para saber se ela foi tirada do
lugar. Na apresentação, um avaliador diz: "isso é só um sistema embarcado: um microcontrolador que acende luzes". Você
concorda? Justifique diferenciando sistema embarcado de sistema ciberfísico (CPS), classificando o botão, a luz com som e o
FSR como sensor ou atuador, e apontando uma particularidade de CPS que o TAPI precisa tratar.</p>`,
      esperado: `<p><b>Definições:</b> um <b>sistema embarcado</b> é um sistema computacional (CPU, memória, interfaces) ligado a um
sistema físico por <b>sensores</b> (do físico para a entrada) e <b>atuadores</b> (da saída para o físico). Um <b>CPS</b> junta
vários módulos desses, ligados por uma rede, e depende da integração contínua entre a parte computacional e a física.</p>
<p><b>Discordo.</b> O módulo RP2040 sozinho é um sistema embarcado, mas o TAPI tem dispositivos espalhados nas peças, o app do
cuidador por rádio, e só avança quando a pessoa pega a peça e aperta o botão: a parte física faz parte do funcionamento.</p>
<p><b>Classificação:</b> botão = <b>sensor</b>; luz e som = <b>atuadores</b>; FSR = <b>sensor</b> (transforma a pressão da
peça num sinal de entrada).</p>
<p><b>Particularidade</b> (uma basta): o <b>tempo importa</b> (a escalada aos 60 s e 120 s não pode atrasar e um aperto curto
não pode ser perdido: firmware sem <code>delay()</code>); os itens ficam <b>distribuídos e expostos</b> (aceitar rotinas e
comandos só de quem é autorizado); a rede sofre <b>interferência</b> (o BLE em 2,4 GHz divide o ar com o Wi-Fi: confirmar o
aviso ao cuidador e repetir se não houver confirmação).</p>`,
      rubrica: [
        { criterio: 'Diferencia sistema embarcado (computador + sensores e atuadores) de CPS (vários módulos em rede integrados ao físico) e discorda com elementos do TAPI.', pontos: 1.25 },
        { criterio: 'Botão e FSR = sensores; luz e som = atuadores.', pontos: 1 },
        { criterio: 'Aponta uma particularidade de CPS (tempo, distribuído e exposto, ou interferência) com exemplo no TAPI.', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-07',
  titulo: 'Saúde: a bomba de infusão que recusa a prescrição errada',
  temas: ['erro léxico × sintático × semântico', 'tabela de símbolos', 'E/S programada × interrupção × DMA', 'Web Serial', 'linhas em pedaços e buffer'],
  contexto: `<p>Num hospital, a enfermagem programa as bombas de infusão a partir de uma página web, numa pequena linguagem de
comandos. A página compila cada linha e só envia à bomba o que passar por todas as análises. (Os limites de vazão abaixo
são <b>valores fictícios do exercício</b>, não referência clínica.)</p>
<pre><code>infunde soro_fisiologico 500 mL em 4 h;</code></pre>
<p>Tokens: INFUNDE, EM, ML (<code>mL</code>), H (<code>h</code>), MIN (<code>min</code>), PV (<code>;</code>),
<b>NUM</b> = <code>[0-9]+</code> (só inteiros) e <b>ID</b> = <code>[a-z][a-z0-9_]*</code>. As palavras <code>infunde</code>,
<code>em</code>, <code>h</code> e <code>min</code> são reservadas. Qualquer outro caractere (fora espaço) é inválido.
Gramática: <code>cmd → INFUNDE ID NUM ML EM NUM unid PV</code> e <code>unid → H | MIN</code>. Cadastro da farmácia, carregado
na tabela de símbolos: <code>soro_fisiologico</code> até 500 mL/h, <code>dipirona</code> até 200 mL/h, <code>heparina</code>
até 25 mL/h.</p>
<p>Dentro da bomba, um microcontrolador move o motor da seringa, vigia um <b>sensor de bolha de ar</b> (um pino digital que
muda quando passa ar pela linha) e, de hora em hora, manda à central de enfermagem um log por UART a <b>115200 bps (8N1)</b>.
A bomba fala com a página pelo cabo USB (Web Serial) e responde com <code>Serial.println</code>: <code>OK ...</code>,
<code>ERR ...</code> ou eventos como <code>EVT BOLHA</code>.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>A enfermagem digitou as linhas <code>infunde heparina 100 mL em 2 h;</code>,
<code>infunde dipirona 100 mL em 30 mim;</code> e <code>infunde soro_fisiologico 2,5 mL em 1 h;</code> e diz que as três
"têm o mesmo tipo de erro: digitação". Você concorda? Classifique o primeiro erro de cada linha pela etapa do compilador que o
detecta e justifique, mostrando a conta da vazão quando ela for necessária.</p>`,
      esperado: `<p><b>Discordo:</b> cada linha para numa etapa diferente.</p>
<p><b>Soro com <code>2,5</code>: erro léxico.</b> NUM só aceita dígitos: o analisador lê <code>2</code> como NUM e encontra a
<code>,</code>, que não pertence a nenhum padrão de token.</p>
<p><b>Dipirona com <code>mim</code>: erro sintático.</b> <code>mim</code> casa com a expressão de ID e não é reservada, então
vira ⟨ID, "mim"⟩: para o léxico, está tudo certo. Quem sabe que naquela posição deveria vir uma unidade é a gramática: a
regra <code>unid</code> esperava H ou MIN e recebeu ID.</p>
<p><b>Heparina: erro semântico.</b> Os tokens e a ordem estão corretos. A vazão é 100 mL ÷ 2 h = <b>50 mL/h</b>, acima dos
<b>25 mL/h</b> da heparina. Só a análise semântica, que consulta a tabela de símbolos e calcula com os valores, percebe.</p>`,
      rubrica: [
        { criterio: 'Classifica "2,5" como erro léxico, porque a vírgula não forma nenhum token.', pontos: 1 },
        { criterio: 'Classifica "mim" como erro sintático, explicando que ele casa com ID e só a gramática sabe que ali vem H ou MIN.', pontos: 1.25 },
        { criterio: 'Classifica a heparina como erro semântico, com a conta 100 ÷ 2 = 50 mL/h > 25 mL/h e a consulta à tabela de símbolos.', pontos: 1.25 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Hoje o firmware faz tudo num laço: testa o pino de bolha a cada volta e manda o log de <b>5760 bytes</b> por
<b>E/S programada</b>, esperando a UART esvaziar antes de escrever cada byte. Um colega propõe enviar o log por
<b>interrupção</b> (uma por byte, <b>4 µs</b> cada); outro propõe <b>DMA</b> (cerca de <b>10 µs</b> de processador no total).
Escolha uma das propostas, justificando com quanto tempo de processador o envio do log consome hoje e em cada proposta e com o
risco que o firmware atual cria para a detecção de bolha.</p>`,
      esperado: `<p><b>Hoje:</b> 8N1 = 10 bits por byte. 5760 × 10 ÷ 115200 = <b>0,5 s</b>. Com E/S programada o processador fica
esse tempo todo esperando a UART, e o teste do pino de bolha, que está no mesmo laço, fica <b>até 0,5 s sem ser feito</b>: uma
bolha pode passar sem alarme.</p>
<p><b>Interrupção:</b> 5760 × 4 µs ≈ <b>23 ms</b> de processador, espalhados nos 0,5 s; entre um byte e outro o laço volta a
testar a bolha. <b>DMA:</b> ≈ <b>10 µs</b>; o controlador de DMA copia os bytes para a UART sozinho. Nos três casos a
transmissão na linha continua levando 0,5 s: o limite é o baud rate; muda só o processador ocupado.</p>
<p><b>Escolha:</b> o esperado é o <b>DMA</b>, por ser um bloco grande e contínuo e liberar o processador quase todo. A
interrupção também é aceita se a justificativa mostrar que ela já elimina o risco da bolha (o laço volta a rodar entre os
bytes) com custo de cerca de 4,6% do tempo do envio.</p>`,
      rubrica: [
        { criterio: 'Calcula 5760 × 10 ÷ 115200 = 0,5 s de processador preso com E/S programada.', pontos: 1 },
        { criterio: 'Aponta que a bolha fica sem ser testada durante o envio.', pontos: 0.75 },
        { criterio: 'Compara ≈ 23 ms (interrupção) e ≈ 10 µs (DMA), notando que o tempo na linha não muda.', pontos: 1 },
        { criterio: 'Escolhe uma proposta com justificativa coerente com as contas e com o risco da bolha.', pontos: 0.75 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>A página lê a serial com o laço abaixo. Um colega quer trocá-lo por um <code>setInterval</code> que, a cada
1 s, pega o que chegou e trata como uma mensagem inteira. Você concorda? Justifique mostrando o que o laço atual faz com três
leituras seguidas que devolvem <code>"OK INF"</code>, <code>"UNDE\\r\\nEVT BO"</code> e <code>"LHA\\r\\n"</code>: o que vai
para <code>trataLinha</code> e o que fica no <code>buffer</code> depois de cada uma.</p>
<pre><code>while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  buffer += decoder.decode(value, { stream: true });
  const lines = buffer.split(/\\r?\\n/);
  buffer = lines.pop();
  for (const linha of lines) trataLinha(linha);
}</code></pre>`,
      esperado: `<div class="tabela-rolavel"><table>
<tr><th>leitura</th><th>buffer antes do split</th><th>vai para trataLinha</th><th>buffer guardado</th></tr>
<tr><td>"OK INF"</td><td>"OK INF"</td><td>nada</td><td>"OK INF"</td></tr>
<tr><td>"UNDE\\r\\nEVT BO"</td><td>"OK INFUNDE\\r\\nEVT BO"</td><td>OK INFUNDE</td><td>"EVT BO"</td></tr>
<tr><td>"LHA\\r\\n"</td><td>"EVT BOLHA\\r\\n"</td><td>EVT BOLHA</td><td>"" (vazio)</td></tr>
</table></div>
<p>O <code>pop()</code> tira o último pedaço do <code>split</code>, que é a linha ainda <b>incompleta</b>, e o guarda no buffer
para ser completado na próxima leitura. Separar por <code>\\r?\\n</code> tira o <code>\\r\\n</code> que o
<code>println</code> põe no fim de cada linha.</p>
<p><b>Discordo do colega.</b> A serial entrega bytes em pedaços que não respeitam as mensagens. A cada 1 s a página poderia
pegar <code>"UNDE\\r\\nEVT BO"</code>: o fim de uma mensagem e o começo de outra. O <code>EVT BOLHA</code> chegaria partido e
não seria reconhecido, justamente o alarme mais importante, e ainda esperaria até 1 s. Só o fim de linha diz onde a mensagem
termina.</p>`,
      rubrica: [
        { criterio: 'Simula as três leituras: nada e buffer "OK INF"; depois OK INFUNDE e buffer "EVT BO"; depois EVT BOLHA e buffer vazio.', pontos: 1.5 },
        { criterio: 'Explica que o pop guarda a linha incompleta no buffer.', pontos: 0.5 },
        { criterio: 'Discorda do setInterval: os pedaços não respeitam as mensagens, o alarme pode chegar partido e só o fim de linha delimita a mensagem.', pontos: 1 }
      ]
    }
  ]
},
{
  id: 'disc-08',
  titulo: 'Transporte: o ônibus que percebe o passageiro na porta fechada',
  temas: ['AFN → AFD', 'construção de subconjuntos', 'TLB e tempo efetivo de acesso', 'page fault e thrashing', 'total acumulado × incremento no rádio', 'taxa da serial 8N1'],
  contexto: `<p>Uma empresa de ônibus urbano instalou um sistema de segurança nas portas, pensando principalmente em idosos e
pessoas com mobilidade reduzida, que demoram mais para subir. Cada uma das 3 portas tem um sensor que gera eventos:
<b>a</b> (porta abriu), <b>f</b> (porta fechou) e <b>p</b> (alguém cruzou o vão). O evento perigoso é alguém cruzar o vão
<b>logo depois</b> de a porta fechar: a sequência de eventos contém <b>fp</b>. O fornecedor entregou este AFN para detectar o
incidente (q0 inicial, q2 final):</p>
<div class="tabela-rolavel"><table>
<tr><th>estado</th><th>a</th><th>f</th><th>p</th></tr>
<tr><td>→ q0</td><td>{q0}</td><td>{q0, q1}</td><td>{q0}</td></tr>
<tr><td>q1</td><td>∅</td><td>∅</td><td>{q2}</td></tr>
<tr><td>* q2</td><td>{q2}</td><td>{q2}</td><td>{q2}</td></tr>
</table></div>
<p>Cada porta tem um contador (Arduino Uno + rádio <b>nRF24L01</b>, ligado por SPI) que fala por rádio de 2,4 GHz com um
Arduino <b>gateway</b>. O gateway passa os dados ao <b>computador de bordo</b> pela USB serial. O computador de bordo roda
Linux embarcado com memória virtual paginada, registra as viagens e mostra um mapa para o motorista.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Um colega quer gravar o AFN do fornecedor direto no Arduino do contador, dizendo que "o programa escolhe a
transição certa quando lê f". Você concorda? Justifique, converta o AFN em AFD pela construção de subconjuntos (só os estados
alcançáveis a partir de {q0}, indicando os finais) e simule o AFD na sequência <code>apfpa</code>.</p>`,
      esperado: `<p><b>Discordo.</b> Ao ler um f, o programa não sabe se aquele f é o do incidente (o próximo evento pode ser p)
ou não (o próximo pode ser a). Um programa que lê um evento por vez e não volta atrás precisa acompanhar <b>todas</b> as
possibilidades ao mesmo tempo, isto é, o conjunto de estados do AFN. Isso é exatamente o AFD obtido pela construção de
subconjuntos.</p>
<div class="tabela-rolavel"><table>
<tr><th>estado do AFD</th><th>a</th><th>f</th><th>p</th><th>final?</th></tr>
<tr><td>→ A = {q0}</td><td>A</td><td>B</td><td>A</td><td>não</td></tr>
<tr><td>B = {q0, q1}</td><td>A</td><td>B</td><td>C</td><td>não</td></tr>
<tr><td>C = {q0, q2}</td><td>C</td><td>D</td><td>C</td><td>sim</td></tr>
<tr><td>D = {q0, q1, q2}</td><td>C</td><td>D</td><td>C</td><td>sim</td></tr>
</table></div>
<p>Finais são os conjuntos que contêm q2. (C e D são equivalentes e podem ser juntados, deixando 3 estados; não é
exigido.)</p>
<p><b>Simulação de <code>apfpa</code>:</b> A –a→ A –p→ A –f→ B –p→ C –a→ C. Termina em C, final: <b>incidente
registrado</b>.</p>`,
      rubrica: [
        { criterio: 'Discorda, explicando que o programa não sabe ao ler f qual caminho seguir e precisa acompanhar o conjunto de estados (AFD).', pontos: 0.75 },
        { criterio: 'Construção de subconjuntos com os 4 estados alcançáveis {q0}, {q0,q1}, {q0,q2}, {q0,q1,q2} e transições corretas.', pontos: 1.75 },
        { criterio: 'Marca como finais os conjuntos que contêm q2.', pontos: 0.25 },
        { criterio: 'Simula apfpa terminando em estado final (incidente).', pontos: 0.75 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Em horário de pico o mapa fica lento. Medições no computador de bordo: acesso à RAM <b>100 ns</b>, consulta à
TLB <b>2 ns</b>, tabela de páginas de um nível (um acesso à RAM para ler a entrada), acerto da TLB <b>95%</b> e
<b>1 page fault a cada 10.000 acessos</b>, cada um custando <b>2 ms</b>. Um colega propõe trocar o processador por um com
TLB maior, com acerto de <b>99%</b>. Você concorda? Justifique calculando o tempo efetivo de acesso hoje e com a TLB maior, e
diga o que de fato deixa o mapa lento e o que você faria.</p>`,
      esperado: `<p><b>Sem page fault:</b> acerto na TLB = 2 + 100 = 102 ns; falta na TLB = 2 + 100 (tabela) + 100 (dado) =
202 ns.</p>
<div class="box-formula">Hoje: 0,95 × 102 + 0,05 × 202 = 107 ns · TLB maior: 0,99 × 102 + 0,01 × 202 = 103 ns</div>
<p><b>Page fault:</b> cada acesso paga, em média, 10<sup>−4</sup> × 2 ms = 10<sup>−4</sup> × 2.000.000 ns = <b>200 ns</b> a
mais. Hoje ≈ <b>307 ns</b>; com a TLB maior ≈ <b>303 ns</b>: ganho de pouco mais de 1%.</p>
<p><b>Conclusão: discordo.</b> O que pesa são os page faults: no pico, o mapa, o registro de viagens e o rádio juntos usam
mais páginas do que a RAM comporta e as páginas vão e voltam da flash (<b>thrashing</b>). A solução é diminuir os page
faults: pôr mais RAM, carregar só o trecho do mapa da rota ou adiar tarefas não essenciais para fora do pico. Com 1 falta a
cada 1.000.000 de acessos, por exemplo, o custo cairia para 2 ns e o acesso médio para ≈ 109 ns.</p>`,
      rubrica: [
        { criterio: 'Calcula 102 ns e 202 ns e o tempo efetivo 107 ns (hoje) e 103 ns (TLB maior).', pontos: 1.25 },
        { criterio: 'Soma o custo médio do page fault: 10⁻⁴ × 2 ms = 200 ns (≈ 307 ns × 303 ns).', pontos: 1 },
        { criterio: 'Discorda, identificando os page faults (thrashing) como causa e propondo reduzir a demanda de memória ou aumentar a RAM.', pontos: 1.25 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Hoje cada contador manda pelo rádio uma mensagem "ENTROU +1" a cada passageiro. Um colega propõe que ele mande,
uma vez por segundo, o <b>total acumulado</b>, numa linha como <code>[Porta 2] ENTRADAS 57 SAIDAS 41</code>, com até
<b>32 bytes</b>, que o gateway repassa ao computador de bordo pela serial a <b>9600 baud (8N1)</b>. Você concorda? Justifique
com o que acontece quando uma mensagem de rádio se perde ou chega repetida e mostre se as 3 portas cabem na serial.</p>`,
      esperado: `<p><b>Concordo.</b> Num sistema ciberfísico a rede sofre <b>interferência do ambiente</b>: o ônibus anda por ruas cheias
de Wi-Fi em 2,4 GHz e a lataria atrapalha o sinal, então mensagens se perdem ou chegam repetidas (reenvio).</p>
<ul>
<li>Com "ENTROU +1": cada mensagem perdida some com um passageiro da contagem e cada repetição conta alguém duas vezes.</li>
<li>Com o total acumulado: se uma mensagem se perde, a do segundo seguinte traz o total certo; se chega repetida, gravar o
mesmo total de novo não muda nada.</li>
</ul>
<p><b>Serial:</b> 8N1 = 10 bits por byte, então 9600 baud = 960 bytes/s, ou 960 ÷ 32 = 30 linhas por segundo. As 3 portas
geram 3 linhas/s = 96 bytes/s, cerca de <b>10%</b> da capacidade: cabem com folga.</p>`,
      rubrica: [
        { criterio: 'Concorda, mostrando que com o total acumulado a perda é corrigida pela mensagem seguinte e a repetição não altera a contagem (e que com +1 ambas erram).', pontos: 1.25 },
        { criterio: 'Liga perda e repetição à interferência do ambiente, particularidade de CPS.', pontos: 0.5 },
        { criterio: 'Calcula 960 bytes/s (10 bits por byte) e 3 × 32 = 96 bytes/s ≈ 10%, concluindo que cabe.', pontos: 1.25 }
      ]
    }
  ]
},
{
  id: 'disc-09',
  titulo: 'Agro: a regra de irrigação ambígua da cooperativa',
  temas: ['gramática ambígua', 'precedência e associatividade', 'prioridade preemptiva × FIFO', 'starvation e aging', 'decisão local × central em CPS'],
  contexto: `<p>Uma cooperativa de pequenos produtores de hortaliças divide um reservatório entre <b>20 estufas</b>. Perder a água
ou deixar uma estufa secar num dia quente compromete a renda de várias famílias. Cada estufa tem um controlador que lê
sensores (umidade do solo, temperatura, botão de alerta manual) e abre a válvula de irrigação segundo regras escritas pelos
técnicos numa pequena DSL:</p>
<pre><code>se solo_seco e calor ou alerta_manual entao irrigar 15 min;</code></pre>
<p>A gramática das condições, escrita às pressas, é: <code>C → C e C | C ou C | nao C | ( C ) | ATOMO</code>.</p>
<p>O controlador roda um pequeno sistema operacional com prioridades, e todos os controladores falam com um broker
<b>MQTT</b> na sede da cooperativa.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Um técnico diz que a condição <code>solo_seco e calor ou alerta_manual</code> "só pode ter um significado".
Você concorda? Justifique com as duas árvores sintáticas que a gramática permite para essa condição, dando valores dos
átomos em que elas levam a decisões de irrigação diferentes, e diga como a gramática deve ser corrigida para que
<code>e</code> seja avaliado antes de <code>ou</code>.</p>`,
      esperado: `<p><b>Discordo: a gramática é ambígua.</b> Abreviando os átomos por s, c e m, a mesma condição tem duas
árvores:</p>
<pre><code>Árvore 1: (s e c) ou m          Árvore 2: s e (c ou m)
        ou                              e
       /  \\                            / \\
      e    m                          s   ou
     / \\                                  /  \\
    s   c                                c    m</code></pre>
<p><b>Valores:</b> s = falso (solo úmido), c = verdadeiro, m = verdadeiro (o técnico acionou o alerta). Árvore 1:
(F e V) ou V = <b>verdadeiro</b>, irriga. Árvore 2: F e (V ou V) = <b>falso</b>, não irriga. O alerta manual existe para
forçar a irrigação, e a leitura 2 o anula. (Outros valores com o mesmo efeito também valem.)</p>
<p><b>Correção:</b> um não terminal por nível de precedência (nao &gt; e &gt; ou), com recursão à esquerda para associar à
esquerda:</p>
<pre><code>C → C ou T | T
T → T e F  | F
F → nao F | ( C ) | ATOMO</code></pre>
<p>Ela só gera a árvore 1; para a outra leitura o técnico escreve <code>solo_seco e (calor ou alerta_manual)</code>.</p>`,
      rubrica: [
        { criterio: 'Mostra as duas árvores sintáticas distintas e conclui que a gramática é ambígua.', pontos: 1.25 },
        { criterio: 'Dá valores em que as árvores divergem (ex.: s = F, c = V, m = V) e mostra as duas decisões.', pontos: 1 },
        { criterio: 'Propõe gramática com um nível por precedência (ou acima de e, e acima de nao/parênteses), sem ambiguidade.', pontos: 1.25 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Três tarefas do controlador (tempos em ms; prioridade 1 é a mais alta): <b>Log</b> chega em 0, usa 6 de
processador, prioridade 3; <b>Sensores</b> chega em 1, usa 3, prioridade 2; <b>Válvula</b> chega em 3, usa 2, prioridade 1. A
válvula precisa terminar em até <b>3 ms</b> depois de chegar. Escolha entre <b>FIFO</b> e <b>prioridade preemptiva</b>,
justificando com a linha do tempo de cada política e o instante em que a válvula termina, e diga que risco a política
escolhida traz para o log se a tarefa de sensores passar a chegar a cada 3 ms.</p>`,
      esperado: `<p><b>Linhas do tempo:</b></p>
<ul>
<li>Prioridade preemptiva: <code>L 0–1 · S 1–3 · V 3–5 · S 5–6 · L 6–11</code> (S toma o processador do log ao chegar; V
toma de S).</li>
<li>FIFO: <code>L 0–6 · S 6–9 · V 9–11</code>.</li>
</ul>
<p><b>Escolha: prioridade preemptiva.</b> O prazo da válvula é 3 + 3 = 6 ms. Na preemptiva ela termina em <b>5</b> e cumpre;
na FIFO termina em <b>11</b> e perde o prazo por 5 ms, porque espera o log inteiro.</p>
<p><b>Risco:</b> se os sensores chegarem a cada 3 ms usando 3 ms, ocupam 100% do processador e sempre têm prioridade maior que
o log: o log <b>nunca</b> executa (<b>starvation</b>). Solução: <b>envelhecimento (aging)</b>, em que a prioridade de quem
espera sobe aos poucos até ele rodar (e rever o período dos sensores, que não deveria ocupar o processador todo).</p>`,
      rubrica: [
        { criterio: 'Linha do tempo preemptiva (L 0–1, S 1–3, V 3–5, S 5–6, L 6–11) e FIFO (L 0–6, S 6–9, V 9–11) corretas.', pontos: 1.5 },
        { criterio: 'Escolhe a prioridade preemptiva porque a válvula termina em 5 ≤ 6, contra 11 na FIFO.', pontos: 1 },
        { criterio: 'Identifica starvation do log e propõe aging.', pontos: 1 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>A diretoria sugere tirar as regras dos controladores: cada estufa só mandaria as leituras à sede pelo MQTT, e a
sede decidiria e mandaria abrir ou fechar cada válvula. Você concorda? Justifique com o par de requisitos contraditórios
"economia de escala (decidir tudo num lugar central) × localização (decidir perto do físico)" e com pelo menos duas
particularidades de um sistema ciberfísico, e proponha onde cada decisão deve ficar.</p>`,
      esperado: `<p><b>Discordo</b> de tirar a decisão do controlador (concordar em parte também é aceito, se a proposta mantiver o
fechamento da válvula no local).</p>
<ul>
<li><b>Interferência e rede que cai:</b> as estufas ficam espalhadas. Se a válvula depender de um "fecha" vindo da sede, uma
queda da rede no meio da irrigação deixa a válvula aberta e gasta a água de todos.</li>
<li><b>Tempo de resposta:</b> num dia quente a estufa não pode esperar a rede voltar para irrigar.</li>
<li><b>Itens distribuídos e expostos:</b> com tudo comandado pela rede, quem invadir a sede abre ou fecha as 20 válvulas de
uma vez.</li>
</ul>
<p><b>Proposta:</b> a <b>localização</b> fica com o controlador, que decide com suas regras e fecha a válvula sozinho quando
o tempo acaba. A <b>economia de escala</b> fica com a sede, que vê as 20 estufas juntas, mostra o painel e ajusta parâmetros
das regras (por exemplo, quantas estufas irrigam ao mesmo tempo para dividir o reservatório).</p>`,
      rubrica: [
        { criterio: 'Toma posição (discorda ou concorda em parte) usando o par economia de escala × localização.', pontos: 0.75 },
        { criterio: 'Aplica pelo menos duas particularidades de CPS (rede que cai ou sofre interferência, tempo de resposta, exposição a ataques) ao cenário (0,75 cada).', pontos: 1.5 },
        { criterio: 'Propõe a divisão: decisão e fechamento da válvula no controlador, visão geral e ajuste de parâmetros na sede.', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-10',
  titulo: 'Indústria: o braço colaborativo que divide a bancada com o operador',
  temas: ['recursão à esquerda', 'fatoração à esquerda', 'hazard de controle', 'previsão de desvio', 'pior caso × CPI médio', 'serial não bloqueante'],
  contexto: `<p>Numa fábrica de autopeças, um braço robótico colaborativo separa peças numa bancada onde também trabalham operadores.
Os técnicos de processo programam o braço numa DSL de comandos, que o computador da célula compila e envia ao controlador do
braço por uma linha serial. Exemplo:</p>
<pre><code>move x 120; move z 40 ate sensor_peca; garra fecha; espera 200; move x 0</code></pre>
<p>Gramática original (tokens em maiúsculas):</p>
<pre><code>seq  → seq ; cmd | cmd
cmd  → MOVE eixo NUM | MOVE eixo NUM ATE ID | ESPERA NUM | GARRA est
eixo → X | Y | Z
est  → ABRE | FECHA</code></pre>
<p>O controlador do braço usa um processador com <b>pipeline de 5 estágios a 200 MHz</b> e precisa reagir à <b>cortina de
luz</b> que detecta a mão do operador: se a mão entra na área do braço, o movimento tem de parar.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Um colega quer implementar a gramática original direto num analisador descendente recursivo (uma função por
não terminal, escolhendo a regra pelo próximo token). Você concorda? Justifique explicando o que acontece com a função
<code>seq()</code> e com as duas regras de <code>cmd</code> que começam com <code>MOVE eixo NUM</code>, e mostre como
reescrever essas regras para que o analisador funcione.</p>`,
      esperado: `<p><b>Discordo.</b> A gramática tem dois problemas para um analisador descendente com um token de previsão:</p>
<ul>
<li><b>Recursão à esquerda</b> em <code>seq → seq ; cmd</code>: a função <code>seq()</code> começa chamando
<code>seq()</code> antes de consumir qualquer token. A chamada se repete sem fim (recursão infinita, estouro de pilha).</li>
<li><b>Prefixo comum</b> em <code>cmd</code>: as regras <code>MOVE eixo NUM</code> e <code>MOVE eixo NUM ATE ID</code> começam
iguais. Olhando só o token MOVE, a função <code>cmd()</code> não sabe qual regra escolher; precisaria voltar atrás.</li>
</ul>
<p><b>Reescrita</b> (eliminar a recursão à esquerda e fatorar à esquerda):</p>
<pre><code>seq   → cmd seq'
seq'  → ; cmd seq' | ε
cmd   → MOVE eixo NUM resto | ESPERA NUM | GARRA est
resto → ATE ID | ε</code></pre>
<p>Agora <code>seq()</code> consome um comando antes de repetir, e <code>cmd()</code> escolhe pelo primeiro token (MOVE, ESPERA
ou GARRA). A decisão entre <code>ATE ID</code> e ε fica para <code>resto()</code>, que olha se o próximo token é ATE.</p>`,
      rubrica: [
        { criterio: 'Discorda e explica que a recursão à esquerda faz seq() chamar a si mesma sem consumir token (recursão infinita).', pontos: 1.25 },
        { criterio: 'Explica que o prefixo comum MOVE eixo NUM impede escolher a regra de cmd olhando um token.', pontos: 1 },
        { criterio: 'Reescreve com seq → cmd seq\', seq\' → ; cmd seq\' | ε e cmd → MOVE eixo NUM resto, resto → ATE ID | ε.', pontos: 1.25 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>No controlador do braço, sem contar os desvios, o CPI é <b>1,1</b>. <b>15%</b> das instruções são desvios,
resolvidos no estágio EX, com <b>2 ciclos</b> de penalidade a cada desvio mal previsto; <b>60%</b> dos desvios são tomados. A
equipe precisa escolher entre <b>prever sempre "não tomado"</b> e um <b>preditor dinâmico com 90% de acerto</b>, que ocupa
mais área no chip. Escolha uma das opções, justificando com o CPI e o tempo de 10<sup>6</sup> instruções em cada caso, e diga se
o CPI médio basta para garantir o tempo de reação à cortina de luz.</p>`,
      esperado: `<p>Período = 1 / 200 MHz = <b>5 ns</b>. A penalidade entra só nos desvios <b>mal previstos</b>.</p>
<ul>
<li><b>Prever não tomado:</b> erra os 60% tomados. CPI = 1,1 + 0,15 × 0,6 × 2 = 1,1 + 0,18 = <b>1,28</b>.
Tempo = 1,28 × 10<sup>6</sup> × 5 ns = <b>6,40 ms</b>.</li>
<li><b>Preditor 90%:</b> erra 10%. CPI = 1,1 + 0,15 × 0,1 × 2 = 1,1 + 0,03 = <b>1,13</b>.
Tempo = 1,13 × 10<sup>6</sup> × 5 ns = <b>5,65 ms</b>.</li>
</ul>
<p><b>Escolha:</b> o preditor deixa o programa cerca de 1,28 / 1,13 ≈ <b>1,13 vez</b> mais rápido, porque reduz as bolhas do
hazard de controle. Também se aceita "prever não tomado" se a justificativa for o custo de área e a diferença pequena
(0,75 ms por milhão de instruções).</p>
<p><b>Cortina de luz:</b> o CPI médio <b>não basta</b>. Ele é uma média; um requisito de segurança exige o <b>pior caso</b>
(todos os desvios mal previstos, faltas na cache, interrupções no meio). O tempo de reação deve ser calculado ou medido no pior
caso, e a cortina deve usar um caminho curto e previsível: interrupção de alta prioridade e, em geral, um circuito de segurança
em hardware que corta o motor sem depender do software.</p>`,
      rubrica: [
        { criterio: 'Calcula CPI 1,28 (não tomado) e 1,13 (preditor), usando a taxa de erro e não a de acerto.', pontos: 1.25 },
        { criterio: 'Converte para tempo com período de 5 ns: 6,40 ms e 5,65 ms.', pontos: 0.75 },
        { criterio: 'Escolhe uma opção com justificativa coerente com os números (ganho ≈ 1,13 ou custo de área).', pontos: 0.5 },
        { criterio: 'Diz que o CPI médio não garante o tempo de reação: segurança exige pior caso (e cita como garantir).', pontos: 1 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O controlador recebe os comandos compilados como linhas de texto pela serial, cada uma terminada em
<code>\\n</code>. A primeira versão do firmware fazia <code>String cmd = esperaComando();</code> no <code>loop()</code>, uma
função que só retorna quando chega o <code>\\n</code>; depois vinha <code>verificaCortina()</code>. Um colega diz que isso
está bom, "porque os comandos são curtos". Os bytes chegam em pedaços: três voltas do <code>loop()</code> encontram
<code>MOVE X 1</code>, <code>20\\nGARRA FE</code> e <code>CHA\\n</code>. Você concorda com o colega? Justifique e descreva como
a função de recepção deve tratar esses pedaços sem travar o <code>loop()</code>.</p>`,
      esperado: `<p><b>Discordo.</b> <code>esperaComando()</code> é <b>bloqueante</b>: enquanto o <code>\\n</code> não chega, o programa
fica parado dentro dela e <code>verificaCortina()</code> não roda. O tamanho do comando não importa; importa quanto tempo a
linha demora para chegar. Se o computador da célula atrasa o próximo comando, ou uma linha chega cortada, o braço segue em
movimento sem ninguém olhar a cortina de luz, com o operador ao lado.</p>
<p><b>Recepção não bloqueante:</b> a cada volta, ler só os bytes que já chegaram e guardar a linha incompleta:</p>
<pre><code>while (Serial.available() > 0) {
  char c = Serial.read();
  if (c == '\\n') { trataComando(linha); linha = ""; }
  else linha += c;              // pedaço guardado para a próxima volta
}</code></pre>
<p>Com os pedaços: volta 1 guarda <code>"MOVE X 1"</code> e não executa nada; volta 2 completa e <b>executa MOVE X 120</b> e
guarda <code>"GARRA FE"</code>; volta 3 completa e <b>executa GARRA FECHA</b>. Em todas as voltas o <code>loop()</code> chega a
<code>verificaCortina()</code>.</p>`,
      rubrica: [
        { criterio: 'Discorda: a espera pelo \\n é bloqueante e deixa a cortina de luz sem verificação enquanto a linha não chega.', pontos: 1 },
        { criterio: 'Descreve a recepção com available()/read() que acumula a linha e só trata o comando no \\n, sem laço que espere bytes novos.', pontos: 1.25 },
        { criterio: 'Mostra que MOVE X 120 executa na 2ª volta e GARRA FECHA na 3ª.', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-11',
  titulo: 'Casa: o lembrete de remédio de quem mora sozinha',
  temas: ['código de 3 endereços', 'otimização de laço e volatile', 'produtor-consumidor', 'deadlock', 'event loop', 'async/await'],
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
uma thread de rádio recebe os eventos BLE e os coloca numa <b>fila de 8 posições</b>, de onde uma thread de regras os retira.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>No código de 3 endereços da regra, o teste do laço começa com <code>L1: _T1 = tomou == 0</code> e
<code>ifFalse _T1 goto L2</code>. Um otimizador percebeu que nenhuma instrução do laço escreve em <code>tomou</code>, moveu
<code>_T1 = tomou == 0</code> para antes de <code>L1</code> e reaproveitou <code>_T1</code> também no teste final
<code>se (tomou == 0)</code>. Você manteria essa otimização? Justifique simulando o caso em que Dona Lúcia abre a tampa durante
a <b>segunda espera</b>, com e sem a otimização, e diga o que o compilador precisa saber sobre <code>tomou</code>.</p>`,
      esperado: `<p><b>Sem a otimização:</b> 1ª volta: <code>tomou</code> = 0, toca, espera, tentativas = 1. 2ª volta: toca e, durante a
espera, <code>tomou</code> vira 1; tentativas = 2. Em L1 o teste relê <code>tomou</code>: <code>tomou == 0</code> é falso, sai
do laço; o teste final também é falso. <b>2 lembretes, filha não é avisada.</b></p>
<p><b>Com a otimização:</b> <code>_T1</code> é calculado uma vez, com <code>tomou</code> = 0, e fica verdadeiro para sempre. O
laço não vê a tampa aberta e para só quando <code>tentativas</code> chega a 3: <b>3 lembretes</b>, e o teste final usa o mesmo
<code>_T1</code>, então <b>a filha é avisada com o remédio já tomado</b> (alarme falso, depois de 3 × 300 s = 15 min).</p>
<p><b>Não manteria</b> a otimização como está. Ela só é correta num programa de uma thread; aqui <code>tomou</code> é escrita
por outra thread. O compilador precisa saber que a variável é <b>compartilhada</b> e pode mudar fora do código que ele vê (em C,
<code>volatile</code> ou, melhor, acesso atômico ou sincronizado), para reler a memória a cada teste. Também se aceita "manteria
a otimização para as outras variáveis, marcando <code>tomou</code> como volatile/atômica".</p>`,
      rubrica: [
        { criterio: 'Simula sem a otimização: 2 lembretes e a filha não é avisada.', pontos: 1 },
        { criterio: 'Simula com a otimização: o laço não vê a tampa, 3 lembretes e aviso à filha (alarme falso).', pontos: 1.25 },
        { criterio: 'Conclui que a otimização é errada porque tomou é escrita por outra thread e diz que a variável deve ser marcada como compartilhada (volatile/atômica).', pontos: 1.25 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>A fila entre a thread de rádio (produtora) e a de regras (consumidora) usa três semáforos:
<code>vazias = 8</code>, <code>cheias = 0</code> e <code>mutex = 1</code>. Um colega escreveu a produtora pegando o mutex
primeiro e diz que "a ordem dos dois DOWN não importa, porque os dois vêm antes de mexer na fila":</p>
<pre><code>Produtora                      Consumidora
DOWN(mutex); DOWN(vazias)      DOWN(cheias); DOWN(mutex)
  põe evento na fila             tira evento da fila
UP(mutex); UP(cheias)          UP(mutex); UP(vazias)</code></pre>
<p>Você concorda? Justifique mostrando uma sequência de passos com a fila cheia e diga qual deve ser a ordem na produtora.</p>`,
      esperado: `<p><b>Discordo.</b> Com a fila cheia (<code>vazias</code> = 0, <code>cheias</code> = 8):</p>
<ul>
<li>A produtora faz DOWN(mutex): consegue (mutex vai a 0).</li>
<li>A produtora faz DOWN(vazias): vazias = 0, então ela <b>dorme segurando o mutex</b>.</li>
<li>A consumidora faz DOWN(cheias): consegue.</li>
<li>A consumidora faz DOWN(mutex): o mutex está com a produtora, então ela também dorme.</li>
</ul>
<p>A produtora espera uma posição vazia, que só a consumidora libera; a consumidora espera o mutex, que só a produtora libera:
<b>deadlock</b>. O hub para de tratar os eventos, inclusive os do pingente de queda.</p>
<p><b>Ordem correta:</b> primeiro o semáforo de condição, depois o mutex: <code>DOWN(vazias); DOWN(mutex)</code>. Assim a
produtora só pega o mutex quando já tem uma posição garantida e nunca dorme segurando o mutex.</p>`,
      rubrica: [
        { criterio: 'Mostra a sequência com a fila cheia: produtora pega o mutex e dorme em vazias; consumidora dorme no mutex.', pontos: 1.5 },
        { criterio: 'Nomeia a situação como deadlock, explicando que cada thread espera algo que só a outra libera.', pontos: 1 },
        { criterio: 'Dá a ordem correta DOWN(vazias) antes de DOWN(mutex), com a regra de não dormir segurando o mutex.', pontos: 1 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Na versão nova, o hub roda as regras em JavaScript (Node.js). O porta-comprimidos é um Arduino ligado ao hub pela
USB serial: manda a linha <code>EVT TAMPA ABERTA</code> quando a tampa abre e toca o lembrete quando recebe <code>BIPE</code>.
Já existe <code>aguardarTampa(ms)</code>, que devolve uma Promise: resolve com <code>'ABERTA'</code> se a linha da tampa chegar
antes de <code>ms</code> milissegundos, ou com <code>null</code> se o tempo acabar. Para a espera de 5 minutos, um colega
propõe um laço que confere o relógio até passar 300 s; outro propõe <code>await aguardarTampa(300000)</code>. Escolha uma das
propostas, justificando com o que acontece com a linha <code>EVT TAMPA ABERTA</code> durante a espera, e escreva a regra do
remédio da manhã com a proposta escolhida.</p>`,
      esperado: `<p><b>Escolha: <code>await aguardarTampa(300000)</code>.</b> O Node.js tem uma thread só para o código JavaScript.
O laço que confere o relógio é uma <b>espera ocupada</b>: enquanto ele gira, o event loop não roda nenhum outro código, então a
linha <code>EVT TAMPA ABERTA</code> fica parada na fila de eventos e só seria tratada depois dos 5 minutos. A regra nunca veria
a tampa aberta a tempo, e o hub também deixaria de tratar o pingente de queda. Com <code>await</code>, só a função da regra fica
suspensa; o event loop continua livre, recebe a linha da tampa e resolve a Promise.</p>
<pre><code>async function remedioManha() {
  for (let tentativas = 0; tentativas &lt; 3; tentativas++) {
    enviarLinha('BIPE');                      // tocar(lembrete)
    const r = await aguardarTampa(300000);    // até 5 min
    if (r === 'ABERTA') return;               // tomou: fim da regra
  }
  avisar('filha');                            // 3 lembretes sem abrir
}</code></pre>
<p>A variável <code>tomou</code>, escrita por outra thread, deixa de existir: a abertura da tampa chega como evento.</p>`,
      rubrica: [
        { criterio: 'Escolhe o await e explica que o laço de espera ocupa a única thread do JavaScript e impede o tratamento da linha da tampa.', pontos: 1.25 },
        { criterio: 'Explica que o await suspende só a função da regra, deixando o event loop livre.', pontos: 0.5 },
        { criterio: 'Regra async com até 3 BIPEs, await aguardarTampa(300000), saída ao receber ABERTA e aviso à filha depois de 3 tentativas.', pontos: 1.25 }
      ]
    }
  ]
},
{
  id: 'disc-12',
  titulo: 'Educação: o monitor de CO₂ da sala de aula',
  temas: ['hierarquia de Chomsky', 'expressão regular × autômato de pilha', 'cache de mapeamento direto', 'falta por conflito', 'AMAT', 'bloqueante × não bloqueante'],
  contexto: `<p>Uma escola pública instalou em cada sala um monitor de CO₂: com 35 alunos (alguns com asma) e janelas fechadas, o CO₂ sobe
e indica ar mal renovado. O monitor mostra um semáforo para a professora (nesta escola: verde abaixo de 1000 ppm, amarelo de
1000 a 1500 ppm, vermelho acima de 1500 ppm; são os limiares adotados no exercício) e manda pacotes ao servidor da secretaria,
que gera relatórios por sala.</p>
<p>O monitor usa um microcontrolador com uma pequena <b>cache de dados</b>. Cada pacote enviado ao servidor tem o <b>código da
sala</b> (uma letra maiúscula seguida de exatamente 3 dígitos, ex.: <code>B204</code>) seguido das leituras, codificadas como
símbolos: <b>c</b> (uma leitura de CO₂) e <b>t</b> (a temperatura correspondente). Um pacote válido tem n leituras de CO₂
seguidas das n temperaturas, sem espaços, no formato c<sup>n</sup>t<sup>n</sup> com n ≥ 1 (ex.: <code>B204cccttt</code>,
com n = 3).</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Um colega propôs validar o pacote inteiro no servidor com uma única expressão regular,
<code>[A-Z][0-9][0-9][0-9]c+t+</code>, "porque o formato é simples". Você concorda? Justifique classificando na hierarquia de
Chomsky as duas partes do pacote (o código da sala e as leituras c<sup>n</sup>t<sup>n</sup>), dizendo que máquina reconhece
cada uma, e indique como o validador deve conferir as leituras.</p>`,
      esperado: `<p><b>Discordo</b> (a expressão serve para o código da sala, mas não para as leituras).</p>
<ul>
<li><b>Código da sala:</b> linguagem <b>regular</b> (é até finita: 26 × 1000 = 26.000 cadeias). Basta um <b>AFD</b>, e
<code>[A-Z][0-9][0-9][0-9]</code> está correta.</li>
<li><b>Leituras c<sup>n</sup>t<sup>n</sup>:</b> linguagem <b>livre de contexto, não regular</b> (é a a<sup>n</sup>b<sup>n</sup>).
É preciso contar quantos c vieram para comparar com os t, e n não tem limite; um AFD tem número finito de estados e não consegue
contar sem limite. A expressão <code>c+t+</code> aceita pacotes errados, como <code>B204ccct</code> (3 leituras, 1 temperatura).</li>
</ul>
<p><b>Como conferir:</b> com um <b>autômato de pilha</b> (empilha um símbolo a cada c, desempilha um a cada t, aceita se a pilha
esvazia no fim) ou com um analisador sintático baseado numa gramática livre de contexto, como <code>L → c L t | c t</code>.
Também se aceita: a expressão regular confere só a forma (c+t+) e a <b>análise semântica</b> confere, com dois contadores, que
o número de c é igual ao de t.</p>`,
      rubrica: [
        { criterio: 'Classifica o código da sala como regular, reconhecido por AFD (a expressão serve para ele).', pontos: 0.75 },
        { criterio: 'Classifica cⁿtⁿ como livre de contexto e não regular, justificando que é preciso contar sem limite e o AFD tem estados finitos.', pontos: 1.25 },
        { criterio: 'Mostra que c+t+ aceita pacote errado (número de c diferente do de t), com exemplo.', pontos: 0.5 },
        { criterio: 'Indica autômato de pilha / analisador com gramática livre de contexto, ou contagem na análise semântica.', pontos: 1 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>A cache de dados tem <b>256 B</b>, mapeamento direto, blocos de <b>16 B</b>. O firmware calcula as médias com
o laço abaixo; <code>co2</code> começa em <code>0x20000000</code> e <code>temp</code> em <code>0x20000100</code> (inteiros de
4 bytes, 64 elementos cada). Acerto custa 1 ciclo e falta custa 20 ciclos a mais.</p>
<pre><code>for (i = 0; i &lt; 64; i++) {
    soma_c += co2[i];
    soma_t += temp[i];
}</code></pre>
<p>Há duas propostas: trocar o microcontrolador por um com cache de <b>512 B</b> (mesmo mapeamento e bloco, mais caro) ou
manter o chip e começar <code>temp</code> <b>16 B depois</b> (<code>0x20000110</code>). Explique por que o laço tem tantas faltas
hoje e escolha uma das propostas, justificando com o número de faltas e o AMAT antes e depois.</p>`,
      esperado: `<p><b>Hoje:</b> a cache tem 256 / 16 = 16 linhas. Índice = (endereço / 16) mod 16. <code>co2[0]</code>: 0x20000000 →
índice 0; <code>temp[0]</code>: 0x20000100 → bloco 0x2000010, índice 0. Os vetores estão a 256 B de distância, o tamanho
exato da cache, então <code>co2[i]</code> e <code>temp[i]</code> caem sempre na <b>mesma linha</b> e um expulsa o outro a cada
acesso. Resultado: <b>128 faltas em 128 acessos</b> (96 delas são <b>faltas por conflito</b>; só 32 são compulsórias).
AMAT = 1 + 1,0 × 20 = <b>21 ciclos</b>.</p>
<p><b>Depois (as duas propostas dão o mesmo resultado):</b></p>
<ul>
<li>Cache de 512 B: 32 linhas; <code>temp[0]</code> cai no índice 0x2000010 mod 32 = 16, longe de <code>co2</code> (índices 0 a 15).</li>
<li><code>temp</code> em 0x20000110: <code>temp[i]</code> cai na linha seguinte à de <code>co2[i]</code>.</li>
</ul>
<p>Sobram só as faltas compulsórias: cada bloco guarda 4 inteiros, 64 / 4 = 16 blocos por vetor → <b>32 faltas em 128
acessos (25%)</b>. AMAT = 1 + 0,25 × 20 = <b>6 ciclos</b>, 3,5 vezes melhor.</p>
<p><b>Escolha:</b> deslocar <code>temp</code> em 16 B, porque dá o mesmo ganho sem custo de hardware. Também se aceita a cache
maior se a justificativa for proteger outros vetores do firmware contra conflitos parecidos.</p>`,
      rubrica: [
        { criterio: 'Mostra que co2[i] e temp[i] caem no mesmo índice (0) e classifica as faltas como conflito.', pontos: 1 },
        { criterio: 'Hoje: 128 faltas em 128 acessos e AMAT = 21 ciclos.', pontos: 0.75 },
        { criterio: 'Depois: 32 faltas (25%) e AMAT = 6 ciclos, para a proposta escolhida.', pontos: 1 },
        { criterio: 'Escolha coerente: mesmo resultado, deslocar é de graça (ou cache maior com justificativa).', pontos: 0.75 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O firmware atual do monitor é este (o botão "silenciar" vai do pino 2 ao GND, com <code>INPUT_PULLUP</code>).
A professora reclama que o botão quase nunca funciona, e a equipe nota que o LED de vida só muda a cada 10 s.</p>
<pre><code>void loop() {
  int ppm = leCO2();                 // lê o sensor
  atualizaSemaforo(ppm);             // acende verde, amarelo ou vermelho
  enviaLeitura(ppm);                 // manda a leitura ao servidor
  inverteLedVida();                  // deveria piscar a cada 1 s
  if (digitalRead(2) == LOW) silenciaBipe();
  delay(10000);                      // espera 10 s
}</code></pre>
<p>Um colega propõe só trocar <code>delay(10000)</code> por <code>delay(100)</code>. Você concorda? Justifique explicando a
causa dos dois sintomas e diga como o <code>loop()</code> deve ser reescrito.</p>`,
      esperado: `<p><b>Causa:</b> o <code>delay(10000)</code> é <b>bloqueante</b>: o programa fica parado 10 s em cada volta. O botão
só é lido no instante entre um delay e outro, uma vez a cada 10 s, então só funciona se a professora estiver apertando nesse
instante. O LED de vida também só muda quando a volta acontece, a cada 10 s.</p>
<p><b>Discordo do colega.</b> Com <code>delay(100)</code> o programa continua bloqueante e todas as tarefas passam a ter o mesmo
ritmo: o LED muda a cada 100 ms (não a cada 1 s), e o sensor é lido e a leitura enviada ao servidor 10 vezes por segundo, 100
vezes mais do que o necessário. O botão melhora, mas um aperto curto ainda pode cair dentro do delay.</p>
<p><b>Reescrita:</b> sem <code>delay()</code>; cada tarefa confere com <code>millis()</code> se já passou o seu intervalo:</p>
<pre><code>unsigned long agora = millis();
if (agora - ultimaLeitura >= 10000) { ultimaLeitura = agora; /* lê, semáforo, envia */ }
if (agora - ultimoPisca >= 1000)    { ultimoPisca = agora; inverteLedVida(); }
if (digitalRead(2) == LOW) silenciaBipe();      // a cada volta</code></pre>`,
      rubrica: [
        { criterio: 'Atribui os dois sintomas ao delay(10000) bloqueante (botão lido uma vez a cada 10 s, LED só muda a cada volta).', pontos: 1 },
        { criterio: 'Discorda do delay(100): continua bloqueante e muda o ritmo de todas as tarefas (leituras e envios demais, LED errado).', pontos: 0.75 },
        { criterio: 'Reescreve com millis(): leitura a cada 10 s, LED a cada 1 s e botão a cada volta, sem delay().', pontos: 1.25 }
      ]
    }
  ]
},
{
  id: 'disc-13',
  titulo: 'Agro: as estufas da cooperativa',
  temas: ['linguagem não regular', 'analisador sintático', 'IC × CPI × T', 'Lei de Amdahl', 'delay × millis'],
  contexto: `<p>Uma cooperativa agrícola tem <b>40 estufas</b>, cada uma com um controlador Arduino que liga a bomba de irrigação.
O agrônomo escreve as regras de irrigação numa pequena linguagem, dentro de um app, que compila a regra e a envia ao
controlador. Exemplo de regra:</p>
<pre><code>se (umidade &lt; 30 e (hora &gt; 6 ou chuva == 0)) entao liga bomba 10min;</code></pre>
<p>Nas últimas semanas apareceram três problemas: algumas regras com <b>parênteses faltando</b> chegaram aos controladores e
foram ignoradas sem aviso; o servidor central, que simula as regras de todas as estufas antes de enviar, está <b>lento demais</b>
na época de plantio; e numa estufa o operador apertou o <b>botão de emergência</b> com a bomba ligada e <b>ela só desligou
minutos depois</b>, alagando os canteiros.</p>
<p>Você é a pessoa responsável pela parte técnica do projeto. Em todos os itens, a justificativa das decisões vale mais do que
a simples citação de técnicas.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Um colega propôs validar as regras no app usando <b>apenas uma expressão regular</b>, sem escrever um analisador
sintático, "porque é mais simples". Você concorda ou discorda? Justifique considerando os parênteses aninhados das regras e
indique qual etapa do compilador deve detectar uma regra com parêntese faltando.</p>`,
      esperado: `<p><b>Discordo.</b> Validar os parênteses exige garantir que cada <code>(</code> aberto tenha o seu <code>)</code>, em
qualquer profundidade. Essa estrutura é do tipo a<sup>n</sup>b<sup>n</sup>, que <b>não é regular</b>: uma expressão regular
equivale a um AFD, que tem um número finito de estados e por isso não consegue contar uma profundidade sem limite.</p>
<p>É preciso uma <b>gramática livre de contexto</b>, reconhecida por um analisador com pilha (autômato de pilha ou analisador
descendente recursivo). O parêntese faltando é um <b>erro sintático</b>, detectado pelo <b>analisador sintático</b>; o léxico só
separa os tokens.</p>`,
      rubrica: [
        { criterio: 'Discorda, explicando que o aninhamento de parênteses (aⁿbⁿ) não é regular e que um AFD/expressão regular tem memória finita.', pontos: 1.75 },
        { criterio: 'Diz que é preciso uma gramática livre de contexto, reconhecida com pilha (autômato de pilha ou descendente recursivo).', pontos: 1 },
        { criterio: 'Atribui a detecção do parêntese faltando ao analisador sintático (erro sintático).', pontos: 0.75 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Para acelerar o servidor de simulação, a equipe tem dois planos e só pode pagar um.
<b>Plano 1:</b> trocar o processador por um com <b>clock 2 vezes maior</b>; neste programa, o CPI sobe de <b>1,0 para 1,5</b>.
<b>Plano 2:</b> manter o processador e paralelizar em <b>4 núcleos</b> a avaliação das regras, que é <b>80% do tempo</b> de
execução; o restante continua sequencial. Escolha um dos planos, justifique com o cálculo do ganho de cada um e explique o
que limita o ganho do plano escolhido.</p>`,
      esperado: `<p><b>Plano 1:</b> Tempo = IC × CPI × T. T cai pela metade, mas o CPI sobe 1,5 vez: speedup = 2 / 1,5 ≈ <b>1,33</b>.</p>
<p><b>Plano 2 (Amdahl):</b></p>
<div class="box-formula">S = 1 / ((1 − 0,8) + 0,8 / 4) = 1 / (0,2 + 0,2) = 2,5</div>
<p><b>Escolho o Plano 2</b>, que dá 2,5 contra 1,33. O que limita o ganho são os <b>20% sequenciais</b>: mesmo com infinitos
núcleos, o máximo é 1 / 0,2 = <b>5</b>.</p>`,
      rubrica: [
        { criterio: 'Calcula o Plano 1 com IC × CPI × T: speedup 2 / 1,5 ≈ 1,33.', pontos: 1.25 },
        { criterio: 'Calcula o Plano 2 com Amdahl: 1 / (0,2 + 0,2) = 2,5.', pontos: 1.25 },
        { criterio: 'Escolhe o Plano 2 e aponta a parte sequencial (20%) como limite, com máximo 5.', pontos: 1 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O trecho abaixo é o firmware do controlador da estufa que alagou. Explique por que a bomba demorou a desligar
quando o botão foi apertado e descreva como o código deve ser reescrito para que o botão funcione a qualquer momento.</p>
<pre><code>void loop() {
  if (lerUmidade() &lt; 30) {
    digitalWrite(BOMBA, HIGH);
    delay(600000);              // 10 minutos
    digitalWrite(BOMBA, LOW);
  }
  if (digitalRead(EMERGENCIA) == LOW) digitalWrite(BOMBA, LOW);
}</code></pre>`,
      esperado: `<p><b>Causa:</b> <code>delay(600000)</code> <b>bloqueia</b> o processador por 10 minutos. Durante esse tempo o
<code>loop()</code> não volta ao início, e o botão só é lido depois que o delay termina.</p>
<p><b>Correção (não bloqueante):</b> ao ligar a bomba, guardar <code>inicio = millis()</code> e marcar que ela está ligada. A
cada passada do <code>loop()</code>: ler o botão primeiro e, se estiver apertado (LOW, por causa do pull-up), desligar a bomba
na hora; depois, desligar a bomba se <code>millis() - inicio &gt;= 600000</code>. Como o <code>loop()</code> roda milhares de vezes
por segundo, o botão é lido o tempo todo.</p>`,
      rubrica: [
        { criterio: 'Identifica o delay como bloqueante: o botão não é lido durante os 10 minutos.', pontos: 1 },
        { criterio: 'Reescreve com millis(), guardando o instante de início e comparando millis() − início com 600000.', pontos: 1.25 },
        { criterio: 'Lê o botão a cada passada do loop e desliga a bomba na hora.', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-14',
  titulo: 'Saúde: as bombas de infusão do hospital',
  temas: ['erro léxico × sintático × semântico', 'condição de corrida', 'mutex', 'Web Serial', 'linhas em pedaços', 'UART 8N1'],
  contexto: `<p>Um hospital usa <b>bombas de infusão</b> que recebem a prescrição numa linguagem simples, digitada pela enfermagem num
painel web, por exemplo <code>infundir soro 500 ml em 4h;</code>. O painel se comunica com cada bomba por <b>Web Serial</b>, a
<b>9600 baud</b>. A bomba devolve uma linha de texto por leitura, com cerca de <b>25 bytes</b>, <b>20 vezes por segundo</b>.</p>
<p>Três problemas foram relatados: prescrições com erro chegaram a ser enviadas; o <b>contador de alertas</b> do painel às vezes
mostra menos alertas do que ocorreram; e na tela as leituras aparecem <b>cortadas ao meio</b>, por exemplo <code>VAZAO 12</code>
numa linha e <code>5 ml/h</code> na seguinte.</p>
<p>Você é a pessoa responsável pelo software do painel. Em todos os itens, a justificativa vale mais do que a citação de
técnicas.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>A enfermagem digitou três prescrições com erro: (1) <code>infundir soro 5OO ml em 4h;</code>, com a letra O no lugar
do zero; (2) <code>infundir soro ml 500 em 4h;</code>; (3) <code>infundir insulina 500 ml em 1h;</code>, sendo que a insulina tem
limite cadastrado de 10 ml/h. Classifique cada erro pela etapa do compilador que deve detectá-lo e justifique por que o erro 3
não pode ser pego pelas etapas anteriores.</p>`,
      esperado: `<ol>
<li><b>Léxico:</b> <code>5OO</code> não forma nenhum token válido (começa com dígito e depois vem letra).</li>
<li><b>Sintático:</b> os tokens são válidos, mas a ordem não segue a gramática (falta o número antes de <code>ml</code>).</li>
<li><b>Semântico:</b> tokens certos e frase dentro da gramática. Para achar o erro é preciso consultar a <b>tabela de
símbolos</b> ou o cadastro (limite da insulina) e comparar valores: 500 ml em 1 h = 500 ml/h, acima de 10 ml/h.</li>
</ol>
<p>As etapas léxica e sintática só olham a <b>forma</b> do texto; o erro 3 está no <b>significado</b>, que só a análise semântica
verifica.</p>`,
      rubrica: [
        { criterio: 'Classifica o erro 1 como léxico, justificando que "5OO" não forma token.', pontos: 0.75 },
        { criterio: 'Classifica o erro 2 como sintático, justificando pela ordem dos tokens na gramática.', pontos: 0.75 },
        { criterio: 'Classifica o erro 3 como semântico, citando a consulta à tabela de símbolos/cadastro e o cálculo 500 ml/h > 10 ml/h.', pontos: 1.25 },
        { criterio: 'Explica que léxico e sintático verificam só a forma, não o significado.', pontos: 0.75 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>O painel tem duas threads, uma que lê a serial e outra que grava no banco, e <b>as duas</b> fazem
<code>alertas = alertas + 1</code>. Um colega sugeriu <b>aumentar a prioridade</b> de uma das threads para resolver o contador
errado. Você concorda ou discorda? Justifique explicando por que o contador perde alertas e proponha a correção.</p>`,
      esperado: `<p><b>Discordo.</b> <code>alertas = alertas + 1</code> são três passos: ler, somar e gravar. Se as duas threads leem o
mesmo valor antes de qualquer uma gravar, as duas gravam o mesmo resultado e um incremento se perde: é uma <b>condição de
corrida</b>.</p>
<p>Mudar a prioridade só muda quem roda mais; a troca de thread ainda pode acontecer no meio dos três passos. A correção é
tornar a seção crítica exclusiva: <b>mutex</b> (ou semáforo com valor inicial 1, DOWN antes e UP depois) em volta do incremento,
ou uma operação atômica.</p>`,
      rubrica: [
        { criterio: 'Explica a perda pelo ler-somar-gravar intercalado entre as duas threads (condição de corrida).', pontos: 1.5 },
        { criterio: 'Discorda, explicando que prioridade não impede a troca de thread no meio da seção crítica.', pontos: 1 },
        { criterio: 'Propõe exclusão mútua (mutex, semáforo iniciado em 1 ou operação atômica) em volta do incremento.', pontos: 1 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O código abaixo mostra as leituras na tela. Explique por que as linhas aparecem cortadas e descreva a correção.
Diga também se 9600 baud dá conta das 20 leituras por segundo, mostrando a conta no formato 8N1.</p>
<pre><code>while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  mostrarLinha(value);      // value já é texto
}</code></pre>`,
      esperado: `<p><b>Causa:</b> <code>reader.read()</code> devolve <b>pedaços</b> de tamanho qualquer, do jeito que chegam, e não linhas
inteiras.</p>
<p><b>Correção:</b> acumular o texto num <code>buffer</code>, separar com <code>buffer.split(/\\r?\\n/)</code>, guardar de volta o
último pedaço, que pode estar incompleto (<code>buffer = linhas.pop()</code>), e mostrar só as linhas completas.</p>
<p><b>Taxa:</b> 20 × 25 = 500 bytes/s. No 8N1 são 10 bits por byte: 500 × 10 = 5000 bits/s, cerca de 52% de 9600. <b>Dá
conta.</b></p>`,
      rubrica: [
        { criterio: 'Explica que read() devolve pedaços e não linhas.', pontos: 1 },
        { criterio: 'Corrige com buffer, divisão por fim de linha e guarda do último pedaço incompleto.', pontos: 1 },
        { criterio: 'Calcula 5000 bits/s com 10 bits por byte e conclui que 9600 baud dá conta.', pontos: 1 }
      ]
    }
  ]
},
{
  id: 'disc-15',
  titulo: 'Transporte: o computador de bordo dos ônibus',
  temas: ['gramática ambígua', 'precedência', 'cache e AMAT', 'I2C × SPI'],
  contexto: `<p>A prefeitura instalou, em <b>200 ônibus</b>, um computador de bordo que calcula a tarifa e lê sensores de ocupação nos
bancos. A fórmula da tarifa é escrita pela secretaria numa linguagem de configuração (por exemplo
<code>tarifa = base + km * 2;</code>), que o computador de bordo interpreta.</p>
<p>Três problemas foram relatados: passageiros reclamaram de <b>tarifas erradas</b> (a fórmula <code>5 + 2 * 3</code> está dando
<b>21</b>, e não 11); o processamento de cada viagem ficou <b>lento</b> depois que o mapa da cidade passou a ser consultado a cada
parada; e a equipe precisa ligar <b>6 sensores de ocupação</b> ao controlador, que tem <b>poucos pinos livres</b>.</p>
<p>Você é a pessoa responsável pelo sistema de bordo. A justificativa vale mais do que a citação de técnicas.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>A gramática atual das fórmulas é <code>E → E + E | E * E | num | id</code>. Explique, usando as <b>árvores
sintáticas</b> de <code>5 + 2 * 3</code>, por que a tarifa sai 21, e proponha uma gramática que faça a multiplicação ser calculada
antes da soma.</p>`,
      esperado: `<p>A gramática é <b>ambígua</b>: a mesma frase tem duas árvores. Com <code>+</code> na raiz, 5 + (2 × 3) = <b>11</b>; com
<code>*</code> na raiz, (5 + 2) × 3 = <b>21</b>. O interpretador montou a segunda.</p>
<p>Correção, com um nível de regra por precedência:</p>
<pre><code>E → E + T | T
T → T * F | F
F → num | id | ( E )</code></pre>
<p>O <code>*</code> fica mais perto das folhas e é calculado primeiro; a recursão à esquerda deixa as operações associativas à
esquerda. Agora só existe uma árvore para <code>5 + 2 * 3</code>, que dá 11.</p>`,
      rubrica: [
        { criterio: 'Mostra as duas árvores de 5 + 2 * 3 com os resultados 11 e 21.', pontos: 1.25 },
        { criterio: 'Identifica a gramática como ambígua.', pontos: 0.75 },
        { criterio: 'Propõe gramática com níveis (E com +, T com *, F com num/id/parênteses), deixando o * mais perto das folhas.', pontos: 1.5 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Hoje a cache do computador de bordo tem tempo de acerto de <b>1 ciclo</b>, taxa de falta de <b>10%</b> e penalidade de
falta de <b>100 ciclos</b>. A equipe tem verba para um único plano. <b>Plano A:</b> cache maior, com taxa de falta de <b>5%</b>, mas
tempo de acerto de <b>2 ciclos</b>. <b>Plano B:</b> acrescentar uma cache L2, que baixa a penalidade de falta para <b>40 ciclos</b>,
com o resto igual. Escolha um plano, justificando com o tempo médio de acesso (AMAT) de cada opção.</p>`,
      esperado: `<p>AMAT = tempo de acerto + taxa de falta × penalidade.</p>
<div class="tabela-rolavel"><table>
<tr><th>opção</th><th>conta</th><th>AMAT</th></tr>
<tr><td>atual</td><td>1 + 0,10 × 100</td><td>11 ciclos</td></tr>
<tr><td>Plano A</td><td>2 + 0,05 × 100</td><td>7 ciclos</td></tr>
<tr><td>Plano B</td><td>1 + 0,10 × 40</td><td>5 ciclos</td></tr>
</table></div>
<p><b>Escolho o Plano B</b>, que tem o menor tempo médio. No Plano A o acerto mais lento pesa em todo acesso, inclusive nos
90% que já acertavam.</p>`,
      rubrica: [
        { criterio: 'Usa AMAT = acerto + taxa de falta × penalidade.', pontos: 0.75 },
        { criterio: 'Calcula 11, 7 e 5 ciclos.', pontos: 1.75 },
        { criterio: 'Escolhe o Plano B de forma coerente com as contas.', pontos: 1 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Escolha o barramento para ligar os 6 sensores ao controlador, entre <b>I2C</b> e <b>SPI</b>. Justifique pelo número de
fios e pinos que cada opção exige e diga o que precisa ser diferente entre os sensores no barramento escolhido.</p>`,
      esperado: `<p><b>Escolho I2C.</b> O I2C usa <b>2 fios</b> (SDA e SCL) compartilhados por todos os sensores; cada sensor é identificado
por um <b>endereço</b>, e cada um precisa ter um <b>endereço diferente</b>.</p>
<p>O SPI usa MOSI, MISO e SCK compartilhados mais <b>um pino CS por sensor</b>: 3 + 6 = 9 pinos, e o controlador tem poucos
livres. O SPI é mais rápido, mas sensor de ocupação manda pouco dado, então a velocidade não é o critério aqui.</p>`,
      rubrica: [
        { criterio: 'Compara os pinos: I2C com 2 fios compartilhados; SPI com 3 compartilhados + 1 CS por sensor (9 no total).', pontos: 1.25 },
        { criterio: 'Escolhe I2C ligando a decisão aos poucos pinos livres (e à pouca quantidade de dados).', pontos: 1 },
        { criterio: 'Diz que no I2C cada sensor precisa de um endereço diferente.', pontos: 0.75 }
      ]
    }
  ]
},
{
  id: 'disc-16',
  titulo: 'Educação: os robôs da escola',
  temas: ['código de três endereços', 'código intermediário', 'deadlock', 'condições de Coffman', 'BLE notify'],
  contexto: `<p>Uma escola usa <b>30 robôs educativos</b>. As crianças programam numa linguagem de blocos, que é convertida em texto,
compilada e enviada ao robô. Cada robô tem duas tarefas que rodam ao mesmo tempo: a <b>tarefa de movimento</b> e a <b>tarefa
de sensores</b>. Um tablet acompanha a bateria e a posição de cada robô por <b>Bluetooth Low Energy (BLE)</b>.</p>
<p>Três problemas foram relatados: a empresa quer usar a mesma linguagem num <b>robô novo, com outro processador</b>; alguns
robôs <b>travam de vez</b> no meio da aula; e as baterias <b>acabam antes do fim da aula</b>.</p>
<p>Você é a pessoa responsável pela plataforma. A justificativa vale mais do que a citação de técnicas.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Mostre o código de três endereços que o compilador gera para <code>distancia = (vel + 2) * tempo - freio;</code> e
explique por que gerar esse código intermediário, em vez de ir direto para a linguagem de máquina, facilita levar a linguagem
para o robô novo.</p>`,
      esperado: `<pre><code>t1 = vel + 2
t2 = t1 * tempo
t3 = t2 - freio
distancia = t3</code></pre>
<p>Cada instrução tem no máximo um operador, na ordem da árvore (o parêntese primeiro, depois a multiplicação, por fim a
subtração). O código intermediário <b>não depende do processador</b>: toda a parte de frente do compilador (léxico, sintático,
semântico e geração do intermediário) é reaproveitada, e só a parte final, que traduz o intermediário para a máquina, precisa ser
escrita para o processador novo.</p>`,
      rubrica: [
        { criterio: 'Gera as instruções com no máximo um operador cada e temporários, na ordem certa (soma, multiplicação, subtração).', pontos: 1.75 },
        { criterio: 'Explica que o intermediário independe do processador e que só a parte final do compilador muda.', pontos: 1.75 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>A tarefa de movimento <b>pega o motor e depois o sensor</b>; a tarefa de sensores <b>pega o sensor e depois o
motor</b>, os dois protegidos por mutex. Um colega propôs instalar um <b>watchdog que reinicia o robô quando ele trava</b>. Você
concorda que isso resolve o problema? Justifique explicando a causa do travamento pelas condições de Coffman e proponha uma
correção que impeça o travamento.</p>`,
      esperado: `<p><b>Discordo:</b> o watchdog só trata o sintoma; o robô reinicia, perde a aula e pode travar de novo.</p>
<p><b>Causa: deadlock.</b> As quatro condições de Coffman estão presentes: exclusão mútua (mutex), posse e espera (cada tarefa
segura um recurso e espera o outro), não preempção e <b>espera circular</b> (movimento espera o sensor, sensores espera o
motor).</p>
<p><b>Correção:</b> quebrar uma condição. A mais simples é uma <b>ordem global de aquisição</b>: as duas tarefas pegam sempre o
motor primeiro e depois o sensor, e a espera circular não acontece mais.</p>`,
      rubrica: [
        { criterio: 'Identifica deadlock e a espera circular entre as duas tarefas.', pontos: 1.25 },
        { criterio: 'Discorda do watchdog, explicando que reiniciar não remove a causa.', pontos: 1 },
        { criterio: 'Propõe a ordem global de aquisição (ou outra forma de quebrar uma condição de Coffman), explicando qual condição deixa de existir.', pontos: 1.25 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>Hoje o app do tablet <b>pergunta</b> a bateria e a posição a cada robô <b>a cada 100 ms</b>, por leitura BLE. A posição muda
poucas vezes por segundo e a bateria, poucas vezes por minuto. Proponha como o robô deve passar a enviar esses dados e justifique
considerando o consumo de bateria e o atraso com que o tablet fica sabendo das mudanças.</p>`,
      esperado: `<p><b>Usar notify do BLE:</b> o tablet se inscreve nas características e o robô manda o dado <b>só quando ele muda</b>.</p>
<p><b>Bateria:</b> o rádio é o que mais gasta. Hoje ele responde 10 vezes por segundo, mesmo sem mudança; com notify, transmite
só quando há novidade (a bateria, por exemplo, só quando variar 1%).</p>
<p><b>Atraso:</b> com leitura periódica, uma mudança pode esperar até 100 ms para ser vista; com notify, ela chega logo depois de
acontecer.</p>`,
      rubrica: [
        { criterio: 'Propõe trocar a leitura periódica por notify (o robô envia quando o dado muda).', pontos: 1 },
        { criterio: 'Justifica pela bateria: menos transmissões de rádio.', pontos: 1 },
        { criterio: 'Justifica pelo atraso: a mudança chega logo, sem esperar a próxima leitura.', pontos: 1 }
      ]
    }
  ]
},
{
  id: 'disc-17',
  titulo: 'Logística: a balança de caminhões do pedágio',
  temas: ['notação polonesa reversa', 'avaliação com pilha', 'pipeline', 'vazão × latência', 'MQTT e QoS'],
  contexto: `<p>Uma concessionária de rodovias instalou <b>balanças de caminhões</b> nas praças de pedágio. A tarifa extra é configurada pela
agência reguladora numa pequena linguagem de fórmulas, por exemplo:</p>
<pre><code>extra = (eixos - 2) * 5 + peso / 1000;</code></pre>
<p>O computador da balança interpreta a fórmula a cada pesagem e envia o resultado para a central de cobrança por <b>MQTT</b>.</p>
<p>Três problemas foram relatados: alguns caminhões receberam <b>cobranças absurdas</b>; a equipe discute se vale trocar o processador da
balança por um <b>com pipeline</b>; e a central já registrou <b>pesagens perdidas</b> e <b>pesagens cobradas duas vezes</b>.</p>
<p>Você é a pessoa responsável pelo sistema das balanças. Em todos os itens, a justificativa vale mais do que a citação de técnicas.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>Hoje o interpretador lê a fórmula da esquerda para a direita, aplicando cada operador assim que o encontra. Um colega propõe
que o parser monte a AST, gere a <b>notação polonesa reversa</b> pela pós-ordem e avalie a fórmula com uma pilha. Você concorda? Justifique
mostrando a polonesa reversa da fórmula do cenário e calculando o extra de um caminhão com <b>6 eixos</b> e <b>20.000 kg</b> do jeito
atual e com a pilha.</p>`,
      esperado: `<p><b>Concordo.</b> A AST respeita a precedência: <code>+(*(−(eixos, 2), 5), /(peso, 1000))</code>. Em pós-ordem:</p>
<pre><code>eixos 2 - 5 * peso 1000 / +</code></pre>
<p><b>Com a pilha</b> (eixos = 6, peso = 20000): [6] → [6, 2] → − → [4] → [4, 5] → * → [20] → [20, 20000] → [20, 20000, 1000] → / →
[20, 20] → + → <b>[40]</b>. O extra é <b>40</b>.</p>
<p><b>Do jeito atual</b>, aplicando cada operador na ordem em que aparece: ((6 − 2) × 5 + 20000) ÷ 1000 = 20020 ÷ 1000 =
<b>20,02</b>. A divisão pegou a soma inteira, e não só o peso: é por isso que aparecem cobranças erradas.</p>
<p>Na polonesa reversa, parênteses e precedência já foram resolvidos pela árvore, e o avaliador só empilha e desempilha.</p>`,
      rubrica: [
        { criterio: 'Escreve a polonesa reversa correta: eixos 2 - 5 * peso 1000 / +.', pontos: 1.25 },
        { criterio: 'Avalia com a pilha e chega a 40, mostrando a pilha ou os passos.', pontos: 1 },
        { criterio: 'Mostra que a leitura da esquerda para a direita dá 20,02, porque ignora a precedência.', pontos: 0.75 },
        { criterio: 'Concorda, justificando que a ordem das operações já vem fixada pela árvore e que a avaliação só precisa da pilha.', pontos: 0.5 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>Cada pesagem executa <b>1.000 instruções</b>. O processador atual, sem pipeline, gasta <b>5 ciclos</b> por instrução a
<b>100 MHz</b>. O novo tem o mesmo clock e um <b>pipeline de 5 estágios</b>, sem paradas. O vendedor diz que "com o pipeline, cada instrução
fica 5 vezes mais rápida". Você concorda com a frase? Justifique calculando o tempo de uma pesagem nos dois processadores e explicando o
que o pipeline de fato melhora.</p>`,
      esperado: `<p>Ciclo = 1 / 100 MHz = 10 ns.</p>
<ul>
<li><b>Sem pipeline:</b> 1000 × 5 = 5000 ciclos = <b>50 µs</b>.</li>
<li><b>Com pipeline:</b> k + (N − 1) = 5 + 999 = 1004 ciclos ≈ <b>10 µs</b>.</li>
</ul>
<p><b>Discordo da frase.</b> Cada instrução continua passando pelos 5 estágios, ou seja, leva os mesmos 5 ciclos (50 ns): a latência de uma
instrução não muda. O que melhora é a <b>vazão</b>: com 5 instruções em andamento ao mesmo tempo, termina uma por ciclo. A pesagem inteira fica
quase 5 vezes mais rápida (50 / 10 ≈ 5), mas não cada instrução.</p>`,
      rubrica: [
        { criterio: 'Calcula 5000 ciclos = 50 µs sem pipeline.', pontos: 0.75 },
        { criterio: 'Calcula 5 + 999 = 1004 ciclos ≈ 10 µs com pipeline.', pontos: 1.25 },
        { criterio: 'Discorda: cada instrução ainda leva 5 ciclos (latência igual); o ganho é de vazão, uma instrução terminando por ciclo.', pontos: 1.5 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>A balança publica cada pesagem no tópico <code>pedagio/praca7/pesagem</code> com <b>QoS 0</b>. A central não pode perder
pesagens, porque deixa de cobrar, e não pode cobrar a mesma pesagem duas vezes. Escolha o nível de QoS que a balança deve usar,
justificando pelo que cada nível garante na entrega, e diga como a central evita a cobrança dupla.</p>`,
      esperado: `<ul>
<li><b>QoS 0</b> (no máximo uma vez): envia e não confirma. Se a rede falhar, a pesagem se perde, que é o problema de hoje.</li>
<li><b>QoS 1</b> (pelo menos uma vez): reenvia até receber a confirmação. Não perde, mas pode entregar repetido.</li>
<li><b>QoS 2</b> (exatamente uma vez): faz uma troca de confirmações a mais e entrega uma única vez, com mais mensagens na rede.</li>
</ul>
<p><b>Escolha:</b> QoS 2 resolve os dois problemas no próprio protocolo. Também vale <b>QoS 1</b> com um <b>identificador único por
pesagem</b> (praça, balança e número sequencial): a central guarda os identificadores já cobrados e descarta a repetição. Essa segunda
opção protege também contra repetições vindas de outras falhas, como a balança reiniciar e reenviar.</p>`,
      rubrica: [
        { criterio: 'Explica que QoS 0 pode perder a mensagem, o que causa as pesagens perdidas.', pontos: 0.75 },
        { criterio: 'Diferencia QoS 1 (pelo menos uma vez, pode duplicar) de QoS 2 (exatamente uma vez).', pontos: 1 },
        { criterio: 'Escolhe QoS 2, ou QoS 1 com identificador único, e explica como a central evita a cobrança dupla.', pontos: 1.25 }
      ]
    }
  ]
},
{
  id: 'disc-18',
  titulo: 'Educação: o boletim que aprovou quem devia reprovar',
  temas: ['código de três endereços', 'AST e pós-ordem', 'escalonamento FIFO × SJF', 'starvation', 'Promise.all', 'async/await'],
  contexto: `<p>Uma rede de escolas criou uma linguagem simples para os coordenadores escreverem as regras do boletim. O compilador gera
<b>código de três endereços</b> e depois Python. Exemplo de regra:</p>
<pre><code>media = (p1 * 2 + p2 * 3) / 5;
se (media &gt;= 6) { aprovado; }</code></pre>
<p>Três problemas apareceram no fechamento do bimestre: alunos com nota baixa saíram <b>aprovados</b>; o servidor que fecha as notas deixa
os <b>pedidos rápidos esperando atrás de um relatório demorado</b>; e o painel web da secretaria, que consulta as <b>catracas</b> das três
portarias, está <b>lento</b> e às vezes fica travado esperando uma catraca desligada.</p>
<p>Você é a pessoa responsável pela plataforma. Em todos os itens, a justificativa vale mais do que a citação de técnicas.</p>`,
  itens: [
    {
      letra: 'a', area: 'Linguagens formais e compiladores',
      enunciado: `<p>O gerador emitiu, para a primeira linha da regra:</p>
<pre><code>t1 = p1 * 2
t2 = t1 + p2
t3 = t2 * 3
t4 = t3 / 5
media = t4</code></pre>
<p>Um colega diz que esse código está certo porque "segue a ordem em que a fórmula foi escrita". Você concorda? Justifique com a AST da
fórmula e a ordem em que a pós-ordem visita os nós, escreva o código de três endereços correto e mostre o efeito no aluno com
<b>p1 = 4</b> e <b>p2 = 7</b>.</p>`,
      esperado: `<p><b>Discordo.</b> A ordem de escrita não é a ordem de cálculo: a precedência faz as duas multiplicações acontecerem antes da soma.
A AST é <code>/(+(*(p1, 2), *(p2, 3)), 5)</code>. A pós-ordem visita p1, 2, *, p2, 3, *, +, 5, /, e cada operador vira uma instrução:</p>
<pre><code>t1 = p1 * 2
t2 = p2 * 3
t3 = t1 + t2
t4 = t3 / 5
media = t4</code></pre>
<p><b>Aluno com p1 = 4 e p2 = 7:</b> correto, (8 + 21) / 5 = <b>5,8</b>, reprovado. Com o código errado, ((8 + 7) × 3) / 5 = 45 / 5 =
<b>9</b>, aprovado. O gerador somou p2 antes de multiplicar por 3, como se a fórmula fosse ((p1 * 2 + p2) * 3) / 5.</p>`,
      rubrica: [
        { criterio: 'Discorda, explicando que a precedência (não a ordem de escrita) define a AST, com as multiplicações abaixo da soma.', pontos: 1 },
        { criterio: 'Escreve o código de três endereços correto: as duas multiplicações, depois a soma e depois a divisão.', pontos: 1.5 },
        { criterio: 'Calcula 5,8 (reprovado) com o código correto e 9 (aprovado) com o errado.', pontos: 1 }
      ]
    },
    {
      letra: 'b', area: 'Arquitetura de computadores e sistemas operacionais',
      enunciado: `<p>No fechamento, três pedidos chegam juntos ao servidor, nesta ordem: <b>relatório geral (8 s)</b>, <b>boletim de um aluno (2 s)</b>
e <b>média de uma turma (1 s)</b>. Hoje o servidor usa <b>FIFO</b>. A equipe propõe <b>SJF</b> (o mais curto primeiro, sem preempção).
Escolha a política, justificando com o tempo médio de espera nas duas, e diga que risco a política escolhida traz para o relatório geral
se pedidos curtos não pararem de chegar.</p>`,
      esperado: `<ul>
<li><b>FIFO</b> (relatório, boletim, média): esperas 0, 8 e 10 s. Média = 18 / 3 = <b>6 s</b>.</li>
<li><b>SJF</b> (média, boletim, relatório): esperas 0, 1 e 3 s. Média = 4 / 3 ≈ <b>1,33 s</b>.</li>
</ul>
<p><b>Escolho SJF</b>: os pedidos curtos, que são a maioria dos que a secretaria faz, deixam de esperar atrás do relatório.</p>
<p><b>Risco: starvation (inanição).</b> Se pedidos curtos chegam o tempo todo, o relatório de 8 s nunca é o mais curto e pode nunca rodar.
A solução é o <b>envelhecimento (aging)</b>: a prioridade de quem espera aumenta com o tempo, até que ele seja atendido.</p>`,
      rubrica: [
        { criterio: 'Calcula a espera média de 6 s no FIFO e ≈ 1,33 s no SJF.', pontos: 1.5 },
        { criterio: 'Escolhe SJF justificando pela menor espera média dos pedidos curtos.', pontos: 0.75 },
        { criterio: 'Aponta o risco de starvation do relatório e cita aging (ou outra forma de garantir que ele rode).', pontos: 1.25 }
      ]
    },
    {
      letra: 'c', area: 'Sistemas embarcados e comunicação',
      enunciado: `<p>O painel consulta as três catracas assim, e cada resposta leva até <b>200 ms</b>:</p>
<pre><code>const a = await consultar('norte');
const b = await consultar('sul');
const c = await consultar('leste');</code></pre>
<p>Um colega propõe trocar por <code>const [a, b, c] = await Promise.all([consultar('norte'), consultar('sul'), consultar('leste')]);</code>.
Você concorda? Justifique com o tempo total nas duas versões e diga o que acontece com cada versão se uma catraca estiver desligada e nunca
responder, propondo como tratar esse caso.</p>`,
      esperado: `<p><b>Concordo com a troca.</b> Na versão atual, cada <code>await</code> só começa a próxima consulta depois que a anterior
termina: até 3 × 200 = <b>600 ms</b>. Com <code>Promise.all</code>, as três consultas começam juntas e o painel espera só a mais lenta: até
<b>200 ms</b>.</p>
<p><b>Catraca desligada:</b> se a Promise nunca resolve, as duas versões ficam esperando para sempre. Na sequencial, as catracas seguintes
nem são consultadas; no <code>Promise.all</code>, as respostas que chegaram ficam presas esperando a que falta.</p>
<p><b>Tratamento:</b> dar a cada consulta um <b>tempo limite</b> (por exemplo, uma Promise que rejeita depois de 1 s, combinada com
<code>Promise.race</code>) e usar <code>Promise.allSettled</code>: o painel mostra as catracas que responderam e marca a desligada como "sem
resposta", sem travar.</p>`,
      rubrica: [
        { criterio: 'Compara os tempos: até 600 ms em sequência e até 200 ms com Promise.all, explicando que as consultas passam a acontecer ao mesmo tempo.', pontos: 1.25 },
        { criterio: 'Explica que, sem resposta, as duas versões ficam esperando para sempre.', pontos: 0.75 },
        { criterio: 'Propõe tempo limite por consulta (race com timeout) e allSettled, ou equivalente, para mostrar as catracas que responderam.', pontos: 1 }
      ]
    }
  ]
}
);
