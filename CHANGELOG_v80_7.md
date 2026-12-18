# ContadJus v80.7 — Alternância do termo inicial dos juros no dano moral

## Alteração
- Incluído no formulário de dano moral o seletor **Termo inicial dos juros de mora**.
- **A partir da parcela (data principal)**: mantém o comportamento anterior; os juros só incidem a partir da competência da data principal, respeitados os períodos de juros cadastrados.
- **A partir do início do período de juros**: os juros incidem desde a competência inicial cadastrada no primeiro período de juros, independentemente da data principal.
- A opção é armazenada em cada rubrica (`interestStartMode`) e acompanha a rubrica nos cenários JSON.
- A alteração vale exclusivamente para rubricas de dano moral. Danos materiais permanecem com sua regra individual por parcela.

## Exemplo
Com juros de 0,5% ao mês de 08/2017 a 01/2022 e competência final neutra, o modo “início do período” considera 08/2017 a 12/2021 (53 competências = 26,5% simples). Janeiro/2022 permanece em 0%, conforme a regra geral da competência final.

## Compatibilidade
Rubricas antigas sem `interestStartMode` mantêm o modo padrão `parcel`, preservando o cálculo anterior.
