# ContadJus v79.1

## Correção da memória de atualização entre depósitos do réu

- O saldo remanescente após um depósito passa a ser atualizado pelo fator acumulado único das competências entre o depósito anterior e a competência imediatamente anterior ao depósito seguinte.
- Exemplo: depósito em 05/2025 e próximo depósito em 09/2025: acumula os índices de 05/2025 a 08/2025 e aplica o fator acumulado uma única vez ao saldo anterior, antes de confrontar o depósito de setembro.
- A memória apresenta o saldo de abertura correto (saldo remanescente após o depósito anterior) e o saldo de fechamento (valor atualizado antes do depósito seguinte).
- Incluído botão “Conferir meses”, que abre a composição mensal com competência, índice, fator do mês e fator acumulado.
- O intervalo após o último depósito mantém a mesma metodologia.

## Integridade

- Nenhuma regra de atualização das rubricas de dano moral ou material foi alterada.
- A rotina de atualização do saldo global dos depósitos do réu foi ajustada para calcular o fator do intervalo e aplicá-lo uma única vez.
