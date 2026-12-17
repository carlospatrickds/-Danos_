# v79.3 — Correção da formação da condenação inicial dos depósitos

- Corrigida a referência temporal usada para formar a condenação inicial antes do primeiro depósito do réu.
- A competência do primeiro depósito passa a ser o mês terminal neutro (fator 1,00000000 / juros 0%), permitindo que a competência imediatamente anterior receba normalmente correção e juros.
- O cálculo intermediário usa como data-base a competência seguinte à do primeiro depósito; o abatimento continua ocorrendo na competência do depósito.
- Mantidos os marcos temporais dos depósitos posteriores e a atualização acumulada entre depósitos.

## Verificações
- `node --check js/engine.js`: aprovado.
- `node --check js/app.js`: aprovado.
- Teste sintético: primeiro depósito em 05/2025; abril recebe correção e juros; maio permanece como competência terminal neutra; aprovado.
- Integridade do ZIP: aprovada.
- Não foi possível validar o valor exato de R$ 20.765,48 sem o JSON original do caso; a validação numérica final deve ser feita com esse cenário.
