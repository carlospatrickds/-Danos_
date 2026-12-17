# ContadJus v78.4

## Correção do carregamento de cenários JSON
- Ao carregar um cenário exportado, o sistema agora limpa o estado transitório de desbloqueio manual da sessão anterior.
- Em seguida, reaplica a regra dos depósitos do réu: a competência do depósito mais antigo preenche os termos finais de correção monetária e juros.
- A rotina existente também sincroniza os períodos das rubricas cadastradas, preservando o bloqueio automático dos campos.
- Nenhuma fórmula do motor de cálculo foi alterada.
