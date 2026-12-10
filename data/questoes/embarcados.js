// Questões de Sistemas Embarcados e Comunicação no padrão da prova do Inteli:
// 4 alternativas, situação-problema curta e decisão ou diagnóstico justificado.
// Substituem a lista de questões de data/embarcados.js (carregado antes deste arquivo).
window.DATA.embarcados.questoes = [];

// ===================== SEMANA 1 · REPOSITÓRIO =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-p01', semana: 1, topico: 'Qualidade do repositório', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma aluna nova entra numa equipe que constrói um <b>alimentador automático para gatos</b>. Ela clona o repositório e não consegue fazer o protótipo funcionar: o README tem só o nome do projeto, <b>não há indicação de quais pinos ligam o motor e o sensor</b>, nem das versões das bibliotecas, e a pasta <code>build/</code>, com arquivos <code>.hex</code> gerados na compilação, está versionada.</p>
<p>Qual medida corrige a causa do problema?</p>`,
  alternativas: [
    `Enviar o arquivo <code>.hex</code> mais recente para a aluna, pois com o binário pronto ela grava a placa sem precisar entender a montagem.`,
    `Descrever no README o hardware com a pinagem, as dependências com versão e como rodar, e tirar <code>build/</code> do git, pois é conteúdo gerado.`,
    `Manter a pasta <code>build/</code> no git e acrescentar nela os binários de todas as versões, pois assim o histórico do projeto fica completo.`,
    `Marcar uma reunião para a equipe explicar a montagem à aluna, pois a ligação dos pinos é um conhecimento que não cabe em um repositório.`
  ],
  correta: 1,
  comentarios: [
    `Trata o sintoma: o binário não diz em que pinos ligar o motor e o sensor, e a próxima pessoa terá a mesma dificuldade.`,
    `Correta. O repositório precisa permitir clonar, montar, gravar e ver funcionar sem perguntar nada; o que é gerado fica fora do git.`,
    `Binário é conteúdo gerado: qualquer pessoa o produz de novo a partir do código, então ele não deve ser versionado.`,
    `A pinagem cabe no repositório (README ou pasta de hardware); depender de reunião repete o problema a cada pessoa nova.`
  ] },

{ id: 'emb-p02', semana: 1, topico: 'Qualidade do repositório', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe descobre que o arquivo <code>arduino_secrets.h</code>, com a <b>senha do Wi-Fi do laboratório e a senha do broker MQTT</b>, foi enviado há três semanas para um <b>repositório público</b>. Um integrante propõe apagar as senhas do arquivo em um commit novo e seguir o trabalho.</p>
<p>Qual é o diagnóstico correto e a decisão mais adequada?</p>`,
  alternativas: [
    `A proposta resolve, pois o commit novo substitui a versão anterior do arquivo e quem clonar o repositório recebe só a versão sem as senhas.`,
    `A proposta resolve desde que o repositório passe a ser privado, pois ninguém pode ter copiado as senhas enquanto ele esteve público.`,
    `A proposta não resolve, e a saída é apagar o repositório e criar outro com o mesmo código, pois isso invalida as senhas que estavam expostas.`,
    `A proposta não resolve, pois as senhas continuam no histórico; é preciso trocá-las e manter o arquivo fora do git, com um modelo de exemplo.`
  ],
  correta: 3,
  comentarios: [
    `Um commit novo não altera os anteriores: quem clona recebe o histórico inteiro, inclusive a versão com as senhas.`,
    `Tornar privado não desfaz as três semanas de exposição; as senhas podem já ter sido copiadas.`,
    `Apagar o repositório não muda as senhas: quem já as copiou continua podendo usá-las.`,
    `Correta. Segredo exposto tem de ser trocado. Depois, o arquivo real entra no .gitignore e o git guarda só um exemplo com valores falsos.`
  ] },

{ id: 'emb-p03', semana: 1, topico: 'Qualidade do repositório', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Uma startup vende um <b>termostato com firmware de código fechado</b>. O firmware usa uma biblioteca de sensor na versão <b>2.4.0</b>, distribuída sob licença <b>MIT</b>. Os mantenedores lançaram a versão <b>3.0.0</b>, numerada com versionamento semântico, e passaram a distribuí-la sob licença <b>GPL</b>. Um desenvolvedor quer atualizar a biblioteca na próxima remessa do produto.</p>
<p>Assinale a opção que avalia corretamente essa atualização.</p>`,
  alternativas: [
    `Ela traz dois riscos, pois a troca do número MAIOR indica quebra de compatibilidade e o copyleft exigiria abrir o código do firmware.`,
    `Ela é segura nos dois aspectos, pois a troca do número MAIOR indica apenas correção de bugs e a GPL permite o uso em produtos de código fechado.`,
    `Ela traz risco apenas técnico, pois a GPL é uma licença permissiva como a MIT e só pede que o nome dos autores seja mantido no produto.`,
    `Ela traz risco apenas de licença, pois as versões 2.4.0 e 3.0.0 são compatíveis entre si e o código do firmware não precisa de nenhum ajuste.`
  ],
  correta: 0,
  comentarios: [
    `Correta. MAIOR sobe quando a compatibilidade quebra, e a GPL (copyleft) obriga a obra derivada distribuída a abrir o código sob a mesma licença.`,
    `Só correção de bug muda o terceiro número (2.4.1). E a GPL não permite manter fechado um produto derivado que é distribuído.`,
    `A GPL é copyleft, não permissiva: exige abrir o código da obra derivada, e não só manter a autoria.`,
    `De 2.x para 3.0.0 o número MAIOR mudou, o que avisa que o código que usa a biblioteca pode parar de funcionar.`
  ] }
);

// ===================== SEMANA 4 · SERIAL, MILLIS E UART =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-p04', semana: 4, topico: 'UART', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Em um laboratório, uma estudante grava em um Arduino um firmware que envia a temperatura pela serial, configurada com <code>Serial.begin(9600)</code>. No computador, o monitor serial está ajustado para <b>115200</b> e mostra apenas <b>símbolos sem sentido</b>, embora o LED de transmissão da placa pisque normalmente.</p>
<p>Qual é o diagnóstico correto e a medida que corrige a causa?</p>`,
  alternativas: [
    `O cabo USB está com defeito, pois símbolos sem sentido indicam que parte dos fios de dados está rompida; é preciso trocar o cabo.`,
    `O sensor de temperatura está queimado, pois ele envia valores inválidos que o monitor não sabe exibir; é preciso trocar o sensor.`,
    `As taxas dos dois lados são diferentes, pois a UART não tem fio de clock e cada lado conta o tempo sozinho; é preciso igualá-las.`,
    `O firmware envia rápido demais, pois o computador não acompanha a placa sem um sinal de clock; é preciso pôr um <code>delay()</code> entre os envios.`
  ],
  correta: 2,
  comentarios: [
    `Um fio rompido impediria a chegada dos dados; aqui eles chegam, mas são lidos no ritmo errado.`,
    `Um sensor com defeito geraria números errados, mas ainda legíveis como texto.`,
    `Correta. A UART é assíncrona: os dois lados precisam combinar a mesma baud rate, senão os bits são amostrados no instante errado.`,
    `Espaçar os envios não muda a duração de cada bit; o receptor continua amostrando no ritmo errado.`
  ] },

