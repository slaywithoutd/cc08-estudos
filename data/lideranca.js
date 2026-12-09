window.DATA = window.DATA || {};
window.DATA.lideranca = {
  id: 'lideranca',
  nome: 'Liderança — Poder, Hierarquia e Times',
  curto: 'Liderança',
  professor: 'Prof. Marcelo Gonçalves',
  peso: 1,
  cor: '#2E86C1',
  semanas: [
    { n: 1, titulo: 'Aula 1 — Poder, hierarquia e o caso Challenger' },
    { n: 2, titulo: 'Aula 2 — Team building e as 5 disfunções' }
  ],
  resumos: [],
  decks: [],
  questoes: []
};

/* =====================================================================
   SEMANA 1 — Poder, hierarquia e o caso Challenger (aula de 30/10)
   ===================================================================== */

/* =====================================================================
   SEMANA 2 — Team building e as 5 disfunções (aula de 25/11)
   ===================================================================== */

/* =====================================================================
   DECKS
   ===================================================================== */
window.DATA.lideranca.decks.push(
{ id: 'lid-d-challenger',
  titulo: 'A véspera do Challenger: do alerta à explosão',
  semana: 1, topico: 'Caso Challenger',
  descricao: 'O O-ring no frio, a linha do tempo 18h → 21h → 23h → 07h38 → 73 s com as pressões e a inversão do ônus da prova acendendo, e a transposição para um squad de software.',
  css: `
.lid-ch .termo { fill: var(--accent); }
.lid-ch .termo.frio { transform: translate(0, 133px) scale(1, 0.3); }
.lid-ch .anel { fill: var(--ok-bg); stroke: var(--ok); stroke-width: 3; }
.lid-ch .anel.duro { fill: var(--err-bg); stroke: var(--err); transform: scale(0.8); transform-box: fill-box; transform-origin: center; }
.lid-ch .pressao.warn { fill: var(--warn-bg); stroke: var(--warn); }
.lid-ch .pressao { fill: var(--surface2); stroke: var(--border); stroke-width: 1.5; }
.lid-ch .selo { fill: var(--err-bg); stroke: var(--err); stroke-width: 2; }
.lid-lista li { margin: 4px 0; }
`,
  slides: [
    { titulo: 'O problema físico: borracha no frio',
      html: `<svg class="lid-ch" viewBox="0 0 760 280">
<rect x="250" y="40" width="110" height="200" class="box"/>
<rect x="400" y="40" width="110" height="200" class="box"/>
<text class="lbl peq muted" x="305" y="260" text-anchor="middle">segmento do SRB</text>
<text class="lbl peq muted" x="455" y="260" text-anchor="middle">segmento do SRB</text>
<circle cx="380" cy="140" r="18" class="anel" data-s-cls="2:duro"/>
<text class="lbl peq" x="380" y="30" text-anchor="middle">junta de campo + O-ring</text>
<rect x="80" y="40" width="24" height="160" rx="12" class="box"/>
<rect x="86" y="60" width="12" height="130" rx="6" class="termo" data-s-cls="1:frio"/>
<text class="lbl peq" x="60" y="220">temperatura</text>
<text class="lbl warn" x="120" y="120" data-s="1">≈ 0 °C</text>
<text class="lbl peq err" x="560" y="120" data-s="2">perde elasticidade:</text>
<text class="lbl peq err" x="560" y="138" data-s="2">não sela a junta</text>
<g data-s="3"><path class="edge err" d="M380,100 L380,60 L560,60" marker-end="url(#seta-err)"/>
<text class="lbl peq err" x="565" y="64">gás quente vaza</text>
<text class="lbl peq" x="565" y="82">nos primeiros 0,6 s</text></g>
<text class="lbl" x="380" y="200" text-anchor="middle" data-s="4">o risco era conhecido pelos engenheiros</text>
</svg>`,
      notas: 'Passo 1: a previsão para a manhã do lançamento era perto de 0 °C. Passo 2: nessa temperatura, o O-ring de borracha sintética perde elasticidade e não sela a junta de campo dos foguetes auxiliares (SRB) na ignição. Passo 3: nos primeiros 0,6 s, gás quente vaza; isso leva à deterioração estrutural e à explosão do tanque externo. Passo 4: o ponto da aula — o mecanismo físico era conhecido. A pergunta é por que o alerta não parou o lançamento.' },

    { titulo: 'A véspera, hora a hora',
      html: `<svg class="lid-ch" viewBox="0 0 760 330">
<rect class="pressao" data-s-cls="2:warn" x="15" y="12" width="172" height="48" rx="6"/>
<rect class="pressao" data-s-cls="2:warn" x="200" y="12" width="172" height="48" rx="6"/>
<rect class="pressao" data-s-cls="2:warn" x="385" y="12" width="172" height="48" rx="6"/>
<rect class="pressao" data-s-cls="2:warn" x="570" y="12" width="172" height="48" rx="6"/>
<text class="lbl peq" x="101" y="32" text-anchor="middle">Cronograma</text><text class="lbl peq muted" x="101" y="50" text-anchor="middle">48 missões/ano</text>
<text class="lbl peq" x="286" y="32" text-anchor="middle">Visibilidade</text><text class="lbl peq muted" x="286" y="50" text-anchor="middle">ao vivo, professora a bordo</text>
<text class="lbl peq" x="471" y="32" text-anchor="middle">Discurso presidencial</text><text class="lbl peq muted" x="471" y="50" text-anchor="middle">Estado da União, à noite</text>
<text class="lbl peq" x="656" y="32" text-anchor="middle">Contratos futuros</text><text class="lbl peq muted" x="656" y="50" text-anchor="middle">Thiokol depende da NASA</text>
<g data-s="2"><path class="edge err" d="M101,62 L230,150" marker-end="url(#seta-err)"/><path class="edge err" d="M286,62 L250,150" marker-end="url(#seta-err)"/>
<path class="edge err" d="M471,62 L380,150" marker-end="url(#seta-err)"/><path class="edge err" d="M656,62 L400,150" marker-end="url(#seta-err)"/></g>
<g data-s="2"><rect class="selo" x="150" y="84" width="300" height="30" rx="6"/>
<text class="lbl peq err" x="300" y="104" text-anchor="middle">ÔNUS INVERTIDO: "prove que NÃO é seguro"</text></g>
<line class="edge" x1="40" y1="170" x2="725" y2="170"/>
<text class="lbl peq muted" x="90" y="140" text-anchor="middle">18h00</text>
<text class="lbl peq muted" x="240" y="140" text-anchor="middle">21h00</text>
<text class="lbl peq muted" x="390" y="140" text-anchor="middle">23h00</text>
<text class="lbl peq muted" x="540" y="140" text-anchor="middle">07h38</text>
<text class="lbl peq muted" x="680" y="140" text-anchor="middle">+73 s</text>
<circle cx="90" cy="170" r="13" class="node" data-s-cls="1:hl"/>
<circle cx="240" cy="170" r="13" class="node" data-s-cls="2:err"/>
<circle cx="390" cy="170" r="13" class="node" data-s-cls="3:err"/>
<circle cx="540" cy="170" r="13" class="node" data-s-cls="4:warn"/>
<circle cx="680" cy="170" r="13" class="node" data-s-cls="5:err"/>
<g data-s="1"><text class="lbl peq" x="90" y="205" text-anchor="middle">McDonald e Boisjoly:</text><text class="lbl peq" x="90" y="221" text-anchor="middle">0 °C inviabiliza</text><text class="lbl peq" x="90" y="237" text-anchor="middle">lançar com segurança</text></g>
<g data-s="2"><text class="lbl peq" x="240" y="205" text-anchor="middle">NASA pressiona:</text><text class="lbl peq" x="240" y="221" text-anchor="middle">"lançar em abril?"</text><text class="lbl peq err" x="240" y="237" text-anchor="middle">o ônus muda de lado</text></g>
<g data-s="3"><text class="lbl peq" x="390" y="205" text-anchor="middle">Executivos decidem</text><text class="lbl peq err" x="390" y="221" text-anchor="middle">sem os engenheiros</text><text class="lbl peq" x="390" y="237" text-anchor="middle">McDonald não assina</text></g>
<g data-s="4"><text class="lbl peq" x="540" y="205" text-anchor="middle">Challenger decola</text></g>
<g data-s="5"><text class="lbl peq err" x="680" y="205" text-anchor="middle">a falha prevista</text><text class="lbl peq err" x="680" y="221" text-anchor="middle">acontece: 7 mortos</text></g>
<text class="lbl" x="380" y="300" text-anchor="middle" data-s="6">Não faltou informação técnica. Faltou voz.</text>
</svg>`,
      notas: 'Passo 1 (18h): os engenheiros Allan McDonald e Roger Boisjoly alertam que 0 °C inviabiliza o lançamento. Passo 2 (21h): as quatro pressões acendem — cronograma (48 missões/ano para justificar orçamento), visibilidade (a professora Christa McAuliffe a bordo, ao vivo), discurso de Reagan naquela noite, e a dependência da Thiokol em relação à NASA. Lawrence Mulloy ironiza ("querem que eu lance em abril?") e o ônus da prova se inverte. Passo 3 (23h): executivos da Thiokol se reúnem sem os engenheiros e assinam; McDonald recusa-se. Passo 4 (07h38): decolagem. Passo 5: 73 segundos depois, a falha ocorre exatamente como previsto. Passo 6: a lição da aula.' },

    { titulo: 'A inversão do ônus da prova',
      html: `<svg class="lid-ch" viewBox="0 0 760 290">
<g data-s="1"><g data-s-cls="3:dim"><rect x="30" y="30" width="320" height="140" rx="10" class="ok"/>
<text class="lbl" x="190" y="65" text-anchor="middle">Protocolo original</text>
<text class="lbl ok" x="190" y="100" text-anchor="middle">"Prove que é SEGURO lançar"</text>
<text class="lbl peq" x="190" y="130" text-anchor="middle">o ônus é de quem quer lançar</text></g></g>
<g data-s="2"><text class="lbl peq ok" x="190" y="155" text-anchor="middle" data-s-cls="3:dim">na dúvida, não se lança</text></g>
<g data-s="3"><rect x="410" y="30" width="320" height="140" rx="10" class="err"/>
<text class="lbl" x="570" y="65" text-anchor="middle">Noite do Challenger</text>
<text class="lbl err" x="570" y="100" text-anchor="middle">"Prove que NÃO é seguro"</text>
<text class="lbl peq" x="570" y="130" text-anchor="middle">o ônus passa para quem alerta</text>
<path class="edge err" d="M355,100 L405,100" marker-end="url(#seta-err)"/></g>
<g data-s="4"><text class="lbl peq" x="570" y="155" text-anchor="middle">prova irrefutável, gestores hostis, sem tempo</text></g>
<g data-s="5"><rect x="130" y="200" width="500" height="60" rx="10" class="warn"/>
<text class="lbl" x="380" y="226" text-anchor="middle">Não foi um erro técnico.</text>
<text class="lbl peq" x="380" y="247" text-anchor="middle">Foi uma decisão política, gerencial e de poder.</text></g>
</svg>`,
      notas: 'Passo 1: o protocolo de segurança coloca o ônus em quem quer lançar. Passo 2: consequência — na dúvida, não se lança; o critério protege vidas acima de cronogramas. Passo 3: na noite do Challenger, a pressão hierárquica inverteu a lógica, e o protocolo original perde força (fica apagado). Passo 4: os engenheiros passam a ter que provar o risco de forma irrefutável, diante de gestores hostis e sem tempo. Passo 5: a conclusão do slide — a inversão foi uma decisão de poder, e custou sete vidas.' },

    { titulo: 'Feynman e o copo de água gelada',
      html: `<svg class="lid-ch" viewBox="0 0 760 260">
<path d="M300,60 L320,220 L440,220 L460,60" class="box"/>
<rect x="306" y="110" width="148" height="105" class="hl" data-s="1"/>
<text class="lbl peq" x="380" y="50" text-anchor="middle">água gelada</text>
<circle cx="380" cy="165" r="22" class="anel" data-s-cls="2:duro"/>
<text class="lbl peq err" x="480" y="160" data-s="2">pedaço do O-ring perde</text>
<text class="lbl peq err" x="480" y="176" data-s="2">a elasticidade, ao vivo</text>
<text class="lbl" x="380" y="250" text-anchor="middle" data-s="3">a realidade precisa vir antes das relações públicas</text>
</svg>`,
      notas: 'Passo 1: na comissão investigadora, o físico Richard Feynman mergulhou um pedaço do anel de borracha num copo de água gelada. Passo 2: mostrou ao vivo que ele perdia a elasticidade — exatamente o que os engenheiros tinham alertado. Passo 3: a conclusão dele, em paráfrase: para a tecnologia funcionar, a realidade deve ter precedência sobre as relações públicas, porque a natureza não pode ser enganada. O experimento era simples; a dificuldade nunca foi técnica.' },

    { titulo: 'O mesmo padrão num squad de software',
      html: `<div class="tabela-rolavel"><table>
<tr><th>Challenger (1986)</th><th>Squad do TAPI (exemplo)</th></tr>
<tr data-s="1"><td>Engenheiros alertam sobre o O-ring</td><td>Dev mostra que, com dois botões apertados quase juntos, a escalada dos 120 s às vezes não avisa o cuidador</td></tr>
<tr data-s="2"><td>Pressão do cronograma e do discurso</td><td>Demo para a FMUSP amanhã; nota da sprint; "o professor vai ver"</td></tr>
<tr data-s="3"><td>"Prove que não é seguro lançar"</td><td>"Me mostra um caso real em que deu problema; senão a gente apresenta assim"</td></tr>
<tr data-s="4"><td>Reunião sem os engenheiros</td><td>Decisão tomada no chat dos líderes, sem quem achou o bug</td></tr>
</table></div>
<div class="box-def" data-titulo="Checklist do tech lead ético" data-s="5"><ol class="lid-lista">
<li>Identificar as fontes de poder em jogo</li><li>Documentar o risco formalmente (issue com passos e impacto)</li>
<li>Usar canais formais de escalada (orientador, equipe da FMUSP)</li><li>Nunca excluir a equipe técnica da decisão</li>
<li>Recusar assinar o que não é seguro</li><li>Negociar prazo com dados técnicos</li></ol></div>`,
      notas: 'A transposição do slide 14 da aula (Challenger → TI), aplicada a um exemplo do projeto. Passos 1 a 4: cada elemento do Challenger reaparece num squad — o alerta técnico, a pressão de prazo, a inversão do ônus ("a gente corrige depois") e a exclusão de quem sabe. Passo 5: o checklist do tech lead ético, do último slide da aula. O exemplo do bug da escalada é ilustrativo, não um fato do projeto.' }
  ] },

{ id: 'lid-d-lencioni',
  titulo: 'A pirâmide das 5 disfunções de Lencioni',
  semana: 2, topico: 'As 5 disfunções',
  descricao: 'A pirâmide montada de baixo para cima com o sintoma e o antídoto de cada nível, o papel do líder em cada disfunção e um diagnóstico de squad do TAPI.',
  css: `
.lid-pir .nv { stroke-width: 2; }
.lid-pir .cab { font-weight: 700; letter-spacing: .05em; }
.lid-grupo { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.lid-grupo > div { border: 1px solid var(--border); border-radius: 8px; padding: 12px; background: var(--surface2); }
.lid-casos li { margin: 6px 0; }
`,
  slides: [
    { titulo: 'Nem todo grupo de pessoas forma um time',
      html: `<div class="lid-grupo">
<div data-s="1"><span class="pill ok">1994</span> Seleção tetracampeã.</div>
<div data-s="1"><span class="pill err">2006</span> Eliminada nas quartas de final.</div>
</div>
<p data-s="2" style="margin-top:14px">Talento individual não basta: é preciso <span class="destaque">objetivo comum</span>. A confiança é a base de um time.</p>
<p data-s="3"><span class="destaque">"O líder é um guardião de valores"</span> — frase atribuída no slide a Bernardo Rezende.</p>
<div class="lid-grupo" data-s="4">
<div><b>Atividades</b><br>fora do contexto habitual: jogos, música, ar livre (a bola no copo)</div>
<div><b>Facilitações</b><br>reuniões para o grupo refletir com método sobre um desafio que está vivendo</div>
</div>`,
      notas: 'Passo 1: o slide compara as seleções de 1994 e 2006 — talento parecido, resultados opostos. Passo 2: a definição de team building — envolver todos para alcançar objetivos comuns; o aquecimento da aula concluiu que o jogo contribui para a confiança, base do time. Passo 3: a frase do slide sobre o líder como guardião de valores. Passo 4: as duas formas de fazer team building. A seguir, o modelo que a aula usou para diagnosticar times: as 5 disfunções de Lencioni.' },

    { titulo: 'A pirâmide, de baixo para cima: sintoma e antídoto',
      html: `<svg class="lid-pir" viewBox="0 0 760 360">
<text class="lbl peq muted cab" x="8" y="30">SINTOMA</text>
<text class="lbl peq muted cab" x="560" y="30">ANTÍDOTO</text>
<g data-s="1"><polygon class="nv err" points="210,340 550,340 521,286 239,286"/>
<text class="lbl" x="380" y="318" text-anchor="middle">1. Confiança</text>
<text class="lbl peq" x="8" y="308">esconde erros, não pede ajuda,</text><text class="lbl peq" x="8" y="324">foca em impressionar</text>
<text class="lbl peq" x="560" y="308">líder mostra vulnerabilidade;</text><text class="lbl peq" x="560" y="324">histórias pessoais, feedback 360°</text></g>
<g data-s="2"><polygon class="nv warn" points="241,282 519,282 490,228 270,228"/>
<text class="lbl" x="380" y="260" text-anchor="middle">2. Conflito</text>
<text class="lbl peq" x="8" y="250">reuniões repetitivas,</text><text class="lbl peq" x="8" y="266">ideias ignoradas, decisões rasas</text>
<text class="lbl peq" x="560" y="250">"mineradores" de conflito;</text><text class="lbl peq" x="560" y="266">permissão em tempo real</text></g>
<g data-s="3"><polygon class="nv roxo" points="272,224 488,224 459,170 301,170"/>
<text class="lbl peq" x="380" y="202" text-anchor="middle">3. Comprometimento</text>
<text class="lbl peq" x="8" y="192">demora para decidir,</text><text class="lbl peq" x="8" y="208">muda de direção toda hora</text>
<text class="lbl peq" x="560" y="192">revisar decisões no fim;</text><text class="lbl peq" x="560" y="208">prazos claros, contingência</text></g>
<g data-s="4"><polygon class="nv hl" points="303,166 457,166 428,112 332,112"/>
<text class="lbl peq" x="380" y="144" text-anchor="middle">4. Responsabilidade</text>
<text class="lbl peq" x="8" y="134">tarefa sem dono; cobrança</text><text class="lbl peq" x="8" y="150">delegada ao líder</text>
<text class="lbl peq" x="560" y="134">padrões claros; os pares</text><text class="lbl peq" x="560" y="150">se cobram mutuamente</text></g>
<g data-s="5"><polygon class="nv ok" points="334,108 426,108 380,54"/>
<text class="lbl peq" x="380" y="96" text-anchor="middle">5. Result.</text>
<text class="lbl peq" x="8" y="76">interesse pessoal acima do</text><text class="lbl peq" x="8" y="92">time; nada se celebra</text>
<text class="lbl peq" x="560" y="76">gestão à vista, metas</text><text class="lbl peq" x="560" y="92">públicas, foco coletivo</text></g>
<text class="lbl peq hl" x="380" y="24" text-anchor="middle" data-s="6">↑ cada nível se apoia no de baixo</text>
</svg>`,
      notas: 'Cada passo coloca um nível da pirâmide, de baixo para cima, com o sintoma (como identificar, à esquerda) e o antídoto (como melhorar, à direita), conforme os slides. 1) Ausência de confiança: as pessoas escondem erros e não pedem ajuda; antídoto: vulnerabilidade do líder, histórias pessoais, perfis, feedback 360°. 2) Medo do conflito: reuniões repetitivas e decisões superficiais; antídoto: "mineradores" e permissão em tempo real. 3) Falta de comprometimento: demora e mudanças de direção; antídoto: revisar decisões ao fim das reuniões, prazos claros, terapia de exposição ao baixo risco. 4) Fuga da responsabilidade: tarefas sem responsável e cobrança delegada ao líder; antídoto: padrões claros, revisões, recompensas coletivas. 5) Falta de atenção aos resultados: interesses pessoais acima do grupo; antídoto: gestão à vista com metas públicas. Passo 6: a lógica da pirâmide — sem a base, os níveis de cima não param em pé.' },

    { titulo: 'O papel do líder em cada nível',
      html: `<svg class="lid-pir" viewBox="0 0 760 360">
<polygon class="nv box" points="210,340 550,340 521,286 239,286" data-s-cls="1:err 2:-err"/>
<polygon class="nv box" points="241,282 519,282 490,228 270,228" data-s-cls="2:warn 3:-warn"/>
<polygon class="nv box" points="272,224 488,224 459,170 301,170" data-s-cls="3:roxo 4:-roxo"/>
<polygon class="nv box" points="303,166 457,166 428,112 332,112" data-s-cls="4:hl 5:-hl"/>
<polygon class="nv box" points="334,108 426,108 380,54" data-s-cls="5:ok"/>
<text class="lbl peq" x="380" y="318" text-anchor="middle">Confiança</text>
<text class="lbl peq" x="380" y="260" text-anchor="middle">Conflito</text>
<text class="lbl peq" x="380" y="202" text-anchor="middle">Comprometimento</text>
<text class="lbl peq" x="380" y="144" text-anchor="middle">Responsabilidade</text>
<text class="lbl peq" x="380" y="96" text-anchor="middle">Result.</text>
<text class="lbl peq muted cab" x="560" y="30">PAPEL DO LÍDER</text>
<g data-s="1" data-s-out="2"><text class="lbl peq" x="560" y="300">Demonstrar vulnerabilidade</text><text class="lbl peq" x="560" y="316">de forma genuína; criar</text><text class="lbl peq" x="560" y="332">ambiente seguro</text></g>
<g data-s="2" data-s-out="3"><text class="lbl peq" x="560" y="242">Moderar o conflito sem</text><text class="lbl peq" x="560" y="258">interromper nem evitar;</text><text class="lbl peq" x="560" y="274">todas as vozes ouvidas</text></g>
<g data-s="3" data-s-out="4"><text class="lbl peq" x="560" y="184">Clareza nas decisões e</text><text class="lbl peq" x="560" y="200">prioridades; mostrar que todos</text><text class="lbl peq" x="560" y="216">foram considerados</text></g>
<g data-s="4" data-s-out="5"><text class="lbl peq" x="560" y="126">Responsabilização coletiva:</text><text class="lbl peq" x="560" y="142">os membros se cobram,</text><text class="lbl peq err" x="560" y="158">sem centralizar no líder</text></g>
<g data-s="5"><text class="lbl peq" x="560" y="70">Exemplo no foco coletivo;</text><text class="lbl peq" x="560" y="86">reconhecer só contribuições</text><text class="lbl peq" x="560" y="102">reais; manter o foco</text></g>
</svg>`,
      notas: 'Um nível por passo, com o papel do líder segundo os slides. Atenção ao passo 4: na fuga da responsabilidade, o sintoma é a cobrança ficar delegada ao líder — então o papel dele é fazer os membros se cobrarem mutuamente, e não cobrar mais forte. E ao passo 2: moderar o conflito não é evitá-lo; conflito produtivo de ideias é desejável.' },

    { titulo: 'Diagnóstico: o squad do TAPI',
      html: `<svg class="lid-pir" viewBox="150 48 460 296" style="max-height:260px">
<polygon class="nv box" points="210,340 550,340 521,286 239,286" data-s-cls="1:err 2:-err"/>
<polygon class="nv box" points="241,282 519,282 490,228 270,228" data-s-cls="2:warn 3:-warn"/>
<polygon class="nv box" points="272,224 488,224 459,170 301,170" data-s-cls="3:roxo 4:-roxo"/>
<polygon class="nv box" points="303,166 457,166 428,112 332,112" data-s-cls="4:hl 5:-hl"/>
<polygon class="nv box" points="334,108 426,108 380,54" data-s-cls="5:ok"/>
<text class="lbl peq" x="380" y="318" text-anchor="middle">Confiança</text>
<text class="lbl peq" x="380" y="260" text-anchor="middle">Conflito</text>
<text class="lbl peq" x="380" y="202" text-anchor="middle">Comprometimento</text>
<text class="lbl peq" x="380" y="144" text-anchor="middle">Responsabilidade</text>
<text class="lbl peq" x="380" y="96" text-anchor="middle">Result.</text>
</svg>
<ol class="lid-casos">
<li data-s="1">Na daily, ninguém admite que não entendeu como o compilador gera o bytecode da rotina. → <b>confiança</b></li>
<li data-s="2">A reunião de arquitetura se repete toda semana; ninguém contesta quem fala mais alto. → <b>conflito</b></li>
<li data-s="3">Metade do time acha que a escalada é aos 60 s, metade aos 90 s; na sprint seguinte mudam de novo. → <b>comprometimento</b></li>
<li data-s="4">O driver do botão atrasou duas sprints e todos esperam o tech lead cobrar. → <b>responsabilidade</b></li>
<li data-s="5">Cada um capricha na sua ponderada individual e o protótipo integrado não roda na demo. → <b>resultados</b></li>
</ol>`,
      notas: 'Exemplos construídos para estudo (não estão nos slides). Cada passo acende o nível que a situação revela — repare que o nível anterior apaga quando o próximo acende. Dica do modelo: quando vários sintomas aparecem juntos, trate primeiro a disfunção mais baixa, porque os níveis de cima dependem dela.' }
  ] }
);

/* =====================================================================
   QUESTÕES — Semana 1 (poder, hierarquia, Challenger)
   ===================================================================== */


/* =====================================================================
   QUESTÕES — Semana 2 (team building, Lencioni, Pink, Sinek)
   ===================================================================== */

