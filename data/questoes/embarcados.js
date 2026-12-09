// Questões novas de Sistemas Embarcados e Comunicação, no formato ENADE.
// Substituem a lista de questões de data/embarcados.js (carregado antes deste arquivo).
window.DATA.embarcados.questoes = [];

// ===================== SEMANA 1 · REPOSITÓRIO =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-e01', semana: 1, topico: 'Qualidade do repositório', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>O firmware de um módulo que acende luzes e toca sons para guiar uma pessoa ao se vestir está na versão <b>1.2.0</b>, numerada com versionamento semântico (MAIOR.MENOR.CORREÇÃO). Uma página web controla o módulo por uma porta serial, com comandos de texto como <code>PASSO 2</code>. A equipe registra estas práticas no repositório:</p>
<p>I. Se for acrescentado um comando novo, <code>VOLUME 3</code>, sem alterar os existentes, a próxima versão deve ser 1.2.1.<br>
II. Se o comando <code>PASSO 2</code> passar a se chamar <code>P 2</code> e a página antiga deixar de funcionar com o firmware novo, a próxima versão deve ser 2.0.0.<br>
III. Fazer o firmware responder ao comando <code>VERSAO?</code> com a própria versão ajuda a diagnosticar um módulo que volta do uso com defeito.<br>
IV. Marcar com uma tag (<code>v1.2.0</code>) o commit gravado nas placas e registrar as mudanças num <code>CHANGELOG.md</code> permite saber exatamente o que mudou entre duas versões.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'III e IV, apenas.', 'II, III e IV, apenas.', 'I, III e IV, apenas.', 'I, II, III e IV.'],
  correta: 2,
  comentarios: [
    'A I está errada: um comando novo e compatível é funcionalidade nova, o que muda a MENOR (1.3.0). E faltam a III e a IV, que estão certas.',
    'Falta a II, que está certa: quebrar a compatibilidade do protocolo com a página antiga exige mudar a MAIOR (2.0.0).',
    'Correta. II: mudança incompatível muda a MAIOR (2.0.0). III: o firmware que informa a própria versão responde à primeira pergunta de qualquer diagnóstico. IV: tag e CHANGELOG ligam cada placa a um ponto exato do histórico.',
    'A I está errada: acrescentar um comando compatível leva a 1.3.0, não a 1.2.1. E a II, que está certa, ficou de fora.',
    'A I está errada. No versionamento semântico, a CORREÇÃO sobe só quando nada novo é oferecido; funcionalidade nova compatível sobe a MENOR.'
  ],
  comentario: 'SemVer: MAIOR quando quebra compatibilidade (o protocolo é parte da interface pública do firmware), MENOR quando acrescenta algo compatível, CORREÇÃO quando só conserta. Tag, CHANGELOG e o comando de versão tornam o firmware rastreável.' },

{ id: 'emb-e02', semana: 1, topico: 'Qualidade do repositório', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Uma equipe percebe que o arquivo <code>arduino_secrets.h</code>, com a senha do Wi-Fi e do broker MQTT do protótipo, foi versionado há três semanas num repositório público. Na reunião, alguém propõe só apagar as senhas do arquivo e incluí-lo no <code>.gitignore</code>. Outra pessoa responde:</p>
<p><b>I.</b> Apagar as senhas num commit novo não resolve o problema; é preciso trocar as senhas expostas.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> Um commit novo não altera os commits anteriores, e quem clona o repositório recebe todo o histórico, inclusive a versão do arquivo com as senhas.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    'Correta. As duas são verdadeiras e a II explica a I: como o histórico guarda o arquivo antigo, a senha continua legível em qualquer clone; só trocá-la a torna inútil.',
    'A II não é um fato solto: é exatamente o motivo pelo qual apagar no commit novo não basta. Então a II justifica a I.',
    'A I é verdadeira, e a II também: o git guarda cada versão de cada arquivo, e o clone traz todo o histórico.',
    'A I é verdadeira. Uma senha que esteve num repositório público deve ser considerada comprometida.',
    'As duas são verdadeiras. A proposta de só apagar e pôr no .gitignore evita vazamentos futuros, mas não desfaz o vazamento passado.'
  ],
  comentario: 'Segredo que entrou no git continua no histórico. A correção é trocar o segredo; reescrever o histórico é opcional e não desfaz cópias que já foram feitas. Para evitar o problema, versiona-se um arduino_secrets.example.h com valores falsos.' }
);

// ===================== SEMANA 4 · UART, SERIAL, millis(), WEB SERIAL =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-e03', semana: 4, topico: 'UART', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um botão ligado a um Arduino avisa o computador quando é apertado. O firmware executa <code>Serial.println("BOTAO 2")</code>, que envia os 7 caracteres de <code>BOTAO 2</code> seguidos de <code>\\r\\n</code>, ou seja, 9 bytes. A UART está configurada em 9600 bps, formato 8N1 (1 start bit, 8 bits de dados, sem paridade, 1 stop bit), e não há intervalo entre os quadros.</p>
<p>Quanto tempo essa mensagem ocupa na linha de transmissão?</p>`,
  alternativas: ['7,5 ms', '9,375 ms', '10,3 ms', '8,33 ms', '0,94 ms'],
  correta: 1,
  comentarios: [
    'Conta com 8 bits por byte (9 × 8 ÷ 9600). Em 8N1 cada byte viaja num quadro de 10 bits: start e stop também ocupam a linha.',
    'Correta. Cada quadro 8N1 tem 1 + 8 + 1 = 10 bits. São 9 × 10 = 90 bits; 90 ÷ 9600 = 9,375 ms.',
    'Conta com 11 bits por quadro (9 × 11 ÷ 9600), como se houvesse bit de paridade (8E1). Em 8N1 não há paridade.',
    'Esquece o \\r que o println acrescenta: 8 bytes × 10 bits ÷ 9600 ≈ 8,33 ms. O println termina com \\r\\n, dois bytes.',
    'Erro de ordem de grandeza: seria a conta a 96 000 bps. A 9600 bps um único byte já leva cerca de 1,04 ms.'
  ],
  comentario: 'Tempo = bytes × bits por quadro ÷ baud. Em 8N1, 10 bits por byte. Lembre que println acrescenta \\r\\n.' },

{ id: 'emb-e04', semana: 4, topico: 'UART', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Uma pulseira mede a distância até obstáculos 100 vezes por segundo e, a cada medida, envia ao computador uma linha de texto de <b>18 bytes</b> por UART. Por exigência do receptor, o formato é <b>8E1</b>: 1 start bit, 8 bits de dados, 1 bit de paridade par e 1 stop bit. As taxas disponíveis são 9600, 19200, 38400, 57600 e 115200 bps.</p>
<p>Qual é a menor taxa disponível que comporta esse fluxo, e que fração do tempo da linha ele ocupa?</p>`,
  alternativas: [
    '9600 bps, com a linha ocupada cerca de 18,75% do tempo.',
    '19200 bps, com a linha ocupada 93,75% do tempo.',
    '19200 bps, com a linha ocupada 75% do tempo.',
    '38400 bps, com a linha ocupada cerca de 51,6% do tempo.',
    '57600 bps, com a linha ocupada cerca de 34,4% do tempo.'
  ],
  correta: 3,
  comentarios: [
    'Compara bytes por segundo com bits por segundo (1800 ÷ 9600 = 18,75%). 1800 bytes/s em 8E1 exigem 1800 × 11 = 19 800 bps, mais que o dobro de 9600.',
    'É a conta em 8N1 (10 bits por byte: 18 000 bps, 93,75% de 19200). Com o bit de paridade, o quadro tem 11 bits e o fluxo é 19 800 bps, acima de 19200.',
    'É a conta com 8 bits por byte (14 400 bps), ignorando start, paridade e stop.',
    'Correta. 18 × 100 = 1800 bytes/s; em 8E1 cada byte ocupa 1 + 8 + 1 + 1 = 11 bits, então 19 800 bps. 19200 não basta; 38400 basta, com 19 800 ÷ 38 400 ≈ 51,6% de ocupação.',
    '57600 comporta o fluxo, mas não é a menor taxa que comporta: 38400 já basta.'
  ],
  comentario: 'Dimensionar uma UART: bytes por segundo × bits por quadro (8N1 = 10, 8E1 = 11) e comparar com o baud. O erro clássico é contar 8 bits por byte, ou esquecer a paridade.' }
);

