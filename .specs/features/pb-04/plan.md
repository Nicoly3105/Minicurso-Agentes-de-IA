# PB-04 Apresentar a loja e reservar o contato

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

O visitante precisa entender a loja e localizar suas informações institucionais. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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

Sem API; contato e rodapé existentes.

## Landing

None - sem novo contrato ou dados persistidos para este item. Nenhuma alteração irreversível prevista.

## Criteria

### S1: Apresentar a loja e reservar o contato (P1)

**Acceptance Criteria**

1. WHEN o visitante acessar a página THEN ela SHALL apresentar seção sobre a loja e rodapé.
2. WHILE não houver canal comercial definido a página SHALL identificar ou desativar ações sem destino real e SHALL não apresentar telefone, endereço ou link inventado.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | Nenhuma | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Canal e conteúdo reais: open; dados não definidos.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-04, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-04/request.md` — pedido do usuário.

