# ContadJus v78.6 — Competência final sem correção e sem mora

## Regra implementada
- A competência final da atualização é tratada como mês de pagamento em dia.
- No mês final da correção monetária, o fator mensal aplicado é neutro (1,00000000), sem incorporar o índice publicado para aquela competência.
- No mês final dos juros de mora, o percentual aplicado é 0,0000%, sem acrescentar mora naquela competência.
- A partir dos meses anteriores, os índices e percentuais continuam incidindo normalmente.
- Regra aplicada ao dano moral e aos danos materiais, inclusive na trilha mensal de auditoria.
- A memória mantém a competência final visível, mostrando fator 1,00000000 e juros 0,0000%.

## Escopo
Alteração no motor de cálculo (`js/engine.js`) e teste de regressão. Não houve alteração nos dados das séries de índices nem nas regras de encadeamento cadastradas.
