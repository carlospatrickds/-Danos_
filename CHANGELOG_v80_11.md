# ContadJus v80.11 — Restauração explícita dos campos do dano moral

## Correção
- O JSON passa a registrar um snapshot explícito da data principal, da modalidade do termo inicial dos juros e de cada período de juros do formulário de dano moral.
- No carregamento, a data principal é restaurada explicitamente.
- As linhas de juros são reconstruídas e, em seguida, seus campos de início, fim e tipo de juros são reaplicados para evitar sobrescrita durante a reconstrução dos controles.
- Compatibilidade mantida com cenários anteriores: na ausência do novo bloco `moralForm`, são utilizados os campos `formState` já existentes.

## Escopo
- Correção restrita à persistência/carregamento JSON do formulário de dano moral.
- Nenhuma alteração nas fórmulas ou regras do motor de cálculo.
