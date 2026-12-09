// Sistemas Embarcados e Comunicação (Prof. Tomaz Sasaki)
// A matéria não tem slides: todo o conteúdo vem dos autoestudos (fonte 'autoestudo').
window.DATA = window.DATA || {};
window.DATA.embarcados = {
  id: 'embarcados',
  nome: 'Sistemas Embarcados e Comunicação',
  curto: 'Embarcados',
  professor: 'Prof. Tomaz Sasaki',
  peso: 2,
  cor: '#1F9E8C',
  semanas: [
    { n: 1, titulo: 'Qualidade do repositório de um projeto embarcado' },
    { n: 4, titulo: 'Web Serial, Serial do Arduino, millis() e UART' },
    { n: 6, titulo: 'nRF24L01, simulação de circuitos e sistemas ciber-físicos' },
    { n: 7, titulo: 'I2C, SPI e JavaScript assíncrono' },
    { n: 8, titulo: 'Opcional: BLE, MQTT e WebSockets' }
  ],
  resumos: [],
  decks: [],
  questoes: []
};

// ===================== RESUMOS · SEMANA 1 =====================

// ===================== RESUMOS · SEMANA 4 =====================


// ===================== RESUMOS · SEMANA 6 =====================


// ===================== RESUMOS · SEMANA 7 =====================


// ===================== RESUMOS · SEMANA 8 (opcional) =====================


