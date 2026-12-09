// data/aulas/embarcados.js — carregado depois de data/embarcados.js
// Deck da matéria inteira (Sistemas Embarcados e Comunicação), uma aula por semana.
// A matéria não tem slides originais: a base são os resumos de data/embarcados.js.
window.DATA.embarcados.aulas = [];

// ===================== AULA S1 · Qualidade do repositório =====================
window.DATA.embarcados.aulas.push({
  semana: 1,
  titulo: 'Qualidade do repositório de um projeto embarcado',
  resumo: {
    pontos: [
      'O teste do repositório: quem nunca viu o projeto clona, lê o README, monta, grava e vê funcionar sem perguntar nada.',
      'Separe por natureza: <code>firmware/</code>, <code>hardware/</code> (esquemático, pinagem, BOM), <code>web/</code> e <code>docs/</code>. Na Arduino IDE, o <code>.ino</code> fica numa pasta com o mesmo nome.',
      'README nesta ordem: o que é, hardware, dependências com versão, como rodar, como usar e testar (com o protocolo serial documentado), licença.',
      'Sem <code>LICENSE</code>, ninguém pode reutilizar legalmente, mesmo com o repositório público. Permissivas (MIT, Apache 2.0, BSD) × copyleft (GPL).',
      'Fora do git: o que é gerado (<code>.pio/</code>, <code>build/</code>, <code>*.hex</code>, <code>node_modules/</code>) e o que é secreto (<code>arduino_secrets.h</code>, <code>.env</code>).',
      'SemVer MAIOR.MENOR.CORREÇÃO, uma tag por versão gravada, CHANGELOG e um comando <code>VERSAO?</code> no firmware.'
    ],
    chave: 'O que falta neste repositório? Procure: como rodar, pinagem ou esquema, versões das dependências, licença, segredo versionado e binário gerado no git.',
    pegadinha: 'Apagar a senha num commit novo não a tira do histórico: ela continua nos commits antigos. A correção é trocar o segredo.'
  },
  slides: [
    { titulo: 'Um repositório bom passa no teste de quem nunca viu o projeto',
      html: `
<div class="grid g3">
  <div class="card" data-s="1"><span class="lbl">Firmware</span>O código que roda na placa.</div>
  <div class="card" data-s="1"><span class="lbl">Hardware</span>O que está ligado em qual pino.</div>
  <div class="card" data-s="1"><span class="lbl">Software no computador</span>A página que fala pela serial, o app que recebe por BLE.</div>
</div>
<div class="diagram" data-s="2"><svg viewBox="0 0 900 90" role="img" aria-label="Do clone ao protótipo funcionando">
  <g>
    <rect class="node" x="5" y="20" width="150" height="50" rx="10"></rect><text class="lbl" x="80" y="51" text-anchor="middle">clona</text>
    <rect class="node" x="190" y="20" width="150" height="50" rx="10"></rect><text class="lbl" x="265" y="51" text-anchor="middle">lê o README</text>
    <rect class="node" x="375" y="20" width="150" height="50" rx="10"></rect><text class="lbl" x="450" y="51" text-anchor="middle">monta o circuito</text>
    <rect class="node" x="560" y="20" width="150" height="50" rx="10"></rect><text class="lbl" x="635" y="51" text-anchor="middle">grava a placa</text>
    <rect class="node" x="745" y="20" width="150" height="50" rx="10" data-s-cls="3:ok"></rect><text class="lbl" x="820" y="51" text-anchor="middle">vê funcionar</text>
    <line class="edge" x1="155" y1="45" x2="188" y2="45" marker-end="url(#seta)"></line>
    <line class="edge" x1="340" y1="45" x2="373" y2="45" marker-end="url(#seta)"></line>
    <line class="edge" x1="525" y1="45" x2="558" y2="45" marker-end="url(#seta)"></line>
    <line class="edge" x1="710" y1="45" x2="743" y2="45" marker-end="url(#seta)"></line>
  </g>
</svg></div>
<div class="key" data-s="3">Um repositório de qualidade deixa quem nunca viu o projeto clonar, montar, gravar e ver funcionar sem perguntar nada a ninguém.</div>` },

    { titulo: 'Cada pasta guarda uma coisa de natureza diferente',
      html: `
<div class="split">
<pre data-s="1"><code>tapi-modulo/
├── README.md      porta de entrada
├── LICENSE        termos de uso
├── CHANGELOG.md   o que mudou em cada versão
├── .gitignore
├── firmware/      src/, include/, lib/, test/
├── hardware/      esquemático, pinagem, BOM
├── web/           página Web Serial / Bluetooth
└── docs/          fotos, diagramas, protocolo</code></pre>
<div class="rows">
  <div class="row" data-s="2"><b>BOM</b><span>Bill of Materials: a lista de materiais do circuito.</span></div>
  <div class="row" data-s="3"><b>Arduino IDE</b><span>O <code>.ino</code> principal fica numa pasta com o mesmo nome: <code>modulo/modulo.ino</code>.</span></div>
  <div class="row" data-s="4"><b>PlatformIO</b><span>Código em <code>src/</code>; placa e bibliotecas em <code>platformio.ini</code>. O build fica reproduzível.</span></div>
</div>
</div>` },

    { titulo: 'O README responde, em ordem, às perguntas de quem chega',
      html: `
<ol class="steps">
  <li data-s="1"><b>O que é:</b> uma frase sobre o problema e uma foto do protótipo funcionando.</li>
  <li data-s="2"><b>Hardware:</b> lista de materiais e tabela de pinos. Sem isso, ninguém reproduz.</li>
  <li data-s="3"><b>Dependências:</b> placa, bibliotecas <em>com versão</em>, IDE ou PlatformIO, Node se houver web.</li>
  <li data-s="4"><b>Como rodar:</b> do clone à placa gravada, e como servir a página (Web Serial só em HTTPS ou localhost).</li>
  <li data-s="5"><b>Como usar e testar:</b> o que se espera ver e o protocolo serial documentado.</li>
  <li data-s="6"><b>Estrutura, licença, autores</b> e como contribuir.</li>
</ol>` },

    { titulo: 'Com o protocolo documentado, qualquer pessoa escreve outra interface sem ler o firmware',
      html: `
<div class="card navy" data-s="1"><span class="lbl">Trecho do README</span>A placa fala a <b>115200 bps, 8N1</b>. Cada mensagem é uma linha de texto ASCII terminada em <code>\\n</code>.</div>
<div class="grid g2">
  <div class="card" data-s="2"><span class="lbl">Computador → placa</span><code>PASSO 2</code> acende o passo 2<br><code>VERSAO?</code> pede a versão</div>
  <div class="card" data-s="3"><span class="lbl">Placa → computador</span><code>BOTAO 2</code> botão do passo 2 apertado<br><code>FW 1.3.0</code> versão gravada</div>
</div>
<p data-s="4">Com isso, alguém escreve um app ou um script em Python que conversa com a placa sem abrir o código C++.</p>` },

    { titulo: 'Sem arquivo LICENSE, código público não é código livre',
      html: `
<div class="card hl" data-s="1"><span class="lbl">Padrão legal</span>Sem licença, o direito autoral fica todo com o autor. Ninguém pode reutilizar legalmente, mesmo com o repositório público.</div>
<div class="grid g3">
  <div class="card" data-s="2"><span class="lbl">Permissivas</span>MIT, Apache 2.0, BSD. Permitem reuso, até comercial e fechado, mantendo o aviso de autoria. A Apache 2.0 trata também de patentes.</div>
  <div class="card" data-s="3"><span class="lbl">Copyleft</span>GPL. Quem distribui uma obra derivada tem de distribuí-la com o código-fonte e sob a mesma licença.</div>
  <div class="card" data-s="4"><span class="lbl">Hardware e textos</span>Licenças próprias: CERN-OHL para hardware, Creative Commons para textos e imagens.</div>
</div>` },

    { titulo: 'No git entra o que é fonte; fica fora o que é gerado ou secreto',
      html: `
<div class="split">
<pre data-s="1"><code># gerados: qualquer um compila de novo
.pio/
build/
*.hex
*.bin
# reinstalável pelo package.json
node_modules/
# segredos: versione só um .example falso
arduino_secrets.h
.env
# preferência pessoal de editor
.vscode/</code></pre>
<div>
  <div class="card" data-s="2"><span class="lbl">Binário de release</span>O <code>.hex</code> de uma versão vai como anexo da release, não no histórico.</div>
  <div class="card" data-s="3"><span class="lbl">Segredo</span>Senha do Wi-Fi e usuário do broker ficam em <code>arduino_secrets.h</code>. No git vai <code>arduino_secrets.example.h</code> com valores falsos, e o README explica como copiar.</div>
</div>
</div>` },

    { titulo: 'Apagar a senha num commit novo não a tira do histórico',
      html: `
<div class="flow" data-s="1">
  <div class="card"><span class="lbl">commit 1</span>versiona <code>arduino_secrets.h</code> com a senha do Wi-Fi</div>
  <span class="arr">→</span>
  <div class="card"><span class="lbl">commit 2</span>apaga a senha do arquivo</div>
</div>
<div class="trap" data-s="2"><h4>A senha continua lá</h4><p>Quem clona o repositório consegue abrir o commit 1 e ler a senha. O commit novo só esconde a senha da versão atual.</p></div>
<div class="key" data-s="3">Segredo versionado se corrige trocando o segredo (nova senha, nova chave). Reescrever o histórico é opcional; trocar é obrigatório.</div>` },

    { titulo: 'No SemVer, a MAIOR muda quando a versão nova quebra quem usava a antiga',
      html: `
<p class="big" data-s="1">MAIOR . MENOR . CORREÇÃO</p>
<table class="tbl">
  <tr><th>Muda</th><th>Quando</th><th>Exemplo no módulo</th></tr>
  <tr data-s="2"><td>MAIOR</td><td>quebra compatibilidade</td><td>o protocolo serial mudou e a página antiga não funciona mais</td></tr>
  <tr data-s="3"><td>MENOR</td><td>acrescenta algo compatível</td><td>um comando novo, os antigos continuam iguais</td></tr>
  <tr data-s="4"><td>CORREÇÃO</td><td>só conserta um bug</td><td>o debounce do botão estava curto demais</td></tr>
</table>` },

    { titulo: 'Tag por versão e CHANGELOG respondem qual firmware estava na placa',
      html: `
<div class="rows">
  <div class="row" data-s="1"><b>Tag</b><span>Cada versão gravada em placa ganha uma tag no git: <code>v1.3.0</code>.</span></div>
  <div class="row" data-s="2"><b>CHANGELOG.md</b><span>Registra o que mudou em cada versão.</span></div>
  <div class="row" data-s="3"><b>VERSAO?</b><span>O firmware sabe a própria versão e responde <code>FW 1.3.0</code>.</span></div>
  <div class="row" data-s="4"><b>Commits</b><span>Pequenos, com mensagem que diz o porquê; uma branch por funcionalidade.</span></div>
</div>
<div class="card hl" data-s="5"><span class="lbl">TAPI</span>No piloto que deu errado, a equipe mudou o módulo toda semana: cada versão consertava um problema e abria outro. Com tags e CHANGELOG, dá para comparar a semana 1 com a semana 2 e voltar para uma versão boa.</div>` },

    { titulo: 'Cada mudança tem um número certo a partir de 1.3.0',
      html: `
<div class="quiz">
  <p class="q">O firmware está na versão 1.3.0. Que número recebe cada mudança, sozinha?<br>(a) corrige o debounce do botão; (b) acrescenta o comando <code>BRILHO?</code> sem mexer nos outros; (c) troca <code>PASSO 2</code> por <code>STEP 2</code>, e a página antiga deixa de funcionar.</p>
  <p class="r" data-s="2">(a) <b>1.3.1</b>, só correção. (b) <b>1.4.0</b>, algo novo e compatível (a CORREÇÃO volta a 0). (c) <b>2.0.0</b>, quebrou quem usava o protocolo antigo (MENOR e CORREÇÃO voltam a 0).</p>
</div>` },

    { titulo: 'A pergunta "o que falta neste repositório?" tem uma lista de conferência',
      html: `
<div class="grid g3">
  <div class="card" data-s="1">Instruções de como rodar</div>
  <div class="card" data-s="1">Pinagem ou esquema de ligação</div>
  <div class="card" data-s="2">Versões das dependências</div>
  <div class="card" data-s="2">Arquivo de licença</div>
  <div class="card" data-s="3">Segredo versionado</div>
  <div class="card" data-s="3">Binário gerado no git</div>
</div>
<div class="key" data-s="4">Os quatro primeiros devem estar lá; os dois últimos não deveriam estar. Quem lê o repositório precisa reproduzir o projeto sem perguntar nada.</div>` }
  ]
});

