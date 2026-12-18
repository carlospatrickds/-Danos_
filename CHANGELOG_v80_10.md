# ContadJus v80.10 — Correção do termo inicial dos juros do dano moral

- Corrigida a aplicação da opção “A partir do início do período de juros”.
- O motor passa a respeitar explicitamente `interestStartMode: "period"` sem depender de uma segunda verificação do tipo interno da rubrica.
- Mantida a opção padrão “A partir da parcela (data principal)”.
- Preservada a regra de competência final neutra: o mês final da atualização permanece com 0% de juros.
- Não foram alterados índices, fórmulas de correção, depósitos ou regras dos danos materiais.
