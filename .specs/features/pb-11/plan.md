# PB-11 Emitir token CSRF para sessão

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

Operações que alteram estado precisam distinguir solicitações legítimas. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
| `GET /api/v1/auth/csrf` | sessão ou nenhuma | token e sessão | 200; erros pendentes | anyone |

GET /api/v1/auth/csrf; sessão anônima ou atual; token; público; 200; erro CSRF e código ainda a definir.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Sessões anônimas e token CSRF afetam o esquema e contrato: o PRD não resolve a sessão sem administrador; escolha e código HTTP da rejeição estão pendentes. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Emitir token CSRF para sessão (P1)

**Acceptance Criteria**

1. WHEN GET /api/v1/auth/csrf for chamado THEN SHALL criar ou reutilizar sessão e entregar token associado a ela.
2. WHEN cliente renovar token THEN SHALL obter token válido associado à sessão atual.
3. IF operação de alteração tiver token ausente ou inválido ou origem não permitida THEN SHALL ser rejeitada sem alteração.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-07; origens e cookies a definir | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Representação da sessão anônima, origem, cookie, formato do token e status de rejeição: blocks.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-11, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-11/request.md` — pedido do usuário.