{ id: 'emb-p05', semana: 4, topico: 'UART', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma equipe de robótica de uma escola precisa que <b>duas placas</b> troquem mensagens por UART. A ligação feita foi: <b>TX da placa A no TX da placa B</b>, <b>RX no RX</b>, e cada placa alimentada por uma fonte própria, <b>sem nenhum fio entre os GND</b>. As duas usam a mesma baud rate, mas nenhuma mensagem chega.</p>
<p>Qual correção resolve o problema?</p>`,
  alternativas: [
    `Ligar o TX de cada placa ao RX da outra e unir os GND, pois quem transmite precisa chegar em quem recebe e a tensão precisa de referência comum.`,
    `Acrescentar um terceiro fio de clock entre as placas, pois sem ele o receptor não tem como saber em que instante deve ler cada bit da mensagem.`,
    `Colocar resistores de pull-up nas linhas TX e RX, pois a UART usa linhas compartilhadas que os dispositivos só conseguem puxar para o nível baixo.`,
    `Dar um endereço diferente a cada placa, pois na UART a mensagem só é aceita quando o endereço do destinatário vem no começo de cada quadro.`
  ],
  correta: 0,
  comentarios: [
    `Correta. A UART liga TX de um lado ao RX do outro, com GND comum para os dois lados medirem a mesma tensão.`,
    `A UART é assíncrona: não tem fio de clock; a baud rate combinada faz esse papel.`,
    `Pull-up em linha compartilhada é característica do I2C, não da UART.`,
    `A UART é ponto a ponto e não usa endereço; endereço é do I2C.`
  ] },

{ id: 'emb-p06', semana: 4, topico: 'UART', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Um registrador de dados de uma estufa envia ao computador, por UART, um arquivo de <b>4800 bytes</b>. A serial foi configurada como abaixo, no formato padrão <b>8N1</b> (1 bit de start, 8 bits de dados, sem paridade, 1 bit de stop).</p>
<pre><code>Serial.begin(9600);   // 9600 bits por segundo</code></pre>
<p>Quanto tempo leva a transmissão do arquivo inteiro?</p>`,
  alternativas: [
    `4 segundos, pois cada byte tem 8 bits e, portanto, passam 1200 bytes por segundo pela linha.`,
    `5 segundos, pois cada byte ocupa 10 bits na linha e, portanto, passam 960 bytes por segundo.`,
    `0,5 segundo, pois a taxa de 9600 já é dada em bytes por segundo e o arquivo tem metade disso.`,
    `50 segundos, pois cada byte ocupa 100 bits na linha quando se contam o start, os dados e o stop.`
  ],
  correta: 1,
  comentarios: [
    `Esquece o start e o stop: em 8N1 cada byte custa 10 bits, não 8.`,
    `Correta. 4800 bytes × 10 bits = 48 000 bits; 48 000 ÷ 9600 = 5 s.`,
    `Baud rate é em bits por segundo, não em bytes por segundo.`,
    `O quadro 8N1 tem 1 + 8 + 1 = 10 bits, não 100.`
  ] },