window.DATA.embarcados.questoes.push(
{ id: 'emb-e05', semana: 4, topico: 'UART', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Duas placas vão trocar mensagens por UART, sem fio de clock entre elas. Durante a montagem, a equipe anota o que sabe sobre o quadro 8N1 e sobre a ligação dos fios:</p>
<p>I. No quadro 8N1, os 8 bits de dados são enviados do mais significativo para o menos significativo.<br>
II. Em repouso a linha fica em nível alto; o start bit vale 0, e a borda de descida avisa o receptor de que um byte começou.<br>
III. Se o quadro tiver um bit de paridade par, um bit trocado no caminho é detectado e corrigido pelo receptor.<br>
IV. O TX de uma placa deve ser ligado ao RX da outra, e os GNDs das duas placas devem ser interligados.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['II e IV, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II, III e IV, apenas.', 'I, II, III e IV.'],
  correta: 0,
  comentarios: [
    'Correta. II: o repouso é alto e o start bit (0) cria a descida que dispara o cronômetro do receptor. IV: TX e RX são cruzados, e sem GND comum os níveis de uma placa não significam nada para a outra.',
    'A I está errada: na UART o bit menos significativo (LSB) sai primeiro. E falta a IV, que está certa.',
    'As duas estão erradas: os dados saem do LSB para o MSB, e a paridade só detecta (não corrige) um número ímpar de bits trocados.',
    'A III está errada: a paridade detecta erro em um número ímpar de bits, mas não diz qual bit mudou, então não corrige nada.',
    'A I e a III estão erradas. LSB primeiro; paridade detecta, não corrige.'
  ],
  comentario: 'Quadro UART: repouso em 1, start bit 0, dados do LSB ao MSB, paridade opcional (só detecta), stop bit 1. Fios: TX→RX cruzados e GND comum.' },

{ id: 'emb-e06', semana: 4, topico: 'Serial no Arduino', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Um módulo recebe comandos de outra placa pela serial. A outra placa, configurada com a mesma taxa, envia o comando com <code>Serial.println("LED ON")</code>. O firmware do módulo é:</p>
<pre><code>void setup() {
  Serial.begin(9600);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  if (Serial.available() &gt; 0) {
    String cmd = Serial.readStringUntil('\\n');
    if (cmd == "LED ON")  digitalWrite(LED_BUILTIN, HIGH);
    if (cmd == "LED OFF") digitalWrite(LED_BUILTIN, LOW);
  }
}</code></pre>
<p>Nos testes, o LED nunca acende. Qual é a causa e a correção adequada?</p>`,
  alternativas: [
    '<code>readStringUntil</code> retorna assim que existe um byte no buffer, devolvendo só a primeira letra; é preciso esperar <code>Serial.available() &gt;= 6</code>.',
    'A 9600 bps o buffer de recepção de 64 bytes enche antes de a linha ser lida, e os últimos bytes se perdem; é preciso subir as duas placas para 115200 bps.',
    'Na linguagem do Arduino, <code>==</code> entre objetos <code>String</code> compara endereços de memória, e não o texto; é preciso usar <code>strcmp</code>.',
    '<code>readStringUntil</code> devolve a linha com o terminador incluído, então <code>cmd</code> fica <code>"LED ON\n"</code>; é preciso comparar com <code>"LED ON\n"</code>.',
    'O <code>println</code> envia <code>\r\n</code>; o <code>\n</code> é descartado, mas o <code>\r</code> fica em <code>cmd</code>, e chamar <code>cmd.trim()</code> antes de comparar resolve.'
  ],
  correta: 4,
  comentarios: [
    'readStringUntil espera até achar o terminador ou até o timeout (1000 ms por padrão). A linha de 8 bytes chega em cerca de 8 ms, bem antes do timeout, então a String vem inteira.',
    'A linha tem só 8 bytes ("LED ON\r\n") e é lida assim que chega, longe de encher o buffer de 64 bytes. A taxa só precisa ser igual nos dois lados; 9600 bps é lento, mas não perde dados.',
    'A classe String do Arduino sobrecarrega o operador ==, que compara o conteúdo. O problema está no conteúdo, não na comparação.',
    'readStringUntil consome o terminador e não o inclui na String. O caractere que sobra é o \r que vem antes do \n.',
    'Correta. println termina com \r\n. O terminador \n é descartado, mas o \r fica: "LED ON\r" ≠ "LED ON". trim() remove espaços e \r das pontas (alternativa: ignorar o \r ao acumular os bytes).'
  ],
  comentario: 'Protocolo de linha: combine o terminador nos dois lados e limpe o \\r. println sempre manda \\r\\n.' },

{ id: 'emb-e07', semana: 4, topico: 'Serial no Arduino', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Um firmware precisa ler comandos pela serial sem atrasar o piscar de um LED controlado por <code>millis()</code>. Para isso, usa o trecho abaixo dentro do <code>loop()</code>:</p>
<pre><code>if (Serial.available() &gt; 0) {
  String s = Serial.readStringUntil('\\n');
  tratar(s);
}</code></pre>
<p>Sobre esse trecho, considere as asserções:</p>
<p><b>I.</b> O trecho nunca deixa o <code>loop()</code> parado esperando dados, porque <code>readStringUntil</code> só é chamada quando já há bytes no buffer de recepção.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> <code>Serial.available()</code> devolve quantos bytes já chegaram ao buffer de recepção, e não quantas linhas completas chegaram.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    'A I é falsa, então não pode ser justificada. E a II, que é verdadeira, aponta justamente o defeito da I.',
    'A I é falsa: o trecho pode bloquear o loop() por até o timeout de readStringUntil (1000 ms por padrão).',
    'Inverteu: a I é a falsa e a II é a verdadeira.',
    'Correta. I é falsa: se só parte da linha chegou (available() = 3, por exemplo), readStringUntil fica esperando o \\n ou o timeout de 1 s, e o LED para de piscar. II é verdadeira e é o motivo da falha: haver bytes não significa haver uma linha inteira.',
    'A II é verdadeira: available() conta bytes no buffer (64 bytes no Uno), não mensagens.'
  ],
  comentario: 'Para não bloquear, leia byte a byte com Serial.read() enquanto available() > 0, acumule num buffer e só processe ao ver o \\n.' },

{ id: 'emb-e08', semana: 4, topico: 'delay() × millis()', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Num dispositivo de apoio a rotinas, a pessoa aperta um botão para confirmar que terminou um passo. Um aperto típico dura cerca de 100 ms. O firmware é:</p>
<pre><code>void loop() {
  digitalWrite(LED, HIGH);
  delay(300);
  digitalWrite(LED, LOW);
  delay(300);
  if (digitalRead(BOTAO) == LOW) {   // LOW = apertado
    Serial.println("OK");
  }
}</code></pre>
<p>Considerando desprezível o tempo das instruções fora dos <code>delay()</code>, qual afirmação descreve o comportamento desse código?</p>`,
  alternativas: [
    'Todo aperto é detectado, porque o pino de entrada mantém o nível LOW do último aperto até a próxima chamada de <code>digitalRead</code>, que acontece a cada ~600 ms.',
    'O botão é lido uma vez a cada ~600 ms; um aperto de 100 ms só é visto se cobrir esse instante (cerca de 1 em 6), e a resposta pode atrasar até ~600 ms.',
    'Nenhum "OK" aparece, porque <code>delay()</code> desliga as interrupções enquanto espera, e a transmissão serial, que depende delas, fica parada.',
    'O botão é lido ao fim de cada <code>delay()</code>, duas vezes por volta (a cada ~300 ms), então cerca de 1 em 3 apertos de 100 ms é detectado.',
    'Um aperto longo, de 2 s, imprime um único "OK", porque <code>digitalRead</code> só devolve LOW na volta em que o botão acabou de passar de solto para apertado.'
  ],
  correta: 1,
  comentarios: [
    'O pino não guarda memória: digitalRead lê o nível no instante da chamada. Um aperto que começa e termina dentro do delay não deixa rastro.',
    'Correta. Uma volta do loop() dura ~600 ms e só tem uma leitura. Um aperto de 100 ms cobre uma leitura com probabilidade de cerca de 100 ÷ 600 ≈ 1/6. Quando é detectado, o OK pode sair até ~600 ms depois do início do aperto.',
    'delay() não desliga interrupções: millis() continua contando e a transmissão serial, feita por interrupção, continua. O delay só prende o seu código.',
    'Só existe uma chamada de digitalRead no loop(), depois do segundo delay. A leitura acontece a cada ~600 ms, não a cada 300 ms.',
    'digitalRead devolve o nível atual (apertado ou não), não a borda. Com o botão preso por 2 s, ele será visto em 3 ou 4 voltas seguidas (2000 ÷ 600 ≈ 3,3), imprimindo vários "OK".'
  ],
  comentario: 'delay() deixa o programa cego. A correção é trocar a espera por verificação: if (millis() - ultimaTroca >= 300) {…} e ler o botão a cada volta, de preferência detectando a borda e com debounce.' }
);

