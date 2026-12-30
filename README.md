# Gamelog (v1.0.1) — Mobile-First Backlog, Listas & Estórias de Jogos

**Gamelog** é uma aplicação **mobile-first**, **100% offline/local-first**, com suporte completo à Web e empacotamento em **APK Android** instalável via **Capacitor**, organizada de forma direta:

$$\text{Lista de Jogos} \longrightarrow \text{Jogos} \longrightarrow \text{Estória do Jogo}$$

---

## 🚀 Funcionalidades & Estrutura Atual

1. **Identidade Visual Tátil com 4 Temas de Cores**:
   - **4 Temas Selecionáveis em Configurações** em uma grade **2×2 compacta** (salvos localmente em IndexedDB + `localStorage`, com aplicação instantânea em todas as telas, modais e barras seguras do Android):
     - **Preto Neon (Padrão)**: preto fosco `#0B0F0D` com detalhes e botões glossy em verde neon vibrante `#22C55E` e alto contraste escuro.
     - **Creme Retrô**: fundo pastel creme `#EFE7A3` pontilhado, cartões perolados e botões glossy laranja.
     - **Azul Celeste**: focado em tons de azul céu `#D5E9FF`, cartões gelo-perolados e botões glossy cobalto.
     - **Arco-Íris Pop**: visual vibrante e colorido com fundo pastel multicolorido, cartões lavanda-pérola, botões rosa coral e ícones em cores vivas.
   - **Ícone do App & Cabeçalho Dinâmico**: ícone oficial do app (Web e APK Android) em **Preto Neon**, e ícone vetorial no cabeçalho que muda automaticamente de paleta conforme o tema ativo.
   - **Tipografia**: **M PLUS Rounded 1c** (pesos 400, 500, 700, 800) para títulos, botões e textos, e **JetBrains Mono** (`tabular-nums`) para números, métricas e versões.
   - **Margens Seguras Mobile Reativas ao Tema**: barra superior e navegação inferior com ajuste nativo automático no Android (sem colidir com notificações ou botões do sistema), acompanhando a cor de fundo e o contraste dos ícones do sistema conforme o tema ativo.

2. **Detalhes do Jogo em Tela Inteira & Estória do Jogo**:
   - A tela de **Detalhes do Jogo** abre ocupando a tela inteira, com botão **Voltar** no topo e **Salvar Alterações** fixo no rodapé.
   - **Estória do Jogo (Leitor & Editor por Jogo)**: acessível diretamente dentro dos detalhes de qualquer jogo.
   - **14 guias narrativos completos embutidos 100% em texto estruturado superleve** (sem arquivos PDF pesados no APK): **Final Fantasy XV**, **Final Fantasy XVI**, **Final Fantasy VII Remake Intergrade**, **Final Fantasy VII Rebirth**, **Resident Evil 7: Biohazard**, **Resident Evil Village**, **Resident Evil Requiem**, **Dragon Age: The Veilguard**, **Tomb Raider (2013)**, **Rise of the Tomb Raider**, **Shadow of the Tomb Raider**, **Stellar Blade**, **Steelrising** e **Lies of P**.
   - **Leitura confortável**: barra rápida de capítulos, máscara/revelação de spoilers em seções sensíveis, restauração do guia original e editor completo para criar, editar, reordenar ou excluir capítulos de qualquer jogo.

3. **Seção Início (Visão Rápida)**:
   - Painel direto com 4 cards de resumo clicáveis (**Jogando**, **Zerados**, **Backlog** e **Favoritos**) que abrem a seção **Jogos** já filtrada pelo respectivo status.
   - Prévia das **2 últimas Listas de Jogos**.

4. **Seção Listas**:
   - Gerenciamento direto de todas as suas listas de jogos, rankings (`#1`, `#2`, `#3...`) com reordenação, visualização em **Pôsteres** ou **Tabela**, **Importador do Backloggd** 100% offline (**Colar HTML** ou **Texto Rápido**), exclusão em lote e **scroll infinito** (lotes de 10 itens).

5. **Seção Jogos (Biblioteca Unificada com Modal de Filtros)**:
   - Unifica o acervo e catálogo em uma única aba **Jogos**, exibindo a lista completa de títulos com **scroll infinito** em lotes de 10 jogos.
   - Barra de busca + botão único **Filtrar** que abre um **Modal de Filtros** centralizando todos os filtros combináveis: **Status & Coleção** (Todos, Jogando, Backlog, Zerados, Desejo, Favoritos, Pausado, Abandonado), **Ordenação** (Maior Nota, Ano, Título), **Gênero** e **Plataforma**.
   - Ações compactas para **Selecionar vários** (remoção contextual de favoritos, status ou exclusão de jogos) e **Cadastrar Jogo** personalizado.

6. **Seção Configurações**:
   - **Seletor de Tema de Cores** em grade compacta 2×2 com mini prévia ao vivo (**Preto Neon**, **Creme Retrô**, **Azul Celeste** e **Arco-Íris Pop**).
   - **Backup & Dados Offline**: resumo da coleção e acesso direto à exportação **JSON** (incluindo listas e estórias) e **Relatório CSV**, importação nos modos **Mesclar** ou **Substituir Tudo**, e restauração dos dados iniciais.

7. **Experiência Mobile-First & Persistência 100% Offline**:
   - Barra de navegação inferior fixa (`fixed bottom-0`) com 4 abas principais no celular (**Início**, **Listas**, **Jogos**, **Ajustes**) e navegação superior no desktop.
   - **IndexedDB** (`gamelog_offline_db`) como armazenamento primário com sincronização imediata em `localStorage`, salvando jogos, status, listas, perfil, estórias e tema escolhido.