// ===================== AULA S4 · UART, Serial do Arduino, Web Serial, millis() =====================
window.DATA.embarcados.aulas.push({
  semana: 4,
  titulo: 'Web Serial, Serial do Arduino, millis() e UART',
  resumo: {
    pontos: [
      'UART: serial assíncrona (sem clock), ponto a ponto, full-duplex. TX de um lado no RX do outro, GND comum e nível lógico compatível.',
      '8N1 = 10 bits por byte (start 0, 8 dados com LSB primeiro, stop 1); com paridade, 11. Tempo = N × bits por quadro ÷ baud: 9600 bps dão 960 bytes/s.',
      'Protocolo de linha: toda mensagem termina em <code>\\n</code>; quem recebe acumula bytes e só interpreta ao ver o <code>\\n</code>. <code>Serial.available()</code> conta bytes, não mensagens.',
      '<code>Serial.println</code> manda <code>\\r\\n</code>: use <code>trim()</code> ou ignore o <code>\\r</code> antes de comparar.',
      'Web Serial: contexto seguro (HTTPS ou localhost), <code>requestPort()</code> dentro de um clique, navegador Chromium; <code>open({ baudRate })</code> igual ao <code>Serial.begin</code>; <code>reader.read()</code> devolve pedaços de tamanho qualquer.',
      '<code>delay()</code> cega o <code>loop()</code>. Com <code>millis() - inicio &gt;= intervalo</code>, guardado em <code>unsigned long</code>, o laço verifica sem esperar.',
      'Máquina de estados: cada volta do <code>loop()</code> faz um pedaço do estado atual e decide se troca. No TAPI, o tempo sobe o alerta e o botão encerra o passo.'
    ],
    chave: 'Nenhuma etapa do loop() pode esperar: troque delay() e while por millis() e uma máquina de estados. Na UART 8N1, cada byte custa 10 bits.',
    pegadinha: '9600 bps em 8N1 são 960 bytes/s, e não 1200: start e stop também ocupam a linha.'
  },
  slides: [
    { titulo: 'A UART troca bytes sem fio de relógio: os dois lados combinam a duração de cada bit',
      html: `
<div class="card" data-s="1"><span class="lbl">O problema</span>Duas placas, um fio em cada sentido e nenhum fio avisando "agora começa um bit novo".</div>
<div class="card hl" data-s="2"><span class="lbl">O combinado</span>Os dois lados conhecem a <b>baud rate</b> e o formato do quadro. Quando a linha sai do repouso, o receptor dispara o próprio cronômetro e amostra cada bit no meio do intervalo.</div>
<div class="grid g3">
  <div class="card" data-s="3"><span class="lbl">Assíncrona</span>sem clock compartilhado</div>
  <div class="card" data-s="3"><span class="lbl">Ponto a ponto</span>dois dispositivos</div>
  <div class="card" data-s="3"><span class="lbl">Full-duplex</span>um fio em cada sentido</div>
</div>` },

    { titulo: 'Com paridade par, o quadro do caractere A ganha um bit e passa a ter 11',
      html: `
<div class="diagram"><svg viewBox="0 0 900 200" role="img" aria-label="Quadro 8E1 do caractere A">
  <rect class="ok" x="60" y="40" width="60" height="80" data-s="1"></rect>
  <rect class="hl" x="120" y="40" width="480" height="80" data-s="2"></rect>
  <rect class="warn" x="600" y="40" width="60" height="80" data-s="3"></rect>
  <rect class="roxo" x="660" y="40" width="60" height="80" data-s="4"></rect>
  <path class="edge" d="M0 50 H60 V110 H120 V50 H180 V110 H480 V50 H540 V110 H660 V50 H780"></path>
  <text class="lbl peq muted" x="10" y="30">repouso = 1</text>
  <g>
    <text class="lbl mono" x="90" y="140" text-anchor="middle">S</text>
    <text class="lbl mono" x="150" y="140" text-anchor="middle">1</text><text class="lbl mono" x="210" y="140" text-anchor="middle">0</text>
    <text class="lbl mono" x="270" y="140" text-anchor="middle">0</text><text class="lbl mono" x="330" y="140" text-anchor="middle">0</text>
    <text class="lbl mono" x="390" y="140" text-anchor="middle">0</text><text class="lbl mono" x="450" y="140" text-anchor="middle">0</text>
    <text class="lbl mono" x="510" y="140" text-anchor="middle">1</text><text class="lbl mono" x="570" y="140" text-anchor="middle">0</text>
    <text class="lbl mono" x="630" y="140" text-anchor="middle">P</text><text class="lbl mono" x="690" y="140" text-anchor="middle">St</text>
  </g>
  <text class="lbl peq" x="62" y="175" data-s="1">start 0</text>
  <text class="lbl peq" x="200" y="175" data-s="2">dados de 0x41 = 0100 0001, do LSB ao MSB</text>
  <text class="lbl peq" x="560" y="195" data-s="3">paridade 0</text>
  <text class="lbl peq" x="690" y="175" data-s="4">stop 1</text>
</svg></div>
<div class="grid g2">
  <div class="card" data-s="3"><span class="lbl">Paridade par</span>O bit P deixa par o total de 1s (dados + P). 0x41 já tem dois 1s, então P = 0.</div>
  <div class="card" data-s="4"><span class="lbl">Contagem</span>8E1: 1 + 8 + 1 + 1 = <b>11 bits</b>. Em 8N1, sem P, o mesmo byte ocupa 10.</div>
</div>` },

    { titulo: 'Na conta de tempo, divida por 10 e não por 8: start e stop também ocupam a linha',
      html: `
<p class="big" data-s="1">tempo = N × bits por quadro ÷ baud</p>
<div class="rows">
  <div class="row" data-s="2"><b>9600, 8N1</b><span>9600 ÷ 10 = 960 bytes/s; um byte leva 10 ÷ 9600 ≈ 1,04 ms</span></div>
  <div class="row" data-s="3"><b><code>OK\\n</code> a 9600</b><span>3 bytes × 10 ÷ 9600 = 3,125 ms</span></div>
  <div class="row" data-s="4"><b>115200, 8N1</b><span>11 520 bytes/s; um bit ≈ 8,68 µs; um byte ≈ 86,8 µs</span></div>
  <div class="row" data-s="5"><b>8E1, 64 bytes a 115200</b><span>64 × 11 ÷ 115200 ≈ 6,11 ms</span></div>
</div>
<div class="trap" data-s="6"><h4>9600 bps não são 1200 bytes/s</h4><p>Em 8N1 são 960. Divida por 8 só quando o enunciado falar em bits de dados puros.</p></div>` },

    { titulo: 'A baud rate se escolhe pela conta, com folga',
      html: `
<div class="quiz">
  <p class="q">A pulseira manda uma linha de 20 bytes por amostra, 100 amostras por segundo, em 8N1. 19200 bps dá conta? E 38400?</p>
  <p class="r" data-s="2">20 × 100 = 2000 bytes/s; × 10 bits = <b>20 000 bps</b>. 19200 não dá conta. 38400 dá, com cerca de 48% de folga: (38400 − 20000) ÷ 38400 ≈ 0,48.</p>
</div>
<div class="card" data-s="3"><span class="lbl">TAPI</span>Uma rotina compilada de 150 bytes leva 150 × 10 ÷ 9600 ≈ 0,16 s a 9600 bps, ou ≈ 13 ms a 115200 bps.</div>` },

    { titulo: 'Cada erro de UART tem um sintoma conhecido',
      html: `
<div class="rows">
  <div class="row" data-s="1"><b>Paridade</b><span>Detecta erro num número ímpar de bits. Dois bits trocados passam despercebidos. Não corrige nada.</span></div>
  <div class="row" data-s="2"><b>Framing error</b><span>O receptor esperava o stop bit (1) e leu 0. Típico de baud rate diferente nos dois lados.</span></div>
  <div class="row" data-s="3"><b>Baud trocado</b><span>Caracteres sem sentido no monitor. Os relógios só podem divergir alguns por cento, porque o erro acumula do start até o stop.</span></div>
  <div class="row" data-s="4"><b>TX em TX</b><span>Os dois transmitem no mesmo fio e ninguém escuta: não chega nada.</span></div>
</div>` },

    { titulo: 'TX vai no RX do outro, com GND comum e nível lógico compatível',
      html: `
<div class="diagram"><svg viewBox="0 0 900 210" role="img" aria-label="Ligação UART entre Uno e ESP32">
  <rect class="node" x="10" y="20" width="200" height="170" rx="10"></rect><text class="lbl" x="25" y="45">Arduino Uno (5 V)</text>
  <text class="lbl mono" x="150" y="75">TX</text><text class="lbl mono" x="150" y="125">RX</text><text class="lbl mono" x="140" y="175">GND</text>
  <rect class="node" x="690" y="20" width="200" height="170" rx="10"></rect><text class="lbl" x="705" y="45">ESP32 (3,3 V)</text>
  <text class="lbl mono" x="705" y="75">RX</text><text class="lbl mono" x="705" y="125">TX</text><text class="lbl mono" x="705" y="175">GND</text>
  <g data-s="1"><line class="edge hl" x1="210" y1="70" x2="688" y2="70" marker-end="url(#seta-hl)"></line></g>
  <g data-s="2"><line class="edge hl" x1="690" y1="120" x2="212" y2="120" marker-end="url(#seta-hl)"></line>
    <text class="lbl peq" x="240" y="145">3,3 V no RX de 5 V: lido como alto, com pouca margem</text></g>
  <g data-s="3"><line class="edge ok" x1="210" y1="170" x2="690" y2="170"></line><text class="lbl peq ok" x="400" y="162">GND comum</text></g>
  <g data-s="4"><rect class="warn" x="370" y="52" width="160" height="36" rx="6"></rect><text class="lbl peq" x="382" y="75">conversor de nível</text></g>
</svg></div>
<div class="grid g2">
  <div class="card" data-s="4"><span class="lbl">5 V → 3,3 V</span>Pinos de ESP32 e RP2040 não toleram 5 V: o TX do Uno passa por conversor de nível ou divisor resistivo.</div>
  <div class="trap" data-s="5"><h4>UART não é RS-232</h4><p>O RS-232 usa tensões positivas e negativas bem maiores e lógica invertida. Ligar direto queima o pino.</p></div>
</div>` },

    { titulo: 'A UART entrega bytes soltos; o protocolo de linha diz onde cada mensagem termina',
      html: `
<div class="fita" data-s="1"><span class="cel">P</span><span class="cel">A</span><span class="cel">S</span><span class="cel">S</span><span class="cel">O</span><span class="cel">␣</span><span class="cel">2</span><span class="cel">P</span><span class="cel">A</span><span class="cel">S</span><span class="cel">S</span><span class="cel">O</span><span class="cel">␣</span><span class="cel">3</span></div>
<p data-s="2">Quem recebe vê <code>PASSO 2PASSO 3</code> e não sabe onde cortar.</p>
<div class="fita" data-s="3"><span class="cel">P</span><span class="cel">A</span><span class="cel">S</span><span class="cel">S</span><span class="cel">O</span><span class="cel">␣</span><span class="cel">2</span><span class="cel hl">\\n</span><span class="cel">P</span><span class="cel">A</span><span class="cel">S</span><span class="cel">S</span><span class="cel">O</span><span class="cel">␣</span><span class="cel">3</span><span class="cel hl">\\n</span></div>
<div class="key" data-s="4">Protocolo de linha: toda mensagem termina em <code>'\\n'</code> (0x0A). Quem recebe acumula bytes até ver o <code>'\\n'</code> e só então interpreta a linha.</div>` },

    { titulo: 'Na Serial do Arduino, só readStringUntil bloqueia: espera o terminador ou o timeout',
      html: `
<table class="tbl">
  <tr><th>Função</th><th>O que faz</th><th>Bloqueia?</th></tr>
  <tr data-s="1"><td><code>Serial.begin(115200)</code></td><td>configura a UART (8N1); os dois lados na mesma taxa</td><td>não</td></tr>
  <tr data-s="2"><td><code>Serial.available()</code></td><td>quantos bytes já estão no buffer (64 no Uno)</td><td>não</td></tr>
  <tr data-s="3"><td><code>Serial.read()</code></td><td>tira um byte do buffer; <code>-1</code> se vazio</td><td>não</td></tr>
  <tr data-s="4"><td><code>Serial.readStringUntil('\\n')</code></td><td>lê até o terminador (descartado) ou o timeout de 1000 ms</td><td><b>sim</b></td></tr>
  <tr data-s="5"><td><code>Serial.println(x)</code></td><td>envia x seguido de <code>\\r\\n</code></td><td>só se o buffer de envio encher</td></tr>
</table>` },

    { titulo: 'A leitura não bloqueante processa só o que chegou e guarda o resto',
      html: `
<div class="split">
<pre data-s="1"><code>char linha[32]; byte n = 0;
void loop() {
  while (Serial.available() &gt; 0) {  // só o que já chegou
    char c = Serial.read();
    if (c == '\\n') {                 // fim da mensagem
      linha[n] = '\\0'; tratarComando(linha); n = 0;
    } else if (c != '\\r' &amp;&amp; n &lt; sizeof(linha) - 1) {
      linha[n++] = c;                // acumula sem estourar
    }
  }
  atualizarLeds();                   // o loop() segue
}</code></pre>
<div>
  <div class="card" data-s="2"><span class="lbl">Linha 3</span>O <code>while</code> esvazia o buffer e sai. Se metade da linha chegou, ela fica guardada em <code>linha</code>.</div>
  <div class="card" data-s="3"><span class="lbl">Linhas 5 e 7</span>O <code>'\\n'</code> fecha a mensagem; o <code>'\\r'</code> é ignorado e o limite evita escrever fora do vetor.</div>
  <div class="card hl" data-s="4"><span class="lbl">Por que não readStringUntil</span>Com a linha pela metade, ele prende o <code>loop()</code> até 1 s esperando o resto.</div>
</div>
</div>` },

    { titulo: 'O \\r do println quebra a comparação, e há outras três armadilhas na Serial',
      html: `
<div class="trap" data-s="1"><h4>"LED ON\\r" ≠ "LED ON"</h4><p><code>println</code> termina com <code>\\r\\n</code>, e o Monitor Serial pode mandar "NL e CR". <code>readStringUntil('\\n')</code> devolve <code>"LED ON\\r"</code>. Use <code>trim()</code> ou ignore o <code>\\r</code>.</p></div>
<div class="rows">
  <div class="row" data-s="2"><b>Buffer de 64 bytes</b><span>Com um <code>delay</code> longo sem ler, os bytes seguintes se perdem.</span></div>
  <div class="row" data-s="3"><b>Auto-reset</b><span>Abrir a porta pelo computador reinicia o Uno (sinal DTR). As primeiras mensagens podem se perder no bootloader.</span></div>
  <div class="row" data-s="4"><b>Pinos 0 e 1</b><span>São a mesma UART do USB. Outro dispositivo neles atrapalha a gravação e o Monitor Serial.</span></div>
</div>` },

    { deck: 'emb-d-arduino-web' },

    { titulo: 'A Web Serial só existe em contexto seguro, depois de um clique, no Chromium',
      html: `
<div class="rows">
  <div class="row" data-s="1"><b>Contexto seguro</b><span>HTTPS ou <code>localhost</code>. Em HTTP comum, <code>navigator.serial</code> nem existe.</span></div>
  <div class="row" data-s="2"><b>Gesto do usuário</b><span><code>requestPort()</code> abre o seletor só dentro de um clique. No carregamento da página, é rejeitado com erro de segurança.</span></div>
  <div class="row" data-s="3"><b>Navegador</b><span>Chrome, Edge e Opera no desktop. Teste com <code>'serial' in navigator</code>.</span></div>
  <div class="row" data-s="4"><b>Já autorizada</b><span><code>navigator.serial.getPorts()</code> devolve portas liberadas antes, sem abrir o seletor.</span></div>
</div>
<div class="card hl" data-s="5"><span class="lbl">open</span><code>port.open({ baudRate: 115200 })</code>: <code>baudRate</code> é obrigatório e precisa ser igual ao <code>Serial.begin</code>. Os padrões são 8 bits de dados, 1 de parada e sem paridade.</div>` },

    { titulo: 'Para fechar a porta, primeiro solte as travas dos streams',
      html: `
<ol class="steps">
  <li data-s="1"><code>await reader.cancel()</code>: o laço de leitura recebe <code>done: true</code> e sai.</li>
  <li data-s="2">Espere o <code>pipeTo</code> terminar e chame <code>reader.releaseLock()</code>.</li>
  <li data-s="3"><code>await port.close()</code>. Com um stream ainda travado (<em>locked</em>), o <code>close()</code> falha.</li>
</ol>
<div class="card" data-s="4"><span class="lbl">Na escrita</span>O <code>writer</code> pede <code>releaseLock()</code> depois de cada envio, para o próximo conseguir escrever.</div>
<div class="trap" data-s="5"><h4>Silêncios que enganam</h4><p>Baud rate diferente do <code>Serial.begin</code> não dá erro: a porta abre e chega lixo. E a porta aberta no Monitor Serial da IDE não abre na página.</p></div>` },

    { deck: 'emb-d-delay-millis' },

    { titulo: 'O teste millis() − inicio ≥ intervalo acerta mesmo quando o contador dá a volta',
      html: `
<p data-s="1"><code>millis()</code> é <code>unsigned long</code> (32 bits) e volta a 0 após 2<sup>32</sup> ms ≈ 49,7 dias.</p>
<p data-s="2">Intervalo de 500 ms, <code>inicio = 4 294 967 000</code>, agora <code>4 294 967 100</code>: passaram 100 ms.</p>
<table class="tbl">
  <tr><th>Teste</th><th>Conta</th><th>Resultado</th></tr>
  <tr data-s="3"><td><code>agora - inicio &gt;= 500</code></td><td>100 ≥ 500?</td><td>não: <b>certo</b></td></tr>
  <tr data-s="4"><td><code>agora &gt;= inicio + 500</code></td><td>4 294 967 500 estoura e vira 204; agora ≥ 204?</td><td>sim: dispara 400 ms antes</td></tr>
</table>
<div class="trap" data-s="5"><h4>Tipo errado</h4><p>Em <code>int</code> (16 bits no Uno), o tempo estoura em ~32 s.</p></div>` },

    { titulo: 'Na máquina de estados, o tempo sobe o alerta e o botão encerra o passo de qualquer estado',
      html: `
<div class="diagram"><svg viewBox="0 0 900 230" role="img" aria-label="Máquina de estados do alerta do TAPI">
  <g data-s="1"><rect class="node hl" x="10" y="20" width="200" height="60" rx="12"></rect><text class="lbl mono" x="110" y="46" text-anchor="middle">AGUARDANDO</text><text class="lbl peq muted" x="110" y="67" text-anchor="middle">0 s: luz pisca</text></g>
  <g data-s="2"><rect class="node warn" x="350" y="20" width="200" height="60" rx="12"></rect><text class="lbl mono" x="450" y="46" text-anchor="middle">ALERTA_FORTE</text><text class="lbl peq muted" x="450" y="67" text-anchor="middle">luz forte + som</text>
    <line class="edge" x1="210" y1="50" x2="348" y2="50" marker-end="url(#seta)"></line><text class="lbl peq" x="240" y="40">t ≥ 60 s</text></g>
  <g data-s="3"><rect class="node err" x="690" y="20" width="200" height="60" rx="12"></rect><text class="lbl mono" x="790" y="46" text-anchor="middle">AVISA_CUIDADOR</text><text class="lbl peq muted" x="790" y="67" text-anchor="middle">aviso enviado</text>
    <line class="edge" x1="550" y1="50" x2="688" y2="50" marker-end="url(#seta)"></line><text class="lbl peq" x="575" y="40">t ≥ 120 s</text></g>
  <g data-s="4"><rect class="node ok" x="350" y="160" width="200" height="60" rx="12"></rect><text class="lbl mono" x="450" y="186" text-anchor="middle">CONCLUIDO</text><text class="lbl peq muted" x="450" y="207" text-anchor="middle">próximo passo</text>
    <line class="edge ok" x1="110" y1="80" x2="360" y2="165" marker-end="url(#seta-ok)"></line>
    <line class="edge ok" x1="450" y1="80" x2="450" y2="158" marker-end="url(#seta-ok)"></line>
    <line class="edge ok" x1="790" y1="80" x2="540" y2="165" marker-end="url(#seta-ok)"></line>
    <text class="lbl peq ok" x="460" y="125">botão</text></g>
  <g data-s="5"><path class="edge" d="M350 200 H60 V82" marker-end="url(#seta)"></path><text class="lbl peq" x="70" y="195">inicioPasso = millis()</text></g>
</svg></div>
<div class="key" data-s="6">Cada volta do <code>loop()</code> faz um pedaço do estado atual e decide se troca; nada espera. No TAPI, o envio do aviso também vira estado: tenta, sai e tenta de novo na próxima volta, e o botão continua sendo lido.</div>` }
  ]
});

