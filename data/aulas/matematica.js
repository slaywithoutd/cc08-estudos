// data/aulas/matematica.js — carregado depois de data/matematica.js
// Aulas em formato de revisão (fichas por tema, sem animação), resumo rápido e glossário.
window.DATA = window.DATA || {};
window.DATA.matematica = window.DATA.matematica || {};
window.DATA.matematica.aulas = [];

// ================================================================
// S6 — Fundamentos de criptografia e aritmética modular
// ================================================================
window.DATA.matematica.aulas.push({
  semana: 6,
  titulo: "Fundamentos de criptografia e aritmética modular",
  resumo: {
    "pontos": [
      "Serviços e mecanismos: <b>confidencialidade</b> (cifra), <b>integridade</b> (hash confiável, MAC), <b>autenticidade</b> (MAC, assinatura), <b>não repúdio</b> (só assinatura).",
      "Eve só escuta (ataque passivo); Mallory altera (ataque ativo). <b>Kerckhoffs</b>: o algoritmo é público, só a chave é secreta.",
      "Divisão: a = q · n + r com 0 ≤ r &lt; n. −11 = (−2) · 7 + 3, então −11 mod 7 = 3.",
      "Só função <b>bijetora</b> tem inversa; uma colisão prova que a cifra não tem volta.",
      "César: 26 chaves, cai por força bruta. Monoalfabética: 26! chaves, cai por análise de frequência. Só o one-time pad tem segurança incondicional.",
      "a<sup>−1</sup> mod n existe ⟺ mdc(a, n) = 1. Euclides acha o mdc; o estendido acha o inverso: 7<sup>−1</sup> mod 26 = 15.",
      "Afim: E = (aM + b) mod 26 e D = a<sup>−1</sup>(C − b) mod 26. Chaves válidas: 12 · 26 = 312."
    ],
    "chave": "Para decifrar a afim, primeiro subtraia b e depois multiplique por a<sup>−1</sup>, que só existe quando mdc(a, 26) = 1.",
    "pegadinha": "O resto nunca é negativo: −8 mod 26 = 18, e não −8 nem 8."
  },
  slides: [
      { titulo: 'Criptologia, atacantes e serviços de segurança',
        html: `<div class="grid g2">
  <div class="card"><span class="lbl">Criptologia</span><ul><li><b>Criptografia</b>: cria os esquemas de cifra.</li><li><b>Criptoanálise</b>: tenta decifrar sem a chave.</li></ul></div>
  <div class="card"><span class="lbl">Quem ataca</span><ul><li><b>Eve</b>: só escuta (ataque passivo). Defesa: cifrar.</li><li><b>Mallory</b>: altera ou forja mensagens (ataque ativo). Defesa: detectar a alteração.</li></ul></div></div>
  <table class="tbl"><tr><th>Serviço</th><th>Pergunta</th><th>Mecanismo que garante</th></tr>
  <tr><td>Confidencialidade</td><td>quem pode ler?</td><td>cifra (simétrica ou de chave pública)</td></tr>
  <tr><td>Integridade</td><td>alguém alterou?</td><td>hash com referência confiável, MAC/HMAC, assinatura</td></tr>
  <tr><td>Autenticidade</td><td>veio de quem diz?</td><td>MAC/HMAC, assinatura digital</td></tr>
  <tr><td>Não repúdio (irretratabilidade)</td><td>o autor pode negar?</td><td>só assinatura digital</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">Cifra simétrica</span>A mesma chave K cifra e decifra: C = E(K, M) e M = D(K, C).</div>
  <div class="key"><b>Kerckhoffs</b>: o algoritmo é público; só a chave é secreta. Um serviço não traz os outros: cifrar não prova que ninguém alterou.</div></div>` },
  
      { titulo: 'Resto, congruência e funções com inversa',
        html: `<div class="grid g2">
  <div><p class="big">a = q · n + r, com 0 ≤ r &lt; n</p>
  <div class="card hl"><span class="lbl">Mod com negativo</span>Use o múltiplo de n logo abaixo de a (ou some n até ficar positivo).<br>−11 = (−2) · 7 + 3, então <b>−11 mod 7 = 3</b>.<br>−8 = (−1) · 26 + 18, então <b>−8 mod 26 = 18</b>.</div>
  <div class="card"><span class="lbl">Congruência e Z<sub>n</sub></span><ul><li>a ≡ b (mod n) quando a e b deixam o mesmo resto por n. Ex.: 15 ≡ 3 (mod 12).</li><li>Z<sub>n</sub> = {0, 1, …, n − 1}, os restos possíveis.</li><li>Em soma, subtração e produto pode-se reduzir antes: (11 × 15) mod 8 = (3 × 7) mod 8 = 5.</li></ul></div></div>
  <div><table class="tbl"><tr><th>Função</th><th>Condição</th></tr>
  <tr><td>Injetora</td><td>entradas diferentes dão saídas diferentes</td></tr>
  <tr><td>Sobrejetora</td><td>toda saída possível é atingida</td></tr>
  <tr><td>Bijetora</td><td>as duas coisas; <b>só ela tem inversa</b></td></tr></table>
  <div class="card"><span class="lbl">Por que importa</span>Com a chave fixa, a cifra é uma função de Z<sub>26</sub> em Z<sub>26</sub>. Para decifrar, ela precisa ser bijetora. Uma colisão prova que não é: em f(M) = 2M mod 26, f(0) = f(13) = 0.</div>
  <div class="trap"><h4>O resto nunca é negativo</h4><p>−11 mod 7 não é −4 nem 4. Em C, Java e JavaScript, −11 % 7 dá −4; some 7 para corrigir.</p></div></div></div>` },
  
      { titulo: 'Cifras clássicas: de César ao one-time pad',
        html: `<table class="tbl"><tr><th>Cifra</th><th>Como cifra (A = 0, …, Z = 25)</th><th>Chaves</th><th>Como cai</th></tr>
  <tr><td>César</td><td>C = (M + K) mod 26; volta M = (C − K) mod 26</td><td>26</td><td>força bruta</td></tr>
  <tr><td>Monoalfabética</td><td>troca cada letra por outra, por uma bijeção qualquer</td><td>26! ≈ 4 · 10<sup>26</sup></td><td>análise de frequência</td></tr>
  <tr><td>Vigenère</td><td>soma uma palavra-chave repetida; o deslocamento muda a cada letra</td><td>depende do tamanho da chave</td><td>repetição da chave revela o tamanho dela</td></tr>
  <tr><td>Hill</td><td>multiplica blocos de letras por uma matriz</td><td>matrizes com inversa</td><td>é linear: poucos pares claro/cifrado dão a matriz</td></tr>
  <tr><td>One-time pad</td><td>soma uma chave aleatória, do tamanho da mensagem, usada uma vez</td><td>uma por mensagem</td><td>não cai (segurança incondicional)</td></tr></table>
  <div class="grid g2">
  <div class="card hl"><span class="lbl">César à mão</span>FDVD com K = 3: F = 5 → 2 = C, D = 3 → 0 = A, V = 21 → 18 = S. Resultado: <b>CASA</b>.<br>C = 2 com K = 10: 2 − 10 = −8 → <b>18 = S</b>.</div>
  <div class="trap"><h4>Muitas chaves não bastam</h4><p>A monoalfabética mantém a frequência das letras: a mais comum do cifrado é A, E ou O. Reusar a chave do one-time pad destrói a segurança.</p></div></div>` },
  
      { titulo: 'mdc por Euclides e inverso modular',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Euclides</span>Troque o par (a, b) por (b, a mod b) até o resto ser 0. O mdc é o último resto não nulo.</div>
  <div class="card hl"><span class="lbl">mdc(21, 15)</span>21 = 1 · 15 + 6<br>15 = 2 · 6 + 3<br>6 = 2 · 3 + 0 → <b>mdc = 3</b></div>
  <p class="big">a<sup>−1</sup> mod n existe ⟺ mdc(a, n) = 1</p>
  <p>a<sup>−1</sup> é o número com a · a<sup>−1</sup> ≡ 1 (mod n). Dividir por a, no mundo modular, é multiplicar por a<sup>−1</sup>.</p></div>
  <div><div class="card hl"><span class="lbl">Euclides estendido: 7<sup>−1</sup> mod 26</span>Guarde t em cada linha: t<sub>novo</sub> = t<sub>anterior</sub> − q · t<sub>atual</sub>, começando com t = 0 (para 26) e t = 1 (para 7).
  <table class="tbl"><tr><th>divisão</th><th>q</th><th>resto</th><th>t</th></tr>
  <tr><td>26 = 3 · 7 + 5</td><td>3</td><td>5</td><td>0 − 3 · 1 = −3</td></tr>
  <tr><td>7 = 1 · 5 + 2</td><td>1</td><td>2</td><td>1 − 1 · (−3) = 4</td></tr>
  <tr><td>5 = 2 · 2 + 1</td><td>2</td><td>1</td><td>−3 − 2 · 4 = −11</td></tr></table>
  Resto 1 com t = −11; −11 mod 26 = <b>15</b>. Confere: 7 · 15 = 105 = 4 · 26 + 1.</div>
  <div class="trap"><h4>Ser primo não basta</h4><p>mdc(13, 26) = 13, então 13 não tem inverso módulo 26. O critério é ser coprimo com n.</p></div></div></div>` },
  
      { titulo: 'Cifra afim: cifrar, decifrar e chaves válidas',
        html: `<p class="big">E = (a·M + b) mod 26 &emsp; D = a<sup>−1</sup> · (C − b) mod 26</p>
  <div class="grid g2">
  <div><div class="card hl"><span class="lbl">Exemplo: K = (a, b) = (5, 8), letra H = 7</span><ul>
  <li><b>Chave válida?</b> mdc(5, 26) = 1, sim.</li>
  <li><b>Cifrar</b>: 5 · 7 + 8 = 43 = 1 · 26 + 17 → <b>R</b>.</li>
  <li><b>Inverso</b>: 5<sup>−1</sup> = 21, pois 5 · 21 = 105 = 4 · 26 + 1.</li>
  <li><b>Decifrar</b> R = 17: 17 − 8 = 9; 21 · 9 = 189 = 7 · 26 + 7 → <b>H</b>.</li></ul></div>
  <div class="card"><span class="lbl">Inversa da composição</span>Cifrar multiplica e depois soma. Decifrar desfaz na ordem contrária: primeiro subtrai b, depois multiplica por a<sup>−1</sup>.</div></div>
  <div><div class="card"><span class="lbl">Número de chaves válidas</span><ul>
  <li>A cifra só é bijetora se mdc(a, 26) = 1.</li>
  <li>Como 26 = 2 · 13, servem os ímpares diferentes de 13: <b>12 valores de a</b>.</li>
  <li>b pode ser qualquer um dos 26 valores.</li>
  <li>Total: 12 · 26 = <b>312 chaves</b>.</li></ul></div>
  <div class="card"><span class="lbl">Chave inválida</span>a = 4, b = 1: E(0) = 1 e E(13) = 53 = 2 · 26 + 1 = 1. Duas letras viram a mesma; não há como decifrar.</div>
  <div class="trap"><h4>Erros que viram alternativa</h4><p>Calcular a<sup>−1</sup> · C − b (ordem errada) ou multiplicar por a em vez de a<sup>−1</sup>.</p></div></div></div>` }
  ]
});

// ================================================================
// S7 — Funções de hash e integridade
// ================================================================
window.DATA.matematica.aulas.push({
  semana: 7,
  titulo: "Funções de hash e integridade",
  resumo: {
    "pontos": [
      "Hash: entrada de qualquer tamanho, resumo de n bits, determinística e sem volta. Toda hash tem colisão (casa dos pombos).",
      "1 dígito hexadecimal = 4 bits: o SHA-256 tem 64 dígitos. Efeito avalanche: 1 bit muda cerca de metade do resumo.",
      "Custos: pré-imagem e segunda pré-imagem 2<sup>n−1</sup>; colisão 2<sup>n/2</sup> (aniversário: q(q − 1)/2 pares, 23 pessoas ≈ 50%).",
      "Merkle–Damgård: h<sub>i</sub> = f(h<sub>i−1</sub>, m<sub>i</sub>). Com f = (3h + m) mod 10 e IV = 0, H(381) = 2.",
      "Hash sem chave não autentica. H(K ‖ M) sofre extensão de comprimento.",
      "<b>HMAC</b> = H(K<sub>2</sub> ‖ H(K<sub>1</sub> ‖ M)): dá integridade e autenticidade; não dá sigilo nem não repúdio.",
      "Senhas: sal público, um por registro (multiplica o trabalho); pepper secreto, fora do banco; sal e chaves vêm de gerador imprevisível."
    ],
    "chave": "Pré-imagem custa metade do espaço (2<sup>n−1</sup>); colisão custa a raiz (2<sup>n/2</sup>).",
    "pegadinha": "Quem troca o arquivo e o resumo publicado na mesma página passa na conferência sem precisar de colisão: hash sem chave não autentica."
  },
  slides: [
      { titulo: 'Função de hash: resumo de tamanho fixo e colisões',
        html: `<div class="grid g2">
  <div><p class="big">H : {0,1}* → {0,1}<sup>n</sup></p>
  <div class="card"><span class="lbl">O que é</span><ul><li>Entrada de qualquer tamanho, resumo (digest) de <b>n bits</b>.</li><li>Determinística: mesma mensagem, mesmo resumo.</li><li>Não tem volta: do resumo não se recupera a mensagem.</li><li><b>Efeito avalanche</b>: trocar 1 bit da entrada muda cerca de metade dos bits do resumo.</li></ul></div>
  <div class="card hl"><span class="lbl">Hexadecimal</span>1 dígito hexa = 4 bits. SHA-256: 256 ÷ 4 = <b>64 dígitos</b> (256 ÷ 8 = 32 é o número de bytes).</div></div>
  <div><div class="card"><span class="lbl">Casa dos pombos</span>Há infinitas mensagens e só 2<sup>n</sup> resumos, então <b>toda hash tem colisão</b> (M ≠ M′ com H(M) = H(M′)). A segurança está em ser difícil achá-la.<br>Mensagens de 8 bits em resumos de 3 bits: 2<sup>8</sup> ÷ 2<sup>3</sup> = 32 mensagens por resumo.</div>
  <div class="card hl"><span class="lbl">Hashes de brinquedo</span><ul><li><b>Soma mod 10</b>: LUZ = 11 + 20 + 25 = 56 → <b>6</b>. SIM (38) e BIT (28) colidem em 8; AB e BA dão o mesmo resumo.</li><li><b>XOR dos blocos</b>: 1011 ⊕ 0110 ⊕ 1100 = <b>0001</b>. É linear: escolhe-se o último bloco para forçar o resumo.</li></ul></div>
  <div class="trap"><h4>Resumos iguais não provam mensagens iguais</h4><p>H não é injetora.</p></div></div></div>` },
  
      { titulo: 'Resistências, custos de ataque e aniversário',
        html: `<table class="tbl"><tr><th>Resistência a</th><th>O atacante recebe</th><th>E procura</th><th>Custo médio</th></tr>
  <tr><td>Pré-imagem</td><td>o resumo h</td><td>uma M com H(M) = h</td><td>2<sup>n−1</sup></td></tr>
  <tr><td>Segunda pré-imagem</td><td>a mensagem M</td><td>M′ ≠ M com o mesmo resumo</td><td>2<sup>n−1</sup></td></tr>
  <tr><td>Colisão</td><td>nada</td><td>qualquer par com o mesmo resumo</td><td>2<sup>n/2</sup></td></tr></table>
  <div class="grid g2">
  <div><div class="card hl"><span class="lbl">Contas</span>n = 40: pré-imagem 2<sup>39</sup>, colisão 2<sup>20</sup>.<br>SHA-256: pré-imagem 2<sup>255</sup>, colisão 2<sup>128</sup>.<br>Para s bits de segurança contra colisão, use n = 2s.</div>
  <div class="trap"><h4>Metade não é raiz</h4><p>2<sup>n</sup> ÷ 2 = 2<sup>n−1</sup> tira 1 do expoente; a raiz 2<sup>n/2</sup> divide o expoente por 2. Senha roubada é pré-imagem (há um alvo), não colisão.</p></div></div>
  <div><div class="card"><span class="lbl">Paradoxo do aniversário</span>A colisão é mais barata porque qualquer par serve. Com q mensagens há <b>q(q − 1)/2 pares</b>.<ul><li>23 pessoas: 23 · 22 ÷ 2 = 253 pares; chance de dois aniversários iguais ≈ 50%.</li><li>A colisão aparece com q ≈ √(2<sup>n</sup>) = 2<sup>n/2</sup> mensagens.</li></ul></div>
  <div class="card hl"><span class="lbl">Chance exata, resumo de 4 bits, 3 arquivos</span>Sem colisão: (16 · 15 · 14) ÷ 16<sup>3</sup> ≈ 0,82. Com colisão: 1 − 0,82 = <b>0,18</b>.</div></div></div>` },
  
      { titulo: 'Merkle–Damgård: a cadeia de hash à mão',
        html: `<p class="big">h<sub>0</sub> = IV &emsp; h<sub>i</sub> = f(h<sub>i−1</sub>, m<sub>i</sub>) &emsp; H(M) = último estado</p>
  <div class="grid g2">
  <div><div class="card"><span class="lbl">Construção</span>A mensagem é cortada em blocos de tamanho fixo. A função de compactação f mistura o estado anterior com o bloco atual. O IV é fixo e público.</div>
  <div class="card hl"><span class="lbl">Cadeia de brinquedo: f(h, m) = (3h + m) mod 10, IV = 0, M = 381</span>
  <table class="tbl"><tr><th>bloco</th><th>conta</th><th>estado</th></tr>
  <tr><td>3</td><td>3 · 0 + 3 = 3</td><td>3</td></tr>
  <tr><td>8</td><td>3 · 3 + 8 = 17</td><td>7</td></tr>
  <tr><td>1</td><td>3 · 7 + 1 = 22</td><td>2</td></tr></table>
  <b>H(381) = 2</b></div></div>
  <div><div class="card"><span class="lbl">O que observar</span><ul><li>A ordem importa: H(12) = 5 e H(21) = 7.</li><li>Ainda há colisões: H(13) = H(20) = 6.</li><li>Use sempre o <b>estado anterior</b>, não o IV, em cada passo.</li></ul></div>
  <div class="card"><span class="lbl">Padding (preenchimento)</span>Completa o último bloco: um bit 1, zeros e o <b>tamanho da mensagem</b> no fim. No SHA-256 (blocos de 512 bits): tamanho + 1 + zeros + 64 = múltiplo de 512. Mensagem de 200 bits: 512 − 265 = 247 zeros, 1 bloco.</div>
  <div class="trap"><h4>Não é a soma dos blocos</h4><p>Em 381 a soma (12 → 2) coincide por acaso. A cadeia multiplica o estado por 3 a cada passo.</p></div></div></div>` },
  
      { titulo: 'MAC, extensão de comprimento e HMAC',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Hash sozinho não autentica</span>O hash é público e sem chave. Quem troca a mensagem recalcula o resumo e a conferência passa. Ele só dá integridade se o resumo vier de uma fonte confiável.</div>
  <div class="card"><span class="lbl">MAC</span>Etiqueta calculada com uma <b>chave secreta compartilhada</b>. Só quem tem a chave gera a etiqueta certa.</div>
  <div class="card"><span class="lbl">Extensão de comprimento</span>MAC ingênuo H(K ‖ M) publica o estado final da cadeia. O atacante continua a cadeia sem K: estado 6, bloco novo 5 → 3 · 6 + 5 = 23 → etiqueta 3 para M ‖ 5.</div></div>
  <div><p class="big">HMAC = H(K<sub>2</sub> ‖ H(K<sub>1</sub> ‖ M))</p>
  <div class="card hl"><span class="lbl">HMAC de brinquedo: K<sub>1</sub> = 4, K<sub>2</sub> = 6, M = 25</span><ul>
  <li><b>Interno</b> H(4 2 5): 4 → 3 · 4 + 2 = 14 → 4 → 3 · 4 + 5 = 17 → <b>7</b>.</li>
  <li><b>Externo</b> H(6 7): 6 → 3 · 6 + 7 = 25 → <b>etiqueta 5</b>.</li>
  <li>Se M vira 31: interno 6, externo 3 · 6 + 6 = 24 → 4 ≠ 5. Rejeitada.</li></ul></div>
  <table class="tbl"><tr><th>HMAC dá</th><th>HMAC não dá</th></tr>
  <tr><td>integridade e autenticidade</td><td>sigilo (a mensagem vai legível) e não repúdio (os dois lados têm K)</td></tr></table></div></div>
  <div class="key">O resumo interno nunca é publicado, por isso não há estado para continuar: o HMAC fecha a extensão de comprimento.</div>` },
  
      { titulo: 'Senhas: sal, pepper, aleatoriedade e família SHA',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Armazenar senha</span>Guarda-se H(senha), nunca a senha. Quebrar é ataque de <b>pré-imagem</b>: testar candidatas até o resumo bater.</div>
  <table class="tbl"><tr><th></th><th>Sal</th><th>Pepper</th></tr>
  <tr><td>segredo?</td><td>não, é público</td><td>sim</td></tr>
  <tr><td>quantos</td><td>um por registro</td><td>um para o sistema</td></tr>
  <tr><td>onde fica</td><td>no banco, ao lado do resumo</td><td>fora do banco</td></tr>
  <tr><td>protege contra</td><td>tabela pré-calculada e ataque a todos os registros de uma vez</td><td>vazamento só do banco</td></tr></table>
  <div class="card hl"><span class="lbl">Efeito do sal</span>10<sup>4</sup> registros, 10<sup>5</sup> senhas possíveis. Sem sal: 10<sup>5</sup> testes servem para todos. Com sal: 10<sup>4</sup> · 10<sup>5</sup> = <b>10<sup>9</sup></b> testes.</div></div>
  <div><div class="card"><span class="lbl">Números aleatórios</span>Sal e chaves vêm de um gerador <b>imprevisível</b> (CSPRNG). Gerador comum com semente repete a sequência: quem conhece a fórmula e vê uma saída prevê as próximas.</div>
  <div class="card"><span class="lbl">Família SHA</span><ul><li><b>SHA-1</b>: retirado, colisões encontradas.</li><li><b>SHA-2</b> (SHA-256, SHA-512): em uso, Merkle–Damgård.</li><li><b>SHA-3</b>: construção diferente (esponja).</li></ul></div>
  <div class="trap"><h4>O sal multiplica, não soma</h4><p>O trabalho é registros × candidatas. E hash rápido com sal não basta para senha: usa-se derivação lenta.</p></div></div></div>` }
  ]
});

// ================================================================
// S10 — RSA e chave pública
// ================================================================
window.DATA.matematica.aulas.push({
  semana: 10,
  titulo: "RSA e chave pública",
  resumo: {
    "pontos": [
      "Chave pública (e, n) cifra; chave privada d decifra. Resolve a troca de chave sem encontro prévio.",
      "φ(p) = p − 1 para p primo; φ(p · q) = (p − 1)(q − 1). φ(33) = 2 · 10 = 20.",
      "Gerar chaves: n = p · q; e com mdc(e, φ(n)) = 1; d = e<sup>−1</sup> mod φ(n). Com p = 3, q = 11, e = 3: d = 7.",
      "Cifrar: c = m<sup>e</sup> mod n. Decifrar: m = c<sup>d</sup> mod n. m = 4 → c = 31 → volta 4.",
      "Expoente grande: quadrados sucessivos, reduzindo a cada passo.",
      "<b>Assinatura</b>: s = H(M)<sup>d</sup> mod n, conferida com s<sup>e</sup> mod n = H(M). Dá não repúdio, que o HMAC não dá.",
      "Segurança: achar d exige φ(n), que exige fatorar n. Com n = 91 = 7 · 13 é imediato."
    ],
    "chave": "Sigilo: cifre com a chave pública do destinatário. Assinatura: assine o resumo com a chave privada do remetente.",
    "pegadinha": "d é o inverso de e módulo φ(n), e não módulo n: com n = 55 e e = 7, o certo é 7<sup>−1</sup> mod 40 = 23."
  },
  slides: [
      { titulo: 'Chave pública × simétrica, primos e φ(n)',
        html: `<table class="tbl"><tr><th></th><th>Simétrica</th><th>Chave pública (RSA)</th></tr>
  <tr><td>chaves</td><td>uma, compartilhada</td><td>par: pública (e, n) e privada d</td></tr>
  <tr><td>problema</td><td>combinar a chave sem encontro prévio</td><td>resolve isso: a pública pode ser divulgada</td></tr>
  <tr><td>quem cifra / decifra</td><td>os dois, com a mesma chave</td><td>qualquer um cifra com a pública; só o dono decifra com a privada</td></tr></table>
  <div class="grid g2">
  <div><div class="card"><span class="lbl">Primo</span>Inteiro maior que 1 divisível só por 1 e por ele mesmo: 2, 3, 5, 7, 11, 13… Todo inteiro maior que 1 se fatora em primos de um único jeito.</div>
  <div class="card"><span class="lbl">φ(n) de Euler</span>Quantidade de números de 1 a n com mdc 1 com n.<ul><li>p primo: φ(p) = p − 1.</li><li>n = p · q: <b>φ(n) = (p − 1)(q − 1)</b>.</li></ul></div></div>
  <div><div class="card hl"><span class="lbl">Exemplos</span>φ(7) = 6.<br>φ(15) = φ(3 · 5) = 2 · 4 = <b>8</b> (1, 2, 4, 7, 8, 11, 13, 14).<br>φ(33) = φ(3 · 11) = 2 · 10 = <b>20</b>.<br>φ(26) = 1 · 12 = 12: os 12 valores de a da cifra afim.</div>
  <div class="card"><span class="lbl">Teorema de Euler</span>Se mdc(m, n) = 1, então m<sup>φ(n)</sup> ≡ 1 (mod n). É o que faz o RSA voltar à mensagem.</div>
  <div class="trap"><h4>φ(n) não é n − 1</h4><p>Isso só vale para n primo. Também não é p + q.</p></div></div></div>` },
  
      { titulo: 'RSA: gerar as chaves com primos pequenos',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Passos</span><ol>
  <li>Escolha dois primos distintos p e q.</li>
  <li>n = p · q (público).</li>
  <li>φ(n) = (p − 1)(q − 1) (secreto).</li>
  <li>Escolha e com 1 &lt; e &lt; φ(n) e <b>mdc(e, φ(n)) = 1</b>.</li>
  <li>d = e<sup>−1</sup> mod φ(n).</li></ol>
  Chave pública: (e, n). Chave privada: d. p, q e φ(n) ficam em segredo.</div>
  <div class="trap"><h4>O inverso é módulo φ(n), não módulo n</h4><p>Com n = 55 e e = 7: o certo é 7<sup>−1</sup> mod 40 = 23. Calcular 7<sup>−1</sup> mod 55 = 8 está errado.</p></div></div>
  <div><div class="card hl"><span class="lbl">Exemplo: p = 3, q = 11</span><ul>
  <li>n = 3 · 11 = <b>33</b>.</li>
  <li>φ(33) = 2 · 10 = <b>20</b>.</li>
  <li>e = 3: mdc(3, 20) = 1, serve. (2, 4 e 5 não servem.)</li>
  <li>d = 3<sup>−1</sup> mod 20: 3 · 7 = 21 = 1 · 20 + 1, então <b>d = 7</b>.</li>
  <li>Pública (3, 33); privada 7.</li></ul></div>
  <div class="card"><span class="lbl">Como achar d</span>Com números pequenos, teste múltiplos de e até dar resto 1 por φ(n). Com números maiores, Euclides estendido.</div>
  <div class="card"><span class="lbl">Conferência</span>e · d deve deixar resto 1 por φ(n): 3 · 7 = 21 = 1 + 1 · 20. Como φ(n) é par, e nunca é par.</div></div></div>` },
  
      { titulo: 'RSA: cifrar e decifrar à mão',
        html: `<p class="big">c = m<sup>e</sup> mod n &emsp; m = c<sup>d</sup> mod n &emsp; (m &lt; n)</p>
  <div class="grid g2">
  <div><div class="card hl"><span class="lbl">Cifrar m = 4 com a pública (3, 33)</span>4<sup>3</sup> = 64 = 1 · 33 + 31, então <b>c = 31</b>.</div>
  <div class="card hl"><span class="lbl">Decifrar c = 31 com d = 7</span>Escreva o expoente em potências de 2: 7 = 4 + 2 + 1.
  <table class="tbl"><tr><th>potência</th><th>conta</th><th>mod 33</th></tr>
  <tr><td>31<sup>2</sup></td><td>961 = 29 · 33 + 4</td><td>4</td></tr>
  <tr><td>31<sup>4</sup></td><td>4<sup>2</sup></td><td>16</td></tr>
  <tr><td>31<sup>4</sup> · 31<sup>2</sup></td><td>16 · 4 = 64</td><td>31</td></tr>
  <tr><td>· 31</td><td>31 · 31 = 961</td><td>4</td></tr></table>
  Voltou <b>m = 4</b>.</div></div>
  <div><div class="card"><span class="lbl">Quadrados sucessivos</span>Eleve ao quadrado e <b>reduza a cada passo</b>; depois multiplique as potências que somam o expoente. Atalho: 31 ≡ −2 (mod 33) e (−2)<sup>7</sup> = −128 = (−4) · 33 + 4.</div>
  <div class="card"><span class="lbl">Por que volta</span>e · d = 1 + k · φ(n). Então c<sup>d</sup> = m<sup>e·d</sup> = m · (m<sup>φ(n)</sup>)<sup>k</sup> ≡ m (Euler).</div>
  <div class="card hl"><span class="lbl">Outro: m = 2</span>2<sup>3</sup> = 8, c = 8. Volta: 8<sup>2</sup> → 31, 8<sup>4</sup> → 4; 4 · 31 = 124 → 25; 25 · 8 = 200 → <b>2</b>.</div>
  <div class="trap"><h4>Erros que viram alternativa</h4><p>Multiplicar em vez de elevar (4 · 3 = 12), decifrar com e no lugar de d, ou não reduzir a cada passo.</p></div></div></div>` },
  
      { titulo: 'Assinatura digital e não repúdio',
        html: `<p class="big">assinar: s = H(M)<sup>d</sup> mod n &emsp; conferir: s<sup>e</sup> mod n = H(M)?</p>
  <div class="grid g2">
  <div><div class="card"><span class="lbl">Como funciona</span>O remetente eleva o <b>resumo</b> da mensagem à chave <b>privada dele</b>. Qualquer pessoa confere com a pública. Só o dono de d gera s, então ele não pode negar a autoria (<b>não repúdio</b>).</div>
  <div class="card hl"><span class="lbl">Exemplo: (3, 33), d = 7, H(M) = 5</span>5<sup>2</sup> = 25; 5<sup>4</sup> = 625 → 31.<br>5<sup>7</sup>: 31 · 25 = 775 → 16; 16 · 5 = 80 → <b>s = 14</b>.<br>Conferir: 14<sup>3</sup> = 2744 = 83 · 33 + 5 → 5 = H(M). Aceita.<br>Se a mensagem mudar e o resumo virar 8: 5 ≠ 8, rejeita.</div></div>
  <div><table class="tbl"><tr><th>Serviço</th><th>Cifra</th><th>HMAC</th><th>Assinatura</th></tr>
  <tr><td>Confidencialidade</td><td>sim</td><td>não</td><td>não</td></tr>
  <tr><td>Integridade</td><td>não</td><td>sim</td><td>sim</td></tr>
  <tr><td>Autenticidade</td><td>não</td><td>sim, entre quem tem K</td><td>sim, para qualquer um</td></tr>
  <tr><td>Não repúdio</td><td>não</td><td>não</td><td><b>sim</b></td></tr></table>
  <div class="key"><b>Sigilo</b>: cifre com a chave <b>pública do destinatário</b>. <b>Assinatura</b>: assine com a chave <b>privada do remetente</b>. Trocar as duas é o erro clássico.</div></div></div>` },
  
      { titulo: 'Por que o RSA é seguro e a lição da Enigma',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Fatoração</span>Multiplicar p · q é fácil; <b>fatorar n é difícil</b> quando n é grande. Para achar d é preciso φ(n), e para φ(n) é preciso p e q.</div>
  <div class="card hl"><span class="lbl">Quebrando n = 91, e = 5</span><ul>
  <li>Teste divisores até √91 ≈ 9,5: 91 = 7 · 13.</li>
  <li>φ(91) = 6 · 12 = 72.</li>
  <li>d = 5<sup>−1</sup> mod 72: 5 · 29 = 145 = 2 · 72 + 1, então <b>d = 29</b>.</li></ul>
  Com primos pequenos a chave privada sai em três linhas; com n de milhares de bits, não se conhece método eficiente.</div></div>
  <div><div class="card"><span class="lbl">O que precisa ficar secreto</span>d, p, q e φ(n). Quem descobre φ(n) descobre p e q: p + q = n − φ(n) + 1 (33 − 20 + 1 = 14 = 3 + 11).</div>
  <div class="card"><span class="lbl">Enigma</span>Cifra polialfabética: os rotores mudam a substituição a cada tecla. O refletor impede que uma letra seja cifrada nela mesma, e essa regularidade ajudou a quebrá-la.</div>
  <div class="trap"><h4>Muitas chaves não garantem segurança</h4><p>Vale para a monoalfabética e para a Enigma: uma regularidade na estrutura basta para o ataque.</p></div></div></div>` }
  ]
});

// ================================================================
// Glossário
// ================================================================
window.DATA.matematica.glossario = [
  { termo: 'Criptologia', def: 'Área que reúne a criptografia (criar esquemas de encriptação) e a criptoanálise (decriptar sem conhecer a chave).' },
  { termo: 'Criptoanálise', def: 'Tentativa de recuperar o texto claro ou a chave sem conhecer a chave. Ex.: força bruta e análise de frequência.', sinonimos: ['criptoanalista'] },
  { termo: 'Confidencialidade', def: 'Serviço de segurança que responde "quem pode ler?": só quem tem autorização lê o conteúdo. Obtida com cifra.', sinonimos: ['sigilo'] },
  { termo: 'Integridade', def: 'Serviço de segurança que responde "alguém mudou?": o dado chega como saiu. Obtida com hash de referência confiável, MAC ou assinatura.' },
  { termo: 'Autenticação', def: 'Serviço de segurança que responde "veio de quem diz?". Pede um segredo: MAC/HMAC (chave compartilhada) ou assinatura digital.', sinonimos: ['autenticidade'] },
  { termo: 'Irretratabilidade', def: 'Serviço que impede o autor de negar o envio. Só a assinatura digital dá; o HMAC não, porque os dois lados têm a mesma chave.', sinonimos: ['não repúdio'] },
  { termo: 'Princípio de Kerckhoffs', def: 'O inimigo pode conhecer o sistema: algoritmos públicos, só a chave é secreta (1883).', sinonimos: ['Kerckhoffs'] },
  { termo: 'Congruência', def: 'a ≡ b (mod n) quando a e b deixam o mesmo resto na divisão por n. Ex.: 15 ≡ 3 (mod 12).', sinonimos: ['congruente', 'congruentes'] },
  { termo: 'Função injetora', def: 'Entradas diferentes dão saídas diferentes: x ≠ y implica f(x) ≠ f(y). Uma colisão prova que não é injetora.', sinonimos: ['injetora'] },
  { termo: 'Função sobrejetora', def: 'Todo elemento do contradomínio recebe pelo menos uma flecha (é imagem de alguém).', sinonimos: ['sobrejetora'] },
  { termo: 'Função bijetora', def: 'Injetora e sobrejetora ao mesmo tempo. Só ela tem inversa f⁻¹, por isso toda cifra precisa ser bijetora.', sinonimos: ['bijetora', 'bijeção'] },
  { termo: 'Cifra de César', def: 'E(K, M) = (M + K) mod 26 e D(K, C) = (C − K) mod 26. Tem só 26 chaves e cai por força bruta.' },
  { termo: 'Força bruta', def: 'Testar todas as chaves até achar a certa. Em média testa metade do espaço de chaves.' },
  { termo: 'Cifra monoalfabética', def: 'Substituição em que a chave é uma bijeção fixa das 26 letras: 26! chaves, mas a frequência das letras passa intacta.', sinonimos: ['monoalfabética'] },
  { termo: 'Inverso multiplicativo', def: 'a⁻¹ mod n é o número com a · a⁻¹ ≡ 1 (mod n). Existe se e só se mdc(a, n) = 1. Ex.: 7⁻¹ mod 26 = 15.' },
  { termo: 'mdc', def: 'Máximo divisor comum: o maior inteiro que divide a e b. Com mdc = 1, os números são coprimos.', sinonimos: ['máximo divisor comum'] },
  { termo: 'Algoritmo de Euclides', def: 'Calcula o mdc trocando o par (a, b) por (b, a mod b) até o segundo número ser 0; o primeiro é o mdc.' },
  { termo: 'Euclides estendido', def: 'Euclides guardando coeficientes: dá x com a · x + n · y = mdc(a, n). Se o mdc é 1, x mod n é o inverso de a.' },
  { termo: 'Cifra afim', def: 'E(K, M) = (aM + b) mod 26 com K = (a, b). É bijetora se e só se mdc(a, 26) = 1; decripta com a⁻¹(C − b). Tem 312 chaves.', sinonimos: ['afim'] },
  { termo: 'Cifra de Vigenère', def: 'Polialfabética: cada letra usa uma César dada pela chave repetida. Cai pelo ritmo da chave (Kasiski, 1863).', sinonimos: ['Vigenère'] },
  { termo: 'One-time pad', def: 'Vigenère com chave aleatória do tamanho da mensagem, usada uma única vez. Tem segurança incondicional; reusar a chave a destrói.' },
  { termo: 'Segurança incondicional', def: 'Não se quebra nem com tempo e computação infinitos (one-time pad). A segurança computacional só torna a quebra cara demais.' },
  { termo: 'Função de hash', def: 'H : {0, 1}* → {0, 1}ⁿ leva uma mensagem de qualquer tamanho a um resumo de n bits. É determinística e não tem inversa.', sinonimos: ['hash'] },
  { termo: 'Efeito avalanche', def: 'Mudar um bit da entrada muda cerca de metade dos bits do resumo, espalhados. CASA → CASC mudou 117 de 256 bits no SHA-256.', sinonimos: ['avalanche'] },
  { termo: 'Colisão', def: 'Duas mensagens M ≠ M′ com H(M) = H(M′). Toda função de hash tem colisões; a busca genérica custa cerca de 2^(n/2).', sinonimos: ['colisões'] },
  { termo: 'Casa dos pombos', def: 'Se |A| > |B|, nenhuma função de A em B é injetora. Com 17 objetos em 16 gavetas, duas dividem a gaveta.' },
  { termo: 'Pré-imagem', def: 'Dado h, achar M com H(M) = h; custa 2^(n−1) em média. Na segunda pré-imagem é dada a mensagem M e procura-se outra com o mesmo resumo.', sinonimos: ['segunda pré-imagem'] },
  { termo: 'Paradoxo do aniversário', def: 'Com 23 pessoas há 253 pares e chance ≈ 0,507 de repetir um aniversário. Por isso a colisão de n bits custa só 2^(n/2).', sinonimos: ['aniversário'] },
  { termo: 'Merkle–Damgård', def: 'Construção que lê blocos fixos: h₀ = IV, hᵢ = f(hᵢ₋₁, mᵢ), e o resumo é o último estado. Usada no SHA-1 e no SHA-2.' },
  { termo: 'MAC', def: 'Código de autenticação de mensagem: valor calculado com uma chave secreta compartilhada. Dá integridade e autenticação.' },
  { termo: 'HMAC', def: 'HMAC(K, M) = H(K₂ ∥ H(K₁ ∥ M)). Dá integridade e autenticação, mas não sigilo nem irretratabilidade.' },
  { termo: 'Extensão de comprimento', def: 'Ataque à forma H(K ∥ M): o resumo publicado é o último estado da cadeia, e quem o vê continua a cadeia com blocos novos sem a chave.' },
  { termo: 'Sal', def: 'Valor aleatório e público, um por registro, misturado à senha antes do hash. Obriga a refazer a busca para cada registro.' },
  { termo: 'Pepper', def: 'Segredo único do sistema, misturado à senha antes do hash e guardado fora do banco. Sem ele, quem rouba só o banco não testa candidatas.' },
  { termo: 'CSPRNG', def: 'Gerador de números pseudoaleatórios criptograficamente seguro: ninguém prevê a próxima saída. Ex.: crypto.getRandomValues(). Math.random() não é.', sinonimos: ['PRNG'] },
  { termo: 'φ(n)', def: 'Função φ de Euler: quantos números de 1 a n são coprimos com n. φ(p) = p − 1 e φ(p · q) = (p − 1)(q − 1).', sinonimos: ['função φ de Euler'] },
  { termo: 'RSA', def: 'Cifra de chave pública (1978): pública (e, n), privada d = e⁻¹ mod φ(n). Cifra c = mᵉ mod n e decifra m = cᵈ mod n. Segura porque fatorar n é difícil.' },
  { termo: 'Exponenciação rápida', def: 'Calcula bᵉ mod n por quadrados sucessivos, escrevendo e em potências de 2 e reduzindo mod n a cada passo.', sinonimos: ['quadrados sucessivos'] },
  { termo: 'Assinatura digital', def: 's = H(M)ᵈ mod n com a chave privada do remetente; qualquer um confere com a pública. Dá integridade, autenticação e irretratabilidade.', sinonimos: ['assinatura'] },
  { termo: 'Crib', def: 'Trecho provável do texto claro usado contra a Enigma. Como nenhuma letra cifrava nela mesma, posições com letra coincidente eram descartadas.', sinonimos: ['cribs'] }
];