{ id: 'emb-p07', semana: 4, topico: 'delay() × millis()', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe monta um <b>lembrete de remédios</b>: um LED pisca para avisar o horário e um botão serve para o usuário confirmar que tomou a dose. O piscar foi feito com <code>delay(2000)</code> aceso e <code>delay(2000)</code> apagado, e o botão é lido uma vez no fim do <code>loop()</code>. Nos testes, o usuário <b>aperta o botão rapidamente e quase nunca a confirmação é registrada</b>.</p>
<p>Qual é o diagnóstico correto e a decisão mais adequada?</p>`,
  alternativas: [
    `O botão tem mau contato, pois um toque rápido não fecha o circuito; a decisão é trocar o botão por um modelo de curso mais longo.`,
    `O processador está lento, pois não consegue piscar o LED e ler o botão ao mesmo tempo; a decisão é usar uma placa com clock mais alto.`,
    `O <code>delay()</code> está curto, pois o botão só é lido quando o LED fica aceso por tempo suficiente; a decisão é aumentar para <code>delay(5000)</code>.`,
    `O <code>delay()</code> para o programa, pois durante a espera o botão não é lido; a decisão é usar <code>millis()</code> e uma máquina de estados.`
  ],
  correta: 3,
  comentarios: [
    `O botão funciona; o programa é que só olha para ele uma vez a cada 4 segundos.`,
    `Não é falta de velocidade: o processador fica parado dentro do delay() por decisão do próprio código.`,
    `Aumentar a espera piora: o programa passa ainda mais tempo sem ler o botão.`,
    `Correta. Com millis() o loop() só verifica se o tempo passou e segue lendo o botão a cada volta; a máquina de estados guarda em que etapa o lembrete está.`
  ] },

{ id: 'emb-p08', semana: 4, topico: 'delay() × millis()', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Para piscar um LED a cada <b>500 ms</b> sem bloquear a leitura do botão, um estudante escreveu o trecho abaixo. No teste, o LED fica apagado por meio segundo e depois <b>passa a alternar a cada volta do <code>loop()</code></b>, tão rápido que parece aceso com brilho fraco.</p>
<pre><code>unsigned long inicio = 0;

void loop() {
  if (millis() - inicio &gt;= 500) {
    digitalWrite(LED, !digitalRead(LED));
  }
  lerBotao();
}</code></pre>
<p>Qual correção faz o LED piscar a cada 500 ms?</p>`,
  alternativas: [
    `Acrescentar <code>delay(500)</code> depois do <code>digitalWrite</code>, pois é a pausa que mantém o LED em cada estado.`,
    `Trocar a condição para <code>millis() &gt;= 500</code>, pois a subtração deixa a comparação sempre verdadeira.`,
    `Acrescentar <code>inicio = millis();</code> dentro do <code>if</code>, pois a contagem precisa recomeçar a cada troca.`,
    `Declarar <code>inicio</code> como <code>int</code>, pois <code>unsigned long</code> não aceita o resultado da subtração.`
  ],
  correta: 2,
  comentarios: [
    `Volta a bloquear o programa: durante o delay() o botão deixa de ser lido, que era o problema a evitar.`,
    `Sem a subtração, a condição também fica verdadeira para sempre depois de 500 ms; o defeito continua.`,
    `Correta. Sem atualizar inicio, a diferença só cresce e a condição é verdadeira em toda volta depois dos primeiros 500 ms.`,
    `unsigned long é o tipo certo para millis(); com int o valor estoura em poucos segundos.`
  ] },

{ id: 'emb-p09', semana: 4, topico: 'Serial no Arduino', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma página web envia comandos de texto, como <code>LUZ 1</code>, para um Arduino que controla a iluminação de uma maquete. O firmware lê cada comando com <code>Serial.readStringUntil('\\n')</code>. A página envia o texto <b>sem nenhum caractere de fim de linha</b>. O comando é executado, mas sempre <b>cerca de um segundo depois</b>, e nesse intervalo o Arduino não responde a mais nada.</p>
<p>Qual é o diagnóstico correto e a medida que corrige a causa?</p>`,
  alternativas: [
    `A função fica bloqueada à espera do <code>\\n</code> até estourar o tempo limite; a página deve terminar cada comando com <code>\\n</code>.`,
    `A baud rate está baixa e cada comando leva um segundo para atravessar o cabo; a página e o firmware devem usar uma taxa maior.`,
    `O computador envia mais rápido do que a placa recebe e os bytes se acumulam; a página deve esperar um segundo entre os comandos.`,
    `O Arduino só processa a serial uma vez por segundo, por limitação do <code>loop()</code>; o firmware deve usar uma placa mais rápida.`
  ],
  correta: 0,
  comentarios: [
    `Correta. readStringUntil bloqueia até ver o terminador ou até o timeout. No protocolo de linha, toda mensagem termina em \\n.`,
    `Poucos bytes levam milissegundos mesmo em taxas baixas; o segundo de atraso é o timeout da leitura.`,
    `Não há acúmulo: o atraso aparece mesmo com um único comando, porque a função espera um \\n que não vem.`,
    `O loop() roda milhares de vezes por segundo; quem o segura é a leitura bloqueante.`
  ] },

{ id: 'emb-p10', semana: 4, topico: 'Serial no Arduino', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um Arduino avisa uma página web de que terminou a calibração enviando <code>Serial.println("PRONTO")</code>. A página separa o texto recebido a cada <code>\\n</code> e testa <code>linha === "PRONTO"</code> para liberar um botão. O texto <b>PRONTO aparece na tela</b> de depuração, mas a comparação <b>nunca é verdadeira</b> e o botão continua bloqueado.</p>
<p>Qual é a causa e a correção adequada?</p>`,
  alternativas: [
    `A página recebe o texto em letras minúsculas, pois a serial converte as letras durante o envio; a correção é comparar com <code>"pronto"</code>.`,
    `O operador <code>===</code> não compara textos, pois só funciona com números; a correção é converter a linha recebida para número.`,
    `A baud rate dos dois lados está diferente, pois o texto chega com um caractere a mais; a correção é reduzir a taxa da página.`,
    `O <code>println</code> envia <code>\\r\\n</code> e sobra um <code>\\r</code> invisível no fim da linha; a correção é aplicar <code>trim()</code> antes de comparar.`
  ],
  correta: 3,
  comentarios: [
    `A serial transporta os bytes como foram enviados; não altera maiúsculas e minúsculas.`,
    `=== compara textos normalmente; o problema é que os dois textos são diferentes por um caractere invisível.`,
    `Com taxas diferentes o texto chegaria ilegível, e não como PRONTO na tela.`,
    `Correta. "PRONTO\\r" é diferente de "PRONTO". O trim() remove o \\r e os espaços das pontas.`
  ] },

