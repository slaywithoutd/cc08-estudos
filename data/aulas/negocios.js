// data/aulas/negocios.js — carregado depois de data/negocios.js
// Deck da matéria inteira (uma aula por semana), resumo rápido e glossário.
window.DATA.negocios.aulas = [];

/* =====================================================================
   AULA 1 — Terceiro setor
   ===================================================================== */
window.DATA.negocios.aulas.push({
  semana: 1,
  titulo: 'Terceiro setor: o que é, por que existe e quanto pesa',
  resumo: {
    pontos: [
      'Meios × fins: Estado usa meios públicos para fins públicos; mercado, privados para privados; terceiro setor, <b>meios privados para fins públicos</b>.',
      'Cinco critérios de Salamon &amp; Anheier (1992): organizada, privada, sem lucro distribuído, autogovernada e voluntária.',
      'Quatro teorias: falha de mercado (carona), falha de governo (Weisbrod, eleitor mediano), falha contratual (Hansmann, confiança) e interdependência (Salamon, cooperar com o Estado).',
      'Ano-base 2015: 4,27% do PIB, R$ 220,1 bi de valor adicionado e 4,7 mi de empregos; saúde lidera. O PIB não capta voluntariado nem ganho de autonomia.',
      'Marco legal: OS ↔ contrato de gestão (1998); OSCIP ↔ termo de parceria (1999); MROSC ↔ termos de colaboração e de fomento (2014); LBI (2015); fundos patrimoniais (2019).',
      'Regimes (gasto social × tamanho do setor): social-democrata, corporativista, estatista e liberal.',
      'Cinco tensões: dependência, accountability, mercantilização, desigualdade e mensuração.',
      'Teoria da mudança: insumos → atividades → produtos → resultados → impacto.'
    ],
    chave: 'O terceiro setor usa meios privados para fins públicos e existe onde Estado e mercado falham; "sem fins lucrativos" quer dizer não distribuir o excedente, e não deixar de tê-lo.',
    pegadinha: 'Trocar Weisbrod (falha de governo, eleitor mediano) por Hansmann (falha contratual, o usuário não verifica a qualidade).'
  },
  slides: [
    { titulo: 'Cada setor se define por de onde vêm os meios e para quem vão os fins',
      html: `
<table class="tbl">
<tr><th>Setor</th><th>Meios</th><th>Fins</th><th>No projeto TAPI</th></tr>
<tr data-s="1"><td><b>1º · Estado</b></td><td>públicos</td><td>públicos</td><td>FMUSP, Centro de Saúde Escola, SUS (canal futuro)</td></tr>
<tr data-s="2"><td><b>2º · Mercado</b></td><td>privados</td><td>privados</td><td>fornecedores de componentes, futuras startups</td></tr>
<tr data-s="3"><td><b>3º · Sociedade civil</b></td><td>privados</td><td><b>públicos</b></td><td>o Inteli: privado e sem fins lucrativos, criado com doação de R$ 200 milhões da família Esteves (2021)</td></tr>
</table>
<div class="card hl" data-s="4"><span class="lbl">Privado, porém público</span>O projeto nasce na fronteira dos três. E há zonas híbridas: Estado + OSC (OS, OSCIP, MROSC), mercado + OSC ("setor 2.5", negócios de impacto) e Estado + mercado (estatais, concessões, PPPs).</div>` },

    { titulo: 'Uma OSC precisa passar nos cinco critérios ao mesmo tempo',
      html: `
<p>Definição estrutural-operacional de Salamon &amp; Anheier (Johns Hopkins, 1992), base das comparações do IBGE e do Ipea:</p>
<div class="rows">
<div class="row" data-s="1"><b>Organizada</b><span>existência institucional e regras próprias</span></div>
<div class="row" data-s="2"><b>Privada</b><span>separada do Estado, mesmo que receba verba pública</span></div>
<div class="row" data-s="3"><b>Sem lucro distribuído</b><span>o excedente volta à missão, não a sócios</span></div>
<div class="row" data-s="4"><b>Autogovernada</b><span>controla as próprias atividades</span></div>
<div class="row" data-s="5"><b>Voluntária</b><span>adesão e participação não são compulsórias</span></div>
</div>
<div class="trap" data-s="6"><h4>"Sem fins lucrativos" não é "sem sobra"</h4><p>A OSC pode vender e ter excedente. O que ela não pode é distribuí-lo.</p></div>` },

    { titulo: 'O terceiro setor existe onde mercado, governo ou contrato falham',
      html: `
<div class="rows">
<div class="row" data-s="1"><b>Falha de mercado</b><span>bens públicos e carona: o mercado produz menos do que a sociedade valoriza</span></div>
<div class="row" data-s="2"><b>Falha de governo · Weisbrod (1975)</b><span>o Estado atende o <b>eleitor mediano</b>; demandas minoritárias ficam descobertas</span></div>
<div class="row" data-s="3"><b>Falha contratual · Hansmann (1980)</b><span>se o usuário não verifica a qualidade, não distribuir lucro <b>sinaliza confiança</b></span></div>
<div class="row" data-s="4"><b>Interdependência · Salamon (1987)</b><span>OSCs também falham (recursos, amadorismo); a saída é cooperar com o Estado</span></div>
</div>
<div class="key" data-s="5">Weisbrod = falha de <b>governo</b> (eleitor mediano). Hansmann = falha <b>contratual</b> (assimetria de informação). A prova costuma trocar os dois.</div>` },

    { titulo: 'O terceiro setor é economia de verdade: 4,27% do PIB',
      html: `
<div class="grid g3">
<div class="card" data-s="1"><p class="big">4,27%</p>do valor adicionado (PIB)</div>
<div class="card" data-s="2"><p class="big">R$ 220,1 bi</p>de valor adicionado</div>
<div class="card" data-s="3"><p class="big">4,7 mi</p>de empregos</div>
</div>
<p data-s="4">Ano-base <b>2015</b>. O setor fica entre a agricultura e a fabricação de automóveis. <b>Saúde lidera</b> (R$ 93,5 bi). Multiplicadores de 1,41 a 1,69: cada R$ 1 de demanda final gera até R$ 1,69 de produção.</p>
<div class="trap" data-s="5"><h4>Não some as atividades</h4><p>As extrações por atividade são hipotéticas e individuais: elas não somam aos R$ 220,1 bi.</p></div>` },

    { titulo: 'O PIB enxerga os encadeamentos, mas não a autonomia de quem volta a se vestir',
      html: `
<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">A matriz insumo-produto capta</span>valor adicionado e remuneração · encadeamentos com fornecedores · empregos diretos e indiretos · diferenças regionais</div>
<div class="card navy" data-s="2"><span class="lbl">Fica fora da conta</span>trabalho voluntário · autonomia, inclusão e coesão social · serviços sem preço (medidos pelo custo) · gasto público evitado</div>
</div>
<div class="card hl" data-s="3"><span class="lbl">No TAPI</span>Como medir o valor de um paciente que volta a se vestir sozinho? Esse ganho nas AVDs e o tempo de cuidador liberado não aparecem no PIB.</div>
<p data-s="4">Por isso o canvas da atividade pedia <b>dois indicadores</b> de autonomia: sem medir, o impacto fica invisível.</p>` },

    { titulo: 'O Brasil tem muitas OSCs, mas quase todas são pequenas',
      html: `
<div class="grid g3">
<div class="card" data-s="1"><p class="big">879,3 mil</p>OSCs ativas em 2023 (815,7 mil em 2020; cerca de 897 mil estimadas para 2024)</div>
<div class="card" data-s="2"><p class="big">90%</p>têm até 2 empregados formais</div>
<div class="card" data-s="3"><p class="big">10%</p>concentram 40% dos empregos formais: hospitais e escolas</div>
</div>
<p data-s="4">Cerca de 20% das OSCs estão no estado de São Paulo (Mapa das OSCs, Ipea).</p>
<div class="card hl" data-s="5"><span class="lbl">Leitura</span>Enorme em número, mas <b>pulverizado</b>: a massa de empregos está numa minoria de grandes instituições de saúde e educação.</div>` },

    { titulo: 'Cada lei do marco legal amarra um título a um instrumento',
      html: `
<table class="tbl">
<tr><th>Ano</th><th>Norma</th><th>O que faz</th></tr>
<tr data-s="1"><td>1988</td><td>Constituição (art. 150, VI, "c"; art. 195, § 7º)</td><td>imunidade tributária e isenção de contribuições</td></tr>
<tr data-s="2"><td>1998</td><td>Lei 9.637</td><td>Organizações Sociais (OS) e <b>contrato de gestão</b></td></tr>
<tr data-s="2"><td>1999</td><td>Lei 9.790</td><td>OSCIP e <b>termo de parceria</b></td></tr>
<tr data-s="3"><td>2014</td><td>Lei 13.019 · MROSC</td><td><b>termos de colaboração e de fomento</b></td></tr>
<tr data-s="4"><td>2015</td><td>Lei 13.146 · LBI</td><td>define tecnologia assistiva (base do problema do projeto)</td></tr>
<tr data-s="4"><td>2019</td><td>Lei 13.800</td><td>fundos patrimoniais (endowments)</td></tr>
<tr data-s="4"><td>2021</td><td>LC 187</td><td>certificação de entidades beneficentes</td></tr>
</table>
<div class="trap" data-s="5"><h4>Distrator clássico</h4><p>Trocar os pares: OS ↔ contrato de gestão; OSCIP ↔ termo de parceria; MROSC ↔ colaboração e fomento.</p></div>` },

    { titulo: 'Depender de uma única fonte expõe a missão aos ciclos fiscais',
      html: `
<div class="flow" data-s="1">
<div class="card">Parcerias com o Estado</div><div class="card">Doações de pessoas físicas</div><div class="card">Investimento social privado</div><div class="card">Receitas próprias e serviços</div><div class="card">Fundos patrimoniais</div>
</div>
<p data-s="2">O gráfico da aula mostra que as transferências federais a OSCs (corrigidas pelo IPCA) <b>oscilaram bastante</b> ao longo dos anos.</p>
<div class="card hl" data-s="3"><span class="lbl">Consequência</span>Quem vive de uma fonte só fica refém dela: se o orçamento público aperta, a missão aperta junto. É a porta de entrada da tensão de <b>dependência</b>.</div>` },

    { titulo: 'Os regimes cruzam o gasto social do Estado com o tamanho do terceiro setor',
      html: `
<div class="diagram"><svg viewBox="0 0 900 300">
<text class="lbl peq muted" x="10" y="85">gasto social</text><text class="lbl peq muted" x="10" y="103">alto</text>
<text class="lbl peq muted" x="10" y="215">gasto social</text><text class="lbl peq muted" x="10" y="233">baixo</text>
<g data-s="1"><rect class="box" x="170" y="20" width="330" height="120" rx="8"/><text class="lbl" x="335" y="70" text-anchor="middle">Social-democrata</text><text class="lbl peq muted" x="335" y="96" text-anchor="middle">Suécia, Noruega</text></g>
<g data-s="2"><rect class="box" x="520" y="20" width="330" height="120" rx="8"/><text class="lbl" x="685" y="70" text-anchor="middle">Corporativista</text><text class="lbl peq muted" x="685" y="96" text-anchor="middle">Alemanha, França</text></g>
<g data-s="3"><rect class="box" x="170" y="150" width="330" height="120" rx="8"/><text class="lbl" x="335" y="200" text-anchor="middle">Estatista</text><text class="lbl peq muted" x="335" y="226" text-anchor="middle">Japão</text></g>
<g data-s="4"><rect class="box hl" x="520" y="150" width="330" height="120" rx="8"/><text class="lbl" x="685" y="200" text-anchor="middle">Liberal</text><text class="lbl peq muted" x="685" y="226" text-anchor="middle">EUA, Reino Unido</text></g>
<text class="lbl peq muted" x="335" y="292" text-anchor="middle">terceiro setor pequeno</text>
<text class="lbl peq muted" x="685" y="292" text-anchor="middle">terceiro setor grande →</text>
</svg></div>
<p data-s="5">Salamon &amp; Anheier, "origens sociais" (1998). Nos EUA, cerca de <b>5,6% do PIB</b> vem de instituições sem fins lucrativos (2019), quase metade hospitais. E o Brasil? Não há gabarito único: argumente com os <b>dois eixos</b>.</p>` },

    { titulo: 'O impacto do terceiro setor é econômico, social e cultural',
      html: `
<div class="grid g3">
<div class="card" data-s="1"><span class="lbl">Econômico</span>4,27% do PIB e milhões de empregos; trabalho intensivo em serviços essenciais; multiplicadores que dinamizam regiões</div>
<div class="card" data-s="2"><span class="lbl">Social</span>saúde filantrópica integrada ao SUS; educação, assistência e defesa de direitos; capilaridade onde Estado e mercado não chegam</div>
<div class="card" data-s="3"><span class="lbl">Cultural</span>capital social e confiança; identidade, religião, artes e memória; cultura de doação e voluntariado</div>
</div>
<p data-s="4">Só a primeira coluna entra bem na conta do PIB. As outras duas são justamente o que "fica fora da conta".</p>` },

    { titulo: 'Cinco tensões ameaçam o terceiro setor, e cada uma tem um sinal na questão',
      html: `
<table class="tbl">
<tr><th>Tensão</th><th>O risco</th><th>Como aparece na questão</th></tr>
<tr data-s="1"><td><b>Dependência</b></td><td>verba estatal burocratiza e captura a agenda</td><td>"a OSC passou a fazer o que o edital quer"</td></tr>
<tr data-s="2"><td><b>Accountability</b></td><td>transparência desigual</td><td>"ninguém sabe onde foi o dinheiro"</td></tr>
<tr data-s="3"><td><b>Mercantilização</b></td><td>gerencialismo troca missão por indicador</td><td>"a meta virou número de atendimentos"</td></tr>
<tr data-s="4"><td><b>Desigualdade</b></td><td>recursos chegam menos às periferias</td><td>"o projeto só existe nos bairros centrais"</td></tr>
<tr data-s="5"><td><b>Mensuração</b></td><td>impacto difícil de medir, fácil de maquiar</td><td>"diz que mudou vidas, mas não mostra como mediu"</td></tr>
</table>` },

    { titulo: 'Quem vai sustentar o dispositivo deve influenciar como ele é construído hoje',
      html: `
<table class="tbl">
<tr><th>Rota</th><th>Como chega ao paciente</th><th>Teoria que apoia</th><th>Tensão que ameaça</th></tr>
<tr data-s="1"><td><b>A · Estado</b></td><td>incorporação ao SUS</td><td>falha de mercado</td><td>ciclos fiscais, burocracia</td></tr>
<tr data-s="2"><td><b>B · Mercado</b></td><td>startup vende a clínicas e famílias</td><td>precisa de escala</td><td>mercado pequeno, preço alto</td></tr>
<tr data-s="3"><td><b>C · Terceiro setor</b></td><td>OSC mantém, distribui e treina</td><td>Weisbrod e Hansmann</td><td>dependência, mensuração</td></tr>
<tr data-s="4"><td><b>D · Híbrido</b></td><td>negócio de impacto, licença aberta, fundo patrimonial</td><td>interdependência</td><td>mercantilização</td></tr>
</table>
<div class="card hl" data-s="5"><span class="lbl">Caso TAPI · sustentabilidade é decisão de projeto</span>Peças fáceis de repor, documentação para quem dá manutenção e custo compatível com a rota. Dados de saúde são sensíveis (LGPD). As colunas de teoria e tensão são uma leitura possível.</div>` },

    { titulo: 'A teoria da mudança separa o que se entrega do que muda na vida da pessoa',
      html: `
<div class="flow">
<div class="card" data-s="1"><span class="lbl">Insumos</span>verba, horas, peças</div><span class="arr" data-s="2">→</span>
<div class="card" data-s="2"><span class="lbl">Atividades</span>montar, treinar terapeutas</div><span class="arr" data-s="3">→</span>
<div class="card" data-s="3"><span class="lbl">Produtos</span>dispositivos entregues</div><span class="arr" data-s="4">→</span>
<div class="card hl" data-s="4"><span class="lbl">Resultados</span>pacientes que fazem a rotina sem ajuda</div><span class="arr" data-s="5">→</span>
<div class="card navy" data-s="5"><span class="lbl">Impacto</span>autonomia, menos sobrecarga do cuidador</div>
</div>
<div class="trap" data-s="6"><h4>Produto não é resultado</h4><p>50 dispositivos entregues é produto. 30 pacientes que passaram a se vestir sozinhos é resultado. Indicador de impacto mede mudança na vida, não volume de entrega.</p></div>` },

    { titulo: 'Receber dinheiro público não transforma uma associação em Estado',
      html: `
<div class="quiz"><p class="q">Uma associação de familiares de pacientes, com estatuto e diretoria eleita, recebe verba da prefeitura por <b>termo de fomento</b> e reinveste tudo em oficinas. Ela continua sendo OSC?</p>
<p class="r" data-s="2">Sim. Passa nos cinco critérios: organizada (estatuto), <b>privada</b> (verba pública não a torna estatal), sem lucro distribuído, autogovernada e voluntária. O termo de fomento é instrumento do <b>MROSC</b> (2014).</p></div>
<div class="grid g2" data-s="3">
<div class="card"><span class="lbl">Startup que paga dividendos</span>falha no critério 3 (sem lucro distribuído)</div>
<div class="card"><span class="lbl">Autarquia estadual</span>falha no critério 2 (privada)</div>
</div>` }
  ]
});

