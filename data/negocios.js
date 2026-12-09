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
window.DATA.negocios.resumos.push(
{ id: 'neg-r-s01-setores', semana: 1, topico: 'Os três setores', titulo: 'Três setores, cinco critérios e quatro teorias',
  fonte: 'slides',
  html: `
<p>A aula começa com uma provocação: <b>em que setor você está agora?</b> O projeto TAPI responde sozinho, porque nasce
exatamente na fronteira dos três. A FMUSP e o Centro de Saúde Escola são <b>Estado</b> (1º setor); fornecedores de
componentes e futuras startups que fabricariam o dispositivo são <b>mercado</b> (2º setor); e o próprio Inteli é
<b>terceiro setor</b>: faculdade privada e sem fins lucrativos, criada a partir de uma doação de R$ 200 milhões da família
Esteves (2021).</p>

<h3>Meios e fins: o jeito mais rápido de classificar</h3>
<p>A chave do slide "Privado, porém público" (título inspirado em Rubem César Fernandes, 1994) é cruzar <b>de onde vêm os
meios</b> com <b>para quem são os fins</b>:</p>
<div class="tabela-rolavel"><table>
<tr><th>Setor</th><th>Meios</th><th>Fins</th><th>Exemplo no TAPI</th></tr>
<tr><td>1º — Estado</td><td>públicos</td><td>públicos</td><td>FMUSP, SUS (canal futuro)</td></tr>
<tr><td>2º — Mercado</td><td>privados</td><td>privados</td><td>fabricante de componentes, startup</td></tr>
<tr><td>3º — Sociedade civil</td><td>privados</td><td>públicos</td><td>Inteli, associações de pacientes, hospitais filantrópicos</td></tr>
</table></div>
<p>Entre os três existem <b>zonas híbridas</b>: Estado + OSC (OS, OSCIP e parcerias do MROSC); Mercado + OSC (negócios de
impacto, o chamado "setor 2.5", e investimento social privado); Estado + Mercado (estatais, concessões e PPPs).</p>

<div class="box-pegadinha">"Sem fins lucrativos" <b>não</b> quer dizer "não pode ter sobra de caixa" nem "não pode vender nada".
Uma OSC pode ter receita própria e excedente; o que ela não faz é <b>distribuir</b> esse excedente a sócios. O excedente
volta para a missão.</div>

<h3>Como reconhecer uma OSC: os cinco critérios de Salamon &amp; Anheier</h3>
<p>A definição <b>estrutural-operacional</b> de Salamon &amp; Anheier (Johns Hopkins, 1992) é a base das comparações
internacionais e dos levantamentos do IBGE e do Ipea. Uma organização é do terceiro setor se for, ao mesmo tempo:</p>
<ol class="passos">
<li><b>Organizada</b>: tem existência institucional e regras próprias (não é um grupo informal de um dia).</li>
<li><b>Privada</b>: separada do aparelho do Estado (mesmo que receba dinheiro público).</li>
<li><b>Sem lucro distribuído</b>: excedentes voltam à missão, não a sócios.</li>
<li><b>Autogovernada</b>: controla as próprias atividades.</li>
<li><b>Voluntária</b>: adesão e participação não são compulsórias.</li>
</ol>
<div class="box-exemplo" data-titulo="Exemplo: aplicando os critérios">
<p>Uma associação de familiares de pacientes, com estatuto e diretoria eleita, que recebe verba de um termo de fomento da
prefeitura e reinveste tudo em oficinas: <b>organizada</b> (estatuto), <b>privada</b> (receber verba pública não a torna
estatal), <b>sem lucro distribuído</b>, <b>autogovernada</b> (diretoria própria), <b>voluntária</b>. É OSC.</p>
<p>Uma startup que vende o dispositivo e distribui dividendos falha no critério 3. Uma autarquia estadual falha no critério 2.</p>
</div>

<h3>Por que o terceiro setor existe? Quatro teorias</h3>
<p>Cada teoria explica a existência das OSCs pela falha de alguém:</p>
<div class="tabela-rolavel"><table>
<tr><th>Teoria</th><th>Quem falha</th><th>Ideia central</th></tr>
<tr><td>Falha de mercado</td><td>mercado</td><td>Bens públicos e o problema do carona: ninguém paga sozinho por algo de que todos se beneficiam, então o mercado produz menos do que a sociedade valoriza.</td></tr>
<tr><td>Falha de governo — <b>Weisbrod (1975)</b></td><td>Estado</td><td>O Estado atende o <b>eleitor mediano</b>; demandas minoritárias (ex.: um grupo pequeno de pacientes com uma condição específica) ficam descobertas.</td></tr>
<tr><td>Falha contratual — <b>Hansmann (1980)</b></td><td>contrato / informação</td><td>Quando o usuário <b>não consegue verificar a qualidade</b> do serviço, a regra de não distribuir lucro funciona como sinal de confiança: ninguém ganha cortando qualidade.</td></tr>
<tr><td>Interdependência — <b>Salamon (1987)</b></td><td>as próprias OSCs</td><td>OSCs também falham (recursos insuficientes, amadorismo, particularismo); a saída é <b>cooperar com o Estado</b>, que financia, enquanto a OSC executa.</td></tr>
</table></div>
<div class="box-pegadinha">Weisbrod = eleitor mediano (falha de <b>governo</b>). Hansmann = assimetria de informação (falha
<b>contratual</b>). A prova costuma trocar os dois. Lembre: <i>H</i>ansmann → <i>h</i>onestidade sinalizada pela não distribuição de lucro.</div>

<div class="box-projeto">O dispositivo de rotinas é um bom caso de <b>falha de mercado</b> (o público com dificuldade cognitiva
é pequeno e fragmentado, a escala não fecha) e de <b>falha de governo</b> (é uma demanda minoritária, longe do eleitor
mediano). Já o argumento de <b>Hansmann</b> aparece quando a família não tem como avaliar se o equipamento é bom: uma OSC
que não distribui lucro transmite mais confiança do que um vendedor qualquer.</div>
`},

{ id: 'neg-r-s01-panorama', semana: 1, topico: 'Terceiro setor: Brasil e mundo', titulo: 'O tamanho do terceiro setor, o marco legal e os regimes',
  fonte: 'misto',
  html: `
<h3>O terceiro setor no PIB brasileiro</h3>
<p>O ponto central da aula: <b>o terceiro setor é economia de verdade</b>. Pelo estudo citado no slide (Movimento por uma
Cultura de Doação, divulgado pelo Mapa das OSCs/Ipea em 2023, <b>ano-base 2015</b>):</p>
<div class="cols">
<div><span class="grande-num">4,27%</span><br>do valor adicionado (PIB) brasileiro</div>
<div><span class="grande-num">R$ 220,1 bi</span><br>em valor adicionado</div>
<div><span class="grande-num">4,7 mi</span><br>de empregos gerados</div>
</div>
<p>Na mesma metodologia, o setor fica <b>entre a agricultura e a fabricação de automóveis</b>. Por atividade, <b>saúde
lidera</b> (R$ 93,5 bi de valor adicionado em 2015), seguida pelas demais atividades do gráfico (educação, associativas,
artes). O slide também mostra <b>multiplicadores de produção</b> entre 1,41 e 1,69: para cada R$ 1 de demanda final numa
atividade do setor, a economia gera entre R$ 1,41 e R$ 1,69 de produção, por causa dos encadeamentos com fornecedores.</p>
<div class="box-pegadinha">As extrações por atividade são <b>hipotéticas e individuais</b>: elas <b>não somam</b> ao total
conjunto de R$ 220,1 bi. E o número é de <b>2015</b>, não de hoje.</div>

<h3>O que o PIB enxerga e o que escapa</h3>
<div class="cols">
<div class="box-def" data-titulo="A matriz insumo-produto capta">Valor adicionado e remuneração; encadeamentos com fornecedores;
empregos diretos e indiretos; diferenças regionais (multiplicadores).</div>
<div class="box-pegadinha" data-titulo="Fica fora da conta">Trabalho voluntário não remunerado; autonomia, inclusão e coesão social;
serviços sem preço (medidos pelo custo); gasto público evitado no longo prazo.</div>
</div>
<div class="box-projeto">A pergunta do slide: <b>como medir o valor de um paciente que volta a se vestir sozinho?</b> Esse ganho
de autonomia nas AVDs (atividades de vida diária) e o tempo de cuidador liberado não aparecem no PIB. Por isso o canvas da
atividade pede <b>dois indicadores</b> de ganho de autonomia: sem medir, o impacto do dispositivo fica invisível.</div>

<h3>Brasil: muitas OSCs, poucas grandes</h3>
<ul>
<li>O Mapa das OSCs/Ipea registra cerca de <b>815,7 mil</b> e <b>879,3 mil</b> OSCs ativas nos levantamentos de 2020 e 2023,
e o Ipea (2025) estima algo próximo de <b>897 mil</b> para 2024 (valor aproximado).</li>
<li><b>90%</b> das OSCs têm <b>até 2 empregados formais</b>.</li>
<li><b>10%</b> das OSCs concentram <b>40% dos empregos formais</b> — hospitais e escolas.</li>
<li>Cerca de <b>20%</b> das OSCs estão no estado de São Paulo.</li>
</ul>
<p>Leitura: o setor é enorme em número, mas <b>pulverizado</b>; a massa de empregos está numa minoria de grandes
instituições de saúde e educação.</p>
<div class="box-fonte">O autoestudo sobre o Ipea e o Mapa das OSCs traz mais séries e recortes do que os slides. Aqui só
usamos os números que aparecem nos slides; não decore números de outras fontes para esta prova.</div>

<h3>O marco legal em sete passos</h3>
<div class="tabela-rolavel"><table>
<tr><th>Ano</th><th>Norma</th><th>O que faz</th></tr>
<tr><td>1988</td><td>Constituição (art. 150, VI, "c" e art. 195, § 7º)</td><td>Imunidade tributária e isenção de contribuições</td></tr>
<tr><td>1998</td><td>Lei 9.637</td><td>Organizações Sociais (OS) e <b>contrato de gestão</b></td></tr>
<tr><td>1999</td><td>Lei 9.790</td><td><b>OSCIP</b> e <b>termo de parceria</b></td></tr>
<tr><td>2014</td><td>Lei 13.019 — <b>MROSC</b></td><td><b>Termos de colaboração e de fomento</b></td></tr>
<tr><td>2015</td><td>Lei 13.146 — <b>LBI</b></td><td>Define tecnologia assistiva (a lei que fundamenta o problema do projeto)</td></tr>
<tr><td>2019</td><td>Lei 13.800</td><td><b>Fundos patrimoniais</b> (endowments)</td></tr>
<tr><td>2021</td><td>LC 187</td><td>Certificação de entidades beneficentes</td></tr>
</table></div>
<div class="box-pegadinha">Pares que caem: <b>OS ↔ contrato de gestão</b> (1998); <b>OSCIP ↔ termo de parceria</b> (1999);
<b>MROSC ↔ termos de colaboração e de fomento</b> (2014). Trocar o instrumento de um título pelo do outro é o distrator clássico.</div>

<h3>Quem paga a conta?</h3>
<p>Fontes de recursos: parcerias com o Estado, doações de pessoas físicas, investimento social privado, receitas próprias e
serviços, fundos patrimoniais. A mensagem do slide: <b>depender de uma única fonte expõe a missão aos ciclos fiscais</b>
(o gráfico mostra que as transferências federais a OSCs oscilaram bastante ao longo dos anos).</p>

<h3>No mundo: quatro regimes (Salamon &amp; Anheier, "origens sociais", 1998)</h3>
<p>A matriz cruza o <b>gasto social do Estado</b> com o <b>tamanho do terceiro setor</b>:</p>
<div class="tabela-rolavel"><table>
<tr><th></th><th>Terceiro setor pequeno</th><th>Terceiro setor grande</th></tr>
<tr><th>Gasto social alto</th><td><b>Social-democrata</b> — Suécia, Noruega (o Estado presta o serviço diretamente)</td><td><b>Corporativista</b> — Alemanha, França (o Estado financia e as OSCs executam)</td></tr>
<tr><th>Gasto social baixo</th><td><b>Estatista</b> — Japão (o Estado guia, mas sem grande gasto social)</td><td><b>Liberal</b> — EUA, Reino Unido (o setor ocupa o espaço que o Estado não ocupa)</td></tr>
</table></div>
<p>Nos EUA, cerca de <b>5,6% do PIB</b> vem de instituições sem fins lucrativos (2019), e quase metade disso são hospitais.
O slide deixa uma pergunta aberta: onde fica o Brasil na matriz? Não há gabarito único; o que se cobra é <b>argumentar com os
dois eixos</b>.</p>
<div class="box-fonte">A explicação das quatro células (o que o Estado faz em cada regime) vem da teoria das origens sociais
em linhas gerais; o slide traz só a matriz e os exemplos de países.</div>
`},

{ id: 'neg-r-s01-impacto-tensoes', semana: 1, topico: 'Impacto e tensões', titulo: 'Três dimensões de impacto, cinco tensões e quem sustenta o dispositivo',
  fonte: 'slides',
  html: `
<h3>Três dimensões de impacto</h3>
<div class="tabela-rolavel"><table>
<tr><th>Econômico</th><th>Social</th><th>Cultural</th></tr>
<tr><td>4,27% do PIB e milhões de empregos; trabalho intensivo em serviços essenciais; multiplicadores que dinamizam regiões</td>
<td>Saúde filantrópica integrada ao SUS; educação, assistência e defesa de direitos; capilaridade onde Estado e mercado não chegam</td>
<td>Capital social e confiança; identidade, religião, artes e memória; cultura de doação e voluntariado</td></tr>
</table></div>

<h3>Cinco tensões que não podemos ignorar</h3>
<ol class="passos">
<li><b>Dependência</b>: financiamento estatal pode burocratizar e <b>capturar a agenda</b> das OSCs.</li>
<li><b>Accountability</b>: transparência e prestação de contas ainda são desiguais no setor.</li>
<li><b>Mercantilização</b>: o gerencialismo pode trocar a missão por indicadores de mercado.</li>
<li><b>Desigualdade</b>: recursos filantrópicos chegam menos às periferias.</li>
<li><b>Mensuração</b>: impacto social é difícil de medir e fácil de maquiar.</li>
</ol>
<div class="box-dica">Para associar tensão a situação, procure o verbo: "a OSC passou a fazer o que o edital quer" = dependência;
"ninguém sabe onde foi o dinheiro" = accountability; "a meta virou número de atendimentos e não qualidade" = mercantilização;
"o projeto só existe nos bairros centrais" = desigualdade; "o relatório diz que mudou vidas, mas não mostra como mediu" = mensuração.</div>

<h3>Do protótipo ao impacto: quem sustenta o dispositivo?</h3>
<p>O protótipo fica pronto no fim do módulo; em cinco anos ele precisa estar na casa de um paciente. A atividade sorteou quatro rotas:</p>
<div class="tabela-rolavel"><table>
<tr><th>Rota</th><th>Como chega ao paciente</th><th>Teoria que justifica</th><th>Tensão que ameaça</th></tr>
<tr><td>A — Estado</td><td>Incorporação ao SUS e à rede pública de reabilitação</td><td>Falha de mercado (bem que o mercado subproduz)</td><td>Ciclos fiscais, burocracia, eleitor mediano</td></tr>
<tr><td>B — Mercado</td><td>Startup que fabrica e vende a clínicas e famílias</td><td>— (precisa de escala)</td><td>Mercado pequeno, preço alto, exclusão de quem não pode pagar</td></tr>
<tr><td>C — Terceiro setor</td><td>OSC parceira mantém, distribui e treina</td><td>Falha de governo (Weisbrod) e contratual (Hansmann)</td><td>Dependência de uma fonte, mensuração</td></tr>
<tr><td>D — Híbrido</td><td>Negócio de impacto, licença aberta ou fundo patrimonial</td><td>Interdependência (Salamon)</td><td>Mercantilização da missão</td></tr>
</table></div>
<p>(As colunas "teoria" e "tensão" são uma leitura possível, para treinar a associação; o slide pede que cada equipe
construa a sua.)</p>
<p>O canvas tinha seis blocos: <b>teoria da mudança</b> (insumos → atividades → produtos → resultados → impacto), <b>dois
indicadores</b> de autonomia nas AVDs, <b>quem paga e por quê</b>, <b>governança e dados</b> (LGPD: dados de saúde são
sensíveis), <b>maior risco</b> e <b>mitigação</b> (uma decisão de projeto que reduz o risco já agora).</p>
<div class="box-def" data-titulo="Teoria da mudança">Cadeia causal que liga o que se investe ao impacto final:
<b>insumos</b> (verba, horas, peças) → <b>atividades</b> (montar, treinar terapeutas) → <b>produtos</b> (dispositivos entregues,
terapeutas treinados) → <b>resultados</b> (pacientes que completam a rotina sem ajuda) → <b>impacto</b> (autonomia, menos
sobrecarga do cuidador).</div>
<div class="box-pegadinha">"Produto" e "resultado" não são a mesma coisa: 50 dispositivos entregues é <b>produto</b>; 30
pacientes que passaram a se vestir sozinhos é <b>resultado</b>. Indicador de impacto mede mudança na vida da pessoa, não
volume de entrega.</div>

<h3>Para levar para a sprint</h3>
<ol class="passos">
<li>O terceiro setor é economia de verdade (4,27% do PIB) e, ainda assim, a conta deixa de fora o valor social.</li>
<li>Ele existe onde Estado e mercado falham — exatamente o terreno da tecnologia assistiva para dificuldades cognitivas.</li>
<li><b>Sustentabilidade é decisão de projeto</b>: quem vai manter o dispositivo deve influenciar como ele é construído hoje
(peças fáceis de repor, documentação para quem dá manutenção, custo compatível com a rota).</li>
</ol>
`}
);

