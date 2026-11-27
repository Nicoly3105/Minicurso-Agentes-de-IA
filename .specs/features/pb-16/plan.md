# PB-16 Alterar e reativar produto

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

Um administrador precisa corrigir ou reativar produtos existentes. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
| `PATCH /api/v1/admin/products/:id` | id, campos parciais, sessão, CSRF | produto | sucesso e CSRF pendentes; 400, 401, 403, 404 | administrador |

PATCH /api/v1/admin/products/:id; campos parciais; produto atualizado; 400, 401, 403, 404 e erro CSRF; administrador; código de sucesso pendente.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Contrato PATCH parcial do PRD; imageUrl null remove URL e não significa string vazia. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Alterar e reativar produto (P1)

**Acceptance Criteria**

1. WHEN administrador autorizado enviar PATCH válido com CSRF THEN SHALL atualizar apenas campos enviados e updatedAt em UTC.
2. WHEN imageUrl for null THEN SHALL remover URL; WHEN active for true THEN SHALL reativar produto.
3. IF corpo estiver vazio, campo for desconhecido ou valor for inválido THEN SHALL retornar 400; IF ID não existir THEN SHALL retornar 404; sessão ou CSRF inválidos SHALL impedir alteração.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-15 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Código de sucesso PATCH e de rejeição CSRF: blocks.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-16, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-16/request.md` — pedido do usuário.

