# v79.4 — Demonstrativo tabular do saldo após o último depósito

- Incluída, na memória dos depósitos do réu, uma tabela própria para demonstrar o saldo remanescente após o último abatimento e sua atualização até a data-base.
- A tabela informa a competência do último depósito, o saldo após o abatimento, o período efetivamente atualizado, o fator acumulado e o saldo final na data-base.
- Mantido o botão **Conferir meses** para abrir a composição mensal dos índices aplicada nesse último intervalo.
- A alteração é exclusivamente de apresentação da memória; não modifica o motor nem os valores calculados.

## Verificações
- `node --check js/app.js`: aprovado.
- `node --check js/engine.js`: aprovado.
- 11 testes JavaScript existentes: aprovados.
- Integridade do ZIP: verificada após geração.
- A conferência visual final deve ser feita no navegador com o cenário do usuário.
