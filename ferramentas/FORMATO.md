# Formato dos arquivos de dados

Cada matéria fica em `data/<id>.js`. O arquivo é JavaScript comum (não JSON), carregado por
`<script>` a partir de `file://`, então **não use `fetch`, `import` nem `export`**. Pode usar template
strings com crase para HTML longo e pode ter funções (nos decks).

```js
window.DATA = window.DATA || {};
window.DATA.programacao = {
  id: 'programacao',                 // igual ao nome do arquivo
  nome: 'Programação — Linguagens Formais e Compiladores',
  curto: 'Programação',
  professor: 'Prof. Fillipe Resina',
  peso: 3,                           // peso no sorteio do simulado (Computação e Matemática = 3, Embarcados = 2, demais = 1)
  cor: '#7cc4ff',
  semanas: [ { n: 1, titulo: 'Linguagens formais e autômatos' }, /* ... */ ],
  resumos: [ /* ver abaixo */ ],
  decks: [ /* ver abaixo */ ],
  questoes: [ /* ver abaixo */ ]
};
```

IDs únicos e estáveis (o progresso salvo usa eles): prefixo da matéria + algo legível, ex.
`prog-q01`, `prog-r-s01-automatos`, `prog-d-afd`. **Nunca reutilize um id para outra coisa.**

## Resumo

```js
{ id: 'prog-r-s01-afd', semana: 1, topico: 'Autômatos finitos', titulo: 'AFD e AFN',
  fonte: 'slides',           // 'slides' | 'autoestudo' | 'misto'
  html: `<p>...</p>` }
```

Classes prontas para o HTML do resumo (já estilizadas):

| Classe | Uso |
|---|---|
| `<div class="box-def">` | definição formal |
| `<div class="box-exemplo">` | exemplo resolvido passo a passo |
| `<div class="box-pegadinha">` | pegadinha de prova |
| `<div class="box-formula">` | fórmula (fonte mono) |
| `<div class="box-projeto">` | ligação com o projeto TAPI (módulo de rotinas) |
| `<div class="box-dica">` | dica de estudo |
| `<div class="box-fonte">` | aviso de que o trecho vem do autoestudo, não dos slides |
| `data-titulo="..."` em qualquer box | troca o rótulo padrão |
| `<ol class="passos">` | lista numerada em bolinhas, boa para passo a passo |
| `<figure class="diagrama"><svg>…</svg><figcaption>…</figcaption></figure>` | diagrama |
| `<div class="tabela-rolavel"><table>…</table></div>` | tabela larga |
| `<pre><code>…</code></pre>` | código (escape `<` como `&lt;`) |

Sem bibliotecas: fórmulas em HTML (`x<sup>2</sup>`, `a<sub>i</sub>`, `≡`, `φ`, `·`, `⌊ ⌋`).

## Questão objetiva (estilo ENADE)

```js
{ id: 'prog-q01', semana: 1, topico: 'Autômatos finitos', dificuldade: 'fácil',  // 'fácil' | 'média' | 'difícil'
  formato: 'multipla',       // 'multipla' | 'assercao-razao' | 'afirmativas' | 'codigo' | 'vf-soma'
  enunciado: `<p>Texto-base contextualizado…</p><p>Comando da questão.</p>`,
  alternativas: ['texto A', 'texto B', 'texto C', 'texto D', 'texto E'],   // exatamente 5, HTML permitido
  correta: 2,                // índice 0..4  (0 = A)
  comentarios: ['Por que A está errada…', 'Por que B…', 'Por que C está CERTA…', 'Por que D…', 'Por que E…'],
  comentario: 'Comentário geral opcional (conceito-chave, como resolver).' }
```

- `formato: 'assercao-razao'`: o enunciado traz as asserções I e II com "PORQUE" entre elas; **omita
  `alternativas`** e o site preenche as 5 alternativas-padrão do ENADE, nesta ordem:
  A) I e II verdadeiras, e II justifica I · B) I e II verdadeiras, mas II não justifica I ·
  C) I verdadeira, II falsa · D) I falsa, II verdadeira · E) I e II falsas.
  `comentarios` continua obrigatório com 5 itens.
