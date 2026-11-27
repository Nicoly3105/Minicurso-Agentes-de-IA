# PB-10 Provisionar o primeiro administrador

**Approved**: pendente
**Settled mid-build:** nenhum
**Review:** não iniciada
**Fix pass:** não iniciada

## Problem

A gestão precisa de administrador inicial sem cadastro público. O backlog descreve o objetivo e o resultado esperado; o estado efetivo deve ser verificado ao iniciar este item.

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
    ADMIN_USERS ||--o{ SESSIONS : possui
```

New: nada neste item além do esquema previsto em PB-07.
A representação da sessão anônima permanece pendente.

## Surface

None - nothing consumed outside. Este item não cria nem altera uma rota; interfaces de dependências continuam existentes.

Comando local ainda a especificar: recebe credenciais de forma segura; sucesso cria usuário; falha não o altera.

## Landing

| One-way door | Literal shape | Alternative rejected |
| --- | --- | --- |
| Contrato ou decisão descrita abaixo | Persistência de e-mail único e hash; formato da entrada segura e parâmetros do hash: blocks. | Decidir sem resolver as pendências do PRD; tornaria o plano não verificável. |

A decisão ainda requer revisão humana quando indicada como pendente.

## Criteria

### S1: Provisionar o primeiro administrador (P1)

**Acceptance Criteria**

1. WHEN o operador executar o provisionamento THEN SHALL fornecer credenciais por entrada segura e criar usuário ativo com e-mail normalizado e único.
2. A senha SHALL ser persistida apenas como hash com salt, sem credencial padrão e sem senhas ou hashes nos logs.
3. IF e-mail já existir THEN o comando SHALL rejeitar a criação sem alterar o usuário existente.

## Out of scope

Painel administrativo visual, pagamento, carrinho, upload e demais itens do backlog não são implementados por este item. Sua inclusão só ocorre se constar explicitamente nos critérios acima.

## Assumptions

| Tema | Estado | Motivo |
| --- | --- | --- |
| Dependências | PB-07; responsável e canal a definir | Requisitos identificados no backlog; verificar conclusão antes da construção. |
| Implantação | Não definida | Usuário respondeu “Ainda não definido”. |
| Origem do painel e API | Não definida | Usuário respondeu “Ainda não definido”. |
| Demais decisões do PRD | Pendentes | Usuário respondeu “Deixar os planos com decisões pendentes (recomendado)”. |

**Open questions:** Identidade, canal de provisionamento e contrato exato do comando: blocks.

## Differences from the source

Não há captura vinculante fornecida para este item.

## Sources

- `BACKLOG.md` — PB-10, objetivo e critérios.
- `PRD.md` — escopo e contrato planejado.
- `.specs/features/pb-10/request.md` — pedido do usuário.