// ===================== DECKS =====================
window.DATA.embarcados.decks.push({
  id: 'emb-d-arduino-web', titulo: 'Do Arduino à página web', semana: 4, topico: 'Web Serial API',
  descricao: 'Uma mensagem sai do Arduino bit a bit pela UART, vira texto no navegador pela Web Serial e depois faz o mesmo caminho por BLE com uma característica notify.',
  css: `.emb-aw .linha td { padding: 4px 8px; vertical-align: middle; }
.emb-aw code { font-size: .92em; }
.emb-aw .buf { font-family: var(--mono); background: var(--surface2); border: 1px solid var(--border); border-radius: 6px; padding: 2px 8px; }
.emb-aw table { margin: 0 auto; border-collapse: collapse; }
.emb-aw th { text-align: left; padding: 4px 8px; }`,
  slides: [
    { titulo: 'O caminho da mensagem',
      html: `<svg viewBox="0 0 740 230" role="img" aria-label="Caminho Arduino até a página">
  <rect class="node" x="10" y="70" width="130" height="70" rx="10"></rect><text class="lbl" x="22" y="100">Arduino</text><text class="lbl peq mono" x="22" y="122">println(...)</text>
  <g data-s="1"><line class="edge hl" x1="140" y1="105" x2="198" y2="105" marker-end="url(#seta-hl)"></line><text class="lbl peq" x="146" y="95">UART</text>
  <rect class="node" x="200" y="70" width="130" height="70" rx="10"></rect><text class="lbl peq" x="210" y="100">conversor</text><text class="lbl peq" x="210" y="120">USB-serial</text></g>
  <g data-s="2"><line class="edge" x1="330" y1="105" x2="388" y2="105" marker-end="url(#seta)"></line><text class="lbl peq" x="340" y="95">USB</text>
  <rect class="node" x="390" y="70" width="140" height="70" rx="10"></rect><text class="lbl peq" x="400" y="100">sistema operac.</text><text class="lbl peq mono" x="400" y="120">COM3 / ttyACM0</text></g>
  <g data-s="3"><line class="edge ok" x1="530" y1="105" x2="588" y2="105" marker-end="url(#seta-ok)"></line><text class="lbl peq" x="534" y="95">Web Serial</text>
  <rect class="ok" x="590" y="70" width="140" height="70" rx="10"></rect><text class="lbl" x="605" y="100">Página</text><text class="lbl peq" x="605" y="120">(Chrome/Edge)</text></g>
  <g data-s="4"><text class="lbl peq muted" x="10" y="185">Mensagem do exemplo: o módulo do TAPI avisa que o botão do passo 2 foi apertado.</text>
  <text class="lbl mono hl" x="10" y="212">Serial.println("BOTAO 2");   →   "BOTAO 2\\r\\n" = 9 bytes</text></g>
</svg>`,
      notas: 'O Arduino não fala USB diretamente: a UART do microcontrolador vai até um conversor USB-serial na própria placa, o sistema operacional cria uma porta serial (COM3 no Windows, /dev/ttyACM0 no Linux) e a página web a abre pela Web Serial. Serial.println acrescenta \\r\\n ao texto, então "BOTAO 2" vira 9 bytes.' },

    { titulo: 'Um byte na linha: o \'B\' em 8N1',
      html: `<svg viewBox="0 0 720 230" role="img" aria-label="Forma de onda do B">
  <text class="lbl mono" x="20" y="26">'B' = 0x42 = 0100 0010</text>
  <text class="lbl peq muted" x="696" y="74">1</text><text class="lbl peq muted" x="696" y="134">0</text>
  <line class="edge" x1="20" y1="150" x2="692" y2="150" stroke-dasharray="3 5"></line>
  <g data-s="1"><path class="edge hl" d="M20 70 L76 70"></path><text class="lbl peq" x="26" y="58">repouso</text></g>
  <g data-s="2"><path class="edge hl" d="M76 70 L76 130 L132 130"></path><rect class="warn" x="78" y="40" width="52" height="22" rx="4"></rect><text class="lbl peq" x="86" y="56">start</text><text class="lbl mono" x="98" y="175">0</text></g>
  <g data-s="3"><path class="edge hl" d="M132 130 L188 130"></path><text class="lbl peq" x="150" y="56">b0</text><text class="lbl mono" x="154" y="175">0</text>
    <text class="lbl peq hl" x="120" y="205">LSB sai primeiro: b0 é o bit menos significativo</text></g>
  <g data-s="4"><path class="edge hl" d="M188 130 L188 70 L244 70"></path><text class="lbl peq" x="206" y="56">b1</text><text class="lbl mono" x="210" y="175">1</text></g>
  <g data-s="5"><path class="edge hl" d="M244 70 L244 130 L300 130 L356 130 L412 130 L468 130 L468 70 L524 70 L524 130 L580 130"></path>
    <text class="lbl peq" x="262" y="56">b2</text><text class="lbl peq" x="318" y="56">b3</text><text class="lbl peq" x="374" y="56">b4</text><text class="lbl peq" x="430" y="56">b5</text><text class="lbl peq" x="486" y="56">b6</text><text class="lbl peq" x="542" y="56">b7</text>
    <text class="lbl mono" x="266" y="175">0</text><text class="lbl mono" x="322" y="175">0</text><text class="lbl mono" x="378" y="175">0</text><text class="lbl mono" x="434" y="175">0</text><text class="lbl mono" x="490" y="175">1</text><text class="lbl mono" x="546" y="175">0</text></g>
  <g data-s="6"><path class="edge ok" d="M580 130 L580 70 L636 70"></path><rect class="ok" x="584" y="40" width="48" height="22" rx="4"></rect><text class="lbl peq" x="591" y="56">stop</text><text class="lbl mono" x="602" y="175">1</text></g>
  <g data-s="7"><path class="edge hl" d="M636 70 L692 70"></path>
    <text class="lbl peq" x="20" y="222">10 bits por quadro · a 115200 bps: 10 ÷ 115200 ≈ 86,8 µs por byte · a 9600 bps ≈ 1,04 ms</text></g>
</svg>`,
      notas: 'A linha repousa em 1. O start bit (0) cria uma descida que sincroniza o receptor. Os 8 bits de dados saem do menos significativo para o mais significativo: 0x42 = 0100 0010 aparece na linha como 0 1 0 0 0 0 1 0. O stop bit (1) devolve a linha ao repouso. Quadro: 1 + 8 + 1 = 10 bits, e é por 10 (não por 8) que se divide o baud rate para achar bytes por segundo.' },

    { titulo: 'A linha inteira: 9 bytes',
      html: `<div class="emb-aw">
<div class="fita">
  <span class="cel" data-s-cls="1:hl">B<br><small>42</small></span><span class="cel" data-s-cls="1:hl">O<br><small>4F</small></span><span class="cel" data-s-cls="1:hl">T<br><small>54</small></span>
  <span class="cel" data-s-cls="1:hl">A<br><small>41</small></span><span class="cel" data-s-cls="1:hl">O<br><small>4F</small></span><span class="cel" data-s-cls="1:hl">␠<br><small>20</small></span>
  <span class="cel" data-s-cls="1:hl">2<br><small>32</small></span><span class="cel" data-s-cls="2:warn">\\r<br><small>0D</small></span><span class="cel" data-s-cls="2:ok">\\n<br><small>0A</small></span>
</div>
<p data-s="1">Os 7 caracteres de <code>"BOTAO 2"</code>, cada um num quadro de 10 bits.</p>
<p data-s="2"><code>println</code> acrescenta <b>\\r</b> (0x0D) e <b>\\n</b> (0x0A). O <b>\\n</b> é o fim da mensagem no nosso protocolo de linha; o <b>\\r</b> vai precisar ser descartado do outro lado (<code>trim()</code>).</p>
<p data-s="3" class="destaque">9 bytes × 10 bits = 90 bits → a 115200 bps: 90 ÷ 115200 ≈ 0,78 ms · a 9600 bps: ≈ 9,4 ms</p>
</div>`,
      notas: 'Cada byte vira um quadro de 10 bits, um depois do outro. A linha inteira leva menos de 1 ms a 115200 bps. Atenção ao \\r que o println coloca antes do \\n: se a página comparar a linha com "BOTAO 2" sem tirar o \\r, a comparação falha.' },

    { titulo: 'No navegador: uma Promise de cada vez',
      html: `<div class="emb-aw"><table class="linha">
<tr><th>Código (dentro de um clique)</th><th>Promise</th></tr>
<tr><td><code>port = await navigator.serial.requestPort()</code></td>
  <td><span class="pill hl" data-s="1" data-s-out="2">pendente: usuário escolhendo…</span><span class="pill ok" data-s="2">resolvida → SerialPort</span></td></tr>
<tr data-s="3"><td><code>await port.open({ baudRate: 115200 })</code></td>
  <td><span class="pill hl" data-s="3" data-s-out="4">pendente: abrindo…</span><span class="pill ok" data-s="4">resolvida → porta aberta</span></td></tr>
<tr data-s="5"><td><code>port.readable.pipeTo(decoder.writable)</code></td>
  <td><span class="pill">bytes (Uint8Array) → TextDecoderStream → texto</span></td></tr>
<tr data-s="6"><td><code>{ value, done } = await reader.read()</code></td>
  <td><span class="pill hl" data-s="6" data-s-out="7">pendente: esperando dados…</span><span class="pill ok" data-s="7">resolvida → value = "BOT"</span></td></tr>
</table>
<p data-s="8">Enquanto cada <code>await</code> espera, a <b>página continua viva</b>: o <code>await</code> suspende só esta função; o event loop segue atendendo cliques e desenhando a tela.</p></div>`,
      notas: 'requestPort só funciona dentro de um gesto do usuário e em contexto seguro (HTTPS ou localhost). Cada passo devolve uma Promise que fica pendente e depois resolve. Repare no último passo: reader.read() resolveu com "BOT", só um pedaço da mensagem. É isso que o próximo slide resolve.' },

    { titulo: 'Montando a linha até o \\n', anima: true, // conta passo a passo: os passos explicam
      html: `<div class="emb-aw"><table class="linha">
<tr><th>Pedaço lido</th><th>buffer depois de juntar</th><th>Linha entregue</th></tr>
<tr data-s="1"><td><span class="buf">"BOT"</span></td><td><span class="buf">"BOT"</span></td><td><span class="pill">nenhum \\n: espera</span></td></tr>
<tr data-s="2"><td><span class="buf">"AO 2\\r\\nBO"</span></td><td><span class="buf">"BOTAO 2\\r\\nBO"</span></td><td><span class="pill ok" data-s="3">"BOTAO 2" (trim tira o \\r)</span></td></tr>
<tr data-s="3"><td></td><td><span class="buf">"BO"</span> <small>(sobra para a próxima)</small></td><td></td></tr>
<tr data-s="4"><td><span class="buf">"TAO 3\\r\\n"</span></td><td><span class="buf">"BOTAO 3\\r\\n"</span></td><td><span class="pill ok" data-s="5">"BOTAO 3"</span></td></tr>
<tr data-s="5"><td></td><td><span class="buf">""</span></td><td></td></tr>
</table>
<p data-s="6">O pedaço <b>não</b> é a mensagem: <code>reader.read()</code> entrega o que chegou, em tamanho arbitrário. Só o <code>'\\n'</code> diz onde a mensagem termina.</p></div>`,
      notas: 'A página acumula os pedaços num buffer, procura \\n, entrega cada linha completa (já sem o \\r) e guarda o que sobrou. Um pedaço pode trazer meia linha, uma linha e meia ou várias linhas. Comparar o pedaço diretamente com "BOTAO 2\\n" funciona às vezes no teste e falha no uso real.' },

    { titulo: 'A mesma mensagem por BLE',
      html: `<svg viewBox="0 0 740 280" role="img" aria-label="Notificação BLE">
  <rect class="node" x="10" y="20" width="300" height="250" rx="12"></rect>
  <text class="lbl" x="24" y="44">Módulo / pulseira</text><text class="lbl peq muted" x="24" y="62">periférico (GAP) · servidor (GATT)</text>
  <rect class="roxo" x="26" y="76" width="268" height="180" rx="10"></rect><text class="lbl peq" x="38" y="96">Serviço 19b10000-…</text>
  <rect class="node" x="42" y="108" width="236" height="132" rx="8" data-s-cls="5:hl"></rect>
  <text class="lbl peq" x="54" y="128">Característica "log" 19b10001-…</text>
  <text class="lbl peq muted" x="54" y="148">propriedades: Read | Notify</text>
  <text class="lbl peq muted" x="54" y="168">descritor CCCD: <tspan data-s-out="4">notificações desligadas</tspan></text>
  <text class="lbl peq ok" x="54" y="188" data-s="4">CCCD: notificações LIGADAS</text>
  <text class="lbl mono" x="54" y="220" data-s="5">valor = "BOTAO 2"</text>
  <rect class="node" x="520" y="20" width="210" height="250" rx="12"></rect>
  <text class="lbl" x="534" y="44">Navegador</text><text class="lbl peq muted" x="534" y="62">central (GAP) · cliente (GATT)</text>
  <g data-s="1"><line class="edge" x1="312" y1="80" x2="518" y2="80" stroke-dasharray="6 5" marker-end="url(#seta)"></line><text class="lbl peq" x="340" y="72">anúncio (advertising)</text></g>
  <g data-s="2"><line class="edge hl" x1="518" y1="112" x2="312" y2="112" marker-end="url(#seta-hl)"></line><text class="lbl peq" x="330" y="106">requestDevice + gatt.connect()</text></g>
  <g data-s="3"><line class="edge hl" x1="518" y1="142" x2="312" y2="142" marker-end="url(#seta-hl)"></line><text class="lbl peq" x="324" y="136">getPrimaryService / getCharacteristic</text></g>
  <g data-s="4"><line class="edge hl" x1="518" y1="172" x2="312" y2="172" marker-end="url(#seta-hl)"></line><text class="lbl peq" x="340" y="166">startNotifications()</text></g>
  <g data-s="5"><line class="edge ok" x1="312" y1="215" x2="518" y2="215" marker-end="url(#seta-ok)"></line><text class="lbl peq ok" x="330" y="208">notificação: "BOTAO 2"</text></g>
  <g data-s="6"><rect class="ok" x="534" y="196" width="186" height="60" rx="8"></rect><text class="lbl peq" x="542" y="218">characteristicvalue-</text><text class="lbl peq" x="542" y="236">changed → DataView</text><text class="lbl peq" x="542" y="252">→ TextDecoder → texto</text></g>
</svg>`,
      notas: 'Pelo ar, não há stream de bytes: há valores com nome. (1) O periférico anuncia. (2) O usuário clica, escolhe o dispositivo e o navegador conecta. (3) O cliente acha o serviço e a característica pelos UUIDs. (4) startNotifications() escreve no descritor CCCD e liga as notificações. (5) No Arduino, caracLog.writeValue("BOTAO 2") atualiza o valor e, como a propriedade é notify, o valor novo é empurrado ao central sem ele pedir. (6) A página recebe o evento characteristicvaluechanged com um DataView e decodifica para texto.' },

    { titulo: 'Serial × BLE: o que muda e o que fica',
      html: `<div class="emb-aw"><table class="linha">
<tr><th></th><th>Web Serial (UART/USB)</th><th>Web Bluetooth (BLE)</th></tr>
<tr data-s="1"><td>Meio</td><td>fio</td><td>rádio 2,4 GHz</td></tr>
<tr data-s="2"><td>Modelo de dados</td><td>stream contínuo de bytes</td><td>valores de características (GATT)</td></tr>
<tr data-s="3"><td>Onde termina a mensagem</td><td>combinado no protocolo (<code>'\\n'</code>)</td><td>cada notificação é um valor (até 20 bytes com o MTU padrão)</td></tr>
<tr data-s="4"><td>Chegada de dados</td><td><code>await reader.read()</code> em laço</td><td>evento <code>characteristicvaluechanged</code></td></tr>
<tr data-s="5"><td>Em comum</td><td colspan="2">Promises/<code>await</code>, contexto seguro (HTTPS/localhost), gesto do usuário, Chrome/Edge</td></tr>
</table></div>`,
      notas: 'A grande diferença é o modelo de dados: na serial, quem programa precisa inventar onde a mensagem termina; no BLE, cada notificação já é uma unidade, mas pequena (20 bytes de dado com o MTU padrão). O que não muda: tudo é assíncrono, exige contexto seguro e um clique do usuário, e só funciona em navegadores Chromium.' }
  ]
});

