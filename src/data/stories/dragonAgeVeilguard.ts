import { GameStory } from '../../types';

export const DRAGON_AGE_VEILGUARD_GAME_ID = 'dragon-age-the-veilguard';

export const DRAGON_AGE_VEILGUARD_STORY: GameStory = {
  gameId: DRAGON_AGE_VEILGUARD_GAME_ID,
  title: 'Dragon Age: The Veilguard — Resumo da história',
  subtitle: 'Solas, os deuses élficos Elgar’nan e Ghilan’nain, a Guarda do Véu, reviravoltas e os finais possíveis',
  updatedAt: '2026-12-11',
  intro: [
    'A história de Dragon Age: The Veilguard se passa no universo de Thedas, depois dos acontecimentos de Dragon Age: Inquisition. O protagonista, Rook, precisa impedir que dois antigos deuses élficos sejam libertados e destruam o mundo como ele é conhecido.',
    'A trama mistura magia antiga, mitologia élfica, conflitos políticos e decisões que afetam o destino dos companheiros. Para entender o enredo, o principal é conhecer três figuras centrais: Rook, Solas e os dois deuses élficos, Elgar’nan e Ghilan’nain.',
  ],
  sections: [
    {
      id: 'dav-01-solas-ritual',
      number: '1',
      title: 'O plano de Solas dá errado',
      paragraphs: [
        'O jogo começa com Rook participando de uma missão para impedir que Solas realize um ritual perigoso.',
        'Solas, conhecido em Inquisition como um aliado misterioso e sábio, revela sua verdadeira identidade: ele é o Dread Wolf, uma figura lendária da mitologia élfica. Seu objetivo é derrubar a barreira mágica conhecida como Véu, que separa o mundo físico do reino dos espíritos, o Fade.',
        'O plano de Solas pretende desfazer uma antiga estrutura que ele próprio ajudou a criar. Entretanto, o ritual é interrompido, e a intervenção de Rook provoca uma catástrofe: dois deuses élficos, Elgar’nan e Ghilan’nain, são libertados de sua prisão.',
        'Eles não são deuses benevolentes. São seres extremamente poderosos e cruéis, capazes de corromper criaturas, manipular forças mágicas e colocar toda Thedas em perigo.',
        'Solas acaba preso no Fade, enquanto Rook precisa assumir a responsabilidade por impedir que a situação piore.',
      ],
    },
    {
      id: 'dav-02-guarda-do-veu',
      number: '2',
      title: 'Rook reúne a Guarda do Véu',
      paragraphs: [
        'Para enfrentar a ameaça, Rook reúne um grupo de aliados que possuem habilidades e histórias próprias. Eles formam a Guarda do Véu (Veilguard).',
      ],
      cards: [
        {
          title: 'Harding',
          subtitle: 'Batedora da Inquisição',
          paragraphs: [
            'Uma batedora anã da Inquisição que começa a manifestar poderes mágicos misteriosos.',
          ],
        },
        {
          title: 'Neve Gallus',
          subtitle: 'Investigadora de Minrathous',
          paragraphs: [
            'Uma investigadora de Minrathous ligada à resistência contra os Venatori.',
          ],
        },
        {
          title: 'Bellara Lutare',
          subtitle: 'Estudiosa das ruínas élficas',
          paragraphs: [
            'Uma elfa estudiosa das ruínas e da tecnologia mágica dos antigos elfos.',
          ],
        },
        {
          title: 'Davrin',
          subtitle: 'Guardião Cinzento',
          paragraphs: [
            'Um Guardião Cinzento encarregado de caçar criaturas perigosas e proteger os grifos.',
          ],
        },
        {
          title: 'Lucanis Dellamorte',
          subtitle: 'Assassino dos Corvos Antivanos',
          paragraphs: [
            'Um assassino dos Corvos Antivanos que precisa lidar com o demônio Spite, ligado a ele.',
          ],
        },
        {
          title: 'Emmrich Volkarin',
          subtitle: 'Necromante da Vigília Fúnebre',
          paragraphs: [
            'Um necromante da Vigília Fúnebre, fascinado pela morte e pelo mundo espiritual.',
          ],
        },
        {
          title: 'Taash',
          subtitle: 'Caçadora de dragões',
          paragraphs: [
            'Uma caçadora de dragões dos Senhores da Fortuna que enfrenta questões relacionadas à própria identidade.',
          ],
        },
      ],
      subsections: [
        {
          title: 'Missões pessoais e alianças',
          paragraphs: [
            'Cada companheiro tem uma missão pessoal. Ao longo da aventura, Rook precisa ajudá-los a superar seus conflitos e fortalecer suas facções, porque a batalha final depende também da capacidade de reunir aliados.',
          ],
        },
        {
          title: 'A ameaça da Praga',
          paragraphs: [
            'Elgar’nan e Ghilan’nain começam a espalhar a Praga (Blight), uma corrupção mágica associada às criaturas das profundezas, os darkspawn.',
            'Ghilan’nain usa seus conhecimentos para criar monstros deformados e dragões corrompidos. Enquanto isso, Elgar’nan manipula os Venatori, um grupo de magos supremacistas de Tevinter, e outras forças militares para conquistar territórios.',
            'A situação piora quando dois dragões corrompidos atacam simultaneamente Minrathous e Treviso. Rook precisa escolher qual cidade defender. A cidade abandonada sofre consequências graves, e a decisão afeta os habitantes, os aliados e a força das facções envolvidas.',
            'Esse momento é importante porque mostra que Rook não consegue salvar todo mundo: mesmo tomando boas decisões, haverá perdas.',
          ],
        },
        {
          title: 'A queda de Weisshaupt',
          paragraphs: [
            'Os Guardiões Cinzentos tentam enfrentar a nova ameaça, mas muitos deles inicialmente não acreditam que os deuses élficos tenham retornado.',
            'Rook vai até Weisshaupt, a fortaleza dos Guardiões, para alertá-los. Porém, Ghilan’nain lança um ataque devastador, acompanhado por um arquidemônio chamado Razikale.',
            'A batalha resulta em enormes perdas para os Guardiões Cinzentos. Rook e seus aliados conseguem derrotar Razikale, mas fica claro que a ameaça é muito maior do que uma simples invasão de darkspawn.',
            'A Praga está sendo controlada por seres que conhecem sua origem e sabem utilizá-la como arma. O mundo está diante de uma nova calamidade.',
          ],
        },
      ],
    },
    {
      id: 'dav-03-passado-evanuris',
      number: '3',
      title: 'O passado dos deuses élficos é revelado',
      hasSpoiler: true,
      paragraphs: [
        'Aqui a história começa a revelar seu segredo mais importante: os chamados deuses élficos não eram exatamente deuses.',
        'Elgar’nan, Ghilan’nain e os demais Evanuris eram seres élficos extremamente poderosos, que governavam o antigo império élfico. Sua natureza e seus poderes estavam ligados à magia, e eles passaram a ser venerados como divindades.',
        'Mas o poder os corrompeu. Os Evanuris escravizaram outros elfos e cometeram atrocidades para manter seu domínio. Solas, que originalmente fazia parte desse mundo, rebelou-se contra eles.',
        'Solas ficou conhecido como Fen’Harel, o Lobo Temível. Para acabar com o domínio dos Evanuris, ele criou o Véu, separando o mundo físico do Fade e aprisionando os antigos governantes.',
        'Só que essa vitória teve um custo enorme: a separação também devastou a civilização élfica, e a sociedade que existia antes nunca mais foi a mesma.',
        'Solas passou eras tentando lidar com as consequências do que fez. Seu plano atual nasce de uma mistura de arrependimento, orgulho e desejo de corrigir os próprios erros. Ele acredita que precisa desfazer o Véu, mesmo que isso possa destruir o mundo atual.',
        'Os dois deuses libertados, por sua vez, querem restaurar o antigo império, utilizando a Praga para remodelar Thedas à sua imagem.',
      ],
      subsections: [
        {
          title: 'A tragédia de Varric',
          paragraphs: [
            'Um dos momentos mais importantes da história acontece quando Rook começa a desconfiar daquilo que sabe sobre Varric Tethras, o anão que ajudou a iniciar a missão.',
            'Durante o confronto com Solas, ele foi mortalmente ferido pela adaga de lírio. Solas usou magia de sangue para alterar as memórias de Rook, fazendo com que o protagonista acreditasse que Varric havia sobrevivido e continuava se recuperando na base.',
            'As conversas com Varric que Rook acreditava estar tendo eram, na verdade, manifestações da memória e da influência de Solas.',
            'Essa revelação muda a interpretação de diversas cenas anteriores. Varric não estava se recuperando: sua presença era uma ilusão mantida por Solas, que utilizava o vínculo mágico com Rook para influenciar suas ações.',
            'A morte de Varric também reforça o conflito central do jogo: Solas acredita que pode manipular os outros para alcançar um objetivo maior, mesmo quando isso significa tirar deles a liberdade de escolher.',
          ],
          emphasis: 'A grande revelação é que Varric morreu no prólogo.',
        },
      ],
    },
    {
      id: 'dav-04-ilha-dos-deuses',
      number: '4',
      title: 'A batalha na Ilha dos Deuses',
      hasSpoiler: true,
      paragraphs: [
        'Rook descobre que os dois deuses estão preparando um ritual para romper o Véu e liberar toda a força da Praga. Para isso, Elgar’nan pretende criar uma adaga de lírio vermelho, capaz de perfurar a barreira mágica.',
        'A Guarda do Véu organiza um ataque à Ilha dos Deuses, onde o ritual está sendo preparado. A equipe se divide em dois grupos: um distrai o exército inimigo, enquanto o outro tenta chegar até Ghilan’nain.',
        'Durante essa missão acontece uma das escolhas mais dolorosas do jogo: Rook precisa escolher entre Harding e Davrin para liderar a equipe de distração. A pessoa escolhida morre durante o confronto, e, se for Davrin, seu grifo Assan também morre tentando salvá-lo. Essa perda não pode ser evitada nessa etapa.',
        'O grupo consegue enfrentar Ghilan’nain, mas ela é extremamente poderosa. Durante a batalha, os companheiros são capturados e imobilizados pela corrupção que ela controla.',
        'Lucanis finalmente consegue chegar até ela e a mata com a adaga de lírio de Solas. A morte de Ghilan’nain interrompe o ritual, mas não encerra a guerra.',
      ],
      subsections: [
        {
          title: 'A traição de Solas',
          paragraphs: [
            'Solas consegue escapar de sua prisão no Fade, mas, em vez de simplesmente ajudar Rook, ele trai o protagonista e o prende na mesma prisão mágica, tomando a adaga para si.',
            'Rook consegue escapar com a ajuda dos companheiros e descobre a verdade sobre Varric.',
            'Enquanto isso, Elgar’nan, enfurecido pela morte de Ghilan’nain, volta sua atenção para Minrathous e toma o palácio do Arconte. A cidade é tomada pela Praga e pelos exércitos dos deuses.',
            'Rook reúne os aliados restantes para um último ataque, agora com a ajuda de facções e personagens que foram importantes ao longo da campanha.',
          ],
        },
      ],
    },
    {
      id: 'dav-05-confronto-elgarnan',
      number: '5',
      title: 'O confronto final contra Elgar’nan',
      hasSpoiler: true,
      paragraphs: [
        'A batalha final acontece em Minrathous.',
        'Rook e seus aliados enfrentam os Venatori, os exércitos inimigos e as criaturas corrompidas pela Praga. Solas também entra em confronto com Elgar’nan e seu arquidemônio, Lusacan.',
        'Durante essa etapa, o jogo coloca em prática tudo o que foi construído ao longo da campanha: as missões dos companheiros, a força das facções e as decisões tomadas pelo jogador determinam quem consegue sobreviver e ajudar na batalha.',
        'Rook chega até Elgar’nan e o enfrenta diretamente. Depois de uma luta difícil, consegue matá-lo, enquanto Solas derrota Lusacan.',
        'Com a morte dos dois deuses e de seus arquidemônios, a Sexta Praga chega ao fim.',
      ],
      callout: {
        label: 'O último dilema',
        text: 'O Véu não pode simplesmente desaparecer. Se isso acontecer, a separação entre o mundo físico e o Fade será desfeita, colocando toda a realidade em risco. Alguém precisa garantir que a barreira continue existindo.',
      },
    },
    {
      id: 'dav-06-final-solas',
      number: '6',
      title: 'O final: o destino de Solas',
      hasSpoiler: true,
      paragraphs: [
        'Depois de derrotar Elgar’nan, Rook precisa enfrentar o verdadeiro conflito que acompanha toda a história: o que fazer com Solas?',
        'Apesar de todas as traições, Solas não é simplesmente um vilão que deseja destruir o mundo. Ele acredita que seus atos podem corrigir os erros do passado, mas continua disposto a manipular e sacrificar outras pessoas para atingir seus objetivos.',
        'O desfecho pode variar conforme as escolhas anteriores:',
      ],
      cards: [
        {
          title: 'Final de redenção',
          subtitle: 'O caminho da responsabilização',
          paragraphs: [
            'Se Rook reuniu os elementos necessários, incluindo a essência de Mythal, é possível convencer Solas a abandonar seu plano. Ele aceita voluntariamente se vincular ao Véu para mantê-lo intacto e finalmente assumir a responsabilidade por seus atos.',
          ],
          highlightLabel: 'Detalhe especial',
          highlightText: 'Se determinadas condições forem cumpridas, a Inquisidora pode acompanhá-lo no Fade.',
        },
        {
          title: 'Final de astúcia',
          subtitle: 'Enganando o Lobo Temível',
          paragraphs: [
            'Rook usa uma adaga falsa para enganar Solas e consegue prendê-lo ao Véu. O mundo é salvo, mas Solas não aceita voluntariamente o destino que lhe foi imposto.',
          ],
        },
        {
          title: 'Final de confronto',
          subtitle: 'Batalha direta pelo Véu',
          paragraphs: [
            'Rook decide enfrentar Solas diretamente. Ele acaba preso ao Véu, mas o resultado é mais amargo e menos conciliador. Dependendo das condições da campanha, o próprio Rook também pode acabar preso com ele.',
          ],
        },
      ],
      closingParagraphs: [
        'Os três caminhos mantêm o Véu e salvam o mundo, mas mudam o destino de Solas e, em alguns casos, o de Rook e de outros personagens.',
      ],
    },
    {
      id: 'dav-07-significado-resumo',
      number: '7',
      title: 'O que a história realmente significa?',
      hasSpoiler: true,
      paragraphs: [
        'O tema central de The Veilguard é a dificuldade de lidar com os erros do passado.',
        'Solas criou o Véu para deter os Evanuris, mas acabou destruindo grande parte da civilização que pretendia salvar. Agora, acredita que precisa desfazer sua própria criação, mesmo que isso custe inúmeras vidas.',
        'Elgar’nan e Ghilan’nain representam outra forma de lidar com o passado: eles não querem se arrepender nem mudar. Querem recuperar o poder e reconstruir o mundo segundo suas próprias vontades.',
        'Rook representa uma alternativa. Em vez de tentar resolver tudo sozinho ou impor sua visão sobre os outros, ele reúne pessoas diferentes, ajuda cada uma a enfrentar seus conflitos e constrói uma aliança capaz de superar uma ameaça que ninguém conseguiria enfrentar isoladamente.',
        'No fim, a mensagem é que não é possível desfazer todos os erros do passado, mas é possível assumir a responsabilidade por eles e escolher um futuro diferente.',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'O ritual interrompido',
          description: 'Solas tenta realizar um ritual para lidar com a prisão dos antigos deuses élficos; Rook interrompe o ritual e acaba libertando Elgar’nan e Ghilan’nain.',
        },
        {
          step: 2,
          title: 'A nova Praga',
          description: 'Os dois deuses espalham a Praga e tentam conquistar Thedas, devastando cidades e atacando a fortaleza de Weisshaupt.',
        },
        {
          step: 3,
          title: 'A Guarda do Véu e a perda',
          description: 'Rook reúne a Guarda do Véu, enfrenta a corrupção e perde um companheiro na batalha contra Ghilan’nain na Ilha dos Deuses.',
        },
        {
          step: 4,
          title: 'A verdade sobre Varric',
          description: 'A morte de Varric no prólogo e as manipulações mentais de Solas são reveladas após sua traição.',
        },
        {
          step: 5,
          title: 'Fim da Sexta Praga',
          description: 'Rook derrota Elgar’nan enquanto Solas derrota Lusacan em Minrathous, encerrando a Sexta Praga.',
        },
        {
          step: 6,
          title: 'O destino do Véu e de Solas',
          description: 'No desfecho, Solas precisa ser impedido de destruir o Véu, e seu destino depende das escolhas do jogador.',
        },
      ],
      callout: {
        label: 'O coração da narrativa',
        text: 'A batalha contra os deuses é o conflito externo, mas a história de Solas é o verdadeiro coração da narrativa. É o passado dele que explica por que o mundo chegou àquela situação — e por que salvar Thedas exige decidir se ele ainda pode ser redimido.',
      },
    },
  ],
};
