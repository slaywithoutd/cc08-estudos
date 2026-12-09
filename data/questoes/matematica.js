// Matemática — questões novas no formato ENADE (substituem as questões de data/matematica.js).
// Contas conferidas com node. Régua das letras: A = 0, B = 1, …, Z = 25.
window.DATA.matematica.questoes = [];

window.DATA.matematica.questoes.push(
{ id: 'mat-e01', semana: 6, topico: 'Modelo e serviços de segurança', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Uma empresa que desenvolve um aplicativo de mensagens publicou na documentação técnica o algoritmo de cifra que usa (AES) e o formato exato das mensagens cifradas. Cada par de usuários tem uma chave secreta própria, gerada no celular e nunca publicada. Um gestor ficou preocupado: "se o algoritmo é público, qualquer um consegue decifrar".</p>
<p>Considere as asserções a seguir.</p>
<p>I. Publicar o algoritmo de cifra não compromete o sigilo das mensagens, desde que as chaves continuem secretas.</p>
<p>PORQUE</p>
<p>II. Pelo princípio de Kerckhoffs, um sistema criptográfico deve continuar seguro mesmo que o inimigo conheça tudo sobre ele, exceto a chave.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    `Correta. A asserção I é a aplicação direta do princípio enunciado em II: o atacante conhece E e D e vê o texto cifrado, mas sem a chave K não decifra. Algoritmo público, chave secreta.`,
    `II não é um fato solto: é exatamente o princípio que explica por que publicar o algoritmo é aceitável. Há relação de causa, então II justifica I.`,
    `I é verdadeira e II também. Pelo princípio de Kerckhoffs, só a chave precisa ser secreta; trocar uma chave vazada é barato, trocar um algoritmo vazado é caro.`,
    `I é verdadeira. A preocupação do gestor confunde o algoritmo (que pode ser público) com a chave (que precisa ser secreta).`,
    `As duas são verdadeiras. Um algoritmo público é estudado por muita gente e tem as falhas achadas cedo, o que é uma vantagem, não uma fraqueza.`
  ],
  comentario: `Princípio de Kerckhoffs: o inimigo pode conhecer o sistema; só a chave é secreta. A segurança de AES, SHA-256 e RSA não depende de esconder o algoritmo.` },

{ id: 'mat-e02', semana: 6, topico: 'Modelo e serviços de segurança', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Uma clínica usa um aplicativo para confirmar consultas com os pacientes. As mensagens passam por uma rede Wi-Fi pública. A equipe de segurança listou três situações.</p>
<p>I. Um invasor apenas copia o tráfego, sem alterar nada, e descobre quais pacientes têm consulta no dia. Esse é um ataque passivo contra a confidencialidade, e a defesa adequada é cifrar as mensagens.</p>
<p>II. Um invasor intercepta a mensagem "consulta às 14h" e a entrega como "consulta às 16h". Esse é um ataque ativo contra a integridade, e para detectá-lo é preciso um código calculado com chave (MAC) ou uma assinatura digital.</p>
<p>III. Se a clínica e o aplicativo do paciente calculam um HMAC com a mesma chave secreta compartilhada, a clínica consegue provar a um juiz que uma mensagem foi escrita pelo paciente, e não por ela própria.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II e III, apenas.', 'I, II e III.'],
  correta: 1,
  comentarios: [
    `Falta a II. Alterar o conteúdo é ataque ativo contra a integridade, e o hash com chave (MAC/HMAC) ou a assinatura detectam a troca.`,
    `Correta. I: só escutar é ataque passivo, e a defesa é impedir a leitura (cifrar). II: alterar é ataque ativo, e a defesa é detectar a alteração. III é falsa porque os dois lados têm a mesma chave.`,
    `A III é falsa. Com chave compartilhada, a clínica também poderia ter calculado a etiqueta; um juiz não sabe quem escreveu. Irretratabilidade exige assinatura com chave privada.`,
    `A I é verdadeira: copiar o tráfego sem alterar é o ataque passivo clássico, e a III é falsa (HMAC não dá irretratabilidade).`,
    `A III é falsa. O HMAC garante integridade e autenticação entre as duas partes, mas não irretratabilidade, pois as duas sabem calcular a mesma etiqueta.`
  ],
  comentario: `Escutar fere o sigilo (ataque passivo); alterar fere a integridade (ataque ativo); negar autoria só é impedido com assinatura digital, porque só o autor tem a chave privada.` },