/* =====================================================================
   SEMANA 2 — Negócios sociais e tecnologia assistiva
   ===================================================================== */
window.DATA.negocios.resumos.push(
{ id: 'neg-r-s02-capacitismo', semana: 2, topico: 'Deficiência e capacitismo', titulo: 'Modelo médico × modelo social, capacitismo e os riscos da TA',
  fonte: 'slides',
  html: `
<h3>Se o elevador quebra, quem fica "deficiente"?</h3>
<p>Uma pessoa em cadeira de rodas chega sozinha ao 5º andar num prédio com elevador. Se o elevador quebra, ela não sobe.
O corpo dela não mudou; mudou o <b>ambiente</b>. Essa é a intuição da aula inteira:</p>
<div class="box-def">Deficiência é o <b>encontro entre um impedimento e uma barreira</b>. A tecnologia pode criar ou remover barreiras.</div>

<h3>Dois jeitos de enxergar a deficiência</h3>
<div class="tabela-rolavel"><table>
<tr><th></th><th>Modelo médico</th><th>Modelo social</th></tr>
<tr><td>Onde está o problema</td><td>No corpo da pessoa</td><td>Nas barreiras do ambiente</td></tr>
<tr><td>Solução</td><td>Curar, corrigir, normalizar</td><td>Remover barreiras e garantir direitos</td></tr>
<tr><td>Quem decide</td><td>O especialista</td><td>Inclui a própria pessoa</td></tr>
<tr><td>Pergunta típica</td><td>"O que há de errado com ela?"</td><td>"O que impede a participação?"</td></tr>
</table></div>
<p>A <b>LBI (art. 2º)</b> e a <b>Convenção da ONU</b> sobre os Direitos das Pessoas com Deficiência (2006, internalizada
com status de emenda constitucional pelo Decreto 6.949/2009) adotam o <b>modelo social</b>: impedimento + barreiras = deficiência.</p>
<div class="box-pegadinha">O modelo social não nega que exista impedimento no corpo; ele diz que a <b>deficiência</b> só se
produz quando esse impedimento encontra uma barreira. Alternativa que diga "o modelo social ignora o diagnóstico clínico" está errada.</div>

<h3>A exclusão em números (slides)</h3>
<ul>
<li><b>14,4 milhões</b> de pessoas com deficiência no Brasil, <b>7,3%</b> da população (IBGE, Censo 2022).</li>
<li><b>27,5%</b> das pessoas com 70 anos ou mais têm deficiência (Censo 2022).</li>
<li>Renda média de <b>R$ 1.860</b> para quem tem deficiência, contra <b>R$ 2.690</b> de quem não tem (PNAD Contínua 2022).</li>
</ul>
<p>O próprio slide avisa: as fontes têm metodologias diferentes, então <b>não se somam</b> nem se comparam diretamente.</p>

<h3>Capacitismo: quando a capacidade vira régua</h3>
<p>Preconceito que trata a pessoa com deficiência como inferior, incapaz ou menos digna, tomando o corpo "padrão" como medida.
Quatro formas:</p>
<div class="tabela-rolavel"><table>
<tr><th>Forma</th><th>Exemplos</th></tr>
<tr><td><b>Estrutural</b></td><td>Escadas, sites sem descrição de imagem, serviços que não preveem adaptação</td></tr>
<tr><td><b>Atitudinal</b></td><td>Piedade, infantilização, "exemplo de superação", falar com o acompanhante e não com a pessoa</td></tr>
<tr><td><b>Linguístico</b></td><td>Expressões como "deu uma de cego"</td></tr>
<tr><td><b>Tecnológico</b></td><td>Produto pensado para o "usuário médio"; dados de treino que excluem corpos e falas diferentes</td></tr>
</table></div>
<p>A LBI (art. 4º, § 1º) considera discriminação <b>inclusive a recusa de adaptações razoáveis e de tecnologias assistivas</b>.</p>
<div class="box-pegadinha">Um modelo de reconhecimento de voz treinado só com falas "típicas", que falha com fala disártrica,
é capacitismo <b>tecnológico</b>, mesmo sem nenhuma intenção de quem programou. Capacitismo não depende de má-fé.</div>

<h3>O risco mora também na tecnologia assistiva</h3>
<ol class="passos">
<li><b>Consertar a pessoa</b>: projetar para "normalizar" o usuário, e não para ampliar o que ele quer fazer.</li>
<li><b>Paternalismo</b>: decidir pela pessoa (rotina, horários e metas definidos sem ela).</li>
<li><b>Vigilância</b>: apoio que vira monitoramento contínuo e expõe falhas ao cuidador.</li>
<li><b>Estigma</b>: dispositivo que "grita" deficiência e, por isso, é abandonado.</li>
</ol>
<p>Lema: <b>"Nada sobre nós sem nós"</b>.</p>
<div class="box-projeto">O TAPI tem um ponto sensível bem concreto: a escalada do alerta (0 s pisca, 60 s luz forte + som,
<b>120 s avisa o cuidador</b>). A pergunta do slide é se esse aviso é <b>apoio ou controle</b>. Um desenho anticapacitista
deixa a pessoa participar da definição da rotina, permite recusar ou adiar uma etapa, e define com ela quando o cuidador é
avisado e o que ele vê (só "precisa de ajuda" ou um histórico de "falhas"?). Na atividade, a resposta sobre <b>controle</b>
virou requisito do produto no repositório.</div>
`},

{ id: 'neg-r-s02-ta-pnta', semana: 2, topico: 'Tecnologia assistiva e PNTA', titulo: 'Tecnologia assistiva, desenho universal, adaptação razoável e o Plano Nacional de TA',
  fonte: 'misto',
  html: `
<h3>Tecnologia assistiva não é só um aparelho</h3>
<div class="box-def">Tecnologia assistiva (TA): <b>produtos, equipamentos, dispositivos, recursos, metodologias, estratégias,
práticas e serviços</b> que promovem funcionalidade, autonomia, independência, qualidade de vida e inclusão.
(Decreto 10.645/2021, art. 2º, I, que regulamenta o art. 75 da LBI.)</div>
<p>Repare que a definição inclui <b>serviços e metodologias</b>: o treinamento da terapeuta e a forma de montar a rotina
também são TA, não só a caixa com LED.</p>

<h3>Três conceitos vizinhos que a prova adora misturar</h3>
<div class="tabela-rolavel"><table>
<tr><th>Conceito</th><th>Ideia</th><th>Exemplos</th></tr>
<tr><td><b>Desenho universal</b></td><td>Pensado para todos desde o início, sem precisar adaptar</td><td>Legendas, rampas, contraste alto</td></tr>
<tr><td><b>Tecnologia assistiva</b></td><td>Recurso para uma necessidade funcional específica</td><td>Leitor de tela, cadeira motorizada, o dispositivo do projeto</td></tr>
<tr><td><b>Adaptação razoável</b></td><td>Ajuste caso a caso, sem ônus desproporcional (LBI, art. 3º, VI)</td><td>Prova em formato acessível, mesa regulável</td></tr>
</table></div>
<div class="box-dica">Pergunte: "foi feito para todo mundo desde o projeto?" → desenho universal. "É um recurso para uma
necessidade funcional específica?" → TA. "É um ajuste para esta pessoa, nesta situação?" → adaptação razoável.</div>

<h3>Tecnologias que já mudam o cotidiano</h3>
<p>Leitores de tela (NVDA, gratuito; VoiceOver e TalkBack), mobilidade (cadeiras motorizadas, próteses, navegação por GPS),
comunicação (comunicação alternativa, VLibras), audição (implante coclear, legendas automáticas), visão computacional
(celular que descreve o ambiente) e <b>apoio cognitivo</b> (lembretes, rotinas visuais, sequências guiadas) — a categoria do TAPI.</p>

<h3>A economia da TA</h3>
<div class="cols">
<div class="box-def" data-titulo="Embutida no produto de massa">Custo diluído em milhões de aparelhos; sem estigma (todo
celular tem). Ex.: leitor de tela nativo.</div>
<div class="box-pegadinha" data-titulo="Especializada">Mercado pequeno e fragmentado; preço alto, pouca escala, reposição
difícil. Ex.: dispositivos para dificuldades cognitivas.</div>
</div>
<p>Conclusão do slide: <b>onde a escala não fecha a conta, alguém precisa fechar</b> — Estado, filantropia ou um negócio social.
É a ponte direta com a aula 1 (falha de mercado) e com a segunda metade desta aula (Yunus).</p>

<h3>O Plano Nacional de Tecnologia Assistiva (PNTA)</h3>
<p>Previsto no <b>Decreto 10.645/2021</b> (art. 5º), elaborado pelo <b>MCTI</b> (2021) e com renovação prevista <b>a cada
quatro anos</b> (art. 9º). Os cinco eixos, como resumidos no slide:</p>
<ol class="passos">
<li><b>P&amp;D e inovação</b>: fomento, crédito e apoio a novas tecnologias.</li>
<li><b>Capacitação</b>: desenho universal e TA nos currículos.</li>
<li><b>Cadeia produtiva</b>: produção nacional, encomendas tecnológicas e compras públicas.</li>
<li><b>Regulação e registro</b>: critérios de qualidade e processos regulatórios prioritários.</li>
<li><b>Acesso</b>: menos tributos, crédito subsidiado, inclusão no SUS e no Suas.</li>
</ol>
<div class="box-projeto">Cada eixo é ao mesmo tempo <b>oportunidade e exigência</b> para levar o dispositivo ao mercado ou ao SUS.
Exemplos: a rota SUS passa pelo eixo de <b>acesso</b> (inclusão no SUS) e exige o eixo de <b>regulação e registro</b>
(critérios de qualidade); uma startup que fabrica no Brasil se apoia em <b>cadeia produtiva</b> (compras públicas) e
<b>P&amp;D</b> (fomento); o treinamento de terapeutas para configurar rotinas conversa com <b>capacitação</b>.</div>
<div class="box-fonte">O autoestudo pediu a leitura do próprio Plano (MCTI, 2021). Aqui ficamos nos cinco eixos e nos artigos
citados no slide; o plano detalha ações e metas dentro de cada eixo que não foram cobradas em aula.</div>

<h3>Os desafios que continuam abertos</h3>
<p><b>Custo e acesso</b> (crédito subsidiado ainda é promessa) · <b>Abandono</b> (dispositivo que não se encaixa na rotina vai
para a gaveta) · <b>Formação</b> (faltam profissionais que indiquem, configurem e mantenham) · <b>Participação</b> (pessoas com
deficiência raramente estão no time que projeta) · <b>Regulação e dados</b> (registro, qualidade, privacidade de dados de
saúde) · <b>Cultura</b> (sem enfrentar o capacitismo, a tecnologia sozinha não inclui).</p>
`},

{ id: 'neg-r-s02-negocios-sociais', semana: 2, topico: 'Negócios sociais', titulo: 'Da ONG à empresa: o modelo Yunus, a YSB e as críticas',
  fonte: 'misto',
  html: `
<h3>Um espectro, não uma caixa</h3>
<p>Da missão social em primeiro lugar ao retorno financeiro em primeiro lugar:</p>
<div class="tabela-rolavel"><table>
<tr><th>ONG tradicional</th><th>Negócio social (Yunus)</th><th>Negócio de impacto</th><th>Empresa tradicional</th></tr>
<tr><td>Vive de doações; não distribui resultado</td><td>Vende, cobre custos e <b>reinveste todo o lucro</b></td>
<td>Busca lucro <b>e</b> impacto ao mesmo tempo</td><td>Maximiza lucro; impacto como estratégia (valor compartilhado)</td></tr>
</table></div>
<div class="box-pegadinha">Não há consenso sobre a terminologia. Na América Latina, "negócio social" costuma incluir também
organizações <b>sem fins lucrativos com receita própria</b> (Pires et al., 2019). Na versão de Yunus, ele é uma empresa que
vende, mas não paga dividendos.</div>

<h3>O modelo Yunus: regras do jogo</h3>
<ol class="passos">
<li>Objetivo: <b>resolver um problema social</b>, não maximizar lucro.</li>
<li>Vende produtos ou serviços e <b>precisa se sustentar</b> (não vive de doação).</li>
<li>O investidor <b>recupera só o capital investido</b>.</li>
<li>Todo lucro excedente é <b>reinvestido</b> no negócio.</li>
</ol>
<div class="cols">
<div class="box-def" data-titulo="Tipo I">Foco no benefício social; <b>ninguém recebe dividendos</b>. Ex.: Grameen Danone,
iogurte fortificado contra a desnutrição.</div>
<div class="box-def" data-titulo="Tipo II">Tem lucro, mas <b>pertence às próprias pessoas de baixa renda</b>. Ex.: o
Grameen Bank e cooperativas.</div>
</div>
<div class="box-pegadinha">No Tipo II existe lucro e ele <b>pode</b> chegar aos donos — a diferença é que os donos são os
próprios pobres. Dizer que "nenhum negócio social distribui lucro a ninguém" vale para o Tipo I, não para o Tipo II.</div>

<div class="box-fonte" data-titulo="Autoestudo: os sete princípios de Yunus (em linhas gerais)">
<p>Na sua formulação do <i>social business</i>, Muhammad Yunus (Nobel da Paz de 2006, com o Grameen Bank) costuma listar sete
princípios. Em linhas gerais:</p>
<ol>
<li>O objetivo é superar a pobreza ou um problema que ameaça pessoas e sociedade (educação, saúde, acesso à tecnologia,
meio ambiente), e não maximizar lucro.</li>
<li>A empresa deve ter sustentabilidade financeira e econômica.</li>
<li>Os investidores recebem de volta apenas o valor investido, sem dividendos além disso.</li>
<li>Depois de devolvido o investimento, o lucro fica na empresa para expansão e melhoria.</li>
<li>A empresa é ambientalmente consciente.</li>
<li>Os trabalhadores recebem salário de mercado, com condições de trabalho melhores que a média.</li>
<li>Fazer isso com alegria.</li>
</ol>
<p>Os slides resumem os princípios 1 a 4 nas "regras do jogo"; os princípios 5 a 7 vêm do autoestudo.</p>
</div>

<h3>Como a Yunus Social Business (YSB) financia</h3>
<ol class="passos">
<li><b>Acelera</b>: programas de cerca de três meses, mentoria, acesso a mercados e comunidade.</li>
<li><b>Empresta</b>: empréstimo abaixo do mercado, carência de até dois anos e participação minoritária de até 25%.</li>
<li><b>Recicla</b>: cada empréstimo pago financia o próximo negócio social.</li>
</ol>
<p>Segundo os relatórios analisados por Pires, Luzio dos Santos e Mostagi (2019): <b>US$ 8,6 milhões</b> investidos em <b>34
negócios sociais</b> desde 2011. No Brasil, a YSB atua desde 2013.</p>
<div class="box-def" data-titulo="Doador × credor filantrópico">O <b>doador</b> não recebe nada de volta. O <b>credor
filantrópico</b> recebe só o <b>valor nominal</b> investido (sem juros de mercado nem dividendos). O dinheiro "gira" e
financia outros negócios.</div>

<h3>O que o artigo questiona</h3>
<div class="tabela-rolavel"><table>
<tr><th>Crítica</th><th>Em uma frase</th></tr>
<tr><td>Lógica paliativa</td><td>Alivia o problema localmente sem mudar as estruturas que o produzem</td></tr>
<tr><td>Contradição</td><td>A YSB vive de doações, mas só empresta aos negócios que apoia</td></tr>
<tr><td>Social × econômico</td><td>Quando o caixa aperta, um objetivo tende a engolir o outro</td></tr>
<tr><td>Mensuração</td><td>Critérios de seleção e cálculo de empregos pouco transparentes</td></tr>
</table></div>
<p>Pergunta de debate do slide: um negócio social consegue <b>combater</b> o capacitismo estrutural, ou só <b>contorná-lo</b>?</p>

<div class="box-projeto" data-titulo="No projeto: o teste Yunus">
<p>O dispositivo poderia ser um negócio social Tipo I? Para isso ele teria que <b>vender</b> (para clínicas, famílias ou o
poder público) e <b>cobrir os custos</b> com essa receita, devolvendo ao investidor só o capital. A regra mais difícil de
cumprir costuma ser a da <b>autossustentação</b>: TA especializada tem mercado pequeno e quem mais precisa tem renda menor
(R$ 1.860 contra R$ 2.690). Sem escala, a tentação é subir o preço (exclui quem precisa) ou depender de doação (deixa de
ser negócio social e vira ONG).</p>
</div>

<h3>Para levar para a sprint</h3>
<ol class="passos">
<li>Deficiência é relação, não defeito: o dispositivo vale pelas barreiras que remove, não pelo que "corrige".</li>
<li>TA também pode ser capacitista: controle, vigilância e estigma são riscos de <b>design</b>.</li>
<li>Modelo de negócio é parte do produto: escala, preço e quem paga decidem se a inclusão chega a quem precisa.</li>
</ol>
`}
);