window.DATA.embarcados.questoes.push(
{ id: 'emb-e09', semana: 4, topico: 'delay() × millis()', dificuldade: 'difícil', formato: 'assercao-razao',
  enunciado: `<p>Um módulo de controle fica ligado por meses sem reiniciar. Para trocar o estado de um LED a cada 500 ms sem bloquear o <code>loop()</code>, o firmware usa:</p>
<pre><code>unsigned long inicio = 0;
const unsigned long INTERVALO = 500;

void loop() {
  if (millis() - inicio &gt;= INTERVALO) {
    inicio = millis();
    alternarLed();
  }
  lerBotao();
}</code></pre>
<p>Sabe-se que <code>millis()</code> devolve um <code>unsigned long</code> de 32 bits e volta a zero depois de 2<sup>32</sup> ms, cerca de 49,7 dias.</p>
<p><b>I.</b> O teste <code>millis() - inicio &gt;= INTERVALO</code> continua medindo corretamente os intervalos de 500 ms mesmo quando o contador de <code>millis()</code> volta a zero.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> O contador de <code>millis()</code> é atualizado por uma interrupção de timer e, por isso, continua avançando enquanto o programa executa um <code>delay()</code>.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 1,
  comentarios: [
    'As duas são verdadeiras, mas a II não explica a I. O que faz a subtração funcionar na virada é a aritmética sem sinal (módulo 2³²), não o fato de o contador andar durante o delay.',
    'Correta. I é verdadeira: se inicio = 4 294 967 000 e millis() já virou para 204, a subtração sem sinal dá 204 − 4 294 967 000 + 2³² = 500. II também é verdadeira, mas trata de outro assunto (o contador seguir durante o delay), que não explica a virada.',
    'A II é verdadeira: delay() não desliga interrupções, e o timer continua incrementando o contador.',
    'A I é verdadeira. Quem falha na virada é a forma millis() >= inicio + INTERVALO, em que a soma estoura e o teste dispara na hora errada.',
    'As duas são verdadeiras.'
  ],
  comentario: 'Com unsigned long, agora − inicio é sempre o tempo decorrido módulo 2³², certo para qualquer intervalo menor que ~49,7 dias. Escreva sempre a subtração, nunca a soma.' },

{ id: 'emb-e10', semana: 4, topico: 'Web Serial API', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Uma página web acompanha um módulo pela Web Serial. O módulo envia linhas de texto terminadas em <code>\\n</code>, como <code>BOTAO 2</code> e <code>ALERTA 3 60s</code>, a 115200 bps. A leitura é feita assim:</p>
<pre><code>const decoder = new TextDecoderStream();
port.readable.pipeTo(decoder.writable);
const reader = decoder.readable.getReader();

while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  if (value === 'BOTAO 2\\n') marcarConcluido(2);
}</code></pre>
<p>Na bancada, com um botão apertado de cada vez, tudo funciona. No uso real, com várias mensagens chegando em sequência, algumas confirmações de botão nunca são marcadas. Qual é a explicação?</p>`,
  alternativas: [
    'O <code>TextDecoderStream</code> converte os bytes em texto e já remove o <code>\\n</code> do fim de cada linha, então a comparação deveria ser com <code>\'BOTAO 2\'</code>.',
    'Enquanto a função está suspensa no <code>await</code>, a thread não atende a porta, e os bytes que chegam nesse intervalo são descartados pelo navegador.',
    'O operador <code>===</code> compara a identidade dos objetos de texto vindos do stream; com <code>==</code> a comparação passaria a ser pelo conteúdo.',
    '<code>reader.read()</code> entrega pedaços de tamanho arbitrário: a linha pode vir partida ou colada a outra, então é preciso acumular o texto e cortar no <code>\\n</code>.',
    'A 115200 bps várias linhas chegam coladas num mesmo pedaço; abaixar a taxa para 9600 bps nos dois lados faz cada linha chegar num <code>read()</code> separado.'
  ],
  correta: 3,
  comentarios: [
    'O TextDecoderStream só converte bytes em texto UTF-8; ele não sabe o que é uma linha e não remove o \\n.',
    'Os dados que chegam ficam guardados no stream até a próxima leitura. O await suspende a função, não descarta nada.',
    'Para strings primitivas, === compara o conteúdo. O problema é que o pedaço recebido não é igual à linha.',
    'Correta. O stream não respeita fronteiras de mensagem: um read() pode trazer meia linha (BOT e depois AO 2\\n), uma linha e meia ou várias. Na bancada as linhas vinham espaçadas e cabiam num pedaço; no uso real, não.',
    'Linhas coladas são de fato parte do problema, mas nenhuma taxa garante um pedaço por linha: a divisão depende do buffer do sistema e do momento da leitura. Abaixar a taxa só deixaria o sistema mais lento; a correção é cortar no \\n.'
  ],
  comentario: 'O pedaço não é a mensagem. Em qualquer stream (serial, TCP, BLE), acumule e corte pelo delimitador do protocolo.' },

{ id: 'emb-e11', semana: 4, topico: 'Web Serial API', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Uma equipe quer que a terapeuta envie rotinas para um módulo direto do navegador, sem instalar programa nenhum, usando a Web Serial API. Antes de publicar a página, a equipe revisa quatro afirmações:</p>
<p>I. <code>navigator.serial.requestPort()</code> só pode ser chamado em resposta a um gesto do usuário, como o clique num botão "Conectar"; chamado no carregamento da página, é rejeitado.<br>
II. A página pode ser servida por HTTP comum a partir de outro computador da rede local, porque a exigência de contexto seguro vale só para sites publicados na internet.<br>
III. Se o <code>baudRate</code> passado a <code>port.open()</code> for diferente do usado no <code>Serial.begin()</code> do módulo, a Promise de <code>port.open()</code> é rejeitada com erro de configuração.<br>
IV. Cada chamada de <code>reader.read()</code> resolve com exatamente uma das mensagens enviadas pelo módulo, na mesma divisão em que elas foram escritas.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'I e III, apenas.', 'III e IV, apenas.', 'I, II e IV, apenas.', 'I, apenas.'],
  correta: 4,
  comentarios: [
    'A II está errada: contexto seguro é HTTPS ou localhost. Uma página em HTTP comum vinda de outro computador não é contexto seguro, e navigator.serial nem existe nela.',
    'A III está errada: a API não tem como saber a taxa da placa. A porta abre na taxa pedida, e o desencontro aparece como caracteres sem sentido, não como erro.',
    'As duas estão erradas: baud diferente não gera erro de API, e read() entrega pedaços de tamanho arbitrário. E a I, que está certa, ficou de fora.',
    'A II e a IV estão erradas. O stream não respeita fronteiras de mensagem: uma linha pode vir partida ou colada a outra.',
    'Correta. Só a I está certa: o seletor de portas exige gesto do usuário. II: HTTP comum fora de localhost não é contexto seguro. III: baud errado abre a porta e produz lixo. IV: read() devolve pedaços arbitrários.'
  ],
  comentario: 'Web Serial: contexto seguro, gesto do usuário, navegador Chromium de desktop e baudRate igual ao da placa. Baud diferente não gera erro de API, gera lixo.' },