{ id: 'mat-e03', semana: 6, topico: 'Aritmética modular', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma pulseira sensorial grava os últimos 12 registros de distância num buffer circular com posições 0, 1, …, 11. Depois da posição 11 vem a posição 0. A próxima gravação vai para a posição 3.</p>
<p>Para comparar com uma leitura antiga, o firmware precisa da posição que fica 20 casas antes da posição 3, isto é, da posição (3 − 20) mod 12, com o resto entre 0 e 11.</p>
<p>Qual é essa posição?</p>`,
  alternativas: ['−5', '5', '7', '11', '17'],
  correta: 2,
  comentarios: [
    `−5 é o que o operador % de C, Java ou JavaScript devolve para −17 % 12, porque ele mantém o sinal do dividendo. Mas posição de buffer não pode ser negativa: o resto precisa ficar entre 0 e 11.`,
    `Tirou o sinal: |−17| = 17 e 17 mod 12 = 5. Tirar o sinal não é o mesmo que reduzir; −17 e 17 ficam em posições diferentes do círculo.`,
    `Correta. 3 − 20 = −17. O múltiplo de 12 logo abaixo de −17 é −24, então −17 = (−2) · 12 + 7, e o resto é 7. Atalho: −5 + 12 = 7.`,
    `Somou em vez de subtrair: (3 + 20) mod 12 = 23 mod 12 = 11. Isso é andar 20 casas para a frente.`,
    `17 é |3 − 20| sem reduzir módulo 12. Nem cabe no buffer, que só tem posições de 0 a 11.`
  ],
  comentario: `a mod n é o resto r de a = q · n + r com 0 ≤ r &lt; n. Para negativo, ache o múltiplo de n logo abaixo: −17 = (−2) · 12 + 7. Em código, use ((a % n) + n) % n.` },

{ id: 'mat-e04', semana: 6, topico: 'Inverso e mdc', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Um aplicativo de anotações cifra cada letra (A = 0, …, Z = 25) multiplicando seu valor por uma constante k, módulo 26: E(M) = k · M mod 26. Um desenvolvedor propôs k = 13.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Com k = 13, a função E não serve como cifra, porque o destinatário não consegue decifrar todas as letras de forma única.</p>
<p>PORQUE</p>
<p>II. 13 é um número primo, e números primos não têm inverso multiplicativo módulo 26.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 2,
  comentarios: [
    `II é falsa, então não pode justificar I. Os primos 3, 5, 7, 11, 17, 19 e 23 têm inverso módulo 26 (por exemplo, 3 · 9 = 27 = 1 · 26 + 1).`,
    `Não há duas verdadeiras aqui: II é falsa. O que decide o inverso é mdc(k, 26), e não k ser primo.`,
    `Correta. I é verdadeira: 13 · 0 = 0 e 13 · 2 = 26 = 1 · 26 + 0, então A e C viram a mesma letra (colisão), e E não é injetora. II é falsa: o 13 falha porque mdc(13, 26) = 13 ≠ 1, não por ser primo; 7 é primo e 7<sup>−1</sup> = 15.`,
    `I é verdadeira. Basta uma colisão para provar que a função não é bijetora: E(0) = E(2) = 0. Na verdade, 13M mod 26 só vale 0 ou 13.`,
    `I é verdadeira (há colisões, então não há volta). Só II é falsa.`
  ],
  comentario: `a<sup>−1</sup> mod n existe se e somente se mdc(a, n) = 1. Módulo 26 = 2 · 13, têm inverso os 12 ímpares diferentes de 13. "Ser primo" não é o critério.` }
);

window.DATA.matematica.questoes.push(
{ id: 'mat-e05', semana: 6, topico: 'Inverso e mdc', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um cofre de senhas antigo guarda o nome de cada serviço cifrado com a cifra afim E(M) = (11M + 4) mod 26, com A = 0, …, Z = 25. Para escrever a função que decifra, o programador precisa do inverso multiplicativo de 11 módulo 26, isto é, do número x entre 0 e 25 com 11 · x ≡ 1 (mod 26). Ele aplica o algoritmo de Euclides estendido a 26 e 11.</p>
<p>Qual é o valor de x?</p>`,
  alternativas: ['7', '15', '3', '19', '5'],
  correta: 3,
  comentarios: [
    `O Euclides estendido termina com o coeficiente −7 (11 · (−7) + 26 · 3 = 1). Descartar o sinal dá 7, mas 11 · 7 = 77 = 2 · 26 + 25, resto 25, não 1. O certo é reduzir: −7 + 26 = 19.`,
    `15 é o inverso aditivo de 11 (11 + 15 = 26 ≡ 0). O multiplicativo é o que deixa resto 1 no produto: 11 · 15 = 165 = 6 · 26 + 9, resto 9.`,
    `3 é o coeficiente de 26 na identidade 11 · (−7) + 26 · 3 = 1. O inverso é o coeficiente de 11, e não o de 26.`,
    `Correta. Divisões: 26 = 2 · 11 + 4; 11 = 2 · 4 + 3; 4 = 1 · 3 + 1. Tabela (r, t): (26, 0), (11, 1), (4, −2), (3, 5), (1, −7). Com r = 1, t = −7 = (−1) · 26 + 19. Conferência: 11 · 19 = 209 = 8 · 26 + 1.`,
    `Parou uma linha antes: 5 é o t da linha com r = 3. Ali vale 11 · 5 = 55 = 2 · 26 + 3, resto 3, e não 1. O inverso aparece só quando r chega a 1, na linha seguinte: 4 = 1 · 3 + 1 e t = −2 − 1 · 5 = −7.`
  ],
  comentario: `Na tabela do Euclides estendido, cada linha faz r<sub>novo</sub> = r<sub>i−1</sub> − q · r<sub>i</sub> e t<sub>novo</sub> = t<sub>i−1</sub> − q · t<sub>i</sub>. Quando r chega a 1, o t é o inverso; se sair negativo, some n. Sempre confira multiplicando.` },

{ id: 'mat-e06', semana: 6, topico: 'Funções', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma equipe testa quatro funções de Z<sub>26</sub> = {0, 1, …, 25} em Z<sub>26</sub> como candidatas a cifra de letras. Uma função só serve como cifra se tiver inversa, para que o destinatário recupere cada letra sem ambiguidade.</p>
<p>I. g(M) = (4M + 1) mod 26 é bijetora, porque cada letra tem uma única imagem.</p>
<p>II. f(M) = (M + 7) mod 26 é bijetora.</p>
<p>III. k(M) = M² mod 26 é injetora, porque cada letra tem um único quadrado.</p>
<p>IV. h(M) = (3 − M) mod 26 é bijetora.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['II, apenas.', 'I e II, apenas.', 'I e III, apenas.', 'II, III e IV, apenas.', 'II e IV, apenas.'],
  correta: 4,
  comentarios: [
    `Falta a IV. h é a própria inversa: h(h(M)) = 3 − (3 − M) = M, então é bijetora (mesmo não sendo uma César).`,
    `A I é falsa. "Cada entrada tem uma única imagem" é a definição de função, não de injetora. Como mdc(4, 26) = 2, há colisão: g(0) = 1 e g(13) = 53 = 2 · 26 + 1 → 1.`,
    `As duas são falsas. g colide em 0 e 13; k colide em 5 e 21, pois 5² = 25 e 21² = 441 = 16 · 26 + 25.`,
    `A III é falsa: k(5) = 25 e k(21) = 441 = 16 · 26 + 25 → 25. "Um único quadrado para cada letra" é de novo a definição de função, e não de injetora.`,
    `Correta. II é a César com K = 7 (inversa: subtrair 7). IV é bijetora porque aplicar h duas vezes devolve M. I falha (g(0) = g(13) = 1) e III falha (k(5) = k(21) = 25).`
  ],
  comentario: `Para funções de um conjunto finito nele mesmo, injetora, sobrejetora e bijetora são equivalentes, e uma única colisão prova que a função não tem inversa.` },