window.DATA.embarcados.decks.push({
  id: 'emb-d-delay-millis', titulo: 'delay() × millis(): o botão perdido', semana: 4, topico: 'delay() × millis()',
  descricao: 'Duas linhas do tempo do mesmo cenário (piscar o LED enquanto espera o botão): com delay() o aperto rápido se perde; com millis() ele é atendido na hora.',
  css: `.emb-dm pre { font-size: .82em; margin: 0; }
.emb-dm .cols { gap: 12px; }`,
  slides: [
    { titulo: 'O cenário: piscar e esperar o botão',
      html: `<div class="emb-dm"><p>Passo da rotina do TAPI: a luz da peça <b>pisca</b> (500 ms acesa, 500 ms apagada) enquanto o módulo espera o <b>botão</b>.</p>
<div class="cols">
<div data-s-cls="1:destaque"><p><b>Versão com delay()</b></p><pre><code>void loop() {
  digitalWrite(LED, HIGH);
  delay(500);
  digitalWrite(LED, LOW);
  delay(500);
  if (digitalRead(BOTAO) == LOW)
    proximoPasso();
}</code></pre></div>
<div data-s="2"><p><b>Versão com millis()</b></p><pre><code>void loop() {
  if (millis() - ultima &gt;= 500) {
    ultima = millis();
    led = !led;
    digitalWrite(LED, led);
  }
  if (digitalRead(BOTAO) == LOW)
    proximoPasso();
}</code></pre></div>
</div>
<p data-s="3">Seu Antônio dá um toque rápido no botão: aperta em <b>t = 1200 ms</b> e solta em <b>t = 1350 ms</b>. O que cada versão vê?</p></div>`,
      notas: 'As duas versões fazem a mesma coisa quando ninguém aperta o botão: o LED pisca igual. A diferença aparece em quanto tempo o loop() passa sem olhar o botão. Vamos desenhar a linha do tempo dos primeiros 3 segundos.' },

    { titulo: 'Linha do tempo com delay()',
      html: `<svg viewBox="0 0 720 240" role="img" aria-label="Linha do tempo com delay">
  <text class="lbl peq" x="4" y="64">LED</text><text class="lbl peq" x="4" y="106">lê</text><text class="lbl peq" x="4" y="146">botão</text>
  <line class="edge" x1="60" y1="190" x2="662" y2="190"></line>
  <text class="lbl peq muted" x="54" y="210">0</text><text class="lbl peq muted" x="146" y="210">500</text><text class="lbl peq muted" x="244" y="210">1000</text><text class="lbl peq muted" x="344" y="210">1500</text><text class="lbl peq muted" x="444" y="210">2000</text><text class="lbl peq muted" x="544" y="210">2500</text><text class="lbl peq muted" x="644" y="210">3000</text><text class="lbl peq muted" x="300" y="232">tempo (ms)</text>
  <g data-s="1">
    <rect class="ok" x="60" y="50" width="100" height="20"></rect><rect class="ok" x="260" y="50" width="100" height="20"></rect><rect class="ok" x="460" y="50" width="100" height="20"></rect>
    <text class="lbl peq muted" x="70" y="44">delay(500)</text><text class="lbl peq muted" x="170" y="44">delay(500)</text><text class="lbl peq muted" x="270" y="44">delay(500)</text><text class="lbl peq muted" x="370" y="44">delay(500)</text>
  </g>
  <g data-s="2">
    <line class="edge hl" x1="260" y1="88" x2="260" y2="116"></line><line class="edge hl" x1="460" y1="88" x2="460" y2="116"></line><line class="edge hl" x1="660" y1="88" x2="660" y2="116"></line>
    <text class="lbl peq hl" x="266" y="108">1 leitura</text><text class="lbl peq hl" x="466" y="108">1 leitura</text>
  </g>
  <g data-s="3"><rect class="warn" x="300" y="132" width="30" height="22"></rect><text class="lbl peq" x="336" y="148">aperto: 1200 a 1350 ms</text></g>
  <g data-s="4"><rect class="err" x="262" y="160" width="196" height="24" rx="4"></rect><text class="lbl peq" x="270" y="177">ninguém olhou: aperto PERDIDO</text></g>
</svg>`,
      notas: 'Com delay(), o loop() leva 1000 ms por volta e o botão é lido só no fim de cada volta: em 1000, 2000 e 3000 ms, por alguns microssegundos. O aperto entre 1200 e 1350 ms cai inteiro dentro de um delay(500). Quando o código volta a ler, em 2000 ms, o botão já foi solto. Para o programa, o aperto nunca aconteceu, e a pessoa acha que errou.' },

    { titulo: 'Linha do tempo com millis()',
      html: `<svg viewBox="0 0 720 240" role="img" aria-label="Linha do tempo com millis">
  <text class="lbl peq" x="4" y="64">LED</text><text class="lbl peq" x="4" y="106">lê</text><text class="lbl peq" x="4" y="146">botão</text>
  <line class="edge" x1="60" y1="190" x2="662" y2="190"></line>
  <text class="lbl peq muted" x="54" y="210">0</text><text class="lbl peq muted" x="146" y="210">500</text><text class="lbl peq muted" x="244" y="210">1000</text><text class="lbl peq muted" x="344" y="210">1500</text><text class="lbl peq muted" x="444" y="210">2000</text><text class="lbl peq muted" x="544" y="210">2500</text><text class="lbl peq muted" x="644" y="210">3000</text><text class="lbl peq muted" x="300" y="232">tempo (ms)</text>
  <g data-s="1"><rect class="ok" x="60" y="50" width="100" height="20"></rect><rect class="ok" x="260" y="50" width="100" height="20"></rect><rect class="ok" x="460" y="50" width="100" height="20"></rect>
    <text class="lbl peq muted" x="70" y="44">mesmo pisca-pisca, sem parar o loop()</text></g>
  <g data-s="2"><path class="edge hl" d="M62 92 L62 112 M70 92 L70 112 M78 92 L78 112 M86 92 L86 112 M94 92 L94 112 M102 92 L102 112 M110 92 L110 112 M118 92 L118 112 M126 92 L126 112 M134 92 L134 112 M142 92 L142 112 M150 92 L150 112 M158 92 L158 112 M166 92 L166 112 M174 92 L174 112 M182 92 L182 112 M190 92 L190 112 M198 92 L198 112 M206 92 L206 112 M214 92 L214 112 M222 92 L222 112 M230 92 L230 112 M238 92 L238 112 M246 92 L246 112 M254 92 L254 112 M262 92 L262 112 M270 92 L270 112 M278 92 L278 112 M286 92 L286 112 M294 92 L294 112 M302 92 L302 112 M310 92 L310 112 M318 92 L318 112 M326 92 L326 112 M334 92 L334 112 M342 92 L342 112 M350 92 L350 112 M358 92 L358 112 M366 92 L366 112 M374 92 L374 112 M382 92 L382 112 M390 92 L390 112 M398 92 L398 112 M406 92 L406 112 M414 92 L414 112 M422 92 L422 112 M430 92 L430 112 M438 92 L438 112 M446 92 L446 112 M454 92 L454 112 M462 92 L462 112 M470 92 L470 112 M478 92 L478 112 M486 92 L486 112 M494 92 L494 112 M502 92 L502 112 M510 92 L510 112 M518 92 L518 112 M526 92 L526 112 M534 92 L534 112 M542 92 L542 112 M550 92 L550 112 M558 92 L558 112 M566 92 L566 112 M574 92 L574 112 M582 92 L582 112 M590 92 L590 112 M598 92 L598 112 M606 92 L606 112 M614 92 L614 112 M622 92 L622 112 M630 92 L630 112 M638 92 L638 112 M646 92 L646 112 M654 92 L654 112"></path></g>
  <g data-s="3"><rect class="warn" x="300" y="132" width="30" height="22"></rect><text class="lbl peq" x="336" y="148">aperto: 1200 a 1350 ms</text></g>
  <g data-s="4"><rect class="ok" x="262" y="160" width="250" height="24" rx="4"></rect><text class="lbl peq" x="270" y="177">lido em t ≈ 1200 ms → próximo passo</text>
    <line class="edge ok" x1="300" y1="116" x2="300" y2="158" marker-end="url(#seta-ok)"></line></g>
</svg>`,
      notas: 'Com millis(), cada volta do loop() só pergunta "já deu 500 ms?" e segue. Uma volta leva microssegundos, então o botão é lido milhares de vezes por segundo (o desenho mostra só algumas leituras). O aperto é visto praticamente no instante em que acontece, e o LED continua piscando no mesmo ritmo.' },

    { titulo: 'E se o aperto for longo?',
      html: `<svg viewBox="0 0 720 230" role="img" aria-label="Aperto longo comparado">
  <line class="edge" x1="60" y1="190" x2="662" y2="190"></line>
  <text class="lbl peq muted" x="244" y="210">1000</text><text class="lbl peq muted" x="444" y="210">2000</text><text class="lbl peq muted" x="644" y="210">3000</text>
  <text class="lbl peq" x="4" y="60">delay</text><text class="lbl peq" x="4" y="140">millis</text>
  <g data-s="1"><rect class="warn" x="270" y="44" width="180" height="22"></rect><rect class="warn" x="270" y="124" width="180" height="22"></rect>
    <text class="lbl peq" x="274" y="36">aperto de 1050 a 1950 ms</text></g>
  <g data-s="2"><line class="edge err" x1="270" y1="78" x2="448" y2="78" marker-end="url(#seta-err)"></line><text class="lbl peq err" x="280" y="98">não lido: solto às 1950, a leitura é só às 2000</text></g>
  <g data-s="3"><line class="edge ok" x1="270" y1="150" x2="270" y2="176" marker-end="url(#seta-ok)"></line><text class="lbl peq ok" x="280" y="172">lido em ≈ 1050 ms</text></g>
  <g data-s="4"><text class="lbl peq" x="470" y="60">Com delay, o atraso</text><text class="lbl peq" x="470" y="78">pode chegar a ~1 s,</text><text class="lbl peq" x="470" y="96">e apertos &lt; 1 s podem</text><text class="lbl peq" x="470" y="114">sumir de vez.</text></g>
</svg>`,
      notas: 'Mesmo um aperto de quase 1 segundo pode se perder com delay(): basta começar logo depois de uma leitura e terminar antes da próxima. Na melhor hipótese, o atraso de resposta é de até ~1 s (o período do loop). Com millis(), o atraso é o tempo de uma volta do loop(), na casa dos microssegundos.' },

    { titulo: 'A moral: ninguém espera parado',
      html: `<div class="emb-dm">
<p data-s="1">✔ Troque <b>esperar</b> por <b>verificar</b>: <code>if (millis() - inicio &gt;= intervalo)</code>. Sempre com subtração e <code>unsigned long</code> (funciona mesmo quando o contador dá a volta, aos ~49,7 dias).</p>
<p data-s="2">✔ Comportamento que muda com o tempo vira <b>máquina de estados</b>: AGUARDANDO → (60 s) ALERTA_FORTE → (120 s) AVISA_CUIDADOR; o botão leva a CONCLUÍDO de qualquer estado.</p>
<p data-s="3">✔ Vale para tudo no loop(): ler a serial sem <code>readStringUntil</code> bloqueante, enviar o aviso sem "tentar até a rede voltar".</p>
<p data-s="4" class="destaque">É o Caso 1 do piloto (aula de Processos e Threads): "um laço só, e o aviso tenta enviar até a rede voltar; enquanto isso, ninguém lê o botão". A luz da camisa demorou 30 s.</p>
</div>`,
      notas: 'No microcontrolador sem sistema operacional, o loop() é a única thread. Qualquer espera ali dentro (delay, while esperando rede, leitura bloqueante) cega o programa para todo o resto. A solução sem RTOS é millis() + máquina de estados; com RTOS ou Linux, dá para colocar o aviso em outra tarefa, thread ou processo.' }
  ]
});

