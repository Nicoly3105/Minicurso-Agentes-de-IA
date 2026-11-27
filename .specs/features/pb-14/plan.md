# PB-14 Consultar catálogo administrativo

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

A gestão precisa consultar produtos ativos e inativos. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
    ADMIN_USERS ||--o{ SESSIONS : possui
```

New: nada neste item além do esquema previsto em PB-07.
A representação da sessão anônima permanece pendente.

## Surface

| Route | In | Out | Status | Who |
| --- | --- | --- | --- | --- |
| `GET /api/v1/admin/products` | page, limit, sessão | data, pagination | 200, 400, 401, 403 | administrador |
| `GET /api/v1/admin/products/:id` | id e sessão | data | 200, 400, 401, 403, 404 | administrador |

GET /api/v1/admin/products e /:id; paginação ou ID; JSON; 200, 400, 401, 403 ou 404; administrador.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Contrato administrativo da listagem e detalhes depende do envelope e limites definidos no PRD; sem acesso público aos inativos. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Consultar catálogo administrativo (P1)

**Acceptance Criteria**

1. WHEN administrador consultar GET /api/v1/admin/products THEN SHALL obter página com ambos estados.
2. WHEN consultar GET /api/v1/admin/products/:id THEN SHALL obter detalhes ou 404 para ID inexistente.
3. IF sessão faltar THEN SHALL retornar 401; IF não houver permissão THEN SHALL retornar 403; parâmetros inválidos SHALL retornar 400.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-07, PB-12 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Critérios de autorização dependem de PB-12.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-14, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-14/request.md` — pedido do usuário.