{ id: 'emb-e12', semana: 6, topico: 'nRF24L01', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Para que o módulo de controle fale sem fio com pequenos dispositivos presos a cada peça de roupa, a equipe escolhe o rádio nRF24L01, de 2,4 GHz. Sobre esse componente, afirma-se:</p>
<p>I. O módulo é alimentado com 3,3 V; ligar o VCC em 5 V pode danificá-lo.<br>
II. O microcontrolador conversa com o rádio por I2C, usando um endereço de 7 bits para cada módulo.<br>
III. Um receptor pode escutar até seis endereços ao mesmo tempo (seis pipes) e, por isso, o rádio consegue transmitir e receber simultaneamente, em full-duplex.<br>
IV. Cada pacote leva até 32 bytes de carga útil, então uma mensagem de 100 bytes precisa ser dividida em pelo menos 4 pacotes.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e III, apenas.', 'I e IV, apenas.', 'II e IV, apenas.', 'I, III e IV, apenas.', 'I, II, III e IV.'],
  correta: 1,
  comentarios: [
    'A III está errada: os seis pipes existem, mas o rádio é half-duplex: num dado instante ele transmite ou recebe. E falta a IV, que está certa.',
    'Correta. I: o rádio trabalha de 1,9 a 3,6 V (só os pinos de sinal toleram 5 V). IV: 3 × 32 = 96 < 100, então são 4 pacotes.',
    'A II está errada: o nRF24L01 usa SPI (SCK, MOSI, MISO, CSN), mais os pinos CE e IRQ. E falta a I, que está certa.',
    'A III está errada: ter seis pipes de recepção não torna o rádio full-duplex. Ele alterna entre transmitir e receber.',
    'A II e a III estão erradas: o rádio é controlado por SPI e é half-duplex.'
  ],
  comentario: 'nRF24L01: 2,4 GHz, 126 canais, até 32 bytes por pacote, 6 pipes, auto-ACK com retransmissão, controle por SPI e alimentação de 3,3 V.' }
);