---

## 📁 Estrutura de Pastas

```text
├── .github/workflows/
│   └── build-apk.yml          # Pipeline CI/CD para gerar APK no GitHub Actions
├── android/                   # Projeto nativo Android gerado pelo Capacitor (com plugin SystemTheme)
├── backup/                    # Backups locais em .json (uso no servidor local)
├── public/assets/             # Ícone Preto Neon e capas fallback locais (100% offline e leve no APK)
├── src/
│   ├── types/                 # Interfaces TypeScript (jogos, listas, estórias, temas, filtros)
│   ├── data/                  # Catálogo inicial (initialData.ts) e 14 estórias leves em texto (initialStories.ts + stories/)
│   ├── utils/                 # Datas locais (date.ts), CSV/validação (format.ts), parser Backloggd
│   ├── services/              # IndexedDB + localStorage (storage.ts), exportação (fileExport.ts) e tema nativo (nativeTheme.ts)
│   ├── context/               # StoreContext.tsx com estado global, temas, filtros, estórias e Toast
│   ├── components/            # Navbar, AppBrandIcon, MobileBottomNav, InfiniteScrollTrigger, views/ e modals/
│   ├── App.tsx                # Shell principal com layout, Toast e modais
│   └── index.css              # Tailwind CSS v4 + 4 temas de cores via CSS variables (neon, cream, blue, colorful)
├── capacitor.config.ts        # Configuração Capacitor (webDir: 'dist', androidScheme: 'https')
├── server.ts                  # Servidor local Express + Vite (opcional para Web/backup em disco)
├── BUILD_APK.md               # Guia passo a passo para gerar e baixar o APK Android
└── package.json               # Versão (1.0.1) e scripts Web + Capacitor (android:sync, android:open)
```

---

## 💻 Como Rodar Localmente

```bash
# 1. Instalar dependências
npm install

# 2. Iniciar servidor de desenvolvimento (http://localhost:3000)
npm run dev

# 3. Gerar build de produção estático (pasta dist/)
npm run build

# 4. Sincronizar frontend compilado com Android (Capacitor)
npm run android:sync
```

Para instruções detalhadas de como gerar e baixar o **APK instalável** automaticamente via **GitHub Actions**, consulte o arquivo [`BUILD_APK.md`](./BUILD_APK.md).

---

## 📋 Log da Versão 1.0.1

- **Novo tema padrão Preto Neon** (preto fosco com verde neon vibrante) com suporte completo a modo escuro em cards, selos de status, modais e contraste corrigido nas bordas inferiores dos botões secundários.
- **Ícone do app atualizado para Preto Neon** (Web e APK Android adaptativo/mipmaps) e **ícone dinâmico no cabeçalho** que muda automaticamente de cor conforme o tema ativo.
- **Seletor de temas compactado** nos Ajustes em grade **2×2** no celular (4 colunas no desktop) com mini prévia e nome do tema.
- **Tela de Detalhes do Jogo em tela inteira**, com botão **Voltar** no topo e **Salvar Alterações** fixo no rodapé.
- **Barras seguras nativas do Android sincronizadas ao tema ativo**, alterando automaticamente a cor de fundo e o contraste dos ícones do sistema (escuros nos temas claros e claros no Preto Neon), inclusive ao reabrir o app.
- **Importador do Backloggd simplificado**: ícone de cabeçalho corrigido e alinhado ao tema, remoção da importação via URL (mantendo **Colar HTML** e **Texto Rápido** 100% offline) e alertas adaptados ao modo escuro.
- **Capa de Final Fantasy VII Rebirth atualizada** para a arte oficial vertical da Steam, com atualização automática para bibliotecas já salvas.

---

## 📋 Log da Versão 1.0.0

- **Identidade visual retrô-moderna** com ícone em paleta **Creme Retrô** (Web e APK Android) e 3 temas selecionáveis (*Creme Retrô*, *Azul Celeste* e *Arco-Íris Pop*), com ícones de cabeçalho sincronizados ao tema ativo.
- **Navegação mobile-first** em 4 abas (**Início**, **Listas**, **Jogos** e **Ajustes**), áreas seguras nativas no Android para barra de notificações e botões do celular, e cards de jogo ajustados para títulos longos em até 2 linhas.
- **Biblioteca unificada de Jogos** com busca, modal de filtros combináveis (status, gênero, plataforma e ordenação), scroll infinito, seleção múltipla e cadastro de jogos personalizados.
- **Listas de Jogos** padronizadas com o layout do app, rankings reordenáveis, visualização em pôsteres ou tabela e importação do Backloggd (URL, HTML ou texto).
- **14 estórias completas 100% offline em texto leve** (sem PDFs pesados no APK): *Final Fantasy XV*, *Final Fantasy XVI*, *Final Fantasy VII Remake Intergrade*, *Final Fantasy VII Rebirth*, *Resident Evil 7: Biohazard*, *Resident Evil Village*, *Resident Evil Requiem*, *Dragon Age: The Veilguard*, trilogia moderna *Tomb Raider* (2013, *Rise* e *Shadow*), *Stellar Blade*, *Steelrising* e *Lies of P* — com índice de capítulos, controle de spoilers, editor e restauração do guia original.
- **Armazenamento 100% offline** em IndexedDB + `localStorage`, exportação/importação de backup JSON e relatório CSV, e empacotamento em APK Android leve (~1 MB) via Capacitor + GitHub Actions.
