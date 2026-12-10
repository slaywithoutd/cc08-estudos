// data/aulas/embarcados.js — carregado depois de data/embarcados.js
// Aulas em formato de revisão (fichas por tema, sem animação), resumo rápido e glossário.
// Conteúdo tirado dos slides que o Prof. Tomaz usou no Miro (aulas das semanas 4, 6 e 7).
window.DATA = window.DATA || {};
window.DATA.embarcados = window.DATA.embarcados || {};
window.DATA.embarcados.aulas = [];

// ================================================================
// S4 — Interface com um sistema embarcado
// ================================================================
window.DATA.embarcados.aulas.push({
  semana: 4,
  titulo: "Interface com um sistema embarcado",
  resumo: {
    "pontos": [
      "A página web envia <b>comandos</b>, o Arduino devolve <b>respostas</b> e, quando algo acontece na placa, manda <b>eventos</b> sem ter sido perguntado.",
      "Serial: Tx de um lado no Rx do outro, <b>1 símbolo por vez</b>, os dois lados na <b>mesma taxa</b>.",
      "<b>bps = baud × log₂(M)</b>. Com 2 símbolos, bps = baud. Em <b>8N1</b> cada byte ocupa <b>10 bits</b> no fio: bytes/s = baud ÷ 10.",
      "A serial entrega <b>bytes em pedaços</b>; o receptor junta até o delimitador <b>\\n</b> para ter a mensagem.",
      "Arduino: <code>Serial.begin</code>, <code>available</code> (bytes no buffer), <code>read</code> (um byte ou -1), <code>println</code> (texto + \\r\\n).",
      "Web Serial (Chrome/Edge): <code>requestPort()</code> abre o seletor, <code>open({ baudRate })</code>, leitura em laço com <code>await leitor.read()</code>.",
      "<b>Bloqueante</b>: o loop fica preso esperando a linha. <b>Não bloqueante</b>: cada tarefa faz um pouco e devolve o controle ao loop."
    ],
    "chave": "Com código bloqueante, enquanto o Arduino espera um comando ele não pisca LED nem percebe o botão; o código não bloqueante lê só o que já chegou e alterna as tarefas.",
    "pegadinha": "O pedaço lido não é a mensagem: \"OK PO\" e \"NG\\n\" juntos formam \"OK PONG\". Só o \\n diz onde a mensagem termina."
  },
  slides: [
    { titulo: 'Comandos, respostas e eventos',
      html: `<div class="grid g2">
<div><div class="card"><span class="lbl">Montagem da aula</span>Página web (Chrome ou Edge) ⇄ <b>Arduino Nano</b> pelo USB a 115200 baud.</div>
<div class="rows">
<div class="row"><b>Comando</b><span>a página envia (<code>PING</code>)</span></div>
<div class="row"><b>Resposta</b><span>o Arduino devolve (<code>OK PONG</code>)</span></div>
<div class="row"><b>Evento</b><span>o Arduino avisa sem ser perguntado (<code>EVT BTN DOWN</code>)</span></div></div></div>
<div><table class="tbl"><tr><th>Página envia</th><th>Arduino responde</th></tr>
<tr><td><code>LED ON</code></td><td><code>OK LED ON</code></td></tr>
<tr><td><code>READ BTN</code></td><td><code>OK BTN UP</code></td></tr>
<tr><td><code>XYZ</code></td><td><code>ERR COMANDO_DESCONHECIDO</code></td></tr>
<tr><td>(nada)</td><td><code>READY</code> / <code>EVT BTN DOWN</code></td></tr></table>
<p>Maiúsculas, argumentos separados por espaço. Resposta começa com <b>OK</b> ou <b>ERR</b>; mensagem assíncrona com <b>READY</b> ou <b>EVT</b>.</p></div></div>` },

    { titulo: 'Comunicação serial: baud, bps e 8N1',
      html: `<div class="grid g2">
<div><div class="card"><span class="lbl">Regras</span><ul><li>Tx de um lado ligado ao Rx do outro</li><li>1 símbolo por vez</li><li>Os dois lados na <b>mesma taxa</b></li></ul></div>
<p class="big">bps = baud × log₂(M)</p>
<p>baud = símbolos por segundo; M = quantos símbolos diferentes existem. Com 2 símbolos (0 e 1), log₂2 = 1 e <b>bps = baud</b>.</p></div>
<div><div class="card"><span class="lbl">Quadro 8N1</span>início + 8 bits de dados + parada, sem paridade: <b>10 bits no fio por byte</b>.</div>
<table class="tbl"><tr><th>Baud</th><th>Bytes/s</th><th>Por byte</th></tr>
<tr><td>9600</td><td>960</td><td>≈ 1 ms</td></tr>
<tr><td>115200</td><td>11.520</td><td>≈ 87 µs</td></tr></table>
<div class="card hl"><span class="lbl">Conta</span>bytes/s = baud ÷ 10. Uma linha de 20 bytes a 9600: 20 ÷ 960 ≈ 21 ms.</div></div></div>` },

    { titulo: 'A serial entrega bytes, não mensagens',
      html: `<div class="grid g2">
<div><table class="tbl"><tr><th>Pedaço que chegou</th><th>Mensagem pronta</th></tr>
<tr><td><code>"OK PO"</code></td><td>(nenhuma)</td></tr>
<tr><td><code>"NG\\nEVT B"</code></td><td><code>OK PONG</code></td></tr>
<tr><td><code>"TN DOWN\\n"</code></td><td><code>EVT BTN DOWN</code></td></tr></table>
<div class="trap"><h4>Comparar o pedaço com a mensagem</h4><p>Funciona às vezes no teste e falha no uso. O receptor guarda o que chegou num buffer e só interpreta quando acha o <b>\\n</b>.</p></div></div>
<div><pre><code>Serial.begin(115200);
if (Serial.available() > 0) {
  char c = Serial.read();
}
Serial.println("OK PONG");</code></pre>
<div class="rows">
<div class="row"><b>available</b><span>bytes esperando no buffer (64 no Nano)</span></div>
<div class="row"><b>read</b><span>tira um byte; -1 se vazio</span></div>
<div class="row"><b>println</b><span>envia o texto + <code>\\r\\n</code></span></div></div></div></div>` },

    { titulo: 'Web Serial API: abrir, ler e escrever',
      html: `<div class="grid g2">
<div><pre><code>const porta = await navigator.serial.requestPort();
await porta.open({ baudRate: 115200 });
// leitura: bytes → texto → linhas
while (true) {
  const { value, done } = await leitor.read();
  if (done) break;
  trataLinha(value);
}
async function enviar(cmd) {
  await escritor.write(cmd + '\\n');
}</code></pre></div>
<div><div class="rows">
<div class="row"><b>Onde</b><span>navegadores Chromium (Chrome, Edge)</span></div>
<div class="row"><b>requestPort</b><span>abre o seletor de portas do navegador</span></div>
<div class="row"><b>open</b><span>mesmo baud do <code>Serial.begin</code></span></div>
<div class="row"><b>Leitura</b><span>TextDecoderStream + separador de linhas</span></div>
<div class="row"><b>Escrita</b><span>TextEncoderStream; o comando leva o \\n</span></div></div>
<div class="key"><h4>Cada <code>await</code> espera sem travar a página</h4><p>A função pausa até a Promise resolver; a página continua respondendo.</p></div></div></div>` },

    { titulo: 'Montagem do exemplo com o Arduino Nano',
      html: `<div class="grid g2">
<div><div class="rows">
<div class="row"><b>LED externo</b><span>D9 → resistor 220 Ω → LED → GND</span></div>
<div class="row"><b>Botão</b><span>D2 → botão → GND, sem resistor</span></div>
<div class="row"><b>LED "L"</b><span>já existe na placa, no D13</span></div></div>
<div class="card"><span class="lbl">Sensor e atuador</span>O botão é entrada (sensor); os LEDs são saída (atuadores).</div></div>
<div><pre><code>pinMode(2, INPUT_PULLUP);
pinMode(9, OUTPUT);</code></pre>
<div class="card hl"><span class="lbl">INPUT_PULLUP</span>Liga o resistor interno ao 5 V. Botão solto: o pino lê <b>HIGH</b>. Botão apertado (ligado ao GND): lê <b>LOW</b>.</div>
<div class="trap"><h4>Lógica invertida</h4><p>Com INPUT_PULLUP, <code>digitalRead(2) == LOW</code> significa botão apertado.</p></div></div></div>` },

    { titulo: 'Bloqueante: espera, executa, volta a esperar',
      html: `<div class="grid g2">
<div><p class="big">espera a linha → identifica → executa → responde</p>
<pre><code>void loop() {
  String cmd = esperaComando(); // preso aqui até chegar '\\n'
  executaComando(cmd);
}</code></pre></div>
<div><div class="card"><span class="lbl">O que se observa</span><ul>
<li>O LED de vida só muda quando chega um comando.</li>
<li>Segurar o botão sem enviar nada: <b>nenhum EVT</b> aparece.</li>
<li><code>WAIT 5000</code> e depois <code>PING</code>: o <code>OK PONG</code> só chega após 5 s; o PING fica guardado no buffer da serial.</li></ul></div>
<div class="key"><h4>Motivo</h4><p>Enquanto espera a linha, o código não faz mais nada.</p></div></div></div>` },

    { titulo: 'Não bloqueante: tarefas curtas no loop()',
      html: `<div class="grid g2">
<div><pre><code>void loop() {
  recebeSerial();  // lê só o que já chegou
  piscaLedVida();  // muda o LED se o tempo passou
  verificaBotao(); // avisa a página se o botão mudou
}</code></pre>
<p>A linha incompleta fica num buffer até a próxima volta. Como o <code>loop()</code> roda várias vezes por segundo, as três tarefas <b>parecem simultâneas</b>.</p></div>
<div><div class="card"><span class="lbl">Regras</span>Nenhum <code>delay()</code> e nenhum laço que espere algo acontecer.</div>
<pre><code>if (millis() - ultimo >= intervalo) {
  ultimo = millis();
  // troca o LED
}</code></pre>
<div class="card hl"><span class="lbl">Exercícios</span><code>BLINK 200</code> muda o intervalo sem parar o LED; <code>COUNT</code> responde quantas vezes o botão foi apertado.</div></div></div>` }
  ]
});

