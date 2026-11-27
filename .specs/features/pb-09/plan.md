# PB-09 Consultar detalhes de produto publicado

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

O visitante ou cliente da API precisa consultar um produto publicado. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
| `GET /api/v1/products/:id` | id | data | 200, 400, 404 | qualquer pessoa |

GET /api/v1/products/:id; ID positivo; JSON data; 200, 400 ou 404; público.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Contrato público: envelope data, ID inteiro positivo, preço em centavos; retorno de produto inativo foi excluído pelo PRD. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Consultar detalhes de produto publicado (P2)

**Acceptance Criteria**

1. WHEN GET /api/v1/products/:id receber ID válido de produto ativo THEN a API SHALL retornar 200 com data e preço em centavos.
2. IF ID for inválido THEN SHALL retornar 400; IF produto não existir ou estiver inativo THEN SHALL retornar 404.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-07 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** A criação de dados de teste usa banco isolado; PB-07 precisa estar concluído.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-09, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-09/request.md` — pedido do usuário.

