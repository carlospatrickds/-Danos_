# ContadJus v80.20 — Modalidades de compensação dos depósitos do autor

## Implementação
- Incluída na etapa de parâmetros a seleção da modalidade de compensação dos depósitos realizados pelo autor:
  - **Inicial:** deduz o depósito do autor, atualizado somente pela correção monetária, da condenação apurada até a competência anterior ao primeiro depósito do réu. O saldo resultante passa a ser a base inicial da memória dos depósitos do réu.
  - **Final:** mantém inalterada a memória dos depósitos do réu e deduz o depósito do autor, atualizado somente pela correção monetária, do saldo após os depósitos do réu, até a competência anterior à data-base.
- Em ambas as modalidades, os depósitos do autor não recebem juros de mora.
- A correção dos depósitos do autor utiliza os períodos de correção das rubricas de danos materiais, com fallback para os períodos de correção disponíveis nas demais rubricas.
- A memória informa a modalidade escolhida, o termo final da atualização, o valor atualizado e o valor efetivamente abatido.
- O totalizador e o relatório passaram a distinguir a compensação inicial da compensação final.

## Controles de consistência
- Na modalidade inicial, depósitos do autor na mesma competência ou em competência posterior ao primeiro depósito do réu são bloqueados, com orientação para utilizar a modalidade final. Isso impede abatimento retroativo.
- Se não houver depósitos do réu, a modalidade inicial deduz o valor atualizado da condenação, usando a competência anterior à data-base como termo final.
- A compensação não gera saldo negativo: eventual parcela que exceder a base disponível é identificada como excesso de compensação do autor.
- O ID do documento judicial continua opcional.
- A lógica dos juros e da correção dos depósitos do réu, aprovada na v80.16, foi preservada.
- Cenários legados sem modalidade gravada assumem a modalidade final, mantendo o comportamento anterior.

## Testes executados
- `node --check` em `js/engine.js` e `js/app.js`.
- Teste do motor com dados sintéticos: termo final da modalidade inicial = competência anterior ao primeiro depósito do réu.
- Teste do motor com dados sintéticos: termo final da modalidade final = competência anterior à data-base.
- Confirmado que os juros de mora dos depósitos do autor permanecem em zero nas duas modalidades.
- Confirmado que a modalidade final não altera o saldo calculado na memória dos depósitos do réu.
- Confirmado que a modalidade inicial altera a base inicial dos depósitos do réu.
- Confirmado o bloqueio da modalidade inicial quando depósito do autor ocorre na mesma competência ou depois do primeiro depósito do réu.
- Confirmado o funcionamento da modalidade inicial sem depósitos do réu.

## Limitação da validação
- Não foi concluído teste visual automatizado completo no navegador nem emissão comparativa de PDF com processo real. A validação final da interface e do relatório deve ser feita no navegador com o cenário do usuário.
