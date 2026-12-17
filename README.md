# ContadJus v77.7 — Ajuste de largura para cadeado

Versão derivada da v77.5, preservando o layout reorganizado, as cores dos indicadores e as regras de depósitos judiciais.

## Alterações desta versão
- Os termos finais de correção monetária e juros continuam sendo preenchidos automaticamente pela competência do depósito mais antigo do réu.
- Cada campo de termo final passa a exibir um cadeado próprio.
- O cadeado fechado indica campo bloqueado e vinculado ao depósito.
- Ao clicar, o sistema pede confirmação antes de liberar somente aquele campo.
- O campo excepcionalmente editado recebe destaque visual discreto e o cadeado passa a indicar estado aberto.
- É possível bloquear novamente o campo; nesse caso, o sistema restaura o marco automático do depósito mais antigo.
- Sem depósitos do réu, os cadeados são removidos e os campos voltam a ser editáveis normalmente.

## Testes executados
- `node --check js/app.js` — aprovado.
- `node --check js/engine.js` — aprovado.
- `tests/test-defendant-deposit-before-interest.js` — aprovado.
- `tests/test-material-installment-start.js` — aprovado.
- `tests/test-material-selic-gap.js` — aprovado.

## Observação
A confirmação e o desbloqueio são individuais por campo. A validação visual final deve ser feita no navegador, inclusive em telas menores. As regras financeiras do motor não foram intencionalmente alteradas nesta versão.


## Ajuste v77.7
- Redução de 20% na proporção da coluna de seleção dos juros nos períodos de juros.
- Campo de termo final reorganizado para manter o cadeado ao lado da data, sem ocupar uma linha abaixo.
- Alteração restrita ao CSS e ao identificador de cache; motor financeiro preservado.
