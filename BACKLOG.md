# Product Backlog da aplicação comercial

**Fonte:** [PRD.md](PRD.md). As prioridades, a divisão dos itens e a ordem abaixo são propostas. Cada item é entrada para uma especificação individual; não constitui, por si só, uma especificação TLC Spec Lean.

**Escopo:** primeira etapa de interface demonstrativa e etapa posterior de API Node.js/SQLite e integração com a landing page. As telas do painel administrativo, carrinho, pagamento, frete, estoque, upload de imagens, coleta real de dados e publicação não fazem parte dessas entregas. Métricas ficam para depois da publicação e não são itens desta fase.

**Estado observado:** existem `paginalogin/index.html`, CSS e JavaScript com marca, produtos e preços demonstrativos, navegação e menu móvel. Não existe diretório de servidor. A leitura dos arquivos não comprova que os critérios visuais, de acessibilidade ou de funcionamento foram aceitos. Node não estava disponível na verificação anterior; verificar novamente ao iniciar a API.

**Prioridade proposta:** P1 — necessário para a próxima entrega utilizável ou para sua segurança; P2 — necessário para concluir a fase, mas pode vir depois do caminho principal. A ordem sugerida respeita dependências e não significa que uma prioridade menor possa ser ignorada. Estados: **existente, validar**, **planejado** ou **aguarda decisão**.

## Etapa 1 — Landing page demonstrativa

### PB-01 — Navegar pelo cabeçalho e menu móvel

- **Objetivo:** permitir que o visitante identifique a loja e acesse as seções em diferentes telas.
- **Critérios de aceitação:** cabeçalho mostra marca provisória e links para seções existentes; menu móvel abre e fecha com teclado e toque, anuncia seu estado e fecha após selecionar uma seção; foco é visível.
- **Prioridade:** P1, entrada principal da página.
- **Dependências:** nenhuma.
- **Estado:** existente, validar.

### PB-02 — Apresentar a proposta da loja

- **Objetivo:** explicar a proposta e encaminhar o visitante aos produtos.
- **Critérios de aceitação:** seção inicial apresenta texto em português, imagem apropriada e chamada para a seção de produtos; a chamada leva à seção existente sem simular compra.
- **Prioridade:** P1, comunica o propósito da página.
- **Dependências:** PB-03 para o destino da chamada.
- **Estado:** existente, validar.

### PB-03 — Exibir produtos demonstrativos

- **Objetivo:** apresentar uma amostra compreensível do catálogo.
- **Critérios de aceitação:** cartões apresentam nome, descrição breve, imagem e preço quando aplicável; produtos e preços fictícios são identificados como ilustrativos; imagens informativas têm alternativa textual adequada.
- **Prioridade:** P1, finalidade central da landing page.
- **Dependências:** nenhuma.
- **Estado:** existente, validar; as imagens atuais são fundos CSS e precisam de verificação de acessibilidade.

### PB-04 — Apresentar a loja e reservar o contato

- **Objetivo:** oferecer informações institucionais e espaço para um canal comercial.
- **Critérios de aceitação:** há seção sobre a loja e rodapé; conteúdo provisório é apresentado de forma coerente; contato não inventa endereço, telefone ou link real; ações sem destino real são identificadas ou desativadas.
- **Prioridade:** P1, complementa a experiência demonstrativa.
- **Dependências:** nenhuma; canal e conteúdo reais dependem de definição da loja.
- **Estado:** existente, validar.

### PB-05 — Validar responsividade, acessibilidade e desempenho da página

- **Objetivo:** assegurar que a interface demonstrativa seja utilizável em diferentes dispositivos.
- **Critérios de aceitação:** em celular, tablet e computador não há perda de conteúdo nem rolagem horizontal indevida; controles são navegáveis por teclado com foco visível; hierarquia semântica, contraste e alternativas de imagens são verificados; imagens têm tamanhos adequados e dependências desnecessárias são evitadas.
- **Prioridade:** P1, condição de aceite da primeira etapa.
- **Dependências:** PB-01, PB-02, PB-03 e PB-04.
- **Estado:** planejado; inspeção visual e testes ainda não comprovados.

