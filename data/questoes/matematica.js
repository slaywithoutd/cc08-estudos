// Matemática (Criptografia) — questões no padrão da prova do Inteli: 4 alternativas, cenário + decisão.
// Contas conferidas com node. Régua das letras: A = 0, B = 1, …, Z = 25.
window.DATA.matematica.questoes = [];

// ───────────── Semana 6: fundamentos, aritmética modular e cifras clássicas ─────────────
window.DATA.matematica.questoes.push(
{ id: 'mat-p01', semana: 6, topico: 'Modelo e serviços de segurança', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma startup de mensagens usa uma cifra simétrica conhecida e publicou na documentação <b>o algoritmo e o formato das mensagens cifradas</b>. Cada par de usuários tem uma <b>chave secreta própria</b>, gerada no celular. Um gestor quer retirar a documentação do ar, com medo de que alguém decifre as conversas.</p>
<p>Com base no princípio de Kerckhoffs, assinale a opção com a decisão mais adequada.</p>`,
  alternativas: [
    `Retirar a documentação do ar, pois o sigilo das mensagens depende de o atacante não saber qual algoritmo de cifra foi usado.`,
    `Manter a documentação pública e proteger as chaves, pois o sistema deve continuar seguro mesmo com o algoritmo conhecido.`,
    `Criar um algoritmo próprio e mantê-lo em segredo, pois uma cifra que ninguém estudou é mais difícil de atacar.`,
    `Publicar também as chaves dos usuários, pois o princípio exige que todas as partes do sistema sejam abertas.`
  ],
  correta: 1,
  comentarios: [
    `Errada. O sigilo depende da chave, e não de esconder o algoritmo. Segredo de algoritmo vaza e é caro de trocar.`,
    `Correta. Kerckhoffs: o inimigo pode conhecer tudo sobre o sistema, menos a chave. Só a chave precisa ser secreta.`,
    `Errada. Algoritmo secreto e pouco estudado costuma ter falhas que ninguém achou ainda. O público é testado por muita gente.`,
    `Errada. O princípio diz o contrário: a chave é a única parte que precisa ficar secreta.`
  ] },

{ id: 'mat-p02', semana: 6, topico: 'Modelo e serviços de segurança', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma clínica confirma consultas por um aplicativo, e as mensagens passam por uma <b>rede Wi-Fi pública</b>. A equipe de segurança avaliou três situações.</p>
<p>I. Um invasor apenas copia o tráfego e descobre quais pacientes têm consulta. É um ataque passivo contra a confidencialidade, e a defesa é cifrar as mensagens.</p>
<p>II. Um invasor troca "consulta às 14h" por "consulta às 16h". Para detectar a troca, basta enviar junto o hash SHA-256 da mensagem, calculado sem chave.</p>
<p>III. Um paciente nega ter enviado um pedido de cancelamento. Para provar a autoria a um terceiro, a mensagem precisa de uma assinatura digital feita com a chave privada do paciente.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `I e II, apenas.`, `I e III, apenas.`, `I, II e III.`],
  correta: 2,
  comentarios: [
    `Falta a III: a irretratabilidade (não repúdio) pede assinatura digital, que só o dono da chave privada consegue gerar.`,
    `A II é falsa: quem troca a mensagem recalcula o hash sem chave e envia os dois trocados. É preciso MAC ou assinatura.`,
    `Correta. I: escuta é ataque passivo, e a cifra dá confidencialidade. III: só a assinatura digital dá não repúdio. II é falsa.`,
    `A II é falsa: hash sem chave não protege contra quem altera de propósito, pois o invasor recalcula o resumo.`
  ] },

{ id: 'mat-p03', semana: 6, topico: 'Modelo e serviços de segurança', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Uma distribuidora recebe pedidos de lojistas por uma API. Cada pedido vem com um <b>HMAC</b> calculado com uma <b>chave secreta que a distribuidora e o lojista compartilham</b>. Um lojista afirma que <b>não enviou</b> um pedido de alto valor, e a distribuidora quer provar a um juiz que o pedido partiu dele.</p>
<p>Assinale a opção que apresenta o diagnóstico correto e a medida adequada.</p>`,
  alternativas: [
    `O HMAC já prova a autoria, pois apenas quem conhece a chave secreta consegue gerar um código válido para o pedido.`,
    `Falta confidencialidade, e os pedidos devem ser cifrados com uma cifra simétrica, pois o juiz precisa de mensagens sigilosas.`,
    `Falta integridade, e cada pedido deve trazer também o hash SHA-256, pois o HMAC não detecta alteração no conteúdo.`,
    `Falta irretratabilidade, e o lojista deve assinar com a chave privada dele, pois a chave do HMAC está com os dois lados.`
  ],
  correta: 3,
  comentarios: [
    `Errada. A distribuidora também tem a chave e poderia ter gerado o HMAC. Ele convence as duas partes, mas não um terceiro.`,
    `Errada. O problema é provar quem enviou, e não esconder o conteúdo. Cifrar não identifica o autor.`,
    `Errada. O HMAC já dá integridade e autenticação entre as duas partes. O que falta é a prova perante terceiros.`,
    `Correta. Com chave compartilhada, os dois lados conseguem gerar o código. Só a assinatura com chave privada dá não repúdio.`
  ] },

{ id: 'mat-p04', semana: 6, topico: 'Aritmética modular', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um programa de escala de plantão numera os dias da semana de <b>0 a 6</b> e calcula o dia de um evento com a expressão <code>(5 − 16) mod 7</code>. Na linguagem usada, o operador de resto devolveu <b>−4</b>, e a tela mostrou um dia inexistente.</p>
<p>Pela definição matemática do resto da divisão, qual é o valor correto de <b>−11 mod 7</b>?</p>`,
  alternativas: [
    `O valor é 3, pois −11 = (−2) · 7 + 3 e o resto precisa ficar entre 0 e 6.`,
    `O valor é −4, pois −11 = (−1) · 7 − 4 e o resto acompanha o sinal do dividendo.`,
    `O valor é 4, pois 11 = 1 · 7 + 4 e o sinal negativo é descartado no fim da conta.`,
    `O valor é 11, pois não existe resto quando o dividendo é um número negativo.`
  ],
  correta: 0,
  comentarios: [
    `Correta. O resto r obedece 0 ≤ r &lt; 7. O múltiplo de 7 logo abaixo de −11 é −14, e −11 − (−14) = 3.`,
    `Errada. −4 é o que algumas linguagens devolvem, mas o resto matemático não é negativo. Basta somar 7: −4 + 7 = 3.`,
    `Errada. Não se pode tirar o sinal: 4 é o resto de +11, e −11 e 11 não são congruentes módulo 7.`,
    `Errada. O algoritmo da divisão vale para qualquer inteiro: −11 = (−2) · 7 + 3.`
  ] },

{ id: 'mat-p05', semana: 6, topico: 'Aritmética modular', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Em uma prova <b>sem calculadora</b>, uma estudante precisa calcular <b>(27 · 53) mod 26</b>. Ela lembra que, no produto, é permitido trocar cada fator por outro número congruente a ele antes de multiplicar.</p>
<p>Assinale a opção com o resultado e o raciocínio corretos.</p>`,
  alternativas: [
    `O resultado é 2, pois 27 ≡ 1 e 53 ≡ 1 (mod 26), e os restos dos fatores devem ser somados.`,
    `O resultado é 27, pois 53 ≡ 1 (mod 26) e somente um dos fatores pode ser reduzido.`,
    `O resultado é 1, pois 27 ≡ 1 e 53 ≡ 1 (mod 26), e o produto dos restos é 1 · 1.`,
    `O resultado é 0, pois 26 divide o produto sempre que os fatores são maiores que 26.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Em um produto, os restos são multiplicados, e não somados: 1 · 1 = 1.`,
    `Errada. Os dois fatores podem ser reduzidos, e 27 ainda não é resto módulo 26 (27 ≡ 1).`,
    `Correta. 27 = 26 + 1 e 53 = 2 · 26 + 1. Reduzindo antes: 1 · 1 = 1. Conferindo: 1431 = 55 · 26 + 1.`,
    `Errada. Ser maior que 26 não torna o número múltiplo de 26. O resto de cada fator aqui é 1.`
  ] },

{ id: 'mat-p06', semana: 6, topico: 'Funções', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe criou uma tabela de substituição para codificar os setores de um armazém antes de enviar os dados:</p>
<table><tr><th>Setor</th><td>A</td><td>B</td><td>C</td><td>D</td></tr><tr><th>Código</th><td>X</td><td>Y</td><td>X</td><td>Z</td></tr></table>
<p>Ao receber o código <b>X</b>, o sistema de destino não consegue saber qual setor foi enviado.</p>
<p>Tratando a tabela como uma função, qual é o diagnóstico correto?</p>`,
  alternativas: [
    `A função não é sobrejetora, pois existem códigos que nenhum setor usa, e isso impede a decodificação.`,
    `A função não é injetora, pois dois setores levam ao mesmo código, e por isso ela não tem inversa.`,
    `A função é bijetora, pois todo setor recebe um código, e o defeito está no programa de destino.`,
    `A tabela não é uma função, pois um mesmo setor está associado a dois códigos diferentes.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Código sobrando não atrapalha a volta. O problema é a colisão: A e C dão o mesmo X.`,
    `Correta. A → X e C → X: duas entradas com a mesma saída. Sem injetividade não há inversa, e decifrar fica ambíguo.`,
    `Errada. Toda entrada ter saída é só a definição de função. Para ser bijetora, saídas diferentes para entradas diferentes.`,
    `Errada. Cada setor tem um único código, então é função. O que se repete é o código, e não o setor.`
  ] },

{ id: 'mat-p07', semana: 6, topico: 'César e criptoanálise', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>O grêmio de uma escola troca recados usando a <b>cifra de César</b> sobre o alfabeto de 26 letras: cada letra é deslocada por uma chave <b>k</b> mantida em segredo. Um colega interceptou um recado cifrado e não conhece a chave.</p>
<p>Assinale a opção que descreve corretamente a segurança dessa cifra.</p>`,
  alternativas: [
    `A cifra é segura, pois o colega não conhece a chave e precisaria ter acesso ao algoritmo usado pelo grêmio.`,
    `A cifra é fraca, pois o deslocamento altera a frequência das letras e revela a chave após muitas mensagens.`,
    `A cifra é segura, pois existem 26! chaves possíveis e testar todas levaria bilhões de anos.`,
    `A cifra é fraca, pois há só 26 deslocamentos e o colega pode testar todos até surgir um texto legível.`
  ],
  correta: 3,
  comentarios: [
    `Errada. O algoritmo deve ser considerado conhecido (Kerckhoffs). Com tão poucas chaves, não saber k não protege.`,
    `Errada. A fraqueza principal é o espaço de chaves minúsculo. Uma única mensagem curta já basta para a força bruta.`,
    `Errada. 26! é o número de chaves da substituição monoalfabética geral. A César só tem os 26 deslocamentos.`,
    `Correta. Força bruta: testar k = 0, 1, …, 25 e ver qual resultado faz sentido.`
  ] },

{ id: 'mat-p08', semana: 6, topico: 'César e criptoanálise', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma empresa de logística cifra relatórios longos em português com uma <b>substituição monoalfabética</b>: cada letra é trocada por outra, segundo uma tabela secreta, e a mesma letra é trocada da mesma forma no texto inteiro. O gerente argumenta que há <b>26! tabelas possíveis</b> e que, por isso, a cifra é segura.</p>
<p>Assinale a opção com a avaliação correta.</p>`,
  alternativas: [
    `A cifra é fraca, pois a frequência das letras se mantém e a mais comum do cifrado tende a ser A ou E.`,
    `A cifra é segura, pois o número de chaves torna a força bruta inviável e não existe outro tipo de ataque.`,
    `A cifra é fraca, pois um computador atual consegue testar as 26! tabelas em poucos minutos.`,
    `A cifra é segura, pois trocar todas as letras do texto esconde o tamanho e o idioma da mensagem.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Análise de frequência: a substituição troca o nome da letra, mas não a frequência. Muitas chaves não bastam.`,
    `Errada. A força bruta é inviável, mas a análise de frequência quebra a cifra sem testar as chaves.`,
    `Errada. 26! é da ordem de 4 · 10²⁶. Testar tudo é inviável. O ataque real usa a frequência das letras.`,
    `Errada. O tamanho do texto fica igual, e o padrão de frequência do idioma continua visível.`
  ] },

{ id: 'mat-p09', semana: 6, topico: 'Inverso e mdc', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Para decifrar uma cifra que multiplica cada letra por <b>7</b> em Z<sub>26</sub>, uma analista precisa do <b>inverso multiplicativo de 7 módulo 26</b>, isto é, o número x com:</p>
<pre>7 · x ≡ 1 (mod 26)</pre>
<p>Qual é o valor de x?</p>`,
  alternativas: [
    `x = 19, pois 7 + 19 = 26, que deixa resto 0 na divisão por 26.`,
    `x = 15, pois 7 · 15 = 105 = 4 · 26 + 1, que deixa resto 1.`,
    `x = 4, pois 7 · 4 = 28 é o primeiro múltiplo de 7 acima de 26.`,
    `Não existe, pois 7 é ímpar e apenas os números pares têm inverso módulo 26.`
  ],
  correta: 1,
  comentarios: [
    `Errada. 19 é o oposto aditivo de 7 (soma dá 0). O inverso multiplicativo é o que faz o produto dar 1.`,
    `Correta. 7 · 15 = 105 e 105 − 104 = 1. Logo 7⁻¹ = 15 em Z₂₆.`,
    `Errada. 28 mod 26 = 2, e não 1.`,
    `Errada. O inverso existe quando mdc(a, 26) = 1. Como mdc(7, 26) = 1, existe. Os pares é que não têm inverso.`
  ] },

{ id: 'mat-p10', semana: 6, topico: 'Cifra afim', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um aplicativo de recados usa a <b>cifra afim</b> E(M) = (a · M + b) mod 26, com A = 0, …, Z = 25. O desenvolvedor escolheu a chave <b>a = 4</b> e <b>b = 3</b>. Nos testes, as letras <b>A</b> (0) e <b>N</b> (13) saíram cifradas como a mesma letra <b>D</b>, e o destinatário não conseguiu decifrar.</p>
<p>Qual é a causa do problema e a correção adequada?</p>`,
  alternativas: [
    `mdc(4, 26) = 2, então 4 não tem inverso em Z₂₆ e a cifra não é injetora; deve-se escolher a coprimo com 26, como 5.`,
    `O valor b = 3 é pequeno, então as letras se sobrepõem; deve-se manter a = 4 e escolher um valor de b maior que 13, metade do alfabeto.`,
    `A redução mod 26 causa as colisões em toda cifra afim; deve-se remover o módulo e enviar os números inteiros.`,
    `O valor a = 4 é par, então metade das letras se perde; deve-se usar a = 13, que é ímpar e divide 26.`
  ],
  correta: 0,
  comentarios: [
    `Correta. A decifragem multiplica por a⁻¹, que só existe se mdc(a, 26) = 1. Com a = 4: 4 · 13 + 3 = 55 ≡ 3, igual ao A.`,
    `Errada. b só desloca tudo e nunca cria colisão. O defeito está em a.`,
    `Errada. Com a coprimo com 26, a cifra afim é bijetora mesmo com o módulo. O defeito é a escolha de a.`,
    `Errada. Ser ímpar não basta: 13 divide 26, então mdc(13, 26) = 13 e também não há inverso.`
  ] },

{ id: 'mat-p11', semana: 6, topico: 'Cifra afim', dificuldade: 'fácil', formato: 'codigo',
  enunciado: `<p>Uma equipe usa a cifra afim abaixo, com A = 0, B = 1, …, Z = 25:</p>
<pre>E(M) = (5 · M + 8) mod 26</pre>
<p>Dados úteis: <b>H = 7</b>, J = 9, P = 15, R = 17. Qual letra resulta ao cifrar a letra <b>H</b>?</p>`,
  alternativas: [
    `A letra P, pois 7 + 8 = 15, e o fator 5 só é usado na decifragem.`,
    `A letra J, pois 5 · 7 = 35 e 35 mod 26 = 9, e o 8 só entra na decifragem.`,
    `A letra R, pois 5 · 7 + 8 = 43 e 43 mod 26 = 17.`,
    `Nenhuma letra, pois 5 · 7 + 8 = 43 é maior que 25 e sai do alfabeto.`
  ],
  correta: 2,
  comentarios: [
    `Errada. A cifragem multiplica por 5 e depois soma 8. Aqui só a soma foi feita.`,
    `Errada. Faltou somar b = 8 antes de reduzir.`,
    `Correta. 43 − 26 = 17, que é a letra R.`,
    `Errada. A redução mod 26 existe para trazer o resultado de volta ao intervalo de 0 a 25.`
  ] },

{ id: 'mat-p12', semana: 6, topico: 'Cifra afim', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Uma mensagem foi cifrada com a cifra afim abaixo (A = 0, …, Z = 25):</p>
<pre>E(M) = (5 · M + 8) mod 26        5⁻¹ = 21 em Z₂₆</pre>
<p>Dados úteis: <b>K = 10</b>, O = 14, Q = 16, U = 20. O destinatário recebeu a letra cifrada <b>K</b>. Qual é a letra original e o procedimento correto para obtê-la?</p>`,
  alternativas: [
    `A letra U, pois primeiro se multiplica por 21 e depois se subtrai 8: 21 · 10 − 8 = 202 ≡ 20 (mod 26).`,
    `A letra O, pois se soma 8 e depois se multiplica por 21: 21 · (10 + 8) = 378 ≡ 14.`,
    `A letra K, pois se subtrai 8 e se multiplica de novo por 5: 5 · (10 − 8) = 10.`,
    `A letra Q, pois primeiro se subtrai 8 e depois se multiplica por 21: 21 · (10 − 8) = 42 ≡ 16.`
  ],
  correta: 3,
  comentarios: [
    `Errada. A ordem está trocada. A cifra multiplicou e depois somou, então a volta tira o 8 antes de multiplicar pelo inverso.`,
    `Errada. Para desfazer a soma de 8 é preciso subtrair 8, e não somar de novo.`,
    `Errada. Desfazer a multiplicação por 5 exige o inverso 21, e não o próprio 5.`,
    `Correta. D(C) = 21 · (C − 8) mod 26. Conferindo: 5 · 16 + 8 = 88 = 3 · 26 + 10, que é K.`
  ] },

{ id: 'mat-p13', semana: 6, topico: 'Cifra afim', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe quer estimar o esforço de um ataque de <b>força bruta</b> contra a cifra afim E(M) = (a · M + b) mod 26. A chave é o par (a, b). Sabe-se que os valores de a com mdc(a, 26) = 1 são <b>12</b>: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23 e 25.</p>
<p>Quantas chaves válidas o atacante precisa testar, no máximo?</p>`,
  alternativas: [
    `São 676 chaves, pois a e b podem assumir, cada um, os 26 valores de Z₂₆.`,
    `São 312 chaves, pois há 12 valores possíveis para a e 26 valores para b.`,
    `São 338 chaves, pois a pode ser um dos 13 ímpares e b tem 26 valores.`,
    `São 38 chaves, pois os 12 valores de a são somados aos 26 valores de b.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Nem todo a serve: os pares e o 13 não têm inverso módulo 26.`,
    `Correta. b pode ser qualquer um dos 26 valores e a precisa ser coprimo com 26: 12 · 26 = 312. É pouco para força bruta.`,
    `Errada. O 13 é ímpar, mas divide 26, então fica fora. Sobram 12 valores de a.`,
    `Errada. Cada a combina com cada b, então as quantidades são multiplicadas.`
  ] },

{ id: 'mat-p14', semana: 6, topico: 'Cifras clássicas avançadas', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma equipe de campo usa o <b>one-time pad</b>: uma chave aleatória do mesmo tamanho da mensagem é combinada com ela, letra a letra. Para simplificar a operação, o coordenador passou a usar <b>a mesma chave em todas as mensagens da semana</b>. Um analista externo capturou várias dessas mensagens cifradas.</p>
<p>Assinale a opção com o diagnóstico correto.</p>`,
  alternativas: [
    `O sigilo se mantém, pois a chave continua aleatória e tem o mesmo tamanho de cada mensagem.`,
    `O sigilo se mantém, pois no one-time pad o atacante precisaria testar todas as chaves do tamanho da mensagem.`,
    `O sigilo se perde, pois a chave só pode ser usada uma vez; combinar duas mensagens cifradas cancela a chave.`,
    `O sigilo se perde, pois o one-time pad é uma cifra de César e tem apenas 26 chaves possíveis.`
  ],
  correta: 2,
  comentarios: [
    `Errada. São três condições: chave aleatória, do tamanho da mensagem e usada uma única vez. A terceira foi quebrada.`,
    `Errada. Com a chave repetida, o atacante não precisa de força bruta: ele compara as mensagens entre si.`,
    `Correta. Reutilizar a chave permite relacionar os textos cifrados e eliminar a chave, o que expõe padrões das mensagens.`,
    `Errada. No one-time pad cada letra tem seu próprio deslocamento. A falha aqui é a reutilização.`
  ] }
);