// ================================================================
// S6 — Sistemas ciberfísicos
// ================================================================
window.DATA.embarcados.aulas.push({
  semana: 6,
  titulo: "Sistemas ciberfísicos",
  resumo: {
    "pontos": [
      "<b>Sistema ciberfísico (CPS)</b>: sistema construído a partir da integração entre algoritmos computacionais e componentes físicos, e que depende dela.",
      "<b>Sistema embarcado</b>: CPU, memória e interfaces ligadas ao mundo físico por <b>sensores</b> (entrada) e <b>atuadores</b> (saída). CPS = embarcado + ambiente físico.",
      "Num CPS há vários módulos computacionais ligados por uma <b>malha de interconexão</b> (rede).",
      "Particularidades: não é só um PC com Windows/Linux, nem só Internet; o <b>timing</b> importa; as partes ficam <b>distribuídas e expostas</b> a ataques; a rede sofre <b>interferência</b>.",
      "CPS tem <b>requisitos contraditórios</b>: alto desempenho × baixa energia, alta conectividade × segurança, escalabilidade × previsibilidade.",
      "Sensor lê o mundo (sensor de força, botão); atuador age nele (servomotor, LED, buzzer).",
      "Protótipo: computador —USB serial— Arduino Uno + nRF24L01 (gateway) —rádio 2,4 GHz— vários ATtiny85 + nRF24L01, cada um com um ID único."
    ],
    "chave": "O que distingue um CPS é a ligação com o processo físico: o computador precisa ler e agir no tempo do mundo físico, com partes espalhadas e uma rede sujeita a interferência.",
    "pegadinha": "Dois módulos com o mesmo ID respondem juntos e atrapalham a comunicação: cada ATtiny precisa de um número próprio."
  },
  slides: [
    { titulo: 'Sistema embarcado × sistema ciberfísico',
      html: `<div class="grid g2">
<div><div class="card"><span class="lbl">Definição (NSF)</span>Sistemas de engenharia construídos a partir da integração entre <b>algoritmos computacionais</b> e <b>componentes físicos</b>, e que dependem dela.</div>
<div class="card"><span class="lbl">Sistema embarcado</span>CPU, memória, interface de entrada e de saída. Ligado ao sistema físico por <b>sensores</b> (físico → entrada) e <b>atuadores</b> (saída → físico).</div></div>
<div><div class="card"><span class="lbl">Sistema ciberfísico</span><b>Vários</b> módulos desse tipo, cada um com seus sensores e atuadores, ligados por uma <b>malha de interconexão</b> (rede).</div>
<p class="big">CPS = embarcado + ambiente físico</p>
<div class="card hl"><span class="lbl">Exemplo</span>Um carro tem dezenas de ECUs (unidades de controle: iluminação, câmbio, bateria, teto) ligadas por barramentos.</div></div></div>` },

    { titulo: 'Particularidades de um sistema ciberfísico',
      html: `<div class="grid g2">
<div><div class="rows">
<div class="row"><b>Computador</b><span>não é só o PC com Windows, Linux ou macOS</span></div>
<div class="row"><b>Rede</b><span>não é só usar a Internet</span></div>
<div class="row"><b>Timing</b><span>o computador precisa operar na velocidade do sistema físico</span></div>
<div class="row"><b>Exposição</b><span>as partes ficam distribuídas, expostas ao ambiente e a ataques</span></div>
<div class="row"><b>Interferência</b><span>a rede sofre interferência do ambiente</span></div></div></div>
<div><div class="key"><h4>O timing é importante</h4><p>Uma resposta certa que chega tarde é uma falha: o sensor leu um estado que já mudou, ou o atuador age tarde demais.</p></div>
<div class="card hl"><span class="lbl">No projeto</span>Os módulos ficam na casa da pessoa, falam por rádio de 2,4 GHz e o aviso do botão precisa chegar enquanto a etapa do exercício está aberta.</div></div></div>` },

    { titulo: 'Requisitos contraditórios e desafios',
      html: `<div class="grid g2">
<div><table class="tbl"><tr><th>Quer-se</th><th>mas também</th></tr>
<tr><td>alto desempenho</td><td>baixa energia</td></tr>
<tr><td>alta conectividade</td><td>segurança e privacidade</td></tr>
<tr><td>escalabilidade</td><td>confiabilidade e previsibilidade</td></tr>
<tr><td>adaptabilidade</td><td>repetibilidade</td></tr>
<tr><td>nuvem (escala)</td><td>processar perto (fog)</td></tr>
<tr><td>sistema aberto</td><td>proprietário</td></tr></table></div>
<div><div class="card"><span class="lbl">Desafios de embarcados</span><ul><li>Atualização de firmware remota</li><li>Certificação</li><li>Confiabilidade e segurança</li><li>Consumo de energia</li><li>Desempenho em tempo real</li><li>Integração de sistemas</li></ul></div>
<div class="key"><h4>Não existe a escolha que ganha em tudo</h4><p>Cada decisão de projeto troca um requisito por outro.</p></div></div></div>` },

    { titulo: 'Sensor ou atuador?',
      html: `<div class="grid g2">
<div><div class="card"><span class="lbl">Sensor</span>Lê uma grandeza do mundo físico e a transforma em sinal de <b>entrada</b> para o computador.</div>
<div class="card"><span class="lbl">Atuador</span>Recebe um comando do computador (<b>saída</b>) e age no mundo físico.</div></div>
<div><table class="tbl"><tr><th>Componente</th><th>Tipo</th></tr>
<tr><td>Sensor de força resistivo (FSR)</td><td>sensor</td></tr>
<tr><td>Botão</td><td>sensor</td></tr>
<tr><td>Servomotor</td><td>atuador</td></tr>
<tr><td>LED</td><td>atuador</td></tr>
<tr><td>Buzzer piezo</td><td>atuador</td></tr></table>
<div class="trap"><h4>Olhe o sentido do sinal</h4><p>Do mundo para o computador: sensor. Do computador para o mundo: atuador.</p></div></div></div>` },

    { titulo: 'Protótipo com comunicação sem fio',
      html: `<div class="grid g2">
<div><div class="rows">
<div class="row"><b>Computador</b><span>aplicação de controle</span></div>
<div class="row"><b>↕ USB serial</b><span></span></div>
<div class="row"><b>Arduino Uno + nRF24L01</b><span>gateway</span></div>
<div class="row"><b>↕ rádio 2,4 GHz</b><span>bidirecional</span></div>
<div class="row"><b>ATtiny85 + nRF24L01</b><span>vários módulos (LED, buzzer, botão)</span></div></div>
<p>O nRF24L01 é ligado ao microcontrolador por <b>SPI</b>. Antes do hardware, a aula simulou dois Arduinos com rádio no navegador.</p></div>
<div><div class="card"><span class="lbl">Comandos ao gateway (uma linha cada)</span><code>2:1</code> acende o LED do módulo 2 · <code>2:p10</code> faz piscar · <code>*:0</code> apaga em todos · <code>l</code> procura os módulos.</div>
<div class="card"><span class="lbl">Notificação</span>O módulo avisa o gateway sempre que o botão muda de estado.</div>
<div class="trap"><h4>ID repetido</h4><p>Cada ATtiny tem um ID de 1 a 254. Dois com o mesmo número respondem juntos e atrapalham a comunicação.</p></div></div></div>` }
  ]
});

