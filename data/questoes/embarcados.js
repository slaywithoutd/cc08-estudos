// Questões de Sistemas Embarcados e Comunicação no padrão da prova do Inteli:
// 4 alternativas, situação-problema curta e decisão ou diagnóstico justificado.
// Conteúdo das aulas do Prof. Tomaz (slides do Miro): semanas 4, 6 e 7.
// Substituem a lista de questões de data/embarcados.js (carregado antes deste arquivo).
window.DATA.embarcados.questoes = [];

// ===================== SEMANA 4 · INTERFACE COM UM SISTEMA EMBARCADO =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-q01', semana: 4, topico: 'Protocolo comando/resposta/evento', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma equipe testa a página que controla um Arduino Nano pela Web Serial, usando o protocolo de linha do projeto. Ao digitar <code>PING</code>, chega <code>OK PONG</code>. Ao digitar <code>led on</code>, chega <code>ERR COMANDO_DESCONHECIDO</code>.</p>
<p>Qual é a causa mais provável?</p>`,
  alternativas: [
    `As taxas da página e do Arduino estão diferentes, pois com baud errado o Arduino recebe letras trocadas e não reconhece o comando.`,
    `O comando foi escrito em minúsculas, pois o protocolo combina comandos em maiúsculas e o Arduino não reconheceu o texto recebido.`,
    `O LED do pino 9 está queimado, pois a resposta ERR indica que o Arduino detectou uma falha no hardware ligado a ele.`,
    `Faltou o número do pino depois de LED, pois todo comando do protocolo precisa de um argumento numérico para ser aceito.`
  ],
  correta: 1,
  comentarios: [
    `Se o baud estivesse errado, o PING também falharia. Ele funcionou, então a taxa está certa.`,
    `Correta. O protocolo usa letras maiúsculas e argumentos separados por espaço; "led on" não é igual a "LED ON".`,
    `ERR COMANDO_DESCONHECIDO diz que o texto não foi reconhecido; o Arduino nem chegou a mexer no LED.`,
    `No protocolo da aula, LED ON não leva número de pino, e PING também não tem argumento.`
  ] },

{ id: 'emb-q02', semana: 4, topico: 'Protocolo comando/resposta/evento', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Na página, toda linha recebida do Arduino marca como concluído o último comando enviado:</p>
<pre><code>function trataLinha(linha) {
  ultimoComando.concluido = true;
  ultimoComando.resposta = linha;
}</code></pre>
<p>A página envia <code>READ BTN</code>, a pessoa aperta o botão nesse instante, e o comando aparece concluído com a resposta <code>EVT BTN DOWN</code>. O que corrigir?</p>`,
  alternativas: [
    `Concluir o comando só com linhas OK ou ERR e tratar EVT e READY à parte, pois o Arduino as envia sem ser perguntado.`,
    `Aumentar a taxa da porta para 115200 baud, pois a resposta OK chegou atrasada e foi ultrapassada pelo evento que veio depois dela.`,
    `Fazer o Arduino parar de enviar eventos enquanto houver comando pendente, pois o protocolo proíbe mensagens fora da ordem dos comandos.`,
    `Enviar READ BTN duas vezes seguidas, pois a primeira resposta de cada comando costuma se perder no buffer de entrada da página.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Resposta começa com OK ou ERR; evento começa com EVT ou READY e pode chegar a qualquer momento, inclusive entre um comando e sua resposta.`,
    `A taxa não muda a ordem das mensagens. O evento chegou primeiro porque o botão foi apertado antes de o Arduino responder.`,
    `O protocolo prevê justamente mensagens assíncronas (EVT, READY); o erro é da página, que não olha o prefixo.`,
    `Respostas não se perdem no buffer; repetir o comando só gera mais respostas para a página tratar errado.`
  ] },

