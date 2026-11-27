# PRD da aplicação comercial

A aplicação comercial terá uma landing page para apresentar produtos e, futuramente, um painel para gerenciá-los. A primeira entrega cobre somente a interface visual da landing page, com dados de exemplo e sem integração administrativa. O planejamento da API e do banco de dados para uma etapa posterior está no final deste documento.

# Objetivos e público

- **Objetivo de negócio:** apresentar a loja e seus produtos de forma clara e incentivar o cliente a entrar em contato ou avançar para o canal de venda escolhido.

- **Público principal:** pessoas interessadas nos produtos da loja, acessando pelo celular ou computador.

- **Público futuro:** responsável pela loja, que precisará cadastrar e gerenciar produtos no painel.

- **Resultado esperado nesta etapa:** um protótipo navegável de interface que permita avaliar apresentação, conteúdo e experiência em diferentes telas.

# Escopo da primeira etapa

## Incluído

- Página única responsiva com identidade visual provisória, conteúdo demonstrativo e navegação por seções.

- Apresentação da loja, produtos em destaque, proposta de valor e área de contato.

- Cartões de produtos com imagem ilustrativa, nome, breve descrição e preço demonstrativo quando aplicável.

- Chamadas para ação visíveis. Os destinos reais dependem de definição; links de exemplo devem estar identificados e não simular uma compra concluída.

- Estados de foco, passagem do cursor e menu para dispositivos móveis quando necessário.

- Conteúdo em português do Brasil, HTML semântico e atenção à acessibilidade.

## Fora de escopo

- Painel administrativo, autenticação e cadastro, edição ou exclusão de produtos.

- Banco de dados, API, integrações externas, armazenamento e publicação.

- Carrinho, pagamento, cálculo de frete, estoque e conclusão de pedidos.

- Coleta real de dados, envio de formulários e métricas de produção.

# Requisitos da landing page

1. **Cabeçalho:** apresentar nome ou marca provisória, navegação para as seções e chamada principal. Em telas pequenas, a navegação deve continuar acessível por teclado e toque.

2. **Seção principal:** apresentar uma mensagem que explique a proposta da loja e uma chamada para visualizar produtos ou acessar o canal de contato.

3. **Produtos:** exibir uma grade de cartões com dados fictícios identificáveis e imagens com texto alternativo adequado. A quantidade e o catálogo reais serão definidos com a loja.

4. **Sobre e diferenciais:** explicar brevemente a loja e seus benefícios, usando conteúdo provisório quando necessário.

5. **Contato e rodapé:** reservar espaço para os canais, informações institucionais e navegação complementar. Não inventar dados reais de contato.

6. **Interações:** links internos devem conduzir às seções existentes; controles sem destino real devem ser apresentados como demonstrativos ou permanecer desativados de modo claro.

7. **Responsividade:** organizar o conteúdo sem rolagem horizontal indevida em celular, tablet e computador.

8. **Acessibilidade:** usar hierarquia de títulos, contraste adequado, foco visível, rótulos claros e navegação por teclado. Não depender apenas de cor para transmitir significado.

9. **Desempenho:** utilizar imagens em tamanhos adequados e evitar dependências desnecessárias para manter o carregamento leve.

# Componentes e responsabilidades

| Componente | Responsabilidade |
| --- | --- |
| Cabeçalho e navegação | Identificar a loja, acessar seções e adaptar o menu a telas menores. |
| Apresentação principal | Comunicar proposta de valor e direcionar o visitante à próxima ação. |
| Grade e cartão de produto | Organizar e apresentar cada produto a partir de dados demonstrativos reutilizáveis. |
| Sobre e diferenciais | Explicar o que a loja oferece e seus benefícios. |
| Contato e rodapé | Reunir canais e informações institucionais quando disponíveis. |
| Botão ou link de ação | Padronizar aparência e estados de interação; usar link para navegação e botão para ações. |

# Estrutura sugerida para a primeira etapa

A proposta usa HTML, CSS e JavaScript sem framework, suficientes para a interface inicial. A escolha pode ser revista se requisitos futuros justificarem uma ferramenta de componentes ou build.

```text
minicurso/
├── PRD.md                         # Cópia opcional deste planejamento
└── paginalogin/
    ├── index.html                 # Estrutura e conteúdo da página
    ├── css/
    │   └── styles.css             # Estilos, responsividade e estados
    ├── js/
    │   ├── products.js            # Dados de exemplo dos produtos
    │   └── main.js                # Menu e renderização da interface
    └── assets/
        └── images/                # Imagens e marca autorizadas
```

O nome da pasta existente pode ser revisto na implementação, pois a entrega é uma página de vendas. Separar dados de exemplo facilita substituí-los futuramente por uma fonte real; isso não implementa a integração nem define a arquitetura do painel.