window.DATA.embarcados.decks.push({
  id: 'emb-d-i2c', titulo: 'Uma transação I2C, bit a bit', semana: 7, topico: 'I2C',
  descricao: 'O mestre escreve o byte 0x2A no display de endereço 0x3C: START, endereço + R/W, ACK, dado, ACK e STOP, e o que muda numa leitura.',
  css: `.emb-i2c .cel small { color: var(--muted); }
.emb-i2c .rot { font-size: .8em; color: var(--muted); text-align: center; }
.emb-i2c .fita .cel { min-width: 38px; }
.emb-i2c .cel.roxo { border-color: var(--roxo); background: var(--roxo-bg); }`,
  slides: [
    { titulo: 'O barramento: dois fios para todos',
      html: `<svg viewBox="0 0 740 260" role="img" aria-label="Barramento I2C">
  <rect class="node" x="10" y="80" width="120" height="90" rx="10"></rect><text class="lbl" x="28" y="110">Mestre</text><text class="lbl peq muted" x="28" y="130">(Arduino)</text>
  <g data-s="1"><line class="edge hl" x1="130" y1="110" x2="720" y2="110"></line><text class="lbl peq hl" x="690" y="102">SDA</text>
    <line class="edge ok" x1="130" y1="150" x2="720" y2="150"></line><text class="lbl peq ok" x="690" y="142">SCL</text></g>
  <g data-s="2"><line class="edge" x1="160" y1="20" x2="300" y2="20"></line><text class="lbl peq" x="160" y="14">VCC</text>
    <rect class="warn" x="175" y="32" width="18" height="50"></rect><rect class="warn" x="245" y="32" width="18" height="50"></rect>
    <line class="edge" x1="184" y1="20" x2="184" y2="32"></line><line class="edge" x1="254" y1="20" x2="254" y2="32"></line>
    <line class="edge" x1="184" y1="82" x2="184" y2="110"></line><line class="edge" x1="254" y1="82" x2="254" y2="150"></line>
    <text class="lbl peq" x="310" y="50">pull-ups (ex.: 4,7 kΩ): levam as linhas a 1</text>
    <text class="lbl peq" x="310" y="70">os dispositivos só puxam para 0 (open-drain)</text></g>
  <g data-s="3">
    <rect class="node" x="320" y="190" width="120" height="56" rx="8"></rect><text class="lbl peq" x="332" y="212">Display OLED</text><text class="lbl mono" x="332" y="234">0x3C</text>
    <rect class="node" x="460" y="190" width="120" height="56" rx="8"></rect><text class="lbl peq" x="472" y="212">Sensor</text><text class="lbl mono" x="472" y="234">0x68</text>
    <rect class="node" x="600" y="190" width="120" height="56" rx="8"></rect><text class="lbl peq" x="612" y="212">EEPROM</text><text class="lbl mono" x="612" y="234">0x50</text>
    <line class="edge" x1="350" y1="110" x2="350" y2="190"></line><line class="edge" x1="400" y1="150" x2="400" y2="190"></line>
    <line class="edge" x1="490" y1="110" x2="490" y2="190"></line><line class="edge" x1="540" y1="150" x2="540" y2="190"></line>
    <line class="edge" x1="630" y1="110" x2="630" y2="190"></line><line class="edge" x1="680" y1="150" x2="680" y2="190"></line></g>
</svg>`,
      notas: 'SDA leva os dados, SCL leva o clock, que sempre é gerado pelo mestre. Os resistores de pull-up mantêm as linhas em 1; cada dispositivo só consegue puxar a linha para 0 ou soltá-la (open-drain). Por isso vários dispositivos dividem os mesmos dois fios sem curto-circuito, e cada escravo é identificado por um endereço de 7 bits.' },

    { titulo: 'START: SDA desce com SCL em alto',
      html: `<svg viewBox="0 0 720 230" role="img" aria-label="Condição de START">
  <text class="lbl peq hl" x="6" y="64">SDA</text><text class="lbl peq ok" x="6" y="154">SCL</text>
  <path class="edge hl" d="M50 60 L180 60"></path><path class="edge ok" d="M50 150 L240 150"></path>
  <text class="lbl peq muted" x="60" y="40" data-s-out="2">repouso: as duas linhas em 1</text>
  <g data-s="2"><path class="edge hl" d="M180 60 L195 100 L300 100"></path><rect class="warn" x="160" y="30" width="60" height="150" rx="6" opacity=".35"></rect>
    <text class="lbl peq" x="150" y="24">START: SDA 1→0 com SCL = 1</text></g>
  <g data-s="3"><path class="edge ok" d="M240 150 L240 190 L280 190 L280 150 L320 150 L320 190 L360 190 L360 150 L400 150 L400 190 L440 190 L440 150 L480 150 L480 190 L520 190 L520 150 L560 150 L560 190"></path>
    <path class="edge hl" d="M300 100 L380 100 L380 60 L460 60 L460 60 L540 60"></path>
    <text class="lbl peq" x="300" y="216">SDA só muda com SCL em 0; o bit é lido com SCL em 1</text>
    <text class="lbl peq muted" x="290" y="92">bit 0</text><text class="lbl peq muted" x="370" y="52">bit 1</text><text class="lbl peq muted" x="450" y="52">bit 1</text></g>
</svg>`,
      notas: 'Em repouso, SDA e SCL estão em 1 graças aos pull-ups. O START é a única situação (junto com o STOP) em que SDA muda enquanto SCL está em 1: SDA desce. Todos os escravos entendem "vai começar uma transação". Depois, o mestre passa a pulsar SCL, e SDA só troca de valor enquanto SCL está em 0; o receptor lê o bit enquanto SCL está em 1.' },

    { titulo: 'Endereço + R/W: quem e o quê',
      html: `<div class="emb-i2c">
<div class="fita">
  <span class="cel" data-s-cls="1:hl">0</span><span class="cel" data-s-cls="1:hl">1</span><span class="cel" data-s-cls="1:hl">1</span><span class="cel" data-s-cls="1:hl">1</span><span class="cel" data-s-cls="1:hl">1</span><span class="cel" data-s-cls="1:hl">0</span><span class="cel" data-s-cls="1:hl">0</span>
  <span class="cel" data-s-cls="2:warn">0</span><span class="cel" data-s-cls="4:ok">ACK</span>
</div>
<p class="rot">7 bits de endereço (MSB primeiro) · R/W · 9º pulso</p>
<p data-s="1">Endereço do display: <b>0x3C</b> = 011 1100, enviado do bit <b>mais</b> significativo para o menos (ao contrário da UART).</p>
<p data-s="2">8º bit = <b>R/W = 0</b>: escrita (mestre → escravo). Byte inteiro no fio: 0111 1000 = <b>0x78</b> = (0x3C &lt;&lt; 1) | 0.</p>
<p data-s="3">Todos os escravos comparam com o próprio endereço: <span class="pill ok">0x3C: sou eu!</span> <span class="pill">0x68: não</span> <span class="pill">0x50: não</span></p>
<p data-s="4">No 9º pulso, o mestre solta SDA e o <b>escravo 0x3C puxa SDA para 0</b>: <span class="pill ok">ACK</span> "estou aqui, pode mandar".</p>
</div>`,
      notas: 'O primeiro byte de toda transação é o endereço de 7 bits seguido do bit R/W (0 = escrever, 1 = ler). Na biblioteca Wire você passa só o endereço de 7 bits (0x3C) e ela monta o byte 0x78. O ACK é dado por quem recebe o byte; aqui, o escravo.' },

    { titulo: 'E se ninguém responder? NACK',
      html: `<div class="emb-i2c">
<div class="fita">
  <span class="cel hl">0</span><span class="cel hl">1</span><span class="cel hl">1</span><span class="cel hl">1</span><span class="cel hl">1</span><span class="cel hl">0</span><span class="cel hl">1</span><span class="cel warn">0</span><span class="cel" data-s-cls="2:err">NACK</span>
</div>
<p class="rot">endereço 0x3D (digitado errado) + W</p>
<p data-s="1">Nenhum escravo tem o endereço <b>0x3D</b>. No 9º pulso, ninguém puxa SDA…</p>
<p data-s="2">…e o pull-up mantém SDA em <b>1</b>: <span class="pill err">NACK</span>. O mestre encerra com STOP.</p>
<p data-s="3">No Arduino: <code>Wire.endTransmission()</code> devolve <b>2</b> (NACK no endereço). É assim que o "scanner I2C" descobre quais endereços existem: tenta todos e anota os que dão ACK.</p>
<p data-s="4" class="destaque">O NACK só existe porque o "1" é o estado natural da linha: quem não faz nada, responde NACK.</p>
</div>`,
      notas: 'NACK é a ausência de ACK: SDA fica em 1 no 9º pulso. Acontece quando o endereço não existe (fio solto, endereço errado, falta de pull-up, sensor sem alimentação) ou quando o receptor não aceita mais dados. Na leitura, o próprio mestre dá NACK no último byte para avisar que terminou.' },

    { titulo: 'O dado, o ACK e o STOP',
      html: `<div class="emb-i2c">
<div class="fita">
  <span class="cel" data-s-cls="1:hl">0</span><span class="cel" data-s-cls="1:hl">0</span><span class="cel" data-s-cls="1:hl">1</span><span class="cel" data-s-cls="1:hl">0</span><span class="cel" data-s-cls="1:hl">1</span><span class="cel" data-s-cls="1:hl">0</span><span class="cel" data-s-cls="1:hl">1</span><span class="cel" data-s-cls="1:hl">0</span><span class="cel" data-s-cls="2:ok">ACK</span>
</div>
<p class="rot">dado 0x2A = 0010 1010 · ACK do escravo</p>
<p data-s="1">O mestre envia o byte de dado <b>0x2A</b>, MSB primeiro.</p>
<p data-s="2">O escravo recebeu: puxa SDA para 0 no 9º pulso (<b>ACK</b>). Se houvesse mais bytes, eles viriam agora, cada um com seu ACK.</p>
</div>
<svg viewBox="0 0 720 150" data-s="3" role="img" aria-label="Condição de STOP">
  <text class="lbl peq hl" x="6" y="44">SDA</text><text class="lbl peq ok" x="6" y="114">SCL</text>
  <path class="edge ok" d="M50 130 L200 130 L200 110 L600 110"></path>
  <path class="edge hl" d="M50 80 L300 80 L315 40 L600 40"></path>
  <rect class="warn" x="270" y="20" width="70" height="120" rx="6" opacity=".35"></rect>
  <text class="lbl peq" x="350" y="80">STOP: SCL sobe e fica em 1; depois SDA 0→1</text>
</svg>`,
      notas: 'Os bytes de dados seguem o mesmo esquema: 8 bits, MSB primeiro, e o 9º pulso para o ACK de quem recebe. Para encerrar, o mestre deixa SCL em 1 e faz SDA subir: é o STOP, o espelho do START. O barramento volta ao repouso e fica livre.' },

    { titulo: 'A transação inteira (e a leitura)',
      html: `<div class="emb-i2c">
<p><b>Escrita</b> de 1 byte no display 0x3C:</p>
<div class="fita">
  <span class="cel warn">S</span><span class="cel hl">0x78<br><small>0x3C+W</small></span><span class="cel ok">A</span><span class="cel hl">0x2A<br><small>dado</small></span><span class="cel ok">A</span><span class="cel warn">P</span>
</div>
<p data-s="1">2 bytes × 9 pulsos = <b>18 pulsos</b>. A 100 kHz (10 µs por pulso): ≈ <b>180 µs</b>, mais o START e o STOP.</p>
<div data-s="2"><p><b>Leitura</b> de 2 bytes do sensor 0x68:</p>
<div class="fita">
  <span class="cel warn">S</span><span class="cel hl">0xD1<br><small>0x68+R</small></span><span class="cel ok">A<br><small>escravo</small></span><span class="cel roxo">dado 1<br><small>escravo</small></span><span class="cel ok">A<br><small>mestre</small></span><span class="cel roxo">dado 2<br><small>escravo</small></span><span class="cel err">N<br><small>mestre</small></span><span class="cel warn">P</span>
</div></div>
<p data-s="3">Na leitura, R/W = 1 (0x68 → 0xD1) e os papéis se invertem nos dados: o escravo transmite e o <b>mestre</b> dá ACK; no último byte, o mestre dá <b>NACK</b> para dizer "chega" e depois o STOP.</p>
</div>`,
      notas: 'Resumo da transação: S, endereço + R/W, ACK, dados com ACK, P. Cada byte custa 9 pulsos de clock, o que permite estimar o tempo: a 100 kHz, cada byte leva 90 µs. Na leitura, quem recebe os dados é o mestre, então é ele quem dá ACK, e o NACK no último byte encerra a leitura.' }
  ]
});

