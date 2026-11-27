# PB-12 Autenticar e identificar administrador

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

Apenas administradores ativos devem obter acesso à gestão. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
| `POST /api/v1/auth/login` | e-mail, senha, CSRF | sessão | sucesso pendente; 401, 429 | qualquer pessoa |
| `GET /api/v1/auth/me` | sessão | identidade | 200, 401 | administrador |

POST /api/v1/auth/login: e-mail, senha, CSRF; sessão; sucesso, 401, 429; público. GET /api/v1/auth/me: sessão; identidade, 200 ou 401; administrador.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Contrato de sessão e cookie do PRD; duração e limites numéricos ainda não definidos. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Autenticar e identificar administrador (P1)

**Acceptance Criteria**

1. WHEN login com CSRF e credenciais válidas for aceito THEN SHALL criar sessão opaca, persistir hash do identificador e renovar sessão e token.
2. IF credenciais forem inválidas ou usuário inativo THEN SHALL retornar 401.
3. WHEN GET /api/v1/auth/me receber sessão válida THEN SHALL retornar identidade sem segredos; sessão ausente, expirada ou revogada SHALL receber 401.
4. O cookie SHALL ser HttpOnly e SameSite=Lax e SHALL ser Secure em HTTPS; IF limites de tentativas por IP ou conta forem atingidos THEN SHALL retornar 429.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-10, PB-11 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Origem, duração da sessão, limites e respostas exatas: blocks.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-12, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-12/request.md` — pedido do usuário.