## Etapa 2 — API e banco

### PB-06 — Preparar servidor e configuração local

- **Objetivo:** permitir iniciar e testar uma API Node.js/Express com configuração isolada.
- **Critérios de aceitação:** projeto do servidor inicia por comando documentado usando Node LTS e dependências fixadas; configurações de exemplo não contêm segredos; dados, segredos e backups ficam fora do controle de versão; erros HTTP inesperados não expõem detalhes internos.
- **Prioridade:** P1, pré-requisito da API.
- **Dependências:** decisão sobre versões compatíveis de Node e dependências.
- **Estado:** planejado; aguarda escolha de versão.

### PB-07 — Inicializar banco e migrações

- **Objetivo:** manter produtos, administradores e sessões em SQLite persistente no servidor.
- **Critérios de aceitação:** migrações versionadas criam tabelas, restrições e índices do PRD em um banco vazio; chaves estrangeiras são habilitadas em cada conexão; um produto persistido permanece após reiniciar; testes usam banco isolado; consultas usam parâmetros.
- **Prioridade:** P1, pré-requisito da persistência.
- **Dependências:** PB-06; escolha do driver SQLite e armazenamento local persistente.
- **Estado:** planejado; aguarda decisão de driver e ambiente.

### PB-08 — Listar produtos ativos publicamente

- **Objetivo:** permitir que a landing page consulte o catálogo publicado.
- **Critérios de aceitação:** `GET /api/v1/products` retorna apenas ativos, em ordem crescente de ID, com `data` e metadados de paginação; `page` padrão é 1 e `limit` padrão é 12, limitado a 1–50; parâmetros inválidos retornam 400; páginas sem resultados retornam lista vazia e total zero produz `totalPages: 0`.
- **Prioridade:** P1, habilita o catálogo real.
- **Dependências:** PB-07; produtos de teste podem ser preparados diretamente em banco isolado.
- **Estado:** planejado.

### PB-09 — Consultar detalhes de produto publicado

- **Objetivo:** permitir consulta pública de um produto específico.
- **Critérios de aceitação:** `GET /api/v1/products/:id` retorna o produto ativo no envelope `data`; produto inexistente ou inativo retorna 404; ID inválido retorna 400; preço é retornado em centavos.
- **Prioridade:** P2, completa o contrato de consulta pública.
- **Dependências:** PB-07.
- **Estado:** planejado.

### PB-10 — Provisionar o primeiro administrador

- **Objetivo:** criar uma identidade administrativa sem cadastro público.
- **Critérios de aceitação:** script executado no servidor recebe credenciais por entrada segura; e-mail é normalizado e único; senha é armazenada apenas como hash com salt; não há credencial padrão nem registro de segredo em logs; usuário ativo é persistido.
- **Prioridade:** P1, viabiliza gestão segura.
- **Dependências:** PB-07; definição do responsável e do canal de provisionamento.
- **Estado:** planejado; aguarda decisão operacional.

### PB-11 — Emitir token CSRF para sessão

- **Objetivo:** permitir que o cliente proteja operações que alteram estado, inclusive login.
- **Critérios de aceitação:** `GET /api/v1/auth/csrf` cria sessão anônima quando necessário e entrega token associado à sessão; novas emissões permitem renovar o token; requisições de alteração sem token válido ou com origem não permitida são rejeitadas.
- **Prioridade:** P1, proteção necessária antes das alterações autenticadas.
- **Dependências:** PB-07; definição de origens permitidas e política de cookies.
- **Estado:** planejado; aguarda decisões de origem.

### PB-12 — Autenticar e identificar administrador