{ id: 'emb-q03', semana: 4, topico: 'Comunicação serial', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um módulo de monitoramento envia pela serial, em 8N1, uma linha de <b>48 bytes</b> (já contando o <code>\\r\\n</code>) a cada <b>40 ms</b>. A <b>9600 baud</b>, as linhas começam a se acumular e chegam cada vez mais atrasadas.</p>
<p>Qual é o diagnóstico e a decisão adequada?</p>`,
  alternativas: [
    `Cada linha leva 40 ms (48 × 8 bits ÷ 9600), igual ao intervalo; basta enviar a cada 41 ms para as linhas pararem de se acumular.`,
    `Cada linha leva 50 ms (48 × 10 bits ÷ 9600), mais que o intervalo; usar 115200 baud nos dois lados faz cada linha levar cerca de 4 ms.`,
    `Cada linha leva 5 ms (48 ÷ 9600); o acúmulo vem do buffer de 64 bytes do Arduino, que precisa ser aumentado para caber a linha.`,
    `Cada linha leva 50 ms; subir para 115200 baud só no Arduino resolve, pois a página detecta a nova taxa e se ajusta sozinha.`
  ],
  correta: 1,
  comentarios: [
    `Em 8N1 cada byte ocupa 10 bits no fio (início, 8 de dados, parada), não 8.`,
    `Correta. 48 × 10 = 480 bits; 480 ÷ 9600 = 0,05 s = 50 ms. A 115200: 480 ÷ 115200 ≈ 4,2 ms, bem abaixo dos 40 ms.`,
    `9600 baud não são 9600 bytes por segundo: em 8N1 são 960 bytes por segundo.`,
    `A conta está certa, mas os dois lados precisam usar a mesma taxa; a página não se ajusta sozinha.`
  ] },

{ id: 'emb-q04', semana: 4, topico: 'Comunicação serial', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um transmissor de rádio envia <b>2400 baud</b> usando <b>4 símbolos diferentes</b>. Um integrante da equipe diz que, por definição, a taxa é de 2400 bits por segundo.</p>
<p>Qual é a taxa em bits por segundo e por quê?</p>`,
  alternativas: [
    `2400 bps, pois baud e bps são sempre o mesmo número, já que cada símbolo enviado representa exatamente um bit.`,
    `9600 bps, pois cada um dos 4 símbolos diferentes carrega 4 bits, e a taxa fica 2400 × 4.`,
    `4800 bps, pois bps = baud × log₂(M) e log₂(4) = 2, então cada símbolo carrega 2 bits.`,
    `600 bps, pois os 4 símbolos dividem a taxa entre si, e a taxa fica 2400 ÷ 4.`
  ],
  correta: 2,
  comentarios: [
    `Isso só vale quando há 2 símbolos (M = 2, log₂2 = 1), como na serial do Arduino.`,
    `4 símbolos diferentes representam 2 bits cada (00, 01, 10, 11), não 4.`,
    `Correta. bps = 2400 × log₂(4) = 2400 × 2 = 4800.`,
    `Mais símbolos aumentam os bits por símbolo; a taxa em bps não diminui.`
  ] },

{ id: 'emb-q05', semana: 4, topico: 'Bytes e delimitador', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>A página lê a porta só com o <code>TextDecoderStream</code>, sem separar linhas, e testa a conexão assim:</p>
<pre><code>const { value } = await leitor.read();
if (value === 'OK PONG') marcaConectado();</code></pre>
<p>Às vezes a página marca "conectado", às vezes não, mesmo com o Arduino respondendo sempre. O que explica e o que fazer?</p>`,
  alternativas: [
    `O Arduino às vezes não responde ao PING; a página deve repetir o PING até a comparação dar certo.`,
    `A comparação deveria ser com 'OK PONG\\n', pois cada read() devolve exatamente uma linha, com o \\n no fim.`,
    `O TextDecoderStream troca algumas letras; a página deve comparar os bytes recebidos em vez do texto.`,
    `read() entrega pedaços de tamanho qualquer; é preciso juntar num buffer até o \\n e comparar a linha completa.`
  ],
  correta: 3,
  comentarios: [
    `O enunciado diz que o Arduino responde sempre; repetir o PING não resolve a forma como a página lê.`,
    `read() não respeita as mensagens: pode trazer "OK PO" numa leitura e "NG\\r\\n" na seguinte. E o println manda \\r\\n, não só \\n.`,
    `O decodificador converte os bytes corretamente; o problema é o tamanho do pedaço.`,
    `Correta. A serial entrega bytes, não mensagens. O receptor junta os pedaços até o delimitador \\n.`
  ] },

{ id: 'emb-q06', semana: 4, topico: 'Bytes e delimitador', dificuldade: 'fácil', formato: 'codigo',
  enunciado: `<p>No Arduino, um aluno monta a linha recebida assim:</p>
<pre><code>void loop() {
  char c = Serial.read();
  linha += c;
  // ... procura o '\\n' em linha
}</code></pre>
<p>A variável <code>linha</code> se enche de caracteres estranhos mesmo quando a página não envia nada. Qual correção resolve?</p>`,
  alternativas: [
    `Trocar o println da página por print, pois o \\r\\n enviado no fim de cada linha é o que aparece como caractere estranho.`,
    `Usar uma taxa mais alta nos dois lados, pois a 9600 baud os bytes chegam incompletos e viram caracteres estranhos na variável.`,
    `Ler só quando Serial.available() for maior que 0, pois Serial.read() devolve -1 quando o buffer está vazio.`,
    `Colocar delay(100) antes do Serial.read(), pois assim os dados têm tempo de chegar antes de cada leitura.`
  ],
  correta: 2,
  comentarios: [
    `O problema aparece mesmo sem a página enviar nada; não vem do fim de linha.`,
    `A taxa não cria bytes do nada; o lixo aparece porque o código lê o buffer vazio.`,
    `Correta. available() diz quantos bytes esperam no buffer; com o buffer vazio, read() devolve -1, que entra na linha como lixo.`,
    `O delay deixa o loop parado e continua lendo -1 quando não chegou nada.`
  ] },

{ id: 'emb-q07', semana: 4, topico: 'Web Serial API', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um terapeuta abre a página de controle no <b>Firefox</b>. Ao clicar em "Conectar", nada acontece, e o console mostra que <code>navigator.serial</code> não existe. No computador da equipe, com Chrome, a página funciona.</p>
<p>Qual é a decisão adequada?</p>`,
  alternativas: [
    `Usar Chrome ou Edge, pois a Web Serial API só existe nos navegadores baseados no Chromium.`,
    `Reinstalar o driver do Arduino no computador do terapeuta, pois é o driver que cria o objeto navigator.serial no navegador.`,
    `Trocar a taxa da página para 9600 baud, pois o Firefox só aceita portas seriais abertas nas taxas mais baixas.`,
    `Chamar porta.open() antes de requestPort(), pois no Firefox a porta precisa estar aberta antes de aparecer o seletor.`
  ],
  correta: 0,
  comentarios: [
    `Correta. A Web Serial API está disponível em alguns navegadores (os baseados no Chromium). O monitor serial da aula confere isso e avisa "Use Chrome ou Edge".`,
    `navigator.serial é do navegador, não do driver; no Firefox ele não existe.`,
    `Sem navigator.serial, nenhuma taxa funciona; a escolha do baud vem depois de abrir a porta.`,
    `Sem requestPort() não há porta para abrir; e a função nem existe nesse navegador.`
  ] },

