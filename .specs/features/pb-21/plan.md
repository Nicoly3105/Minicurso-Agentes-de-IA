# PB-21 Tratar carregamento e falhas do catálogo

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

O visitante precisa entender quando o catálogo está carregando, vazio ou indisponível. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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

Consome listagem pública de PB-20; erro e tentativa permanecem na tela.

## Landing

None - sem novo contrato ou dados persistidos para este item. Nenhuma alteração persistida; apresentação dos estados permanece local ao cliente.

## Criteria

### S1: Tratar carregamento e falhas do catálogo (P1)

**Acceptance Criteria**

1. WHILE consulta estiver pendente a página SHALL mostrar estado de carregamento acessível.
2. WHEN API retornar lista vazia THEN SHALL mostrar estado vazio.
3. IF consulta falhar THEN SHALL mostrar erro e controle que, quando acionado, tenta novamente.
4. IF consulta falhar THEN SHALL não exibir exemplos como catálogo real.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-20 | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Texto final dos estados: open; origem da API depende de PB-20.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-21, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-21/request.md` — pedido do usuário.

