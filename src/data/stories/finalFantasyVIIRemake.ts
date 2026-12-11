import { GameStory } from '../../types';

export const FFVII_REMAKE_GAME_ID = 'ffvii-remake';

export const FFVII_REMAKE_STORY: GameStory = {
  gameId: FFVII_REMAKE_GAME_ID,
  title: 'Final Fantasy VII Remake — A história completa',
  subtitle: 'A luta contra a Shinra em Midgar, Aerith, Sephiroth, os Sussurros e a batalha contra o destino',
  updatedAt: '2026-12-11',
  intro: [
    'Final Fantasy VII Remake é a primeira parte da trilogia que reimagina e expande o clássico de 1997. A narrativa acompanha Cloud Strife, um mercenário que afirma ser um ex-membro da elite SOLDIER, contratado pelo grupo rebelde Avalanche para enfrentar a megacorporação Shinra em Midgar.',
    'O que começa como uma missão de sabotagem contra os reatores de energia mako rapidamente se transforma em um conflito muito maior — envolvendo memórias fragmentadas, conspirações científicas, o retorno enigmático de Sephiroth e entidades misteriosas capazes de interferir no próprio destino.',
  ],
  sections: [
    {
      id: 'ff7r-01-como-funciona-mundo',
      number: '1',
      title: 'Antes de começar: como funciona esse mundo?',
      paragraphs: [
        'Para entender a trama de Midgar e tudo o que acontece a partir dela, vale ter em mente três pilares centrais do universo de Gaia.',
      ],
      subsections: [
        {
          title: 'A Shinra e a energia mako',
          paragraphs: [
            'A megacorporação Shinra controla a cidade de Midgar e extrai energia mako diretamente das profundezas do planeta. Essa tecnologia alimenta o conforto e o luxo das placas superiores da cidade, mas deixa a população pobre nas favelas abaixo e drena a vida da própria terra.',
            'Para o grupo rebelde Avalanche, cada reator em funcionamento acelera a morte do planeta — o que os leva a realizar ataques de sabotagem contra as instalações da empresa.',
          ],
        },
        {
          title: 'O Fluxo da Vida (Lifestream)',
          paragraphs: [
            'A energia mako não é um recurso mineral comum: ela é a essência espiritual de Gaia, conhecida como Fluxo da Vida. Tudo o que nasce vem desse ciclo e retorna a ele após a morte.',
            'Enquanto a Shinra trata o Fluxo da Vida como mero combustível industrial, pessoas ligadas à ancestralidade do planeta, como Aerith, compreendem que drená-lo significa destruir a própria alma de Gaia.',
          ],
        },
        {
          title: 'Sephiroth',
          paragraphs: [
            'Antigo herói lendário da Shinra e o guerreiro mais famoso da divisão SOLDIER, Sephiroth voltou-se contra a empresa e contra a humanidade depois de descobrir a verdade sobre sua origem.',
            'Em Remake, ele surge muito antes do que na história original, assombrando a mente de Cloud, manipulando lembranças instáveis e demonstrando saber de acontecimentos que ainda não ocorreram.',
          ],
        },
      ],
    },
    {
      id: 'ff7r-02-reator-mako-1',
      number: '2',
      title: 'O atentado ao Reator Mako 1',
      paragraphs: [
        'A história começa em Midgar, quando Cloud Strife aceita um contrato com Barret Wallace, líder de uma célula da Avalanche, para plantar uma bomba no Reator Mako 1.',
        'Durante a operação, Cloud trabalha ao lado de Tifa Lockhart, sua amiga de infância, além de Jessie, Biggs e Wedge. Apesar de demonstrar frieza e dizer que está ali apenas pelo dinheiro, Cloud começa a sofrer dores de cabeça repentinas e visões inquietantes ligadas a Sephiroth.',
        'Após a explosão inicial, a própria Shinra amplifica a destruição do reator nos bastidores para incriminar a Avalanche e manipular a opinião pública contra os rebeldes.',
      ],
      cards: [
        {
          title: 'Barret Wallace',
          subtitle: 'Líder da célula da Avalanche',
          paragraphs: [
            'Impulsivo, barulhento e movido por uma fúria genuína contra a Shinra, luta para garantir um futuro para sua filha adotiva, Marlene.',
          ],
        },
        {
          title: 'Tifa Lockhart',
          subtitle: 'Amiga de infância de Cloud',
          paragraphs: [
            'Administra o bar Sétimo Céu nas favelas do Setor 7 e faz parte da Avalanche, mas se preocupa com o impacto humano das ações do grupo e com o estado mental de Cloud.',
          ],
        },
        {
          title: 'Jessie, Biggs e Wedge',
          subtitle: 'Companheiros da resistência',
          paragraphs: [
            'Os membros mais próximos da equipe de Barret. Cada um carrega motivações pessoais e cria vínculos reais com Cloud durante a estadia no Setor 7.',
          ],
        },
      ],
      subsections: [
        {
          title: 'O primeiro encontro com Aerith',
          paragraphs: [
            'Em meio ao caos que se segue à explosão do reator, Cloud conhece Aerith Gainsborough, uma jovem florista de personalidade calorosa que parece guardar uma conexão única com o planeta.',
            'Nesse mesmo encontro surgem os Sussurros (Whispers), criaturas espectrais invisíveis para a maioria das pessoas. Eles intervêm sempre que algo ameaça se desviar do curso previsto dos acontecimentos, sugerindo desde cedo que forças invisíveis estão tentando manter a história em um trilho rígido.',
          ],
        },
      ],
    },
    {
      id: 'ff7r-03-queda-setor-7',
      number: '3',
      title: 'A queda do Setor 7 e o verdadeiro preço da resistência',
      hasSpoiler: true,
      paragraphs: [
        'Para esmagar definitivamente a Avalanche e transformar o grupo em inimigo público número um, a diretoria da Shinra decide derrubar a placa superior do Setor 7 sobre as favelas que ficam abaixo dela.',
        'Cloud, Tifa, Barret, Jessie, Biggs e Wedge tentam desesperadamente impedir o colapso no pilar central, mas não conseguem conter a operação da empresa. A queda provoca uma tragédia gigantesca, soterra o bairro e deixa feridas profundas na equipe.',
        'Em meio ao desespero, Aerith consegue resgatar Marlene e colocá-la em segurança, mas acaba se entregando à Shinra em troca da proteção da criança e é levada ao edifício-sede da corporação.',
      ],
      subsections: [
        {
          title: 'Quem é Aerith para a Shinra?',
          paragraphs: [
            'A corporação persegue Aerith há anos porque ela é descendente dos Cetra — os Antigos, um povo capaz de ouvir a voz do planeta. A Shinra acredita que apenas uma Cetra pode guiá-los até a lendária Terra Prometida, uma região supostamente repleta de energia mako inesgotável.',
            'Decididos a resgatá-la, Cloud, Tifa e Barret invadem a torre da Shinra. Lá dentro, além de encontrar Red XIII, descobrem laboratórios dedicados a experimentos humanos brutais conduzidos pelo professor Hojo e pistas perturbadoras sobre o passado de Sephiroth.',
          ],
        },
      ],
    },
    {
      id: 'ff7r-04-sephiroth-jenova-cloud',
      number: '4',
      title: 'Sephiroth, Jenova e o passado de Cloud',
      hasSpoiler: true,
      paragraphs: [
        'Dentro do edifício da Shinra, as visões de Cloud se intensificam e Sephiroth volta a aparecer, deixando claro que seu objetivo vai muito além de um conflito local com a corporação.',
        'O grupo descobre a existência de Jenova, uma antiga entidade alienígena mantida nos laboratórios da empresa. Capaz de imitar aparências e distorcer percepções, Jenova está diretamente ligada à origem de Sephiroth e aos experimentos do professor Hojo, que trata vidas humanas como meras cobaias.',
        'Ao mesmo tempo, começam a surgir fissuras evidentes nas memórias de Cloud. Ele insiste que foi um SOLDIER de Primeira Classe, mas reage de maneira confusa diante de lembranças e perguntas sobre o passado que não se encaixam totalmente.',
      ],
      subsections: [
        {
          title: 'A verdade ainda não pode ser revelada',
          paragraphs: [
            'Remake não entrega todas as respostas sobre quem Cloud realmente é, mas planta sinais constantes de que sua identidade está sob ataque por dentro — e de que Sephiroth conhece essa fragilidade melhor do que ninguém.',
          ],
        },
      ],
    },
    {
      id: 'ff7r-05-sussurros-destino',
      number: '5',
      title: 'Os Sussurros e a batalha contra o destino',
      hasSpoiler: true,
      paragraphs: [
        'Durante a fuga de Midgar pela rodovia elevada, fica evidente que os Sussurros funcionam como guardiões do destino: toda vez que um personagem tenta mudar um acontecimento que deveria ocorrer — seja uma morte, um encontro ou uma escolha — essas entidades agem para corrigir a rota.',
        'Aerith demonstra saber muito mais do que diz sobre o futuro que os aguarda, mas também compreende que seguir um destino já escrito traz um preço doloroso. Sephiroth aparece no fim da rodovia e abre um portal, conduzindo o grupo a enfrentar a encarnação máxima dessas forças: o Árbitro do Destino (Whisper Harbinger).',
        'Ao derrotar o Árbitro do Destino, Cloud e seus aliados rompem as correntes que mantinham o futuro preso a um único caminho. A partir desse instante, nada mais está garantido.',
      ],
      subsections: [
        {
          title: 'O confronto com Sephiroth',
          paragraphs: [
            'Logo após a queda do Árbitro, Cloud enfrenta Sephiroth em um duelo intenso. Embora consiga resistir, Cloud não tem força suficiente para derrotá-lo de verdade. Sephiroth apenas observa, provoca e desaparece, deixando claro que a jornada está apenas começando.',
          ],
        },
        {
          title: 'A cena de Zack',
          paragraphs: [
            'No desfecho de Remake, uma cena surpreendente mostra Zack Fair sobrevivendo ao confronto contra o exército da Shinra que originalmente deveria tê-lo matado. Ele segue em direção a Midgar carregando um Cloud debilitado nos ombros.',
            'Essa revelação é a pista mais forte de que a destruição dos Sussurros abriu espaço para divergências profundas na realidade e nas linhas do tempo — mistério que passa a conduzir diretamente a continuação.',
          ],
          emphasis: 'Ao desafiar o destino, o grupo conquista a liberdade de escolher o próprio caminho, mas abre a porta para um futuro imprevisível.',
        },
      ],
    },
    {
      id: 'ff7r-06-personagens',
      number: '6',
      title: 'Personagens principais de Remake',
      cards: [
        {
          title: 'Cloud Strife',
          subtitle: 'O mercenário em busca de si mesmo',
          paragraphs: [
            'Apresenta-se como ex-SOLDIER de Primeira Classe. Embora pareça frio no início, cria laços genuínos com os companheiros enquanto tenta lidar com memórias instáveis e visões ligadas a Sephiroth.',
          ],
        },
        {
          title: 'Aerith Gainsborough',
          subtitle: 'A florista descendente dos Cetra',
          paragraphs: [
            'Jovem gentil e corajosa com ligação profunda ao Fluxo da Vida. Perseguida pela Shinra por sua ancestralidade, parece pressentir acontecimentos que ainda estão por vir.',
          ],
        },
        {
          title: 'Tifa Lockhart',
          subtitle: 'O elo com o passado',
          paragraphs: [
            'Lutadora ágil e amiga de infância de Cloud. Representa o lado mais humano da resistência em Midgar e percebe cedo que há lacunas nas lembranças de Cloud.',
          ],
        },
        {
          title: 'Barret Wallace',
          subtitle: 'A voz da resistência',
          paragraphs: [
            'Líder apaixonado da Avalanche, disposto a enfrentar a Shinra para salvar o planeta e proteger o futuro de Marlene.',
          ],
        },
        {
          title: 'Sephiroth',
          subtitle: 'A sombra que antecipa o futuro',
          paragraphs: [
            'Antigo herói lendário da SOLDIER ligado a Jenova. Manipula Cloud emocionalmente e conduz o grupo a romper as regras do próprio destino.',
          ],
        },
        {
          title: 'Zack Fair',
          subtitle: 'A peça fora do lugar',
          paragraphs: [
            'Soldado cuja sobrevivência inesperada no final de Remake sinaliza que a história não está seguindo exatamente o roteiro original.',
          ],
        },
        {
          title: 'Red XIII',
          subtitle: 'O guardião sábio',
          paragraphs: [
            'Criatura inteligente submetida a experimentos nos laboratórios de Hojo. Resgatado pelo grupo na torre da Shinra, junta-se à fuga de Midgar.',
          ],
        },
      ],
    },
    {
      id: 'ff7r-07-significado-resumo',
      number: '7',
      title: 'Significado e resumo de Final Fantasy VII Remake',
      hasSpoiler: true,
      paragraphs: [
        'Se toda a trilogia de Final Fantasy VII gira em torno de memória, identidade e destino, Remake estabelece o primeiro grande movimento dessa jornada: desafiar o destino.',
        'A trama dentro de Midgar mostra personagens comuns confrontando uma corporação gigantesca, descobrindo que o verdadeiro inimigo vai além da política e das armas, e escolhendo abandonar a segurança de um futuro já escrito em nome da liberdade.',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'A aliança com a Avalanche',
          description: 'Cloud é contratado por Barret para sabotar o Reator Mako 1 e se reaproxima de Tifa e dos membros da resistência.',
        },
        {
          step: 2,
          title: 'O encontro com Aerith e os Sussurros',
          description: 'Cloud conhece Aerith e testemunha a ação dos Sussurros, entidades que impedem qualquer desvio no curso da história.',
        },
        {
          step: 3,
          title: 'A queda do Setor 7 e a torre da Shinra',
          description: 'A Shinra derruba a placa do Setor 7 e captura Aerith. O grupo invade a sede da corporação, resgata Aerith e Red XIII e descobre Jenova.',
        },
        {
          step: 4,
          title: 'O rompimento do destino',
          description: 'Na saída de Midgar, o grupo derrota o Árbitro do Destino, enfrenta Sephiroth e descobre sinais de uma realidade alterada com Zack vivo.',
        },
      ],
      callout: {
        label: 'Continua em Final Fantasy VII Rebirth',
        text: 'Cloud, Tifa, Barret, Aerith e Red XIII deixam Midgar para trás em direção ao mundo aberto de Gaia, perseguindo Sephiroth em um futuro agora completamente desconhecido.',
      },
    },
  ],
};
