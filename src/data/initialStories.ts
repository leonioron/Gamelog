import { GameStory } from '../types';
import { DRAGON_AGE_VEILGUARD_GAME_ID, DRAGON_AGE_VEILGUARD_STORY } from './stories/dragonAgeVeilguard';
import { FFXVI_GAME_ID, FFXVI_STORY } from './stories/finalFantasyXVI';
import { FFVII_REMAKE_GAME_ID, FFVII_REMAKE_STORY } from './stories/finalFantasyVIIRemake';
import { FFVII_REBIRTH_GAME_ID, FFVII_REBIRTH_STORY } from './stories/finalFantasyVIIRebirth';
import { RE7_GAME_ID, RE7_STORY } from './stories/residentEvil7';
import { RE_VILLAGE_GAME_ID, RE_VILLAGE_STORY } from './stories/residentEvilVillage';
import { RE_REQUIEM_GAME_ID, RE_REQUIEM_STORY } from './stories/residentEvilRequiem';
import { TOMB_RAIDER_2013_GAME_ID, TOMB_RAIDER_2013_STORY } from './stories/tombRaider2013';
import {
  RISE_OF_THE_TOMB_RAIDER_GAME_ID,
  RISE_OF_THE_TOMB_RAIDER_STORY,
} from './stories/riseOfTheTombRaider';
import {
  SHADOW_OF_THE_TOMB_RAIDER_GAME_ID,
  SHADOW_OF_THE_TOMB_RAIDER_STORY,
} from './stories/shadowOfTheTombRaider';
import { STELLAR_BLADE_GAME_ID, STELLAR_BLADE_STORY } from './stories/stellarBlade';
import { STEELRISING_GAME_ID, STEELRISING_STORY } from './stories/steelrising';
import { LIES_OF_P_GAME_ID, LIES_OF_P_STORY } from './stories/liesOfP';

export const FFXV_GAME_ID = 'final-fantasy-xv';

export {
  DRAGON_AGE_VEILGUARD_GAME_ID,
  DRAGON_AGE_VEILGUARD_STORY,
  FFXVI_GAME_ID,
  FFXVI_STORY,
  FFVII_REMAKE_GAME_ID,
  FFVII_REMAKE_STORY,
  FFVII_REBIRTH_GAME_ID,
  FFVII_REBIRTH_STORY,
  RE7_GAME_ID,
  RE7_STORY,
  RE_VILLAGE_GAME_ID,
  RE_VILLAGE_STORY,
  RE_REQUIEM_GAME_ID,
  RE_REQUIEM_STORY,
  TOMB_RAIDER_2013_GAME_ID,
  TOMB_RAIDER_2013_STORY,
  RISE_OF_THE_TOMB_RAIDER_GAME_ID,
  RISE_OF_THE_TOMB_RAIDER_STORY,
  SHADOW_OF_THE_TOMB_RAIDER_GAME_ID,
  SHADOW_OF_THE_TOMB_RAIDER_STORY,
  STELLAR_BLADE_GAME_ID,
  STELLAR_BLADE_STORY,
  STEELRISING_GAME_ID,
  STEELRISING_STORY,
  LIES_OF_P_GAME_ID,
  LIES_OF_P_STORY,
};

