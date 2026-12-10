// data/aulas/negocios.js — carregado depois de data/negocios.js
// Aulas em formato de revisão (fichas por tema, sem animação), resumo rápido e glossário.
window.DATA = window.DATA || {};
window.DATA.negocios = window.DATA.negocios || {};
window.DATA.negocios.aulas = [];

// ================================================================
// S1 — Terceiro setor: o que é, por que existe e quanto pesa
// ================================================================
window.DATA.negocios.aulas.push({
  semana: 1,
  titulo: "Terceiro setor: o que é, por que existe e quanto pesa",
  resumo: {
    "pontos": [
      "Meios × fins: Estado (públicos → públicos), mercado (privados → privados), <b>terceiro setor (meios privados → fins públicos)</b>.",
      "OSC cumpre os 5 critérios de Salamon &amp; Anheier: organizada, privada, sem lucro distribuído, autogovernada e voluntária.",
      "<b>Falha de mercado</b>: bem público e problema do carona. <b>Falha de governo (Weisbrod)</b>: o Estado atende o eleitor mediano e a minoria fica descoberta.",
      "<b>Falha contratual (Hansmann)</b>: o usuário não verifica a qualidade e confia em quem não distribui lucro. <b>Interdependência (Salamon)</b>: Estado financia, OSC executa.",
      "Marco legal: OS ↔ contrato de gestão; OSCIP ↔ termo de parceria; MROSC ↔ termos de colaboração e de fomento; fundo patrimonial financia com os rendimentos.",
      "Regimes (gasto social × tamanho do setor): social-democrata, corporativista, estatista e liberal.",
      "Tensões: dependência, accountability, mercantilização, desigualdade e mensuração. Produto entregue não é resultado na vida da pessoa."
    ],
    "chave": "O terceiro setor usa meios privados para fins públicos e existe onde mercado, governo ou contrato falham; \"sem fins lucrativos\" significa não distribuir o excedente.",
    "pegadinha": "Trocar Weisbrod (falha de governo, eleitor mediano) por Hansmann (falha contratual, o usuário não verifica a qualidade)."
  },
  slides: [
      { titulo: 'Os três setores e os 5 critérios de uma OSC',
        html: `<table class="tbl"><tr><th>Setor</th><th>Meios</th><th>Fins</th><th>No caso</th></tr>
  <tr><td><b>1º · Estado</b></td><td>públicos</td><td>públicos</td><td>órgão público, autarquia, SUS</td></tr>
  <tr><td><b>2º · Mercado</b></td><td>privados</td><td>privados</td><td>empresa que distribui lucro</td></tr>
  <tr><td><b>3º · Sociedade civil</b></td><td>privados</td><td>públicos</td><td>associação, fundação, ONG</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">5 critérios de Salamon &amp; Anheier (todos juntos)</span><ul>
  <li><b>Organizada</b>: tem estatuto</li>
  <li><b>Privada</b>: separada do Estado, mesmo com verba pública</li>
  <li><b>Sem lucro distribuído</b>: o excedente volta à missão</li>
  <li><b>Autogovernada</b>: controla as próprias atividades</li>
  <li><b>Voluntária</b>: participação não obrigatória</li></ul></div>
  <div><div class="card hl"><span class="lbl">Classificar</span>Startup que paga dividendos: falha em "sem lucro distribuído". Autarquia: falha em "privada".</div>
  <div class="trap"><h4>"Sem fins lucrativos" não é "sem excedente"</h4><p>A OSC pode vender e ter sobra. Só não pode distribuí-la.</p></div></div></div>
  <p>Peso: cerca de <b>4% do PIB</b>; saúde lidera. O PIB não capta voluntariado nem ganho de autonomia.</p>` },
  
      { titulo: 'Por que o terceiro setor existe: 4 teorias e seus autores',
        html: `<table class="tbl"><tr><th>Teoria (autor)</th><th>O que afirma</th><th>Como reconhecer no caso</th></tr>
  <tr><td><b>Falha de mercado</b></td><td>Em bem público, cada um espera o outro pagar (carona); o mercado produz de menos.</td><td>"nenhuma empresa oferece, não dá lucro"</td></tr>
  <tr><td><b>Falha de governo</b> (Weisbrod)</td><td>O Estado atende o eleitor mediano; demandas de minorias ficam descobertas.</td><td>"grupo pequeno, a política pública não cobre"</td></tr>
  <tr><td><b>Falha contratual</b> (Hansmann)</td><td>O usuário não verifica a qualidade; não distribuir lucro sinaliza confiança.</td><td>"a família não consegue avaliar o serviço"</td></tr>
  <tr><td><b>Interdependência</b> (Salamon)</td><td>As OSCs também falham (recursos, amadorismo); a saída é cooperar com o Estado.</td><td>"Estado financia, OSC executa"</td></tr></table>
  <div class="trap"><h4>Troca mais comum</h4><p>Weisbrod = falha de <b>governo</b> (eleitor mediano). Hansmann = falha <b>contratual</b> (assimetria de informação).</p></div>` },
  
      { titulo: 'Marco legal e fontes de recursos',
        html: `<div class="grid g2">
  <div><table class="tbl"><tr><th>Figura</th><th>Instrumento com o Estado</th></tr>
  <tr><td><b>OS</b> (Organização Social)</td><td>contrato de gestão</td></tr>
  <tr><td><b>OSCIP</b></td><td>termo de parceria</td></tr>
  <tr><td><b>MROSC</b></td><td>termos de colaboração e de fomento</td></tr>
  <tr><td><b>Fundo patrimonial</b></td><td>não é parceria: os rendimentos do patrimônio financiam a causa</td></tr></table>
  <p>OS e OSCIP são <b>qualificações</b> de entidades privadas sem fins lucrativos; a entidade continua privada.</p>
  <div class="trap"><h4>Pares trocados</h4><p>A alternativa errada liga OS a termo de parceria ou OSCIP a contrato de gestão.</p></div></div>
  <div><div class="card"><span class="lbl">Fontes de recursos</span><ul>
  <li>Parcerias com o Estado</li>
  <li>Doações de pessoas físicas</li>
  <li>Investimento social privado</li>
  <li>Receitas próprias (venda de serviços)</li>
  <li>Fundos patrimoniais</li></ul></div>
  <div class="key">Depender de uma única fonte expõe a missão ao corte dessa fonte. A decisão correta é <b>diversificar</b>.</div></div></div>` },
  
      { titulo: 'Regimes, dimensões de impacto e tensões',
        html: `<div class="grid g2">
  <div><table class="tbl"><tr><th>Regime</th><th>Gasto social</th><th>Terceiro setor</th></tr>
  <tr><td><b>Social-democrata</b></td><td>alto</td><td>pequeno</td></tr>
  <tr><td><b>Corporativista</b></td><td>alto</td><td>grande</td></tr>
  <tr><td><b>Estatista</b></td><td>baixo</td><td>pequeno</td></tr>
  <tr><td><b>Liberal</b></td><td>baixo</td><td>grande</td></tr></table>
  <div class="card"><span class="lbl">Dimensões de impacto</span><b>Econômico</b> (PIB, empregos), <b>social</b> (saúde, educação, direitos) e <b>cultural</b> (confiança, cultura de doação). Só o econômico aparece no PIB.</div>
  <div class="card hl"><span class="lbl">Teoria da mudança</span>insumos → atividades → produtos → resultados → impacto. Dispositivos entregues são <b>produto</b>; pacientes que passaram a se vestir sozinhos são <b>resultado</b>.</div></div>
  <div><table class="tbl"><tr><th>Tensão</th><th>Sinal no caso</th></tr>
  <tr><td><b>Dependência</b></td><td>a OSC faz o que o edital pede</td></tr>
  <tr><td><b>Accountability</b></td><td>não se sabe como o dinheiro foi usado</td></tr>
  <tr><td><b>Mercantilização</b></td><td>a meta vira número de atendimentos</td></tr>
  <tr><td><b>Desigualdade</b></td><td>o recurso não chega às periferias</td></tr>
  <tr><td><b>Mensuração</b></td><td>afirma impacto sem mostrar como mediu</td></tr></table></div></div>` }
  ]
});

