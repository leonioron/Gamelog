import { GameStory } from '../../types';

export const LIES_OF_P_GAME_ID = 'lies-of-p';

export const LIES_OF_P_STORY: GameStory = {
  gameId: LIES_OF_P_GAME_ID,
  title: 'Lies of P — A história completa e DLC Overture',
  subtitle: 'A queda de Krat, Geppetto e Carlo, os três finais, a cena pós-créditos de Dorothy e o resumo completo da prequela Overture',
  updatedAt: '2026-12-11',
  intro: [
    'Lançado em 2023 pela NEOWIZ e Round8 Studio, Lies of P reimagina o conto clássico de Pinóquio em um Action RPG / Soulslike de fantasia sombria ambientado na cidade de Krat, inspirada na Belle Époque europeia.',
    'Abaixo está o guia completo de todo o enredo: a queda de Krat, os personagens centrais, os dez arcos da campanha principal, os três finais explicados, o gancho pós-créditos para o futuro da franquia e a história completa da expansão Lies of P: Overture (2025).',
  ],
  sections: [
    {
      id: 'lop-01-mundo',
      number: '1',
      title: 'O mundo de Lies of P: Krat em colapso',
      paragraphs: [
        'Krat já foi a joia do progresso tecnológico graças à descoberta do Ergo e à criação de títeres (autômatos) que serviam a população em todas as tarefas cotidianas. Quando P desperta, porém, a cidade está mergulhada no caos por três crises profundamente interligadas:',
      ],
      cards: [
        {
          title: 'O Frenesi dos Títeres',
          subtitle: 'A rebelião mecânica',
          paragraphs: [
            'De repente, os títeres — teoricamente impedidos de ferir humanos pelo Grande Pacto — iniciaram um massacre brutal contra os moradores de Krat.',
          ],
        },
        {
          title: 'O Ergo',
          subtitle: 'Energia feita de almas e memórias',
          paragraphs: [
            'Substância azulada extraída sob a cidade que alimenta toda a tecnologia de Krat. Muito além de combustível, o Ergo cristaliza memórias, consciência e essência humana.',
          ],
        },
        {
          title: 'A Doença da Petrificação',
          subtitle: 'A praga ligada aos alquimistas',
          paragraphs: [
            'Enfermidade terrível que transforma corpos humanos em pedra e monstros deformados (Carcaças), agravada pelos experimentos antiéticos da ordem dos Alquimistas.',
          ],
        },
      ],
    },
    {
      id: 'lop-02-personagens',
      number: '2',
      title: 'Os personagens mais importantes',
      cards: [
        {
          title: 'P (o Títere de Geppetto)',
          subtitle: 'O protagonista capaz de mentir',
          paragraphs: [
            'Obra-prima mecânica de Geppetto. Diferente dos demais títeres presos ao Grande Pacto, P pode mentir, demonstrar compaixão e despertar uma humanidade própria através de suas escolhas.',
          ],
        },
        {
          title: 'Geppetto',
          subtitle: 'O criador e pai em luto',
          paragraphs: [
            'Lendário mestre dos títeres que parece guiar P como um pai amoroso, mas esconde uma obsessão sombria em ressuscitar seu filho humano falecido, Carlo.',
          ],
        },
        {
          title: 'Sophia Monad',
          subtitle: 'A guia das borboletas azuis',
          paragraphs: [
            'Ouvinte capaz de manipular o Ergo e o tempo. Sua projeção guia P no Hotel Krat enquanto seu corpo verdadeiro sofre aprisionado pelos alquimistas na Abadia de Arche.',
          ],
        },
        {
          title: 'Romeo (Rei dos Títeres)',
          subtitle: 'O falso vilão trágico',
          paragraphs: [
            'Líder aparente dos títeres no Teatro Estella. Na verdade, carrega a consciência do melhor amigo de infância de Carlo e tentava deter a Doença da Petrificação e os planos dos alquimistas.',
          ],
        },
        {
          title: 'Simon Manus & Laxasia',
          subtitle: 'O líder dos alquimistas e sua protetora',
          paragraphs: [
            'Simon Manus comanda os Alquimistas buscando alcançar a divindade através do Ergo e da Mão de Deus; Laxasia, a Completa, é seu experimento mais poderoso e devoto.',
          ],
        },
        {
          title: 'Aliados do Hotel Krat',
          subtitle: 'Antonia, Venigni, Eugénie e Gemini',
          paragraphs: [
            'Sobreviventes que formam o coração emocional de Krat: a elegante proprietária Antonia, o inventor Lorenzini Venigni, a armeira Eugénie e o grilo-lanterna Gemini.',
          ],
        },
      ],
    },
    {
      id: 'lop-03-campanha-parte-1',
      number: '3',
      title: 'A história do jogo principal — Parte 1 (Despertar ao Teatro Estella)',
      hasSpoiler: true,
      subsections: [
        {
          title: '1. O despertar na estação ferroviária',
          paragraphs: [
            'Guiado por borboletas azuis de Sophia e acompanhado por Gemini, P desperta em um vagão abandonado e atravessa a estação central enfrentando títeres enlouquecidos até encontrar refúgio.',
          ],
        },
        {
          title: '2. O Hotel Krat e os sobreviventes',
          paragraphs: [
            'Para entrar no Hotel Krat — local seguro protegido contra títeres hostis — P precisa dizer sua primeira mentira: afirmar que é humano. Lá dentro conhece Antonia, Eugénie e Sophia, e parte para resgatar Geppetto.',
          ],
        },
        {
          title: '3. A verdade sobre o Frenesi e o Grande Pacto',
          paragraphs: [
            'Ao salvar o industrial Lorenzini Venigni na fábrica de títeres, P investiga como as máquinas conseguiram violar o Grande Pacto. Mais tarde descobre-se a "Lei Zero": todo títere deve obediência absoluta ao seu criador, Geppetto.',
          ],
        },
        {
          title: '4. Romeo, o Rei dos Títeres',
          paragraphs: [
            'Acreditando que o Rei dos Títeres coordena o massacre, P invade o Teatro Estella e o destrói em uma batalha intensa. Só depois, ao decifrar a mensagem oculta de Romeo, revela-se a tragédia: Romeo era o antigo amigo humano de Carlo, transformado em títere, que na verdade tentava avisar P sobre Geppetto e combater a praga das Carcaças.',
          ],
        },
        {
          title: '5. O passado de Geppetto e o propósito de P',
          paragraphs: [
            'Fica claro que P foi moldado à imagem exata de Carlo, o filho morto de Geppetto. O coração mecânico dentro de P — o P-Organ — foi projetado para acumular Ergo e memórias emocionais suficientes para reviver Carlo em um novo corpo.',
          ],
        },
      ],
    },
    {
      id: 'lop-04-campanha-parte-2',
      number: '4',
      title: 'A história do jogo principal — Parte 2 (Os Alquimistas e o Abismo)',
      hasSpoiler: true,
      subsections: [
        {
          title: '6. A Doença da Petrificação e Simon Manus',
          paragraphs: [
            'As investigações expõem a ligação direta entre os Alquimistas e a praga que consome Krat. Simon Manus manipula a doença e coleta enormes quantidades de Ergo para atingir um estado de transcendência divina usando a relíquia chamada Mão de Deus.',
          ],
        },
        {
          title: '7. A queda de Krat e a Irmandade do Coelho Negro',
          paragraphs: [
            'Enquanto enfrenta os Espreitadores e a implacável Irmandade do Coelho Negro — que chega a invadir o Hotel Krat e sequestrar Geppetto —, cada mentira compassiva dita por P para aliviar a dor das pessoas faz seu coração bater mais forte, despertando emoções humanas genuínas.',
          ],
        },
        {
          title: '8. Sophia e a natureza da humanidade',
          paragraphs: [
            'Ao alcançar a Ilha dos Alquimistas e a Abadia de Arche, P encontra o corpo real de Sophia preso e torturado como fonte de Ergo. Ela implora que P encerre seu sofrimento. A escolha moral entre conceder-lhe paz — absorvendo seu Ergo com compaixão — ou deixá-la sofrendo é decisiva para a humanidade de P.',
          ],
        },
        {
          title: '9. A Abadia de Arche: Laxasia e Simon Manus',
          paragraphs: [
            'P derrota a formidável Laxasia na ponte da abadia e confronta Simon Manus no topo da torre, quando este já fundiu a Mão de Deus ao próprio corpo. Derrotado, Simon alerta P de que Geppetto também sempre o manipulou.',
          ],
        },
        {
          title: '10. A verdade final sob o Abismo',
          paragraphs: [
            'Descendo à câmara secreta sob a abadia (Under the Abyss), P encontra Geppetto diante de uma caixa metálica contendo o Títere Sem Nome — o corpo reanimado de Carlo. Geppetto revela ter sido o verdadeiro responsável pelo Frenesi dos Títeres para reunir Ergo suficiente e exige que P lhe entregue seu coração (P-Organ) para completar a ressurreição do filho.',
          ],
        },
      ],
    },
    {
      id: 'lop-05-tres-finais',
      number: '5',
      title: 'Os três finais de Lies of P',
      hasSpoiler: true,
      cards: [
        {
          title: '1. Real Boy: They All Lived Happily Ever After',
          subtitle: 'Entregar o coração a Geppetto',
          paragraphs: [
            'P obedece ao criador e entrega seu P-Organ. Geppetto transfere o coração para o corpo de Carlo, "ressuscitando" o filho — que imediatamente massacra todos os sobreviventes do Hotel Krat e os substitui por cópias mecânicas obedientes, selando o desfecho mais sombrio do jogo.',
          ],
        },
        {
          title: '2. Free from the Puppet String',
          subtitle: 'Recusar o coração sem humanidade plena',
          paragraphs: [
            'P recusa entregar o coração e enfrenta o Títere Sem Nome em um duelo feroz. Geppetto acaba se jogando na frente de um golpe fatal para proteger o coração de Carlo e morre chamando P apenas de um títere inútil, sem reconhecer sua identidade própria.',
          ],
        },
        {
          title: '3. Rise of P',
          subtitle: 'Humanidade alta + conceder paz a Sophia + recusar o coração',
          paragraphs: [
            'P derrota o Títere Sem Nome e Geppetto se sacrifica para salvá-lo. Diante da lágrima genuína que escorre pelo rosto de P, Geppetto finalmente chora, pede perdão e reconhece o filho diante de si.',
            'Depois da batalha, P utiliza o Ergo preservado para devolver Sophia à vida em um novo corpo de marionete — encerrando a jornada como um ser verdadeiramente humano.',
          ],
          highlightLabel: 'Final verdadeiro / mais coerente',
          highlightText: 'Consolida o tema central da obra: a humanidade nasce da empatia e da escolha livre.',
        },
      ],
    },
    {
      id: 'lop-06-pos-creditos',
      number: '6',
      title: 'A cena pós-créditos — Dorothy e o futuro da franquia',
      hasSpoiler: true,
      paragraphs: [
        'Após os créditos, o misterioso comerciante Giangio revela sua verdadeira identidade: Philippus Paracelsus, membro de uma organização secreta que observava o "experimento de Krat" e a busca pela imortalidade ligada à Mão de Deus.',
        'Em uma conversa sobre outros seres especiais espalhados pelo mundo, ele menciona a próxima "chave" que procuram: Dorothy. A câmera então mostra uma garota caminhando pelos telhados de Krat e batendo os calcanhares de seus sapatos vermelhos três vezes — uma referência direta a O Mágico de Oz e ao universo expandido planejado pela franquia.',
      ],
    },
    {
      id: 'lop-07-dlc-overture',
      number: '7',
      title: 'Lies of P: Overture — a história completa da DLC',
      hasSpoiler: true,
      paragraphs: [
        'Lançada em 6 de junho de 2025, a expansão Lies of P: Overture funciona como uma prequela ambientada nos últimos dias de esplendor de Krat, pouco antes de o Frenesi dos Títeres destruir a cidade.',
      ],
      subsections: [
        {
          title: '1. Viagem ao passado',
          paragraphs: [
            'Ativando um artefato misterioso ligado ao Ergo, P é transportado para o passado de Krat, testemunhando a cidade antes da ruína completa e encontrando figuras decisivas que antes eram citadas apenas em cartas e memórias.',
          ],
        },
        {
          title: '2. Lea, a Espreitadora Lendária',
          paragraphs: [
            'No centro emocional da expansão está Lea, a Espreitadora Lendária — espadachim extraordinária ligada diretamente a Romeo, a Carlo e à família de Geppetto. Sua jornada humaniza os Espreitadores e mostra os sacrifícios feitos para tentar conter a tragédia antes que ela explodisse.',
          ],
        },
        {
          title: '3. O Zoológico de Krat e as tragédias familiares',
          paragraphs: [
            'A investigação atravessa cenários inéditos como o Zoológico de Krat, expondo o isolamento dos infectados e experimentos sem qualquer limite ético. A história aprofunda os laços entre Carlo, Romeo e Camille (a mãe de Carlo), revelando as feridas familiares que levaram Geppetto à obsessão.',
          ],
        },
        {
          title: '4. Markiona, os Alquimistas e Arlecchino',
          paragraphs: [
            'Overture detalha disputas internas entre os Alquimistas — destacando a ameaçadora Markiona — e apresenta o passado violento de Arlecchino, o famoso assassino em série das charadas do jogo base, conectando peças soltas de toda a mitologia de Krat.',
          ],
        },
        {
          title: '5. O significado de Overture',
          paragraphs: [
            'Sem criar um quarto final artificial para a campanha principal, Overture aprofunda tragicamente o significado de cada personagem já conhecido, tornando o reencontro com Romeo, Geppetto e os segredos de Krat muito mais doloroso e completo.',
          ],
        },
      ],
    },
    {
      id: 'lop-08-temas-ordem',
      number: '8',
      title: 'Temas profundos e ordem recomendada',
      paragraphs: [
        'Quatro grandes pilares sustentam toda a narrativa de Lies of P: a mentira compassiva (quando mentir nasce do cuidado para aliviar a dor do outro), a humanidade construída pelas escolhas, o amor paterno distorcido em obsessão destrutiva e os perigos do progresso científico sem limites éticos.',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'Campanha principal de Lies of P',
          description: 'Viva a jornada de P do despertar na estação até o desfecho sob o Abismo e os três finais.',
        },
        {
          step: 2,
          title: 'DLC Lies of P: Overture',
          description: 'Volte ao passado de Krat para conhecer Lea, o Zoológico de Krat, Carlo, Romeo, Camille, Markiona e Arlecchino.',
        },
        {
          step: 3,
          title: 'Cena pós-créditos (Paracelsus e Dorothy)',
          description: 'Conecte o experimento de Krat ao universo maior da franquia e à chegada de Dorothy.',
        },
      ],
      callout: {
        label: 'Conclusão',
        text: 'Mais do que perguntar se um títere pode virar um garoto de verdade, Lies of P pergunta se alguém pode se tornar verdadeiramente humano sem ter o direito de escolher o próprio destino.',
      },
    },
  ],
};
