# ContadJus v80.18 — Separação de rubrica e competência no PDF

## Correção
- Corrigida a apresentação da primeira coluna das memórias resumidas no relatório PDF.
- O nome da rubrica (ex.: **Dano material**) passa a ocupar uma linha própria.
- A competência (ex.: **08/2017**) passa a ser exibida abaixo, em bloco separado, evitando a concatenação visual `Dano material08/2017`.

## Escopo
- Alteração restrita ao CSS do relatório institucional gerado para impressão/PDF.
- Não altera cálculos, dados, memória de depósitos do réu ou compensação dos depósitos do autor.

## Validação
- Conferida a estrutura HTML que gera o relatório e a presença dos elementos `<strong>` (rubrica) e `<small>` (competência).
- Conferida a inclusão de regras de impressão para exibição em bloco dos dois elementos.
- A validação final de renderização deve ser feita no navegador, gerando o PDF.
