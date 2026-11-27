[$tlc-spec-lean](C:\Users\skz0u\\.codex\skills\tlc-spec-lean\SKILL.md) leia o arquivo PRODUCT-BACKLOG.md e planeje a implementação do PB-01

[$tlc-spec-lean](C:\Users\skz0u\\.codex\skills\tlc-spec-lean\SKILL.md) crie um plano para o pb-01

[$tlc-spec-lean](C:\Users\skz0u\\.codex\skills\tlc-spec-lean\SKILL.md) LEIA O ARQUIVO BACKLOG.md e planeje a implementação do PB-01

**Approved**: 2026-11-26 - user: "implemente a PB-01"

## Context

O PB-01 em `BACKLOG.md`, “Navegar pelo cabeçalho e menu móvel”, tem prioridade P1, nenhuma dependência e estado “existente, validar”. Ele exige marca e links para seções existentes, menu operável por teclado e toque, anúncio do estado, fechamento após seleção e foco visível. O arquivo `PRODUCT-BACKLOG.md` citado no pedido anterior não foi encontrado; não há `.specs/STATE.md`.

O HTML possui marca, botão de menu, links de navegação e destinos. O JavaScript alterna `aria-expanded` e a classe `open`, além de fechar o menu ao clicar em um link; o CSS muda a navegação na largura de 800 px. Isso é evidência do código, não validação de uso em navegador. Um repositório Git foi inicializado, mas ainda não há commit; o projeto inclui um teste de interação JavaScript, sem comandos de build ou lint identificados.

## Decision

- Larguras de validação: **320, 800 e 801 px (recomendado)**, escolhidas pelo usuário em 26/11/2026.

## Problem

O visitante precisa identificar a loja e chegar às seções pelo cabeçalho, inclusive em telas pequenas e usando teclado. O código já prevê essas funções, mas seu comportamento não foi validado em navegador; a evidência disponível não demonstra uma falha específica. Ao final, o visitante consegue operar a navegação e perceber seu estado nas larguras acordadas.

## Shape

Reutilizar o cabeçalho, os links e os destinos existentes em `paginalogin/index.html`, as regras responsivas de `paginalogin/css/styles.css` e o controle em `paginalogin/js/main.js`. Ajustar somente o que a validação mostrar necessário para os critérios abaixo. O estado do menu permanece no navegador, sem persistência; seus comportamentos devem ser alcançáveis por testes que exercitem a interação real.

1. O visitante aciona o botão ou um link no cabeçalho existente.
2. O JavaScript existente atualiza abertura e `aria-expanded`, ou fecha o menu quando o usuário escolhe um link.
3. O CSS existente apresenta a navegação adequada à largura; o navegador acompanha a âncora do link.

Não há novo armazenamento, contrato HTTP ou dependência de produção prevista. O plano cobre o PB-01; as seções de destino já existem e não serão redesenhadas.

## Criteria

### S1: Navegação utilizável no cabeçalho (P1)

1. O cabeçalho SHALL mostrar a marca provisória e links para Produtos, Nossa ideia e Contato, apontando respectivamente para as seções `#produtos`, `#sobre` e `#contato` existentes.
2. WHILE a largura da janela for 320 px ou 800 px, o cabeçalho SHALL mostrar o botão de menu e iniciar com a navegação recolhida e `aria-expanded="false"`.
3. WHEN o visitante acionar o botão de menu por toque ou com Enter/Espaço THEN a navegação SHALL ficar visível e o botão SHALL informar `aria-expanded="true"`.
4. WHILE o menu estiver aberto, WHEN o visitante acionar novamente o botão THEN a navegação SHALL ser recolhida e o botão SHALL informar `aria-expanded="false"`.
5. WHILE o menu estiver aberto, WHEN o visitante selecionar um dos links THEN o navegador SHALL ir à seção correspondente e o menu SHALL fechar com `aria-expanded="false"`.
6. WHILE a largura da janela for 801 px, a navegação SHALL estar visível sem o botão de menu móvel.
7. WHEN o visitante navegar pelos controles do cabeçalho usando Tab e Shift+Tab THEN cada controle alcançado SHALL exibir foco visível, e links recolhidos SHALL ficar fora da ordem de tabulação.

## Verification

Executar `node paginalogin/tests/navigation.test.js` quando Node estiver disponível; os testes de transição já passaram no executor V8 disponível, mas usam elementos simulados e não comprovam o layout nem as interações nativas. Verificar os critérios em navegador nas três larguras escolhidas e percorrer os controles com teclado; exercitar abertura, fechamento e seleção com interação equivalente a toque. Quando um critério falhar, ajustar o código existente e repetir os cenários afetados. A verificação visual ainda não foi executada.

## Out of scope

Identidade visual definitiva, alterações de conteúdo das seções, catálogo, API, painel administrativo e revisão geral da página pertencem a outros itens. Não há captura ou site externo vinculado ao pedido.

## Constraints

O repositório Git ainda não tem commits, e `node`/`npx` não estavam disponíveis na última verificação. Os arquivos existentes estão sem rastreamento; antes do primeiro commit, verificar seu conteúdo e incluir apenas o que pertence à entrega, sem presumir que arquivos não relacionados possam ser descartados. Para concluir o PB-01, falta verificar a interface em navegador nas larguras acordadas, registrar o commit da alteração e obter revisão independente seguida de uma correção, se necessária.

**Review:** não iniciada.
**Fix pass:** não iniciada.

## Build status

O repositório Git foi inicializado com autorização; ainda não há commit. O menu fecha com Escape e reinicia seu estado ao cruzar o limite responsivo. Testes das transições em JavaScript passaram em executor V8; a navegação visual, o teclado e o toque não foram verificados em navegador controlável. A revisão independente e o commit previstos pela skill permanecem pendentes.