- **Objetivo:** conceder acesso administrativo somente a uma identidade válida e ativa.
- **Critérios de aceitação:** login válido cria sessão opaca, armazena apenas hash do identificador e renova sessão e token CSRF; credenciais inválidas ou usuário inativo recebem 401; `GET /api/v1/auth/me` retorna identidade sem segredo e rejeita sessão ausente, expirada ou revogada; cookie é `HttpOnly`, `SameSite=Lax` e `Secure` em HTTPS; tentativas de login são limitadas por IP e conta com resposta 429.
- **Prioridade:** P1, protege os dados de gestão.
- **Dependências:** PB-10 e PB-11.
- **Estado:** planejado.

### PB-13 — Encerrar sessão administrativa

- **Objetivo:** permitir que o administrador encerre seu acesso.
- **Critérios de aceitação:** `POST /api/v1/auth/logout`, com sessão e CSRF válidos, revoga a sessão e limpa o cookie; reutilização da sessão revogada é rejeitada; logout sem proteção válida não altera a sessão.
- **Prioridade:** P1, completa o ciclo de autenticação.
- **Dependências:** PB-12.
- **Estado:** planejado.

### PB-14 — Consultar catálogo administrativo

- **Objetivo:** permitir que um administrador veja produtos ativos e inativos.
- **Critérios de aceitação:** `GET /api/v1/admin/products` retorna lista paginada com ambos os estados; `GET /api/v1/admin/products/:id` retorna detalhes ou 404; requisições sem sessão válida recebem 401 e sem permissão recebem 403; parâmetros inválidos recebem 400.
- **Prioridade:** P1, dá visibilidade aos produtos gerenciáveis.
- **Dependências:** PB-07 e PB-12.
- **Estado:** planejado.

### PB-15 — Cadastrar produto

- **Objetivo:** permitir que o administrador inclua um produto no catálogo.
- **Critérios de aceitação:** `POST /api/v1/admin/products` exige sessão autorizada e CSRF; aceita nome e preço em centavos obrigatórios, descrição e URL HTTPS opcionais, e estado opcional que assume inativo; valida limites e rejeita campos desconhecidos, preço negativo e URL inválida; cria ID e datas UTC e retorna 201; sem autorização ou CSRF válido não persiste alterações.
- **Prioridade:** P1, cria conteúdo para o catálogo.
- **Dependências:** PB-07 e PB-12.
- **Estado:** planejado.

### PB-16 — Alterar e reativar produto

- **Objetivo:** permitir correção de dados e mudança explícita do estado de publicação.
- **Critérios de aceitação:** `PATCH /api/v1/admin/products/:id` exige sessão e CSRF; altera somente campos reconhecidos enviados e atualiza data UTC; rejeita corpo vazio e dados inválidos; `imageUrl: null` remove a imagem; `active: true` reativa produto; ID inexistente retorna 404.
- **Prioridade:** P1, permite manter e publicar o catálogo.
- **Dependências:** PB-15.
- **Estado:** planejado.

### PB-17 — Desativar produto

- **Objetivo:** retirar um produto da consulta pública sem apagar seu histórico.
- **Critérios de aceitação:** `DELETE /api/v1/admin/products/:id` exige sessão e CSRF; produto existente passa a inativo e deixa de aparecer publicamente; chamada repetida para produto já inativo retorna 204; ID inexistente retorna 404; alterações não autorizadas são recusadas.
- **Prioridade:** P1, permite retirar conteúdo do catálogo.
- **Dependências:** PB-08, PB-15.
- **Estado:** planejado.

### PB-18 — Proteger e padronizar a API

- **Objetivo:** tornar previsíveis os erros e reduzir riscos nas interfaces HTTP.
- **Critérios de aceitação:** erros retornam envelope `error` e códigos do PRD, sem rastreamentos internos; corpos têm limite de tamanho e tipos são validados; cabeçalhos de segurança são configurados; consultas são parametrizadas; configurações sensíveis ficam fora do código; HTTPS e origens permitidas são documentados para produção.
- **Prioridade:** P1, protege todas as rotas.
- **Dependências:** PB-06; configuração de origens e ambiente de implantação.
- **Estado:** planejado; aplicar também aos itens de rotas, não postergar sua proteção.

