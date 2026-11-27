# PB-08 Listar produtos ativos publicamente

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

A landing page precisa consultar os produtos publicados. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

## Shape

Este item aproveita a estrutura descrita no PRD e os resultados de suas dependências, sem presumir que o servidor já existe. As regras de resultado devem ser exercitadas por testes de comportamento.

1. O cliente ou operador aciona o servidor previsto em `server/` (new, depende de PB-06).
2. O módulo responsável (new) aplica regras verificáveis por testes e usa SQLite quando necessário; retorna a resposta ou resultado ao cliente.

```mermaid
flowchart LR
    A[Cliente ou operador] --> B["1. server/ (new)"]
    B --> C["2. módulo responsável (new)"]
```

**Changes underneath**

| Frente | Alteração |
| --- | --- |
| Estado | Dados e módulos dependem das migrações e itens precedentes; não presumir migração já aplicada. |
| Leitores | Cliente da API ou operador autorizado, conforme Surface. |

```mermaid
erDiagram
    CATALOGO ||--o{ PRODUCTS : contem
```

New: nada neste item além do esquema previsto em PB-07.
A representação da sessão anônima permanece pendente.

## Surface

| Route | In | Out | Status | Who |
| --- | --- | --- | --- | --- |
| `GET /api/v1/products` | page, limit | data, pagination | 200, 400 | anyone |

GET /api/v1/products?page=1&limit=12; entrada page e limit; saída JSON data/pagination; 200 ou 400; público.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Contrato público versionado: envelope data/pagination, ordenação e valores padrão do PRD; opção sem paginação não atende ao backlog. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Listar produtos ativos publicamente (P1)

**Acceptance Criteria**

1. WHEN uma consulta válida chegar a GET /api/v1/products THEN a API SHALL retornar somente ativos por ID crescente em data e pagination.
2. WHEN page e limit forem omitidos THEN a API SHALL usar 1 e 12; IF limit estiver fora de 1–50 ou os parâmetros forem inválidos THEN SHALL retornar 400.
3. WHEN não houver resultados THEN data SHALL ser [] e, se total for zero, totalPages SHALL ser 0.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-07 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Dados de teste podem ser preparados em banco isolado; schema depende de PB-07.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-08, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-08/request.md` — pedido do usuário.

