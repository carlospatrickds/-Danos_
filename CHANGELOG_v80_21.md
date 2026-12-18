# ContadJus v80.21 — Correção do registro e persistência dos depósitos do autor

## Correções
- Removida a exigência indevida de ID do comprovante para registrar depósito do autor. O ID do comprovante e o ID da decisão de compensação são campos opcionais e distintos.
- Mantida a exigência de valor positivo e data válida para cada depósito efetivamente registrado.
- O formulário de depósitos do autor agora é incluído no estado do cenário `.dmmcalc`, preservando lançamentos ainda não registrados (valor, data, ID e descrição).
- Ao reabrir um `.dmmcalc`, os campos de depósitos ainda não registrados são reconstruídos na aba Depósitos, sem serem confundidos com depósitos já contabilizados.
- Depósitos registrados continuam sendo salvos na lista `authorDeposits` e restaurados para a lista visual e para o motor de cálculo.
- Atualizados os rótulos da interface para informar que o ID do comprovante é opcional e que o botão “Registrar depósitos” incorpora os lançamentos ao cálculo.

## Regras preservadas
- Depósitos do autor recebem exclusivamente correção monetária, sem juros de mora.
- Compensação INITIAL e FINAL mantidas.
- Modalidade FINAL continua como padrão.
- ID da decisão de compensação continua opcional.
- Memória dos depósitos do réu e regra de juros aprovada na v80.16 preservadas.

## Validação realizada
- `node --check` em `js/app.js` e `js/engine.js`.
- Inspeção estática dos fluxos de registro, exportação `.dmmcalc` e restauração do formulário.
- Não foi executado teste visual automatizado em navegador nesta etapa. O teste final deve confirmar registro, totalizador, exportação e reabertura do cenário com dados reais.
