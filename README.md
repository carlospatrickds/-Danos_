# ContadJus v77.4 — Reorganização da interface de Parâmetros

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


## v77.4 — Reorganização visual
- Cabeçalho da área de trabalho, aviso e abas permanecem fixos durante a rolagem.
- Faixa de navegação compactada em aproximadamente 30%.
- Gerenciamento de cenários reorganizado em faixa horizontal, com menor altura e melhor aproveitamento da largura.
- Identificação do processo reorganizada: número, parte autora e réus primeiro.
- Natureza do devedor e enquadramento jurídico agrupados em seção recolhível.
- Data-base, perfil e fundamento do perfil agrupados em bloco próprio.
- Composição da condenação e descrição do processo posicionadas lado a lado.
- Depósitos do réu, honorários e depósitos do autor organizados em blocos visuais distintos.
- Nenhuma regra do motor de cálculo foi intencionalmente alterada nesta versão.

## Validações adicionais v77.4
- IDs HTML sem duplicidade.
- IDs utilizados pelo JavaScript preservados.
- Sintaxe JavaScript validada.
- Testes existentes de depósitos e períodos executados com sucesso.