// ================================================================
// S7 — Interfaces de comunicação e aplicação de controle
// ================================================================
window.DATA.embarcados.aulas.push({
  semana: 7,
  titulo: "Interfaces de comunicação e aplicação de controle",
  resumo: {
    "pontos": [
      "Interfaces do projeto: <b>USB serial</b> (computador ⇄ gateway), <b>rádio 2,4 GHz</b> (gateway ⇄ módulos) e <b>SPI</b> (microcontrolador ⇄ nRF24L01).",
      "<b>UART</b>: 2 fios (Tx, Rx), sem clock, ponto a ponto. <b>I2C</b>: 2 fios (SDA, SCL), com clock, vários dispositivos por endereço. <b>SPI</b>: 4 fios, com clock, rápido, um fio de seleção por dispositivo.",
      "A <b>aplicação de controle</b> roda no computador e executa o exercício; antes, <code>exercicio.qjo</code> é compilado para <code>exercicio.js</code>.",
      "Monitor serial: confere <code>'serial' in navigator</code>, abre a porta no mesmo baud, junta os pedaços num buffer e separa as linhas; <code>lines.pop()</code> guarda a linha incompleta.",
      "<b>Promise</b>: valor que fica pronto depois (pendente → resolvida ou rejeitada). <code>await</code> pausa só a função <code>async</code>; erros vão para <code>try/catch</code>.",
      "<code>AGUARDAR_OBJETO(ms)</code> devolve uma Promise: resolve com o objeto quando o botão é apertado, ou com <code>null</code> quando o <code>setTimeout</code> vence."
    ],
    "chave": "A aplicação de controle conversa com o gateway por Web Serial e usa Promises para esperar o botão com tempo limite sem travar a página.",
    "pegadinha": "Ao receber o botão, AGUARDAR_OBJETO precisa cancelar o timer com clearTimeout; senão o setTimeout ainda dispara depois."
  },
  slides: [
    { titulo: 'As interfaces de comunicação do projeto',
      html: `<div class="grid g2">
<div><table class="tbl"><tr><th>Trecho</th><th>Interface</th></tr>
<tr><td>computador ⇄ Arduino gateway</td><td>USB serial (Web Serial)</td></tr>
<tr><td>gateway ⇄ módulos</td><td>rádio 2,4 GHz (nRF24L01)</td></tr>
<tr><td>microcontrolador ⇄ nRF24L01</td><td>SPI</td></tr></table>
<div class="card"><span class="lbl">Aplicação de controle</span>Roda no computador e <b>executa o exercício</b> escrito pelo terapeuta, mandando comandos ao gateway.</div></div>
<div><p class="big">exercicio.qjo → compilador → exercicio.js</p>
<p>Antes da execução, o programa em Q?JO! é compilado para JavaScript, que a página roda.</p>
<div class="key"><h4>Cada trecho tem sua interface</h4><p>Uma mensagem da página até o LED do módulo passa pelas três.</p></div></div></div>` },

    { titulo: 'UART, I2C e SPI (autoestudo)',
      html: `<table class="tbl"><tr><th></th><th>UART</th><th>I2C</th><th>SPI</th></tr>
<tr><td>Fios</td><td>2 (Tx, Rx) + GND</td><td>2 (SDA, SCL) + GND</td><td>4 (MOSI, MISO, SCK, CS) + GND</td></tr>
<tr><td>Clock</td><td>não (assíncrona: mesma taxa combinada)</td><td>sim (síncrona)</td><td>sim (síncrona)</td></tr>
<tr><td>Dispositivos</td><td>2, ponto a ponto</td><td>vários no mesmo par de fios, cada um com um <b>endereço</b></td><td>vários, um fio <b>CS</b> para cada</td></tr>
<tr><td>Velocidade</td><td>baixa a média</td><td>baixa a média</td><td>a mais alta das três</td></tr>
<tr><td>Uso típico</td><td>placa ⇄ computador, GPS</td><td>muitos sensores com poucos pinos</td><td>rádio nRF24L01, cartão SD, display</td></tr></table>
<div class="card hl"><span class="lbl">Outro protocolo do texto</span><b>CAN</b>: barramento robusto dos carros, que liga as ECUs.</div>` },

    { titulo: 'Versão 1: o monitor serial',
      html: `<div class="grid g2">
<div><pre><code>if (!('serial' in navigator)) // Chrome ou Edge
port = await navigator.serial.requestPort();
await port.open({ baudRate });  // = Serial.begin
// readLoop
buffer += decoder.decode(value, { stream: true });
const lines = buffer.split(/\\r?\\n/);
buffer = lines.pop();   // guarda a linha incompleta
lines.forEach(addLine);
// disconnect
await reader.cancel(); await port.close();</code></pre></div>
<div><div class="rows">
<div class="row"><b>Baud</b><span>escolhido na página; tem de ser o do <code>Serial.begin</code></span></div>
<div class="row"><b>split</b><span><code>\\r?\\n</code> porque o println termina em \\r\\n</span></div>
<div class="row"><b>pop</b><span>o último pedaço pode estar incompleto</span></div>
<div class="row"><b>Erros</b><span><code>try/catch</code> em volta do <code>await</code></span></div>
<div class="row"><b>Cabo solto</b><span>evento <code>disconnect</code> de <code>navigator.serial</code></span></div></div></div></div>` },

    { titulo: 'Promise e async/await (autoestudo)',
      html: `<div class="grid g2">
<div><div class="rows">
<div class="row"><b>Promise</b><span>representa um resultado que fica pronto depois</span></div>
<div class="row"><b>Estados</b><span>pendente → resolvida (valor) ou rejeitada (erro)</span></div>
<div class="row"><b>then</b><span>encadeia o próximo passo</span></div>
<div class="row"><b>async</b><span>a função passa a devolver uma Promise</span></div>
<div class="row"><b>await</b><span>pausa só esta função até a Promise resolver</span></div></div>
<p>Antes das Promises usavam-se <b>callbacks</b>: funções passadas para serem chamadas no fim.</p></div>
<div><pre><code>async function conectar() {
  try {
    const porta = await navigator.serial.requestPort();
    await porta.open({ baudRate: 115200 });
  } catch (err) {
    status('Erro: ' + err.message);
  }
}</code></pre>
<div class="trap"><h4>Esquecer o await</h4><p>Sem ele, a variável recebe a Promise pendente, não o valor.</p></div></div></div>` },

    { titulo: 'Versão 2: primitivas Q?JO! e AGUARDAR_OBJETO',
      html: `<div class="grid g2">
<div><div class="rows">
<div class="row"><b>INDICAR(obj)</b><span>envia <code>N:p10</code>: LED do módulo pisca</span></div>
<div class="row"><b>PARAR_INDICACAO</b><span>envia <code>N:p0</code></span></div>
<div class="row"><b>INSTRUIR(msg)</b><span>mostra a instrução na página</span></div>
<div class="row"><b>AGUARDAR_OBJETO</b><span>espera o botão por até <i>ms</i></span></div></div>
<div class="card hl"><span class="lbl">Exercício</span>Vestir as meias, depois calçar os sapatos. Cada etapa espera até 20 s; objeto errado ou tempo esgotado: falha.</div></div>
<div><pre><code>function AGUARDAR_OBJETO(duracao) {
  return new Promise(resolve => {
    const timer = setTimeout(() => resolve(null), duracao);
    entregarObjeto = obj => {
      clearTimeout(timer);
      resolve(obj);
    };
  });
}
const obj = await AGUARDAR_OBJETO(20000);</code></pre></div></div>` }
  ]
});