{ id: 'emb-q08', semana: 4, topico: 'Web Serial API', dificuldade: 'fácil', formato: 'codigo',
  enunciado: `<p>O Arduino tem <code>Serial.begin(115200);</code> e a página abre a porta assim:</p>
<pre><code>const porta = await navigator.serial.requestPort();
await porta.open({ baudRate: 9600 });</code></pre>
<p>A porta abre sem erro, mas no log aparecem caracteres sem sentido. Qual é o diagnóstico?</p>`,
  alternativas: [
    `Falta ligar o TextDecoderStream, pois sem ele os bytes aparecem como caracteres sem sentido na tela.`,
    `O cabo USB não suporta 115200 baud, pois essa taxa é alta demais para a ligação entre a placa e o computador.`,
    `O Arduino precisa de um delay depois de cada println, pois a página não consegue ler bytes enviados em sequência.`,
    `As taxas dos dois lados são diferentes; a página deve abrir a porta com baudRate 115200, igual ao Serial.begin.`
  ],
  correta: 3,
  comentarios: [
    `Mesmo com o decodificador, bytes lidos na taxa errada continuam errados.`,
    `115200 é a taxa usada na própria aula com o Arduino Nano pela USB.`,
    `A serial guarda os bytes no buffer; não é preciso pausar entre envios.`,
    `Correta. Os dois lados precisam estar configurados para usar a mesma taxa.`
  ] },

{ id: 'emb-q09', semana: 4, topico: 'Montagem e INPUT_PULLUP', dificuldade: 'fácil', formato: 'codigo',
  enunciado: `<p>O botão está ligado entre o pino D2 e o GND, sem resistor. O código é:</p>
<pre><code>pinMode(2, INPUT_PULLUP);
// ...
if (digitalRead(2) == HIGH) Serial.println("EVT BTN DOWN");</code></pre>
<p>A página recebe <code>EVT BTN DOWN</code> o tempo todo com o botão solto, e as mensagens param quando ele é apertado. O que corrigir?</p>`,
  alternativas: [
    `Enviar o evento quando o pino ler LOW, pois com INPUT_PULLUP o botão solto lê HIGH e o apertado lê LOW.`,
    `Colocar um resistor de 220 Ω entre o botão e o GND, pois sem resistor o pino fica sempre em HIGH.`,
    `Trocar INPUT_PULLUP por INPUT, pois o resistor interno inverte a leitura e por isso o código fica ao contrário.`,
    `Ligar o botão ao 5 V em vez do GND e manter o código, pois assim apertar o botão leva o pino para HIGH.`
  ],
  correta: 0,
  comentarios: [
    `Correta. O pull-up interno mantém o pino em HIGH; apertar o botão liga o pino ao GND e a leitura vira LOW.`,
    `O resistor de 220 Ω da montagem é do LED. O botão usa o pull-up interno, sem resistor externo.`,
    `Com INPUT e sem resistor, o pino solto fica sem nível definido e a leitura varia ao acaso.`,
    `Com o pull-up ligado, o pino já está em HIGH; ligar o botão ao 5 V não muda nada ao apertar.`
  ] },

