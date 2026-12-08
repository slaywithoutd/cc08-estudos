/* Gerador de discursivas de Matemática (criptografia).
   Cada questão sai com números sorteados, resolução passo a passo e rubrica.
   Notação do Prof. Mundim: régua A=0 … Z=25 e toda redução escrita como a = q·n + r, 0 ≤ r < n.
   Os números são escolhidos para que tudo seja feito à mão, sem calculadora. */
(function (raiz) {
  'use strict';

  // ---------- aleatoriedade com semente (permite refazer a mesma questão) ----------
  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a = (a + 0x6d2b79f5) >>> 0;
      let t = a;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  const novaSemente = () => Math.floor(Math.random() * 2 ** 31);

  // ---------- aritmética ----------
  const mod = (a, n) => ((a % n) + n) % n;
  const mdc = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
  // a = q·n + r com 0 ≤ r < n (vale para a negativo)
  function divisao(a, n) {
    const q = Math.floor(a / n);
    const r = a - q * n;
    return { q, r, txt: `${a} = ${q < 0 ? '(' + q + ')' : q}·${n} + ${r}` };
  }
  // Euclides estendido para o inverso de a módulo n (tabela r, q, t)
  function euclidesEstendido(a, n) {
    const linhas = [{ r: n, t: 0, q: null, div: null }, { r: a, t: 1, q: null, div: null }];
    while (linhas[linhas.length - 1].r !== 0) {
      const x = linhas[linhas.length - 2], y = linhas[linhas.length - 1];
      const q = Math.floor(x.r / y.r);
      const r = x.r - q * y.r;
      linhas.push({ r, q, t: x.t - q * y.t, div: `${x.r} = ${q}·${y.r} + ${r}`, tConta: `${x.t} − ${q}·(${y.t}) = ${x.t - q * y.t}` });
    }
    const g = linhas[linhas.length - 2].r;
    const tFinal = linhas[linhas.length - 2].t;
    return { linhas, mdc: g, inverso: g === 1 ? mod(tFinal, n) : null, tFinal };
  }
  // exponenciação rápida: base^e mod n por quadrados sucessivos
  function potMod(base, e, n) {
    const bits = e.toString(2);
    const quadrados = []; // base^(2^k) mod n
    let atual = mod(base, n);
    for (let k = 0; 2 ** k <= e; k++) {
      if (k === 0) quadrados.push({ k, exp: 1, val: atual, conta: `${base} mod ${n} = ${atual}` });
      else {
        const sq = atual * atual;
        const d = divisao(sq, n);
        atual = d.r;
        quadrados.push({ k, exp: 2 ** k, val: atual, conta: `${quadrados[k - 1].val}² = ${sq} = ${d.q}·${n} + ${d.r}` });
      }
    }
    const usados = quadrados.filter((qd) => (e & qd.exp) !== 0);
    const produtos = [];
    let acc = 1;
    usados.forEach((qd, i) => {
      if (i === 0) { acc = qd.val; produtos.push(`começa com ${base}^${qd.exp} ≡ ${qd.val}`); return; }
      const p = acc * qd.val;
      const d = divisao(p, n);
      produtos.push(`${acc}·${qd.val} = ${p} = ${d.q}·${n} + ${d.r}  → ${d.r}`);
      acc = d.r;
    });
    return { bits, quadrados, usados, produtos, resultado: acc };
  }

  const LETRA = (n) => String.fromCharCode(65 + n);
  const NUM = (c) => c.charCodeAt(0) - 65;
  const virg = (x, casas = 3) => x.toFixed(casas).replace('.', ',');

  function tabelaEuclides(ee, a, n) {
    const corpo = ee.linhas.map((l, i) => {
      if (i === 0) return `<tr><td>—</td><td>${l.r}</td><td>—</td><td>${l.t}</td><td class="muted">início: r = n</td></tr>`;
      if (i === 1) return `<tr><td>—</td><td>${l.r}</td><td>—</td><td>${l.t}</td><td class="muted">início: r = a</td></tr>`;
      return `<tr><td><code>${l.div}</code></td><td>${l.r}</td><td>${l.q}</td><td>${l.r === 0 ? '—' : l.t}</td><td class="muted">${l.r === 0 ? 'resto 0: para' : `t = ${l.tConta}`}</td></tr>`;
    }).join('');
    return `<div class="tabela-rolavel"><table><thead><tr><th>divisão (a = q·n + r)</th><th>r</th><th>q</th><th>t</th><th>conta de t</th></tr></thead><tbody>${corpo}</tbody></table></div>
      <p>O último resto não nulo é ${ee.mdc}${ee.mdc === 1 ? `, então mdc(${a}, ${n}) = 1 e o inverso existe. O t dessa linha é ${ee.tFinal}` : ''}${ee.mdc === 1 && ee.tFinal < 0 ? `; como é negativo, somamos ${n}: ${ee.tFinal} + ${n} = ${ee.inverso}` : ''}${ee.mdc === 1 ? `. Logo ${a}<sup>−1</sup> ≡ ${ee.inverso} (mod ${n}).` : '.'}</p>`;
  }

  // =====================================================================
  // 1) Cifra afim
  // =====================================================================
  const PALAVRAS = ['CASA', 'BOLO', 'DADO', 'GATO', 'MESA', 'SAPO', 'LUVA', 'PATO', 'FOGO', 'RIMA', 'NOTA', 'VIDA', 'MAPA', 'ROTA', 'TELA', 'FITA', 'LAGO', 'MURO', 'CHAVE', 'PORTA', 'NUVEM', 'SINAL'];
  function afim(rnd) {
    const A_VALIDOS = [3, 5, 7, 9, 11, 15, 17, 19];
    const a = A_VALIDOS[Math.floor(rnd() * A_VALIDOS.length)];
    const b = 1 + Math.floor(rnd() * 25);
    const palavra = PALAVRAS[Math.floor(rnd() * PALAVRAS.length)];
    const letras = palavra.split('');
    const linhasCif = letras.map((ch) => {
      const M = NUM(ch); const v = a * M + b; const d = divisao(v, 26);
      return { ch, M, v, d, C: d.r };
    });
    const cripto = linhasCif.map((l) => LETRA(l.C)).join('');
    const ee = euclidesEstendido(a, 26);
    const ainv = ee.inverso;
    // contraexemplo: a' par colide M e M+13; a' = 13 colide M e M+2
    const A_RUINS = [2, 4, 6, 8, 10, 12, 13];
    const ar = A_RUINS[Math.floor(rnd() * A_RUINS.length)];
    const passo = ar === 13 ? 2 : 13;
    const M1 = NUM(letras[0]); const M2 = mod(M1 + passo, 26);
    const e1 = divisao(ar * M1 + b, 26), e2 = divisao(ar * M2 + b, 26);
    // decifrar a primeira letra do criptograma
    const C0 = linhasCif[0].C;
    const dif = C0 - b; const dDif = divisao(dif, 26);
    const prod = ainv * dDif.r; const dProd = divisao(prod, 26);

    const contexto = `<p>Use a régua de letras A = 0, B = 1, …, Z = 25. A cifra afim com chave K = (a, b) é
      E(M) = (a·M + b) mod 26 e a decifração é D(C) = a<sup>−1</sup>·(C − b) mod 26.
      Considere a chave <strong>K = (${a}, ${b})</strong> e a mensagem <strong>${palavra}</strong>.
      Escreva toda redução módulo 26 na forma a = q·n + r, com 0 ≤ r &lt; n.</p>`;
    const itens = [
      {
        letra: 'a', area: 'Cifra afim',
        enunciado: `Cifre a mensagem ${palavra}, mostrando a conta de cada letra.`,
        esperado: `<div class="tabela-rolavel"><table><thead><tr><th>letra</th><th>M</th><th>${a}·M + ${b}</th><th>redução</th><th>C</th></tr></thead><tbody>
          ${linhasCif.map((l) => `<tr><td>${l.ch}</td><td>${l.M}</td><td>${a}·${l.M} + ${b} = ${l.v}</td><td><code>${l.d.txt}</code></td><td>${l.C} = ${LETRA(l.C)}</td></tr>`).join('')}
          </tbody></table></div><p>Criptograma: <strong>${cripto}</strong>.</p>`,
        rubrica: [
          { criterio: `Converte as letras de ${palavra} em números pela régua A = 0 (${linhasCif.map((l) => l.M).join(', ')})`, pontos: 0.5 },
          { criterio: 'Calcula a·M + b de cada letra e escreve a redução na forma a = q·n + r', pontos: 1.5 },
          { criterio: `Chega ao criptograma correto ${cripto}`, pontos: 1 }
        ]
      },
      {
        letra: 'b', area: 'Bijeção e mdc',
        enunciado: `Explique por que, na cifra afim, o coeficiente a precisa satisfazer mdc(a, 26) = 1. Mostre com a chave K' = (${ar}, ${b}) duas letras diferentes que viram a mesma letra cifrada e diga quantas chaves (a, b) válidas existem.`,
        esperado: `<p>Para decifrar, E precisa ser uma <strong>bijeção</strong> de Z<sub>26</sub> em Z<sub>26</sub>: cada letra cifrada tem que vir de uma única letra clara. Isso exige que a tenha inverso multiplicativo módulo 26, e a<sup>−1</sup> existe ⟺ mdc(a, 26) = 1.</p>
          <p>Com a = ${ar}, mdc(${ar}, 26) = ${mdc(ar, 26)} ≠ 1. Contraexemplo: ${LETRA(M1)} (${M1}) e ${LETRA(M2)} (${M2}):</p>
          <ul><li>${ar}·${M1} + ${b} = ${ar * M1 + b} → <code>${e1.txt}</code> → ${e1.r} = ${LETRA(e1.r)}</li>
          <li>${ar}·${M2} + ${b} = ${ar * M2 + b} → <code>${e2.txt}</code> → ${e2.r} = ${LETRA(e2.r)}</li></ul>
          <p>As duas letras viram ${LETRA(e1.r)}: a função não é injetora, então quem recebe ${LETRA(e1.r)} não sabe qual letra foi enviada. (Em geral, com a par, M e M + 13 colidem, porque ${ar === 13 ? '13·2 = 26 ≡ 0' : `a·13 é múltiplo de 26`}.)</p>
          <p>Valores de a com mdc(a, 26) = 1: 1, 3, 5, 7, 9, 11, 15, 17, 19, 21, 23, 25 → 12 valores. b pode ser qualquer um de 0 a 25 → 26 valores. Total: 12·26 = <strong>312 chaves</strong>.</p>`,
        rubrica: [
          { criterio: 'Diz que a cifra precisa ser bijetora (injetora) para ser decifrável', pontos: 1 },
          { criterio: 'Liga a bijeção à existência de a⁻¹ mod 26, que exige mdc(a, 26) = 1', pontos: 0.75 },
          { criterio: `Mostra duas letras que colidem com a = ${ar}, com as contas`, pontos: 1 },
          { criterio: 'Conta 12 valores de a e chega a 12·26 = 312 chaves', pontos: 0.75 }
        ]
      },
      {
        letra: 'c', area: 'Inverso e decifração',
        enunciado: `Calcule ${a}<sup>−1</sup> mod 26 pelo algoritmo de Euclides estendido e use-o para decifrar a primeira letra do criptograma (${LETRA(C0)}).`,
        esperado: `${tabelaEuclides(ee, a, 26)}
          <p>Conferência: ${a}·${ainv} = ${a * ainv} → <code>${divisao(a * ainv, 26).txt}</code> ✓ (resto 1).</p>
          <p>Decifrando ${LETRA(C0)} = ${C0}: D(${C0}) = ${ainv}·(${C0} − ${b}) mod 26.
          ${C0} − ${b} = ${dif} → <code>${dDif.txt}</code> → ${dDif.r}.
          ${ainv}·${dDif.r} = ${prod} → <code>${dProd.txt}</code> → ${dProd.r} = <strong>${LETRA(dProd.r)}</strong>, a primeira letra de ${palavra} ✓.</p>`,
        rubrica: [
          { criterio: 'Monta as divisões sucessivas de Euclides até resto 1', pontos: 1 },
          { criterio: `Faz a volta (ou a coluna t) e chega a ${a}⁻¹ ≡ ${ainv} (mod 26), corrigindo se der negativo`, pontos: 1.25 },
          { criterio: `Confere que ${a}·${ainv} ≡ 1 (mod 26)`, pontos: 0.5 },
          { criterio: `Decifra ${LETRA(C0)} e recupera ${letras[0]}, tratando C − b negativo corretamente`, pontos: 0.75 }
        ]
      }
    ];
    return { tipo: 'afim', titulo: `Cifra afim com K = (${a}, ${b})`, contexto, itens };
  }

  // =====================================================================
  // 2) Inverso modular por Euclides estendido + congruência linear
  // =====================================================================
  function inverso(rnd) {
    let n, a, ee;
    const composto = (x) => { for (let k = 2; k * k <= x; k++) if (x % k === 0) return true; return false; };
    do {
      n = 30 + Math.floor(rnd() * 51); // 30..80, composto (o item a pede um número sem inverso)
      if (!composto(n)) { ee = null; continue; }
      a = 7 + Math.floor(rnd() * (n - 8));
      ee = euclidesEstendido(a, n);
    } while (!ee || ee.mdc !== 1 || ee.linhas.length < 5 || ee.linhas.length > 7 || ee.inverso === a);
    const c = 2 + Math.floor(rnd() * (n - 3));
    const x = mod(ee.inverso * c, n);
    const dx = divisao(ee.inverso * c, n);
    const verif = divisao(a * x, n);
    // um par com mdc > 1 para o item b
    let a2;
    do { a2 = 4 + Math.floor(rnd() * (n - 5)); } while (mdc(a2, n) === 1);
    const g2 = mdc(a2, n);
    const contexto = `<p>Em Z<sub>${n}</sub>, o inverso multiplicativo de a é o número a<sup>−1</sup> ∈ {0, …, ${n - 1}} tal que a·a<sup>−1</sup> ≡ 1 (mod ${n}).
      Considere <strong>a = ${a}</strong> e <strong>n = ${n}</strong>. Escreva cada divisão na forma a = q·n + r.</p>`;
    const itensEuclides = ee.linhas.slice(2).map((l) => `<li><code>${l.div}</code></li>`).join('');
    const itens = [
      {
        letra: 'a', area: 'mdc por Euclides',
        enunciado: `Calcule mdc(${a}, ${n}) pelo algoritmo de Euclides e diga se ${a} tem inverso módulo ${n}. Em seguida, diga se ${a2} tem inverso módulo ${n}, justificando.`,
        esperado: `<ol>${itensEuclides}</ol><p>O último resto não nulo é 1, então mdc(${a}, ${n}) = 1 e <strong>${a} tem inverso</strong> módulo ${n}.</p>
          <p>Já mdc(${a2}, ${n}) = ${g2} ≠ 1, então ${a2} <strong>não</strong> tem inverso: todo múltiplo ${a2}·k deixa resto múltiplo de ${g2} na divisão por ${n} e nunca chega a 1.</p>`,
        rubrica: [
          { criterio: 'Faz as divisões sucessivas corretas até resto 0', pontos: 1.25 },
          { criterio: `Conclui mdc(${a}, ${n}) = 1 e que o inverso existe`, pontos: 0.75 },
          { criterio: `Mostra que mdc(${a2}, ${n}) = ${g2} e conclui que não há inverso`, pontos: 1 }
        ]
      },
      {
        letra: 'b', area: 'Euclides estendido',
        enunciado: `Calcule ${a}<sup>−1</sup> mod ${n} pelo algoritmo de Euclides estendido e confira o resultado.`,
        esperado: `${tabelaEuclides(ee, a, n)}<p>Conferência: ${a}·${ee.inverso} = ${a * ee.inverso} → <code>${divisao(a * ee.inverso, n).txt}</code> ✓.</p>
          <p class="muted">Equivalente pela volta (substituição): escrevendo 1 como combinação de ${n} e ${a}, o coeficiente de ${a} é ${ee.tFinal}${ee.tFinal < 0 ? `, que vale ${ee.inverso} módulo ${n}` : ''}.</p>`,
        rubrica: [
          { criterio: 'Organiza a tabela (ou a volta) do Euclides estendido sem erro de sinal', pontos: 1.5 },
          { criterio: `Chega a ${a}⁻¹ ≡ ${ee.inverso} (mod ${n}), ajustando valor negativo para 0..${n - 1}`, pontos: 1.25 },
          { criterio: `Confere ${a}·${ee.inverso} ≡ 1 (mod ${n})`, pontos: 0.75 }
        ]
      },
      {
        letra: 'c', area: 'Congruência linear',
        enunciado: `Resolva a congruência ${a}·x ≡ ${c} (mod ${n}) e verifique a solução.`,
        esperado: `<p>Multiplicando os dois lados por ${a}<sup>−1</sup> ≡ ${ee.inverso}: x ≡ ${ee.inverso}·${c} = ${ee.inverso * c} → <code>${dx.txt}</code> → <strong>x = ${x}</strong>.</p>
          <p>Verificação: ${a}·${x} = ${a * x} → <code>${verif.txt}</code> ✓ (resto ${c}).</p>
          <p>A solução é única em Z<sub>${n}</sub> porque mdc(${a}, ${n}) = 1.</p>`,
        rubrica: [
          { criterio: 'Usa o inverso para isolar x (multiplica os dois lados por a⁻¹)', pontos: 1.5 },
          { criterio: `Encontra x = ${x}`, pontos: 1.25 },
          { criterio: 'Verifica substituindo e escrevendo a divisão', pontos: 0.75 }
        ]
      }
    ];
    return { tipo: 'inverso', titulo: `Inverso de ${a} módulo ${n}`, contexto, itens };
  }

  // =====================================================================
  // 3) RSA com p e q pequenos
  // =====================================================================
  function rsa(rnd) {
    // (3,5), (3,7), (5,7) ficam de fora: com φ = 8, 12 ou 24 todo e válido é o próprio inverso (d = e).
    const PARES = [[3, 11], [5, 11], [7, 11], [5, 13], [7, 13]];
    let p, q, n, phi, e, ee, d, m, tent = 0;
    do {
      [p, q] = PARES[Math.floor(rnd() * PARES.length)];
      n = p * q; phi = (p - 1) * (q - 1);
      const candidatos = [3, 5, 7, 11, 13, 17].filter((x) => x < phi && mdc(x, phi) === 1);
      e = candidatos[Math.floor(rnd() * candidatos.length)];
      ee = e ? euclidesEstendido(e, phi) : null;
      d = ee ? ee.inverso : null;
      m = 2 + Math.floor(rnd() * (n - 3));
      tent++;
    } while ((!e || d === e || mdc(m, n) !== 1 || m === n - 1) && tent < 200);
    const cif = potMod(m, e, n);
    const dec = potMod(cif.resultado, d, n);
    const passosPot = (pm, base, exp) => `<p>${exp} em binário = ${pm.bits}<sub>2</sub> = ${pm.usados.map((u) => u.exp).join(' + ')}.</p>
      <div class="tabela-rolavel"><table><thead><tr><th>potência</th><th>conta</th><th>valor mod ${n}</th></tr></thead><tbody>
      ${pm.quadrados.map((qd) => `<tr${(exp & qd.exp) ? ' style="font-weight:700"' : ''}><td>${base}<sup>${qd.exp}</sup></td><td><code>${qd.conta}</code></td><td>${qd.val}</td></tr>`).join('')}
      </tbody></table></div>
      <p>Multiplicando só as potências usadas (em negrito):</p><ul>${pm.produtos.map((x) => `<li><code>${x}</code></li>`).join('')}</ul>
      <p>Resultado: ${base}<sup>${exp}</sup> mod ${n} = <strong>${pm.resultado}</strong>.</p>`;
    const contexto = `<p>Bob gera um par de chaves RSA com os primos <strong>p = ${p}</strong> e <strong>q = ${q}</strong> e expoente público <strong>e = ${e}</strong>.
      Alice quer mandar a mensagem <strong>m = ${m}</strong> (já codificada como número menor que n). Faça as contas à mão, escrevendo as reduções na forma a = q·n + r.</p>`;
    const itens = [
      {
        letra: 'a', area: 'Geração de chaves',
        enunciado: `Calcule n e φ(n) e justifique por que e = ${e} é um expoente público válido. Qual é a chave pública?`,
        esperado: `<p>n = p·q = ${p}·${q} = <strong>${n}</strong>.</p>
          <p>φ(n) = (p − 1)(q − 1) = ${p - 1}·${q - 1} = <strong>${phi}</strong> (quantidade de números de 1 a ${n} primos com ${n}; para n = p·q com p, q primos, vale essa fórmula).</p>
          <p>e precisa satisfazer 1 &lt; e &lt; φ(n) e mdc(e, φ(n)) = 1, senão não existe d. Euclides: ${euclidesEstendido(e, phi).linhas.slice(2).map((l) => `<code>${l.div}</code>`).join(' · ')} → mdc(${e}, ${phi}) = 1 ✓.</p>
          <p>Chave pública: <strong>(e, n) = (${e}, ${n})</strong>.</p>`,
        rubrica: [
          { criterio: `Calcula n = ${n}`, pontos: 0.5 },
          { criterio: `Calcula φ(n) = (p−1)(q−1) = ${phi}`, pontos: 1 },
          { criterio: `Justifica e com mdc(${e}, ${phi}) = 1 (mostrando a conta) e 1 < e < φ`, pontos: 1 },
          { criterio: 'Identifica a chave pública como (e, n)', pontos: 0.5 }
        ]
      },
      {
        letra: 'b', area: 'Chave privada',
        enunciado: `Calcule a chave privada d = e<sup>−1</sup> mod φ(n) pelo algoritmo de Euclides estendido e confira.`,
        esperado: `${tabelaEuclides(ee, e, phi)}<p>Conferência: e·d = ${e}·${d} = ${e * d} → <code>${divisao(e * d, phi).txt}</code> ✓.</p>
          <p>Chave privada: <strong>(d, n) = (${d}, ${n})</strong>. p, q e φ(n) também precisam ficar secretos: quem souber φ(n) calcula d do mesmo jeito.</p>`,
        rubrica: [
          { criterio: 'Aplica Euclides estendido entre e e φ(n) (não entre e e n)', pontos: 1.5 },
          { criterio: `Chega a d = ${d}`, pontos: 1.25 },
          { criterio: `Confere e·d ≡ 1 (mod ${phi})`, pontos: 0.75 }
        ]
      },
      {
        letra: 'c', area: 'Cifrar e decifrar',
        enunciado: `Cifre m = ${m} (c = m<sup>e</sup> mod n) usando exponenciação rápida por quadrados sucessivos e mostre que decifrar (c<sup>d</sup> mod n) devolve m.`,
        esperado: `<h4>Cifrar</h4>${passosPot(cif, m, e)}
          <h4>Decifrar</h4>${passosPot(dec, cif.resultado, d)}
          <p>${cif.resultado}<sup>${d}</sup> mod ${n} = ${dec.resultado} = m ✓. Funciona porque e·d ≡ 1 (mod φ(n)), então m<sup>e·d</sup> ≡ m (mod n) (teorema de Euler).</p>`,
        rubrica: [
          { criterio: 'Decompõe o expoente em potências de 2 (ou usa quadrados sucessivos)', pontos: 0.75 },
          { criterio: 'Reduz mod n a cada passo, sem calcular a potência inteira', pontos: 0.75 },
          { criterio: `Chega a c = ${cif.resultado}`, pontos: 1.25 },
          { criterio: `Decifra e recupera m = ${m} (ou explica por que e·d ≡ 1 garante isso)`, pontos: 0.75 }
        ]
      }
    ];
    return { tipo: 'rsa', titulo: `RSA com p = ${p}, q = ${q}, e = ${e}`, contexto, itens, dados: { p, q, n, phi, e, d, m, c: cif.resultado, mDec: dec.resultado } };
  }

  // =====================================================================
  // 4) Paradoxo do aniversário
  // =====================================================================
  function aniversario(rnd) {
    const COMBOS = [[4, 3], [4, 4], [4, 5], [5, 3], [5, 4], [6, 3]]; // [bits, q]
    const [bits, q] = COMBOS[Math.floor(rnd() * COMBOS.length)];
    const N = 2 ** bits;
    let num = 1; const fatores = [];
    for (let i = 0; i < q; i++) { num *= N - i; fatores.push(N - i); }
    const den = N ** q;
    const g = mdc(num, den);
    const semCol = num / den;
    const comCol = 1 - semCol;
    const pares = (q * (q - 1)) / 2;
    const aprox = pares / N;
    const kBits = [32, 40, 48, 64, 80][Math.floor(rnd() * 5)];
    const contexto = `<p>Um sistema usa uma função hash de brinquedo com saída de <strong>${bits} bits</strong>, ou seja, N = 2<sup>${bits}</sup> = ${N} resumos possíveis, e suponha que os resumos se espalham de forma uniforme.
      Um atacante calcula o hash de <strong>${q} mensagens diferentes</strong>.</p>`;
    const itens = [
      {
        letra: 'a', area: 'Contagem de pares',
        enunciado: `Quantos pares de mensagens podem colidir entre as ${q}? Por que o número de pares, e não o de mensagens, é o que importa no paradoxo do aniversário?`,
        esperado: `<p>Pares = q(q − 1)/2 = ${q}·${q - 1}/2 = <strong>${pares}</strong>.</p>
          <p>Uma colisão é <em>qualquer</em> par com o mesmo resumo, não um par com um resumo fixado. O número de pares cresce com q², por isso a chance de colisão sobe muito mais rápido do que a intuição sugere (com 23 pessoas há 253 pares de aniversários).</p>`,
        rubrica: [
          { criterio: `Calcula ${pares} pares com q(q−1)/2`, pontos: 1.25 },
          { criterio: 'Explica que colisão é entre quaisquer dois e que os pares crescem com q²', pontos: 1.25 }
        ]
      },
      {
        letra: 'b', area: 'Probabilidade exata',
        enunciado: `Calcule a probabilidade exata de haver pelo menos uma colisão entre os ${q} resumos. Compare com a aproximação q(q − 1)/(2N).`,
        esperado: `<p>Probabilidade de <em>não</em> haver colisão: a 1ª mensagem pode ter qualquer resumo, a 2ª tem ${N - 1} de ${N} opções livres, e assim por diante:</p>
          <p>Pr(sem colisão) = ${fatores.join('·')} / ${N}<sup>${q}</sup> = ${num} / ${den}${g > 1 ? ` = ${num / g} / ${den / g}` : ''} ≈ ${virg(semCol)}.</p>
          <p>Pr(pelo menos uma colisão) = 1 − ${virg(semCol)} ≈ <strong>${virg(comCol)}</strong> (${virg(comCol * 100, 1)}%).</p>
          <p>Aproximação: ${pares}/${N} ≈ ${virg(aprox)}. ${aprox > comCol ? 'A aproximação superestima um pouco, porque conta duas vezes os casos com mais de uma colisão.' : 'A aproximação fica próxima.'}</p>`,
        rubrica: [
          { criterio: 'Monta o complemento: 1 − Pr(todos diferentes)', pontos: 1 },
          { criterio: `Escreve o produto ${fatores.join('·')}/${N}^${q}`, pontos: 1.25 },
          { criterio: `Chega a ≈ ${virg(comCol, 2)} (fração ou decimal)`, pontos: 1 },
          { criterio: `Calcula a aproximação ${pares}/${N} e compara`, pontos: 0.75 }
        ]
      },
      {
        letra: 'c', area: 'Custos de ataque',
        enunciado: `Para um hash real de ${kBits} bits, quantas tentativas, em ordem de grandeza, um atacante precisa para (i) achar uma pré-imagem e (ii) achar uma colisão? Quantos bits de segurança contra colisão esse hash oferece?`,
        esperado: `<p>(i) Pré-imagem: força bruta sobre 2<sup>${kBits}</sup> resumos; no pior caso 2<sup>${kBits}</sup> tentativas e, em média, 2<sup>${kBits - 1}</sup>.</p>
          <p>(ii) Colisão: pelo paradoxo do aniversário, por volta de √(2<sup>${kBits}</sup>) = 2<sup>${kBits / 2}</sup> tentativas.</p>
          <p>Segurança contra colisão: <strong>${kBits / 2} bits</strong>. Por isso, para s bits de segurança, o hash precisa ter n = 2s bits de saída (SHA-256 dá 128 bits de segurança contra colisão).</p>`,
        rubrica: [
          { criterio: `Pré-imagem: 2^${kBits} no pior caso e 2^${kBits - 1} em média`, pontos: 1.5 },
          { criterio: `Colisão: ≈ 2^${kBits / 2} pelo paradoxo do aniversário`, pontos: 1.5 },
          { criterio: `Conclui ${kBits / 2} bits de segurança (metade da saída)`, pontos: 0.5 }
        ]
      }
    ];
    return { tipo: 'aniversario', titulo: `Paradoxo do aniversário: ${q} resumos de ${bits} bits`, contexto, itens, dados: { N, q, comCol } };
  }

  // =====================================================================
  // 5) Hash de brinquedo, cadeia de Merkle–Damgård e HMAC (estilo das aulas)
  // =====================================================================
  function cadeia(digitos) {
    let h = 0; const passos = [];
    for (const m of digitos) {
      const v = 3 * h + m; const d = divisao(v, 10);
      passos.push({ h, m, v, d, novo: d.r });
      h = d.r;
    }
    return { h, passos };
  }
  function hashBrinquedo(rnd) {
    const PAL3 = ['SOL', 'MAR', 'CEU', 'LUA', 'RIO', 'PAZ', 'MEL', 'COR', 'DIA', 'LEI', 'SIM', 'NAO', 'BIT', 'CHA', 'GOL'];
    const pal = PAL3[Math.floor(rnd() * PAL3.length)];
    const vals = pal.split('').map(NUM);
    const soma = vals.reduce((x, y) => x + y, 0);
    const dH = divisao(soma, 10);
    const anagrama = pal.split('').reverse().join('') === pal ? pal[1] + pal[0] + pal[2] : pal.split('').reverse().join('');
    // bloco de 3 ou 4 dígitos para a cadeia
    const tam = 3 + Math.floor(rnd() * 2);
    const blocos = Array.from({ length: tam }, (_, i) => (i === 0 ? 1 + Math.floor(rnd() * 9) : Math.floor(rnd() * 10)));
    const ch = cadeia(blocos);
    // HMAC de brinquedo: H(K2 ∥ H(K1 ∥ M)), K1 = 4, K2 = 6, M de 2 dígitos
    const M = [1 + Math.floor(rnd() * 9), Math.floor(rnd() * 10)];
    const dentro = cadeia([4, ...M]);
    const fora = cadeia([6, dentro.h]);
    const linhaCadeia = (c) => c.passos.map((p, i) => `<li>h<sub>${i + 1}</sub> = f(${p.h}, ${p.m}) = 3·${p.h} + ${p.m} = ${p.v} → <code>${p.d.txt}</code> → <strong>${p.novo}</strong></li>`).join('');
    const contexto = `<p>Usaremos três "brinquedos" das aulas, todos com resumo de um dígito:</p>
      <ul><li><strong>Hash de letras:</strong> H(palavra) = (soma das letras na régua A = 0 … Z = 25) mod 10.</li>
      <li><strong>Cadeia de Merkle–Damgård:</strong> blocos de um dígito m<sub>1</sub>, m<sub>2</sub>, …, IV = h<sub>0</sub> = 0 e função de compressão f(h, m) = (3h + m) mod 10. O resumo é o último h.</li>
      <li><strong>HMAC de brinquedo:</strong> HMAC(M) = H(K2 ∥ H(K1 ∥ M)), em que H é a cadeia acima, ∥ é concatenar dígitos, K1 = 4 e K2 = 6.</li></ul>`;
    const itens = [
      {
        letra: 'a', area: 'Hash e colisão',
        enunciado: `Calcule H(${pal}) com o hash de letras. Depois, dê outra palavra com o mesmo resumo e explique por que colisões são inevitáveis em qualquer função hash.`,
        esperado: `<p>${pal.split('').map((c, i) => `${c} = ${vals[i]}`).join(', ')}. Soma = ${vals.join(' + ')} = ${soma} → <code>${dH.txt}</code> → <strong>H(${pal}) = ${dH.r}</strong>.</p>
          <p>Colisão: <strong>${anagrama}</strong> tem as mesmas letras, logo a mesma soma e o mesmo resumo ${dH.r} (a soma não enxerga a ordem). Qualquer palavra cuja soma deixe resto ${dH.r} serve.</p>
          <p>Inevitável pelo princípio da casa dos pombos: há infinitas mensagens e só 10 resumos (em geral, 2<sup>n</sup>), então alguma gaveta recebe mais de uma mensagem. Segurança não é "não ter colisão", é ser inviável <em>encontrar</em> uma.</p>`,
        rubrica: [
          { criterio: `Calcula a soma ${soma} e H = ${dH.r} na forma a = q·n + r`, pontos: 1 },
          { criterio: 'Apresenta uma segunda mensagem com o mesmo resumo e mostra a conta', pontos: 1 },
          { criterio: 'Justifica pela casa dos pombos (domínio infinito, contradomínio finito)', pontos: 1 }
        ]
      },
      {
        letra: 'b', area: 'Merkle–Damgård',
        enunciado: `Calcule o resumo da mensagem de blocos ${blocos.join(', ')} pela cadeia de brinquedo, mostrando cada h<sub>i</sub>.`,
        esperado: `<p>h<sub>0</sub> = IV = 0.</p><ol class="passos">${linhaCadeia(ch)}</ol><p>Resumo: <strong>${ch.h}</strong>. Cada bloco entra junto com o estado anterior, por isso mudar um bloco do começo muda todos os estados seguintes.</p>`,
        rubrica: [
          { criterio: 'Começa de h₀ = IV = 0 e aplica f bloco a bloco, na ordem', pontos: 1.25 },
          { criterio: 'Reduz cada valor mod 10 corretamente', pontos: 1.25 },
          { criterio: `Chega ao resumo ${ch.h}`, pontos: 1 }
        ]
      },
      {
        letra: 'c', area: 'HMAC',
        enunciado: `Calcule HMAC(${M.join('')}) e explique por que Mallory, que altera a mensagem no caminho, consegue enganar Bob se ele usar só H(M), mas não se usar o HMAC.`,
        esperado: `<p><strong>Dentro:</strong> H(K1 ∥ M) = H(4, ${M.join(', ')}):</p><ol class="passos">${linhaCadeia(dentro)}</ol>
          <p><strong>Fora:</strong> H(K2 ∥ ${dentro.h}) = H(6, ${dentro.h}):</p><ol class="passos">${linhaCadeia(fora)}</ol>
          <p><strong>HMAC(${M.join('')}) = ${fora.h}</strong>.</p>
          <p>Com hash sem chave, Mallory troca M por M' e recalcula H(M'), porque H é pública: Bob confere e aceita. No HMAC o resumo depende de K1 e K2, que só Alice e Bob conhecem; Mallory não consegue calcular o HMAC de M'. A camada de fora (K2) impede a extensão de comprimento que o ingênuo H(K ∥ M) permite. O HMAC garante integridade e autenticidade, mas não sigilo nem não repúdio (as duas pontas têm a mesma chave).</p>`,
        rubrica: [
          { criterio: `Calcula o hash interno H(4 ∥ ${M.join('')}) = ${dentro.h}`, pontos: 1 },
          { criterio: `Calcula o externo e chega a HMAC = ${fora.h}`, pontos: 1 },
          { criterio: 'Explica que sem chave Mallory recalcula o hash e com chave não', pontos: 1 },
          { criterio: 'Cita que HMAC dá integridade + autenticidade, não sigilo/não repúdio (ou a extensão de comprimento)', pontos: 0.5 }
        ]
      }
    ];
    return { tipo: 'hash', titulo: `Hash de brinquedo, cadeia e HMAC (${pal})`, contexto, itens, dados: { soma, H: dH.r, blocos, cadeia: ch.h, M, hmac: fora.h } };
  }

  const TIPOS = {
    afim: { nome: 'Cifra afim (e por que a precisa ser coprimo de 26)', fn: afim },
    inverso: { nome: 'Inverso modular por Euclides estendido', fn: inverso },
    rsa: { nome: 'RSA com p e q pequenos', fn: rsa },
    aniversario: { nome: 'Paradoxo do aniversário (colisão de hash)', fn: aniversario },
    hash: { nome: 'Hash de brinquedo, Merkle–Damgård e HMAC', fn: hashBrinquedo }
  };

  function gerar(tipo, semente) {
    const s = Number.isInteger(semente) ? semente : novaSemente();
    const chaves = Object.keys(TIPOS);
    const rnd = mulberry32(s);
    const t = tipo && TIPOS[tipo] ? tipo : chaves[Math.floor(rnd() * chaves.length)];
    const q = TIPOS[t].fn(mulberry32(s + 7919));
    q.id = `mat-gen-${t}-${s}`;
    q.semente = s;
    q.materia = 'matematica';
    return q;
  }

  const API = { TIPOS, gerar, _int: { mod, mdc, divisao, euclidesEstendido, potMod, cadeia, mulberry32 } };
  raiz.GeradorMat = API;
  if (typeof module !== 'undefined') module.exports = API;
})(typeof window !== 'undefined' ? window : globalThis);