// ===================== SEMANA 6 · nRF24L01, SIMULAÇÃO, CPS =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-e13', semana: 6, topico: 'nRF24L01', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um Arduino Uno envia comandos a outro por um par de rádios nRF24L01. O rádio transmissor está ligado nos pinos SPI do Uno e é alimentado pelo pino de 3,3 V da própria placa. Canal, taxa de dados e endereço são iguais nos dois lados, e <code>radio.write()</code> devolve <code>true</code> quando chega o ACK do receptor.</p>
<p>A equipe observa: com os rádios a 20 cm, quase tudo chega; a 3 m, sem obstáculos e bem dentro do alcance especificado para o rádio, <code>radio.write()</code> devolve <code>false</code> de forma irregular, e as falhas pioram quando vários pacotes são enviados em sequência. No simulador de circuitos, o mesmo projeto nunca falhou.</p>
<p>Qual é a hipótese mais provável e a primeira medida a tomar?</p>`,
  alternativas: [
    'O rádio recebe tensão insuficiente para transmitir a 3 m; alimentar o VCC do nRF24L01 pelo pino de 5 V do Uno aumenta a potência de saída e o alcance.',
    'O clock do SPI está alto demais para rajadas de pacotes e corrompe os comandos enviados ao rádio; baixar a frequência do SPI faz os envios voltarem a funcionar.',
    'O receptor escuta um único pipe e descarta os pacotes que chegam em rajada; abrir os seis pipes de recepção permite aceitar vários pacotes seguidos.',
    'A 3 m o sinal chega fraco e o ACK se perde no caminho; configurar o número máximo de retransmissões automáticas (15) faz os envios voltarem a funcionar.',
    'Os picos de corrente da transmissão derrubam a tensão do pino de 3,3 V do Uno; um capacitor de 10 µF junto ao VCC e ao GND do rádio é a primeira medida.'
  ],
  correta: 4,
  comentarios: [
    'O nRF24L01 é alimentado de 1,9 a 3,6 V. Em 5 V o módulo pode queimar; só os pinos de sinal toleram 5 V.',
    'O clock do SPI é o mesmo a 20 cm e a 3 m: se ele corrompesse os comandos, a falha apareceria em qualquer distância. A falha depende da distância e da carga, não do barramento entre o Uno e o rádio.',
    'Pipes são endereços que o receptor escuta; um único pipe recebe pacotes seguidos normalmente. Abrir mais pipes não muda potência nem qualidade do sinal.',
    'A 3 m, sem obstáculos, o rádio está bem dentro do alcance, então sinal fraco não explica a falha. E mais retransmissões aumentam o tempo de transmissão e a corrente, o que agrava a queda de tensão.',
    'Correta. Funcionar perto e falhar longe de forma irregular, piorando com rajadas de envio, é o sintoma clássico de alimentação fraca: na transmissão e nas retransmissões a corrente sobe e o pino de 3,3 V do Uno cai. O simulador não modela essa queda de tensão.'
  ],
  comentario: 'Problema que só aparece no hardware real e piora com a carga costuma ser de energia. Simulação valida a lógica, não a alimentação.' },

{ id: 'emb-e14', semana: 6, topico: 'Simulação de circuitos', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Antes de comprar os componentes, uma equipe monta num simulador de circuitos online o módulo de controle: um microcontrolador virtual rodando o firmware real, com LEDs, botões e o monitor serial. Sobre essa decisão, considere:</p>
<p><b>I.</b> A simulação é útil para validar a lógica do firmware, como a máquina de estados do alerta e o protocolo de comandos pela serial, antes de montar o hardware.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> Os simuladores de circuito reproduzem com fidelidade a interferência no 2,4 GHz, a queda de tensão da bateria e o ruído de mau contato da protoboard.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 2,
  comentarios: [
    'A II é falsa, então não pode justificar a I.',
    'Para haver justificativa, as duas precisariam ser verdadeiras, e a II é falsa.',
    'Correta. I é verdadeira: o simulador roda o firmware de verdade e mostra o que ele faz com LEDs, botões e serial. II é falsa: componentes simulados são ideais; interferência, alimentação e mau contato são justamente o que sobra para a bancada.',
    'A I é verdadeira: validar lógica, pinagem e protocolo é o principal uso da simulação.',
    'A I é verdadeira; só a II é falsa.'
  ],
  comentario: 'Funcionar no simulador prova que a lógica está certa, não que o produto funciona. Energia, nível lógico, rádio e tempo real precisam de bancada.' },

{ id: 'emb-e15', semana: 6, topico: 'Sistemas ciber-físicos', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma pulseira para pessoas com deficiência visual mede a distância até obstáculos 100 vezes por segundo (uma amostra a cada 10 ms). Cada amostra deve ser filtrada e convertida em vibração em no máximo 5 ms, no pior caso. A pulseira também envia registros (logs) por Bluetooth Low Energy para um aplicativo.</p>
<p>I. O requisito de tempo real fica atendido se o tempo médio de processamento for 2 ms, mesmo que algumas amostras levem 12 ms.<br>
II. A pulseira é um sistema ciber-físico: mede o mundo físico, decide por computação e age sobre ele com um atuador, em malha fechada com a pessoa.<br>
III. No pior caso, o processamento das amostras ocupa 50% do tempo do processador.<br>
IV. Se o envio de um log bloquear o laço principal por 25 ms, o prazo das amostras não é afetado, porque o sensor continua medindo a 100 Hz durante o bloqueio.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'III e IV, apenas.', 'I, II e III, apenas.', 'II e III, apenas.', 'II, III e IV, apenas.'],
  correta: 3,
  comentarios: [
    'A I está errada: tempo real é sobre o pior caso, não a média. Uma amostra de 12 ms estoura o prazo de 5 ms e até o período de 10 ms. E falta a III, que está certa.',
    'A IV está errada: o sensor continuar medindo não adianta se ninguém processa as amostras. A primeira amostra do bloqueio chega no máximo 10 ms depois do início e espera pelo menos 15 ms, mais que o prazo de 5 ms. E falta a II.',
    'A I está errada. Tempo real significa previsível: o que conta é a garantia sobre o pior caso.',
    'Correta. II: sensor, computação e atuador fecham um laço com o processo físico. III: 5 ms de processamento a cada 10 ms dão 50% de utilização no pior caso. I e IV estão erradas: média não garante prazo, e um bloqueio de 25 ms faz ao menos uma amostra esperar mais de 5 ms.',
    'A IV está errada: durante 25 ms bloqueados chegam pelo menos duas amostras, e a primeira espera pelo menos 15 ms para ser processada.'
  ],
  comentario: 'Num CPS, a resposta certa que chega tarde é errada. Dimensione pelo pior caso e não deixe tarefa secundária (log, rede) bloquear o laço com prazo.' },

{ id: 'emb-e16', semana: 7, topico: 'I2C', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um sensor de distância por tempo de voo está ligado a um microcontrolador por I2C, no endereço de 7 bits <b>0x29</b>. Para ler um registrador, o firmware escreve o número do registrador, faz um START repetido e lê os dados. Um analisador lógico ligado ao SDA mostra o byte que o mestre envia logo após o START repetido, na fase de leitura.</p>
<p>Qual valor aparece nesse byte?</p>`,
  alternativas: ['0x53', '0x52', '0x29', '0xA9', '0x15'],
  correta: 0,
  comentarios: [
    'Correta. O byte de endereço é (endereço de 7 bits << 1) | R/W. 0x29 = 010 1001; deslocado: 0101 0010 = 0x52; com R/W = 1 (leitura): 0101 0011 = 0x53.',
    '0x52 é o byte com R/W = 0, usado na fase de escrita (quando o mestre envia o número do registrador). Na leitura, o bit R/W vale 1.',
    '0x29 é o endereço de 7 bits, que a biblioteca recebe como parâmetro. No fio, ele vai deslocado de uma posição com o bit R/W no fim.',
    'Põe o bit R/W na posição mais significativa (0x29 | 0x80). O R/W é o bit menos significativo do byte de endereço.',
    'Desloca para a direita em vez de para a esquerda (0x29 >> 1 = 0x14, mais o bit 1). O endereço ocupa os 7 bits mais significativos.'
  ],
  comentario: 'No fio: 7 bits de endereço (MSB primeiro) e depois R/W (0 = escrita, 1 = leitura). Por isso folhas de dados às vezes falam em "0x52/0x53" para o endereço 0x29.' }
);

