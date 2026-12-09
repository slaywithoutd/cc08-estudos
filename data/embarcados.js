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
window.DATA.embarcados.resumos.push({
  id: 'emb-r-s01-repositorio', semana: 1, topico: 'Qualidade do repositório', titulo: 'Um repositório de firmware que outra pessoa consegue usar',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Esta matéria não tem slides. O conteúdo abaixo cobre o autoestudo da semana 1 (qualidade do repositório) com práticas consolidadas de projetos embarcados abertos.</div>

<p><b>A intuição.</b> Um projeto embarcado tem três partes que precisam andar juntas: o <b>firmware</b> (o código que roda na placa), o <b>hardware</b> (o que está ligado em qual pino) e, muitas vezes, um <b>software do lado do computador</b> (a página web que conversa pela serial, o app que recebe por BLE). Um repositório de qualidade é aquele em que uma pessoa que nunca viu o projeto clona, lê o README, monta o circuito, grava a placa e vê funcionar, <b>sem perguntar nada a ninguém</b>. Esse é o teste que o professor (e o cliente) vai aplicar.</p>

<h3>1. Estrutura de pastas</h3>
<p>Não existe um padrão único, mas a ideia é separar o que é de natureza diferente. Um exemplo para o módulo do TAPI:</p>
<pre><code>tapi-modulo/
├── README.md            ← porta de entrada
├── LICENSE              ← termos de uso
├── CHANGELOG.md         ← o que mudou em cada versão
├── .gitignore
├── firmware/
│   ├── platformio.ini   ← (se usar PlatformIO) placa, framework, bibliotecas
│   ├── src/main.cpp     ← ou modulo/modulo.ino na Arduino IDE
│   ├── include/         ← cabeçalhos (.h), ex.: config.h, pinos.h
│   ├── lib/             ← bibliotecas próprias
│   └── test/            ← testes unitários do que não depende do hardware
├── hardware/
│   ├── esquematico.pdf  ← esquema elétrico (KiCad, Fritzing…)
│   ├── pinagem.md       ← tabela pino → componente
│   └── bom.csv          ← lista de materiais (Bill of Materials)
├── web/                 ← página que fala com a placa (Web Serial / Web Bluetooth)
└── docs/                ← fotos, diagramas, protocolo serial</code></pre>

<div class="box-pegadinha">Na <b>Arduino IDE</b>, o arquivo principal <code>.ino</code> precisa ficar numa pasta <b>com o mesmo nome</b> (ex.: <code>modulo/modulo.ino</code>). Se a pasta tiver outro nome, a IDE oferece criar uma pasta nova e mover o arquivo. No PlatformIO, o código vai em <code>src/</code> e a configuração da placa e das bibliotecas fica em <code>platformio.ini</code>, o que torna o build reproduzível.</div>

<h3>2. O README completo</h3>
<p>O README responde, nesta ordem, às perguntas de quem chega:</p>
<ol class="passos">
  <li><b>O que é</b>: uma frase sobre o problema e uma foto ou GIF do protótipo funcionando.</li>
  <li><b>Hardware</b>: lista de materiais (placa, sensores, resistores, módulos) e o esquema de ligação (tabela de pinos ou figura). Sem isso ninguém reproduz.</li>
  <li><b>Dependências</b>: placa e núcleo (ex.: "Arduino AVR Boards"), bibliotecas <b>com versão</b>, versão da IDE ou do PlatformIO, Node se houver parte web.</li>
  <li><b>Como rodar</b>: passos numerados, do clone até a placa gravada (abrir, selecionar placa e porta, compilar, gravar) e como abrir a página web. Lembre que a Web Serial só funciona em <b>contexto seguro</b> (HTTPS ou <code>localhost</code>), então "abrir o HTML com duplo clique" pode não bastar: diga como servir a página.</li>
  <li><b>Como usar e testar</b>: o que se espera ver (LED pisca, mensagem na serial) e o <b>protocolo</b> documentado: baud rate, formato das linhas, lista de comandos e respostas.</li>
  <li><b>Estrutura do repositório</b>, <b>licença</b>, <b>autores</b> e como contribuir.</li>
</ol>

<div class="box-exemplo" data-titulo="Exemplo: a seção de protocolo">
<p>"A placa fala a 115200 bps, 8N1. Cada mensagem é uma linha de texto ASCII terminada em <code>\\n</code>.<br>
Do computador para a placa: <code>PASSO 2</code> (acende o passo 2), <code>VERSAO?</code>.<br>
Da placa para o computador: <code>BOTAO 2</code> (botão do passo 2 apertado), <code>FW 1.3.0</code>."</p>
<p>Com isso, qualquer pessoa escreve outra interface (um app, um script em Python) sem ler o firmware.</p>
</div>

<h3>3. Licença</h3>
<ul>
  <li><b>Sem arquivo LICENSE, o código não é "livre"</b>: por padrão, o direito autoral fica todo com o autor e ninguém pode legalmente reutilizar, mesmo que o repositório seja público.</li>
  <li><b>Permissivas</b> (MIT, Apache 2.0, BSD): permitem reuso, inclusive comercial e fechado, pedindo que se mantenha o aviso de autoria. A Apache 2.0 trata também de patentes.</li>
  <li><b>Copyleft</b> (GPL): quem distribui uma obra derivada precisa distribuí-la com o código-fonte e sob a mesma licença.</li>
  <li>Hardware e documentação costumam usar licenças próprias (por exemplo, CERN-OHL para hardware e Creative Commons para textos e imagens). Os próprios slides de Arquitetura do módulo citam figuras CC BY-SA 4.0 e Apache 2.0.</li>
</ul>

<h3>4. .gitignore e segredos</h3>
<p>Vai para o git o que é <b>fonte</b>; fica fora o que é <b>gerado</b> ou <b>secreto</b>:</p>
<div class="tabela-rolavel"><table>
<tr><th>Fora do git (.gitignore)</th><th>Por quê</th></tr>
<tr><td><code>.pio/</code>, <code>build/</code>, <code>*.hex</code>, <code>*.bin</code>, <code>*.elf</code></td><td>São gerados pelo compilador; qualquer um gera de novo. Binários de <i>release</i> vão como anexo da versão, não no histórico.</td></tr>
<tr><td><code>node_modules/</code></td><td>Reinstalável a partir do <code>package.json</code>.</td></tr>
<tr><td><code>arduino_secrets.h</code>, <code>.env</code></td><td>Senha do Wi-Fi, usuário do broker MQTT, chaves. Versione um <code>arduino_secrets.example.h</code> com valores falsos e explique no README.</td></tr>
<tr><td><code>.vscode/</code>, <code>.DS_Store</code></td><td>Preferência pessoal de editor e lixo do sistema operacional.</td></tr>
</table></div>

<div class="box-pegadinha">Apagar a senha num commit novo <b>não</b> a remove do histórico: ela continua acessível nos commits antigos. Se um segredo foi versionado, a correção certa é <b>trocar o segredo</b> (e, se quiser, reescrever o histórico).</div>

<h3>5. Versionamento do firmware</h3>
<ul>
  <li><b>Versionamento semântico</b> (SemVer) <code>MAIOR.MENOR.CORREÇÃO</code>: muda a MAIOR quando quebra compatibilidade (ex.: o protocolo serial mudou e a página antiga não funciona mais), a MENOR quando acrescenta algo compatível (um comando novo), a CORREÇÃO quando só conserta um bug.</li>
  <li>Marque cada versão gravada em placa com uma <b>tag</b> no git (<code>v1.3.0</code>) e registre no <code>CHANGELOG.md</code>.</li>
  <li>O firmware deve <b>saber a própria versão</b> e responder por ela (<code>VERSAO?</code> → <code>FW 1.3.0</code>). Quando um módulo volta do piloto com defeito, a primeira pergunta é "qual versão estava gravada?".</li>
  <li>Commits pequenos e com mensagem que diz o porquê; branches para cada funcionalidade.</li>
</ul>

<div class="box-projeto">No piloto do TAPI que deu errado (aula de Processos e Threads), a equipe "mudou o módulo toda semana" e cada versão consertou um problema e abriu outro. Com tags por semana e um CHANGELOG, dá para comparar exatamente o que mudou entre a versão da semana 1 e a da semana 2, e voltar para uma versão boa se preciso.</div>

<div class="box-dica">Na prova, quando perguntarem "o que falta neste repositório", procure: instruções de como rodar, pinagem/esquema, versões de dependências, licença, segredo versionado e binário gerado no git.</div>
`
});

// ===================== RESUMOS · SEMANA 4 =====================
window.DATA.embarcados.resumos.push({
  id: 'emb-r-s04-uart', semana: 4, topico: 'UART', titulo: 'UART: como um byte atravessa um fio sem relógio',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo (não há slides desta matéria). A aula de Arquitetura (S02) cita UART, I2C e SPI como os periféricos de E/S do chip OpenTitan; aqui está o funcionamento.</div>

<p><b>A intuição.</b> Duas placas querem trocar bytes usando um fio só em cada sentido. Não há um fio de relógio dizendo "agora é um bit novo". A solução da UART (<i>Universal Asynchronous Receiver/Transmitter</i>) é um <b>combinado prévio</b>: os dois lados sabem quanto tempo dura cada bit (o <b>baud rate</b>) e o formato do quadro. Quando a linha sai do repouso, o receptor dispara o próprio cronômetro e amostra cada bit no meio do intervalo.</p>

<div class="box-def"><b>UART</b> é uma interface serial <b>assíncrona</b> (sem linha de clock compartilhada), <b>ponto a ponto</b> (dois dispositivos), que pode ser <b>full-duplex</b>: o fio TX de um lado leva ao RX do outro, e vice-versa. Cada byte viaja dentro de um <b>quadro</b> (<i>frame</i>) com bits de controle.</div>

<h3>1. O quadro 8N1</h3>
<p>A configuração mais comum é <b>8N1</b>: 8 bits de dados, <b>N</b>enhuma paridade, <b>1</b> bit de parada.</p>
<ul>
  <li><b>Repouso</b> (<i>idle</i>): a linha fica em nível <b>alto</b> (1).</li>
  <li><b>Start bit</b>: um bit <b>0</b>. A descida 1→0 avisa o receptor: "começou um byte".</li>
  <li><b>Dados</b>: 8 bits, do <b>menos significativo (LSB) para o mais significativo</b>.</li>
  <li><b>Paridade</b> (opcional): par (E) ou ímpar (O); em 8N1 não existe.</li>
  <li><b>Stop bit</b>: um bit <b>1</b>, que devolve a linha ao repouso e garante que o próximo start bit seja uma descida visível.</li>
</ul>

<figure class="diagrama"><svg viewBox="0 0 720 200" role="img" aria-label="Forma de onda do caractere A em 8N1">
  <line class="edge" x1="20" y1="150" x2="700" y2="150" stroke-dasharray="4 4"></line>
  <path class="edge hl" d="M20 60 L76 60 L76 120 L132 120 L132 60 L188 60 L188 120 L244 120 L300 120 L356 120 L412 120 L468 120 L468 60 L524 60 L524 120 L580 120 L580 60 L636 60 L692 60"></path>
  <text class="lbl peq muted" x="6" y="64">1</text><text class="lbl peq muted" x="6" y="124">0</text>
  <text class="lbl peq" x="30" y="40">repouso</text>
  <text class="lbl peq warn" x="84" y="40">start</text>
  <text class="lbl peq" x="148" y="40">b0</text><text class="lbl peq" x="204" y="40">b1</text><text class="lbl peq" x="260" y="40">b2</text><text class="lbl peq" x="316" y="40">b3</text>
  <text class="lbl peq" x="372" y="40">b4</text><text class="lbl peq" x="428" y="40">b5</text><text class="lbl peq" x="484" y="40">b6</text><text class="lbl peq" x="540" y="40">b7</text>
  <text class="lbl peq ok" x="592" y="40">stop</text><text class="lbl peq" x="642" y="40">repouso</text>
  <text class="lbl mono" x="98" y="175">0</text><text class="lbl mono" x="154" y="175">1</text><text class="lbl mono" x="210" y="175">0</text><text class="lbl mono" x="266" y="175">0</text>
  <text class="lbl mono" x="322" y="175">0</text><text class="lbl mono" x="378" y="175">0</text><text class="lbl mono" x="434" y="175">0</text><text class="lbl mono" x="490" y="175">1</text>
  <text class="lbl mono" x="546" y="175">0</text><text class="lbl mono" x="602" y="175">1</text>
</svg><figcaption>O caractere 'A' (0x41 = 0100 0001) em 8N1. Como o LSB sai primeiro, os dados aparecem "ao contrário": 1 0 0 0 0 0 1 0. Quadro inteiro: 0 · 10000010 · 1 = 10 bits.</figcaption></figure>

<h3>2. Baud rate e a conta do tempo</h3>
<p><b>Baud</b> é símbolos por segundo. Na UART cada símbolo é um bit, então 9600 baud = 9600 bits por segundo <b>na linha</b>, contando start e stop. A duração de um bit é <code>1 / baud</code>.</p>
<div class="box-formula">bits por quadro (8N1) = 1 + 8 + 0 + 1 = 10
bytes/s úteis = baud ÷ bits por quadro
tempo de N bytes = N × bits por quadro ÷ baud</div>

<div class="box-exemplo" data-titulo="Exemplos resolvidos">
<ol class="passos">
  <li><b>9600 bps, 8N1</b>: 9600 ÷ 10 = <b>960 bytes/s</b>. Um byte leva 10 ÷ 9600 ≈ <b>1,04 ms</b>.</li>
  <li><b>A linha <code>OK\\n</code></b> (3 bytes) a 9600 bps: 3 × 10 ÷ 9600 = <b>3,125 ms</b>.</li>
  <li><b>115200 bps, 8N1</b>: 11 520 bytes/s; um bit dura ≈ 8,68 µs e um byte ≈ 86,8 µs.</li>
  <li><b>8E1</b> (com paridade par): 1 + 8 + 1 + 1 = 11 bits por quadro. 64 bytes a 115200 bps: 64 × 11 ÷ 115200 ≈ <b>6,11 ms</b>.</li>
  <li><b>Dimensionar</b>: a pulseira manda uma linha de 20 bytes a cada amostra, 100 amostras/s. São 2000 bytes/s × 10 bits = 20 000 bps. 19200 <b>não</b> basta; 38400 basta (com folga de ~48%).</li>
</ol>
</div>

<div class="box-pegadinha">O erro clássico é dividir por <b>8</b> em vez de <b>10</b>: "9600 bps = 1200 bytes/s" está errado em 8N1, porque start e stop também ocupam tempo na linha. Divida por 8 só quando o enunciado falar em bits de dados puros.</div>

<h3>3. Paridade e erros de quadro</h3>
<ul>
  <li><b>Paridade par</b>: o bit de paridade é escolhido para que o total de 1s (dados + paridade) seja par. Detecta qualquer erro em <b>um número ímpar de bits</b>; dois bits trocados passam despercebidos. Não corrige nada.</li>
  <li><b>Erro de quadro</b> (<i>framing error</i>): o receptor esperava um stop bit (1) e leu 0. Típico de baud rate diferente nos dois lados.</li>
  <li><b>Baud rate trocado</b>: aparecem caracteres sem sentido ("lixo") no monitor. Os dois relógios só podem divergir alguns poucos por cento, porque o erro acumula do start bit até o stop bit.</li>
</ul>

<h3>4. Ligando os fios</h3>
<figure class="diagrama"><svg viewBox="0 0 700 170" role="img" aria-label="Ligação cruzada TX-RX">
  <rect class="node" x="30" y="25" width="170" height="120" rx="10"></rect><text class="lbl" x="60" y="50">Arduino Uno</text><text class="lbl peq muted" x="60" y="68">lógica de 5 V</text>
  <rect class="node" x="500" y="25" width="170" height="120" rx="10"></rect><text class="lbl" x="525" y="50">Placa de 3,3 V</text><text class="lbl peq muted" x="525" y="68">(ex.: ESP32, RP2040)</text>
  <text class="lbl mono" x="160" y="92">TX</text><text class="lbl mono" x="160" y="117">RX</text><text class="lbl mono" x="150" y="140">GND</text>
  <text class="lbl mono" x="510" y="92">RX</text><text class="lbl mono" x="510" y="117">TX</text><text class="lbl mono" x="510" y="140">GND</text>
  <line class="edge hl" x1="200" y1="88" x2="500" y2="88" marker-end="url(#seta-hl)"></line>
  <line class="edge ok" x1="500" y1="113" x2="200" y2="113" marker-end="url(#seta-ok)"></line>
  <line class="edge" x1="200" y1="136" x2="500" y2="136"></line>
  <rect class="warn" x="300" y="74" width="100" height="28" rx="6"></rect><text class="lbl peq" x="306" y="93">divisor/conversor</text>
</svg><figcaption>TX de um vai no RX do outro (cruzado), e os GNDs são ligados. Do lado de 5 V para um RX de 3,3 V, use conversor de nível ou divisor resistivo.</figcaption></figure>
<ul>
  <li><b>TX ↔ RX cruzados</b>: ligar TX com TX é um erro comum, e não sai nada.</li>
  <li><b>GND comum</b>: tensão é sempre medida em relação a uma referência. Sem o terra comum, "alto" e "baixo" de uma placa não significam nada para a outra.</li>
  <li><b>Nível lógico</b>: o Uno usa 5 V; ESP32 e RP2040 usam 3,3 V e seus pinos <b>não</b> são tolerantes a 5 V. O TX de 5 V precisa de um conversor de nível (ou divisor resistivo) antes do RX de 3,3 V. O caminho contrário (3,3 V chegando num RX de 5 V) costuma ser lido como alto, mas com pouca margem.</li>
  <li><b>UART não é RS-232</b>: o RS-232 usa tensões positivas e negativas bem maiores e lógica invertida. Ligar direto queima o pino.</li>
</ul>

<div class="box-projeto">No TAPI, a UART é o caminho mais simples entre o módulo de controle e o computador da terapeuta (via o conversor USB-serial da placa) para carregar a rotina compilada. Uma rotina de 150 bytes em bytecode (número do exercício de memória da S02) leva 150 × 10 ÷ 9600 ≈ 0,16 s a 9600 bps, ou ≈ 13 ms a 115200 bps.</div>
`
});