# Planejamento de execução

1. **Definição:** validar público, marca, produtos, conteúdo e ação comercial desejada; registrar o que permanecer provisório.

2. **Estrutura e conteúdo:** organizar a hierarquia da página, o HTML semântico e os dados demonstrativos.

3. **Identidade visual:** aplicar cores, tipografia, espaçamento, imagens e componentes consistentes.

4. **Responsividade e interações:** adaptar a grade e a navegação às telas; implementar apenas as interações previstas para a interface.

5. **Verificação:** revisar links internos, teclado, foco, contraste, imagens, conteúdo e layout em larguras de celular, tablet e computador.

6. **Entrega para revisão:** apresentar a interface e listar decisões pendentes antes de iniciar qualquer etapa administrativa.

# Critérios de aceite

- A página apresenta cabeçalho, seção principal, produtos, informações da loja e rodapé.

- O visitante consegue localizar os produtos e navegar entre as seções disponíveis.

- A grade e o menu se adaptam a telas pequenas sem perda de conteúdo ou rolagem horizontal indevida.

- Links internos funcionam; ações sem destino real são claramente demonstrativas ou desativadas.

- É possível percorrer os controles por teclado e identificar o foco; imagens informativas possuem texto alternativo.

- Produtos e preços de exemplo são identificados como ilustrativos, sem representar dados reais da loja.

- Não existe painel administrativo nem persistência ou integração nesta entrega.

# Indicadores futuros

Após publicação e configuração de ferramentas apropriadas, acompanhar visitas, cliques na chamada principal e acesso ao canal de contato. A taxa de cliques pode ser calculada como visitantes que clicaram divididos pelo total de visitantes, no mesmo período. Metas e forma de medição dependem da definição do canal e da solução de análise; não fazem parte desta entrega visual.

# Decisões pendentes

- Nome, logotipo, cores e estilo visual da loja.

- Categoria de produtos, imagens autorizadas, descrições e política de preços.

- Canal e destino da chamada principal, por exemplo WhatsApp, telefone ou outra página.

- Conteúdo institucional, contatos e eventuais redes sociais.

- Escopo e permissões do painel administrativo em etapa posterior.

# Planejamento da API e do banco de dados

## Objetivo e limites

Em uma etapa posterior, criar uma API em Node.js para fornecer os produtos à landing page e permitir que um administrador autenticado gerencie o catálogo. O banco SQLite ficará no servidor e será acessado somente pela API. O painel administrativo continua fora do escopo atual: suas telas serão planejadas e implementadas separadamente. O que segue é planejamento; nenhuma API ou banco foi implementado.

## Arquitetura cliente-servidor

O navegador carregará a landing page e consultará a API por HTTP para obter os produtos publicados. O futuro painel usará a mesma API para autenticar o administrador e gerenciar produtos. O servidor validará as requisições, aplicará as regras de negócio e fará operações parametrizadas no SQLite. O navegador nunca acessará o arquivo do banco diretamente.

```text
Landing page ── leitura pública ──┐
                                 ├── API Node.js / Express ── SQLite
Painel futuro ── acesso seguro ──┘
```