// ================================================================
// Glossário
// ================================================================
window.DATA.embarcados.glossario = [
  { termo: 'Comando', def: 'Mensagem que a página envia ao Arduino pedindo uma ação ou informação, como PING ou LED ON. Termina em \\n.' },
  { termo: 'Resposta', def: 'Mensagem que o Arduino devolve a um comando. No protocolo da aula começa com OK ou ERR.' },
  { termo: 'Evento', def: 'Mensagem que o Arduino envia sem ter sido perguntado, quando algo acontece na placa. No protocolo da aula começa com EVT (ou READY, ao ligar).', sinonimos: ['EVT', 'mensagem assíncrona'] },
  { termo: 'Comunicação serial', def: 'Transmissão de um símbolo por vez: o Tx de um lado vai no Rx do outro, e os dois lados usam a mesma taxa.', sinonimos: ['serial'] },
  { termo: 'Baud', def: 'Símbolos por segundo na linha. Os dois lados da serial precisam usar o mesmo valor.', sinonimos: ['baud rate', 'taxa de transmissão'] },
  { termo: 'bps', def: 'Bits por segundo: bps = baud × log₂(M), em que M é o número de símbolos diferentes. Com 2 símbolos, bps = baud.', sinonimos: ['bits por segundo'] },
  { termo: '8N1', def: '8 bits de dados, nenhuma paridade, 1 bit de parada. Com o bit de início, cada byte ocupa 10 bits no fio, então bytes/s = baud ÷ 10.' },
  { termo: 'Delimitador', def: 'Caractere que marca o fim de uma mensagem. No protocolo da aula é o \\n; o receptor junta os pedaços até encontrá-lo.', sinonimos: ['fim de linha'] },
  { termo: 'Buffer', def: 'Memória onde os bytes recebidos ficam guardados até serem lidos. A serial do Arduino Nano guarda até 64 bytes.' },
  { termo: 'Serial.available()', def: 'Diz quantos bytes estão esperando no buffer de entrada da serial do Arduino.', sinonimos: ['available'] },
  { termo: 'Serial.read()', def: 'Tira um byte do buffer de entrada da serial do Arduino; devolve -1 se o buffer estiver vazio.' },
  { termo: 'Serial.println()', def: 'Envia o texto pela serial seguido de \\r\\n.' },
  { termo: 'Web Serial API', def: 'Biblioteca JavaScript dos navegadores baseados no Chromium (Chrome, Edge) para conversar com uma porta serial.', sinonimos: ['Web Serial'] },
  { termo: 'requestPort()', def: 'Função da Web Serial que abre o seletor de portas do navegador e devolve (numa Promise) a porta escolhida.' },
  { termo: 'TextDecoderStream', def: 'Converte os bytes que chegam da porta em texto. Na escrita, o TextEncoderStream faz o inverso.', sinonimos: ['TextEncoderStream'] },
  { termo: 'INPUT_PULLUP', def: 'Modo de pino que liga o resistor interno ao 5 V: botão solto lê HIGH, botão apertado (ligado ao GND) lê LOW.', sinonimos: ['pull-up interno'] },
  { termo: 'Código bloqueante', def: 'Código que fica parado esperando algo (por exemplo, a linha chegar) e não faz mais nada enquanto isso.', sinonimos: ['bloqueante'] },
  { termo: 'Código não bloqueante', def: 'Cada tarefa faz um pouco e devolve o controle ao loop(), sem delay() e sem laço de espera. As tarefas parecem simultâneas.', sinonimos: ['não bloqueante'] },
  { termo: 'millis()', def: 'Milissegundos desde que a placa ligou. Com millis() - ultimo >= intervalo, o código sabe se o tempo passou sem parar o programa.' },
  { termo: 'Sistema embarcado', def: 'Sistema computacional (CPU, memória, interfaces) ligado a um sistema físico por sensores e atuadores.', sinonimos: ['embarcado'] },
  { termo: 'Sistema ciberfísico', def: 'Sistema construído a partir da integração entre algoritmos computacionais e componentes físicos, e que depende dela: vários módulos embarcados ligados por uma rede.', sinonimos: ['sistemas ciberfísicos', 'CPS'] },
  { termo: 'Sensor', def: 'Componente que lê uma grandeza do mundo físico e a transforma em sinal de entrada. Exemplos: botão, sensor de força.' },
  { termo: 'Atuador', def: 'Componente que recebe um comando do computador e age no mundo físico. Exemplos: servomotor, LED, buzzer.' },
  { termo: 'Malha de interconexão', def: 'Rede que liga os módulos computacionais de um sistema ciberfísico.' },
  { termo: 'ECU', def: 'Unidade de controle eletrônico de um carro. Cada uma cuida de uma função (iluminação, câmbio, bateria).' },
  { termo: 'nRF24L01', def: 'Módulo de rádio de 2,4 GHz, bidirecional, ligado ao microcontrolador por SPI. No projeto liga o gateway aos módulos.' },
  { termo: 'Gateway', def: 'No projeto, o Arduino Uno com nRF24L01: recebe os comandos do computador pela USB serial e os repassa por rádio aos módulos.' },
  { termo: 'ATtiny85', def: 'Microcontrolador pequeno usado em cada módulo do projeto, com nRF24L01, LED, buzzer e botão. Cada um tem um ID de 1 a 254.' },
  { termo: 'UART', def: 'Serial assíncrona de 2 fios (Tx, Rx), sem clock, ponto a ponto.' },
  { termo: 'I2C', def: 'Barramento síncrono de 2 fios (SDA, SCL) em que vários dispositivos compartilham os fios e são escolhidos pelo endereço.' },
  { termo: 'SPI', def: 'Barramento síncrono de 4 fios (MOSI, MISO, SCK, CS), o mais rápido dos três; um fio de seleção (CS) por dispositivo.' },
  { termo: 'CAN', def: 'Barramento robusto usado nos carros para ligar as ECUs.' },
  { termo: 'Aplicação de controle', def: 'Programa que roda no computador e executa o exercício, mandando comandos ao gateway pela USB serial.' },
  { termo: 'Q?JO!', def: 'Linguagem do projeto em que o terapeuta escreve o exercício; exercicio.qjo é compilado para exercicio.js.', sinonimos: ['qjo'] },
  { termo: 'Promise', def: 'Objeto que representa um resultado que fica pronto depois: pendente, depois resolvida (com valor) ou rejeitada (com erro).' },
  { termo: 'async/await', def: 'async faz a função devolver uma Promise; await pausa só aquela função até a Promise resolver, sem travar a página.', sinonimos: ['await', 'async'] },
  { termo: 'setTimeout', def: 'Agenda uma função para rodar depois de um tempo. clearTimeout cancela o agendamento.', sinonimos: ['clearTimeout'] }
];