// ===================== AULA S6 · nRF24L01, simulação, sistemas ciber-físicos =====================
window.DATA.embarcados.aulas.push({
  semana: 6,
  titulo: 'nRF24L01, simulação de circuitos e sistemas ciber-físicos',
  resumo: {
    pontos: [
      'nRF24L01: transceptor de 2,4 GHz controlado por SPI (SCK, MOSI, MISO, CSN), mais CE e IRQ opcional. O chip modula, endereça, confirma e retransmite.',
      'Canal (126 canais, 2400 + n MHz), taxa no ar (250 kbps, 1 ou 2 Mbps) e endereço (3 a 5 bytes) iguais nos dois lados; pacote de até 32 bytes.',
      'Seis pipes de recepção; auto-ACK com até 15 retransmissões; <code>radio.write()</code> devolve <code>true</code> se o ACK chegou.',
      'Alimentação em 3,3 V (os sinais toleram 5 V), capacitor junto ao VCC contra picos de corrente; rádio half-duplex.',
      'Simulador valida a lógica e a ligação; esconde ruído, queda de tensão, rádio real, tempo fino e nível lógico errado.',
      'Sistema ciber-físico: computação, rede e processo físico em malha fechada; o tempo faz parte da correção.',
      'Hard, firm e soft se distinguem pela consequência de perder o prazo. Tempo real é previsibilidade no pior caso.'
    ],
    chave: 'Tempo real não é rápido, é previsível: na pulseira, uma amostra a cada 10 ms e cálculo em até 5 ms (50% de utilização), e nada, nem o log por BLE, pode bloquear o laço.',
    pegadinha: 'CPS não é sinônimo de IoT: o freio ABS é CPS sem internet, e um sensor IoT que só coleta dados não fecha laço nenhum.'
  },
  slides: [
    { titulo: 'O microcontrolador não fala rádio: conversa por SPI com o nRF24L01, e o chip cuida do ar',
      html: `
<div class="diagram"><svg viewBox="0 0 900 200" role="img" aria-label="Microcontrolador, nRF24L01 e o rádio">
  <rect class="node" x="10" y="25" width="170" height="160" rx="10"></rect><text class="lbl" x="25" y="50">Microcontrolador</text>
  <rect class="node hl" x="390" y="25" width="150" height="160" rx="10"></rect><text class="lbl" x="405" y="50">nRF24L01</text>
  <g data-s="1">
    <line class="edge" x1="180" y1="70" x2="390" y2="70"></line><text class="lbl peq mono" x="200" y="65">SCK</text>
    <line class="edge" x1="180" y1="95" x2="390" y2="95"></line><text class="lbl peq mono" x="200" y="90">MOSI</text>
    <line class="edge" x1="180" y1="120" x2="390" y2="120"></line><text class="lbl peq mono" x="200" y="115">MISO</text>
    <line class="edge" x1="180" y1="145" x2="390" y2="145"></line><text class="lbl peq mono" x="200" y="140">CSN</text>
    <text class="lbl peq hl" x="290" y="65">SPI</text></g>
  <g data-s="2">
    <line class="edge" x1="180" y1="165" x2="390" y2="165"></line><text class="lbl peq mono" x="200" y="160">CE</text>
    <line class="edge" x1="180" y1="180" x2="390" y2="180" style="stroke-dasharray:4 4"></line><text class="lbl peq mono muted" x="290" y="177">IRQ (opcional)</text></g>
  <g data-s="3">
    <path class="edge hl" d="M560 80 q12 25 0 50 M585 68 q20 37 0 74 M610 56 q28 49 0 98"></path>
    <text class="lbl peq" x="625" y="40">2,4 GHz</text>
    <rect class="node" x="720" y="60" width="170" height="90" rx="10"></rect><text class="lbl" x="735" y="95">outro nRF24L01</text><text class="lbl peq muted" x="735" y="120">no receptor</text></g>
</svg></div>
<div class="grid g2">
  <div class="card" data-s="1"><span class="lbl">O programa</span>Escreve registradores (canal, endereço, potência) e entrega os bytes do pacote.</div>
  <div class="card" data-s="3"><span class="lbl">O chip</span>Modula, endereça, confirma o recebimento e retransmite sozinho.</div>
</div>` },

    { titulo: 'Os dois lados precisam combinar canal, taxa e endereço, ou nada chega',
      html: `
<table class="tbl">
  <tr><th>Característica</th><th>Valor</th></tr>
  <tr data-s="1"><td>Faixa</td><td>2,4 GHz, banda ISM (a mesma do Wi-Fi e do Bluetooth)</td></tr>
  <tr data-s="2"><td>Canais</td><td>126 (0 a 125), o canal n fica em 2400 + n MHz</td></tr>
  <tr data-s="3"><td>Taxa no ar</td><td>250 kbps, 1 Mbps ou 2 Mbps; menor taxa, mais alcance</td></tr>
  <tr data-s="4"><td>Pacote</td><td>até 32 bytes de carga útil</td></tr>
  <tr data-s="4"><td>Endereço</td><td>3 a 5 bytes</td></tr>
</table>
<div class="grid g2">
  <div class="card" data-s="5"><span class="lbl">Conta</span>Canal 76: 2400 + 76 = 2476 MHz.</div>
  <div class="card hl" data-s="6"><span class="lbl">Sem aviso</span>Canal, taxa ou endereço diferente: nada chega, e nenhuma mensagem de erro aparece.</div>
</div>` },

    { titulo: 'Um receptor escuta até seis endereços ao mesmo tempo, um em cada pipe',
      html: `
<div class="diagram"><svg viewBox="0 0 900 250" role="img" aria-label="Seis pipes de recepção">
  <rect class="node" x="560" y="10" width="330" height="230" rx="10"></rect><text class="lbl" x="575" y="32">Receptor (módulo de controle)</text>
  <g data-s="1">
    <rect class="hl" x="580" y="42" width="290" height="26" rx="4"></rect><text class="lbl peq mono" x="590" y="60">pipe 0 · endereço completo</text>
    <rect class="hl" x="580" y="74" width="290" height="26" rx="4"></rect><text class="lbl peq mono" x="590" y="92">pipe 1 · endereço completo</text></g>
  <g data-s="2">
    <rect class="box" x="580" y="106" width="290" height="26" rx="4"></rect><text class="lbl peq mono" x="590" y="124">pipe 2 · = pipe 1, muda 1 byte</text>
    <rect class="box" x="580" y="138" width="290" height="26" rx="4"></rect><text class="lbl peq mono" x="590" y="156">pipe 3 · = pipe 1, muda 1 byte</text>
    <rect class="box" x="580" y="170" width="290" height="26" rx="4"></rect><text class="lbl peq mono" x="590" y="188">pipe 4 · = pipe 1, muda 1 byte</text>
    <rect class="box" x="580" y="202" width="290" height="26" rx="4"></rect><text class="lbl peq mono" x="590" y="220">pipe 5 · = pipe 1, muda 1 byte</text></g>
  <g data-s="3">
    <rect class="node" x="10" y="70" width="140" height="36" rx="8"></rect><text class="lbl peq" x="25" y="93">peça: meia</text>
    <rect class="node" x="10" y="115" width="140" height="36" rx="8"></rect><text class="lbl peq" x="25" y="138">peça: calça</text>
    <rect class="node" x="10" y="160" width="140" height="36" rx="8"></rect><text class="lbl peq" x="25" y="183">peça: camisa</text>
    <line class="edge" x1="150" y1="88" x2="578" y2="87" marker-end="url(#seta)"></line>
    <line class="edge" x1="150" y1="133" x2="578" y2="119" marker-end="url(#seta)"></line>
    <line class="edge" x1="150" y1="178" x2="578" y2="151" marker-end="url(#seta)"></line>
    <text class="lbl peq muted" x="230" y="225">cada peça transmite para o endereço de um pipe</text></g>
</svg></div>
<p data-s="4">O receptor só aceita pacotes com o endereço de um de seus pipes e sabe de qual pipe veio cada um. Pipes 0 e 1 têm endereço próprio completo; os pipes 2 a 5 repetem os outros bytes do pipe 1 e mudam só um.</p>` },

    { titulo: 'Com auto-ACK, o transmissor sabe se o pacote chegou e retransmite sozinho',
      html: `
<div class="split">
<pre data-s="1"><code>RF24 radio(9, 10);                 // pinos CE, CSN
const byte endereco[6] = "PASS1";  // 5 bytes + '\\0'
void setup() {
  radio.begin();
  radio.setChannel(76);            // igual nos dois lados
  radio.openWritingPipe(endereco);
  radio.stopListening();           // modo transmissor
}
void loop() {
  byte passo = 2;
  bool ok = radio.write(&amp;passo, sizeof(passo)); // true = ACK
}</code></pre>
<div>
  <div class="card" data-s="2"><span class="lbl">Enhanced ShockBurst</span>O receptor devolve um ACK a cada pacote. Sem ACK, o transmissor retransmite até 15 vezes, com atraso configurável.</div>
  <div class="card" data-s="3"><span class="lbl">No receptor</span><code>openReadingPipe(1, endereco)</code>, <code>startListening()</code> e, quando <code>available()</code>, <code>read()</code>.</div>
  <div class="card hl" data-s="4"><span class="lbl">TAPI</span><code>write()</code> devolvendo <code>false</code> várias vezes diz ao módulo que a peça está fora de alcance ou sem bateria.</div>
</div>
</div>` },

    { titulo: 'O nRF24L01 é de 3,3 V, half-duplex e fala SPI',
      html: `
<div class="trap" data-s="1"><h4>5 V no VCC queima o módulo</h4><p>A alimentação é 3,3 V (1,9 a 3,6 V). Só os pinos de sinal toleram 5 V.</p></div>
<div class="rows">
  <div class="row" data-s="2"><b>Picos de corrente</b><span>Na transmissão, derrubam o 3,3 V de algumas placas. Um capacitor (ex.: 10 µF) junto ao VCC/GND resolve. Sintoma: funciona perto, falha "aleatoriamente".</span></div>
  <div class="row" data-s="3"><b>Half-duplex</b><span>Num dado instante, o rádio ou transmite ou recebe.</span></div>
  <div class="row" data-s="4"><b>SPI</b><span>Não é I2C nem UART. No Uno: 11 MOSI, 12 MISO, 13 SCK e um pino qualquer para CSN.</span></div>
</div>` },

    { titulo: 'O simulador roda o firmware de verdade, ligado a componentes virtuais',
      html: `
<div class="card navy" data-s="1"><span class="lbl">Ideia</span>Um microcontrolador virtual executa o seu código, ligado a LED, botão, sensor e display desenhados numa protoboard na tela (ex.: Wokwi, Tinkercad Circuits).</div>
<div class="rows">
  <div class="row" data-s="2"><b>Lógica</b><span>Máquina de estados, <code>millis()</code>, protocolo de linha no Monitor Serial do simulador.</span></div>
  <div class="row" data-s="3"><b>Ligação</b><span>LED com resistor, botão com pull-up, o pino certo no código.</span></div>
  <div class="row" data-s="4"><b>Equipe e documentação</b><span>O circuito vira link ou arquivo no repositório, bom complemento ao README.</span></div>
  <div class="row" data-s="5"><b>Automação</b><span>Alguns rodam por linha de comando: teste do firmware a cada commit.</span></div>
</div>` },

    { titulo: 'Funcionar no simulador prova a lógica, não o produto',
      html: `
<div class="grid g3">
  <div class="card" data-s="1"><span class="lbl">Componentes ideais</span>Sem ruído nem mau contato.</div>
  <div class="card" data-s="1"><span class="lbl">Energia</span>Queda de tensão e pico do rádio quase nunca aparecem.</div>
  <div class="card" data-s="2"><span class="lbl">Rádio</span>Alcance e interferência raramente são fiéis.</div>
  <div class="card" data-s="2"><span class="lbl">Tempo</span>Tempo fino pede osciloscópio na bancada.</div>
  <div class="card hl" data-s="3"><span class="lbl">Nível lógico</span>5 V num pino de 3,3 V "funciona" na tela e queima a placa.</div>
  <div class="card" data-s="3"><span class="lbl">TAPI</span>Valida o alerta de 60 s e 120 s; não mostra a rede caindo.</div>
</div>
<div class="key" data-s="4">O que sobra para a bancada são os erros físicos: alimentação, nível lógico, interferência e tempo.</div>` },

    { titulo: 'Um sistema ciber-físico fecha o laço: lê o mundo, decide e age sobre ele',
      html: `
<div class="diagram"><svg viewBox="0 0 900 220" role="img" aria-label="Laço de um sistema ciber-físico">
  <g data-s="1"><rect class="node ok" x="20" y="80" width="190" height="60" rx="12"></rect><text class="lbl" x="115" y="116" text-anchor="middle">Processo físico</text></g>
  <g data-s="2"><rect class="node" x="350" y="10" width="190" height="56" rx="12"></rect><text class="lbl" x="445" y="44" text-anchor="middle">Sensor</text>
    <path class="edge" d="M115 80 V38 H348" marker-end="url(#seta)"></path></g>
  <g data-s="3"><rect class="node hl" x="690" y="80" width="190" height="60" rx="12"></rect><text class="lbl" x="785" y="116" text-anchor="middle">Computação</text>
    <path class="edge" d="M540 38 H785 V78" marker-end="url(#seta)"></path></g>
  <g data-s="4"><rect class="node warn" x="350" y="154" width="190" height="56" rx="12"></rect><text class="lbl" x="445" y="188" text-anchor="middle">Atuador</text>
    <path class="edge" d="M785 140 V182 H542" marker-end="url(#seta)"></path>
    <path class="edge" d="M350 182 H115 V142" marker-end="url(#seta)"></path></g>
  <text class="lbl peq" x="250" y="118" data-s="5">se a computação atrasa, o atuador age sobre um mundo que já mudou</text>
</svg></div>
<div class="card" data-s="5"><span class="lbl">Definição</span>Integração de computação, rede e processos físicos, em malha fechada: o processo físico afeta a computação, e a computação afeta o processo. Ex.: ABS, marca-passo, bomba de insulina, drones.</div>` },

    { titulo: 'Num CPS, resposta certa que chega tarde é resposta errada',
      html: `
<table class="tbl">
  <tr><th>Tipo</th><th>Perder o prazo…</th><th>Exemplo</th></tr>
  <tr data-s="1"><td><b>Hard</b> (rígido)</td><td>é falha do sistema, pode causar dano</td><td>airbag, freio ABS, marca-passo</td></tr>
  <tr data-s="2"><td><b>Firm</b> (firme)</td><td>torna aquele resultado inútil, mas perdas raras são toleradas</td><td>quadro de vídeo atrasado é descartado</td></tr>
  <tr data-s="3"><td><b>Soft</b> (brando)</td><td>degrada a qualidade; o resultado ainda vale</td><td>interface que demora a atualizar</td></tr>
</table>
<div class="key" data-s="4">Tempo real não significa rápido: significa previsível, com garantia sobre o pior caso.</div>` },

    { titulo: 'Na pulseira, 5 ms de cálculo a cada 10 ms ocupam metade do processador',
      html: `
<div class="diagram"><svg viewBox="0 0 900 150" role="img" aria-label="Linha do tempo das amostras da pulseira">
  <line class="edge" x1="40" y1="100" x2="880" y2="100"></line>
  <g>
    <text class="lbl peq mono" x="50" y="125" text-anchor="middle">0</text><text class="lbl peq mono" x="210" y="125" text-anchor="middle">10</text>
    <text class="lbl peq mono" x="370" y="125" text-anchor="middle">20</text><text class="lbl peq mono" x="530" y="125" text-anchor="middle">30</text>
    <text class="lbl peq mono" x="690" y="125" text-anchor="middle">40</text><text class="lbl peq mono" x="850" y="125" text-anchor="middle">50 ms</text>
  </g>
  <g data-s="1"><line class="edge hl" x1="50" y1="40" x2="50" y2="100"></line><line class="edge hl" x1="210" y1="40" x2="210" y2="100"></line>
    <line class="edge hl" x1="370" y1="40" x2="370" y2="100"></line><line class="edge hl" x1="530" y1="40" x2="530" y2="100"></line>
    <line class="edge hl" x1="690" y1="40" x2="690" y2="100"></line><text class="lbl peq" x="60" y="30">amostra a cada 10 ms (100 Hz)</text></g>
  <g data-s="2"><rect class="ok" x="50" y="70" width="80" height="30"></rect><rect class="ok" x="530" y="70" width="80" height="30"></rect><rect class="ok" x="690" y="70" width="80" height="30"></rect></g>
  <g data-s="2" data-s-out="4"><rect class="ok" x="210" y="70" width="80" height="30"></rect><rect class="ok" x="370" y="70" width="80" height="30"></rect></g>
  <g data-s="4"><rect class="err" x="130" y="70" width="320" height="30"></rect><text class="lbl peq" x="180" y="90">envio BLE bloqueando 20 ms</text>
    <text class="lbl err" x="203" y="62">✕</text><text class="lbl err" x="363" y="62">✕</text></g>
</svg></div>
<div class="rows">
  <div class="row" data-s="2"><b>Prazo</b><span>cada amostra processada em até 5 ms, menor que o período de 10 ms</span></div>
  <div class="row" data-s="3"><b>Utilização</b><span>5 ms ÷ 10 ms = 50% no pior caso, só para o laço principal</span></div>
  <div class="row" data-s="4"><b>Bloqueio</b><span>um envio BLE de 20 ms engole as amostras de 10 e 20 ms; a pessoa pode bater no obstáculo</span></div>
</div>` },

    { titulo: 'O TAPI também é um CPS, com prazo de segundos',
      html: `
<div class="flow" data-s="1">
  <div class="card"><span class="lbl">Sensor</span>botão da peça</div><span class="arr">→</span>
  <div class="card"><span class="lbl">Computação</span>interpretador da rotina</div><span class="arr">→</span>
  <div class="card"><span class="lbl">Atuadores</span>luz e som</div><span class="arr">→</span>
  <div class="card"><span class="lbl">Rede</span>avisa o cuidador</div>
</div>
<p data-s="2">O prazo é de segundos (soft ou firm), mas a previsibilidade importa: a luz que demorou 30 s no piloto quebrou o laço com a pessoa, que achou que tinha errado.</p>
<div class="trap" data-s="3"><h4>CPS não é sinônimo de IoT</h4><p>IoT enfatiza a conexão de objetos à internet; CPS enfatiza o laço com o processo físico e o tempo. O ABS é CPS sem internet nenhuma.</p></div>` },

    { titulo: 'Dobrar a taxa de amostragem pode zerar a folga',
      html: `
<div class="quiz">
  <p class="q">A pulseira passa a amostrar a 200 Hz, e cada amostra continua levando até 5 ms de cálculo. O laço ainda cabe? Sobra espaço para enviar logs por BLE dentro dele?</p>
  <p class="r" data-s="2">Período = 1 ÷ 200 Hz = 5 ms. Utilização = 5 ÷ 5 = <b>100%</b>. Cabe só no limite, sem folga nenhuma: qualquer trabalho extra no laço, como um log por BLE, faz perder o prazo da próxima amostra.</p>
</div>` }
  ]
});

