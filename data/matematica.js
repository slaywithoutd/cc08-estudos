// Matemática — Criptografia (Prof. Leandro Mundim). Gerado a partir das contas conferidas em node.
window.DATA = window.DATA || {};
window.DATA.matematica = {
  id: 'matematica',
  nome: 'Matemática — Criptografia',
  curto: 'Matemática',
  professor: 'Prof. Leandro Mundim',
  peso: 3,
  cor: '#8C5BD6',
  semanas: [
    {
      n: 6,
      titulo: 'Fundamentos de criptografia e aritmética modular'
    },
    {
      n: 7,
      titulo: 'Funções de hash e integridade'
    },
    {
      n: 10,
      titulo: 'RSA e chave pública (autoestudo)'
    }
  ],
  resumos: [
    {
      id: 'mat-r-s06-atores-servicos',
      semana: 6,
      topico: 'Modelo e serviços de segurança',
      titulo: 'Alice, Bob, Eve, Mallory, os quatro serviços e Kerckhoffs',
      fonte: 'slides',
      html: `<p>Toda a disciplina gira em torno de uma cena simples: a <b>Alice</b> quer mandar uma mensagem ao <b>Bob</b> por um canal que outras pessoas também usam. A pergunta é sempre a mesma: <i>o que quem está no caminho consegue fazer, e que matemática impede isso?</i></p>

<h3>Criptologia = criptografia + criptoanálise</h3>
<ul>
<li><b>Criptografia</b>: cria os esquemas de encriptação (o lado de quem protege).</li>
<li><b>Criptoanálise</b>: tenta decriptar <i>sem conhecer a chave</i> (o lado de quem ataca).</li>
</ul>

<h3>Os personagens</h3>
<figure class="diagrama"><svg viewBox="0 0 720 210" role="img" aria-label="Alice envia C a Bob; Eve escuta; Mallory altera">
<rect class="node" x="20" y="70" width="120" height="56" rx="10"/><text class="lbl" x="80" y="96" text-anchor="middle">Alice</text><text class="lbl peq muted" x="80" y="114" text-anchor="middle">remetente</text>
<rect class="node" x="580" y="70" width="120" height="56" rx="10"/><text class="lbl" x="640" y="96" text-anchor="middle">Bob</text><text class="lbl peq muted" x="640" y="114" text-anchor="middle">destinatário</text>
<line class="edge" x1="140" y1="98" x2="578" y2="98" marker-end="url(#seta)"/><text class="lbl mono" x="360" y="90" text-anchor="middle">C (texto cifrado)</text>
<rect class="node hl" x="290" y="10" width="140" height="44" rx="10"/><text class="lbl" x="360" y="37" text-anchor="middle">Eve · só escuta</text>
<line class="edge hl" x1="360" y1="54" x2="360" y2="94" stroke-dasharray="4 4"/>
<rect class="node err" x="280" y="146" width="160" height="50" rx="10"/><text class="lbl" x="360" y="168" text-anchor="middle">Mallory · altera</text><text class="lbl peq muted" x="360" y="186" text-anchor="middle">ataque ativo</text>
<line class="edge err" x1="360" y1="146" x2="360" y2="102"/>
</svg><figcaption>Eve (eavesdropper) faz ataque passivo; Mallory (malicious) faz ataque ativo.</figcaption></figure>
<ul>
<li><b>Eve</b> só escuta: <b>ataque passivo</b>. Ela não muda nada, então é difícil de detectar; a defesa é impedir que ela <i>entenda</i> (cifrar).</li>
<li><b>Mallory</b> altera, troca, reenvia: <b>ataque ativo</b>. A defesa é <i>detectar</i> a alteração (hash com chave, MAC, assinatura).</li>
</ul>
<p class="peq muted">Curiosidade dos slides: Alice e Bob aparecem em 1978, no artigo do RSA (Rivest, Shamir e Adleman).</p>

<h3>Os quatro serviços de segurança (X.800)</h3>
<div class="tabela-rolavel"><table>
<tr><th>Serviço</th><th>Pergunta</th><th>Outro nome</th><th>Quem ataca</th><th>Ferramenta típica</th></tr>
<tr><td><b>Confidencialidade</b></td><td>Quem pode ler?</td><td>sigilo</td><td>Eve lendo</td><td>cifra (César, AES, RSA)</td></tr>
<tr><td><b>Integridade</b></td><td>Alguém mudou?</td><td>—</td><td>Mallory trocando bits</td><td>hash com referência confiável, MAC</td></tr>
<tr><td><b>Autenticação</b></td><td>Veio de quem diz?</td><td>autenticidade</td><td>Mallory se passando pela Alice</td><td>MAC/HMAC (chave compartilhada)</td></tr>
<tr><td><b>Irretratabilidade</b></td><td>O autor pode negar?</td><td>não repúdio</td><td>a própria Alice negando</td><td>assinatura digital (chave privada)</td></tr>
</table></div>

<div class="box-pegadinha"><p>Os serviços são <b>independentes</b>. Cifrar dá sigilo, mas não prova que ninguém mexeu; o HMAC dá integridade e autenticação, mas a mensagem continua legível (sem sigilo) e, como Alice e Bob têm a mesma chave, não há irretratabilidade. Questão de prova adora a frase "o HMAC garante integridade, autenticação e sigilo": é falsa.</p></div>

<h3>O modelo da cifra simétrica</h3>
<div class="box-formula">C = E(K, M)  (encriptação)<br>M = D(K, C)  (decriptação)<br>D(K, E(K, M)) = M  (a volta desfaz a ida)</div>
<p>A mesma chave secreta <b>K</b> está nas duas pontas. No exemplo da aula, a cifra é a de César com K = 3: PAO vira SDR.</p>

<div class="box-def" data-titulo="Princípio de Kerckhoffs (1883)"><p>O inimigo pode conhecer o sistema. <b>Só a chave é secreta.</b> Algoritmos públicos, chaves secretas.</p></div>
<p>Por que isso é bom? Um algoritmo público é estudado por muita gente e tem as falhas achadas cedo; e trocar uma chave vazada é barato, trocar um algoritmo vazado é caro. O criptoanalista vê o texto cifrado (canal público) e conhece E e D; o que ele não tem é K, que viajou por um <b>canal seguro</b>.</p>

<div class="box-exemplo"><p>Um servidor cifra os logs com César e o intruso copia <b>HUUR</b>. Pelo princípio de Kerckhoffs, o algoritmo e o texto cifrado são públicos: o segredo é só K. Com K = 3: H = 7, U = 20, R = 17; voltando 3: 4, 17, 14 = <b>ERRO</b>.</p></div>

<div class="box-projeto"><p>No TAPI, a IDE manda a rotina compilada (o bytecode "meia → calça → camisa → blusa") para o dispositivo. Eve copiando o tráfego descobre a rotina do paciente (fere a <b>confidencialidade</b>: é dado de saúde). Mallory trocando a ordem dos passos fere a <b>integridade</b>. Um dispositivo falso fingindo ser o módulo de controle fere a <b>autenticação</b>. E se o cuidador alegar que nunca recebeu o alerta dos 120 s, quem precisa provar o envio é a <b>irretratabilidade</b>.</p></div>

<div class="box-dica"><p>Para não confundir: <b>Eve = escuta = sigilo</b>; <b>Mallory = mexe = integridade/autenticação</b>; <b>negar autoria = não repúdio</b>.</p></div>`
    },
    {
      id: 'mat-r-s06-divisao-mod',
      semana: 6,
      topico: 'Aritmética modular',
      titulo: 'Divisão inteira, mod com resto nunca negativo e congruência',
      fonte: 'slides',
      html: `<p>Toda cifra da disciplina calcula "módulo alguma coisa". O Prof. Mundim cobra a redução sempre escrita no formato do algoritmo da divisão, então vale treinar exatamente esse formato.</p>

<div class="box-def" data-titulo="Algoritmo da divisão"><p>Para todo inteiro a e todo inteiro n &gt; 0 existem q e r <b>únicos</b> com</p>
<p style="text-align:center"><b>a = q · n + r,   0 ≤ r &lt; n</b></p>
<p>O quociente é q = ⌊a/n⌋ (o maior inteiro com q · n ≤ a) e o resto é r = a mod n. Os restos possíveis formam Z<sub>n</sub> = {0, 1, …, n − 1}.</p></div>

<h3>Como achar o resto (inclusive de negativo)</h3>
<p>Ache o <b>múltiplo de n logo abaixo de a</b> (ou igual a a). O que sobra é o resto, e ele sai sempre entre 0 e n − 1.</p>
<figure class="diagrama"><svg viewBox="0 0 720 120" role="img" aria-label="Reta numérica com −14, −11 e −7">
<line class="edge" x1="20" y1="60" x2="700" y2="60"/>
<g class="lbl mono peq">
<line class="edge" x1="80" y1="52" x2="80" y2="68"/><text class="lbl mono peq" x="80" y="90" text-anchor="middle">−21</text>
<line class="edge" x1="220" y1="52" x2="220" y2="68"/><text class="lbl mono peq" x="220" y="90" text-anchor="middle">−14</text>
<line class="edge" x1="360" y1="52" x2="360" y2="68"/><text class="lbl mono peq" x="360" y="90" text-anchor="middle">−7</text>
<line class="edge" x1="500" y1="52" x2="500" y2="68"/><text class="lbl mono peq" x="500" y="90" text-anchor="middle">0</text>
<line class="edge" x1="640" y1="52" x2="640" y2="68"/><text class="lbl mono peq" x="640" y="90" text-anchor="middle">7</text>
</g>
<circle class="node err" cx="280" cy="60" r="7"/><text class="lbl err" x="280" y="40" text-anchor="middle">a = −11</text>
<path class="edge ok" d="M220,30 L280,30"/><text class="lbl ok" x="250" y="22" text-anchor="middle">r = 3</text>
</svg><figcaption>O múltiplo de 7 logo abaixo de −11 é −14; de −14 até −11 sobram 3.</figcaption></figure>
<div class="cols">
<div class="box-exemplo"><p>11 = 1 · 7 + 4  ⇒  11 mod 7 = 4</p><p>17 = 3 · 5 + 2  ⇒  17 mod 5 = 2</p><p>28 = 1 · 26 + 2  ⇒  28 mod 26 = 2</p></div>
<div class="box-exemplo"><p>−11 = (−2) · 7 + 3  ⇒  −11 mod 7 = <b>3</b></p><p>−1 = (−1) · 26 + 25  ⇒  −1 mod 26 = 25</p><p>−12 = (−1) · 26 + 14  ⇒  −12 mod 26 = 14</p></div>
</div>

<div class="box-pegadinha"><p><b>−11 mod 7 não é −4 nem 4.</b> Quem divide "de cabeça" faz −11 = (−1) · 7 − 4 e para no −4, mas o resto do algoritmo da divisão nunca é negativo. Atalho seguro: some n até cair entre 0 e n − 1 (−4 + 7 = 3).</p>
<p>Em C, Java e JavaScript, o operador <code>%</code> devolve resto com o sinal do dividendo: <code>-11 % 7</code> dá <code>-4</code>. Para o mod matemático, use <code>((a % n) + n) % n</code>.</p></div>

<h3>Congruência</h3>
<div class="box-def"><p>a ≡ b (mod n)  ⟺  (a mod n) = (b mod n). "a é congruente a b módulo n": os dois deixam o mesmo resto.</p></div>
<p>Exemplo: 15 = 1 · 12 + 3 e 3 = 0 · 12 + 3, então 15 ≡ 3 (mod 12): no relógio, 15h e 3h caem no mesmo lugar. A congruência separa os inteiros em n classes, uma por resto. Todo ímpar é ≡ 1 (mod 2).</p>
<div class="box-exemplo" data-titulo="Exemplo resolvido: o relógio (apêndice dos slides)"><p>São 9h.</p>
<ol class="passos"><li>Um backup roda daqui a 50 horas: 9 + 50 = 59 = 4 · 12 + 11 → <b>11h</b>.</li>
<li>Um alerta disparou há 30 horas: 9 − 30 = −21 = (−2) · 12 + 3 → <b>3h</b>.</li></ol></div>

<h3>Reduza antes de calcular</h3>
<div class="box-formula">[(a mod n) ⋆ (b mod n)] mod n = (a ⋆ b) mod n,   ⋆ ∈ {+, −, ×}</div>
<p>Com 11 mod 8 = 3 e 15 mod 8 = 7:</p>
<div class="tabela-rolavel"><table>
<tr><th>conta</th><th>direta</th><th>reduzindo antes</th></tr>
<tr><td>(11 + 15) mod 8</td><td>26 = 3 · 8 + 2 → 2</td><td>(3 + 7) mod 8 = 10 mod 8 = 2 ✓</td></tr>
<tr><td>(11 − 15) mod 8</td><td>−4 = (−1) · 8 + 4 → 4</td><td>(3 − 7) mod 8 = −4 mod 8 = 4 ✓</td></tr>
<tr><td>(11 × 15) mod 8</td><td>165 = 20 · 8 + 5 → 5</td><td>(3 × 7) mod 8 = 21 mod 8 = 5 ✓</td></tr>
<tr><td>(20 / 4) mod 8</td><td>5</td><td>(4 / 4) mod 8 = 1 ✗</td></tr>
</table></div>
<div class="box-pegadinha"><p><b>A divisão não funciona</b> com a regra de reduzir antes. No mundo modular, "dividir por a" vira "multiplicar pelo inverso de a", e o inverso nem sempre existe. É a pergunta 2.3 da aula (inverso multiplicativo).</p></div>
<div class="box-dica"><p>É essa regra que torna o RSA possível à mão: para 17<sup>27</sup> mod 55 você nunca calcula 17<sup>27</sup> inteiro, reduz a cada multiplicação.</p></div>`
    },
    {
      id: 'mat-r-s06-funcoes',
      semana: 6,
      topico: 'Funções',
      titulo: 'Funções injetora, sobrejetora e bijetora: a cifra precisa ter volta',
      fonte: 'slides',
      html: `<p>A ideia central da semana 6: <b>com a chave fixa, a encriptação é uma função</b>, E(K, ·) : Z<sub>26</sub> → Z<sub>26</sub>. O ponto marca a entrada livre. Para o Bob conseguir decriptar, essa função precisa ter inversa, e só as bijetoras têm.</p>

<div class="box-def"><p>Uma <b>função</b> f : A → B associa a <b>cada</b> elemento de A (domínio) <b>um único</b> elemento de B (contradomínio). Duas entradas podem ter a mesma imagem: com f(x) = x mod 3 em {0,…,4}, f(0) = f(3) = 0.</p></div>

<figure class="diagrama"><svg viewBox="0 0 720 190" role="img" aria-label="Três diagramas de flechas: injetora, sobrejetora, bijetora">
<g>
<text class="lbl" x="110" y="20" text-anchor="middle">Injetora (não sobre)</text>
<circle class="node" cx="60" cy="60" r="14"/><text class="lbl peq" x="60" y="65" text-anchor="middle">1</text>
<circle class="node" cx="60" cy="110" r="14"/><text class="lbl peq" x="60" y="115" text-anchor="middle">2</text>
<circle class="node" cx="160" cy="50" r="14"/><text class="lbl peq" x="160" y="55" text-anchor="middle">a</text>
<circle class="node" cx="160" cy="100" r="14"/><text class="lbl peq" x="160" y="105" text-anchor="middle">b</text>
<circle class="node err" cx="160" cy="150" r="14"/><text class="lbl peq" x="160" y="155" text-anchor="middle">c</text>
<line class="edge" x1="74" y1="58" x2="144" y2="51" marker-end="url(#seta)"/><line class="edge" x1="74" y1="108" x2="144" y2="101" marker-end="url(#seta)"/>
<text class="lbl peq err" x="110" y="182" text-anchor="middle">c não recebe flecha</text>
</g>
<g>
<text class="lbl" x="360" y="20" text-anchor="middle">Sobrejetora (não inj.)</text>
<circle class="node" cx="310" cy="45" r="14"/><text class="lbl peq" x="310" y="50" text-anchor="middle">1</text>
<circle class="node" cx="310" cy="85" r="14"/><text class="lbl peq" x="310" y="90" text-anchor="middle">2</text>
<circle class="node" cx="310" cy="125" r="14"/><text class="lbl peq" x="310" y="130" text-anchor="middle">3</text>
<circle class="node" cx="310" cy="165" r="14"/><text class="lbl peq" x="310" y="170" text-anchor="middle">4</text>
<circle class="node" cx="410" cy="60" r="14"/><text class="lbl peq" x="410" y="65" text-anchor="middle">a</text>
<circle class="node" cx="410" cy="100" r="14"/><text class="lbl peq" x="410" y="105" text-anchor="middle">b</text>
<circle class="node err" cx="410" cy="145" r="14"/><text class="lbl peq" x="410" y="150" text-anchor="middle">c</text>
<line class="edge" x1="324" y1="47" x2="394" y2="58" marker-end="url(#seta)"/><line class="edge" x1="324" y1="87" x2="394" y2="99" marker-end="url(#seta)"/>
<line class="edge err" x1="324" y1="127" x2="394" y2="143" marker-end="url(#seta-err)"/><line class="edge err" x1="324" y1="163" x2="394" y2="148" marker-end="url(#seta-err)"/>
</g>
<g>
<text class="lbl" x="610" y="20" text-anchor="middle">Bijetora</text>
<circle class="node" cx="560" cy="60" r="14"/><text class="lbl peq" x="560" y="65" text-anchor="middle">1</text>
<circle class="node" cx="560" cy="100" r="14"/><text class="lbl peq" x="560" y="105" text-anchor="middle">2</text>
<circle class="node" cx="560" cy="140" r="14"/><text class="lbl peq" x="560" y="145" text-anchor="middle">3</text>
<circle class="node ok" cx="660" cy="60" r="14"/><text class="lbl peq" x="660" y="65" text-anchor="middle">a</text>
<circle class="node ok" cx="660" cy="100" r="14"/><text class="lbl peq" x="660" y="105" text-anchor="middle">b</text>
<circle class="node ok" cx="660" cy="140" r="14"/><text class="lbl peq" x="660" y="145" text-anchor="middle">c</text>
<line class="edge ok" x1="574" y1="60" x2="644" y2="60" marker-end="url(#seta-ok)"/><line class="edge ok" x1="574" y1="100" x2="644" y2="100" marker-end="url(#seta-ok)"/><line class="edge ok" x1="574" y1="140" x2="644" y2="140" marker-end="url(#seta-ok)"/>
<text class="lbl peq ok" x="610" y="182" text-anchor="middle">inverta as flechas: f⁻¹</text>
</g>
</svg><figcaption>Só a bijetora permite inverter todas as flechas.</figcaption></figure>

<ul>
<li><b>Injetora</b> ("um para um" no Stallings): entradas diferentes dão saídas diferentes. x ≠ y ⇒ f(x) ≠ f(y).</li>
<li><b>Sobrejetora</b>: todo elemento do contradomínio recebe pelo menos uma flecha.</li>
<li><b>Bijetora</b>: injetora e sobrejetora. Só ela tem inversa, com f<sup>−1</sup>(f(x)) = x.</li>
</ul>

<div class="box-def" data-titulo="Proposição (aula)"><p>A função E(K, ·) da César é bijetora, com inversa D(K, ·): D(K, E(K, M)) = (M + K − K) mod 26 = M.</p></div>

<h3>Atalhos de contagem</h3>
<ul>
<li>Se |A| &gt; |B|, nenhuma f : A → B é injetora (<b>casa dos pombos</b>; volta forte na semana 7).</li>
<li>Se |A| = |B| é finito, injetora ⟺ sobrejetora ⟺ bijetora. Para funções de Z<sub>26</sub> em Z<sub>26</sub>, basta achar <b>uma colisão</b> para provar que não é bijetora.</li>
<li>Número de bijeções de um conjunto com n elementos nele mesmo: <b>n!</b> (a imagem do primeiro tem n opções, a do segundo n − 1, …). Z<sub>5</sub>: 5! = 120 bijeções; a César usa só 5 delas.</li>
</ul>

<div class="box-exemplo" data-titulo="Vote extra dos slides: quantas são bijetoras em Z26?">
<ol class="passos">
<li>f<sub>1</sub>(M) = (M + 5) mod 26: é a César com K = 5. <b>Bijetora.</b></li>
<li>f<sub>2</sub>(M) = 2M mod 26: f<sub>2</sub>(0) = 0 e f<sub>2</sub>(13) = 26 = 1 · 26 + 0 = 0. Colisão: <b>não</b>.</li>
<li>f<sub>3</sub>(M) = 25 − M: é a própria inversa, 25 − (25 − M) = M. <b>Bijetora</b> (e não é uma César).</li>
<li>f<sub>4</sub>(M) = M² mod 26: f<sub>4</sub>(1) = 1 e 25² = 625 = 24 · 26 + 1. Colisão: <b>não</b>.</li>
</ol><p>Resposta: <b>duas</b>.</p></div>

<div class="box-pegadinha"><p>"Determinística" (mesma entrada, mesma saída) é a definição de função, e <b>não</b> implica injetora. E "tem mais chaves" não implica "é bijetora": quem decide se a cifra afim tem volta é o mdc, não o tamanho do espaço de chaves.</p></div>`
    },
    {
      id: 'mat-r-s06-cesar-frequencia',
      semana: 6,
      topico: 'César e criptoanálise',
      titulo: 'César, força bruta, monoalfabética e análise de frequência',
      fonte: 'slides',
      html: `<p>A cifra de César é um relógio de 26 letras: o anel de dentro gira K posições. Com a régua de letras, ela vira uma conta em Z<sub>26</sub>.</p>
<div class="tabela-rolavel"><table class="regua"><tr><th class="destaque">A</th><th>B</th><th>C</th><th class="destaque">D</th><th>E</th><th>F</th><th>G</th><th>H</th><th>I</th><th>J</th><th>K</th><th>L</th><th>M</th><th>N</th><th class="destaque">O</th><th class="destaque">P</th><th>Q</th><th class="destaque">R</th><th class="destaque">S</th><th>T</th><th>U</th><th>V</th><th>W</th><th>X</th><th>Y</th><th>Z</th></tr><tr><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td></tr></table></div>
<div class="box-formula">E(K, M) = (M + K) mod 26<br>D(K, C) = (C − K) mod 26</div>

<div class="box-exemplo" data-titulo="Exemplo resolvido (K = 3)">
<ol class="passos">
<li>P = 15. 15 + 3 = 18 = S. P vira S.</li>
<li>Z = 25. 28 = 1 · 26 + 2, então E(3, 25) = 2 = C. O disco dá a volta.</li>
<li>Na volta: 2 − 3 = −1 = (−1) · 26 + 25, então D(3, 2) = 25 = Z.</li>
</ol>
<p>PAO → SDR.</p></div>

<div class="box-exemplo" data-titulo="Apêndice: César com K = 10">
<ol class="passos">
<li>E(10, 20): U = 20; 30 = 1 · 26 + 4 → 4 = E.</li>
<li>D(10, 4): −6 = (−1) · 26 + 20 → 20 = U.</li>
<li>Que K′ faz E(K′, ·) = D(10, ·)? K′ = 26 − 10 = 16: somar 16 equivale a subtrair 10.</li>
<li>Quantas funções E(K, ·) diferentes? 26, uma por K de 0 a 25; elas diferem em 0, pois E(K, 0) = K.</li>
</ol></div>

<h3>Força bruta: 26 tentativas e acabou</h3>
<p>A Eve testa K = 0, 1, …, 25 e lê. Com FDVD, a linha K = 3 dá CASA. Funciona por três motivos (Stallings): (1) o algoritmo é público; (2) só há 26 chaves; (3) a Eve <b>reconhece</b> o texto claro. Num arquivo compactado, nenhuma tentativa "pareceria certa", e o motivo 3 cai.</p>

<h3>Monoalfabética: 26! chaves e mesmo assim cai</h3>
<p>Na monoalfabética, a chave é qualquer bijeção de Z<sub>26</sub> em Z<sub>26</sub>: 26 · 25 ⋯ 1 = 26! ≈ 4 · 10<sup>26</sup> chaves, mais que as estrelas do universo (10<sup>22</sup> a 10<sup>24</sup>).</p>
<div class="box-exemplo" data-titulo="O tempo da força bruta">
<p>Em média, a busca testa metade das chaves: 2 · 10<sup>26</sup> testes. A 10<sup>9</sup> testes por segundo: 2 · 10<sup>26</sup> / 10<sup>9</sup> = 2 · 10<sup>17</sup> s ≈ 6,3 · 10<sup>9</sup> anos. Na César, 13 testes levam 13 ns.</p></div>
<p>Mas a substituição <b>troca o nome da letra, não a frequência</b>. Al-Kindi (Bagdá, século 9) descreveu o método: conte as letras do texto cifrado e compare com a frequência da língua. Em português, A, E e O são as mais comuns.</p>
<div class="box-exemplo" data-titulo="Caso simples (César)">
<p>A letra mais frequente do cifrado é O = 14 e ela veio de A = 0. Então K = 14 − 0 = 14. Para decriptar C = 2: −12 = (−1) · 26 + 14 → 14 = O.</p></div>

<div class="box-def" data-titulo="Para guardar"><p>Um espaço de chaves grande é <b>necessário</b> (senão a força bruta ganha), mas <b>não é suficiente</b> (a estrutura pode vazar, como a frequência).</p></div>

<div class="box-pegadinha"><p>Na prova, "26! chaves, logo é segura" é sempre falso. E o erro de conta mais comum na César é o resto negativo: decriptar C = 2 com K = 10 dá −8, e −8 mod 26 = 18 (S), não 8.</p></div>

<div class="box-projeto"><p>Se o TAPI cifrasse os nomes das peças ("MEIA", "CALCA"…) com uma substituição fixa, o pequeno vocabulário e a repetição das rotinas entregariam a chave por frequência rapidamente, mesmo com 26! chaves.</p></div>`
    },
    {
      id: 'mat-r-s06-inverso-euclides',
      semana: 6,
      topico: 'Inverso e mdc',
      titulo: 'Inverso multiplicativo, mdc e o algoritmo de Euclides',
      fonte: 'slides',
      html: `<p>Para desfazer "somar K", subtraímos K. E para desfazer "multiplicar por a"? No mundo modular não existe divisão; existe <b>multiplicar pelo inverso</b>.</p>

<h3>A pergunta da aula: multiplicar por 3 tem volta?</h3>
<div class="tabela-rolavel"><table>
<tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td></tr>
<tr><th>3x mod 10</th><td>0</td><td>3</td><td>6</td><td>9</td><td>2</td><td>5</td><td>8</td><td>1</td><td>4</td><td>7</td></tr>
<tr><th>2x mod 10</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td class="destaque">0</td><td>2</td><td>4</td><td>6</td><td>8</td></tr>
</table></div>
<p>Com 3, cada dígito aparece uma vez: x ↦ 3x mod 10 é bijetora. Com 2, o 0 aparece duas vezes: não é injetora nem sobrejetora. E o 7 desfaz o 3: 3 leva 4 a 2, e 7 · 2 = 14 → 4.</p>

<div class="box-def" data-titulo="Inverso multiplicativo"><p>a<sup>−1</sup> é o número que, multiplicado por a, deixa resto 1:  a · a<sup>−1</sup> ≡ 1 (mod n).</p>
<p>Exemplo: 3 · 7 = 21 = 2 · 10 + 1, então 3<sup>−1</sup> ≡ 7 (mod 10).</p></div>

<div class="box-formula">a<sup>−1</sup> mod n existe  ⟺  mdc(a, n) = 1</div>
<ul>
<li>mdc(3, 10) = 1: o 3 tem inverso módulo 10 (é o 7).</li>
<li>mdc(2, 10) = 2: o 2 não tem inverso módulo 10.</li>
<li>Módulo 10, têm inverso 1, 3, 7 e 9 (os pares e o 5 não).</li>
<li>Módulo 26 = 2 · 13, têm inverso os <b>ímpares diferentes de 13</b>: 12 números.</li>
</ul>
<div class="tabela-rolavel"><table>
<tr><th>a</th><td>1</td><td>3</td><td>5</td><td>7</td><td>9</td><td>11</td><td>15</td><td>17</td><td>19</td><td>21</td><td>23</td><td>25</td></tr>
<tr><th>a<sup>−1</sup> mod 26</th><td>1</td><td>9</td><td>21</td><td>15</td><td>3</td><td>19</td><td>7</td><td>23</td><td>11</td><td>5</td><td>17</td><td>25</td></tr>
</table></div>
<p class="peq muted">Confira um: 7 · 15 = 105 = 4 · 26 + 1. Os pares se trocam (3 ↔ 9, 5 ↔ 21, 7 ↔ 15…); 1 e 25 são inversos de si mesmos.</p>

<h3>Algoritmo de Euclides</h3>
<div class="box-def"><p>mdc(a, b) é o maior inteiro que divide a e b. Com mdc = 1, a e b são <b>coprimos</b> (ex.: 8 e 15).</p>
<p><b>mdc(a, b) = mdc(b, a mod b)</b>. Passos: (1) se b = 0, pare, a resposta é a; (2) r = a mod b; (3) troque (a, b) por (b, r); (4) volte ao 1.</p></div>
<div class="cols">
<div class="box-exemplo" data-titulo="mdc(21, 15)">
<p>21 = 1 · 15 + 6 → (15, 6)<br>15 = 2 · 6 + 3 → (6, 3)<br>6 = 2 · 3 + 0 → (3, 0)</p><p>mdc(21, 15) = <b>3</b>.</p></div>
<div class="box-exemplo" data-titulo="mdc(15, 8)">
<p>15 = 1 · 8 + 7 → (8, 7)<br>8 = 1 · 7 + 1 → (7, 1)<br>7 = 7 · 1 + 0 → (1, 0)</p><p>mdc = <b>1</b>: o 8 tem inverso módulo 15 (8 · 2 = 16 = 1 · 15 + 1).</p></div>
</div>
<div class="box-exemplo" data-titulo="Atividade 2 da aula">
<ol class="passos">
<li>mdc(18, 12): 18 = 1 · 12 + 6; 12 = 2 · 6 + 0 → <b>6</b>.</li>
<li>Inverso de 5 módulo 7: 5 · 3 = 15 = 2 · 7 + 1 → <b>3</b>.</li>
<li>Por que 13 não tem inverso módulo 26? mdc(13, 26) = 13 ≠ 1. De fato 13 · x mod 26 só vale 0 ou 13.</li>
</ol></div>
<p>A geometria do apêndice: o maior azulejo quadrado que cobre um piso 12 × 8 sem cortes tem lado mdc(12, 8) = 4 (12 = 1 · 8 + 4; 8 = 2 · 4 + 0).</p>

<div class="box-pegadinha"><ul>
<li>"13 é primo, então tem inverso módulo 26": falso. O que importa é mdc(a, n), não a ser primo.</li>
<li>Inverso <b>multiplicativo</b> ≠ inverso aditivo. O aditivo de 9 módulo 26 é 17 (9 + 17 = 26); o multiplicativo é 3 (9 · 3 = 27 = 1 · 26 + 1).</li>
<li>Nos slides o inverso é achado por tentativa (multiplique até dar resto 1). Para números grandes (RSA), use o Euclides estendido (resumo de autoestudo).</li>
</ul></div>`
    },
    {
      id: 'mat-r-s06-afim',
      semana: 6,
      topico: 'Cifra afim',
      titulo: 'Cifra afim: composição, inversa e por que mdc(a, 26) = 1',
      fonte: 'slides',
      html: `<div class="box-def" data-titulo="Cifra afim"><p>E(K, M) = (aM + b) mod 26, com chave K = (a, b). Ela <b>multiplica por a e depois soma b</b>.</p></div>
<p>A César é o caso a = 1. A afim é uma <b>composição</b>: com f(M) = aM e g(x) = x + b, temos E = g ∘ f (primeiro f, depois g). A inversa desfaz na <b>ordem contrária</b>:</p>
<div class="box-formula">E = g ∘ f     ⇒     E<sup>−1</sup> = f<sup>−1</sup> ∘ g<sup>−1</sup><br>D(K, C) = a<sup>−1</sup> · (C − b) mod 26   (primeiro subtrai b, depois multiplica por a<sup>−1</sup>)</div>

<div class="box-exemplo" data-titulo="Exemplo da aula: K = (7, 3)">
<ol class="passos">
<li>Ida, C = 2: 7 · 2 = 14; 14 + 3 = 17 = R.</li>
<li>Inverso: 7<sup>−1</sup> = 15, pois 7 · 15 = 105 = 4 · 26 + 1.</li>
<li>Volta, R = 17: 17 − 3 = 14; 14 · 15 = 210 = 8 · 26 + 2 = C. ✓</li>
<li>Na ordem errada (multiplica e depois subtrai): 17 · 15 − 3 = 252 = 9 · 26 + 18 = S. ✗ Multiplicar e somar não comutam.</li>
</ol></div>

<div class="box-exemplo" data-titulo="Atividade 3: K = (5, 8)">
<ol class="passos">
<li>É bijetora? mdc(5, 26) = 1: sim.</li>
<li>5<sup>−1</sup> ≡ 21: 5 · 21 = 105 = 4 · 26 + 1.</li>
<li>E(K, 7) = 5 · 7 + 8 = 43 = 1 · 26 + 17 → R. H vira R.</li>
<li>Decripte 17: 17 − 8 = 9; 21 · 9 = 189 = 7 · 26 + 7 → H. ✓</li>
</ol></div>

<h3>Quando a afim é bijetora</h3>
<div class="box-formula">E(K, M) = (aM + b) mod 26 é bijetora  ⟺  mdc(a, 26) = 1</div>
<p>Se mdc(a, 26) = 1, o inverso a<sup>−1</sup> existe e D(K, E(K, M)) ≡ a<sup>−1</sup>(aM + b − b) ≡ a<sup>−1</sup>a M ≡ M. Se mdc(a, 26) = d &gt; 1, então a · 13 (ou a · 26/d) é múltiplo de 26 e duas letras colidem.</p>
<div class="box-exemplo" data-titulo="Contraexemplo (Stallings, Problema 2.1): K = (2, 3)">
<p>E(K, 0) = 2 · 0 + 3 = 3. E(K, 13) = 2 · 13 + 3 = 29 = 1 · 26 + 3. <b>A e N viram D</b>: a função não é injetora, e o Bob não sabe se D veio de A ou de N.</p>
<p>Pior: 2M + 3 é sempre ímpar, e como 26 é par o resto continua ímpar. Só 13 letras aparecem no texto cifrado, cada uma vinda de duas letras claras.</p></div>
<div class="box-exemplo" data-titulo="Vote 1 da aula">
<p>Qual chave dá bijeção? (13, 1): mdc = 13, E(2) = 27 = 1 · 26 + 1 = E(0) ✗. (7, 4): mdc = 1 ✓. (2, 7): mdc = 2, E(13) = 33 = 1 · 26 + 7 = E(0) ✗. O <b>b só desloca</b>, como na César; quem decide é o a.</p></div>

<h3>Quantas chaves?</h3>
<p>12 valores de a (os ímpares menos o 13) × 26 valores de b = <b>312 chaves</b>. Pouco para resistir à força bruta, e como a afim também é monoalfabética, ela mantém a frequência das letras: CASA vira RDZD, com os dois A virando D.</p>

<div class="box-pegadinha"><ul>
<li>Decriptar com a<sup>−1</sup>C − b (ordem errada) é o distrator favorito.</li>
<li>Usar a no lugar de a<sup>−1</sup> na volta.</li>
<li>"a primo ⇒ bijetora": 13 é primo e falha.</li>
<li>Contar 13 ou 26 valores de a: são 12 (φ(26) = 12, ideia que volta no RSA).</li>
</ul></div>`
    },
    {
      id: 'mat-r-s06-hill-vigenere-otp',
      semana: 6,
      topico: 'Cifras clássicas avançadas',
      titulo: 'Hill, Vigenère e one-time pad (apêndice)',
      fonte: 'slides',
      html: `<p>César, monoalfabética e afim têm o mesmo defeito: cada letra clara vira sempre a mesma letra cifrada, então a frequência passa intacta. O apêndice da semana 6 mostra três jeitos de esconder a frequência.</p>

<h3>Hill: a chave é uma matriz</h3>
<p>A cifra de Hill (1929) multiplica cada <b>bloco</b> de letras por uma matriz inversível, módulo 26.</p>
<div class="box-exemplo" data-titulo="K = [[3, 2], [5, 7]]">
<p>CA = (2, 0): K · (2, 0) = (3·2 + 2·0, 5·2 + 7·0) = (6, 10) = <b>GK</b>.</p>
<p>SA = (18, 0): (54, 90); 54 = 2 · 26 + 2 e 90 = 3 · 26 + 12 → (2, 12) = <b>CM</b>.</p>
<p>Os dois A saem K e M: a frequência de cada letra some.</p></div>
<p>A volta usa K<sup>−1</sup>, que existe porque det K = 3 · 7 − 2 · 5 = 11 e mdc(11, 26) = 1 (a mesma condição da afim, agora no determinante). Ponto fraco: é linear, então poucos pares (texto claro, cifrado) conhecidos permitem resolver o sistema e achar K.</p>

<h3>Vigenère: a chave muda a cada letra</h3>
<p>Cada letra usa uma César diferente, dada pela chave repetida. Some módulo 26; para decriptar, subtraia.</p>
<div class="tabela-rolavel"><table>
<tr><th>texto claro</th><td>P</td><td>O</td><td>L</td><td>V</td><td>I</td><td>L</td><td>H</td><td>O</td></tr>
<tr><th>chave</th><td>Q</td><td>U</td><td>E</td><td>I</td><td>J</td><td>O</td><td>Q</td><td>U</td></tr>
<tr><th>cifrado</th><td>F</td><td class="destaque">I</td><td>P</td><td>D</td><td>R</td><td>Z</td><td>X</td><td class="destaque">I</td></tr>
</table></div>
<p>P + Q = 15 + 16 = 31 = 1 · 26 + 5 = F. Os dois O estão a 6 casas, caem sob o mesmo U e saem iguais (I). Esse <b>ritmo da chave repetida</b> é o que Kasiski explorou em 1863: repetições no cifrado a distâncias múltiplas do tamanho da chave revelam esse tamanho; depois, cada coluna é uma César e cai por frequência.</p>

<h3>One-time pad: a chave serve uma vez só</h3>
<p>É uma Vigenère com chave <b>aleatória do tamanho da mensagem</b>, usada uma única vez.</p>
<div class="box-exemplo"><p>A Eve vê AGMLOMJB. Com a chave LSBQGBCN, ele vem de POLVILHO; com OGZSKEDB, de MANTEIGA; com JCWRKEAN, de REQUEIJO. As três são possíveis: o cifrado <b>não revela nada</b>.</p></div>
<div class="cols">
<div class="box-def" data-titulo="Segurança incondicional"><p>Nem com tempo e computação infinitos dá para quebrar (Shannon provou para o one-time pad). Para cada texto claro, K ↦ C é bijetora; com chave aleatória, todo cifrado é igualmente provável.</p></div>
<div class="box-def" data-titulo="Segurança computacional"><p>Quebrar é possível em teoria, mas não compensa o custo (tempo, dinheiro). É o caso de AES, SHA-256 e RSA.</p></div>
</div>
<div class="box-pegadinha"><ul>
<li>Reusar a chave do one-time pad destrói a segurança: com C<sub>1</sub> − C<sub>2</sub> a chave some e sobra M<sub>1</sub> − M<sub>2</sub>, que cai por frequência.</li>
<li>O one-time pad é pouco prático: a chave é tão grande quanto a mensagem e precisa de um canal seguro.</li>
<li>Vigenère <b>não</b> é monoalfabética: a mesma letra clara pode virar letras cifradas diferentes.</li>
</ul></div>`
    },
    {
      id: 'mat-r-s06-euclides-estendido',
      semana: 6,
      topico: 'Inverso e mdc',
      titulo: 'Euclides estendido passo a passo (a tabela que acha o inverso)',
      fonte: 'autoestudo',
      html: `<div class="box-fonte"><p>Este resumo vem do <b>autoestudo</b>: nos slides, o inverso é achado por tentativa ou conferido ("confira que 5<sup>−1</sup> ≡ 21"). O Euclides estendido é o método que funciona com números grandes e é a ferramenta para calcular a chave privada d do RSA.</p></div>

<p>O Euclides comum dá mdc(a, n). O <b>estendido</b> dá, de quebra, inteiros x e y com</p>
<div class="box-formula">a · x + n · y = mdc(a, n)     (identidade de Bézout)</div>
<p>Se mdc(a, n) = 1, reduzindo módulo n o termo n · y some: a · x ≡ 1 (mod n). Ou seja, <b>x mod n é o inverso de a</b>.</p>

<h3>Método 1: descer e depois subir (substituição de volta)</h3>
<div class="box-exemplo" data-titulo="7⁻¹ mod 26">
<p><b>Desce</b> (Euclides comum, guardando cada linha):</p>
<p>26 = 3 · 7 + 5<br>7 = 1 · 5 + 2<br>5 = 2 · 2 + 1<br>2 = 2 · 1 + 0  → mdc = 1, existe inverso.</p>
<p><b>Sobe</b> (isole cada resto e substitua de baixo para cima):</p>
<ol class="passos">
<li>1 = 5 − 2 · 2</li>
<li>Troque o 2 por 7 − 1 · 5: 1 = 5 − 2 · (7 − 5) = 3 · 5 − 2 · 7</li>
<li>Troque o 5 por 26 − 3 · 7: 1 = 3 · (26 − 3 · 7) − 2 · 7 = 3 · 26 − 11 · 7</li>
<li>Então 7 · (−11) ≡ 1 (mod 26), e −11 = (−1) · 26 + 15. <b>7<sup>−1</sup> = 15</b> (confira: 7 · 15 = 105 = 4 · 26 + 1).</li>
</ol></div>

<h3>Método 2: a tabela (mais difícil de errar)</h3>
<p>Mantenha duas colunas: o resto r e o coeficiente t de a. Comece com (r, t) = (n, 0) e (a, 1). Em cada linha, q = ⌊r<sub>anterior</sub> / r<sub>atual</sub>⌋ e</p>
<div class="box-formula">r<sub>novo</sub> = r<sub>i−1</sub> − q · r<sub>i</sub>     t<sub>novo</sub> = t<sub>i−1</sub> − q · t<sub>i</sub></div>
<p>Pare quando r = 1: o t daquela linha é o inverso (reduza mod n se der negativo). Invariante: em toda linha, r ≡ t · a (mod n).</p>
<div class="box-exemplo" data-titulo="17⁻¹ mod 60 (o d de um RSA com p = 7, q = 11, φ = 60, e = 17)">
<div class="tabela-rolavel"><table>
<tr><th>q</th><th>r</th><th>t</th><th>conta</th></tr>
<tr><td>—</td><td>60</td><td>0</td><td>início</td></tr>
<tr><td>—</td><td>17</td><td>1</td><td>início</td></tr>
<tr><td>3</td><td>9</td><td>−3</td><td>60 = 3 · 17 + 9;  0 − 3 · 1 = −3</td></tr>
<tr><td>1</td><td>8</td><td>4</td><td>17 = 1 · 9 + 8;  1 − 1 · (−3) = 4</td></tr>
<tr><td>1</td><td>1</td><td>−7</td><td>9 = 1 · 8 + 1;  −3 − 1 · 4 = −7</td></tr>
</table></div>
<p>r = 1 com t = −7. −7 = (−1) · 60 + 53, então <b>17<sup>−1</sup> mod 60 = 53</b>. Confira: 17 · 53 = 901 = 15 · 60 + 1. ✓</p></div>

<div class="box-exemplo" data-titulo="7⁻¹ mod 40 pela tabela">
<div class="tabela-rolavel"><table>
<tr><th>q</th><th>r</th><th>t</th></tr>
<tr><td>—</td><td>40</td><td>0</td></tr><tr><td>—</td><td>7</td><td>1</td></tr>
<tr><td>5</td><td>5</td><td>−5</td></tr><tr><td>1</td><td>2</td><td>6</td></tr><tr><td>2</td><td>1</td><td>−17</td></tr>
</table></div>
<p>−17 = (−1) · 40 + 23 → 7<sup>−1</sup> = 23 (7 · 23 = 161 = 4 · 40 + 1). É a conta do deck de RSA.</p></div>

<div class="box-pegadinha"><ul>
<li>O resultado pode sair <b>negativo</b>: sempre reduza para 0 … n − 1 (com o resto nunca negativo do Prof. Mundim).</li>
<li>Se o último resto não nulo for diferente de 1, <b>não existe inverso</b> (ex.: 4 mod 26 para em 2).</li>
<li>Não confunda o t (coeficiente de a, o que você quer) com o coeficiente de n.</li>
<li>Sempre confira multiplicando: a · x deve deixar resto 1. Custa 10 segundos e salva a questão.</li>
</ul></div>`
    },
    {
      id: 'mat-r-s06-enigma',
      semana: 6,
      topico: 'Cifras clássicas avançadas',
      titulo: 'A máquina Enigma em linhas gerais',
      fonte: 'autoestudo',
      html: `<div class="box-fonte"><p>Este resumo vem do <b>autoestudo</b> (a Enigma não está nos slides). É uma visão de aula introdutória: como a máquina funciona e qual propriedade matemática ajudou os criptoanalistas.</p></div>

<p>A Enigma, usada pela Alemanha na Segunda Guerra, é uma <b>cifra polialfabética eletromecânica</b>: como na Vigenère, a substituição muda a cada letra, mas a "chave" é a posição de rotores que giram sozinhos.</p>

<h3>As peças</h3>
<figure class="diagrama"><svg viewBox="0 0 720 170" role="img" aria-label="Caminho da corrente: teclado, painel, rotores, refletor e volta">
<rect class="box" x="10" y="60" width="90" height="46" rx="8"/><text class="lbl peq" x="55" y="88" text-anchor="middle">teclado</text>
<rect class="box" x="125" y="60" width="90" height="46" rx="8"/><text class="lbl peq" x="170" y="88" text-anchor="middle">painel</text>
<rect class="node hl" x="245" y="40" width="70" height="86" rx="8"/><text class="lbl peq" x="280" y="88" text-anchor="middle">rotor 3</text>
<rect class="node hl" x="330" y="40" width="70" height="86" rx="8"/><text class="lbl peq" x="365" y="88" text-anchor="middle">rotor 2</text>
<rect class="node hl" x="415" y="40" width="70" height="86" rx="8"/><text class="lbl peq" x="450" y="88" text-anchor="middle">rotor 1</text>
<rect class="node warn" x="510" y="40" width="80" height="86" rx="8"/><text class="lbl peq" x="550" y="88" text-anchor="middle">refletor</text>
<rect class="box" x="615" y="60" width="95" height="46" rx="8"/><text class="lbl peq" x="662" y="88" text-anchor="middle">lâmpadas</text>
<line class="edge hl" x1="100" y1="76" x2="508" y2="76" marker-end="url(#seta-hl)"/>
<line class="edge ok" x1="508" y1="96" x2="102" y2="96" marker-end="url(#seta-ok)"/>
<path class="edge ok" d="M100,110 C 300,165 520,165 660,108" marker-end="url(#seta-ok)"/>
<text class="lbl peq muted" x="360" y="160" text-anchor="middle">a corrente vai, bate no refletor e volta por outro caminho</text>
</svg><figcaption>Esquema simplificado (sem escala).</figcaption></figure>
<ul>
<li><b>Rotores</b>: discos com 26 contatos de cada lado, ligados internamente por uma permutação. Cada rotor é uma substituição. A cada tecla, o rotor da direita avança uma posição; quando completa a volta, empurra o vizinho, como um odômetro. Com três rotores, há 26<sup>3</sup> = 17 576 posições iniciais possíveis só para os rotores.</li>
<li><b>Refletor</b>: no fim, liga as letras em pares e manda a corrente de volta pelos rotores, por outro caminho.</li>
<li><b>Painel de conexões</b> (plugboard): troca pares de letras antes e depois dos rotores, multiplicando o número de configurações.</li>
<li>A <b>chave do dia</b> era a escolha e ordem dos rotores, as posições iniciais e as conexões do painel.</li>
</ul>

<h3>Duas consequências do refletor</h3>
<ol class="passos">
<li><b>A cifra é involutiva</b>: na mesma posição, se A vira G, então G vira A. A mesma máquina, na mesma configuração, cifra e decifra (como f<sub>3</sub>(M) = 25 − M da aula, que é a própria inversa).</li>
<li><b>Nenhuma letra cifra nela mesma.</b> O refletor nunca liga uma letra a ela própria, então a corrente nunca volta pelo mesmo fio: A nunca vira A.</li>
</ol>

<div class="box-def" data-titulo="A falha explorada em Bletchley Park"><p>Os criptoanalistas usavam <b>cribs</b>: palavras prováveis no texto claro (cabeçalhos, boletins do tempo, fórmulas fixas). Para saber onde o crib se encaixava no cifrado, bastava deslizar e descartar toda posição em que alguma letra do crib coincidisse com a letra do cifrado embaixo: pela propriedade 2, essa posição é impossível. As máquinas <b>bombe</b> (projeto de Alan Turing e Gordon Welchman, a partir do trabalho anterior dos poloneses liderados por Marian Rejewski) testavam as configurações compatíveis com o crib.</p></div>

<div class="box-exemplo" data-titulo="Como o crib é posicionado">
<p>Cifrado: <span class="mono">Q W E R T Y</span> e crib <span class="mono">W E T</span>.</p>
<ol class="passos">
<li>Posição 1 (W E T sob Q W E): nenhuma coincidência → possível.</li>
<li>Posição 2 (sob W E R): W = W → <b>impossível</b>.</li>
<li>Posição 3 (sob E R T): T = T → <b>impossível</b>.</li>
<li>Posição 4 (sob R T Y): nenhuma coincidência → possível.</li>
</ol><p>Sobram as posições 1 e 4. Cada posição descartada economiza uma bateria inteira de testes.</p></div>

<div class="box-pegadinha"><p>A lição é a mesma da monoalfabética: <b>muitas chaves não bastam</b>. A Enigma tinha um espaço de configurações gigantesco, mas uma propriedade estrutural (nenhuma letra cifra nela mesma), somada a hábitos previsíveis dos operadores, reduziu a busca a algo que máquinas da época conseguiam fazer. E, pelo princípio de Kerckhoffs, a segurança não podia depender do segredo da máquina: máquinas foram capturadas.</p></div>`
    },
    {
      id: 'mat-r-s07-hash-def',
      semana: 7,
      topico: 'Função de hash',
      titulo: 'Função de hash: definição, hexadecimal e efeito avalanche',
      fonte: 'slides',
      html: `<p>Na semana 6, a cifra tinha volta (bijetora). A função de hash é o oposto de propósito: ela <b>resume</b> uma mensagem de qualquer tamanho num código curto e de tamanho fixo, e <b>não tem volta</b>.</p>

<div class="box-def" data-titulo="Função de hash"><p>H leva a mensagem M, de qualquer tamanho, ao valor de hash h, de n bits:</p>
<p style="text-align:center"><b>H : {0, 1}* → {0, 1}<sup>n</sup>,   h = H(M)</b></p>
<p>Domínio {0, 1}*: todas as sequências de bits, um conjunto <b>infinito</b>. Contradomínio {0, 1}<sup>n</sup>: <b>2<sup>n</sup></b> elementos. H é <b>determinística</b> (mesma M, mesmo h). O valor de hash também se chama <b>resumo</b> (digest).</p></div>

<h3>Onde o hash trabalha (Stallings §11.1)</h3>
<ul>
<li><b>Autenticar mensagens</b>: o Bob confere se a mensagem chegou intacta (com chave: MAC/HMAC).</li>
<li><b>Assinatura digital</b>: assina-se o resumo, e não o arquivo inteiro.</li>
<li><b>Arquivo de senhas</b>: o sistema guarda o resumo da senha, não a senha.</li>
<li><b>Intrusão e vírus</b>: H(F) de cada arquivo fica guardado num local seguro; se o arquivo mudar, o resumo muda.</li>
</ul>

<h3>Hexadecimal: 4 bits por dígito</h3>
<div class="box-formula">1 dígito hexadecimal = 4 bits (16 = 2<sup>4</sup>)    1 byte = 8 bits = 2 dígitos hexa<br>
n bits  →  n/8 bytes  →  n/4 dígitos hexadecimais</div>
<div class="tabela-rolavel"><table>
<tr><th>função</th><th>resumo (bits)</th><th>bytes</th><th>dígitos hexa</th><th>bloco (bits)</th><th>situação</th></tr>
<tr><td>SHA-1</td><td>160</td><td>20</td><td>40</td><td>512</td><td>retirado (colisões)</td></tr>
<tr><td>SHA-256</td><td>256</td><td>32</td><td>64</td><td>512</td><td>em uso</td></tr>
<tr><td>SHA-512</td><td>512</td><td>64</td><td>128</td><td>1024</td><td>em uso</td></tr>
</table></div>
<div class="box-pegadinha"><p>"256/8 = 32 dígitos" está errado: dividir por 8 dá <b>bytes</b>. Dígitos hexa são n/4 = 64. E dividir por 16 (o número de símbolos) também não dá nada útil.</p></div>

<h3>Efeito avalanche</h3>
<p>Mude uma letra na entrada e cerca de <b>metade</b> dos bits do resumo muda, <b>espalhados pelo resumo inteiro</b>. O exemplo da aula (conferido):</p>
<div class="tabela-rolavel"><table>
<tr><th>M</th><th>SHA-256(M)</th></tr>
<tr><td class="mono">CASA</td><td class="mono peq">b28b9584a67d8c0dcb79a857d39ad92a2d2566f081bc5296df67feec251ac9fc</td></tr>
<tr><td class="mono">CASC</td><td class="mono peq">884cbb6997d6f80b8e4f72169d8a8126cfb716ed42e794bf177384e7ea324500</td></tr>
</table></div>
<p>Em ASCII, A = 0100 0001 e C = 0100 0011: as entradas diferem em <b>1 bit</b>. Os resumos diferem em <b>117 dos 256 bits</b> (perto de 128). Veja o deck "Efeito avalanche" para os bits acendendo.</p>
<div class="box-dica"><p>Compare com o hash de brinquedo: CASA → 2 + 0 + 18 + 0 = 20 → 0 e CASC → 22 → 2. Mudou exatamente o que você previa. O hash real não deixa prever <i>quais</i> bits mudam, e é isso que impede "ajustar" uma mensagem para acertar um resumo.</p></div>

<h3>O resumo só protege com uma referência confiável</h3>
<p>No download, você calcula o código do arquivo baixado e compara com o publicado. Códigos iguais: o arquivo chegou sem alteração, <b>se o código publicado for confiável</b>. Se um invasor troca o instalador <i>e</i> o código da mesma página, a conferência <b>passa</b>: o SHA-256 é público e sem chave, ele só calcula o código do arquivo falso. Não precisa de colisão nenhuma.</p>
<div class="box-pegadinha"><p>"O invasor é descoberto porque o SHA-256 resiste a colisões" é o distrator clássico. Ele não procura colisão; ele publica o resumo verdadeiro do arquivo falso. O resumo protege a <b>integridade</b> só com outra fonte confiável; a <b>autenticação</b> pede uma chave.</p></div>`
    },
    {
      id: 'mat-r-s07-colisoes',
      semana: 7,
      topico: 'Colisões',
      titulo: 'Casa dos pombos, hash de brinquedo, imagem inversa e hash XOR',
      fonte: 'slides',
      html: `<div class="box-def" data-titulo="Colisão"><p>Duas mensagens M ≠ M′ com H(M) = H(M′). Uma função com colisão não é injetora.</p></div>
<div class="box-def" data-titulo="Casa dos pombos"><p>Se |A| &gt; |B|, nenhuma f : A → B é injetora. Como o domínio de H é infinito e o contradomínio tem 2<sup>n</sup> elementos, <b>toda função de hash tem colisões</b>. Resumos iguais não provam mensagens iguais.</p></div>
<p>Se as mensagens de b bits se espalham por igual entre os resumos de n bits, cada resumo recebe</p>
<div class="box-formula">2<sup>b</sup> / 2<sup>n</sup> = 2<sup>b − n</sup> mensagens por resumo</div>
<p>Ex.: 8 bits em 3 bits: 2<sup>8</sup>/2<sup>3</sup> = 256/8 = 32. 10 bits em 6 bits: 2<sup>4</sup> = 16. Divide-se os números, o que <b>subtrai os expoentes</b>.</p>

<h3>O hash de brinquedo</h3>
<p>Cada letra vale seu número na régua; some e guarde o resto por 10.</p>
<div class="tabela-rolavel"><table class="regua"><tr><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th><th>F</th><th>G</th><th>H</th><th>I</th><th>J</th><th>K</th><th>L</th><th>M</th><th>N</th><th>O</th><th>P</th><th>Q</th><th>R</th><th>S</th><th>T</th><th>U</th><th>V</th><th>W</th><th>X</th><th>Y</th><th>Z</th></tr><tr><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td><td>16</td><td>17</td><td>18</td><td>19</td><td>20</td><td>21</td><td>22</td><td>23</td><td>24</td><td>25</td></tr></table></div>
<div class="tabela-rolavel"><table>
<tr><th>M</th><th>soma</th><th>a = q · 10 + r</th><th>resumo</th></tr>
<tr><td>SIM</td><td>18 + 8 + 12</td><td>38 = 3 · 10 + 8</td><td><b>8</b></td></tr>
<tr><td>NAO</td><td>13 + 0 + 14</td><td>27 = 2 · 10 + 7</td><td><b>7</b></td></tr>
<tr><td>BIT</td><td>1 + 8 + 19</td><td>28 = 2 · 10 + 8</td><td><b>8</b></td></tr>
<tr><td>SOL</td><td>18 + 14 + 11</td><td>43 = 4 · 10 + 3</td><td><b>3</b></td></tr>
<tr><td>BOI</td><td>1 + 14 + 8</td><td>23 = 2 · 10 + 3</td><td><b>3</b></td></tr>
</table></div>
<p>SIM e BIT colidem; SOL e BOI colidem. A soma não vê a ordem: AB e BA (e qualquer anagrama, como AMOR e ROMA) colidem sempre.</p>

<h3>Classificando o brinquedo nas mensagens de uma letra</h3>
<p>H : {A, …, Z} → {0, …, 9}. A a J já cobrem 0 a 9 (<b>sobrejetora</b>), e H(A) = H(K) = 0 (<b>não injetora</b>). Com mais entradas que saídas, a função pode ser sobrejetora, mas nunca injetora.</p>

<div class="box-def" data-titulo="Imagem inversa"><p>H<sup>−1</sup>(h) = { M : H(M) = h }, o <b>conjunto</b> das pré-imagens de h (não é uma função inversa!). Nas mensagens de uma letra:</p>
<p>H<sup>−1</sup>(7) = {H, R}, H<sup>−1</sup>(5) = {F, P, Z}, H<sup>−1</sup>(0) = {A, K, U}.</p></div>
<div class="box-pegadinha"><p>"Uma letra ao acaso tem resumo 7 com chance 1/10" está errado: os resumos não são igualmente prováveis. Só H e R dão 7: chance 2/26 = 1/13. Já o resumo 0 vem de A, K e U: 3/26. Conte as letras, não os resumos.</p></div>

<h3>Hash XOR (autoestudo dos slides)</h3>
<p>O XOR de dois bits dá 1 se eles são diferentes e 0 se são iguais. O resumo é o XOR, coluna a coluna, dos blocos de 4 bits.</p>
<div class="box-exemplo">
<p>Alice: 1011 ⊕ 0110 ⊕ 1100 = <b>0001</b>.</p>
<p>Mallory quer mandar 1111 e 0000. Ele escolhe o terceiro bloco x para manter o resumo: 1111 ⊕ 0000 ⊕ x = 0001 ⇒ x = 1111 ⊕ 0000 ⊕ 0001 = <b>1110</b>.</p>
<p>Truque: XOR é a própria inversa (a ⊕ a = 0), então "o bloco que falta" é o XOR do que já existe com o resumo desejado.</p></div>
<p>Moral: o hash XOR é linear e fácil de inverter; não resiste nem à segunda pré-imagem. Um hash criptográfico precisa ser não linear e imprevisível (avalanche).</p>`
    },
    {
      id: 'mat-r-s07-ataques-aniversario',
      semana: 7,
      topico: 'Ataques e aniversário',
      titulo: 'Pré-imagem, segunda pré-imagem, colisão e o paradoxo do aniversário',
      fonte: 'slides',
      html: `<h3>Os três ataques (Stallings, Tabela 11.1)</h3>
<div class="tabela-rolavel"><table>
<tr><th>ataque</th><th>o que é dado (fixo)</th><th>o que o atacante procura</th><th>custo genérico</th></tr>
<tr><td><b>Pré-imagem</b></td><td>o resumo h</td><td>M com H(M) = h</td><td>2<sup>n−1</sup> em média (2<sup>n</sup> no pior caso)</td></tr>
<tr><td><b>Segunda pré-imagem</b></td><td>a mensagem M</td><td>M′ ≠ M com H(M′) = H(M)</td><td>2<sup>n−1</sup> em média</td></tr>
<tr><td><b>Colisão</b></td><td>nada</td><td>qualquer par M ≠ M′ com H(M) = H(M′)</td><td>≈ 2<sup>n/2</sup></td></tr>
</table></div>
<p>A pré-imagem é como achar um PIN: há um alvo fixo, e em média você testa <b>metade</b> das candidatas: 2<sup>n</sup>/2 = 2<sup>n−1</sup>. A colisão é mais barata porque <b>cada mensagem nova se compara com todas as anteriores</b>: o que cresce depressa é o número de pares.</p>

<div class="box-pegadinha"><ul>
<li>2<sup>n</sup>/2 = 2<sup>n−1</sup> (metade: <b>subtrai 1 do expoente</b>) é a pré-imagem. 2<sup>n/2</sup> (raiz: <b>divide o expoente</b>) é a colisão. Trocar um pelo outro é o erro mais cobrado.</li>
<li>Senha roubada → procurar uma senha com aquele resumo = <b>pré-imagem</b> (há alvo), não colisão.</li>
<li>2<sup>n</sup> é o pior caso; a pergunta "em média" quer 2<sup>n−1</sup>.</li>
</ul></div>

<div class="box-exemplo" data-titulo="Contas rápidas">
<ul>
<li>n = 64: pré-imagem 2<sup>63</sup>; colisão 2<sup>32</sup>.</li>
<li>n = 40: pré-imagem 2<sup>39</sup>; colisão 2<sup>20</sup>.</li>
<li>SHA-256: pré-imagem 2<sup>255</sup> (≈ 2<sup>256</sup>), colisão 2<sup>128</sup>.</li>
<li>Segurança de s bits contra colisão pede resumo de <b>n = 2s</b>: s = 112 pede 224; s = 128 pede 256.</li>
</ul></div>

<h3>O paradoxo do aniversário</h3>
<p>Numa sala com 23 pessoas, a chance de duas fazerem aniversário no mesmo dia passa de 50%. Parece pouco porque pensamos em <i>pessoas</i> (23 de 365); a conta certa é em <i>pares</i>:</p>
<div class="box-formula">pares = q(q − 1)/2     q = 23 ⇒ 23 · 22 / 2 = 253 pares</div>
<p>Chance exata (com N = 365 dias): a 1ª pessoa é livre, a 2ª foge da 1ª com 364/365, a 3ª foge das duas com 363/365…</p>
<div class="box-formula">Pr[sem repetição] = (365/365) · (364/365) ⋯ (343/365) ≈ 0,4927<br>Pr[repetição] ≈ 1 − 0,4927 = 0,5073</div>
<div class="tabela-rolavel"><table>
<tr><th>q</th><td>5</td><td>10</td><td>20</td><td>22</td><td>23</td><td>30</td><td>40</td><td>50</td><td>60</td></tr>
<tr><th>pares</th><td>10</td><td>45</td><td>190</td><td>231</td><td>253</td><td>435</td><td>780</td><td>1225</td><td>1770</td></tr>
<tr><th>Pr[repetição]</th><td>0,027</td><td>0,117</td><td>0,411</td><td>0,476</td><td><b>0,507</b></td><td>0,706</td><td>0,891</td><td>0,970</td><td>0,994</td></tr>
</table></div>
<p class="peq muted">Valores conferidos em node. Com 366 pessoas a colisão é certa (casa dos pombos); com 23 ela não é certa, mas já é provável.</p>

<div class="box-exemplo" data-titulo="Chance exata com resumos pequenos (apêndice)">
<p>Resumo de 4 bits (16 valores), 3 arquivos: Pr[sem colisão] = 16 · 15 · 14 / 16<sup>3</sup> = 3360/4096 ≈ 0,82, logo Pr[colisão] ≈ 0,18.</p>
<p>8 resumos (3 bits), 3 mensagens: 8 · 7 · 6 / 8<sup>3</sup> = 336/512 = 21/32 sem colisão; colisão = 11/32.</p></div>
<div class="box-dica"><p><b>Número esperado de colisões</b> = pares × (1/N). 12 mensagens em 256 resumos: 66/256 ≈ 0,26. Por isso a colisão aparece quando q(q − 1)/2 ≈ N, ou seja, q ≈ √N = 2<sup>n/2</sup>.</p></div>
<div class="box-pegadinha"><ul>
<li>Esquecer de dividir por 2 os pares (10 · 9 = 90 conta cada par duas vezes; são 45).</li>
<li>Parar no produto: o produto é a chance de <b>não</b> colidir.</li>
<li>Somar as chances dos pares (3 pares × 1/8 = 3/8) conta casos duas vezes; é só uma aproximação.</li>
<li>Com 16 resumos, 16 arquivos ainda podem ter resumos todos diferentes; a certeza vem com 17.</li>
</ul></div>`
    },
    {
      id: 'mat-r-s07-merkle-damgard',
      semana: 7,
      topico: 'Merkle–Damgård',
      titulo: `A cadeia de Merkle–Damgård, a cadeia de brinquedo e o padding do SHA-256`,
      fonte: 'slides',
      html: `<p>Um arquivo pode ter gigabytes, mas a função lê a mensagem em <b>blocos de tamanho fixo</b>, carregando um estado de um bloco para o outro.</p>
<div class="box-formula">h<sub>0</sub> = IV,    h<sub>i</sub> = f(h<sub>i−1</sub>, m<sub>i</sub>),    H(M) = h<sub>k</sub>  (o <b>último</b> estado)</div>
<ul>
<li><b>f</b> é a função de compactação; <b>IV</b> é o valor inicial, fixo e público.</li>
<li>H é a composição de f: H(M) = f(f(f(IV, m<sub>1</sub>), m<sub>2</sub>), m<sub>3</sub>).</li>
<li><b>Proposição (Merkle e Damgård, 1989)</b>: se f resiste a colisão (e o bloco final inclui o tamanho da mensagem), H também resiste.</li>
</ul>

<h3>Cadeia de brinquedo: f(h, m) = (3h + m) mod 10, IV = 0</h3>
<figure class="diagrama"><svg viewBox="0 0 590 150" role="img" aria-label="Mensagem 381: estados 0 → 3 → 7 → 2. O resumo é 2."><rect class="node warn" x="10" y="70" width="56" height="40" rx="8"/><text class="lbl mono" x="38" y="96" text-anchor="middle">0</text><text class="lbl peq muted" x="38" y="128" text-anchor="middle">IV</text><text class="lbl mono" x="125" y="22" text-anchor="middle">m1 = 3</text><line class="edge" x1="125" y1="28" x2="125" y2="66" marker-end="url(#seta)"/><line class="edge" x1="66" y1="90" x2="98" y2="90" marker-end="url(#seta)"/><rect class="node hl" x="100" y="68" width="50" height="44" rx="8"/><text class="lbl" x="125" y="96" text-anchor="middle">f</text><line class="edge" x1="150" y1="90" x2="176" y2="90" marker-end="url(#seta)"/><rect class="node" x="178" y="72" width="34" height="36" rx="6"/><text class="lbl mono" x="195" y="96" text-anchor="middle">3</text><text class="lbl peq muted" x="195" y="128" text-anchor="middle">h1</text><text class="lbl mono" x="255" y="22" text-anchor="middle">m2 = 8</text><line class="edge" x1="255" y1="28" x2="255" y2="66" marker-end="url(#seta)"/><line class="edge" x1="196" y1="90" x2="228" y2="90" marker-end="url(#seta)"/><rect class="node hl" x="230" y="68" width="50" height="44" rx="8"/><text class="lbl" x="255" y="96" text-anchor="middle">f</text><line class="edge" x1="280" y1="90" x2="306" y2="90" marker-end="url(#seta)"/><rect class="node" x="308" y="72" width="34" height="36" rx="6"/><text class="lbl mono" x="325" y="96" text-anchor="middle">7</text><text class="lbl peq muted" x="325" y="128" text-anchor="middle">h2</text><text class="lbl mono" x="385" y="22" text-anchor="middle">m3 = 1</text><line class="edge" x1="385" y1="28" x2="385" y2="66" marker-end="url(#seta)"/><line class="edge" x1="326" y1="90" x2="358" y2="90" marker-end="url(#seta)"/><rect class="node hl" x="360" y="68" width="50" height="44" rx="8"/><text class="lbl" x="385" y="96" text-anchor="middle">f</text><line class="edge" x1="410" y1="90" x2="436" y2="90" marker-end="url(#seta)"/><rect class="node ok" x="438" y="72" width="34" height="36" rx="6"/><text class="lbl mono" x="455" y="96" text-anchor="middle">2</text><text class="lbl peq muted" x="455" y="128" text-anchor="middle">h3</text></svg><figcaption>Mensagem 381: estados 0 → 3 → 7 → 2. O resumo é 2.</figcaption></figure>
<div class="box-exemplo" data-titulo="381">
<ol class="passos"><li>3 · 0 + 3 = 3</li><li>3 · 3 + 8 = 17 = 1 · 10 + 7 → 7</li><li>3 · 7 + 1 = 22 = 2 · 10 + 2 → 2</li></ol><p>O resumo de 381 é <b>2</b>.</p></div>
<div class="box-exemplo" data-titulo="254 e a composição">
<p>H(254) = f(f(f(0, 2), 5), 4) = f(f(2, 5), 4) = f(1, 4) = <b>7</b>.</p>
<ol class="passos"><li>3 · 0 + 2 = 2</li><li>3 · 2 + 5 = 11 = 1 · 10 + 1 → 1</li><li>3 · 1 + 4 = 7</li></ol></div>
<div class="box-pegadinha"><ul>
<li><b>Somar os blocos</b> (2 + 5 + 4 = 11 → 1) é o erro número 1. A cadeia <b>multiplica o estado por 3</b> antes de somar o bloco.</li>
<li>Diferente do hash de brinquedo, a ordem importa: 12 → 5 e 21 → 7.</li>
<li>Mesmo assim a cadeia não é injetora: 13 → 6 e 20 → 6.</li>
<li>O resumo é o <b>último</b> estado (h<sub>k</sub>), não o primeiro; mudar o último bloco muda o resumo.</li>
</ul></div>

<h3>Preenchimento (padding) no SHA-256</h3>
<p>O SHA-256 lê blocos de 512 bits. Depois dos ℓ bits da mensagem entram <b>um bit 1</b>, <b>k zeros</b> e <b>64 bits com o tamanho ℓ</b>, até completar um múltiplo de 512:</p>
<div class="box-formula">ℓ + 1 + k + 64 = múltiplo de 512   (k o menor possível, k ≥ 0)</div>
<div class="cols">
<div class="box-exemplo" data-titulo="ℓ = 200"><p>200 + 1 + 64 = 265 ≤ 512 ⇒ k = 512 − 265 = <b>247 zeros</b>, 1 bloco.</p></div>
<div class="box-exemplo" data-titulo="ℓ = 500"><p>500 + 1 + 64 = 565 &gt; 512 ⇒ próximo múltiplo 1024 ⇒ k = 1024 − 565 = <b>459 zeros</b>, 2 blocos.</p></div>
</div>
<div class="box-dica"><p>Regra rápida: se ℓ ≤ 447, cabe em um bloco (447 + 65 = 512). De 448 a 959, são dois. Os 64 bits de tamanho são o "bloco final inclui o tamanho" que a proposição de Merkle–Damgård exige.</p></div>

<h3>Família SHA (apêndice)</h3>
<p>SHA-1 (160 bits) foi retirado: o NIST recomendou trocar pelo SHA-2 depois dos ataques de colisão de 2005. SHA-256 e SHA-512 (família SHA-2) usam a cadeia desta aula. O <b>SHA-3</b> (2015) usa outra construção, a <b>esponja</b>, e não Merkle–Damgård (por isso não sofre extensão de comprimento).</p>`
    },
    {
      id: 'mat-r-s07-mac-hmac',
      semana: 7,
      topico: 'MAC e HMAC',
      titulo: 'Hash sozinho não autentica: MAC, extensão de comprimento e HMAC',
      fonte: 'slides',
      html: `<h3>A pergunta da aula: se qualquer pessoa calcula o resumo, o que ele protege?</h3>
<div class="box-exemplo"><p>A Alice manda SIM com o resumo 8. O Mallory troca por NAO e <b>recalcula</b>: H(NAO) = 27 → 7. O Bob calcula H(NAO) = 7, compara 7 = 7 e <b>aceita</b>.</p></div>
<p>O hash é público e sem chave. Na rede, o resumo precisa de um <b>segredo</b>. No download, a solução é uma referência confiável; na conversa Alice–Bob, é uma chave.</p>

<div class="box-def" data-titulo="MAC (código de autenticação de mensagem)"><p>Um valor calculado com uma <b>chave secreta</b> compartilhada. Só quem tem a chave produz o valor certo. Protege <b>integridade e autenticação</b>. Formas da Figura 11.3: M ∥ E(K, H(M)) (cifra só o resumo) e M ∥ H(M ∥ S) (mistura um segredo S). Como H, o MAC é muitos-para-um: pela casa dos pombos, MAC(K, ·) não é injetora.</p></div>

<h3>Pôr a chave na frente não basta: extensão de comprimento</h3>
<p>A forma ingênua publica H(K ∥ M), que é o <b>último estado</b> da cadeia. Quem vê o resumo continua a cadeia com blocos novos, sem conhecer K.</p>
<div class="box-exemplo"><p>Com a cadeia de brinquedo, o resumo publicado é 6. O Mallory acrescenta o bloco 5: f(6, 5) = 3 · 6 + 5 = 23 = 2 · 10 + 3 → <b>3</b>. Ele publica 3 como resumo de K ∥ M ∥ 5, e o resumo está certo, sem a chave.</p></div>

<h3>HMAC: duas passadas com a chave</h3>
<div class="box-formula">HMAC(K, M) = H(K<sub>2</sub> ∥ H(K<sub>1</sub> ∥ M))</div>
<p>K<sub>1</sub> e K<sub>2</sub> vêm de K (no padrão, K<sub>1</sub> = K⁺ ⊕ ipad e K<sub>2</sub> = K⁺ ⊕ opad; RFC 2104). O resumo interno <b>nunca é publicado</b>: ele passa por mais um hash com K<sub>2</sub>, e é isso que barra a extensão.</p>
<div class="box-exemplo" data-titulo="HMAC de brinquedo (K1 = 4, K2 = 6), M = 25">
<ol class="passos">
<li>Interno H(4 2 5): 3 · 0 + 4 = 4; 3 · 4 + 2 = 14 = 1 · 10 + 4 → 4; 3 · 4 + 5 = 17 = 1 · 10 + 7 → 7. Resumo interno 7 (escondido).</li>
<li>Externo H(6 7): 3 · 0 + 6 = 6; 3 · 6 + 7 = 25 = 2 · 10 + 5 → 5.</li>
<li><b>HMAC(K, 25) = 5.</b></li>
</ol></div>
<div class="box-exemplo" data-titulo="O Mallory troca 25 por 31 e mantém a etiqueta 5">
<p>Interno H(4 3 1): 3 · 0 + 4 = 4; 3 · 4 + 3 = 15 = 1 · 10 + 5 → 5; 3 · 5 + 1 = 16 = 1 · 10 + 6 → 6 → 6. Externo H(6 6): 3 · 0 + 6 = 6; 3 · 6 + 6 = 24 = 2 · 10 + 4 → 4 → 4. A etiqueta certa de 31 é 4 ≠ 5: o Bob <b>rejeita</b>.</p></div>
<p>HMAC(K, ·) ainda tem colisões (100 mensagens de dois dígitos para 10 etiquetas; ex.: HMAC(K, 18) = 5 = HMAC(K, 25)), mas sem K o Mallory não sabe <i>qual</i> etiqueta vale.</p>

<div class="box-pegadinha"><ul>
<li>O HMAC <b>não dá sigilo</b>: a mensagem viaja legível; a chave entra só no cálculo da tag.</li>
<li>O HMAC <b>não dá irretratabilidade</b>: Alice e Bob têm a mesma chave, os dois calculam a mesma tag; um juiz não sabe quem escreveu. Para isso, assinatura digital (chave privada).</li>
<li>A chave <b>não viaja</b> com a mensagem: ela já está com os dois antes da conversa.</li>
<li>No HMAC de brinquedo, publicar o resumo interno (7 no caso de 25) é o distrator: a etiqueta é a segunda passada.</li>
</ul></div>
<div class="box-projeto"><p>Se o módulo de controle do TAPI recebe rotinas pela rede, um HMAC com chave gravada no dispositivo e na IDE impede que um Mallory troque "calça" por "blusa" sem ser notado. A rotina continua legível; se o conteúdo for sensível, é preciso cifrar também.</p></div>`
    },
    {
      id: 'mat-r-s07-senhas-sal-pepper',
      semana: 7,
      topico: 'Senhas, sal e pepper',
      titulo: 'Senhas: busca por pré-imagem, sal e pepper',
      fonte: 'misto',
      html: `<p>O sistema guarda H(senha), não a senha. Quem rouba o arquivo de resumos não lê as senhas direto, mas pode <b>testar candidatas</b>: é uma busca por pré-imagem dentro de um conjunto pequeno (as senhas que pessoas escolhem).</p>
<div class="box-formula">candidatas = opções<sup>posições</sup>     em média a busca testa metade</div>
<p>PIN de 6 dígitos: 10<sup>6</sup> candidatas e 500 000 testes em média. Pré-imagem de n bits: 2<sup>n−1</sup> testes em média.</p>

<h3>Sal (apêndice dos slides)</h3>
<div class="box-def"><p>O <b>sal</b> é um valor aleatório e <b>público</b>, um por registro, guardado ao lado do resumo: guarda-se (sal, H(sal ∥ senha)).</p></div>
<p>Sem sal, o atacante calcula o resumo de cada candidata <b>uma vez</b> e compara com todos os registros. Com sal, a conta de cada registro é diferente: o trabalho <b>multiplica</b> pelo número de registros.</p>
<div class="tabela-rolavel"><table>
<tr><th></th><th>cálculos</th><th>tempo (10<sup>9</sup> resumos/s)</th></tr>
<tr><td>U = 10<sup>6</sup> registros, D = 10<sup>6</sup> PINs, sem sal</td><td>D = 10<sup>6</sup></td><td>10<sup>6</sup>/10<sup>9</sup> = 10<sup>−3</sup> s</td></tr>
<tr><td>com sal</td><td>U · D = 10<sup>12</sup></td><td>10<sup>12</sup>/10<sup>9</sup> = 1 000 s</td></tr>
</table></div>
<div class="box-exemplo" data-titulo="Atividade extra">
<p>10 000 registros, senhas de 5 dígitos, 10<sup>7</sup> resumos/s. Candidatas: 10<sup>5</sup>. Sem sal: 10<sup>5</sup>/10<sup>7</sup> = 0,01 s. Com sal: 10<sup>4</sup> · 10<sup>5</sup> = 10<sup>9</sup>, e 10<sup>9</sup>/10<sup>7</sup> = 100 s.</p></div>
<div class="box-pegadinha"><ul>
<li>Somar U + D no lugar de multiplicar.</li>
<li>"O sal precisa ser secreto": não, ele é público. Ele não fortalece a senha; obriga a refazer a conta por registro (e inutiliza tabelas pré-calculadas).</li>
<li>Hash rápido com sal ainda não basta: senha real pede uma derivação <b>lenta</b>, como bcrypt ou Argon2.</li>
</ul></div>

<div class="box-fonte"><p>A partir daqui, <b>autoestudo</b>: o pepper não aparece nos slides.</p></div>
<h3>Pepper</h3>
<div class="box-def"><p>O <b>pepper</b> é um segredo extra misturado à senha antes do hash, <b>igual para todos os registros</b> e guardado <b>fora do banco</b> (num arquivo de configuração, variável de ambiente ou módulo de hardware). Ex.: guarda-se H(sal ∥ senha ∥ pepper).</p></div>
<div class="tabela-rolavel"><table>
<tr><th></th><th>sal</th><th>pepper</th></tr>
<tr><td>segredo?</td><td>não, público</td><td>sim</td></tr>
<tr><td>quantos</td><td>um por registro</td><td>um para o sistema</td></tr>
<tr><td>onde fica</td><td>no banco, ao lado do resumo</td><td>fora do banco</td></tr>
<tr><td>contra o quê</td><td>tabelas pré-calculadas e ataque a todos de uma vez</td><td>vazamento só do banco: sem o pepper, o atacante nem consegue testar candidatas</td></tr>
</table></div>
<p>A ideia lembra o MAC: o pepper funciona como uma chave. Se o atacante roubar banco <i>e</i> pepper, volta ao caso do sal. Um e outro se combinam, não se substituem.</p>`
    },
    {
      id: 'mat-r-s07-aleatorios',
      semana: 7,
      topico: 'Números aleatórios',
      titulo: 'Números aleatórios: PRNG, CSPRNG e semente',
      fonte: 'autoestudo',
      html: `<div class="box-fonte"><p>Este resumo é <b>autoestudo</b> (o inventário aponta uma aula externa sobre números aleatórios que não está nos slides). O conteúdo abaixo é o padrão de uma introdução ao tema, sem atribuir detalhes a essa aula.</p></div>
<p>Toda a semana 7 pressupõe valores <b>imprevisíveis</b>: o sal, as chaves do HMAC, o one-time pad, os primos do RSA. Se o atacante adivinha o valor, a matemática não ajuda.</p>

<h3>Computador é determinístico: de onde vem o "aleatório"?</h3>
<div class="box-def" data-titulo="PRNG (gerador pseudoaleatório)"><p>Um algoritmo que, a partir de uma <b>semente</b> (seed), produz uma sequência que <i>parece</i> aleatória. Mesma semente ⇒ mesma sequência, sempre. Isso é ótimo para simulação e testes reprodutíveis, e péssimo para segredo.</p></div>
<div class="box-exemplo" data-titulo="Gerador congruencial linear de brinquedo">
<p>x<sub>i+1</sub> = (5 · x<sub>i</sub> + 3) mod 16, semente x<sub>0</sub> = 7:</p>
<p class="mono">6, 1, 8, 11, 10, 5, 12, 15, 14, 9, 0, 3, 2, 13, 4, 7, …</p>
<ol class="passos">
<li>5 · 7 + 3 = 38 = 2 · 16 + 6 → 6</li>
<li>5 · 6 + 3 = 33 = 2 · 16 + 1 → 1</li>
<li>5 · 1 + 3 = 8 = 0 · 16 + 8 → 8 …</li>
</ol>
<p>Depois de 16 números a sequência repete (volta ao 7). Pior: quem vê <b>um</b> número e conhece a fórmula prevê todos os seguintes. É a aritmética modular da semana 6 trabalhando contra você.</p></div>

<div class="box-def" data-titulo="CSPRNG (criptograficamente seguro)"><p>Um gerador em que, mesmo vendo muitas saídas, ninguém consegue prever a próxima (nem recuperar as anteriores) melhor do que chutando. É construído com primitivas criptográficas (hash, cifras) e alimentado por <b>entropia</b> real do sistema (tempos de interrupção, ruído de hardware).</p></div>
<div class="tabela-rolavel"><table>
<tr><th></th><th>PRNG comum</th><th>CSPRNG</th></tr>
<tr><td>exemplos</td><td><code>Math.random()</code>, <code>random</code> do Python, <code>rand()</code> do C</td><td><code>crypto.getRandomValues()</code>, <code>secrets</code> do Python, <code>/dev/urandom</code></td></tr>
<tr><td>prever a próxima saída</td><td>possível vendo algumas saídas</td><td>inviável</td></tr>
<tr><td>uso</td><td>jogos, simulação, embaralhar a ordem de questões</td><td>chaves, sal, tokens, senhas temporárias, IVs</td></tr>
</table></div>

<div class="box-pegadinha"><ul>
<li>"Saída que passa em testes estatísticos é segura": falso. O LCG acima espalha os valores 0 a 15 por igual e é totalmente previsível.</li>
<li>Semente fraca (o horário em segundos, o PID) reduz o espaço de busca a poucos milhares de valores: força bruta na semente.</li>
<li>Gerar chave com <code>Math.random()</code> é erro de prova e de projeto.</li>
</ul></div>
<div class="box-projeto"><p>No TAPI, embaralhar a ordem de estímulos de um exercício pode usar um PRNG com semente fixa (reprodutível para a terapeuta). Já a chave do HMAC entre IDE e dispositivo precisa sair de um CSPRNG.</p></div>`
    },
    {
      id: 'mat-r-s10-primos-chaves',
      semana: 10,
      topico: 'RSA',
      titulo: 'RSA I: primos, φ(n) e a geração das chaves',
      fonte: 'autoestudo',
      html: `<div class="box-fonte"><p><b>Autoestudo.</b> O professor deixou RSA para a semana 10; este resumo antecipa a matemática com números pequenos (p, q ≤ 13), para fazer tudo à mão. Usa só o que a semana 6 já deu: mod, mdc, inverso e Euclides estendido.</p></div>

<h3>A ideia da chave pública</h3>
<p>Nas cifras da semana 6, a mesma chave cifra e decifra, e o problema é <b>combinar um segredo sem encontro prévio</b>. No RSA (Rivest, Shamir e Adleman, 1978), cada pessoa tem um par de chaves: a <b>pública</b> (e, n), que todo mundo pode usar para cifrar para ela, e a <b>privada</b> d, só dela, que desfaz. Publicar (e, n) não entrega d porque achar d exige fatorar n.</p>

<h3>Primos e φ(n)</h3>
<div class="box-def"><p>Um <b>primo</b> é um inteiro p &gt; 1 cujos únicos divisores positivos são 1 e p (2, 3, 5, 7, 11, 13…). Todo inteiro &gt; 1 se fatora em primos de um jeito só.</p>
<p>A <b>função φ de Euler</b>, φ(n), conta quantos números de 1 a n são coprimos com n (mdc = 1).</p></div>
<ul>
<li>Se p é primo: φ(p) = p − 1 (todos de 1 a p − 1 são coprimos com p).</li>
<li>Se n = p · q com p ≠ q primos: <b>φ(n) = (p − 1)(q − 1)</b>. Ex.: φ(15) = 2 · 4 = 8 (1, 2, 4, 7, 8, 11, 13, 14).</li>
<li>Você já viu um φ: φ(26) = φ(2 · 13) = 1 · 12 = 12, os 12 valores de a da cifra afim.</li>
</ul>

<h3>Gerar as chaves: 5 passos</h3>
<ol class="passos">
<li>Escolha dois primos distintos p e q.</li>
<li>Calcule n = p · q (público) e φ(n) = (p − 1)(q − 1) (secreto).</li>
<li>Escolha e com 1 &lt; e &lt; φ(n) e <b>mdc(e, φ(n)) = 1</b>.</li>
<li>Calcule d = e<sup>−1</sup> mod φ(n) (Euclides estendido): e · d ≡ 1 (mod φ(n)).</li>
<li>Chave pública (e, n); chave privada d (e jogue fora p, q e φ, ou guarde em segredo).</li>
</ol>

<div class="box-exemplo" data-titulo="p = 3, q = 11">
<ol class="passos">
<li>n = 33; φ(33) = 2 · 10 = 20.</li>
<li>e = 3: mdc(3, 20) = 1 ✓ (e = 2, 4, 5 falhariam).</li>
<li>d = 3<sup>−1</sup> mod 20: 3 · 7 = 21 = 1 · 20 + 1 ⇒ <b>d = 7</b>.</li>
<li>Pública (3, 33); privada 7.</li>
</ol></div>

<div class="box-exemplo" data-titulo="p = 5, q = 11, e = 7 (o deck faz este)">
<p>n = 55, φ = 4 · 10 = 40, mdc(7, 40) = 1. Euclides estendido (tabela r, t):</p>
<div class="tabela-rolavel"><table>
<tr><th>q</th><th>r</th><th>t</th><th>conta</th></tr>
<tr><td>—</td><td>40</td><td>0</td><td></td></tr>
<tr><td>—</td><td>7</td><td>1</td><td></td></tr>
<tr><td>5</td><td>5</td><td>−5</td><td>40 = 5 · 7 + 5</td></tr>
<tr><td>1</td><td>2</td><td>6</td><td>7 = 1 · 5 + 2</td></tr>
<tr><td>2</td><td>1</td><td>−17</td><td>5 = 2 · 2 + 1</td></tr>
</table></div>
<p>−17 = (−1) · 40 + 23 ⇒ <b>d = 23</b>. Conferência: 7 · 23 = 161 = 4 · 40 + 1 ✓.</p></div>

<div class="box-pegadinha"><ul>
<li>O inverso é <b>módulo φ(n)</b>, não módulo n. 7<sup>−1</sup> mod 55 existe (é 8), mas não serve de chave.</li>
<li>e precisa ser coprimo com <b>φ(n)</b>, não com n. Com φ = 72 (p = 7, q = 13), e = 3 falha, pois mdc(3, 72) = 3.</li>
<li>φ(n) não é n − 1 (isso só vale quando n é primo) nem p + q.</li>
<li>Como φ(n) é sempre par, e nunca pode ser par.</li>
</ul></div>`
    },
    {
      id: 'mat-r-s10-cifrar-exp',
      semana: 10,
      topico: 'RSA',
      titulo: 'RSA II: cifrar, decifrar e exponenciação rápida',
      fonte: 'autoestudo',
      html: `<div class="box-fonte"><p><b>Autoestudo</b> (RSA é a semana 10). Tudo com números pequenos e sem calculadora.</p></div>
<div class="box-formula">cifrar:   c = m<sup>e</sup> mod n<br>decifrar: m = c<sup>d</sup> mod n      (0 ≤ m &lt; n)</div>
<p>Qualquer um cifra com (e, n); só quem tem d decifra.</p>

<div class="box-exemplo" data-titulo="Pública (3, 33), privada 7; mensagem m = 4">
<p>Cifrar: 4<sup>3</sup> = 64 = 1 · 33 + 31 ⇒ <b>c = 31</b>.</p>
<p>Decifrar: 31<sup>7</sup> mod 33. Ninguém calcula 31<sup>7</sup> inteiro: usamos quadrados sucessivos.</p></div>

<h3>Exponenciação rápida (quadrados sucessivos)</h3>
<ol class="passos">
<li>Escreva o expoente como soma de potências de 2 (binário): 7 = 4 + 2 + 1; 23 = 16 + 4 + 2 + 1; 27 = 16 + 8 + 2 + 1.</li>
<li>Faça a tabela de quadrados: b<sup>1</sup>, b<sup>2</sup> = (b<sup>1</sup>)², b<sup>4</sup> = (b<sup>2</sup>)², b<sup>8</sup>…, <b>reduzindo mod n a cada linha</b>.</li>
<li>Multiplique só as linhas que aparecem na soma, reduzindo a cada produto.</li>
</ol>
<div class="box-exemplo" data-titulo="31⁷ mod 33">
<div class="tabela-rolavel"><table>
<tr><th>potência</th><th>conta</th><th>mod 33</th></tr>
<tr><td>31<sup>1</sup></td><td>—</td><td>31</td></tr>
<tr><td>31<sup>2</sup></td><td>961 = 29 · 33 + 4</td><td>4</td></tr>
<tr><td>31<sup>4</sup></td><td>4² = 16</td><td>16</td></tr>
</table></div>
<p>7 = 4 + 2 + 1: 16 · 4 = 64 = 1 · 33 + 31 → 31; 31 · 31 = 961 = 29 · 33 + 4 → <b>4</b>. Voltou m = 4 ✓.</p>
<p class="peq muted">Atalho de quem enxerga: 31 ≡ −2 (mod 33), então 31<sup>7</sup> ≡ (−2)<sup>7</sup> = −128 = (−4) · 33 + 4 → 4.</p></div>
<div class="box-exemplo" data-titulo="Pública (7, 55), privada 23: m = 8">
<p>Cifrar 8<sup>7</sup>: 8<sup>2</sup> = 64 → 9; 8<sup>4</sup> = 81 → 26; 7 = 4 + 2 + 1: 26 · 9 = 234 = 4 · 55 + 14 → 14; 14 · 8 = 112 = 2 · 55 + 2 → <b>c = 2</b>.</p>
<p>Decifrar 2<sup>23</sup>: 2, 4, 16, 2<sup>8</sup> = 256 = 4 · 55 + 36 → 36, 2<sup>16</sup> = 36² = 1296 = 23 · 55 + 31 → 31. 23 = 16 + 4 + 2 + 1: 31 · 16 = 496 = 9 · 55 + 1 → 1; 1 · 4 · 2 = 8 → <b>m = 8</b> ✓.</p></div>
<p>Custo: com expoente de k bits, são no máximo k quadrados e k produtos, em vez de 2<sup>k</sup> multiplicações. É o que torna o RSA viável com números de 2048 bits.</p>

<h3>Por que funciona</h3>
<p>e · d = 1 + k · φ(n) para algum inteiro k. O <b>teorema de Euler</b> diz que, se mdc(m, n) = 1, m<sup>φ(n)</sup> ≡ 1 (mod n). Então</p>
<div class="box-formula">c<sup>d</sup> ≡ (m<sup>e</sup>)<sup>d</sup> = m<sup>1 + k·φ(n)</sup> = m · (m<sup>φ(n)</sup>)<sup>k</sup> ≡ m · 1<sup>k</sup> = m  (mod n)</div>
<p class="peq muted">Pequeno caso de Fermat (n primo): 2<sup>4</sup> = 16 = 3 · 5 + 1, 3<sup>6</sup> = 729 = 104 · 7 + 1. Com n = p · q, a igualdade vale para todo 0 ≤ m &lt; n.</p>

<div class="box-pegadinha"><ul>
<li>Esquecer de reduzir a cada passo e se perder em números enormes.</li>
<li>Multiplicar em vez de elevar: m · e mod n não é RSA.</li>
<li>Decifrar com e (a chave pública) ou cifrar com d: no sigilo, cifra-se com a pública <b>do destinatário</b>.</li>
<li>A mensagem precisa ser menor que n.</li>
</ul></div>`
    },
    {
      id: 'mat-r-s10-assinatura-seguranca',
      semana: 10,
      topico: 'RSA',
      titulo: 'RSA III: assinatura digital e por que é seguro',
      fonte: 'autoestudo',
      html: `<div class="box-fonte"><p><b>Autoestudo</b>, ligando o RSA ao hash da semana 7 e aos serviços da semana 6.</p></div>

<h3>Assinatura digital</h3>
<p>Inverta o uso das chaves: a Alice "cifra" com a <b>chave privada dela</b>, e qualquer um confere com a <b>pública dela</b>. Para não operar sobre o arquivo inteiro, assina-se o <b>resumo</b>:</p>
<div class="box-formula">assinar:   s = H(M)<sup>d</sup> mod n      (Alice, com d)<br>verificar: s<sup>e</sup> mod n  =?  H(M)   (qualquer um, com (e, n))</div>
<div class="box-exemplo" data-titulo="Alice com pública (3, 33) e privada 7; H(M) = 5">
<ol class="passos">
<li>Assina: 5<sup>7</sup> mod 33. 5<sup>2</sup> = 25; 5<sup>4</sup> = 625 = 18 · 33 + 31 → 31; 7 = 4 + 2 + 1: 31 · 25 = 775 = 23 · 33 + 16 → 16; 16 · 5 = 80 = 2 · 33 + 14 → <b>s = 14</b>.</li>
<li>Bob recebe (M, 14), calcula H(M) = 5 e verifica: 14<sup>3</sup> = 2744 = 83 · 33 + 5 → 5 = H(M) ✓ aceita.</li>
<li>Se o Mallory trocar M por M′ com H(M′) = 8, a verificação dá 5 ≠ 8: rejeita. Para forjar s′ com s′<sup>3</sup> ≡ 8, ele precisaria de d.</li>
</ol></div>

<div class="tabela-rolavel"><table>
<tr><th>serviço</th><th>HMAC (chave compartilhada)</th><th>assinatura RSA (privada/pública)</th></tr>
<tr><td>integridade</td><td>sim</td><td>sim</td></tr>
<tr><td>autenticação</td><td>sim (entre Alice e Bob)</td><td>sim (para qualquer um)</td></tr>
<tr><td>irretratabilidade</td><td><b>não</b>: Bob também calcula a tag</td><td><b>sim</b>: só a Alice tem d</td></tr>
<tr><td>sigilo</td><td>não</td><td>não (para sigilo, cifre com a pública do destinatário)</td></tr>
</table></div>
<div class="box-pegadinha"><ul>
<li>Assinar <b>não</b> esconde a mensagem: qualquer um com a pública "abre" s e vê H(M).</li>
<li>Assina-se com a <b>privada do remetente</b>; cifra-se para sigilo com a <b>pública do destinatário</b>. Trocar é o erro clássico.</li>
<li>A assinatura protege o resumo, então o hash precisa resistir a colisões: quem achar M ≠ M′ com o mesmo resumo pede a assinatura de M e a usa para M′.</li>
</ul></div>

<h3>Por que o RSA é seguro</h3>
<p>Eve vê (e, n). Para achar d ela precisa de φ(n) = (p − 1)(q − 1), e para isso precisa de p e q, isto é, <b>fatorar n</b>.</p>
<ul>
<li>Com n = 55, fatorar é imediato (5 · 11): todo o exemplo é inseguro de propósito.</li>
<li>Com n de 2048 bits (o tamanho usual hoje), não se conhece algoritmo eficiente de fatoração em computadores clássicos. Multiplicar p · q é rápido; desfazer é difícil: uma <b>função de mão única</b> com alçapão (quem conhece p e q volta).</li>
<li>Conhecer φ(n) equivale a fatorar: de n e φ(n) sai p + q = n − φ(n) + 1, e daí p e q.</li>
</ul>
<div class="box-exemplo" data-titulo="Eve quebrando n = 91">
<p>Teste divisores até √91 ≈ 9,5: 91 = 7 · 13. φ = 6 · 12 = 72. Com e = 5: 5 · 29 = 145 = 2 · 72 + 1 ⇒ d = 29. Por isso p e q reais têm centenas de dígitos.</p></div>
<div class="box-dica"><p>RSA "de livro" é determinístico: a mesma m dá sempre a mesma c, e Eve pode testar palpites (cifrar "SIM" e "NAO" com a pública e comparar). Na prática, o RSA usa preenchimento aleatório (como o OAEP) antes de cifrar. Para a prova, guarde a ideia: chave pública, fatoração difícil, assinatura com a privada sobre o hash.</p></div>`
    }
  ],
  decks: [
    {
      id: 'mat-d-cesar-afim',
      titulo: 'César e cifra afim deslocando a régua',
      semana: 6,
      topico: 'Cifra afim',
      descricao: `A palavra entra, cada letra vira número, a conta (aM + b) mod 26 aparece no formato a = q · 26 + r, e o contraexemplo com a = 2 mostra A e N colidindo.`,
      css: `
.mx-regua { gap: 2px; }
.mx-regua .cel { min-width: 24px; height: auto; padding: 3px 3px; font-size: .9rem; line-height: 1.1; }
.mx-regua .cel small { display: block; font-size: .62rem; color: var(--muted); }
.mx-tab { margin: 8px auto; font-family: var(--mono); font-size: .92em; }
.mx-tab td, .mx-tab th { padding: 4px 10px; text-align: center; }
.mx-tab tr.hl td { background: var(--accent-bg); }
.mx-tab tr.err td { background: var(--err-bg); }
.mx-tab tr.ok td { background: var(--ok-bg); }
.mx-grande { font-size: 1.6rem; font-weight: 800; font-family: var(--mono); text-align: center; margin: 8px 0; }
.mx-centro { text-align: center; }
`,
      slides: [
        {
          titulo: '1. Cada letra vira um número',
          html: `<p class="mx-centro">Palavra: <span class="fita" style="display:inline-flex"><span class="cel" data-s-cls="1:hl 2:-hl">P</span><span class="cel" data-s-cls="2:hl 3:-hl">A</span><span class="cel" data-s-cls="3:hl 4:-hl">O</span></span></p>
<div class="fita mx-regua"><span class="cel" data-s-cls="2:hl 3:-hl 4:ok">A<small>0</small></span><span class="cel">B<small>1</small></span><span class="cel">C<small>2</small></span><span class="cel">D<small>3</small></span><span class="cel">E<small>4</small></span><span class="cel">F<small>5</small></span><span class="cel">G<small>6</small></span><span class="cel">H<small>7</small></span><span class="cel">I<small>8</small></span><span class="cel">J<small>9</small></span><span class="cel">K<small>10</small></span><span class="cel">L<small>11</small></span><span class="cel">M<small>12</small></span><span class="cel">N<small>13</small></span><span class="cel" data-s-cls="3:hl 4:-hl 4:ok">O<small>14</small></span><span class="cel" data-s-cls="1:hl 2:-hl 4:ok">P<small>15</small></span><span class="cel">Q<small>16</small></span><span class="cel">R<small>17</small></span><span class="cel">S<small>18</small></span><span class="cel">T<small>19</small></span><span class="cel">U<small>20</small></span><span class="cel">V<small>21</small></span><span class="cel">W<small>22</small></span><span class="cel">X<small>23</small></span><span class="cel">Y<small>24</small></span><span class="cel">Z<small>25</small></span></div>
<p class="mx-grande"><span data-s="1">P = 15</span>  <span data-s="2">A = 0</span>  <span data-s="3">O = 14</span></p>
<p class="mx-centro" data-s="4">PAO = (15, 0, 14): agora a cifra é uma <b>função</b> de Z<sub>26</sub> em Z<sub>26</sub>.</p>`,
          notas: `A régua do Prof. Mundim: A = 0, B = 1, …, Z = 25. Cada letra acende na régua e vira seu número. Todas as contas da semana 6 são feitas com esses números, módulo 26.`
        },
        {
          titulo: '2. César com K = 3: somar e reduzir',
          html: `<p class="mx-centro">E(3, M) = (M + 3) mod 26</p>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>letra</th><th>M</th><th>M + 3</th><th>a = q · 26 + r</th><th>C</th></tr><tr data-s="1"><td>P</td><td>15</td><td>18</td><td>18 = 0 · 26 + 18</td><td><b>S</b></td></tr><tr data-s="2"><td>A</td><td>0</td><td>3</td><td>3 = 0 · 26 + 3</td><td><b>D</b></td></tr><tr data-s="3"><td>O</td><td>14</td><td>17</td><td>17 = 0 · 26 + 17</td><td><b>R</b></td></tr><tr data-s="5" data-s-cls="5:hl"><td>Z</td><td>25</td><td>28</td><td>28 = 1 · 26 + 2</td><td><b>C</b></td></tr></table></div>
<p class="mx-grande" data-s="4">PAO → SDR</p>
<p class="mx-centro" data-s="5">Z passa do fim: 28 = 1 · 26 + 2, o disco dá a volta e Z vira C.</p>`,
          notas: `Cada linha é uma letra. Quando M + K passa de 25, o algoritmo da divisão guarda só o resto: 28 = 1 · 26 + 2. É o relógio de 26 letras.`
        },
        {
          titulo: '3. Decifrar: o resto nunca é negativo',
          html: `<p class="mx-centro">D(K, C) = (C − K) mod 26</p>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>letra (C)</th><th>K</th><th>C − K</th><th>a = q · 26 + r</th><th>M</th></tr><tr data-s="1"><td>C (2)</td><td>3</td><td>−1</td><td>−1 = (−1) · 26 + 25</td><td><b>Z</b></td></tr><tr data-s="2"><td>M (12)</td><td>10</td><td>2</td><td>2 = 0 · 26 + 2</td><td><b>C</b></td></tr><tr data-s="3"><td>K (10)</td><td>10</td><td>0</td><td>0 = 0 · 26 + 0</td><td><b>A</b></td></tr><tr data-s="4" data-s-cls="4:hl"><td>C (2)</td><td>10</td><td>−8</td><td>−8 = (−1) · 26 + 18</td><td><b>S</b></td></tr><tr data-s="5"><td>K (10)</td><td>10</td><td>0</td><td>0 = 0 · 26 + 0</td><td><b>A</b></td></tr></table></div>
<p class="mx-grande" data-s="5">MKCK → CASA</p>
<p class="mx-centro" data-s="6"><span class="pill err">erro comum</span> −8 → 8 (I) daria CAIA; somar 25 em vez de 26 daria R (CARA).</p>`,
          notas: `Na volta a subtração pode dar negativo. Use o múltiplo de 26 logo abaixo: −8 = (−1) · 26 + 18, resto 18 = S. Os erros típicos (largar o sinal, somar 25) produzem palavras que parecem certas, e a prova usa isso nos distratores.`
        },
        {
          titulo: '4. Cifra afim K = (7, 3): multiplica, depois soma',
          html: `<p class="mx-centro">E(K, M) = (7M + 3) mod 26</p>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>letra</th><th>M</th><th>7M</th><th>7M + 3</th><th>a = q · 26 + r</th><th>C</th></tr><tr data-s="1"><td>C</td><td>2</td><td>14</td><td>17</td><td>17 = 0 · 26 + 17</td><td><b>R</b></td></tr><tr data-s="2" data-s-cls="6:hl"><td>A</td><td>0</td><td>0</td><td>3</td><td>3 = 0 · 26 + 3</td><td><b>D</b></td></tr><tr data-s="3"><td>S</td><td>18</td><td>126</td><td>129</td><td>129 = 4 · 26 + 25</td><td><b>Z</b></td></tr><tr data-s="4" data-s-cls="6:hl"><td>A</td><td>0</td><td>0</td><td>3</td><td>3 = 0 · 26 + 3</td><td><b>D</b></td></tr></table></div>
<p class="mx-grande" data-s="5">CASA → RDZD</p>
<p class="mx-centro" data-s="6">Os dois A viraram D: a afim ainda é <b>monoalfabética</b> e mantém a frequência.</p>`,
          notas: `A afim é a composição E = g ∘ f, com f(M) = 7M e g(x) = x + 3. Para 129, o múltiplo de 26 logo abaixo é 104 = 4 · 26, resto 25 = Z.`
        },
        {
          titulo: '5. A volta desfaz na ordem contrária',
          html: `<p class="mx-centro">E = g ∘ f   ⇒   E<sup>−1</sup> = f<sup>−1</sup> ∘ g<sup>−1</sup>:  primeiro subtrai 3, depois multiplica por 7<sup>−1</sup></p>
<p class="mx-centro" data-s="1">7<sup>−1</sup> mod 26 = 15, pois 7 · 15 = 105 = 4 · 26 + 1</p>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>passo</th><th>conta</th><th>resultado</th></tr><tr data-s="2"><td>R = 17</td><td>17 − 3</td><td>14</td></tr><tr data-s="3" data-s-cls="3:ok"><td>× 15</td><td>14 · 15 = 210 = 8 · 26 + 2</td><td><b>2 = C</b> ✓</td></tr><tr data-s="4" data-s-cls="4:err"><td>ordem errada</td><td>17 · 15 − 3 = 252 = 9 · 26 + 18</td><td>18 = S ✗</td></tr></table></div>
<p class="mx-centro" data-s="5">Multiplicar e somar <b>não comutam</b>: D(K, C) = a<sup>−1</sup>(C − b) mod 26.</p>`,
          notas: `Para desfazer "multiplica e depois soma", desfaz-se primeiro a soma e depois a multiplicação, como tirar as meias depois dos sapatos. O inverso multiplicativo 15 faz o papel da divisão por 7.`
        },
        {
          titulo: '6. Contraexemplo: a = 2 (Stallings, Problema 2.1)',
          html: `<p class="mx-centro">E(K, M) = (2M + 3) mod 26, com mdc(2, 26) = 2</p>
<figure class="diagrama"><svg viewBox="0 0 720 220" role="img" aria-label="E(M) = (2M + 3) mod 26 leva duas letras em cada letra ímpar"><text class="lbl peq muted" x="4" y="30">M</text><text class="lbl peq muted" x="4" y="200">C</text><text class="lbl mono peq" x="22" y="30" text-anchor="middle" data-s-cls="1:hl">A</text><text class="lbl mono peq" x="22" y="200" text-anchor="middle" data-s-cls="4:err">A</text><text class="lbl mono peq" x="48.6" y="30" text-anchor="middle">B</text><text class="lbl mono peq" x="48.6" y="200" text-anchor="middle">B</text><text class="lbl mono peq" x="75.2" y="30" text-anchor="middle">C</text><text class="lbl mono peq" x="75.2" y="200" text-anchor="middle" data-s-cls="4:err">C</text><text class="lbl mono peq" x="101.80000000000001" y="30" text-anchor="middle">D</text><text class="lbl mono peq" x="101.80000000000001" y="200" text-anchor="middle" data-s-cls="1:hl 2:err">D</text><text class="lbl mono peq" x="128.4" y="30" text-anchor="middle">E</text><text class="lbl mono peq" x="128.4" y="200" text-anchor="middle" data-s-cls="4:err">E</text><text class="lbl mono peq" x="155" y="30" text-anchor="middle">F</text><text class="lbl mono peq" x="155" y="200" text-anchor="middle">F</text><text class="lbl mono peq" x="181.60000000000002" y="30" text-anchor="middle">G</text><text class="lbl mono peq" x="181.60000000000002" y="200" text-anchor="middle" data-s-cls="4:err">G</text><text class="lbl mono peq" x="208.20000000000002" y="30" text-anchor="middle">H</text><text class="lbl mono peq" x="208.20000000000002" y="200" text-anchor="middle">H</text><text class="lbl mono peq" x="234.8" y="30" text-anchor="middle">I</text><text class="lbl mono peq" x="234.8" y="200" text-anchor="middle" data-s-cls="4:err">I</text><text class="lbl mono peq" x="261.4" y="30" text-anchor="middle">J</text><text class="lbl mono peq" x="261.4" y="200" text-anchor="middle">J</text><text class="lbl mono peq" x="288" y="30" text-anchor="middle">K</text><text class="lbl mono peq" x="288" y="200" text-anchor="middle" data-s-cls="4:err">K</text><text class="lbl mono peq" x="314.6" y="30" text-anchor="middle">L</text><text class="lbl mono peq" x="314.6" y="200" text-anchor="middle">L</text><text class="lbl mono peq" x="341.20000000000005" y="30" text-anchor="middle">M</text><text class="lbl mono peq" x="341.20000000000005" y="200" text-anchor="middle" data-s-cls="4:err">M</text><text class="lbl mono peq" x="367.8" y="30" text-anchor="middle" data-s-cls="1:hl">N</text><text class="lbl mono peq" x="367.8" y="200" text-anchor="middle">N</text><text class="lbl mono peq" x="394.40000000000003" y="30" text-anchor="middle">O</text><text class="lbl mono peq" x="394.40000000000003" y="200" text-anchor="middle" data-s-cls="4:err">O</text><text class="lbl mono peq" x="421" y="30" text-anchor="middle">P</text><text class="lbl mono peq" x="421" y="200" text-anchor="middle">P</text><text class="lbl mono peq" x="447.6" y="30" text-anchor="middle">Q</text><text class="lbl mono peq" x="447.6" y="200" text-anchor="middle" data-s-cls="4:err">Q</text><text class="lbl mono peq" x="474.20000000000005" y="30" text-anchor="middle">R</text><text class="lbl mono peq" x="474.20000000000005" y="200" text-anchor="middle">R</text><text class="lbl mono peq" x="500.8" y="30" text-anchor="middle">S</text><text class="lbl mono peq" x="500.8" y="200" text-anchor="middle" data-s-cls="4:err">S</text><text class="lbl mono peq" x="527.4000000000001" y="30" text-anchor="middle">T</text><text class="lbl mono peq" x="527.4000000000001" y="200" text-anchor="middle">T</text><text class="lbl mono peq" x="554" y="30" text-anchor="middle">U</text><text class="lbl mono peq" x="554" y="200" text-anchor="middle" data-s-cls="4:err">U</text><text class="lbl mono peq" x="580.6" y="30" text-anchor="middle">V</text><text class="lbl mono peq" x="580.6" y="200" text-anchor="middle">V</text><text class="lbl mono peq" x="607.2" y="30" text-anchor="middle">W</text><text class="lbl mono peq" x="607.2" y="200" text-anchor="middle" data-s-cls="4:err">W</text><text class="lbl mono peq" x="633.8000000000001" y="30" text-anchor="middle">X</text><text class="lbl mono peq" x="633.8000000000001" y="200" text-anchor="middle">X</text><text class="lbl mono peq" x="660.4000000000001" y="30" text-anchor="middle">Y</text><text class="lbl mono peq" x="660.4000000000001" y="200" text-anchor="middle" data-s-cls="4:err">Y</text><text class="lbl mono peq" x="687" y="30" text-anchor="middle">Z</text><text class="lbl mono peq" x="687" y="200" text-anchor="middle">Z</text><line class="edge hl" x1="22" y1="38" x2="101.80000000000001" y2="184" data-s="1"/><line class="edge" x1="48.6" y1="38" x2="155" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="75.2" y1="38" x2="208.20000000000002" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="101.80000000000001" y1="38" x2="261.4" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="128.4" y1="38" x2="314.6" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="155" y1="38" x2="367.8" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="181.60000000000002" y1="38" x2="421" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="208.20000000000002" y1="38" x2="474.20000000000005" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="234.8" y1="38" x2="527.4000000000001" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="261.4" y1="38" x2="580.6" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="288" y1="38" x2="633.8000000000001" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="314.6" y1="38" x2="687" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="341.20000000000005" y1="38" x2="48.6" y2="184" data-s="3" style="opacity:.55"/><line class="edge err" x1="367.8" y1="38" x2="101.80000000000001" y2="184" data-s="2"/><line class="edge" x1="394.40000000000003" y1="38" x2="155" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="421" y1="38" x2="208.20000000000002" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="447.6" y1="38" x2="261.4" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="474.20000000000005" y1="38" x2="314.6" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="500.8" y1="38" x2="367.8" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="527.4000000000001" y1="38" x2="421" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="554" y1="38" x2="474.20000000000005" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="580.6" y1="38" x2="527.4000000000001" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="607.2" y1="38" x2="580.6" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="633.8000000000001" y1="38" x2="633.8000000000001" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="660.4000000000001" y1="38" x2="687" y2="184" data-s="3" style="opacity:.55"/><line class="edge" x1="687" y1="38" x2="48.6" y2="184" data-s="3" style="opacity:.55"/></svg></figure>
<p class="mx-centro"><span data-s="1">A: 2 · 0 + 3 = 3 → D.</span> <span data-s="2">N: 2 · 13 + 3 = 29 = 1 · 26 + 3 → D. <b>Colisão!</b></span></p>
<p class="mx-centro" data-s="4">2M + 3 é sempre ímpar: as 13 letras de número par (A, C, E…) nunca aparecem no cifrado.</p>`,
          notas: `Passo 1: A vai para D. Passo 2: N também vai para D, e o Bob não sabe de qual veio. Passo 3: todas as flechas: cada letra cifrada ímpar recebe exatamente duas. Passo 4: as letras pares do contradomínio ficam sem flecha. A função não é injetora nem sobrejetora.`
        },
        {
          titulo: '7. Quais valores de a funcionam?',
          html: `<p class="mx-centro">Bijetora ⟺ mdc(a, 26) = 1</p>
<div class="fita mx-regua"><span class="cel" data-s-cls="2:err">0</span><span class="cel" data-s-cls="1:ok">1</span><span class="cel" data-s-cls="2:err">2</span><span class="cel" data-s-cls="1:ok">3</span><span class="cel" data-s-cls="2:err">4</span><span class="cel" data-s-cls="1:ok">5</span><span class="cel" data-s-cls="2:err">6</span><span class="cel" data-s-cls="1:ok">7</span><span class="cel" data-s-cls="2:err">8</span><span class="cel" data-s-cls="1:ok">9</span><span class="cel" data-s-cls="2:err">10</span><span class="cel" data-s-cls="1:ok">11</span><span class="cel" data-s-cls="2:err">12</span><span class="cel" data-s-cls="2:err">13</span><span class="cel" data-s-cls="2:err">14</span><span class="cel" data-s-cls="1:ok">15</span><span class="cel" data-s-cls="2:err">16</span><span class="cel" data-s-cls="1:ok">17</span><span class="cel" data-s-cls="2:err">18</span><span class="cel" data-s-cls="1:ok">19</span><span class="cel" data-s-cls="2:err">20</span><span class="cel" data-s-cls="1:ok">21</span><span class="cel" data-s-cls="2:err">22</span><span class="cel" data-s-cls="1:ok">23</span><span class="cel" data-s-cls="2:err">24</span><span class="cel" data-s-cls="1:ok">25</span></div>
<p class="mx-centro" data-s="1">Verdes: os ímpares diferentes de 13, que têm inverso módulo 26.</p>
<p class="mx-centro" data-s="2">Vermelhos: os pares (mdc ≥ 2) e o 13 (mdc = 13, mesmo sendo primo).</p>
<p class="mx-grande" data-s="3">12 valores de a × 26 valores de b = 312 chaves</p>`,
          notas: `O b só desloca, como na César: quem decide se há volta é o a. 312 chaves cabem numa força bruta instantânea, e a frequência continua aparecendo.`
        }
      ]
    },
    {
      id: 'mat-d-avalanche',
      titulo: 'Efeito avalanche: CASA × CASC no SHA-256',
      semana: 7,
      topico: 'Função de hash',
      descricao: `Um bit muda na entrada e os bits do resumo que mudaram acendem: 117 de 256, espalhados pelo resumo inteiro.`,
      css: `
.mx-regua { gap: 2px; }
.mx-regua .cel { min-width: 24px; height: auto; padding: 3px 3px; font-size: .9rem; line-height: 1.1; }
.mx-regua .cel small { display: block; font-size: .62rem; color: var(--muted); }
.mx-tab { margin: 8px auto; font-family: var(--mono); font-size: .92em; }
.mx-tab td, .mx-tab th { padding: 4px 10px; text-align: center; }
.mx-tab tr.hl td { background: var(--accent-bg); }
.mx-tab tr.err td { background: var(--err-bg); }
.mx-tab tr.ok td { background: var(--ok-bg); }
.mx-grande { font-size: 1.6rem; font-weight: 800; font-family: var(--mono); text-align: center; margin: 8px 0; }
.mx-centro { text-align: center; }

.mx-hex { gap: 2px; max-width: 700px; margin-left: auto; margin-right: auto; }
.mx-hex .cel { min-width: 17px; height: 26px; padding: 0 2px; font-size: .85rem; border-width: 1px; }
svg .mx-bit { fill: var(--surface2); stroke: var(--border); stroke-width: 1; }
svg .mx-bit.um { fill: var(--accent); stroke: var(--accent); }
svg .mx-bit.dif { fill: var(--err); stroke: var(--err); }
`,
      slides: [
        {
          titulo: '1. As entradas diferem em um único bit',
          html: `<p class="mx-centro">Em ASCII, cada letra é um byte (8 bits).</p>
<div data-s="1"><p class="mx-centro"><b>CASA</b></p><div class="fita"><span class="cel" style="min-width:auto">C <span class="peq muted">&nbsp;</span>01000011</span><span class="cel" style="min-width:auto">A <span class="peq muted">&nbsp;</span>01000001</span><span class="cel" style="min-width:auto">S <span class="peq muted">&nbsp;</span>01010011</span><span class="cel" style="min-width:auto">A <span class="peq muted">&nbsp;</span>010000<span data-s-cls="3:destaque">0</span>1</span></div></div>
<div data-s="2"><p class="mx-centro"><b>CASC</b></p><div class="fita"><span class="cel" style="min-width:auto">C <span class="peq muted">&nbsp;</span>01000011</span><span class="cel" style="min-width:auto">A <span class="peq muted">&nbsp;</span>01000001</span><span class="cel" style="min-width:auto">S <span class="peq muted">&nbsp;</span>01010011</span><span class="cel" style="min-width:auto">C <span class="peq muted">&nbsp;</span>010000<span data-s-cls="3:destaque">1</span>1</span></div></div>
<p class="mx-centro" data-s="3">A = 0100 0001 e C = 0100 0011: <b>1 bit de 32</b> mudou na entrada.</p>`,
          notas: `Antes de olhar os resumos, veja o tamanho da mudança na entrada: um único bit, o penúltimo do último byte. Um hash com efeito avalanche deve transformar essa mudança mínima numa mudança enorme e imprevisível na saída.`
        },
        {
          titulo: '2. Os resumos em hexadecimal (64 dígitos)',
          html: `<div data-s="1"><p class="mx-centro"><b>SHA-256(CASA)</b></p><div class="fita mx-hex"><span class="cel" data-s-cls="3:err">b</span><span class="cel" data-s-cls="3:err">2</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">b</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:err">5</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">4</span><span class="cel" data-s-cls="3:err">a</span><span class="cel" data-s-cls="3:err">6</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">d</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">c</span><span class="cel" data-s-cls="3:ok">0</span><span class="cel" data-s-cls="3:err">d</span><span class="cel" data-s-cls="3:err">c</span><span class="cel" data-s-cls="3:err">b</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:err">a</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">5</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">d</span><span class="cel" data-s-cls="3:err">3</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:ok">a</span><span class="cel" data-s-cls="3:err">d</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:ok">2</span><span class="cel" data-s-cls="3:err">a</span><span class="cel" data-s-cls="3:err">2</span><span class="cel" data-s-cls="3:err">d</span><span class="cel" data-s-cls="3:err">2</span><span class="cel" data-s-cls="3:err">5</span><span class="cel" data-s-cls="3:err">6</span><span class="cel" data-s-cls="3:ok">6</span><span class="cel" data-s-cls="3:err">f</span><span class="cel" data-s-cls="3:err">0</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">1</span><span class="cel" data-s-cls="3:err">b</span><span class="cel" data-s-cls="3:err">c</span><span class="cel" data-s-cls="3:err">5</span><span class="cel" data-s-cls="3:err">2</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:err">6</span><span class="cel" data-s-cls="3:err">d</span><span class="cel" data-s-cls="3:err">f</span><span class="cel" data-s-cls="3:err">6</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">f</span><span class="cel" data-s-cls="3:err">e</span><span class="cel" data-s-cls="3:ok">e</span><span class="cel" data-s-cls="3:err">c</span><span class="cel" data-s-cls="3:err">2</span><span class="cel" data-s-cls="3:err">5</span><span class="cel" data-s-cls="3:err">1</span><span class="cel" data-s-cls="3:err">a</span><span class="cel" data-s-cls="3:err">c</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:err">f</span><span class="cel" data-s-cls="3:err">c</span></div></div>
<div data-s="2"><p class="mx-centro"><b>SHA-256(CASC)</b></p><div class="fita mx-hex"><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">4</span><span class="cel" data-s-cls="3:err">c</span><span class="cel" data-s-cls="3:err">b</span><span class="cel" data-s-cls="3:err">b</span><span class="cel" data-s-cls="3:err">6</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">d</span><span class="cel" data-s-cls="3:err">6</span><span class="cel" data-s-cls="3:err">f</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:ok">0</span><span class="cel" data-s-cls="3:err">b</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">e</span><span class="cel" data-s-cls="3:err">4</span><span class="cel" data-s-cls="3:err">f</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">2</span><span class="cel" data-s-cls="3:err">1</span><span class="cel" data-s-cls="3:err">6</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:err">d</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:ok">a</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">1</span><span class="cel" data-s-cls="3:ok">2</span><span class="cel" data-s-cls="3:err">6</span><span class="cel" data-s-cls="3:err">c</span><span class="cel" data-s-cls="3:err">f</span><span class="cel" data-s-cls="3:err">b</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">1</span><span class="cel" data-s-cls="3:ok">6</span><span class="cel" data-s-cls="3:err">e</span><span class="cel" data-s-cls="3:err">d</span><span class="cel" data-s-cls="3:err">4</span><span class="cel" data-s-cls="3:err">2</span><span class="cel" data-s-cls="3:err">e</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">9</span><span class="cel" data-s-cls="3:err">4</span><span class="cel" data-s-cls="3:err">b</span><span class="cel" data-s-cls="3:err">f</span><span class="cel" data-s-cls="3:err">1</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">3</span><span class="cel" data-s-cls="3:err">8</span><span class="cel" data-s-cls="3:err">4</span><span class="cel" data-s-cls="3:ok">e</span><span class="cel" data-s-cls="3:err">7</span><span class="cel" data-s-cls="3:err">e</span><span class="cel" data-s-cls="3:err">a</span><span class="cel" data-s-cls="3:err">3</span><span class="cel" data-s-cls="3:err">2</span><span class="cel" data-s-cls="3:err">4</span><span class="cel" data-s-cls="3:err">5</span><span class="cel" data-s-cls="3:err">0</span><span class="cel" data-s-cls="3:err">0</span></div></div>
<p class="mx-centro" data-s="3">Vermelho: dígitos diferentes (59). Verde: iguais por acaso (5).</p>
<p class="mx-centro" data-s="4">Por acaso, cada dígito coincide com chance 1/16: esperaríamos 64/16 = 4 iguais.</p>`,
          notas: `256 bits viram 256/4 = 64 dígitos hexadecimais (cada dígito guarda 4 bits). Quase todos os dígitos mudaram; os poucos iguais são coincidência, como esperado de uma saída que parece sorteada.`
        },
        {
          titulo: '3. Os 256 bits, um por quadradinho',
          html: `<figure class="diagrama"><svg viewBox="0 0 760 240" role="img" aria-label="Os 256 bits do resumo em 8 linhas de 32"><text class="lbl" x="10" y="16" data-s="1" data-s-out="2">SHA-256(CASA): bits 1 em azul</text><text class="lbl" x="10" y="16" data-s="2" data-s-out="3">SHA-256(CASC): bits 1 em azul</text><text class="lbl err" x="10" y="16" data-s="3">em vermelho: os bits que mudaram</text><text class="lbl peq muted" x="10" y="42">w0</text><rect class="mx-bit" x="38" y="28" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="57" y="28" width="16" height="18" rx="3"/><rect class="mx-bit" x="76" y="28" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="95" y="28" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="114" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="133" y="28" width="16" height="18" rx="3"/><rect class="mx-bit" x="152" y="28" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="171" y="28" width="16" height="18" rx="3"/><rect class="mx-bit" x="190" y="28" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="209" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="228" y="28" width="16" height="18" rx="3"/><rect class="mx-bit" x="247" y="28" width="16" height="18" rx="3"/><rect class="mx-bit" x="266" y="28" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="285" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="304" y="28" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="323" y="28" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="342" y="28" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="361" y="28" width="16" height="18" rx="3"/><rect class="mx-bit" x="380" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="399" y="28" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="418" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="437" y="28" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="456" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="475" y="28" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="494" y="28" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="513" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="532" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="551" y="28" width="16" height="18" rx="3"/><rect class="mx-bit" x="570" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="589" y="28" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="608" y="28" width="16" height="18" rx="3"/><rect class="mx-bit" x="627" y="28" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><text class="lbl mono err" x="654" y="42" data-s="4">19</text><text class="lbl peq muted" x="10" y="67">w1</text><rect class="mx-bit" x="38" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="57" y="53" width="16" height="18" rx="3"/><rect class="mx-bit" x="76" y="53" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="95" y="53" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="114" y="53" width="16" height="18" rx="3"/><rect class="mx-bit" x="133" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="152" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="171" y="53" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="190" y="53" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="209" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="228" y="53" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="247" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="266" y="53" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="285" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="304" y="53" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="323" y="53" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="342" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="361" y="53" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="380" y="53" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="399" y="53" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="418" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="437" y="53" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="456" y="53" width="16" height="18" rx="3"/><rect class="mx-bit" x="475" y="53" width="16" height="18" rx="3"/><rect class="mx-bit" x="494" y="53" width="16" height="18" rx="3"/><rect class="mx-bit" x="513" y="53" width="16" height="18" rx="3"/><rect class="mx-bit" x="532" y="53" width="16" height="18" rx="3"/><rect class="mx-bit" x="551" y="53" width="16" height="18" rx="3"/><rect class="mx-bit" x="570" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="589" y="53" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="608" y="53" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="627" y="53" width="16" height="18" rx="3" data-s-cls="1:um"/><text class="lbl mono err" x="654" y="67" data-s="4">14</text><text class="lbl peq muted" x="10" y="92">w2</text><rect class="mx-bit" x="38" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="57" y="78" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="76" y="78" width="16" height="18" rx="3"/><rect class="mx-bit" x="95" y="78" width="16" height="18" rx="3"/><rect class="mx-bit" x="114" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="133" y="78" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="152" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="171" y="78" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="190" y="78" width="16" height="18" rx="3"/><rect class="mx-bit" x="209" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="228" y="78" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="247" y="78" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="266" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="285" y="78" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="304" y="78" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="323" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="342" y="78" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="361" y="78" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="380" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="399" y="78" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="418" y="78" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="437" y="78" width="16" height="18" rx="3"/><rect class="mx-bit" x="456" y="78" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="475" y="78" width="16" height="18" rx="3"/><rect class="mx-bit" x="494" y="78" width="16" height="18" rx="3"/><rect class="mx-bit" x="513" y="78" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="532" y="78" width="16" height="18" rx="3"/><rect class="mx-bit" x="551" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="570" y="78" width="16" height="18" rx="3"/><rect class="mx-bit" x="589" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="608" y="78" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="627" y="78" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><text class="lbl mono err" x="654" y="92" data-s="4">14</text><text class="lbl peq muted" x="10" y="117">w3</text><rect class="mx-bit" x="38" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="57" y="103" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="76" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="95" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="114" y="103" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="133" y="103" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="152" y="103" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="171" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="190" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="209" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="228" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="247" y="103" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="266" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="285" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="304" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="323" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="342" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="361" y="103" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="380" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="399" y="103" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="418" y="103" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="437" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="456" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="475" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="494" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="513" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="532" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="551" y="103" width="16" height="18" rx="3"/><rect class="mx-bit" x="570" y="103" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="589" y="103" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="608" y="103" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="627" y="103" width="16" height="18" rx="3"/><text class="lbl mono err" x="654" y="117" data-s="4">10</text><text class="lbl peq muted" x="10" y="142">w4</text><rect class="mx-bit" x="38" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="57" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="76" y="128" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="95" y="128" width="16" height="18" rx="3"/><rect class="mx-bit" x="114" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="133" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="152" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="171" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="190" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="209" y="128" width="16" height="18" rx="3"/><rect class="mx-bit" x="228" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="247" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="266" y="128" width="16" height="18" rx="3"/><rect class="mx-bit" x="285" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="304" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="323" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="342" y="128" width="16" height="18" rx="3"/><rect class="mx-bit" x="361" y="128" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="380" y="128" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="399" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="418" y="128" width="16" height="18" rx="3"/><rect class="mx-bit" x="437" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="456" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="475" y="128" width="16" height="18" rx="3"/><rect class="mx-bit" x="494" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="513" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="532" y="128" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="551" y="128" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="570" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="589" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="608" y="128" width="16" height="18" rx="3"/><rect class="mx-bit" x="627" y="128" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><text class="lbl mono err" x="654" y="142" data-s="4">14</text><text class="lbl peq muted" x="10" y="167">w5</text><rect class="mx-bit" x="38" y="153" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="57" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="76" y="153" width="16" height="18" rx="3"/><rect class="mx-bit" x="95" y="153" width="16" height="18" rx="3"/><rect class="mx-bit" x="114" y="153" width="16" height="18" rx="3"/><rect class="mx-bit" x="133" y="153" width="16" height="18" rx="3"/><rect class="mx-bit" x="152" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="171" y="153" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="190" y="153" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="209" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="228" y="153" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="247" y="153" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="266" y="153" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="285" y="153" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="304" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="323" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="342" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="361" y="153" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="380" y="153" width="16" height="18" rx="3"/><rect class="mx-bit" x="399" y="153" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="418" y="153" width="16" height="18" rx="3"/><rect class="mx-bit" x="437" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="456" y="153" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="475" y="153" width="16" height="18" rx="3"/><rect class="mx-bit" x="494" y="153" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="513" y="153" width="16" height="18" rx="3"/><rect class="mx-bit" x="532" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="551" y="153" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="570" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="589" y="153" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="608" y="153" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="627" y="153" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><text class="lbl mono err" x="654" y="167" data-s="4">16</text><text class="lbl peq muted" x="10" y="192">w6</text><rect class="mx-bit" x="38" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="57" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="76" y="178" width="16" height="18" rx="3"/><rect class="mx-bit" x="95" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="114" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="133" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="152" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="171" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="190" y="178" width="16" height="18" rx="3"/><rect class="mx-bit" x="209" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="228" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="247" y="178" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="266" y="178" width="16" height="18" rx="3"/><rect class="mx-bit" x="285" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="304" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="323" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="342" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="361" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="380" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="399" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="418" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="437" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="456" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="475" y="178" width="16" height="18" rx="3"/><rect class="mx-bit" x="494" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="513" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="532" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="551" y="178" width="16" height="18" rx="3"/><rect class="mx-bit" x="570" y="178" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="589" y="178" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="608" y="178" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="627" y="178" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><text class="lbl mono err" x="654" y="192" data-s="4">13</text><text class="lbl peq muted" x="10" y="217">w7</text><rect class="mx-bit" x="38" y="203" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="57" y="203" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="76" y="203" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="95" y="203" width="16" height="18" rx="3"/><rect class="mx-bit" x="114" y="203" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="133" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="152" y="203" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="171" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="190" y="203" width="16" height="18" rx="3"/><rect class="mx-bit" x="209" y="203" width="16" height="18" rx="3"/><rect class="mx-bit" x="228" y="203" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="247" y="203" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="266" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="285" y="203" width="16" height="18" rx="3"/><rect class="mx-bit" x="304" y="203" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="323" y="203" width="16" height="18" rx="3"/><rect class="mx-bit" x="342" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="361" y="203" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="380" y="203" width="16" height="18" rx="3"/><rect class="mx-bit" x="399" y="203" width="16" height="18" rx="3"/><rect class="mx-bit" x="418" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="437" y="203" width="16" height="18" rx="3" data-s-cls="2:um 3:dif"/><rect class="mx-bit" x="456" y="203" width="16" height="18" rx="3"/><rect class="mx-bit" x="475" y="203" width="16" height="18" rx="3" data-s-cls="1:um"/><rect class="mx-bit" x="494" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="513" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="532" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="551" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="570" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="589" y="203" width="16" height="18" rx="3" data-s-cls="1:um 2:-um 3:dif"/><rect class="mx-bit" x="608" y="203" width="16" height="18" rx="3"/><rect class="mx-bit" x="627" y="203" width="16" height="18" rx="3"/><text class="lbl mono err" x="654" y="217" data-s="4">17</text><text class="lbl mono err" x="586" y="236" data-s="5">total: 117 de 256</text></svg></figure>`,
          notas: `Passo 1: os bits 1 do resumo de CASA. Passo 2: os quadradinhos trocam para os bits de CASC. Passo 3: em vermelho, os bits que mudaram. Passo 4: quantos mudaram em cada palavra de 32 bits. Passo 5: o total, 117 de 256, perto da metade (128) e espalhados por todas as linhas, não só no fim.`
        },
        {
          titulo: '4. Por que isso importa',
          html: `<div class="cols">
<div data-s="1"><p><b>Hash de brinquedo</b> (soma mod 10)</p><p class="mono">CASA: 2 + 0 + 18 + 0 = 20 → 0<br>CASC: 2 + 0 + 18 + 2 = 22 → 2</p><p>A mudança na saída é <b>previsível</b>: dá para ajustar a mensagem e acertar o resumo que quiser.</p></div>
<div data-s="2"><p><b>SHA-256</b></p><p class="mono">117 de 256 bits mudaram (≈ 46%)</p><p>Ninguém consegue prever quais bits vão mudar. Procurar uma mensagem com um resumo dado vira <b>tentativa e erro</b>: 2<sup>255</sup> testes em média.</p></div>
</div>
<p class="mx-centro" data-s="3"><span class="pill hl">avalanche</span> mudar 1 bit na entrada muda cerca de metade dos bits do resumo.</p>
<p class="mx-centro" data-s="4"><span class="pill err">mas</span> avalanche não impede o invasor de trocar o arquivo <b>e</b> o resumo publicado: sem chave ou referência confiável, ele só recalcula.</p>`,
          notas: `A avalanche é o que transforma o hash numa "caixa-preta" para quem ataca: sem padrão para explorar, sobra a busca genérica. Ela não resolve o problema da autenticação: isso é a pergunta 2.3 (MAC e HMAC).`
        }
      ]
    },
    {
      id: 'mat-d-aniversario',
      titulo: 'Paradoxo do aniversário: os pares crescem depressa',
      semana: 7,
      topico: 'Ataques e aniversário',
      descricao: `Pessoas entram, os pares q(q − 1)/2 se multiplicam e a chance de repetição passa de 50% em 23 (valores conferidos em node).`,
      css: `
.mx-regua { gap: 2px; }
.mx-regua .cel { min-width: 24px; height: auto; padding: 3px 3px; font-size: .9rem; line-height: 1.1; }
.mx-regua .cel small { display: block; font-size: .62rem; color: var(--muted); }
.mx-tab { margin: 8px auto; font-family: var(--mono); font-size: .92em; }
.mx-tab td, .mx-tab th { padding: 4px 10px; text-align: center; }
.mx-tab tr.hl td { background: var(--accent-bg); }
.mx-tab tr.err td { background: var(--err-bg); }
.mx-tab tr.ok td { background: var(--ok-bg); }
.mx-grande { font-size: 1.6rem; font-weight: 800; font-family: var(--mono); text-align: center; margin: 8px 0; }
.mx-centro { text-align: center; }
`,
      slides: [
        {
          titulo: '1. Cada pessoa nova se compara com todas as anteriores',
          html: `<figure class="diagrama"><svg viewBox="0 0 720 260" role="img" aria-label="Pessoas entrando e os pares entre elas"><line class="edge hl" x1="360" y1="30" x2="455.3" y2="80" data-s="1"/><line class="edge hl" x1="360" y1="30" x2="455.3" y2="180" data-s="2"/><line class="edge hl" x1="455.3" y1="80" x2="455.3" y2="180" data-s="2"/><line class="edge hl" x1="360" y1="30" x2="360" y2="230" data-s="3"/><line class="edge hl" x1="455.3" y1="80" x2="360" y2="230" data-s="3"/><line class="edge hl" x1="455.3" y1="180" x2="360" y2="230" data-s="3"/><line class="edge hl" x1="360" y1="30" x2="264.7" y2="180" data-s="4"/><line class="edge hl" x1="455.3" y1="80" x2="264.7" y2="180" data-s="4"/><line class="edge hl" x1="455.3" y1="180" x2="264.7" y2="180" data-s="4"/><line class="edge hl" x1="360" y1="230" x2="264.7" y2="180" data-s="4"/><line class="edge hl" x1="360" y1="30" x2="264.7" y2="80" data-s="5"/><line class="edge hl" x1="455.3" y1="80" x2="264.7" y2="80" data-s="5"/><line class="edge hl" x1="455.3" y1="180" x2="264.7" y2="80" data-s="5"/><line class="edge hl" x1="360" y1="230" x2="264.7" y2="80" data-s="5"/><line class="edge hl" x1="264.7" y1="180" x2="264.7" y2="80" data-s="5"/><g data-s="1"><circle class="node" cx="360" cy="30" r="18"/><text class="lbl" x="360" y="35" text-anchor="middle">1</text></g><g data-s="1"><circle class="node" cx="455.3" cy="80" r="18"/><text class="lbl" x="455.3" y="85" text-anchor="middle">2</text></g><g data-s="2"><circle class="node" cx="455.3" cy="180" r="18"/><text class="lbl" x="455.3" y="185" text-anchor="middle">3</text></g><g data-s="3"><circle class="node" cx="360" cy="230" r="18"/><text class="lbl" x="360" y="235" text-anchor="middle">4</text></g><g data-s="4"><circle class="node" cx="264.7" cy="180" r="18"/><text class="lbl" x="264.7" y="185" text-anchor="middle">5</text></g><g data-s="5"><circle class="node" cx="264.7" cy="80" r="18"/><text class="lbl" x="264.7" y="85" text-anchor="middle">6</text></g><text class="lbl" x="20" y="40" data-s="1" data-s-out="2">q = 2 pessoas</text><text class="lbl hl" x="20" y="66" data-s="1" data-s-out="2">1 pares</text><text class="lbl" x="20" y="40" data-s="2" data-s-out="3">q = 3 pessoas</text><text class="lbl hl" x="20" y="66" data-s="2" data-s-out="3">3 pares</text><text class="lbl peq muted" x="20" y="90" data-s="2" data-s-out="3">a pessoa 3 faz 2 pares novos</text><text class="lbl" x="20" y="40" data-s="3" data-s-out="4">q = 4 pessoas</text><text class="lbl hl" x="20" y="66" data-s="3" data-s-out="4">6 pares</text><text class="lbl peq muted" x="20" y="90" data-s="3" data-s-out="4">a pessoa 4 faz 3 pares novos</text><text class="lbl" x="20" y="40" data-s="4" data-s-out="5">q = 5 pessoas</text><text class="lbl hl" x="20" y="66" data-s="4" data-s-out="5">10 pares</text><text class="lbl peq muted" x="20" y="90" data-s="4" data-s-out="5">a pessoa 5 faz 4 pares novos</text><text class="lbl" x="20" y="40" data-s="5">q = 6 pessoas</text><text class="lbl hl" x="20" y="66" data-s="5">15 pares</text><text class="lbl peq muted" x="20" y="90" data-s="5">a pessoa 6 faz 5 pares novos</text></svg></figure><p class="mx-centro" data-s="5">pares = q(q − 1)/2: com 6 pessoas, 15 pares.</p>`,
          notas: `A pessoa 2 forma 1 par; a 3 forma 2 pares novos; a 4, três… O número de pares é 1 + 2 + ⋯ + (q − 1) = q(q − 1)/2. Na colisão de hash é igual: cada mensagem nova pode colidir com qualquer anterior.`
        },
        {
          titulo: '2. Pessoas crescem devagar, pares crescem rápido',
          html: `<figure class="diagrama"><svg viewBox="0 0 720 260" role="img" aria-label="Número de pares cresce como q ao quadrado"><line class="edge" x1="60" y1="220" x2="700" y2="220"/><g data-s="1"><rect class="node hl" x="80" y="215.86206896551724" width="60" height="4.137931034482759" rx="4"/><text class="lbl mono" x="110" y="209.86206896551724" text-anchor="middle">10</text><text class="lbl" x="110" y="242" text-anchor="middle">q = 5</text></g><g data-s="2"><rect class="node hl" x="180" y="201.3793103448276" width="60" height="18.620689655172413" rx="4"/><text class="lbl mono" x="210" y="195.3793103448276" text-anchor="middle">45</text><text class="lbl" x="210" y="242" text-anchor="middle">q = 10</text></g><g data-s="3"><rect class="node hl" x="280" y="176.55172413793105" width="60" height="43.44827586206897" rx="4"/><text class="lbl mono" x="310" y="170.55172413793105" text-anchor="middle">105</text><text class="lbl" x="310" y="242" text-anchor="middle">q = 15</text></g><g data-s="4"><rect class="node hl" x="380" y="141.3793103448276" width="60" height="78.62068965517241" rx="4"/><text class="lbl mono" x="410" y="135.3793103448276" text-anchor="middle">190</text><text class="lbl" x="410" y="242" text-anchor="middle">q = 20</text></g><g data-s="5"><rect class="node warn" x="480" y="115.3103448275862" width="60" height="104.6896551724138" rx="4"/><text class="lbl mono" x="510" y="109.3103448275862" text-anchor="middle">253</text><text class="lbl" x="510" y="242" text-anchor="middle">q = 23</text></g><g data-s="6"><rect class="node hl" x="580" y="40" width="60" height="180" rx="4"/><text class="lbl mono" x="610" y="34" text-anchor="middle">435</text><text class="lbl" x="610" y="242" text-anchor="middle">q = 30</text></g></svg></figure><p class="mx-centro" data-s="5">23 pessoas = 23 · 22 / 2 = <b>253 pares</b>, cada um com chance 1/365 de coincidir.</p>`,
          notas: `De 10 para 20 pessoas (o dobro), os pares vão de 45 para 190 (mais que o quádruplo). É esse crescimento quadrático que faz a colisão aparecer cedo. Erro comum: esquecer de dividir por 2 (23 · 22 = 506 conta cada par duas vezes).`
        },
        {
          titulo: '3. A conta exata: multiplicar as chances de fugir',
          html: `<div class="tabela-rolavel"><table class="mx-tab"><tr><th>q</th><th>fator novo</th><th>Pr[sem repetição]</th><th>Pr[repetição]</th></tr><tr data-s="1"><td>1</td><td>365/365</td><td>1,0000</td><td>0,0000</td></tr><tr data-s="2"><td>2</td><td>× 364/365</td><td>0,9973</td><td>0,0027</td></tr><tr data-s="3"><td>3</td><td>× 363/365</td><td>0,9918</td><td>0,0082</td></tr><tr data-s="4"><td>4</td><td>× 362/365</td><td>0,9836</td><td>0,0164</td></tr><tr data-s="5"><td>5</td><td>× 361/365</td><td>0,9729</td><td>0,0271</td></tr><tr data-s="6"><td>⋮</td><td>⋮</td><td>⋮</td><td>⋮</td></tr><tr data-s="7" data-s-cls="7:err"><td>22</td><td>× 344/365</td><td>0,5243</td><td>0,4757</td></tr><tr data-s="8" data-s-cls="8:ok"><td>23</td><td>× 343/365</td><td>0,4927</td><td>0,5073</td></tr></table></div>`,
          notas: `A 2ª pessoa foge da 1ª com 364/365; a 3ª foge das duas com 363/365, e assim por diante. O produto é a chance de NÃO haver repetição; a resposta é o complemento. Em 22 pessoas ainda faltava um pouco (0,4757); em 23 passa de metade (0,5073).`
        },
        {
          titulo: '4. A curva passa de 50% em q = 23',
          html: `<figure class="diagrama"><svg viewBox="0 0 720 270" role="img" aria-label="Probabilidade de repetição em função de q"><line class="edge" x1="60" y1="230" x2="700" y2="230"/><line class="edge" x1="60" y1="30" x2="60" y2="230"/><text class="lbl peq muted" x="54" y="34" text-anchor="end">100%</text><text class="lbl peq muted" x="54" y="234" text-anchor="end">0</text><line class="edge warn" x1="60" y1="130" x2="700" y2="130" stroke-dasharray="6 5" data-s="1" style="stroke:var(--warn)"/><text class="lbl peq warn" x="696" y="124" text-anchor="end" data-s="1">50%</text><g data-s="2"><rect class="node hl" x="107.5" y="224.57288526004132" width="10" height="5.4"/><text class="lbl peq" x="112.5" y="248" text-anchor="middle">5</text><text class="lbl peq mono" x="112.5" y="218.57288526004132" text-anchor="middle">0,027</text></g><g data-s="3"><rect class="node hl" x="160" y="206.61036445778447" width="10" height="23.4"/><text class="lbl peq" x="165" y="248" text-anchor="middle">10</text></g><g data-s="4"><rect class="node hl" x="212.5" y="179.41973604726272" width="10" height="50.6"/><text class="lbl peq" x="217.5" y="248" text-anchor="middle">15</text><text class="lbl peq mono" x="217.5" y="173.41973604726272" text-anchor="middle">0,253</text></g><g data-s="5"><rect class="node hl" x="265" y="147.71232328388396" width="10" height="82.3"/><text class="lbl peq" x="270" y="248" text-anchor="middle">20</text></g><g data-s="6"><rect class="node hl" x="286" y="134.86093846748994" width="10" height="95.1" data-s-cls="13:err"/><text class="lbl peq" x="291" y="248" text-anchor="middle">22</text><text class="lbl peq mono" x="283" y="128.86093846748994" text-anchor="end">0,476</text></g><g data-s="7"><rect class="node hl" x="296.5" y="128.54055313520286" width="10" height="101.5" data-s-cls="13:ok"/><text class="lbl peq" x="301.5" y="248" text-anchor="middle">23</text><text class="lbl peq mono" x="309.5" y="122.54055313520286" text-anchor="start">0,507</text></g><g data-s="8"><rect class="node hl" x="317.5" y="116.2600592061072" width="10" height="113.7"/><text class="lbl peq" x="322.5" y="248" text-anchor="middle">25</text></g><g data-s="9"><rect class="node hl" x="370" y="88.73675145614624" width="10" height="141.3"/><text class="lbl peq" x="375" y="248" text-anchor="middle">30</text><text class="lbl peq mono" x="375" y="82.73675145614624" text-anchor="middle">0,706</text></g><g data-s="10"><rect class="node hl" x="475" y="51.753638036410194" width="10" height="178.2"/><text class="lbl peq" x="480" y="248" text-anchor="middle">40</text></g><g data-s="11"><rect class="node hl" x="580" y="35.92528408440231" width="10" height="194.1"/><text class="lbl peq" x="585" y="248" text-anchor="middle">50</text></g><g data-s="12"><rect class="node hl" x="685" y="31.1754678269304" width="10" height="198.8"/><text class="lbl peq" x="690" y="248" text-anchor="middle">60</text><text class="lbl peq mono" x="690" y="25.1754678269304" text-anchor="middle">0,994</text></g><text class="lbl peq muted" x="380" y="266" text-anchor="middle">q (pessoas)</text></svg></figure><p class="mx-centro" data-s="13">22 pessoas: 0,476 (vermelho). 23 pessoas: 0,507 (verde). Com 60, 0,994.</p>`,
          notas: `Cada barra é a chance de pelo menos uma repetição com q pessoas. A linha tracejada marca 50%. Com 57 pessoas a chance já passa de 99%, embora a certeza (casa dos pombos) só venha com 366.`
        },
        {
          titulo: '5. De aniversários para resumos de n bits',
          html: `<div class="cols">
<div data-s="1"><p><b>Resumo de 4 bits</b> (N = 16)</p><p class="mono">q = 3: 1 − 16·15·14/16³ ≈ 0,18<br>q = 4: ≈ 0,33<br>q = 5: ≈ 0,50</p><p>Com √16 = 4 a 5 mensagens, a colisão já é provável.</p></div>
<div data-s="2"><p><b>Regra geral</b></p><p>A colisão aparece quando q(q − 1)/2 ≈ N, ou seja, q ≈ √N = √(2<sup>n</sup>) = <b>2<sup>n/2</sup></b>.</p></div>
</div>
<div class="tabela-rolavel" data-s="3"><table class="mx-tab"><tr><th>ataque</th><th>custo genérico</th><th>SHA-256</th></tr>
<tr><td>pré-imagem (alvo fixo)</td><td>2<sup>n−1</sup> em média</td><td>2<sup>255</sup></td></tr>
<tr><td>colisão (nenhum alvo)</td><td>2<sup>n/2</sup></td><td>2<sup>128</sup></td></tr></table></div>
<p class="mx-centro" data-s="4">Segurança de s bits contra colisão pede resumo de n = 2s bits.</p>`,
          notas: `É por isso que um resumo de 256 bits dá "só" 128 bits de segurança contra colisão. Na prova: metade (2^(n−1)) é a pré-imagem; raiz (2^(n/2)) é a colisão.`
        }
      ]
    },
    {
      id: 'mat-d-rsa',
      titulo: 'RSA passo a passo com p = 5 e q = 11',
      semana: 10,
      topico: 'RSA',
      descricao: `Gerar as chaves, achar d pelo Euclides estendido, cifrar e decifrar com exponenciação rápida e assinar um resumo. Tudo cabe à mão.`,
      css: `
.mx-regua { gap: 2px; }
.mx-regua .cel { min-width: 24px; height: auto; padding: 3px 3px; font-size: .9rem; line-height: 1.1; }
.mx-regua .cel small { display: block; font-size: .62rem; color: var(--muted); }
.mx-tab { margin: 8px auto; font-family: var(--mono); font-size: .92em; }
.mx-tab td, .mx-tab th { padding: 4px 10px; text-align: center; }
.mx-tab tr.hl td { background: var(--accent-bg); }
.mx-tab tr.err td { background: var(--err-bg); }
.mx-tab tr.ok td { background: var(--ok-bg); }
.mx-grande { font-size: 1.6rem; font-weight: 800; font-family: var(--mono); text-align: center; margin: 8px 0; }
.mx-centro { text-align: center; }
`,
      slides: [
        {
          titulo: '1. Dois primos, n e φ(n)',
          html: `<p class="mx-grande"><span data-s="1">p = 5</span>   <span data-s="1">q = 11</span></p>
<p class="mx-grande" data-s="2">n = p · q = 55 <span class="pill ok">público</span></p>
<p class="mx-grande" data-s="3">φ(n) = (p − 1)(q − 1) = 4 · 10 = 40 <span class="pill err">secreto</span></p>
<p class="mx-centro" data-s="4">φ(55) conta os números de 1 a 55 coprimos com 55: tira os 11 múltiplos de 5 e os 5 de 11, e devolve o 55 contado duas vezes: 55 − 11 − 5 + 1 = 40.</p>`,
          notas: `Os primos são o segredo de fábrica. n vai para a chave pública; φ(n) só pode ser calculado por quem conhece p e q. Atenção: φ(n) não é n − 1 nem p + q.`
        },
        {
          titulo: '2. Escolher e com mdc(e, 40) = 1',
          html: `<div class="fita"><span class="cel" style="height:auto;padding:4px 8px" data-s-cls="2:err">e = 2<br><small>mdc 2</small></span><span class="cel" style="height:auto;padding:4px 8px" data-s-cls="1:ok">e = 3<br><small>mdc 1</small></span><span class="cel" style="height:auto;padding:4px 8px" data-s-cls="2:err">e = 4<br><small>mdc 4</small></span><span class="cel" style="height:auto;padding:4px 8px" data-s-cls="2:err">e = 5<br><small>mdc 5</small></span><span class="cel" style="height:auto;padding:4px 8px" data-s-cls="2:err">e = 6<br><small>mdc 2</small></span><span class="cel" style="height:auto;padding:4px 8px" data-s-cls="1:ok 3:hl">e = 7<br><small>mdc 1</small></span><span class="cel" style="height:auto;padding:4px 8px" data-s-cls="2:err">e = 8<br><small>mdc 8</small></span><span class="cel" style="height:auto;padding:4px 8px" data-s-cls="1:ok">e = 9<br><small>mdc 1</small></span></div>
<p class="mx-centro" data-s="1">Verdes: 3, 7 e 9 servem (coprimos com 40).</p>
<p class="mx-centro" data-s="2">Vermelhos: 2, 4, 5, 6, 8 dividem algo de 40 = 2³ · 5. Como φ é par, e nunca é par.</p>
<p class="mx-centro" data-s="3">Escolhemos <b>e = 7</b>: (e, n) = (7, 55) é a chave pública.</p>`,
          notas: `A condição é a mesma da cifra afim da semana 6: e só tem inverso módulo φ(n) se mdc(e, φ(n)) = 1. Escolhemos 7 (e não 3) para o Euclides estendido ter mais linhas.`
        },
        {
          titulo: '3. d = 7⁻¹ mod 40 pelo Euclides estendido',
          html: `<div class="tabela-rolavel"><table class="mx-tab"><tr><th>q</th><th>r</th><th>t</th><th>conta</th></tr><tr data-s="1"><td>—</td><td>40</td><td>0</td><td>início</td></tr><tr data-s="1"><td>—</td><td>7</td><td>1</td><td>início</td></tr><tr data-s="2"><td>5</td><td>5</td><td>−5</td><td>40 = 5 · 7 + 5;  0 − 5 · 1 = −5</td></tr><tr data-s="3"><td>1</td><td>2</td><td>6</td><td>7 = 1 · 5 + 2;  1 − 1 · (−5) = 6</td></tr><tr data-s="4" data-s-cls="4:hl"><td>2</td><td>1</td><td>−17</td><td>5 = 2 · 2 + 1;  −5 − 2 · 6 = −17</td></tr></table></div>
<p class="mx-centro" data-s="5">r = 1 ⇒ o t dessa linha é o inverso: −17 = (−1) · 40 + 23 ⇒ <b>d = 23</b></p>
<p class="mx-centro" data-s="6">Confira: 7 · 23 = 161 = 4 · 40 + 1 ✓</p>`,
          notas: `Em cada linha, r novo = r anterior − q · r atual, e o mesmo com t. Invariante: r ≡ t · 7 (mod 40). Quando r chega a 1, t é o inverso. Deu negativo? Reduza com o resto nunca negativo.`
        },
        {
          titulo: '4. As chaves',
          html: `<div class="cols">
<div data-s="1" class="mx-centro"><span class="pill ok">pública</span><p class="mx-grande">(e, n) = (7, 55)</p><p>vai para todo mundo</p></div>
<div data-s="2" class="mx-centro"><span class="pill err">privada</span><p class="mx-grande">d = 23</p><p>fica só com o Bob</p></div>
</div>
<p class="mx-centro" data-s="3">p = 5, q = 11 e φ = 40 são descartados (ou guardados em segredo): quem os tiver recalcula d.</p>`,
          notas: `Agora qualquer um pode cifrar para o Bob usando (7, 55), e só o Bob decifra com 23.`
        },
        {
          titulo: '5. Cifrar m = 8: c = 8⁷ mod 55',
          html: `<p class="mx-centro">7 = 4 + 2 + 1. Tabela de quadrados sucessivos (reduzindo mod 55):</p>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>potência</th><th>conta</th><th>mod 55</th></tr><tr data-s="1"><td>8<sup>1</sup></td><td>—</td><td>8</td></tr><tr data-s="2"><td>8<sup>2</sup></td><td>8² = 64 = 1 · 55 + 9</td><td>9</td></tr><tr data-s="3"><td>8<sup>4</sup></td><td>9² = 81 = 1 · 55 + 26</td><td>26</td></tr></table></div>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>multiplica 8⁴ · 8² · 8¹</th></tr><tr data-s="4"><td>26 · 9 = 234 = 4 · 55 + 14 → 14</td></tr><tr data-s="5"><td>14 · 8 = 112 = 2 · 55 + 2 → 2</td></tr></table></div>
<p class="mx-grande" data-s="6">c = 2</p>`,
          notas: `Nunca se calcula 8⁷ inteiro: cada quadrado é reduzido mod 55 antes do próximo. Depois multiplicam-se só as potências que somam 7 (4 + 2 + 1), reduzindo a cada produto.`
        },
        {
          titulo: '6. Decifrar c = 2: m = 2²³ mod 55',
          html: `<p class="mx-centro">23 = 16 + 4 + 2 + 1</p>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>potência</th><th>conta</th><th>mod 55</th></tr><tr data-s="1"><td>2<sup>1</sup></td><td>—</td><td>2</td></tr><tr data-s="2"><td>2<sup>2</sup></td><td>2² = 4</td><td>4</td></tr><tr data-s="3"><td>2<sup>4</sup></td><td>4² = 16</td><td>16</td></tr><tr data-s="4"><td>2<sup>8</sup></td><td>16² = 256 = 4 · 55 + 36</td><td>36</td></tr><tr data-s="5"><td>2<sup>16</sup></td><td>36² = 1296 = 23 · 55 + 31</td><td>31</td></tr></table></div>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>multiplica 2¹⁶ · 2⁴ · 2² · 2¹</th></tr><tr data-s="6"><td>31 · 16 = 496 = 9 · 55 + 1 → 1</td></tr><tr data-s="7"><td>1 · 4 = 4 → 4</td></tr><tr data-s="8"><td>4 · 2 = 8 → 8</td></tr></table></div>
<p class="mx-grande" data-s="9">m = 8 ✓  a mensagem voltou</p>`,
          notas: `Com o expoente 23 = 10111 em binário, bastam 4 quadrados e 3 produtos. Funciona porque 7 · 23 = 1 + 4 · 40 e, pelo teorema de Euler, m^40 ≡ 1 (mod 55) para m coprimo com 55.`
        },
        {
          titulo: '7. Assinar um resumo: s = H(M)ᵈ mod n',
          html: `<p class="mx-centro">O Bob assina uma mensagem com resumo H(M) = 4, usando a <b>privada</b> d = 23.</p>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>potência</th><th>mod 55</th></tr><tr data-s="1"><td>4<sup>1</sup></td><td>4</td></tr><tr data-s="1"><td>4<sup>2</sup></td><td>16</td></tr><tr data-s="1"><td>4<sup>4</sup></td><td>36</td></tr><tr data-s="1"><td>4<sup>8</sup></td><td>31</td></tr><tr data-s="1"><td>4<sup>16</sup></td><td>26</td></tr></table></div>
<div class="tabela-rolavel"><table class="mx-tab"><tr><th>multiplica 4¹⁶ · 4⁴ · 4² · 4¹</th></tr><tr data-s="2"><td>26 · 36 = 936 = 17 · 55 + 1 → 1</td></tr><tr data-s="3"><td>1 · 16 = 16 → 16</td></tr><tr data-s="4"><td>16 · 4 = 64 = 1 · 55 + 9 → 9</td></tr></table></div>
<p class="mx-grande" data-s="5">s = 9</p>
<p class="mx-centro" data-s="6">Qualquer um verifica com a <b>pública</b>: 9⁷ mod 55 → 16 · 26 = 416 = 7 · 55 + 31 → 31;  31 · 9 = 279 = 5 · 55 + 4 → 4 ⇒ <b>4 = H(M)</b> ✓</p>`,
          notas: `Assinatura inverte o uso das chaves: assina-se com a privada e confere-se com a pública. Só o dono de d produz s, por isso há irretratabilidade (o HMAC, com chave compartilhada, não tem). A assinatura não esconde nada: qualquer um "abre" s e vê o resumo.`
        },
        {
          titulo: '8. O que a Eve vê, e por que n real é enorme',
          html: `<p class="mx-centro" data-s="1">A Eve vê (e, n) = (7, 55) e c = 2.</p>
<p class="mx-centro" data-s="2">Fatora: 55 = 5 · 11 (testar 2, 3, 5 até √55 ≈ 7,4).</p>
<p class="mx-centro" data-s="3">φ = 40 ⇒ d = 7⁻¹ mod 40 = 23 ⇒ lê tudo.</p>
<p class="mx-grande" data-s="4">n real: 2048 bits (≈ 617 algarismos)</p>
<p class="mx-centro" data-s="5">Multiplicar p · q é rápido; fatorar n não tem algoritmo eficiente conhecido. A segurança do RSA está aí.</p>`,
          notas: `Com números de brinquedo o RSA é quebrado de cabeça, de propósito: dá para conferir toda conta. A estrutura é a mesma com primos de centenas de algarismos; só a fatoração deixa de ser viável.`
        }
      ]
    },
    {
      id: 'mat-d-cadeia-hmac',
      titulo: 'Cadeia de brinquedo, extensão de comprimento e HMAC de brinquedo',
      semana: 7,
      topico: 'MAC e HMAC',
      descricao: `f(h, m) = (3h + m) mod 10 com IV = 0: o estado anda bloco a bloco, o Mallory continua a cadeia de H(K ∥ M) e o HMAC (K1 = 4, K2 = 6) fecha a porta.`,
      css: `
.mx-regua { gap: 2px; }
.mx-regua .cel { min-width: 24px; height: auto; padding: 3px 3px; font-size: .9rem; line-height: 1.1; }
.mx-regua .cel small { display: block; font-size: .62rem; color: var(--muted); }
.mx-tab { margin: 8px auto; font-family: var(--mono); font-size: .92em; }
.mx-tab td, .mx-tab th { padding: 4px 10px; text-align: center; }
.mx-tab tr.hl td { background: var(--accent-bg); }
.mx-tab tr.err td { background: var(--err-bg); }
.mx-tab tr.ok td { background: var(--ok-bg); }
.mx-grande { font-size: 1.6rem; font-weight: 800; font-family: var(--mono); text-align: center; margin: 8px 0; }
.mx-centro { text-align: center; }
`,
      slides: [
        {
          titulo: '1. A cadeia lê um bloco por vez',
          html: `<p class="mx-centro">h<sub>0</sub> = IV = 0,  h<sub>i</sub> = f(h<sub>i−1</sub>, m<sub>i</sub>) = (3h<sub>i−1</sub> + m<sub>i</sub>) mod 10,  H(M) = último estado</p>
<figure class="diagrama"><svg viewBox="0 0 560 175" role="img" aria-label="Cadeia da mensagem 381"><rect class="node warn" x="8" y="82" width="56" height="40" rx="8"/><text class="lbl mono" x="36" y="108" text-anchor="middle">0</text><text class="lbl peq muted" x="36" y="140" text-anchor="middle">IV</text><g data-s="1"><text class="lbl mono" x="130" y="22" text-anchor="middle">m1 = 3</text><line class="edge" x1="130" y1="30" x2="130" y2="78" marker-end="url(#seta)"/><line class="edge" x1="66" y1="102" x2="102" y2="102" marker-end="url(#seta)"/><rect class="node hl" x="104" y="80" width="52" height="44" rx="8"/><text class="lbl" x="130" y="108" text-anchor="middle">f</text><line class="edge" x1="156" y1="102" x2="184" y2="102" marker-end="url(#seta)"/><rect class="node" x="186" y="84" width="36" height="36" rx="6"/><text class="lbl mono" x="204" y="108" text-anchor="middle">3</text><text class="lbl peq mono muted" x="150" y="160" text-anchor="middle">3 · 0 + 3 = 3 → 3</text></g><g data-s="2"><text class="lbl mono" x="280" y="22" text-anchor="middle">m2 = 8</text><line class="edge" x1="280" y1="30" x2="280" y2="78" marker-end="url(#seta)"/><line class="edge" x1="216" y1="102" x2="252" y2="102" marker-end="url(#seta)"/><rect class="node hl" x="254" y="80" width="52" height="44" rx="8"/><text class="lbl" x="280" y="108" text-anchor="middle">f</text><line class="edge" x1="306" y1="102" x2="334" y2="102" marker-end="url(#seta)"/><rect class="node" x="336" y="84" width="36" height="36" rx="6"/><text class="lbl mono" x="354" y="108" text-anchor="middle">7</text><text class="lbl peq mono muted" x="300" y="160" text-anchor="middle">3 · 3 + 8 = 17 = 1 · 10 + 7 → 7</text></g><g data-s="3"><text class="lbl mono" x="430" y="22" text-anchor="middle">m3 = 1</text><line class="edge" x1="430" y1="30" x2="430" y2="78" marker-end="url(#seta)"/><line class="edge" x1="366" y1="102" x2="402" y2="102" marker-end="url(#seta)"/><rect class="node hl" x="404" y="80" width="52" height="44" rx="8"/><text class="lbl" x="430" y="108" text-anchor="middle">f</text><line class="edge" x1="456" y1="102" x2="484" y2="102" marker-end="url(#seta)"/><rect class="node ok" x="486" y="84" width="36" height="36" rx="6"/><text class="lbl mono" x="504" y="108" text-anchor="middle">2</text><text class="lbl peq mono muted" x="450" y="160" text-anchor="middle">3 · 7 + 1 = 22 = 2 · 10 + 2 → 2</text></g></svg></figure>
<p class="mx-grande" data-s="4">H(381) = 2</p>`,
          notas: `Cada passo multiplica o estado anterior por 3, soma o bloco e guarda o resto por 10. O resumo é o último estado. Quem só soma os blocos (3 + 8 + 1 = 12 → 2) acerta aqui por coincidência; teste com 254: a cadeia dá 7, a soma dá 1.`
        },
        {
          titulo: '2. A ordem importa, mas ainda há colisões',
          html: `<div class="tabela-rolavel"><table class="mx-tab"><tr><th>mensagem</th><th>estados</th><th>resumo</th></tr><tr data-s="1"><td>12</td><td>0 → 1 → 5</td><td>5</td></tr><tr data-s="2"><td>21</td><td>0 → 2 → 7</td><td>7</td></tr><tr data-s="3" data-s-cls="5:err"><td>13</td><td>0 → 1 → 6</td><td>6</td></tr><tr data-s="4" data-s-cls="5:err"><td>20</td><td>0 → 2 → 6</td><td>6</td></tr></table></div>
<p class="mx-centro" data-s="2">12 e 21 dão resumos diferentes: diferente do hash de soma, a cadeia vê a ordem.</p>
<p class="mx-centro" data-s="5">13 e 20 colidem: 100 mensagens de dois dígitos para 10 resumos. Casa dos pombos.</p>`,
          notas: `A multiplicação por 3 faz a posição de cada bloco pesar diferente. Mesmo assim a função não é injetora; nenhuma função de hash é.`
        },
        {
          titulo: '3. H(K ∥ M): o Mallory continua a cadeia',
          html: `<p class="mx-centro">A forma ingênua publica o último estado de K ∥ M. Suponha que ele seja 6.</p>
<figure class="diagrama"><svg viewBox="0 0 560 175" role="img" aria-label="Extensão: do estado 6 com o bloco 5"><rect class="node warn" x="8" y="82" width="56" height="40" rx="8"/><text class="lbl mono" x="36" y="108" text-anchor="middle">6</text><text class="lbl peq muted" x="36" y="140" text-anchor="middle">publicado</text><g data-s="2"><text class="lbl mono" x="130" y="22" text-anchor="middle">bloco novo = 5</text><line class="edge" x1="130" y1="30" x2="130" y2="78" marker-end="url(#seta)"/><line class="edge" x1="66" y1="102" x2="102" y2="102" marker-end="url(#seta)"/><rect class="node hl" x="104" y="80" width="52" height="44" rx="8"/><text class="lbl" x="130" y="108" text-anchor="middle">f</text><line class="edge" x1="156" y1="102" x2="184" y2="102" marker-end="url(#seta)"/><rect class="node ok" x="186" y="84" width="36" height="36" rx="6"/><text class="lbl mono" x="204" y="108" text-anchor="middle">3</text><text class="lbl peq mono muted" x="150" y="160" text-anchor="middle">3 · 6 + 5 = 23 = 2 · 10 + 3 → 3</text></g></svg></figure>
<p class="mx-centro" data-s="1">O Mallory não conhece K, mas conhece o estado final: 6.</p>
<p class="mx-grande" data-s="3">resumo de K ∥ M ∥ 5 = 3, sem a chave</p>`,
          notas: `Como o resumo publicado é o estado da cadeia, ele serve de IV para continuar: f(6, 5) = 3 · 6 + 5 = 23 = 2 · 10 + 3. Esse é o ataque de extensão de comprimento.`
        },
        {
          titulo: '4. HMAC(K, 25) = H(K₂ ∥ H(K₁ ∥ 25)), K₁ = 4, K₂ = 6',
          html: `<p class="mx-centro" data-s="1"><b>Passada interna:</b> H(4 2 5)</p>
<figure class="diagrama" data-s="1"><svg viewBox="0 0 560 175" role="img" aria-label="Passada interna"><rect class="node warn" x="8" y="82" width="56" height="40" rx="8"/><text class="lbl mono" x="36" y="108" text-anchor="middle">0</text><text class="lbl peq muted" x="36" y="140" text-anchor="middle">IV</text><g data-s="1"><text class="lbl mono" x="130" y="22" text-anchor="middle">K₁ = 4</text><line class="edge" x1="130" y1="30" x2="130" y2="78" marker-end="url(#seta)"/><line class="edge" x1="66" y1="102" x2="102" y2="102" marker-end="url(#seta)"/><rect class="node hl" x="104" y="80" width="52" height="44" rx="8"/><text class="lbl" x="130" y="108" text-anchor="middle">f</text><line class="edge" x1="156" y1="102" x2="184" y2="102" marker-end="url(#seta)"/><rect class="node" x="186" y="84" width="36" height="36" rx="6"/><text class="lbl mono" x="204" y="108" text-anchor="middle">4</text><text class="lbl peq mono muted" x="150" y="160" text-anchor="middle">3 · 0 + 4 = 4 → 4</text></g><g data-s="2"><text class="lbl mono" x="280" y="22" text-anchor="middle">m₁ = 2</text><line class="edge" x1="280" y1="30" x2="280" y2="78" marker-end="url(#seta)"/><line class="edge" x1="216" y1="102" x2="252" y2="102" marker-end="url(#seta)"/><rect class="node hl" x="254" y="80" width="52" height="44" rx="8"/><text class="lbl" x="280" y="108" text-anchor="middle">f</text><line class="edge" x1="306" y1="102" x2="334" y2="102" marker-end="url(#seta)"/><rect class="node" x="336" y="84" width="36" height="36" rx="6"/><text class="lbl mono" x="354" y="108" text-anchor="middle">4</text><text class="lbl peq mono muted" x="300" y="160" text-anchor="middle">3 · 4 + 2 = 14 = 1 · 10 + 4 → 4</text></g><g data-s="3"><text class="lbl mono" x="430" y="22" text-anchor="middle">m₂ = 5</text><line class="edge" x1="430" y1="30" x2="430" y2="78" marker-end="url(#seta)"/><line class="edge" x1="366" y1="102" x2="402" y2="102" marker-end="url(#seta)"/><rect class="node hl" x="404" y="80" width="52" height="44" rx="8"/><text class="lbl" x="430" y="108" text-anchor="middle">f</text><line class="edge" x1="456" y1="102" x2="484" y2="102" marker-end="url(#seta)"/><rect class="node ok err" x="486" y="84" width="36" height="36" rx="6"/><text class="lbl mono" x="504" y="108" text-anchor="middle">7</text><text class="lbl peq mono muted" x="450" y="160" text-anchor="middle">3 · 4 + 5 = 17 = 1 · 10 + 7 → 7</text></g></svg></figure>
<p class="mx-centro" data-s="4">resumo interno = 7, <b>nunca publicado</b></p>
<p class="mx-centro" data-s="5"><b>Passada externa:</b> H(6 7):  3 · 0 + 6 = 6 → 6;  3 · 6 + 7 = 25 = 2 · 10 + 5 → 5</p>
<p class="mx-grande" data-s="6">etiqueta = 5</p>`,
          notas: `A primeira passada mistura K1 com a mensagem. O resultado (7) é escondido dentro de uma segunda passada com K2. Como o Mallory só vê a etiqueta 5, que não é o estado da cadeia interna, ele não tem por onde continuar.`
        },
        {
          titulo: '5. O Mallory troca 25 por 31 e mantém a etiqueta',
          html: `<div class="tabela-rolavel"><table class="mx-tab"><tr><th>passo</th><th>conta</th><th>estado</th></tr><tr data-s="1"><td>interno H(4 3 1)</td><td>3 · 0 + 4 = 4 → 4; 3 · 4 + 3 = 15 = 1 · 10 + 5 → 5; 3 · 5 + 1 = 16 = 1 · 10 + 6 → 6</td><td>6</td></tr><tr data-s="2"><td>externo H(6 6)</td><td>3 · 0 + 6 = 6 → 6; 3 · 6 + 6 = 24 = 2 · 10 + 4 → 4</td><td>4</td></tr></table></div>
<p class="mx-grande" data-s="3">etiqueta certa de 31: 4 ≠ 5 que chegou ⇒ Bob <span class="pill err">rejeita</span></p>
<p class="mx-centro" data-s="4">O HMAC ainda tem colisões (HMAC(K, 18) = 5 também), mas sem K o Mallory não sabe qual mensagem tem etiqueta 5.</p>
<p class="mx-centro" data-s="5"><span class="pill">lembre</span> HMAC: integridade e autenticação. Não dá sigilo (31 viaja legível) nem irretratabilidade (o Bob também calcula a etiqueta).</p>`,
          notas: `Para o Bob, conferir é recalcular a etiqueta com a chave e comparar. A troca é detectada porque a etiqueta depende da mensagem e da chave.`
        }
      ]
    }
  ],
  questoes: [
    {
      id: 'mat-q01',
      semana: 6,
      topico: 'Modelo e serviços de segurança',
      dificuldade: 'fácil',
      formato: 'multipla',
      enunciado: `<p>No projeto TAPI, a IDE da terapeuta envia pela rede Wi-Fi da clínica a rotina compilada "meia → calça → camisa → blusa" para o módulo de controle. Dois atacantes estão no caminho:</p>
<ul><li><b>Eve</b> grava os pacotes e, mais tarde, lê a rotina do paciente;</li><li><b>Mallory</b> intercepta os pacotes e troca a ordem de "meia" e "calça" antes de eles chegarem ao dispositivo.</li></ul>
<p>Qual serviço de segurança cada um ataca, e de que tipo é cada ataque?</p>`,
      alternativas: [
        `Os dois atacam só a confidencialidade; cifrar a rotina resolve os dois problemas.`,
        `Eve: confidencialidade, ataque passivo. Mallory: integridade, ataque ativo.`,
        `Eve: integridade, ataque passivo. Mallory: confidencialidade, ataque ativo.`,
        `Eve: confidencialidade, ataque ativo. Mallory: integridade, ataque passivo.`,
        `Eve: autenticação, ataque passivo. Mallory: irretratabilidade, ataque ativo.`
      ],
      correta: 1,
      comentarios: [
        `Cifrar dá sigilo, mas não detecta alteração: Mallory poderia trocar blocos cifrados. Para integridade é preciso hash com chave (MAC/HMAC) ou assinatura.`,
        `Correta. Eve só escuta e lê (ataque passivo contra o sigilo); Mallory altera o conteúdo (ataque ativo contra a integridade).`,
        `Trocou os serviços: ler o conteúdo fere o sigilo, e não a integridade; mudar a ordem fere a integridade, e não o sigilo.`,
        `Inverteu os tipos de ataque. Passivo é quem só observa (Eve); ativo é quem modifica (Mallory).`,
        `Autenticação é "veio de quem diz?" e irretratabilidade é "o autor pode negar?". Nenhum dos dois é o que está em jogo aqui.`
      ],
      comentario: `Eve = escuta = sigilo (passivo). Mallory = mexe = integridade/autenticação (ativo). Os quatro serviços são independentes.`
    },
    {
      id: 'mat-q02',
      semana: 6,
      topico: 'Aritmética modular',
      dificuldade: 'média',
      formato: 'codigo',
      enunciado: `<p>Um estudante implementou a decriptação da César em JavaScript, usando a régua A = 0, …, Z = 25:</p>
<pre><code>const L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function decifra(c, k) {
  return [...c].map(ch =&gt; L[(L.indexOf(ch) - k) % 26]).join('');
}
console.log(decifra('CHEUD', 3));</code></pre>
<p>Sabendo que, em JavaScript, <code>a % n</code> devolve o resto com o sinal de a, e que <code>join('')</code> transforma <code>undefined</code> em texto vazio, o que o programa imprime e como corrigi-lo?</p>`,
      alternativas: [
        `O programa para com erro de execução, porque o índice −1 está fora da string.`,
        `Imprime "EBRA". A correção é Math.abs(L.indexOf(ch) − k) % 26, que elimina o sinal negativo.`,
        `Imprime "undefinedEBRA", pois o join escreve a palavra undefined no lugar da letra que faltou.`,
        `Imprime "EBRA". Em JavaScript, (2 − 3) % 26 vale −1 e L[−1] é undefined. A correção é ((L.indexOf(ch) − k) % 26 + 26) % 26, que dá o resto nunca negativo.`,
        `Imprime "ZEBRA": o operador % já calcula o mod da aula, e o código está correto.`
      ],
      correta: 3,
      comentarios: [
        `Acessar string ou vetor com índice fora do intervalo em JavaScript devolve undefined, sem lançar erro.`,
        `O diagnóstico está certo, mas a correção não: |−1| = 1 daria B, e não Z. Tirar o sinal não é o mesmo que somar o módulo.`,
        `O join converte undefined (e null) em texto vazio, e não na palavra "undefined"; o enunciado até avisa isso.`,
        `Correta. C = 2 e 2 − 3 = −1. O mod da aula dá −1 = (−1) · 26 + 25 → Z, mas o % do JavaScript devolve −1, a letra some e sobra "EBRA". Somar 26 antes do segundo % garante 0 ≤ r &lt; 26.`,
        `Só seria verdade se o % devolvesse sempre resto entre 0 e 25. Com dividendo negativo, ele devolve resto negativo.`
      ],
      comentario: `O resto do algoritmo da divisão nunca é negativo: −1 mod 26 = 25. Em C, Java e JavaScript, use ((a % n) + n) % n.`
    },
    {
      id: 'mat-q03',
      semana: 6,
      topico: 'Funções',
      dificuldade: 'média',
      formato: 'vf-soma',
      enunciado: `<p>Considere funções de Z<sub>26</sub> em Z<sub>26</sub> (exceto no item 08). Some os números das afirmações verdadeiras.</p>
<p>(01) f(M) = 3M mod 26 é bijetora, porque mdc(3, 26) = 1.</p>
<p>(02) g(M) = M² mod 26 é injetora, pois cada M tem um único quadrado.</p>
<p>(04) Existem 26! bijeções de Z<sub>26</sub> em Z<sub>26</sub>, e a cifra de César usa 26 delas.</p>
<p>(08) h : {1, 2, 3, 4} → {a, b}, com h(1) = h(3) = a e h(2) = h(4) = b, é sobrejetora e, por isso, tem inversa.</p>`,
      alternativas: ['1', '4', '5', '7', '13'],
      correta: 2,
      comentarios: [
        `Esqueceu o item 04: a monoalfabética usa qualquer das 26! bijeções, e a César usa só as 26 que somam K.`,
        `Esqueceu o item 01: com mdc(3, 26) = 1, o 3 tem inverso (3 · 9 = 27 = 1 · 26 + 1) e a multiplicação tem volta.`,
        `Correta: 01 + 04 = 5. O 02 é falso (1² = 1 e 25² = 625 = 24 · 26 + 1) e o 08 é falso (h não é injetora: h(1) = h(3)).`,
        `Incluiu o 02. "Cada M tem um único quadrado" é a definição de função, não de injetora: duas entradas (1 e 25) dão a mesma saída.`,
        `Incluiu o 08. Ser sobrejetora não basta: só a bijetora tem inversa, e h leva 1 e 3 ao mesmo a.`
      ],
      comentario: `Para funções de um conjunto finito nele mesmo, basta uma colisão para provar que não é bijetora.`
    },
    {
      id: 'mat-q04',
      semana: 6,
      topico: 'César e criptoanálise',
      dificuldade: 'fácil',
      formato: 'multipla',
      enunciado: `<p>Eve intercepta um texto cifrado com a César em que a letra mais frequente é <b>K</b>. Supondo que K veio de A (a letra mais comum do português), ela acha a chave e decripta a palavra <b>MKCK</b>. Use a régua A = 0, …, Z = 25.</p><p>Qual texto claro ela obtém?</p>`,
      alternativas: [
        'CASA',
        'CAIA',
        'CARA',
        'WUMU',
        'Nenhum: com 26! chaves possíveis, ela não consegue achar a chave.'
      ],
      correta: 0,
      comentarios: [
        `Correta. K = 10 − 0 = 10. M: 12 − 10 = 2 (C); K: 0 (A); C: 2 − 10 = −8 = (−1) · 26 + 18 → S; K: A.`,
        `Largou o sinal: tratou −8 como 8 (I). O resto nunca é negativo: −8 mod 26 = 18.`,
        `Somou 25 em vez de 26 ao −8 e chegou a 17 (R). Uma palavra que "parece certa" não prova que a conta está certa.`,
        'Cifrou de novo (somou 10) em vez de decriptar (subtrair 10).',
        `A César tem só 26 chaves; 26! é a monoalfabética geral. E a frequência entrega a chave mesmo na monoalfabética.`
      ],
      comentario: `Frequência: o cifrado mais comum vem do claro mais comum. Depois, D(K, C) = (C − K) mod 26 com resto nunca negativo.`
    },
    {
      id: 'mat-q05',
      semana: 6,
      topico: 'César e criptoanálise',
      dificuldade: 'média',
      formato: 'assercao-razao',
      enunciado: `<p>Avalie as asserções a seguir e a relação proposta entre elas.</p>
<p>I. A cifra monoalfabética, com 26! ≈ 4 · 10<sup>26</sup> chaves, resiste à criptoanálise de quem só tem um texto cifrado longo em português.</p>
<p><b>PORQUE</b></p>
<p>II. Uma busca exaustiva que teste, em média, metade das chaves, a 10<sup>9</sup> testes por segundo, levaria cerca de 6 · 10<sup>9</sup> anos.</p>`,
      correta: 3,
      comentarios: [
        `I é falsa: a substituição fixa preserva a frequência das letras, e a análise de frequência (Al-Kindi) quebra a cifra sem testar chaves.`,
        `I é falsa. A II é verdadeira, mas só descreve a força bruta, que não é o único ataque.`,
        'Está ao contrário: a I é a falsa e a II é a verdadeira.',
        `Correta. II: 2 · 10<sup>26</sup> / 10<sup>9</sup> = 2 · 10<sup>17</sup> s ≈ 6,3 · 10<sup>9</sup> anos (Stallings). I: falsa, porque a frequência vaza. Espaço de chaves grande é necessário, mas não suficiente.`,
        'A II é verdadeira: é a conta da Tabela 3.5 do Stallings usada na aula.'
      ],
      comentario: `Pergunta da aula: "por que mais chaves que estrelas não garante segurança?". Resposta: a estrutura (frequência) vaza.`
    },
    {
      id: 'mat-q06',
      semana: 6,
      topico: 'Inverso e mdc',
      dificuldade: 'fácil',
      formato: 'multipla',
      enunciado: `<p>Bob vai decriptar uma cifra afim com a = 9 módulo 26 e precisa de 9<sup>−1</sup> mod 26, o número x tal que 9 · x ≡ 1 (mod 26).</p><p>Quanto vale 9<sup>−1</sup> mod 26?</p>`,
      alternativas: ['17', 'Não existe, porque 9 não é primo.', '23', '1/9 ≈ 0,11', '3'],
      correta: 4,
      comentarios: [
        `17 é o inverso aditivo (9 + 17 = 26 ≡ 0), e não o multiplicativo: 9 · 17 = 153 = 5 · 26 + 23.`,
        `O inverso existe se e só se mdc(9, 26) = 1, e isso vale (9 = 3², 26 = 2 · 13). Ser primo não é a condição.`,
        '23 ≡ −3: 9 · 23 = 207 = 7 · 26 + 25, que é −1, e não 1. Erro de sinal.',
        `Em Z<sub>26</sub> não há frações: o "inverso" é um inteiro de 0 a 25 cujo produto deixa resto 1.`,
        'Correta. 9 · 3 = 27 = 1 · 26 + 1: resto 1.'
      ],
      comentario: 'a⁻¹ mod n existe ⟺ mdc(a, n) = 1. Confira sempre multiplicando.'
    },
    {
      id: 'mat-q07',
      semana: 6,
      topico: 'Inverso e mdc',
      dificuldade: 'média',
      formato: 'multipla',
      enunciado: `<p>Um colega quer usar uma cifra afim num alfabeto estendido de 91 símbolos, E(M) = (35M + b) mod 91. Antes, ele calcula mdc(91, 35) pelo algoritmo de Euclides, trocando o par (a, b) por (b, a mod b).</p><p>Qual é o mdc e o que ele conclui?</p>`,
      alternativas: [
        'mdc = 14; 35 não tem inverso módulo 91.',
        'mdc = 7; 35 não tem inverso módulo 91, e a cifra não é bijetora.',
        'mdc = 1; 35 tem inverso módulo 91, e a cifra é bijetora.',
        'mdc = 7; como 7 é primo, 35 tem inverso módulo 91.',
        'mdc = 21; 35 não tem inverso módulo 91.'
      ],
      correta: 1,
      comentarios: [
        `Parou um passo antes: 14 ainda não divide 21. O último resto não nulo é 7.`,
        `Correta. 91 = 2 · 35 + 21 → (35, 21); 35 = 1 · 21 + 14 → (21, 14); 21 = 1 · 14 + 7 → (14, 7); 14 = 2 · 7 + 0 → (7, 0). mdc = 7 ≠ 1: sem inverso, há colisões (35 · 13 = 455 = 5 · 91 ≡ 0).`,
        `O algoritmo para em (7, 0), e não em (1, 0). Com mdc 7, 35 e 91 não são coprimos (35 = 5 · 7, 91 = 7 · 13).`,
        `A condição é mdc = 1. O mdc ser primo não ajuda; é exatamente o caso do 13 módulo 26.`,
        'Parou no primeiro resto (21). O mdc é o último resto não nulo.'
      ],
      comentario: `mdc(a, b) = mdc(b, a mod b); pare quando b = 0. A saída é o a desse par.`
    },
    {
      id: 'mat-q08',
      semana: 6,
      topico: 'Cifra afim',
      dificuldade: 'difícil',
      formato: 'multipla',
      enunciado: `<p>Uma cifra afim usa K = (11, 4), isto é, E(K, M) = (11M + 4) mod 26. Bob recebe o texto cifrado <b>DO</b>. Dado: 11 · 19 = 209 = 8 · 26 + 1.</p><p>Qual é o texto claro? (Régua A = 0, …, Z = 25.)</p>`,
      alternativas: ['FG', 'LC', 'HI', 'BC', 'PG'],
      correta: 2,
      comentarios: [
        'Esqueceu de subtrair b: 3 · 19 = 57 = 2 · 26 + 5 → F.',
        'Cifrou de novo em vez de decriptar: 11 · 3 + 4 = 37 = 1 · 26 + 11 → L.',
        `Correta. 11⁻¹ = 19. D = 3: 3 − 4 = −1; −1 · 19 = −19 = (−1) · 26 + 7 → H. O = 14: 14 − 4 = 10; 10 · 19 = 190 = 7 · 26 + 8 → I. Confira: 11 · 7 + 4 = 81 = 3 · 26 + 3 = D.`,
        `Ordem errada: multiplicou por 19 e depois subtraiu 4 (3 · 19 − 4 = 53 = 2 · 26 + 1 → B). A volta desfaz na ordem contrária: primeiro subtrai, depois multiplica.`,
        `Multiplicou por a = 11 em vez de a⁻¹ = 19: (3 − 4) · 11 = −11 = (−1) · 26 + 15 → P.`
      ],
      comentario: `D(K, C) = a⁻¹ · (C − b) mod 26. Os distratores são os erros clássicos: ordem, a no lugar de a⁻¹, esquecer b, cifrar em vez de decriptar.`
    },
    {
      id: 'mat-q09',
      semana: 6,
      topico: 'Cifra afim',
      dificuldade: 'média',
      formato: 'vf-soma',
      enunciado: `<p>Sobre a cifra afim E(K, M) = (aM + b) mod 26, com K = (a, b), some os números das afirmações verdadeiras.</p>
<p>(01) A chave K = (13, 5) gera uma cifra bijetora, porque 13 é primo.</p>
<p>(02) Há 312 chaves que geram cifras afins bijetoras.</p>
<p>(04) Com a = 1, a cifra afim é a cifra de César com chave b.</p>
<p>(08) Como E = g ∘ f, com f(M) = aM e g(x) = x + b, a decriptação é D(C) = (a<sup>−1</sup>C − b) mod 26.</p>`,
      alternativas: ['2', '4', '6', '7', '14'],
      correta: 2,
      comentarios: [
        'Esqueceu o 04: com a = 1, E(M) = (M + b) mod 26, que é a César.',
        `Esqueceu o 02: 12 valores de a (ímpares diferentes de 13) vezes 26 de b dão 312.`,
        `Correta: 02 + 04 = 6. O 01 é falso (mdc(13, 26) = 13: E(0) = 5 e E(2) = 31 = 1 · 26 + 5) e o 08 inverte a ordem da volta.`,
        'Incluiu o 01. O que decide é mdc(a, 26) = 1, e não a ser primo.',
        `Incluiu o 08. A inversa de g ∘ f é f⁻¹ ∘ g⁻¹: primeiro subtrai b, depois multiplica por a⁻¹, D(C) = a⁻¹(C − b).`
      ],
      comentario: `Bijetora ⟺ mdc(a, 26) = 1; 12 · 26 = 312 chaves; a volta desfaz na ordem contrária.`
    },
    {
      id: 'mat-q10',
      semana: 6,
      topico: 'Cifra afim',
      dificuldade: 'difícil',
      formato: 'multipla',
      enunciado: `<p>Por engano, um sistema usou a "cifra afim" E(M) = (4M + 1) mod 26 para cifrar textos longos, com todas as letras de A a Z aparecendo no texto claro.</p><p>Quantas letras diferentes podem aparecer no texto cifrado?</p>`,
      alternativas: ['13', '26', '12', '2', '4'],
      correta: 0,
      comentarios: [
        `Correta. 4M + 1 é ímpar, e como 26 é par, o resto por 26 continua ímpar: só as 13 letras ímpares (B, D, F, …, Z) aparecem, cada uma vinda de duas letras claras (ex.: E(0) = 1 e E(13) = 53 = 2 · 26 + 1).`,
        `Seria verdade se a função fosse bijetora, mas mdc(4, 26) = 2: E(0) = E(13) = 1.`,
        `12 é o número de valores de a que dão bijeção (φ(26)), e não o tamanho da imagem desta função.`,
        `2 é o mdc(4, 26). Ele mostra que a função não é bijetora; a imagem tem 26/2 = 13 elementos.`,
        `O 4 é o valor de a, e não o número de saídas. 4M + 1 percorre todos os 13 ímpares quando M vai de 0 a 12.`
      ],
      comentario: `Com d = mdc(a, 26), a imagem de aM + b tem 26/d elementos, e cada saída recebe d entradas.`
    },
    {
      id: 'mat-q11',
      semana: 6,
      topico: 'Cifras clássicas avançadas',
      dificuldade: 'média',
      formato: 'afirmativas',
      enunciado: `<p>Sobre as cifras do apêndice da semana 6, avalie as afirmativas.</p>
<p>I. Na Vigenère com chave QUEIJO, duas letras iguais do texto claro separadas por exatamente 6 posições saem iguais no texto cifrado.</p>
<p>II. Reutilizar a chave do one-time pad em duas mensagens mantém a segurança incondicional, pois a chave continua aleatória.</p>
<p>III. Na cifra de Hill, a matriz-chave precisa ter determinante com mdc(det, 26) = 1 para que a decriptação exista.</p>
<p>IV. Na Vigenère, a contagem de frequência sobre o texto cifrado inteiro revela a chave diretamente, como na César.</p>
<p>É correto o que se afirma em:</p>`,
      alternativas: ['II e IV, apenas.', 'I, III e IV, apenas.', 'I, II e III, apenas.', 'I, apenas.', 'I e III, apenas.'],
      correta: 4,
      comentarios: [
        `II e IV são as falsas. Com a chave repetida, C₁ − C₂ = M₁ − M₂ e a chave some. E a Vigenère achata a frequência global.`,
        `A IV é falsa: misturando várias Césares, a frequência global fica achatada. É preciso achar o tamanho da chave (Kasiski) e analisar cada coluna separadamente.`,
        `A II é falsa: a segurança incondicional exige que a chave seja usada uma única vez.`,
        `Esqueceu a III: a volta usa K⁻¹, que só existe se o determinante tiver inverso módulo 26 (no exemplo, det = 11 e mdc(11, 26) = 1).`,
        `Correta. I: as duas letras caem sob a mesma letra da chave (6 é o tamanho de QUEIJO), como os dois O de POLVILHO. III: mesma condição da afim, agora no determinante.`
      ],
      comentario: `Vigenère vaza o ritmo da chave; one-time pad só é perfeito com chave de uso único; Hill precisa de matriz inversível módulo 26.`
    },
    {
      id: 'mat-q12',
      semana: 6,
      topico: 'Inverso e mdc',
      dificuldade: 'difícil',
      formato: 'multipla',
      enunciado: `<p>[Autoestudo: Euclides estendido] Para achar 11<sup>−1</sup> mod 30, um estudante monta a tabela com r<sub>novo</sub> = r<sub>i−1</sub> − q · r<sub>i</sub> e t<sub>novo</sub> = t<sub>i−1</sub> − q · t<sub>i</sub>, começando com (r, t) = (30, 0) e (11, 1):</p>
<div class="tabela-rolavel"><table><tr><th>q</th><th>r</th><th>t</th></tr>
<tr><td>—</td><td>30</td><td>0</td></tr><tr><td>—</td><td>11</td><td>1</td></tr>
<tr><td>2</td><td>8</td><td>−2</td></tr><tr><td>1</td><td>3</td><td>3</td></tr><tr><td>2</td><td>2</td><td>?</td></tr><tr><td>1</td><td>1</td><td>?</td></tr></table></div>
<p>Completando a tabela, qual é 11<sup>−1</sup> mod 30?</p>`,
      alternativas: ['3', 'Não existe, porque 30 não é primo.', '11', '19', '8'],
      correta: 2,
      comentarios: [
        '3 é o t da linha r = 3. O inverso é o t da linha em que r = 1.',
        `O módulo não precisa ser primo: basta mdc(11, 30) = 1, e a tabela chegou a r = 1.`,
        `Correta. Linha r = 2: t = −2 − 2 · 3 = −8. Linha r = 1: t = 3 − 1 · (−8) = 11. Confira: 11 · 11 = 121 = 4 · 30 + 1. O 11 é inverso de si mesmo módulo 30.`,
        `19 = 30 − 11 é o simétrico (−11). Errou o sinal ao subtrair −1 · (−8): menos com menos dá mais.`,
        `Pegou o |t| da linha r = 2 (−8), parando um passo antes de r = 1. Além disso, 11 · 8 = 88 = 2 · 30 + 28.`
      ],
      comentario: `Invariante da tabela: r ≡ t · a (mod n). Quando r = 1, t é o inverso (reduza se der negativo).`
    },
    {
      id: 'mat-q13',
      semana: 6,
      topico: 'Cifras clássicas avançadas',
      dificuldade: 'fácil',
      formato: 'multipla',
      enunciado: `<p>[Autoestudo: Enigma] Em Bletchley Park, os criptoanalistas tinham um <i>crib</i> (uma palavra provável no texto claro, como um cabeçalho de boletim do tempo) e precisavam descobrir em que posição do texto cifrado ele se encaixava.</p><p>Que propriedade da máquina Enigma permitia descartar posições sem testar nenhuma configuração de rotores?</p>`,
      alternativas: [
        `A Enigma tinha apenas 26 configurações, o que permitia testá-las todas à mão.`,
        `Cada letra era sempre cifrada na mesma letra, em qualquer posição, então o crib aparecia literalmente no cifrado.`,
        `O algoritmo da Enigma era secreto; ao capturar uma máquina, a chave do dia ficava conhecida.`,
        `Por causa do refletor, nenhuma letra era cifrada nela mesma; qualquer posição em que uma letra do crib coincidisse com a letra do cifrado embaixo dela era impossível.`,
        `Os rotores ficavam parados durante a mensagem, então a Enigma era uma monoalfabética e a frequência entregava a chave.`
      ],
      correta: 3,
      comentarios: [
        `O espaço de configurações (ordem e posição dos rotores, painel) era enorme; só os rotores já têm 26³ = 17 576 posições iniciais.`,
        `É o contrário: a substituição muda a cada letra, então o crib não aparece literalmente.`,
        `Capturar a máquina revela o algoritmo, não a chave do dia (rotores escolhidos, posições, painel). Pelo princípio de Kerckhoffs, só a chave deveria ser secreta.`,
        `Correta. O refletor manda a corrente de volta por outro caminho, então A nunca vira A. Essa falha estrutural reduzia muito as posições possíveis do crib.`,
        `Os rotores giravam a cada tecla (como um odômetro): a Enigma é polialfabética, e a frequência simples não funciona.`
      ],
      comentario: `Lição igual à da monoalfabética: espaço de chaves grande não basta quando a estrutura vaza informação.`
    }
  ]
};