{ id: 'emb-p11', semana: 4, topico: 'Web Serial API', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma equipe cria uma página que deve se conectar a uma placa pela Web Serial API. O código chama <code>navigator.serial.requestPort()</code> <b>assim que a página termina de carregar</b>, sem nenhuma ação do usuário, e o navegador recusa a chamada com um erro de segurança. A página é servida em <code>localhost</code>, em um navegador compatível.</p>
<p>Qual medida corrige a causa do erro?</p>`,
  alternativas: [
    `Publicar a página em um endereço <code>http://</code> da rede local, pois o navegador bloqueia a porta serial em páginas abertas em <code>localhost</code>.`,
    `Chamar <code>requestPort()</code> dentro do tratamento de um clique, pois o navegador só mostra a escolha de porta a partir de um gesto do usuário.`,
    `Informar a baud rate na chamada de <code>requestPort()</code>, pois o navegador recusa o pedido quando não sabe a taxa que a placa utiliza.`,
    `Repetir a chamada em um laço até o navegador aceitar, pois o erro acontece quando a placa ainda não terminou de reiniciar depois de conectada.`
  ],
  correta: 1,
  comentarios: [
    `É o contrário: a Web Serial exige contexto seguro (HTTPS ou localhost); http:// em outra máquina seria bloqueado.`,
    `Correta. A escolha da porta precisa partir de um gesto do usuário, como um clique em um botão "Conectar".`,
    `A baud rate é informada depois, em open({ baudRate }), e não é o motivo da recusa.`,
    `Repetir sem gesto do usuário gera o mesmo erro todas as vezes.`
  ] },

{ id: 'emb-p12', semana: 4, topico: 'Web Serial API', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Uma estação meteorológica escolar envia pela serial uma linha por leitura, como <code>TEMP 25\\n</code>. A página web chama <code>reader.read()</code> e <b>trata cada retorno como uma mensagem completa</b>. Na maior parte do tempo funciona, mas às vezes a tela mostra <b>"TEMP 2"</b> e, logo depois, <b>"5"</b>. A baud rate é a mesma nos dois lados e a ligação está correta.</p>
<p>Qual é o diagnóstico correto e a decisão mais adequada?</p>`,
  alternativas: [
    `A placa perde bytes durante o envio, pois a serial não confirma a entrega; a página deve pedir a retransmissão de toda leitura que vier incompleta.`,
    `O navegador lê mais devagar do que a placa envia, pois a Web Serial é limitada pela página; o firmware deve mandar uma leitura a cada dez segundos.`,
    `O <code>read()</code> entrega pedaços de tamanho variável, pois a serial é um fluxo de bytes; a página deve acumular o texto e só interpretar ao achar o <code>\\n</code>.`,
    `O firmware quebra a mensagem em duas, pois <code>println</code> envia os dígitos separadamente; ele deve montar a linha inteira em uma variável antes de enviar.`
  ],
  correta: 2,
  comentarios: [
    `Nenhum byte se perdeu: "TEMP 2" e "5" juntos formam a mensagem inteira, só que em dois pedaços.`,
    `Reduzir a frequência diminui a chance, mas não corrige: um pedaço ainda pode chegar separado do outro.`,
    `Correta. A serial entrega bytes soltos; o limite da mensagem é dado pelo protocolo de linha, ou seja, pelo \\n.`,
    `Mesmo enviada de uma vez, a linha pode ser entregue ao navegador em mais de um pedaço.`
  ] }
);

// ===================== SEMANA 6 · nRF24L01, SIMULAÇÃO E CPS =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-p13', semana: 6, topico: 'nRF24L01', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Dois grupos montam um par de rádios <b>nRF24L01</b> para enviar a umidade do solo de uma horta até uma central. O transmissor escreve para o endereço <code>"HORTA"</code>; o receptor foi configurado para escutar o endereço <code>"SOLO1"</code>. Os dois programas rodam <b>sem nenhuma mensagem de erro</b>, mas a central não recebe nada.</p>
<p>Qual medida corrige a causa do problema?</p>`,
  alternativas: [
    `Aumentar a potência do transmissor, pois quando nada chega e nenhum erro aparece a causa é o alcance do sinal de rádio.`,
    `Trocar o rádio por uma ligação I2C, pois o nRF24L01 só consegue trocar dados entre placas que estão no mesmo barramento.`,
    `Fazer os dois rádios transmitirem ao mesmo tempo, pois o receptor só aceita pacotes depois de enviar os seus próprios dados.`,
    `Usar o mesmo endereço, canal e taxa nos dois lados, pois o receptor ignora em silêncio o que vem com outra configuração.`
  ],
  correta: 3,
  comentarios: [
    `Antes de suspeitar do alcance, a configuração precisa coincidir; aqui os endereços são claramente diferentes.`,
    `O nRF24L01 é justamente um rádio para placas sem fio entre si; o microcontrolador é que fala com ele por SPI.`,
    `O rádio é half-duplex: ou transmite ou recebe. Transmitir dos dois lados ao mesmo tempo não ajuda.`,
    `Correta. Canal, taxa e endereço precisam ser iguais nos dois lados; se um difere, nada chega e nenhum erro aparece.`
  ] },

