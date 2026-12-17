# ContadJus v79.0 — Transparência dos índices após depósitos do réu

- A memória dos depósitos do réu agora detalha a atualização do saldo entre cada depósito.
- Para cada intervalo, apresenta saldo após o depósito anterior, saldo corrigido antes do depósito seguinte, período, fator acumulado e fator mensal por competência.
- A memória também detalha a atualização do saldo após o último depósito até a competência anterior à data-base.
- A rotina de cálculo mantém os mesmos índices, períodos e fatores; foram apenas expostos na memória os rastros (`trace`) já produzidos pelo motor.
- O motor passou a retornar o saldo imediatamente após o último abatimento e a competência final do intervalo, para permitir demonstrar o valor de origem e o valor atualizado na última etapa.