// ───────────── Semana 7: funções de hash, MAC e senhas ─────────────
window.DATA.matematica.questoes.push(
{ id: 'mat-p15', semana: 7, topico: 'Função de hash', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Um laboratório baixa de um repositório um <b>arquivo de 4 GB</b> com dados de experimentos. Às vezes a transferência falha e o arquivo chega <b>corrompido</b>, sem que ninguém perceba. O repositório informa, por um canal confiável, o <b>resumo SHA-256</b> de cada arquivo.</p>
<p>Qual procedimento resolve o problema e por quê?</p>`,
  alternativas: [
    `Calcular o SHA-256 do arquivo baixado e comparar com o informado, pois uma alteração no arquivo muda o resumo.`,
    `Aplicar a função inversa do SHA-256 ao resumo informado, pois assim se recupera o arquivo original sem baixar de novo.`,
    `Comparar apenas o tamanho dos arquivos, pois o resumo SHA-256 cresce junto com o tamanho do arquivo.`,
    `Cifrar o arquivo baixado com uma chave simétrica, pois a cifra corrige os bits que se perderam na transferência.`
  ],
  correta: 0,
  comentarios: [
    `Correta. O hash serve para conferir integridade: resumos iguais indicam o mesmo conteúdo, e um bit trocado muda o resumo.`,
    `Errada. Função de hash não tem volta: 256 bits não guardam 4 GB de informação.`,
    `Errada. O resumo tem tamanho fixo (256 bits), e dois arquivos de mesmo tamanho podem ter conteúdos diferentes.`,
    `Errada. Cifrar dá confidencialidade. Não detecta nem corrige corrupção.`
  ] },

{ id: 'mat-p16', semana: 7, topico: 'Função de hash', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma desenvolvedora vai criar, no banco de dados, uma coluna de texto para guardar o resumo <b>SHA-256</b> de cada documento, escrito em <b>hexadecimal</b>. O SHA-256 produz <b>256 bits</b>.</p>
<p>Quantos caracteres a coluna precisa ter e por quê?</p>`,
  alternativas: [
    `São 32 caracteres, pois cada dígito hexadecimal representa 8 bits (1 byte).`,
    `São 64 caracteres, pois cada dígito hexadecimal representa 4 bits.`,
    `São 256 caracteres, pois cada dígito hexadecimal representa 1 bit.`,
    `Depende do documento, pois o resumo cresce com o tamanho da mensagem.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Um byte são dois dígitos hexadecimais. 32 é o número de bytes do resumo.`,
    `Correta. Um dígito hexadecimal vale de 0 a 15, ou seja, 4 bits. 256 ÷ 4 = 64.`,
    `Errada. Seria o tamanho em binário. Em hexadecimal, cada dígito agrupa 4 bits.`,
    `Errada. A saída do hash tem tamanho fixo, para entrada de qualquer tamanho.`
  ] },

{ id: 'mat-p17', semana: 7, topico: 'Colisões', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Para detectar mensagens alteradas, um estagiário criou um hash próprio: <b>soma os valores das letras</b> (A = 0, …, Z = 25) e guarda o <b>resto da divisão por 10</b>. No teste, as mensagens <b>ROMA</b> e <b>AMOR</b> produziram o mesmo resumo.</p>
<p>Assinale a opção com o diagnóstico correto.</p>`,
  alternativas: [
    `O teste revelou um erro de implementação, pois uma função de hash correta não possui duas mensagens com o mesmo resumo.`,
    `O hash é adequado, pois colisões acontecem em toda função de hash e, por isso, não afetam a segurança.`,
    `O hash falha na pré-imagem, pois a partir do resumo é possível recuperar a mensagem original inteira.`,
    `O hash não resiste a colisões, pois a soma ignora a ordem das letras e só existem 10 resumos possíveis.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Pela casa dos pombos, toda hash tem colisões: há mais mensagens do que resumos. O defeito é serem fáceis de achar.`,
    `Errada. Colisões existem em toda hash, mas em uma boa função deve ser inviável encontrá-las. Aqui basta trocar a ordem.`,
    `Errada. Com 10 resumos é fácil achar alguma mensagem com o resumo dado, mas não dá para saber qual era a original.`,
    `Correta. Trocar a ordem das letras mantém a soma, e com 10 saídas, 11 mensagens já obrigam uma colisão.`
  ] },

{ id: 'mat-p18', semana: 7, topico: 'Custo dos ataques', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma fintech identifica contratos por um hash de <b>64 bits</b>. O arquiteto afirma que, para um atacante encontrar <b>dois contratos diferentes com o mesmo resumo</b> (uma colisão), seriam necessárias cerca de <b>2⁶⁴ tentativas</b>.</p>
<p>Com base no paradoxo do aniversário, assinale a avaliação correta.</p>`,
  alternativas: [
    `A estimativa está correta, pois achar uma colisão custa o mesmo que achar a pré-imagem de um resumo dado.`,
    `A estimativa está baixa, pois são necessárias cerca de 2¹²⁸ tentativas para comparar todos os pares.`,
    `A estimativa está alta, pois bastam cerca de 2³² tentativas: o número de pares cresce com o quadrado.`,
    `A estimativa está alta, pois bastam 64 tentativas: uma para cada bit do resumo.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Pré-imagem (um alvo fixo) custa cerca de 2ⁿ. Colisão (dois quaisquer iguais) custa cerca de 2ⁿ ᐟ ².`,
    `Errada. O efeito é o oposto: com q tentativas há q(q − 1)/2 pares, o que facilita a colisão.`,
    `Correta. Colisão custa cerca de 2ⁿ ᐟ ² = 2³². É o mesmo efeito que faz 23 pessoas bastarem para 50% de aniversário repetido.`,
    `Errada. O custo depende do número de resumos possíveis (2⁶⁴), e não do número de bits.`
  ] },

{ id: 'mat-p19', semana: 7, topico: 'Função de hash', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma equipe está escolhendo uma função de hash criptográfica para um sistema de protocolo de documentos e registrou três afirmações sobre as propriedades esperadas.</p>
<p>I. Resistência à colisão significa que não existem duas mensagens diferentes com o mesmo resumo.</p>
<p>II. Resistência à pré-imagem significa que, dado um resumo h, é inviável encontrar uma mensagem M com H(M) = h.</p>
<p>III. Pelo efeito avalanche, trocar um único bit da mensagem muda cerca de metade dos bits do resumo.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`II, apenas.`, `I e II, apenas.`, `I e III, apenas.`, `II e III, apenas.`],
  correta: 3,
  comentarios: [
    `Falta a III: o efeito avalanche é propriedade esperada. Mensagens parecidas devem ter resumos sem relação aparente.`,
    `A I é falsa: colisões existem em toda hash (casa dos pombos). A resistência diz que é inviável encontrá-las.`,
    `A I é falsa, e a II é verdadeira: a hash é de mão única, não se volta do resumo para uma mensagem.`,
    `Correta. II define a pré-imagem e III o efeito avalanche. I confunde "inviável de achar" com "não existe".`
  ] },

