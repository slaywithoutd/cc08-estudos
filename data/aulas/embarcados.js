// data/aulas/embarcados.js — carregado depois de data/embarcados.js
// Aulas em formato de revisão (fichas por tema, sem animação), resumo rápido e glossário.
window.DATA = window.DATA || {};
window.DATA.embarcados = window.DATA.embarcados || {};
window.DATA.embarcados.aulas = [];

// ================================================================
// S1 — Qualidade do repositório de um projeto embarcado
// ================================================================
window.DATA.embarcados.aulas.push({
  semana: 1,
  titulo: "Qualidade do repositório de um projeto embarcado",
  resumo: {
    "pontos": [
      "Um bom repositório deixa quem nunca viu o projeto clonar, montar, gravar e ver funcionar <b>sem perguntar nada</b>.",
      "Pastas por natureza: firmware, hardware (esquema e pinagem), web e docs.",
      "O README diz o que é, o hardware, as dependências <b>com versão</b>, como rodar e testar, e a licença.",
      "Sem arquivo LICENSE, ninguém pode reutilizar o código. Permissiva (MIT): reuso livre. Copyleft (GPL): obra derivada precisa abrir o código.",
      "Fora do git: o que é <b>gerado</b> (build, binário, node_modules) e o que é <b>secreto</b> (senhas, chaves).",
      "<b>SemVer</b> MAIOR.MENOR.CORREÇÃO: quebra compatibilidade, acrescenta algo compatível, só corrige bug."
    ],
    "chave": "O repositório precisa ter tudo para reproduzir o projeto (como rodar, pinagem, versões, licença) e nada que seja gerado ou secreto.",
    "pegadinha": "Apagar a senha num commit novo não a tira do histórico: é preciso trocar a senha."
  },
  slides: [
      { titulo: 'Repositório: estrutura, README e licença',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">O teste</span>Quem nunca viu o projeto clona, lê o README, monta, grava a placa e vê funcionar <b>sem perguntar nada</b>.</div>
  <div class="card"><span class="lbl">Pastas por natureza</span><code>firmware/</code> (código da placa), <code>hardware/</code> (esquema, pinagem, lista de materiais), <code>web/</code>, <code>docs/</code>.</div>
  <div class="card"><span class="lbl">README, em ordem</span><ul><li>O que é</li><li>Hardware e pinagem</li><li>Dependências <b>com versão</b></li><li>Como rodar, usar e testar (com o protocolo serial)</li><li>Licença</li></ul></div>
  <div class="card"><span class="lbl">Licença</span>Sem arquivo <code>LICENSE</code>, ninguém pode reutilizar o código, <b>mesmo com o repositório público</b>.</div></div>
  <table class="tbl"><tr><th></th><th>Permissiva (MIT, Apache, BSD)</th><th>Copyleft (GPL)</th></tr>
  <tr><td>reuso</td><td>livre, até em produto fechado; basta manter a autoria</td><td>obra derivada distribuída precisa abrir o código, sob a mesma licença</td></tr></table>` },
  
      { titulo: 'O que fica fora do git e SemVer',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Fora do git (.gitignore)</span><ul>
  <li><b>Gerado</b>: build, binário (<code>.hex</code>), <code>node_modules/</code>. Qualquer um gera de novo.</li>
  <li><b>Secreto</b>: senhas e chaves (<code>arduino_secrets.h</code>, <code>.env</code>). No git vai só um <code>.example</code> com valores falsos.</li></ul></div>
  <div class="trap"><h4>Apagar a senha num commit novo não basta</h4><p>Ela continua no histórico. A correção é <b>trocar o segredo</b>.</p></div></div>
  <div><p class="big">MAIOR . MENOR . CORREÇÃO</p>
  <div class="rows">
  <div class="row"><b>MAIOR</b><span>quebra compatibilidade</span></div>
  <div class="row"><b>MENOR</b><span>acrescenta algo compatível</span></div>
  <div class="row"><b>CORREÇÃO</b><span>só conserta um bug</span></div></div>
  <div class="card hl"><span class="lbl">A partir de 1.3.0</span>Corrige bug → <b>1.3.1</b>. Comando novo → <b>1.4.0</b>. Muda o protocolo e a página antiga para → <b>2.0.0</b>. Os números à direita voltam a 0.</div>
  <p>Uma tag por versão gravada e um CHANGELOG dizem qual firmware está na placa.</p></div></div>` }
  ]
});

