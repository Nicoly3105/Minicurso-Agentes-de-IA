# PB-17 Desativar produto

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

Um administrador precisa retirar produto do catálogo público mantendo seus dados. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
| `DELETE /api/v1/admin/products/:id` | id, sessão, CSRF | sem corpo | 204, 401, 403, 404; CSRF pendente | administrador |

DELETE /api/v1/admin/products/:id; ID e sessão/CSRF; sem corpo 204, 401, 403, 404 ou erro CSRF; administrador.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Exclusão lógica active=false; exclusão física é incompatível com o histórico previsto. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Desativar produto (P1)

**Acceptance Criteria**

1. WHEN administrador autorizado enviar DELETE com CSRF para produto existente THEN SHALL definir active como false e retornar 204.
2. WHEN produto já estiver inativo THEN SHALL retornar 204; IF ID não existir THEN SHALL retornar 404.
3. IF sessão ou CSRF forem inválidos THEN SHALL não alterar produto; produto desativado SHALL não aparecer na listagem pública.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-08, PB-15 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Código de erro CSRF depende de PB-11.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-17, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-17/request.md` — pedido do usuário.