/* =====================================================================
   AULA 2 — Negócios sociais e tecnologia assistiva
   ===================================================================== */
window.DATA.negocios.aulas.push({
  semana: 2,
  titulo: 'Capacitismo, tecnologia assistiva e negócios sociais',
  resumo: {
    pontos: [
      'Modelo social (adotado pela LBI, art. 2º, e pela Convenção da ONU): deficiência = <b>impedimento + barreira</b>. O modelo médico põe o problema no corpo.',
      'Capacitismo tem quatro formas: estrutural, atitudinal, linguístico e tecnológico; não depende de má-fé. Recusar adaptação razoável ou TA é discriminação (LBI, art. 4º, § 1º).',
      'Riscos da própria TA: consertar a pessoa, paternalismo, vigilância e estigma. Lema: "Nada sobre nós sem nós".',
      'TA inclui produtos, metodologias, estratégias, práticas e serviços (Decreto 10.645/2021). Desenho universal = para todos desde o início; adaptação razoável = ajuste caso a caso.',
      'PNTA (MCTI, 2021; renovação a cada 4 anos): P&amp;D, capacitação, cadeia produtiva, regulação e registro, acesso.',
      'Espectro: ONG → negócio social (Yunus) → negócio de impacto → empresa tradicional.',
      'Yunus: resolver problema social, vender e se sustentar, investidor recupera só o capital, lucro reinvestido. Tipo I sem dividendos; Tipo II pertence aos pobres.',
      'YSB acelera, empresta (até 25% de participação, carência até 2 anos) e recicla; críticas: paliativo, contradição, social × econômico, mensuração.'
    ],
    chave: 'Deficiência é o encontro entre impedimento e barreira; a tecnologia assistiva vale pelas barreiras que remove, e o modelo de negócio decide se ela chega a quem precisa.',
    pegadinha: 'Dizer que nenhum negócio social distribui lucro: no Tipo II há lucro e ele vai para os donos, que são as próprias pessoas de baixa renda.'
  },
  slides: [
    { titulo: 'Se o elevador quebra, o corpo não mudou: mudou o ambiente',
      html: `
<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Prédio com elevador</span>A pessoa em cadeira de rodas chega sozinha ao 5º andar.</div>
<div class="card navy" data-s="2"><span class="lbl">Elevador quebrado</span>A mesma pessoa não consegue subir. O impedimento é o mesmo; a barreira apareceu.</div>
</div>
<div class="card hl" data-s="3"><span class="lbl">Ideia central da aula</span>Deficiência é o <b>encontro entre um impedimento e uma barreira</b>. A tecnologia pode criar ou remover barreiras.</div>` },

    { titulo: 'O modelo social tira o problema do corpo e o coloca nas barreiras',
      html: `
<table class="tbl">
<tr><th></th><th>Modelo médico</th><th>Modelo social</th></tr>
<tr data-s="1"><td>Onde está o problema</td><td>no corpo da pessoa</td><td>nas barreiras do ambiente</td></tr>
<tr data-s="2"><td>Solução</td><td>curar, corrigir, normalizar</td><td>remover barreiras, garantir direitos</td></tr>
<tr data-s="3"><td>Quem decide</td><td>o especialista</td><td>inclui a própria pessoa</td></tr>
<tr data-s="4"><td>Pergunta típica</td><td>"o que há de errado com ela?"</td><td>"o que impede a participação?"</td></tr>
</table>
<div class="key" data-s="5">A LBI (art. 2º) e a Convenção da ONU (2006; Decreto 6.949/2009, com status de emenda constitucional) adotam o modelo social: impedimento + barreiras = deficiência.</div>
<div class="trap" data-s="6"><h4>Não ignora o corpo</h4><p>O modelo social não nega o impedimento; diz que a deficiência só se produz quando ele encontra uma barreira.</p></div>` },

    { titulo: 'A exclusão aparece nos números de população e de renda',
      html: `
<div class="grid g3">
<div class="card" data-s="1"><p class="big">14,4 mi</p>pessoas com deficiência no Brasil, 7,3% da população (Censo 2022)</div>
<div class="card" data-s="2"><p class="big">27,5%</p>das pessoas com 70 anos ou mais têm deficiência (Censo 2022)</div>
<div class="card" data-s="3"><p class="big">R$ 1.860</p>renda média de quem tem deficiência, contra R$ 2.690 de quem não tem (PNAD Contínua 2022)</div>
</div>
<div class="trap" data-s="4"><h4>Fontes diferentes</h4><p>Censo e PNAD usam metodologias diferentes: os números não se somam nem se comparam diretamente.</p></div>` },

    { titulo: 'Capacitismo toma o corpo "padrão" como régua, mesmo sem má-fé',
      html: `
<div class="rows">
<div class="row" data-s="1"><b>Estrutural</b><span>escadas, sites sem descrição de imagem, serviços sem adaptação</span></div>
<div class="row" data-s="2"><b>Atitudinal</b><span>piedade, infantilização, "exemplo de superação", falar com o acompanhante e não com a pessoa</span></div>
<div class="row" data-s="3"><b>Linguístico</b><span>expressões como "deu uma de cego"</span></div>
<div class="row" data-s="4"><b>Tecnológico</b><span>produto para o "usuário médio"; dados de treino que excluem corpos e falas</span></div>
</div>
<p data-s="5">A LBI (art. 4º, § 1º) considera discriminação até a <b>recusa de adaptações razoáveis e de tecnologias assistivas</b>.</p>
<div class="trap" data-s="6"><h4>Sem intenção, ainda é capacitismo</h4><p>Reconhecimento de voz treinado só com falas "típicas", que falha com fala disártrica, é capacitismo tecnológico.</p></div>` },

    { titulo: 'Até a tecnologia assistiva pode ser capacitista',
      html: `
<div class="grid g4">
<div class="card" data-s="1"><span class="lbl">Consertar a pessoa</span>"normalizar" em vez de ampliar o que ela quer fazer</div>
<div class="card" data-s="2"><span class="lbl">Paternalismo</span>rotina, horários e metas definidos sem ela</div>
<div class="card" data-s="3"><span class="lbl">Vigilância</span>apoio que vira monitoramento e expõe falhas</div>
<div class="card" data-s="4"><span class="lbl">Estigma</span>dispositivo que "grita" deficiência e vai para a gaveta</div>
</div>
<div class="card hl" data-s="5"><span class="lbl">Caso TAPI · "Nada sobre nós sem nós"</span>A escalada avisa o cuidador aos 120 s. Apoio ou controle? Um desenho anticapacitista deixa a pessoa participar da rotina, recusar ou adiar uma etapa e decidir com ela quando o cuidador é avisado e o que ele vê.</div>
<p data-s="6">Na atividade, a resposta sobre <b>controle</b> virou requisito do produto no repositório.</p>` },

    { titulo: 'Tecnologia assistiva inclui serviços e métodos, não só aparelhos',
      html: `
<div class="card navy" data-s="1"><span class="lbl">Decreto 10.645/2021, art. 2º, I (regulamenta o art. 75 da LBI)</span>Produtos, equipamentos, dispositivos, recursos, <b>metodologias, estratégias, práticas e serviços</b> que promovem funcionalidade, autonomia, independência, qualidade de vida e inclusão.</div>
<p data-s="2">Logo, o treinamento da terapeuta e o jeito de montar a rotina também são TA, não só a caixa com LED.</p>
<div class="grid g3" data-s="3">
<div class="card"><span class="lbl">Leitura e comunicação</span>NVDA (gratuito), VoiceOver, TalkBack; comunicação alternativa, VLibras</div>
<div class="card"><span class="lbl">Corpo e sentidos</span>cadeiras motorizadas, próteses, GPS; implante coclear, legendas; celular que descreve o ambiente</div>
<div class="card hl"><span class="lbl">Apoio cognitivo</span>lembretes, rotinas visuais, sequências guiadas: a categoria do TAPI</div>
</div>` },

    { titulo: 'Desenho universal, TA e adaptação razoável respondem a perguntas diferentes',
      html: `
<table class="tbl">
<tr><th>Conceito</th><th>Pergunta que o identifica</th><th>Exemplos</th></tr>
<tr data-s="1"><td><b>Desenho universal</b></td><td>foi feito para todos desde o início?</td><td>legendas, rampas, contraste alto</td></tr>
<tr data-s="2"><td><b>Tecnologia assistiva</b></td><td>é um recurso para uma necessidade funcional específica?</td><td>leitor de tela, cadeira motorizada, o dispositivo do projeto</td></tr>
<tr data-s="3"><td><b>Adaptação razoável</b></td><td>é um ajuste para esta pessoa, sem ônus desproporcional?</td><td>prova em formato acessível, mesa regulável (LBI, art. 3º, VI)</td></tr>
</table>
<div class="quiz" data-s="4"><p class="q">Uma faculdade entrega a uma aluna com baixa visão a prova em fonte ampliada. O que é isso?</p>
<p class="r" data-s="5">Adaptação razoável: ajuste caso a caso, para aquela pessoa e aquela situação. Se toda prova já nascesse em formato acessível a todos, seria desenho universal.</p></div>` },

    { titulo: 'Onde a escala não fecha a conta da TA, alguém precisa fechar',
      html: `
<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Embutida no produto de massa</span>custo diluído em milhões de aparelhos; sem estigma (todo celular tem). Ex.: leitor de tela nativo</div>
<div class="card navy" data-s="2"><span class="lbl">Especializada</span>mercado pequeno e fragmentado; preço alto, pouca escala, reposição difícil. Ex.: dispositivos para dificuldades cognitivas</div>
</div>
<div class="card hl" data-s="3"><span class="lbl">Quem fecha</span>Estado, filantropia ou um negócio social: a ponte com a falha de mercado da aula 1.</div>
<p data-s="4"><b>Desafios abertos:</b> custo e acesso · abandono (não encaixa na rotina, vai para a gaveta) · formação de quem indica e mantém · participação das pessoas com deficiência no projeto · regulação e dados · cultura capacitista.</p>` },

    { titulo: 'O Plano Nacional de TA organiza a política em cinco eixos',
      html: `
<div class="rows">
<div class="row" data-s="1"><b>P&amp;D e inovação</b><span>fomento, crédito e apoio a novas tecnologias</span></div>
<div class="row" data-s="2"><b>Capacitação</b><span>desenho universal e TA nos currículos</span></div>
<div class="row" data-s="3"><b>Cadeia produtiva</b><span>produção nacional, encomendas tecnológicas, compras públicas</span></div>
<div class="row" data-s="4"><b>Regulação e registro</b><span>critérios de qualidade, processos regulatórios prioritários</span></div>
<div class="row" data-s="5"><b>Acesso</b><span>menos tributos, crédito subsidiado, inclusão no SUS e no Suas</span></div>
</div>
<p data-s="6">Decreto 10.645/2021, art. 5º; plano do MCTI (2021), renovado a cada quatro anos (art. 9º). Cada eixo é <b>oportunidade e exigência</b>: a rota SUS do TAPI passa por <b>acesso</b> e exige <b>regulação e registro</b>.</p>` },

    { titulo: 'Entre a ONG e a empresa há um espectro, não uma caixa',
      html: `
<div class="flow">
<div class="card" data-s="1"><span class="lbl">ONG tradicional</span>vive de doações; não distribui resultado</div><span class="arr" data-s="2">→</span>
<div class="card hl" data-s="2"><span class="lbl">Negócio social (Yunus)</span>vende, cobre custos e reinveste todo o lucro</div><span class="arr" data-s="3">→</span>
<div class="card" data-s="3"><span class="lbl">Negócio de impacto</span>busca lucro e impacto ao mesmo tempo</div><span class="arr" data-s="4">→</span>
<div class="card navy" data-s="4"><span class="lbl">Empresa tradicional</span>maximiza lucro; impacto como estratégia</div>
</div>
<p data-s="5">Da missão social em primeiro lugar ao retorno financeiro em primeiro lugar.</p>
<div class="trap" data-s="6"><h4>Não há consenso de nomes</h4><p>Na América Latina, "negócio social" costuma incluir organizações sem fins lucrativos com receita própria (Pires et al., 2019).</p></div>` },

    { titulo: 'No negócio social de Yunus, o investidor recupera só o que investiu',
      html: `
<table class="tbl">
<tr><th>#</th><th>Princípio</th><th>Origem</th></tr>
<tr data-s="1"><td>1</td><td>objetivo: resolver um problema social, não maximizar lucro</td><td>slides</td></tr>
<tr data-s="2"><td>2</td><td>vende produtos ou serviços e precisa se sustentar</td><td>slides</td></tr>
<tr data-s="3"><td>3</td><td><b>investidor recupera só o capital</b>, sem dividendos</td><td>slides</td></tr>
<tr data-s="4"><td>4</td><td>todo lucro excedente é reinvestido no negócio</td><td>slides</td></tr>
<tr data-s="5"><td>5–7</td><td>consciência ambiental; salário de mercado com condições melhores; fazer com alegria</td><td>autoestudo</td></tr>
</table>
<p data-s="6">Muhammad Yunus recebeu o Nobel da Paz de 2006, com o Grameen Bank.</p>` },

    { titulo: 'No Tipo I ninguém recebe dividendo; no Tipo II o lucro é dos próprios pobres',
      html: `
<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Tipo I</span>foco no benefício social; <b>ninguém recebe dividendos</b>. Ex.: Grameen Danone, iogurte fortificado contra a desnutrição</div>
<div class="card" data-s="2"><span class="lbl">Tipo II</span>tem lucro, mas <b>pertence às pessoas de baixa renda</b>. Ex.: Grameen Bank, cooperativas</div>
</div>
<div class="trap" data-s="3"><h4>Tipo II distribui</h4><p>"Nenhum negócio social distribui lucro" vale só para o Tipo I.</p></div>
<div class="card hl" data-s="4"><span class="lbl">Caso TAPI · o teste Yunus</span>Para ser Tipo I, o dispositivo teria que vender (a clínicas, famílias ou ao poder público) e cobrir os custos. A regra mais difícil é a <b>autossustentação</b>: mercado pequeno e usuários com renda menor. Subir o preço exclui; viver de doação vira ONG.</div>` },

    { titulo: 'A Yunus Social Business acelera, empresta e recicla o dinheiro',
      html: `
<div class="flow">
<div class="card" data-s="1"><span class="lbl">1 · Acelera</span>cerca de três meses de programa, mentoria, mercado, comunidade</div><span class="arr" data-s="2">→</span>
<div class="card" data-s="2"><span class="lbl">2 · Empresta</span>abaixo do mercado, carência de até 2 anos, participação minoritária de até 25%</div><span class="arr" data-s="3">→</span>
<div class="card" data-s="3"><span class="lbl">3 · Recicla</span>cada empréstimo pago financia o próximo negócio</div>
</div>
<p data-s="4"><b>US$ 8,6 milhões</b> investidos em <b>34</b> negócios sociais desde 2011; no Brasil desde 2013 (relatórios analisados por Pires, Luzio dos Santos e Mostagi, 2019).</p>
<div class="key" data-s="5">O doador não recebe nada de volta; o credor filantrópico recebe só o valor nominal investido, e o dinheiro gira para o próximo negócio.</div>` },

    { titulo: 'O artigo questiona se o negócio social combate o problema ou só o contorna',
      html: `
<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Lógica paliativa</span>alivia o problema localmente sem mudar as estruturas que o produzem</div>
<div class="card" data-s="2"><span class="lbl">Contradição</span>a YSB vive de doações, mas só empresta aos negócios que apoia</div>
<div class="card" data-s="3"><span class="lbl">Social × econômico</span>quando o caixa aperta, um objetivo tende a engolir o outro</div>
<div class="card" data-s="4"><span class="lbl">Mensuração</span>critérios de seleção e cálculo de empregos pouco transparentes</div>
</div>
<div class="card hl" data-s="5"><span class="lbl">Para levar</span>Modelo de negócio é parte do produto: escala, preço e quem paga decidem se a inclusão chega a quem precisa.</div>` }
  ]
});

