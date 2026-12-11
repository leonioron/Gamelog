import { GameStory } from '../../types';

export const STEELRISING_GAME_ID = 'steelrising';

export const STEELRISING_STORY: GameStory = {
  gameId: STEELRISING_GAME_ID,
  title: 'Steelrising — A história completa',
  subtitle: 'A Revolução Francesa alternativa de 1789, Aegis, a conspiração de Luís XVI e Cagliostro, os desfechos políticos e o DLC Cagliostro\'s Secrets',
  updatedAt: '2026-12-11',
  intro: [
    'Lançado em 8 de setembro de 2022 pelo estúdio francês Spiders, Steelrising é um Action RPG / Soulslike ambientado em uma versão alternativa e sombria da Revolução Francesa de 1789.',
    'Nesta história, o rei Luís XVI esmagou a revolta popular usando um exército implacável de autômatos mecânicos, mergulhando Paris em sangue e ferro. No centro desse conflito está Aegis — uma autômata criada para servir à corte que acaba segurando nas mãos o destino político da França.',
  ],
  sections: [
    {
      id: 'sr-01-universo',
      number: '1',
      title: 'O universo de Steelrising',
      paragraphs: [
        'Em 1789, Paris não vive apenas uma convulsão política: a cidade é um campo de guerra ocupado por máquinas letais. Em vez de ceder às pressões populares da Revolução Francesa, o rei Luís XVI lançou nas ruas legiões de autômatos mecânicos para silenciar qualquer tentativa de rebelião.',
        'Os cidadãos se escondem entre barricadas, igrejas e palácios incendiados enquanto grandes figuras históricas da Revolução tentam se organizar na clandestinidade para descobrir como deter o exército mecânico do rei.',
      ],
    },
    {
      id: 'sr-02-aegis',
      number: '2',
      title: 'A protagonista: Aegis',
      paragraphs: [
        'Aegis é uma obra-prima da engenharia mecânica criada pelo inventor Eugène de Vaucanson. Originalmente concebida como dançarina mecânica e guarda-costas pessoal da rainha Maria Antonieta, ela é diferente dos demais autômatos que aterrorizam Paris.',
        'Ágil, silenciosa e capaz de aprender, falar e tomar decisões complexas, Aegis pode ser adaptada em combate com armas variadas — de lâminas rápidas e leques metálicos a martelos pesados e equipamentos elementais de fogo, gelo e eletricidade. Mais importante ainda, ela carrega um segredo profundo sobre a própria origem de sua consciência.',
      ],
    },
    {
      id: 'sr-03-personagens',
      number: '3',
      title: 'Os personagens principais',
      cards: [
        {
          title: 'Maria Antonieta',
          subtitle: 'A rainha aprisionada em Saint-Cloud',
          paragraphs: [
            'Isolada longe de Paris e temendo pela vida de seus filhos após perceber que o marido perdeu o controle sobre o próprio exército mecânico, é ela quem envia Aegis à capital em busca de respostas e de Eugène de Vaucanson.',
          ],
        },
        {
          title: 'Luís XVI',
          subtitle: 'O rei tomado pela paranoia',
          paragraphs: [
            'Principal antagonista político da narrativa. Obcecado por manter o trono absoluto e influenciado por forças ocultas na corte, ordena que seus autômatos esmaguem Paris sem piedade.',
          ],
        },
        {
          title: 'Marquês de Lafayette',
          subtitle: 'Líder moderado da resistência',
          paragraphs: [
            'Militar experiente que organiza a resistência parisiense contra as máquinas reais, defendendo uma transição política controlada que evite o caos total.',
          ],
        },
        {
          title: 'Conde de Cagliostro',
          subtitle: 'O manipulador por trás da tecnologia',
          paragraphs: [
            'Figura enigmática ligada ao ocultismo e à ciência proibida. É o verdadeiro arquiteto da tecnologia sombria que alimenta os autômatos de Luís XVI.',
          ],
        },
        {
          title: 'Eugène de Vaucanson',
          subtitle: 'O engenheiro criador de Aegis',
          paragraphs: [
            'Gênio inventor que construiu Aegis e conhece tanto os segredos das máquinas quanto o preço humano escondido na criação dos autômatos mais avançados.',
          ],
        },
      ],
    },
    {
      id: 'sr-04-historia-principal',
      number: '4',
      title: 'A história principal — do início ao fim',
      hasSpoiler: true,
      subsections: [
        {
          title: '1. A missão da rainha',
          paragraphs: [
            'A jornada começa no palácio de Saint-Cloud, onde Maria Antonieta incumbe Aegis de infiltrar-se em Paris, encontrar seu criador Vaucanson, descobrir o que levou Luís XVI à loucura e garantir a segurança dos filhos reais.',
          ],
        },
        {
          title: '2. Paris sob o domínio das máquinas',
          paragraphs: [
            'Percorrendo bairros emblemáticos como Les Invalides, Luxemburgo, o Louvre e a Bastilha, Aegis encontra sobreviventes e revolucionários como Lafayette, Mirabeau, Robespierre e Bailly.',
            'Para avançar e libertar figuras-chave capturadas pelo regime, Aegis precisa derrotar os colossais Titãs mecânicos — máquinas gigantescas que guardam cada setor da cidade e carregam ecos sinistros da corte real.',
          ],
        },
        {
          title: '3. A conspiração por trás do reinado',
          paragraphs: [
            'As pistas recolhidas na oficina de Vaucanson e nas prisões reais revelam que o exército de autômatos não é apenas fruto de engenharia mecânica convencional: o Conde de Cagliostro está por trás de experimentos brutais envolvendo essências humanas, manipulação mental e energias sombrias para animar os autômatos mais poderosos.',
          ],
        },
        {
          title: '4. A revolução também é uma disputa política',
          paragraphs: [
            'Enquanto luta contra as máquinas, Aegis percebe que os próprios revolucionários estão divididos sobre o futuro da França. Figuras como Lafayette defendem reformas constitucionais moderadas, enquanto alas mais radicais lideradas por Robespierre desejam uma ruptura total.',
            'As investigações e missões secundárias concluídas por Aegis ao longo da campanha influenciam diretamente quem sairá fortalecido dessa disputa política após a queda do rei.',
          ],
        },
        {
          title: '5. O caminho até Versalhes',
          paragraphs: [
            'Com Paris mobilizada, Aegis marcha até o Palácio de Versalhes para encerrar o reinado de terror. No confronto final dentro da fortaleza real, ela enfrenta a temível Rainha de Ferro (Iron Queen) — uma criação mecânica monstruosa ligada à obsessão da corte — e põe fim ao poder militar de Luís XVI.',
          ],
        },
        {
          title: '6. O segredo de Athénaïs e o desfecho',
          paragraphs: [
            'Na reta final, Aegis descobre a verdade sobre sua própria identidade: sua consciência única está ligada à memória e à essência de Athénaïs, a falecida filha de Eugène de Vaucanson, explicando por que ela sente empatia e questiona ordens como nenhuma outra máquina.',
            'Aegis frustra os planos de Cagliostro, e Luís XVI cai definitivamente diante da Revolução, caminhando para seu destino histórico. Dependendo das escolhas e alianças feitas por Aegis nas missões secundárias, o desfecho político da França muda — determinando que facção revolucionária assumirá o poder e qual será o papel da própria Aegis no novo mundo.',
          ],
          emphasis: 'Uma máquina construída para servir à monarquia acaba decidindo o rumo da liberdade de toda uma nação.',
        },
      ],
    },
    {
      id: 'sr-05-dlc-cagliostro',
      number: '5',
      title: "O DLC — Cagliostro's Secrets",
      hasSpoiler: true,
      paragraphs: [
        "Disponível após avançar além da área da Bastilha na campanha principal, a expansão Cagliostro's Secrets aprofunda o lado mais sombrio e conspiratório do enredo.",
        'A trama começa com o desaparecimento do jornalista e revolucionário Jacques Pierre Brissot. Seguindo pistas pela capital, Aegis é conduzida ao sinistro Hospital Saint-Louis, uma instituição fechada por ordem do próprio rei.',
        'Lá dentro, Aegis descobre experimentos secretos conduzidos por Cagliostro envolvendo mesmerismo, cobaias humanas e novos protótipos de autômatos. A expansão adiciona novas máquinas inimigas, chefes desafiadores, armas inéditas, trajes e revelações diretas sobre os métodos ocultos que sustentavam o exército do rei.',
      ],
    },
    {
      id: 'sr-06-jogabilidade-leitura',
      number: '6',
      title: 'Jogabilidade, destaques e leitura final',
      paragraphs: [
        'Na jogabilidade, Steelrising combina combate Soulslike baseado em gestão de estamina, esquiva, contra-ataque e resfriamento rápido (mecânica de ventilar o superaquecimento de Aegis) com exploração vertical por Paris usando gancho e impulsos aéreos. Um diferencial elogiado é o Modo de Assistência configurável, que torna a história acessível mesmo a quem não costuma jogar Soulslikes.',
        'Como pontos fortes destacam-se a ambientação única de uma Paris revolucionária tomada por máquinas, a variedade de armas e builds elementais e o enredo político-filosófico; como limitações pontuais, alguns trechos repetem inimigos ou apresentam pequenas asperezas técnicas típicas de produções de médio porte.',
      ],
      callout: {
        label: 'Leitura final da história',
        text: 'Steelrising brilha na contradição de sua protagonista: uma autômata criada para obedecer à coroa que conquista consciência própria e escolhe o futuro da França — lembrando que toda tecnologia pode servir tanto ao progresso quanto à repressão, dependendo de quem a controla.',
      },
    },
  ],
};