// ===== Questões da semana 7 (hash e integridade), bloco 1 =====
window.DATA.matematica.questoes.push(
    {
      id: 'mat-q14', semana: 7, topico: 'Função de hash', dificuldade: 'fácil',
      formato: 'multipla',
      enunciado: `<p>O módulo de controle do TAPI guarda o SHA-224 de cada rotina compilada, um resumo de 224 bits mostrado em hexadecimal no painel da terapeuta. Na aula, trocar CASA por CASC mudou 117 dos 256 bits do SHA-256.</p><p>Quantos dígitos hexadecimais o painel mostra, e o que se espera se a terapeuta trocar uma única letra da rotina?</p>`,
      alternativas: [
        `56 dígitos; cerca de 112 bits do resumo mudam, espalhados pelo resumo inteiro.`,
        `28 dígitos; cerca de 112 bits do resumo mudam, espalhados pelo resumo inteiro.`,
        `56 dígitos; só os últimos dígitos mudam, porque só uma letra da rotina mudou.`,
        `56 dígitos; todos os 224 bits do resumo mudam.`,
        `112 dígitos; cerca de metade dos dígitos muda.`
      ],
      correta: 0,
      comentarios: [
        `Correta. Um dígito hexadecimal guarda 4 bits (16 = 2⁴): 224/4 = 56 dígitos. Pelo efeito avalanche, cerca de metade dos bits (≈ 112) muda, em qualquer posição.`,
        `Dividiu por 8: 224/8 = 28 é o número de bytes, e não de dígitos. Cada byte vira 2 dígitos hexadecimais.`,
        `É o contrário do efeito avalanche: a mudança se espalha pelo resumo inteiro, e não fica no fim.`,
        `Se todos os bits mudassem, o novo resumo seria o complemento do antigo, um padrão tão previsível quanto não mudar nada. O esperado é cerca de metade.`,
        `Dividiu os bits por 2. Cada dígito hexadecimal tem 4 bits, então são 56 dígitos.`
      ],
      comentario: `Bits/4 = dígitos hexadecimais; bits/8 = bytes. Avalanche: uma letra muda e cerca de metade dos bits do resumo muda.`
    },
    {
      id: 'mat-q15', semana: 7, topico: 'Paradoxo do aniversário', dificuldade: 'média',
      formato: 'multipla',
      enunciado: `<p>Um sistema de testes usa um resumo de só 4 bits (16 valores). Quatro arquivos recebem resumos ao acaso, todos os valores com a mesma chance.</p><p>Qual é, aproximadamente, a chance de haver pelo menos uma colisão?</p>`,
      alternativas: [
        `0,67`,
        `0,375`,
        `0,06`,
        `0,25`,
        `0,33`
      ],
      correta: 4,
      comentarios: [
        `Parou no produto: 16 · 15 · 14 · 13/16⁴ ≈ 0,667 é a chance de <b>não</b> colidir. Falta o complemento.`,
        `Somou as chances dos 6 pares (6 · 1/16 = 0,375). A soma conta duas vezes os casos com mais de uma colisão, por isso passa do valor exato.`,
        `1/16 ≈ 0,06 é a chance de um único par colidir. Com 4 arquivos há 4 · 3/2 = 6 pares.`,
        `4/16 confunde o número de arquivos com o de pares e não segue a conta do produto.`,
        `Correta. Pr[sem colisão] = (16 · 15 · 14 · 13)/16⁴ = 43 680/65 536 ≈ 0,667. Pr[colisão] = 1 − 0,667 ≈ 0,333.`
      ],
      comentario: `Mesma conta do apêndice (3 arquivos, 16 resumos, ≈ 0,18): o k-ésimo arquivo foge dos anteriores com chance (16 − k + 1)/16; o produto é a chance de não colidir.`
    },
    {
      id: 'mat-q16', semana: 7, topico: 'Custo dos ataques', dificuldade: 'difícil',
      formato: 'multipla',
      enunciado: `<p>Um equipamento antigo confere atualizações com um resumo de 80 bits. Um atacante calcula 2<sup>30</sup> resumos por segundo e usa a busca genérica. Use 2<sup>10</sup> s ≈ 17 min, 2<sup>49</sup> ≈ 5,6 · 10<sup>14</sup> e 1 ano ≈ 3,2 · 10<sup>7</sup> s.</p><p>Quanto tempo ele leva, em média, para achar uma colisão qualquer e para achar uma pré-imagem de um resumo dado?</p>`,
      alternativas: [
        `Colisão ≈ 17 min; pré-imagem ≈ 17 min.`,
        `Colisão ≈ 17 min; pré-imagem ≈ 1,8 · 10<sup>7</sup> anos.`,
        `Colisão ≈ 1,8 · 10<sup>7</sup> anos; pré-imagem ≈ 17 min.`,
        `Colisão ≈ 1,8 · 10<sup>7</sup> anos; pré-imagem ≈ 3,5 · 10<sup>7</sup> anos.`,
        `Colisão ≈ 8,5 min; pré-imagem ≈ 1,8 · 10<sup>7</sup> anos.`
      ],
      correta: 1,
      comentarios: [
        `Usou 2<sup>n/2</sup> também na pré-imagem. A raiz (paradoxo do aniversário) vale só para a colisão, em que cada arquivo novo se compara com todos os anteriores.`,
        `Correta. Colisão: 2<sup>80/2</sup> = 2<sup>40</sup> testes; 2<sup>40</sup>/2<sup>30</sup> = 2<sup>10</sup> s ≈ 17 min. Pré-imagem: 2<sup>80 − 1</sup> = 2<sup>79</sup> testes em média; 2<sup>79</sup>/2<sup>30</sup> = 2<sup>49</sup> s ≈ 5,6 · 10<sup>14</sup>/3,2 · 10<sup>7</sup> ≈ 1,8 · 10<sup>7</sup> anos.`,
        `Inverteu os ataques. A colisão, sem alvo fixo, é a mais barata.`,
        `Usou 2<sup>n−1</sup> (a média da pré-imagem) na colisão e 2<sup>n</sup> (o pior caso) na pré-imagem: 2<sup>n/2</sup> ≠ 2<sup>n</sup>/2.`,
        `Tirou mais uma metade da colisão (2<sup>39</sup>). O custo genérico da colisão já é 2<sup>n/2</sup>; não se divide de novo por 2.`
      ],
      comentario: `Colisão: 2^(n/2), divide-se o expoente. Pré-imagem: 2^(n−1) em média, divide-se o número. Com 80 bits, a colisão sai num café; a pré-imagem, nunca.`
    },
    {
      id: 'mat-q17', semana: 7, topico: 'Merkle–Damgård', dificuldade: 'média',
      formato: 'multipla',
      enunciado: `<p>Use a cadeia de brinquedo f(h, m) = (3h + m) mod 10, com IV = 0 e um dígito por bloco. Na lista, o resumo de 254 deu 7.</p><p>Qual das mensagens abaixo forma uma colisão com 254?</p>`,
      alternativas: [
        `245`,
        `452`,
        `2540`,
        `054`,
        `160`
      ],
      correta: 4,
      comentarios: [
        `Os mesmos dígitos colidiriam no hash de brinquedo da soma, mas a cadeia vê a ordem: 2; 3 · 2 + 4 = 10 = 1 · 10 + 0 → 0; 3 · 0 + 5 = 5. Resumo 5.`,
        `Inverter a ordem muda o resumo: 4; 3 · 4 + 5 = 17 = 1 · 10 + 7 → 7; 3 · 7 + 2 = 23 = 2 · 10 + 3. Resumo 3.`,
        `Acrescentar um bloco continua a cadeia a partir de 7: 3 · 7 + 0 = 21 = 2 · 10 + 1. Resumo 1. O zero no fim não é neutro, porque o estado é multiplicado por 3.`,
        `O zero inicial é neutro (3 · 0 + 0 = 0), então 054 tem o mesmo resumo de 54: 5; 3 · 5 + 4 = 19 = 1 · 10 + 9. Resumo 9, e não 7.`,
        `Correta. 1; 3 · 1 + 6 = 9; 3 · 9 + 0 = 27 = 2 · 10 + 7. Resumo 7, igual ao de 254 (2; 3 · 2 + 5 = 11 = 1 · 10 + 1 → 1; 3 · 1 + 4 = 7).`
      ],
      comentario: `A cadeia multiplica o estado por 3 antes de somar o bloco: quem só soma os blocos erra. O item D mostra por que o preenchimento real inclui o tamanho da mensagem: sem ele, zeros à esquerda colidem de graça.`
    }
);