// ===================== AULA S7 · I2C, SPI e JavaScript assíncrono =====================
window.DATA.embarcados.aulas.push({
  semana: 7,
  titulo: 'I2C, SPI e JavaScript assíncrono',
  resumo: {
    pontos: [
      'I2C: síncrono (o mestre gera SCL), half-duplex, dois fios compartilhados (SDA e SCL), endereço de 7 bits, linhas open-drain com pull-up; 100 kHz, 400 kHz ou 1 MHz.',
      'Transação: START, endereço + R/W, ACK, dados com ACK, STOP. O ACK é de quem recebe; na leitura, o mestre dá NACK no último byte.',
      'Byte de endereço = (endereço &lt;&lt; 1) | R/W: 0x68 em leitura vira 0xD1. No <code>Wire</code>, passe o endereço de 7 bits.',
      'Cada byte custa 9 pulsos de clock. Ler 6 bytes de um registrador: 9 bytes × 9 = 81 pulsos, 810 µs a 100 kHz.',
      'SPI: SCK, MOSI, MISO e um CS por escravo (ativo em baixo); full-duplex, sem endereço, sem ACK. Para receber, o mestre envia bytes vazios.',
      'UART para outra placa ou o computador; I2C para muitos sensores com poucos pinos; SPI para muitos dados por segundo (SD, display, nRF24).',
      'Promise: pendente, resolvida ou rejeitada. <code>await</code> suspende só a função <code>async</code>. Event loop: código síncrono, todas as microtarefas, uma tarefa.'
    ],
    chave: 'SPI é full-duplex, com um CS por escravo e sem ACK; I2C é half-duplex, com endereço de 7 bits e ACK a cada byte. No event loop, microtarefas (then, await) passam na frente de setTimeout(…, 0).',
    pegadinha: 'No Wire, passe 0x68 (7 bits), e não 0xD0: quem monta o byte com o bit R/W é a biblioteca.'
  },
  slides: [
    { titulo: 'No I2C, dois fios compartilhados ligam vários dispositivos, cada um com seu endereço',
      html: `
<div class="card navy" data-s="1"><span class="lbl">Imagem</span>Um professor (o mestre) e vários alunos (os escravos) no mesmo canal. O professor chama um nome; só aquele aluno responde "presente" (ACK).</div>
<div class="rows">
  <div class="row" data-s="2"><b>Síncrono</b><span>SCL é o clock, sempre gerado pelo mestre; SDA leva os dados.</span></div>
  <div class="row" data-s="3"><b>Half-duplex</b><span>Um fio de dados só: ou o mestre fala, ou o escravo responde.</span></div>
  <div class="row" data-s="4"><b>Endereço de 7 bits</b><span>2<sup>7</sup> = 128 endereços, 16 reservados: 112 utilizáveis.</span></div>
  <div class="row" data-s="5"><b>Velocidades</b><span>100 kHz (padrão), 400 kHz (fast), 1 MHz (fast-mode plus).</span></div>
</div>` },

    { deck: 'emb-d-i2c' },

    { titulo: 'Na linha open-drain, o 0 sempre ganha, então dois dispositivos juntos não dão curto',
      html: `
<div class="split">
<table class="tbl">
  <tr><th>Dispositivo A</th><th>Dispositivo B</th><th>Linha</th></tr>
  <tr data-s="1"><td>solta</td><td>solta</td><td><b>1</b> (pull-up)</td></tr>
  <tr data-s="2"><td>solta</td><td>puxa</td><td><b>0</b></td></tr>
  <tr data-s="2"><td>puxa</td><td>solta</td><td><b>0</b></td></tr>
  <tr data-s="2"><td>puxa</td><td>puxa</td><td><b>0</b></td></tr>
</table>
<div>
  <div class="card" data-s="3"><span class="lbl">E lógico</span>A linha só fica em 1 se todos soltarem. Por isso cabem vários escravos, e até vários mestres com arbitragem.</div>
  <div class="card hl" data-s="4"><span class="lbl">Sem pull-up</span>Nada funciona: ninguém leva a linha de volta a 1. Muitos módulos já trazem os resistores (ex.: 4,7 kΩ).</div>
</div>
</div>` },

    { titulo: 'O byte de endereço é o endereço de 7 bits deslocado, mais o bit R/W no fim',
      html: `
<p class="big" data-s="1">byte = (endereço &lt;&lt; 1) | R/W</p>
<div class="fita" data-s="2"><span class="cel">1</span><span class="cel">1</span><span class="cel">0</span><span class="cel">1</span><span class="cel">0</span><span class="cel">0</span><span class="cel">0</span><span class="cel hl" data-s-cls="3:ok">?</span></div>
<ol class="steps">
  <li data-s="2">Sensor no endereço 0x68 = 110 1000 (7 bits). Deslocado uma casa à esquerda, abre espaço para o último bit.</li>
  <li data-s="3">Leitura: R/W = 1. O byte fica 1101 0001 = <b>0xD1</b>. Na escrita (R/W = 0), seria 0xD0.</li>
</ol>
<div class="card" data-s="4"><span class="lbl">Folha de dados</span>Quando ela fala em "endereço 0xD0/0xD1", já está mostrando o byte com o bit R/W.</div>` },

    { titulo: 'Para ler um registrador, o mestre escreve o número dele e lê depois de um START repetido',
      html: `
<div class="diagram"><svg viewBox="0 0 760 150" role="img" aria-label="Leitura de 6 bytes a partir de um registrador">
  <text class="lbl peq" x="10" y="35" data-s="1">escrita: diz qual registrador</text>
  <text class="lbl peq" x="332" y="35" data-s="3">leitura: 6 bytes a partir do 0x3B</text>
  <g data-s="1"><rect class="hl" x="10" y="50" width="34" height="44" rx="4"></rect><text class="lbl peq mono" x="27" y="77" text-anchor="middle">S</text><rect class="hl" x="48" y="50" width="84" height="44" rx="4"></rect><text class="lbl peq mono" x="90" y="77" text-anchor="middle">0xD0</text><rect class="ok" x="136" y="50" width="30" height="44" rx="4"></rect><text class="lbl peq mono" x="151" y="77" text-anchor="middle">A</text><rect class="hl" x="170" y="50" width="84" height="44" rx="4"></rect><text class="lbl peq mono" x="212" y="77" text-anchor="middle">0x3B</text><rect class="ok" x="258" y="50" width="30" height="44" rx="4"></rect><text class="lbl peq mono" x="273" y="77" text-anchor="middle">A</text></g>
  <g data-s="2"><rect class="hl" x="292" y="50" width="36" height="44" rx="4"></rect><text class="lbl peq mono" x="310" y="77" text-anchor="middle">Sr</text></g>
  <g data-s="3"><rect class="hl" x="332" y="50" width="84" height="44" rx="4"></rect><text class="lbl peq mono" x="374" y="77" text-anchor="middle">0xD1</text><rect class="ok" x="420" y="50" width="30" height="44" rx="4"></rect><text class="lbl peq mono" x="435" y="77" text-anchor="middle">A</text><rect class="ok" x="454" y="50" width="70" height="44" rx="4"></rect><text class="lbl peq mono" x="489" y="77" text-anchor="middle">dado 1</text><rect class="hl" x="528" y="50" width="30" height="44" rx="4"></rect><text class="lbl peq mono" x="543" y="77" text-anchor="middle">A</text><rect class="box" x="562" y="50" width="36" height="44" rx="4"></rect><text class="lbl peq mono" x="580" y="77" text-anchor="middle">…</text><rect class="ok" x="602" y="50" width="70" height="44" rx="4"></rect><text class="lbl peq mono" x="637" y="77" text-anchor="middle">dado 6</text><rect class="hl" x="676" y="50" width="30" height="44" rx="4"></rect><text class="lbl peq mono" x="691" y="77" text-anchor="middle">N</text><rect class="hl" x="710" y="50" width="34" height="44" rx="4"></rect><text class="lbl peq mono" x="727" y="77" text-anchor="middle">P</text></g>
  <rect class="hl" x="10" y="118" width="18" height="18"></rect><text class="lbl peq" x="34" y="132">mestre envia</text>
  <rect class="ok" x="150" y="118" width="18" height="18"></rect><text class="lbl peq" x="174" y="132">escravo envia</text>
</svg></div>
<div class="grid g2">
  <div class="card" data-s="2"><span class="lbl">START repetido</span>Começa a leitura sem STOP antes: o mestre não solta o barramento entre as duas partes.</div>
  <div class="card" data-s="4"><span class="lbl">Quem dá ACK</span>Quem recebe: o escravo na escrita, o mestre na leitura. O NACK no último byte encerra.</div>
</div>` },

    { titulo: 'Essa leitura de 6 bytes custa 81 pulsos de clock',
      html: `
<ol class="steps">
  <li data-s="1">Escrita (endereço + W, registrador) = 2 bytes; leitura (endereço + R, 6 dados) = 7. Total: <b>9 bytes</b>.</li>
  <li data-s="2">Cada byte: 8 pulsos + 1 de ACK = 9. Total: 9 × 9 = <b>81 pulsos</b>.</li>
  <li data-s="3">A 100 kHz, 10 µs por pulso: <b>810 µs</b> (mais START e STOP). A 400 kHz: ≈ 203 µs.</li>
</ol>
<div class="card hl" data-s="4"><span class="lbl">Pulseira</span>Do orçamento de 5 ms por amostra, a leitura gasta ≈ 16% a 100 kHz e ≈ 4% a 400 kHz.</div>` },

    { titulo: 'No Arduino, a biblioteca Wire monta a transação a partir do endereço de 7 bits',
      html: `
<div class="split">
<pre data-s="1"><code>#include &lt;Wire.h&gt;
const byte SENSOR = 0x68;   // 7 bits; o Wire põe o R/W
void setup() { Wire.begin(); }   // Uno: SDA = A4, SCL = A5
void lerSeis() {
  Wire.beginTransmission(SENSOR);
  Wire.write(0x3B);                         // registrador
  byte erro = Wire.endTransmission(false);  // START repetido
  if (erro != 0) return;                    // 2 = NACK no endereço
  Wire.requestFrom(SENSOR, (byte)6);        // NACK no último + STOP
  while (Wire.available()) usar(Wire.read());
}</code></pre>
<div>
  <div class="card" data-s="2"><span class="lbl">Linhas 5 a 7</span>A parte de escrita. O <code>false</code> pede START repetido em vez de STOP.</div>
  <div class="card" data-s="3"><span class="lbl">Linha 8</span><code>endTransmission</code> devolve 0 se deu tudo certo; 2 quer dizer que ninguém deu ACK ao endereço.</div>
  <div class="card" data-s="4"><span class="lbl">Linha 9</span>A parte de leitura: a biblioteca dá ACK nos bytes e NACK no último.</div>
</div>
</div>` },

    { titulo: 'Passar 0xD0 ao Wire é o erro de quem copiou da folha de dados',
      html: `
<div class="trap" data-s="1"><h4>0xD0 no lugar de 0x68</h4><p>O Wire espera o endereço de 7 bits e desloca sozinho. Com 0xD0, ele chama outro endereço e ninguém responde.</p></div>
<div class="rows">
  <div class="row" data-s="2"><b>Dois sensores iguais</b><span>Mesmo endereço fixo: conflito. Use o pino de seleção (ADDR, AD0) ou um multiplexador I2C.</span></div>
  <div class="row" data-s="3"><b>Distância</b><span>I2C é para centímetros. A capacitância do cabo arredonda as bordas e o pull-up não dá conta.</span></div>
  <div class="row" data-s="4"><b>Scanner I2C</b><span>Tenta todos os endereços e lista quem deu ACK: o primeiro teste quando um sensor "não responde".</span></div>
</div>` },

    { titulo: 'O SPI troca endereços por um fio de seleção por escravo e tem um fio de dados em cada sentido',
      html: `
<div class="diagram"><svg viewBox="0 0 900 240" role="img" aria-label="Barramento SPI com dois escravos">
  <rect class="node" x="10" y="20" width="170" height="210" rx="10"></rect><text class="lbl" x="25" y="135">Mestre</text>
  <rect class="node" x="650" y="20" width="230" height="95" rx="10" data-s-cls="3:hl"></rect><text class="lbl" x="760" y="70">Escravo 1</text>
  <rect class="node" x="650" y="130" width="230" height="95" rx="10" data-s-cls="3:dim"></rect><text class="lbl" x="760" y="180">Escravo 2</text>
  <g data-s="1">
    <line class="edge" x1="180" y1="40" x2="650" y2="40"></line><path class="edge" d="M500 40 V150 H650"></path><text class="lbl peq mono" x="190" y="35">SCK</text>
    <line class="edge" x1="180" y1="60" x2="650" y2="60"></line><path class="edge" d="M530 60 V170 H650"></path><text class="lbl peq mono" x="190" y="55">MOSI</text>
    <line class="edge" x1="180" y1="80" x2="650" y2="80"></line><path class="edge" d="M560 80 V190 H650"></path><text class="lbl peq mono" x="190" y="75">MISO</text>
  </g>
  <g data-s="2">
    <path class="edge" d="M180 120 H600 V100 H650" data-s-cls="3:hl"></path><text class="lbl peq mono" x="190" y="115">CS1</text>
    <line class="edge" x1="180" y1="210" x2="650" y2="210"></line><text class="lbl peq mono" x="190" y="205">CS2</text>
  </g>
  <text class="lbl peq hl" x="190" y="165" data-s="3">CS1 em baixo: só o escravo 1 participa</text>
</svg></div>
<div class="rows">
  <div class="row" data-s="1"><b>SCK, MOSI, MISO</b><span>compartilhados; o mestre gera o clock (nomes novos: COPI, CIPO)</span></div>
  <div class="row" data-s="2"><b>CS (ou SS)</b><span>um por escravo, ativo em nível baixo</span></div>
  <div class="row" data-s="3"><b>Os outros</b><span>deixam o MISO em alta impedância; sem endereço, sem ACK, de MHz a dezenas de MHz</span></div>
</div>` },

    { titulo: 'Em SPI, para receber é preciso enviar',
      html: `
<div class="split">
<pre data-s="1"><code>byte lerRegistrador(byte reg) {
  SPI.beginTransaction(SPISettings(1000000, MSBFIRST, SPI_MODE0));
  digitalWrite(CS, LOW);            // seleciona o escravo
  SPI.transfer(reg);                // envia o comando (volta lixo)
  byte valor = SPI.transfer(0x00);  // byte vazio só para gerar clock
  digitalWrite(CS, HIGH);           // libera
  SPI.endTransaction();
  return valor;
}</code></pre>
<div>
  <div class="card" data-s="2"><span class="lbl">Registradores em anel</span>A cada pulso, o mestre empurra um bit para o escravo e recebe um bit dele. Sem enviar, não há clock.</div>
  <div class="card" data-s="3"><span class="lbl">Modo 0</span>CPOL = 0 (clock repousa em baixo) e CPHA = 0 (amostra na primeira borda, a de subida). Mestre e escravo no mesmo modo.</div>
  <div class="card hl" data-s="4"><span class="lbl">Sem ACK</span>Escravo desligado devolve 0x00 ou 0xFF, sem erro nenhum.</div>
</div>
</div>` },

    { titulo: 'UART, I2C e SPI se escolhem por com quem falar, quantos pinos sobram e quanto dado passa',
      html: `
<table class="tbl">
  <tr><th></th><th>UART</th><th>I2C</th><th>SPI</th></tr>
  <tr data-s="1"><td>Sincronismo</td><td>assíncrona (baud)</td><td>síncrona (SCL)</td><td>síncrona (SCK)</td></tr>
  <tr data-s="1"><td>Fios além do GND</td><td>2 (TX, RX)</td><td>2 (SDA, SCL)</td><td>3 + 1 CS por escravo</td></tr>
  <tr data-s="2"><td>Duplex</td><td>full</td><td>half</td><td>full</td></tr>
  <tr data-s="2"><td>Topologia</td><td>ponto a ponto</td><td>barramento, endereço</td><td>barramento, CS</td></tr>
  <tr data-s="3"><td>Confirmação</td><td>não (paridade opcional)</td><td>ACK/NACK por byte</td><td>não</td></tr>
  <tr data-s="3"><td>Velocidade típica</td><td>9600 a 115200 bps</td><td>100 kHz a 1 MHz</td><td>MHz a dezenas de MHz</td></tr>
</table>
<div class="key" data-s="4">Falar com o computador ou outra placa: UART. Muitos sensores e poucos pinos: I2C. Muitos dados por segundo (SD, display, nRF24) e pinos sobrando: SPI.</div>` },

    { titulo: 'Uma Promise é um vale: o código segue, e a continuação roda quando o valor chega',
      html: `
<div class="flow" data-s="1">
  <div class="card hl"><span class="lbl">pendente</span>o valor ainda não existe</div><span class="arr">→</span>
  <div class="card" data-s="2"><span class="lbl">resolvida</span>com um valor</div><span class="arr" data-s="2">ou</span>
  <div class="card" data-s="2"><span class="lbl">rejeitada</span>com um erro</div>
</div>
<p data-s="3">Depois de resolvida ou rejeitada, a Promise não muda mais.</p>
<div class="rows">
  <div class="row" data-s="4"><b>async</b><span>a função sempre devolve uma Promise</span></div>
  <div class="row" data-s="5"><b>await p</b><span>suspende só aquela função até p resolver; a página segue respondendo a cliques</span></div>
  <div class="row" data-s="6"><b>rejeição</b><span>com <code>await</code>, vira exceção, que se captura com <code>try/catch</code> (ou <code>.catch</code> na cadeia de <code>.then</code>)</span></div>
</div>` },

    { titulo: 'O event loop roda o código síncrono, depois todas as microtarefas, depois uma tarefa',
      html: `
<div class="split">
<pre data-s="1"><code>console.log('A');
setTimeout(() =&gt; console.log('B'), 0);
Promise.resolve().then(() =&gt; console.log('C'));
console.log('D');</code></pre>
<div class="rows">
  <div class="row" data-s="2"><b>1. Síncrono</b><span>A e D, até a pilha esvaziar</span></div>
  <div class="row" data-s="3"><b>2. Microtarefas</b><span>todas: <code>.then</code> e o que vem depois de um <code>await</code> → C</span></div>
  <div class="row" data-s="4"><b>3. Uma tarefa</b><span><code>setTimeout</code>, clique, mensagem → B</span></div>
</div>
</div>
<p class="big" data-s="5">A D C B</p>
<div class="trap" data-s="6"><h4>setTimeout(f, 0) não é "agora"</h4><p>Roda depois do código atual e de todas as microtarefas. E um laço síncrono pesado congela a página: Promise nenhuma salva.</p></div>` },

    { titulo: 'Uma função async roda direto até o primeiro await',
      html: `
<div class="quiz">
<pre><code>console.log('1');
setTimeout(() =&gt; console.log('2'), 0);
(async () =&gt; { console.log('3'); await null; console.log('4'); })();
Promise.resolve().then(() =&gt; console.log('5'));
console.log('6');</code></pre>
  <p class="q">Em que ordem os números aparecem?</p>
  <p class="r" data-s="2"><b>1 3 6 4 5 2.</b> Síncrono: 1, 3 (a função async roda até o <code>await</code>) e 6. Microtarefas, na ordem em que entraram: 4 (enfileirada no <code>await</code>) e 5. Por último, a tarefa do <code>setTimeout</code>: 2.</p>
</div>
<div class="key" data-s="3">Quem espera não pode prender a única thread: no navegador, <code>await</code>; no Arduino, <code>millis()</code> e máquina de estados. Esquecer o <code>await</code> guarda a Promise, não o valor.</div>` }
  ]
});