export const FFXV_STORY: GameStory = {
  gameId: FFXV_GAME_ID,
  title: 'Final Fantasy XV — A história completa',
  subtitle: 'Guia completo em capítulos, personagens, DLCs, obras multimídia e desfechos',
  updatedAt: '2026-12-11',
  intro: [
    'Final Fantasy XV é uma fantasia sobre amizade, amadurecimento, sacrifício e o peso de um destino que ninguém deveria ter que carregar sozinho. A aventura acompanha quatro amigos que partem para uma viagem de carro e acabam envolvidos em uma guerra entre impérios, uma conspiração milenar e uma profecia que ameaça consumir o mundo.',
    'Mas, para conhecer a história completa, é importante ir além do jogo principal: o filme Kingsglaive, o anime Brotherhood, os episódios de DLC e até o livro que apresenta um desfecho alternativo fazem parte desse universo.',
    'Abaixo está tudo organizado em capítulos, apresentando os personagens, explicando as conexões entre as obras e contando o final — incluindo os spoilers mais importantes.',
  ],
  sections: [
    {
      id: 'ffxv-01-protagonistas',
      number: '1',
      title: 'Conheça os protagonistas',
      cards: [
        {
          title: 'Noctis Lucis Caelum',
          subtitle: 'O príncipe destinado ao sacrifício',
          paragraphs: [
            'Herdeiro do reino de Lucis, Noctis é reservado, sarcástico e nem sempre demonstra maturidade. Possui o poder ancestral dos reis e está destinado a enfrentar uma ameaça que existe há milhares de anos.',
          ],
        },
        {
          title: 'Lunafreya Nox Fleuret',
          subtitle: 'A sacerdotisa de Tenebrae',
          paragraphs: [
            'Conhecida como Luna, é uma Oráculo capaz de se comunicar com os deuses. Prometida a Noctis, dedica sua vida a preparar o caminho para que ele cumpra seu destino, mesmo sabendo que talvez não sobreviva.',
          ],
        },
        {
          title: 'Gladiolus Amicitia',
          subtitle: 'O escudo do príncipe',
          paragraphs: [
            'Forte, direto e protetor. Sua família tem a responsabilidade de proteger a linhagem real, e ele considera preparar Noctis para as dificuldades uma obrigação pessoal.',
          ],
        },
        {
          title: 'Ignis Scientia',
          subtitle: 'O conselheiro',
          paragraphs: [
            'Estrategista, cozinheiro e amigo de infância de Noctis. É disciplinado e racional, mas sua lealdade será testada por acontecimentos que mudarão sua vida para sempre.',
          ],
        },
        {
          title: 'Prompto Argentum',
          subtitle: 'O coração do grupo',
          paragraphs: [
            'Divertido, espontâneo e apaixonado por fotografia. Por trás das brincadeiras, esconde inseguranças sobre sua origem e sobre merecer estar ao lado do príncipe.',
          ],
        },
        {
          title: 'Ardyn Izunia',
          subtitle: 'O antagonista',
          paragraphs: [
            'Ministro de Niflheim, carismático e aparentemente brincalhão. Por trás de suas provocações existe uma história de sofrimento, traição e ressentimento que remonta à origem da própria profecia.',
          ],
        },
      ],
      closingParagraphs: [
        'Outros personagens fundamentais são Regis, pai de Noctis e rei de Lucis; Cor Leonis, um guerreiro veterano; Gentiana, uma misteriosa acompanhante de Luna; e Ravus Nox Fleuret, irmão de Luna e oficial do Império de Niflheim.',
      ],
    },
    {
      id: 'ffxv-02-antes-do-jogo',
      number: '2',
      title: 'Antes do jogo — Um mundo à beira da guerra',
      paragraphs: [
        'A história acontece no mundo de Eos, onde dois grandes poderes disputam o controle do território e da magia.',
        'O reino de Lucis possui o Cristal, uma fonte de poder mágico ligada à família real. Seus reis conseguem invocar armas espectrais e utilizar habilidades que pessoas comuns não conseguem dominar. Para defender sua capital, Insomnia, Lucis conta com barreiras mágicas e guerreiros especiais.',
        'Do outro lado está o Império de Niflheim, uma potência militar que utiliza tecnologia avançada, soldados mecânicos e pesquisas com criaturas demoníacas conhecidas como daemon — chamadas de demônios em algumas traduções.',
        'Durante anos, os dois lados travam uma guerra. Niflheim conquista territórios, enquanto Lucis resiste graças ao poder de seu rei, Regis Lucis Caelum.',
        'O problema é que Regis está envelhecendo e seu poder diminui. A defesa mágica de Insomnia depende dele, e o império sabe disso.',
      ],
      subsections: [
        {
          title: 'O casamento que deveria trazer a paz',
          paragraphs: [
            'Para encerrar a guerra, é negociado um acordo de paz. Noctis, príncipe herdeiro de Lucis, deve se casar com Lunafreya, a Oráculo de Tenebrae, território submetido ao domínio imperial.',
            'O casamento é uma aliança política, mas existe algo mais profundo entre os dois: eles se conhecem desde a infância e compartilham uma ligação especial com os deuses e com o destino do mundo.',
            'Noctis parte de carro com seus três companheiros rumo a Altissia, onde a cerimônia deverá acontecer.',
            'Só que o carro quebra logo no começo da viagem.',
            'Essa cena, aparentemente banal, é uma das marcas do jogo: quatro amigos empurrando um carro pela estrada, sem imaginar que aquela seria a última viagem normal de suas vidas.',
          ],
        },
        {
          title: 'O golpe de Niflheim',
          paragraphs: [
            'Enquanto Noctis está longe da capital, o império trai o acordo de paz. Suas tropas invadem Insomnia, o rei Regis é morto e o Cristal cai nas mãos do inimigo.',
            'A notícia divulgada é devastadora: o rei morreu, a capital foi destruída e Noctis também é considerado morto.',
            'A invasão e a resistência dos guerreiros de Lucis são mostradas em detalhes no filme Kingsglaive: Final Fantasy XV, que complementa o início do jogo.',
            'Noctis perde o pai, o reino e o direito de viver como um príncipe despreocupado. Agora, precisa recuperar o trono e descobrir o que realmente está acontecendo.',
          ],
        },
      ],
    },
    {
      id: 'ffxv-03-capitulos-1-a-4',
      number: '3',
      title: 'Capítulos 1 a 4 — A viagem se transforma em uma missão',
      subsections: [
        {
          title: 'Capítulo 1 — O príncipe sem reino',
          paragraphs: [
            'Sem dinheiro suficiente para consertar o carro, o grupo aceita trabalhos e começa a explorar as estradas de Lucis.',
            'Noctis reencontra pessoas ligadas ao passado de sua família, recebe notícias da queda de Insomnia e descobre que precisa reunir as armas ancestrais dos antigos reis.',
            'Essas armas, chamadas de Armas Reais, não são apenas equipamentos poderosos. Elas representam o legado dos monarcas de Lucis e são essenciais para que Noctis desenvolva o poder necessário para enfrentar as ameaças que surgirão.',
            'A viagem também revela como os quatro protagonistas funcionam como uma família. Gladiolus cobra maturidade de Noctis, Ignis cuida da organização do grupo e Prompto tenta manter todos animados, mesmo quando as coisas parecem desmoronar.',
          ],
        },
        {
          title: 'Capítulo 2 — O legado de Regis',
          paragraphs: [
            'Noctis recebe orientações sobre o que seu pai deixou para ele. Cor Leonis, o lendário guerreiro conhecido como Cor, ajuda o príncipe a compreender sua missão.',
            'O grupo passa a buscar as tumbas dos reis antigos e suas armas. Ao mesmo tempo, o misterioso Ardyn Izunia aparece oferecendo ajuda.',
            'Ardyn é ministro do Império de Niflheim, mas age de maneira estranhamente amistosa. Ele conhece caminhos, fornece informações e parece interessado em ajudar Noctis a avançar.',
            'O problema é que ninguém sabe quais são suas verdadeiras intenções.',
          ],
        },
        {
          title: 'Capítulo 3 — O poder dos deuses',
          paragraphs: [
            'Noctis descobre que sua missão não envolve apenas recuperar o trono. Ele precisa obter o reconhecimento dos Astrals, divindades gigantescas que influenciam o destino de Eos.',
            'Uma dessas entidades é Titan, o Titã, que está ligado à região de Disc of Cauthess.',
            'Enquanto o grupo tenta alcançar esse poder, a ameaça imperial continua presente. Ardyn manipula os acontecimentos e conduz Noctis a situações que aceleram sua jornada.',
            'Também fica mais evidente que Luna está trabalhando para preparar o caminho do príncipe. Mesmo distante, ela participa ativamente da história.',
          ],
        },
        {
          title: 'Capítulo 4 — O caminho do escolhido',
          paragraphs: [
            'Noctis segue as pistas deixadas por Ardyn e enfrenta uma situação que reforça sua ligação com Titan.',
            'O príncipe começa a compreender que não herdou apenas uma coroa. Herdou uma responsabilidade que ultrapassa a política, a guerra e até a sobrevivência de seu reino.',
            'Os Astrals não são simplesmente armas que podem ser utilizadas à vontade. Seu poder exige provas, compromissos e sacrifícios.',
          ],
        },
      ],
    },
    {
      id: 'ffxv-04-capitulos-5-a-9',
      number: '4',
      title: 'Capítulos 5 a 9 — Luna, Leviatã e a perda da inocência',
      hasSpoiler: true,
      subsections: [
        {
          title: 'Capítulo 5 — A busca por Ramuh',
          paragraphs: [
            'O grupo continua sua jornada para obter o apoio dos deuses. Desta vez, o objetivo é Ramuh, o Astral associado ao trovão.',
            'Enquanto Noctis procura o poder necessário para cumprir a profecia, o império aperta o cerco. A missão do príncipe deixa de ser apenas uma aventura de estrada e passa a ter consequências cada vez maiores.',
          ],
        },
        {
          title: 'Capítulo 6 — O ataque ao império',
          paragraphs: [
            'Noctis e seus amigos se envolvem em operações contra as forças imperiais e se aproximam de Luna.',
            'Aos poucos, fica claro que Niflheim não quer simplesmente conquistar territórios. Suas pesquisas com demônios, suas armas mágicas e o interesse no Cristal fazem parte de um projeto muito maior.',
          ],
        },
        {
          title: 'Capítulo 7 — Uma amizade inesperada',
          paragraphs: [
            'O grupo encontra Aranea Highwind, uma comandante imperial habilidosa e pragmática. Apesar de pertencer ao exército inimigo, ela não é uma vilã convencional.',
            'Sua participação revela que nem todos os soldados de Niflheim compartilham os objetivos de seus superiores. Alguns estão ali por dever, outros por dinheiro e outros porque não conhecem toda a extensão dos planos do império.',
          ],
        },
        {
          title: 'Capítulo 8 — Rumo a Altissia',
          paragraphs: [
            'Os protagonistas chegam mais perto do encontro com Luna. A cidade de Altissia, construída sobre canais, torna-se o palco da próxima grande etapa da jornada.',
            'O reencontro com Luna deveria representar esperança: a promessa de casamento, a restauração do reino e a possibilidade de um futuro em paz.',
            'Mas os acontecimentos caminham para uma tragédia.',
          ],
        },
        {
          title: 'Capítulo 9 — A queda de Leviatã',
          paragraphs: [
            'Em Altissia, Luna tenta obter o apoio de Leviatã, o Astral das águas. Noctis precisa enfrentar uma batalha monumental para conquistar esse poder.',
            'O ritual é interrompido por um ataque que transforma a cidade em um campo de destruição. Noctis enfrenta Leviatã em meio ao caos, enquanto Luna tenta ajudá-lo a alcançar seu destino.',
            'Ela consegue transmitir ao príncipe o poder de que ele precisa, mas é mortalmente ferida por Ardyn.',
          ],
          emphasis: 'Lunafreya morre.',
        },
      ],
      closingParagraphs: [
        'Noctis desperta depois do confronto, devastado. Ele perdeu o pai no início da jornada e agora perde também a mulher com quem deveria construir o futuro.',
        'Ignis, por sua vez, fica cego durante os acontecimentos de Altissia ao proteger Noctis. Sua condição é explorada com muito mais profundidade no DLC Episode Ignis.',
        'A morte de Luna é o verdadeiro ponto de ruptura da aventura. A viagem dos quatro amigos já não pode voltar a ser a mesma.',
      ],
    },
    {
      id: 'ffxv-05-capitulos-10-a-13',
      number: '5',
      title: 'Capítulos 10 a 13 — O mundo mergulha na escuridão',
      hasSpoiler: true,
      subsections: [
        {
          title: 'Capítulo 10 — O peso do luto',
          paragraphs: [
            'O grupo segue viagem de trem em direção às regiões dominadas pelo império.',
            'Noctis se fecha emocionalmente. A morte de Luna, a cegueira de Ignis e a pressão para cumprir uma profecia que ele mal compreende tornam sua postura cada vez mais difícil para os amigos.',
            'Gladiolus, que sempre exigiu força e disciplina do príncipe, perde a paciência com sua atitude. Os dois entram em conflito porque Gladiolus acredita que Noctis precisa continuar, enquanto Noctis ainda está tentando lidar com a perda.',
            'Esse capítulo mostra que a amizade dos protagonistas não é perfeita. Eles discutem, erram e se machucam, mas permanecem juntos.',
          ],
        },
        {
          title: 'Capítulo 11 — Uma ameaça no trem',
          paragraphs: [
            'Durante a viagem, o grupo sofre um ataque e precisa lutar para sobreviver.',
            'A ameaça dos demônios torna-se mais evidente. Não se trata mais de criaturas isoladas nas estradas: algo está profundamente errado com o mundo, e o império tem ligação direta com esse fenômeno.',
          ],
        },
        {
          title: 'Capítulo 12 — A verdade sobre o mundo',
          paragraphs: [
            'A jornada aproxima Noctis de Tenebrae e das consequências da ocupação imperial. A história de Luna ganha novas camadas, assim como a dimensão de seu sacrifício.',
            'Os acontecimentos apontam para uma verdade terrível: a escuridão que ameaça Eos não pode ser vencida apenas com uma vitória militar.',
          ],
        },
        {
          title: 'Capítulo 13 — O Cristal e Ardyn',
          paragraphs: [
            'Noctis chega a Gralea, a capital imperial, e encontra uma cidade tomada pelo caos.',
            'O império entrou em colapso. Os demônios dominam as ruas e as forças militares já não conseguem controlar a situação.',
            'Ardyn conduz Noctis até o Cristal, onde o príncipe acaba aprisionado. Durante esse período, Noctis tem contato com uma força muito maior do que imaginava e recebe informações fundamentais sobre seu papel no destino de Eos.',
            'O Cristal está ligado à escolha do verdadeiro rei, aquele que deverá enfrentar a escuridão que consome o mundo.',
            'Noctis finalmente entende que sua missão exige muito mais do que derrotar Niflheim: ele precisará enfrentar Ardyn e pagar um preço pessoal pelo futuro da humanidade.',
          ],
        },
      ],
    },
    {
      id: 'ffxv-06-ardyn',
      number: '6',
      title: 'A verdade sobre Ardyn — O vilão que também foi uma vítima',
      hasSpoiler: true,
      paragraphs: [
        'Para entender o desfecho de Final Fantasy XV, precisamos voltar milhares de anos no passado.',
        'A história de Ardyn é revelada principalmente no DLC Episode Ardyn e no curta de animação Episode Ardyn — Prologue.',
      ],
      subsections: [
        {
          title: 'O salvador que foi condenado',
          paragraphs: [
            'Muito antes de Noctis nascer, Ardyn Lucis Caelum era um homem capaz de absorver a doença e a corrupção que transformavam pessoas em demônios. Ele utilizava esse poder para salvar vidas, carregando para si o sofrimento dos outros.',
            'Ardyn acreditava estar fazendo o bem e chegou a ser considerado um salvador. Ele também amava Aera Mirus Fleuret, uma sacerdotisa ligada à família de Lunafreya.',
            'Entretanto, o poder que o tornava capaz de curar as pessoas também o contaminava. Ao absorver a doença, Ardyn acumulou dentro de si a corrupção que deveria destruir.',
            'Seu irmão, Somnus Lucis Caelum, disputava o direito de governar Lucis. Somnus e os poderes que sustentavam a ordem do mundo rejeitaram Ardyn, que acabou privado do trono e separado de Aera.',
            'O resultado foi devastador: Ardyn perdeu a mulher que amava, a possibilidade de ser rei e a própria identidade como salvador.',
          ],
        },
        {
          title: 'A origem da vingança',
          paragraphs: [
            'Ardyn não morreu como um homem comum. Sua existência prolongada tornou-se uma prisão, e a corrupção que carregava acabou transformando-o em algo diferente de um ser humano.',
            'Ele passou a odiar a linhagem real de Lucis, especialmente os descendentes de Somnus, e a desejar vingança contra aqueles que o condenaram.',
            'Séculos depois, Ardyn assume a identidade de ministro imperial e começa a manipular Niflheim. Sua intenção não é simplesmente conquistar Lucis: ele quer destruir o legado da família real e fazer com que o mundo inteiro sofra.',
            'É por isso que ele ajuda Noctis durante boa parte da jornada. Ardyn precisa que o príncipe alcance seu destino, obtenha o poder do Cristal e se torne o verdadeiro rei.',
          ],
        },
      ],
      callout: {
        label: 'A tragédia de Ardyn',
        text: 'Ardyn foi rejeitado quando tentou salvar o mundo e, depois de séculos de sofrimento, passou a desejar a destruição desse mesmo mundo.',
      },
      closingParagraphs: [
        'Ele não é inocente pelos crimes que cometeu, mas sua história torna o antagonista muito mais complexo do que um vilão que simplesmente deseja poder.',
      ],
    },
    {
      id: 'ffxv-07-profecia',
      number: '7',
      title: 'O verdadeiro rei e a profecia',
      hasSpoiler: true,
      paragraphs: [
        'A revelação central do jogo é que a escuridão que ameaça Eos está relacionada à Praga das Estrelas, conhecida em inglês como Starscourge.',
        'Essa corrupção se espalha pelo mundo, transforma pessoas em demônios e faz a noite avançar. Ardyn está ligado a essa praga tanto por sua própria condição quanto por suas ações ao longo dos séculos.',
        'O Cristal e os Astrals fazem parte de uma profecia: surgirá um verdadeiro rei capaz de eliminar a corrupção e restaurar a luz.',
        'Esse rei é Noctis.',
        'Bahamut, o Astral associado a essa revelação, esclarece o destino do príncipe. Noctis precisará reunir o poder da linhagem real e do Cristal para derrotar a escuridão. Entretanto, o preço será a própria vida.',
        'Isso também explica por que Luna se sacrificou para obter o apoio dos Astrals. Sua missão não era apenas ajudar o futuro marido a vencer uma guerra. Ela estava preparando o caminho para que a profecia pudesse ser cumprida.',
        'O destino de Noctis, portanto, é profundamente cruel: ele passa a aventura inteira tentando recuperar seu reino, mas descobre que sua verdadeira missão é salvar um mundo que talvez nunca mais possa governar.',
      ],
    },
    {
      id: 'ffxv-08-capitulo-14',
      number: '8',
      title: 'Capítulo 14 — Dez anos depois',
      hasSpoiler: true,
      paragraphs: [
        'Depois de permanecer dentro do Cristal, Noctis retorna ao mundo dez anos mais velho.',
        'Durante sua ausência, a escuridão tomou conta de Eos. O dia praticamente desapareceu, os demônios se multiplicaram e as cidades foram devastadas.',
        'Os sobreviventes lutam para continuar vivendo em um mundo que parece condenado.',
        'Noctis reencontra seus três companheiros. Gladiolus, Ignis e Prompto passaram dez anos enfrentando os horrores da escuridão e esperando pelo retorno do príncipe.',
        'O reencontro é um dos momentos mais emocionantes do jogo. Eles já não são apenas quatro amigos fazendo uma viagem de carro: são homens que sobreviveram a uma década de sofrimento, unidos pela esperança de que Noctis finalmente possa cumprir sua missão.',
      ],
      subsections: [
        {
          title: 'A última viagem',
          paragraphs: [
            'O grupo segue para Insomnia, a capital destruída de Lucis.',
            'No caminho, Noctis precisa enfrentar Ifrit, um dos Astrals, agora corrompido pela Praga das Estrelas. A batalha representa o confronto definitivo com as forças que transformaram o mundo em um lugar de escuridão.',
            'Após a vitória, os amigos chegam ao confronto final contra Ardyn.',
          ],
        },
        {
          title: 'O duelo entre os dois reis',
          paragraphs: [
            'Ardyn finalmente revela toda a extensão de sua vingança. Ele quer que Noctis sofra e que a linhagem de Somnus seja destruída.',
            'Os dois travam uma batalha em que utilizam poderes extraordinários, incluindo as habilidades reais de Lucis.',
            'Noctis vence.',
            'Mas matar Ardyn não é suficiente. A corrupção precisa ser eliminada de sua origem, e a profecia exige o sacrifício do verdadeiro rei.',
          ],
        },
        {
          title: 'O sacrifício de Noctis',
          paragraphs: [
            'Depois da batalha, Noctis se despede dos companheiros. Ele sabe que não poderá continuar ao lado deles.',
            'A cena da despedida ganha força porque o príncipe finalmente compreende o que seus amigos significam para ele. Ao longo da jornada, ele muitas vezes foi imaturo, fechado e incapaz de expressar seus sentimentos. Agora, diante da morte, reconhece o valor daqueles que nunca o abandonaram.',
            'Ele entra na sala do trono e aceita o destino que lhe foi imposto.',
            'Utilizando o poder do Cristal, do Anel dos Lucii e dos antigos reis de Lucis, Noctis sacrifica sua vida para eliminar a Praga das Estrelas. No plano espiritual, ele também derrota definitivamente Ardyn, encerrando o ciclo de corrupção e vingança.',
          ],
          emphasis: 'A luz retorna ao mundo, mas Noctis não sobrevive.',
        },
      ],
      closingParagraphs: [
        'O último momento mostra Noctis e Lunafreya juntos no além, sentados no trono como se finalmente pudessem realizar o casamento que lhes foi negado em vida.',
        'É uma conclusão agridoce: Eos é salva, mas o preço é a morte do protagonista e da mulher que ele amava.',
        'A história principal termina com a ideia de que Noctis finalmente deixou de ser apenas um príncipe destinado a herdar uma coroa. Ele se tornou um rei porque escolheu salvar os outros, mesmo sabendo que não poderia desfrutar do mundo que ajudou a salvar.',
      ],
    },
    {
      id: 'ffxv-09-dlcs',
      number: '9',
      title: 'Os DLCs — O que cada um acrescenta à história',
      hasSpoiler: true,
      paragraphs: [
        'Os episódios adicionais são importantes porque mostram acontecimentos que o jogo principal não desenvolve por completo. Cada um acompanha outro protagonista e revela suas motivações, suas perdas e decisões.',
      ],
      cards: [
        {
          title: '1. Episode Gladiolus',
          meta: 'Durante a viagem',
          paragraphs: [
            'Após ser derrotado por Ravus, Gladiolus sente que não é forte o suficiente para proteger Noctis. Ele deixa temporariamente o grupo para enfrentar uma prova ancestral, acompanhado por Cor.',
            'O desafio culmina em um confronto com Gilgamesh, um lendário guerreiro que testa a capacidade de Gladiolus de se tornar o escudo digno do futuro rei.',
          ],
          highlightLabel: 'O que acrescenta',
          highlightText:
            'Explica a ausência temporária de Gladiolus no jogo principal e mostra que sua força física é apenas uma parte de sua responsabilidade.',
        },
        {
          title: '2. Episode Prompto',
          meta: 'Capítulos intermediários',
          paragraphs: [
            'Separado dos amigos após cair do trem, Prompto é capturado e levado a uma instalação imperial. Lá, descobre a verdade sobre sua origem e sua ligação com as pesquisas que produziram soldados artificiais e demônios.',
            'Ele percebe que seu passado é muito mais sombrio do que imaginava e precisa decidir se permitirá que isso defina quem ele é.',
            'Aranea acaba ajudando Prompto, e os dois enfrentam as forças imperiais.',
          ],
          highlightLabel: 'O que acrescenta',
          highlightText:
            'Aprofunda a insegurança de Prompto, explica sua ligação com o império e transforma sua amizade com Noctis em algo ainda mais significativo.',
        },
        {
          title: '3. Episode Ignis',
          meta: 'Durante a tragédia de Altissia',
          paragraphs: [
            'O DLC acompanha Ignis enquanto ele tenta resgatar Noctis durante o caos provocado pela batalha contra Leviatã.',
            'Para proteger o príncipe, Ignis toma decisões extremas e sofre as consequências que o deixam cego. Sua lealdade deixa de ser apenas uma obrigação da família Scientia: torna-se uma escolha pessoal.',
            'O episódio também aprofunda sua relação com Ravus, irmão de Luna, que passa a lutar ao lado dele quando os interesses dos dois se alinham.',
          ],
          highlightLabel: 'O que acrescenta',
          highlightText:
            'É uma das histórias mais importantes para compreender o preço que cada amigo paga para que Noctis possa continuar sua jornada.',
          footerNote: 'O DLC possui um desfecho alternativo, explicado na seção 13.',
        },
        {
          title: '4. Episode Ardyn',
          meta: '35 anos antes do jogo',
          paragraphs: [
            'Acompanhamos Ardyn depois de séculos de confinamento. Ele retorna à civilização e começa a executar seu plano de vingança contra a linhagem de Lucis.',
            'O episódio revela personagens do passado, incluindo Aera e Somnus, e mostra como Ardyn se transforma no antagonista que Noctis encontrará milhares de anos depois, na escala de sua existência.',
          ],
          highlightLabel: 'O que acrescenta',
          highlightText:
            'Muda nossa compreensão do vilão e mostra como a busca por vingança passa a dominar sua vida.',
        },
      ],
    },
    {
      id: 'ffxv-10-comrades',
      number: '10',
      title: 'Comrades — Os guerreiros que lutaram na escuridão',
      paragraphs: [
        'Final Fantasy XV: Comrades é uma expansão multiplayer que também recebeu uma versão independente.',
        'Em vez de controlar Noctis e seus amigos, o jogador cria um personagem pertencente aos Glaives, guerreiros que utilizam poderes mágicos para defender Lucis.',
        'A história se passa principalmente durante o período em que Noctis está ausente, enquanto a escuridão domina o mundo. Os Glaives tentam proteger os sobreviventes e manter alguma esperança de resistência.',
        'A expansão ajuda a preencher o intervalo de dez anos entre o desaparecimento de Noctis e seu retorno. Seu foco, porém, é uma perspectiva diferente da história principal, com missões cooperativas, progressão de personagem e combate.',
      ],
      callout: {
        label: 'Vale jogar?',
        text: 'Sim, se você quiser conhecer melhor o destino de Lucis durante a escuridão. Para entender o arco emocional de Noctis, os quatro episódios individuais são mais importantes. A Square Enix descreve Comrades como parte do conteúdo expandido de Final Fantasy XV.',
      },
    },
    {
      id: 'ffxv-11-obras-externas',
      number: '11',
      title: 'As obras fora do jogo',
      paragraphs: [
        'A narrativa de Final Fantasy XV foi concebida como um universo multimídia. O filme e o anime não são apenas curiosidades: complementam partes do enredo, principalmente o início da história e o passado dos personagens.',
      ],
      cards: [
        {
          title: 'Kingsglaive: Final Fantasy XV',
          meta: 'Filme de animação CGI · 2016',
          paragraphs: [
            'Acompanha Nyx Ulric e os guerreiros Kingsglaive durante a invasão de Insomnia. Mostra a queda do reino, os últimos esforços de Regis, a fuga de Luna e a traição de Niflheim.',
            'É a obra externa mais importante para entender como o mundo de Noctis desmorona enquanto ele está fora da capital.',
          ],
          footerNote: 'Quando assistir: antes de começar o jogo ou logo após os acontecimentos iniciais.',
        },
        {
          title: 'Brotherhood: Final Fantasy XV',
          meta: 'Anime · 5 episódios',
          paragraphs: [
            'Explora a infância e a adolescência dos quatro amigos. Mostra como Prompto se aproximou de Noctis, como Gladiolus passou a respeitá-lo e como Ignis assumiu o papel de conselheiro.',
            'Também revela experiências que ajudam a entender as inseguranças de Noctis e a relação de confiança que une o grupo.',
          ],
          footerNote: 'Quando assistir: antes ou durante os primeiros capítulos do jogo.',
        },
        {
          title: 'Episode Ardyn — Prologue',
          meta: 'Curta de animação',
          paragraphs: [
            'Serve como introdução ao DLC de Ardyn. Apresenta elementos de seu passado e prepara o espectador para os acontecimentos que explicam sua relação com a família real.',
          ],
          footerNote: 'Quando assistir: imediatamente antes de Episode Ardyn.',
        },
        {
          title: 'Final Fantasy XV: The Dawn of the Future',
          meta: 'Romance · 2019',
          paragraphs: [
            'Apresenta um caminho alternativo para a história. Desenvolve o destino de Ardyn, Aranea, Luna e Noctis, partindo da ideia de que os personagens poderiam desafiar a própria profecia.',
            'É especialmente importante porque contém material que seria explorado em DLCs posteriores, mas que acabaram cancelados.',
          ],
          footerNote: 'Quando ler: depois de terminar o jogo principal e os DLCs lançados.',
        },
      ],
    },
    {
      id: 'ffxv-12-dawn-of-the-future',
      number: '12',
      title: 'The Dawn of the Future — O final alternativo que nunca virou DLC',
      hasSpoiler: true,
      paragraphs: [
        'Este é um dos aspectos mais curiosos da franquia.',
        'Depois de lançar Episode Ardyn, a Square Enix planejava continuar expandindo a história com quatro novos episódios. Apenas o primeiro, de Ardyn, chegou ao público. Os outros foram cancelados, e parte do conteúdo planejado foi transformada no romance The Dawn of the Future.',
        'O livro não deve ser tratado como uma simples explicação adicional do final original. Ele apresenta uma versão alternativa dos acontecimentos.',
      ],
      subsections: [
        {
          title: 'Episode Ardyn — A origem do conflito',
          paragraphs: [
            'O episódio lançado acompanha a transformação de Ardyn em inimigo da família real. Seu passado deixa claro que sua vingança tem raízes numa injustiça antiga, embora não justifique os crimes que ele comete.',
          ],
        },
        {
          title: 'Episode Aranea — A queda do império',
          paragraphs: [
            'A história planejada para Aranea foi incorporada ao romance. Durante o colapso de Niflheim, ela precisa lidar com a destruição do império e proteger pessoas vulneráveis.',
            'A narrativa amplia a perspectiva sobre os soldados e civis que vivem em um mundo destruído pela guerra e pela Praga das Estrelas.',
          ],
        },
        {
          title: 'Episode Lunafreya — Uma segunda chance',
          paragraphs: [
            'Na história alternativa, Luna não permanece simplesmente como a figura trágica que morre em Altissia.',
            'Ela desperta e descobre que seu corpo sofreu uma transformação extraordinária. A partir daí, sua jornada ganha um novo rumo, permitindo que ela participe diretamente da luta contra o destino imposto pelos deuses.',
            'É uma mudança importante em relação à narrativa original: Luna passa a ter a possibilidade de agir sobre o próprio futuro, em vez de existir apenas como alguém que prepara o caminho para Noctis.',
          ],
        },
        {
          title: 'Episode Noctis — Desafiar os deuses',
          paragraphs: [
            'A parte final acompanha Noctis diante da escolha de aceitar a profecia ou tentar construir outro futuro.',
            'O romance questiona se o mundo precisa necessariamente ser salvo por meio do sacrifício do verdadeiro rei. No lugar de aceitar passivamente a ordem estabelecida, os personagens procuram desafiar as forças responsáveis por suas tragédias.',
          ],
        },
      ],
      callout: {
        label: 'A diferença fundamental',
        text: 'No jogo original, Noctis aceita seu destino e morre para salvar Eos. Em The Dawn of the Future, a história explora a possibilidade de romper esse ciclo e criar um novo desfecho.',
      },
      closingParagraphs: [
        'O livro foi publicado em inglês e japonês, entre outras edições regionais; vale verificar a disponibilidade da edição em português antes de comprar.',
      ],
    },
    {
      id: 'ffxv-13-episode-ignis',
      number: '13',
      title: 'E o final alternativo de Episode Ignis?',
      hasSpoiler: true,
      paragraphs: [
        'Há uma distinção importante entre os dois tipos de final alternativo de Final Fantasy XV.',
        'Em Episode Ignis, durante os acontecimentos de Altissia, o jogador pode tomar uma decisão diferente quando Ignis enfrenta Ardyn. Essa escolha leva a um caminho alternativo no qual Ignis tenta impedir que Noctis siga o destino previsto.',
        'Esse desfecho é uma possibilidade apresentada dentro do próprio DLC. Ele não substitui o final oficial do jogo principal.',
        'Já The Dawn of the Future é uma narrativa alternativa mais ampla, que dá novos rumos a vários personagens e foi concebida a partir dos episódios que acabaram cancelados.',
      ],
    },
    {
      id: 'ffxv-14-ordem-recomendada',
      number: '14',
      title: 'Ordem recomendada para consumir tudo',
      paragraphs: [
        'Se a ideia é conhecer o universo inteiro sem perder as conexões, siga esta ordem:',
      ],
      orderedItems: [
        {
          step: 1,
          title: 'Brotherhood: Final Fantasy XV',
          subtitle: '5 episódios curtos',
          description: 'Conheça a origem das amizades e o passado dos quatro protagonistas.',
        },
        {
          step: 2,
          title: 'Kingsglaive: Final Fantasy XV',
          subtitle: 'Filme',
          description: 'Entenda a invasão de Insomnia e a morte de Regis. É o complemento mais importante para o começo do jogo.',
        },
        {
          step: 3,
          title: 'Final Fantasy XV: Royal Edition',
          subtitle: 'Jogo principal com conteúdo adicional',
          description: 'Termine a campanha até o final. A Royal Edition inclui conteúdo adicional importante, especialmente para a parte final da aventura.',
        },
        {
          step: 4,
          title: 'Episode Gladiolus e Episode Prompto',
          description: 'Explore o passado imediato e as jornadas pessoais dos dois amigos.',
        },
        {
          step: 5,
          title: 'Episode Ignis',
          description: 'Entenda melhor a cegueira de Ignis e veja seu caminho alternativo.',
        },
        {
          step: 6,
          title: 'Episode Ardyn — Prologue e Episode Ardyn',
          description: 'Descubra o passado do antagonista e suas motivações.',
        },
        {
          step: 7,
          title: 'Comrades',
          description: 'Conheça a luta dos Glaives durante a era de escuridão.',
        },
        {
          step: 8,
          title: 'The Dawn of the Future',
          description: 'Termine com o desfecho alternativo, que revisita o destino de Ardyn, Luna, Aranea e Noctis.',
        },
      ],
      closingParagraphs: [
        'A ordem não é a única possível: os DLCs individuais acontecem em pontos diferentes da campanha, então você pode jogá-los nas pausas correspondentes da história. A sequência acima é mais prática se quiser entender primeiro o arco principal e depois explorar os complementos.',
      ],
    },
    {
      id: 'ffxv-15-especial',
      number: '15',
      title: 'O que torna Final Fantasy XV especial?',
      paragraphs: [
        'Apesar de toda a mitologia, das guerras e dos deuses, a história de Final Fantasy XV é essencialmente sobre quatro amigos.',
        'O jogo começa com um príncipe que ainda não está preparado para ser rei. Ao longo da jornada, ele aprende a lidar com a perda, a responsabilidade e a impossibilidade de controlar tudo o que acontece com as pessoas que ama.',
        'Gladiolus aprende que proteger Noctis significa também confrontá-lo. Ignis demonstra que a lealdade pode exigir sacrifícios irreversíveis. Prompto descobre que sua origem não determina o valor de sua amizade.',
        'E Noctis entende, tarde demais para desfrutar do próprio futuro, que ser rei não significa possuir um reino: significa estar disposto a fazer o que é necessário para que os outros possam viver.',
        'É por isso que as fotografias de Prompto são tão importantes. Ao longo do jogo, elas registram momentos simples — refeições, paisagens, brincadeiras e pequenas aventuras. No final, quando Noctis precisa escolher uma fotografia para levar consigo, ele está escolhendo a memória que deseja preservar de sua vida.',
        'Não é apenas a história de um herói que salva o mundo. É a história de um jovem que perde quase tudo, mas não perde o significado das pessoas que caminharam ao seu lado.',
      ],
      callout: {
        label: 'Conclusão',
        text: 'O jogo principal oferece o final mais trágico e coerente com a profecia; os DLCs aprofundam os personagens; e The Dawn of the Future permite imaginar um universo em que eles tentam escapar desse destino. Para conhecer verdadeiramente Final Fantasy XV, vale explorar as três perspectivas.',
      },
      references: [
        'Square Enix — Final Fantasy XV: história e personagens oficiais',
        'Brotherhood: Final Fantasy XV — site oficial',
        'Episode Ardyn — anúncio oficial',
        'The Dawn of the Future — página oficial do livro',
      ],
    },
  ],
};