/* =====================================================================
   AULA 3 — Economia da inovação
   ===================================================================== */
window.DATA.negocios.aulas.push({
  semana: 3,
  titulo: 'Ciclos, destruição criativa e difusão da inovação',
  resumo: {
    pontos: [
      'Ciclo: expansão → pico → recessão → vale, oscilando em torno de uma tendência.',
      'Choque externo vem de fora e de repente (pandemia, guerra); risco endógeno se acumula dentro do ciclo (inflação, bolhas, dívida).',
      'Ondas longas: Kondratiev observou (40 a 60 anos), Schumpeter explicou pela inovação, Perez organizou em revoluções (1771, 1829, 1875, 1908, 1971); IA como 6ª onda é hipótese.',
      'P&amp;D é pró-cíclico: cai na recessão, com caixa curto e juros altos (Selic de 13,75% a.a.).',
      'Schumpeter: cinco novas combinações (produto, método, mercado, insumos, organização); empreendedor ≠ inventor; o lucro do inovador é temporário.',
      'Incremental melhora; radical cria tecnologia ou mercado; disruptiva entra mais simples e barata por quem é ignorado e sobe de mercado.',
      'Rogers: 2,5 / 13,5 / 34 / 34 / 16%; cinco atributos (vantagem relativa, compatibilidade, simplicidade, testabilidade, observabilidade).',
      'Moore: o abismo fica entre adotantes iniciais e maioria inicial; atravessa-se com um nicho e produto inteiro.'
    ],
    chave: 'Inovar é destruir para criar: o lucro da nova combinação é temporário e chama a próxima; e quem adota primeiro não garante escala, porque a maioria pragmática exige o produto inteiro.',
    pegadinha: 'Pôr o abismo entre inovadores e adotantes iniciais, ou tratar "disruptiva" como sinônimo de "muito tecnológica".'
  },
  slides: [
    { titulo: 'Tudo que o celular destruiu abriu espaço para algo novo',
      html: `
<div class="grid g3">
<div class="card" data-s="1">câmera compacta</div><div class="card" data-s="1">GPS dedicado</div><div class="card" data-s="1">despertador</div>
<div class="card" data-s="2">MP3 player</div><div class="card" data-s="2">ida ao banco</div><div class="card" data-s="2">ponto de táxi</div>
</div>
<p data-s="3">No lugar: Waze, Spotify, Pix, Uber. Isso tem nome: <span class="destaque">destruição criativa</span>.</p>
<div class="card hl" data-s="4"><span class="lbl">E o TAPI?</span>Ele substitui o lembrete em papel e o cuidador ao lado durante a rotina.</div>` },

    { titulo: 'A economia oscila em quatro fases em torno de uma tendência',
      html: `
<div class="diagram"><svg viewBox="0 0 900 260">
<line class="edge" x1="40" y1="230" x2="860" y2="230" marker-end="url(#seta)"/>
<text class="lbl peq muted" x="800" y="252">tempo</text><text class="lbl peq muted" x="48" y="24">PIB</text>
<path d="M60,200 L840,70" stroke="var(--muted)" stroke-dasharray="6 5" stroke-width="2" fill="none"/>
<text class="lbl peq muted" x="720" y="72">tendência</text>
<path d="M60,205 C140,205 180,110 250,110 C320,110 340,180 410,180 C480,180 510,80 580,80 C650,80 670,140 730,135 C780,130 810,90 840,75" stroke="var(--accent)" stroke-width="3" fill="none"/>
<g data-s="1"><text class="lbl peq ok" x="120" y="150">expansão</text><text class="lbl peq muted" x="70" y="250">produção, emprego e crédito crescem</text></g>
<g data-s="2"><circle cx="250" cy="110" r="7" class="warn"/><text class="lbl peq" x="234" y="96">pico</text><text class="lbl peq muted" x="200" y="66">capacidade no limite; inflação e juros sobem</text></g>
<g data-s="3"><text class="lbl peq err" x="300" y="160">recessão</text><text class="lbl peq muted" x="430" y="214">demanda cai; investimento adiado</text></g>
<g data-s="4"><circle cx="410" cy="180" r="7" class="err"/><text class="lbl peq" x="395" y="200">vale</text><text class="lbl peq muted" x="430" y="166">ajuste feito; ativos baratos abrem a retomada</text></g>
</svg></div>
<p data-s="5">Gráfico ilustrativo, sem dados reais: depois do vale vem nova expansão.</p>` },

    { titulo: 'Não dá para prever a data da recessão, mas dá para ver o que se acumula',
      html: `
<table class="tbl">
<tr><th></th><th>Choque externo</th><th>Risco endógeno</th></tr>
<tr data-s="1"><td>Origem</td><td>fora do sistema econômico</td><td>dentro do próprio ciclo</td></tr>
<tr data-s="2"><td>Como surge</td><td>de repente: pandemia, guerra, desastre</td><td>aos poucos: inflação, bolhas, endividamento</td></tr>
<tr data-s="3"><td>Resposta</td><td>sobreviver, adaptar, ter caixa</td><td>monitorar sinais e se preparar antes</td></tr>
</table>
<p data-s="4">Carlsson-Szlezak, Swartz e Reeves, <i>Preparing for the Next Macroeconomic Cycle and Its Risks</i> (HBR, fev. 2021).</p>
<div class="card hl" data-s="5"><span class="lbl">Sinal na questão</span>"acúmulo gradual", "bolha", "dívida crescente" → risco endógeno. "Evento súbito vindo de fora" → choque externo.</div>` },

    { titulo: 'Kondratiev observou as ondas longas, Schumpeter explicou e Perez organizou',
      html: `
<div class="diagram"><svg viewBox="0 0 900 200">
<line class="edge" x1="30" y1="70" x2="880" y2="70"/>
<g data-s="1"><circle cx="85" cy="70" r="9" class="node"/><text class="lbl" x="85" y="45" text-anchor="middle">1771</text><text class="lbl peq" x="85" y="100" text-anchor="middle">Revolução Industrial</text><text class="lbl peq muted" x="85" y="120" text-anchor="middle">fábricas e têxteis</text></g>
<g data-s="1"><circle cx="230" cy="70" r="9" class="node"/><text class="lbl" x="230" y="45" text-anchor="middle">1829</text><text class="lbl peq" x="230" y="100" text-anchor="middle">Vapor e ferrovias</text><text class="lbl peq muted" x="230" y="120" text-anchor="middle">carvão e locomotiva</text></g>
<g data-s="2"><circle cx="375" cy="70" r="9" class="node"/><text class="lbl" x="375" y="45" text-anchor="middle">1875</text><text class="lbl peq" x="375" y="100" text-anchor="middle">Aço e eletricidade</text><text class="lbl peq muted" x="375" y="120" text-anchor="middle">engenharia pesada</text></g>
<g data-s="2"><circle cx="520" cy="70" r="9" class="node"/><text class="lbl" x="520" y="45" text-anchor="middle">1908</text><text class="lbl peq" x="520" y="100" text-anchor="middle">Petróleo e automóvel</text><text class="lbl peq muted" x="520" y="120" text-anchor="middle">produção em massa</text></g>
<g data-s="3"><circle cx="665" cy="70" r="9" class="node hl"/><text class="lbl" x="665" y="45" text-anchor="middle">1971</text><text class="lbl peq" x="665" y="100" text-anchor="middle">Informação e telecom</text><text class="lbl peq muted" x="665" y="120" text-anchor="middle">microprocessador,</text><text class="lbl peq muted" x="665" y="138" text-anchor="middle">internet</text></g>
<g data-s="4"><circle cx="815" cy="70" r="9" class="node warn"/><text class="lbl" x="815" y="45" text-anchor="middle">hoje?</text><text class="lbl peq" x="815" y="100" text-anchor="middle">IA e biotecnologia</text><text class="lbl peq warn" x="815" y="120" text-anchor="middle">hipótese, não consenso</text></g>
</svg></div>
<div class="trap" data-s="5"><h4>Quem fez o quê</h4><p><b>Kondratiev</b> (1925) observou ondas de 40 a 60 anos; <b>Schumpeter</b> (<i>Business Cycles</i>, 1939) as explicou pela inovação; <b>Carlota Perez</b> (2002) as organizou em revoluções tecnológicas.</p></div>` },

    { titulo: 'P&D é pró-cíclico: quando o ciclo aperta, a pesquisa é cortada',
      html: `
<div class="split">
<div>
<p data-s="1"><b>Pró-cíclico</b> = anda junto com o ciclo: cresce na expansão e cai na recessão (caixa curto, juros altos).</p>
<p data-s="2">No dispêndio nacional em P&amp;D (% do PIB; Koeller, CTS-Ipea, 2025), o pico de 2015 só voltou em parte.</p>
<p data-s="3">O lado schumpeteriano: a crise também <b>limpa o terreno</b> para o novo.</p>
</div>
<div>
<div class="card navy" data-s="4"><p class="big">13,75% a.a.</p>Selic mantida pelo Copom em 04/11/2026: o custo do dinheiro</div>
<div class="card hl" data-s="5"><span class="lbl">Conta</span>R$ 100 mil aplicados a 13,75% rendem cerca de R$ 13,75 mil em um ano. O lote do protótipo precisa prometer mais que isso, com mais risco.</div>
</div>
</div>` },

    { titulo: 'Para Smith, a divisão do trabalho já era uma inovação de processo',
      html: `
<div class="grid g2">
<div class="card" data-s="1"><span class="lbl">Adam Smith · 1776</span>A <b>fábrica de alfinetes</b>: dividir o trabalho em etapas especializadas multiplica a produtividade.</div>
<div class="card" data-s="3"><span class="lbl">Schumpeter · 1911 e 1942</span>A concorrência que importa não é a de preço, mas a do <b>novo produto, da nova tecnologia e da nova organização</b>. O empreendedor põe a inovação em prática.</div>
</div>
<div class="card hl" data-s="2"><span class="lbl">Leitura de Paiva et al. (Interações, 2018)</span>É uma inovação de processo <b>embrionária</b>: dá ganho <b>temporário</b> a quem adota primeiro, até os concorrentes copiarem.</div>
<p data-s="4">1911: <i>Teoria do Desenvolvimento Econômico</i>. 1942: <i>Capitalismo, Socialismo e Democracia</i>, onde "destruição criativa" ficou famosa.</p>` },

    { titulo: 'Schumpeter chama de inovação cinco tipos de nova combinação',
      html: `
<table class="tbl">
<tr><th>Combinação</th><th>O que é</th><th>Exemplo</th></tr>
<tr data-s="1"><td><b>Novo produto</b></td><td>bem que o consumidor não conhece</td><td>dispositivo que guia a rotina (TAPI)</td></tr>
<tr data-s="2"><td><b>Novo método</b></td><td>outra forma de produzir ou entregar</td><td>locadora e TV a cabo → streaming</td></tr>
<tr data-s="3"><td><b>Novo mercado</b></td><td>público ainda não atendido</td><td>leitor de tela à parte → embutido no celular</td></tr>
<tr data-s="4"><td><b>Novos insumos</b></td><td>matéria-prima ou componente novo</td><td>—</td></tr>
<tr data-s="5"><td><b>Nova organização</b></td><td>mudar a estrutura de um setor</td><td>TED, DOC e boleto → Pix (2020)</td></tr>
</table>
<div class="trap" data-s="6"><h4>Empreendedor ≠ inventor</h4><p>O inventor cria a ideia; o empreendedor a leva ao mercado. Invenção que ninguém adota não é inovação.</p></div>` },

    { titulo: 'O lucro do inovador é temporário, e é isso que mantém a roda girando',
      html: `
<div class="diagram"><svg viewBox="0 0 900 290">
<g data-s="1"><rect class="node hl" x="340" y="14" width="220" height="48" rx="8"/><text class="lbl" x="450" y="44" text-anchor="middle">1. Inovação</text></g>
<g data-s="2"><path class="edge" d="M562,40 Q680,50 712,124" fill="none" marker-end="url(#seta)"/><rect class="node ok" x="600" y="128" width="250" height="48" rx="8"/><text class="lbl" x="725" y="158" text-anchor="middle">2. Lucro extraordinário</text></g>
<g data-s="3"><path class="edge" d="M712,178 Q690,250 564,262" fill="none" marker-end="url(#seta)"/><rect class="node warn" x="340" y="238" width="220" height="48" rx="8"/><text class="lbl" x="450" y="268" text-anchor="middle">3. Imitadores</text></g>
<g data-s="4"><path class="edge" d="M338,262 Q210,250 186,180" fill="none" marker-end="url(#seta)"/><rect class="node err" x="50" y="128" width="250" height="48" rx="8"/><text class="lbl" x="175" y="158" text-anchor="middle">4. Lucro se dilui</text></g>
<g data-s="5"><path class="edge hl" d="M186,126 Q220,50 336,40" fill="none" marker-end="url(#seta-hl)"/><text class="lbl peq muted" x="450" y="140" text-anchor="middle">destruição criativa:</text><text class="lbl peq muted" x="450" y="160" text-anchor="middle">o fim do lucro chama a próxima</text></g>
</svg></div>
<p data-s="6"><b>Custo social:</b> empregos e competências antigas perdem valor; requalificação e política pública amortecem a transição.</p>` },

    { titulo: 'Disruptiva não é a mais tecnológica: é a que entra por baixo e sobe',
      html: `
<table class="tbl">
<tr><th>Tipo</th><th>Ideia</th><th>Exemplos</th></tr>
<tr data-s="1"><td><b>Incremental</b></td><td>melhora o que já existe</td><td>nova versão de um app; bateria que dura mais</td></tr>
<tr data-s="2"><td><b>Radical</b></td><td>cria tecnologia ou mercado novo</td><td>internet; vacinas de mRNA</td></tr>
<tr data-s="3"><td><b>Disruptiva</b> (Christensen)</td><td>entra <b>mais simples e barata</b>, por quem os líderes ignoram, e <b>sobe de mercado</b></td><td>câmera do celular; Nubank no início</td></tr>
</table>
<div class="trap" data-s="4"><h4>O que define é a trajetória</h4><p>Tecnologia de ponta e cara, lançada no topo do mercado, tende a ser <b>radical</b>, não disruptiva.</p></div>` },

    { titulo: 'O TAPI é um novo produto e pode ter traços de disrupção',
      html: `
<div class="flow">
<div class="card" data-s="1"><span class="lbl">Destruído</span>lembrete em papel e cuidador ao lado</div><span class="arr" data-s="2">→</span>
<div class="card hl" data-s="2"><span class="lbl">Criado</span>dispositivo que guia a rotina com luz, som e botão</div><span class="arr" data-s="3">→</span>
<div class="card" data-s="3"><span class="lbl">Combinação</span>novo produto</div>
</div>
<div class="card navy" data-s="4"><span class="lbl">Incremental, radical ou disruptivo?</span>Se for mais simples e barato que os sistemas clínicos completos e atender quem eles ignoram (famílias, em casa), tem traços de <b>disrupção</b>. O que se avalia é a coerência do argumento com a definição.</div>
<p data-s="5">A seguir: como uma inovação dessas se espalha, e onde ela costuma travar.</p>` },

    { deck: 'neg-d-rogers-abismo' },

    { titulo: 'Cinco atributos explicam a velocidade com que uma inovação é adotada',
      html: `
<div class="rows">
<div class="row" data-s="1"><b>Vantagem relativa</b><span>é melhor do que o que já existe?</span></div>
<div class="row" data-s="2"><b>Compatibilidade</b><span>encaixa nos valores e na rotina de quem usa?</span></div>
<div class="row" data-s="3"><b>Simplicidade</b><span>é fácil de entender e usar? (ou o inverso, "complexidade")</span></div>
<div class="row" data-s="4"><b>Testabilidade</b><span>dá para experimentar antes de se comprometer?</span></div>
<div class="row" data-s="5"><b>Observabilidade</b><span>os resultados são visíveis para os outros?</span></div>
</div>
<p data-s="6">Segundo Rogers, explicam de <b>49% a 87%</b> da variação na velocidade de adoção.</p>
<div class="trap" data-s="7"><h4>Testar ≠ ver</h4><p>Clínica que empresta o dispositivo por duas semanas: <b>testabilidade</b>. Vídeo de uma terapeuta mostrando o antes e depois: <b>observabilidade</b>.</p></div>` },

    { titulo: 'Quando a maioria inicial termina de adotar, metade do mercado já adotou',
      html: `
<div class="quiz"><p class="q">Pela curva de Rogers, que fração do mercado já adotou quando o último membro da <b>maioria inicial</b> adota? E em que ponto acumulado fica o abismo de Moore?</p>
<p class="r" data-s="2">2,5 + 13,5 + 34 = <b>50%</b>: é o pico da curva, a média. O abismo fica antes, em <b>16%</b> (2,5 + 13,5), entre adotantes iniciais e maioria inicial.</p></div>
<div class="card hl" data-s="3"><span class="lbl">Remédio de Moore</span>Não é "mais marketing para todo mundo": é <b>um nicho</b>, o <b>produto inteiro</b> e dominar o nicho antes de crescer.</div>` },

    { titulo: 'O ciclo define o custo de inovar, e a adoção define se a inovação escala',
      html: `
<ol class="steps">
<li data-s="1"><b>O ciclo define o custo de inovar:</b> juros altos e recessão encarecem o P&amp;D; preparar-se é ler os riscos que se acumulam.</li>
<li data-s="2"><b>Inovar é destruir para criar:</b> toda nova combinação desloca algo; o lucro dela é temporário e chama a próxima.</li>
<li data-s="3"><b>Quem adota primeiro não garante escala:</b> atravessar o abismo exige produto completo para a maioria pragmática.</li>
</ol>
<div class="key" data-s="4">Visionários compram a promessa; pragmáticos compram a solução completa. Por isso o piloto na FMUSP (visionários) não serve de referência sozinho para a maioria inicial.</div>` }
  ]
});

/* =====================================================================
   GLOSSÁRIO
   ===================================================================== */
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
