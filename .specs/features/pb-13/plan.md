# PB-13 Encerrar sessão administrativa

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

Administradores precisam terminar o acesso de forma verificável. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
| `POST /api/v1/auth/logout` | sessão e CSRF | cookie limpo | sucesso e erro CSRF pendentes; 401 | administrador |

POST /api/v1/auth/logout; sessão e token CSRF; cookie limpo; somente administrador; códigos concretos pendentes.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Invalidação do identificador persistido; código de sucesso e código de CSRF precisam de definição. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Encerrar sessão administrativa (P1)

**Acceptance Criteria**

1. WHEN administrador enviar POST /api/v1/auth/logout com sessão e CSRF válidos THEN SHALL revogar sessão e limpar cookie.
2. IF sessão revogada for reutilizada THEN SHALL ser rejeitada.
3. IF proteção for inválida THEN SHALL não alterar a sessão.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-12 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Código de sucesso do logout e erro CSRF: blocks.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-13, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-13/request.md` — pedido do usuário.