export interface SeededStoryEntry {
  gameId: string;
  matchTitles: string[];
  story: GameStory;
}

export const SEEDED_STORY_ENTRIES: SeededStoryEntry[] = [
  {
    gameId: FFXV_GAME_ID,
    matchTitles: ['final fantasy xv', 'final fantasy 15'],
    story: FFXV_STORY,
  },
  {
    gameId: FFXVI_GAME_ID,
    matchTitles: ['final fantasy xvi', 'final fantasy 16'],
    story: FFXVI_STORY,
  },
  {
    gameId: FFVII_REMAKE_GAME_ID,
    matchTitles: [
      'final fantasy vii remake intergrade',
      'final fantasy vii remake',
      'final fantasy 7 remake',
    ],
    story: FFVII_REMAKE_STORY,
  },
  {
    gameId: FFVII_REBIRTH_GAME_ID,
    matchTitles: ['final fantasy vii rebirth', 'final fantasy 7 rebirth'],
    story: FFVII_REBIRTH_STORY,
  },
  {
    gameId: RE7_GAME_ID,
    matchTitles: ['resident evil 7: biohazard', 'resident evil 7'],
    story: RE7_STORY,
  },
  {
    gameId: RE_VILLAGE_GAME_ID,
    matchTitles: ['resident evil village', 'resident evil 8', 'resident evil 8: village'],
    story: RE_VILLAGE_STORY,
  },
  {
    gameId: RE_REQUIEM_GAME_ID,
    matchTitles: ['resident evil requiem', 'resident evil 9', 'resident evil 9: requiem'],
    story: RE_REQUIEM_STORY,
  },
  {
    gameId: DRAGON_AGE_VEILGUARD_GAME_ID,
    matchTitles: ['dragon age: the veilguard', 'dragon age veilguard'],
    story: DRAGON_AGE_VEILGUARD_STORY,
  },
  {
    gameId: TOMB_RAIDER_2013_GAME_ID,
    matchTitles: ['tomb raider (2013)', 'tomb raider', 'tomb raider 2013'],
    story: TOMB_RAIDER_2013_STORY,
  },
  {
    gameId: RISE_OF_THE_TOMB_RAIDER_GAME_ID,
    matchTitles: ['rise of the tomb raider', 'rise of the tomb raider: 20 year celebration'],
    story: RISE_OF_THE_TOMB_RAIDER_STORY,
  },
  {
    gameId: SHADOW_OF_THE_TOMB_RAIDER_GAME_ID,
    matchTitles: ['shadow of the tomb raider', 'shadow of the tomb raider: definitive edition'],
    story: SHADOW_OF_THE_TOMB_RAIDER_STORY,
  },
  {
    gameId: STELLAR_BLADE_GAME_ID,
    matchTitles: ['stellar blade'],
    story: STELLAR_BLADE_STORY,
  },
  {
    gameId: STEELRISING_GAME_ID,
    matchTitles: ['steelrising'],
    story: STEELRISING_STORY,
  },
  {
    gameId: LIES_OF_P_GAME_ID,
    matchTitles: ['lies of p', 'lies of p: overture'],
    story: LIES_OF_P_STORY,
  },
];

