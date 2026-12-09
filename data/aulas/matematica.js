// data/aulas/matematica.js — deck da matéria inteira (Matemática — Criptografia), carregado depois de data/matematica.js.
// Contas conferidas em node (mod de negativo, inversos, Euclides estendido, aniversário, RSA).
window.DATA.matematica.aulas = [];

// ======================================================================
// Semana 6 — Fundamentos de criptografia e aritmética modular
// ======================================================================
window.DATA.matematica.aulas.push({
  semana: 6,
  titulo: 'Fundamentos de criptografia e aritmética modular',
  resumo: {
    pontos: [
      'Quatro serviços: <b>confidencialidade</b> (contra a Eve, que escuta), <b>integridade</b> e <b>autenticação</b> (contra o Mallory, que altera) e <b>irretratabilidade</b> (o autor não pode negar). Kerckhoffs: só a chave é secreta.',
      'Algoritmo da divisão: a = q · n + r com 0 ≤ r &lt; n. Ex.: −11 = (−2) · 7 + 3, então −11 mod 7 = 3.',
      'Com a chave fixa, a cifra é uma função; só a <b>bijetora</b> tem inversa. Uma colisão basta para provar que não é bijetora.',
      'César: 26 chaves, cai por força bruta. Monoalfabética: 26! ≈ 4 · 10<sup>26</sup> chaves, cai por análise de frequência.',
      'a<sup>−1</sup> mod n existe ⟺ mdc(a, n) = 1. Euclides acha o mdc; o estendido acha o inverso (7<sup>−1</sup> mod 26 = 15).',
      'Afim E = (aM + b) mod 26 é bijetora ⟺ mdc(a, 26) = 1. Volta: D = a<sup>−1</sup>(C − b). São 12 · 26 = 312 chaves.',
      'Hill e Vigenère escondem a frequência; só o one-time pad (chave aleatória, do tamanho da mensagem, usada uma vez) tem segurança incondicional.'
    ],
    chave: 'Para decriptar a afim, primeiro subtraia b e depois multiplique por a<sup>−1</sup>, que só existe quando mdc(a, 26) = 1.',
    pegadinha: 'O resto nunca é negativo: −8 mod 26 = 18 (porque −8 = (−1) · 26 + 18), e não −8 nem 8.'
  },
  slides: [
    {
      titulo: 'A criptografia cria a cifra; a criptoanálise tenta abri-la sem a chave',
      html: `<div class="grid g2" data-s="1"><div class="card"><span class="lbl">Criptografia</span>Cria os esquemas de encriptação.</div><div class="card"><span class="lbl">Criptoanálise</span>Decripta <b>sem conhecer a chave</b>.</div></div>
<div class="diagram" data-s="2"><svg viewBox="0 0 900 220" role="img" aria-label="Alice manda C a Bob; Eve escuta; Mallory altera">
<rect class="node" x="20" y="82" width="150" height="56" rx="10"/><text class="lbl" x="95" y="116" text-anchor="middle">Alice</text>
<rect class="node" x="730" y="82" width="150" height="56" rx="10"/><text class="lbl" x="805" y="116" text-anchor="middle">Bob</text>
<line class="edge" x1="170" y1="110" x2="728" y2="110" marker-end="url(#seta)"/><text class="lbl mono" x="290" y="100" text-anchor="middle">C (cifrado)</text>
<g data-s="3"><rect class="node hl" x="350" y="4" width="200" height="46" rx="10"/><text class="lbl" x="450" y="33" text-anchor="middle">Eve · só escuta</text><line class="edge hl" x1="450" y1="50" x2="450" y2="104" stroke-dasharray="5 5"/></g>
<g data-s="4"><rect class="node err" x="340" y="162" width="220" height="50" rx="10"/><text class="lbl" x="450" y="193" text-anchor="middle">Mallory · altera</text><line class="edge err" x1="450" y1="162" x2="450" y2="116"/></g>
</svg></div>
<div class="key" data-s="5">Eve faz ataque <b>passivo</b>: a defesa é cifrar. Mallory faz ataque <b>ativo</b>: a defesa é detectar a alteração.</div>`
    },
    {
      titulo: 'Cada serviço de segurança responde a uma pergunta diferente',
      html: `<table class="tbl">
<tr><th>Serviço</th><th>Pergunta</th><th>Quem ataca</th><th>Ferramenta</th></tr>
<tr data-s="1"><td><b>Confidencialidade</b> (sigilo)</td><td>Quem pode ler?</td><td>Eve lendo</td><td>cifra</td></tr>
<tr data-s="2"><td><b>Integridade</b></td><td>Alguém mudou?</td><td>Mallory trocando bits</td><td>hash confiável, MAC</td></tr>
<tr data-s="3"><td><b>Autenticação</b> (autenticidade)</td><td>Veio de quem diz?</td><td>Mallory fingindo ser a Alice</td><td>MAC, HMAC</td></tr>
<tr data-s="4"><td><b>Irretratabilidade</b> (não repúdio)</td><td>O autor pode negar?</td><td>a própria Alice</td><td>assinatura digital</td></tr>
</table>
<div class="trap" data-s="5"><h4>Os serviços são independentes</h4><p>Cifrar dá sigilo, mas não prova que ninguém mexeu. Um serviço não traz os outros de brinde.</p></div>`
    },
    {
      titulo: 'Pelo princípio de Kerckhoffs, o algoritmo é público e só a chave é secreta',
      html: `<div class="flow" data-s="1"><div class="card">M = PAO</div><span class="arr">→</span><div class="card">C = E(K, M)</div><span class="arr">→</span><div class="card navy">SDR no canal público</div><span class="arr">→</span><div class="card">M = D(K, C)</div></div>
<p class="big" data-s="2">D(K, E(K, M)) = M</p>
<div class="card hl" data-s="3"><span class="lbl">Kerckhoffs, 1883</span>O inimigo pode conhecer o sistema. Algoritmo público é testado por muita gente, e trocar uma chave vazada é barato.</div>
<div class="card" data-s="4"><span class="lbl">Exemplo</span>O intruso copia HUUR, cifrado com César. Com K = 3: H = 7, U = 20, R = 17 voltam para 4, 17, 14 = <b>ERRO</b>.</div>`
    },
    {
      titulo: 'O resto da divisão nunca é negativo: a = q · n + r, com 0 ≤ r < n',
      html: `<div class="split"><div>
<div class="diagram" data-s="1"><svg viewBox="0 0 560 140" role="img" aria-label="Reta com −21, −14, −7, 0 e 7; −11 fica 3 acima de −14">
<line class="edge" x1="20" y1="80" x2="540" y2="80"/>
<line class="edge" x1="50" y1="70" x2="50" y2="90"/><text class="lbl mono peq" x="50" y="115" text-anchor="middle">−21</text>
<line class="edge" x1="160" y1="70" x2="160" y2="90"/><text class="lbl mono peq" x="160" y="115" text-anchor="middle">−14</text>
<line class="edge" x1="270" y1="70" x2="270" y2="90"/><text class="lbl mono peq" x="270" y="115" text-anchor="middle">−7</text>
<line class="edge" x1="380" y1="70" x2="380" y2="90"/><text class="lbl mono peq" x="380" y="115" text-anchor="middle">0</text>
<line class="edge" x1="490" y1="70" x2="490" y2="90"/><text class="lbl mono peq" x="490" y="115" text-anchor="middle">7</text>
<g data-s="3"><circle class="node err" cx="207" cy="80" r="8"/><text class="lbl err" x="207" y="55" text-anchor="middle">−11</text></g>
<g data-s="4"><line class="edge ok" x1="160" y1="30" x2="207" y2="30"/><text class="lbl ok" x="184" y="22" text-anchor="middle">r = 3</text></g>
</svg></div>
</div><div>
<ol class="steps">
<li data-s="2">11 = 1 · 7 + 4, então 11 mod 7 = 4.</li>
<li data-s="3">Para −11, ache o múltiplo de 7 <b>logo abaixo</b>: −14.</li>
<li data-s="4">−11 = (−2) · 7 + 3, então −11 mod 7 = <b>3</b>.</li>
</ol>
</div></div>
<div class="trap" data-s="5"><h4>−11 mod 7 não é −4</h4><p>Em C, Java e JavaScript, <code>-11 % 7</code> dá −4. O mod matemático é <code>((a % n) + n) % n</code>: −4 + 7 = 3.</p></div>`
    },
    {
      titulo: 'Dois números são congruentes quando deixam o mesmo resto',
      html: `<p class="big" data-s="1">a ≡ b (mod n)&emsp;⟺  a mod n = b mod n</p>
<div class="card" data-s="2"><span class="lbl">Exemplo</span>15 = 1 · 12 + 3 e 3 = 0 · 12 + 3, então 15 ≡ 3 (mod 12): no relógio, 15h e 3h caem no mesmo lugar.</div>
<div class="card hl" data-s="3"><span class="lbl">Exemplo resolvido: são 9h</span>
<ol class="steps">
<li data-s="4">Backup daqui a 50 h: 9 + 50 = 59 = 4 · 12 + 11 → <b>11h</b>.</li>
<li data-s="5">Alerta há 30 h: 9 − 30 = −21 = (−2) · 12 + 3 → <b>3h</b>.</li>
<li data-s="6">Todo ímpar deixa resto 1 por 2: 7 ≡ 13 (mod 2).</li>
</ol></div>`
    },
    {
      titulo: 'Na soma, na subtração e no produto, pode-se reduzir antes; na divisão, não',
      html: `<p class="big" data-s="1">[(a mod n) ⋆ (b mod n)] mod n = (a ⋆ b) mod n</p>
<p data-s="1">Com 11 mod 8 = 3 e 15 mod 8 = 7:</p>
<table class="tbl">
<tr><th>conta</th><th>direta</th><th>reduzindo antes</th></tr>
<tr data-s="2"><td>(11 + 15) mod 8</td><td>26 = 3 · 8 + 2 → 2</td><td>(3 + 7) mod 8 = 2 ✓</td></tr>
<tr data-s="3"><td>(11 − 15) mod 8</td><td>−4 = (−1) · 8 + 4 → 4</td><td>(3 − 7) mod 8 = 4 ✓</td></tr>
<tr data-s="4"><td>(11 × 15) mod 8</td><td>165 = 20 · 8 + 5 → 5</td><td>(3 × 7) mod 8 = 5 ✓</td></tr>
<tr data-s="5"><td>(20 / 4) mod 8</td><td>5</td><td>(4 / 4) mod 8 = 1 ✗</td></tr>
</table>
<div class="card hl" data-s="6">No mundo modular, “dividir por a” vira <b>multiplicar pelo inverso de a</b>, e ele nem sempre existe.</div>`
    },
    {
      titulo: 'Com a chave fixa, a cifra é uma função, e só a bijetora tem volta',
      html: `<p data-s="1">E(K, ·) : Z<sub>26</sub> → Z<sub>26</sub>. Para o Bob decriptar, cada C precisa vir de um único M.</p>
<div class="diagram"><svg viewBox="0 0 720 190" role="img" aria-label="Injetora, sobrejetora e bijetora">
<g data-s="2">
<text class="lbl" x="110" y="20" text-anchor="middle">Injetora</text>
<circle class="node" cx="60" cy="60" r="14"/><circle class="node" cx="60" cy="110" r="14"/>
<circle class="node" cx="160" cy="50" r="14"/><circle class="node" cx="160" cy="100" r="14"/><circle class="node err" cx="160" cy="150" r="14"/>
<line class="edge" x1="74" y1="58" x2="144" y2="51" marker-end="url(#seta)"/><line class="edge" x1="74" y1="108" x2="144" y2="101" marker-end="url(#seta)"/>
<text class="lbl peq err" x="110" y="184" text-anchor="middle">um alvo sem flecha</text></g>
<g data-s="3">
<text class="lbl" x="360" y="20" text-anchor="middle">Sobrejetora</text>
<circle class="node" cx="310" cy="45" r="14"/><circle class="node" cx="310" cy="85" r="14"/><circle class="node" cx="310" cy="125" r="14"/><circle class="node" cx="310" cy="165" r="14"/>
<circle class="node" cx="410" cy="60" r="14"/><circle class="node" cx="410" cy="100" r="14"/><circle class="node err" cx="410" cy="145" r="14"/>
<line class="edge" x1="324" y1="47" x2="394" y2="58" marker-end="url(#seta)"/><line class="edge" x1="324" y1="87" x2="394" y2="99" marker-end="url(#seta)"/>
<line class="edge err" x1="324" y1="127" x2="394" y2="143" marker-end="url(#seta-err)"/><line class="edge err" x1="324" y1="163" x2="394" y2="148" marker-end="url(#seta-err)"/>
<text class="lbl peq err" x="360" y="184" text-anchor="middle">duas flechas no mesmo alvo</text></g>
<g data-s="4">
<text class="lbl" x="610" y="20" text-anchor="middle">Bijetora</text>
<circle class="node" cx="560" cy="60" r="14"/><circle class="node" cx="560" cy="100" r="14"/><circle class="node" cx="560" cy="140" r="14"/>
<circle class="node ok" cx="660" cy="60" r="14"/><circle class="node ok" cx="660" cy="100" r="14"/><circle class="node ok" cx="660" cy="140" r="14"/>
<line class="edge ok" x1="574" y1="60" x2="644" y2="60" marker-end="url(#seta-ok)"/><line class="edge ok" x1="574" y1="100" x2="644" y2="100" marker-end="url(#seta-ok)"/><line class="edge ok" x1="574" y1="140" x2="644" y2="140" marker-end="url(#seta-ok)"/>
<text class="lbl peq ok" x="610" y="184" text-anchor="middle">inverta as flechas: f⁻¹</text></g>
</svg></div>
<div class="key" data-s="5">César: E(K, M) = (M + K) mod 26 é bijetora, com inversa D(K, C) = (C − K) mod 26, pois D(K, E(K, M)) = M.</div>`
    },
    {
      titulo: 'Para provar que uma função não é bijetora, basta achar uma colisão',
      html: `<div class="quiz"><p class="q">Quantas destas funções de Z<sub>26</sub> em Z<sub>26</sub> são bijetoras?<br>f<sub>1</sub>(M) = (M + 5) mod 26&emsp;f<sub>2</sub>(M) = 2M mod 26&emsp;f<sub>3</sub>(M) = 25 − M&emsp;f<sub>4</sub>(M) = M² mod 26</p>
<p class="r" data-s="2"><span data-s="2">f<sub>1</sub>: César com K = 5, <b>bijetora</b>.</span><br><span data-s="3">f<sub>2</sub>: f<sub>2</sub>(0) = 0 = f<sub>2</sub>(13), pois 26 = 1 · 26 + 0. Colisão, <b>não</b>.</span><br><span data-s="4">f<sub>3</sub>: 25 − (25 − M) = M, é a própria inversa. <b>Bijetora</b>.</span><br><span data-s="5">f<sub>4</sub>: f<sub>4</sub>(1) = 1 e 25² = 625 = 24 · 26 + 1. Colisão, <b>não</b>.</span><br><span data-s="6"><b>Duas</b>: f<sub>1</sub> e f<sub>3</sub>.</span></p></div>
<p class="peq muted" data-s="6">Quando domínio e contradomínio têm o mesmo tamanho finito, injetora, sobrejetora e bijetora são a mesma coisa.</p>`
    },
    {
      titulo: 'A César cai por força bruta: são só 26 chaves para testar',
      html: `<p data-s="1">A Eve vê <b class="mono">FDVD</b> e testa K = 0, 1, 2, …, 25:</p>
<table class="tbl mono" data-s="2">
<tr><th>K</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>…</td><td>25</td></tr>
<tr><th>texto</th><td>FDVD</td><td>ECUC</td><td>DBTB</td><td data-s-cls="3:destaque"><b>CASA</b></td><td>BZRZ</td><td>AYQY</td><td>…</td><td>GEWE</td></tr>
</table>
<ol class="steps">
<li data-s="4">O algoritmo é público.</li>
<li data-s="5">Só há 26 chaves.</li>
<li data-s="6">A Eve <b>reconhece</b> o texto claro.</li>
</ol>
<p class="peq muted" data-s="6">Num arquivo compactado nenhuma tentativa “pareceria certa”, e o motivo 3 cai.</p>`
    },
    {
      titulo: 'A monoalfabética tem 26! chaves, e a força bruta levaria 6 bilhões de anos',
      html: `<div class="card" data-s="1"><span class="lbl">Monoalfabética</span>A chave é <b>qualquer bijeção</b> de Z<sub>26</sub> em Z<sub>26</sub>: a imagem do A tem 26 opções, a do B tem 25, …</div>
<p class="big" data-s="2">26 · 25 ⋯ 1 = 26! ≈ 4 · 10<sup>26</sup> chaves</p>
<p class="peq muted" data-s="2">Mais que as estrelas do universo (10<sup>22</sup> a 10<sup>24</sup>).</p>
<ol class="steps">
<li data-s="3">Em média a busca testa metade: 2 · 10<sup>26</sup> testes.</li>
<li data-s="4">A 10<sup>9</sup> testes por segundo: 2 · 10<sup>26</sup> / 10<sup>9</sup> = 2 · 10<sup>17</sup> s ≈ <b>6,3 · 10<sup>9</sup> anos</b>.</li>
<li data-s="5">Na César, 13 testes levam 13 ns.</li>
</ol>
<div class="card hl" data-s="6"><span class="lbl">Em Z<sub>5</sub></span>Há 5! = 120 bijeções; a César usa só 5 delas.</div>`
    },
    {
      titulo: 'A substituição troca o nome da letra, mas não muda a frequência',
      html: `<p data-s="1">Al-Kindi (Bagdá, século 9): conte as letras do cifrado e compare com a língua. Em português, A, E e O são as mais comuns.</p>
<div class="grid g2">
<div class="card" data-s="2"><span class="lbl">Monoalfabética</span>A Eve conta Q 28 vezes, T 16 e G 10. Chute: Q = A, T = E, G = O.</div>
<div class="card" data-s="3"><span class="lbl">Exemplo resolvido: César</span>A mais frequente é O = 14 e veio de A = 0: K = 14 − 0 = 14.<br><span data-s="4">Decripte C = 2: 2 − 14 = −12 = (−1) · 26 + 14 → <b>O</b>.</span></div>
</div>
<div class="key" data-s="5">Um espaço de chaves grande é <b>necessário</b> (senão a força bruta ganha), mas <b>não é suficiente</b>: a estrutura pode vazar.</div>`
    },
    {
      titulo: 'Multiplicar por a só tem volta se existe o inverso a⁻¹',
      html: `<table class="tbl mono" data-s="1">
<tr><th>x</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td></tr>
<tr><th>3x mod 10</th><td>0</td><td>3</td><td>6</td><td>9</td><td>2</td><td>5</td><td>8</td><td>1</td><td>4</td><td>7</td></tr>
<tr data-s="2"><th>2x mod 10</th><td>0</td><td>2</td><td>4</td><td>6</td><td>8</td><td><b>0</b></td><td>2</td><td>4</td><td>6</td><td>8</td></tr>
</table>
<p data-s="3">Com 3, cada dígito aparece uma vez: bijetora. Com 2, o 0 aparece duas vezes: sem volta.</p>
<div class="card" data-s="4"><span class="lbl">Inverso</span>a · a<sup>−1</sup> ≡ 1 (mod n). Ex.: 3 · 7 = 21 = 2 · 10 + 1, então 3<sup>−1</sup> ≡ 7 (mod 10).</div>
<p class="big" data-s="5">a<sup>−1</sup> mod n existe&emsp;⟺  mdc(a, n) = 1</p>
<p data-s="6">Módulo 10: 1, 3, 7, 9. Módulo 26 = 2 · 13: os <b>ímpares diferentes de 13</b> (12 números).</p>`
    },
    {
      titulo: 'Euclides acha o mdc trocando o par (a, b) por (b, a mod b)',
      html: `<div class="grid g2">
<div class="card"><span class="lbl">Exemplo resolvido: mdc(21, 15)</span>
<ol class="steps"><li data-s="1">21 = 1 · 15 + 6 → (15, 6)</li><li data-s="2">15 = 2 · 6 + 3 → (6, 3)</li><li data-s="3">6 = 2 · 3 + 0 → (3, 0): <b>mdc = 3</b></li></ol></div>
<div class="card" data-s="4"><span class="lbl">mdc(15, 8)</span>
15 = 1 · 8 + 7<br>8 = 1 · 7 + 1<br>7 = 7 · 1 + 0 → <b>mdc = 1</b><br><span data-s="5">8 e 15 são coprimos: 8 · 2 = 16 = 1 · 15 + 1, então 8<sup>−1</sup> mod 15 = 2.</span></div>
</div>
<div class="card hl" data-s="6"><span class="lbl">13 não tem inverso módulo 26</span>mdc(13, 26) = 13 ≠ 1: 13x mod 26 só vale 0 ou 13. Ser primo não basta.</div>
<p class="peq muted" data-s="6">O maior azulejo quadrado que cobre um piso 12 × 8 tem lado mdc(12, 8) = 4.</p>`
    },
    {
      titulo: 'O Euclides estendido devolve o inverso: guarde o coeficiente t em cada linha',
      html: `<p data-s="1">Comece com (r, t) = (n, 0) e (a, 1). Em cada linha, q = ⌊r<sub>i−1</sub> / r<sub>i</sub>⌋ e</p>
<p class="big" data-s="1">r<sub>novo</sub> = r<sub>i−1</sub> − q · r<sub>i</sub>&emsp;t<sub>novo</sub> = t<sub>i−1</sub> − q · t<sub>i</sub></p>
<div class="split"><div>
<table class="tbl mono">
<tr><th>q</th><th>r</th><th>t</th><th>conta</th></tr>
<tr data-s="2"><td>—</td><td>26</td><td>0</td><td>início</td></tr>
<tr data-s="2"><td>—</td><td>7</td><td>1</td><td>início</td></tr>
<tr data-s="3"><td>3</td><td>5</td><td>−3</td><td>26 = 3 · 7 + 5</td></tr>
<tr data-s="4"><td>1</td><td>2</td><td>4</td><td>7 = 1 · 5 + 2</td></tr>
<tr data-s="5"><td>2</td><td>1</td><td>−11</td><td>5 = 2 · 2 + 1</td></tr>
</table></div><div>
<div class="card hl" data-s="6"><span class="lbl">7⁻¹ mod 26</span>r = 1 com t = −11. −11 = (−1) · 26 + 15, então <b>7<sup>−1</sup> = 15</b>.<br>Confira: 7 · 15 = 105 = 4 · 26 + 1 ✓</div>
<div class="trap" data-s="7"><h4>Se r para em outro número</h4><p>Último resto não nulo ≠ 1: não há inverso.</p></div>
</div></div>`
    },
    { deck: 'mat-d-cesar-afim' },
    {
      titulo: 'Na afim, a volta desfaz na ordem contrária: primeiro tira b, depois multiplica por a⁻¹',
      html: `<p class="big" data-s="1">E(K, M) = (aM + b) mod 26&emsp;D(K, C) = a<sup>−1</sup>(C − b) mod 26</p>
<div class="card hl"><span class="lbl">Exemplo resolvido: K = (5, 8)</span>
<ol class="steps">
<li data-s="2">Tem volta? mdc(5, 26) = 1: sim.</li>
<li data-s="3">5<sup>−1</sup> = 21, pois 5 · 21 = 105 = 4 · 26 + 1.</li>
<li data-s="4">Ida, H = 7: 5 · 7 + 8 = 43 = 1 · 26 + 17 → <b>R</b>.</li>
<li data-s="5">Volta, R = 17: 17 − 8 = 9; 21 · 9 = 189 = 7 · 26 + 7 → <b>H</b> ✓</li>
</ol></div>
<div class="trap" data-s="6"><h4>Erros que viram alternativa</h4><p>a<sup>−1</sup>C − b (ordem errada); usar a no lugar de a<sup>−1</sup>; “a primo ⇒ bijetora” (13 falha). Com a = 4: E(0) = 1 e E(13) = 53 = 2 · 26 + 1 = 1.</p></div>`
    },
    {
      titulo: 'Hill e Vigenère escondem a frequência: a mesma letra pode sair diferente',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Hill: a chave é uma matriz</span>K = [[3, 2], [5, 7]], blocos de 2 letras.<br><span data-s="2">CA = (2, 0) → (6, 10) = <b>GK</b></span><br><span data-s="3">SA = (18, 0) → (54, 90) → (2, 12) = <b>CM</b></span><br><span data-s="4">Os dois A saem K e M. A volta usa K<sup>−1</sup>: det K = 11 e mdc(11, 26) = 1.</span></div>
<div class="card" data-s="5"><span class="lbl">Vigenère: a chave muda a cada letra</span>
<table class="tbl mono"><tr><th>claro</th><td>P</td><td>O</td><td>L</td><td>V</td><td>I</td><td>L</td><td>H</td><td>O</td></tr>
<tr><th>chave</th><td>Q</td><td>U</td><td>E</td><td>I</td><td>J</td><td>O</td><td>Q</td><td>U</td></tr>
<tr data-s="6"><th>cifra</th><td>F</td><td><b>I</b></td><td>P</td><td>D</td><td>R</td><td>Z</td><td>X</td><td><b>I</b></td></tr></table>
<span data-s="6">P + Q = 15 + 16 = 31 = 1 · 26 + 5 = F.</span></div>
</div>
<div class="trap" data-s="7"><h4>Os pontos fracos</h4><p>Hill é linear: poucos pares (claro, cifrado) dão K. Na Vigenère, os dois O a 6 casas caem sob o mesmo U: Kasiski (1863) usa esse ritmo para achar o tamanho da chave.</p></div>`
    },
    {
      titulo: 'O one-time pad é inquebrável se a chave for aleatória, do tamanho da mensagem e usada uma vez',
      html: `<p data-s="1">A Eve vê <b class="mono">AGMLOMJB</b>. De onde ele veio?</p>
<div class="rows">
<div class="row" data-s="2"><b class="mono">POLVILHO</b><span>com a chave LSBQGBCN</span></div>
<div class="row" data-s="3"><b class="mono">MANTEIGA</b><span>com a chave OGZSKEDB</span></div>
<div class="row" data-s="4"><b class="mono">REQUEIJO</b><span>com a chave JCWRKEAN</span></div>
</div>
<div class="grid g2" data-s="5">
<div class="card ok"><span class="lbl">Segurança incondicional</span>Nem com poder infinito: todo claro é igualmente possível (Shannon).</div>
<div class="card"><span class="lbl">Segurança computacional</span>Quebrar é possível em tese, mas não compensa o custo (AES, SHA-256, RSA).</div>
</div>
<div class="trap" data-s="6"><h4>Reusar a chave destrói tudo</h4><p>C<sub>1</sub> − C<sub>2</sub> = M<sub>1</sub> − M<sub>2</sub>: a chave some e a diferença cai por frequência.</p></div>`
    }
  ]
});

// ======================================================================
// Semana 7 — Funções de hash e integridade
// ======================================================================
window.DATA.matematica.aulas.push({
  semana: 7,
  titulo: 'Funções de hash e integridade',
  resumo: {
    pontos: [
      'H : {0, 1}* → {0, 1}<sup>n</sup>: domínio infinito, 2<sup>n</sup> resumos, determinística. Pela casa dos pombos, toda função de hash tem colisões.',
      'n bits = n/8 bytes = n/4 dígitos hexadecimais: o SHA-256 tem 32 bytes e 64 dígitos.',
      'Efeito avalanche: mudar um bit da entrada muda cerca de metade dos bits do resumo (CASA → CASC: 117 de 256).',
      'Custos genéricos: pré-imagem e segunda pré-imagem 2<sup>n−1</sup> em média; colisão 2<sup>n/2</sup> (aniversário: 23 pessoas, 253 pares, chance ≈ 0,507).',
      'Merkle–Damgård: h<sub>i</sub> = f(h<sub>i−1</sub>, m<sub>i</sub>) e o resumo é o último estado. Padding do SHA-256: ℓ + 1 + k + 64 = múltiplo de 512.',
      'Hash sem chave não autentica. H(K ∥ M) sofre extensão de comprimento; HMAC = H(K<sub>2</sub> ∥ H(K<sub>1</sub> ∥ M)) dá integridade e autenticação, sem sigilo nem irretratabilidade.',
      'Senhas: o sal (público, um por registro) multiplica o trabalho pelo número de registros; o pepper é um segredo fora do banco; sal e chaves saem de um CSPRNG.'
    ],
    chave: 'Pré-imagem custa a metade do espaço (2<sup>n−1</sup>); colisão custa a raiz (2<sup>n/2</sup>). Divide-se o expoente só na colisão.',
    pegadinha: 'Se o invasor troca o arquivo e o SHA-256 da mesma página, a conferência passa: ele não precisa de colisão, só publica o resumo do arquivo falso.'
  },
  slides: [
    {
      titulo: 'Uma função de hash resume qualquer mensagem num código de tamanho fixo, e não tem volta',
      html: `<div class="diagram" data-s="1"><svg viewBox="0 0 900 150" role="img" aria-label="Mensagem de muitos blocos entra em H e sai um resumo de n bits">
<rect class="box" x="10" y="50" width="70" height="44" rx="6"/><rect class="box" x="85" y="50" width="70" height="44" rx="6"/><rect class="box" x="160" y="50" width="70" height="44" rx="6"/><rect class="box" x="235" y="50" width="70" height="44" rx="6"/><text class="lbl" x="335" y="78" text-anchor="middle">…</text>
<text class="lbl peq muted" x="180" y="122" text-anchor="middle">mensagem M: tamanho qualquer</text>
<line class="edge" x1="365" y1="72" x2="453" y2="72" marker-end="url(#seta)"/>
<rect class="node hl" x="455" y="42" width="90" height="60" rx="10"/><text class="lbl" x="500" y="78" text-anchor="middle">H</text>
<line class="edge" x1="545" y1="72" x2="633" y2="72" marker-end="url(#seta)"/>
<g data-s="2"><rect class="node ok" x="635" y="50" width="200" height="44" rx="6"/><text class="lbl mono" x="735" y="78" text-anchor="middle">h: n bits</text><text class="lbl peq muted" x="735" y="122" text-anchor="middle">resumo (digest): tamanho fixo</text></g>
</svg></div>
<p class="big" data-s="3">H : {0, 1}* → {0, 1}<sup>n</sup>,&emsp;h = H(M)</p>
<div class="rows" data-s="4"><div class="row"><b>Domínio</b><span>{0, 1}*, todas as sequências de bits: infinito.</span></div><div class="row"><b>Contradomínio</b><span>2<sup>n</sup> resumos. H é determinística: mesma M, mesmo h.</span></div></div>
<p data-s="5"><span class="pill">autenticar mensagens</span> <span class="pill">assinatura digital</span> <span class="pill">arquivo de senhas</span> <span class="pill">detectar intrusão e vírus</span></p>`
    },
    {
      titulo: 'Um dígito hexadecimal guarda 4 bits: o SHA-256 tem 64 dígitos, e não 32',
      html: `<p class="big" data-s="1">n bits&emsp;→  n/8 bytes&emsp;→  n/4 dígitos hexa</p>
<table class="tbl">
<tr><th>função</th><th>bits</th><th>bytes</th><th>dígitos hexa</th><th>situação</th></tr>
<tr data-s="2"><td>SHA-1</td><td>160</td><td>20</td><td>40</td><td>retirado após os ataques de colisão de 2005</td></tr>
<tr data-s="3"><td>SHA-256</td><td>256</td><td>32</td><td>64</td><td>em uso (SHA-2, blocos de 512 bits)</td></tr>
<tr data-s="4"><td>SHA-512</td><td>512</td><td>64</td><td>128</td><td>em uso (SHA-2, blocos de 1024 bits)</td></tr>
<tr data-s="5"><td>SHA-3</td><td colspan="3">2015, construção esponja</td><td>não usa Merkle–Damgård</td></tr>
</table>
<div class="trap" data-s="6"><h4>256/8 = 32 são bytes</h4><p>Dígitos hexa são 256/4 = 64, porque 16 = 2<sup>4</sup>. Dividir por 16 (o número de símbolos) não dá nada útil.</p></div>`
    },
    { deck: 'mat-d-avalanche' },
    {
      titulo: 'Pela casa dos pombos, toda função de hash tem colisões',
      html: `<div class="card" data-s="1"><span class="lbl">Colisão</span>M ≠ M′ com H(M) = H(M′). Uma função com colisão não é injetora.</div>
<div class="card navy" data-s="2"><span class="lbl">Casa dos pombos</span>Se |A| &gt; |B|, nenhuma f : A → B é injetora. O domínio de H é infinito e só há 2<sup>n</sup> resumos.</div>
<p class="big" data-s="3">2<sup>b</sup> / 2<sup>n</sup> = 2<sup>b − n</sup> mensagens por resumo</p>
<ol class="steps">
<li data-s="4">8 bits em 3 bits: 2<sup>8</sup> / 2<sup>3</sup> = 256 / 8 = <b>32</b>.</li>
<li data-s="5">10 bits em 6 bits: 2<sup>10 − 6</sup> = 2<sup>4</sup> = <b>16</b>. Dividir subtrai os expoentes.</li>
</ol>
<div class="key" data-s="6">Resumos iguais não provam mensagens iguais: H não é injetora, por isso a segurança vem de ser <b>difícil achar</b> a colisão.</div>`
    },
    {
      titulo: 'O hash de brinquedo soma as letras, guarda o resto por 10 e não vê a ordem',
      html: `<div class="split"><div>
<div class="card hl"><span class="lbl">Exemplo resolvido: LUZ</span>
<ol class="steps">
<li data-s="1">Na régua: L = 11, U = 20, Z = 25.</li>
<li data-s="2">Soma: 11 + 20 + 25 = 56.</li>
<li data-s="3">56 = 5 · 10 + 6 → resumo <b>6</b>.</li>
</ol></div>
<p class="peq muted" data-s="3">Distratores: 56 (parou na soma) e 5 (pegou o quociente).</p>
</div><div>
<table class="tbl mono" data-s="4">
<tr><th>M</th><th>soma</th><th>resumo</th></tr>
<tr><td>SIM</td><td>18 + 8 + 12 = 38</td><td><b>8</b></td></tr>
<tr><td>BIT</td><td>1 + 8 + 19 = 28</td><td><b>8</b></td></tr>
<tr><td>SOL</td><td>18 + 14 + 11 = 43</td><td><b>3</b></td></tr>
<tr><td>BOI</td><td>1 + 14 + 8 = 23</td><td><b>3</b></td></tr>
</table>
<p data-s="5">SIM e BIT colidem; SOL e BOI também. AB e BA dão 1: a soma ignora a ordem.</p>
</div></div>`
    },
    {
      titulo: 'A imagem inversa é um conjunto, e os resumos não têm a mesma chance',
      html: `<p data-s="1">Só mensagens de uma letra: H : {A, …, Z} → {0, …, 9}.</p>
<div class="grid g2">
<div class="card ok" data-s="2"><span class="lbl">Sobrejetora</span>A a J já cobrem os resumos 0 a 9.</div>
<div class="card" data-s="3"><span class="lbl">Não injetora</span>K = 10 = 1 · 10 + 0, então H(A) = H(K) = 0.</div>
</div>
<div class="rows" data-s="4">
<div class="row"><b>H<sup>−1</sup>(7)</b><span>{H, R}: 7 e 17</span></div>
<div class="row"><b>H<sup>−1</sup>(5)</b><span>{F, P, Z}: 5, 15 e 25</span></div>
<div class="row"><b>H<sup>−1</sup>(0)</b><span>{A, K, U}: 0, 10 e 20</span></div>
</div>
<div class="trap" data-s="5"><h4>“Resumo 7 tem chance 1/10” está errado</h4><p>Conte as letras, não os resumos: só H e R dão 7, chance 2/26 = 1/13. O resumo 0 tem 3/26.</p></div>`
    },
    {
      titulo: 'No hash XOR, o Mallory escolhe o último bloco e mantém o resumo',
      html: `<p data-s="1">XOR (⊕) de dois bits: 1 se são diferentes, 0 se são iguais. O resumo é o XOR dos blocos de 4 bits.</p>
<div class="grid g2">
<div class="card"><span class="lbl">Alice: 1011, 0110, 1100</span>
<ol class="steps mono"><li data-s="2">1011 ⊕ 0110 = 1101</li><li data-s="3">1101 ⊕ 1100 = <b>0001</b></li></ol></div>
<div class="card hl" data-s="4"><span class="lbl">Mallory: 1111, 0000, x</span>
<ol class="steps mono"><li data-s="5">quer 1111 ⊕ 0000 ⊕ x = 0001</li><li data-s="6">x = 1111 ⊕ 0000 ⊕ 0001 = <b>1110</b></li></ol></div>
</div>
<div class="card navy" data-s="7">Como a ⊕ a = 0, o bloco que falta é o XOR do que já existe com o resumo desejado. Linear demais: cai até na segunda pré-imagem.</div>`
    },
    {
      titulo: 'A pré-imagem custa a metade do espaço; a colisão custa a raiz',
      html: `<table class="tbl">
<tr><th>ataque</th><th>o que é dado</th><th>o que se procura</th><th>custo médio</th></tr>
<tr data-s="1"><td><b>Pré-imagem</b></td><td>o resumo h</td><td>M com H(M) = h</td><td>2<sup>n−1</sup></td></tr>
<tr data-s="2"><td><b>Segunda pré-imagem</b></td><td>a mensagem M</td><td>M′ ≠ M com H(M′) = H(M)</td><td>2<sup>n−1</sup></td></tr>
<tr data-s="3"><td><b>Colisão</b></td><td>nada</td><td>qualquer par com o mesmo resumo</td><td>2<sup>n/2</sup></td></tr>
</table>
<div class="card" data-s="4"><span class="lbl">Contas</span>n = 40: pré-imagem 2<sup>39</sup>, colisão 2<sup>20</sup>. n = 64: 2<sup>63</sup> e 2<sup>32</sup>. SHA-256: colisão em 2<sup>128</sup>. Segurança de s bits contra colisão pede n = 2s.</div>
<div class="trap" data-s="5"><h4>Metade ≠ raiz</h4><p>2<sup>n</sup>/2 = 2<sup>n−1</sup> tira 1 do expoente; 2<sup>n/2</sup> divide o expoente. Senha roubada é <b>pré-imagem</b> (há alvo), não colisão.</p></div>`
    },
    { deck: 'mat-d-aniversario' },
    {
      titulo: 'Com poucos resumos, a chance exata sai multiplicando as chances de fugir',
      html: `<div class="quiz"><p class="q">Um resumo tem 4 bits (16 valores). Três arquivos recebem resumos ao acaso. Qual a chance de pelo menos uma colisão?</p>
<p class="r" data-s="2"><span data-s="2">O 1º é livre (16/16), o 2º foge do 1º (15/16), o 3º foge dos dois (14/16).</span><br><span data-s="3">Pr[sem colisão] = 16 · 15 · 14 / 16<sup>3</sup> = 3360 / 4096 ≈ 0,82.</span><br><span data-s="4"><b>Pr[colisão] ≈ 1 − 0,82 = 0,18.</b></span></p></div>
<div class="grid g2" data-s="5">
<div class="card"><span class="lbl">E com 17 arquivos?</span>Colisão certa: 17 &gt; 16 (casa dos pombos). Com 16 ainda pode não haver.</div>
<div class="card"><span class="lbl">Colisões esperadas</span>12 mensagens em 256 resumos: 66 pares × 1/256 ≈ 0,26.</div>
</div>
<p class="peq muted" data-s="6">Erro comum: parar no produto, que é a chance de <b>não</b> colidir.</p>`
    },
    {
      titulo: 'Sem chave, quem troca a mensagem também troca o resumo',
      html: `<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Download</span>O invasor troca o instalador <b>e</b> o SHA-256 da mesma página. Quem baixa confere e a conferência <b>passa</b>: ele só publicou o resumo do arquivo falso.</div>
<div class="card" data-s="2"><span class="lbl">Rede</span>A Alice manda SIM com resumo 8. O Mallory troca por NAO e recalcula: 27 → 7. O Bob compara 7 = 7 e <b>aceita</b>.</div>
</div>
<div class="trap" data-s="3"><h4>“O SHA-256 resiste a colisões, então o invasor é pego”</h4><p>Falso: ninguém precisou de colisão. O hash é público e sem chave.</p></div>
<div class="card navy" data-s="4"><span class="lbl">MAC: código de autenticação de mensagem</span>Valor calculado com uma <b>chave secreta</b> compartilhada; só quem tem a chave produz o valor certo. Ex.: M ∥ E(K, H(M)) ou M ∥ H(M ∥ S).</div>
<div class="key" data-s="5">O resumo dá integridade só com uma referência confiável. Autenticação pede uma chave.</div>`
    },
    {
      titulo: 'A cadeia de Merkle–Damgård lê blocos fixos, e o resumo é o último estado',
      html: `<p class="big" data-s="1">h<sub>0</sub> = IV,&emsp;h<sub>i</sub> = f(h<sub>i−1</sub>, m<sub>i</sub>),&emsp;H(M) = h<sub>k</sub></p>
<p data-s="2">f é a função de compactação; o IV é fixo e público. Se f resiste a colisão e o último bloco traz o tamanho da mensagem, H também resiste (Merkle e Damgård, 1989).</p>
<div class="card hl" data-s="3"><span class="lbl">Padding do SHA-256 (blocos de 512 bits)</span>Depois dos ℓ bits entram um bit 1, k zeros e 64 bits com ℓ: <b>ℓ + 1 + k + 64 = múltiplo de 512</b>.</div>
<div class="grid g2">
<div class="card" data-s="4"><span class="lbl">Exemplo resolvido: ℓ = 200</span>200 + 1 + 64 = 265 ≤ 512<br>k = 512 − 265 = <b>247 zeros</b>, 1 bloco.</div>
<div class="card" data-s="5"><span class="lbl">Exemplo resolvido: ℓ = 500</span>500 + 1 + 64 = 565 &gt; 512<br>k = 1024 − 565 = <b>459 zeros</b>, 2 blocos.</div>
</div>
<p class="peq muted" data-s="6">Até ℓ = 447 cabe num bloco (447 + 65 = 512). Distratores de ℓ = 500: 460 (esqueceu o bit 1) e 523 (esqueceu os 64 bits).</p>`
    },
    { deck: 'mat-d-cadeia-hmac' },
    {
      titulo: 'O HMAC dá integridade e autenticação, mas não dá sigilo nem irretratabilidade',
      html: `<p class="big" data-s="1">HMAC(K, M) = H(K<sub>2</sub> ∥ H(K<sub>1</sub> ∥ M))</p>
<p class="peq muted" data-s="1">K<sub>1</sub> e K<sub>2</sub> vêm de K (no padrão, K⁺ ⊕ ipad e K⁺ ⊕ opad). O resumo interno nunca é publicado.</p>
<table class="tbl">
<tr><th>serviço</th><th>HMAC</th><th>por quê</th></tr>
<tr data-s="2"><td>integridade</td><td>sim</td><td>mudou a mensagem, muda a etiqueta</td></tr>
<tr data-s="3"><td>autenticação</td><td>sim</td><td>só quem tem K calcula a etiqueta</td></tr>
<tr data-s="4"><td>sigilo</td><td><b>não</b></td><td>a mensagem viaja legível</td></tr>
<tr data-s="5"><td>irretratabilidade</td><td><b>não</b></td><td>o Bob também tem K e calcula a mesma etiqueta</td></tr>
</table>
<div class="trap" data-s="6"><h4>A chave não viaja e não torna o HMAC injetor</h4><p>K já está com os dois antes da conversa. Ainda há colisões: HMAC(K, 18) = HMAC(K, 25) = 5; sem K, o Mallory não sabe qual etiqueta vale.</p></div>`
    },
    {
      titulo: 'Quebrar uma senha roubada é pré-imagem, e o sal multiplica o trabalho pelos registros',
      html: `<p data-s="1">O sistema guarda H(senha). O atacante testa candidatas: <b>opções<sup>posições</sup></b>, e em média acha na metade. PIN de 6 dígitos: 10<sup>6</sup> candidatas, 500 000 testes.</p>
<div class="card navy" data-s="2"><span class="lbl">Sal</span>Valor aleatório e <b>público</b>, um por registro: guarda-se (sal, H(sal ∥ senha)). Sem sal, cada candidata é calculada uma vez para todos os registros.</div>
<div class="card hl"><span class="lbl">Exemplo resolvido: 10 000 registros, senhas de 5 dígitos, 10<sup>7</sup> resumos/s</span>
<ol class="steps">
<li data-s="3">Candidatas: 10<sup>5</sup>.</li>
<li data-s="4">Sem sal: 10<sup>5</sup> / 10<sup>7</sup> = 0,01 s.</li>
<li data-s="5">Com sal: U · D = 10<sup>4</sup> · 10<sup>5</sup> = 10<sup>9</sup>; 10<sup>9</sup> / 10<sup>7</sup> = <b>100 s</b>.</li>
</ol></div>
<div class="trap" data-s="6"><h4>Multiplica, não soma</h4><p>U + D é o erro clássico. E hash rápido com sal ainda não basta: use derivação lenta (bcrypt, Argon2).</p></div>`
    },
    {
      titulo: 'O pepper é um segredo guardado fora do banco; o sal é público',
      html: `<p data-s="1">Com pepper, guarda-se H(sal ∥ senha ∥ pepper). O pepper é <b>igual para todos</b> os registros.</p>
<table class="tbl">
<tr><th></th><th>sal</th><th>pepper</th></tr>
<tr data-s="2"><td>é segredo?</td><td>não, público</td><td>sim</td></tr>
<tr data-s="3"><td>quantos</td><td>um por registro</td><td>um para o sistema</td></tr>
<tr data-s="4"><td>onde fica</td><td>no banco, ao lado do resumo</td><td>fora do banco (configuração, hardware)</td></tr>
<tr data-s="5"><td>protege contra</td><td>tabela pré-calculada e ataque a todos de uma vez</td><td>vazamento só do banco: sem ele, nem dá para testar</td></tr>
</table>
<div class="card hl" data-s="6">O pepper age como a chave de um MAC. Se roubarem banco <b>e</b> pepper, volta-se ao caso só com sal: os dois se somam, não se substituem.</div>`
    },
    {
      titulo: 'Sal e chaves precisam de um gerador imprevisível, e não de Math.random()',
      html: `<div class="split"><div>
<div class="card"><span class="lbl">PRNG com semente</span>x<sub>i+1</sub> = (5x<sub>i</sub> + 3) mod 16, x<sub>0</sub> = 7
<ol class="steps mono">
<li data-s="1">5 · 7 + 3 = 38 = 2 · 16 + 6 → 6</li>
<li data-s="2">5 · 6 + 3 = 33 = 2 · 16 + 1 → 1</li>
<li data-s="3">5 · 1 + 3 = 8 → 8 …</li>
</ol>
<span data-s="4">6, 1, 8, 11, 10, 5, 12, 15, 14, 9, 0, 3, 2, 13, 4, 7, e repete.</span></div>
</div><div>
<div class="card err" data-s="5"><span class="lbl">O problema</span>Mesma semente, mesma sequência. Quem vê um número e conhece a fórmula prevê todos os próximos.</div>
<div class="card ok" data-s="6"><span class="lbl">CSPRNG</span>Imprevisível mesmo vendo muitas saídas; usa entropia do sistema. <code>crypto.getRandomValues()</code>, <code>secrets</code>, <code>/dev/urandom</code>.</div>
</div></div>
<div class="trap" data-s="7"><h4>Passar em teste estatístico não é ser seguro</h4><p>O gerador acima espalha 0 a 15 por igual e é totalmente previsível. Semente fraca (horário) cai por força bruta.</p></div>`
    }
  ]
});

// ======================================================================
// Semana 10 — RSA e chave pública (autoestudo), primos e Enigma
// ======================================================================
window.DATA.matematica.aulas.push({
  semana: 10,
  titulo: 'RSA e chave pública',
  resumo: {
    pontos: [
      'Chave pública (e, n) para cifrar; chave privada d para decifrar. Resolve o problema de combinar um segredo sem encontro prévio.',
      'φ(p) = p − 1 para p primo; φ(p · q) = (p − 1)(q − 1). Ex.: φ(33) = 2 · 10 = 20.',
      'Gerar chaves: n = p · q; e com mdc(e, φ(n)) = 1; d = e<sup>−1</sup> mod φ(n), pelo Euclides estendido.',
      'Cifrar: c = m<sup>e</sup> mod n. Decifrar: m = c<sup>d</sup> mod n. Use quadrados sucessivos e reduza a cada passo.',
      'Funciona porque e · d = 1 + k · φ(n) e, pelo teorema de Euler, m<sup>φ(n)</sup> ≡ 1 (mod n).',
      'Assinatura: s = H(M)<sup>d</sup> mod n (privada do remetente); confere-se s<sup>e</sup> mod n = H(M). Dá irretratabilidade, que o HMAC não dá.',
      'Segurança: achar d exige φ(n), e φ(n) exige fatorar n. Com n = 91 = 7 · 13 é imediato; com 2048 bits, inviável.',
      'Enigma: rotores mudam a substituição a cada tecla; o refletor impede que uma letra cifre nela mesma, e isso permitiu posicionar os cribs.'
    ],
    chave: 'Sigilo: cifre com a chave pública do destinatário. Assinatura: assine o resumo com a chave privada do remetente.',
    pegadinha: 'd é o inverso de e módulo φ(n), e não módulo n: com n = 55 e e = 7, 7<sup>−1</sup> mod 55 = 8 não serve; o certo é 7<sup>−1</sup> mod 40 = 23.'
  },
  slides: [
    {
      titulo: 'No RSA, cada pessoa tem uma chave pública para cifrar e uma privada para decifrar',
      html: `<p data-s="1">Nas cifras da semana 6 a mesma chave cifra e decifra. O problema: como combinar essa chave <b>sem encontro prévio</b>?</p>
<div class="diagram" data-s="2"><svg viewBox="0 0 900 190" role="img" aria-label="Alice cifra com a chave pública do Bob; só a chave privada do Bob decifra">
<rect class="node" x="20" y="70" width="150" height="56" rx="10"/><text class="lbl" x="95" y="104" text-anchor="middle">Alice</text>
<rect class="node" x="730" y="70" width="150" height="56" rx="10"/><text class="lbl" x="805" y="104" text-anchor="middle">Bob</text>
<line class="edge" x1="170" y1="98" x2="728" y2="98" marker-end="url(#seta)"/><text class="lbl mono" x="450" y="88" text-anchor="middle">c = m^e mod n</text>
<g data-s="3"><rect class="node ok" x="180" y="10" width="250" height="44" rx="10"/><text class="lbl" x="305" y="38" text-anchor="middle">pública do Bob (e, n)</text></g>
<g data-s="4"><rect class="node err" x="520" y="140" width="250" height="44" rx="10"/><text class="lbl" x="645" y="168" text-anchor="middle">privada do Bob: d</text></g>
</svg></div>
<div class="card hl" data-s="5">Qualquer um cifra para o Bob com (e, n); só o Bob decifra, com d. Publicar (e, n) não entrega d, porque achar d exige <b>fatorar n</b> (Rivest, Shamir e Adleman, 1978).</div>`
    },
    {
      titulo: 'φ(n) conta os coprimos com n, e para n = p · q vale (p − 1)(q − 1)',
      html: `<div class="card" data-s="1"><span class="lbl">Primo</span>Inteiro p &gt; 1 cujos únicos divisores positivos são 1 e p: 2, 3, 5, 7, 11, 13… Todo inteiro &gt; 1 se fatora em primos de um jeito só.</div>
<div class="card navy" data-s="2"><span class="lbl">Função φ de Euler</span>φ(n) = quantos números de 1 a n têm mdc 1 com n.</div>
<div class="rows">
<div class="row" data-s="3"><b>p primo</b><span>φ(p) = p − 1: todos de 1 a p − 1 servem.</span></div>
<div class="row" data-s="4"><b>n = p · q</b><span>φ(n) = (p − 1)(q − 1). Ex.: φ(15) = 2 · 4 = 8, os números 1, 2, 4, 7, 8, 11, 13, 14.</span></div>
<div class="row" data-s="5"><b>Já vimos</b><span>φ(26) = 1 · 12 = 12: os 12 valores de a da cifra afim.</span></div>
</div>`
    },
    {
      titulo: 'Gerar as chaves leva cinco passos, e o inverso é calculado módulo φ(n)',
      html: `<ol class="steps">
<li data-s="1">Escolha dois primos distintos p e q.</li>
<li data-s="2">n = p · q (público) e φ(n) = (p − 1)(q − 1) (secreto).</li>
<li data-s="3">Escolha e com 1 &lt; e &lt; φ(n) e <b>mdc(e, φ(n)) = 1</b>.</li>
<li data-s="4">d = e<sup>−1</sup> mod φ(n), pelo Euclides estendido.</li>
<li data-s="5">Pública: (e, n). Privada: d. Descarte p, q e φ(n) ou guarde-os em segredo.</li>
</ol>
<div class="trap" data-s="6"><h4>Onde a prova pega</h4><p>O inverso é módulo φ(n), não n. e deve ser coprimo com φ(n): com φ = 72, e = 3 falha (mdc = 3). φ(n) não é n − 1 nem p + q. Como φ(n) é par, e nunca é par.</p></div>`
    },
    { deck: 'mat-d-rsa' },
    {
      titulo: 'Com p = 3 e q = 11, a chave privada é d = 7',
      html: `<div class="card hl"><span class="lbl">Exemplo resolvido</span>
<ol class="steps">
<li data-s="1">n = 3 · 11 = 33; φ(33) = 2 · 10 = 20.</li>
<li data-s="2">e = 3: mdc(3, 20) = 1 ✓ (2, 4 e 5 falhariam).</li>
<li data-s="3">d = 3<sup>−1</sup> mod 20: 3 · 7 = 21 = 1 · 20 + 1, então <b>d = 7</b>.</li>
<li data-s="4">Pública (3, 33); privada 7.</li>
<li data-s="5">Cifrar m = 4: 4<sup>3</sup> = 64 = 1 · 33 + 31, então <b>c = 31</b>.</li>
</ol></div>
<p data-s="6">Para decifrar falta 31<sup>7</sup> mod 33. Ninguém calcula 31<sup>7</sup> inteiro: o próximo slide reduz a cada passo.</p>`
    },
    {
      titulo: 'Quadrados sucessivos calculam 31⁷ mod 33 sem números gigantes',
      html: `<div class="split"><div>
<p data-s="1">Escreva o expoente em potências de 2: <b>7 = 4 + 2 + 1</b>.</p>
<table class="tbl mono">
<tr><th>potência</th><th>conta</th><th>mod 33</th></tr>
<tr data-s="2"><td>31<sup>1</sup></td><td>—</td><td>31</td></tr>
<tr data-s="3"><td>31<sup>2</sup></td><td>961 = 29 · 33 + 4</td><td>4</td></tr>
<tr data-s="4"><td>31<sup>4</sup></td><td>4² = 16</td><td>16</td></tr>
</table>
</div><div>
<ol class="steps">
<li data-s="5">31<sup>4</sup> · 31<sup>2</sup>: 16 · 4 = 64 = 1 · 33 + 31 → 31</li>
<li data-s="6">· 31<sup>1</sup>: 31 · 31 = 961 = 29 · 33 + 4 → <b>4</b></li>
</ol>
<div class="card ok" data-s="7">Voltou m = 4 ✓</div>
</div></div>
<p class="peq muted" data-s="8">Atalho: 31 ≡ −2 (mod 33), e (−2)<sup>7</sup> = −128 = (−4) · 33 + 4. Com expoente de k bits bastam k quadrados e k produtos.</p>`
    },
    {
      titulo: 'O RSA funciona porque e · d = 1 + k · φ(n) e m elevado a φ(n) deixa resto 1',
      html: `<div class="card navy" data-s="1"><span class="lbl">Teorema de Euler</span>Se mdc(m, n) = 1, então m<sup>φ(n)</sup> ≡ 1 (mod n).</div>
<p class="big" data-s="2">c<sup>d</sup> ≡ m<sup>e·d</sup> = m<sup>1 + k·φ(n)</sup> = m · (m<sup>φ(n)</sup>)<sup>k</sup> ≡ m · 1<sup>k</sup> = m</p>
<div class="grid g2">
<div class="card" data-s="3"><span class="lbl">No exemplo</span>e · d = 3 · 7 = 21 = 1 + 1 · 20: k = 1.</div>
<div class="card" data-s="4"><span class="lbl">Caso de Fermat (n primo)</span>2<sup>4</sup> = 16 = 3 · 5 + 1; 3<sup>6</sup> = 729 = 104 · 7 + 1.</div>
</div>
<p class="peq muted" data-s="5">Com n = p · q, a volta vale para todo 0 ≤ m &lt; n. A mensagem precisa ser menor que n.</p>`
    },
    {
      titulo: 'Cifrar e decifrar é elevar e reduzir a cada passo',
      html: `<div class="quiz"><p class="q">Pública (3, 33), privada 7. Cifre m = 2 e confira decifrando.</p>
<p class="r" data-s="2"><span data-s="2">Cifrar: 2<sup>3</sup> = 8 &lt; 33, então <b>c = 8</b>.</span><br><span data-s="3">Decifrar 8<sup>7</sup>: 8<sup>2</sup> = 64 = 1 · 33 + 31 → 31;&emsp;8<sup>4</sup> = 31<sup>2</sup> = 961 = 29 · 33 + 4 → 4.</span><br><span data-s="4">7 = 4 + 2 + 1: 4 · 31 = 124 = 3 · 33 + 25 → 25.</span><br><span data-s="5">25 · 8 = 200 = 6 · 33 + 2 → <b>m = 2</b> ✓</span></p></div>
<div class="trap" data-s="6"><h4>Erros que dão alternativa</h4><p>Multiplicar no lugar de elevar (2 · 3 = 6); decifrar com e em vez de d; não reduzir e se perder em 8<sup>7</sup> = 2 097 152.</p></div>`
    },
    {
      titulo: 'Na assinatura, a Alice usa a chave privada dela, e qualquer um confere com a pública',
      html: `<p class="big" data-s="1">s = H(M)<sup>d</sup> mod n&emsp;s<sup>e</sup> mod n =? H(M)</p>
<div class="card hl"><span class="lbl">Exemplo resolvido: Alice com (3, 33) e d = 7; H(M) = 5</span>
<ol class="steps">
<li data-s="2">5<sup>2</sup> = 25; 5<sup>4</sup> = 625 = 18 · 33 + 31 → 31.</li>
<li data-s="3">7 = 4 + 2 + 1: 31 · 25 = 775 = 23 · 33 + 16 → 16; 16 · 5 = 80 = 2 · 33 + 14 → <b>s = 14</b>.</li>
<li data-s="4">Bob confere: 14<sup>3</sup> = 2744 = 83 · 33 + 5 → 5 = H(M) ✓ aceita.</li>
<li data-s="5">Se o Mallory trocar M por M′ com H(M′) = 8: 5 ≠ 8, rejeita. Forjar s′ exige d.</li>
</ol></div>
<p class="peq muted" data-s="6">Assina-se o resumo, e não o arquivo: por isso o hash precisa resistir a colisões.</p>`
    },
    {
      titulo: 'Assina-se com a privada do remetente; cifra-se com a pública do destinatário',
      html: `<table class="tbl">
<tr><th>serviço</th><th>HMAC (chave compartilhada)</th><th>assinatura RSA</th></tr>
<tr data-s="1"><td>integridade</td><td>sim</td><td>sim</td></tr>
<tr data-s="2"><td>autenticação</td><td>sim, entre Alice e Bob</td><td>sim, para qualquer um</td></tr>
<tr data-s="3"><td>irretratabilidade</td><td><b>não</b>: o Bob calcula a mesma etiqueta</td><td><b>sim</b>: só a Alice tem d</td></tr>
<tr data-s="4"><td>sigilo</td><td>não</td><td>não: qualquer um “abre” s com a pública</td></tr>
</table>
<div class="key" data-s="5">Sigilo: cifre com a <b>pública do destinatário</b>. Não repúdio: assine o resumo com a <b>privada do remetente</b>. Trocar as duas é o erro clássico.</div>`
    },
    {
      titulo: 'O RSA é seguro porque multiplicar p · q é fácil e fatorar n é difícil',
      html: `<p data-s="1">A Eve vê (e, n). Para d ela precisa de φ(n), e para φ(n) precisa de p e q: <b>fatorar n</b>.</p>
<div class="card hl"><span class="lbl">Exemplo resolvido: Eve quebra n = 91, e = 5</span>
<ol class="steps">
<li data-s="2">Testa divisores até √91 ≈ 9,5: 91 = 7 · 13.</li>
<li data-s="3">φ = 6 · 12 = 72.</li>
<li data-s="4">5 · 29 = 145 = 2 · 72 + 1, então <b>d = 29</b>.</li>
</ol></div>
<div class="grid g2">
<div class="card" data-s="5"><span class="lbl">n real</span>2048 bits: não se conhece fatoração eficiente em computador clássico. É uma função de mão única com alçapão.</div>
<div class="card" data-s="6"><span class="lbl">φ(n) entrega tudo</span>p + q = n − φ(n) + 1. Com n = 33 e φ = 20: 14 = 3 + 11.</div>
</div>
<p class="peq muted" data-s="7">RSA “de livro” é determinístico: mesma m, mesma c. Na prática entra um preenchimento aleatório (OAEP).</p>`
    },
    {
      titulo: 'A Enigma é uma cifra polialfabética com rotores que giram a cada tecla',
      html: `<div class="diagram" data-s="1"><svg viewBox="0 0 900 180" role="img" aria-label="Teclado, painel, três rotores, refletor e lâmpadas">
<rect class="box" x="10" y="64" width="110" height="46" rx="8"/><text class="lbl peq" x="65" y="92" text-anchor="middle">teclado</text>
<rect class="box" x="140" y="64" width="110" height="46" rx="8"/><text class="lbl peq" x="195" y="92" text-anchor="middle">painel</text>
<rect class="node hl" x="280" y="40" width="90" height="94" rx="8"/><text class="lbl peq" x="325" y="92" text-anchor="middle">rotor 3</text>
<rect class="node hl" x="385" y="40" width="90" height="94" rx="8"/><text class="lbl peq" x="430" y="92" text-anchor="middle">rotor 2</text>
<rect class="node hl" x="490" y="40" width="90" height="94" rx="8"/><text class="lbl peq" x="535" y="92" text-anchor="middle">rotor 1</text>
<rect class="node warn" x="600" y="40" width="100" height="94" rx="8"/><text class="lbl peq" x="650" y="92" text-anchor="middle">refletor</text>
<rect class="box" x="760" y="64" width="130" height="46" rx="8"/><text class="lbl peq" x="825" y="92" text-anchor="middle">lâmpadas</text>
<g data-s="2"><line class="edge hl" x1="120" y1="76" x2="598" y2="76" marker-end="url(#seta-hl)"/><line class="edge ok" x1="598" y1="100" x2="252" y2="100" marker-end="url(#seta-ok)"/><path class="edge ok" d="M250,112 C 400,175 640,175 825,112" marker-end="url(#seta-ok)"/></g>
</svg></div>
<div class="rows">
<div class="row" data-s="3"><b>Rotores</b><span>cada um é uma permutação; o da direita avança a cada tecla, como um odômetro. Só os rotores: 26<sup>3</sup> = 17 576 posições.</span></div>
<div class="row" data-s="4"><b>Refletor</b><span>liga as letras em pares e manda a corrente de volta por outro caminho.</span></div>
<div class="row" data-s="5"><b>Painel</b><span>troca pares de letras. A chave do dia: rotores, posições iniciais e conexões.</span></div>
</div>`
    },
    {
      titulo: 'O refletor impede que uma letra cifre nela mesma, e isso ajudou a quebrar a Enigma',
      html: `<div class="grid g2" data-s="1">
<div class="card"><span class="lbl">Involutiva</span>Na mesma posição, se A vira G, G vira A: a mesma máquina cifra e decifra.</div>
<div class="card err"><span class="lbl">Nenhuma letra vira ela mesma</span>A corrente nunca volta pelo mesmo fio: A nunca vira A.</div>
</div>
<div class="card hl"><span class="lbl">Exemplo resolvido: cifrado QWERTY, crib provável WET</span>
<ol class="steps mono">
<li data-s="2">Posição 1, sob QWE: nenhuma letra igual → possível</li>
<li data-s="3">Posição 2, sob WER: W = W → impossível</li>
<li data-s="4">Posição 3, sob ERT: T = T → impossível</li>
<li data-s="5">Posição 4, sob RTY: nenhuma igual → possível</li>
</ol></div>
<div class="trap" data-s="6"><h4>Muitas chaves não bastam, de novo</h4><p>As bombes (Turing e Welchman, a partir do trabalho de Rejewski) testavam só as posições que sobravam. E máquinas foram capturadas: Kerckhoffs.</p></div>`
    }
  ]
});

// ======================================================================
// Glossário
// ======================================================================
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
