# ContadJus v77 — Depósitos do Réu

Versão derivada da v76, com implementação inicial do abatimento sucessivo global dos depósitos do réu.

## Alterações
- Depositante selecionado a partir dos réus cadastrados nos Parâmetros.
- ID do documento e observação opcionais.
- Data e valor obrigatórios; bloqueio de mais de um depósito na mesma competência.
- Aviso ao cadastrar o primeiro depósito.
- Bloqueio dos termos finais de correção pela competência anterior ao primeiro depósito, com opção de desbloqueio individual.
- Apuração inicial da condenação até o mês anterior ao primeiro depósito; abatimentos sucessivos e atualização do saldo até o depósito seguinte ou a data-base.
- Memória cronológica dos depósitos do réu na aba Totalização.

## Regra de atualização do saldo
O motor utiliza o encadeamento de correção monetária da primeira rubrica que possua períodos de correção cadastrados. SELIC e Taxa Legal são tratadas conforme o tipo configurado. Não são adicionados juros de mora autônomos ao saldo transportado.

## Testes realizados nesta entrega
- `node --check js/app.js`
- `node --check js/engine.js`
- Teste automatizado sintético do motor com dois depósitos em competências diferentes, abatimento e atualização intermediária.

## Limitações que exigem conferência funcional
- O motor utiliza o encadeamento da primeira rubrica com períodos de correção como referência para o saldo global. Se o processo exigir um encadeamento global diferente, ele deverá ser configurado/validado antes de usar o resultado como conta judicial definitiva.
- A trava de data é aplicada aos campos de termo final gerais; campos que eventualmente sejam criados dinamicamente em outros fluxos devem ser conferidos no navegador.
- Os três demonstrativos fornecidos foram usados como referências de cenários (insuficiência, quitação/excesso), mas não foi possível reproduzir seus valores finais sem os parâmetros completos e séries de cada cálculo.

Abra a pasta pelo servidor local, por exemplo: `py -m http.server 7000` e acesse `http://localhost:7000/`.