{ id: 'emb-q10', semana: 4, topico: 'Bloqueante × não bloqueante', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>No firmware de um módulo, o <code>loop()</code> chama <code>esperaComando()</code>, que só retorna quando chega uma linha inteira. A equipe quer que o LED de vida pisque a cada 500 ms e que apertar o botão gere <code>EVT BTN DOWN</code>. Na prática, o LED só muda quando chega um comando, e apertar o botão não gera evento.</p>
<p>Qual é a decisão adequada?</p>`,
  alternativas: [
    `Aumentar o buffer de entrada da serial, pois os comandos ficam presos no buffer e impedem o loop de chegar ao LED e ao botão.`,
    `Colocar um delay(500) dentro de esperaComando() para trocar o LED, pois assim ele pisca enquanto o código espera a linha.`,
    `Reescrever o loop no modelo não bloqueante: ler só o que já chegou, piscar com millis e verificar o botão a cada volta.`,
    `Fazer a página enviar PING a cada 500 ms, pois cada comando destrava o loop e o LED e o botão passam a ser atendidos.`
  ],
  correta: 2,
  comentarios: [
    `O buffer não é o problema: o código fica preso esperando a linha e não faz mais nada enquanto isso.`,
    `O delay também para o programa; o código continua preso na espera e o botão segue sem ser verificado.`,
    `Correta. No modelo não bloqueante cada tarefa faz um pouco e devolve o controle ao loop(); as três parecem simultâneas.`,
    `Faz o módulo depender da página e um aperto entre dois PINGs ainda se perde; a causa (o bloqueio) continua.`
  ] },

{ id: 'emb-q11', semana: 4, topico: 'Bloqueante × não bloqueante', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Num firmware bloqueante, em que o loop espera a linha inteira antes de executar, a página envia <code>WAIT 5000</code> e, logo em seguida, <code>PING</code>. O <code>OK PONG</code> só aparece cerca de 5 segundos depois.</p>
<p>Onde o PING ficou durante esse tempo?</p>`,
  alternativas: [
    `Na página, que segura o PING até receber a resposta do WAIT, pois a Web Serial só envia um comando de cada vez.`,
    `No buffer de entrada da serial do Arduino, pois os bytes chegaram, mas o código só volta a ler quando termina a espera.`,
    `Em lugar nenhum: o PING se perdeu e a página o reenviou sozinha depois de 5 segundos sem resposta.`,
    `No Arduino já respondido, pois o OK PONG saiu na hora e é a página que demora 5 segundos para mostrar a linha.`
  ],
  correta: 1,
  comentarios: [
    `A página envia na hora; nada no código dela espera a resposta antes do próximo envio.`,
    `Correta. Os bytes ficam guardados no buffer (64 bytes no Nano) até o código chamar a leitura de novo.`,
    `A página da aula não reenvia comandos; e o PING foi respondido, só que tarde.`,
    `Enquanto espera os 5 s, o código bloqueante não faz mais nada, nem responde.`
  ] },

