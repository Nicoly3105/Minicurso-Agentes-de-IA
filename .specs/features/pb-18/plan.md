# PB-18 Proteger e padronizar a API

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

Os consumidores precisam de respostas previsíveis sem exposição de detalhes sensíveis. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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

Data: none - este item configura o servidor ou sua proteção transversal; não altera o esquema de dados.

## Surface

None - nothing consumed outside. Este item não cria nem altera uma rota; interfaces de dependências continuam existentes.

Erros JSON; códigos 400, 401, 403, 404, 409, 429 e 500 conforme PRD; acesso depende de cada rota.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Envelope error e códigos HTTP do PRD são contrato consumido; tamanho máximo de corpo e CORS ainda não definidos. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Proteger e padronizar a API (P1)

**Acceptance Criteria**

1. WHEN uma requisição inválida falhar THEN API SHALL retornar envelope error com code, message e details conforme PRD.
2. IF ocorrer falha interna THEN SHALL retornar 500 sem rastreamento interno.
3. A API SHALL limitar tamanho do corpo, validar tipos, usar cabeçalhos seguros e consultas parametrizadas; configurações sensíveis SHALL não ficar no código.
4. Documentação SHALL descrever HTTPS e origens permitidas para produção.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-06; ambiente e origens a definir | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Limite de corpo, política CORS e implantação: blocks.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-18, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-18/request.md` — pedido do usuário.

