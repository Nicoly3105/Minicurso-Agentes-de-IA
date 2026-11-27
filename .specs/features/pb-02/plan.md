# PB-02 Apresentar a proposta da loja

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

O visitante precisa compreender a proposta da loja e alcançar a coleção. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

## Shape

Este item aproveita a estrutura descrita no PRD e os resultados de suas dependências, sem presumir que o servidor já existe. As regras de resultado devem ser exercitadas por testes de comportamento.

1. O visitante interage com `paginalogin/index.html` (exists), que apresenta a interface.
2. A página utiliza `paginalogin/css/styles.css` (exists) e, quando necessário, `paginalogin/js/main.js` (exists); a interação é verificável na interface.

```mermaid
flowchart LR
    A[Visitante] --> B["1. paginalogin/index.html (exists)"]
    B --> C["2. paginalogin/css/styles.css (exists)"]
    B --> D["2. paginalogin/js/main.js (exists)"]
```

**Changes underneath**

| Frente | Alteração |
| --- | --- |
| Estado | Interface ou dados exibidos; sem migração de dados nesta etapa. |
| Leitores | Visitante da landing page. |

Data: none - este item não altera diretamente dados persistidos.

## Surface

None - nothing consumed outside. Este item não cria nem altera uma rota; interfaces de dependências continuam existentes.

Sem API; âncora #produtos existente.

## Landing

None - sem novo contrato ou dados persistidos para este item. Nenhuma; conteúdo e marca são provisórios.

## Criteria

### S1: Apresentar a proposta da loja (P1)

**Acceptance Criteria**

1. WHEN o visitante acessar a página THEN a seção inicial SHALL apresentar a proposta em português e uma imagem apropriada.
2. WHEN o visitante ativar a chamada principal THEN a página SHALL navegar até `#produtos`, sem simular compra.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-03 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Identidade e conteúdo definitivos: open; dependem da loja.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-02, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-02/request.md` — pedido do usuário.

