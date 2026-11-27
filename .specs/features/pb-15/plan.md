# PB-15 Cadastrar produto

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

Um administrador precisa cadastrar produtos sem expor escrita pública. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
| `POST /api/v1/admin/products` | dados do produto, sessão, CSRF | produto | 201, 400, 401, 403; CSRF pendente | administrador |

POST /api/v1/admin/products; name, priceCents, description, imageUrl, active; produto; 201, 400, 401, 403 e erro CSRF pendente; administrador.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Contrato persistido: preço em centavos, active false por padrão, nome até 120, descrição até 2000, URL até 2048; alternativa decimal é recusada pelo PRD. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Cadastrar produto (P1)

**Acceptance Criteria**

1. WHEN administrador autorizado enviar POST válido com CSRF THEN SHALL criar ID, datas UTC e retornar 201 com registro.
2. IF active for omitido THEN SHALL assumir false; IF nome ou preço faltarem, preço for negativo, URL não for HTTPS, limites forem excedidos ou campos forem desconhecidos THEN SHALL retornar 400.
3. IF sessão ou CSRF forem inválidos THEN SHALL não persistir alterações.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-07, PB-12 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Código HTTP específico de CSRF: blocks; regras de origem em PB-11.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-15, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-15/request.md` — pedido do usuário.