// ===== Questões da semana 7, bloco 2 =====
window.DATA.matematica.questoes.push(
    {
      id: 'mat-q18', semana: 7, topico: 'MAC e HMAC', dificuldade: 'média',
      formato: 'codigo',
      enunciado: `<p>Para a IDE do TAPI, um estudante implementou o HMAC de brinquedo da aula, HMAC(K, M) = H(K<sub>2</sub> ‖ H(K<sub>1</sub> ‖ M)), com a cadeia f(h, m) = (3h + m) mod 10 e IV = 0:</p>
<pre><code>function H(blocos) {            // cadeia de brinquedo, IV = 0
  let h = 0;
  for (const m of blocos) h = (3 * h + m) % 10;
  return h;
}
function hmac(K1, K2, M) {
  const interno = H([K1, ...M]);  // H(K1 ‖ M)
  return H([K2, interno]);        // H(K2 ‖ interno)
}
console.log(hmac(4, 6, [5, 8]));</code></pre>
<p>O que o programa imprime?</p>`,
      alternativas: [
        `9`,
        `3`,
        `7`,
        `1`,
        `17`
      ],
      correta: 2,
      comentarios: [
        `9 é o resumo interno H(4 5 8), que o HMAC nunca publica. Falta a segunda passada com K<sub>2</sub>.`,
        `Somou os blocos em vez de seguir a cadeia: 4 + 5 + 8 = 17 → 7 e 6 + 7 = 13 → 3. A cadeia multiplica o estado por 3.`,
        `Correta. Interno: 4; 3 · 4 + 5 = 17 = 1 · 10 + 7 → 7; 3 · 7 + 8 = 29 = 2 · 10 + 9 → 9. Externo: 6; 3 · 6 + 9 = 27 = 2 · 10 + 7 → 7.`,
        `Fez uma passada só, H(6 4 5 8): 6; 22 → 2; 11 → 1; 11 → 1. É outra construção, e não o HMAC do código.`,
        `Somou os blocos e esqueceu o resto por 10. O % 10 é aplicado a cada bloco, então o estado fica sempre entre 0 e 9.`
      ],
      comentario: `Mesma conta do HMAC(K, 25) = 5 da lista: primeiro H(K1 ‖ M), depois H(K2 ‖ interno). O valor interno fica escondido.`
    },
    {
      id: 'mat-q19', semana: 7, topico: 'MAC e HMAC', dificuldade: 'difícil',
      formato: 'assercao-razao',
      enunciado: `<p>Um sistema autentica mensagens com a forma ingênua MAC(K, M) = H(K ‖ M), em que H é a cadeia de brinquedo f(h, m) = (3h + m) mod 10, com IV = 0. A Alice publica M e o resumo 4. O Mallory não conhece K.</p>
<p>I. O Mallory consegue publicar a etiqueta correta da mensagem estendida K ‖ M ‖ 7 ‖ 3, que é 0.</p>
<p><b>PORQUE</b></p>
<p>II. Na cadeia de Merkle–Damgård, o resumo publicado é o último estado, e cada bloco novo só precisa desse estado para continuar a cadeia.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
      correta: 0,
      comentarios: [
        `Correta. Do estado 4: 3 · 4 + 7 = 19 = 1 · 10 + 9 → 9; 3 · 9 + 3 = 30 = 3 · 10 + 0 → 0. Ele não precisou de K, porque o resumo publicado é o estado de onde a cadeia continua (II explica I). É o ataque de extensão de comprimento.`,
        `II não é um fato solto: é exatamente o motivo pelo qual o Mallory continua a cadeia sem a chave.`,
        `II é verdadeira: H(M) = h<sub>k</sub>, o último estado, e h<sub>i</sub> = f(h<sub>i−1</sub>, m<sub>i</sub>) só depende do estado anterior e do bloco.`,
        `I é verdadeira. Quem acha que "sem a chave não dá" esquece que, na forma ingênua, a chave já está dentro do estado publicado.`,
        `As duas são verdadeiras. A conta de I dá 0, e II é a definição da cadeia.`
      ],
      comentario: `O HMAC evita a extensão com a segunda passada H(K2 ‖ ·): o resumo interno nunca é publicado, e a etiqueta publicada não serve de estado para continuar. No SHA-256 real, o preenchimento entra no meio da mensagem estendida, mas o ataque funciona do mesmo jeito.`
    },
    {
      id: 'mat-q20', semana: 7, topico: 'Senhas, sal e pepper', dificuldade: 'média',
      formato: 'assercao-razao',
      enunciado: `<p>O app do cuidador no TAPI entra com um PIN de 6 dígitos. O servidor guarda, para cada usuário, o par (sal, H(sal ‖ PIN)), com um sal aleatório por registro e um hash rápido (10<sup>9</sup> resumos por segundo). O banco vazou.</p>
<p>I. O sal impede que o atacante descubra o PIN de um usuário específico cujo registro ele tem em mãos.</p>
<p><b>PORQUE</b></p>
<p>II. O sal é secreto e fica guardado fora do banco de dados, longe do atacante.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
      correta: 4,
      comentarios: [
        `I e II são falsas. O sal não protege um registro isolado, e ele não é secreto.`,
        `I e II são falsas. Ver o comentário da alternativa E.`,
        `I é falsa: com o sal do registro, o atacante testa os 10<sup>6</sup> PINs em 10<sup>6</sup>/10<sup>9</sup> = 10<sup>−3</sup> s.`,
        `II é falsa: o sal é público e fica no banco, ao lado do resumo. O segredo guardado fora do banco é o pepper.`,
        `Correta. I é falsa: com o sal em mãos, testar as 10<sup>6</sup> candidatas leva 10<sup>−3</sup> s. O sal só obriga a refazer a conta para cada registro (U · D em vez de D). II é falsa: o sal é público e guardado ao lado do resumo.`
      ],
      comentario: `O sal multiplica o trabalho pelos registros e inutiliza tabelas pré-calculadas; não fortalece uma senha fraca. Para isso, derivação lenta (bcrypt, Argon2) e, se quiser, um pepper fora do banco.`
    },
    {
      id: 'mat-q21', semana: 7, topico: 'Custo dos ataques', dificuldade: 'fácil',
      formato: 'afirmativas',
      enunciado: `<p>Sobre colisões e os três ataques a uma função de hash, avalie as afirmativas.</p>
<p>I. Com resumos de 4 bits, 17 arquivos garantem pelo menos uma colisão.</p>
<p>II. A segunda pré-imagem é o ataque mais barato dos três, porque a mensagem M já vem dada ao atacante.</p>
<p>III. No SHA-256, a busca genérica por uma colisão custa cerca de 2<sup>128</sup> cálculos, e a busca por uma pré-imagem, cerca de 2<sup>255</sup> em média.</p>
<p>IV. Com resumos de 64 bits, a busca por uma pré-imagem custa, em média, cerca de 2<sup>32</sup> testes.</p>
<p>É correto o que se afirma em</p>`,
      alternativas: [
        `I e III, apenas.`,
        `I, III e IV, apenas.`,
        `I e II, apenas.`,
        `II e IV, apenas.`,
        `I, II e III, apenas.`
      ],
      correta: 0,
      comentarios: [
        `Correta. I: 2⁴ = 16 resumos e 17 arquivos, casa dos pombos. III: 2<sup>256/2</sup> = 2<sup>128</sup> e 2<sup>256 − 1</sup> = 2<sup>255</sup>. II e IV são falsas.`,
        `A IV é falsa: usou a raiz na pré-imagem. Com alvo fixo, o custo médio é 2<sup>64 − 1</sup> = 2<sup>63</sup>.`,
        `A II é falsa: na segunda pré-imagem o alvo H(M) fica fixo, como na pré-imagem (≈ 2<sup>n−1</sup>). O mais barato é a colisão, em que nada é fixado e qualquer par serve.`,
        `As duas são falsas: a II troca o ataque mais barato, e a IV usa 2<sup>n/2</sup> na pré-imagem.`,
        `A II é falsa: ter M dada não ajuda, porque o atacante precisa acertar exatamente o resumo H(M). A colisão é a mais barata.`
      ],
      comentario: `Pré-imagem e segunda pré-imagem: alvo fixo, ≈ 2^(n−1). Colisão: nada fixo, ≈ 2^(n/2). Casa dos pombos: com 2ⁿ + 1 mensagens, a colisão é certa.`
    }
);