{ id: 'mat-p20', semana: 7, topico: 'MAC e HMAC', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma empresa publica em seu site o <b>instalador</b> de um programa e, na mesma página, o <b>SHA-256 do instalador</b>, para que os clientes confiram o download. Um invasor obteve acesso de escrita ao servidor do site.</p>
<p>Assinale a opção que descreve o risco e a medida adequada.</p>`,
  alternativas: [
    `O invasor troca o instalador e o resumo, pois o hash não usa chave; deve-se usar HMAC ou assinatura digital.`,
    `O invasor não consegue enganar os clientes, pois teria de achar uma colisão no SHA-256 para trocar o instalador.`,
    `O invasor inverte o SHA-256 e descobre o código-fonte; deve-se usar um hash com saída maior, como o SHA-512.`,
    `O invasor lê o instalador durante o download; deve-se publicar o resumo em hexadecimal em vez de binário.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Hash sem chave dá integridade contra erro acidental, mas não autentica: quem troca o arquivo recalcula o resumo.`,
    `Errada. Ele não precisa de colisão: basta publicar o resumo do instalador falso no lugar do original.`,
    `Errada. Hash não tem volta, e aumentar a saída não impede a troca do par arquivo e resumo.`,
    `Errada. O instalador é público, não há sigilo a proteger. O risco é a troca do conteúdo.`
  ] },

{ id: 'mat-p21', semana: 7, topico: 'MAC e HMAC', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um aplicativo de saúde envia resultados de exames ao servidor. Cada mensagem segue <b>em texto legível</b>, acompanhada de um <b>HMAC</b> calculado com uma chave secreta compartilhada entre o aplicativo e o servidor. Uma auditoria quer saber se um invasor que <b>escuta a rede</b> consegue ler os exames e se consegue alterá-los sem ser percebido.</p>
<p>Assinale a opção com a análise correta.</p>`,
  alternativas: [
    `Não consegue ler nem alterar, pois o HMAC usa uma chave secreta e isso torna a mensagem ilegível na rede.`,
    `Consegue ler, mas não alterar sem ser detectado, pois o HMAC dá integridade e autenticação, e não sigilo.`,
    `Consegue ler e alterar, pois o HMAC equivale a um hash comum e o invasor recalcula o código após a mudança.`,
    `Não consegue ler, mas consegue alterar, pois o HMAC dá sigilo e a integridade depende de assinatura digital.`
  ],
  correta: 1,
  comentarios: [
    `Errada. O HMAC é um código enviado junto com a mensagem. Ele não esconde o conteúdo.`,
    `Correta. Sem a chave, o invasor não gera um HMAC válido para a mensagem alterada. Para o sigilo, é preciso uma cifra.`,
    `Errada. A diferença para o hash comum é a chave: sem ela, não dá para recalcular o código.`,
    `Errada. Está invertido: o HMAC dá integridade e autenticação, e não dá confidencialidade.`
  ] },

