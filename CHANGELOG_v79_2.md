# ContadJus v79.2 — Marcos temporais dos depósitos do réu

## Correção
A atualização do saldo remanescente entre depósitos do réu agora prolonga o último critério de correção monetária configurado nas rubricas quando o termo final da rubrica (definido pelo primeiro depósito) já tiver sido ultrapassado.

## Marcos temporais
- Condenação inicial: apurada até a competência anterior ao primeiro depósito.
- Entre depósitos: inicia na competência do depósito anterior e acumula os índices até a competência imediatamente anterior ao depósito seguinte.
- Competência do depósito seguinte: neutra (não entra no fator de atualização).
- Após o último depósito: inicia na competência do último depósito e segue até a competência anterior à data-base.

## Método
Os fatores mensais são acumulados por competência e o fator acumulado é aplicado uma única vez ao saldo de abertura. A memória mantém o detalhamento mensal e o botão “Conferir meses”.

## Testes
Todos os testes automatizados existentes e o novo teste de extensão do último período de correção passaram.