{ id: 'emb-p14', semana: 6, topico: 'Simulação de circuitos', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe testou no <b>simulador de circuitos</b> o firmware de um carrinho controlado por rádio: a máquina de estados, os tempos e a ligação dos pinos funcionaram. Na bancada, com o mesmo código e a mesma ligação, <b>a placa reinicia toda vez que os motores partem</b>. Um integrante conclui que o simulador "está com defeito".</p>
<p>Assinale a opção que interpreta corretamente a situação.</p>`,
  alternativas: [
    `O simulador falhou, pois um circuito que funciona na simulação tem de funcionar igual na bancada, sem nenhum ajuste.`,
    `O simulador validou a lógica e a ligação, mas não mostra efeitos elétricos reais, como a queda de tensão.`,
    `O simulador validou o hardware, mas não o código, pois ele executa uma versão simplificada do firmware que foi escrito.`,
    `O simulador não serve para projetos com motores, pois só consegue representar LEDs, botões e resistores na tela.`
  ],
  correta: 1,
  comentarios: [
    `Funcionar no simulador não prova o produto: ele deixa de fora ruído, mau contato e limites da alimentação.`,
    `Correta. A simulação prova a lógica e a ligação; queda de tensão e picos de corrente só aparecem no circuito real.`,
    `O simulador roda o firmware real; o que ele simplifica é o comportamento elétrico.`,
    `Motores podem ser simulados; o que não aparece é o efeito da corrente deles sobre a alimentação.`
  ] },

{ id: 'emb-p15', semana: 6, topico: 'Sistemas ciber-físicos', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma fabricante de equipamentos agrícolas desenvolve um <b>sistema de irrigação</b> em que um sensor mede a umidade do solo, um microcontrolador decide e uma válvula abre ou fecha a água. O equipamento <b>não tem conexão com a internet</b>. Em uma reunião, a equipe discute se ele é um sistema ciber-físico e faz as afirmações a seguir.</p>
<p>I. O equipamento não é um sistema ciber-físico, pois não está conectado à internet.<br>
II. O equipamento fecha um laço entre sensor, computação e atuador, o que caracteriza um sistema ciber-físico.<br>
III. Um sistema de tempo real é aquele que executa suas tarefas no menor tempo possível, mesmo que às vezes perca o prazo.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`II, apenas.`, `I e III, apenas.`, `II e III, apenas.`, `I, II e III.`],
  correta: 0,
  comentarios: [
    `Correta. Só a II vale: ciber-físico é computação e processo físico em malha fechada, com ou sem internet; tempo real é cumprir o prazo de forma previsível.`,
    `A I confunde ciber-físico com IoT, e a III confunde tempo real com rapidez.`,
    `A III está errada: tempo real é ser previsível e cumprir o prazo no pior caso, não ser o mais rápido.`,
    `A I e a III estão erradas: internet não é requisito, e perder prazo é justamente o que tempo real não admite.`
  ] },

{ id: 'emb-p16', semana: 6, topico: 'Sistemas ciber-físicos', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Em uma esteira de uma fábrica de embalagens, um microcontrolador lê um sensor de posição e corrige a velocidade do motor <b>a cada 10 ms</b>. Para indicar que está ligado, o firmware pisca um LED com <code>delay(50)</code> dentro do mesmo <code>loop()</code>. Desde então, <b>as caixas saem desalinhadas</b>. O cálculo de controle, sozinho, leva 2 ms.</p>
<p>Qual é o diagnóstico correto e a decisão mais adequada?</p>`,
  alternativas: [
    `O processador é lento para a tarefa, pois o cálculo de 2 ms não cabe no período de 10 ms; a decisão é trocar a placa por uma mais rápida.`,
    `O sensor de posição tem baixa precisão, pois o desalinhamento vem das leituras; a decisão é ler o sensor uma vez a cada 100 ms para filtrar o ruído.`,
    `O <code>delay(50)</code> bloqueia o laço por cinco períodos e o controle perde prazos; a decisão é piscar o LED com <code>millis()</code>, sem parar o laço.`,
    `O LED consome a corrente do motor, pois os dois compartilham a fonte; a decisão é manter o <code>delay(50)</code> e alimentar o LED por outra fonte.`
  ],
  correta: 2,
  comentarios: [
    `2 ms cabem com folga em 10 ms (20% de utilização); o problema não é velocidade.`,
    `Ler com menos frequência piora o controle; o defeito surgiu com o delay(), não com o sensor.`,
    `Correta. Em um laço de controle, o tempo faz parte da correção: 50 ms parados são 5 correções perdidas. Tempo real pede previsibilidade, sem nada bloqueando.`,
    `Um LED consome muito pouco; o que mudou foi o tempo em que o programa fica parado.`
  ] }
);