window.DATA.embarcados.resumos.push({
  id: 'emb-r-s04-arduino-serial', semana: 4, topico: 'Serial no Arduino', titulo: 'Serial no Arduino e o protocolo de linha',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo da semana 4 (Arduino conversando com o navegador). Não há slides desta matéria.</div>

<p><b>A intuição.</b> A UART entrega <b>bytes</b>, um depois do outro, sem dizer onde uma mensagem começa ou termina. Se o navegador manda "PASSO 2" e logo depois "PASSO 3", o Arduino recebe a sequência <code>PASSO 2PASSO 3</code>, e quem chega no meio não sabe cortar. Por isso combinamos um <b>protocolo de linha</b>: toda mensagem termina com <code>'\\n'</code> (byte 0x0A). Quem recebe acumula bytes até ver o <code>'\\n'</code> e só então interpreta a linha.</p>

<h3>1. As funções que importam</h3>
<div class="tabela-rolavel"><table>
<tr><th>Função</th><th>O que faz</th><th>Bloqueia?</th></tr>
<tr><td><code>Serial.begin(115200)</code></td><td>Configura a UART (padrão 8N1) na taxa dada. Os dois lados precisam usar a mesma.</td><td>Não</td></tr>
<tr><td><code>Serial.available()</code></td><td>Devolve <b>quantos bytes</b> já chegaram e estão no buffer de recepção (no Uno, 64 bytes).</td><td>Não</td></tr>
<tr><td><code>Serial.read()</code></td><td>Tira <b>um</b> byte do buffer; devolve -1 se estiver vazio.</td><td>Não</td></tr>
<tr><td><code>Serial.readStringUntil('\\n')</code></td><td>Lê até o terminador (que é descartado) ou até estourar o <i>timeout</i> (padrão 1000 ms, ajustável com <code>Serial.setTimeout</code>).</td><td><b>Sim</b>, até o terminador ou o timeout</td></tr>
<tr><td><code>Serial.println(x)</code></td><td>Envia x seguido de <code>"\\r\\n"</code>.</td><td>Só se o buffer de envio encher</td></tr>
</table></div>

<h3>2. Duas formas de ler uma linha</h3>
<p><b>Simples, mas bloqueante</b>: só chama <code>readStringUntil</code> quando já há algo no buffer. Ainda assim, se a linha chegar pela metade, o <code>loop()</code> fica parado esperando o resto (até 1 s).</p>
<pre><code>void loop() {
  if (Serial.available() &gt; 0) {
    String cmd = Serial.readStringUntil('\\n');
    cmd.trim();                    // tira '\\r' e espaços (trim() altera a própria String)
    if (cmd == "LED ON") digitalWrite(LED_BUILTIN, HIGH);
  }
}</code></pre>

<p><b>Não bloqueante</b>: lê os bytes que já chegaram, guarda num buffer e só processa ao ver o <code>'\\n'</code>. O <code>loop()</code> nunca espera.</p>
<pre><code>char linha[32];
byte n = 0;

void loop() {
  while (Serial.available() &gt; 0) {
    char c = Serial.read();
    if (c == '\\n') {              // fim da mensagem
      linha[n] = '\\0';
      tratarComando(linha);
      n = 0;
    } else if (c != '\\r' &amp;&amp; n &lt; sizeof(linha) - 1) {
      linha[n++] = c;              // acumula (e protege contra estouro)
    }
  }
  atualizarLeds();                 // o resto do loop continua rodando
}</code></pre>

<div class="box-pegadinha" data-titulo="Pegadinhas da serial">
<ul>
  <li><code>Serial.println</code> termina com <b><code>\\r\\n</code></b>, e o Monitor Serial pode estar configurado para mandar "Ambos, NL e CR". <code>readStringUntil('\\n')</code> devolve <code>"LED ON\\r"</code>, e a comparação com <code>"LED ON"</code> falha. Use <code>trim()</code> ou ignore o <code>'\\r'</code>.</li>
  <li><code>Serial.available()</code> diz quantos bytes <b>já chegaram</b>, não quantas mensagens. "available() &gt; 0" não garante que a linha inteira chegou.</li>
  <li>O buffer de recepção do Uno tem 64 bytes. Se o <code>loop()</code> passa muito tempo sem ler (um <code>delay</code> longo), os bytes seguintes são <b>perdidos</b>.</li>
  <li>No Uno, abrir a porta serial pelo computador costuma <b>reiniciar a placa</b> (auto-reset ligado ao sinal DTR). As primeiras mensagens enviadas logo após abrir podem se perder enquanto o bootloader roda.</li>
  <li>No Uno, os pinos 0 (RX) e 1 (TX) são a mesma UART do USB. Ligar outro dispositivo neles atrapalha a gravação e o Monitor Serial.</li>
</ul>
</div>

<h3>3. Desenhando o protocolo</h3>
<ul>
  <li><b>Texto legível</b> (<code>BOTAO 2\\n</code>): fácil de depurar no Monitor Serial e no console do navegador. Custa mais bytes.</li>
  <li><b>Binário</b> (um byte de tipo + bytes de valor): mais compacto, mas precisa de outro jeito de delimitar mensagens (tamanho no cabeçalho, byte de sincronismo) e de checagem (checksum).</li>
  <li>Defina também as <b>respostas</b> (<code>OK</code>, <code>ERRO comando desconhecido</code>) e um comando de identificação (<code>VERSAO?</code>), para a página saber com quem está falando.</li>
</ul>

<div class="box-projeto">Para o módulo do TAPI, um protocolo de linha possível: o computador manda <code>ROTINA 4\\n</code> seguido dos passos; o módulo responde <code>OK\\n</code>; durante a execução, o módulo envia <code>PASSO 2 ACESO\\n</code>, <code>BOTAO 2\\n</code>, <code>ALERTA 2 60s\\n</code>. A página web mostra isso para a terapeuta em tempo real.</div>
`
});

window.DATA.embarcados.resumos.push({
  id: 'emb-r-s04-millis', semana: 4, topico: 'delay() × millis()', titulo: 'delay() × millis() e a máquina de estados no loop()',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo (não há slides desta matéria). O cenário é o mesmo do "piloto que deu errado" da aula de Processos e Threads (S03).</div>

<p><b>A intuição.</b> O <code>loop()</code> do Arduino é um laço só, sem sistema operacional. Se uma linha dele para tudo por meio segundo (<code>delay(500)</code>), durante esse meio segundo <b>ninguém</b> olha o botão, ninguém lê a serial, ninguém atualiza o alerta. A saída é trocar "esperar" por "verificar": a cada volta do laço, pergunto "já deu a hora?" e sigo em frente se não deu.</p>

<h3>1. O problema: piscar o LED e esperar o botão</h3>
<pre><code>// VERSÃO BLOQUEANTE
void loop() {
  digitalWrite(LED, HIGH); delay(500);
  digitalWrite(LED, LOW);  delay(500);
  if (digitalRead(BOTAO) == LOW) proximoPasso();   // lido 1 vez por segundo
}</code></pre>
<p>O botão é lido uma vez a cada 1000 ms, por alguns microssegundos. Um aperto rápido (150 ms) que caia dentro de um <code>delay</code> simplesmente <b>não existe</b> para o programa. E mesmo um aperto longo é atendido com até 1 s de atraso.</p>

<h3>2. A solução: millis()</h3>
<div class="box-def"><code>millis()</code> devolve quantos milissegundos se passaram desde que a placa ligou, como <code>unsigned long</code> (32 bits). O contador é atualizado por uma interrupção de timer, então continua andando mesmo durante um <code>delay()</code>. Ele dá a volta (volta a 0) depois de 2<sup>32</sup> ms ≈ <b>49,7 dias</b>.</div>
<pre><code>// VERSÃO NÃO BLOQUEANTE
const unsigned long INTERVALO = 500;
unsigned long ultimaTroca = 0;
bool ledLigado = false;

void loop() {
  unsigned long agora = millis();
  if (agora - ultimaTroca &gt;= INTERVALO) {   // já deu a hora?
    ultimaTroca = agora;
    ledLigado = !ledLigado;
    digitalWrite(LED, ledLigado);
  }
  if (digitalRead(BOTAO) == LOW) proximoPasso();   // lido milhares de vezes por segundo
}</code></pre>

<div class="box-pegadinha" data-titulo="Pegadinhas do millis()">
<ul>
  <li>Escreva <code>millis() - inicio &gt;= intervalo</code>, <b>não</b> <code>millis() &gt;= inicio + intervalo</code>. Com aritmética sem sinal, a subtração dá o tempo decorrido certo mesmo quando o contador dá a volta; a soma estoura e o teste fica verdadeiro (ou falso) na hora errada perto dos 49,7 dias.</li>
  <li>Guarde o tempo em <code>unsigned long</code>. Em <code>int</code> (16 bits no Uno) o valor estoura em ~32 s.</li>
  <li><code>delay()</code> <b>não</b> desliga as interrupções nem para o <code>millis()</code>; ele só prende o seu código. Interrupções continuam acontecendo.</li>
  <li>Botão mecânico "quica" (<i>bounce</i>): um aperto gera várias transições em poucos milissegundos. Com o laço rápido, isso vira vários apertos; trate com um tempo mínimo entre leituras (<i>debounce</i>), também feito com <code>millis()</code>.</li>
</ul>
</div>

<h3>3. Máquina de estados no loop()</h3>
<p>Quando o comportamento muda com o tempo (esperar, alertar, escalar), o jeito limpo é uma variável de <b>estado</b> e um <code>switch</code>. Cada volta do <code>loop()</code> faz um pedacinho do trabalho do estado atual e decide se troca de estado. Nada bloqueia.</p>
<pre><code>enum Estado { AGUARDANDO, ALERTA_FORTE, AVISA_CUIDADOR, CONCLUIDO };
Estado estado = AGUARDANDO;
unsigned long inicioPasso;

void loop() {
  unsigned long t = millis() - inicioPasso;
  bool apertou = (digitalRead(BOTAO) == LOW);
  switch (estado) {
    case AGUARDANDO:                       // 0 s: luz piscando
      piscarLed(500);
      if (apertou) estado = CONCLUIDO;
      else if (t &gt;= 60000UL) estado = ALERTA_FORTE;
      break;
    case ALERTA_FORTE:                     // 60 s: luz forte + som
      luzForte(); tocarSom();
      if (apertou) estado = CONCLUIDO;
      else if (t &gt;= 120000UL) { enviarAvisoCuidador(); estado = AVISA_CUIDADOR; }
      break;
    case AVISA_CUIDADOR:                   // 120 s: aviso enviado, continua esperando
      luzForte();
      if (apertou) estado = CONCLUIDO;
      break;
    case CONCLUIDO:
      proximoPasso(); inicioPasso = millis(); estado = AGUARDANDO;
      break;
  }
  lerSerialSemBloquear();                  // a serial também é atendida a cada volta
}</code></pre>

<figure class="diagrama"><svg viewBox="0 0 720 190" role="img" aria-label="Máquina de estados do passo">
  <rect class="node" x="20" y="60" width="140" height="56" rx="12"></rect><text class="lbl" x="38" y="86">AGUARDANDO</text><text class="lbl peq muted" x="46" y="104">pisca (0 s)</text>
  <rect class="warn" x="210" y="60" width="150" height="56" rx="12"></rect><text class="lbl" x="222" y="86">ALERTA_FORTE</text><text class="lbl peq muted" x="226" y="104">luz + som (60 s)</text>
  <rect class="err" x="410" y="60" width="160" height="56" rx="12"></rect><text class="lbl" x="420" y="86">AVISA_CUIDADOR</text><text class="lbl peq muted" x="440" y="104">(120 s)</text>
  <rect class="ok" x="300" y="150" width="140" height="34" rx="12"></rect><text class="lbl" x="322" y="172">CONCLUÍDO</text>
  <line class="edge" x1="160" y1="88" x2="208" y2="88" marker-end="url(#seta)"></line><text class="lbl peq" x="164" y="80">t ≥ 60 s</text>
  <line class="edge" x1="360" y1="88" x2="408" y2="88" marker-end="url(#seta)"></line><text class="lbl peq" x="362" y="80">t ≥ 120 s</text>
  <path class="edge ok" d="M90 116 L90 167 L298 167" marker-end="url(#seta-ok)"></path>
  <path class="edge ok" d="M285 116 L330 148" marker-end="url(#seta-ok)"></path>
  <path class="edge ok" d="M490 116 L420 148" marker-end="url(#seta-ok)"></path>
  <text class="lbl peq ok" x="560" y="160">botão em qualquer estado</text>
  <path class="edge" d="M370 184 L370 188 L10 188 L10 88 L18 88" marker-end="url(#seta)"></path><text class="lbl peq muted" x="16" y="182">próximo passo</text>
</svg><figcaption>O alerta escalonado do TAPI como máquina de estados: o botão leva a CONCLUÍDO de qualquer estado; o tempo faz o alerta subir.</figcaption></figure>

<div class="box-projeto">É exatamente o <b>Caso 1</b> do piloto (S03): "um laço só, e o aviso tenta enviar até a rede voltar; enquanto isso, ninguém lê o botão". A luz da camisa demorou 30 s porque o laço estava preso no envio. No microcontrolador sem RTOS, a correção é esta: nenhuma etapa do <code>loop()</code> pode esperar; o envio do aviso também vira um estado que tenta, sai e tenta de novo na próxima volta. Com RTOS ou Linux, a alternativa é tirar o aviso para outra tarefa/thread ou processo.</div>

<div class="box-dica">Regra de bolso: se o seu <code>loop()</code> tem <code>delay()</code> ou <code>while</code> esperando algo externo, ele é bloqueante. A volta inteira do <code>loop()</code> deveria levar microssegundos a poucos milissegundos.</div>
`
});