**Tecnologias propostas:** Node.js em versão LTS suportada, Express, SQLite e uma biblioteca de acesso ao banco compatível com a versão escolhida do Node. Definir e fixar versões na implementação. Uma opção é avaliar `node:sqlite`, cuja estabilidade depende da versão do Node, antes de adotá-lo ([documentação oficial](https://nodejs.org/api/sqlite.html)). Usar JavaScript inicialmente, mantendo a stack alinhada à interface existente.

## Organização proposta

```text
minicurso/
├── PRD.md
├── paginalogin/                 # Cliente atual: HTML, CSS e JS
└── server/                      # A criar na fase da API
    ├── package.json
    ├── .env.example
    ├── src/
    │   ├── app.js               # Configuração HTTP e middlewares
    │   ├── server.js            # Inicialização e encerramento
    │   ├── config/              # Variáveis e configuração
    │   ├── db/                  # Conexão e migrações SQL versionadas
    │   ├── routes/              # Rotas públicas e administrativas
    │   ├── controllers/         # Entrada e resposta HTTP
    │   ├── services/            # Regras de negócio
    │   ├── repositories/        # Consultas parametrizadas
    │   ├── middleware/          # Autenticação, validação e erros
    │   └── scripts/             # Inicialização administrativa controlada
    ├── tests/                   # Testes de integração e regras
    └── data/                    # Arquivo SQLite local, fora do Git
```

O servidor poderá servir os arquivos estáticos da landing page na mesma origem, simplificando desenvolvimento e implantação. Se houver origens diferentes, configurar CORS com lista explícita de origens. Segredos, banco, arquivos de sessão e backups não devem entrar no Git.

## Modelo de dados proposto

| Tabela | Campos | Regras |
| --- | --- | --- |
| `products` | `id`, `name`, `description`, `price_cents`, `image_url`, `active`, `created_at`, `updated_at` | ID inteiro; nome obrigatório; preço inteiro em centavos e não negativo; `image_url` opcional com URL HTTPS válida; `active` booleano representado por 0 ou 1; datas UTC. |
| `admin_users` | `id`, `email`, `password_hash`, `active`, `created_at`, `updated_at` | E-mail normalizado e único; guardar apenas hash de senha; acesso restrito a administradores ativos. |
| `sessions` | `id_hash`, `admin_user_id`, `expires_at`, `created_at` | Identificador de sessão aleatório armazenado como hash; referência ao usuário; expiração e revogação no logout. |

`description` pode ser vazia e `image_url` ausente; a interface mostrará uma imagem padrão local quando necessário. Não haverá upload de imagens nesta fase: o cadastro aceitará apenas uma URL HTTPS. O servidor não buscará essa URL; a interface aplicará política de conteúdo apropriada ao exibi-la. Nomes serão limitados a 120 caracteres, descrições a 2.000 e URLs a 2.048. Datas serão gravadas em UTC. O armazenamento de preço em centavos evita erros de arredondamento de valores decimais. O catálogo público exibirá apenas produtos ativos; exclusão por padrão será lógica, alterando `active` para falso.

Habilitar chaves estrangeiras em cada conexão, criar índices para e-mail único e listagem por estado e ID, e aplicar migrações versionadas. Para produção, usar arquivo local persistente, rotina de backup consistente com o SQLite e teste periódico de restauração. Se habilitado WAL, todos os processos que acessam o banco devem estar no mesmo host; não usar o arquivo em sistema de arquivos de rede ([SQLite WAL](https://www.sqlite.org/wal.html)). SQLite atende a uma implantação simples; múltiplas instâncias em hosts distintos ou alta concorrência de escrita exigirão reavaliar o banco.

## Contrato inicial da API

Prefixo `/api/v1`, JSON em UTF-8. Atributos das respostas usarão `camelCase`. O nome `id` será um inteiro positivo. Consultas públicas nunca retornarão produtos inativos.

| Método e rota | Acesso | Comportamento |
| --- | --- | --- |
| `GET /api/v1/products?page=1&limit=12` | Público | Lista produtos ativos por ID crescente; `page` começa em 1, `limit` entre 1 e 50. |
| `GET /api/v1/products/:id` | Público | Retorna um produto ativo; ausente ou inativo retorna 404. |
| `GET /api/v1/auth/csrf` | Público | Emite sessão anônima e token CSRF para o login; renova o token associado à sessão atual quando necessário. |
| `POST /api/v1/auth/login` | Público, limitado | Recebe e-mail e senha; cria sessão de administrador autenticado. |
| `GET /api/v1/auth/me` | Administrador | Retorna a identidade da sessão atual sem dados sensíveis. |
| `POST /api/v1/auth/logout` | Administrador | Revoga a sessão e limpa o cookie. |
| `GET /api/v1/admin/products?page=1&limit=12` | Administrador | Lista produtos ativos e inativos com paginação. |
| `GET /api/v1/admin/products/:id` | Administrador | Retorna detalhes de qualquer produto. |
| `POST /api/v1/admin/products` | Administrador | Valida e cadastra produto; retorna 201 e o registro criado. |
| `PATCH /api/v1/admin/products/:id` | Administrador | Atualiza somente campos enviados e válidos, inclusive `active` para reativação. |
| `DELETE /api/v1/admin/products/:id` | Administrador | Desativa o produto; retorna 204, inclusive se já estiver inativo; ID inexistente retorna 404. |

Exemplo de criação: `{"name":"Vaso Forma","description":"Peça decorativa","priceCents":8900,"imageUrl":null,"active":true}`. `name` e `priceCents` são obrigatórios; `active` é opcional e assume `false` por padrão, exigindo publicação explícita. Campos desconhecidos são rejeitados. Em `PATCH`, ao menos um campo reconhecido deve ser enviado; `imageUrl: null` remove a URL. O servidor gera `id`, `createdAt` e `updatedAt`.

A listagem responderá, por exemplo, `{"data":[{"id":1,"name":"Vaso Forma","description":"Peça decorativa","priceCents":8900,"imageUrl":null,"active":true,"createdAt":"2026-01-01T12:00:00Z","updatedAt":"2026-01-01T12:00:00Z"}],"pagination":{"page":1,"limit":12,"total":1,"totalPages":1}}`. Página válida sem resultados terá `data: []`; total zero gera `totalPages: 0`. Uma resposta individual retorna `{"data":{...}}`; erros seguem `{"error":{"code":"VALIDATION_ERROR","message":"Dados inválidos.","details":[]}}`. Validação incorreta retorna 400; ausência de sessão ou credenciais inválidas, 401; usuário sem permissão, 403; recurso inexistente, 404; conflito de unicidade, 409; limite de tentativas, 429; falha inesperada, 500 sem detalhes internos.

## Autenticação e segurança

- Criar o primeiro administrador por script executado no servidor, com credenciais fornecidas por entrada segura; não criar credenciais padrão nem expor cadastro público.
- Aplicar hash de senha com Argon2id ou scrypt, salt único e parâmetros adequados; jamais registrar senhas, cookies ou hashes nos logs.
- Usar sessão opaca aleatória em cookie `HttpOnly`, `Secure` em HTTPS e `SameSite=Lax`; persistir o hash do identificador e expirar sessões. Invalidar no logout e na desativação do usuário.
- Proteger operações que alteram estado, incluindo login e logout, contra CSRF. O cliente obtém token em `GET /auth/csrf` e envia em `X-CSRF-Token`; o servidor o valida contra a sessão, verifica a origem e renova sessão e token após login. Se cliente e API estiverem em origens diferentes, definir a política de cookies e CORS antes da implementação.
- Exigir HTTPS em produção, limitar tentativas de login por IP e conta, validar tamanho e tipo dos dados, limitar corpo das requisições, usar consultas parametrizadas e cabeçalhos de segurança. As orientações de segurança do [Express](https://expressjs.com/en/advanced/best-practice-security/) detalham essas medidas.
- Armazenar configurações em variáveis de ambiente, limitar informações nos erros e manter dependências atualizadas. A autenticação protege a API mesmo antes de existir um painel visual.

## Integração futura com a landing page

1. Substituir os cartões fixos de `paginalogin/index.html` por uma região acessível preenchida a partir de `GET /api/v1/products`.
2. Formatar `priceCents` em reais no cliente; exibir imagem padrão quando não houver URL ou ela falhar.
3. Exibir estados de carregamento, lista vazia e erro com opção de tentar novamente. Não apresentar dados fictícios como catálogo real em caso de falha.
4. Validar conteúdo recebido e inserir textos como texto, sem interpretar HTML dos produtos.

## Etapas de implementação

1. **Preparação:** instalar Node LTS e npm, definir versões, configuração, scripts e ambiente local; criar estrutura `server/` e ignorar dados sensíveis.
2. **Persistência:** escolher driver, implementar conexão, migrações e tabelas; verificar inicialização e integridade em banco de teste isolado.
3. **Catálogo público:** implementar validação, listagem e detalhes com paginação e tratamento uniforme de erros.
4. **Identidade:** implementar criação inicial do administrador, login, sessão persistente, expiração, logout, limites e proteção CSRF.
5. **Catálogo administrativo:** implementar criação, consulta, edição, desativação e reativação com autorização em todas as rotas.
6. **Integração:** conectar a landing page à API e tratar carregamento, ausência de dados e indisponibilidade. O painel visual permanece para outra fase.
7. **Validação e operação:** executar testes, documentar inicialização, variáveis, migrações e backup/restauração; revisar persistência e exposição do servidor antes de publicar.

## Critérios de aceite da fase da API

- Um banco vazio é criado por migrações reproduzíveis e preserva produtos após reiniciar o processo.
- A leitura pública retorna apenas produtos ativos, com paginação previsível; um produto inativo ou inexistente retorna 404.
- Cadastro, edição, desativação e reativação exigem sessão válida e proteção CSRF; pedidos não autenticados não alteram dados.
- Entradas inválidas e tentativas de acesso indevidas retornam códigos e mensagens previstos sem expor informações internas.
- Testes de integração cobrem autenticação, permissões, validações, CRUD, filtro de ativos e paginação usando banco isolado; backup e restauração são exercitados separadamente.
- A landing page apresenta dados reais da API e estados de carregamento, vazio e falha. Nenhum painel administrativo é exigido nesta fase.

## Decisões a confirmar antes da implementação

- Qual será o ambiente de implantação e se haverá apenas um servidor com armazenamento persistente local.
- Qual biblioteca SQLite e versão LTS do Node serão adotadas após verificar compatibilidade com esse ambiente.
- Qual será o domínio, a origem do painel e a política definitiva de cookies e CORS.
- Quem será o administrador inicial, qual canal será usado para provisioná-lo e quem será responsável pelos backups.
- Se URLs externas de imagens são suficientes ou se upload e armazenamento próprios serão necessários em outra etapa.