// ===================== SEMANA 7 · I2C, SPI E JAVASCRIPT ASSÍNCRONO =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-p17', semana: 7, topico: 'SPI e comparação de barramentos', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma equipe projeta uma <b>estação de monitoramento de uma biblioteca</b> com <b>quatro sensores</b> (temperatura, umidade, luz e pressão) que enviam poucos dados, de tempos em tempos. No microcontrolador escolhido restam apenas <b>dois pinos livres</b>, e todos os sensores ficam na mesma placa.</p>
<p>Qual barramento é o mais adequado para ligar os sensores?</p>`,
  alternativas: [
    `UART, pois ela permite ligar vários dispositivos no mesmo par de fios TX e RX, cada um com a sua baud rate.`,
    `I2C, pois vários dispositivos compartilham os fios SDA e SCL e cada um é chamado pelo seu endereço.`,
    `SPI, pois ele usa só dois fios para qualquer quantidade de dispositivos e identifica cada um por endereço.`,
    `SPI, pois os sensores enviam poucos dados e esse barramento foi feito para as taxas mais baixas.`
  ],
  correta: 1,
  comentarios: [
    `A UART é ponto a ponto: liga só dois dispositivos por par de fios.`,
    `Correta. O I2C serve muitos sensores com dois pinos; o endereço diz com qual o mestre quer falar.`,
    `O SPI usa SCK, MOSI, MISO e mais um CS por escravo, e não tem endereço: faltariam pinos.`,
    `O SPI é o mais rápido dos três e ainda exigiria um pino de CS para cada sensor.`
  ] },

{ id: 'emb-p18', semana: 7, topico: 'SPI e comparação de barramentos', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma empresa de automação residencial está escrevendo um guia interno para ajudar os estagiários a escolher entre <b>UART, I2C e SPI</b> nos novos produtos. O rascunho traz as afirmações a seguir.</p>
<p>I. A UART não tem fio de clock, por isso os dois lados precisam ser configurados com a mesma baud rate.<br>
II. No SPI, o mestre escolhe o escravo enviando um endereço de 7 bits no início de cada transferência.<br>
III. No I2C, quem recebe um byte confirma o recebimento com um ACK.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `I e II, apenas.`, `I e III, apenas.`, `II e III, apenas.`],
  correta: 2,
  comentarios: [
    `Falta a III, que está certa: o I2C confirma cada byte com ACK.`,
    `A II está errada: o SPI não tem endereço; o mestre escolhe o escravo pelo fio CS de cada um.`,
    `Correta. I: a UART é assíncrona. III: o ACK é dado por quem recebe. A II descreve o I2C, não o SPI.`,
    `A II está errada (endereço de 7 bits é do I2C) e a I, que está certa, ficou de fora.`
  ] },

{ id: 'emb-p19', semana: 7, topico: 'I2C', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Para medir a temperatura dentro e fora de uma geladeira de vacinas, uma equipe liga <b>dois sensores idênticos</b> ao mesmo barramento I2C. Os dois saem de fábrica com o <b>mesmo endereço</b>. Cada sensor funciona quando ligado sozinho, mas com os dois conectados as leituras vêm <b>misturadas e sem sentido</b>.</p>
<p>Qual é o diagnóstico correto e a decisão mais adequada?</p>`,
  alternativas: [
    `Os dois sensores respondem à mesma chamada, pois têm o mesmo endereço; a decisão é mudar o endereço de um deles ou separá-los em dois barramentos.`,
    `O barramento não suporta dois dispositivos, pois o I2C liga um mestre a um único escravo; a decisão é usar um microcontrolador para cada sensor.`,
    `Faltam fios de seleção, pois no I2C cada escravo precisa de um CS próprio; a decisão é ligar um pino do microcontrolador ao CS de cada sensor.`,
    `As taxas dos sensores estão diferentes, pois cada um gera o seu próprio clock; a decisão é configurar a mesma baud rate nos dois sensores idênticos.`
  ],
  correta: 0,
  comentarios: [
    `Correta. No I2C o endereço identifica o escravo; dois com o mesmo endereço respondem juntos e os dados colidem na linha SDA.`,
    `O I2C existe justamente para vários escravos no mesmo par de fios, desde que os endereços sejam diferentes.`,
    `CS é do SPI. No I2C a seleção é feita pelo endereço.`,
    `No I2C o clock é gerado pelo mestre no fio SCL; os escravos não têm baud rate própria.`
  ] },

{ id: 'emb-p20', semana: 7, topico: 'I2C', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um estudante liga um sensor de luz a um microcontrolador por I2C, com SDA em SDA e SCL em SCL, usando o endereço correto. O programa que procura dispositivos no barramento <b>não encontra nenhum</b>. Ao revisar a montagem, ele percebe que as linhas SDA e SCL estão ligadas <b>diretamente, sem nenhum resistor</b>, e que nem a placa nem o módulo do sensor trazem resistores embutidos.</p>
<p>Qual medida corrige a causa do problema?</p>`,
  alternativas: [
    `Cruzar as linhas, ligando SDA em SCL, pois no I2C a saída de dados de um lado entra no clock do outro lado.`,
    `Ligar um fio de CS entre a placa e o sensor, pois sem ele o sensor não sabe quando a transação começa.`,
    `Ajustar a mesma baud rate nos dois lados, pois sem isso o sensor não reconhece o seu endereço.`,
    `Colocar resistores de pull-up em SDA e SCL, pois os dispositivos só puxam a linha para o nível baixo.`
  ],
  correta: 3,
  comentarios: [
    `No I2C não se cruza nada: SDA liga em SDA e SCL em SCL. Cruzar é da UART (TX com RX).`,
    `O I2C não usa CS; o começo da transação é marcado pela condição de START.`,
    `O I2C é síncrono: o mestre gera o clock, não há baud rate a combinar.`,
    `Correta. As linhas são open-drain: sem pull-up elas nunca chegam ao nível alto e nada funciona.`
  ] },

{ id: 'emb-p21', semana: 7, topico: 'I2C', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Para depurar um relógio de tempo real ligado por I2C, uma equipe captura com um analisador lógico o começo de uma transação. Depois da condição de START, os bits lidos na linha SDA, na ordem em que foram transmitidos, foram:</p>
<table>
<tr><th>Bits 1 a 7</th><th>Bit 8</th><th>Bit 9</th></tr>
<tr><td><code>1 1 0 1 0 0 0</code></td><td><code>1</code></td><td><code>0</code> (linha puxada para baixo)</td></tr>
</table>
<p>Sabendo que o bit R/W vale <b>0 para escrita e 1 para leitura</b>, assinale a opção que descreve o que aconteceu.</p>`,
  alternativas: [
    `O mestre iniciou uma escrita no escravo de endereço 0xD1, e o escravo confirmou.`,
    `O mestre iniciou uma leitura do escravo de endereço 0x68, e o escravo confirmou.`,
    `O mestre iniciou uma leitura do escravo de endereço 0x68, e ninguém respondeu.`,
    `O mestre iniciou uma escrita no escravo de endereço 0x68, e o escravo confirmou.`
  ],
  correta: 1,
  comentarios: [
    `0xD1 é o byte inteiro (endereço mais R/W). O endereço são só os 7 primeiros bits, e o bit 8 em 1 indica leitura.`,
    `Correta. 1101000 = 0x68 (endereço de 7 bits); bit 8 = 1 é leitura; bit 9 em 0 é o ACK de quem recebeu o endereço.`,
    `Sem resposta a linha ficaria em 1 (NACK), pois o pull-up a mantém alta. Aqui ela foi puxada para 0.`,
    `O endereço e o ACK estão certos, mas o bit 8 vale 1, que é leitura.`
  ] },

