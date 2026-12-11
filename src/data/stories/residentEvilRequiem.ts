import { GameStory } from '../../types';

export const RE_REQUIEM_GAME_ID = 'resident-evil-requiem';

export const RE_REQUIEM_STORY: GameStory = {
  gameId: RE_REQUIEM_GAME_ID,
  title: 'Resident Evil Requiem — A história completa',
  subtitle: 'O retorno a Raccoon City com Grace Ashcroft e Leon S. Kennedy, a Síndrome de Raccoon City, Elpis e os finais explicados',
  updatedAt: '2026-12-11',
  intro: [
    'Resident Evil Requiem — o nono jogo principal da franquia, lançado em 27 de fevereiro de 2026 — desloca o foco da saga pessoal de Ethan Winters para retornar às origens da série e à tragédia de Raccoon City, trazendo Grace Ashcroft e Leon S. Kennedy como protagonistas.',
    'Vinte e oito anos após a destruição da cidade em 1998, sobreviventes começam a morrer de forma misteriosa, revelando que os segredos da Umbrella e as consequências dos experimentos biológicos nunca desapareceram de verdade.',
  ],
  sections: [
    {
      id: 'rer-01-28-anos-depois',
      number: '1',
      title: 'Vinte e oito anos depois da destruição de Raccoon City',
      paragraphs: [
        'A trama se passa em outubro de 2026, 28 anos após o ataque governamental que arrasou Raccoon City em 1998 para conter o surto viral. Embora a cidade tenha sido destruída, os segredos da Umbrella continuaram ativos nas sombras.',
        'A investigação começa com uma série de mortes misteriosas envolvendo sobreviventes do desastre de 1998. O caso conduz Grace Ashcroft ao Hotel Wrenwood — exatamente o local onde sua mãe, Alyssa Ashcroft, foi assassinada em 2018.',
        'Ao investigar o hotel, Grace encontra pistas deixadas pela mãe e acaba capturada por Victor Gideon, um antigo cientista ligado à Umbrella. Paralelamente, Leon S. Kennedy também acompanha o caso, segue o rastro de Gideon e percebe que as mortes podem estar ligadas a algo ocorrido em Raccoon City quase três décadas atrás.',
        'Desta vez, a ameaça não é apenas um novo surto: é a possibilidade de que os sobreviventes estejam pagando, décadas depois, pelo que sofreram durante a catástrofe original.',
      ],
      cards: [
        {
          title: 'Grace Ashcroft',
          subtitle: 'Analista do FBI',
          paragraphs: [
            'Inteligente e investigativa, mas sem a experiência de combate de veteranos como Leon. Sua busca por justiça pela morte da mãe a coloca no centro dos segredos finais de Oswell E. Spencer.',
          ],
        },
        {
          title: 'Leon S. Kennedy',
          subtitle: 'O sobrevivente veterano',
          paragraphs: [
            'Agente que escapou do desastre de Raccoon City em 1998 e dedicou décadas ao combate contra o bioterrorismo, agora forçado a enfrentar os fantasmas daquela noite.',
          ],
        },
      ],
    },
    {
      id: 'rer-02-rhodes-hill',
      number: '2',
      title: 'O Centro de Cuidados Rhodes Hill',
      hasSpoiler: true,
      paragraphs: [
        'Grace desperta amarrada dentro de uma instalação médica chamada Centro de Cuidados Rhodes Hill, ligada às pesquisas de Victor Gideon com vítimas infectadas por uma variante do vírus T.',
        'Ela consegue se soltar, mas passa a ser caçada por uma criatura gigantesca conhecida como a Garota. Sem o treinamento de campo de um soldado, Grace precisa depender de iluminação, furtividade e recursos escassos para sobreviver.',
        'Leon chega ao local enquanto o surto se espalha pelo prédio, combate os infectados e ajuda Grace, mas os dois acabam separados durante a fuga. Antes de se afastarem, Leon entrega a ela seu revólver, chamado Requiem, enquanto Grace busca uma saída.',
      ],
      subsections: [
        {
          title: 'Emily',
          paragraphs: [
            'Durante a exploração de Rhodes Hill, Grace conhece Emily, uma menina cega que também era mantida em cativeiro e submetida a experimentos. As duas criam um vínculo profundo: Emily ajuda Grace a interpretar informações em braile, enquanto Grace faz tudo para protegê-la das criaturas que infestam o prédio.',
            'Essa relação é um dos corações emocionais de Requiem: assim como Ethan arriscou tudo por Rose, Grace precisa decidir até onde está disposta a ir para proteger uma criança vulnerável.',
            'A fuga, porém, termina em tragédia aparente: exposta à infecção, Emily sofre uma transformação, e Leon é forçado a matá-la quando ela se torna uma ameaça. Grace fica devastada — sem saber ainda que a história de Emily não terminou ali.',
          ],
        },
      ],
    },
    {
      id: 'rer-03-sindrome-raccoon-city',
      number: '3',
      title: 'A Síndrome de Raccoon City',
      hasSpoiler: true,
      paragraphs: [
        'Enquanto Grace tenta escapar de Rhodes Hill, Leon começa a apresentar sintomas de uma enfermidade misteriosa: a Síndrome de Raccoon City.',
        'Ele descobre que uma infecção viral permaneceu latente no organismo dos sobreviventes do incidente de 1998 por quase trinta anos e agora está avançando de maneira fatal. Leon não está sozinho: Sherry Birkin, sua antiga companheira de fuga de Raccoon City, também apresenta sinais da doença.',
        'A revelação transforma completamente a missão de Leon. Agora ele não precisa apenas impedir que Gideon cause uma nova tragédia — precisa encontrar uma cura antes que ele próprio e os demais sobreviventes morram.',
      ],
      subsections: [
        {
          title: 'O retorno à cidade destruída',
          paragraphs: [
            'Leon e Sherry rastreiam Gideon e seus aliados de volta à zona isolada das ruínas de Raccoon City. Mesmo arrasada desde 1998, a cidade ainda guarda laboratórios e instalações secretas.',
            'Atravessando os destroços, Leon retorna ao antigo Departamento de Polícia de Raccoon City, onde enfrenta um Tyrant — uma das armas biológicas mais emblemáticas da Umbrella. O duelo é profundamente simbólico: Leon encara novamente o terror que marcou o início de sua carreira, seguindo a pista até uma instalação subterrânea conhecida como ARK.',
          ],
        },
      ],
    },
    {
      id: 'rer-04-segredo-de-elpis',
      number: '4',
      title: 'Grace, Gideon e o segredo de Elpis',
      hasSpoiler: true,
      paragraphs: [
        'Victor Gideon trabalha para a The Connections — a mesma organização criminosa clandestina que esteve por trás da criação de Eveline em Resident Evil 7.',
        'Seu objetivo é localizar Elpis, um projeto secreto de Oswell E. Spencer, fundador da Umbrella. Gideon e seu aliado Zeno acreditam que Elpis é uma arma capaz de controlar mentes e que Grace foi criada artificialmente para servir como recipiente de uma consciência humana e como chave de ativação do projeto.',
      ],
      subsections: [
        {
          title: 'A verdade sobre a origem de Grace',
          paragraphs: [
            'Na instalação subterrânea ARK, Grace finalmente acessa uma gravação deixada por sua mãe, Alyssa. Os registros contêm entrevistas com Spencer demonstrando arrependimento pelos horrores e experimentos que ajudou a desencadear.',
            'A gravação derruba completamente a teoria dos vilões: Grace não é um clone e nunca foi fabricada para abrigar a mente de Spencer. Ela foi acolhida ainda bebê por Spencer e entregue aos cuidados de Alyssa, que a criou como filha.',
            'Essa revelação ressignifica toda a trama: "Elpis" é a palavra grega para esperança. O último projeto de Spencer não era mais uma arma de destruição, mas uma tentativa de reparar os erros que ele havia produzido.',
          ],
          emphasis: 'Grace não é uma arma de laboratório — ela é o elo com a esperança de corrigir o legado da Umbrella.',
        },
      ],
    },
    {
      id: 'rer-05-finais-de-requiem',
      number: '5',
      title: 'O final de Requiem: esperança ou destruição?',
      hasSpoiler: true,
      paragraphs: [
        'No laboratório ARK, Grace e Leon alcançam o terminal de Elpis. O sistema exige uma resposta para uma pergunta decisiva: o que seu criador realmente deseja? Grace precisa escolher entre destruir o projeto ou liberá-lo, definindo o desfecho da história.',
      ],
      cards: [
        {
          title: 'Final ruim — destruir Elpis',
          subtitle: 'Colapso e sacrifício sem respostas',
          paragraphs: [
            'Grace opta pela destruição. A instalação entra em colapso e Leon fica para trás tentando deter Zeno para que ela consiga escapar.',
            'Zeno mata Leon durante a destruição do laboratório. Grace consegue fugir, mas perde seu aliado e a chance de descobrir a verdadeira finalidade de Elpis.',
          ],
        },
        {
          title: 'Final principal — liberar Elpis',
          subtitle: 'A escolha da esperança',
          paragraphs: [
            'Grace escolhe a esperança. Elpis revela-se um antiviral capaz de neutralizar agentes infecciosos, e não uma arma de controle mental.',
            'Zeno tenta usá-lo para seus próprios fins, mas perde suas habilidades aprimoradas. Gideon reaparece, mata Zeno e sofre uma transformação monstruosa, sendo enfrentado e derrotado por Leon.',
          ],
        },
      ],
      subsections: [
        {
          title: 'O destino de Leon, Grace, Sherry e Emily',
          paragraphs: [
            'No final principal, Grace utiliza Elpis para curar Leon da Síndrome de Raccoon City. Sherry também é curada, dando aos sobreviventes de 1998 a chance definitiva de escapar das consequências da catástrofe.',
            'Emily, que parecia ter morrido em Rhodes Hill, também sobrevive: ela é encontrada viva quando o casulo que a envolvia se rompe. Grace a acolhe e passa a cuidar dela, alcançando uma profunda reparação emocional ao preservar uma vida e construir uma nova família depois de perder a mãe.',
          ],
        },
        {
          title: 'A cena pós-créditos',
          paragraphs: [
            'Mesmo com Elpis liberado, o mistério não termina por completo. Na cena pós-créditos, soldados de uma facção não identificada eliminam os agentes da BSAA que permaneceram na instalação ARK e recuperam algo de interesse.',
            'Sem revelar quem são esses invasores nem tudo o que foi levado, o epílogo deixa claro que outras organizações continuam cobiçando os segredos da Umbrella e que a luta contra o bioterrorismo ainda está longe do fim.',
          ],
        },
      ],
    },
    {
      id: 'rer-06-conexao-trilogia',
      number: '6',
      title: 'Como Resident Evil 7, Village e Requiem se conectam',
      hasSpoiler: true,
      paragraphs: [
        'Resident Evil 7 e Village formam o arco pessoal de Ethan Winters e sua família, enquanto Requiem retoma o fio histórico de Raccoon City e da Umbrella. Ainda assim, os três jogos formam uma sequência de consequências ligadas pelo mesmo universo e pela presença da The Connections:',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'Resident Evil 7 — a arma escapa',
          description: 'A The Connections usa o fungo para criar Eveline, que escapa no transporte, infecta os Baker e arrasta Ethan para a Louisiana.',
        },
        {
          step: 2,
          title: 'Resident Evil Village — a origem é revelada',
          description: 'Ethan descobre que o fungo nasceu do Megamiceto e dos experimentos de Mãe Miranda — a mesma fonte biológica usada para criar Eveline.',
        },
        {
          step: 3,
          title: 'Resident Evil Requiem — os segredos continuam',
          description: 'Grace e Leon encaram a The Connections e o legado de Spencer em Raccoon City, descobrindo Elpis como forma de reverter parte dos danos deixados pelos experimentos.',
        },
      ],
    },
    {
      id: 'rer-07-significado-conclusao',
      number: '7',
      title: 'O que a história realmente significa?',
      hasSpoiler: true,
      paragraphs: [
        'O elo entre os três jogos é a responsabilidade. Cientistas criam armas sem medir o sofrimento que causam; governos tentam ocultar desastres; e pessoas comuns ficam presas lidando com as consequências.',
        'Enquanto Ethan enfrentou esse ciclo por amor à esposa e à filha, Grace e Leon lutam para interrompê-lo para que os erros de uma geração não continuem destruindo as seguintes. O projeto Elpis simboliza a ideia de que a ciência pode finalmente ser usada para curar em vez de destruir.',
        'No fim, Resident Evil Requiem é a história de sobreviventes encarando feridas que deveriam ter ficado no passado — provando que é possível encontrar esperança mesmo sobre as ruínas de Raccoon City.',
      ],
      callout: {
        label: 'A essência dos três jogos',
        text: 'Os monstros de Resident Evil são assustadores, mas o verdadeiro horror começa quando alguém decide que vidas humanas são apenas ferramentas para alcançar seus objetivos.',
      },
    },
  ],
};
