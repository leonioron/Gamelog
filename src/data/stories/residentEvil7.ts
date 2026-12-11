import { GameStory } from '../../types';

export const RE7_GAME_ID = 'resident-evil-7';

export const RE7_STORY: GameStory = {
  gameId: RE7_GAME_ID,
  title: 'Resident Evil 7: Biohazard — A história completa',
  subtitle: 'A busca por Mia na casa dos Baker, o segredo de Eveline, a The Connections e a verdade sobre Ethan',
  updatedAt: '2026-12-11',
  intro: [
    'Resident Evil 7: Biohazard acompanha Ethan Winters, um homem comum que recebe uma mensagem inesperada de sua esposa desaparecida há três anos e acaba mergulhando em um pesadelo biológico em uma propriedade isolada na Louisiana.',
    'O jogo inaugura uma fase centrada em uma ideia fundamental da franquia: os experimentos que transformam seres humanos em armas nunca terminam quando seus criadores perdem o controle — suas consequências atravessam anos e destroem famílias inteiras.',
  ],
  sections: [
    {
      id: 're7-01-casa-dos-baker',
      number: '1',
      title: 'A mensagem de Mia e a casa dos Baker',
      paragraphs: [
        'A história começa em 2017. Ethan Winters recebe uma mensagem de sua esposa, Mia Winters, desaparecida há três anos e considerada morta.',
        'A pista o leva até uma propriedade rural isolada em Dulvey, na Louisiana, nos Estados Unidos. Ao chegar, Ethan encontra uma casa aparentemente abandonada e sinais de que algo terrível aconteceu ali. Ele acaba descobrindo Mia presa no porão.',
        'Quando consegue libertá-la, porém, ela age de maneira estranha e violenta. Mia parece perder o controle de si mesma e ataca Ethan, obrigando-o a se defender. A busca pela esposa transforma-se rapidamente em um pesadelo.',
        'Ethan logo descobre que a propriedade pertence à família Baker — pessoas que parecem humanas, mas possuem capacidades sobrenaturais e comportamentos extremamente violentos. Eles sequestram vítimas, realizam um jantar macabro e tentam obrigar Ethan a fazer parte de sua família. O mais assustador é que, apesar dos atos monstruosos, os Baker parecem acreditar que ainda são uma família normal.',
      ],
      cards: [
        {
          title: 'Jack Baker',
          subtitle: 'O patriarca',
          paragraphs: [
            'Brutal, implacável e aparentemente impossível de matar, persegue Ethan pela propriedade sobrevivendo a ferimentos letais.',
          ],
        },
        {
          title: 'Marguerite Baker',
          subtitle: 'A matriarca',
          paragraphs: [
            'Esposa de Jack, apresenta uma relação perturbadora com insetos e criaturas grotescas dentro da propriedade.',
          ],
        },
        {
          title: 'Lucas Baker',
          subtitle: 'O filho psicopata',
          paragraphs: [
            'Sádico e calculista, constrói armadilhas mortais para torturar suas vítimas e transformar a fuga em um jogo cruel.',
          ],
        },
        {
          title: 'Zoe Baker',
          subtitle: 'A filha resistente',
          paragraphs: [
            'Consegue se comunicar com Ethan por telefone e parece ser a única integrante da família disposta a ajudá-lo a escapar.',
          ],
        },
      ],
    },
    {
      id: 're7-02-fuga-infeccao',
      number: '2',
      title: 'A fuga da casa e o segredo da infecção',
      hasSpoiler: true,
      paragraphs: [
        'Ethan precisa explorar a propriedade, encontrar armas, resolver enigmas e descobrir como escapar. Jack o persegue sem descanso; Marguerite se transforma em uma criatura grotesca; e Lucas usa armadilhas para testar até onde Ethan consegue sobreviver.',
        'Durante a exploração, documentos e gravações revelam que outras pessoas já haviam sido vítimas da família. Ethan também descobre que Zoe está infectada, mas consegue resistir parcialmente ao controle da entidade que domina os Baker.',
        'Zoe oferece a Ethan uma possibilidade de cura: um soro capaz de neutralizar a infecção. Para prepará-lo, é preciso reunir os materiais corretos e enfrentar os responsáveis pelo horror.',
      ],
      subsections: [
        {
          title: 'A escolha entre Mia e Zoe',
          paragraphs: [
            'Em determinado momento, Ethan precisa escolher quem receberá uma das doses do soro: Mia ou Zoe. A decisão altera a sequência imediata dos acontecimentos e o destino de Zoe naquele jogo, mas não muda a revelação central da história.',
            'Ethan acaba voltando a encarar o passado de Mia, que esconde informações cruciais sobre a origem da infecção e sobre o que realmente aconteceu antes de sua chegada à Louisiana. A casa dos Baker não é apenas o cenário de uma tragédia familiar — é o resultado de um experimento biológico que saiu do controle.',
          ],
        },
      ],
    },
    {
      id: 're7-03-eveline',
      number: '3',
      title: 'Eveline: a menina por trás do pesadelo',
      hasSpoiler: true,
      paragraphs: [
        'A grande revelação de Resident Evil 7 é que os Baker não são os verdadeiros culpados pelo que está acontecendo. A origem da tragédia é Eveline, uma arma biológica criada por uma organização criminosa clandestina conhecida como The Connections.',
        'Eveline foi desenvolvida a partir de um organismo fúngico capaz de infectar seres humanos, alterar seus corpos e controlar suas mentes. O objetivo era criar uma arma capaz de infiltrar-se em ambientes inimigos e transformar pessoas em subordinados.',
        'Ela aparenta ser uma menina, mas envelhece de maneira anormalmente acelerada e possui poderes muito além dos de uma criança. Em 2014, era transportada em um navio chamado Annabelle, monitorada por agentes — entre eles Mia, que fingia ser sua responsável. Durante a viagem, Eveline perdeu o controle de seus poderes, o navio naufragou perto da Louisiana e ela acabou acolhida pela família Baker.',
      ],
      subsections: [
        {
          title: 'Por que Eveline transformou os Baker?',
          paragraphs: [
            'Eveline não queria apenas infectar pessoas: ela queria ter uma família. Como uma criança que deseja ser amada, mas não compreende os limites das relações humanas, passou a considerar os Baker seus pais e irmãos.',
            'Jack, Marguerite e Lucas foram infectados, tiveram suas personalidades profundamente alteradas e foram obrigados a participar da fantasia familiar de Eveline. Quem recusava esse papel era atacado, aprisionado ou morto. Essa é a verdadeira tragédia da casa: uma família comum transformada em uma versão monstruosa de si mesma por uma arma biológica que desejava ser amada.',
          ],
        },
        {
          title: 'Eveline estava envelhecida?',
          paragraphs: [
            'Sim. O corpo que Ethan encontra no fim da aventura parece pertencer a uma mulher idosa, consequência do envelhecimento acelerado de Eveline. A forma infantil era a projeção que ela desejava exibir e usava para manipular as pessoas.',
            'Debilitada e apavorada com a ideia de morrer, seu desejo por uma família é inseparável do medo de ser abandonada — e isso explica boa parte de sua crueldade.',
          ],
        },
      ],
    },
    {
      id: 're7-04-confronto-final',
      number: '4',
      title: 'O confronto final e a verdade sobre Ethan',
      hasSpoiler: true,
      paragraphs: [
        'Ethan consegue preparar o composto necessário para enfrentar Eveline e chega ao local onde ela está escondida. A criatura perde o controle de sua aparência humana e assume uma forma gigantesca fruto da infecção.',
        'Com a ajuda de uma arma especial, Ethan consegue derrotá-la. Chris Redfield, veterano da luta contra o bioterrorismo, chega ao local e participa do resgate. A família Baker deixa de ser uma ameaça, e Ethan e Mia conseguem escapar.',
        'Ainda assim, há um detalhe que muda a interpretação de toda a aventura: Ethan não era exatamente um homem comum desde o início do pesadelo na casa dos Baker — uma verdade que só será revelada completamente em Resident Evil Village.',
      ],
      subsections: [
        {
          title: 'O que acontece com Mia e Zoe?',
          paragraphs: [
            'O desfecho imediato depende da escolha feita durante o jogo. Na rota canônica que conduz à continuação da saga, Ethan salva Mia e os dois são resgatados, enquanto Zoe permanece ligada à tragédia dos Baker e tem sua história desenvolvida em conteúdos adicionais.',
            'Ethan e Mia deixam a Louisiana tentando reconstruir uma vida normal longe de Eveline, acreditando que o pior passou — sem saber que a infecção deixou marcas profundas e que a The Connections continua ativa.',
          ],
        },
      ],
    },
    {
      id: 're7-05-personagens',
      number: '5',
      title: 'Personagens centrais de Resident Evil 7',
      cards: [
        {
          title: 'Ethan Winters',
          subtitle: 'O marido que se recusa a desistir',
          paragraphs: [
            'Um homem comum que entra na propriedade dos Baker sem saber o que encontrará e continua lutando para salvar Mia mesmo após descobrir os horrores da infecção.',
          ],
        },
        {
          title: 'Mia Winters',
          subtitle: 'A esposa com segredos',
          paragraphs: [
            'Agente envolvida no transporte de Eveline, esconde informações cruciais sobre o experimento que deu origem ao pesadelo de Ethan. Após sobreviver à Louisiana, tenta reconstruir uma família longe do bioterrorismo.',
          ],
        },
        {
          title: 'Eveline',
          subtitle: 'A arma que queria uma família',
          paragraphs: [
            'Criada pela The Connections, é uma arma biológica fúngica capaz de infectar e controlar mentes. Seu desejo distorcido de ser amada transforma os Baker em um pesadelo.',
          ],
        },
        {
          title: 'Chris Redfield',
          subtitle: 'O veterano do resgate',
          paragraphs: [
            'Especialista no combate a armas biológicas que chega à Louisiana no desfecho para auxiliar no resgate de Ethan e Mia e conter os destroços do incidente.',
          ],
        },
      ],
    },
    {
      id: 're7-06-significado-resumo',
      number: '6',
      title: 'Significado e resumo final',
      hasSpoiler: true,
      paragraphs: [
        'Resident Evil 7 é uma história sobre como o amor pode sobreviver ao horror. Mesmo quando descobre que Mia escondeu segredos e que toda a propriedade foi corrompida, Ethan se recusa a abandoná-la. Em contraste, Eveline deseja desesperadamente uma família, mas não consegue compreender que o amor não pode ser imposto pelo controle.',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'O chamado de Mia',
          description: 'Ethan vai até Dulvey, na Louisiana, encontra Mia presa no porão e cai nas mãos da família Baker.',
        },
        {
          step: 2,
          title: 'A sobrevivência e o soro',
          description: 'Enfrenta Jack, Marguerite e Lucas enquanto conta com a ajuda de Zoe para preparar um soro contra a infecção.',
        },
        {
          step: 3,
          title: 'A origem em Eveline',
          description: 'Descobre que Mia trabalhou no transporte de Eveline, uma arma biológica fúngica criada pela The Connections.',
        },
        {
          step: 4,
          title: 'A derrota e o resgate',
          description: 'Ethan derrota Eveline, escapa com Mia graças ao resgate liderado por Chris Redfield e inicia uma nova etapa que desemboca em Village.',
        },
      ],
      callout: {
        label: 'Conexão com a saga',
        text: 'A The Connections usou o fungo para criar Eveline. Quando ela escapa durante o transporte e infecta os Baker, desencadeia uma cadeia de eventos cuja verdadeira origem só é revelada em Resident Evil Village.',
      },
    },
  ],
};
