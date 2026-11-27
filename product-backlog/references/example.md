# Exemplo ilustrativo de decomposição

O PRD de exemplo descreve uma landing page com produtos demonstrativos na primeira etapa e, posteriormente, uma API com catálogo público, autenticação administrativa e persistência. O painel visual, pagamentos e carrinho não fazem parte da etapa da API. Os itens abaixo são apenas uma amostra, não um backlog completo; as prioridades e dependências são propostas.

**Prioridade:** P1 = necessário para a próxima entrega; P2 = necessário depois dos itens essenciais. IDs indicam dependências diretas, não uma ordem obrigatória entre itens independentes.

### PB-01 — Inicializar armazenamento do catálogo

- **Objetivo:** disponibilizar persistência para produtos que serão consultados na etapa da API.
- **Critérios de aceitação:** um banco vazio recebe as migrações versionadas; um produto salvo permanece disponível após reiniciar a aplicação; testes usam um banco isolado.
- **Prioridade:** P1, pois permite construir as operações persistentes.
- **Dependências:** nenhuma.
- **Fase e situação:** API; planejado, sujeito à escolha do driver de banco.

### PB-02 — Consultar produtos publicados

- **Objetivo:** permitir à landing page obter a lista de produtos ativos sem acessar o banco diretamente.
- **Critérios de aceitação:** a API retorna somente produtos ativos ordenados por ID com paginação; uma página sem resultados retorna lista vazia; parâmetros inválidos recebem erro de validação.
- **Prioridade:** P1, por habilitar o catálogo público.
- **Dependências:** PB-01; uma forma de preparar produtos ativos em ambiente de teste.
- **Fase e situação:** API; planejado.

### PB-03 — Exibir catálogo da API

- **Objetivo:** permitir que visitantes vejam os produtos publicados na landing page existente.
- **Critérios de aceitação:** a página mostra os produtos retornados e formata preços em reais; apresenta estados de carregamento, lista vazia e erro com opção de tentar novamente; dados de exemplo não são mostrados como catálogo real na falha.
- **Prioridade:** P1, pois entrega o resultado visível ao visitante.
- **Dependências:** PB-02 e a landing page existente.
- **Fase e situação:** integração; planejado. A existência e o estado da interface devem ser conferidos no projeto.

**Cobertura parcial:** persistência → PB-01; listagem pública → PB-02; integração da landing page → PB-03. Autenticação, gestão administrativa, detalhes de produto e operação ainda precisariam de outros itens. A criação de telas do painel continua fora do escopo da fase da API.