{ id: 'mat-e07', semana: 6, topico: 'Cifra afim', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um jogo educativo esconde palavras com a cifra afim E(M) = (3M + 7) mod 26, em que cada letra vale sua posição no alfabeto (A = 0, B = 1, …, Z = 25). A cifra primeiro multiplica por 3 e depois soma 7.</p>
<p>Qual é a palavra cifrada correspondente a SOL?</p>`,
  alternativas: ['XLC', 'JXO', 'ZVS', 'CQH', 'VLK'],
  correta: 1,
  comentarios: [
    `Somou antes de multiplicar, calculando 3 · (M + 7): S → 3 · 25 = 75 → 23 = X. A ordem importa: 3M + 7 não é 3(M + 7).`,
    `Correta. S = 18: 3 · 18 + 7 = 61 = 2 · 26 + 9 → J. O = 14: 42 + 7 = 49 = 1 · 26 + 23 → X. L = 11: 33 + 7 = 40 = 1 · 26 + 14 → O.`,
    `Fez só a soma (César com K = 7): S + 7 = 25 → Z. Faltou multiplicar por 3.`,
    `Fez só a multiplicação: 3 · 18 = 54 = 2 · 26 + 2 → C. Faltou somar 7.`,
    `Aplicou a decifração em vez da cifração: 9 · (M − 7), com 3<sup>−1</sup> = 9. S → 9 · 11 = 99 = 3 · 26 + 21 → V. Para esconder a palavra, usa-se E(M) = 3M + 7.`
  ],
  comentario: `Cifra afim: E(M) = (aM + b) mod 26, primeiro multiplica, depois soma. A chave (a, b) é válida quando mdc(a, 26) = 1.` },

{ id: 'mat-e08', semana: 6, topico: 'Cifra afim', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um aplicativo de mensagens de uma escola cifra textos curtos com a cifra afim E(M) = (7M + 10) mod 26, com A = 0, …, Z = 25. Um administrador, que conhece a chave (a, b) = (7, 10), recebeu o texto cifrado LKD e precisa decifrá-lo. Ele lembra que a decifração desfaz as operações da cifra na ordem inversa.</p>
<p>Qual é o texto claro?</p>`,
  alternativas: ['ZKJ', 'HAD', 'PAZ', 'PAB', 'TAX'],
  correta: 2,
  comentarios: [
    `Aplicou a<sup>−1</sup> antes de tirar b: 15 · C − 10. L → 15 · 11 − 10 = 155 = 5 · 26 + 25 → Z. A cifra é g ∘ f (multiplica, depois soma), então a inversa é f<sup>−1</sup> ∘ g<sup>−1</sup> (subtrai, depois multiplica).`,
    `Multiplicou por a = 7 no lugar de a<sup>−1</sup>: L → 7 · (11 − 10) = 7 → H. Para desfazer "multiplicar por 7" é preciso multiplicar pelo inverso, 15.`,
    `Correta. 7<sup>−1</sup> = 15, pois 7 · 15 = 105 = 4 · 26 + 1. D(C) = 15 · (C − 10) mod 26. L = 11: 15 · 1 = 15 → P. K = 10: 15 · 0 = 0 → A. D = 3: 15 · (−7) = −105 = (−5) · 26 + 25 → Z.`,
    `Errou o resto negativo da última letra: 15 · (3 − 10) = −105 e tirou o sinal, 105 = 4 · 26 + 1 → B. O resto certo é −105 = (−5) · 26 + 25 → Z.`,
    `Usou 19, o inverso aditivo de 7 (7 + 19 = 26), no lugar do multiplicativo: L → 19 · 1 = 19 → T. O inverso que desfaz a multiplicação é 15.`
  ],
  comentario: `D(C) = a<sup>−1</sup> · (C − b) mod 26: primeiro subtrai b, depois multiplica pelo inverso de a, e o resto nunca é negativo. Conferência: E(P) = 7 · 15 + 10 = 115 = 4 · 26 + 11 → L.` }
);