export function findBuiltInStoryForGame(
  game?: { id: string; title: string } | null
): GameStory | undefined {
  if (!game) return undefined;
  const normalizedTitle = game.title.trim().toLowerCase();
  const entry = SEEDED_STORY_ENTRIES.find(
    (item) => item.gameId === game.id || item.matchTitles.includes(normalizedTitle)
  );
  return entry?.story;
}

export const INITIAL_GAME_STORIES: Record<string, GameStory> = {
  [FFXV_GAME_ID]: FFXV_STORY,
  [FFXVI_GAME_ID]: FFXVI_STORY,
  [FFVII_REMAKE_GAME_ID]: FFVII_REMAKE_STORY,
  [FFVII_REBIRTH_GAME_ID]: FFVII_REBIRTH_STORY,
  [RE7_GAME_ID]: RE7_STORY,
  [RE_VILLAGE_GAME_ID]: RE_VILLAGE_STORY,
  [RE_REQUIEM_GAME_ID]: RE_REQUIEM_STORY,
  [DRAGON_AGE_VEILGUARD_GAME_ID]: DRAGON_AGE_VEILGUARD_STORY,
  [TOMB_RAIDER_2013_GAME_ID]: TOMB_RAIDER_2013_STORY,
  [RISE_OF_THE_TOMB_RAIDER_GAME_ID]: RISE_OF_THE_TOMB_RAIDER_STORY,
  [SHADOW_OF_THE_TOMB_RAIDER_GAME_ID]: SHADOW_OF_THE_TOMB_RAIDER_STORY,
  [STELLAR_BLADE_GAME_ID]: STELLAR_BLADE_STORY,
  [STEELRISING_GAME_ID]: STEELRISING_STORY,
  [LIES_OF_P_GAME_ID]: LIES_OF_P_STORY,
};
