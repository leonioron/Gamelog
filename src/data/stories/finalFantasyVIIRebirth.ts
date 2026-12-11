import { GameStory } from '../../types';

export const FFVII_REBIRTH_GAME_ID = 'ffvii-rebirth';

export const FFVII_REBIRTH_STORY: GameStory = {
  gameId: FFVII_REBIRTH_GAME_ID,
  title: 'Final Fantasy VII Rebirth — A história completa',
  subtitle: 'A jornada por Gaia, as memórias de Cloud, o papel de Zack, a Cidade Esquecida e o final explicado',
  updatedAt: '2026-12-11',
  intro: [
    'Final Fantasy VII Rebirth é a segunda parte da trilogia que reimagina o clássico de 1997. A história começa imediatamente após a fuga de Midgar e acompanha Cloud, Tifa, Barret, Aerith e Red XIII cruzando o mundo de Gaia no encalço de Sephiroth até a Cidade Esquecida.',
    'Mais do que uma perseguição global, Rebirth mergulha em memória, identidade, luto e múltiplos mundos possíveis — preparando o terreno para a conclusão definitiva da trilogia, Final Fantasy VII: Revelation (previsto para a primavera de 2027).',
  ],
  sections: [
    {
      id: 'ff7rb-01-nibelheim',
      number: '1',
      title: 'A história de Nibelheim: o passado de Cloud e Sephiroth',
      paragraphs: [
        'Logo no início da jornada fora de Midgar, Cloud relata aos companheiros o que teria acontecido cinco anos antes em Nibelheim, sua cidade natal e a de Tifa.',
        'Segundo sua lembrança, ele e Sephiroth foram enviados em uma missão da Shinra para investigar problemas no reator local, guiados por Tifa. Ao descobrir documentos sobre os experimentos com Jenova nas instalações da empresa, Sephiroth perdeu a razão, voltou-se contra a humanidade e incendiou toda a vila.',
        'Entretanto, detalhes da narrativa de Cloud soam incompletos ou contraditórios para quem estava lá. Tifa ouve a história em silêncio, desconfortável, pois suas próprias memórias daquele dia não batem exatamente com o que Cloud descreve.',
      ],
      subsections: [
        {
          title: 'Por que esse flashback é tão importante?',
          paragraphs: [
            'O episódio de Nibelheim é o ponto de origem do conflito entre Cloud e Sephiroth. Ele estabelece que a ligação entre os dois envolve não apenas uma antiga tragédia pessoal, mas também Jenova, os experimentos secretos da Shinra e a fragilidade da mente de Cloud.',
          ],
        },
      ],
    },
    {
      id: 'ff7rb-02-jornada-gaia',
      number: '2',
      title: 'A jornada pelo mundo e a perseguição a Sephiroth',
      paragraphs: [
        'O grupo atravessa diferentes regiões de Gaia — passando pelas Planícies, Junon, Costa del Sol, Corel e Cosmo Canyon — seguindo os rastros de Sephiroth e das figuras encapuzadas de preto, antigas vítimas de experimentos com células de Jenova que vagam pelo mundo atraídas pela chamada Reunião.',
        'A viagem amplia o peso emocional da equipe e expõe as feridas pessoais de cada aliado diante da destruição causada pela Shinra.',
      ],
      subsections: [
        {
          title: 'Barret e o passado de Corel',
          paragraphs: [
            'Em Corel, Barret precisa encarar a culpa que carrega por ter apoiado a construção de um reator mako na região, decisão que acabou levando à destruição de sua antiga comunidade e ao rompimento trágico com seu passado.',
          ],
        },
        {
          title: 'Red XIII e Cosmo Canyon',
          paragraphs: [
            'Ao chegar a Cosmo Canyon, Red XIII revela um lado muito mais jovem e vulnerável do que demonstrava até então. O local também aprofunda o entendimento do grupo sobre o Fluxo da Vida e sobre como o planeta preserva as memórias de tudo o que viveu.',
          ],
        },
        {
          title: 'Novos aliados na equipe',
          paragraphs: [
            'Ao longo do caminho, novos personagens se juntam à causa: Yuffie Kisaragi, uma ninja enérgica de Wutai em busca de matérias poderosas para enfrentar a Shinra, e Cait Sith, um aliado carismático que esconde ligações diretas com a corporação.',
          ],
        },
      ],
    },
    {
      id: 'ff7rb-03-zack-fair',
      number: '3',
      title: 'Zack Fair: o homem que deveria estar morto',
      hasSpoiler: true,
      paragraphs: [
        'Em paralelo à jornada de Cloud, Rebirth intercala cenas protagonizadas por Zack Fair em outra realidade, na qual ele sobreviveu ao ataque da Shinra e conseguiu levar um Cloud catatônico de volta a Midgar.',
        'Nesse mundo em crise — marcado por céus rasgados por uma fenda gigantesca e pela sensação de fim iminente — Zack luta desesperadamente para salvar tanto Cloud quanto Aerith, que também se encontra desacordada.',
      ],
      subsections: [
        {
          title: 'São universos paralelos?',
          paragraphs: [
            'O jogo dá pistas visuais claras, como diferentes versões do cachorro mascote Stamp, de que existem múltiplos mundos ou realidades possíveis coexistindo dentro do ciclo do planeta.',
            'Mais adiante, Sephiroth explica que o planeta abriga diversos mundos nascidos de desejos, escolhas e ramificações do destino — alguns efêmeros e fadados a desaparecer, outros capazes de se cruzar em momentos decisivos.',
          ],
        },
        {
          title: 'O papel de Zack',
          paragraphs: [
            'Zack representa uma possibilidade alternativa para a história de Cloud e para o próprio destino de Gaia. No clímax de Rebirth, as barreiras entre essas realidades se rompem por instantes, permitindo que Zack lute ao lado de Cloud antes que seu destino volte a ficar em aberto para o capítulo final.',
          ],
        },
      ],
    },
    {
      id: 'ff7rb-04-memorias-cloud',
      number: '4',
      title: 'Tifa descobre que as memórias de Cloud não são confiáveis',
      hasSpoiler: true,
      paragraphs: [
        'Em Gongaga, o estado mental de Cloud piora drasticamente sob a influência de Sephiroth, culminando em um acidente que faz Tifa cair diretamente no Fluxo da Vida.',
        'Durante essa experiência, Tifa confronta lembranças profundas e percebe com clareza que os relatos de Cloud sobre Nibelheim não correspondem ao que realmente aconteceu. Mesmo abalada, ela hesita em confrontá-lo diretamente, temendo despedaçar a mente já fragilizada do amigo.',
      ],
      subsections: [
        {
          title: 'O que aconteceu em Nibelheim de verdade?',
          paragraphs: [
            'À luz da história clássica de Final Fantasy VII, a verdade que Rebirth vai preparando é devastadora: Cloud nunca foi um SOLDIER de Primeira Classe. Na missão de Nibelheim, ele era apenas um soldado comum da infantaria da Shinra que escondia o rosto atrás do capacete por vergonha de não ter realizado seu sonho.',
            'Quem ocupava o posto de SOLDIER de Primeira Classe ao lado de Sephiroth era Zack Fair. Após os experimentos conduzidos por Hojo e a exposição às células de Jenova, o trauma misturou as vivências reais de Cloud com as memórias e a postura de Zack.',
            'Cloud não está mentindo por malícia: ele acredita sinceramente em um passado distorcido que sua própria mente construiu para sobreviver.',
          ],
          emphasis: 'Essa fratura na identidade de Cloud é exatamente a brecha que Sephiroth explora para controlá-lo.',
        },
      ],
    },
    {
      id: 'ff7rb-05-templo-dos-antigos',
      number: '5',
      title: 'O Templo dos Antigos e a Matéria Negra',
      hasSpoiler: true,
      paragraphs: [
        'A busca leva o grupo ao Templo dos Antigos, uma ruína sagrada ligada à história dos Cetra e ao conflito ancestral contra Jenova. Lá dentro está escondida a Matéria Negra, um artefato capaz de invocar o Meteoro — uma catástrofe colossal que Sephiroth pretende usar para ferir o planeta e assumir o controle absoluto do Fluxo da Vida.',
        'Em oposição à Matéria Negra existe a magia Sagrado (Holy), ligada à Matéria Branca de Aerith, a única força capaz de deter o Meteoro.',
      ],
      subsections: [
        {
          title: 'A Matéria Branca de Aerith',
          paragraphs: [
            'Ao longo de Rebirth, descobre-se que a Matéria Branca da Aerith principal perdeu seu brilho e suas memórias devido à interferência dos Sussurros e das alterações no destino.',
            'Em um encontro através de outra realidade, uma versão alternativa de Aerith entrega a Cloud uma Matéria Branca ainda carregada, pedindo que ele a devolva à Aerith de seu mundo para que ela possa cumprir seu papel.',
          ],
        },
      ],
    },
    {
      id: 'ff7rb-06-cidade-esquecida',
      number: '6',
      title: 'A Cidade Esquecida: o destino de Aerith',
      hasSpoiler: true,
      paragraphs: [
        'Determinada a impedir os planos de Sephiroth, Aerith segue sozinha até a Cidade Esquecida para rezar e invocar o poder de Sagrado. Cloud e o restante da equipe correm atrás dela na tentativa de protegê-la.',
        'No altar, enquanto Aerith ora, Sephiroth desce do alto para desferir o golpe fatal. Em um instante eletrizante, Cloud parece conseguir desviar a lâmina e salvá-la — mas a cena imediatamente pisca entre duas imagens contraditórias: em uma, Aerith sobrevive; na outra, ela cai mortalmente ferida no chão.',
      ],
      subsections: [
        {
          title: 'Aerith morreu?',
          paragraphs: [
            'Na realidade principal, sim: Aerith é morta por Sephiroth. Tifa, Barret, Red XIII e Yuffie vivem o luto de forma inequívoca e choram a perda da companheira.',
            'Cloud, porém, continua enxergando e conversando com Aerith como se ela ainda estivesse ali. O jogo mantém deliberadamente a ambiguidade sobre se isso se trata de uma conexão com outro mundo, de uma manifestação do Fluxo da Vida ou da recusa de Cloud em aceitar a perda.',
          ],
        },
        {
          title: 'A despedida',
          paragraphs: [
            'A sequência é intencionalmente fragmentada para refletir tanto o colapso emocional de Cloud quanto a instabilidade entre as realidades. Como os mundos alternativos existem de fato na narrativa, o final não permite reduzir tudo simplesmente a uma alucinação comum.',
          ],
        },
      ],
    },
    {
      id: 'ff7rb-07-batalha-final',
      number: '7',
      title: 'A batalha final contra Sephiroth',
      hasSpoiler: true,
      paragraphs: [
        'Após a tragédia no altar, o grupo enfrenta Jenova em meio ao luto e, em seguida, encara sucessivas formas de Sephiroth enquanto as fronteiras entre os mundos se partem.',
        'Durante o confronto decisivo, Zack consegue cruzar brevemente as dimensões para lutar ombro a ombro com Cloud. Na etapa final da batalha, a própria Aerith também aparece para ajudar Cloud a enfrentar Sephiroth. Mesmo repelido, o vilão não é derrotado definitivamente e recua deixando claro que seu plano continua em andamento.',
      ],
      subsections: [
        {
          title: 'O que Sephiroth realmente quer?',
          paragraphs: [
            'O objetivo de Sephiroth vai além de destruir um único mundo: ele busca a convergência de todas as realidades possíveis ligadas ao planeta — uma grande Reunião cósmica capaz de fazê-lo superar os limites da morte e do tempo. Para chegar lá, ele continua manipulando a mente fraturada de Cloud e a ligação dele com Jenova.',
          ],
        },
      ],
    },
    {
      id: 'ff7rb-08-final-explicado',
      number: '8',
      title: 'O final de Rebirth: o que realmente aconteceu?',
      hasSpoiler: true,
      paragraphs: [
        'Mesmo cercado de mistérios preparados para a Parte 3, o encerramento de Rebirth estabelece cinco pontos concretos que definem o estado dos personagens ao fim do jogo:',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'A morte de Aerith na realidade principal',
          description: 'Para Tifa, Barret, Red XIII e Yuffie, Aerith morreu na Cidade Esquecida. Apenas Cloud age como se ela continuasse viva ao seu lado.',
        },
        {
          step: 2,
          title: 'Zack segue vivo em outra realidade',
          description: 'Depois de lutar ao lado de Cloud, Zack desperta novamente em outra camada da realidade, com seu destino ainda em aberto.',
        },
        {
          step: 3,
          title: 'Cloud guarda a Matéria Negra',
          description: 'Cloud mantém consigo a Matéria Negra sem revelar tudo aos amigos, sugerindo que a influência de Sephiroth sobre ele continua perigosamente ativa.',
        },
        {
          step: 4,
          title: 'A fenda no céu que só Cloud vê',
          description: 'Enquanto o grupo parte em direção ao norte no Tiny Bronco, Cloud olha para cima e enxerga uma enorme rachadura rasgando o céu — algo invisível para todos os outros companheiros.',
        },
        {
          step: 5,
          title: 'A despedida de Aerith',
          description: 'Aerith se despede de Cloud afirmando que permanecerá ali para continuar rezando e deter o Meteoro. O jogo se encerra com a frase: "No Promises Await at Journey’s End".',
        },
      ],
    },
    {
      id: 'ff7rb-09-personagens',
      number: '9',
      title: 'Os personagens mais importantes',
      cards: [
        {
          title: 'Cloud Strife',
          subtitle: 'O herói de mente fraturada',
          paragraphs: [
            'Protagonista cuja identidade distorcida e ligação com Jenova o tornam ao mesmo tempo a maior esperança do grupo e o principal alvo da manipulação de Sephiroth.',
          ],
        },
        {
          title: 'Aerith Gainsborough',
          subtitle: 'A guardiã do planeta',
          paragraphs: [
            'Última Cetra, carrega o peso de proteger o Fluxo da Vida e enfrentar o próprio destino na Cidade Esquecida.',
          ],
        },
        {
          title: 'Tifa Lockhart',
          subtitle: 'A âncora de Cloud',
          paragraphs: [
            'Peça essencial para que Cloud encare a verdade sobre Nibelheim e recupere quem realmente é.',
          ],
        },
        {
          title: 'Barret Wallace',
          subtitle: 'O pilar da equipe',
          paragraphs: [
            'Enfrenta os fantasmas de Corel enquanto mantém o grupo unido diante das perdas e da ameaça crescente.',
          ],
        },
        {
          title: 'Sephiroth',
          subtitle: 'O arquiteto da convergência',
          paragraphs: [
            'Busca unir os múltiplos mundos do planeta sob seu domínio, explorando a dor e a confusão de Cloud a cada passo.',
          ],
        },
        {
          title: 'Zack Fair',
          subtitle: 'O elo entre realidades',
          paragraphs: [
            'Sobrevivente em outro mundo, cuja existência desafia as regras do destino e guarda parte da chave sobre o passado de Cloud.',
          ],
        },
        {
          title: 'Red XIII',
          subtitle: 'O guardião de Cosmo Canyon',
          paragraphs: [
            'Revela sua verdadeira natureza e aprofunda o papel espiritual do Fluxo da Vida na trama.',
          ],
        },
        {
          title: 'Yuffie Kisaragi',
          subtitle: 'A ninja de Wutai',
          paragraphs: [
            'Aliada vibrante e determinada que traz leveza ao grupo enquanto carrega a causa de sua terra natal contra a Shinra.',
          ],
        },
      ],
    },
    {
      id: 'ff7rb-10-parte-3-significado',
      number: '10',
      title: 'Significado e o que fica para a Parte 3 (Revelation)',
      hasSpoiler: true,
      paragraphs: [
        'A trilogia se desenha em três grandes atos emocionais: Remake é sobre desafiar o destino; Rebirth é sobre enfrentar a perda; e a Parte 3 — oficialmente anunciada como Final Fantasy VII: Revelation, prevista para a primavera de 2027 — terá a missão de escolher o futuro.',
        'Rebirth termina deixando cinco grandes perguntas abertas para o desfecho da saga:',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'Aerith',
          description: 'Ela realmente permanece salva em outro mundo, ou sua presença ao lado de Cloud é apenas uma despedida através do Fluxo da Vida?',
        },
        {
          step: 2,
          title: 'Zack',
          description: 'Qual será o papel definitivo de Zack quando as realidades voltarem a se cruzar?',
        },
        {
          step: 3,
          title: 'Cloud',
          description: 'Como ele reagirá quando descobrir toda a verdade sobre Nibelheim, sobre Zack e sobre a morte de Aerith?',
        },
        {
          step: 4,
          title: 'Sephiroth',
          description: 'O grupo conseguirá impedir a convergência dos mundos e a invocação do Meteoro?',
        },
        {
          step: 5,
          title: 'O destino do planeta',
          description: 'Com o destino livre das amarras dos Sussurros, Gaia alcançará um futuro verdadeiramente novo?',
        },
      ],
      callout: {
        label: 'A pergunta central de Rebirth',
        text: 'Será que mudar o destino significa realmente salvar quem amamos — ou será que precisamos aprender a enfrentar a perda para conseguir seguir em frente?',
      },
    },
  ],
};
