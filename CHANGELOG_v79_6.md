# ContadJus v79.6 — Informações complementares do relatório

## Alterações
- Criada a aba **07 — Informações** para redigir texto técnico complementar ao relatório institucional.
- Editor com negrito, itálico, sublinhado, estilos de parágrafo (texto normal, títulos e citação), tamanhos de fonte, alinhamentos, listas, tabela simples, linha divisória, limpar formatação, desfazer e refazer.
- Botão **Visualizar no relatório** abre modal com o mesmo cabeçalho institucional utilizado no PDF.
- O texto é inserido no PDF após a identificação processual e antes das memórias selecionadas.
- O conteúdo é preservado no cenário JSON e restaurado ao carregar o cenário.
- Cenários antigos continuam compatíveis: se não houver `reportText`, o editor é iniciado vazio.
- Conteúdo HTML do editor é sanitizado para preservar apenas elementos de formatação permitidos.

## Preservação
- Nenhuma fórmula ou regra do motor de cálculo foi alterada.
- As memórias e seleções de relatório existentes foram mantidas.
