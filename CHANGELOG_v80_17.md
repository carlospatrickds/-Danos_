# ContadJus v80.17 — Correção da base e do intervalo dos juros nos depósitos do réu

- Corrigido o intervalo entre depósitos: o último mês anterior ao depósito seguinte agora recebe correção e juros; a competência do depósito seguinte permanece neutra.
- Corrigida a seleção da rubrica de referência: prioriza a rubrica de danos materiais que efetivamente possui períodos de juros configurados, evitando herdar critérios de outra rubrica material sem o encadeamento aplicável.
- O saldo remanescente é atualizado na sequência demonstrada: saldo anterior → correção monetária → juros sobre o saldo corrigido → abatimento do depósito seguinte.
- A atualização posterior ao último depósito segue a mesma regra, até o mês anterior à data-base, mantendo a competência final neutra.
- A rotina continua utilizando o motor comum para respeitar os períodos de juros, SELIC exclusiva e Taxa Legal, sem cumulação indevida.
- Corrigida a comparação de intervalos mensais para normalizar datas completas e competências `AAAA-MM`.