/* =====================================================================
   SEMANA 3 — Economia da inovação
   ===================================================================== */
window.DATA.negocios.resumos.push(
{ id: 'neg-r-s03-ciclos', semana: 3, topico: 'Ciclos econômicos', titulo: 'Ciclos econômicos, choques, ondas longas e P&D',
  fonte: 'misto',
  html: `
<h3>As quatro fases do ciclo</h3>
<p>A economia não cresce em linha reta: ela <b>oscila em torno de uma tendência de longo prazo</b>. O gráfico do slide é
ilustrativo (sem dados reais):</p>
<figure class="diagrama"><svg viewBox="0 0 700 220">
<line class="edge" x1="40" y1="190" x2="680" y2="190"/>
<line class="edge" x1="40" y1="190" x2="40" y2="20"/>
<text class="lbl peq muted" x="600" y="210">tempo</text>
<text class="lbl peq muted" x="48" y="30">PIB</text>
<path d="M60,160 L660,60" stroke="var(--muted)" stroke-dasharray="6 5" stroke-width="2" fill="none"/>
<text class="lbl peq muted" x="560" y="58">tendência</text>
<path d="M60,165 C120,165 150,95 200,95 C250,95 270,150 320,150 C370,150 400,60 450,60 C500,60 520,120 570,115 C610,112 630,70 660,60" stroke="var(--accent)" stroke-width="3" fill="none"/>
<text class="lbl peq" x="120" y="128">expansão</text>
<circle cx="200" cy="95" r="6" class="warn"/><text class="lbl peq" x="185" y="82">pico</text>
<text class="lbl peq" x="240" y="140">recessão</text>
<circle cx="320" cy="150" r="6" class="err"/><text class="lbl peq" x="305" y="175">vale</text>
</svg><figcaption>Expansão → pico → recessão → vale → (nova expansão), em torno da tendência.</figcaption></figure>
<div class="tabela-rolavel"><table>
<tr><th>Fase</th><th>O que acontece</th></tr>
<tr><td><b>Expansão</b></td><td>Produção, emprego e crédito crescem; empresas investem</td></tr>
<tr><td><b>Pico</b></td><td>Capacidade no limite; inflação e juros sobem</td></tr>
<tr><td><b>Recessão</b></td><td>Demanda cai e investimentos são adiados</td></tr>
<tr><td><b>Vale</b></td><td>Ajuste feito; ativos baratos abrem a retomada</td></tr>
</table></div>

<h3>Choque externo × risco endógeno (HBR, 2021)</h3>
<p>O texto do autoestudo é <i>Preparing for the Next Macroeconomic Cycle and Its Risks</i>, de Carlsson-Szlezak, Swartz e
Reeves (HBR, fev. 2021). A distinção central:</p>
<div class="tabela-rolavel"><table>
<tr><th></th><th>Choque externo</th><th>Risco endógeno (interno)</th></tr>
<tr><td>Origem</td><td>Fora do sistema econômico</td><td>Dentro do próprio ciclo</td></tr>
<tr><td>Como surge</td><td>De repente, imprevisível: pandemia, guerra, desastre</td><td>Acumula-se aos poucos: inflação, bolhas, endividamento</td></tr>
<tr><td>Resposta</td><td>Sobreviver, adaptar, ter caixa</td><td>Monitorar sinais e se preparar antes</td></tr>
</table></div>
<div class="box-dica">Frase-síntese do slide: <b>não dá para prever a data da próxima recessão, mas dá para saber o que está se
acumulando</b>. Se a questão fala em "acúmulo gradual", "bolha", "endividamento crescente", é risco endógeno. Se fala em
"evento súbito vindo de fora", é choque externo.</div>
<div class="box-fonte">O artigo da HBR desenvolve mais o argumento (por exemplo, como cada tipo de risco afeta setores
diferentes). Aqui ficamos no par choque externo × risco endógeno, que é o que a aula cobrou; não atribuímos ao artigo números
ou previsões que não vimos nos slides.</div>

<h3>As ondas longas da inovação</h3>
<p><b>Kondratiev</b> (1925) observou ondas de <b>40 a 60 anos</b>; <b>Schumpeter</b> (<i>Business Cycles</i>, 1939) as
explicou pela <b>inovação</b>; <b>Carlota Perez</b> (2002) as organizou em <b>revoluções tecnológicas</b>:</p>
<div class="tabela-rolavel"><table>
<tr><th>#</th><th>Início</th><th>Revolução</th><th>Marca</th></tr>
<tr><td>1</td><td>1771</td><td>Revolução Industrial</td><td>Fábricas e têxteis</td></tr>
<tr><td>2</td><td>1829</td><td>Vapor e ferrovias</td><td>Carvão e locomotiva</td></tr>
<tr><td>3</td><td>1875</td><td>Aço e eletricidade</td><td>Engenharia pesada</td></tr>
<tr><td>4</td><td>1908</td><td>Petróleo e automóvel</td><td>Produção em massa</td></tr>
<tr><td>5</td><td>1971</td><td>Informação e telecom</td><td>Microprocessador, internet</td></tr>
<tr><td>?</td><td>hoje</td><td>IA e biotecnologia</td><td>Candidatas à 6ª onda — <b>hipótese, não consenso</b></td></tr>
</table></div>
<div class="box-pegadinha">Quem <b>observou</b> as ondas foi Kondratiev; quem as <b>explicou pela inovação</b> foi Schumpeter;
quem as <b>organizou em revoluções tecnológicas</b> foi Perez. E a 6ª onda (IA) é apresentada como hipótese.</div>

<h3>Quando o ciclo aperta: P&amp;D é pró-cíclico</h3>
<p><b>Pró-cíclico</b> = anda junto com o ciclo: cresce na expansão e cai na recessão. Na recessão, caixa curto e juros altos
cortam pesquisa; o slide mostra o dispêndio nacional em P&amp;D (% do PIB, dados de Koeller, CTS-Ipea, 2025) e observa que o
pico de 2015 só voltou em parte. O lado schumpeteriano: <b>a crise também limpa o terreno</b> para o novo.</p>
<p>O custo do dinheiro aparece na <b>Selic de 13,75% a.a.</b>, mantida pelo Copom em 04/11/2026 segundo o slide.</p>
<div class="box-exemplo" data-titulo="Exemplo: por que juro alto adia o protótipo">
<p>Uma startup precisa de R$ 100 mil para fabricar o primeiro lote do dispositivo. Com a Selic a 13,75% a.a., deixar esse
dinheiro aplicado renderia algo na casa de R$ 13,75 mil em um ano (antes de impostos). O investimento em P&amp;D precisa
prometer mais do que isso, com risco maior. Quanto mais alto o juro, mais projetos deixam de "passar na régua" — por isso o
P&amp;D cai quando o ciclo aperta.</p>
</div>
<div class="box-projeto">Bloco 5 da atividade: <b>com a Selic a 13,75%, como financiar?</b> Crédito caro empurra para fontes
que não cobram juros de mercado: fomento público a P&amp;D (eixo 1 do PNTA), editais, credor filantrópico (modelo YSB) ou
parceria com o terceiro setor.</div>
`},

{ id: 'neg-r-s03-schumpeter', semana: 3, topico: 'Smith e Schumpeter', titulo: 'De Smith a Schumpeter: destruição criativa e tipos de inovação',
  fonte: 'misto',
  html: `
<h3>O que o seu celular destruiu?</h3>
<p>Câmera compacta, GPS dedicado, despertador, MP3 player, ida ao banco, ponto de táxi. Cada coisa destruída abriu espaço
para algo novo (Waze, Spotify, Pix, Uber). Isso tem nome: <b>destruição criativa</b>.</p>

<h3>De Smith a Schumpeter</h3>
<div class="cols">
<div class="box-def" data-titulo="Adam Smith · 1776">A <b>fábrica de alfinetes</b>: dividir o trabalho em etapas
especializadas multiplica a produtividade. Para o artigo do autoestudo (Paiva et al., <i>Interações</i>, 2018), isso já é uma
<b>inovação de processo embrionária</b>: dá <b>ganho temporário</b> a quem adota primeiro.</div>
<div class="box-def" data-titulo="Schumpeter · 1911 e 1942">A concorrência que importa <b>não é a de preço</b>, mas a do
<b>novo produto, da nova tecnologia e da nova organização</b>. A inovação é o motor do capitalismo, e o <b>empreendedor</b> é
quem a põe em prática.</div>
</div>
<div class="box-fonte">Os anos 1911 e 1942 correspondem a <i>Teoria do Desenvolvimento Econômico</i> e a <i>Capitalismo,
Socialismo e Democracia</i>, este último onde a expressão "destruição criativa" ficou famosa. A ligação Smith → Schumpeter como
"inovação de processo embrionária" é a leitura do artigo de Paiva et al. citado no slide.</div>

<h3>As cinco novas combinações</h3>
<div class="tabela-rolavel"><table>
<tr><th>Combinação</th><th>O que é</th><th>Exemplo do slide</th></tr>
<tr><td><b>Novo produto</b></td><td>Um bem que o consumidor ainda não conhece</td><td>Dispositivo que guia a rotina (o TAPI)</td></tr>
<tr><td><b>Novo método</b></td><td>Outra forma de produzir ou entregar</td><td>Locadoras e TV a cabo → streaming</td></tr>
<tr><td><b>Novo mercado</b></td><td>Um público ainda não atendido</td><td>Leitor de tela vendido à parte → leitor embutido no celular</td></tr>
<tr><td><b>Novos insumos</b></td><td>Matéria-prima ou componente novo</td><td>—</td></tr>
<tr><td><b>Nova organização</b></td><td>Mudar a estrutura de um setor</td><td>TED, DOC e boleto → Pix (2020)</td></tr>
</table></div>
<div class="box-def" data-titulo="Empreendedor ≠ inventor">O <b>inventor</b> cria a ideia; o <b>empreendedor</b> a transforma
em negócio (leva ao mercado). No projeto, a equipe pode ser as duas coisas.</div>
<div class="box-pegadinha">Para Schumpeter, invenção sem adoção no mercado <b>não é inovação</b>. Uma alternativa que diga
"o empreendedor schumpeteriano é, por definição, quem inventa a tecnologia" está errada.</div>

<h3>Por que a inovação não para: o ciclo do lucro</h3>
<ol class="passos">
<li><b>Inovação</b>: o empreendedor lança uma nova combinação.</li>
<li><b>Lucro extraordinário</b>: monopólio temporário, só ele tem a novidade.</li>
<li><b>Imitadores</b>: concorrentes copiam e entram no mercado.</li>
<li><b>Lucro se dilui</b>: a novidade vira padrão e o preço cai.</li>
</ol>
<p>Quando o lucro some, sobra o incentivo para a <b>próxima</b> inovação. É por isso que o lucro schumpeteriano é
<b>temporário por natureza</b> — e é ele que mantém a roda girando.</p>
<div class="box-dica">Repare na ligação com Smith: o ganho de quem adota a divisão do trabalho primeiro também é
temporário, porque os concorrentes copiam. A mesma lógica do ciclo do lucro, em versão embrionária.</div>
<p><b>Custo social</b>: empregos e competências antigas perdem valor; requalificação e política pública amortecem a transição.</p>

<h3>Três tipos de inovação</h3>
<div class="tabela-rolavel"><table>
<tr><th>Tipo</th><th>Ideia</th><th>Exemplos do slide</th></tr>
<tr><td><b>Incremental</b></td><td>Melhora o que já existe</td><td>Nova versão de um app; bateria que dura mais</td></tr>
<tr><td><b>Radical</b></td><td>Cria tecnologia ou mercado novo</td><td>Internet; vacinas de mRNA</td></tr>
<tr><td><b>Disruptiva</b> (Christensen)</td><td>Entra <b>mais simples e barata</b>, por quem é <b>ignorado</b> pelos líderes, e <b>sobe de mercado</b></td><td>Câmera do celular; Nubank no início</td></tr>
</table></div>
<div class="box-pegadinha">Disruptiva <b>não</b> é sinônimo de "muito tecnológica" ou "revolucionária". O que define é a
<b>trajetória</b>: começa pior e mais barata, num público que os incumbentes desprezam, e vai melhorando até tomar o mercado
principal. Uma tecnologia de ponta e cara, lançada para o topo do mercado, tende a ser <b>radical</b>, não disruptiva.</div>
<div class="box-projeto">Pergunta do slide: o dispositivo é incremental, radical ou disruptivo diante dos sistemas clínicos
existentes? Um caminho de argumento: ele substitui o <b>lembrete em papel e o cuidador ao lado</b> (novo produto); se for
mais simples e barato que soluções clínicas completas e atender um público que elas ignoram (famílias, em casa), tem traços
de <b>disrupção</b>. O que se avalia é a coerência do argumento com a definição.</div>
`},

{ id: 'neg-r-s03-rogers-moore', semana: 3, topico: 'Difusão da inovação', titulo: 'A curva de Rogers, os cinco atributos e o abismo de Moore',
  fonte: 'misto',
  html: `
<h3>A curva de adoção de Rogers (1962)</h3>
<p>Everett Rogers (<i>Diffusion of Innovations</i>) mostrou que uma inovação não é adotada por todos ao mesmo tempo. Se
contarmos quantas pessoas adotam em cada momento, sai uma curva em sino, dividida em cinco grupos:</p>
<figure class="diagrama"><svg viewBox="0 0 740 290">
<path d="M90,240 L90,240 L100,239 L110,239 L120,239 L130,238 L140,237 L150,236 L160,235 L170,233 L180,230 L190,227 L200,223 L210,218 L210,240 Z" class="roxo"/>
<path d="M210,240 L210,218 L220,212 L230,204 L240,196 L250,186 L260,176 L270,164 L280,152 L290,140 L290,240 Z" class="hl"/>
<path d="M290,240 L290,140 L300,127 L310,115 L320,104 L330,94 L340,86 L350,80 L360,76 L370,75 L370,240 Z" class="ok"/>
<path d="M370,240 L370,75 L380,76 L390,80 L400,86 L410,94 L420,104 L430,115 L440,127 L450,140 L450,240 Z" class="warn"/>
<path d="M450,240 L450,140 L460,152 L470,164 L480,176 L490,186 L500,196 L510,204 L520,212 L530,218 L540,223 L550,227 L560,230 L570,233 L580,235 L590,236 L600,237 L610,238 L620,239 L630,239 L640,239 L650,240 L650,240 Z" class="err"/>
<text class="lbl peq" x="150" y="210" text-anchor="middle">2,5%</text>
<text class="lbl peq" x="250" y="220" text-anchor="middle">13,5%</text>
<text class="lbl" x="330" y="200" text-anchor="middle">34%</text>
<text class="lbl" x="410" y="200" text-anchor="middle">34%</text>
<text class="lbl peq" x="530" y="235" text-anchor="middle">16%</text>
<text class="lbl peq" x="150" y="262" text-anchor="middle">Inovadores</text>
<text class="lbl peq" x="250" y="262" text-anchor="middle">Adot. iniciais</text>
<text class="lbl peq" x="330" y="262" text-anchor="middle">Maioria inicial</text>
<text class="lbl peq" x="410" y="280" text-anchor="middle">Maioria tardia</text>
<text class="lbl peq" x="550" y="262" text-anchor="middle">Retardatários</text>
<text class="lbl peq muted" x="660" y="250">tempo →</text>
</svg><figcaption>Curva de Rogers: as faixas somam 2,5 + 13,5 + 34 + 34 + 16 = 100%.</figcaption></figure>
<div class="box-formula">2,5 + 13,5 = 16%   (inovadores + adotantes iniciais = "mercado inicial")
34 + 34 = 68%       (as duas maiorias = o grosso do mercado)
16%                 (retardatários)
Total: 16 + 68 + 16 = 100%</div>
<div class="box-dica">A curva tem a forma de uma normal, e os cortes caem a cada desvio-padrão: 2,5% ≈ além de 2σ à esquerda,
13,5% entre 2σ e 1σ, 34% de cada lado da média até 1σ. Repare na simetria: 16% à esquerda de −1σ e 16% à direita de +1σ.</div>
<p>A frase-chave do slide: <b>cada grupo só adota depois de ver o anterior adotar</b>. E: conversa entre pares pesa mais que
propaganda; o mesmo profissional pode ser inovador numa tecnologia e retardatário em outra (o grupo é relativo à inovação,
não um traço fixo da pessoa).</p>

<h3>O que cada grupo quer ouvir</h3>
<div class="tabela-rolavel"><table>
<tr><th>Grupo</th><th>Perfil</th><th>Mensagem</th></tr>
<tr><td>Inovadores</td><td>Querem ser os primeiros; toleram falhas</td><td>"Teste antes de todo mundo"</td></tr>
<tr><td>Adotantes iniciais</td><td>Buscam vantagem e viram referência</td><td>"Saia na frente"</td></tr>
<tr><td>Maioria inicial</td><td><b>Pragmáticos</b>: produto completo, testado por pares</td><td>"Funciona e é fácil"</td></tr>
<tr><td>Maioria tardia</td><td>Céticos: adotam para não ficar para trás</td><td>"Todo mundo já usa"</td></tr>
<tr><td>Retardatários</td><td>Só mudam quando o antigo deixa de funcionar</td><td>"Não há alternativa"</td></tr>
</table></div>

<h3>Os cinco atributos que aceleram a adoção</h3>
<ol class="passos">
<li><b>Vantagem relativa</b>: é melhor do que o que já existe?</li>
<li><b>Compatibilidade</b>: encaixa nos valores e na rotina de quem usa?</li>
<li><b>Simplicidade</b>: é fácil de entender e usar? (em algumas traduções, o inverso: "complexidade")</li>
<li><b>Testabilidade</b>: dá para experimentar antes de se comprometer?</li>
<li><b>Observabilidade</b>: os resultados são visíveis para os outros?</li>
</ol>
<p>Segundo Rogers, esses atributos explicam de <b>49% a 87%</b> da variação na velocidade de adoção.</p>
<div class="box-pegadinha">Testabilidade (eu experimento) ≠ observabilidade (os <b>outros</b> veem o resultado). Uma clínica
que empresta o dispositivo por duas semanas aumenta a <b>testabilidade</b>; um vídeo de uma terapeuta mostrando o antes e
depois de um paciente aumenta a <b>observabilidade</b>.</div>

<h3>O abismo de Moore (1991)</h3>
<p>Geoffrey Moore (<i>Crossing the Chasm</i>) apontou que a passagem entre os <b>adotantes iniciais</b> (16% acumulados) e a
<b>maioria inicial</b> não é suave: ali existe um <b>abismo</b>.</p>
<ul>
<li><b>Visionários compram a promessa; pragmáticos compram a solução completa.</b></li>
<li>Os primeiros clientes <b>não servem de referência</b> para a maioria: o pragmático quer ver outro pragmático usando.</li>
<li>Para atravessar: escolher <b>um nicho</b>, entregar o <b>produto inteiro</b> (suporte, treino, integração) e
<b>dominar o nicho antes de crescer</b>.</li>
</ul>
<div class="box-pegadinha">O abismo fica entre adotantes iniciais e maioria inicial — <b>não</b> entre inovadores e adotantes
iniciais, nem entre maioria inicial e tardia. E o remédio de Moore <b>não</b> é "mais marketing para todo mundo": é
<b>foco</b> num nicho e produto completo.</div>

<div class="box-projeto" data-titulo="No projeto: atravessando o abismo">
<p>O slide afirma: <b>o piloto na FMUSP são os visionários</b>. A equipe de Terapia Ocupacional que co-desenha o
dispositivo tolera um protótipo com fios aparentes, porque compra a promessa.</p>
<p>A maioria inicial seria, por exemplo, terapeutas ocupacionais de outros serviços e clínicas que <b>não participaram</b> do
projeto. O que eles exigem e o piloto não exige: dispositivo robusto e fácil de limpar, IDE simples para escrever a rotina sem
ajuda dos alunos, manual e treinamento, suporte quando o botão quebra, reposição de peças, tratamento de dados conforme LGPD,
e evidência de resultado vinda de colegas.</p>
<p>Estratégia de Moore aplicada: escolher <b>um nicho</b> (por exemplo, uma AVD só, como vestir-se, num tipo de serviço),
entregar ali o produto inteiro e só depois expandir. A decisão de sprint pedida no canvas é uma mudança que melhora o
<b>atributo de Rogers mais fraco</b> (por exemplo, simplicidade da IDE ou testabilidade com um kit de empréstimo).</p>
</div>
<div class="box-fonte">O mapeamento concreto de quem é a "maioria inicial" do TAPI e a lista de exigências são exemplos
construídos para estudo, não estão nos slides. O conceito de "produto inteiro" e de dominar um nicho é de Moore, conforme o slide.</div>
`}
);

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
window.DATA.negocios.questoes.push(
{ id: 'neg-q01', semana: 1, topico: 'Os três setores', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>O projeto TAPI reúne a Terapia Ocupacional da FMUSP (universidade pública), o Inteli (faculdade privada sem fins
lucrativos, criada a partir de uma doação) e uma empresa que fornece os botões e LEDs do dispositivo, vendidos com lucro
distribuído aos sócios.</p>
<p>Usando a lógica de <b>meios e fins</b> apresentada em aula ("privado, porém público"), assinale a classificação correta.</p>`,
  alternativas: [
    'O Inteli é 2º setor, porque é uma instituição privada; a FMUSP é 1º setor; o fornecedor é 2º setor.',
    'A FMUSP é 1º setor (meios públicos para fins públicos); o Inteli é 3º setor (meios privados para fins públicos); o fornecedor é 2º setor (meios privados para fins privados).',
    'O Inteli é 1º setor, porque oferece educação, que é um fim público; a FMUSP também é 1º setor; o fornecedor é 2º setor.',
    'Os três são 3º setor, porque todos participam de um projeto de impacto social com pacientes.',
    'A FMUSP é 3º setor, porque presta serviço de saúde à sociedade; o Inteli é 2º setor; o fornecedor é 2º setor.'
  ],
  correta: 1,
  comentarios: [
    'Olha só para o meio (privado) e esquece o fim. O Inteli usa meios privados, mas para fins públicos e sem distribuir lucro: é terceiro setor.',
    'CORRETA. É exatamente o cruzamento de meios e fins: Estado = público/público; mercado = privado/privado; terceiro setor = privado/público. O slide usa o próprio Inteli como exemplo de terceiro setor.',
    'Olha só para o fim (público) e esquece o meio. Ter fim público não torna uma organização estatal; o que define o 1º setor é usar meios públicos.',
    'Participar de um projeto social não muda a natureza de cada organização. O fornecedor distribui lucro (mercado) e a FMUSP é pública (Estado). O projeto nasce na fronteira dos três setores, não dentro de um só.',
    'A FMUSP é universidade pública: meios públicos para fins públicos, 1º setor. E o Inteli, sem fins lucrativos e com fins públicos, não é mercado.'
  ],
  comentario: 'Regra rápida: Estado = meios públicos → fins públicos; mercado = meios privados → fins privados; terceiro setor = meios privados → fins públicos.' },

{ id: 'neg-q02', semana: 1, topico: 'Os três setores', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Familiares de pacientes atendidos pelo projeto criam a associação "Rotina Viva", com estatuto registrado e
diretoria eleita em assembleia. Ela recebe recursos da prefeitura por meio de um termo de fomento (MROSC), vende oficinas
de configuração do dispositivo e, no fim do ano, tem excedente de caixa, que é reinvestido na compra de novos kits.</p>
<p>Considerando os cinco critérios estrutural-operacionais de Salamon &amp; Anheier, avalie as afirmações.</p>
<p>I. Receber recursos públicos por termo de fomento, por si só, não impede que a associação seja considerada <b>privada</b>.<br>
II. Vender oficinas e terminar o ano com excedente viola o critério de <b>não distribuição de lucro</b>.<br>
III. Se o estatuto tornasse a filiação obrigatória para todo paciente atendido no serviço, o critério <b>voluntária</b> seria afetado.<br>
IV. Se a prefeitura passasse a nomear a diretoria e pudesse vetar suas decisões, o critério <b>autogovernada</b> ficaria comprometido.</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I e II, apenas.', 'II e IV, apenas.', 'I e III, apenas.', 'I, III e IV, apenas.', 'I, II, III e IV.'],
  correta: 3,
  comentarios: [
    'Inclui II, que é falsa: o critério proíbe distribuir o excedente a sócios, não proíbe gerar excedente. E deixa de fora III e IV, que são verdadeiras.',
    'II é falsa (excedente reinvestido é permitido) e I, que é verdadeira, ficou de fora.',
    'I e III estão certas, mas IV também: se o Estado nomeia e veta, a organização deixa de controlar as próprias atividades.',
    'CORRETA. I: privada = separada do aparelho do Estado, mesmo recebendo verba pública. III: participação compulsória fere o critério voluntária. IV: controle externo da diretoria fere o critério autogovernada. II é falsa porque o excedente volta para a missão.',
    'Marca II como verdadeira. É a confusão clássica entre "não ter lucro" e "não distribuir lucro": a OSC pode ter excedente, desde que ele volte à missão.'
  ],
  comentario: 'Os cinco critérios: organizada, privada, sem lucro distribuído, autogovernada, voluntária (Salamon & Anheier, 1992).' },

{ id: 'neg-q03', semana: 1, topico: 'Os três setores', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Ao pesquisar como levar o dispositivo de rotinas às famílias, a equipe ouviu de uma cuidadora: "Eu não tenho
como saber se a lógica do alarme é confiável nem se os dados do meu pai ficam seguros. Prefiro pegar o aparelho com a
associação de pacientes, porque ela não ganha nada empurrando um produto pior."</p>
<p>A fala da cuidadora ilustra melhor qual explicação teórica para a existência do terceiro setor?</p>`,
  alternativas: [
    'Falha de governo (Weisbrod): o Estado atende o eleitor mediano e deixa demandas minoritárias descobertas.',
    'Interdependência (Salamon): as OSCs falham por falta de recursos e por isso precisam cooperar com o Estado.',
    'Falha de mercado por bens públicos: como todos se beneficiam, ninguém quer pagar e surge o problema do carona.',
    'Teoria das origens sociais: países liberais têm terceiro setor grande porque o gasto social do Estado é baixo.',
    'Falha contratual (Hansmann): quando o usuário não consegue verificar a qualidade, a não distribuição de lucros sinaliza confiança.'
  ],
  correta: 4,
  comentarios: [
    'Weisbrod explica por que o Estado não atende demandas minoritárias. A fala da cuidadora não trata do Estado, e sim da desconfiança sobre a qualidade de um produto que ela não consegue avaliar.',
    'Salamon trata das falhas das próprias OSCs e da cooperação com o Estado. A cuidadora está justamente confiando na OSC, não apontando falhas nela.',
    'Bem público e carona tratam de quem paga por algo de uso coletivo. O dispositivo é usado por uma pessoa; o problema na fala é de informação sobre qualidade.',
    'A teoria das origens sociais explica o tamanho do setor entre países, não a escolha individual de uma usuária entre fornecedores.',
    'CORRETA. Assimetria de informação ("não tenho como saber se é confiável") + confiança porque a organização "não ganha nada empurrando um produto pior" (não distribui lucro) = falha contratual de Hansmann (1980).'
  ],
  comentario: 'Pista para Hansmann: o usuário não consegue verificar a qualidade. Pista para Weisbrod: eleitor mediano / demanda minoritária.' },

{ id: 'neg-q04', semana: 1, topico: 'Terceiro setor: Brasil e mundo', dificuldade: 'média', formato: 'assercao-razao',
  enunciado: `<p>Um estudo divulgado pelo Mapa das OSCs/Ipea estimou que o terceiro setor respondia por 4,27% do valor adicionado
brasileiro (R$ 220,1 bi, ano-base 2015), calculado por meio da matriz insumo-produto. Na aula, o professor perguntou: "como
medir o valor de um paciente que volta a se vestir sozinho?".</p>
<p>Considere as asserções.</p>
<p>I. O percentual de 4,27% tende a <b>subestimar</b> a contribuição total do terceiro setor para a sociedade.</p>
<p>PORQUE</p>
<p>II. A matriz insumo-produto capta valor adicionado, remuneração e encadeamentos com fornecedores, mas deixa de fora o
trabalho voluntário não remunerado, ganhos de autonomia e coesão social e o gasto público evitado no longo prazo.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 0,
  comentarios: [
    'CORRETA. I é verdadeira: a mensagem da aula é que o setor é economia de verdade e, ainda assim, a conta deixa o valor social de fora. II é verdadeira e é exatamente a razão: aquilo que o PIB não enxerga (voluntariado, autonomia, gasto evitado) não entra no número.',
    'As duas são verdadeiras, mas II não é um fato solto: é justamente por não captar esses valores que o número subestima a contribuição. Existe relação de causa.',
    'II não é falsa: o slide "O que o PIB enxerga e o que escapa" lista exatamente esses itens como fora da conta.',
    'I não é falsa. Quem acha que 4,27% superestima o setor costuma confundir com a pegadinha das extrações por atividade (que não somam ao total), mas isso não muda o fato de que o valor social fica de fora.',
    'As duas são verdadeiras; ver os comentários anteriores.'
  ],
  comentario: 'O número do PIB mede atividade econômica, não impacto social. É por isso que o canvas pede indicadores de autonomia.' },

{ id: 'neg-q05', semana: 2, topico: 'Deficiência e capacitismo', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>No README do projeto, a equipe descreveu o usuário assim: "O dispositivo corrige a incapacidade do paciente de se
vestir sozinho." Na auditoria anticapacitista da aula, a tarefa era reescrever a frase trocando "o que falta na pessoa" por
"a barreira que o dispositivo remove".</p>
<p>Qual reescrita está alinhada ao <b>modelo social</b> da deficiência adotado pela LBI?</p>`,
  alternativas: [
    'O dispositivo compensa o déficit cognitivo do paciente, aproximando-o do funcionamento normal esperado para um adulto.',
    'O dispositivo é destinado a portadores de deficiência que sofrem com a dificuldade de executar tarefas simples.',
    'O dispositivo oferece pistas de sequência (luz, som e botão) que faltam no ambiente, permitindo que a pessoa conduza por conta própria a rotina de se vestir.',
    'O dispositivo permite que o cuidador controle se o paciente está cumprindo corretamente a rotina definida para ele.',
    'O dispositivo transforma cada paciente em um exemplo de superação, mostrando que é possível vencer a deficiência.'
  ],
  correta: 2,
  comentarios: [
    'Continua no modelo médico: o problema está no corpo ("déficit") e a meta é "normalizar". É o risco de "consertar a pessoa" listado em aula.',
    '"Portadores" e "sofrem" colocam o problema na pessoa e carregam capacitismo linguístico e atitudinal (piedade). Não fala de barreira nenhuma.',
    'CORRETA. A frase localiza o problema numa barreira do ambiente (falta de pistas de sequência) e descreve o dispositivo como algo que a remove, ampliando o que a pessoa quer fazer.',
    'Desloca o foco para o controle pelo cuidador. É o risco de vigilância e paternalismo, não o modelo social.',
    '"Exemplo de superação" é citado no slide como capacitismo atitudinal; e "vencer a deficiência" volta a colocar o problema no corpo.'
  ],
  comentario: 'Modelo social: deficiência = impedimento + barreira. A pergunta-chave é "o que impede a participação?".' },

{ id: 'neg-q06', semana: 2, topico: 'Tecnologia assistiva e PNTA', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Considere três situações:</p>
<p>1. A IDE onde a terapeuta escreve as rotinas é projetada desde o início com alto contraste, fonte ajustável e navegação
completa por teclado, para qualquer pessoa que a use.<br>
2. Uma terapeuta cega usa o NVDA, leitor de tela gratuito, para operar o computador onde a IDE roda.<br>
3. Na prova do módulo, um aluno com TDAH recebe sala separada e tempo adicional, após pedido avaliado caso a caso.</p>
<p>Essas situações são, respectivamente, exemplos de</p>`,
  alternativas: [
    'desenho universal, tecnologia assistiva e adaptação razoável.',
    'tecnologia assistiva, tecnologia assistiva e adaptação razoável.',
    'desenho universal, adaptação razoável e tecnologia assistiva.',
    'adaptação razoável, tecnologia assistiva e desenho universal.',
    'tecnologia assistiva, desenho universal e adaptação razoável.'
  ],
  correta: 0,
  comentarios: [
    'CORRETA. (1) feito para todos desde o início = desenho universal; (2) recurso para uma necessidade funcional específica = tecnologia assistiva (o leitor de tela é exemplo do próprio slide); (3) ajuste caso a caso sem ônus desproporcional = adaptação razoável (LBI, art. 3º, VI).',
    'A situação 1 não é um recurso para uma necessidade específica: o recurso foi embutido no projeto para todos, o que caracteriza desenho universal.',
    'Inverte 2 e 3: o leitor de tela é TA (recurso), e a sala separada com tempo adicional é ajuste individual (adaptação razoável).',
    'A situação 1 não é ajuste caso a caso, e a 3 não é projeto para todos. Inverte os conceitos das pontas.',
    'Troca 1 e 2: quem foi pensado para todos foi a IDE (1), não o leitor de tela (2).'
  ],
  comentario: 'Para todos desde o projeto → desenho universal. Recurso para necessidade funcional → TA. Ajuste para esta pessoa → adaptação razoável.' },

{ id: 'neg-q07', semana: 2, topico: 'Negócios sociais', dificuldade: 'média', formato: 'afirmativas',
  enunciado: `<p>Na atividade "Teste Yunus", a equipe discutiu se o dispositivo poderia virar um negócio social e procurou a
Yunus Social Business (YSB) como possível financiadora. Avalie as afirmações.</p>
<p>I. Num negócio social Tipo I, o investidor recupera o capital investido, mas não recebe dividendos; o lucro excedente é reinvestido no negócio.<br>
II. O Grameen Bank é exemplo de Tipo II porque gera lucro, mas pertence às próprias pessoas de baixa renda.<br>
III. Como credora filantrópica, a YSB se diferencia de um doador porque recebe de volta o valor nominal que investiu.<br>
IV. Por exigir que o negócio se sustente com vendas, o modelo Yunus fica imune à crítica de "lógica paliativa" apontada por Pires et al. (2019).</p>
<p>É correto o que se afirma em</p>`,
  alternativas: ['I, apenas.', 'I e II, apenas.', 'II e IV, apenas.', 'I, III e IV, apenas.', 'I, II e III, apenas.'],
  correta: 4,
  comentarios: [
    'I está certa, mas II e III também: o Tipo II é o que pertence aos pobres, e o credor filantrópico recebe o valor nominal de volta.',
    'Esquece III. O slide contrapõe doador (não recebe nada de volta) e credor filantrópico (recebe só o valor nominal).',
    'IV é falsa: a crítica de lógica paliativa é justamente que o negócio social alivia o problema localmente sem mudar as estruturas que o produzem — vender não resolve isso.',
    'Inclui IV, que é falsa, e exclui II, que é verdadeira.',
    'CORRETA. I resume as regras do jogo (investidor recupera só o capital, lucro reinvestido). II é a definição de Tipo II com o exemplo do slide. III é a diferença doador × credor filantrópico. IV é falsa: autossustentação não responde à crítica de que o modelo é paliativo.'
  ],
  comentario: 'Tipo I: ninguém recebe dividendos. Tipo II: tem lucro, mas os donos são os próprios beneficiários de baixa renda.' },

{ id: 'neg-q08', semana: 2, topico: 'Deficiência e capacitismo', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>Para a próxima sprint, a equipe propôs duas mudanças no TAPI:</p>
<p>(a) Quando a pessoa ultrapassar 120 s em uma etapa, o cuidador recebe no celular, além do aviso, o histórico completo de
todas as "falhas" do dia, com horário e etapa.<br>
(b) A rotina (etapas, horários e metas) passa a ser definida apenas pela terapeuta e pelo cuidador, para "evitar que o
paciente desorganize a configuração".</p>
<p>À luz dos riscos da tecnologia assistiva discutidos na aula 2, qual é a análise mais adequada?</p>`,
  alternativas: [
    'A proposta é adequada: o dispositivo é um equipamento de saúde, e em equipamentos de saúde questões de controle e autonomia ficam subordinadas à segurança.',
    'A proposta combina o risco de vigilância, em (a), com o de paternalismo, em (b); uma mitigação coerente com "nada sobre nós sem nós" é envolver a pessoa na definição da rotina e no que o cuidador recebe e quando.',
    'O único risco presente é o estigma; basta tornar o dispositivo menor e mais discreto, mantendo (a) e (b) como estão.',
    'A proposta segue o modelo social da deficiência, porque remove uma barreira enfrentada pelo cuidador, que passa a ter mais informação.',
    'O problema é exclusivamente linguístico: basta trocar a palavra "falhas" por "pendências" e manter o restante do fluxo.'
  ],
  correta: 1,
  comentarios: [
    'O slide trata controle e vigilância como riscos de design, não como detalhes que a segurança dispensa. O alerta pode existir; a questão é quem decide quando ele dispara e o que expõe.',
    'CORRETA. (a) transforma apoio em monitoramento contínuo que expõe "falhas" ao cuidador: vigilância. (b) decide pela pessoa (rotina, horários, metas definidos sem ela): paternalismo. A mitigação é dar voz à pessoa, exatamente a pergunta 2 (controle) da auditoria anticapacitista.',
    'Estigma é um risco real, mas não é o que (a) e (b) trazem. Diminuir o aparelho não muda quem controla a rotina nem o que é exposto.',
    'O modelo social centra a pessoa com deficiência e as barreiras à participação dela. Dar mais controle ao cuidador sobre a pessoa não remove barreira para quem usa o dispositivo.',
    'A palavra importa (capacitismo linguístico existe), mas renomear não muda o fluxo de vigilância nem a exclusão da pessoa das decisões. Trata o sintoma e mantém o problema de design.'
  ],
  comentario: 'Os quatro riscos da TA: consertar a pessoa, paternalismo, vigilância e estigma.' },

{ id: 'neg-q14', semana: 2, topico: 'Tecnologia assistiva e PNTA', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Planejando os próximos anos do dispositivo, a equipe listou duas necessidades:</p>
<p>(a) que famílias de baixa renda consigam comprar o dispositivo pagando menos tributos e com crédito subsidiado;<br>
(b) que exista um processo com critérios de qualidade definidos para que o dispositivo seja reconhecido e registrado.</p>
<p>Segundo os cinco eixos do Plano Nacional de Tecnologia Assistiva (Decreto 10.645/2021, art. 5º), essas necessidades se
relacionam, respectivamente, aos eixos</p>`,
  alternativas: [
    'P&amp;D e inovação; capacitação.',
    'cadeia produtiva; P&amp;D e inovação.',
    'capacitação; regulação e registro.',
    'acesso; regulação e registro.',
    'acesso; cadeia produtiva.'
  ],
  correta: 3,
  comentarios: [
    'P&D trata de fomento e crédito para desenvolver novas tecnologias, não de reduzir o custo de compra para a família; capacitação trata de currículos.',
    'Cadeia produtiva trata de produção nacional, encomendas e compras públicas, não de tributo e crédito para a família compradora.',
    'Capacitação é sobre desenho universal e TA nos currículos, não sobre preço para a família.',
    'CORRETA. Menos tributos e crédito subsidiado estão no eixo de acesso; critérios de qualidade e processos regulatórios estão no eixo de regulação e registro.',
    'Acerta (a), mas (b) é regulação e registro. Cadeia produtiva é sobre produzir no país e vender ao poder público.'
  ],
  comentario: 'Eixos do PNTA: P&D e inovação · capacitação · cadeia produtiva · regulação e registro · acesso.' },

{ id: 'neg-q09', semana: 3, topico: 'Difusão da inovação', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Pela curva de adoção de Rogers, os grupos são: inovadores (2,5%), adotantes iniciais (13,5%), maioria inicial
(34%), maioria tardia (34%) e retardatários (16%). Geoffrey Moore localiza o "abismo" na passagem dos adotantes iniciais
para a maioria inicial.</p>
<p>Quando o último adotante inicial adota a inovação, que percentual <b>acumulado</b> dos adotantes já a adotou?</p>`,
  alternativas: ['2,5%', '13,5%', '16%', '34%', '50%'],
  correta: 2,
  comentarios: [
    '2,5% são só os inovadores, o ponto onde começam os adotantes iniciais.',
    '13,5% é o tamanho do grupo de adotantes iniciais, não o acumulado. Faltou somar os inovadores.',
    'CORRETA. 2,5 + 13,5 = 16%. É esse "mercado inicial" de visionários que fica do lado esquerdo do abismo.',
    '34% é o tamanho de cada uma das maiorias, não um acumulado.',
    '50% é o acumulado no pico da curva, ao fim da maioria inicial (2,5 + 13,5 + 34).'
  ],
  comentario: 'Acumulados: 2,5 → 16 → 50 → 84 → 100.' },

{ id: 'neg-q10', semana: 3, topico: 'Difusão da inovação', dificuldade: 'difícil', formato: 'multipla',
  enunciado: `<p>O piloto do dispositivo de rotinas na FMUSP foi um sucesso: as terapeutas que co-desenharam o projeto usam o
protótipo com entusiasmo, mesmo com fios aparentes e reinícios ocasionais. Ao apresentar o dispositivo a terapeutas de
outras clínicas, a equipe ouviu: "Quem mais usa isso? Quem conserta quando o botão quebrar? Consigo escrever a rotina sem
vocês do lado?".</p>
<p>Segundo a leitura de Geoffrey Moore apresentada em aula, qual estratégia é mais adequada?</p>`,
  alternativas: [
    'Escolher um nicho (por exemplo, a rotina de vestir-se em serviços de reabilitação), entregar ali o produto inteiro — suporte, treinamento, integração à rotina da clínica — e usar os primeiros clientes desse nicho como referência para os pares antes de expandir.',
    'Usar o entusiasmo das terapeutas do piloto como principal argumento de venda para todas as clínicas, já que elas são as maiores especialistas no dispositivo.',
    'Priorizar novas funcionalidades avançadas, como reconhecimento de voz, para continuar atraindo inovadores, que são o grupo que mais tolera falhas.',
    'Lançar ao mesmo tempo para clínicas, famílias, escolas e o SUS, para maximizar a observabilidade e acelerar a difusão.',
    'Reduzir o preço ao mínimo para atingir primeiro os retardatários, que são os mais sensíveis a custo, e depois subir para a maioria.'
  ],
  correta: 0,
  comentarios: [
    'CORRETA. As perguntas são de pragmáticos (maioria inicial): querem referência de pares, suporte e simplicidade. A receita de Moore é nicho + produto inteiro + dominar o nicho antes de crescer.',
    'Moore diz justamente que os primeiros clientes não servem de referência para a maioria: visionários compram a promessa; pragmáticos querem ver outros pragmáticos usando.',
    'Mais funcionalidade para inovadores não responde a nenhuma das perguntas feitas, que pedem produto completo e confiável. É continuar falando com o lado esquerdo do abismo.',
    'Atirar para todos os lados é o oposto do foco que Moore recomenda; sem dominar um nicho, não se formam referências entre pares.',
    'Retardatários só mudam quando o antigo deixa de funcionar; não são o próximo grupo a conquistar, e a curva não se percorre de trás para frente.'
  ],
  comentario: 'Visionários compram a promessa; pragmáticos compram a solução completa. Para atravessar: nicho, produto inteiro, referências de pares.' },

{ id: 'neg-q11', semana: 3, topico: 'Smith e Schumpeter', dificuldade: 'fácil', formato: 'multipla',
  enunciado: `<p>Uma startup lança o primeiro dispositivo programável de rotinas vendido a clínicas e, por dois anos, tem margens
muito altas. Depois, três concorrentes lançam produtos parecidos e o preço cai até o dispositivo virar item padrão.</p>
<p>À luz de Schumpeter, assinale a alternativa correta.</p>`,
  alternativas: [
    'A queda das margens é uma falha de mercado, que deveria ser corrigida pelo Estado para preservar o lucro do inovador.',
    'As margens altas iniciais são o lucro extraordinário de um monopólio temporário; a entrada de imitadores dilui esse lucro e cria o incentivo para a próxima inovação.',
    'Como os concorrentes copiaram e popularizaram o produto, eles é que são os empreendedores schumpeterianos; a startup foi apenas inventora.',
    'Para Schumpeter, a concorrência que importa é a de preço; a queda de preço provocada pelos concorrentes é o motor central da inovação.',
    'Em tecnologia assistiva o lucro extraordinário é permanente, pois o mercado é pequeno; o ciclo descrito só vale para bens de consumo de massa.'
  ],
  correta: 1,
  comentarios: [
    'O ciclo descrito é o funcionamento normal da destruição criativa, não uma falha a ser corrigida.',
    'CORRETA. Inovação → lucro extraordinário (monopólio temporário) → imitadores → lucro se dilui. Quando o lucro some, sobra o incentivo para a próxima inovação.',
    'Quem pôs a nova combinação no mercado primeiro foi a startup: isso é o empreendedor de Schumpeter (empreendedor ≠ inventor). Os concorrentes são os imitadores do passo 3.',
    'É o contrário: Schumpeter diz que a concorrência que importa não é a de preço, mas a do novo produto, da nova tecnologia e da nova organização.',
    'Nada no modelo torna o lucro permanente; o lucro schumpeteriano é temporário por natureza, e o enunciado mostra a diluição acontecendo.'
  ],
  comentario: 'Ciclo do lucro: inovação → lucro extraordinário → imitadores → lucro se dilui → nova inovação.' },

{ id: 'neg-q12', semana: 3, topico: 'Ciclos econômicos', dificuldade: 'difícil', formato: 'assercao-razao',
  enunciado: `<p>Ao planejar a captação de recursos para fabricar o primeiro lote do dispositivo, a equipe leu o artigo da HBR
indicado no autoestudo (Carlsson-Szlezak, Swartz e Reeves, 2021) e discutiu que riscos monitorar.</p>
<p>I. Um aumento gradual do endividamento das empresas ao longo de vários anos de expansão é exemplo de <b>choque externo</b>,
cuja única resposta possível é manter caixa para sobreviver quando ele acontecer.</p>
<p>PORQUE</p>
<p>II. Riscos endógenos nascem dentro do próprio ciclo econômico e se acumulam aos poucos, o que permite monitorar sinais e
se preparar antes.</p>
<p>A respeito dessas asserções, assinale a opção correta.</p>`,
  correta: 3,
  comentarios: [
    'I é falsa, então não pode ser justificada por II.',
    'I é falsa: endividamento que cresce aos poucos dentro da expansão é risco endógeno, não choque externo.',
    'Inverte: I é a falsa e II é a verdadeira.',
    'CORRETA. I é falsa: o endividamento crescente é listado em aula como risco endógeno (inflação, bolhas, endividamento), e a resposta a ele é monitorar e se preparar, não só ter caixa. II é verdadeira e é a definição de risco endógeno do slide.',
    'II é verdadeira: é a própria definição de risco endógeno apresentada em aula.'
  ],
  comentario: 'Choque externo: vem de fora, súbito (pandemia, guerra). Risco endógeno: nasce no ciclo, acumula-se (inflação, bolha, dívida).' },

{ id: 'neg-q13', semana: 3, topico: 'Smith e Schumpeter', dificuldade: 'média', formato: 'multipla',
  enunciado: `<p>Considere três situações:</p>
<p>1. A equipe lança a versão 2 do firmware do dispositivo, que reduz o consumo e faz a bateria durar mais.<br>
2. Um dispositivo de rotinas mais simples e barato que os sistemas clínicos existentes é vendido primeiro a famílias que esses
sistemas ignoram e, à medida que melhora, passa a ser adotado também pelas clínicas.<br>
3. Uma interface cérebro-máquina cria uma tecnologia e um mercado que não existiam.</p>
<p>Essas situações são, respectivamente, exemplos de inovação</p>`,
  alternativas: [
    'incremental, radical e disruptiva.',
    'radical, disruptiva e incremental.',
    'incremental, disruptiva e radical.',
    'disruptiva, disruptiva e radical.',
    'incremental, incremental e radical.'
  ],
  correta: 2,
  comentarios: [
    'Troca 2 e 3. A situação 2 tem a trajetória típica da disrupção (entra simples e barata, por quem é ignorado, e sobe de mercado); a 3 cria tecnologia e mercado novos (radical).',
    'A situação 1 apenas melhora o que já existe: incremental, não radical.',
    'CORRETA. (1) melhora o existente = incremental; (2) entra mais simples e barata, por quem os líderes ignoram, e sobe de mercado = disruptiva (Christensen); (3) cria tecnologia/mercado novo = radical.',
    'Uma atualização de firmware que melhora a bateria não tem a trajetória de disrupção; é incremental.',
    'A situação 2 não é só uma melhoria do produto existente: é um produto mais simples, para outro público, que depois sobe de mercado. Essa trajetória é o que define a disrupção.'
  ],
  comentario: 'Disrupção é sobre trajetória (simples/barato → público ignorado → sobe de mercado), não sobre ser "muito tecnológico".' }
);