// ===== Questão da semana 7 (pepper) e questões da semana 10 (RSA), bloco 3 =====
window.DATA.matematica.questoes.push(
    {
      id: 'mat-q22', semana: 7, topico: 'Senhas, sal e pepper', dificuldade: 'fácil',
      formato: 'afirmativas',
      enunciado: `<p>[Autoestudo: pepper] O servidor do TAPI passa a guardar, para cada cuidador, o sal e H(sal ‖ senha ‖ pepper). Avalie as afirmativas.</p>
<p>I. O sal é público, um por registro, e fica no banco ao lado do resumo.</p>
<p>II. O pepper é um segredo único do sistema, guardado fora do banco (variável de ambiente, arquivo de configuração ou módulo de hardware).</p>
<p>III. Se vazar só o banco, o atacante não consegue nem testar candidatas de senha, porque não conhece o pepper.</p>
<p>IV. Com sal e pepper, um hash rápido como o SHA-256 basta, e a derivação lenta (bcrypt, Argon2) se torna desnecessária.</p>
<p>É correto o que se afirma em</p>`,
      alternativas: [
        `I e II, apenas.`,
        `I, II e IV, apenas.`,
        `II e III, apenas.`,
        `I, II e III, apenas.`,
        `I, II, III e IV.`
      ],
      correta: 3,
      comentarios: [
        `Faltou a III: sem o pepper, cada candidata testada dá um resumo errado, então o banco sozinho não basta para a busca. É a vantagem do pepper.`,
        `A IV é falsa e a III, verdadeira. Se banco e pepper vazarem juntos, volta-se ao caso do sal, e aí o hash lento é o que segura a busca.`,
        `A I também é verdadeira: o sal não é segredo; ele só precisa ser diferente em cada registro.`,
        `Correta. O sal é público e por registro; o pepper funciona como uma chave do sistema, guardada fora do banco. A IV é falsa: um e outro se combinam com a derivação lenta, não a substituem.`,
        `A IV é falsa. Pepper e sal não deixam a senha mais difícil de adivinhar; se o pepper vazar, a busca rápida volta a ser possível.`
      ],
      comentario: `Sal: público, um por registro, contra tabelas e ataque a todos de uma vez. Pepper: secreto, um para o sistema, fora do banco, lembra a chave de um MAC.`
    },
    {
      id: 'mat-q23', semana: 10, topico: 'RSA: geração de chaves', dificuldade: 'média',
      formato: 'multipla',
      enunciado: `<p>[Autoestudo: RSA] Bob gera um par de chaves RSA de brinquedo com os primos p = 7 e q = 11, e escolhe e = 13.</p><p>Quais são φ(n) e a chave privada d?</p>`,
      alternativas: [
        `φ(n) = 76 e d = 41.`,
        `φ(n) = 60 e d = 37.`,
        `φ(n) = 60 e d = 23.`,
        `φ(n) = 18 e d = 7.`,
        `φ(n) = 77 e d = 6.`
      ],
      correta: 1,
      comentarios: [
        `Usou φ(n) = n − 1 = 76, que só vale quando n é primo. 41 é o inverso de 13 módulo 76 (13 · 41 = 533 = 7 · 76 + 1), mas não serve como chave.`,
        `Correta. n = 77 e φ(n) = (7 − 1)(11 − 1) = 60; mdc(13, 60) = 1. Euclides: 60 = 4 · 13 + 8; 13 = 1 · 8 + 5; 8 = 1 · 5 + 3; 5 = 1 · 3 + 2; 3 = 1 · 2 + 1. Na tabela, t = 0, 1, −4, 5, −9, 14, −23, e −23 = (−1) · 60 + 37. Confira: 13 · 37 = 481 = 8 · 60 + 1.`,
        `Largou o sinal: a tabela termina em t = −23, e o resto nunca é negativo: −23 = (−1) · 60 + 37. De fato, 13 · 23 = 299 = 4 · 60 + 59, que é −1, e não 1.`,
        `Usou φ(n) = p + q = 18. 7 é o inverso de 13 módulo 18 (13 · 7 = 91 = 5 · 18 + 1), mas φ(pq) = (p − 1)(q − 1).`,
        `Calculou o inverso módulo n: 13 · 6 = 78 = 1 · 77 + 1. O d é o inverso de e módulo φ(n), e não módulo n.`
      ],
      comentario: `Receita: n = pq, φ(n) = (p − 1)(q − 1), mdc(e, φ) = 1, d = e⁻¹ mod φ(n) por Euclides estendido, com o resto nunca negativo.`
    },
    {
      id: 'mat-q24', semana: 10, topico: 'RSA: cifrar e decifrar', dificuldade: 'fácil',
      formato: 'multipla',
      enunciado: `<p>[Autoestudo: RSA] A chave pública do Bob é (e, n) = (3, 55). A Alice quer mandar a ele, em sigilo, a mensagem m = 7.</p><p>Qual texto cifrado ela envia?</p>`,
      alternativas: [
        `21`,
        `343`,
        `23`,
        `Nenhum: para cifrar, ela precisaria da chave privada d do Bob.`,
        `13`
      ],
      correta: 4,
      comentarios: [
        `Multiplicou em vez de elevar: m · e = 21. No RSA, c = m<sup>e</sup> mod n.`,
        `Elevou, mas esqueceu de reduzir: 7³ = 343 é maior que n. O texto cifrado é um resto entre 0 e 54.`,
        `Reduziu módulo φ(n) = 40 (343 = 8 · 40 + 23). Cifrar e decifrar são módulo n; o φ(n) só entra no cálculo de d.`,
        `É o contrário: qualquer um cifra com a chave pública do destinatário. A privada serve para decifrar (ou para assinar).`,
        `Correta. c = 7³ mod 55: 343 = 6 · 55 + 13, então c = 13.`
      ],
      comentario: `Sigilo: cifra-se com a pública do destinatário, c = m^e mod n; só ele decifra com d.`
    },
    {
      id: 'mat-q25', semana: 10, topico: 'RSA: cifrar e decifrar', dificuldade: 'difícil',
      formato: 'multipla',
      enunciado: `<p>[Autoestudo: RSA] O Bob tem n = 91 = 7 · 13, chave pública e = 5 e chave privada d = 29 (5 · 29 = 145 = 2 · 72 + 1). Ele recebe c = 82 e decifra por quadrados sucessivos, reduzindo módulo 91 a cada passo:</p>
<div class="tabela-rolavel"><table><tr><th>potência</th><th>conta</th><th>mod 91</th></tr>
<tr><td>82<sup>1</sup></td><td>—</td><td>82</td></tr>
<tr><td>82<sup>2</sup></td><td>6 724 = 73 · 91 + 81</td><td>81</td></tr>
<tr><td>82<sup>4</sup></td><td>81² = 6 561 = 72 · 91 + 9</td><td>9</td></tr>
<tr><td>82<sup>8</sup></td><td>9² = 81</td><td>81</td></tr>
<tr><td>82<sup>16</sup></td><td>81² → 9</td><td>9</td></tr></table></div>
<p>Qual é a mensagem m?</p>`,
      alternativas: [
        `10`,
        `9`,
        `82`,
        `12`,
        `64`
      ],
      correta: 0,
      comentarios: [
        `Correta. 29 = 16 + 8 + 4 + 1: 9 · 81 = 729 = 8 · 91 + 1 → 1; 1 · 9 = 9; 9 · 82 = 738 = 8 · 91 + 10 → 10. Confira cifrando: 10<sup>5</sup> = 100 000 = 1 098 · 91 + 82.`,
        `Esqueceu a linha 82<sup>1</sup>: 16 + 8 + 4 = 28, e não 29. O resultado 9 é 82<sup>28</sup> mod 91.`,
        `Usou 16 + 8 + 4 + 2 + 1 = 31: multiplicou também a linha 82<sup>2</sup>. Escreva o expoente em binário: 29 = 11101<sub>2</sub>.`,
        `Multiplicou em vez de elevar: 82 · 29 = 2 378 = 26 · 91 + 12. Decifrar é c<sup>d</sup> mod n.`,
        `Reduziu módulo φ(n) = 72 em vez de módulo n = 91. A conta de decifrar é toda módulo n.`
      ],
      comentario: `Exponenciação rápida: expoente em soma de potências de 2, tabela de quadrados reduzida a cada linha, e só as linhas usadas entram no produto.`
    }
);