{ id: 'emb-q12', semana: 4, topico: 'Bloqueante × não bloqueante', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>No firmware não bloqueante, um integrante muda a leitura da serial:</p>
<pre><code>void recebeSerial() {
  while (Serial.available() == 0) { }
  char c = Serial.read();
  // ... junta c na linha
}
void loop() {
  recebeSerial();
  piscaLedVida();   // usa millis()
  verificaBotao();
}</code></pre>
<p>Depois da mudança, o LED de vida para de piscar quando a página não envia nada. Qual é o diagnóstico?</p>`,
  alternativas: [
    `O millis() parou de contar, pois enquanto há bytes no buffer o contador de tempo do Arduino fica suspenso.`,
    `O while deveria ser trocado por um delay(10), pois o laço vazio ocupa todo o processador e o delay libera tempo para as outras tarefas.`,
    `O LED para porque piscaLedVida() lê o pino com digitalRead(), e essa leitura não funciona em pino de saída.`,
    `O while espera um byte chegar e prende o loop, que volta a ser bloqueante; ler só se available() for maior que 0.`
  ],
  correta: 3,
  comentarios: [
    `millis() continua contando; quem para é o loop, que não chega mais a piscaLedVida().`,
    `O delay também prende o loop; e com o while o código continua esperando o byte.`,
    `O LED piscava antes da mudança com o mesmo piscaLedVida(); a causa está no while novo.`,
    `Correta. A regra do modelo não bloqueante é: nenhum delay() e nenhum laço que espere algo acontecer.`
  ] }
);

// ===================== SEMANA 6 · SISTEMAS CIBERFÍSICOS =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-q13', semana: 6, topico: 'Sistemas ciberfísicos', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Uma equipe discute se o seu protótipo é um sistema ciberfísico. Ele tem um computador com a aplicação de controle, um Arduino gateway e vários módulos com LED, buzzer e botão, ligados por rádio. Nada está ligado à Internet.</p>
<p>I. É um sistema ciberfísico, pois integra computação com o mundo físico por sensores (botões) e atuadores (LED, buzzer), em módulos ligados por uma rede.<br>
II. Não é um sistema ciberfísico, pois para isso os módulos precisariam estar conectados à Internet.<br>
III. O tempo faz parte da correção: um aviso de botão que chega depois de a etapa terminar é uma falha.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `I e III, apenas.`, `II e III, apenas.`, `I, II e III.`],
  correta: 1,
  comentarios: [
    `A III também está certa: num sistema ciberfísico o timing é importante.`,
    `Correta. CPS é a integração entre computação e componentes físicos; não depende de Internet, e o computador precisa agir no tempo do sistema físico.`,
    `A II está errada: a aula destaca que um CPS não é só usar a Internet para a comunicação.`,
    `A II está errada: Internet não é requisito de um sistema ciberfísico.`
  ] },

{ id: 'emb-q14', semana: 6, topico: 'Sistemas ciberfísicos', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Os módulos funcionaram sem falhas na bancada da faculdade. Na casa de um paciente, instalados perto do roteador Wi-Fi e do micro-ondas, alguns comandos do gateway não chegam aos módulos. Um integrante propõe reescrever o firmware do ATtiny85.</p>
<p>Qual particularidade de sistemas ciberfísicos explica o caso e o que fazer primeiro?</p>`,
  alternativas: [
    `A rede sofre interferência do ambiente, pois Wi-Fi e micro-ondas usam 2,4 GHz; testar no local e reenviar o que não for confirmado.`,
    `O firmware do ATtiny85 tem um defeito que só aparece fora da faculdade; reescrevê-lo do zero e testar de novo na bancada é o caminho mais seguro.`,
    `Rádio de 2,4 GHz não funciona dentro de casas; a solução é ligar cada módulo ao computador por um cabo USB próprio.`,
    `A causa é a taxa da serial entre o computador e o gateway; baixá-la para 9600 baud deixa a transmissão mais lenta, porém bem mais confiável.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Num CPS as partes ficam expostas ao ambiente e a rede é mais suscetível a interferência. O gateway da aula já espera a confirmação do módulo, o que permite reenviar.`,
    `O mesmo firmware funcionou na bancada; o que mudou foi o ambiente.`,
    `Funcionou na bancada e falha só em alguns comandos; cabo para cada módulo desfaz a arquitetura do projeto.`,
    `Os comandos chegam ao gateway; a perda acontece no trecho de rádio, entre o gateway e os módulos.`
  ] },

{ id: 'emb-q15', semana: 6, topico: 'Sistemas ciberfísicos', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>A equipe quer que os módulos, alimentados por pilha, respondam ao comando na hora, com o rádio sempre ligado, e que a pilha dure vários meses. Os testes mostram que, com o rádio sempre ligado, a pilha dura poucos dias.</p>
<p>Qual é a leitura correta da situação?</p>`,
  alternativas: [
    `É um problema de segurança: o rádio sempre ligado deixa o módulo exposto a ataques pela rede, e são esses ataques que consomem a pilha.`,
    `Dá para ter os dois com um microcontrolador mais rápido, pois ele termina o trabalho antes e passa a gastar menos.`,
    `A duração da pilha não importa num sistema ciberfísico, pois esses sistemas não têm restrição de energia.`,
    `São requisitos contraditórios (alto desempenho × baixa energia); é preciso escolher um equilíbrio, como o tempo de rádio ligado.`
  ],
  correta: 3,
  comentarios: [
    `Segurança é outro requisito; o consumo vem do rádio ligado o tempo todo.`,
    `O rádio sempre ligado gasta energia mesmo com o processador parado; trocar o microcontrolador não muda isso.`,
    `Consumo de energia aparece na aula como um dos desafios de sistemas embarcados.`,
    `Correta. CPS é cheio de requisitos contraditórios; não há escolha que ganhe em tudo, então a equipe decide o equilíbrio pelo que o exercício precisa.`
  ] },

{ id: 'emb-q16', semana: 6, topico: 'Sensores e atuadores', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma esteira de triagem tem: um <b>sensor de força resistivo (FSR)</b> que detecta o peso da caixa, um <b>servomotor</b> que desvia caixas pesadas, um <b>LED</b> de alerta e um <b>botão</b> de parada.</p>
<p>Qual classificação está correta?</p>`,
  alternativas: [
    `Sensores: FSR, botão e LED, pois o LED também informa o estado da esteira; atuador: só o servomotor.`,
    `Sensores: FSR e servomotor, pois o servo mede o próprio ângulo; atuadores: LED e botão.`,
    `Sensores: FSR e botão; atuadores: servomotor e LED.`,
    `Sensor: só o botão; atuadores: FSR, servomotor e LED, pois todos recebem tensão do microcontrolador.`
  ],
  correta: 2,
  comentarios: [
    `O LED recebe um comando e age no mundo (acende): é atuador.`,
    `O servomotor recebe um comando e gira: é atuador. O botão é lido pelo microcontrolador: é sensor.`,
    `Correta. Do mundo para o computador (FSR, botão): sensor. Do computador para o mundo (servo, LED): atuador.`,
    `Receber tensão não define o tipo; o FSR lê a força e manda um sinal de entrada.`
  ] },