window.DATA.embarcados.resumos.push({
  id: 'emb-r-s04-webserial', semana: 4, topico: 'Web Serial API', titulo: 'Web Serial API: a página web falando com a placa',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo da semana 4. Não há slides desta matéria; a API é descrita como está na especificação da Web Serial (WICG) e na documentação do Chrome.</div>

<p><b>A intuição.</b> Antes, para uma página conversar com um Arduino, era preciso um programa instalado no computador fazendo a ponte. A <b>Web Serial API</b> deixa o próprio navegador abrir a porta serial (a COM3 do Windows, o <code>/dev/ttyACM0</code> do Linux), com permissão explícita do usuário. Tudo é <b>assíncrono</b>: cada operação que depende do hardware ou do usuário devolve uma <b>Promise</b>, e o código usa <code>await</code> para esperar sem travar a página.</p>

<h3>1. Requisitos</h3>
<ul>
  <li><b>Contexto seguro</b>: a página precisa ser servida por HTTPS ou por <code>localhost</code>. Em HTTP comum, <code>navigator.serial</code> nem existe.</li>
  <li><b>Gesto do usuário</b>: <code>requestPort()</code> abre um seletor de portas e só pode ser chamado dentro de um evento de usuário (um clique). Chamado no carregamento da página, é rejeitado com erro de segurança.</li>
  <li><b>Navegador</b>: Chromium de desktop (Chrome, Edge, Opera). Firefox e Safari não oferecem a API de forma estável; teste com <code>if ('serial' in navigator)</code>.</li>
  <li>Portas já autorizadas antes podem ser recuperadas sem novo seletor com <code>navigator.serial.getPorts()</code>.</li>
</ul>

<h3>2. O fluxo completo</h3>
<ol class="passos">
  <li><code>const port = await navigator.serial.requestPort()</code>: o usuário escolhe a porta; a Promise resolve com um <code>SerialPort</code> (ou é rejeitada se ele cancelar).</li>
  <li><code>await port.open({ baudRate: 115200 })</code>: <code>baudRate</code> é obrigatório e tem de ser igual ao <code>Serial.begin</code> da placa. Opcionais: <code>dataBits</code> (8), <code>stopBits</code> (1), <code>parity</code> ('none'), <code>bufferSize</code>, <code>flowControl</code>.</li>
  <li><code>port.readable</code> é um <b>ReadableStream</b> de <code>Uint8Array</code> (bytes crus); <code>port.writable</code> é um <b>WritableStream</b> que aceita <code>Uint8Array</code>.</li>
  <li>Para ler texto, encadeie um <code>TextDecoderStream</code>, que converte bytes em texto UTF-8 (e lida com caracteres de vários bytes que chegam partidos entre pedaços).</li>
  <li>Leia em laço com <code>await reader.read()</code>, que resolve com <code>{ value, done }</code>.</li>
</ol>

<pre><code>let port, reader;

botaoConectar.addEventListener('click', async () =&gt; {
  try {
    port = await navigator.serial.requestPort();      // precisa do clique
    await port.open({ baudRate: 115200 });

    const decoder = new TextDecoderStream();
    port.readable.pipeTo(decoder.writable);            // bytes → texto
    reader = decoder.readable.getReader();

    let buffer = '';
    while (true) {
      const { value, done } = await reader.read();     // espera o próximo pedaço
      if (done) break;                                 // leitor cancelado
      buffer += value;
      let i;
      while ((i = buffer.indexOf('\n')) &gt;= 0) {        // pode haver 0, 1 ou várias linhas
        const linha = buffer.slice(0, i).trim();
        buffer = buffer.slice(i + 1);
        tratarLinha(linha);                            // ex.: "BOTAO 2"
      }
    }
  } catch (e) {
    console.error('Falha na serial:', e);              // usuário cancelou, porta ocupada…
  }
});

async function enviar(texto) {
  const writer = port.writable.getWriter();
  await writer.write(new TextEncoder().encode(texto + '\n'));
  writer.releaseLock();                                // libera para o próximo envio
}</code></pre>

<div class="box-pegadinha" data-titulo="O pedaço não é a mensagem">
<p><code>reader.read()</code> devolve o que já chegou, em <b>pedaços de tamanho arbitrário</b>. A linha <code>BOTAO 2\n</code> pode chegar como <code>"BOT"</code> e depois <code>"AO 2\n"</code>, ou junto com a próxima linha. Comparar <code>value === 'BOTAO 2\n'</code> funciona no teste e falha no uso real. Sempre acumule num buffer e corte no <code>'\n'</code> (ou use um <code>TransformStream</code> que faça isso).</p>
</div>

<h3>3. Fechando a porta</h3>
<p>Um stream com leitor ativo fica <b>travado</b> (<i>locked</i>), e <code>port.close()</code> falha enquanto houver stream travado. A ordem é: <code>await reader.cancel()</code> (o laço recebe <code>done: true</code>), esperar o <code>pipeTo</code> terminar, liberar o leitor e então <code>await port.close()</code>. Do mesmo jeito, o <code>writer</code> precisa de <code>releaseLock()</code> depois de escrever.</p>

<div class="box-pegadinha" data-titulo="Outras pegadinhas">
<ul>
  <li><code>await</code> <b>não</b> trava o navegador: ele suspende só a função <code>async</code>; o resto da página (cliques, animações) segue funcionando. Por isso o laço <code>while (true)</code> com <code>await</code> dentro não congela a aba.</li>
  <li>Esquecer o <code>await</code> em <code>port.open(...)</code> faz o código seguinte usar a porta antes de ela abrir (<code>port.readable</code> ainda é <code>null</code>).</li>
  <li>Baud rate diferente do <code>Serial.begin</code> não dá erro de API: a porta abre e chegam caracteres sem sentido.</li>
  <li>A mesma porta não pode estar aberta em dois programas: feche o Monitor Serial da Arduino IDE antes de conectar pela página.</li>
</ul>
</div>

<div class="box-projeto">No TAPI, uma página com Web Serial pode ser a "IDE" da terapeuta: ela escreve a rotina, o compilador (em JavaScript) gera o bytecode e um clique em "Enviar para o módulo" escreve os bytes na porta. Como exige HTTPS ou localhost e Chrome/Edge, isso vira requisito no README.</div>
`
});

// ===================== RESUMOS · SEMANA 6 =====================
window.DATA.embarcados.resumos.push({
  id: 'emb-r-s06-nrf24', semana: 6, topico: 'nRF24L01', titulo: 'nRF24L01: rádio de 2,4 GHz controlado por SPI',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo da semana 6. Não há slides desta matéria; os números vêm da folha de dados do nRF24L01 (Nordic) e do uso comum com a biblioteca RF24.</div>

<p><b>A intuição.</b> O nRF24L01 é um <b>transceptor</b> de rádio barato: um chip que transmite e recebe pacotes curtos pelo ar, na faixa de 2,4 GHz. O microcontrolador não "fala rádio": ele conversa com o chip pelo barramento <b>SPI</b>, escrevendo em registradores (canal, endereço, potência) e entregando os bytes do pacote. O chip cuida de modular, endereçar, confirmar o recebimento e retransmitir.</p>

<div class="tabela-rolavel"><table>
<tr><th>Característica</th><th>Valor / ideia</th></tr>
<tr><td>Faixa</td><td>2,4 GHz (banda ISM, a mesma do Wi-Fi e do Bluetooth)</td></tr>
<tr><td>Canais</td><td>126 canais (0 a 125), cada um em 2400 + n MHz. Os dois lados precisam usar o <b>mesmo canal</b>.</td></tr>
<tr><td>Taxa no ar</td><td>250 kbps, 1 Mbps ou 2 Mbps (menor taxa = mais alcance)</td></tr>
<tr><td>Pacote</td><td>até <b>32 bytes</b> de carga útil</td></tr>
<tr><td>Endereço</td><td>3 a 5 bytes; o receptor só aceita pacotes com o endereço de um de seus pipes</td></tr>
<tr><td>Pipes de recepção</td><td><b>6</b> (0 a 5): um receptor escuta até 6 endereços ao mesmo tempo</td></tr>
<tr><td>Interface</td><td>SPI (SCK, MOSI, MISO, CSN) + CE (liga TX/RX) + IRQ (opcional, interrupção)</td></tr>
<tr><td>Alimentação</td><td><b>3,3 V</b> (1,9 a 3,6 V); os pinos de sinal toleram 5 V</td></tr>
</table></div>

<h3>Pipes e endereços</h3>
<p>Pense num <b>pipe</b> como uma caixa de correio do receptor com um endereço. Seis transmissores podem mandar para um mesmo receptor, cada um para o endereço de um pipe, e o receptor sabe de qual pipe veio cada pacote. Os pipes 0 e 1 têm endereço completo; os pipes 2 a 5 compartilham os bytes mais significativos com o pipe 1 e diferem só no último byte.</p>

<h3>Auto-ACK e retransmissão</h3>
<p>No modo <i>Enhanced ShockBurst</i>, o receptor devolve automaticamente um <b>ACK</b> para cada pacote recebido. Se o transmissor não recebe o ACK, retransmite sozinho (até 15 vezes, com atraso configurável). Na biblioteca RF24, <code>radio.write()</code> devolve <code>true</code> se o ACK chegou. Isso dá confirmação de entrega <b>de um salto</b>, sem o programa precisar implementar.</p>

<pre><code>#include &lt;SPI.h&gt;
#include &lt;RF24.h&gt;
RF24 radio(9, 10);                 // pinos CE, CSN
const byte endereco[6] = "PASS1";  // 5 bytes + '\\0'

void setup() {
  radio.begin();
  radio.setChannel(76);            // igual nos dois lados
  radio.openWritingPipe(endereco);
  radio.stopListening();           // modo transmissor
}
void loop() {
  byte passo = 2;
  bool ok = radio.write(&amp;passo, sizeof(passo));   // true = ACK recebido
  if (!ok) { /* receptor fora de alcance ou desligado */ }
}
// No receptor: radio.openReadingPipe(1, endereco); radio.startListening();
// if (radio.available()) radio.read(&amp;passo, sizeof(passo));</code></pre>

<div class="box-pegadinha" data-titulo="Pegadinhas do nRF24L01">
<ul>
  <li>Alimentar em <b>5 V</b> queima o módulo; ele é de 3,3 V (os pinos de sinal é que toleram 5 V).</li>
  <li>Picos de corrente na transmissão derrubam a tensão do pino de 3,3 V de algumas placas; é comum soldar um capacitor (ex.: 10 µF) junto ao VCC/GND do módulo. Sintoma: funciona perto, falha "aleatoriamente".</li>
  <li>Canal, taxa de dados e endereço precisam ser <b>iguais</b> nos dois lados; qualquer diferença e nada chega, sem mensagem de erro.</li>
  <li>O rádio é <b>half-duplex</b>: num dado instante, ou transmite ou recebe.</li>
  <li>É SPI, não I2C nem UART: usa os pinos SPI da placa (no Uno, 11 MOSI, 12 MISO, 13 SCK) e um pino qualquer para CSN.</li>
</ul>
</div>

<div class="box-projeto">No TAPI, cada peça de roupa pode ter um dispositivo com LED, som e botão. Com nRF24L01, o módulo de controle fala com até 6 dispositivos por pipes diferentes sem fio nenhum entre eles, e o auto-ACK confirma que o comando "acende" chegou. Se <code>write()</code> devolver <code>false</code> várias vezes, o módulo sabe que aquela peça está fora de alcance ou sem bateria.</div>
`
});

window.DATA.embarcados.resumos.push({
  id: 'emb-r-s06-simulacao', semana: 6, topico: 'Simulação de circuitos', titulo: 'Simular antes de montar: o que o simulador mostra e o que esconde',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo da semana 6. O material cita um simulador de circuitos online (grafado "Mokxi" no autoestudo); como não tenho certeza de qual ferramenta é, este resumo trata do papel da simulação em geral, com exemplos de simuladores conhecidos como Wokwi e Tinkercad Circuits.</div>

<p><b>A intuição.</b> Montar circuito custa tempo, componente e às vezes um componente queimado. Um simulador de circuitos roda o <b>firmware de verdade</b> num microcontrolador virtual, ligado a componentes virtuais (LED, botão, sensor, display) desenhados numa protoboard na tela. Dá para testar a lógica, a pinagem e a comunicação serial antes de ter a placa na mão.</p>

<h3>Para que serve</h3>
<ul>
  <li><b>Validar a lógica</b> do firmware: a máquina de estados, o <code>millis()</code>, o protocolo de linha (o Monitor Serial do simulador mostra o que a placa imprime).</li>
  <li><b>Conferir a ligação</b>: LED com resistor, botão com pull-up, pino certo no código.</li>
  <li><b>Trabalhar em equipe e sem hardware</b>: o projeto vira um link ou um arquivo de descrição do circuito, que pode ir para o repositório junto com o código.</li>
  <li><b>Demonstrar e documentar</b>: o link do circuito simulado é um ótimo complemento ao README.</li>
  <li>Alguns simuladores rodam também por linha de comando, o que permite testes automáticos do firmware a cada commit.</li>
</ul>

<h3>Limites (o que a simulação esconde)</h3>
<ul>
  <li><b>Componentes ideais</b>: não há ruído, tolerância de resistor, bounce real de botão (alguns simuladores modelam), mau contato de protoboard.</li>
  <li><b>Energia</b>: queda de tensão, pico de corrente do rádio, bateria descarregando raramente aparecem.</li>
  <li><b>Rádio e ambiente</b>: alcance, interferência no 2,4 GHz, paredes, perda de pacotes quase nunca são simulados com fidelidade.</li>
  <li><b>Tempo</b>: a simulação pode rodar mais devagar ou mais rápido que o tempo real; medidas de tempo finas precisam de bancada (osciloscópio, analisador lógico).</li>
  <li><b>Níveis lógicos</b>: ligar um TX de 5 V num pino de 3,3 V pode "funcionar" no simulador e queimar a placa real.</li>
</ul>

<div class="box-pegadinha">"Funcionou no simulador" prova que a <b>lógica</b> está certa, não que o <b>produto</b> funciona. Os erros que sobram para a bancada são justamente os físicos: alimentação, nível lógico, interferência e tempo.</div>

<div class="box-projeto">No TAPI, a simulação serve bem para validar a máquina de estados do alerta (60 s, 120 s) e o interpretador do bytecode com LEDs e botões virtuais. O teste com o Seu Antônio (o piloto da S03) mostrou problemas que nenhum simulador acusaria: a rede caindo, o tempo de resposta percebido pela pessoa.</div>
`
});

window.DATA.embarcados.resumos.push({
  id: 'emb-r-s06-cps', semana: 6, topico: 'Sistemas ciber-físicos', titulo: 'Sistemas ciber-físicos: computação que mexe no mundo',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo da semana 6. Não há slides desta matéria. Para aprofundar, o livro de Lee e Seshia, <i>Introduction to Embedded Systems: A Cyber-Physical Systems Approach</i>, é a referência clássica do tema.</div>

<p><b>A intuição.</b> Um programa comum lê dados e devolve dados. Um <b>sistema ciber-físico</b> (CPS, <i>cyber-physical system</i>) lê o <b>mundo físico</b> com sensores, decide com computação e age no mundo com atuadores; a ação muda o mundo, que é lido de novo. O processo físico e a computação formam um <b>laço de realimentação</b>, e o tempo físico passa a fazer parte da correção do programa.</p>

<div class="box-def"><b>Sistema ciber-físico</b>: integração de computação, comunicação em rede e processos físicos, em que computadores embarcados monitoram e controlam o processo físico, normalmente em malha fechada: o processo físico afeta a computação, e a computação afeta o processo físico.</div>

<figure class="diagrama"><svg viewBox="0 0 720 200" role="img" aria-label="Laço sensor computação atuador">
  <rect class="node" x="280" y="10" width="160" height="50" rx="10"></rect><text class="lbl" x="300" y="40">Processo físico</text>
  <rect class="hl" x="30" y="120" width="150" height="50" rx="10"></rect><text class="lbl" x="70" y="150">Sensor</text>
  <rect class="roxo" x="285" y="120" width="150" height="50" rx="10"></rect><text class="lbl" x="300" y="150">Computação</text>
  <rect class="ok" x="540" y="120" width="150" height="50" rx="10"></rect><text class="lbl" x="575" y="150">Atuador</text>
  <path class="edge" d="M280 35 L105 35 L105 118" marker-end="url(#seta)"></path><text class="lbl peq muted" x="120" y="28">medir</text>
  <line class="edge" x1="180" y1="145" x2="283" y2="145" marker-end="url(#seta)"></line><text class="lbl peq muted" x="190" y="138">dados</text>
  <line class="edge" x1="435" y1="145" x2="538" y2="145" marker-end="url(#seta)"></line><text class="lbl peq muted" x="445" y="138">comando</text>
  <path class="edge" d="M615 118 L615 35 L442 35" marker-end="url(#seta)"></path><text class="lbl peq muted" x="560" y="28">agir</text>
  <text class="lbl peq" x="230" y="195">rede: logs, avisos, configuração remota</text>
</svg><figcaption>O laço de um CPS. Se a computação atrasa, o atuador age sobre um mundo que já mudou.</figcaption></figure>

<h3>Exemplos</h3>
<ul>
  <li>Freio ABS e controle de estabilidade num carro; marca-passo; bomba de insulina.</li>
  <li>Termostato e automação predial; irrigação inteligente; linha de produção com robôs.</li>
  <li>Rede elétrica inteligente; drones; tráfego com semáforos adaptativos.</li>
  <li>Os dois projetos do módulo: o TAPI e a pulseira sensorial.</li>
</ul>

<h3>Requisitos de tempo real</h3>
<p>Num CPS, uma resposta certa que chega <b>tarde</b> é uma resposta errada. Os requisitos se classificam pela consequência de perder o prazo (<i>deadline</i>):</p>
<div class="tabela-rolavel"><table>
<tr><th>Tipo</th><th>Perder o prazo…</th><th>Exemplo</th></tr>
<tr><td><b>Hard</b> (rígido)</td><td>é falha do sistema, pode causar dano</td><td>airbag, freio ABS, marca-passo</td></tr>
<tr><td><b>Firm</b> (firme)</td><td>torna aquele resultado inútil, mas perdas raras são toleradas</td><td>quadro de vídeo atrasado é descartado</td></tr>
<tr><td><b>Soft</b> (brando)</td><td>degrada a qualidade, o resultado ainda vale</td><td>interface que demora a atualizar</td></tr>
</table></div>
<p>Tempo real <b>não</b> significa "rápido": significa <b>previsível</b>, com garantia sobre o <b>pior caso</b>. É o mesmo raciocínio do exercício do RP2040 na aula de memória (S02): colocar a rotina de interrupção do botão na SRAM limita o pior caso, que importa mais que a média num dispositivo de apoio à pessoa.</p>

<div class="box-exemplo" data-titulo="A pulseira sensorial como CPS">
<ol class="passos">
  <li><b>Sensor</b>: distância a 100 Hz, ou seja, uma amostra a cada 10 ms (período).</li>
  <li><b>Computação</b>: filtrar e decidir a vibração em ≤ 5 ms por amostra (deadline menor que o período, sobra folga).</li>
  <li><b>Atuador</b>: motor de vibração que avisa o obstáculo.</li>
  <li><b>Rede</b>: logs por BLE para o app. Isso não pode atrasar o laço: se o envio BLE bloquear por 20 ms, duas amostras são perdidas e a pessoa pode bater no obstáculo.</li>
</ol>
<p>Utilização do processador só para o laço principal: 5 ms ÷ 10 ms = 50% no pior caso.</p>
</div>

<div class="box-projeto">O TAPI também é um CPS: o botão (sensor) informa que a peça foi vestida; o interpretador (computação) decide o próximo passo; luz e som (atuadores) guiam a pessoa; e a rede avisa o cuidador. O prazo aqui é de segundos, não de milissegundos (soft/firm), mas a <b>previsibilidade</b> importa: a luz que demora 30 s (Caso 1 do piloto) quebra o laço com a pessoa, que acha que errou.</div>

<div class="box-pegadinha">CPS não é sinônimo de IoT. IoT enfatiza a <b>conectividade</b> de objetos à internet; CPS enfatiza o <b>laço com o processo físico</b> e o tempo. Um CPS pode funcionar sem internet nenhuma (o ABS), e um dispositivo IoT pode só coletar dados sem fechar laço nenhum.</div>
`
});