window.DATA.matematica.questoes.push(
{ id: 'mat-e09', semana: 6, topico: 'Cifra afim', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Um aplicativo de bilhetes cifra textos com a cifra afim, mas usa um alfabeto de 27 símbolos: as letras A a Z (0 a 25) e o espaço (26). A cifra é E(M) = (aM + b) mod 27, com chave (a, b), em que a e b são inteiros de 0 a 26. Uma chave só é aceita se E for bijetora, isto é, se mdc(a, 27) = 1.</p>
<p>Quantas chaves (a, b) são aceitas?</p>`,
  alternativas: ['312', '729', '702', '468', '486'],
  correta: 4,
  comentarios: [
    `312 = 12 · 26 é a conta do alfabeto de 26 letras. Com 27 símbolos, mudam tanto os valores de a quanto os de b.`,
    `729 = 27 · 27 conta todas as chaves, inclusive as de a com mdc(a, 27) ≠ 1 (como a = 3 ou a = 0), que geram colisões.`,
    `702 = 26 · 27 aceita todo a de 1 a 26, como se 27 fosse primo. Mas 27 = 3³: com a = 3, E(0) = b e E(9) = 27 + b ≡ b, colisão.`,
    `468 = 18 · 26 acerta os valores de a, mas conta só 26 valores de b. O b pode ser qualquer um dos 27 símbolos.`,
    `Correta. Como 27 = 3³, mdc(a, 27) = 1 exatamente quando a não é múltiplo de 3. De 0 a 26 há 9 múltiplos de 3 (0, 3, …, 24), sobram 27 − 9 = 18 valores de a (φ(27) = 18). Com 27 valores de b: 18 · 27 = 486.`
  ],
  comentario: `Número de chaves da afim módulo n = φ(n) · n: φ(n) valores de a coprimos com n e n deslocamentos b. Para n = 26: 12 · 26 = 312; para n = 27: 18 · 27 = 486.` },

{ id: 'mat-e10', semana: 6, topico: 'César e criptoanálise', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Uma startup cifra os relatórios internos, escritos em português, com uma substituição monoalfabética: a chave é uma permutação qualquer das 26 letras, e cada letra do texto é sempre trocada pela mesma letra cifrada. O número de chaves possíveis é 26! ≈ 4 · 10<sup>26</sup>.</p>
<p>Considere as asserções a seguir.</p>
<p>I. Como 26! chaves tornam a busca exaustiva inviável, um relatório longo cifrado assim resiste à criptoanálise.</p>
<p>PORQUE</p>
<p>II. A substituição monoalfabética esconde a frequência das letras do texto claro, já que cada letra é trocada por outra.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 4,
  comentarios: [
    `As duas asserções são falsas, então não há o que justificar.`,
    `Nenhuma das duas é verdadeira. Um espaço de chaves grande não impede ataques que exploram a estrutura do texto.`,
    `I é falsa. A força bruta seria inviável, mas a análise de frequência quebra o texto sem testar chaves: a letra mais comum do cifrado provavelmente veio de A, E ou O.`,
    `II é falsa. A substituição troca o nome da letra, mas não a frequência: se A aparece 14% das vezes no texto claro, a letra que a substitui aparece 14% no cifrado.`,
    `Correta. I é falsa: muitas chaves são necessárias, mas não suficientes. II é falsa: a monoalfabética preserva a frequência de cada letra, e é exatamente isso que a análise de frequência explora.`
  ],
  comentario: `Espaço de chaves grande é condição necessária (senão a força bruta vence), mas não suficiente (a estrutura pode vazar). Cifras polialfabéticas, como Vigenère, tentam esconder a frequência.` },

{ id: 'mat-e11', semana: 6, topico: 'Cifra afim', dificuldade: 'difícil', formato: 'codigo',
  enunciado: `<p>Um aplicativo cifra palavras com a cifra afim E(M) = (5M + 8) mod 26 (A = 0, …, Z = 25). Com essa chave, a palavra BOLA vira NALI. Sabe-se que 5 · 21 = 105 = 4 · 26 + 1. Um estudante escreveu a função que decifra, em JavaScript:</p>
<pre><code>const L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const mod = (x, n) =&gt; ((x % n) + n) % n;   // resto entre 0 e n - 1
function decifra(txt, b, aInv) {
  return [...txt].map(ch =&gt; L[mod(aInv * L.indexOf(ch) - b, 26)]).join('');
}
console.log(decifra('NALI', 8, 21));</code></pre>
<p>O que o programa imprime e qual correção faz a função devolver BOLA?</p>`,
  alternativas: [
    'Imprime BOLA; a função já está correta, pois 21 é o inverso de 5 e mod corrige o resto negativo.',
    'Imprime FSPE; o erro está no 21, que não é o inverso de 5 módulo 26, e a correção é usar 15.',
    'Imprime FSPE; a correção é trocar mod(…, 26) por Math.abs(…) % 26, para evitar o resto negativo da letra A.',
    'Imprime FSPE; a correção é subtrair b antes de multiplicar: mod(aInv * (L.indexOf(ch) - b), 26).',
    'Para com erro de execução na letra A, porque 21 · 0 − 8 é negativo e L[−8] não existe.'
  ],
  correta: 3,
  comentarios: [
    `A função aplica a<sup>−1</sup> antes de subtrair b. N = 13: 21 · 13 − 8 = 265 = 10 · 26 + 5 → F, e não B.`,
    `21 é sim o inverso de 5: o próprio enunciado mostra 5 · 21 = 105 = 4 · 26 + 1. O 15 é o inverso de 7. O problema é a ordem das operações.`,
    `A função mod já trata o negativo corretamente (−8 → 18). Math.abs trocaria −8 por 8, o que é outro erro. O defeito é a ordem: multiplicar e somar não comutam.`,
    `Correta. Saída atual: N → 265 → 5 (F); A → −8 → 18 (S); L → 223 → 15 (P); I → 160 → 4 (E): FSPE. A cifra multiplica e depois soma, então a volta subtrai e depois multiplica: N → 21 · 5 = 105 → 1 (B); A → 21 · (−8) = −168 = (−7) · 26 + 14 → O; L → 21 · 3 = 63 → 11 (L); I → 0 (A).`,
    `A função mod soma n antes do segundo %, então −8 vira 18 e não há índice negativo. O programa roda e imprime FSPE.`
  ],
  comentario: `Se E = g ∘ f (multiplica por a, depois soma b), então D = f<sup>−1</sup> ∘ g<sup>−1</sup>: D(C) = a<sup>−1</sup> · (C − b) mod 26. Em JavaScript, ((x % n) + n) % n garante resto entre 0 e n − 1.` },

{ id: 'mat-e12', semana: 6, topico: 'Aritmética modular', dificuldade: 'média', formato: 'vf-soma',
  enunciado: `<p>Um sistema de agendamento faz todas as contas com resto (mod), sempre com resto r entre 0 e n − 1, como no algoritmo da divisão a = q · n + r. Um desenvolvedor anotou quatro afirmações para revisar o código. Some os números das afirmações verdadeiras.</p>
<p>(01) −17 mod 5 = 3.</p>
<p>(02) Para quaisquer inteiros, (a / b) mod n = [(a mod n) / (b mod n)] mod n; por exemplo, (20 / 4) mod 8 pode ser calculado como (20 mod 8) / (4 mod 8).</p>
<p>(04) (1234 · 5678) mod 10 = 2, e dá para obter isso multiplicando só os restos: (4 · 8) mod 10.</p>
<p>(08) Em JavaScript, a expressão -17 % 5 devolve 3.</p>`,
  alternativas: ['5', '1', '7', '13', '15'],
  correta: 0,
  comentarios: [
    `Correta: 01 + 04 = 5. (01) −17 = (−4) · 5 + 3. (04) 4 · 8 = 32 = 3 · 10 + 2, e 1234 · 5678 = 7 006 652 também termina em 2. (02) é falso e (08) é falso.`,
    `Esqueceu o (04). A regra de reduzir antes vale para soma, subtração e multiplicação: (a · b) mod n = [(a mod n) · (b mod n)] mod n.`,
    `Incluiu o (02). Com divisão a regra não vale: (20 / 4) mod 8 = 5, mas (20 mod 8) / (4 mod 8) = 4 / 4 = 1. No mundo modular, dividir vira multiplicar pelo inverso, que nem sempre existe.`,
    `Incluiu o (08). O % do JavaScript mantém o sinal do dividendo: -17 % 5 devolve −2. Para o resto entre 0 e 4, use ((a % n) + n) % n.`,
    `15 marca todas como verdadeiras, mas (02) falha com 20 e 4 (5 ≠ 1) e (08) devolve −2.`
  ],
  comentario: `Reduzir antes de calcular vale para +, − e ×, e não para divisão. O resto do algoritmo da divisão nunca é negativo, ao contrário do operador % de C, Java e JavaScript.` }
);

window.DATA.matematica.questoes.push(
{ id: 'mat-e13', semana: 6, topico: 'Cifras clássicas avançadas', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma equipe compara cifras clássicas para um jogo de enigmas. Todas trabalham com A = 0, …, Z = 25 e contas módulo 26.</p>
<p>I. Na cifra de Vigenère com chave ABC (deslocamentos 0, 1 e 2, repetidos), o texto OOO vira OPQ. Como a mesma letra clara pode virar letras cifradas diferentes, a contagem simples de frequência não revela a chave diretamente.</p>
<p>II. No one-time pad, usar a mesma chave aleatória para cifrar duas mensagens mantém o sigilo perfeito, já que a chave continua sendo aleatória.</p>
<p>III. A cifra afim, por ter 312 chaves em vez das 26 da César, esconde a frequência das letras do texto claro.</p>
<p>IV. Na cifra de Hill, uma matriz 2 × 2 só serve como chave se o mdc entre o seu determinante e 26 for 1, pois só assim ela tem inversa módulo 26.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I, apenas.', 'II e III, apenas.', 'I e IV, apenas.', 'I, III e IV, apenas.', 'II, III e IV, apenas.'],
  correta: 2,
  comentarios: [
    `Falta a IV. A condição da Hill é a mesma da afim, só que no determinante: a matriz tem inversa módulo 26 exatamente quando mdc(det, 26) = 1.`,
    `As duas são falsas. Reusar a chave do one-time pad faz a chave sumir na diferença C<sub>1</sub> − C<sub>2</sub> = M<sub>1</sub> − M<sub>2</sub>; e a afim é monoalfabética, então mantém a frequência.`,
    `Correta. I: O + 0 = O, O + 1 = P, O + 2 = Q; a Vigenère é polialfabética. IV: inversa módulo 26 exige mdc(det, 26) = 1. II falha (reuso de chave) e III falha (a afim troca cada letra sempre pela mesma).`,
    `A III é falsa. Mais chaves não mudam a estrutura: na afim, cada letra clara vira sempre a mesma letra cifrada, e CASA vira uma palavra com a 2ª e a 4ª letras iguais.`,
    `A II e a III são falsas, e a I é verdadeira. O one-time pad só tem sigilo perfeito se cada chave for usada uma única vez.`
  ],
  comentario: `Monoalfabéticas (César, afim, substituição) preservam a frequência. Vigenère e Hill a disfarçam; só o one-time pad, com chave aleatória do tamanho da mensagem e usada uma vez, tem sigilo perfeito.` },

{ id: 'mat-e14', semana: 7, topico: 'Função de hash', dificuldade: 'fácil', formato: 'assercao-razao',
  enunciado: `<p>Um site de compras guarda, para cada cliente, um sal aleatório e o valor SHA-256(sal ‖ senha). Um cliente esqueceu a senha e pediu que ela fosse enviada por e-mail. O atendente respondeu que o sistema vai "decifrar o hash" usando o sal e mandar a senha original.</p>
<p>Considere as asserções a seguir.</p>
<p>I. O site consegue recuperar a senha original a partir do valor armazenado, aplicando a inversa do SHA-256.</p>
<p>PORQUE</p>
<p>II. O SHA-256 é uma cifra simétrica, e o sal guardado ao lado do resumo funciona como a chave que permite decifrá-lo.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 4,
  comentarios: [
    `As duas são falsas. Função de hash não é cifra: não tem chave nem volta.`,
    `Nenhuma das duas é verdadeira. O certo é o site gerar um link de troca de senha, e não enviar a senha antiga.`,
    `I é falsa. O SHA-256 leva entradas de qualquer tamanho a 256 bits; como o domínio é infinito e o contradomínio é finito, ele não é injetora e não tem função inversa.`,
    `II é falsa. O sal é público e não é chave: ele só faz cada registro ter uma conta diferente, obrigando o atacante a recalcular por registro.`,
    `Correta. I é falsa: hash não tem volta, e o site só consegue conferir uma senha digitada (calcula SHA-256(sal ‖ tentativa) e compara). II é falsa: o SHA-256 é uma função de hash sem chave, e o sal é um valor público guardado às claras.`
  ],
  comentario: `Cifra tem chave e volta (é bijetora com a chave fixa). Hash não tem chave nem volta: é muitos-para-um. Por isso sistemas sérios nunca "lembram" sua senha, só a conferem.` },

{ id: 'mat-e15', semana: 7, topico: 'Paradoxo do aniversário', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Em um teste de laboratório, um sistema de backup identifica cada arquivo por um resumo truncado de 3 bits, ou seja, com 8 valores possíveis. Suponha que cada arquivo recebe um dos 8 resumos ao acaso, com a mesma probabilidade e de forma independente. O sistema recebe 4 arquivos diferentes.</p>
<p>Qual é a probabilidade de pelo menos dois desses arquivos terem o mesmo resumo?</p>`,
  alternativas: ['105/256 ≈ 0,41', '151/256 ≈ 0,59', '6/8 = 0,75', '4/8 = 0,50', '1/8 = 0,125'],
  correta: 1,
  comentarios: [
    `Parou no produto: 105/256 é a chance de não haver colisão (todos os resumos diferentes). A pergunta quer o complemento.`,
    `Correta. Sem colisão: 8 · 7 · 6 · 5 / 8<sup>4</sup> = 1680/4096 = 105/256. Com pelo menos uma colisão: 1 − 105/256 = 151/256 ≈ 0,59.`,
    `Somou a chance dos 6 pares (4 · 3 / 2 = 6, cada um com 1/8). Essa soma conta duas vezes os casos com mais de uma colisão; serve só como aproximação, e aqui exagera bastante.`,
    `4/8 compara o número de arquivos com o de resumos, como se a chance crescesse por arquivo. O que cresce é o número de pares.`,
    `1/8 é a chance de um par específico colidir. Com 4 arquivos há 6 pares, e qualquer um deles pode colidir.`
  ],
  comentario: `Pr[colisão] = 1 − N(N − 1)⋯(N − q + 1)/N<sup>q</sup>. Como o número de pares q(q − 1)/2 cresce com o quadrado, a colisão aparece por volta de q ≈ √N = 2<sup>n/2</sup>.` },

{ id: 'mat-e16', semana: 7, topico: 'Custo dos ataques', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Para economizar espaço, um sistema de notas fiscais guarda só os 48 primeiros bits do SHA-256 de cada documento. Uma auditoria estimou o esforço de um atacante, considerando que o resumo truncado se comporta como uma função de hash ideal de 48 bits.</p>
<p>I. Um atacante que obtém o resumo truncado de uma senha e procura alguma entrada com aquele resumo faz um ataque de colisão, com custo da ordem de 2<sup>24</sup>.</p>
<p>II. Encontrar duas notas fiscais quaisquer, diferentes, com o mesmo resumo truncado exige da ordem de 2<sup>24</sup> cálculos de resumo.</p>
<p>III. Para ter 128 bits de segurança contra colisões, o sistema precisaria guardar um resumo de 256 bits.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['II, apenas.', 'I, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'I, II e III.'],
  correta: 3,
  comentarios: [
    `Falta a III. A colisão custa 2<sup>n/2</sup>; para 2<sup>n/2</sup> = 2<sup>128</sup>, é preciso n = 256.`,
    `A I é falsa: há um alvo fixo (o resumo roubado), então é pré-imagem, com custo médio 2<sup>n−1</sup> = 2<sup>47</sup>.`,
    `A I é falsa. Achar uma entrada para um resumo dado é ataque de pré-imagem (2<sup>47</sup> em média), e não de colisão.`,
    `Correta. II: colisão sem alvo custa cerca de 2<sup>48/2</sup> = 2<sup>24</sup> (paradoxo do aniversário). III: segurança de s bits contra colisão pede resumo de 2s bits. I confunde pré-imagem com colisão.`,
    `A I é falsa. Trocar 2<sup>n−1</sup> (pré-imagem: metade, tira 1 do expoente) por 2<sup>n/2</sup> (colisão: raiz, divide o expoente) é o erro mais comum.`
  ],
  comentario: `Pré-imagem e segunda pré-imagem: alvo fixo, 2<sup>n−1</sup> em média. Colisão: qualquer par, cerca de 2<sup>n/2</sup>. Com n = 48: 2<sup>47</sup> contra 2<sup>24</sup>.` }
);

window.DATA.matematica.questoes.push(
{ id: 'mat-e17', semana: 7, topico: 'Função de hash', dificuldade: 'fácil', formato: 'afirmativas',
  enunciado: `<p>Um site de downloads publica, ao lado de cada instalador, o resumo SHA-256 do arquivo, escrito em hexadecimal. O SHA-256 produz resumos de 256 bits.</p>
<p>I. Se um único bit do instalador mudar, cerca de metade dos bits do resumo muda, espalhados pelo resumo inteiro.</p>
<p>II. Um instalador de 2 GB tem resumo mais longo que um de 2 MB, porque o resumo cresce com o tamanho da entrada.</p>
<p>III. O resumo publicado tem 64 dígitos hexadecimais, pois cada dígito hexadecimal representa 4 bits.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e III, apenas.', 'I e II, apenas.', 'II e III, apenas.', 'III, apenas.', 'I, II e III.'],
  correta: 0,
  comentarios: [
    `Correta. I: é o efeito avalanche, que impede prever quais bits mudam. III: 256 / 4 = 64 dígitos (são 256 / 8 = 32 bytes). II é falsa: o resumo tem tamanho fixo.`,
    `A II é falsa. H leva mensagens de qualquer tamanho a exatamente n bits: um arquivo de 2 GB e um de 2 bytes têm resumos de 256 bits.`,
    `A II é falsa (o tamanho do resumo é fixo), e falta a I, que é verdadeira (efeito avalanche).`,
    `Falta a I. Mudar um bit da entrada muda em média metade dos bits do resumo, em posições imprevisíveis: é o efeito avalanche.`,
    `A II é falsa. Função de hash tem saída de tamanho fixo: H : {0, 1}* → {0, 1}<sup>256</sup>.`
  ],
  comentario: `n bits = n/8 bytes = n/4 dígitos hexadecimais. SHA-256: 32 bytes, 64 dígitos. O resumo tem tamanho fixo, seja qual for a entrada.` },

{ id: 'mat-e18', semana: 7, topico: 'Função de hash', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Um projeto de código aberto publica o instalador do seu programa e, na mesma página, o SHA-256 do arquivo, para que o usuário confira o download. Um invasor obtém acesso ao servidor, troca o instalador por uma versão com malware e substitui o resumo da página pelo SHA-256 do arquivo falso.</p>
<p>Considere as asserções a seguir.</p>
<p>I. O usuário que baixa o instalador, calcula o SHA-256 e compara com o resumo da página detecta a troca.</p>
<p>PORQUE</p>
<p>II. O SHA-256 é considerado resistente a colisões: não se conhece forma viável de encontrar duas entradas diferentes com o mesmo resumo.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    `I é falsa, então II não pode justificá-la. O invasor não precisou de colisão nenhuma.`,
    `I é falsa: o resumo da página agora é o do arquivo falso, e a conferência passa.`,
    `I é falsa e II é verdadeira, e não o contrário.`,
    `Correta. I é falsa: o SHA-256 é público e sem chave, então o invasor simplesmente calcula o resumo do arquivo falso e o publica; o usuário compara resumos iguais e aceita. II é verdadeira, mas não ajuda aqui: o invasor não procurou colisão.`,
    `II é verdadeira: não há ataque de colisão viável conhecido contra o SHA-256 (o SHA-1 já foi retirado por isso).`
  ],
  comentario: `O resumo só protege a integridade se vier de uma fonte confiável e separada do arquivo. Para autenticar a origem, é preciso uma chave: MAC/HMAC ou assinatura digital.` },

