# ContadJus v80.8 — Correção de salvamento e carregamento dos depósitos em JSON

## Correção
- O carregador agora aceita tanto o formato de cenário `ContadJusScenario v1` quanto o JSON legado produzido pelo botão **Exportar cálculo (JSON)**.
- Restaura explicitamente depósitos do réu (`defendantDeposits`) e depósitos do autor (`authorDeposits` ou `deposits`).
- Restaura também os campos básicos e as configurações de composição/honorários do JSON legado.
- A exportação de cenário passa a gravar também a chave `deposits` como alias de compatibilidade, mantendo `authorDeposits`.
- Após a importação, as listas de depósitos são renderizadas, as opções de réu são sincronizadas e o marco do depósito mais antigo é reaplicado.

## Compatibilidade
- Cenários v1 existentes continuam aceitos.
- JSONs antigos de **Exportar cálculo (JSON)** passam a ser aceitos pelo botão **Carregar cenário**.
- Nenhuma regra do motor de cálculo foi alterada.