// ===================== RESUMOS · SEMANA 7 =====================
window.DATA.embarcados.resumos.push({
  id: 'emb-r-s07-i2c', semana: 7, topico: 'I2C', titulo: 'I2C: dois fios, vários dispositivos, cada um com seu endereço',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo da semana 7. Não há slides desta matéria; os slides de Arquitetura (S02) só citam I2C entre os periféricos do OpenTitan.</div>

<p><b>A intuição.</b> Imagine uma sala de aula com um professor (o <b>mestre</b>, <i>controller</i>) e vários alunos (os <b>escravos</b>, <i>targets</i>). Todos ouvem o mesmo canal. O professor diz o <b>nome</b> (endereço) de um aluno e o que quer; só aquele aluno responde "presente" (ACK). Com dois fios, o I2C (<i>Inter-Integrated Circuit</i>) liga dezenas de sensores, displays e memórias à mesma placa.</p>

<div class="box-def"><b>I2C</b>: barramento serial <b>síncrono</b> (há um fio de clock), <b>half-duplex</b>, com dois fios compartilhados: <b>SDA</b> (dados) e <b>SCL</b> (clock, gerado pelo mestre). Cada escravo tem um <b>endereço de 7 bits</b>. As linhas são <b>open-drain</b> com resistores de <b>pull-up</b>. Velocidades típicas: 100 kHz (padrão), 400 kHz (fast), 1 MHz (fast-mode plus).</div>

<h3>1. Por que open-drain e pull-up</h3>
<p>Nenhum dispositivo "empurra" a linha para o nível alto: eles só conseguem <b>puxar para 0</b> (o transistor liga a linha ao terra) ou <b>soltar</b>. Quem leva a linha para 1 é o resistor de pull-up (valores típicos de alguns kΩ, ex.: 4,7 kΩ). Consequências:</p>
<ul>
  <li>Se dois dispositivos falam ao mesmo tempo, não há curto: o 0 sempre ganha (funciona como um E lógico). Isso permite <b>vários escravos</b> (e até vários mestres, com arbitragem) nas mesmas linhas.</li>
  <li><b>Sem pull-up, nada funciona</b>: a linha nunca volta para 1. Muitos módulos prontos já trazem os resistores na plaquinha.</li>
  <li>O pull-up pode ir para 3,3 V, o que ajuda a misturar dispositivos de níveis diferentes (com cuidado).</li>
</ul>

<h3>2. Anatomia de uma transação</h3>
<ol class="passos">
  <li><b>START</b>: com SCL em alto, o mestre faz SDA descer (1→0). Todos os escravos passam a prestar atenção.</li>
  <li><b>Endereço + R/W</b>: o mestre manda 7 bits de endereço (do mais significativo para o menos) e um 8º bit: <b>0 = escrita</b> (mestre → escravo), <b>1 = leitura</b> (escravo → mestre).</li>
  <li><b>ACK</b>: no 9º pulso de clock, o escravo com aquele endereço puxa SDA para 0. Se ninguém puxar, SDA fica em 1: <b>NACK</b> ("ninguém com esse endereço" ou "não aceito").</li>
  <li><b>Dados</b>: bytes de 8 bits, cada um seguido de um ACK de quem recebe. Na leitura, o <b>mestre</b> dá ACK para pedir mais e <b>NACK no último byte</b> para encerrar.</li>
  <li><b>STOP</b>: com SCL em alto, SDA sobe (0→1). O barramento fica livre.</li>
</ol>
<p>Regra de ouro: SDA só muda enquanto SCL está em <b>baixo</b>. SDA mudar com SCL em alto é, por definição, START ou STOP. Um <b>START repetido</b> (sem STOP antes) permite escrever o número do registrador e logo em seguida ler, sem soltar o barramento.</p>

<div class="box-formula">byte de endereço = (endereço de 7 bits &lt;&lt; 1) | R/W
cada byte no barramento = 9 pulsos de clock (8 de dados + 1 de ACK)
endereços: 2⁷ = 128, dos quais 16 são reservados → 112 utilizáveis</div>

<div class="box-exemplo" data-titulo="Contas de I2C">
<ol class="passos">
  <li><b>Display OLED no endereço 0x3C, escrita</b>: 0x3C = 011 1100; deslocando e pondo R/W = 0: 0111 1000 = <b>0x78</b>.</li>
  <li><b>Sensor no endereço 0x68, leitura</b>: 0x68 = 110 1000 → 1101 0001 = <b>0xD1</b>. (Por isso algumas folhas de dados falam em "endereço 0xD0/0xD1": é o byte já com o bit R/W.)</li>
  <li><b>Tempo de uma leitura de 6 bytes a partir de um registrador</b>: escrita [endereço+W, registrador] + START repetido + [endereço+R, 6 dados] = 9 bytes × 9 pulsos = 81 pulsos. A 100 kHz: 81 × 10 µs = <b>810 µs</b> (mais um pouco de START/STOP). A 400 kHz: ≈ 203 µs.</li>
</ol>
</div>

<h3>3. No Arduino: a biblioteca Wire</h3>
<pre><code>#include &lt;Wire.h&gt;
const byte SENSOR = 0x68;        // endereço de 7 bits (o Wire põe o bit R/W)

void setup() { Wire.begin(); Serial.begin(115200); }   // Uno: SDA = A4, SCL = A5

void loop() {
  Wire.beginTransmission(SENSOR);
  Wire.write(0x3B);                         // número do registrador
  byte erro = Wire.endTransmission(false);  // false = START repetido, sem STOP
  if (erro != 0) { Serial.println("sem ACK"); return; }   // 2 = NACK no endereço
  Wire.requestFrom(SENSOR, (byte)6);        // lê 6 bytes (NACK no último + STOP)
  while (Wire.available()) Serial.println(Wire.read());
  delay(100);
}</code></pre>

<div class="box-pegadinha" data-titulo="Pegadinhas do I2C">
<ul>
  <li>No Wire, você passa o endereço de <b>7 bits</b> (0x68). Passar 0xD0 (o byte já deslocado) é um erro comum de quem copiou da folha de dados.</li>
  <li>Dois sensores <b>iguais</b> têm o mesmo endereço fixo: conflito. Soluções: pino de seleção de endereço (ADDR, AD0) quando existe, ou um multiplexador I2C.</li>
  <li>ACK é sempre dado por quem <b>recebe</b> o byte: o escravo na escrita, o mestre na leitura.</li>
  <li>I2C é para distâncias curtas (dentro da placa ou poucos centímetros/decímetros de fio): a capacitância do cabo arredonda as bordas e os pull-ups não dão conta.</li>
  <li>"Scanner I2C": um sketch que tenta <code>beginTransmission/endTransmission</code> em todos os endereços e lista os que deram ACK. É o primeiro teste quando um sensor "não responde".</li>
</ul>
</div>

<div class="box-projeto">Na pulseira sensorial, um sensor de distância por I2C (vários sensores laser ToF populares são I2C) lido a 100 Hz: cada leitura de poucos bytes a 400 kHz leva algumas centenas de microssegundos, bem dentro do orçamento de 5 ms por amostra. A 100 kHz, uma leitura de 9 bytes já gasta 0,81 ms, cerca de 16% do orçamento.</div>
`
});

window.DATA.embarcados.resumos.push({
  id: 'emb-r-s07-spi', semana: 7, topico: 'SPI e comparação de barramentos', titulo: 'SPI e a comparação UART × I2C × SPI',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo da semana 7. Não há slides desta matéria.</div>

<p><b>A intuição.</b> O SPI (<i>Serial Peripheral Interface</i>) troca a elegância do I2C por velocidade e simplicidade: em vez de endereços, há um <b>fio de seleção por escravo</b>; em vez de um fio de dados compartilhado, há <b>um em cada sentido</b>. A cada pulso de clock, o mestre empurra um bit para o escravo <b>e</b> o escravo empurra um bit para o mestre, como dois registradores de deslocamento ligados em anel.</p>

<div class="box-def"><b>SPI</b>: barramento serial <b>síncrono</b>, <b>full-duplex</b>, mestre-escravo, com 4 sinais: <b>SCK</b> (clock, do mestre), <b>MOSI</b> (<i>master out, slave in</i>), <b>MISO</b> (<i>master in, slave out</i>) e <b>CS</b>/SS (<i>chip select</i>, ativo em nível <b>baixo</b>, um por escravo). Sem endereço, sem ACK. Clock de alguns MHz a dezenas de MHz. Nomes novos: COPI/CIPO (<i>controller/peripheral</i>).</div>

<figure class="diagrama"><svg viewBox="0 0 720 210" role="img" aria-label="Mestre SPI com dois escravos">
  <rect class="node" x="20" y="40" width="150" height="140" rx="10"></rect><text class="lbl" x="55" y="65">Mestre</text>
  <text class="lbl peq mono" x="120" y="92">SCK</text><text class="lbl peq mono" x="114" y="112">MOSI</text><text class="lbl peq mono" x="114" y="132">MISO</text><text class="lbl peq mono" x="118" y="152">CS1</text><text class="lbl peq mono" x="118" y="172">CS2</text>
  <rect class="hl" x="480" y="20" width="200" height="70" rx="10"></rect><text class="lbl" x="495" y="50">Escravo 1 (nRF24)</text>
  <rect class="roxo" x="480" y="125" width="200" height="70" rx="10"></rect><text class="lbl" x="495" y="155">Escravo 2 (cartão SD)</text>
  <line class="edge" x1="170" y1="88" x2="400" y2="88"></line><line class="edge" x1="400" y1="45" x2="400" y2="150"></line>
  <line class="edge" x1="400" y1="45" x2="478" y2="45" marker-end="url(#seta)"></line><line class="edge" x1="400" y1="150" x2="478" y2="150" marker-end="url(#seta)"></line>
  <line class="edge hl" x1="170" y1="108" x2="420" y2="108"></line><line class="edge hl" x1="420" y1="58" x2="420" y2="163"></line>
  <line class="edge hl" x1="420" y1="58" x2="478" y2="58" marker-end="url(#seta-hl)"></line><line class="edge hl" x1="420" y1="163" x2="478" y2="163" marker-end="url(#seta-hl)"></line>
  <line class="edge ok" x1="440" y1="128" x2="172" y2="128" marker-end="url(#seta-ok)"></line><line class="edge ok" x1="440" y1="71" x2="440" y2="176"></line>
  <line class="edge ok" x1="478" y1="71" x2="440" y2="71"></line><line class="edge ok" x1="478" y1="176" x2="440" y2="176"></line>
  <path class="edge" d="M170 148 L250 148 L250 82 L478 82" marker-end="url(#seta)" stroke-dasharray="5 4"></path>
  <path class="edge" d="M170 168 L260 168 L260 188 L478 188" marker-end="url(#seta)" stroke-dasharray="5 4"></path>
  <text class="lbl peq muted" x="270" y="205">SCK, MOSI e MISO compartilhados; um CS (tracejado) por escravo</text>
</svg><figcaption>Só o escravo com CS em nível baixo participa; os outros deixam o MISO em alta impedância.</figcaption></figure>

<h3>Modos de clock</h3>
<p>Dois parâmetros definem quando o bit é amostrado: <b>CPOL</b> (nível do clock em repouso: 0 = baixo, 1 = alto) e <b>CPHA</b> (amostra na primeira ou na segunda borda). Isso dá os <b>modos 0 a 3</b>; o modo 0 (CPOL = 0, CPHA = 0: clock repousa em baixo, amostra na borda de subida) é o mais comum. Mestre e escravo precisam estar no mesmo modo; a folha de dados do escravo diz qual.</p>
<pre><code>#include &lt;SPI.h&gt;
const int CS = 10;
void setup() { pinMode(CS, OUTPUT); digitalWrite(CS, HIGH); SPI.begin(); }
byte lerRegistrador(byte reg) {
  SPI.beginTransaction(SPISettings(1000000, MSBFIRST, SPI_MODE0)); // 1 MHz, modo 0
  digitalWrite(CS, LOW);                  // seleciona o escravo
  SPI.transfer(reg);                      // envia o comando (e recebe um byte ignorado)
  byte valor = SPI.transfer(0x00);        // envia byte "vazio" para receber a resposta
  digitalWrite(CS, HIGH);                 // libera
  SPI.endTransaction();
  return valor;
}</code></pre>
<div class="box-pegadinha">Em SPI, <b>para receber é preciso enviar</b>: o mestre só gera clock quando transmite, então manda bytes "vazios" (0x00 ou 0xFF) para ler a resposta. E como não há ACK, o mestre <b>não sabe</b> se existe alguém do outro lado: um escravo desligado devolve 0x00 ou 0xFF sem erro nenhum.</div>

<h3>A comparação que cai na prova</h3>
<div class="tabela-rolavel"><table>
<tr><th></th><th>UART</th><th>I2C</th><th>SPI</th></tr>
<tr><td>Sincronismo</td><td>Assíncrona (baud combinado)</td><td>Síncrona (SCL)</td><td>Síncrona (SCK)</td></tr>
<tr><td>Fios (além do GND)</td><td>2 (TX, RX)</td><td>2 (SDA, SCL)</td><td>3 + 1 CS por escravo</td></tr>
<tr><td>Duplex</td><td>Full</td><td>Half</td><td>Full</td></tr>
<tr><td>Topologia</td><td>Ponto a ponto (2 dispositivos)</td><td>Barramento, endereço de 7 bits</td><td>Barramento, seleção por CS</td></tr>
<tr><td>Confirmação</td><td>Não (paridade opcional detecta erro)</td><td>ACK/NACK a cada byte</td><td>Não</td></tr>
<tr><td>Velocidade típica</td><td>9600 a 115200 bps (até alguns Mbps)</td><td>100 kHz / 400 kHz / 1 MHz</td><td>MHz a dezenas de MHz</td></tr>
<tr><td>Bom para</td><td>Console, PC ↔ placa, GPS, módulos</td><td>Muitos sensores lentos com poucos pinos</td><td>Rápido: cartão SD, display, rádio (nRF24), memória flash</td></tr>
</table></div>

<div class="box-dica">Para decidir: precisa falar com o computador ou outra placa? <b>UART</b>. Muitos sensores e poucos pinos livres? <b>I2C</b>. Muitos dados por segundo (tela, SD, rádio) e pinos sobrando? <b>SPI</b>.</div>

<div class="box-projeto">O módulo do TAPI pode usar os três: UART (via USB) para receber a rotina do computador, SPI para o nRF24L01 que fala com as peças, e I2C para um relógio de tempo real ou um display que mostra o passo atual. Na pulseira, o sensor de distância costuma ser I2C e o rádio BLE muitas vezes já está dentro do próprio microcontrolador.</div>
`
});