{ id: 'mat-e19', semana: 7, topico: 'Colisões', dificuldade: 'fácil', formato: 'codigo',
  enunciado: `<p>Para indexar palavras de um jogo, uma equipe testou um hash de brinquedo em Python. Em <code>ord(c) - ord('A')</code>, cada letra maiúscula vale sua posição no alfabeto (A = 0, …, Z = 25).</p>
<pre><code>def h(msg):
    return sum(ord(c) - ord('A') for c in msg) % 10

vistos = {}
for m in ['GATO', 'PATO', 'RATO', 'TOGA', 'MATO']:
    r = h(m)
    if r in vistos:
        print(vistos[r], m, r)
        break
    vistos[r] = m</code></pre>
<p>O que o programa imprime?</p>`,
  alternativas: [
    'Não imprime nada.',
    'Imprime GATO TOGA 39.',
    'Imprime TOGA GATO 9.',
    'Lança KeyError na chave 9.',
    'Imprime GATO TOGA 9.'
  ],
  correta: 4,
  comentarios: [
    `Supôs que palavras diferentes têm resumos diferentes. A soma não enxerga a ordem das letras: TOGA tem as mesmas letras de GATO, então a mesma soma (39) e o mesmo resumo (9). Todo anagrama colide.`,
    `39 é a soma de GATO (6 + 0 + 19 + 14) sem o % 10. A função devolve 39 mod 10 = 9.`,
    `A ordem do print é vistos[r] (a palavra guardada antes) e depois m (a atual). GATO entrou primeiro.`,
    `KeyError aparece ao ler uma chave que não existe, e não ao repetir uma. Aqui o teste <code>if r in vistos</code> vem antes da leitura vistos[r], que só acontece quando a chave 9 já está lá; depois o break encerra o laço.`,
    `Correta. GATO = 6 + 0 + 19 + 14 = 39 → 9; PATO = 48 → 8; RATO = 50 → 0; TOGA = 39 → 9, que já está em vistos. Imprime GATO TOGA 9 e para.`
  ],
  comentario: `Esse hash não é injetor (casa dos pombos: infinitas palavras, 10 resumos) e é previsível: anagramas sempre colidem. Um hash criptográfico precisa espalhar qualquer mudança pelo resumo todo.` },

