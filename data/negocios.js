window.DATA = window.DATA || {};
window.DATA.negocios = {
  id: 'negocios',
  nome: 'Negócios — Terceiro Setor, Negócios Sociais e Inovação',
  curto: 'Negócios',
  professor: 'Prof. Rafael Jacomossi',
  peso: 1,
  cor: '#FF4545',
  semanas: [
    { n: 1, titulo: 'Aula 1 — Terceiro setor' },
    { n: 2, titulo: 'Aula 2 — Negócios sociais e tecnologia assistiva' },
    { n: 3, titulo: 'Aula 3 — Economia da inovação' }
  ],
  resumos: [],
  decks: [],
  questoes: []
};

/* =====================================================================
   SEMANA 1 — Terceiro setor
   ===================================================================== */

/* =====================================================================
   SEMANA 2 — Negócios sociais e tecnologia assistiva
   ===================================================================== */

/* =====================================================================
   SEMANA 3 — Economia da inovação
   ===================================================================== */

/* =====================================================================
   DECKS
   ===================================================================== */
(function () {
  // Curva normal: média x=370, σ=80 px, base y=240. Cortes em 210 (−2σ), 290 (−1σ), 370 (μ), 450 (+1σ).
  var CE = 'M90,240 L100,239 L110,239 L120,239 L130,238 L140,237 L150,236 L160,235 L170,233 L180,230 L190,227 L200,223 L210,218 L220,212 L230,204 L240,196 L250,186 L260,176 L270,164 L280,152 L290,140';
  var CD = 'M290,140 L300,127 L310,115 L320,104 L330,94 L340,86 L350,80 L360,76 L370,75 L380,76 L390,80 L400,86 L410,94 L420,104 L430,115 L440,127 L450,140 L460,152 L470,164 L480,176 L490,186 L500,196 L510,204 L520,212 L530,218 L540,223 L550,227 L560,230 L570,233 L580,235 L590,236 L600,237 L610,238 L620,239 L630,239 L640,239 L650,240';
  var R = [
    'M90,240 L100,239 L110,239 L120,239 L130,238 L140,237 L150,236 L160,235 L170,233 L180,230 L190,227 L200,223 L210,218 L210,240 Z',
    'M210,240 L210,218 L220,212 L230,204 L240,196 L250,186 L260,176 L270,164 L280,152 L290,140 L290,240 Z',
    'M290,240 L290,140 L300,127 L310,115 L320,104 L330,94 L340,86 L350,80 L360,76 L370,75 L370,240 Z',
    'M370,240 L370,75 L380,76 L390,80 L400,86 L410,94 L420,104 L430,115 L440,127 L450,140 L450,240 Z',
    'M450,240 L450,140 L460,152 L470,164 L480,176 L490,186 L500,196 L510,204 L520,212 L530,218 L540,223 L550,227 L560,230 L570,233 L580,235 L590,236 L600,237 L610,238 L620,239 L630,239 L640,239 L650,240 Z'
  ];
  var COR = ['roxo', 'hl', 'ok', 'warn', 'err'];
  var PCT = ['2,5%', '13,5%', '34%', '34%', '16%'];
  var PX = [160, 252, 330, 410, 520];
  var PY = [228, 228, 200, 200, 232];
  var NOME = ['Inovadores', 'Adotantes iniciais', 'Maioria inicial', 'Maioria tardia', 'Retardatários'];
  var NY = [262, 280, 262, 280, 262];
  var NX = [150, 250, 330, 410, 550];

  function faixa(i, passo) {
    var s = passo ? ' data-s="' + passo + '"' : '';
    return '<g' + s + '><path d="' + R[i] + '" class="' + COR[i] + '"/>' +
      '<text class="lbl peq" x="' + PX[i] + '" y="' + PY[i] + '" text-anchor="middle">' + PCT[i] + '</text>' +
      '<text class="lbl peq" x="' + NX[i] + '" y="' + NY[i] + '" text-anchor="middle">' + NOME[i] + '</text></g>';
  }
  function eixo() {
    return '<line class="edge" x1="70" y1="240" x2="680" y2="240" marker-end="url(#seta)"/>' +
      '<text class="lbl peq muted" x="640" y="232">tempo</text>';
  }
  // Curva com as cinco faixas, dividida em lado esquerdo (16%) e direito (84%) para o abismo poder abrir.
  function curvaDividida(passoAbre) {
    var cls = passoAbre ? ' data-s-cls="' + passoAbre + ':abre"' : '';
    return eixo() +
      '<g class="lado-esq"' + cls + '>' + faixa(0) + faixa(1) + '<path d="' + CE + '" class="curva"/></g>' +
      '<g class="lado-dir"' + cls + '>' + faixa(2) + faixa(3) + faixa(4) + '<path d="' + CD + '" class="curva"/></g>';
  }

  window.DATA.negocios.decks.push({
    id: 'neg-d-rogers-abismo',
    titulo: 'A curva de Rogers e o abismo de Moore no dispositivo de rotinas',
    semana: 3, topico: 'Difusão da inovação',
    descricao: 'A curva de adoção sendo desenhada, os cinco grupos (2,5 / 13,5 / 34 / 34 / 16 %), o abismo abrindo entre adotantes iniciais e maioria inicial, e como o TAPI atravessaria.',
    css: `
.neg-rog .curva { stroke: var(--text); stroke-width: 3; fill: none; }
.neg-rog .traco { stroke: var(--accent); stroke-width: 3; fill: none; stroke-dasharray: 700; stroke-dashoffset: 700; transition: stroke-dashoffset 1.8s ease !important; }
.neg-rog .traco.desenha { stroke-dashoffset: 0; }
.neg-rog .lado-esq.abre { transform: translate(-34px, 0); }
.neg-rog .lado-dir.abre { transform: translate(34px, 0); }
.neg-rog .vale { fill: var(--bg); stroke: var(--err); stroke-width: 2; stroke-dasharray: 5 4; }
.neg-rog .ponte { fill: var(--ok-bg); stroke: var(--ok); stroke-width: 1.5; }
.neg-cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 10px; margin-top: 8px; }
.neg-cards > div { border: 1px solid var(--border); border-radius: 8px; padding: 10px; background: var(--surface2); }
.neg-cards b { display: block; margin-bottom: 4px; }
.neg-cards .msg { color: var(--accent); font-style: italic; }
`,
    slides: [
      { titulo: 'Uma inovação não chega a todos ao mesmo tempo',
        html: '<svg class="neg-rog" viewBox="0 0 740 300">' + eixo() +
          '<line class="edge" x1="70" y1="240" x2="70" y2="50"/>' +
          '<text class="lbl peq muted" x="78" y="60">novos adotantes</text>' +
          '<path d="' + CE + '" class="traco" data-s-cls="1:desenha"/>' +
          '<path d="' + CD + '" class="traco" data-s-cls="1:desenha"/>' +
          '<g data-s="2"><line class="edge hl" x1="370" y1="75" x2="370" y2="240" stroke-dasharray="4 4"/>' +
          '<text class="lbl peq hl" x="380" y="70">pico: metade já adotou</text></g>' +
          '<g data-s="3"><path class="edge hl" d="M150,200 C190,160 230,150 260,140" marker-end="url(#seta-hl)"/>' +
          '<text class="lbl peq" x="110" y="130">cada grupo observa</text><text class="lbl peq" x="110" y="146">o anterior adotar</text></g>' +
          '</svg>',
        notas: 'Passo 1: a curva é desenhada — no eixo horizontal está o tempo, no vertical quantas pessoas adotam a inovação naquele momento. Ela tem forma de sino (Rogers, Diffusion of Innovations, 1962). Passo 2: o pico fica na média; à esquerda dele está metade dos adotantes. Passo 3: a lógica que gera o sino — cada grupo só adota depois de ver o anterior adotar, e a conversa entre pares pesa mais que propaganda.' },

      { titulo: 'Os cinco grupos: 2,5 / 13,5 / 34 / 34 / 16',
        html: '<svg class="neg-rog" viewBox="0 0 740 300">' + eixo() +
          faixa(0, 1) + faixa(1, 2) + faixa(2, 3) + faixa(3, 4) + faixa(4, 5) +
          '<path d="' + CE + '" class="curva"/><path d="' + CD + '" class="curva"/>' +
          '<g data-s="6"><path class="edge hl" d="M90,40 L90,30 L290,30 L290,40"/><text class="lbl peq hl" x="190" y="22" text-anchor="middle">16% — mercado inicial</text>' +
          '<path class="edge" d="M292,40 L292,30 L450,30 L450,40"/><text class="lbl peq" x="371" y="22" text-anchor="middle">68% — as duas maiorias</text>' +
          '<path class="edge" d="M452,40 L452,30 L650,30 L650,40"/><text class="lbl peq" x="551" y="22" text-anchor="middle">16% — retardatários</text></g>' +
          '</svg>',
        notas: 'Cada passo acende um grupo: inovadores (2,5%), adotantes iniciais (13,5%), maioria inicial (34%), maioria tardia (34%) e retardatários (16%). No passo 6, as somas: 2,5 + 13,5 = 16% formam o mercado inicial; 34 + 34 = 68% são o grosso do mercado; e 16 + 68 + 16 = 100%. Os cortes caem a cada desvio-padrão da curva normal, por isso a simetria 16% / 16%.' },

      { titulo: 'O que cada grupo quer ouvir',
        html: '<div class="neg-cards">' +
          '<div data-s="1"><b class="pill">Inovadores</b>Querem ser os primeiros; toleram falhas.<div class="msg">"Teste antes de todo mundo"</div></div>' +
          '<div data-s="2"><b class="pill hl">Adotantes iniciais</b>Buscam vantagem e viram referência.<div class="msg">"Saia na frente"</div></div>' +
          '<div data-s="3"><b class="pill ok">Maioria inicial</b>Pragmáticos: produto completo, testado por pares.<div class="msg">"Funciona e é fácil"</div></div>' +
          '<div data-s="4"><b class="pill">Maioria tardia</b>Céticos: adotam para não ficar para trás.<div class="msg">"Todo mundo já usa"</div></div>' +
          '<div data-s="5"><b class="pill err">Retardatários</b>Só mudam quando o antigo deixa de funcionar.<div class="msg">"Não há alternativa"</div></div>' +
          '</div><p data-s="6" style="margin-top:14px">Repare no salto entre o 2º e o 3º cartão: <span class="destaque">"saia na frente"</span> e <span class="destaque">"funciona e é fácil"</span> são promessas opostas. É aí que Moore vai abrir o abismo.</p>',
        notas: 'Rogers: o mesmo profissional pode ser inovador numa tecnologia e retardatário em outra — o grupo depende da inovação. O ponto que prepara o próximo slide: o adotante inicial compra vantagem e aceita risco; a maioria inicial é pragmática e quer o produto completo, já testado por gente como ela.' },

      { titulo: 'O abismo de Moore se abre',
        html: '<svg class="neg-rog" viewBox="0 0 740 300">' + curvaDividida(2) +
          '<line data-s="1" data-s-out="2" class="edge err" x1="290" y1="60" x2="290" y2="240" stroke-dasharray="5 4"/>' +
          '<text data-s="1" data-s-out="2" class="lbl peq err" x="296" y="58">16% acumulados</text>' +
          '<g data-s="2"><rect class="vale" x="258" y="40" width="64" height="205"/>' +
          '<text class="lbl err" x="290" y="34" text-anchor="middle">ABISMO</text></g>' +
          '<g data-s="3"><text class="lbl peq hl" x="80" y="80">Visionários</text><text class="lbl peq" x="80" y="98">compram a promessa</text></g>' +
          '<g data-s="4"><text class="lbl peq ok" x="500" y="80">Pragmáticos</text><text class="lbl peq" x="500" y="98">compram a solução completa</text></g>' +
          '<g data-s="5"><path class="edge err" d="M200,120 C240,100 300,95 345,110" marker-end="url(#seta-err)"/>' +
          '<line class="edge err" x1="262" y1="92" x2="282" y2="116"/><line class="edge err" x1="282" y1="92" x2="262" y2="116"/>' +
          '<text class="lbl peq err" x="190" y="146">referência não atravessa</text></g>' +
          '</svg>',
        notas: 'Passo 1: o corte entre adotantes iniciais e maioria inicial (16% acumulados). Passo 2: Geoffrey Moore (Crossing the Chasm, 1991) mostrou que ali a curva não é contínua — abre-se um abismo. Passo 3: do lado esquerdo estão os visionários, que compram a promessa. Passo 4: do lado direito, os pragmáticos, que compram a solução completa. Passo 5: por isso os primeiros clientes não servem de referência para a maioria; o pragmático quer ver outro pragmático usando. Pegadinha: o abismo NÃO fica entre inovadores e adotantes iniciais.' },

      { titulo: 'No TAPI: quem está de cada lado',
        html: '<svg class="neg-rog" viewBox="0 0 740 300">' + curvaDividida(0).replace(/class="lado-esq"/, 'class="lado-esq abre"').replace(/class="lado-dir"/, 'class="lado-dir abre"') +
          '<rect class="vale" x="258" y="40" width="64" height="205"/><text class="lbl err" x="290" y="34" text-anchor="middle">ABISMO</text>' +
          '<g data-s="1"><text class="lbl peq hl" x="20" y="70">Piloto FMUSP (TO)</text><text class="lbl peq" x="20" y="88">co-desenha, tolera fios</text><text class="lbl peq" x="20" y="104">e falhas: visionários</text></g>' +
          '<g data-s="2"><text class="lbl peq ok" x="500" y="50">Maioria inicial (exemplo):</text><text class="lbl peq" x="500" y="68">TOs de outros serviços que</text><text class="lbl peq" x="500" y="84">não participaram do projeto</text></g>' +
          '</svg>' +
          '<div data-s="3" class="box-pegadinha" data-titulo="O que a maioria exige e o piloto não exige">' +
          '<ul style="margin:0"><li>Escrever e ajustar a rotina na IDE <b>sem</b> a ajuda dos alunos</li><li>Suporte, reposição de peças, botão que aguenta uso diário</li>' +
          '<li>Treinamento e manual para a terapeuta e o cuidador; dados de saúde tratados conforme a LGPD</li><li>Evidência de resultado vinda de colegas, não de quem fez o projeto</li></ul></div>',
        notas: 'O slide da aula afirma que o piloto na FMUSP são os visionários: a equipe de Terapia Ocupacional que co-desenha o dispositivo compra a promessa e tolera o protótipo. Os passos 2 e 3 são um EXEMPLO construído para estudo (não está nos slides): a maioria inicial seriam terapeutas que não participaram do projeto, e eles exigem o produto inteiro — IDE que a terapeuta usa sozinha, suporte, reposição, treinamento, tratamento de dados de saúde conforme a LGPD e evidência vinda de pares.' },

      { titulo: 'Atravessar: nicho, produto inteiro, depois crescer',
        html: '<svg class="neg-rog" viewBox="0 0 740 300">' + curvaDividida(0).replace(/class="lado-esq"/, 'class="lado-esq abre"').replace(/class="lado-dir"/, 'class="lado-dir abre"') +
          '<rect class="vale" x="258" y="40" width="64" height="205"/>' +
          '<g data-s="1"><rect class="ponte" x="200" y="120" width="180" height="20" rx="4"/><text class="lbl peq" x="290" y="135" text-anchor="middle">1. um nicho</text></g>' +
          '<g data-s="2"><rect class="ponte" x="200" y="144" width="180" height="20" rx="4"/><text class="lbl peq" x="290" y="159" text-anchor="middle">2. produto inteiro</text></g>' +
          '<g data-s="3"><rect class="ponte" x="200" y="168" width="180" height="20" rx="4"/><text class="lbl peq" x="290" y="183" text-anchor="middle">3. dominar o nicho</text></g>' +
          '<g data-s="4"><path class="edge ok" d="M390,130 L470,90" marker-end="url(#seta-ok)"/><text class="lbl peq ok" x="476" y="88">4. só então crescer</text></g>' +
          '<g data-s="5"><text class="lbl peq" x="20" y="40">Rogers no canvas: nota 1–5 nos atributos</text>' +
          '<text class="lbl peq muted" x="20" y="58">vantagem · compatibilidade · simplicidade</text>' +
          '<text class="lbl peq muted" x="20" y="74">testabilidade · observabilidade</text>' +
          '<text class="lbl peq warn" x="20" y="96">decisão da sprint = melhorar o mais fraco</text></g>' +
          '</svg>',
        notas: 'A receita de Moore, como no slide: escolher um nicho, entregar o produto inteiro (suporte, treino, integração) e dominar o nicho antes de crescer. No TAPI, um nicho possível é uma única AVD (vestir-se) num tipo de serviço. Passo 5: a atividade da aula pedia notas de 1 a 5 nos cinco atributos de Rogers e uma decisão de sprint que melhore o atributo mais fraco — por exemplo, simplicidade (IDE que a terapeuta usa sozinha) ou testabilidade (kit de empréstimo). Segundo Rogers, os atributos explicam de 49% a 87% da variação na velocidade de adoção.' }
    ]
  });
})();

/* =====================================================================
   QUESTÕES
   ===================================================================== */