// ===================== SEMANA 7 · I2C, SPI, JAVASCRIPT ASSÍNCRONO =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-e17', semana: 7, topico: 'I2C', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Um projeto precisa de dois acelerômetros idênticos, um em cada braço de uma pessoa. Os dois têm endereço I2C fixo 0x68, sem pino de seleção de endereço, e seriam ligados aos mesmos fios SDA e SCL do microcontrolador.</p>
<p><b>I.</b> Os dois sensores não podem ser lidos separadamente nesse barramento sem um recurso adicional, como um multiplexador I2C ou um segundo barramento.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> No I2C, cada escravo é selecionado por uma linha de <i>chip select</i> própria, e os dois sensores estariam ligados à mesma linha.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 2,
  comentarios: [
    'A II é falsa, então não justifica a I. O motivo verdadeiro do conflito é outro: o endereço repetido.',
    'A II é falsa; não basta ser "um fato" sem relação.',
    'Correta. I é verdadeira: com o mesmo endereço, os dois responderiam juntos ao mesmo chamado, e o mestre não distingue um do outro. II é falsa: chip select é do SPI; no I2C o escravo é escolhido pelo endereço de 7 bits enviado no barramento.',
    'A I é verdadeira. Dois dispositivos com o mesmo endereço fixo no mesmo barramento entram em conflito.',
    'A I é verdadeira; só a II é falsa.'
  ],
  comentario: 'I2C seleciona por endereço; SPI seleciona por CS. Endereço repetido se resolve com pino de endereço (quando existe), multiplexador I2C ou outro barramento.' },

{ id: 'emb-e18', semana: 7, topico: 'I2C', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Um display e três sensores compartilham as linhas SDA e SCL de um microcontrolador, a 100 kHz. Ao depurar o barramento com um analisador lógico, a equipe levanta estas afirmações:</p>
<p>I. As linhas são de dreno aberto (<i>open-drain</i>): os dispositivos só conseguem puxá-las para 0, e resistores de pull-up as levam para 1.<br>
II. Numa leitura, é o escravo que envia o ACK depois de cada byte de dados que ele mesmo transmite.<br>
III. Uma mudança de SDA enquanto SCL está em nível alto indica uma condição de START ou de STOP.<br>
IV. A 100 kHz, transmitir um byte de dados com seu bit de ACK leva 80 µs.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I, apenas.', 'II e IV, apenas.', 'I e III, apenas.', 'I, III e IV, apenas.', 'II, III e IV, apenas.'],
  correta: 2,
  comentarios: [
    'Falta a III: SDA só muda com SCL em baixo durante os dados; mudar com SCL em alto é, por definição, START (descida) ou STOP (subida).',
    'As duas estão erradas. O ACK é dado por quem recebe o byte, e um byte com ACK ocupa 9 pulsos de clock.',
    'Correta. I: dreno aberto com pull-up permite vários dispositivos nas mesmas linhas sem curto. III: é assim que START e STOP se distinguem dos dados.',
    'A IV está errada: são 9 pulsos (8 de dados + 1 de ACK), e a 100 kHz cada pulso dura 10 µs, total de 90 µs.',
    'A II e a IV estão erradas. Na leitura, quem recebe é o mestre: ele dá ACK para pedir mais e NACK no último byte.'
  ],
  comentario: 'I2C: open-drain com pull-up; ACK sempre de quem recebe; 9 pulsos por byte; START e STOP são as únicas mudanças de SDA com SCL alto.' },