{ id: 'mat-e20', semana: 7, topico: 'MAC e HMAC', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Um servidor aceita comandos acompanhados da etiqueta T = H(K ‖ M), em que K é uma chave secreta e H é uma cadeia de Merkle–Damgård de brinquedo: a mensagem é lida em blocos de 0 a 6, o estado começa no valor inicial público h<sub>0</sub> = 0, cada bloco m atualiza o estado por f(h, m) = (2h + m) mod 7, e o resumo é o último estado (sem preenchimento).</p>
<p>Mallory, que não conhece K, captura um comando M com etiqueta T = 3. Ele quer enviar M ‖ 2 ‖ 5 (o comando original seguido dos blocos 2 e 5) com uma etiqueta que o servidor aceite.</p>
<p>Qual etiqueta Mallory deve enviar?</p>`,
  alternativas: ['1', '3', '0', '6', '2'],
  correta: 2,
  comentarios: [
    `1 é o estado depois do bloco 2 só. Falta processar o bloco 5: f(1, 5) = 7 mod 7 = 0.`,
    `Somou os blocos: (3 + 2 + 5) mod 7 = 3. A cadeia multiplica o estado por 2 antes de somar cada bloco.`,
    `Correta. A etiqueta 3 é o último estado da cadeia de K ‖ M, e Mallory continua dali: f(3, 2) = 2 · 3 + 2 = 8 = 1 · 7 + 1 → 1; f(1, 5) = 2 · 1 + 5 = 7 = 1 · 7 + 0 → 0. É o ataque de extensão de comprimento.`,
    `Multiplicou o estado só uma vez: (2 · 3 + 2 + 5) mod 7 = 13 mod 7 = 6. Cada bloco passa por f, então o estado é dobrado a cada passo.`,
    `Recomeçou do valor inicial, como se a etiqueta fosse só dos blocos novos: f(0, 2) = 2 e f(2, 5) = 9 = 1 · 7 + 2 → 2. O servidor calcula a cadeia de K ‖ M ‖ 2 ‖ 5 inteira, cujo estado antes do bloco 2 é T = 3, e não 0.`
  ],
  comentario: `Na construção ingênua H(K ‖ M), a etiqueta é o estado final da cadeia e serve de ponto de partida para blocos novos. O HMAC, H(K<sub>2</sub> ‖ H(K<sub>1</sub> ‖ M)), nunca publica o resumo interno, e isso barra a extensão.` }
);

window.DATA.matematica.questoes.push(
{ id: 'mat-e21', semana: 7, topico: 'Senhas, sal e pepper', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Um cofre de senhas corporativo guarda, para cada um dos 10<sup>5</sup> usuários, o PIN de acesso (4 dígitos) na forma (sal, H(sal ‖ PIN ‖ pepper)). O sal é aleatório e diferente em cada registro; o pepper é um valor secreto único, guardado numa variável de ambiente do servidor, fora do banco. A equipe de segurança discutiu o que acontece se o banco vazar.</p>
<p>I. Se só o banco vazar, sem o pepper, o atacante nem consegue testar PINs candidatos, porque não sabe calcular o resumo certo.</p>
<p>II. O sal precisa ficar em segredo; se ele vazar junto com os resumos, deixa de ter utilidade.</p>
<p>III. Com sal, um hash rápido como o SHA-256 já é suficiente para guardar senhas, e funções lentas como bcrypt ou Argon2 se tornam dispensáveis.</p>
<p>IV. Sem pepper, um atacante que testa todos os PINs em todos os registros faz 10<sup>4</sup> cálculos de resumo se não houver sal e 10<sup>9</sup> se houver um sal por registro.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'I e IV, apenas.', 'II e III, apenas.', 'I, III e IV, apenas.', 'I, II, III e IV.'],
  correta: 1,
  comentarios: [
    `A II é falsa. O sal é público por projeto, guardado ao lado do resumo. Mesmo conhecido, ele obriga o atacante a refazer a conta para cada registro.`,
    `Correta. I: o pepper funciona como uma chave guardada fora do banco. IV: sem sal, cada um dos 10<sup>4</sup> PINs é calculado uma vez e comparado com todos os registros; com sal, a conta é por registro: 10<sup>5</sup> · 10<sup>4</sup> = 10<sup>9</sup>.`,
    `As duas são falsas. Achar que o sal é segredo é o erro clássico, e o hash rápido com sal ainda permite testar bilhões de candidatas por segundo.`,
    `A III é falsa. Com 10<sup>9</sup> resumos por segundo, os 10<sup>9</sup> cálculos de IV levam cerca de 1 s. Senha real pede derivação lenta (bcrypt, Argon2).`,
    `A II e a III são falsas: o sal não é segredo, e o sal não substitui uma função de derivação lenta.`
  ],
  comentario: `Sal: público, um por registro, obriga a refazer a conta por registro (U · D em vez de D). Pepper: secreto, um para o sistema, fora do banco. Eles se combinam, não se substituem.` },

{ id: 'mat-e22', semana: 7, topico: 'MAC e HMAC', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Uma fintech e uma empresa parceira trocam ordens de pagamento autenticadas por HMAC-SHA-256, com uma chave secreta K que as duas combinaram previamente. Em uma disputa, a parceira nega ter enviado uma ordem que chegou com etiqueta válida, e a fintech quer usar a etiqueta como prova diante de um juiz.</p>
<p>Considere as asserções a seguir.</p>
<p>I. A etiqueta HMAC não permite à fintech provar a um terceiro que a ordem foi gerada pela parceira.</p>
<p>PORQUE</p>
<p>II. As duas empresas conhecem a mesma chave K, então qualquer uma delas poderia ter calculado aquela etiqueta.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    `Correta. I é verdadeira: o HMAC dá integridade e autenticação entre as duas partes, mas não irretratabilidade. II é verdadeira e é a causa de I: com chave compartilhada, a própria fintech poderia ter forjado a etiqueta.`,
    `II não é um fato à parte: é exatamente o motivo de I. Se só a parceira conhecesse o segredo, a prova seria possível.`,
    `II é verdadeira: no HMAC a mesma chave serve para gerar e conferir a etiqueta, e as duas partes a têm.`,
    `I é verdadeira. Para um juiz, uma etiqueta que as duas partes sabem calcular não aponta o autor.`,
    `As duas são verdadeiras. A irretratabilidade exige assinatura digital: a parceira assinaria com sua chave privada, que só ela tem.`
  ],
  comentario: `HMAC (chave compartilhada): integridade e autenticação, sem irretratabilidade e sem sigilo. Assinatura digital (chave privada): integridade, autenticação e irretratabilidade.` },

{ id: 'mat-e23', semana: 10, topico: 'RSA: geração de chaves', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Para uma demonstração interna, uma equipe de segurança monta um RSA com números pequenos: p = 7, q = 11 e expoente público e = 13. A chave privada d é o inverso de e módulo φ(n), e a cifração de uma mensagem m é c = m<sup>e</sup> mod n.</p>
<p>Quais são a chave privada d e o texto cifrado c da mensagem m = 2?</p>`,
  alternativas: ['d = 6 e c = 26', 'd = 41 e c = 30', 'd = 37 e c = 26', 'd = 37 e c = 30', 'd = 37 e c = 51'],
  correta: 3,
  comentarios: [
    `Dois erros: d = 6 é o inverso de 13 módulo n = 77 (13 · 6 = 78), e não módulo φ(n); e c = 26 é m · e = 2 · 13, multiplicação em vez de potência.`,
    `Usou φ(n) = n − 1 = 76, o que só vale quando n é primo: 13 · 41 = 533 = 7 · 76 + 1. Com n = p · q, φ(n) = (p − 1)(q − 1) = 60.`,
    `d está certo, mas c = 26 = 2 · 13 é m · e mod n. O RSA eleva m à potência e.`,
    `Correta. n = 77 e φ(n) = 6 · 10 = 60. Euclides estendido: 60 = 4 · 13 + 8; 13 = 1 · 8 + 5; 8 = 1 · 5 + 3; 5 = 1 · 3 + 2; 3 = 1 · 2 + 1, com t = −23 → −23 + 60 = 37 (13 · 37 = 481 = 8 · 60 + 1). Cifrar: 13 = 8 + 4 + 1; 2<sup>4</sup> = 16, 2<sup>8</sup> = 256 = 3 · 77 + 25; 25 · 16 = 400 = 5 · 77 + 15; 15 · 2 = 30.`,
    `51 = 2<sup>37</sup> mod 77 é cifrar com a chave privada d. Para sigilo, cifra-se com a chave pública e.`
  ],
  comentario: `RSA: n = pq, φ(n) = (p − 1)(q − 1), d = e<sup>−1</sup> mod φ(n), c = m<sup>e</sup> mod n, m = c<sup>d</sup> mod n. Conferência: 30<sup>37</sup> mod 77 = 2.` },

