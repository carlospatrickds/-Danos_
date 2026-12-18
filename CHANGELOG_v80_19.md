# ContadJus v80.19 — ID opcional na compensação dos depósitos do autor

## Correção
- A compensação dos depósitos realizados pelo autor passa a depender exclusivamente das duas opções registradas nos parâmetros: existência de depósito pelo autor = **Sim** e decisão determina a compensação = **Sim**.
- O campo de ID do documento judicial permanece disponível apenas para referência documental, mas seu preenchimento não é obrigatório e não bloqueia mais o abatimento.
- A memória dos parâmetros informa quando a compensação foi autorizada sem ID informado.
- A mensagem da memória dos depósitos deixa de solicitar o ID como condição para compensação.

## Cálculo preservado
- Os depósitos do autor continuam sendo atualizados monetariamente pelos mesmos índices de correção da condenação, sem juros de mora.
- Quando a opção de compensação estiver marcada como **Sim**, o total atualizado dos depósitos do autor será deduzido do saldo após os depósitos do réu, conforme a lógica já existente no motor.
- Não foram alteradas as regras nem a memória de juros/correção dos depósitos do réu.

## Validação
- Sintaxe de `js/app.js` validada com Node.js.
- Verificada a remoção da dependência do campo `compensationDocumentId` na condição de autorização.
- Verificada a identificação explícita do campo de ID como opcional na interface.
- Teste do motor com depósito de R$ 1.000,00 e campo documental vazio: compensação ativada e abatimento de R$ 1.389,82 (valor atualizado no cenário de teste) confirmados. A diferença entre o saldo sem compensação e com compensação correspondeu exatamente ao depósito atualizado.
- Teste final integrado no navegador/PDF ainda deve ser realizado com o processo de referência.
