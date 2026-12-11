import { GameStory } from '../../types';

export const SHADOW_OF_THE_TOMB_RAIDER_GAME_ID = 'shadow-of-the-tomb-raider';

export const SHADOW_OF_THE_TOMB_RAIDER_STORY: GameStory = {
  gameId: SHADOW_OF_THE_TOMB_RAIDER_GAME_ID,
  title: 'Shadow of the Tomb Raider — O nascimento da Tomb Raider',
  subtitle: 'O apocalipse maia, Paititi, Amaru e a queda da Trinity, os 7 DLCs e a cronologia completa da nova trilogia',
  updatedAt: '2026-12-11',
  intro: [
    'Capítulo conclusivo da trilogia moderna, Shadow of the Tomb Raider (2018) coloca Lara Croft diante do maior teste de sua jornada: lidar com as consequências reais de sua própria obsessão contra a Trinity.',
    'Ambientado entre o México e as selvas do Peru, o jogo encerra o arco iniciado em Yamatai e consolidado na Sibéria, acompanhado aqui pelos 7 DLCs da Definitive Edition, pela ordem cronológica completa da franquia moderna (incluindo HQs, romances e a série animada da Netflix) e pela síntese temática da trilogia.',
  ],
  sections: [
    {
      id: 'sottr-01-apocalipse-maia',
      number: '1',
      title: 'O início do apocalipse maia em Cozumel',
      paragraphs: [
        'Consumida pela guerra particular contra a Trinity, Lara rastreia operações da organização até Cozumel, no México, acompanhada por Jonah Maiava. Determinada a impedir que os inimigos alcancem mais uma relíquia ancestral, ela invade uma ruína submersa e retira uma adaga cerimonial de um altar maia antes de compreender o ritual completo.',
        'A pressa gera uma catástrofe imediata: remover a adaga sem a contraparte necessária desencadeia a Purificação — uma sequência de desastres naturais prevista em profecias maias. Um tsunami devastador atinge a cidade mexicana, matando inocentes diante dos olhos de Lara.',
        'Pela primeira vez, Jonah a confronta duramente por sua imprudência. Lara percebe que, na ânsia de derrotar a Trinity, acabou provocando a mesma tragédia que jurava evitar.',
      ],
    },
    {
      id: 'sottr-02-caixa-chak-chel',
      number: '2',
      title: 'A profecia e a caixa de Chak Chel',
      paragraphs: [
        'Para interromper a Purificação antes que o eclipse definitivo destrua o mundo, Lara descobre que precisa encontrar a lendária Caixa de Prata de Ix Chel (associada à profecia da caixa de Chak Chel e ao deus Kukulkan) e realizar o ritual de renovação.',
        'Porém, o líder da Trinity no local — Pedro Dominguez — toma a adaga de Lara em Cozumel e parte para a selva peruana com o objetivo de usar o ritual para remodelar o mundo segundo sua própria visão.',
        'Lara e Jonah seguem as pistas até o Peru, enfrentando tempestades, a selva hostil e tropas da Trinity para alcançar a cidade secreta onde a caixa está escondida.',
      ],
    },
    {
      id: 'sottr-03-paititi',
      number: '3',
      title: 'Paititi, a cidade escondida',
      paragraphs: [
        'Nas profundezas dos Andes peruanos, Lara chega a Paititi, uma civilização isolada e viva há séculos, onde tradições antigas convivem com uma disputa interna pelo poder.',
        'Lá, ela conhece a rainha rebelde Unuratu, líder da resistência local que luta contra o culto de Kukulkan e contra a manipulação religiosa imposta por Dominguez sobre o povo da cidade.',
        'A convivência com Unuratu, seu filho Etzli e os moradores transforma o olhar de Lara: ela deixa de enxergar Paititi apenas como um sítio arqueológico ou campo de batalha contra a Trinity e passa a valorizar profundamente o destino humano daquela comunidade.',
      ],
    },
    {
      id: 'sottr-04-amaru-personagens',
      number: '4',
      title: 'Amaru, Unuratu e a consciência de Lara',
      hasSpoiler: true,
      paragraphs: [
        'O conflito em Paititi revela camadas pessoais e morais inesperadas sobre os líderes envolvidos na disputa pela caixa.',
      ],
      cards: [
        {
          title: 'Amaru (Pedro Dominguez)',
          subtitle: 'O líder da Trinity nascido em Paititi',
          paragraphs: [
            'Dominguez é na verdade Amaru, filho da própria Paititi e ligado desde a infância a Unuratu e ao falecido marido dela. Diferente de vilões motivados apenas por ganância, ele acredita que controlar a Purificação é a única forma de proteger sua cidade contra a invasão e a corrupção do mundo moderno.',
          ],
        },
        {
          title: 'Unuratu',
          subtitle: 'A rainha rebelde',
          paragraphs: [
            'Defensora da liberdade e da autodeterminação de Paititi. Ela é assassinada durante o conflito contra a Trinity, deixando a Lara a responsabilidade moral de proteger seu filho Etzli e impedir que o medo governe seu povo.',
          ],
        },
        {
          title: 'Jonah Maiava',
          subtitle: 'A âncora humana de Lara',
          paragraphs: [
            'Mais do que um amigo fiel, Jonah atua como a consciência de Lara ao longo de toda a jornada. Ele a impede de se perder completamente na culpa ou na sede de vingança e lembra que salvar pessoas importa mais do que vencer um inimigo.',
          ],
        },
      ],
    },
    {
      id: 'sottr-05-purificacao',
      number: '5',
      title: 'A Purificação e a escolha final',
      hasSpoiler: true,
      paragraphs: [
        'Na reta final, Lara descobre a verdade sobre os misteriosos guardiões conhecidos como Yaaxil, defensores originais da caixa e da ordem sagrada. Reconhecendo a sinceridade de Lara, a líder Crimson Fire e os guerreiros Yaaxil se unem a ela no assalto ao templo durante o eclipse solar.',
        'Enquanto os Yaaxil enfrentam e dizimam a liderança militar da Trinity presente no templo, Lara encara Amaru no altar principal. Ele absorve o poder de Kukulkan para tentar refazer o mundo e proteger Paititi à força.',
        'Após uma batalha intensa, Lara derrota Amaru e recebe o poder de Kukulkan instantes antes de sua morte, quando ele lhe pede que proteja Paititi.',
      ],
      subsections: [
        {
          title: 'A tentação do passado',
          paragraphs: [
            'Com a caixa e o poder divino nas mãos, Lara é confrontada pela maior tentação de sua vida: usar a Purificação para reescrever o passado e trazer seus pais de volta à vida.',
            'Em vez de ceder ao luto e repetir o erro de Amaru, Lara aceita que o passado não pode ser desfeito. Ela entrega o poder ao ritual sagrado com a ajuda da líder dos Yaaxil, interrompe a Purificação e salva o mundo.',
          ],
          emphasis: 'Ao renunciar ao desejo de mudar o passado, Lara completa seu amadurecimento e nasce definitivamente como a Tomb Raider.',
        },
      ],
    },
    {
      id: 'sottr-06-fim-trinity',
      number: '6',
      title: 'O fim da Trinity e o novo legado',
      hasSpoiler: true,
      paragraphs: [
        'Com a queda de Amaru e dos principais líderes da organização durante o eclipse, o comando da Trinity entra em colapso. Em Paititi, o jovem Etzli assume a liderança de seu povo em paz, honrando o legado da mãe, Unuratu.',
        'Jonah decide tirar um tempo para viver sua própria vida ao lado de Abby, enquanto Lara retorna à Mansão Croft finalmente em paz com a memória dos pais — não mais movida por culpa ou obsessão, mas pela responsabilidade consciente de proteger os mistérios do mundo.',
      ],
    },
    {
      id: 'sottr-07-dlcs',
      number: '7',
      title: 'Os 7 DLCs da Definitive Edition',
      paragraphs: [
        'Shadow of the Tomb Raider recebeu sete expansões com tumbas de desafio e missões paralelas que enriquecem a história de Paititi, da Trinity e dos aliados de Lara:',
      ],
      cards: [
        {
          title: 'The Forge & The Pillar',
          meta: 'DLCs 1 e 2',
          paragraphs: [
            'The Forge mergulha no passado da família de Abby em uma forja repleta de lava; The Pillar explora o caminho de Huracan e a verdade por trás do apocalipse maia enfrentando a Trinity.',
          ],
        },
        {
          title: 'The Nightmare & The Price of Survival',
          meta: 'DLCs 3 e 4',
          paragraphs: [
            'The Nightmare confronta Lara com ilusões e traumas de sua própria história na busca por uma arma ancestral; The Price of Survival investiga os códigos secretos da Trinity e o destino de antigos aliados.',
          ],
        },
        {
          title: "The Serpent's Heart & The Grand Caiman",
          meta: 'DLCs 5 e 6',
          paragraphs: [
            "The Serpent's Heart foca na tentativa de resgatar rebeldes capturados em Paititi; The Grand Caiman protege moradores locais da ira de uma divindade vulcânica em meio a uma infiltração inimiga.",
          ],
        },
        {
          title: 'The Path Home',
          meta: 'DLC 7 · Epílogo pós-campanha',
          paragraphs: [
            'Acontece após o final da história principal: Lara investiga o desaparecimento misterioso dos guerreiros Yaaxil e desvenda um último segredo ligado à sobrevivência de Paititi.',
          ],
        },
      ],
    },
    {
      id: 'sottr-08-cronologia-trilogia',
      number: '8',
      title: 'Ordem cronológica completa e significado da trilogia',
      paragraphs: [
        'Para acompanhar toda a era moderna de Lara Croft — dos jogos às HQs, romances e à série animada da Netflix — esta é a sequência cronológica completa:',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'Tomb Raider: The Beginning',
          subtitle: 'HQ prelúdio',
          description: 'Apresenta a tripulação do Endurance antes do embarque rumo a Yamatai.',
        },
        {
          step: 2,
          title: 'Tomb Raider (2013)',
          subtitle: 'Jogo 1 · Sobrevivência',
          description: 'O naufrágio em Yamatai, a Irmandade Solarii, Himiko e o nascimento da sobrevivente.',
        },
        {
          step: 3,
          title: 'The Ten Thousand Immortals e HQs (2014–2015)',
          subtitle: 'Romance e quadrinhos',
          description: 'Mostram as sequelas psicológicas de Yamatai e os eventos que antecedem a viagem à Sibéria.',
        },
        {
          step: 4,
          title: 'Rise of the Tomb Raider (2015)',
          subtitle: 'Jogo 2 · Obsessão',
          description: 'A busca pela Fonte Divina, Kitezh, Trinity e os DLCs Baba Yaga e Blood Ties.',
        },
        {
          step: 5,
          title: "HQs Survivor's Crusade e Inferno",
          subtitle: 'Ponte entre Rise e Shadow',
          description: 'Acompanham a caçada intensa de Lara contra a Trinity após a Sibéria.',
        },
        {
          step: 6,
          title: 'Shadow of the Tomb Raider (2018) + Path of the Apocalypse',
          subtitle: 'Jogo 3 · Responsabilidade',
          description: 'Cozumel, Paititi, a queda da Trinity, o romance paralelo e os 7 DLCs culminando em The Path Home.',
        },
        {
          step: 7,
          title: 'Tomb Raider: A Lenda de Lara Croft (Netflix)',
          subtitle: 'Série animada · T1 (2024) e T2 (dez 2025)',
          description: 'Continua diretamente após Shadow of the Tomb Raider, acompanhando Lara em novas jornadas globais — incluindo a 2ª temporada ao lado de Sam investigando máscaras africanas ligadas aos orixás.',
        },
      ],
      callout: {
        label: 'A evolução completa de Lara Croft',
        text: 'Tomb Raider (2013) é sobre sobrevivência; Rise (2015) é sobre obsessão; Shadow (2018) é sobre responsabilidade. Ao final da trilogia, Lara deixa de confundir sua capacidade de descobrir segredos com o direito de controlar tudo aquilo que descobre.',
      },
    },
  ],
};