{ id: 'emb-e19', semana: 7, topico: 'I2C', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>A cada amostra, o firmware de uma pulseira lê 4 bytes de um sensor I2C a 400 kHz: escreve o byte de endereço (com R/W = 0) e o número do registrador, faz um START repetido, envia o byte de endereço (com R/W = 1) e lê os 4 bytes de dados. Cada byte no barramento ocupa 9 pulsos de clock (8 de dados e 1 de ACK/NACK). O orçamento de processamento de cada amostra é de 5 ms.</p>
<p>Desprezando a duração das condições de START, START repetido e STOP, quanto tempo leva cada leitura e que fração do orçamento ela consome?</p>`,
  alternativas: [
    '140 µs, cerca de 2,8% do orçamento.',
    '157,5 µs, cerca de 3,2% do orçamento.',
    '630 µs, cerca de 12,6% do orçamento.',
    '112,5 µs, cerca de 2,25% do orçamento.',
    '135 µs, cerca de 2,7% do orçamento.'
  ],
  correta: 1,
  comentarios: [
    'Conta 8 pulsos por byte (7 × 8 × 2,5 µs) e esquece o bit de ACK/NACK de cada byte.',
    'Correta. Bytes no barramento: endereço+W, registrador, endereço+R e 4 de dados = 7 bytes. 7 × 9 = 63 pulsos; a 400 kHz cada pulso dura 2,5 µs: 63 × 2,5 = 157,5 µs. 157,5 ÷ 5000 ≈ 3,2%.',
    'É a conta a 100 kHz (63 × 10 µs). A 400 kHz o pulso dura 2,5 µs.',
    'Conta só a fase de leitura (endereço+R e 4 dados: 5 × 9 × 2,5 µs = 112,5 µs). A escrita do endereço e do número do registrador, antes do START repetido, também ocupa o barramento.',
    'Esquece o segundo envio do endereço, depois do START repetido (6 bytes × 9 × 2,5 µs).'
  ],
  comentario: 'Tempo I2C = bytes no barramento × 9 pulsos ÷ frequência do clock. Leitura de registrador: [end+W, reg] + START repetido + [end+R, dados].' },

{ id: 'emb-e20', semana: 7, topico: 'SPI e comparação de barramentos', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Um cartão SD está ligado por SPI a um microcontrolador, que é o mestre. Durante um teste, o cartão é retirado do soquete e o firmware continua lendo blocos: as funções de transferência devolvem 0xFF em todos os bytes e o programa segue sem acusar erro.</p>
<p><b>I.</b> No SPI, o mestre detecta automaticamente quando o escravo selecionado está desconectado, porque a transferência de cada byte retorna um código de erro.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> O SPI não tem mecanismo de confirmação de recebimento equivalente ao ACK do I2C.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    'A I é falsa (o próprio teste mostra o mestre seguindo sem erro), então não há justificativa.',
    'A I é falsa, então não se trata de duas verdadeiras.',
    'Inverteu: a I é falsa e a II é verdadeira.',
    'Correta. I é falsa: o mestre gera o clock e lê o que estiver em MISO; sem escravo, a linha costuma ficar num nível fixo (com pull-up, 0xFF) e nada acusa erro. II é verdadeira e é justamente o motivo de a I ser falsa: não existe ACK no SPI.',
    'A II é verdadeira: SPI não tem endereço nem ACK; a verificação precisa ser feita pelo protocolo do dispositivo (resposta esperada, CRC, registrador de identificação).'
  ],
  comentario: 'SPI é rápido e simples porque não tem endereço nem ACK. O preço é que o mestre não sabe se há alguém do outro lado; quem confere é o protocolo do próprio dispositivo.' }
);

window.DATA.embarcados.questoes.push(
{ id: 'emb-e21', semana: 7, topico: 'SPI e comparação de barramentos', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>O módulo de controle de um dispositivo de apoio a rotinas usa três interfaces seriais: UART, pelo conversor USB, para receber a rotina do computador; SPI para um rádio e um cartão SD; e I2C para um relógio de tempo real e quatro sensores, todos com endereços diferentes. Sobre essa arquitetura, afirma-se:</p>
<p>I. A UART é assíncrona, por isso os dois lados precisam combinar a taxa antes; I2C e SPI são síncronos, com o clock gerado pelo mestre.<br>
II. Os cinco dispositivos I2C compartilham os mesmos dois fios, SDA e SCL; se fossem cinco escravos SPI, também bastariam SCK, MOSI e MISO, porque o mestre enviaria o endereço do escravo pelo MOSI.<br>
III. No SPI, a cada pulso de clock um bit vai do mestre para o escravo e outro vem do escravo para o mestre, o que torna a comunicação full-duplex.<br>
IV. O I2C é preferível ao SPI para o cartão SD, porque atinge taxas de transferência mais altas.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'I e IV, apenas.', 'II, III e IV, apenas.', 'I, II e III, apenas.', 'I e III, apenas.'],
  correta: 4,
  comentarios: [
    'A II está errada: o SPI não tem endereço; cada escravo é escolhido por uma linha de chip select própria (3 + 5 = 8 linhas). E falta a III, que está certa.',
    'A IV está errada: o SPI é o mais rápido dos três. E falta a III, que está certa.',
    'A II e a IV estão erradas, e a I, que está certa, ficou de fora.',
    'A II está errada: quem seleciona por endereço é o I2C. No SPI, cinco escravos pedem SCK, MOSI, MISO e mais cinco linhas de CS.',
    'Correta. I: UART não tem clock compartilhado; I2C (SCL) e SPI (SCK) têm. III: MOSI e MISO funcionam ao mesmo tempo, um em cada sentido. II está errada (SPI seleciona por CS, não por endereço) e IV também (SPI chega a dezenas de MHz, I2C fica entre 100 kHz e 1 MHz).'
  ],
  comentario: 'Para decidir: falar com o computador ou outra placa, UART; muitos sensores lentos com poucos pinos, I2C; muitos dados por segundo e pinos sobrando, SPI.' },

{ id: 'emb-e22', semana: 7, topico: 'Promises, async/await e event loop', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Uma página que conversa com uma placa pela Web Serial mistura temporizadores, Promises e funções <code>async</code>. Para entender a ordem em que os trechos rodam, a equipe isolou este código:</p>
<pre><code>console.log('1');
setTimeout(() =&gt; console.log('2'), 0);
(async () =&gt; {
  console.log('3');
  await null;
  console.log('4');
  setTimeout(() =&gt; console.log('5'), 0);
})();
Promise.resolve().then(() =&gt; console.log('6'));
console.log('7');</code></pre>
<p>Qual é a sequência impressa no console?</p>`,
  alternativas: ['1 2 3 4 5 6 7', '1 3 4 7 6 2 5', '1 3 7 4 6 2 5', '1 3 7 6 4 2 5', '1 3 7 2 4 6 5'],
  correta: 2,
  comentarios: [
    'Seria a ordem do texto, como se tudo fosse síncrono. setTimeout e as continuações de Promise são adiados.',
    'Trata o await null como se não suspendesse a função. O que vem depois de um await sempre vira microtarefa, mesmo quando o valor esperado já está pronto.',
    'Correta. Síncrono: 1, 3 (a função async roda até o primeiro await) e 7. Microtarefas, na ordem em que foram agendadas: a continuação do await (4, que agenda o timer 5) e o then (6). Tarefas: o timer 2, agendado primeiro, e depois o 5.',
    'Inverte as duas microtarefas. A continuação do await foi agendada antes do then, porque o await null aconteceu antes de a linha do Promise.resolve() rodar.',
    'Põe o setTimeout(…, 0) antes das microtarefas. O event loop esvazia toda a fila de microtarefas antes de passar para a próxima tarefa, mesmo com timer de 0 ms.'
  ],
  comentario: 'Ordem do event loop: todo o código síncrono, depois todas as microtarefas (then, continuação de await), depois uma tarefa (setTimeout, eventos) por vez. Uma função async roda síncrona até o primeiro await.' },

