# PB-20 Exibir produtos reais da API

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

O visitante precisa visualizar produtos publicados pelo servidor. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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

GET /api/v1/products; resposta data/pagination; página consome dados públicos; tratamento de erro completo em PB-21.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Contrato cliente depende do envelope de PB-08; origem e eventual CORS ainda não definidos. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Exibir produtos reais da API (P1)

**Acceptance Criteria**

1. WHEN API retornar produtos THEN página SHALL renderizar nome, descrição e preço em reais a partir de priceCents.
2. IF imagem estiver ausente ou falhar THEN SHALL mostrar alternativa local.
3. A página SHALL inserir texto como texto e exibir somente produtos retornados pela API.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-03, PB-08; origem da API a definir | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Origem da API: blocks; compatibilidade de paginação e acesso à próxima página: open, pois PRD não define controle de paginação.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-20, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-20/request.md` — pedido do usuário.