window.DATA.embarcados.resumos.push({
  id: 'emb-r-s07-async', semana: 7, topico: 'Promises, async/await e event loop', titulo: 'Promises, async/await e o event loop do JavaScript',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo da semana 7. Não há slides desta matéria. É a base de JavaScript que a Web Serial e a Web Bluetooth usam o tempo todo.</div>

<p><b>A intuição.</b> O JavaScript de uma página roda numa <b>thread só</b>. Se uma linha ficasse parada esperando a porta serial, a página inteira congelaria (nada de clique, nada de animação). A saída é parecida com a do <code>millis()</code> no Arduino: <b>não esperar parado</b>. Quem pede algo demorado recebe na hora um "vale" (a <b>Promise</b>) e o código segue; quando o resultado fica pronto, o <b>event loop</b> chama a continuação.</p>

<h3>1. Promise</h3>
<div class="box-def">Uma <b>Promise</b> representa um valor que vai existir no futuro. Está em um de três estados: <b>pendente</b> (<i>pending</i>), <b>resolvida</b> (<i>fulfilled</i>, com um valor) ou <b>rejeitada</b> (<i>rejected</i>, com um erro). Depois de resolvida ou rejeitada, não muda mais.</div>
<pre><code>navigator.serial.requestPort()
  .then(port =&gt; port.open({ baudRate: 9600 }).then(() =&gt; port))
  .then(port =&gt; console.log('aberta', port))
  .catch(err =&gt; console.error('falhou:', err));   // qualquer rejeição da cadeia cai aqui</code></pre>

<h3>2. async/await: o mesmo, com cara de código sequencial</h3>
<ul>
  <li>Uma função <code>async</code> <b>sempre devolve uma Promise</b>.</li>
  <li><code>await p</code> <b>suspende só aquela função</b> até <code>p</code> resolver e devolve o valor; se <code>p</code> rejeitar, o <code>await</code> lança o erro, que se captura com <code>try/catch</code>.</li>
  <li>Enquanto a função está suspensa, a thread fica livre para o resto da página.</li>
</ul>
<pre><code>async function conectar() {
  try {
    const port = await navigator.serial.requestPort();
    await port.open({ baudRate: 9600 });
    return port;                      // a Promise de conectar() resolve com port
  } catch (err) {
    console.error('falhou:', err);    // ex.: usuário fechou o seletor
  }
}</code></pre>

<h3>3. O event loop</h3>
<p>O motor JavaScript executa o código até a <b>pilha de chamadas</b> esvaziar. Aí consulta as filas:</p>
<ol class="passos">
  <li><b>Microtarefas</b>: continuações de Promises (<code>.then</code>, o que vem depois de um <code>await</code>). São executadas <b>todas</b>, até a fila esvaziar.</li>
  <li><b>Tarefas</b> (macrotarefas): <code>setTimeout</code>, eventos de clique, mensagens. Executa <b>uma</b>, depois volta a esvaziar as microtarefas, e assim por diante (com a renderização da página entre elas).</li>
</ol>

<div class="box-exemplo" data-titulo="Qual a ordem impressa?">
<pre><code>console.log('A');
setTimeout(() =&gt; console.log('B'), 0);
Promise.resolve().then(() =&gt; console.log('C'));
console.log('D');</code></pre>
<p>Saída: <b>A D C B</b>. O código síncrono (A, D) roda primeiro; depois a microtarefa (C); por último a tarefa do <code>setTimeout</code> (B), mesmo com 0 ms.</p>
<pre><code>async function f() { console.log(1); await null; console.log(2); }
f();
console.log(3);</code></pre>
<p>Saída: <b>1 3 2</b>. A função <code>async</code> roda <b>sincronamente até o primeiro await</b>; o que vem depois vira microtarefa.</p>
</div>

<div class="box-pegadinha" data-titulo="Pegadinhas">
<ul>
  <li>Esquecer o <code>await</code>: <code>const port = navigator.serial.requestPort();</code> guarda a <b>Promise</b>, não a porta; <code>port.open</code> não existe nela.</li>
  <li><code>await</code> só pode ser usado dentro de função <code>async</code> (ou no nível de cima de um módulo ES).</li>
  <li><code>setTimeout(f, 0)</code> não executa "agora": executa depois do código atual e de todas as microtarefas pendentes.</li>
  <li>Um laço <b>síncrono</b> pesado (<code>while</code> sem <code>await</code> fazendo conta por 5 s) congela a página, Promise nenhuma salva. O <code>while (true)</code> da Web Serial só funciona porque tem <code>await reader.read()</code> dentro.</li>
  <li>Promises independentes podem esperar juntas: <code>await Promise.all([a(), b()])</code> é mais rápido que <code>await a(); await b();</code> quando uma não depende da outra.</li>
</ul>
</div>

<div class="box-dica">Paralelo com o embarcado: o <code>loop()</code> com <code>millis()</code> e máquina de estados é um "event loop" feito à mão. Nos dois casos, a regra é a mesma: <b>quem espera não pode prender a única thread</b>. É a mesma moral do Caso 1 do piloto (S03).</div>
`
});

// ===================== RESUMOS · SEMANA 8 (opcional) =====================
window.DATA.embarcados.resumos.push({
  id: 'emb-r-s08-ble', semana: 8, topico: 'BLE', titulo: 'Bluetooth Low Energy: GAP, GATT, ArduinoBLE e Web Bluetooth',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo opcional da semana 8. Não há slides desta matéria. É o rádio da ponderada da pulseira sensorial (logs por BLE para um app).</div>

<p><b>A intuição.</b> O BLE foi desenhado para dispositivos que vivem de bateria e mandam <b>pouco dado, de vez em quando</b>. Em vez de um "cano" de bytes como a serial, o BLE organiza o dispositivo como uma <b>pequena tabela de valores</b> com nomes (UUIDs): "nível de bateria", "batimentos", "último log". Quem se conecta lê, escreve ou pede para ser avisado quando um valor muda.</p>

<h3>1. GAP × GATT: antes e depois da conexão</h3>
<div class="tabela-rolavel"><table>
<tr><th></th><th>GAP (<i>Generic Access Profile</i>)</th><th>GATT (<i>Generic Attribute Profile</i>)</th></tr>
<tr><td>Cuida de</td><td>Ser encontrado e conectar: <b>anúncio</b> (<i>advertising</i>), varredura (<i>scan</i>), conexão</td><td>Organizar e trocar os <b>dados</b> depois de conectado</td></tr>
<tr><td>Papéis</td><td><b>Periférico</b>: anuncia e aceita conexão (a pulseira). <b>Central</b>: varre e inicia a conexão (o celular, o notebook).</td><td><b>Servidor</b>: guarda os atributos (normalmente o periférico). <b>Cliente</b>: lê e escreve neles (normalmente o central).</td></tr>
</table></div>

<h3>2. A hierarquia do GATT</h3>
<ul>
  <li><b>Perfil</b> → um ou mais <b>serviços</b> → cada serviço com uma ou mais <b>características</b> → cada característica com um <b>valor</b>, <b>propriedades</b> e, às vezes, <b>descritores</b>.</li>
  <li><b>UUID</b>: identifica serviços e características. UUIDs de <b>16 bits</b> são padronizados pelo Bluetooth SIG (ex.: serviço de bateria 0x180F, característica "nível de bateria" 0x2A19). Para dados próprios, use um UUID de <b>128 bits</b> gerado por você.</li>
  <li><b>Propriedades</b> de uma característica:
    <ul>
      <li><b>read</b>: o cliente pede o valor quando quer;</li>
      <li><b>write</b> (com resposta) e <b>write without response</b>: o cliente envia um valor (ex.: um comando);</li>
      <li><b>notify</b>: o servidor <b>empurra</b> o valor novo sempre que ele muda, sem o cliente perguntar (sem confirmação);</li>
      <li><b>indicate</b>: como notify, mas o cliente confirma o recebimento.</li>
    </ul></li>
  <li>Para receber notificações, o cliente as <b>habilita</b> escrevendo no descritor CCCD (0x2902) da característica. As bibliotecas fazem isso por você (<code>startNotifications()</code>).</li>
</ul>

<h3>3. Lado da placa: ArduinoBLE</h3>
<pre><code>#include &lt;ArduinoBLE.h&gt;
BLEService servicoLog("19b10000-e8f2-537e-4f6c-d104768a1214");
BLEStringCharacteristic caracLog("19b10001-e8f2-537e-4f6c-d104768a1214",
                                 BLERead | BLENotify, 20);   // até 20 bytes
unsigned long ultimo = 0;

void setup() {
  if (!BLE.begin()) while (true);          // rádio não iniciou
  BLE.setLocalName("Pulseira");
  BLE.setAdvertisedService(servicoLog);
  servicoLog.addCharacteristic(caracLog);
  BLE.addService(servicoLog);
  BLE.advertise();                         // GAP: começa a anunciar
}

void loop() {
  BLE.poll();                              // atende eventos do BLE sem bloquear
  if (BLE.connected() &amp;&amp; millis() - ultimo &gt;= 1000) {
    ultimo = millis();
    caracLog.writeValue("dist=123");       // com notify: vai para o central
  }
  // ... o laço de 10 ms do sensor continua aqui
}</code></pre>

<h3>4. Lado do navegador: Web Bluetooth</h3>
<pre><code>const SERVICO = '19b10000-e8f2-537e-4f6c-d104768a1214';
const CARAC   = '19b10001-e8f2-537e-4f6c-d104768a1214';

botao.addEventListener('click', async () =&gt; {           // precisa de gesto do usuário
  const device  = await navigator.bluetooth.requestDevice({ filters: [{ services: [SERVICO] }] });
  const server  = await device.gatt.connect();           // conexão (GAP) e cliente GATT
  const servico = await server.getPrimaryService(SERVICO);
  const carac   = await servico.getCharacteristic(CARAC);
  carac.addEventListener('characteristicvaluechanged', (e) =&gt; {
    const texto = new TextDecoder().decode(e.target.value);   // value é um DataView
    mostrarLog(texto);
  });
  await carac.startNotifications();                      // habilita o notify (CCCD)
});</code></pre>

<div class="box-pegadinha" data-titulo="Pegadinhas do BLE">
<ul>
  <li>A Web Bluetooth tem as mesmas exigências da Web Serial: <b>contexto seguro</b>, <b>gesto do usuário</b> e navegador Chromium. O serviço precisa estar nos <code>filters</code> ou em <code>optionalServices</code>, senão o acesso é negado. Escreva os UUIDs de 128 bits em <b>minúsculas</b>.</li>
  <li>Com o MTU padrão do BLE, cabem só <b>20 bytes</b> de dado por notificação. Logs maiores precisam ser quebrados (ou o MTU negociado para cima).</li>
  <li><b>notify</b> não tem confirmação: num enlace ruim, uma notificação pode se perder. Se cada log importa, use <b>indicate</b> ou numere os logs.</li>
  <li>Periférico/central é papel do <b>GAP</b>; servidor/cliente é papel do <b>GATT</b>. Normalmente coincidem (periférico = servidor), mas são conceitos diferentes.</li>
  <li>BLE não é o Bluetooth "clássico" dos fones de ouvido: são protocolos diferentes, e um não conversa com o outro.</li>
</ul>
</div>

<div class="box-projeto">Na pulseira, o laço de 10 ms (sensor → decisão → vibração) é o que tem prazo. O log por BLE é secundário: enviar 1 notificação por segundo com um resumo, via <code>BLE.poll()</code> sem bloquear, protege o prazo de 5 ms por amostra. Mandar um log a cada amostra (100 por segundo) congestiona o enlace e o processador sem ganho para o usuário.</div>
`
});