{ id: 'emb-e23', semana: 7, topico: 'Promises, async/await e event loop', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Para testar a interface sem a placa, uma equipe simula leituras demoradas com a função <code>espera</code>, que devolve uma Promise resolvida depois de <code>ms</code> milissegundos. O botão "Ler" da página chama:</p>
<pre><code>const espera = (ms, v) =&gt; new Promise(r =&gt; setTimeout(() =&gt; r(v), ms));

async function lerSensores() {
  const t0 = Date.now();
  const a = await espera(300, 'temp');
  const b = await espera(200, 'dist');
  const [c, d] = await Promise.all([espera(400, 'luz'), espera(100, 'bat')]);
  return Date.now() - t0;
}

botaoLer.addEventListener('click', async () =&gt; {
  const ms = await lerSensores();
  mostrar(ms);
});</code></pre>
<p>Depois do clique, aproximadamente qual valor é mostrado, e como a página se comporta enquanto espera?</p>`,
  alternativas: [
    'Cerca de 900 ms; durante a espera a página continua respondendo a cliques e animações.',
    'Cerca de 1000 ms, a soma de todas as esperas; durante a espera a página continua respondendo.',
    'Cerca de 400 ms, porque todas as Promises da função rodam em paralelo; a página continua respondendo.',
    'Cerca de 900 ms, mas a aba fica congelada nesse intervalo, porque cada <code>await</code> bloqueia a thread do JavaScript.',
    'Cerca de 0 ms, porque <code>setTimeout</code> não bloqueia e a função termina antes de os temporizadores dispararem.'
  ],
  correta: 0,
  comentarios: [
    'Correta. Os dois primeiros await são sequenciais (300 + 200 ms). O Promise.all espera as duas juntas e termina quando a mais lenta termina (400 ms). Total ≈ 900 ms. O await suspende só a função; a thread fica livre para o resto da página.',
    'Somaria as esperas do Promise.all (400 + 100). Dentro dele as duas correm ao mesmo tempo, e o custo é o da mais lenta.',
    'Só as esperas dentro do Promise.all correm juntas. Cada await anterior impede a próxima linha de começar até a Promise resolver.',
    'O tempo está certo, mas o comportamento não: await não congela a página. Congelaria um laço síncrono pesado, sem await, que não devolve o controle ao event loop.',
    'A função async devolve uma Promise na hora, mas o await no tratador do clique espera essa Promise resolver. O valor medido inclui todas as esperas.'
  ],
  comentario: 'await em sequência soma os tempos; Promise.all espera em paralelo e custa o tempo da mais lenta. Nenhum dos dois bloqueia a thread da página.' }
);

// ===================== SEMANA 8 · BLE, MQTT, WEBSOCKETS =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-e24', semana: 8, topico: 'BLE', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Uma pulseira atua como servidor GATT e expõe uma característica de log por Bluetooth Low Energy. Um aplicativo no celular é o cliente. Para a equipe médica, nenhum log pode se perder sem que a pulseira saiba. Um desenvolvedor propõe:</p>
<p><b>I.</b> Para que a pulseira saiba que cada log foi recebido pelo aplicativo, basta dar à característica de log a propriedade <i>notify</i>.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> Na propriedade <i>notify</i>, o cliente GATT confirma ao servidor o recebimento de cada valor enviado.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 4,
  comentarios: [
    'As duas são falsas. Se a II fosse verdadeira, ela justificaria a I; é essa a armadilha.',
    'As duas são falsas.',
    'A I é falsa: com notify o servidor envia e não recebe confirmação do cliente, então não sabe se o log chegou ao aplicativo.',
    'A II é falsa: a confirmação pelo cliente é o que distingue a propriedade indicate da notify.',
    'Correta. I é falsa: notify empurra o valor sem confirmação, e a pulseira não fica sabendo se o aplicativo recebeu. II é falsa: quem tem confirmação do cliente é indicate. Para o requisito, use indicate ou numere os logs para o aplicativo pedir os que faltarem.'
  ],
  comentario: 'GATT: read (o cliente pergunta), write (o cliente envia), notify (o servidor empurra, sem confirmação), indicate (o servidor empurra e o cliente confirma).' },

{ id: 'emb-e25', semana: 8, topico: 'MQTT e WebSockets', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>Módulos instalados em várias casas publicam num broker MQTT em tópicos como <code>tapi/casa42/modulo1/alerta</code> e <code>tapi/casa42/modulo2/status</code>. Um painel web e o celular do cuidador assinam esses tópicos. Ao revisar a configuração, a equipe afirma:</p>
<p>I. Quem assina <code>tapi/+/alerta</code> recebe as mensagens publicadas em <code>tapi/casa42/modulo1/alerta</code>.<br>
II. Quem assina <code>tapi/casa42/#</code> recebe as mensagens publicadas em <code>tapi/casa42/modulo1/alerta</code> e em <code>tapi/casa42/modulo2/status</code>.<br>
III. Um alerta publicado com QoS 2 chega com garantia de entrega exatamente uma vez a um painel que assinou o tópico com QoS 0.<br>
IV. Se um módulo perder a energia sem enviar DISCONNECT, o broker publica a mensagem de <i>Last Will</i> que o módulo registrou ao se conectar.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'II e IV, apenas.', 'I, II e IV, apenas.'],
  correta: 3,
  comentarios: [
    'A I está errada: o + vale exatamente um nível. tapi/+/alerta casa com tapi/casa42/alerta, mas não com tapi/casa42/modulo1/alerta, que tem um nível a mais.',
    'As duas estão erradas: o + cobre um nível só, e o QoS de entrega ao assinante é o menor entre o da publicação e o da assinatura.',
    'A III está errada: o trecho broker → painel usa o QoS da assinatura (0), então o painel recebe "no máximo uma vez". E falta a IV.',
    'Correta. II: # cobre qualquer número de níveis abaixo de tapi/casa42. IV: o Last Will é publicado quando o cliente cai sem se despedir (detectado pelo keep-alive); só uma desconexão normal o descarta.',
    'A I está errada: + não atravessa dois níveis (casa42/modulo1). Para isso seria preciso tapi/+/+/alerta.'
  ],
  comentario: 'Curingas: + é um nível, # são vários e só no fim. QoS vale por trecho; o assinante recebe no menor entre o da publicação e o da assinatura. Last Will só dispara em queda sem DISCONNECT.' },

{ id: 'emb-e26', semana: 8, topico: 'MQTT e WebSockets', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Um módulo publica alertas para o celular de um cuidador por MQTT, com QoS 1, numa rede Wi-Fi instável. O aplicativo do cuidador mostra cada alerta recebido numa lista.</p>
<p><b>I.</b> O aplicativo pode receber o mesmo alerta mais de uma vez e, por isso, deve tolerar duplicatas, por exemplo comparando um identificador ou o horário enviado na mensagem.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> No QoS 1, quem envia guarda a mensagem e a reenvia se não receber o PUBACK; se a mensagem chegou e só o PUBACK se perdeu, o reenvio produz uma cópia.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    'Correta. As duas são verdadeiras e a II explica a I: o QoS 1 garante "pelo menos uma vez" justamente porque reenvia até ter confirmação, e o reenvio após um PUBACK perdido gera duplicata.',
    'A II não é um fato solto: é o mecanismo que causa as duplicatas da I.',
    'A II é verdadeira: PUBLISH → PUBACK, com reenvio quando a confirmação não chega.',
    'A I é verdadeira: QoS 1 significa "pelo menos uma vez", não "exatamente uma vez".',
    'As duas são verdadeiras.'
  ],
  comentario: 'QoS 0: no máximo uma vez (pode perder). QoS 1: pelo menos uma vez (pode duplicar). QoS 2: exatamente uma vez, com quatro mensagens (PUBLISH, PUBREC, PUBREL, PUBCOMP).' }
);
