# ContadJus v80.17 — Compensação dos depósitos realizados pelo autor

- Corrigida a interpretação dos valores dos depósitos do autor em formato brasileiro (ex.: `1.000,00`), tanto no cadastro quanto no motor de cálculo.
- O campo de valor do depósito passou a aceitar entrada decimal com vírgula, mantendo compatibilidade com valores digitados com ponto.
- Incluída na Memória do totalizador uma tabela individual dos depósitos do autor, com data, documento, valor original, fator de correção, correção em reais, valor atualizado e valor efetivamente compensado.
- A atualização dos depósitos do autor continua limitada à correção monetária pelos mesmos períodos/índices configurados para a condenação, sem juros de mora.
- Quando a compensação estiver autorizada e identificada pelo documento judicial, o valor atualizado dos depósitos do autor é deduzido do saldo final após os depósitos do réu.
- O totalizador passa a exibir o saldo final após a compensação dos depósitos do autor.
- Mantida integralmente a lógica aprovada na v80.16 para juros de mora e abatimentos dos depósitos do réu.
- Teste automatizado do motor: depósito informado como `1.000,00` foi interpretado como R$ 1.000,00 e, com compensação autorizada, deduzido do saldo final.