{ id: 'mat-e24', semana: 10, topico: 'RSA: geração de chaves', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Ao gerar um par de chaves RSA de exemplo, uma desenvolvedora escolheu os primos p = 7 e q = 13, de modo que n = 91 e φ(n) = 72. Para o expoente público, ela escolheu e = 5 e obteve d = 29.</p>
<p>Considere as asserções a seguir.</p>
<p>I. e = 5 é uma escolha válida de expoente público para esse n.</p>
<p>PORQUE</p>
<p>II. 5 é um número primo.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 1,
  comentarios: [
    `II é verdadeira, mas não é o motivo de I. Ser primo não basta: e = 3 também é primo e é inválido aqui, pois mdc(3, 72) = 3.`,
    `Correta. I é verdadeira: mdc(5, 72) = 1, então d = 5<sup>−1</sup> mod 72 existe (5 · 29 = 145 = 2 · 72 + 1). II é verdadeira, mas não justifica I: o critério é mdc(e, φ(n)) = 1, e há primos que falham (3) e não primos que servem (25, pois mdc(25, 72) = 1).`,
    `II é verdadeira: 5 só tem os divisores 1 e 5.`,
    `I é verdadeira: 1 &lt; 5 &lt; 72 e mdc(5, 72) = 1, e a própria conta 5 · 29 = 145 = 2 · 72 + 1 confirma que o inverso existe.`,
    `As duas são verdadeiras; o ponto é que II não é a razão de I.`
  ],
  comentario: `No RSA, e precisa ser coprimo com φ(n), e não necessariamente primo. Como φ(n) é par, e nunca pode ser par; e = 3 falha sempre que 3 divide φ(n).` }
);

