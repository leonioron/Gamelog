import { GameStory } from '../../types';

export const TOMB_RAIDER_2013_GAME_ID = 'tomb-raider-2013';

export const TOMB_RAIDER_2013_STORY: GameStory = {
  gameId: TOMB_RAIDER_2013_GAME_ID,
  title: 'Tomb Raider (2013) — O nascimento de uma sobrevivente',
  subtitle: 'A expedição do Endurance, a ilha de Yamatai, a Irmandade Solarii, a Rainha do Sol Himiko e o início da nova trilogia',
  updatedAt: '2026-12-11',
  intro: [
    'A nova trilogia moderna de Tomb Raider acompanha a transformação de Lara Croft de uma jovem arqueóloga inexperiente na aventureira lendária que o mundo conhece. Esse arco é dividido em três etapas complementares: sobrevivência e origem (Tomb Raider, 2013), obsessão e busca pela verdade (Rise of the Tomb Raider, 2015) e consequências e legado (Shadow of the Tomb Raider, 2018).',
    'Tudo começa em Tomb Raider (2013), quando uma expedição marítima no Japão dá terrivelmente errado e obriga Lara, aos 21 anos, a descobrir até onde consegue ir para sobreviver e salvar seus amigos.',
  ],
  sections: [
    {
      id: 'tr2013-01-expedicao',
      number: '1',
      title: 'A expedição que deu errado',
      paragraphs: [
        'Aos 21 anos, Lara Croft embarca no navio Endurance em sua primeira grande expedição arqueológica. Ao lado do capitão Conrad Roth — antigo amigo da família e figura paterna —, de sua melhor amiga Samantha Nishimura, do ambicioso arqueólogo James Whitman e do restante da tripulação, ela busca vestígios do reino perdido de Yamatai, governado segundo as lendas pela antiga Rainha do Sol, Himiko.',
        'Guiados pelas pesquisas de Lara, o grupo entra na perigosa região conhecida como Mar do Diabo. Uma tempestade violenta e antinatural atinge o Endurance, parte o navio ao meio e lança os sobreviventes na costa de uma ilha isolada e misteriosa.',
        'Separada da tripulação logo após o naufrágio, Lara desperta ferida, assustada e sem recursos, dando início à sua luta pela sobrevivência.',
      ],
    },
    {
      id: 'tr2013-02-yamatai',
      number: '2',
      title: 'A ilha de Yamatai e a Irmandade Solarii',
      paragraphs: [
        'Logo nos primeiros momentos em Yamatai, Lara é capturada em uma caverna sombria, consegue escapar por pouco e começa a reunir suprimentos improvisados. Para continuar viva, ela precisa caçar, fabricar ferramentas, aprender a usar arco e armas de fogo e enfrentar pela primeira vez o trauma de tirar uma vida para se defender.',
        'Aos poucos, ela descobre que a ilha não está abandonada: naufrágios e quedas de aviões de várias épocas se acumulam pelo litoral porque tempestades sobrenaturais impedem que qualquer pessoa escape dali.',
        'No controle da ilha está a Irmandade Solarii, uma organização violenta de náufragos liderada pelo fanático Mathias. Eles cultuam a Rainha do Sol Himiko e acreditam que somente transferindo a essência da antiga rainha para um novo corpo conseguirão acalmar as tempestades e deixar Yamatai.',
        'O alvo escolhido para o ritual é Samantha Nishimura, cuja ascendência familiar a liga diretamente à antiga linhagem de Himiko. Resgatar Sam torna-se a prioridade máxima de Lara.',
      ],
    },
    {
      id: 'tr2013-03-personagens',
      number: '3',
      title: 'Os sobreviventes e os mortos de Yamatai',
      hasSpoiler: true,
      paragraphs: [
        'A jornada pela ilha cobra um preço emocional devastador. Enquanto tenta reunir a tripulação do Endurance e enfrentar tanto os Solarii quanto os antigos Guardiões da Tempestade — guerreiros sobrenaturais que protegem o legado de Himiko —, Lara descobre que sobreviver exige perdas irreparáveis.',
      ],
      cards: [
        {
          title: 'Conrad Roth',
          subtitle: 'O mentor e figura paterna',
          paragraphs: [
            'Capitão do Endurance e protetor de Lara desde a infância. Durante uma emboscada dos Solarii, Roth se joga na frente de um golpe fatal destinado a Lara e morre em seus braços.',
            'Sua morte é o ponto de virada emocional do jogo: Lara entende definitivamente que sobreviver tem um preço e assume a responsabilidade de liderar os sobreviventes restantes.',
          ],
        },
        {
          title: 'Samantha Nishimura',
          subtitle: 'A melhor amiga no centro do ritual',
          paragraphs: [
            'Documentarista e amiga íntima de Lara. Capturada por Mathias por possuir o sangue ligado à Rainha do Sol, ela representa a conexão humana que impulsiona Lara a seguir em frente mesmo diante do terror.',
          ],
        },
        {
          title: 'Mathias',
          subtitle: 'O antagonista fanático',
          paragraphs: [
            'Náufrago preso há décadas em Yamatai que fundou a Irmandade Solarii. Convencido de que só o renascimento de Himiko libertará os presos na ilha, ele comanda sequestros, torturas e sacrifícios sem remorso.',
          ],
        },
        {
          title: 'Jonah Maiava',
          subtitle: 'O aliado fiel',
          paragraphs: [
            'Cozinheiro do Endurance e amigo leal que permanece ao lado de Lara durante a fuga de Yamatai, iniciando uma amizade que será essencial em toda a trilogia.',
          ],
        },
      ],
    },
    {
      id: 'tr2013-04-rainha-do-sol',
      number: '4',
      title: 'O segredo da Rainha do Sol e o desfecho',
      hasSpoiler: true,
      paragraphs: [
        'Investigando tumbas antigas e registros deixados pela própria expedição e por antigos navegadores, Lara descobre a verdade por trás da maldição de Yamatai.',
        'No passado, Himiko prolongava sua existência transferindo sua alma para o corpo de novas sacerdotisas escolhidas. O ciclo, porém, foi quebrado quando a última escolhida cometeu suicídio durante a cerimônia para impedir o ritual.',
        'Presa em um corpo em decomposição entre a vida e a morte, a fúria de Himiko passou a gerar as tempestades perpétuas que isolavam Yamatai do resto do mundo.',
      ],
      subsections: [
        {
          title: 'O confronto final no topo do monastério',
          paragraphs: [
            'Lara escala o templo no alto da montanha enfrentando os Solarii e os Guardiões da Tempestade até alcançar o altar onde Mathias tenta concluir o ritual usando o corpo de Samantha.',
            'No duelo decisivo, Lara derrota Mathias — disparando com suas icônicas pistolas duplas pela primeira vez — e destrói o corpo remanescente de Himiko, interrompendo definitivamente o ritual.',
          ],
          emphasis: 'Com o fim de Himiko, as tempestades se dissipam e os sobreviventes finalmente conseguem deixar a ilha.',
        },
      ],
      closingParagraphs: [
        'Lara escapa de Yamatai ao lado de Sam, Jonah e Reyes, mas não é mais a jovem inexperiente que partiu no Endurance. Agora ela sabe que mitos antigos escondem forças reais — e que existem organizações secretas pelo mundo interessadas nesses segredos, algumas ligadas diretamente ao passado de sua própria família.',
      ],
    },
    {
      id: 'tr2013-05-extras-significado',
      number: '5',
      title: 'Conteúdos adicionais e obras ligadas ao primeiro jogo',
      paragraphs: [
        'Embora os DLCs do jogo de 2013 sejam focados em mapas extras, desafios e modo multiplayer, a narrativa ao redor de Yamatai foi expandida em obras oficiais que ajudam a conectar o primeiro jogo à sequência.',
      ],
      cards: [
        {
          title: 'Tomb Raider: The Beginning',
          meta: 'HQ oficial · Prelúdio',
          paragraphs: [
            'Mostra os bastidores antes do embarque no Endurance, apresentando melhor a dinâmica da tripulação, as motivações de Whitman e a empolgação inicial de Lara.',
          ],
        },
        {
          title: 'Tomb Raider: The Ten Thousand Immortals',
          meta: 'Romance oficial · Pós-Yamatai',
          paragraphs: [
            'Acompanha Lara logo após a fuga da ilha, lidando com o trauma do naufrágio e buscando o mítico Velocino de Ouro enquanto tenta ajudar Samantha a se recuperar dos efeitos psicológicos do ritual.',
          ],
        },
      ],
      callout: {
        label: 'Tema central de Tomb Raider (2013)',
        text: 'Sobrevivência: Lara descobre que a força necessária para enfrentar o mundo nasce da coragem de continuar caminhando mesmo após perder quem ama.',
      },
    },
  ],
};