### PB-19 — Documentar e exercitar backup e restauração

- **Objetivo:** recuperar o catálogo após perda ou corrupção de dados.
- **Critérios de aceitação:** procedimento cria backup consistente com o SQLite e descreve localização e frequência; restauração em ambiente isolado recupera produtos e é verificada; operação com WAL respeita armazenamento local no mesmo host; responsável por backup é registrado.
- **Prioridade:** P2, necessário antes de uso operacional com dados reais.
- **Dependências:** PB-07; decisões sobre ambiente, armazenamento e responsável.
- **Estado:** planejado; aguarda decisões operacionais.

## Etapa 3 — Integração da landing page

### PB-20 — Exibir produtos reais da API

- **Objetivo:** permitir que o visitante veja produtos publicados na landing page.
- **Critérios de aceitação:** cartões são preenchidos pela listagem pública com nome, descrição e preço formatado em reais; texto recebido é inserido sem interpretação como HTML; imagem ausente ou com falha usa alternativa local; somente produtos retornados pela API são apresentados.
- **Prioridade:** P1, entrega o catálogo integrado.
- **Dependências:** PB-03 e PB-08; definição da origem da API.
- **Estado:** planejado.

### PB-21 — Tratar carregamento e falhas do catálogo

- **Objetivo:** comunicar ao visitante o estado da consulta sem apresentar informação fictícia como real.
- **Critérios de aceitação:** são exibidos estados acessíveis de carregamento e lista vazia; falha mostra mensagem e opção funcional de tentar novamente; falhas não exibem os produtos fictícios como catálogo real.
- **Prioridade:** P1, completa a experiência integrada.
- **Dependências:** PB-20.
- **Estado:** planejado.

### PB-22 — Verificar integração e execução local

- **Objetivo:** entregar uma aplicação cliente-servidor reproduzível e verificável.
- **Critérios de aceitação:** documentação descreve configuração, inicialização, migrações e comandos de teste; testes de integração com banco isolado verificam autenticação, autorização, validação, CRUD, filtro de ativos e paginação; acesso pela landing page é verificado incluindo vazio e falha; nenhuma tela do painel é exigida.
- **Prioridade:** P1, critério de aceite da fase da API.
- **Dependências:** PB-09, PB-13, PB-14, PB-16, PB-17, PB-18 e PB-21.
- **Estado:** planejado; testes relevantes também acompanham cada item, sem depender apenas desta verificação final.

## Cobertura e decisões pendentes

| Requisito do PRD | Itens |
| --- | --- |
| Cabeçalho, navegação e menu | PB-01 |
| Seção principal e chamada | PB-02 |
| Produtos demonstrativos | PB-03 |
| Loja, contato e rodapé | PB-04 |
| Interações, responsividade, acessibilidade e desempenho | PB-01 a PB-05 |
| Servidor, configuração e persistência | PB-06, PB-07, PB-18, PB-19 |
| Consultas públicas | PB-08, PB-09 |
| Provisionamento, sessão, CSRF e logout | PB-10 a PB-13, PB-18 |
| Gestão administrativa de produtos pela API | PB-14 a PB-17 |
| Integração da landing page e estados | PB-20, PB-21 |
| Testes e documentação operacional | PB-19, PB-22; critérios nos demais itens |

Decisões em aberto: marca e catálogo reais; canal comercial; versão do Node e driver SQLite; ambiente e volume persistente; domínios, origens e cookies; identidade do administrador inicial; frequência e responsável por backups; eventual necessidade futura de upload de imagens. O modelo do PRD descreve sessões com referência a administrador, mas também exige sessão anônima para CSRF: definir representação e ciclo de vida da sessão anônima em PB-11 antes da implementação, sem enfraquecer a proteção.

A skill TLC Spec Lean não foi localizada no ambiente disponível. Os itens preservam contexto, critérios e dependências para posterior especificação, sem afirmar conformidade com um formato não verificado.