// ===== Questões da semana 10 (RSA), bloco 4 =====
window.DATA.matematica.questoes.push(
    {
      id: 'mat-q26', semana: 10, topico: 'RSA: assinatura e segurança', dificuldade: 'média',
      formato: 'assercao-razao',
      enunciado: `<p>[Autoestudo: RSA] A Alice tem a chave pública (e, n) = (3, 33) e a chave privada d = 7. Ela quer assinar uma mensagem M cujo resumo é H(M) = 4.</p>
<p>I. A assinatura da Alice é s = 4³ mod 33 = 31.</p>
<p><b>PORQUE</b></p>
<p>II. Na assinatura RSA, quem verifica eleva s à chave pública: s<sup>e</sup> mod n precisa dar H(M).</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
      correta: 3,
      comentarios: [
        `I é falsa: 4³ mod 33 é o que qualquer um calcula com a chave pública, então não prova nada sobre a Alice.`,
        `I é falsa. Elevar a e é a verificação (ou o cifrar para sigilo), e não o assinar.`,
        `Está ao contrário: a I é a falsa e a II, a verdadeira.`,
        `Correta. I é falsa: assina-se com a privada, s = 4⁷ mod 33. 4² = 16; 4⁴ = 256 = 7 · 33 + 25 → 25; 7 = 4 + 2 + 1: 25 · 16 = 400 = 12 · 33 + 4 → 4; 4 · 4 = 16. Então s = 16. II é verdadeira: 16³ = 4 096 = 124 · 33 + 4 → 4 = H(M). Com s = 31: 31³ = 29 791 = 902 · 33 + 25 → 25 ≠ 4, rejeita.`,
        `II é verdadeira: verificar com a pública é justamente o que permite a qualquer um conferir a assinatura.`
      ],
      comentario: `Assinar: privada do remetente, s = H(M)^d mod n. Verificar: pública do remetente, s^e mod n = H(M). Trocar as chaves é o erro clássico.`
    },
    {
      id: 'mat-q27', semana: 10, topico: 'RSA: assinatura e segurança', dificuldade: 'difícil',
      formato: 'afirmativas',
      enunciado: `<p>[Autoestudo: RSA] Sobre a segurança do RSA, avalie as afirmativas.</p>
<p>I. Quem conhece n e φ(n) fatora n: com n = 91 e φ(n) = 72, p + q = n − φ(n) + 1 = 20, e os primos são 7 e 13.</p>
<p>II. O RSA "de livro" é determinístico: Eve pode cifrar os palpites "SIM" e "NAO" com a chave pública e comparar com o texto cifrado que interceptou.</p>
<p>III. Mesmo conhecendo φ(n), achar d é inviável, porque calcular o inverso de e módulo φ(n) exige testar todos os candidatos.</p>
<p>IV. Uma assinatura RSA sobre H(M) também garante o sigilo de M.</p>
<p>É correto o que se afirma em</p>`,
      alternativas: [
        `I, apenas.`,
        `I e II, apenas.`,
        `I, II e III, apenas.`,
        `II e IV, apenas.`,
        `I, II e IV, apenas.`
      ],
      correta: 1,
      comentarios: [
        `A II também é verdadeira: sem preenchimento aleatório, a mesma m dá sempre a mesma c, e palpites podem ser conferidos com a chave pública.`,
        `Correta. I: φ = (p − 1)(q − 1) = n − (p + q) + 1, então p + q = 91 − 72 + 1 = 20; 7 + 13 = 20 e 7 · 13 = 91. II: por isso o RSA real usa preenchimento aleatório (OAEP). III e IV são falsas.`,
        `A III é falsa: com φ(n) em mãos, o Euclides estendido acha d em poucos passos. O difícil é chegar em φ(n), o que exige fatorar n.`,
        `A IV é falsa: qualquer um com a chave pública "abre" a assinatura e vê H(M), e a própria M viaja junto. Para sigilo, cifra-se com a pública do destinatário.`,
        `A IV é falsa: assinatura dá integridade, autenticação e irretratabilidade, mas não sigilo.`
      ],
      comentario: `A segurança do RSA está na fatoração: de (e, n) não se tira φ(n) sem p e q. Com φ(n), o d sai pelo Euclides estendido.`
    }
);