window.DATA.matematica.questoes.push(
{ id: 'mat-e25', semana: 10, topico: 'RSA: assinatura e segurança', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Uma plataforma de contratos digitais usa assinatura RSA: a autora calcula s = H(M)<sup>d</sup> mod n com sua chave privada d, e qualquer pessoa verifica se s<sup>e</sup> mod n = H(M) com a chave pública (e, n). A função de hash H usada pela plataforma é antiga, e um atacante conseguiu produzir dois contratos diferentes, M (inofensivo) e M′ (prejudicial), com H(M) = H(M′).</p>
<p>Considere as asserções a seguir.</p>
<p>I. O atacante pode pedir que a autora assine M e depois apresentar a mesma assinatura s como assinatura válida de M′.</p>
<p>PORQUE</p>
<p>II. A assinatura é calculada sobre o resumo H(M), e não sobre o contrato inteiro, de modo que a verificação de M′ compara s<sup>e</sup> mod n com H(M′) = H(M).</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    `Correta. I é verdadeira e II explica por quê: a verificação só enxerga o resumo. Como H(M′) = H(M), a conta s<sup>e</sup> mod n = H(M) também confere para M′. Por isso a assinatura exige hash resistente a colisões.`,
    `II não é um fato independente: é exatamente o mecanismo que faz a assinatura de M valer para M′.`,
    `II é verdadeira: assina-se o resumo para não operar sobre o arquivo inteiro, e é o resumo que a verificação compara.`,
    `I é verdadeira. O atacante não precisa da chave privada: ele reaproveita uma assinatura legítima, e a verificação de M′ dá certo.`,
    `As duas são verdadeiras. A segurança da assinatura depende tanto da dificuldade de fatorar n quanto da resistência a colisões do hash.`
  ],
  comentario: `Assinatura RSA: s = H(M)<sup>d</sup> mod n (privada do autor); verificação s<sup>e</sup> mod n = H(M) (pública). Quem acha colisão em H transfere assinaturas de um documento para outro.` },

{ id: 'mat-e26', semana: 10, topico: 'RSA: assinatura e segurança', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Uma empresa publica a chave pública RSA (e, n) do seu servidor e mantém em segredo a chave privada d. Um analista avalia o que um adversário conseguiria fazer conhecendo só o que é público.</p>
<p>I. Como d é o inverso de e módulo n, basta conhecer (e, n) para calcular d com o algoritmo de Euclides estendido.</p>
<p>II. Sem preenchimento aleatório, cifrar a mesma mensagem com a mesma chave pública dá sempre o mesmo resultado, e um espião pode testar palpites (como "SIM" e "NAO"), cifrando-os e comparando com o texto cifrado.</p>
<p>III. A segurança de d depende da dificuldade de fatorar n: quem obtiver p e q calcula φ(n) = (p − 1)(q − 1) e, a partir dele, d.</p>
<p>IV. Quem conhece n e φ(n) também descobre p e q; por exemplo, com n = 91 e φ(n) = 72, obtém-se p + q = 20 e, daí, p = 7 e q = 13.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['III, apenas.', 'III e IV, apenas.', 'I e III, apenas.', 'I, II e IV, apenas.', 'II, III e IV, apenas.'],
  correta: 4,
  comentarios: [
    `Faltam a II e a IV. A IV mostra que conhecer φ(n) equivale a fatorar; a II é o problema do RSA determinístico.`,
    `Falta a II. O RSA sem preenchimento é determinístico, e a Eve pode cifrar palpites com a chave pública e comparar. Por isso, na prática, usa-se preenchimento aleatório (OAEP).`,
    `A I é falsa: d é o inverso de e módulo φ(n), e não módulo n. Calcular φ(n) exige p e q, e aí está a segurança.`,
    `A I é falsa (d = e<sup>−1</sup> mod φ(n), e φ(n) não é público), e falta a III, que é verdadeira.`,
    `Correta. II: RSA de livro é determinístico. III: sem p e q não se calcula φ(n) nem d. IV: φ(n) = n − (p + q) + 1, então p + q = 91 − 72 + 1 = 20, e p e q são as raízes de x² − 20x + 91 (7 e 13). I confunde φ(n) com n.`
  ],
  comentario: `Publicar (e, n) não entrega d porque d = e<sup>−1</sup> mod φ(n), e calcular φ(n) equivale a fatorar n. Com n de 2048 bits, não se conhece fatoração eficiente em computadores clássicos.` },

{ id: 'mat-e27', semana: 10, topico: 'RSA: cifrar e decifrar', dificuldade: 'difícil', formato: 'vf-soma',
  enunciado: `<p>Um exemplo didático de RSA usa os primos p = 5 e q = 7 e o expoente público e = 5. Lembre que d = e<sup>−1</sup> mod φ(n), que a cifração é c = m<sup>e</sup> mod n e que a decifração é m = c<sup>d</sup> mod n. Some os números das afirmações verdadeiras.</p>
<p>(01) n = 35 e φ(n) = 24.</p>
<p>(02) A chave privada é d = 5, igual ao expoente público, pois 5 · 5 = 25 = 1 · 24 + 1.</p>
<p>(04) A mensagem m = 3 cifrada dá c = 15, pois c = m · e mod n.</p>
<p>(08) O expoente e = 3 não poderia ser usado com esse n, pois mdc(3, 24) = 3.</p>`,
  alternativas: ['3', '11', '15', '7', '9'],
  correta: 1,
  comentarios: [
    `Esqueceu o (08). Para e = 3 não existe d, porque 3 não tem inverso módulo 24: mdc(3, 24) = 3 ≠ 1.`,
    `Correta: 01 + 02 + 08 = 11. (01) n = 5 · 7 = 35 e φ = 4 · 6 = 24. (02) 5 · 5 = 25 ≡ 1 (mod 24), então d = 5. (08) mdc(3, 24) = 3. O (04) é falso: c = 3<sup>5</sup> mod 35 = 243 = 6 · 35 + 33 → 33 (e 33<sup>5</sup> mod 35 volta a 3).`,
    `Incluiu o (04). RSA eleva à potência, não multiplica: 3<sup>5</sup> = 243 = 6 · 35 + 33, então c = 33, e não 15.`,
    `7 = 01 + 02 + 04: incluiu o (04), que é falso (multiplicar não é cifrar RSA), e deixou de fora o (08), que é verdadeiro.`,
    `9 = 01 + 08 deixa de fora o (02). Nada impede d = e: a única exigência é e · d ≡ 1 (mod φ(n)), e 25 = 1 · 24 + 1. É só um exemplo pequeno demais para ser seguro.`
  ],
  comentario: `Sempre confira e · d ≡ 1 (mod φ(n)), e não módulo n. Para cifrar, eleve à potência e reduza a cada passo; m · e mod n não é RSA.` }
);
