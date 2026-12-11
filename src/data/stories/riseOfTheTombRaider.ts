import { GameStory } from '../../types';

export const RISE_OF_THE_TOMB_RAIDER_GAME_ID = 'rise-of-the-tomb-raider';

export const RISE_OF_THE_TOMB_RAIDER_STORY: GameStory = {
  gameId: RISE_OF_THE_TOMB_RAIDER_GAME_ID,
  title: 'Rise of the Tomb Raider — A obsessão pela imortalidade',
  subtitle: 'O legado de Richard Croft, a Fonte Divina, a organização Trinity, a cidade perdida de Kitezh e os DLCs da aventura',
  updatedAt: '2026-12-11',
  intro: [
    'Segundo capítulo da nova trilogia de Lara Croft, Rise of the Tomb Raider (2015) mostra a protagonista já transformada pela experiência em Yamatai. Agora, porém, o perigo não vem apenas do ambiente hostil: vem da própria obsessão em provar que o sobrenatural existe e reabilitar o nome de seu pai.',
    'Na busca pela lendária Fonte Divina nas montanhas geladas da Sibéria, Lara entra em rota de colisão direta com a organização secreta Trinity e descobre verdades dolorosas sobre sua família e o verdadeiro preço da imortalidade.',
  ],
  sections: [
    {
      id: 'rottr-01-legado-richard',
      number: '1',
      title: 'O legado de Richard Croft',
      paragraphs: [
        'Após sobreviver aos horrores sobrenaturais de Yamatai, Lara tenta convencer o mundo de que os fenômenos que testemunhou eram reais, mas encontra ceticismo e descrédito. Isso a faz relembrar a trajetória de seu pai, Lord Richard Croft, um arqueólogo brilhante cuja reputação foi destruída quando ele passou a pesquisar artefatos ligados à imortalidade.',
        'Antes de morrer em circunstâncias tratadas como suicídio, Richard investigava a lenda do Profeta Imortal e da cidade perdida de Kitezh. Convencida de que o pai estava certo o tempo todo, Lara mergulha em suas anotações antigas e parte em busca da mesma pista para restaurar sua honra.',
      ],
    },
    {
      id: 'rottr-02-fonte-divina',
      number: '2',
      title: 'A descoberta da Fonte Divina e a viagem à Sibéria',
      paragraphs: [
        'As pesquisas levam Lara primeiro à Síria e depois às regiões congeladas da Sibéria, sempre com o apoio leal de seu amigo Jonah Maiava. O objetivo é encontrar a Fonte Divina, uma relíquia ancestral capaz de conceder a imortalidade.',
        'Logo fica evidente que Lara não está sozinha nessa corrida: a misteriosa e poderosa organização secreta Trinity — armada com recursos militares, influência global e fanatismo ideológico — também busca a Fonte Divina para controlar seu poder.',
        'Na Sibéria, Lara descobre que a relíquia está escondida na mítica cidade de Kitezh e é protegida há séculos por uma comunidade isolada de descendentes dos seguidores do Profeta, que temem o preço terrível que o artefato cobra de quem tenta possuí-lo.',
      ],
    },
    {
      id: 'rottr-03-ana-konstantin-trinity',
      number: '3',
      title: 'Ana, Konstantin e a sombra da Trinity',
      hasSpoiler: true,
      paragraphs: [
        'A busca pela Fonte Divina se torna profundamente pessoal quando Lara descobre que a Trinity está infiltrada em sua própria história familiar e ligada diretamente à morte de Richard Croft.',
      ],
      cards: [
        {
          title: 'Ana',
          subtitle: 'A traição mais próxima',
          paragraphs: [
            'Ex-companheira de Richard Croft e figura muito próxima de Lara durante sua juventude. Em uma reviravolta dolorosa, revela-se como agente da Trinity — gravemente doente, ela deseja a Fonte Divina para salvar a própria vida.',
          ],
        },
        {
          title: 'Konstantin',
          subtitle: 'O braço armado da Trinity',
          paragraphs: [
            'Irmão de Ana e comandante militar implacável das forças da Trinity na Sibéria. Acredita cumprir uma missão sagrada e está disposto a massacrar os habitantes do vale para garantir o artefato à irmã e à organização.',
          ],
        },
        {
          title: 'Jacob',
          subtitle: 'O líder misterioso dos Remanescentes',
          paragraphs: [
            'Guia sereno e sábio da comunidade local que protege os segredos de Kitezh. Ele ajuda Lara a compreender que a obsessão em controlar relíquias antigas pode ser tão destrutiva quanto a própria Trinity.',
          ],
        },
      ],
      closingParagraphs: [
        'A revelação de que a Trinity esteve por trás do assassinato de Richard Croft — disfarçado de suicídio — alimenta ainda mais a determinação de Lara em deter a organização.',
      ],
    },
    {
      id: 'rottr-04-kitezh',
      number: '4',
      title: 'A cidade perdida de Kitezh',
      hasSpoiler: true,
      paragraphs: [
        'À medida que Lara avança pelas ruínas congeladas e ajuda os Remanescentes a resistir ao ataque da Trinity, a verdadeira identidade de Jacob é revelada: ele próprio é o Profeta Imortal, vivendo há séculos sob o efeito da Fonte Divina para proteger seu povo e manter o artefato longe de mãos ambiciosas.',
        'Sob o gelo de Kitezh, os antigos guerreiros Imortais despertam para defender a cidade contra todos os invasores. Enquanto a Trinity rompe as defesas antigas usando armamento moderno, Jacob alerta Lara de que a imortalidade não é uma bênção sem consequências: ela aprisiona, corrompe e transforma quem a controla em alvo eterno da ganância humana.',
      ],
    },
    {
      id: 'rottr-05-queda-fonte-divina',
      number: '5',
      title: 'A queda da Fonte Divina e o final',
      hasSpoiler: true,
      paragraphs: [
        'No clímax dentro da câmara central de Kitezh, Lara enfrenta e derrota Konstantin, encerrando o avanço militar da Trinity na Sibéria. Em seguida, Ana tenta reivindicar a Fonte Divina para curar sua doença terminal.',
        'Diante do artefato, Lara percebe que o único modo de impedir que a Trinity — ou qualquer outra força — abuse daquele poder é destruí-lo de vez.',
      ],
      subsections: [
        {
          title: 'A renúncia ao poder',
          paragraphs: [
            'Lara quebra a Fonte Divina. A destruição da relíquia encerra instantaneamente a imortalidade dos guerreiros e do próprio Jacob, que aceita o fim em paz, agradecido por finalmente poder descansar sabendo que seu povo está livre.',
            'Ana sobrevive ao colapso e tenta justificar suas ações, mas é executada à distância por um atirador oculto da própria Trinity antes de revelar tudo o que sabia — deixando claro que a organização possui lideranças ainda maiores nas sombras.',
          ],
          emphasis: 'Pela primeira vez, Lara renuncia deliberadamente a um grande poder arqueológico por entender que certas descobertas não devem ser controladas.',
        },
      ],
      closingParagraphs: [
        'Lara retorna para casa com provas de que o pai não estava louco, mas a descoberta sobre a morte de Richard Croft e a ameaça contínua da Trinity a colocam em uma nova cruzada que conduzirá diretamente aos eventos de Shadow of the Tomb Raider.',
      ],
    },
    {
      id: 'rottr-06-dlcs',
      number: '6',
      title: 'Os DLCs e expansões de Rise of the Tomb Raider',
      paragraphs: [
        'A edição 20 Year Celebration reúne conteúdos adicionais que aprofundam tanto o mistério da Sibéria quanto o passado emocional de Lara Croft:',
      ],
      cards: [
        {
          title: 'Baba Yaga: The Temple of the Witch',
          meta: 'Expansão narrativa · Vale dos Remanescentes',
          paragraphs: [
            'Lara investiga o desaparecimento de um morador em um vale temido por suposta bruxaria. Enfrentando alucinações intensas causadas por um pólen tóxico, ela desvenda uma história de dor e vingança por trás da lenda da bruxa Baba Yaga.',
          ],
        },
        {
          title: 'Blood Ties (Laços de Sangue)',
          meta: 'Expansão essencial · Mansão Croft',
          paragraphs: [
            'Exploração narrativa dentro da antiga Mansão Croft para provar o direito de Lara sobre a propriedade familiar. Reúne cartas, memórias de infância e revelações íntimas sobre o relacionamento entre Richard e Amelia Croft.',
          ],
          highlightLabel: 'Destaque',
          highlightText: 'Considerado essencial para compreender o peso emocional do passado familiar de Lara.',
        },
        {
          title: 'Cold Darkness Awakened',
          meta: 'Modo desafio · Base soviética',
          paragraphs: [
            'Lara precisa conter uma ameaça biológica liberada em uma antiga instalação militar da Guerra Fria na Sibéria, combinando combate, resgate e sobrevivência.',
          ],
        },
        {
          title: "Lara's Nightmare",
          meta: 'Modo extra · 20 Year Celebration',
          paragraphs: [
            'Reinterpretação sombria da Mansão Croft tomada por criaturas de pesadelo, oferecendo ação direta em um cenário alternativo.',
          ],
        },
      ],
      callout: {
        label: 'Tema central de Rise of the Tomb Raider',
        text: 'Obsessão: a necessidade de provar que o pai estava certo transforma Lara em uma exploradora implacável, testando o limite entre busca pela verdade e imprudência.',
      },
    },
  ],
};