window.DATA.embarcados.decks.push({
  id: 'emb-d-mqtt', titulo: 'MQTT: o alerta do TAPI passando pelo broker', semana: 8, topico: 'MQTT e WebSockets',
  descricao: 'Publish/subscribe com curingas, QoS 1 com PUBACK, mensagem retida e Last Will quando o módulo cai.',
  slides: [
    { titulo: 'Publicar e assinar',
      html: `<svg viewBox="0 0 740 300" role="img" aria-label="Broker MQTT com publicador e assinantes">
  <rect class="node" x="10" y="120" width="150" height="70" rx="10"></rect><text class="lbl" x="24" y="148">Módulo TAPI</text><text class="lbl peq muted" x="24" y="168">casa42/modulo1</text>
  <rect class="roxo" x="280" y="110" width="140" height="90" rx="12"></rect><text class="lbl" x="318" y="150">Broker</text><text class="lbl peq muted" x="300" y="172">(ex.: Mosquitto)</text>
  <rect class="node" x="540" y="20" width="190" height="62" rx="10" data-s-cls="5:ok"></rect><text class="lbl peq" x="552" y="44">Celular do cuidador</text><text class="lbl peq mono" x="552" y="66">tapi/casa42/#</text>
  <rect class="node" x="540" y="124" width="190" height="62" rx="10" data-s-cls="5:ok"></rect><text class="lbl peq" x="552" y="148">Painel da terapeuta</text><text class="lbl peq mono" x="552" y="170">tapi/+/modulo1/alerta</text>
  <rect class="node" x="540" y="228" width="190" height="62" rx="10" data-s-cls="5:dim"></rect><text class="lbl peq" x="552" y="252">Outra casa</text><text class="lbl peq mono" x="552" y="274">tapi/casa43/#</text>
  <g data-s="1"><line class="edge" x1="538" y1="50" x2="422" y2="125" marker-end="url(#seta)"></line><line class="edge" x1="538" y1="155" x2="422" y2="155" marker-end="url(#seta)"></line><line class="edge" x1="538" y1="258" x2="422" y2="185" marker-end="url(#seta)"></line>
    <text class="lbl peq muted" x="436" y="110">SUBSCRIBE</text></g>
  <g data-s="2"><line class="edge hl" x1="160" y1="140" x2="278" y2="140" marker-end="url(#seta-hl)"></line>
    <text class="lbl peq hl" x="20" y="40">PUBLISH tapi/casa42/modulo1/alerta</text><text class="lbl peq hl" x="20" y="60">"passo 2 sem resposta · 120 s · 08:04" · QoS 1</text></g>
  <g data-s="3"><line class="edge ok" x1="278" y1="172" x2="160" y2="172" marker-end="url(#seta-ok)"></line><text class="lbl peq ok" x="178" y="192">PUBACK</text></g>
  <g data-s="4"><line class="edge ok" x1="422" y1="130" x2="538" y2="60" marker-end="url(#seta-ok)"></line><line class="edge ok" x1="422" y1="160" x2="538" y2="160" marker-end="url(#seta-ok)"></line></g>
  <g data-s="5"><text class="lbl peq err" x="440" y="222">não casa: casa43 ≠ casa42</text></g>
</svg>`,
      notas: '(1) Os clientes assinam tópicos, podendo usar curingas: + vale um nível, # vale todos os níveis abaixo. (2) O módulo publica o alerta com QoS 1; ele não sabe quem vai ler. (3) O broker confirma com PUBACK; sem o PUBACK, o módulo reenviaria (por isso QoS 1 pode duplicar). (4) O broker entrega a cada assinatura que casa com o tópico. (5) tapi/casa43/# não casa com tapi/casa42/modulo1/alerta, então a outra casa não recebe nada.' },

    { titulo: 'QoS 0, 1 e 2',
      html: `<svg viewBox="0 0 740 260" role="img" aria-label="Trocas de mensagens por QoS">
  <text class="lbl" x="40" y="24">cliente</text><text class="lbl" x="250" y="24">broker</text>
  <line class="edge" x1="70" y1="34" x2="70" y2="250"></line><line class="edge" x1="275" y1="34" x2="275" y2="250"></line>
  <g data-s="1"><line class="edge" x1="70" y1="50" x2="273" y2="50" marker-end="url(#seta)"></line><text class="lbl peq" x="110" y="44">PUBLISH (QoS 0)</text><text class="lbl peq" x="300" y="54">QoS 0: no máximo uma vez. Pode perder.</text></g>
  <g data-s="2"><line class="edge hl" x1="70" y1="90" x2="273" y2="90" marker-end="url(#seta-hl)"></line><text class="lbl peq" x="110" y="84">PUBLISH (QoS 1)</text>
    <line class="edge hl" x1="275" y1="110" x2="72" y2="110" marker-end="url(#seta-hl)"></line><text class="lbl peq" x="140" y="124">PUBACK</text>
    <text class="lbl peq" x="300" y="100">QoS 1: pelo menos uma vez. Sem PUBACK, reenvia;</text><text class="lbl peq" x="300" y="118">se o PUBACK se perdeu, o broker recebe duplicado.</text></g>
  <g data-s="3"><line class="edge ok" x1="70" y1="150" x2="273" y2="150" marker-end="url(#seta-ok)"></line><text class="lbl peq" x="110" y="144">PUBLISH (QoS 2)</text>
    <line class="edge ok" x1="275" y1="172" x2="72" y2="172" marker-end="url(#seta-ok)"></line><text class="lbl peq" x="140" y="168">PUBREC</text>
    <line class="edge ok" x1="70" y1="196" x2="273" y2="196" marker-end="url(#seta-ok)"></line><text class="lbl peq" x="140" y="192">PUBREL</text>
    <line class="edge ok" x1="275" y1="220" x2="72" y2="220" marker-end="url(#seta-ok)"></line><text class="lbl peq" x="140" y="216">PUBCOMP</text>
    <text class="lbl peq" x="300" y="180">QoS 2: exatamente uma vez, com 4 mensagens.</text><text class="lbl peq" x="300" y="198">Mais lento e mais caro para o dispositivo.</text></g>
  <g data-s="4"><text class="lbl peq warn" x="300" y="244">O QoS vale por trecho: o assinante recebe no menor entre o da publicação e o da assinatura.</text></g>
</svg>`,
      notas: 'QoS 0 é "dispara e esquece". QoS 1 garante a entrega reenviando até receber PUBACK, mas pode entregar duas vezes. QoS 2 elimina a duplicata com um aperto de mão em quatro etapas. Para o alerta do cuidador, QoS 1 com o horário dentro da mensagem costuma ser o equilíbrio: chega mesmo com a rede instável, e uma duplicata é inofensiva.' },

    { titulo: 'Retain e Last Will: o broker lembra e avisa',
      html: `<div>
<p data-s="1"><b>1.</b> Ao conectar, o módulo deixa um <b>testamento</b> (LWT) com o broker: tópico <code>tapi/casa42/modulo1/status</code>, mensagem <code>offline</code>, retida.</p>
<p data-s="2"><b>2.</b> Logo depois, publica <code>online</code> nesse mesmo tópico com <b>retain</b>. O broker guarda essa última mensagem.</p>
<p data-s="3"><b>3.</b> O cuidador abre o app uma hora depois e assina <code>tapi/casa42/#</code>: recebe <b>na hora</b> o <span class="pill ok">online</span> retido, sem esperar nova publicação.</p>
<p data-s="4"><b>4.</b> A tomada é desligada. O módulo some sem enviar DISCONNECT; o broker percebe pelo <b>keep-alive</b> que estourou…</p>
<p data-s="5"><b>5.</b> …e publica o testamento: <span class="pill err">offline</span>. O app do cuidador mostra "módulo fora do ar".</p>
<p data-s="6" class="destaque">Se o módulo tivesse se desconectado normalmente (DISCONNECT), o testamento seria descartado e não seria publicado.</p>
</div>`,
      notas: 'Retain resolve "qual é o estado atual?" para quem chega depois. O Last Will resolve "e se o dispositivo morrer sem avisar?". Juntos, dão ao cuidador um indicador confiável de que o módulo está no ar, algo que faltou no piloto do TAPI, em que a mensagem só chegou quando a internet voltou.' },

    { titulo: 'E o navegador? MQTT sobre WebSocket',
      html: `<svg viewBox="0 0 740 200" role="img" aria-label="Navegador via WebSocket">
  <rect class="node" x="10" y="60" width="160" height="70" rx="10"></rect><text class="lbl" x="24" y="90">Painel web</text><text class="lbl peq muted" x="24" y="112">(navegador)</text>
  <rect class="roxo" x="300" y="60" width="140" height="70" rx="12"></rect><text class="lbl" x="338" y="100">Broker</text>
  <rect class="node" x="570" y="60" width="160" height="70" rx="10"></rect><text class="lbl" x="584" y="90">Módulo</text><text class="lbl peq muted" x="584" y="112">MQTT sobre TCP</text>
  <g data-s="1"><line class="edge hl" x1="170" y1="80" x2="298" y2="80" marker-end="url(#seta-hl)"></line><text class="lbl peq" x="176" y="72">HTTP Upgrade</text></g>
  <g data-s="2"><line class="edge hl" x1="298" y1="100" x2="172" y2="100" marker-end="url(#seta-hl)"></line><text class="lbl peq" x="176" y="122">101 Switching</text></g>
  <g data-s="3"><rect class="ok" x="168" y="140" width="134" height="26" rx="6"></rect><text class="lbl peq" x="174" y="158">canal full-duplex</text></g>
  <g data-s="4"><line class="edge" x1="440" y1="95" x2="568" y2="95"></line><text class="lbl peq" x="20" y="190">Dentro do WebSocket viajam pacotes MQTT normais: o painel assina e recebe como qualquer cliente.</text></g>
</svg>`,
      notas: 'O navegador não abre conexão TCP crua, então não fala MQTT diretamente. O WebSocket começa como uma requisição HTTP com Upgrade; o servidor responde 101 e a conexão vira um canal bidirecional persistente. O broker aceita MQTT dentro desse canal. WebSocket é o transporte; MQTT é o protocolo de mensagens que viaja nele.' }
  ]
});

// ===================== QUESTÕES · SEMANA 1 =====================

// ===================== QUESTÕES · SEMANA 4 =====================

// ===================== QUESTÕES · SEMANA 6 =====================

// ===================== QUESTÕES · SEMANA 7 =====================

// ===================== QUESTÕES · SEMANA 8 (opcional) =====================