{ id: 'emb-p22', semana: 7, topico: 'SPI e comparação de barramentos', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um registrador de dados de um laboratório de física usa SPI para falar com <b>um cartão SD e um display</b>. Para economizar pinos, a equipe ligou o <b>CS dos dois dispositivos ao mesmo pino</b> do microcontrolador. Desde então, a leitura do cartão devolve <b>dados corrompidos</b> e o display mostra caracteres estranhos sempre que o cartão é gravado.</p>
<p>Qual é o diagnóstico correto e a medida que corrige a causa?</p>`,
  alternativas: [
    `Os dois dispositivos são selecionados juntos, pois o SPI escolhe o escravo pelo CS; é preciso um pino de CS para cada um.`,
    `Os dois dispositivos têm o mesmo endereço, pois o SPI identifica o escravo por endereço; é preciso mudar o endereço de um deles.`,
    `Faltam resistores de pull-up em MOSI e MISO, pois as linhas do SPI são open-drain; é preciso acrescentar os resistores.`,
    `O barramento está sem confirmação, pois o SPI exige um ACK a cada byte; é preciso ativar o ACK na configuração do mestre.`
  ],
  correta: 0,
  comentarios: [
    `Correta. No SPI não há endereço: só o escravo com CS ativo deve participar. Com o CS comum, os dois recebem os mesmos bytes e respondem juntos no MISO.`,
    `Endereço é do I2C; no SPI a seleção é pelo fio CS.`,
    `Pull-up e open-drain são do I2C; as linhas do SPI são acionadas diretamente.`,
    `O SPI não tem ACK; quem confirma byte a byte é o I2C.`
  ] },

{ id: 'emb-p23', semana: 7, topico: 'Promises, async/await e event loop', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Ao depurar a página de controle de um braço robótico, uma desenvolvedora quer entender em que ordem o navegador executa o trecho abaixo.</p>
<pre><code>console.log('inicio');
setTimeout(() =&gt; console.log('timer'), 0);
Promise.resolve().then(() =&gt; console.log('promise'));
console.log('fim');</code></pre>
<p>Qual é a ordem das mensagens no console?</p>`,
  alternativas: [
    `inicio, timer, promise, fim, pois cada linha é executada na ordem em que foi escrita e o tempo de espera é zero.`,
    `inicio, fim, timer, promise, pois o <code>setTimeout</code> foi registrado antes do <code>then</code> e a fila respeita essa ordem.`,
    `inicio, promise, fim, timer, pois uma Promise já resolvida executa o <code>then</code> na mesma hora, antes da linha seguinte.`,
    `inicio, fim, promise, timer, pois o código síncrono roda primeiro, depois as microtarefas e por fim o <code>setTimeout</code>.`
  ],
  correta: 3,
  comentarios: [
    `setTimeout(f, 0) não roda "agora": a função vai para a fila de tarefas e espera o código atual terminar.`,
    `A ordem de registro não decide: microtarefas (then) passam na frente das tarefas (setTimeout).`,
    `Mesmo com a Promise já resolvida, o then só roda depois que o código síncrono termina.`,
    `Correta. Ordem do event loop: código síncrono, todas as microtarefas (then, await) e depois uma tarefa (setTimeout).`
  ] },

{ id: 'emb-p24', semana: 7, topico: 'Promises, async/await e event loop', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>A página de uma estufa deve mostrar a temperatura lida de um sensor. A função <code>lerSensor()</code> devolve uma Promise que resolve com o número <b>25</b> depois de alguns milissegundos. Em vez de <b>"Temperatura: 25"</b>, o console mostra <b>"Temperatura: [object Promise]"</b>.</p>
<pre><code>async function mostrar() {
  const t = lerSensor();
  console.log('Temperatura: ' + t);
}</code></pre>
<p>Qual correção faz o trecho mostrar o valor esperado?</p>`,
  alternativas: [
    `Remover a palavra <code>async</code> da função, pois é ela que transforma o valor de <code>t</code> em Promise.`,
    `Envolver o <code>console.log</code> em <code>setTimeout(…, 0)</code>, pois assim a Promise já terá sido resolvida.`,
    `Escrever <code>const t = await lerSensor();</code>, pois sem o <code>await</code> a variável guarda a Promise.`,
    `Trocar <code>const</code> por <code>let</code>, pois uma constante não pode receber o valor depois de criada.`
  ],
  correta: 2,
  comentarios: [
    `Quem devolve a Promise é lerSensor(); tirar o async só impede o uso do await.`,
    `O atraso não muda o conteúdo de t: a variável continua guardando a Promise, e não o número.`,
    `Correta. O await pausa só a função mostrar() até a Promise resolver e entrega o valor 25.`,
    `const ou let não fazem diferença aqui: nos dois casos t recebe a Promise.`
  ] }
);

// ===================== SEMANA 8 · BLE, MQTT E WEBSOCKETS =====================
window.DATA.embarcados.questoes.push(
{ id: 'emb-p25', semana: 8, topico: 'BLE', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma startup de saúde desenvolve uma <b>pulseira alimentada por uma bateria pequena</b> que mede os batimentos cardíacos e envia <b>um número por segundo</b> ao <b>celular do próprio usuário</b>, que fica sempre a poucos metros. A bateria precisa durar vários dias.</p>
<p>Qual tecnologia de comunicação é a mais adequada entre a pulseira e o celular?</p>`,
  alternativas: [
    `Wi-Fi com requisições HTTP, pois o cabeçalho grande de cada requisição protege o dado e o rádio Wi-Fi é o que menos consome bateria.`,
    `Wi-Fi com MQTT, pois todo dispositivo de bateria precisa de um broker na internet para entregar os dados a um celular que está próximo.`,
    `BLE, pois foi feito para dispositivos de bateria que enviam poucos dados a um aparelho próximo, com baixo consumo de energia.`,
    `UART, pois dois fios entre a pulseira e o celular bastam para a troca e dispensam o consumo de energia de um rádio.`
  ],
  correta: 2,
  comentarios: [
    `O rádio Wi-Fi consome muito mais, e o cabeçalho HTTP é só volume extra a transmitir, não proteção.`,
    `Passar por Wi-Fi e por um broker para falar com um celular a poucos metros gasta bateria sem necessidade.`,
    `Correta. BLE é o Bluetooth de baixo consumo, indicado para pouco dado, curta distância e bateria.`,
    `Uma pulseira ligada por fio ao celular não atende ao uso; UART é para placas ligadas por cabo.`
  ] },