window.DATA.embarcados.resumos.push({
  id: 'emb-r-s08-mqtt', semana: 8, topico: 'MQTT e WebSockets', titulo: 'MQTT, MQTT × HTTP e WebSockets',
  fonte: 'autoestudo',
  html: `
<div class="box-fonte">Conteúdo do autoestudo opcional da semana 8. Não há slides desta matéria; os detalhes seguem a especificação MQTT (versões 3.1.1 e 5).</div>

<p><b>A intuição.</b> Imagine um quadro de avisos com assuntos (<b>tópicos</b>). Quem tem uma notícia <b>publica</b> no assunto; quem se interessa por um assunto <b>assina</b> e recebe tudo o que for publicado ali. Quem publica não sabe quem lê, e quem lê não sabe quem publicou. O quadro é o <b>broker</b>. Esse é o modelo <b>publish/subscribe</b> do MQTT, protocolo leve feito para dispositivos pequenos em redes ruins.</p>

<h3>1. Peças do MQTT</h3>
<ul>
  <li><b>Broker</b>: servidor que recebe as publicações e entrega aos assinantes (ex.: Mosquitto). Todos os clientes mantêm uma conexão TCP aberta com ele (porta 1883; 8883 com TLS).</li>
  <li><b>Cliente</b>: qualquer um que publica e/ou assina (o módulo, o celular do cuidador, um painel web).</li>
  <li><b>Tópico</b>: texto hierárquico separado por <code>/</code>, ex.: <code>tapi/casa42/modulo1/alerta</code>. Não precisa ser criado antes.</li>
</ul>

<h3>2. Curingas (só na assinatura)</h3>
<div class="tabela-rolavel"><table>
<tr><th>Assinatura</th><th>Casa com</th><th>Não casa com</th></tr>
<tr><td><code>tapi/+/modulo1/alerta</code></td><td><code>tapi/casa42/modulo1/alerta</code></td><td><code>tapi/casa42/sala/modulo1/alerta</code> (<b>+</b> vale exatamente <b>um</b> nível)</td></tr>
<tr><td><code>tapi/casa42/#</code></td><td><code>tapi/casa42</code>, <code>tapi/casa42/modulo1/alerta</code>, qualquer coisa abaixo</td><td><code>tapi/casa43/modulo1</code></td></tr>
<tr><td><code>tapi/#/alerta</code></td><td colspan="2"><b>inválida</b>: <code>#</code> precisa ser o último nível</td></tr>
</table></div>

<h3>3. QoS: quanta garantia de entrega</h3>
<div class="tabela-rolavel"><table>
<tr><th>QoS</th><th>Garantia</th><th>Como</th><th>Risco</th></tr>
<tr><td><b>0</b></td><td>no máximo uma vez</td><td>envia e esquece</td><td>pode perder</td></tr>
<tr><td><b>1</b></td><td>pelo menos uma vez</td><td>PUBLISH → PUBACK; sem PUBACK, reenvia</td><td>pode <b>duplicar</b></td></tr>
<tr><td><b>2</b></td><td>exatamente uma vez</td><td>PUBLISH → PUBREC → PUBREL → PUBCOMP (4 mensagens)</td><td>mais lento e pesado</td></tr>
</table></div>
<p>O QoS vale <b>por trecho</b>: publicador → broker e broker → assinante. O assinante recebe no <b>menor</b> entre o QoS da publicação e o QoS da sua assinatura.</p>

<h3>4. Retain e Last Will</h3>
<ul>
  <li><b>retain</b>: o broker guarda a última mensagem "retida" de cada tópico e a entrega <b>imediatamente</b> a quem assinar depois. Ótimo para estado: <code>tapi/casa42/modulo1/status = online</code>.</li>
  <li><b>Last Will and Testament</b> (LWT): na conexão, o cliente deixa com o broker uma mensagem-testamento. Se o cliente <b>cair sem se despedir</b> (bateria, rede, travamento detectado pelo keep-alive), o broker publica o testamento. Se ele desconectar normalmente (DISCONNECT), o testamento é descartado.</li>
</ul>

<h3>5. MQTT × HTTP</h3>
<div class="tabela-rolavel"><table>
<tr><th></th><th>HTTP</th><th>MQTT</th></tr>
<tr><td>Modelo</td><td>requisição/resposta, cliente-servidor</td><td>publish/subscribe via broker</td></tr>
<tr><td>Quem inicia</td><td>sempre o cliente; para "receber novidades", precisa perguntar de tempos em tempos (<i>polling</i>)</td><td>o broker <b>empurra</b> a mensagem ao assinante assim que chega</td></tr>
<tr><td>Conexão</td><td>curta (ou reaproveitada), cabeçalhos de texto grandes</td><td>persistente, cabeçalho fixo de 2 bytes</td></tr>
<tr><td>Acoplamento</td><td>cliente precisa saber o endereço do servidor</td><td>publicador e assinante só conhecem o broker e o tópico</td></tr>
<tr><td>Bom para</td><td>APIs, páginas, consultas pontuais</td><td>telemetria, alertas, muitos dispositivos pequenos</td></tr>
</table></div>

<h3>6. WebSockets</h3>
<p>O navegador não abre conexões TCP cruas, então não fala MQTT "puro". O <b>WebSocket</b> resolve: começa como uma requisição HTTP com cabeçalho <code>Upgrade: websocket</code>; o servidor responde <code>101 Switching Protocols</code> e, a partir daí, a mesma conexão TCP vira um canal <b>full-duplex persistente</b> em que os dois lados mandam mensagens quando quiserem (<code>ws://</code>, ou <code>wss://</code> com TLS). Brokers MQTT costumam aceitar <b>MQTT sobre WebSocket</b>, e é assim que um painel web assina tópicos.</p>
<pre><code>const ws = new WebSocket('wss://exemplo.org/painel');
ws.onopen    = () =&gt; ws.send('ola');
ws.onmessage = (e) =&gt; console.log('chegou:', e.data);</code></pre>

<div class="box-pegadinha" data-titulo="Pegadinhas">
<ul>
  <li>QoS 1 <b>não</b> é "exatamente uma vez": duplicatas acontecem; o assinante precisa tolerá-las (ex.: mensagem com identificador ou horário).</li>
  <li><code>+</code> é um nível; <code>#</code> são vários níveis (inclusive zero) e só no fim.</li>
  <li>O LWT não dispara numa desconexão educada.</li>
  <li>WebSocket não é MQTT: WebSocket é o <b>transporte</b> (canal bidirecional); MQTT é o <b>protocolo de mensagens</b> que pode viajar dentro dele.</li>
</ul>
</div>

<div class="box-projeto">Revisitando o piloto do TAPI (S03): o aviso ao cuidador no Caso 1 travou o laço porque o módulo "tentava enviar até a rede voltar". Com MQTT, o aviso vai com <b>QoS 1</b> (chega mesmo com a rede instável; duplicata é aceitável), leva o <b>horário</b> no conteúdo, e o envio é feito sem bloquear o botão. Um <b>LWT</b> em <code>tapi/casa42/modulo1/status</code> avisa o cuidador se o módulo sair do ar. E o Caso 3 (alerta falso às 3h) lembra que o broker precisa de autenticação e TLS: tópico aberto é tópico que qualquer um publica.</div>
`
});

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

    { titulo: 'Montando a linha até o \\n',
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
window.DATA.embarcados.questoes.push(
{ id: 'emb-q01', semana: 1, topico: 'Qualidade do repositório', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Uma equipe vai entregar o repositório público do módulo de controle do TAPI. O firmware conecta no Wi-Fi da casa e num broker MQTT, e uma página web conversa com a placa pela serial. Antes da entrega, a equipe discute quatro decisões:</p>
<p>I. Como o repositório é público no GitHub, não é preciso incluir um arquivo LICENSE: qualquer pessoa já pode reutilizar o código livremente.<br>
II. O arquivo <code>arduino_secrets.h</code>, com a senha do Wi-Fi e do broker, deve entrar no <code>.gitignore</code>, e um <code>arduino_secrets.example.h</code> com valores falsos deve ser versionado.<br>
III. As pastas <code>.pio/</code> e <code>build/</code>, com os binários gerados, devem ser versionadas para garantir que todos usem o mesmo firmware.<br>
IV. O README deve documentar o baud rate e o formato das mensagens trocadas pela serial, além dos passos para compilar e gravar.</p>
<p>São decisões corretas apenas as afirmativas:</p>`,
  alternativas: ['I e III.', 'II e IV.', 'II, III e IV.', 'I, II e IV.', 'IV.'],
  correta: 1,
  comentarios: [
    'Erradas as duas. Público não é o mesmo que licenciado (sem licença, os direitos ficam todos com o autor), e binário gerado não deve ir para o histórico.',
    'Correta. Segredos ficam fora do git com um exemplo versionado (II), e o README documenta o protocolo e como rodar (IV).',
    'A III está errada: binários são gerados pelo build; o que garante reprodutibilidade é versionar o código e as dependências (platformio.ini, versões de bibliotecas) e anexar binários às versões publicadas, não ao histórico.',
    'A I está errada: sem LICENSE, ninguém tem permissão legal de reutilizar o código, mesmo vendo-o publicamente.',
    'Incompleta: a II também está correta. Versionar a senha do Wi-Fi e do broker expõe credenciais para qualquer um.'
  ],
  comentario: 'O teste de um bom repositório é alguém de fora conseguir montar, gravar e usar sem perguntar nada, sem que segredos vazem.' },

{ id: 'emb-q02', semana: 1, topico: 'Qualidade do repositório', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O firmware do módulo está na versão <b>1.4.2</b> (versionamento semântico MAIOR.MENOR.CORREÇÃO). A próxima versão muda o protocolo serial: o comando <code>PASSO 2</code> passa a ser <code>P 2</code>, e a página web da versão anterior deixa de conseguir controlar o módulo. Nenhuma outra mudança foi feita.</p>
<p>Seguindo o versionamento semântico, a nova versão deve ser:</p>`,
  alternativas: ['1.4.3, porque é uma mudança pequena de texto no protocolo.', '2.0.0, porque a mudança quebra a compatibilidade com quem usava o protocolo antigo.', '1.5.0, porque acrescenta uma funcionalidade nova ao firmware.', '1.4.2 com uma nova tag no git, porque o número só muda quando há correção de bug.', '2.4.2, porque só o número maior muda e os demais se mantêm.'],
  correta: 1,
  comentarios: [
    'O tamanho da mudança no código não importa: o que define o número é a compatibilidade. Um comando renomeado quebra os clientes antigos.',
    'Correta. Mudança incompatível na interface pública (aqui, o protocolo serial) incrementa a MAIOR e zera MENOR e CORREÇÃO: 2.0.0.',
    'A MENOR sobe para acréscimos compatíveis (um comando novo, mantendo os antigos). Aqui o comando antigo deixou de funcionar.',
    'Cada versão gravada precisa de número novo; reusar 1.4.2 impede saber qual firmware está numa placa.',
    'Ao incrementar a MAIOR, MENOR e CORREÇÃO voltam a zero.'
  ],
  comentario: 'SemVer: MAIOR quebra compatibilidade, MENOR acrescenta de forma compatível, CORREÇÃO conserta sem mudar a interface.' }
);

// ===================== QUESTÕES · SEMANA 4 =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-q03', semana: 4, topico: 'UART', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um Arduino configurado com <code>Serial.begin(9600)</code> (8N1) executa:</p>
<pre><code>Serial.println("TEMP=23.5");</code></pre>
<p>Quanto tempo, aproximadamente, a UART leva para transmitir tudo o que essa linha envia?</p>`,
  alternativas: ['1,15 ms', '9,2 ms', '9,4 ms', '10,4 ms', '11,5 ms'],
  correta: 4,
  comentarios: [
    'Dividiu o número de bytes (11) pelo baud rate, esquecendo que cada byte ocupa vários bits na linha.',
    'Usou 8 bits por byte (88 ÷ 9600). Em 8N1 o quadro tem 10 bits: start + 8 dados + stop.',
    'Contou só os 9 caracteres de "TEMP=23.5", esquecendo que println acrescenta \\r\\n.',
    'Contou 10 bytes: lembrou do \\n, mas esqueceu do \\r que o println também envia.',
    'Correta. "TEMP=23.5" (9 bytes) + \\r\\n = 11 bytes × 10 bits = 110 bits; 110 ÷ 9600 ≈ 11,5 ms.'
  ],
  comentario: 'Tempo = bytes × bits por quadro ÷ baud. Em 8N1 são 10 bits por byte, e println envia \\r\\n no fim.' },

{ id: 'emb-q04', semana: 4, topico: 'UART', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Na pulseira sensorial, o microcontrolador envia para um módulo de rádio, pela UART em 8N1, uma linha de texto de <b>20 bytes</b> (já com o <code>\\n</code>) para cada amostra do sensor de distância. O sensor é lido a <b>100 Hz</b>. As taxas disponíveis no módulo de rádio são 14400, 19200, 28800, 38400 e 57600 bps.</p>
<p>Qual é a <b>menor</b> taxa que dá conta do fluxo, sem acumular atraso?</p>`,
  alternativas: ['14400 bps', '19200 bps', '28800 bps', '38400 bps', '57600 bps'],
  correta: 2,
  comentarios: [
    'Insuficiente: 14400 bps em 8N1 transmitem 1440 bytes/s, menos que os 2000 bytes/s necessários.',
    'Erro clássico: 20 × 100 × 8 = 16 000 bps parece caber em 19200, mas cada byte ocupa 10 bits na linha (start + 8 + stop). São 20 000 bps, e 19200 bps só levam 1920 bytes/s.',
    'Correta. São 20 bytes × 100/s = 2000 bytes/s × 10 bits = 20 000 bps. 28800 bps em 8N1 levam 2880 bytes/s, a menor opção que supera 2000.',
    'Funciona, mas não é a menor: 28800 bps já bastam.',
    'Funciona com bastante folga, mas não é a menor taxa que atende.'
  ],
  comentario: 'Converta a necessidade para bits na linha (bytes/s × 10 em 8N1) e compare com o baud rate.' },

{ id: 'emb-q05', semana: 4, topico: 'UART', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um analisador lógico ligado ao pino TX de um Arduino (<code>Serial.begin(9600)</code>, configuração padrão 8N1) captura a transmissão do caractere <code>'K'</code>, cujo código ASCII é <b>0x4B</b> (0100 1011 em binário). A linha estava em repouso antes e volta ao repouso depois.</p>
<p>Qual sequência de níveis, <b>na ordem em que aparecem no tempo</b>, corresponde ao quadro desse caractere?</p>`,
  alternativas: ['0 · 01001011 · 1', '1 · 11010010 · 0', '0 · 11010010 · 1', '0 · 11010010 · 0 · 1', '11010010'],
  correta: 2,
  comentarios: [
    'Mandou o byte do bit mais significativo para o menos. Na UART os dados saem LSB primeiro; quem manda MSB primeiro é o I2C (e o SPI na configuração mais comum).',
    'Inverteu start e stop. A linha repousa em 1; o start bit é 0 (cria a descida que sincroniza) e o stop bit é 1.',
    'Correta. Start bit 0; dados do LSB ao MSB: 0x4B = 0100 1011 → b0..b7 = 1 1 0 1 0 0 1 0; stop bit 1. Total de 10 bits.',
    'Esse é um quadro 8E1: o 0 extra seria um bit de paridade par (0x4B tem quatro 1s). Em 8N1 não há paridade.',
    'Faltam o start bit e o stop bit; sem eles o receptor não tem como saber onde o byte começa.'
  ],
  comentario: 'Quadro 8N1: repouso em 1 → start (0) → 8 bits LSB primeiro → stop (1).' },

{ id: 'emb-q06', semana: 4, topico: 'Serial no Arduino', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Uma página manda comandos para o módulo terminando cada linha com <code>"\\r\\n"</code>. O firmware é:</p>
<pre><code>void loop() {
  if (Serial.available() &gt; 0) {
    String cmd = Serial.readStringUntil('\\n');
    if (cmd == "LED ON")  digitalWrite(LED, HIGH);
    if (cmd == "LED OFF") digitalWrite(LED, LOW);
  }
}</code></pre>
<p>A página envia <code>"LED ON\\r\\n"</code>, o baud rate está certo nos dois lados, mas o LED nunca acende. Qual a causa?</p>`,
  alternativas: [
    '<code>Serial.available()</code> só fica maior que zero depois que a linha inteira chegou, então o <code>if</code> nunca é executado.',
    '<code>readStringUntil</code> devolve a string incluindo o <code>\\n</code>, e por isso a comparação com <code>"LED ON"</code> falha.',
    'Strings do tipo <code>String</code> não podem ser comparadas com <code>==</code> no Arduino; é preciso usar <code>strcmp</code>.',
    '<code>readStringUntil</code> descarta o <code>\\n</code>, mas o <code>\\r</code> fica: <code>cmd</code> vale <code>"LED ON\\r"</code>, e a comparação falha. Um <code>cmd.trim()</code> antes do <code>if</code> resolve.',
    'O buffer de recepção de 64 bytes enche com o <code>\\r</code> e descarta o resto da mensagem.'
  ],
  correta: 3,
  comentarios: [
    'available() devolve quantos bytes já chegaram, a partir do primeiro byte; não espera a linha inteira. (Por isso readStringUntil pode bloquear esperando o resto.)',
    'O terminador passado para readStringUntil é consumido e descartado; ele não aparece na String devolvida.',
    'A classe String do Arduino sobrecarrega o operador ==, então a comparação funciona. strcmp é para vetores de char.',
    'Correta. O \\r (0x0D) vem antes do \\n e não é o terminador, então fica no fim da String. trim() remove espaços e \\r\\n das pontas (e altera a própria String).',
    'Uma mensagem de 8 bytes não chega perto de encher o buffer de 64 bytes; o \\r é só mais um byte.'
  ],
  comentario: 'println e muitos terminais mandam \\r\\n. Quem lê até \\n precisa descartar o \\r.' },

{ id: 'emb-q07', semana: 4, topico: 'delay() × millis()', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Um aluno explica por que o módulo do TAPI perde apertos de botão quando usa <code>delay(500)</code> para piscar o LED:</p>
<p><b>I.</b> Durante um <code>delay(1000)</code>, a função <code>millis()</code> para de avançar, e por isso o tempo do alerta de 60 s fica atrasado.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> A função <code>delay()</code> desabilita as interrupções do microcontrolador enquanto espera.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 4,
  comentarios: [
    'As duas asserções são falsas, então não há como II justificar I.',
    'As duas asserções são falsas.',
    'A I é falsa: millis() é atualizado por uma interrupção de timer e continua contando durante o delay.',
    'A II é falsa: delay() não desliga interrupções; ele só mantém o seu código preso num laço de espera. Se desligasse, millis() e a recepção serial parariam.',
    'Correta. As duas são falsas. O problema do delay() não é o relógio parar, é o loop() ficar preso: o botão não é lido durante a espera.'
  ],
  comentario: 'delay() bloqueia o seu código, não o hardware: interrupções, millis() e a recepção serial seguem funcionando.' },

{ id: 'emb-q08', semana: 4, topico: 'delay() × millis()', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>O módulo do TAPI fica ligado na tomada por meses. Para disparar o alerta forte 60 s depois do início do passo, duas versões foram propostas (<code>inicio</code> e <code>millis()</code> são <code>unsigned long</code> de 32 bits):</p>
<pre><code>// Versão A
if (millis() &gt;= inicio + 60000UL) alertaForte();

// Versão B
if (millis() - inicio &gt;= 60000UL) alertaForte();</code></pre>
<p>Sobre as duas versões, é correto afirmar:</p>`,
  alternativas: [
    'São equivalentes em qualquer situação, pois uma é a outra com o termo <code>inicio</code> passado para o outro lado da desigualdade.',
    'A versão A é a segura: na B, quando <code>millis()</code> volta a zero, a subtração fica negativa e o alerta nunca dispara.',
    'As duas falham depois de cerca de 49,7 dias, quando o contador de 32 bits dá a volta; a única solução é reiniciar a placa periodicamente.',
    'A versão A só falha se <code>inicio</code> for declarado como <code>int</code>; com <code>unsigned long</code>, as duas são corretas.',
    'A versão B é a segura: com aritmética sem sinal, a subtração dá o tempo decorrido correto mesmo quando o contador dá a volta (≈ 49,7 dias); na A, <code>inicio + 60000</code> pode estourar e o alerta dispara antes da hora.'
  ],
  correta: 4,
  comentarios: [
    'Seriam equivalentes com números inteiros sem limite. Com 32 bits sem sinal, a soma pode dar a volta, e a passagem de termo muda o resultado.',
    'Em aritmética sem sinal não há resultado negativo: a subtração é feita módulo 2³², e isso dá exatamente o tempo decorrido mesmo após a volta.',
    'Só a versão A falha. A B continua correta através da volta do contador; não é preciso reiniciar nada.',
    'Mesmo com unsigned long a versão A falha: se inicio estiver a menos de 60 s da volta (perto de 2³² ms), inicio + 60000 vira um número pequeno e a condição fica verdadeira imediatamente.',
    'Correta. Ex.: inicio = 2³² − 1000. Na A, inicio + 60000 dá a volta e vale 59000; millis() já é maior que isso, e o alerta dispara na hora. Na B, millis() − inicio dá os milissegundos realmente passados.'
  ],
  comentario: 'Padrão seguro com millis(): sempre "agora − início ≥ intervalo", com unsigned long.' },

{ id: 'emb-q09', semana: 4, topico: 'Web Serial API', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>A equipe testa a página que conversa com o módulo pela Web Serial no Chrome de desktop. Considere as afirmativas:</p>
<p>I. Se a página for aberta como <code>http://192.168.0.10/painel.html</code> (HTTP comum, outro computador da rede), <code>navigator.serial</code> não estará disponível, por não ser um contexto seguro.<br>
II. Desde que a página esteja em HTTPS, <code>navigator.serial.requestPort()</code> pode ser chamado automaticamente no evento <code>load</code>, sem clique do usuário.<br>
III. <code>navigator.serial.getPorts()</code> devolve as portas que o usuário já autorizou antes para aquele site, sem abrir o seletor.<br>
IV. Em <code>port.open()</code>, o <code>baudRate</code> é opcional e, se omitido, vale 9600.</p>
<p>Está correto apenas o que se afirma em:</p>`,
  alternativas: ['I.', 'I e II.', 'I e III.', 'II e IV.', 'I, III e IV.'],
  correta: 2,
  comentarios: [
    'Incompleta: a III também está correta.',
    'A II está errada: requestPort() exige gesto do usuário (um clique), mesmo em HTTPS. Chamado no load, a Promise é rejeitada.',
    'Correta. A API só existe em contexto seguro (HTTPS ou localhost), e getPorts() recupera portas já autorizadas sem novo seletor.',
    'As duas estão erradas: requestPort precisa de gesto do usuário e baudRate é obrigatório em open().',
    'A IV está errada: baudRate é obrigatório; sem ele, open() falha. E ele precisa ser igual ao Serial.begin da placa.'
  ],
  comentario: 'Requisitos da Web Serial: contexto seguro, gesto do usuário para requestPort, Chromium de desktop, baudRate obrigatório.' },