// ================================================================
// S4 — Web Serial, Serial do Arduino, millis() e UART
// ================================================================
window.DATA.embarcados.aulas.push({
  semana: 4,
  titulo: "Web Serial, Serial do Arduino, millis() e UART",
  resumo: {
    "pontos": [
      "<b>UART</b>: serial assíncrona (sem clock), ponto a ponto, full-duplex. TX de um lado no RX do outro, com GND comum.",
      "Quadro <b>8N1</b>: start + 8 bits de dados + stop = 10 bits por byte.",
      "Tempo = bytes × bits do quadro ÷ baud. A 9600 bps em 8N1, passam 960 bytes/s.",
      "<b>Protocolo de linha</b>: toda mensagem termina em <code>\\n</code>; quem recebe acumula bytes até vê-lo.",
      "<code>Serial.available()</code> e <code>read()</code> não bloqueiam; <code>readStringUntil</code> bloqueia até a linha ou o timeout.",
      "<b>Web Serial</b>: só em HTTPS ou localhost, <code>requestPort()</code> dentro de um clique, mesma baud rate do Arduino; <code>read()</code> devolve pedaços.",
      "<code>delay()</code> para o programa; <code>millis() - inicio &gt;= intervalo</code> só verifica. Com máquina de estados, nada espera parado."
    ],
    "chave": "No loop() nada pode esperar parado: troque delay() por millis() e uma máquina de estados. Na UART 8N1, cada byte custa 10 bits.",
    "pegadinha": "9600 bps em 8N1 são 960 bytes/s, e não 1200: start e stop também ocupam a linha."
  },
  slides: [
      { titulo: 'UART: quadro 8N1 e tempo de transmissão',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">UART</span><ul>
  <li><b>Assíncrona</b>: sem fio de clock; os dois lados combinam a baud rate.</li>
  <li>Ponto a ponto e full-duplex.</li>
  <li>Ligação: <b>TX de um no RX do outro</b>, GND comum, mesmo nível de tensão.</li></ul></div>
  <div class="card"><span class="lbl">Quadro 8N1</span>start (0) + 8 bits de dados (LSB primeiro) + stop (1) = <b>10 bits por byte</b>. Com bit de paridade, 11. A paridade só detecta erro, não corrige.</div></div>
  <div><p class="big">tempo = bytes × bits do quadro ÷ baud</p>
  <div class="card hl"><span class="lbl">Exemplo</span>9600 bps em 8N1: 9600 ÷ 10 = <b>960 bytes/s</b>. Um byte leva ≈ 1 ms.</div>
  <div class="trap"><h4>Não divida por 8</h4><p>9600 bps não são 1200 bytes/s: start e stop também ocupam a linha.</p></div></div></div>` },
  
      { titulo: 'Serial: protocolo de linha e Web Serial',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Protocolo de linha</span>A serial entrega bytes soltos. Toda mensagem termina em <code>\\n</code>; quem recebe acumula bytes e só interpreta ao ver o <code>\\n</code>.</div>
  <table class="tbl"><tr><th>Função do Arduino</th><th>Bloqueia?</th></tr>
  <tr><td><code>Serial.available()</code>: quantos bytes chegaram</td><td>não</td></tr>
  <tr><td><code>Serial.read()</code>: tira um byte</td><td>não</td></tr>
  <tr><td><code>readStringUntil('\\n')</code>: espera a linha ou o timeout</td><td><b>sim</b></td></tr></table></div>
  <div><div class="card"><span class="lbl">Web Serial (navegador)</span><ul>
  <li>Só em HTTPS ou localhost, num navegador Chromium.</li>
  <li><code>requestPort()</code> só dentro de um clique.</li>
  <li><code>open({ baudRate })</code> com a mesma taxa do <code>Serial.begin</code>.</li>
  <li><code>reader.read()</code> devolve pedaços de tamanho qualquer: junte até o <code>\\n</code>.</li></ul></div>
  <div class="trap"><h4>O \\r do println</h4><p><code>println</code> envia <code>\\r\\n</code>. Sem <code>trim()</code>, "LED ON\\r" ≠ "LED ON".</p></div></div></div>` },
  
      { titulo: 'delay() × millis() e máquina de estados',
        html: `<table class="tbl"><tr><th></th><th>delay() (bloqueante)</th><th>millis() (não bloqueante)</th></tr>
  <tr><td>o que faz</td><td>para o programa pelo tempo pedido</td><td>só verifica se o tempo já passou</td></tr>
  <tr><td>durante a espera</td><td>não lê botão nem serial: eventos se perdem</td><td>o <code>loop()</code> segue lendo tudo</td></tr></table>
  <div class="grid g2">
  <div><pre><code>if (millis() - inicio >= 500) {
    inicio = millis();
    // faz a tarefa
  }</code></pre>
  <div class="trap"><h4>Tipo e conta certos</h4><p>Use <code>unsigned long</code> e a subtração: ela funciona mesmo quando o contador volta a 0.</p></div></div>
  <div class="card"><span class="lbl">Máquina de estados</span>Uma variável guarda o estado atual. Cada volta do <code>loop()</code> faz um pedaço do trabalho desse estado e decide se troca de estado. Nada espera parado. Ex.: AGUARDANDO → (tempo) ALERTA → (botão) CONCLUÍDO.</div></div>` }
  ]
});