{ id: 'mat-p22', semana: 7, topico: 'Senhas, sal e pepper', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>O banco de dados de uma loja virtual guarda, para cada usuário, apenas o <b>SHA-256 da senha</b>. Após um vazamento, percebeu-se que <b>vários usuários tinham o mesmo resumo</b>: todos usavam a senha "123456". O atacante quebrou todas essas contas de uma vez com uma tabela de resumos já calculados.</p>
<p>Qual medida corrige a causa do problema?</p>`,
  alternativas: [
    `Guardar as senhas cifradas com uma chave simétrica no mesmo banco, pois assim os resumos deixam de ser necessários.`,
    `Trocar o SHA-256 por um hash de saída maior, pois senhas iguais passam a gerar resumos diferentes.`,
    `Gerar um sal aleatório por usuário e guardar H(sal ‖ senha), pois senhas iguais passam a ter resumos diferentes.`,
    `Usar um mesmo sal secreto em todas as contas, pois um valor único é mais simples de proteger e de conferir.`
  ],
  correta: 2,
  comentarios: [
    `Errada. Se o banco vaza com a chave, todas as senhas são reveladas. Senha se guarda com hash, que não tem volta.`,
    `Errada. A hash é determinística: a mesma senha gera o mesmo resumo, seja qual for o tamanho da saída.`,
    `Correta. O sal, diferente para cada usuário, inutiliza tabelas prontas e obriga o atacante a atacar conta por conta.`,
    `Errada. Com um sal igual para todos, senhas iguais continuam com resumos iguais.`
  ] },

{ id: 'mat-p23', semana: 7, topico: 'Função de hash', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Para estudar a construção de <b>Merkle–Damgård</b>, uma equipe montou um hash de brinquedo que processa um bloco por vez e usa o resultado como estado para o bloco seguinte:</p>
<pre>h₀ = 1
hᵢ = (3 · hᵢ₋₁ + mᵢ) mod 10
resumo = último estado</pre>
<p>Qual é o resumo da mensagem com os blocos <b>m₁ = 2, m₂ = 5, m₃ = 4</b>?</p>`,
  alternativas: [
    `O resumo é 1, pois 2 + 5 + 4 = 11 e 11 mod 10 = 1.`,
    `O resumo é 0, pois h₂ = (3 · 5 + 5) mod 10 = 0.`,
    `O resumo é 64, pois 3 · (3 · 5 + 5) + 4 = 64.`,
    `O resumo é 4, pois h₁ = 5, h₂ = 0 e h₃ = 4.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Isso é o hash de soma. Na cadeia, cada estado é multiplicado por 3 antes de receber o bloco seguinte.`,
    `Errada. A conta parou em h₂. Ainda falta processar o bloco m₃.`,
    `Errada. Faltou reduzir mod 10 a cada passo. O resumo fica entre 0 e 9.`,
    `Correta. h₁ = (3 · 1 + 2) mod 10 = 5; h₂ = (15 + 5) mod 10 = 0; h₃ = (0 + 4) mod 10 = 4.`
  ] }
);