{ id: 'emb-q17', semana: 6, topico: 'Arquitetura do protótipo', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Para ganhar tempo, a equipe gravou o mesmo firmware em dois ATtiny85, os dois com <code>ID_MODULO 2</code>. Ao enviar <code>2:1</code> ao gateway, os LEDs dos dois módulos acendem e às vezes o gateway avisa que o módulo não confirmou.</p>
<p>Qual é a decisão adequada?</p>`,
  alternativas: [
    `Enviar *:1 em vez de 2:1, pois o comando para todos os módulos evita que dois módulos disputem a mesma confirmação.`,
    `Aumentar a potência do rádio do gateway, pois a falta de confirmação indica que o sinal não chega com força aos módulos.`,
    `Gravar um ID diferente em cada módulo (de 1 a 254), pois dois módulos com o mesmo número respondem juntos.`,
    `Baixar a taxa da serial do gateway, pois os dois módulos respondem ao mesmo tempo e a serial não dá conta das duas respostas.`
  ],
  correta: 2,
  comentarios: [
    `O comando para todos acende todos; continua impossível falar com um módulo só.`,
    `O sinal chega: os dois módulos receberam e acenderam. O problema é os dois responderem ao mesmo endereço.`,
    `Correta. Cada módulo precisa de um número próprio; o comentário do firmware da aula avisa disso.`,
    `As respostas atrapalhadas acontecem no rádio, antes da serial; a taxa da serial não é a causa.`
  ] },

{ id: 'emb-q18', semana: 6, topico: 'Sistemas ciberfísicos', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Num seminário, um grupo compara um <b>forno de micro-ondas</b> (um microcontrolador, teclado, sensor da porta e magnetron) com um <b>carro</b> que tem dezenas de ECUs (iluminação, câmbio, bateria) ligadas por barramento.</p>
<p>Qual comparação está correta?</p>`,
  alternativas: [
    `O micro-ondas não é um sistema embarcado, pois não tem sistema operacional; o carro é embarcado porque roda Linux nas ECUs.`,
    `O micro-ondas é embarcado: um módulo com sensores e atuadores; o carro é ciberfísico: vários módulos ligados em rede.`,
    `Os dois só seriam ciberfísicos se estivessem ligados à Internet; sem isso, são apenas circuitos eletrônicos comuns.`,
    `O carro é um sistema embarcado e o micro-ondas é ciberfísico, pois o micro-ondas age diretamente sobre um objeto físico.`
  ],
  correta: 1,
  comentarios: [
    `Sistema embarcado é CPU, memória e interfaces ligadas ao mundo físico; não depende de sistema operacional.`,
    `Correta. CPS = embarcado + ambiente físico: vários módulos computacionais, cada um com sensores e atuadores, ligados por uma malha de interconexão.`,
    `Internet não é requisito; a aula diz que CPS não é só usar a Internet.`,
    `Os dois agem sobre o mundo físico; o que caracteriza o carro como CPS são os vários módulos interligados.`
  ] }
);

// ===================== SEMANA 7 · INTERFACES DE COMUNICAÇÃO E APLICAÇÃO DE CONTROLE =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-q19', semana: 7, topico: 'Interfaces de comunicação', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um integrante novo desenha a arquitetura do protótipo: computador com a aplicação de controle, Arduino Uno + nRF24L01 como gateway e vários ATtiny85 + nRF24L01 como módulos.</p>
<p>Qual interface liga cada trecho?</p>`,
  alternativas: [
    `Computador ⇄ gateway por rádio de 2,4 GHz; gateway ⇄ módulos por USB serial; microcontrolador ⇄ nRF24L01 por UART.`,
    `Computador ⇄ gateway por I2C; gateway ⇄ módulos por SPI; microcontrolador ⇄ nRF24L01 por USB serial.`,
    `Computador ⇄ gateway por USB serial; gateway ⇄ módulos por SPI; microcontrolador ⇄ nRF24L01 por rádio de 2,4 GHz.`,
    `Computador ⇄ gateway por USB serial; gateway ⇄ módulos por rádio de 2,4 GHz; microcontrolador ⇄ nRF24L01 por SPI.`
  ],
  correta: 3,
  comentarios: [
    `O computador fala com o gateway pelo cabo USB (Web Serial); o rádio fica entre o gateway e os módulos.`,
    `A página usa Web Serial, que é serial pela USB; o nRF24L01 é ligado ao microcontrolador por SPI.`,
    `SPI é a ligação por fio entre o microcontrolador e o seu nRF24L01; entre gateway e módulos é o rádio.`,
    `Correta. Uma mensagem da página até o LED do módulo passa pelas três interfaces.`
  ] },

{ id: 'emb-q20', semana: 7, topico: 'Interfaces de comunicação', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe precisa ligar <b>5 sensores</b> de temperatura a um Arduino que só tem <b>2 pinos livres</b>. Os sensores são lidos uma vez por segundo, então velocidade não é problema.</p>
<p>Qual interface escolher?</p>`,
  alternativas: [
    `UART, pois ela usa só 2 fios (Tx e Rx) e por isso aceita vários sensores ligados nos mesmos dois pinos.`,
    `SPI, pois é a mais rápida das três e usa poucos fios, o que cabe nos 2 pinos livres.`,
    `I2C, pois vários dispositivos compartilham os mesmos 2 fios (SDA e SCL) e cada um é escolhido pelo seu endereço.`,
    `Qualquer uma das três, pois UART, I2C e SPI usam 2 fios e aceitam o mesmo número de dispositivos.`
  ],
  correta: 2,
  comentarios: [
    `A UART é ponto a ponto: liga 2 dispositivos, não 5 nos mesmos fios.`,
    `O SPI usa MOSI, MISO e SCK mais um fio CS por dispositivo: 3 + 5 = 8 pinos.`,
    `Correta. I2C é o caso de muitos sensores com poucos pinos.`,
    `SPI usa 4 fios ou mais, e a UART liga só 2 dispositivos.`
  ] },

