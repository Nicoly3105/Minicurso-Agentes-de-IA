# PB-07 Inicializar banco e migrações

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

Produtos, administradores e sessões precisam sobreviver ao reinício do serviço. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
    ADMIN_USERS ||--o{ SESSIONS : possui
```

New: products, admin_users e sessions conforme PRD; detalhes de sessão anônima pendentes.
A representação da sessão anônima permanece pendente.

## Surface

None - nothing consumed outside. Este item não cria nem altera uma rota; interfaces de dependências continuam existentes.

Entrada: migrações e banco; saída: banco SQLite persistente.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Esquema persistido proposto no PRD para products, admin_users e sessions; modelo de sessão anônima precisa de decisão antes de fixar a migração. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Inicializar banco e migrações (P1)

**Acceptance Criteria**

1. WHEN a aplicação receber um banco vazio THEN migrações versionadas SHALL criar as tabelas, restrições e índices do PRD.
2. WHEN uma conexão for aberta THEN o servidor SHALL habilitar chaves estrangeiras.
3. WHEN um produto salvo for lido após reinício THEN ele SHALL permanecer disponível.
4. Os testes SHALL usar banco isolado e as consultas SHALL ser parametrizadas.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-06; driver SQLite e armazenamento a definir | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Driver, volume persistente e representação da sessão anônima: blocks.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-07, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-07/request.md` — pedido do usuário.