{ id: 'emb-q10', semana: 4, topico: 'Web Serial API', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>A página do TAPI deve marcar o passo como concluído quando o módulo envia <code>"BOTAO 2\\n"</code>. O laço de leitura é:</p>
<pre><code>const decoder = new TextDecoderStream();
port.readable.pipeTo(decoder.writable);
const reader = decoder.readable.getReader();
while (true) {
  const { value, done } = await reader.read();
  if (done) break;
  if (value === 'BOTAO 2\\n') marcarConcluido(2);
}</code></pre>
<p>Nos testes de bancada, funcionou. No uso real, às vezes o aperto é ignorado. A explicação mais provável é:</p>`,
  alternativas: [
    'O <code>await</code> dentro do <code>while (true)</code> congela a aba, e os eventos que chegam enquanto ela está congelada se perdem.',
    '<code>reader.read()</code> devolve pedaços de tamanho arbitrário: a linha pode chegar partida (<code>"BOT"</code> + <code>"AO 2\\n"</code>) ou junto com outra; é preciso acumular num buffer e cortar no <code>\\n</code>.',
    'O <code>TextDecoderStream</code> remove o <code>\\n</code> do fim de cada linha, então a comparação só funciona por acaso.',
    'Faltou chamar <code>reader.releaseLock()</code> depois de cada leitura; sem isso, a próxima chamada a <code>read()</code> devolve o mesmo valor.',
    'A comparação deveria ser com <code>==</code> em vez de <code>===</code>, porque <code>value</code> é um <code>Uint8Array</code>.'
  ],
  correta: 1,
  comentarios: [
    'await suspende só a função async; a aba continua respondendo. O while(true) com await dentro não congela nada.',
    'Correta. O stream não conhece mensagens, só bytes. Cada read() traz o que chegou: meia linha, uma linha e meia, várias linhas. O protocolo de linha exige um buffer que junta os pedaços e separa no \\n.',
    'O TextDecoderStream só converte bytes em texto UTF-8; não remove nem acrescenta caracteres.',
    'releaseLock() serve para liberar o stream (por exemplo, antes de fechar a porta); read() sempre devolve dados novos.',
    'Depois do TextDecoderStream, value é string, não Uint8Array; trocar === por == não muda nada aqui.'
  ],
  comentario: 'O pedaço não é a mensagem: sempre acumule e corte no delimitador.' },

{ id: 'emb-q11', semana: 4, topico: 'Web Serial API', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>A página abre a porta e mantém um laço de leitura ativo, como abaixo. Ao clicar em "Desconectar", a chamada a <code>port.close()</code> é rejeitada com erro e a porta continua aberta.</p>
<pre><code>// ao conectar
const decoder = new TextDecoderStream();
const fimDoPipe = port.readable.pipeTo(decoder.writable);
reader = decoder.readable.getReader();
lerEmLaco(reader);                 // while (true) { await reader.read() ... }

// ao desconectar
async function desconectar() {
  await port.close();
}</code></pre>
<p>Qual correção resolve o problema?</p>`,
  alternativas: [
    'Antes de fechar: <code>await reader.cancel()</code> (o laço recebe <code>done: true</code>), esperar <code>fimDoPipe</code> terminar (tratando o erro do cancelamento), liberar o leitor com <code>reader.releaseLock()</code> e só então <code>await port.close()</code>.',
    'Trocar <code>await port.close()</code> por <code>port.close()</code> sem <code>await</code>, para não esperar o laço de leitura terminar.',
    'Chamar <code>navigator.serial.requestPort()</code> de novo antes de fechar, para obter um novo objeto de porta sem leitor.',
    'Fechar a porta dentro de um <code>setTimeout(..., 0)</code>, para que o fechamento aconteça depois do <code>await reader.read()</code> pendente.',
    'Recarregar a página é a única forma de fechar uma porta que tem um leitor ativo.'
  ],
  correta: 0,
  comentarios: [
    'Correta. Enquanto um stream da porta está travado (locked) por um leitor ou por um pipe, close() falha. Cancelar o leitor encerra o laço e o pipe; liberado o lock, a porta fecha.',
    'Sem await, o erro só vira uma Promise rejeitada não tratada; a porta continua aberta do mesmo jeito.',
    'requestPort abre o seletor e devolveria o mesmo dispositivo, que continua com o stream travado; não resolve e ainda exige gesto do usuário.',
    'O read() pendente só termina quando chegam dados ou o leitor é cancelado; adiar o close() não destrava o stream.',
    'Recarregar fecha tudo à força, mas a API oferece o caminho correto: cancelar o leitor, liberar o lock e fechar.'
  ],
  comentario: 'Streams travados impedem close(). Ordem: cancelar leitor → esperar o pipe → releaseLock → close.' },

{ id: 'emb-q12', semana: 4, topico: 'UART', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um Arduino Uno (lógica de 5 V) precisa trocar mensagens pela UART com uma placa ESP32 (lógica de 3,3 V, pinos não tolerantes a 5 V). Cada placa é alimentada pelo próprio cabo USB.</p>
<p>Qual ligação é a correta?</p>`,
  alternativas: [
    'TX do Uno no TX do ESP32 e RX no RX, sem ligar os GNDs, já que cada placa tem sua própria alimentação.',
    'TX do Uno no RX do ESP32 e RX no TX, sem ligar os GNDs, para evitar laço de terra entre os dois USBs.',
    'TX do Uno no TX do ESP32, RX no RX e GND no GND, com um conversor de nível entre os TX.',
    'TX do Uno direto no RX do ESP32, RX no TX e GND no GND; os 5 V do Uno são lidos como nível alto e não fazem mal.',
    'TX do Uno no RX do ESP32 passando por um conversor de nível (ou divisor resistivo), TX do ESP32 no RX do Uno e GND no GND.'
  ],
  correta: 4,
  comentarios: [
    'Dois erros: TX com TX não comunica (os dois "falam" no mesmo fio e ninguém escuta), e sem GND comum os níveis não têm referência.',
    'O cruzamento está certo, mas sem GND comum a tensão de um lado não significa nada para o outro.',
    'O GND e o conversor estão certos, mas TX precisa ir no RX do outro lado, não no TX.',
    'O cruzamento e o GND estão certos, mas 5 V num pino de 3,3 V não tolerante pode danificar o ESP32 com o tempo ou na hora.',
    'Correta. Ligação cruzada, GND comum e adaptação de nível no sentido 5 V → 3,3 V. No sentido contrário, os 3,3 V costumam ser lidos como alto pelo Uno.'
  ],
  comentario: 'UART: TX↔RX cruzados, GND comum e atenção ao nível lógico.' },

{ id: 'emb-q13', semana: 4, topico: 'UART', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Na pulseira sensorial, o laço principal tem período de <b>10 ms</b> (sensor a 100 Hz). Um colega propõe mandar, em cada período, um log pela UART para um módulo BLE externo, configurada em <b>9600 bps, 8N1</b>.</p>
<p>Quantos bytes <b>inteiros</b> a UART consegue transmitir em cada período de 10 ms?</p>`,
  alternativas: ['9', '12', '10', '96', '960'],
  correta: 0,
  comentarios: [
    'Correta. Em 10 ms passam 9600 × 0,010 = 96 bits; com 10 bits por quadro, são 9,6 quadros, ou seja, 9 bytes inteiros.',
    'Usou 8 bits por byte (96 ÷ 8 = 12), esquecendo start e stop bits.',
    'Arredondou 9,6 para cima; o décimo byte não termina dentro do período.',
    'Esse é o número de bits que passam em 10 ms, não de bytes.',
    'Esse é o número de bytes por segundo (9600 ÷ 10), não por período de 10 ms.'
  ],
  comentario: 'Com só 9 bytes por período, um log de 20 bytes por amostra não cabe a 9600 bps: ou se aumenta o baud rate, ou se manda um resumo menos frequente.' }
);

// ===================== QUESTÕES · SEMANA 6 =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-q14', semana: 6, topico: 'nRF24L01', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>No TAPI, cada peça de roupa terá um dispositivo com LED, som e botão, e o módulo de controle falará com eles por rádio usando módulos nRF24L01. Sobre essa escolha, considere:</p>
<p>I. O microcontrolador conversa com o nRF24L01 pelo barramento SPI, além de pinos de controle como o CE.<br>
II. Um único nRF24L01 receptor pode escutar até seis endereços ao mesmo tempo, um em cada pipe.<br>
III. Para ter mais alcance, o módulo deve ser alimentado pelo pino de 5 V do Arduino Uno.<br>
IV. Com o auto-ACK habilitado, o transmissor retransmite sozinho quando não recebe a confirmação, e a função <code>write()</code> da biblioteca RF24 informa se o ACK chegou.</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: ['I e II, apenas.', 'II e III, apenas.', 'I, II e III, apenas.', 'I, II e IV, apenas.', 'I, II, III e IV.'],
  correta: 3,
  comentarios: [
    'Incompleta: a IV também está correta (Enhanced ShockBurst com auto-ACK e retransmissão automática).',
    'A III está errada, e a I (correta) ficou de fora.',
    'A III está errada: o nRF24L01 é alimentado em 3,3 V (faixa de 1,9 a 3,6 V); 5 V na alimentação danifica o módulo. Só os pinos de sinal toleram 5 V.',
    'Correta. SPI + CE (I), seis pipes de recepção (II) e auto-ACK com retransmissão, com write() devolvendo true quando o ACK chega (IV).',
    'A III está errada: alimentar o módulo em 5 V queima o rádio; tensão maior não dá mais alcance.'
  ],
  comentario: 'nRF24L01: 2,4 GHz, SPI, 3,3 V, 6 pipes, pacotes de até 32 bytes, auto-ACK.' },

{ id: 'emb-q15', semana: 6, topico: 'Sistemas ciber-físicos', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Na rotina de vestir do TAPI, a luz e o som indicam a peça; a pessoa veste e aperta o botão; o módulo avança para a próxima peça; se ela demora, o alerta escala e o cuidador é avisado pela rede.</p>
<p>Qual alternativa descreve corretamente o TAPI como <b>sistema ciber-físico</b>?</p>`,
  alternativas: [
    'É um sistema ciber-físico porque fecha um laço com o mundo físico: o botão é o sensor, o interpretador da rotina é a computação, e luz e som são atuadores que mudam o comportamento da pessoa, que por sua vez muda o que o sensor lê.',
    'É um sistema ciber-físico porque está ligado à internet para avisar o cuidador; sem a rede, seria só um sistema embarcado.',
    'Não é um sistema ciber-físico, porque seus prazos são de segundos, e sistemas ciber-físicos exigem tempo real rígido, na casa dos milissegundos.',
    'É um sistema ciber-físico em que a luz e o som são os sensores e o botão é o atuador, pois o botão age sobre o módulo.',
    'Não é um sistema ciber-físico, porque o processo físico envolvido é uma pessoa, e sistemas ciber-físicos só controlam máquinas.'
  ],
  correta: 0,
  comentarios: [
    'Correta. CPS é a integração de computação com um processo físico em malha fechada: sensor → computação → atuador → mundo → sensor.',
    'Confunde CPS com IoT. O que define um CPS é o laço com o processo físico, não a conexão com a internet (o freio ABS é CPS e não usa internet).',
    'Tempo real não é sinônimo de milissegundos, e nem todo CPS tem requisitos rígidos. O TAPI tem prazos de segundos (60 s, 120 s), e mesmo assim a previsibilidade importa.',
    'Inverteu os papéis: o botão informa o sistema (sensor); luz e som agem sobre o mundo (atuadores).',
    'Marca-passo, bomba de insulina e o próprio TAPI interagem com pessoas; o processo físico pode envolver o corpo e o comportamento humano.'
  ],
  comentario: 'Sensor, computação, atuador e o laço de realimentação com o mundo físico definem um CPS.' },

{ id: 'emb-q16', semana: 6, topico: 'Simulação de circuitos', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>A equipe testou a máquina de estados do alerta e o protocolo serial do módulo num simulador de circuitos online, com LEDs, botões e um Arduino virtuais. Tudo passou. Um integrante conclui:</p>
<p><b>I.</b> Como todos os testes passaram no simulador, está garantido que o módulo vai funcionar quando for montado na bancada.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> O simulador executa o mesmo firmware compilado que será gravado na placa real.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    'A I é falsa, então não pode ser justificada por II.',
    'A I é falsa: o simulador valida a lógica, não o hardware real.',
    'Inverteu: a I é a falsa e a II a verdadeira.',
    'Correta. II é verdadeira: o simulador roda o firmware de verdade num microcontrolador virtual. Mas I é falsa: componentes ideais escondem alimentação, nível lógico, ruído, bounce real, interferência de rádio e mau contato.',
    'A II é verdadeira: é justamente por rodar o firmware real que o simulador é útil para validar a lógica.'
  ],
  comentario: 'Simulação valida a lógica e a ligação; os problemas físicos sobram para a bancada.' },

{ id: 'emb-q17', semana: 6, topico: 'Sistemas ciber-físicos', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>A pulseira sensorial lê o sensor de distância a 100 Hz (uma amostra a cada 10 ms) e precisa processar cada amostra em no máximo 5 ms para decidir a vibração. Nos testes, o processamento leva em média 2 ms. A equipe quer também mandar logs por BLE para o app.</p>
<p>Sobre os requisitos de tempo real desse sistema, é correto afirmar:</p>`,
  alternativas: [
    'Tempo real significa executar o mais rápido possível; trocar o processador por um duas vezes mais rápido resolve qualquer violação de prazo.',
    'Como a média é de 2 ms, o sistema atende ao requisito mesmo que, raramente, uma amostra leve 12 ms.',
    'Se o envio do log BLE bloquear o laço por 20 ms, a pulseira perde amostras e viola o requisito, mesmo que o processamento de cada amostra caiba em 5 ms.',
    'O log BLE não faz parte do laço sensor → atuador, então nunca afeta o requisito de tempo real.',
    'Com 5 ms de processamento a cada 10 ms, a utilização é de 50%, o que significa que metade das amostras é descartada.'
  ],
  correta: 2,
  comentarios: [
    'Tempo real é previsibilidade com garantia sobre o pior caso, não velocidade média. Um processador mais rápido não resolve um laço que bloqueia esperando o rádio.',
    'O requisito é sobre o pior caso: uma amostra de 12 ms estoura o prazo e atrasa a amostra seguinte. A média não garante nada.',
    'Correta. O laço só roda de novo depois do envio; 20 ms de bloqueio cobrem dois períodos de 10 ms. O log precisa ser enviado sem bloquear (ou em outra tarefa) para proteger o laço.',
    'Num laço único, qualquer tarefa que bloqueie atrasa todas as outras, inclusive a leitura do sensor. É o mesmo problema do Caso 1 do piloto do TAPI.',
    'Utilização de 50% significa que o processador fica ocupado metade do tempo, não que se descartam amostras.'
  ],
  comentario: 'Em tempo real o que importa é o pior caso, e nada no laço pode bloquear além do orçamento.' }
);

// ===================== QUESTÕES · SEMANA 7 =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-q18', semana: 7, topico: 'I2C', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um sensor de movimento usado num protótipo da pulseira tem endereço I2C de 7 bits <b>0x68</b>. Ao observar o barramento com um analisador lógico durante uma <b>leitura</b> desse sensor, qual é o primeiro byte que o mestre envia depois do START?</p>`,
  alternativas: ['0x68', '0xD0', '0x69', '0xD1', '0x34'],
  correta: 3,
  comentarios: [
    'É só o endereço de 7 bits; no barramento ele vai deslocado uma posição, seguido do bit R/W.',
    'É o byte de escrita (R/W = 0). Na leitura, R/W = 1.',
    'Somou 1 ao endereço sem deslocá-lo: o R/W é o bit menos significativo do byte, depois dos 7 bits de endereço.',
    'Correta. (0x68 &lt;&lt; 1) | 1 = 1101 0001 = 0xD1.',
    'Deslocou para a direita em vez da esquerda.'
  ],
  comentario: 'Byte de endereço = endereço de 7 bits deslocado uma posição à esquerda, com o bit R/W no lugar do bit menos significativo (1 = leitura).' },

{ id: 'emb-q19', semana: 7, topico: 'I2C', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>O módulo do TAPI vai ligar um relógio de tempo real, um display e uma memória EEPROM nas mesmas duas linhas I2C.</p>
<p><b>I.</b> Vários escravos podem compartilhar as linhas SDA e SCL sem risco de curto-circuito quando dois dispositivos tentam colocar níveis diferentes na linha.</p>
<p><b>PORQUE</b></p>
<p><b>II.</b> No I2C as saídas são open-drain: os dispositivos só puxam a linha para 0 ou a soltam, e quem leva a linha para 1 é o resistor de pull-up.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    'Correta. Como ninguém força o nível alto, não existe a situação de um dispositivo forçar 1 enquanto outro força 0; o 0 simplesmente prevalece. É isso que permite o barramento compartilhado (e a arbitragem entre mestres).',
    'II é exatamente o motivo pelo qual I acontece: a justificativa é direta.',
    'A II é verdadeira: é a definição elétrica do I2C, e a falta de pull-up é um dos defeitos mais comuns.',
    'A I é verdadeira: compartilhar o barramento é a principal vantagem do I2C.',
    'As duas são verdadeiras.'
  ],
  comentario: 'Open-drain + pull-up: o 0 sempre vence, e por isso não há conflito elétrico no barramento.' },