- `formato: 'afirmativas'`: enunciado com I, II, III (IV); alternativas do tipo "I, apenas.", "I e III, apenas."…
- `formato: 'vf-soma'` (estilo do Prof. Mundim): itens 01, 02, 04 (08); as 5 alternativas são somas possíveis.
- Distratores plausíveis: erro de conta típico, confusão de conceito vizinho, inversão de causa/efeito.
- Varie a letra correta (distribuição próxima de uniforme entre A–E).

## Deck animado

```js
{ id: 'prog-d-afd', titulo: 'AFD consumindo uma cadeia', semana: 1, topico: 'Autômatos finitos',
  descricao: 'Uma linha sobre o que o deck mostra.',
  css: `.meu-deck .x { … }`,           // opcional, injetado só nesse deck
  script: function (palco, passo, iSlide) { },   // opcional, chamado a cada passo
  slides: [
    { titulo: 'Título do slide', html: `<svg viewBox="0 0 700 260">…</svg>`, notas: 'Explicação que aparece abaixo.',
      script: function (palco, passo) { } }  // opcional
  ] }
```

**Sistema de passos** (sem JavaScript): dentro do `html` do slide,

- `data-s="3"`: o elemento aparece (fade) a partir do passo 3;
- `data-s-out="5"`: o elemento some a partir do passo 5;
- `data-s-cls="2:hl 4:ok"`: ganha a classe `hl` a partir do passo 2 e `ok` a partir do 4
  (vários pares separados por espaço; a classe é retirada ao voltar).
- `data-s-cls="2:hl 3:-hl 5:hl"`: o `-` tira a classe naquele passo (aqui `hl` fica ligada nos passos 2 e
  5 em diante). Para cada classe vale o par de maior passo ≤ passo atual. Ideal para "estado atual" de
  autômato, que acende e apaga.

O número de passos de cada slide é o maior número usado. ← → (ou espaço) andam passo a passo e trocam de
slide no fim. Transições de `fill`, `stroke`, `opacity` e `transform` já são animadas, então um
`data-s-cls="3:mv"` com `.mv { transform: translate(120px, 0) }` no `css` do deck faz o elemento deslizar.

Classes de SVG prontas: `.node` (estado/caixa), `.box`, `.edge` (linha), `.lbl` (texto; `.mono`, `.peq`,
`.muted`), e as cores `.hl` (azul), `.ok` (verde), `.err` (vermelho), `.warn` (amarelo), `.roxo`, `.dim`.
Setas: `marker-end="url(#seta)"`, `url(#seta-hl)`, `url(#seta-ok)`, `url(#seta-err)`.

Classes de HTML prontas: `.fita` com `.cel` (fita/células; `.cel.hl/.ok/.err/.warn/.dim`), `.pilha` com
`.cel` (pilha que cresce para cima), `.token` (`<span class="token"><b>ID</b>x</span>`), `.cols`, `.pill`,
`.destaque`, `.grande-num`, e `<table class="pipe">` com `td.IF .ID .EX .MEM .WB .stall .fwd`.

Use `script` só quando o passo depende de conta (ex.: hash de verdade, probabilidade). `palco` é o elemento
do slide; não use `fetch` nem `crypto.subtle` (não funciona em `file://` em todos os navegadores).

## Discursivas de Computação (`data/discursivas.js`)

```js
window.DATA = window.DATA || {};
window.DATA.discursivas = [
  { id: 'disc-01', titulo: 'Módulo de rotinas: do texto ao LED',
    temas: ['autômatos', 'pipeline', 'UART'],
    contexto: `<p>Cenário…</p>`,
    itens: [
      { letra: 'a', area: 'Linguagens formais e compiladores', enunciado: `…`, esperado: `…`,
        rubrica: [ { criterio: 'Identifica que…', pontos: 1 }, … ] },
      { letra: 'b', area: 'Arquitetura e sistemas operacionais', … },
      { letra: 'c', area: 'Sistemas embarcados e comunicação', … }
    ] }
];
```

A soma das rubricas de cada cenário deve dar **10 pontos**.

## Conferir

```
node ferramentas/validar.js
```

Mostra contagens por matéria e aponta campos faltando, ids repetidos, alternativas ≠ 5, HTML desbalanceado.
