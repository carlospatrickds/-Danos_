# ContadJus v80.22 — Destaque do saldo após compensação do depósito do autor

- A memória dos depósitos do réu agora encerra com discriminação explícita do saldo na data-base e, quando aplicável, do valor dos depósitos do autor efetivamente compensado.
- Na modalidade FINAL, apresenta o saldo após os depósitos do réu, o valor abatido do depósito do autor e o saldo líquido após a compensação.
- Na modalidade INITIAL, informa que o depósito do autor já foi deduzido da condenação inicial e apresenta o saldo atualizado resultante, sem repetir a dedução.
- Quando não houver compensação efetivamente aplicada, não exibe valor fictício de abatimento.
- Como o fechamento integra o HTML da memória, a informação também é levada à impressão/salvamento em PDF.
- Preservadas as regras de cálculo e as memórias anteriores.
