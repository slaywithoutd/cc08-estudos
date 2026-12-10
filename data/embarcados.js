// Sistemas Embarcados e Comunicação (Prof. Tomaz Sasaki)
// Conteúdo dos slides que o professor usou no Miro (aulas das semanas 4, 6 e 7).
window.DATA = window.DATA || {};
window.DATA.embarcados = {
  id: 'embarcados',
  nome: 'Sistemas Embarcados e Comunicação',
  curto: 'Embarcados',
  professor: 'Prof. Tomaz Sasaki',
  peso: 2,
  cor: '#1F9E8C',
  semanas: [
    { n: 4, titulo: 'Interface com um sistema embarcado: serial, Web Serial e código não bloqueante' },
    { n: 6, titulo: 'Sistemas ciberfísicos' },
    { n: 7, titulo: 'Interfaces de comunicação e aplicação de controle' }
  ],
  resumos: [],
  decks: [],
  questoes: []
};

// ===================== DECKS =====================
window.DATA.embarcados.decks.push({
  id: 'emb-d-arduino-web', titulo: 'Do Arduino à página web', semana: 4, topico: 'Web Serial API',
  descricao: 'Uma mensagem sai do Arduino bit a bit pela serial, chega à página pela Web Serial em pedaços e é montada até o \\n.',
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
      notas: 'A página acumula os pedaços num buffer, procura \\n, entrega cada linha completa (já sem o \\r) e guarda o que sobrou. Um pedaço pode trazer meia linha, uma linha e meia ou várias linhas. Comparar o pedaço diretamente com "BOTAO 2\\n" funciona às vezes no teste e falha no uso real.' }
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