{ id: 'emb-q21', semana: 7, topico: 'Interfaces de comunicação', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>No guia que a equipe escreveu para os novos integrantes, há as afirmações a seguir.</p>
<p>I. A UART não tem fio de clock, por isso os dois lados precisam combinar a mesma taxa.<br>
II. No SPI, cada dispositivo precisa de um fio de seleção (CS) próprio.<br>
III. O nRF24L01 do projeto se comunica com o microcontrolador por UART.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `I e II, apenas.`, `II e III, apenas.`, `I, II e III.`],
  correta: 1,
  comentarios: [
    `A II também está certa: no SPI o mestre escolhe o dispositivo pelo fio CS dele.`,
    `Correta. UART é assíncrona; SPI usa um CS por dispositivo. O nRF24L01 é ligado por SPI, não por UART.`,
    `A III está errada: o nRF24L01 usa SPI.`,
    `A III está errada: o nRF24L01 usa SPI.`
  ] },

{ id: 'emb-q22', semana: 7, topico: 'Aplicação de controle', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>No monitor serial (versão 1 da aplicação de controle), a leitura ficou assim:</p>
<pre><code>buffer += decoder.decode(value, { stream: true });
const lines = buffer.split(/\\r?\\n/);
buffer = '';
lines.forEach(addLine);</code></pre>
<p>De vez em quando o log mostra uma mensagem partida em duas linhas, como <code>OK PO</code> e <code>NG</code>. Qual correção resolve?</p>`,
  alternativas: [
    `Trocar buffer = '' por buffer = lines.pop(), que guarda o último pedaço, talvez incompleto, para a próxima leitura.`,
    `Trocar o split(/\\r?\\n/) por split('\\n'), pois a expressão regular separa a linha também no meio das palavras.`,
    `Subir a taxa da porta nos dois lados, pois com mais velocidade a mensagem inteira chega numa única leitura e não se parte.`,
    `Colocar um atraso antes de cada read(), pois esperando um pouco a linha termina de chegar antes de ser lida.`
  ],
  correta: 0,
  comentarios: [
    `Correta. O último elemento do split é o que veio depois do último \\n: se a linha ainda não terminou, ele precisa esperar o resto.`,
    `A expressão separa só em \\r\\n ou \\n; trocá-la deixaria o \\r no fim das linhas e não resolve o corte.`,
    `Em qualquer taxa read() entrega pedaços de tamanho qualquer; o corte continua possível.`,
    `Esperar diminui a chance, mas não garante: a solução é guardar o pedaço incompleto.`
  ] },

{ id: 'emb-q23', semana: 7, topico: 'Aplicação de controle', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>A terapeuta mudou o tempo de espera de uma etapa no arquivo <code>exercicio.qjo</code>, salvou e recarregou a página de controle. O exercício continua rodando com o tempo antigo.</p>
<p>O que explica e o que fazer?</p>`,
  alternativas: [
    `A página guarda o exercício na memória do Arduino; é preciso regravar o firmware do gateway com o tempo novo.`,
    `O navegador só lê arquivos .qjo na primeira vez; é preciso limpar o histórico para ele ler o arquivo de novo.`,
    `Os módulos guardam o tempo de cada etapa; é preciso desligar e religar os ATtiny85 para eles receberem o valor.`,
    `A página executa o exercicio.js gerado pelo compilador; é preciso compilar o exercicio.qjo de novo antes de executar.`
  ],
  correta: 3,
  comentarios: [
    `O exercício roda na aplicação de controle, no computador; o gateway só repassa os comandos.`,
    `O navegador não lê o .qjo: quem roda é o .js gerado a partir dele.`,
    `Os módulos só recebem comandos (piscar, parar); o tempo da etapa fica no exercício.`,
    `Correta. Antes da execução é preciso compilar: exercicio.qjo → compilador → exercicio.js.`
  ] },

