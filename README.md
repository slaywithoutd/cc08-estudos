# Estudos · Prova do Módulo 8 (CC, Inteli 2026-2B-T15)

Site estático de estudos: resumos por semana, decks animados, questões estilo ENADE com gabarito comentado,
simulado da prova e gerador de discursivas.

## Como abrir

Dê dois cliques em `index.html`. Pronto: não precisa de servidor, internet, instalação nem build.
Funciona no Chrome, Edge e Firefox, no computador e no celular.

O progresso (respostas, acertos por tópico, decks vistos, "revisar depois", notas de discursivas e
simulados) fica salvo no próprio navegador. Em **Configurações** dá para exportar, importar e zerar.

## O que tem

- **Início**: matérias, progresso de cada uma, pontos fracos e o botão **Simulado da prova**.
- **Matéria**: abas de Resumos (por semana e tópico), Decks (← → navegam), Questões (filtros por semana,
  tópico, dificuldade e situação; teclas A–E respondem) e Desempenho por tópico.
- **Simulado**: objetivas sorteadas na proporção do peso de cada matéria, 1 discursiva de Matemática gerada
  na hora + 1 de Computação, cronômetro opcional, resultado com erros por tópico e gabarito comentado.
- **Discursivas**:
  - Matemática: gerador com números sorteados (cifra afim, inverso por Euclides estendido, RSA, paradoxo do
    aniversário, hash de brinquedo/HMAC), todos com resolução passo a passo e rubrica.
  - Computação: cenários integrados com itens a/b/c, resposta esperada e rubrica para autoavaliação.
- **Revisar**: questões marcadas com ☆ e as que você errou.

### IA (opcional)

Em **Configurações**, cole uma chave da API da Anthropic para aparecerem os botões **Gerar nova discursiva
com IA** e **Corrigir com IA**. A chave fica só no `localStorage` deste navegador e é enviada apenas para
`api.anthropic.com` (com o cabeçalho de acesso direto pelo navegador). Cada uso é cobrado na sua conta.
Sem chave, os botões não aparecem e o resto do site funciona normalmente.

## Estrutura

```
index.html            página única (rotas por #hash)
css/style.css         tema escuro de alto contraste
js/util.js            utilitários, catálogo e progresso (localStorage)
js/quiz.js            questão objetiva (treino, prova, revisão)
js/deck.js            motor dos decks animados
js/gerador-mat.js     gerador de discursivas de Matemática
js/discursivas.js     tela e componente das discursivas
js/ia.js              chamada opcional à API da Anthropic
js/simulado.js        simulado
js/app.js             roteador e telas
data/<matéria>.js     conteúdo de cada matéria (window.DATA.<id> = {...})
data/discursivas.js   cenários da discursiva de Computação
ferramentas/          validador e teste do gerador (opcionais, rodam com Node)
```

## Como adicionar questões

1. Abra o arquivo da matéria em `data/` (ex.: `data/programacao.js`).
2. Acrescente um objeto na lista `questoes` (ou no fim do arquivo, com
   `window.DATA.programacao.questoes.push({...})`):

```js
{ id: 'prog-q99',                 // único e que nunca muda (o progresso usa o id)
  semana: 5, topico: 'Análise sintática', dificuldade: 'média',   // 'fácil' | 'média' | 'difícil'
  formato: 'multipla',            // 'multipla' | 'assercao-razao' | 'afirmativas' | 'codigo' | 'vf-soma'
  enunciado: `<p>Texto-base…</p><p>Comando…</p>`,
  alternativas: ['A…', 'B…', 'C…', 'D…', 'E…'],
  correta: 1,                     // 0 = A, 1 = B, …
  comentarios: ['por que A está errada', 'por que B está certa', '…', '…', '…'],
  comentario: 'comentário geral (opcional)' }
```

Em asserção-razão, omita `alternativas`: o site usa as 5 alternativas-padrão do ENADE.

3. Salve e recarregue a página.

Para conferir os arquivos (campos faltando, ids repetidos, HTML desbalanceado, contagem por matéria), se
tiver Node instalado:

```
node ferramentas/validar.js
node ferramentas/testar-gerador.js
```

O formato completo (resumos, decks com animação por passos, cenários discursivos) está em
`ferramentas/FORMATO.md`.

## Nova matéria

Crie `data/<id>.js` no mesmo formato, inclua `<script src="data/<id>.js">` no `index.html` e acrescente o id
na lista `ORDEM` em `js/util.js`.
