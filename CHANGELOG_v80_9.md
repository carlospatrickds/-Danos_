# ContadJus v80.9 — Persistência dos parâmetros dos formulários no JSON

## Correção
- O JSON de cenário agora salva também os parâmetros ainda preenchidos nos formulários de dano moral e danos materiais, além das rubricas já adicionadas.
- São preservados: valor principal, data principal, períodos de correção, índice de cada período, termos finais, períodos de juros e tipo de juros aplicável.
- A escolha do termo inicial dos juros de mora do dano moral também é salva.
- Nos danos materiais, são preservados os valores em lote, índice e termo final da correção, encadeamento de períodos anteriores e os períodos/tipos de juros.
- Ao carregar o cenário, os campos e as linhas dinâmicas são reconstruídos antes do recálculo.

## Compatibilidade
- Mantém leitura de cenários v1 já existentes e do JSON legado.
- Campos ausentes em arquivos antigos mantêm os valores padrão da interface.
- Não altera fórmulas nem regras do motor de cálculo.