{ id: 'emb-p26', semana: 8, topico: 'BLE', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma equipe desenvolve um <b>sensor de temperatura para adegas</b> que fala com um aplicativo por BLE. Na revisão do projeto, um integrante resume o funcionamento com as afirmações a seguir.</p>
<p>I. O GAP cuida de anunciar e conectar: o sensor (periférico) se anuncia e o celular (central) inicia a conexão.<br>
II. Depois de conectado, o GATT organiza os dados em serviços e características, cada um identificado por um UUID.<br>
III. Com a propriedade <code>notify</code>, o aplicativo precisa pedir o valor a cada vez que quiser saber a temperatura.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `I e II, apenas.`, `II e III, apenas.`, `I, II e III.`],
  correta: 1,
  comentarios: [
    `Falta a II, que está certa: serviço, característica e UUID são a estrutura do GATT.`,
    `Correta. GAP é achar e conectar; GATT é trocar dados. A III descreve o read: no notify, o sensor envia sozinho quando o valor muda.`,
    `A III está errada: pedir o valor a cada vez é read. E a I, que está certa, ficou de fora.`,
    `A III está errada: com notify o servidor envia o valor quando ele muda, sem o cliente pedir.`
  ] },

{ id: 'emb-p27', semana: 8, topico: 'MQTT e WebSockets', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Uma clínica usa um <b>dispensador de medicamentos</b> que libera uma dose ao receber uma mensagem MQTT no tópico <code>clinica/leito3/dose</code>. A enfermagem publica o comando com <b>QoS 1</b>. Em dias de rede instável, o dispensador <b>às vezes libera duas doses para um único comando</b>. Nenhum comando deixa de chegar.</p>
<p>Qual é o diagnóstico correto e a decisão mais adequada?</p>`,
  alternativas: [
    `O broker está com defeito, pois ele deveria entregar cada mensagem uma única vez em qualquer QoS; a decisão é trocar de broker.`,
    `O QoS 1 perde mensagens e o dispensador repete a última dose para compensar; a decisão é usar QoS 0, que tem menos tráfego.`,
    `O tópico está errado, pois dois assinantes recebem o mesmo comando; a decisão é usar o curinga <code>#</code> na assinatura do dispensador.`,
    `O QoS 1 entrega pelo menos uma vez e pode duplicar quando a confirmação se perde; a decisão é usar QoS 2 nesse comando.`
  ],
  correta: 3,
  comentarios: [
    `O broker cumpre o que o QoS 1 promete: pelo menos uma vez. Duplicar faz parte desse nível.`,
    `O QoS 1 não perde mensagens, e o QoS 0 passaria a perder comandos em rede instável.`,
    `O curinga # amplia a assinatura para mais tópicos; não tem relação com a duplicação.`,
    `Correta. Sem a confirmação, o publicador reenvia e a mensagem pode chegar duas vezes. QoS 2 entrega exatamente uma vez, ao custo de ser mais lento.`
  ] },

{ id: 'emb-p28', semana: 8, topico: 'MQTT e WebSockets', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um condomínio instalou <b>200 sensores de vazamento de gás</b>. Hoje, o painel web da portaria faz uma <b>requisição HTTP a cada 30 segundos</b> para um servidor, perguntando se há alerta. Um alerta pode demorar até meio minuto para aparecer, e a maior parte das requisições volta sem novidade. A administradora quer que o alerta apareça <b>assim que o sensor detectar o gás</b>.</p>
<p>Qual é a decisão mais adequada?</p>`,
  alternativas: [
    `Usar MQTT, pois o broker entrega a mensagem a quem assinou o tópico assim que ela é publicada; o painel no navegador assina por WebSocket.`,
    `Manter o HTTP e reduzir o intervalo para 1 segundo, pois o modelo de requisição e resposta entrega novidades sem que o cliente pergunte.`,
    `Trocar o HTTP por WebSocket sem nenhum protocolo por cima, pois o WebSocket já define tópicos, assinaturas e os níveis de QoS.`,
    `Ligar os 200 sensores ao painel por BLE, pois o Bluetooth de baixo consumo alcança o condomínio inteiro e dispensa um servidor.`
  ],
  correta: 0,
  comentarios: [
    `Correta. No publish/subscribe ninguém pergunta: o broker repassa na hora. O navegador usa MQTT dentro de um WebSocket, que é o canal aberto.`,
    `No HTTP o cliente sempre precisa perguntar; reduzir o intervalo multiplica as requisições vazias e ainda deixa atraso.`,
    `WebSocket é só o canal full-duplex; tópicos, assinaturas e QoS são do MQTT.`,
    `BLE é para curta distância e poucos dispositivos próximos; não cobre um condomínio nem substitui o servidor.`
  ] }
);