// ===================== AULA S8 · BLE, MQTT e WebSockets (opcional) =====================
window.DATA.embarcados.aulas.push({
  semana: 8,
  titulo: 'Opcional: BLE, MQTT e WebSockets',
  resumo: {
    pontos: [
      'BLE foi feito para bateria e pouco dado: o dispositivo vira uma pequena tabela de valores identificados por UUID.',
      'GAP: anúncio, varredura e conexão (o periférico anuncia, o central conecta). GATT: os dados depois de conectado (o servidor guarda, o cliente lê e escreve).',
      'Hierarquia do GATT: perfil → serviço → característica → valor (e descritores). UUID de 16 bits é padronizado (bateria 0x180F, nível 0x2A19); dado próprio usa 128 bits.',
      'read, write, notify (o servidor empurra, sem confirmação) e indicate (com confirmação). O cliente liga as notificações pelo CCCD 0x2902. MTU padrão: 20 bytes de dado por notificação.',
      'MQTT: publish/subscribe via broker (TCP 1883; 8883 com TLS). Tópicos hierárquicos; <code>+</code> vale um nível, <code>#</code> vale vários e só no fim.',
      'QoS 0 no máximo uma vez, 1 pelo menos uma (pode duplicar), 2 exatamente uma. Vale por trecho: o assinante recebe no menor dos dois.',
      'retain guarda a última mensagem do tópico para quem assinar depois; o Last Will é publicado se o cliente cair sem DISCONNECT.',
      'WebSocket começa como HTTP com <code>Upgrade</code>, recebe 101 e vira canal full-duplex persistente; é por ele que o navegador fala MQTT.'
    ],
    chave: 'GAP é achar e conectar; GATT é trocar dados depois. No MQTT, publicador e assinante só conhecem o broker e o tópico, e QoS 1 garante a entrega ao custo de possíveis duplicatas.',
    pegadinha: 'WebSocket não é MQTT: o WebSocket é o canal; o MQTT é o protocolo de mensagens que pode viajar dentro dele.'
  },
  slides: [
    { titulo: 'O BLE organiza o dispositivo como uma tabela de valores com nome, e não como um cano de bytes',
      html: `
<div class="grid g2">
  <div class="card" data-s="1"><span class="lbl">Serial</span>Um cano de bytes. Quem programa inventa onde cada mensagem termina.</div>
  <div class="card hl" data-s="2"><span class="lbl">BLE</span>Valores com nome (UUID): "nível de bateria", "último log". Quem conecta lê, escreve ou pede aviso quando o valor muda.</div>
</div>
<p data-s="3">Foi desenhado para dispositivos que vivem de bateria e mandam pouco dado, de vez em quando, como a pulseira mandando logs para o app.</p>
<div class="trap" data-s="4"><h4>BLE não é o Bluetooth dos fones</h4><p>O Bluetooth clássico é outro protocolo. Um não conversa com o outro.</p></div>` },

    { titulo: 'O GAP cuida de achar e conectar; o GATT, de trocar dados depois de conectado',
      html: `
<table class="tbl">
  <tr><th></th><th>GAP (Generic Access Profile)</th><th>GATT (Generic Attribute Profile)</th></tr>
  <tr data-s="1"><td>Cuida de</td><td>anúncio (advertising), varredura (scan), conexão</td><td>organizar e trocar os dados</td></tr>
  <tr data-s="2"><td>Papéis</td><td><b>Periférico</b> anuncia e aceita conexão (a pulseira). <b>Central</b> varre e conecta (o celular).</td><td><b>Servidor</b> guarda os atributos. <b>Cliente</b> lê e escreve neles.</td></tr>
</table>
<div class="trap" data-s="3"><h4>Papel de GAP ≠ papel de GATT</h4><p>Normalmente o periférico é o servidor e o central é o cliente, mas são conceitos diferentes, de camadas diferentes.</p></div>` },

    { titulo: 'O GATT é uma hierarquia: perfil, serviços, características e valores',
      html: `
<div class="diagram"><svg viewBox="0 0 900 250" role="img" aria-label="Hierarquia do GATT">
  <g data-s="1"><rect class="node" x="360" y="10" width="180" height="40" rx="10"></rect><text class="lbl" x="450" y="36" text-anchor="middle">Perfil</text>
    <rect class="node hl" x="40" y="90" width="340" height="50" rx="10"></rect><text class="lbl" x="55" y="112">Serviço: bateria</text><text class="lbl peq mono" x="55" y="131">0x180F</text>
    <rect class="node hl" x="500" y="90" width="360" height="50" rx="10"></rect><text class="lbl" x="515" y="112">Serviço: log da pulseira</text><text class="lbl peq mono" x="515" y="131">19b10000-e8f2-…</text>
    <line class="edge" x1="420" y1="50" x2="210" y2="88" marker-end="url(#seta)"></line><line class="edge" x1="480" y1="50" x2="680" y2="88" marker-end="url(#seta)"></line></g>
  <g data-s="2"><rect class="node ok" x="40" y="175" width="340" height="62" rx="10"></rect><text class="lbl" x="55" y="198">Característica: nível de bateria</text><text class="lbl peq mono" x="55" y="220">0x2A19 · read · valor 87</text>
    <rect class="node ok" x="500" y="175" width="360" height="62" rx="10"></rect><text class="lbl" x="515" y="198">Característica: último log</text><text class="lbl peq mono" x="515" y="220">19b10001-… · read, notify · "dist=123"</text>
    <line class="edge" x1="210" y1="140" x2="210" y2="173" marker-end="url(#seta)"></line><line class="edge" x1="680" y1="140" x2="680" y2="173" marker-end="url(#seta)"></line></g>
</svg></div>
<div class="grid g2">
  <div class="card" data-s="3"><span class="lbl">UUID de 16 bits</span>Padronizado pelo Bluetooth SIG, como o serviço de bateria.</div>
  <div class="card" data-s="4"><span class="lbl">UUID de 128 bits</span>Gerado por você, para dados próprios como o log da pulseira.</div>
</div>` },

    { titulo: 'Cada característica diz como o valor circula: read, write, notify ou indicate',
      html: `
<div class="rows">
  <div class="row" data-s="1"><b>read</b><span>o cliente pede o valor quando quer</span></div>
  <div class="row" data-s="2"><b>write</b><span>o cliente envia um valor, como um comando (com resposta ou <em>without response</em>)</span></div>
  <div class="row" data-s="3"><b>notify</b><span>o servidor empurra o valor novo sempre que muda, sem confirmação</span></div>
  <div class="row" data-s="4"><b>indicate</b><span>como notify, mas o cliente confirma o recebimento</span></div>
</div>
<div class="card hl" data-s="5"><span class="lbl">CCCD (0x2902)</span>Para receber notificações, o cliente escreve nesse descritor da característica. No navegador, <code>startNotifications()</code> faz isso por você.</div>` },

    { titulo: 'Na placa, a ArduinoBLE anuncia, monta o serviço e notifica sem travar o laço',
      html: `
<div class="split">
<pre data-s="1"><code>BLEService servico("19b10000-e8f2-537e-4f6c-d104768a1214");
BLEStringCharacteristic caracLog("19b10001-e8f2-537e-4f6c-d104768a1214",
                    BLERead | BLENotify, 20);       // até 20 bytes
void setup() {
  BLE.begin(); BLE.setAdvertisedService(servico);
  servico.addCharacteristic(caracLog); BLE.addService(servico);
  BLE.advertise();                    // GAP: começa a anunciar
}
void loop() {
  BLE.poll();                         // atende o BLE sem bloquear
  if (BLE.connected() &amp;&amp; millis() - ultimo &gt;= 1000) {
    ultimo = millis(); caracLog.writeValue("dist=123"); } }  // notify</code></pre>
<div>
  <div class="card" data-s="2"><span class="lbl">setup</span>Cria serviço e característica com os UUIDs e começa a anunciar.</div>
  <div class="card" data-s="3"><span class="lbl">loop</span><code>BLE.poll()</code> atende o rádio e volta. Um resumo por segundo vai por notify.</div>
  <div class="card hl" data-s="4"><span class="lbl">Prazo</span>O laço de 10 ms do sensor continua livre. Um log a cada amostra (100 por segundo) congestionaria o enlace e o processador sem ganho para o usuário.</div>
</div>
</div>` },

    { titulo: 'A Web Bluetooth tem as exigências da Web Serial e mais duas',
      html: `
<div class="card" data-s="1"><span class="lbl">Iguais à Web Serial</span>Contexto seguro (HTTPS ou localhost), gesto do usuário para <code>requestDevice()</code> e navegador Chromium.</div>
<div class="rows">
  <div class="row" data-s="2"><b>Serviço declarado</b><span>O serviço precisa estar nos <code>filters</code> ou em <code>optionalServices</code>; senão, o acesso é negado.</span></div>
  <div class="row" data-s="3"><b>UUID</b><span>Os de 128 bits vão em letras minúsculas.</span></div>
  <div class="row" data-s="4"><b>Valor</b><span>Chega como <code>DataView</code>: <code>new TextDecoder().decode(...)</code> transforma em texto.</span></div>
</div>` },

    { titulo: 'Com o MTU padrão, cada notificação leva no máximo 20 bytes de dado',
      html: `
<div class="card" data-s="1"><span class="lbl">Situação</span>A pulseira quer mandar um log de 45 bytes por notify, com o MTU padrão.</div>
<div class="fita" data-s="2"><span class="cel hl">20 bytes</span><span class="cel hl">20 bytes</span><span class="cel hl">5 bytes</span></div>
<p data-s="2">45 ÷ 20 arredondado para cima = <b>3 notificações</b>. Outra saída é negociar um MTU maior.</p>
<div class="trap" data-s="3"><h4>notify pode perder pedaço</h4><p>Não há confirmação: num enlace ruim, uma notificação some. Se cada log importa, numere os pedaços ou use indicate.</p></div>` },

    { titulo: 'No MQTT, quem publica e quem assina só conhecem o broker e o tópico',
      html: `
<div class="card navy" data-s="1"><span class="lbl">Imagem</span>Um quadro de avisos por assunto. Quem tem notícia publica no assunto; quem se interessa assina e recebe tudo o que for publicado ali.</div>
<div class="rows">
  <div class="row" data-s="2"><b>Broker</b><span>Recebe as publicações e entrega aos assinantes (ex.: Mosquitto). Cada cliente mantém uma conexão TCP aberta com ele: porta 1883, ou 8883 com TLS.</span></div>
  <div class="row" data-s="3"><b>Cliente</b><span>Quem publica e/ou assina: o módulo, o celular do cuidador, um painel web.</span></div>
  <div class="row" data-s="4"><b>Tópico</b><span>Texto hierárquico separado por <code>/</code>: <code>tapi/casa42/modulo1/alerta</code>. Não precisa ser criado antes.</span></div>
</div>` },

    { deck: 'emb-d-mqtt' },

    { titulo: 'O + vale exatamente um nível; o # vale todos os níveis abaixo e só pode vir no fim',
      html: `
<div class="quiz">
  <p class="q">O módulo publica em <code>tapi/casa42/modulo1/alerta</code>. Quais assinaturas recebem?<br>(a) <code>tapi/+/modulo1/alerta</code> (b) <code>tapi/casa42/#</code> (c) <code>tapi/+/alerta</code> (d) <code>tapi/#/alerta</code> (e) <code>tapi/casa43/#</code></p>
  <p class="r" data-s="2">Recebem <b>(a)</b> e <b>(b)</b>. (c) não: o <code>+</code> cobre um nível só e faltam dois. (d) é inválida: o <code>#</code> precisa ser o último nível. (e) não: casa43 ≠ casa42.</p>
</div>
<div class="card" data-s="3"><span class="lbl">Detalhe</span><code>tapi/casa42/#</code> casa também com o próprio <code>tapi/casa42</code>: o <code>#</code> aceita zero níveis.</div>` },

    { titulo: 'O QoS vale por trecho: o assinante recebe no menor entre o da publicação e o da assinatura',
      html: `
<div class="diagram"><svg viewBox="0 0 900 120" role="img" aria-label="QoS em cada trecho">
  <rect class="node" x="10" y="35" width="190" height="50" rx="10"></rect><text class="lbl" x="105" y="66" text-anchor="middle">Publicador</text>
  <rect class="node hl" x="355" y="35" width="190" height="50" rx="10"></rect><text class="lbl" x="450" y="66" text-anchor="middle">Broker</text>
  <rect class="node" x="700" y="35" width="190" height="50" rx="10"></rect><text class="lbl" x="795" y="66" text-anchor="middle">Assinante</text>
  <g data-s="1"><line class="edge" x1="200" y1="60" x2="353" y2="60" marker-end="url(#seta)"></line><text class="lbl peq" x="215" y="25">QoS da publicação</text></g>
  <g data-s="2"><line class="edge" x1="545" y1="60" x2="698" y2="60" marker-end="url(#seta)"></line><text class="lbl peq" x="560" y="25">QoS da assinatura</text></g>
  <text class="lbl peq hl" x="560" y="110" data-s="3">entrega = menor dos dois</text>
</svg></div>
<table class="tbl">
  <tr><th>Publicou com</th><th>Assinou com</th><th>Assinante recebe com</th></tr>
  <tr data-s="3"><td>QoS 2</td><td>QoS 0</td><td>QoS 0</td></tr>
  <tr data-s="4"><td>QoS 1</td><td>QoS 2</td><td>QoS 1</td></tr>
</table>` },

    { titulo: 'O HTTP espera o cliente perguntar; o MQTT empurra a mensagem assim que ela chega',
      html: `
<table class="tbl">
  <tr><th></th><th>HTTP</th><th>MQTT</th></tr>
  <tr data-s="1"><td>Modelo</td><td>requisição/resposta, cliente-servidor</td><td>publish/subscribe via broker</td></tr>
  <tr data-s="2"><td>Novidades</td><td>o cliente pergunta de tempos em tempos (polling)</td><td>o broker entrega ao assinante assim que chega</td></tr>
  <tr data-s="3"><td>Conexão</td><td>curta ou reaproveitada; cabeçalhos de texto grandes</td><td>persistente; cabeçalho fixo de 2 bytes</td></tr>
  <tr data-s="4"><td>Acoplamento</td><td>o cliente precisa saber o endereço do servidor</td><td>os dois lados só conhecem o broker e o tópico</td></tr>
  <tr data-s="5"><td>Bom para</td><td>APIs, páginas, consultas pontuais</td><td>telemetria, alertas, muitos dispositivos pequenos</td></tr>
</table>` },

    { titulo: 'Quatro confusões de MQTT e WebSocket que caem em prova',
      html: `
<div class="trap" data-s="1"><h4>QoS 1 não é "exatamente uma vez"</h4><p>Sem PUBACK, o publicador reenvia, e a mensagem pode chegar duas vezes. O assinante precisa tolerar (identificador ou horário na mensagem).</p></div>
<div class="rows">
  <div class="row" data-s="2"><b>Curingas</b><span><code>+</code> é um nível; <code>#</code> são vários (inclusive zero) e só no fim.</span></div>
  <div class="row" data-s="3"><b>Last Will</b><span>Não dispara numa desconexão educada (DISCONNECT); só quando o cliente cai.</span></div>
  <div class="row" data-s="4"><b>WebSocket</b><span>É o transporte, um canal full-duplex aberto com <code>Upgrade</code> e resposta 101. MQTT é o protocolo de mensagens que viaja dentro dele.</span></div>
</div>` },

    { titulo: 'No TAPI, o aviso ao cuidador vai por MQTT com QoS 1, sem prender o botão',
      html: `
<div class="rows">
  <div class="row" data-s="1"><b>QoS 1</b><span>Chega mesmo com a rede instável; a duplicata se reconhece pelo horário na mensagem.</span></div>
  <div class="row" data-s="2"><b>Sem bloquear</b><span>O envio é um estado do <code>loop()</code>, e o botão segue sendo lido (o erro do Caso 1).</span></div>
  <div class="row" data-s="3"><b>Last Will</b><span>Em <code>tapi/casa42/modulo1/status</code>: avisa se o módulo sair do ar.</span></div>
  <div class="row" data-s="4"><b>Autenticação e TLS</b><span>Sem elas, qualquer um publica um alerta falso (Caso 3).</span></div>
</div>
<div class="key" data-s="5">Broker e tópico desacoplam publicador e assinante; QoS 1 entrega com possível duplicata; Last Will e retain mostram se o módulo está no ar.</div>` }
  ]
});

// ===================== GLOSSÁRIO =====================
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
