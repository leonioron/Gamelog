import { GameStory } from '../../types';

export const RE_VILLAGE_GAME_ID = 'resident-evil-village';

export const RE_VILLAGE_STORY: GameStory = {
  gameId: RE_VILLAGE_GAME_ID,
  title: 'Resident Evil Village — A história completa',
  subtitle: 'O sequestro de Rose, os quatro lordes, Mãe Miranda, a verdade sobre Ethan e o epílogo Shadows of Rose',
  updatedAt: '2026-12-11',
  intro: [
    'Resident Evil Village continua diretamente a história de Ethan Winters três anos depois dos acontecimentos na Louisiana. Agora pai de família vivendo escondido na Europa, Ethan vê sua paz ruir em uma única noite e precisa atravessar uma vila isolada e brutal para resgatar sua filha, Rosemary.',
    'Ao enfrentar os quatro lordes e Mãe Miranda, Ethan descobre não apenas a verdadeira origem do fungo que deu vida a Eveline, mas também o segredo devastador sobre a natureza do próprio corpo.',
  ],
  sections: [
    {
      id: 'rev-01-chegada-rose',
      number: '1',
      title: 'Ethan, Mia e a chegada de Rose',
      paragraphs: [
        'Três anos depois dos acontecimentos na Louisiana, em fevereiro de 2021, Ethan e Mia vivem escondidos na Europa sob novas identidades. O casal teve uma filha: Rosemary Winters, chamada de Rose. Chris Redfield ajudou a organizar a mudança para protegê-los de novas ameaças biológicas.',
        'A família tenta levar uma vida normal. Ethan aprendeu a lidar melhor com armas e situações de perigo, enquanto Mia procura deixar os horrores do passado para trás.',
        'Certa noite, tudo desmorona. Chris e sua equipe invadem a residência, atiram na mulher que Ethan acredita ser Mia e levam Ethan e Rose. Durante o transporte, Ethan fica inconsciente; ao despertar entre os destroços do veículo perto de uma floresta coberta de neve, percebe que a filha desapareceu.',
        'Seguindo rastros pela região, ele chega a uma vila isolada cercada por montanhas e tomada por criaturas que atacam os moradores.',
      ],
      subsections: [
        {
          title: 'Quem levou Rose?',
          paragraphs: [
            'A vila é governada por uma figura reverenciada pelos habitantes como uma divindade: Mãe Miranda. Ela sequestrou Rose porque acredita que a bebê pode ajudá-la a trazer de volta sua própria filha, Eva, morta mais de um século antes.',
            'Para preparar o ritual, Miranda dividiu o corpo de Rose em quatro partes, armazenadas em recipientes especiais, confiando cada uma delas a um dos quatro lordes da vila. Ethan precisa recuperar todos os recipientes para salvar a filha.',
          ],
        },
      ],
    },
    {
      id: 'rev-02-quatro-lordes',
      number: '2',
      title: 'Os quatro lordes da vila',
      hasSpoiler: true,
      paragraphs: [
        'Os quatro lordes são figuras poderosas que servem a Mãe Miranda, embora alguns guardem ressentimentos profundos e planos próprios. Cada um representa uma forma distinta de deformação causada pelos experimentos de Miranda: força física, manipulação psicológica, sofrimento corporal e poder tecnológico.',
      ],
      cards: [
        {
          title: '1. Alcina Dimitrescu — o castelo',
          subtitle: 'Força física e aristocracia sombria',
          paragraphs: [
            'Uma mulher gigantesca com características semelhantes às de um vampiro, que vive em um castelo com suas três filhas: Bela, Cassandra e Daniela.',
            'Ethan invade a propriedade para recuperar uma das partes de Rose. Depois de enfrentar as filhas e a própria Dimitrescu, ele a derrota após ela sofrer uma transformação monstruosa.',
          ],
        },
        {
          title: '2. Donna Beneviento — a casa das bonecas',
          subtitle: 'Manipulação psicológica',
          paragraphs: [
            'Uma mulher reclusa que controla bonecas e utiliza substâncias capazes de provocar alucinações intensas.',
            'Sua mansão protagoniza uma das passagens mais perturbadoras do jogo: sem suas armas, Ethan precisa escapar de um pesadelo psicológico no qual não consegue distinguir o que é real.',
          ],
        },
        {
          title: '3. Salvatore Moreau — o reservatório',
          subtitle: 'Sofrimento corporal',
          paragraphs: [
            'Um homem profundamente inseguro, deformado por experimentos e desesperado pela aprovação de Miranda.',
            'Ele se transforma em uma criatura aquática gigantesca, obrigando Ethan a sobreviver ao confronto no reservatório para recuperar outra parte de Rose.',
          ],
        },
        {
          title: '4. Karl Heisenberg — a fábrica',
          subtitle: 'Poder tecnológico e rebeldia',
          paragraphs: [
            'Um engenheiro capaz de controlar metais por meio de seus poderes. Diferentemente dos outros lordes, Heisenberg deseja derrubar Miranda e propõe uma aliança a Ethan.',
            'Porém, seu plano exige usar Rose como arma contra a própria criadora. Ethan recusa imediatamente, pois não aceita sacrificar a filha em troca de vingança.',
          ],
        },
      ],
      closingParagraphs: [
        'Ethan derrota os quatro lordes, recupera as partes de Rose e descobre que a vila está no centro de uma conspiração muito mais antiga do que imaginava.',
      ],
    },
    {
      id: 'rev-03-mae-miranda',
      number: '3',
      title: 'A verdade sobre Mãe Miranda',
      hasSpoiler: true,
      paragraphs: [
        'Aos poucos, Ethan descobre que Miranda não é uma deusa: trata-se de uma cientista que vive há mais de cem anos graças ao contato com um organismo gigantesco chamado Megamiceto (Megamycete).',
        'Em 1919, Miranda perdeu a filha, Eva, durante a pandemia de gripe espanhola. Consumida pelo luto, encontrou o organismo nas cavernas sob a vila e descobriu que ele podia armazenar memórias e influenciar seres vivos.',
        'Miranda passou décadas conduzindo experimentos nos moradores locais em busca de um hospedeiro perfeito para ressuscitar Eva. Os quatro lordes nasceram desses testes, mas nenhum deles era um recipiente ideal. Quando soube da existência de Rose, Miranda percebeu que a menina — filha de pais afetados pelo fungo em Resident Evil 7 — havia herdado características biológicas extraordinárias e seria o corpo perfeito.',
      ],
      subsections: [
        {
          title: 'O que aconteceu com Mia?',
          paragraphs: [
            'A mulher em quem Chris atirou no início de Village não era Mia: era Miranda disfarçada. Ela havia sequestrado a verdadeira Mia e assumido sua aparência para se aproximar de Rose.',
            'Chris tentou impedir o sequestro, mas Miranda sobreviveu ao ataque e fugiu com a criança para a vila. Mais tarde, Chris encontra a verdadeira Mia presa no laboratório de Miranda e a resgata — esclarecendo sua aparente traição desde o começo do jogo.',
          ],
        },
      ],
    },
    {
      id: 'rev-04-ethan-ja-estava-morto',
      number: '4',
      title: 'Ethan descobre que já estava morto',
      hasSpoiler: true,
      paragraphs: [
        'Depois de derrotar Heisenberg, Ethan finalmente fica cara a cara com Miranda. Ela o ataca brutalmente e arranca seu coração, aparentemente matando-o.',
        'Mas Ethan não morre imediatamente. Ele desperta em uma visão e reencontra Eveline, a menina que enfrentou na Louisiana. Ela revela uma verdade terrível: Ethan morreu no início de Resident Evil 7, quando Jack Baker o matou.',
        'O fungo que infectou os Baker reconstruiu o corpo de Ethan e manteve suas funções, permitindo que continuasse vivendo. Sua capacidade de suportar ferimentos extremos e até recolocar partes do corpo não era mera resistência humana — era resultado direto da infecção.',
        'Ethan não fazia ideia de que havia morrido; acreditava ter sobrevivido por pura determinação. A revelação transforma nossa visão sobre ele: não é um super-soldado nem uma arma planejada em laboratório, mas um homem comum que seguiu lutando pelo amor à esposa e à filha mesmo sem compreender a natureza do próprio corpo.',
      ],
      subsections: [
        {
          title: 'A origem do fungo',
          paragraphs: [
            'O Megamiceto de Miranda está diretamente ligado ao organismo que serviu de base para a criação de Eveline. A organização The Connections obteve amostras desse fungo para desenvolver armas biológicas, enquanto Miranda queria usá-lo para trazer Eva de volta.',
            'Assim, Resident Evil 7 e Village compartilham uma mesma raiz biológica: um organismo capaz de alterar corpos, controlar mentes e preservar memórias. O horror não nasceu na casa dos Baker — vinha de uma descoberta muito mais antiga.',
          ],
        },
      ],
    },
    {
      id: 'rev-05-sacrificio-epilogo',
      number: '5',
      title: 'O sacrifício de Ethan e o nascimento de um novo futuro',
      hasSpoiler: true,
      paragraphs: [
        'Mesmo sabendo de sua condição, Ethan se levanta e volta para enfrentar Miranda. Ele consegue derrotá-la e interrompe o ritual que pretendia usar o corpo de Rose para trazer Eva de volta. Rose é salva e Miranda finalmente morre.',
        'A vitória, porém, cobra seu preço: o Megamiceto entra em colapso e o corpo de Ethan, que dependia do fungo para continuar existindo, começa a se desfazer.',
        'Chris tenta evacuar Ethan e Rose, mas Ethan sabe que não sobreviverá. Ele entrega a filha a Chris, pede que a proteja e fica para trás para detonar os explosivos instalados no Megamiceto. A explosão destrói a fonte da infecção e encerra a ligação que mantinha Ethan vivo. Ele morre para salvar Rose e impedir que o pesadelo se repita.',
        'Chris escapa com a bebê, e Mia, resgatada do laboratório, reencontra a filha.',
      ],
      subsections: [
        {
          title: 'O epílogo e Shadows of Rose',
          paragraphs: [
            'Anos depois, Rose aparece adolescente visitando o túmulo do pai. Ela herdou habilidades extraordinárias ligadas ao fungo, o que a torna diferente de qualquer pessoa comum.',
            'A expansão Shadows of Rose aprofunda esse conflito dezesseis anos após Village: Rose entra na consciência do Megamiceto tentando encontrar uma forma de se livrar de seus poderes. Nesse mundo de memórias, enfrenta manifestações do passado — incluindo uma versão de Miranda — e encontra uma manifestação da consciência de Ethan, que a ajuda a aceitar quem ela é.',
          ],
          emphasis: 'A jornada de Ethan termina como começou: um pai lutando pela família, agora compreendendo o verdadeiro preço de salvar quem ama.',
        },
      ],
    },
    {
      id: 'rev-06-personagens',
      number: '6',
      title: 'Personagens centrais de Resident Evil Village',
      cards: [
        {
          title: 'Ethan Winters',
          subtitle: 'O pai que entregou tudo',
          paragraphs: [
            'Atravessa um inferno para resgatar Rose e aceita o sacrifício final ao descobrir que seu corpo era sustentado pelo fungo, destruindo o Megamiceto para garantir o futuro da filha.',
          ],
        },
        {
          title: 'Rosemary Winters',
          subtitle: 'A filha com dons extraordinários',
          paragraphs: [
            'Filha de Ethan e Mia, herdou capacidades ligadas ao fungo que a tornam o alvo do plano de ressurreição de Miranda e a razão do sacrifício de Ethan.',
          ],
        },
        {
          title: 'Mãe Miranda',
          subtitle: 'A mulher que não aceitou a perda',
          paragraphs: [
            'Cientista que passou mais de cem anos obcecada em trazer Eva de volta. Seu luto se converte em crueldade, gerando monstros, armas biológicas e sofrimento em larga escala.',
          ],
        },
        {
          title: 'Chris Redfield',
          subtitle: 'O veterano protetor',
          paragraphs: [
            'Especialista em bioterrorismo cujas ações iniciais parecem implacáveis, mas que na verdade luta para deter Miranda, resgatar Mia e proteger Rose.',
          ],
        },
      ],
    },
    {
      id: 'rev-07-significado-resumo',
      number: '7',
      title: 'Significado e resumo final',
      hasSpoiler: true,
      paragraphs: [
        'Em Resident Evil Village, ser pai significa proteger o futuro mesmo sabendo que você não fará parte dele. Quando Ethan descobre que seu tempo acabou, ainda escolhe salvar Rose. Seu sacrifício não elimina todo o mal do mundo, mas garante à filha a chance de crescer livre da sombra de Miranda.',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'O ataque e o sequestro',
          description: 'Miranda se disfarça de Mia, sequestra Rose e divide a bebê em quatro recipientes entregues aos lordes da vila.',
        },
        {
          step: 2,
          title: 'A queda dos quatro lordes',
          description: 'Ethan derrota Dimitrescu, Beneviento, Moreau e Heisenberg, recusando usar a filha como arma de vingança.',
        },
        {
          step: 3,
          title: 'A verdade sobre Miranda e Ethan',
          description: 'Descobre o papel do Megamiceto como origem do fungo de Eveline e aprende por meio de Eveline que já havia morrido na casa dos Baker.',
        },
        {
          step: 4,
          title: 'O sacrifício final',
          description: 'Derrota Miranda, entrega Rose a Chris e detona o Megamiceto, sacrificando a própria vida para que Mia e Rose tenham um futuro.',
        },
      ],
      callout: {
        label: 'O legado de Ethan',
        text: 'Resident Evil 7 é a história de um homem que se recusa a abandonar a esposa; Village é a história de um pai que entrega tudo para salvar a filha.',
      },
    },
  ],
};