// ================================================================
// S2 — Capacitismo, tecnologia assistiva e negócios sociais
// ================================================================
window.DATA.negocios.aulas.push({
  semana: 2,
  titulo: "Capacitismo, tecnologia assistiva e negócios sociais",
  resumo: {
    "pontos": [
      "Modelo médico: o problema está no corpo. <b>Modelo social</b> (LBI e ONU): deficiência = impedimento + barreira.",
      "Capacitismo: estrutural, atitudinal, linguístico e tecnológico. Não depende de má-fé.",
      "<b>Desenho universal</b>: para todos desde o início. <b>Tecnologia assistiva</b>: recurso para uma necessidade específica. <b>Adaptação razoável</b>: ajuste caso a caso.",
      "TA inclui metodologias, práticas e serviços, não só aparelhos. TA especializada tem mercado pequeno e custo alto: falha de mercado.",
      "PNTA, 5 eixos: P&amp;D, capacitação, cadeia produtiva, regulação e registro, acesso.",
      "Espectro: ONG (doações) → negócio social (vende e reinveste tudo) → negócio de impacto (lucro e impacto) → empresa tradicional (lucro).",
      "Yunus: o investidor recupera só o capital. <b>Tipo I</b>: sem dividendos. <b>Tipo II</b>: o lucro vai para os donos, que são pessoas de baixa renda."
    ],
    "chave": "Deficiência é o encontro entre impedimento e barreira; o que separa ONG, negócio social, negócio de impacto e empresa é de onde vem a receita e para onde vai o lucro.",
    "pegadinha": "Dizer que nenhum negócio social distribui lucro: no Tipo II de Yunus há lucro e ele vai para os donos de baixa renda."
  },
  slides: [
      { titulo: 'Modelo médico × social e as 4 formas de capacitismo',
        html: `<div class="grid g2">
  <div><table class="tbl"><tr><th></th><th>Modelo médico</th><th>Modelo social</th></tr>
  <tr><td>problema</td><td>no corpo da pessoa</td><td>nas barreiras do ambiente</td></tr>
  <tr><td>solução</td><td>curar, normalizar</td><td>remover barreiras</td></tr>
  <tr><td>quem decide</td><td>o especialista</td><td>inclui a própria pessoa</td></tr></table>
  <p class="big">deficiência = impedimento + barreira</p>
  <p>A LBI e a Convenção da ONU adotam o modelo social. Ele não nega o impedimento.</p></div>
  <div><div class="card"><span class="lbl">Capacitismo: o corpo padrão como medida</span><ul>
  <li><b>Estrutural</b>: escadas, site sem descrição de imagem</li>
  <li><b>Atitudinal</b>: piedade, infantilização, falar só com o acompanhante</li>
  <li><b>Linguístico</b>: expressões como "deu uma de cego"</li>
  <li><b>Tecnológico</b>: produto feito para o usuário médio; dados de treino que excluem falas e corpos</li></ul></div>
  <div class="trap"><h4>Não depende de intenção</h4><p>Reconhecimento de voz que falha com fala atípica é capacitismo tecnológico. Recusar adaptação razoável ou TA é discriminação (LBI).</p></div></div></div>` },
  
      { titulo: 'Tecnologia assistiva × desenho universal × adaptação razoável',
        html: `<table class="tbl"><tr><th>Conceito</th><th>Pergunta que identifica</th><th>Exemplo</th></tr>
  <tr><td><b>Desenho universal</b></td><td>foi feito para todos desde o início?</td><td>legendas, rampas</td></tr>
  <tr><td><b>Tecnologia assistiva (TA)</b></td><td>é um recurso para uma necessidade funcional específica?</td><td>leitor de tela, cadeira motorizada</td></tr>
  <tr><td><b>Adaptação razoável</b></td><td>é um ajuste para esta pessoa, sem ônus desproporcional?</td><td>prova ampliada para uma aluna</td></tr></table>
  <div class="grid g2">
  <div class="card"><span class="lbl">TA não é só aparelho</span>Inclui produtos, <b>metodologias, práticas e serviços</b>. O treinamento do terapeuta também é TA.</div>
  <div class="card"><span class="lbl">Riscos da própria TA</span>"Consertar" a pessoa, paternalismo, vigilância e estigma. Princípio: <b>"Nada sobre nós sem nós"</b>.</div></div>
  <div class="trap"><h4>Caso a caso × para todos</h4><p>Se toda prova já fosse feita em formato acessível a todos, seria desenho universal, não adaptação razoável.</p></div>` },
  
      { titulo: 'Economia da TA e Plano Nacional de Tecnologia Assistiva',
        html: `<div class="grid g2">
  <div><table class="tbl"><tr><th></th><th>TA em produto de massa</th><th>TA especializada</th></tr>
  <tr><td>custo</td><td>diluído em milhões de unidades</td><td>alto, pouca escala</td></tr>
  <tr><td>mercado</td><td>todos os usuários</td><td>pequeno e fragmentado</td></tr>
  <tr><td>exemplo</td><td>leitor de tela do celular</td><td>dispositivo de apoio cognitivo</td></tr></table>
  <div class="key">Na TA especializada a escala não cobre o custo: <b>falha de mercado</b>. Quem cobre é o Estado, a filantropia ou um negócio social.</div>
  <p>Outro desafio: abandono do dispositivo que não se encaixa na rotina.</p></div>
  <div><div class="card"><span class="lbl">PNTA (Decreto 10.645/2021): 5 eixos</span><ul>
  <li><b>P&amp;D e inovação</b>: fomento e crédito</li>
  <li><b>Capacitação</b>: TA nos currículos</li>
  <li><b>Cadeia produtiva</b>: produção nacional, compras públicas</li>
  <li><b>Regulação e registro</b>: critérios de qualidade</li>
  <li><b>Acesso</b>: menos tributos, crédito, inclusão no SUS</li></ul></div>
  <div class="card hl"><span class="lbl">Aplicar</span>Levar um dispositivo ao SUS usa o eixo de <b>acesso</b> e exige <b>regulação e registro</b>.</div></div></div>` },
  
      { titulo: 'ONG × negócio social × negócio de impacto × empresa',
        html: `<table class="tbl"><tr><th>Tipo</th><th>Objetivo</th><th>Receita e lucro</th></tr>
  <tr><td><b>ONG tradicional</b></td><td>missão social</td><td>vive de doações; não distribui resultado</td></tr>
  <tr><td><b>Negócio social</b> (Yunus)</td><td>resolver um problema social</td><td>vende, cobre os custos e reinveste todo o lucro</td></tr>
  <tr><td><b>Negócio de impacto</b></td><td>lucro e impacto ao mesmo tempo</td><td>vende; busca os dois resultados</td></tr>
  <tr><td><b>Empresa tradicional</b></td><td>maximizar lucro</td><td>vende; impacto como estratégia</td></tr></table>
  <p>Da esquerda para a direita do espectro, a prioridade passa da missão social para o retorno financeiro.</p>
  <div class="grid g2">
  <div class="card hl"><span class="lbl">Classificar</span>Vive de doação → ONG. Vende, se sustenta e reinveste tudo → negócio social. Busca lucro e impacto juntos → negócio de impacto.</div>
  <div class="trap"><h4>Negócio social não é ONG</h4><p>Ele precisa vender e se sustentar. Se passa a viver de doação, é ONG.</p></div></div>` },
  
      { titulo: 'Negócio social de Yunus: tipos I e II e críticas',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Princípios</span><ul>
  <li>Objetivo: resolver um problema social</li>
  <li>Vende e se sustenta</li>
  <li>O investidor recupera <b>só o capital</b></li>
  <li>Todo lucro é reinvestido</li></ul></div>
  <table class="tbl"><tr><th></th><th>Tipo I</th><th>Tipo II</th></tr>
  <tr><td>dono</td><td>investidores</td><td>as pessoas de baixa renda</td></tr>
  <tr><td>lucro</td><td>ninguém recebe dividendo</td><td>vai para os donos</td></tr>
  <tr><td>exemplo</td><td>Grameen Danone</td><td>Grameen Bank, cooperativas</td></tr></table></div>
  <div><div class="trap"><h4>"Nenhum negócio social distribui lucro"</h4><p>Vale só para o Tipo I. No Tipo II há lucro e ele vai para os donos de baixa renda.</p></div>
  <div class="card"><span class="lbl">Críticas</span><ul>
  <li><b>Paliativo</b>: alivia sem mudar a causa</li>
  <li><b>Social × econômico</b>: com caixa apertado, um objetivo se sobrepõe ao outro</li>
  <li><b>Mensuração</b>: critérios pouco transparentes</li></ul></div></div></div>` }
  ]
});

// ================================================================
// S3 — Ciclos, destruição criativa e difusão da inovação
// ================================================================
window.DATA.negocios.aulas.push({
  semana: 3,
  titulo: "Ciclos, destruição criativa e difusão da inovação",
  resumo: {
    "pontos": [
      "Ciclo: expansão → pico → recessão → vale. Choque externo vem de fora e de repente; risco endógeno se acumula dentro do ciclo (inflação, bolha, dívida).",
      "Ondas longas: Kondratiev observou, Schumpeter explicou pela inovação, Perez organizou em revoluções tecnológicas. P&amp;D é pró-cíclico: cai na recessão.",
      "<b>Schumpeter</b>: destruição criativa; o lucro do inovador é temporário; empreendedor ≠ inventor.",
      "5 novas combinações: produto, método, mercado, insumos e organização.",
      "<b>Incremental</b> melhora o que existe; <b>radical</b> cria tecnologia ou mercado; <b>disruptiva</b> (Christensen) começa simples e barata em público ignorado e sobe.",
      "<b>Rogers</b>: inovadores 2,5%, adotantes iniciais 13,5%, maioria inicial 34%, maioria tardia 34%, retardatários 16%. Atributos: vantagem relativa, compatibilidade, simplicidade, testabilidade, observabilidade.",
      "<b>Abismo de Moore</b>: entre adotantes iniciais e maioria inicial (16% acumulados). Atravessa-se com um nicho e produto completo."
    ],
    "chave": "Cada inovação desloca o que existia e dá um lucro temporário ao inovador; para ganhar escala, ela precisa passar dos visionários para a maioria pragmática, que exige o produto completo.",
    "pegadinha": "Pôr o abismo entre inovadores e adotantes iniciais, ou tratar \"disruptiva\" como sinônimo de \"muito tecnológica\"."
  },
  slides: [
      { titulo: 'Ciclo econômico, ondas longas e P&D pró-cíclico',
        html: `<div class="grid g2">
  <div><div class="rows">
  <div class="row"><b>Expansão</b><span>produção, emprego e crédito crescem</span></div>
  <div class="row"><b>Pico</b><span>capacidade no limite; juros sobem</span></div>
  <div class="row"><b>Recessão</b><span>demanda cai; investimento adiado</span></div>
  <div class="row"><b>Vale</b><span>ajuste feito; começa a retomada</span></div></div>
  <table class="tbl"><tr><th></th><th>Choque externo</th><th>Risco endógeno</th></tr>
  <tr><td>origem</td><td>fora da economia</td><td>dentro do ciclo</td></tr>
  <tr><td>surge</td><td>de repente: pandemia, guerra</td><td>aos poucos: inflação, bolha, dívida</td></tr>
  <tr><td>resposta</td><td>ter caixa, adaptar</td><td>monitorar e agir antes</td></tr></table></div>
  <div><div class="card"><span class="lbl">Ondas longas (40 a 60 anos)</span><ul>
  <li><b>Kondratiev</b>: observou</li>
  <li><b>Schumpeter</b>: explicou pela inovação</li>
  <li><b>Perez</b>: organizou em revoluções tecnológicas</li></ul></div>
  <div class="card hl"><span class="lbl">P&amp;D é pró-cíclico</span>Cresce na expansão e é cortado na recessão: o caixa encurta e os juros sobem.</div>
  <div class="trap"><h4>Pró-cíclico não é "a favor do ciclo"</h4><p>Significa variar no mesmo sentido do ciclo.</p></div></div></div>` },
  
      { titulo: 'Schumpeter: destruição criativa e as 5 novas combinações',
        html: `<div class="grid g2">
  <div><div class="card"><span class="lbl">Destruição criativa</span>Cada inovação desloca produtos, empresas e empregos antigos e abre espaço para os novos.</div>
  <p class="big">inovação → lucro extraordinário → imitadores → lucro se dilui</p>
  <p>O lucro do inovador é <b>temporário</b>.</p>
  <div class="trap"><h4>Empreendedor ≠ inventor</h4><p>O inventor cria a ideia; o empreendedor a coloca no mercado. Invenção que ninguém adota não é inovação.</p></div></div>
  <div><table class="tbl"><tr><th>Nova combinação</th><th>Como reconhecer</th></tr>
  <tr><td><b>Novo produto</b></td><td>bem que o consumidor não conhecia</td></tr>
  <tr><td><b>Novo método</b></td><td>outra forma de produzir ou entregar</td></tr>
  <tr><td><b>Novo mercado</b></td><td>público ainda não atendido</td></tr>
  <tr><td><b>Novos insumos</b></td><td>nova matéria-prima ou componente</td></tr>
  <tr><td><b>Nova organização</b></td><td>muda a estrutura de um setor</td></tr></table>
  <div class="card hl"><span class="lbl">Caso</span>Locadora → streaming: novo método. TED e boleto → Pix: nova organização. Celular substitui câmera compacta: destruição criativa.</div></div></div>` },
  
      { titulo: 'Inovação incremental × radical × disruptiva',
        html: `<table class="tbl"><tr><th>Tipo</th><th>O que afirma</th><th>Como reconhecer no caso</th></tr>
  <tr><td><b>Incremental</b></td><td>melhora o que já existe</td><td>mesma tecnologia e mercado, versão melhor (bateria que dura mais)</td></tr>
  <tr><td><b>Radical</b></td><td>cria tecnologia ou mercado novo</td><td>tecnologia inédita, lançada no topo do mercado (internet, vacina de mRNA)</td></tr>
  <tr><td><b>Disruptiva</b> (Christensen)</td><td>começa simples e barata em público ignorado e sobe de mercado</td><td>produto inferior no início, cliente não atendido, líder não reage (câmera do celular)</td></tr></table>
  <div class="grid g2">
  <div class="key">O que define a disruptiva é a <b>trajetória</b>, não o grau de tecnologia.</div>
  <div class="trap"><h4>Disruptiva ≠ muito tecnológica</h4><p>Tecnologia de ponta e cara, vendida primeiro aos clientes mais exigentes, é <b>radical</b>.</p></div></div>
  <div class="card hl"><span class="lbl">Classificar</span>Dispositivo mais simples e barato que os sistemas clínicos, vendido a famílias que eles não atendem: traços de disruptiva.</div>` },
  
      { titulo: 'Curva de adoção de Rogers e o abismo de Moore',
        html: `<div class="grid g2">
  <div><table class="tbl"><tr><th>Grupo (Rogers)</th><th>%</th><th>Perfil</th></tr>
  <tr><td><b>Inovadores</b></td><td>2,5</td><td>testam pela tecnologia</td></tr>
  <tr><td><b>Adotantes iniciais</b></td><td>13,5</td><td>visionários: compram a promessa</td></tr>
  <tr><td><b>Maioria inicial</b></td><td>34</td><td>pragmáticos: exigem solução completa</td></tr>
  <tr><td><b>Maioria tardia</b></td><td>34</td><td>céticos: adotam o que virou padrão</td></tr>
  <tr><td><b>Retardatários</b></td><td>16</td><td>adotam por último</td></tr></table>
  <div class="card hl"><span class="lbl">Conta</span>Abismo em 2,5 + 13,5 = <b>16%</b> acumulados. Fim da maioria inicial: 16 + 34 = <b>50%</b>.</div></div>
  <div><div class="card"><span class="lbl">Abismo (Moore)</span>Lacuna entre <b>adotantes iniciais e maioria inicial</b>. O que convence o visionário (a promessa) não convence o pragmático (quer produto completo e referências).</div>
  <div class="card"><span class="lbl">Como atravessar</span>Escolher um nicho, entregar o produto completo e dominar o nicho antes de crescer.</div>
  <div class="trap"><h4>Dois erros</h4><p>Pôr o abismo entre inovadores e adotantes iniciais. Responder "mais marketing para todos".</p></div></div></div>` },
  
      { titulo: 'Os 5 atributos de Rogers que aceleram a adoção',
        html: `<table class="tbl"><tr><th>Atributo</th><th>Pergunta</th><th>Como reconhecer no caso</th></tr>
  <tr><td><b>Vantagem relativa</b></td><td>é melhor do que o que já existe?</td><td>mais barato, mais rápido, mais eficaz</td></tr>
  <tr><td><b>Compatibilidade</b></td><td>encaixa nos valores e na rotina?</td><td>não exige mudar hábitos</td></tr>
  <tr><td><b>Simplicidade</b></td><td>é fácil de entender e usar?</td><td>dispensa treinamento longo</td></tr>
  <tr><td><b>Testabilidade</b></td><td>dá para experimentar antes?</td><td>empréstimo, período de teste</td></tr>
  <tr><td><b>Observabilidade</b></td><td>os resultados são visíveis para outros?</td><td>vídeo de antes e depois, demonstração</td></tr></table>
  <div class="grid g2">
  <div class="key">Quanto mais presentes os cinco, mais rápida a adoção. Simplicidade pode aparecer invertida, como "complexidade".</div>
  <div class="trap"><h4>Testar ≠ ver</h4><p>Emprestar por duas semanas é testabilidade. Mostrar o resultado de outra pessoa é observabilidade.</p></div></div>` }
  ]
});

// ================================================================
// Glossário
// ================================================================
window.DATA.negocios.glossario = [
  { termo: 'Terceiro setor', def: 'Organizações privadas que usam meios privados para fins públicos e não distribuem lucro, ao lado do Estado (1º setor) e do mercado (2º setor).' },
  { termo: 'OSC', def: 'Organização da sociedade civil: organizada, privada, sem lucro distribuído, autogovernada e voluntária, segundo os cinco critérios de Salamon e Anheier.', sinonimos: ['OSCs', 'organização da sociedade civil'] },
  { termo: 'Falha de mercado', def: 'Quando o mercado produz menos do que a sociedade valoriza, como nos bens públicos, em que cada um espera o outro pagar (problema do carona).' },
  { termo: 'Falha de governo', def: 'Teoria de Weisbrod (1975): o Estado atende as preferências do eleitor mediano e deixa descobertas as demandas minoritárias, que as OSCs passam a atender.' },
  { termo: 'Eleitor mediano', def: 'O eleitor do meio da distribuição de preferências. Políticas públicas tendem a mirar nele, e por isso grupos pequenos ficam de fora (Weisbrod).' },
  { termo: 'Falha contratual', def: 'Teoria de Hansmann (1980): quando o usuário não consegue verificar a qualidade, a regra de não distribuir lucro sinaliza que ninguém ganha cortando qualidade.' },
  { termo: 'Interdependência', def: 'Teoria de Salamon (1987): as OSCs também falham (recursos, amadorismo, particularismo); a saída é cooperar com o Estado, que financia enquanto a OSC executa.' },
  { termo: 'Multiplicador de produção', def: 'Quanto a economia produz para cada R$ 1 de demanda final numa atividade, por causa dos encadeamentos com fornecedores. No terceiro setor, de 1,41 a 1,69.', sinonimos: ['multiplicadores'] },
  { termo: 'MROSC', def: 'Marco Regulatório das Organizações da Sociedade Civil (Lei 13.019/2014), que criou os termos de colaboração e de fomento para parcerias entre Estado e OSCs.' },
  { termo: 'OSCIP', def: 'Organização da Sociedade Civil de Interesse Público, qualificação da Lei 9.790/1999; firma parceria com o Estado por termo de parceria.' },
  { termo: 'Organização Social', def: 'Qualificação da Lei 9.637/1998 para entidades privadas sem fins lucrativos que firmam contrato de gestão com o Estado.', sinonimos: ['Organizações Sociais'] },
  { termo: 'Fundo patrimonial', def: 'Endowment: patrimônio cujos rendimentos financiam uma causa no longo prazo, regulado pela Lei 13.800/2019.', sinonimos: ['fundos patrimoniais'] },
  { termo: 'LBI', def: 'Lei Brasileira de Inclusão (Lei 13.146/2015): adota o modelo social da deficiência e define tecnologia assistiva e adaptação razoável.', sinonimos: ['Lei Brasileira de Inclusão'] },
  { termo: 'Teoria da mudança', def: 'Cadeia causal insumos → atividades → produtos → resultados → impacto, que liga o que se investe à mudança final na vida das pessoas.' },
  { termo: 'Accountability', def: 'Transparência e prestação de contas sobre o uso dos recursos; uma das cinco tensões do terceiro setor.' },
  { termo: 'Modelo social da deficiência', def: 'Visão adotada pela LBI e pela Convenção da ONU: a deficiência surge do encontro entre um impedimento e as barreiras do ambiente, não só do corpo.', sinonimos: ['modelo social'] },
  { termo: 'Capacitismo', def: 'Preconceito que trata a pessoa com deficiência como inferior ou incapaz, tomando o corpo padrão como medida; pode ser estrutural, atitudinal, linguístico ou tecnológico.' },
  { termo: 'Tecnologia assistiva', def: 'Produtos, equipamentos, recursos, metodologias, estratégias, práticas e serviços que promovem funcionalidade, autonomia e inclusão (Decreto 10.645/2021).', sinonimos: ['tecnologias assistivas'] },
  { termo: 'Desenho universal', def: 'Projeto pensado para todas as pessoas desde o início, sem precisar de adaptação. Ex.: legendas, rampas, contraste alto.' },
  { termo: 'Adaptação razoável', def: 'Ajuste caso a caso para uma pessoa, sem ônus desproporcional (LBI, art. 3º, VI). Ex.: prova em formato acessível. Recusá-la é discriminação.', sinonimos: ['adaptações razoáveis'] },
  { termo: 'PNTA', def: 'Plano Nacional de Tecnologia Assistiva (MCTI, 2021; Decreto 10.645/2021), com cinco eixos: P&D, capacitação, cadeia produtiva, regulação e registro, acesso.', sinonimos: ['Plano Nacional de Tecnologia Assistiva', 'Plano Nacional de TA'] },
  { termo: 'Negócio social', def: 'No modelo de Yunus, empresa que vende para resolver um problema social, se sustenta, devolve ao investidor só o capital e reinveste todo o lucro.', sinonimos: ['negócios sociais'] },
  { termo: 'Credor filantrópico', def: 'Quem empresta a um negócio social e recebe de volta só o valor nominal investido, sem juros de mercado nem dividendos; o doador, ao contrário, não recebe nada.' },
  { termo: 'Destruição criativa', def: 'Processo descrito por Schumpeter em que cada inovação desloca produtos, empresas e empregos antigos e abre espaço para os novos.' },
  { termo: 'Novas combinações', def: 'As cinco formas de inovação de Schumpeter: novo produto, novo método, novo mercado, novos insumos e nova organização de um setor.', sinonimos: ['nova combinação'] },
  { termo: 'Inovação disruptiva', def: 'Para Christensen, inovação que entra mais simples e barata, num público ignorado pelos líderes, e vai subindo até tomar o mercado principal.', sinonimos: ['disruptiva'] },
  { termo: 'Risco endógeno', def: 'Risco que nasce dentro do próprio ciclo econômico e se acumula aos poucos, como inflação, bolhas e endividamento; o oposto do choque externo.' },
  { termo: 'Pró-cíclico', def: 'Que anda junto com o ciclo econômico: cresce na expansão e cai na recessão. O investimento em P&D é pró-cíclico.' },
  { termo: 'Abismo de Moore', def: 'Lacuna entre os adotantes iniciais (16% acumulados) e a maioria inicial: visionários compram a promessa, pragmáticos exigem o produto inteiro.', sinonimos: ['abismo'] },
  { termo: 'AVD', def: 'Atividade de vida diária, como vestir-se, tomar banho ou comer. O dispositivo do TAPI apoia a rotina de vestir-se.', sinonimos: ['AVDs', 'atividades de vida diária'] }
];
