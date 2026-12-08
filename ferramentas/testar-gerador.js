// Gera muitas discursivas de Matemática e confere as respostas por força bruta.
// Uso: node ferramentas/testar-gerador.js [quantidade-por-tipo]
const G = require('../js/gerador-mat.js');
const N = Number(process.argv[2] || 400);
let falhas = 0;
const falha = (m) => { falhas++; if (falhas < 30) console.log('FALHA ' + m); };
const mod = (a, n) => ((a % n) + n) % n;
const gcd = (a, b) => (b ? gcd(b, a % b) : Math.abs(a));
const invForca = (a, n) => { for (let x = 1; x < n; x++) if (mod(a * x, n) === 1) return x; return null; };
const powForca = (b, e, n) => { let r = 1; for (let i = 0; i < e; i++) r = (r * b) % n; return r; };
const texto = (q) => q.contexto + q.itens.map((i) => i.enunciado + i.esperado).join('');

for (const tipo of Object.keys(G.TIPOS)) {
  let maxNum = 0;
  for (let s = 1; s <= N; s++) {
    const q = G.gerar(tipo, s * 7919 + 13);
    const onde = `${tipo} semente ${q.semente}`;
    // rubrica soma 10 e três itens
    const soma = q.itens.reduce((t, it) => t + it.rubrica.reduce((u, r) => u + r.pontos, 0), 0);
    if (Math.abs(soma - 10) > 1e-9) falha(`${onde}: rubrica soma ${soma}`);
    if (q.itens.length !== 3) falha(`${onde}: ${q.itens.length} itens`);
    const t = texto(q);
    if (/undefined|NaN|null/.test(t)) falha(`${onde}: texto com undefined/NaN/null`);
    // todo "a = q·n + r" escrito tem que bater
    for (const m of t.matchAll(/(-?\d+) = \(?(-?\d+)\)?·(\d+) \+ (\d+)/g)) {
      const [a, qq, n, r] = m.slice(1).map(Number);
      if (a !== qq * n + r || r < 0 || r >= n) falha(`${onde}: divisão errada "${m[0]}"`);
      maxNum = Math.max(maxNum, Math.abs(a));
    }
    if (tipo === 'rsa') {
      const d = q.dados;
      if (d.n !== d.p * d.q || d.phi !== (d.p - 1) * (d.q - 1)) falha(`${onde}: n/φ`);
      if (gcd(d.e, d.phi) !== 1) falha(`${onde}: e não coprimo`);
      if (d.d !== invForca(d.e, d.phi)) falha(`${onde}: d errado`);
      if (d.d === d.e) falha(`${onde}: d = e`);
      if (d.c !== powForca(d.m, d.e, d.n)) falha(`${onde}: c errado`);
      if (d.mDec !== d.m) falha(`${onde}: decifrar não volta`);
    }
    if (tipo === 'aniversario') {
      let semCol = 1; for (let i = 0; i < d_q(q); i++) semCol *= (q.dados.N - i) / q.dados.N;
      if (Math.abs(1 - semCol - q.dados.comCol) > 1e-12) falha(`${onde}: probabilidade`);
    }
    if (tipo === 'hash') {
      const d = q.dados;
      const cad = (ds) => ds.reduce((h, m) => (3 * h + m) % 10, 0);
      if (cad(d.blocos) !== d.cadeia) falha(`${onde}: cadeia`);
      if (cad([6, cad([4, ...d.M])]) !== d.hmac) falha(`${onde}: hmac`);
      if (d.soma % 10 !== d.H) falha(`${onde}: hash letras`);
    }
    if (tipo === 'afim' || tipo === 'inverso') {
      // confere todas as afirmações "x<sup>−1</sup> ≡ y (mod n)"
      for (const m of t.matchAll(/(\d+)<sup>−1<\/sup> ≡ (\d+) \(mod (\d+)\)/g)) {
        const [a, inv, n] = m.slice(1).map(Number);
        if (invForca(a, n) !== inv) falha(`${onde}: inverso errado ${m[0]}`);
      }
    }
  }
  console.log(`${tipo.padEnd(12)} ok até aqui · maior número dividido à mão: ${maxNum}`);
}
function d_q(q) { return q.dados.q; }

// casos conhecidos dos slides
const ee = G._int.euclidesEstendido(7, 26);
if (ee.inverso !== 15) falha('7⁻¹ mod 26 deveria ser 15 (slide)');
if (G._int.euclidesEstendido(8, 15).inverso !== 2) falha('8⁻¹ mod 15 deveria ser 2 (slide)');
if (G._int.cadeia([3, 8, 1]).h !== 2) falha('cadeia 381 deveria dar 2 (slide)');
const hm = (ds) => G._int.cadeia([6, G._int.cadeia([4, ...ds]).h]).h;
if (hm([2, 5]) !== 5 || hm([3, 1]) !== 4 || hm([1, 8]) !== 5) falha('HMAC de brinquedo diverge dos slides (25→5, 31→4, 18→5)');
if (G._int.divisao(-11, 7).r !== 3) falha('−11 mod 7 deveria ser 3 (slide)');
console.log(falhas ? `\n${falhas} falha(s)` : '\nTudo certo.');
process.exit(falhas ? 1 : 0);
