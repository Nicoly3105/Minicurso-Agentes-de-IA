# PB-19 Documentar e exercitar backup e restauração

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

Operadores precisam recuperar dados do catálogo após perda. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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

None - nothing consumed outside. Este item não cria nem altera uma rota; interfaces de dependências continuam existentes.

Procedimento operacional; entrada banco e destino de backup; saída cópia e restauração verificáveis; erros e comandos concretos pendentes.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Método consistente de cópia e destino operacional ainda não aprovados; cópia ingênua de arquivo ativo pode omitir WAL. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Documentar e exercitar backup e restauração (P2)

**Acceptance Criteria**

1. WHEN operador criar backup THEN SHALL obter cópia consistente com SQLite conforme procedimento documentado.
2. WHEN backup for restaurado em ambiente isolado THEN SHALL recuperar produtos e permitir comparação verificável.
3. Documentação SHALL registrar frequência, localização e responsável; WHERE WAL for usado SHALL respeitar armazenamento local no mesmo host.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-07; ambiente e responsável a definir | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Frequência, retenção, destino, responsável e ambiente: blocks.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-19, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-19/request.md` — pedido do usuário.