// ───────────── Semana 10: RSA e chave pública ─────────────
window.DATA.matematica.questoes.push(
{ id: 'mat-p24', semana: 10, topico: 'RSA: cifrar e decifrar', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma advogada (Alice) precisa enviar um documento <b>sigiloso</b> a um cliente (Bob) com quem <b>não combinou nenhuma chave secreta</b>. Os dois têm pares de chaves RSA, e as chaves públicas estão em um diretório confiável.</p>
<p>Com qual chave Alice deve cifrar o documento para que <b>somente Bob</b> consiga lê-lo?</p>`,
  alternativas: [
    `Com a chave pública de Bob, pois só a chave privada de Bob, que apenas ele possui, decifra o documento.`,
    `Com a chave privada de Alice, pois assim somente quem tem a chave pública dela decifra o documento.`,
    `Com a chave pública de Alice, pois Bob consegue obtê-la no diretório e usá-la para decifrar.`,
    `Com a chave privada de Bob, pois Alice a obtém no diretório junto com a chave pública dele.`
  ],
  correta: 0,
  comentarios: [
    `Correta. Para sigilo, cifra-se com a chave pública do destinatário. O par dela (a privada) nunca sai das mãos de Bob.`,
    `Errada. A chave pública de Alice está ao alcance de todos, então todos decifrariam. Isso é assinatura, e não sigilo.`,
    `Errada. O que foi cifrado com a pública de Alice só abre com a privada de Alice, que Bob não tem.`,
    `Errada. Chave privada não é publicada nem compartilhada. Alice não tem acesso a ela.`
  ] },

{ id: 'mat-p25', semana: 10, topico: 'RSA: geração de chaves', dificuldade: 'média', formato: 'codigo',
  enunciado: `<p>Em um exercício de laboratório, uma equipe gera um par de chaves RSA com números pequenos:</p>
<pre>p = 5      q = 11      n = p · q = 55      e = 3</pre>
<p>Quais são os valores corretos de <b>φ(n)</b> e do expoente privado <b>d</b>?</p>`,
  alternativas: [
    `φ(n) = 55 e d = 37, pois o inverso de e é calculado módulo n e 3 · 37 = 111 = 2 · 55 + 1.`,
    `φ(n) = 40 e d = 37, pois d é o número que somado a e resulta em φ(n): 3 + 37 = 40.`,
    `φ(n) = 40 e d = 27, pois φ(n) = (p − 1)(q − 1) e 3 · 27 = 81 = 2 · 40 + 1.`,
    `φ(n) = 16 e d = 11, pois φ(n) = p + q e 3 · 11 = 33 = 2 · 16 + 1.`
  ],
  correta: 2,
  comentarios: [
    `Errada. O inverso de e é calculado módulo φ(n), e não módulo n. E φ(55) = 4 · 10 = 40.`,
    `Errada. d é o inverso multiplicativo de e (produto ≡ 1), e não o oposto aditivo.`,
    `Correta. φ(n) = 4 · 10 = 40 e d é o inverso de e módulo φ(n): 81 mod 40 = 1.`,
    `Errada. Para n = p · q, φ(n) = (p − 1)(q − 1), e não p + q.`
  ] },

{ id: 'mat-p26', semana: 10, topico: 'RSA: cifrar e decifrar', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Bob publicou a chave RSA <b>(n = 33, e = 3)</b> e guarda o expoente privado <b>d = 7</b>. Alice quer enviar a ele a mensagem <b>m = 4</b> com sigilo.</p>
<pre>cifrar:   c = m^e mod n
decifrar: m = c^d mod n</pre>
<p>Qual valor Alice envia e como Bob recupera a mensagem?</p>`,
  alternativas: [
    `Alice envia c = 12, pois 4 · 3 = 12, e Bob divide o valor recebido por 3 para voltar a 4.`,
    `Alice envia c = 31, pois 4³ = 64 e 64 mod 33 = 31, e Bob calcula 31⁷ mod 33 com a chave privada.`,
    `Alice envia c = 31, pois 4³ = 64 e 64 mod 33 = 31, e Bob calcula 31³ mod 33 com a chave pública.`,
    `Alice envia c = 64, pois 4³ = 64, e Bob extrai a raiz cúbica do valor recebido para voltar a 4.`
  ],
  correta: 1,
  comentarios: [
    `Errada. Cifrar no RSA é elevar ao expoente e (potência), e não multiplicar por e.`,
    `Correta. c = 64 − 33 = 31. Só quem tem d decifra: 31⁷ mod 33 = 4.`,
    `Errada. O valor de c está certo, mas decifrar com o expoente público não devolve m. A volta usa d = 7.`,
    `Errada. Faltou reduzir mod 33. Sem o módulo, a raiz cúbica desfaz a conta e não há segurança.`
  ] },

{ id: 'mat-p27', semana: 10, topico: 'RSA: assinatura e segurança', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Uma construtora envia contratos em PDF a fornecedores. O conteúdo <b>não é sigiloso</b>, mas o fornecedor precisa ter certeza de que o contrato <b>veio da construtora</b> e <b>não foi alterado</b>, e a construtora não pode negar depois que o emitiu. A construtora tem um par de chaves RSA.</p>
<p>Qual procedimento atende a esses requisitos?</p>`,
  alternativas: [
    `A construtora cifra o contrato com a chave pública do fornecedor, pois só ele consegue abrir e isso prova a origem.`,
    `A construtora envia junto o SHA-256 do contrato, pois o resumo sem chave identifica quem gerou o arquivo.`,
    `A construtora assina com a chave pública dela, e o fornecedor confere com a chave privada da construtora.`,
    `A construtora assina o resumo do contrato com a chave privada dela, e o fornecedor confere com a chave pública dela.`
  ],
  correta: 3,
  comentarios: [
    `Errada. Cifrar com a pública do destinatário dá sigilo, mas não prova a origem: todos têm acesso a essa chave pública.`,
    `Errada. Hash sem chave pode ser calculado por quem quiser, inclusive por quem alterou o arquivo.`,
    `Errada. Está invertido: a privada não é compartilhada. Assina-se com a privada e confere-se com a pública.`,
    `Correta. Só a construtora tem a chave privada, então a assinatura dá integridade, autenticidade e não repúdio.`
  ] },

{ id: 'mat-p28', semana: 10, topico: 'RSA: assinatura e segurança', dificuldade: 'difícil', formato: 'afirmativas',
  enunciado: `<p>Uma equipe de infraestrutura revisa o uso de RSA na troca de documentos entre duas filiais (Alice e Bob) e registrou três afirmações.</p>
<p>I. A segurança do RSA se apoia em ser fácil multiplicar dois primos grandes p e q, mas inviável fatorar n = p · q para recuperá-los.</p>
<p>II. Para ter sigilo e prova de autoria na mesma mensagem, Alice assina com a chave privada dela e cifra com a chave pública de Bob.</p>
<p>III. Como a chave pública (n, e) é conhecida por todos, a partir dela se calcula φ(n) diretamente, sem conhecer p e q.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: [`I, apenas.`, `I e II, apenas.`, `II e III, apenas.`, `I, II e III.`],
  correta: 1,
  comentarios: [
    `Falta a II: assina-se com a privada do remetente (autoria) e cifra-se com a pública do destinatário (sigilo).`,
    `Correta. I é a base da segurança e II combina assinatura e cifra. III é falsa: φ(n) = (p − 1)(q − 1) exige p e q.`,
    `A I é verdadeira e a III é falsa: se φ(n) saísse só de n, qualquer pessoa calcularia d e o RSA estaria quebrado.`,
    `A III é falsa: calcular φ(n) sem fatorar n é tão difícil quanto fatorar. É isso que protege d.`
  ] }
);
