# ContadJus v80.15

- Ampliada a leitura das competências na entrada de danos materiais.
- Formatos aceitos: `MM/AAAA`, `MM/AA`, `MM-AAAA`, `MM-AA`, `AAAA-MM`, `DD/MM/AAAA` e mês abreviado/completo com ano.
- Ano com dois dígitos é interpretado como 20AA (ex.: `08/17` = `2017-08`).
- Mantida a normalização interna para ISO `AAAA-MM-DD` e a validação de datas reais.