{ id: 'emb-q20', semana: 7, topico: 'I2C', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>A cada amostra, a pulseira lê 6 bytes de um sensor I2C a partir de um registrador. A transação é: START, [endereço + W], [número do registrador], START repetido, [endereço + R], 6 bytes de dados, STOP. O barramento está a <b>100 kHz</b>.</p>
<p>Desprezando o tempo das condições de START e STOP, quanto tempo a transação ocupa o barramento?</p>`,
  alternativas: ['202,5 µs', '480 µs', '540 µs', '720 µs', '810 µs'],
  correta: 4,
  comentarios: [
    'É o tempo correto dos 81 pulsos, mas a 400 kHz, não a 100 kHz.',
    'Contou só os 6 bytes de dados e só 8 pulsos por byte (6 × 8 × 10 µs), esquecendo os bytes de endereço/registrador e o ACK.',
    'Contou o ACK (9 pulsos por byte), mas só os 6 bytes de dados; faltaram os 3 bytes de endereço e registrador.',
    'Contou os 9 bytes, mas com 8 pulsos cada; em I2C cada byte tem um 9º pulso para o ACK/NACK.',
    'Correta. São 9 bytes (endereço+W, registrador, endereço+R e 6 dados) × 9 pulsos = 81 pulsos; a 100 kHz cada pulso dura 10 µs: 810 µs, cerca de 16% do orçamento de 5 ms por amostra.'
  ],
  comentario: 'Tempo I2C ≈ (número de bytes × 9) ÷ frequência do SCL.' },

{ id: 'emb-q21', semana: 7, topico: 'SPI e comparação de barramentos', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O módulo do TAPI precisa de três ligações:</p>
<p>(1) receber a rotina compilada do computador da terapeuta pelo cabo USB da placa;<br>
(2) falar com o rádio nRF24L01 que se comunica com os dispositivos das peças;<br>
(3) ler um relógio de tempo real e escrever num pequeno display, usando apenas dois pinos, já que os demais estão ocupados.</p>
<p>A associação adequada de interface a cada ligação é, respectivamente:</p>`,
  alternativas: ['I2C, SPI e UART.', 'UART, SPI e I2C.', 'UART, I2C e SPI.', 'SPI, UART e I2C.', 'SPI, SPI e UART.'],
  correta: 1,
  comentarios: [
    'O computador fala com a placa pela UART (via conversor USB-serial), não por I2C; e o item (3), dois dispositivos em dois pinos, pede I2C, não UART (que é ponto a ponto).',
    'Correta. (1) UART, ponto a ponto com o PC via USB-serial; (2) SPI, que é a interface do nRF24L01; (3) I2C, que liga vários dispositivos com só SDA e SCL.',
    'O nRF24L01 usa SPI, não I2C; e SPI precisaria de pelo menos 4 pinos (SCK, MOSI, MISO e um CS por escravo) para o item (3).',
    'O PC não fala SPI com a placa, e o rádio não usa UART.',
    'SPI com dois escravos exigiria pelo menos 5 fios, e a UART é ponto a ponto, não serve para dois dispositivos em dois pinos.'
  ],
  comentario: 'UART para PC/placa, SPI para periféricos rápidos como rádio e SD, I2C para vários dispositivos lentos em dois fios.' },

{ id: 'emb-q22', semana: 7, topico: 'SPI e comparação de barramentos', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Sobre o barramento SPI, considere:</p>
<p>I. É full-duplex: a cada pulso de SCK, um bit vai do mestre ao escravo pelo MOSI e outro volta pelo MISO.<br>
II. Para acrescentar um terceiro escravo, basta configurá-lo com um endereço diferente, sem novos fios, como no I2C.<br>
III. Como o SPI não tem ACK, um escravo desconectado pode devolver 0xFF ou 0x00 sem que o mestre perceba erro algum.<br>
IV. Mestre e escravo precisam usar o mesmo modo de clock (CPOL e CPHA), indicado na folha de dados do escravo.</p>
<p>É correto o que se afirma em:</p>`,
  alternativas: ['I e III, apenas.', 'II e IV, apenas.', 'I, II e III, apenas.', 'I e IV, apenas.', 'I, III e IV, apenas.'],
  correta: 4,
  comentarios: [
    'Incompleta: a IV também está correta.',
    'A II está errada: SPI não tem endereço; cada escravo precisa da própria linha de chip select (CS).',
    'A II está errada: SPI não tem endereço; cada escravo precisa da própria linha de chip select (CS).',
    'Incompleta: a III também está correta.',
    'Correta. Full-duplex com MOSI/MISO (I), sem ACK, então não há confirmação de presença (III), e modos 0 a 3 precisam coincidir (IV). A II confunde SPI com I2C.'
  ],
  comentario: 'SPI: rápido, full-duplex, sem endereço (um CS por escravo), sem ACK, com quatro modos de clock.' },

{ id: 'emb-q23', semana: 7, topico: 'Promises, async/await e event loop', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Considere o código abaixo, executado no console do navegador:</p>
<pre><code>console.log('1');
setTimeout(() =&gt; console.log('2'), 0);
(async () =&gt; {
  console.log('3');
  await null;
  console.log('4');
})();
Promise.resolve().then(() =&gt; console.log('5'));
console.log('6');</code></pre>
<p>Qual a ordem em que os números aparecem?</p>`,
  alternativas: ['1 3 6 5 4 2', '1 6 3 4 5 2', '1 3 6 4 5 2', '1 2 3 6 4 5', '1 3 4 6 5 2'],
  correta: 2,
  comentarios: [
    'A continuação depois do await null entra na fila de microtarefas antes do .then do Promise.resolve(), porque foi agendada antes; logo 4 vem antes de 5.',
    'A função async começa a executar imediatamente, de forma síncrona, até o primeiro await: o 3 sai antes do 6.',
    'Correta. Síncrono: 1, 3 (a async roda até o await), 6. Microtarefas, na ordem em que foram agendadas: 4 (continuação do await) e 5 (.then). Por último a tarefa do setTimeout: 2.',
    'setTimeout(…, 0) não executa na hora: vira uma tarefa que só roda depois do código atual e de todas as microtarefas.',
    'O await null suspende a função mesmo com um valor já pronto; o 4 só sai depois que o código síncrono (o 6) termina.'
  ],
  comentario: 'Código síncrono → todas as microtarefas (Promises/await) → uma tarefa (setTimeout, eventos).' },

{ id: 'emb-q24', semana: 7, topico: 'Promises, async/await e event loop', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Um aluno escreveu a função de conexão da página do TAPI:</p>
<pre><code>botao.onclick = async () =&gt; {
  const port = navigator.serial.requestPort();
  await port.open({ baudRate: 115200 });
  console.log('conectado');
};</code></pre>
<p>Ao clicar e escolher a porta, aparece no console um <code>TypeError</code> dizendo que <code>port.open</code> não é uma função. Qual a causa?</p>`,
  alternativas: [
    'Faltou o <code>await</code> antes de <code>navigator.serial.requestPort()</code>: <code>port</code> guarda a Promise, e não o <code>SerialPort</code>; uma Promise não tem o método <code>open</code>.',
    'O <code>onclick</code> não conta como gesto do usuário quando a função é <code>async</code>; por isso a porta não foi concedida.',
    'O método correto é <code>port.connect()</code>; <code>open</code> só existe na Web Bluetooth.',
    'O <code>await</code> em <code>port.open</code> é proibido dentro de uma arrow function; ela precisaria ser uma <code>function</code> tradicional.',
    'A página não está em contexto seguro; nesse caso <code>requestPort()</code> devolve um objeto vazio sem métodos.'
  ],
  correta: 0,
  comentarios: [
    'Correta. requestPort() devolve uma Promise que resolve com um SerialPort. Sem await, port é a Promise pendente, e Promise não tem open(); daí o TypeError.',
    'O clique é gesto do usuário com ou sem async, e o seletor até abriu (a porta foi escolhida). O erro é de tipo, não de permissão.',
    'O método da Web Serial é port.open({ baudRate }). Na Web Bluetooth é device.gatt.connect().',
    'Arrow functions podem ser async e usar await normalmente.',
    'Fora de contexto seguro navigator.serial nem existe, e o erro seria ao acessar requestPort, antes de abrir o seletor.'
  ],
  comentario: 'Toda chamada que devolve Promise precisa de await (ou .then) para chegar ao valor.' }
);

// ===================== QUESTÕES · SEMANA 8 (opcional) =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-q25', semana: 8, topico: 'BLE', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>A pulseira (ArduinoBLE) expõe uma característica de log com propriedades <code>BLERead | BLENotify</code> e chama <code>caracLog.writeValue(...)</code> a cada segundo. No app web, o código é:</p>
<pre><code>const device = await navigator.bluetooth.requestDevice({ filters: [{ services: [SERVICO] }] });
const server = await device.gatt.connect();
const servico = await server.getPrimaryService(SERVICO);
const carac = await servico.getCharacteristic(CARAC);
carac.addEventListener('characteristicvaluechanged', (e) =&gt; {
  mostrarLog(new TextDecoder().decode(e.target.value));
});</code></pre>
<p>A conexão funciona e <code>await carac.readValue()</code> devolve o último log corretamente, mas o evento nunca dispara. O que falta?</p>`,
  alternativas: [
    'Acrescentar a propriedade <code>BLEWrite</code> à característica no Arduino, porque o central só recebe valores de características em que pode escrever.',
    'Chamar <code>await carac.startNotifications()</code>, que habilita as notificações no periférico (escrevendo no descritor CCCD); sem isso, o periférico não envia os valores novos.',
    'Trocar os UUIDs de 128 bits por UUIDs de 16 bits, pois notificações só funcionam com serviços padronizados pelo Bluetooth SIG.',
    'Chamar <code>readValue()</code> num <code>setInterval</code> de 1 s, já que o BLE não tem mecanismo para o periférico enviar dados sem o central pedir.',
    'Usar <code>navigator.serial</code> em vez de <code>navigator.bluetooth</code>, porque o evento só existe para portas seriais.'
  ],
  correta: 1,
  comentarios: [
    'Write é para o central enviar valores ao periférico; não tem relação com receber notificações.',
    'Correta. Com notify, o servidor empurra valores novos, mas só depois que o cliente habilita as notificações no CCCD. Na Web Bluetooth isso é startNotifications().',
    'UUIDs próprios de 128 bits funcionam normalmente com notify; os de 16 bits são reservados para perfis padronizados.',
    'Funcionaria como gambiarra (polling), mas o BLE tem sim o mecanismo de envio sem pedido: notify e indicate. É para isso que a característica tem BLENotify.',
    'characteristicvaluechanged é um evento da Web Bluetooth; a Web Serial usa streams e reader.read().'
  ],
  comentario: 'Read: o cliente pede. Notify: o servidor empurra, depois que o cliente liga as notificações.' },

{ id: 'emb-q26', semana: 8, topico: 'MQTT e WebSockets', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>O painel da terapeuta assina o tópico MQTT <code>tapi/+/modulo1/alerta</code>. Considere as publicações abaixo:</p>
<p>I. <code>tapi/casa42/modulo1/alerta</code><br>
II. <code>tapi/casa42/quarto/modulo1/alerta</code><br>
III. <code>tapi/casa43/modulo1/alerta</code><br>
IV. <code>tapi/modulo1/alerta</code></p>
<p>O painel recebe as mensagens publicadas em:</p>`,
  alternativas: ['I, apenas.', 'I e III, apenas.', 'I, II e III, apenas.', 'III e IV, apenas.', 'I, III e IV, apenas.'],
  correta: 1,
  comentarios: [
    'Incompleta: o + casa com qualquer nome no segundo nível, inclusive casa43 (III).',
    'Correta. O + substitui exatamente um nível: casa42 (I) e casa43 (III) casam. Em II, há dois níveis entre tapi e modulo1; em IV, nenhum.',
    'A II não casa: o + vale exatamente um nível, e ali há dois (casa42/quarto). Para vários níveis seria preciso #, que só pode ficar no fim.',
    'A IV não casa: com tapi/modulo1/alerta, o + ficaria com "modulo1" e o terceiro nível ("alerta") teria de ser "modulo1".',
    'A IV não casa: o + não pode corresponder a zero níveis.'
  ],
  comentario: '+ = exatamente um nível, em qualquer posição. # = qualquer número de níveis, só no fim.' },

{ id: 'emb-q27', semana: 8, topico: 'MQTT e WebSockets', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>No teste de uma semana, o módulo do TAPI publicou os alertas para o cuidador com <b>QoS 1</b> e configurou, ao conectar, um <b>Last Will</b> com a mensagem <code>offline</code> no tópico de status. O app do cuidador ficou conectado o tempo todo. A filha relatou dois fatos:</p>
<p>(1) num dia de Wi-Fi instável, o mesmo alerta "passo 2 sem resposta · 08:04" apareceu duas vezes;<br>
(2) quando alguém tirou o módulo da tomada, o app mostrou "offline" cerca de um minuto depois, embora o módulo não tenha enviado nada ao desligar.</p>
<p>Qual alternativa explica corretamente os dois fatos?</p>`,
  alternativas: [
    '(1) O broker duplica toda mensagem com QoS 1 para garantir a entrega; (2) o módulo enviou o Last Will no instante em que perdeu energia.',
    '(1) A mensagem foi publicada com retain, e o broker a reenviou ao app; (2) o app percebeu sozinho que o módulo parou de publicar alertas.',
    '(1) Com QoS 1 duplicatas são impossíveis, então o módulo deve ter publicado duas vezes por erro de código; (2) o broker publica o Last Will a cada minuto para todo cliente.',
    '(1) Com QoS 1 a entrega é "pelo menos uma vez": se o PUBACK se perde, a mensagem é reenviada e pode chegar duplicada; (2) o broker detectou pelo keep-alive que o módulo caiu sem DISCONNECT e publicou o Last Will em nome dele.',
    '(1) Só o QoS 2 garante a entrega, então o QoS 1 reenviou tudo em dobro por segurança; (2) o Last Will é publicado quando o cliente envia DISCONNECT.'
  ],
  correta: 3,
  comentarios: [
    'O broker não duplica por padrão: duplicatas surgem de retransmissões quando a confirmação (PUBACK) se perde. E o Last Will é publicado pelo broker, justamente porque o cliente que caiu não consegue enviar nada.',
    'Retain entrega a última mensagem a quem assina depois; o app estava conectado o tempo todo. E o "offline" veio do broker (Last Will), não de uma inferência do app.',
    'Duplicatas são justamente o risco conhecido do QoS 1. E o Last Will é publicado uma vez, só quando o cliente cai sem se despedir.',
    'Correta. QoS 1 retransmite até receber PUBACK, então pode duplicar (o horário na mensagem ajuda a reconhecer a repetição). O Last Will é guardado pelo broker na conexão e publicado quando ele detecta a queda (estouro do keep-alive), o que explica o atraso de cerca de um minuto.',
    'QoS 1 também garante a entrega (pelo menos uma vez); não reenvia "em dobro" por regra. E numa desconexão normal (DISCONNECT) o Last Will é descartado, não publicado.'
  ],
  comentario: 'QoS 1 = pelo menos uma vez (pode duplicar). Last Will = publicado pelo broker quando o cliente some sem DISCONNECT.' },

{ id: 'emb-q28', semana: 8, topico: 'MQTT e WebSockets', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>A equipe quer que um painel web mostre os alertas do módulo assim que acontecem, sem ficar perguntando ao servidor de tempos em tempos. O broker MQTT da equipe aceita conexões MQTT por TCP e por WebSocket.</p>
<p>Qual afirmação está correta?</p>`,
  alternativas: [
    'O painel pode assinar os tópicos usando MQTT sobre WebSocket: a conexão começa como HTTP (Upgrade) e vira um canal persistente e bidirecional, pelo qual o broker empurra cada alerta assim que ele é publicado.',
    'O painel deve abrir uma conexão TCP direta na porta 1883 do broker, pois todo navegador moderno fala MQTT nativamente.',
    'Com HTTP comum, o servidor pode enviar o alerta ao navegador a qualquer momento, sem requisição prévia; por isso MQTT e WebSocket são desnecessários.',
    'WebSocket e MQTT são a mesma coisa: WebSocket é apenas o nome do MQTT quando usado no navegador.',
    'O MQTT exige que o módulo saiba o endereço de cada painel para entregar o alerta diretamente a ele.'
  ],
  correta: 0,
  comentarios: [
    'Correta. O navegador não abre TCP cru, mas abre WebSocket. Dentro dele viaja o protocolo MQTT, e o broker empurra as mensagens aos assinantes (push), sem polling.',
    'Navegadores não abrem conexões TCP arbitrárias nem falam MQTT nativamente; por isso existe MQTT sobre WebSocket.',
    'No HTTP clássico, quem inicia é sempre o cliente; para receber novidades sem WebSocket, seria preciso polling.',
    'São camadas diferentes: WebSocket é o transporte bidirecional; MQTT é o protocolo de mensagens publish/subscribe que pode viajar dentro dele.',
    'É o oposto: no publish/subscribe, publicador e assinantes só conhecem o broker e o tópico, nunca o endereço uns dos outros.'
  ],
  comentario: 'MQTT desacopla quem publica de quem assina; WebSocket leva o MQTT até o navegador.' }
);
