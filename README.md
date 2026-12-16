# ContadJus v72 — Correção do encadeamento de índices em danos materiais

Base: ContadJus v71.

## Correção
- Corrigido o botão `+` ao lado do índice final: ele agora cria efetivamente um período anterior de correção.
- Cada período anterior possui índice e termo final próprios.
- O início de cada período é preenchido automaticamente: o primeiro começa na competência mais antiga das parcelas; os seguintes começam no mês posterior ao término do período anterior.
- O índice selecionado ao lado do termo final é aplicado no período final, até a data informada.
- O motor recebe a sequência completa de períodos e continua individualizando o início efetivo da correção de cada parcela.

## Testes executados
- `node --check js/app.js`: aprovado.
- `node --check js/engine.js`: aprovado.
- Integridade do ZIP: verificada após geração.

O teste visual em navegador e a conferência com séries oficiais devem ser realizados pelo usuário antes de utilizar resultados em cálculos judiciais.