// ================================================================
// S6 — nRF24L01, simulação de circuitos e sistemas ciber-físicos
// ================================================================
window.DATA.embarcados.aulas.push({
  semana: 6,
  titulo: "nRF24L01, simulação de circuitos e sistemas ciber-físicos",
  resumo: {
    "pontos": [
      "<b>nRF24L01</b>: módulo de rádio de 2,4 GHz que o microcontrolador controla por SPI; o chip transmite, confirma e retransmite.",
      "Canal, taxa e endereço precisam ser iguais nos dois lados, senão nada chega, sem nenhum erro.",
      "Com auto-ACK, <code>radio.write()</code> devolve <code>true</code> se o receptor confirmou. O rádio é half-duplex e é alimentado em 3,3 V.",
      "O simulador prova a lógica e a ligação; esconde ruído, falhas de alimentação, rádio real e nível de tensão errado.",
      "<b>Sistema ciber-físico</b>: computação e processo físico em malha fechada; o tempo faz parte da correção.",
      "Hard, firm e soft diferem pela consequência de perder o prazo: falha grave, resultado inútil, qualidade pior."
    ],
    "chave": "Tempo real não é ser rápido, é ser previsível: cumprir o prazo no pior caso, sem nada bloqueando o laço.",
    "pegadinha": "CPS não é sinônimo de IoT: o freio ABS é CPS sem internet."
  },
  slides: [
      { titulo: 'nRF24L01: rádio controlado por SPI',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">O que é</span>Módulo de rádio de 2,4 GHz. O microcontrolador fala com ele por <b>SPI</b> e entrega os bytes; o próprio chip transmite, confirma e retransmite.</div>
  <div class="card"><span class="lbl">Para funcionar</span>Canal, taxa e endereço <b>iguais nos dois lados</b>. Se um difere, nada chega e nenhum erro aparece.</div>
  <div class="card"><span class="lbl">Confirmação (auto-ACK)</span>O receptor confirma cada pacote; sem confirmação, o transmissor reenvia sozinho. <code>radio.write()</code> devolve <code>true</code> se a confirmação chegou.</div>
  <div class="card"><span class="lbl">Pipes e duplex</span>O receptor escuta vários endereços ao mesmo tempo (pipes) e sabe de qual veio cada pacote. É <b>half-duplex</b>: ou transmite ou recebe.</div></div>
  <div class="trap"><h4>Alimentação em 3,3 V</h4><p>5 V no VCC queima o módulo.</p></div>` },
  
      { titulo: 'Simulação de circuitos: o que prova e o que esconde',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">O que é</span>Um microcontrolador virtual roda o seu firmware ligado a componentes desenhados na tela.</div>
  <div class="card"><span class="lbl">Serve para</span>Testar a <b>lógica</b> (máquina de estados, tempos, serial) e a <b>ligação</b> (pino certo, resistor, pull-up). O circuito também vira documentação.</div></div>
  <table class="tbl"><tr><th>Prova</th><th>Esconde</th></tr>
  <tr><td>a lógica do programa</td><td>ruído e mau contato</td></tr>
  <tr><td>a ligação dos componentes</td><td>queda de tensão e picos de corrente</td></tr>
  <tr><td>o comportamento no tempo, em linhas gerais</td><td>alcance e interferência do rádio; tempo fino</td></tr></table>
  <div class="trap"><h4>Funcionar no simulador não prova o produto</h4><p>Ligar 5 V num pino de 3,3 V "funciona" na tela e queima a placa de verdade.</p></div>` },
  
      { titulo: 'Sistemas ciber-físicos e tempo real',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Sistema ciber-físico (CPS)</span>Computação e processo físico em <b>malha fechada</b>: o sensor lê, a computação decide, o atuador age e o mundo muda. O tempo faz parte da correção. Ex.: freio ABS, marca-passo.</div>
  <div class="key">Tempo real não é ser rápido: é ser <b>previsível</b>, cumprir o prazo no pior caso.</div></div>
  <div><table class="tbl"><tr><th>Tipo</th><th>Perder o prazo…</th></tr>
  <tr><td><b>Hard</b></td><td>é falha grave (airbag)</td></tr>
  <tr><td><b>Firm</b></td><td>torna o resultado inútil (quadro de vídeo atrasado)</td></tr>
  <tr><td><b>Soft</b></td><td>só piora a qualidade (tela lenta)</td></tr></table>
  <div class="card hl"><span class="lbl">Exemplo</span>Amostra a cada 10 ms, cálculo de 5 ms: utilização = 5 ÷ 10 = <b>50%</b>. Uma tarefa que bloqueia 20 ms faz perder amostras.</div></div></div>
  <div class="trap"><h4>CPS não é IoT</h4><p>IoT é conectar objetos à internet; CPS é fechar o laço com o mundo físico. O ABS é CPS sem internet.</p></div>` }
  ]
});

// ================================================================
// S7 — I2C, SPI e JavaScript assíncrono
// ================================================================
window.DATA.embarcados.aulas.push({
  semana: 7,
  titulo: "I2C, SPI e JavaScript assíncrono",
  resumo: {
    "pontos": [
      "<b>I2C</b>: síncrono, half-duplex, dois fios compartilhados (SDA e SCL), um endereço de 7 bits por escravo e pull-up obrigatório.",
      "Transação I2C: START, endereço + R/W, ACK, dados com ACK, STOP. O ACK é de quem recebe.",
      "Byte de endereço = (endereço &lt;&lt; 1) | R/W: 0x68 vira 0xD0 na escrita e 0xD1 na leitura.",
      "<b>SPI</b>: full-duplex, um CS por escravo, sem endereço e sem ACK. Para receber, o mestre precisa enviar.",
      "UART para outra placa ou computador; I2C para muitos sensores com poucos pinos; SPI para muitos dados.",
      "<b>Promise</b>: pendente, resolvida ou rejeitada. <code>await</code> pausa só a função async.",
      "Event loop: código síncrono, depois todas as microtarefas (then, await), depois uma tarefa (setTimeout)."
    ],
    "chave": "I2C usa endereço e ACK em dois fios; SPI usa um CS por escravo e não confirma nada. No JavaScript, then e await passam na frente de setTimeout(…, 0).",
    "pegadinha": "Na biblioteca Wire, passe 0x68, e não 0xD0: quem acrescenta o bit R/W é a biblioteca."
  },
  slides: [
      { titulo: 'I2C: endereço, ACK e open-drain',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">I2C</span><ul>
  <li>Dois fios compartilhados: <b>SDA</b> (dados) e <b>SCL</b> (clock, gerado pelo mestre).</li>
  <li>Síncrono, <b>half-duplex</b>, vários escravos, cada um com endereço de <b>7 bits</b>.</li>
  <li><b>Open-drain</b>: os dispositivos só puxam a linha para 0; um <b>pull-up</b> leva a 1. Sem pull-up, nada funciona.</li></ul></div>
  <div class="card"><span class="lbl">Transação</span>START → endereço + R/W → ACK → dados, cada byte com ACK → STOP. O <b>ACK é dado por quem recebe</b>. Sem resposta = NACK.</div></div>
  <div><p class="big">byte = (endereço &lt;&lt; 1) | R/W</p>
  <div class="card hl"><span class="lbl">Exemplo</span>Endereço 0x68: escrita (R/W = 0) → <b>0xD0</b>; leitura (R/W = 1) → <b>0xD1</b>.</div>
  <div class="trap"><h4>No Wire, passe 0x68</h4><p>A biblioteca acrescenta o bit R/W. Passar 0xD0 chama outro endereço e ninguém responde.</p></div></div></div>` },
  
      { titulo: 'SPI e a escolha entre UART, I2C e SPI',
        html: `<div class="card"><span class="lbl">SPI</span>Fios SCK (clock), MOSI, MISO e um <b>CS por escravo</b> (ativo em nível baixo). Full-duplex, sem endereço e sem ACK. A cada pulso sai um bit e entra outro: <b>para receber, o mestre precisa enviar</b> (um byte vazio).</div>
  <table class="tbl"><tr><th></th><th>UART</th><th>I2C</th><th>SPI</th></tr>
  <tr><td>Clock</td><td>não</td><td>sim</td><td>sim</td></tr>
  <tr><td>Fios</td><td>TX, RX</td><td>SDA, SCL</td><td>3 + 1 CS por escravo</td></tr>
  <tr><td>Duplex</td><td>full</td><td>half</td><td>full</td></tr>
  <tr><td>Quem fala</td><td>só dois</td><td>vários, por endereço</td><td>vários, por CS</td></tr>
  <tr><td>Confirmação</td><td>não</td><td>ACK por byte</td><td>não</td></tr>
  <tr><td>Velocidade</td><td>baixa</td><td>média</td><td>alta</td></tr></table>
  <div class="key">Outra placa ou computador: UART. Muitos sensores com poucos pinos: I2C. Muitos dados (cartão SD, display): SPI.</div>` },
  
      { titulo: 'JavaScript assíncrono: Promise, await e event loop',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>Promise</b><span>valor futuro: pendente, depois resolvida (valor) ou rejeitada (erro)</span></div>
  <div class="row"><b>async</b><span>a função sempre devolve uma Promise</span></div>
  <div class="row"><b>await</b><span>pausa só aquela função até a Promise resolver; a página continua respondendo</span></div>
  <div class="row"><b>Erro</b><span>com await, a rejeição vira exceção: <code>try/catch</code></span></div></div>
  <div class="card"><span class="lbl">Ordem do event loop</span>1. código síncrono; 2. <b>todas</b> as microtarefas (<code>then</code>, continuação de <code>await</code>); 3. uma tarefa (<code>setTimeout</code>, clique).</div></div>
  <div><pre><code>console.log('A');
  setTimeout(() => console.log('B'), 0);
  Promise.resolve().then(() => console.log('C'));
  console.log('D');</code></pre>
  <p class="big">A D C B</p>
  <div class="trap"><h4>setTimeout(f, 0) não roda "agora"</h4><p>Roda depois do código atual e das microtarefas. E esquecer o <code>await</code> guarda a Promise, não o valor.</p></div></div></div>` }
  ]
});

// ================================================================
// S8 — Opcional: BLE, MQTT e WebSockets
// ================================================================
window.DATA.embarcados.aulas.push({
  semana: 8,
  titulo: "Opcional: BLE, MQTT e WebSockets",
  resumo: {
    "pontos": [
      "<b>BLE</b>: Bluetooth de baixo consumo, para dispositivos de bateria que mandam pouco dado.",
      "<b>GAP</b> cuida de anunciar e conectar (periférico e central); <b>GATT</b> cuida dos dados depois de conectado (servidor e cliente).",
      "GATT: serviço → característica → valor, cada um com UUID. Propriedades: read, write, notify (sem confirmação), indicate (com confirmação).",
      "<b>MQTT</b>: clientes publicam e assinam tópicos num broker. <code>+</code> vale um nível; <code>#</code> vale vários e só no fim.",
      "QoS 0: no máximo uma vez. QoS 1: pelo menos uma (pode duplicar). QoS 2: exatamente uma.",
      "<b>retain</b> guarda a última mensagem para quem assinar depois; o <b>Last Will</b> é publicado se o cliente cair.",
      "MQTT × HTTP: o broker entrega assim que a mensagem chega; no HTTP o cliente precisa perguntar."
    ],
    "chave": "GAP é achar e conectar; GATT é trocar dados. No MQTT, quem publica e quem assina só conhecem o broker e o tópico.",
    "pegadinha": "WebSocket não é MQTT: o WebSocket é o canal; o MQTT é o protocolo que pode viajar dentro dele."
  },
  slides: [
      { titulo: 'BLE: GAP, GATT e características',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">BLE</span>Bluetooth de baixo consumo, para dispositivos de bateria que mandam pouco dado. Não é o Bluetooth clássico dos fones.</div>
  <table class="tbl"><tr><th></th><th>GAP</th><th>GATT</th></tr>
  <tr><td>cuida de</td><td>anunciar, procurar e conectar</td><td>trocar dados depois de conectado</td></tr>
  <tr><td>papéis</td><td>periférico anuncia; central conecta</td><td>servidor guarda os dados; cliente lê e escreve</td></tr></table></div>
  <div><div class="card"><span class="lbl">Hierarquia do GATT</span>perfil → serviço → <b>característica</b> → valor. Cada um tem um <b>UUID</b>: 16 bits para os padronizados (ex.: bateria), 128 bits para dados próprios.</div>
  <div class="rows">
  <div class="row"><b>read</b><span>o cliente pede o valor</span></div>
  <div class="row"><b>write</b><span>o cliente envia um valor</span></div>
  <div class="row"><b>notify</b><span>o servidor envia quando muda, sem confirmação</span></div>
  <div class="row"><b>indicate</b><span>igual, com confirmação</span></div></div></div></div>` },
  
      { titulo: 'MQTT: publish/subscribe, tópicos e QoS',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Publish/subscribe</span>Clientes publicam e assinam <b>tópicos</b> num <b>broker</b>, que repassa cada mensagem a quem assinou. Quem publica e quem assina não se conhecem.</div>
  <div class="card"><span class="lbl">Curingas</span><code>+</code> = exatamente um nível. <code>#</code> = vários níveis, só no fim.<br><code>casa/+/alerta</code> pega <code>casa/sala/alerta</code>; <code>casa/#</code> pega tudo abaixo de casa.</div></div>
  <div><table class="tbl"><tr><th>QoS</th><th>Entrega</th></tr>
  <tr><td>0</td><td>no máximo uma vez: pode perder</td></tr>
  <tr><td>1</td><td>pelo menos uma vez: pode duplicar</td></tr>
  <tr><td>2</td><td>exatamente uma vez: mais lento</td></tr></table>
  <div class="card hl"><span class="lbl">Vale por trecho</span>O assinante recebe no <b>menor</b> entre o QoS da publicação e o da assinatura: publica com 2, assina com 0 → recebe com 0.</div>
  <div class="trap"><h4>QoS 1 ≠ exatamente uma vez</h4><p>Sem confirmação, o publicador reenvia, e a mensagem pode chegar duas vezes.</p></div></div></div>` },
  
      { titulo: 'MQTT × HTTP, retain, Last Will e WebSocket',
        html: `<table class="tbl"><tr><th></th><th>HTTP</th><th>MQTT</th></tr>
  <tr><td>modelo</td><td>requisição/resposta</td><td>publish/subscribe via broker</td></tr>
  <tr><td>novidade</td><td>o cliente pergunta de tempos em tempos</td><td>o broker entrega assim que chega</td></tr>
  <tr><td>conexão</td><td>curta, cabeçalho grande</td><td>sempre aberta, cabeçalho pequeno</td></tr>
  <tr><td>bom para</td><td>APIs e páginas</td><td>sensores, alertas, telemetria</td></tr></table>
  <div class="grid g2">
  <div class="rows">
  <div class="row"><b>retain</b><span>o broker guarda a última mensagem do tópico e entrega a quem assinar depois</span></div>
  <div class="row"><b>Last Will</b><span>mensagem que o broker publica se o cliente cair sem se desconectar direito</span></div></div>
  <div class="trap"><h4>WebSocket não é MQTT</h4><p>WebSocket é o canal: começa como HTTP e vira conexão full-duplex aberta. MQTT é o protocolo que pode viajar dentro dele (é assim que o navegador usa MQTT).</p></div></div>` }
  ]
});

// ================================================================
// Glossário
// ================================================================
window.DATA.embarcados.glossario = [
  { termo: 'SemVer', def: 'Versionamento semântico MAIOR.MENOR.CORREÇÃO: MAIOR quando quebra compatibilidade, MENOR quando acrescenta algo compatível, CORREÇÃO quando só conserta um bug.', sinonimos: ['versionamento semântico'] },
  { termo: 'UART', def: 'Universal Asynchronous Receiver/Transmitter: interface serial assíncrona (sem fio de clock), ponto a ponto, em que TX de um lado vai no RX do outro.' },
  { termo: 'Baud rate', def: 'Símbolos por segundo na linha. Na UART cada símbolo é um bit, então 9600 baud são 9600 bits por segundo, contando start e stop.', sinonimos: ['baud'] },
  { termo: '8N1', def: 'Formato de quadro da UART: 8 bits de dados, nenhuma paridade, 1 stop bit. Com o start bit, cada byte ocupa 10 bits na linha.' },
  { termo: 'Paridade', def: 'Bit opcional do quadro UART que torna par (ou ímpar) o total de 1s. Detecta erro num número ímpar de bits e não corrige nada.', sinonimos: ['paridade par', 'bit de paridade'] },
  { termo: 'Framing error', def: 'Erro de quadro: o receptor esperava o stop bit (1) e leu 0. Típico de baud rate diferente nos dois lados.', sinonimos: ['erro de quadro'] },
  { termo: 'Full-duplex', def: 'Os dois lados transmitem ao mesmo tempo, um fio (ou canal) em cada sentido. UART, SPI e WebSocket são full-duplex.' },
  { termo: 'Half-duplex', def: 'Só um lado transmite de cada vez. I2C (um fio de dados) e o rádio nRF24L01 são half-duplex.' },
  { termo: 'Protocolo de linha', def: 'Combinado em que toda mensagem termina em \\n. Quem recebe acumula bytes até ver o \\n e só então interpreta a linha.' },
  { termo: 'Web Serial API', def: 'API do navegador que abre a porta serial da placa. Exige contexto seguro, um clique do usuário em requestPort() e navegador Chromium.', sinonimos: ['Web Serial'] },
  { termo: 'Contexto seguro', def: 'Página servida por HTTPS ou localhost. Fora dele, o navegador não oferece Web Serial nem Web Bluetooth.' },
  { termo: 'millis()', def: 'Milissegundos desde que a placa ligou, em unsigned long de 32 bits; volta a 0 em cerca de 49,7 dias. Use millis() - inicio >= intervalo.' },
  { termo: 'Debounce', def: 'Tratamento do "quique" do botão mecânico, que gera várias transições num aperto. Ignora mudanças por um tempo mínimo, medido com millis().' },
  { termo: 'Máquina de estados', def: 'Variável de estado mais um switch no loop(): cada volta faz um pedaço do trabalho do estado atual e decide se troca, sem esperar.' },
  { termo: 'nRF24L01', def: 'Transceptor de rádio de 2,4 GHz controlado por SPI: 126 canais, pacotes de até 32 bytes, 6 pipes de recepção, auto-ACK. Alimentação em 3,3 V.' },
  { termo: 'Pipe', def: 'No nRF24L01, cada um dos 6 endereços que o receptor escuta ao mesmo tempo. O receptor sabe de qual pipe veio cada pacote.', sinonimos: ['pipes'] },
  { termo: 'Auto-ACK', def: 'No modo Enhanced ShockBurst do nRF24L01, o receptor confirma cada pacote; sem confirmação, o transmissor retransmite sozinho até 15 vezes.', sinonimos: ['Enhanced ShockBurst'] },
  { termo: 'Sistema ciber-físico', def: 'Computação, rede e processo físico em malha fechada: sensores leem o mundo, a computação decide, atuadores agem, e o tempo faz parte da correção.', sinonimos: ['sistemas ciber-físicos', 'CPS'] },
  { termo: 'Tempo real', def: 'Garantia de responder dentro do prazo (deadline) no pior caso. Hard: perder é falha; firm: o resultado perde o valor; soft: degrada a qualidade.' },
  { termo: 'I2C', def: 'Barramento serial síncrono e half-duplex com dois fios compartilhados (SDA e SCL), endereço de 7 bits e ACK a cada byte.' },
  { termo: 'Open-drain', def: 'Saída que só puxa a linha para 0 ou a solta; quem leva a 1 é o pull-up. Por isso, no I2C, o 0 sempre ganha e não há curto.' },
  { termo: 'Pull-up', def: 'Resistor (ex.: 4,7 kΩ) que leva a linha ao nível alto quando ninguém a puxa para 0. Sem ele, o I2C não funciona.', sinonimos: ['pull-ups'] },
  { termo: 'ACK', def: 'Confirmação do I2C: no 9º pulso, quem recebeu o byte puxa SDA para 0. Se SDA fica em 1, é NACK: ninguém respondeu ou o receptor encerrou.', sinonimos: ['NACK'] },
  { termo: 'START repetido', def: 'Novo START sem STOP antes. Permite escrever o número do registrador e ler em seguida sem soltar o barramento I2C.' },
  { termo: 'SPI', def: 'Barramento serial síncrono e full-duplex com SCK, MOSI, MISO e um CS por escravo. Sem endereço e sem ACK; chega a dezenas de MHz.' },
  { termo: 'MOSI', def: 'Master Out, Slave In: fio de dados do mestre para o escravo no SPI. O MISO faz o caminho contrário. Nomes novos: COPI e CIPO.', sinonimos: ['MISO'] },
  { termo: 'Chip select', def: 'Sinal CS (ou SS) do SPI, um por escravo e ativo em nível baixo: só o escravo selecionado participa da transferência.' },
  { termo: 'Promise', def: 'Objeto que representa um valor futuro: pendente, resolvida (com valor) ou rejeitada (com erro). Depois de resolvida ou rejeitada, não muda mais.', sinonimos: ['Promises'] },
  { termo: 'Event loop', def: 'Ciclo do JavaScript: roda o código síncrono, depois todas as microtarefas (then, continuação de await) e então uma tarefa (setTimeout, clique).' },
  { termo: 'BLE', def: 'Bluetooth Low Energy: rádio para dispositivos de bateria que mandam pouco dado. Organiza os dados como serviços e características com UUID.', sinonimos: ['Bluetooth Low Energy'] },
  { termo: 'GAP', def: 'Generic Access Profile: a parte do BLE que cuida de anúncio, varredura e conexão. Papéis: periférico (anuncia) e central (conecta).' },
  { termo: 'GATT', def: 'Generic Attribute Profile: organiza os dados do BLE depois da conexão em serviços e características. Papéis: servidor (guarda) e cliente (lê e escreve).' },
  { termo: 'UUID', def: 'Identificador de serviço ou característica no BLE. Os de 16 bits são padronizados (bateria 0x180F); dados próprios usam 128 bits.' },
  { termo: 'CCCD', def: 'Descritor 0x2902 de uma característica BLE. O cliente escreve nele para ligar notify ou indicate; startNotifications() faz isso.' },
  { termo: 'MTU', def: 'Tamanho máximo da unidade trocada no BLE. Com o MTU padrão, cabem 20 bytes de dado por notificação.' },
  { termo: 'MQTT', def: 'Protocolo leve de publish/subscribe: clientes publicam e assinam tópicos num broker, por TCP (porta 1883, ou 8883 com TLS).' },
  { termo: 'Broker', def: 'Servidor MQTT que recebe as publicações e as entrega a quem assinou o tópico. Publicador e assinante só conhecem o broker.' },
  { termo: 'QoS', def: 'Garantia de entrega do MQTT: 0 no máximo uma vez, 1 pelo menos uma (pode duplicar), 2 exatamente uma. Vale por trecho.' },
  { termo: 'Last Will', def: 'Mensagem-testamento que o cliente MQTT deixa com o broker ao conectar; o broker a publica se o cliente cair sem DISCONNECT.', sinonimos: ['LWT', 'Last Will and Testament'] },
  { termo: 'WebSocket', def: 'Canal full-duplex persistente que começa como HTTP com Upgrade e resposta 101. É o transporte que leva MQTT até o navegador.', sinonimos: ['WebSockets'] }
];