{ id: 'emb-q24', semana: 7, topico: 'Promises e async/await', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Uma etapa do exercício foi escrita assim:</p>
<pre><code>async function etapa() {
  INDICAR('meias');
  const obj = AGUARDAR_OBJETO(20000);
  if (obj === 'meias') INSTRUIR('Muito bem!');
  else INSTRUIR('Tente de novo');
}</code></pre>
<p>A página mostra "Tente de novo" na mesma hora, sem esperar a pessoa apertar o botão. Qual é o diagnóstico?</p>`,
  alternativas: [
    `O tempo de 20000 ms é curto demais para a pessoa reagir; aumentar para 60000 ms faz a etapa esperar o botão.`,
    `INDICAR('meias') precisa terminar antes; o LED ainda não piscou quando a comparação acontece, e por isso ela falha.`,
    `Faltou o await: obj recebe a Promise ainda pendente, que nunca é igual a 'meias'; o certo é await AGUARDAR_OBJETO(20000).`,
    `A comparação deveria usar == em vez de ===, pois o texto que vem do Arduino tem um tipo diferente do texto da página.`
  ],
  correta: 2,
  comentarios: [
    `A mensagem aparece na hora, não depois de 20 s; o tempo não é a causa.`,
    `O LED piscar ou não não muda o valor de obj; o problema é obj ser uma Promise.`,
    `Correta. Sem await, a função não espera: segue com a Promise pendente e a comparação falha na hora.`,
    `Uma Promise não é igual a 'meias' nem com ==; falta esperar o valor.`
  ] },

{ id: 'emb-q25', semana: 7, topico: 'Promises e async/await', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Na versão 2 da aplicação de controle:</p>
<pre><code>function AGUARDAR_OBJETO(duracao) {
  return new Promise(resolve => {
    const timer = setTimeout(() => {
      entregarObjeto = null;
      resolve(null);
    }, duracao);
    entregarObjeto = objeto => {
      clearTimeout(timer);
      entregarObjeto = null;
      resolve(objeto);
    };
  });
}</code></pre>
<p>Uma aluna pergunta para que serve o <code>clearTimeout(timer)</code> quando o botão chega. Qual resposta está correta?</p>`,
  alternativas: [
    `Cancela o temporizador da etapa que terminou; sem ele, o setTimeout dispararia depois e apagaria o entregarObjeto da etapa seguinte.`,
    `Faz a Promise resolver com o objeto; sem ele, a Promise resolveria com null mesmo depois de o botão ter sido apertado.`,
    `Reinicia a contagem de 20 s, pois cada botão apertado dá à pessoa mais um período completo para escolher o objeto.`,
    `Permite que a Promise seja resolvida duas vezes, primeiro com o objeto e depois com null, para que o log registre os dois eventos da etapa.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Uma etapa termina quando o botão chega; o temporizador dela não deve mais agir, senão interfere na etapa que começou depois.`,
    `Uma Promise resolve uma vez só: depois de resolve(objeto), o resolve(null) não muda o valor. O risco é o entregarObjeto = null.`,
    `clearTimeout cancela o temporizador; não cria outro nem reinicia a contagem.`,
    `Uma Promise não resolve duas vezes; a segunda chamada de resolve é ignorada.`
  ] },

{ id: 'emb-q26', semana: 7, topico: 'Promises e async/await', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Ao revisar o código da página, um colega diz que o laço abaixo vai travar a página inteira, porque nunca termina enquanto a porta estiver aberta:</p>
<pre><code>while (true) {
  const { value, done } = await leitor.read();
  if (done) break;
  trataLinha(value);
}</code></pre>
<p>O colega tem razão?</p>`,
  alternativas: [
    `Tem razão: um while(true) sempre trava o navegador, e a leitura deveria ser feita com setInterval, chamando read() a cada 100 ms.`,
    `Não tem razão: cada await pausa só essa função até chegar dado; enquanto isso, a página continua respondendo a cliques.`,
    `Tem razão: por isso a página deve ler a porta uma única vez, logo depois de abri-la, e não ficar em laço.`,
    `Não tem razão: o navegador cria uma thread nova para cada while(true), e o laço roda em paralelo com a página.`
  ],
  correta: 1,
  comentarios: [
    `Um laço sem await travaria; com await, a função pausa e devolve o controle ao navegador a cada volta.`,
    `Correta. É o laço de leitura da aula: await suspende só esta função até a Promise do read() resolver.`,
    `Uma leitura só pegaria o primeiro pedaço; a serial manda dados o tempo todo.`,
    `Não há thread nova: o await pausa a função e o navegador segue atendendo outras tarefas na mesma thread.`
  ] }
);
