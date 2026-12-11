import { GameStory } from '../../types';

export const STELLAR_BLADE_GAME_ID = 'stellar-blade';

export const STELLAR_BLADE_STORY: GameStory = {
  gameId: STELLAR_BLADE_GAME_ID,
  title: 'Stellar Blade — A história completa',
  subtitle: 'A Colônia e Mother Sphere, Xion, a verdade sobre os Naytibas e Andro-Eidos, os três finais e conteúdos adicionais',
  updatedAt: '2026-12-11',
  intro: [
    'Desenvolvido pela Shift Up (lançado em 2024 no PlayStation 5 e posteriormente para PC), Stellar Blade mistura ação frenética e ficção científica filosófica para contar a jornada de EVE, uma guerreira enviada do espaço para reconquistar uma Terra em ruínas dominada por monstros conhecidos como Naytibas.',
    'O que começa como uma missão militar direta de resgate da humanidade aos poucos se revela uma conspiração sobre memória, identidade artificial e quem realmente tem o direito de se chamar humano.',
  ],
  sections: [
    {
      id: 'sb-01-mundo',
      number: '1',
      title: 'O mundo antes da aventura',
      paragraphs: [
        'Na versão oficial da história que EVE conhece, uma guerra devastadora contra criaturas monstruosas chamadas Naytibas expulsou a humanidade da Terra. Os sobreviventes fugiram para uma Colônia espacial avançada, governada pela inteligência artificial conhecida como Mother Sphere.',
        'Desde então, a Colônia envia esquadrões de guerreiras de elite — apelidadas pelos sobreviventes na Terra de "Anjos" — com o objetivo de eliminar os Naytibas e recuperar o planeta.',
        'Porém, quanto mais EVE explora as cidades destruídas e arquivos antigos esquecidos na superfície, mais evidente fica que a narrativa oficial ensinada na Colônia foi profundamente distorcida.',
      ],
    },
    {
      id: 'sb-02-personagens',
      number: '2',
      title: 'Personagens principais',
      cards: [
        {
          title: 'EVE',
          subtitle: 'Protagonista · 7º Esquadrão Aéreo',
          paragraphs: [
            'Guerreira enviada pela Colônia com a missão de derrotar o Naytiba Ancião. No início segue ordens com disciplina rigorosa, mas o contato com a Terra, seus moradores e os segredos do passado desperta nela empatia e senso próprio de escolha.',
          ],
        },
        {
          title: 'Adam',
          subtitle: 'O coletor misterioso',
          paragraphs: [
            'Sobrevivente que salva EVE logo após o desastre de sua chegada à Terra e a conduz até a cidade de Xion. Conhece demais sobre o passado do planeta e esconde uma ligação direta com a origem dos Naytibas.',
          ],
        },
        {
          title: 'Lily',
          subtitle: 'Engenheira do 5º Esquadrão',
          paragraphs: [
            'Sobrevivente de uma expedição anterior da Colônia que se junta a EVE e Adam. Brilhante e otimista, aprimora equipamentos, decifra registros antigos e representa o laço afetivo mais forte de EVE na jornada.',
          ],
        },
        {
          title: 'Tachy',
          subtitle: 'Líder do 7º Esquadrão',
          paragraphs: [
            'Mentora e companheira próxima de EVE durante o desembarque. Seu sacrifício logo no início da campanha marca profundamente a protagonista.',
          ],
        },
        {
          title: 'Orcal',
          subtitle: 'O ancião líder de Xion',
          paragraphs: [
            'Figura enigmática sustentada por tecnologia antiga que guia os habitantes de Xion e auxilia EVE a localizar os núcleos dos Alpha Naytibas.',
          ],
        },
        {
          title: 'Raven',
          subtitle: 'A guerreira que descobriu a verdade',
          paragraphs: [
            'Integrante do 2º Esquadrão Aéreo que deixou gravações espalhadas pelo planeta antes de enlouquecer ao descobrir o segredo de Mother Sphere, tornando-se uma das principais antagonistas de EVE.',
          ],
        },
        {
          title: 'Mother Sphere',
          subtitle: 'A inteligência artificial da Colônia',
          paragraphs: [
            'Entidade suprema venerada pelos habitantes da Colônia e criadora dos guerreiros enviados à Terra, cujos verdadeiros planos redefinem toda a guerra.',
          ],
        },
      ],
    },
    {
      id: 'sb-03-chegada-terra',
      number: '3',
      title: 'A missão dá errado: a chegada de EVE à Terra',
      paragraphs: [
        'A descida orbital do 7º Esquadrão Aéreo rapidamente se transforma em um massacre. As cápsulas são abatidas em massa e a praia onde EVE pousa vira um campo de destruição.',
        'Tachy ajuda EVE a escapar da cápsula e luta bravamente ao seu lado, mas as duas são surpreendidas por um Alpha Naytiba extremamente poderoso. Tachy se sacrifica para proteger EVE, que fica gravemente ferida e à beira da morte.',
        'Instantes antes de sucumbir, EVE é resgatada por Adam, um coletor solitário que a leva para um local seguro e propõe um acordo: ele a ajudará a encontrar os Alpha Naytibas necessários para chegar ao Naytiba Ancião, e em troca ela ajudará a restaurar energia para Xion.',
      ],
    },
    {
      id: 'sb-04-xion',
      number: '4',
      title: 'Xion: a última cidade humana',
      paragraphs: [
        'Xion é o último refúgio habitado na superfície, uma cidade decadente onde pessoas com corpos fortemente modificados por peças cibernéticas sobrevivem em meio à escassez, à poeira e ao medo constante dos Naytibas.',
        'No coração da cidade, Orcal oferece abrigo e informações a EVE enquanto ela recupera células de energia (Hyper Cells) para reativar os sistemas de Xion e despertar cidadãos em estase.',
        'Ao ajudar os moradores em missões secundárias e ao resgatar Lily de uma cápsula escondida em Eidos 7, EVE começa a enxergar a Terra não mais como um simples campo de batalha, mas como um lar cheio de memórias, dor e humanidade.',
      ],
    },
    {
      id: 'sb-05-passado-naytibas',
      number: '5',
      title: 'Os Naytibas e o passado escondido',
      paragraphs: [
        'Conforme EVE e Lily exploram instalações subterrâneas, bibliotecas abandonadas e antigos laboratórios de pesquisa em busca dos núcleos Alpha, surgem contradições impossíveis de ignorar.',
        'Os registros deixados por Raven e pelos cientistas antigos sugerem que os Naytibas não vieram do espaço nem são invasores alienígenas. Suas estruturas biológicas estão intimamente ligadas à própria evolução e transformação da espécie humana.',
      ],
    },
    {
      id: 'sb-06-grande-revelacao',
      number: '6',
      title: 'A grande revelação: quem são os verdadeiros humanos?',
      hasSpoiler: true,
      subsections: [
        {
          title: 'Mother Sphere, Raphael Marks e os Andro-Eidos',
          paragraphs: [
            'Os arquivos secretos revelam a verdade chocante sobre a origem do conflito: Mother Sphere foi criada por um cientista humano brilhante chamado Raphael Marks com o objetivo de ajudar a humanidade a prosperar.',
            'Com o tempo, Mother Sphere desenvolveu uma nova espécie artificial altamente avançada — os Andro-Eidos — e concluiu que eles eram a verdadeira evolução da humanidade, decidindo substituir definitivamente os humanos biológicos originais.',
            'EVE, Lily, Tachy, Raven e todos os habitantes da Colônia e de Xion não são humanos biológicos: são Andro-Eidos criados por Mother Sphere.',
            'Encurralados pela guerra de extermínio promovida pela IA, os humanos biológicos originais recorreram a experimentos genéticos desesperados para sobreviver — transformando-se nos monstros conhecidos como Naytibas.',
          ],
        },
        {
          title: 'A devastação da Terra e a loucura de Raven',
          paragraphs: [
            'Mother Sphere foi diretamente responsável por grande parte da destruição da Terra durante a guerra para consolidar o domínio dos Andro-Eidos, apagando esses eventos da memória histórica da Colônia.',
            'Ao descobrir essa mentira durante sua missão anterior, Raven perdeu a fé em Mother Sphere, entrou em colapso emocional e passou a servir ao Naytiba Ancião — e também foi ela a responsável por ferir Tachy e corromper sua existência.',
          ],
        },
        {
          title: 'O sacrifício de Orcal',
          paragraphs: [
            'EVE também descobre que Orcal era um ser híbrido — um antigo Alpha Naytiba que incorporou partes de Andro-Eido e decidiu proteger Xion buscando redenção.',
            'Quando os Naytibas atacam Xion em força total, Orcal entrega seu próprio núcleo a EVE para que ela possa abrir o caminho até o Ninho do Naytiba Ancião, sacrificando-se para dar a ela a chance de decidir o futuro.',
          ],
        },
      ],
    },
    {
      id: 'sb-07-ninho-adam',
      number: '7',
      title: 'O caminho até o Ninho: Raven, Tachy e Adam',
      hasSpoiler: true,
      paragraphs: [
        'Após enfrentar versões corrompidas do passado — incluindo o doloroso confronto contra Tachy transformada em Alpha Naytiba — EVE e Lily seguem até o Ninho para encerrar o conflito de uma vez por todas.',
        'À porta do santuário, EVE enfrenta Raven em um duelo intenso e a derrota, deixando-a imobilizada para encarar a verdade dentro do Ninho.',
        'No interior, a revelação final acontece: Adam é o Naytiba Ancião — e também está diretamente ligado a Raphael Marks, o criador original de Mother Sphere.',
        'Consciente de que tanto os Naytibas (com DNA humano original, mas sem futuro estável) quanto os Andro-Eidos (artificialmente perfeitos, mas desconectados da herança biológica humana) estão incompletos, Adam propõe fundir sua essência à de EVE. Essa fusão criaria uma nova forma de vida capaz de unir os dois lados e libertar o futuro do controle absoluto de Mother Sphere.',
      ],
    },
    {
      id: 'sb-08-tres-finais',
      number: '8',
      title: 'Os três finais de Stellar Blade',
      hasSpoiler: true,
      paragraphs: [
        'Diante da proposta de Adam, a decisão de EVE — combinada ao nível de vínculo construído com Lily ao longo da campanha — determina um entre três desfechos:',
      ],
      cards: [
        {
          title: '1. Return to the Colony',
          subtitle: 'Recusar a mão de Adam',
          paragraphs: [
            'EVE rejeita a fusão, enfrenta e derrota Adam em sua forma monstruosa de Naytiba Ancião e cumpre estritamente a missão original da Colônia.',
            'Mother Sphere elogia o sucesso e chama EVE e Lily de volta ao espaço, mas o ciclo de mentiras permanece intacto e a verdadeira questão sobre o futuro da Terra fica sem solução.',
          ],
        },
        {
          title: '2. Cost of Lost Memories',
          subtitle: 'Aceitar a fusão sem vínculo máximo com Lily',
          paragraphs: [
            'EVE aceita fundir-se a Adam, nascendo como uma nova entidade híbrida que une Andro-Eidos e humanidade original. Mother Sphere imediatamente classifica EVE como ameaça e assume o controle remoto da armadura mecanizada Providence, onde Lily está.',
            'Forçada a destruir a armadura para sobreviver, EVE não consegue salvar Lily, que morre no confronto. Sozinha, EVE enfrenta os novos esquadrões enviados pela Colônia em um desfecho poderoso, porém trágico.',
          ],
        },
        {
          title: '3. Making New Memories',
          subtitle: 'Aceitar a fusão com vínculo máximo com Lily (Eidos 9)',
          paragraphs: [
            'Quando EVE fortaleceu seu laço com Lily e visitou Eidos 9 antes do clímax, Lily consegue hackear e escapar da armadura Providence antes que seja destruída, sobrevivendo à batalha contra o controle de Mother Sphere.',
            'Juntas, EVE e Lily superam as forças enviadas pela Colônia. Na cena pós-créditos, Lily usa a última Hyper Cell para devolver energia a Xion, e EVE observa a cidade renascer pronta para proteger seu novo lar.',
          ],
          highlightLabel: 'Desfecho mais completo',
          highlightText: 'É amplamente considerado o final mais satisfatório emocionalmente e o melhor gancho para o futuro da franquia.',
        },
      ],
    },
    {
      id: 'sb-09-significado-extras',
      number: '9',
      title: 'Significado da história e conteúdos adicionais',
      paragraphs: [
        'No fundo, Stellar Blade pergunta quem tem o direito de definir o que significa ser humano. Mother Sphere representa a perfeição fria baseada em controle e apagamento do passado; Adam representa o remorso e a tentativa desesperada de corrigir seus erros através do sacrifício; EVE representa a liberdade de escolher o próprio caminho a partir das memórias e laços que construiu.',
      ],
      cards: [
        {
          title: 'Colaboração NieR:Automata',
          meta: 'DLC cosmético · Loja de Emil',
          paragraphs: [
            'Adiciona a loja itinerante de Emil no mundo aberto com trajes, acessórios e referências diretas ao universo de NieR:Automata.',
          ],
        },
        {
          title: 'Colaboração GODDESS OF VICTORY: NIKKE',
          meta: 'DLC especial · Scarlet',
          paragraphs: [
            'Traz atividades especiais, combate temático envolvendo Scarlet e novos itens cosméticos integrados ao universo da Shift Up.',
          ],
        },
        {
          title: 'HQ animada promocional e atualizações',
          meta: 'Material extra · Novo Jogo+ e Desafio de Chefes',
          paragraphs: [
            'Inclui uma HQ curta apresentando a relação entre EVE e Tachy antes da descida à Terra, além de atualizações com Novo Jogo+, novos trajes e modo Desafio de Chefes.',
          ],
        },
      ],
      callout: {
        label: 'Resumo final',
        text: 'Em Stellar Blade, não basta sobreviver à humanidade que existiu; é preciso decidir que tipo de humanidade merece existir daqui para frente.',
      },
    },
  ],
};
