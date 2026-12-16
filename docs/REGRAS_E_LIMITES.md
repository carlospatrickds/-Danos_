# Regras e limites — versão com encadeamento temporal

- O motor divide a atualização em dois trechos: antes e a partir da competência configurada.
- Antes do marco, utiliza os índices de correção e juros selecionados na rubrica.
- A partir do marco, aplica somente o regime único selecionado (SELIC fator mensal, Taxa Legal, Taxa Legal Previdenciária, SELIC percentual ou nenhum), sem somar correção e juros pré-marco no mesmo período.
- Termos iniciais e finais de correção e juros continuam independentes.
- A memória identifica competência e regra aplicada.

## Limites
1. O marco não é universal e deve refletir o título e o regime jurídico.
2. O motor não interpreta sentenças nem escolhe sozinho o regime.
3. A série interna não está certificada integralmente; competências ausentes geram erro.
4. A Taxa Legal só deve ser escolhida a partir das competências existentes na série.
5. O cálculo dos juros anteriores ao marco ainda é genérico: soma taxas simples e aplica o acumulado sobre o principal corrigido. Isso NÃO substitui metodologias específicas como poupança/art. 1º-F, consolidação em 12/2021 ou Manual CJF. Exige validação específica antes de uso profissional.
6. Depósitos são abatidos pelo valor nominal informado, sem remuneração automática ou alocação por rubrica.
7. A dobra de danos materiais ocorre uma única vez.
8. O motor permanece independente do motor previdenciário ContadJus.


## Auditoria de SELIC e memória detalhada
- O botão **Ver memória** abre uma tabela visível na página com competência, regra aplicada e taxa/fator.
- Quando SELIC é selecionada como índice único no trecho pré-marco, o motor não adiciona correção monetária separadamente nesse mesmo mês.
- A partir do marco, o regime único escolhido substitui a correção e os juros, sem cumulação.
- Esta alteração melhora a transparência, mas não certifica as séries nem a metodologia específica de cada regime.


## Correção de competência com taxa zero
Taxas percentuais mensais (Taxa Legal, Taxa Legal Previdenciária e SELIC percentual) aceitam 0,00% como taxa válida. Fatores de correção/SELIC fator continuam exigindo valor positivo. A taxa zero não significa mês ausente.


## Memória em colunas
A memória detalhada apresenta: principal; correção monetária em reais; valor corrigido; variação efetiva percentual; juros/SELIC em reais; total. O detalhamento mensal lista a competência, a regra e a taxa/fator. Observação: no modelo atual, a SELIC/Taxa Legal como regime único fica incorporada ao valor corrigido, e o campo de juros em reais não deve ser interpretado como juros separados adicionais nesse período. A taxa percentual efetiva total é informativa e não equivale necessariamente à soma aritmética das taxas mensais.


## v10 — memória sempre visível e datas mensais
- A memória resumida fica visível após adicionar rubricas; o detalhamento mensal fica expandido abaixo, sem depender de botão para encontrar a memória.
- A tabela resume Principal, Correção (R$), Valor corrigido, Juros/SELIC (%), Juros/SELIC (R$) e Total.
- O fator mostrado é o fator acumulado total, separado do fator de correção monetária.
- Termos inicial/final da correção e dos juros usam competência MM/AAAA (input de mês), evitando datas diárias nesses campos. A data do principal permanece uma data completa quando necessária.
- Isso corrige a apresentação e o formato de entrada, mas não certifica por si só a adequação jurídica das séries e do encadeamento.


## Correção da interface de competências (v11)
Os campos de início/fim de correção e juros, tanto na rubrica individual quanto na colagem em lote, foram efetivamente alterados de `type=date` para `type=month`, com valores padrão no formato `AAAA-MM`. O campo Data do principal permanece diário.


## v12 — memória no formato de demonstrativo judicial
A memória resumida apresenta fator de correção, valor corrigido, percentual/valor de juros de mora, percentual/valor do regime SELIC e total, aproximando a estrutura visual do demonstrativo de referência. Os componentes são campos separados na apresentação; a metodologia de acumulação subjacente permanece sujeita a validação técnica e jurídica antes do uso profissional.


## v13 — separação e ordem de auditoria
- A memória distingue juros de mora anteriores ao marco e SELIC/Taxa Legal do regime único, em colunas percentuais e monetárias separadas.
- O detalhamento mensal é exibido em ordem decrescente de competência: mais recente no topo, mais antiga no fim.
- A memória identifica o tipo de regra aplicado a cada mês, para que o usuário confira se há períodos sobrepostos.
- Esta alteração reorganiza os componentes e a auditoria visual; a fórmula de acumulação ainda precisa de validação por regime jurídico antes de uso em cálculo judicial definitivo.


## v14 — correção aplicada e memória resumida visível
- A série de correção selecionada passa a ser aplicada também após o marco quando o regime posterior é Taxa Legal/Taxa Legal Previdenciária; a taxa legal fica separada como juros do período.
- O regime SELIC por fator ou percentual continua sendo tratado como índice único, sem acumular com correção e juros adicionais no mesmo período.
- A memória resumida usa cartões responsivos, exibindo principal, fator/valor da correção, juros de mora acumulados (% e R$), SELIC/Taxa Legal acumulada (% e R$) e total, sem exigir rolagem horizontal.
- Teste técnico com série interna (competências 2021-10 a 2026-09) confirmou que a correção IPCAE deixa de ficar em fator 1 quando a Taxa Legal está selecionada após o marco. A série é interna e não certificada; o teste confirma apenas o comportamento do código, não a validade jurídica dos índices.


## v15 — auditoria lado a lado
O detalhamento mensal agora apresenta, em colunas separadas, percentual nominal da correção, índice de correção acumulado, juros nominais e acumulados, SELIC nominal e acumulada, além da regra aplicada. A memória é ordenada da competência mais recente para a mais antiga, mas os acumulados são calculados cronologicamente do mês mais antigo ao mais recente. Isso permite auditar o encadeamento sem confundir a ordem de exibição com a ordem matemática de acumulação.


## v16 — SELIC e Taxa Legal em períodos exclusivos
Quando o marco configurado for setembro de 2024 e o regime posterior for Taxa Legal, a SELIC configurada como juros no período anterior incide somente até agosto de 2024. A Taxa Legal inicia em setembro de 2024. Os valores e percentuais são apresentados separadamente; não há soma de SELIC e Taxa Legal na mesma competência. A correção monetária selecionada continua sendo aplicada conforme os termos inicial e final definidos para a rubrica.


## v17 — correção do encadeamento SELIC → Taxa Legal
- A opção `SELIC percentual (juros)` no período anterior ao marco alimenta as colunas próprias de SELIC nominal/acumulada e o respectivo valor em reais, em vez de ser classificada como juros de mora genéricos.
- Com regime posterior `Taxa Legal` ou `Taxa Legal Previdenciária`, o termo final informado para os juros anteriores ao marco limita apenas esse trecho anterior. O regime posterior começa na competência do marco e segue até a data-base, sem sobreposição com a SELIC anterior.
- O período de correção monetária continua controlado separadamente por seus termos inicial e final.
- Foi realizado teste sintético automatizado: série SELIC e série Taxa Legal foram registradas em colunas distintas, com 35 competências de SELIC até agosto de 2024 e 26 competências de Taxa Legal desde setembro de 2024 até outubro de 2026. Esse teste verifica a lógica de encadeamento, não certifica as taxas reais.


## v18 — competência da data-base excluída
A competência informada na data-base não é incluída no cálculo. Exemplo: data-base em outubro de 2026 significa atualizar correção e juros somente até setembro de 2026. Termos finais explícitos também são limitados ao mês anterior à data-base quando alcançam ou ultrapassam a competência da data-base. Se o termo inicial for posterior ao último mês incluído, o sistema informa erro em vez de produzir cálculo vazio ou enganoso.


## v19 — limite da Taxa Legal no demonstrativo mensal
Correção adicional: a rotina específica do regime posterior agora também respeita o limite `baseLimit` (mês anterior à data-base). Assim, a Taxa Legal não inclui a competência da data-base por um caminho separado do cálculo geral. Exemplo: data-base 10/2026 limita a Taxa Legal a 09/2026.

## v64 — SELIC exclusiva em dano moral e aviso antes da inclusão
- Ao incluir uma rubrica de dano moral com índice de correção diferente de "Sem correção" e período de juros SELIC coincidente com o intervalo de correção, a interface apresenta um modal explicativo.
- O operador pode voltar para revisar ou confirmar a inclusão.
- Ao confirmar, o motor não aplica correção monetária nos meses em que SELIC_PERCENT, SELIC ou SELIC_FACTOR estiver selecionada como modalidade de juros daquela rubrica. A correção escolhida continua incidindo nos meses anteriores/posteriores que estejam dentro do termo de correção e fora dos meses SELIC.
- A regra é aplicada no motor e refletida na trilha mensal de auditoria; não é apenas um aviso visual.
- Teste sintético: correção IPCAE de 01/2024 a 04/2024 e SELIC_PERCENT de 03/2024 a 04/2024. Resultado esperado e verificado: IPCAE somente em 01/2024 e 02/2024; SELIC_PERCENT em 03/2024 e 04/2024, sem duplicidade mensal.
- O teste verifica a lógica de exclusividade do código, não certifica as séries internas nem define o enquadramento jurídico aplicável ao caso concreto.


## v67 — configuração inicial e depósitos do autor

1. A composição da condenação é selecionada em Parâmetros: dano moral, dano material ou ambos. Apenas os módulos selecionados são considerados na apuração ativa.
2. Honorários de sucumbência são calculados sobre a soma atualizada das rubricas ativas, antes da compensação dos depósitos do autor. O percentual e o ID da decisão devem ser informados.
3. Depósitos registrados nesta versão são depósitos realizados pelo autor, não pagamentos do réu. Cada registro exige data, valor e ID do comprovante.
4. Os depósitos são corrigidos pelos mesmos períodos/índices de correção monetária cadastrados na primeira rubrica ativa. Não há juros de mora sobre esses valores.
5. A compensação só é abatida da totalização quando a opção estiver marcada como Sim e o ID da decisão determinante estiver informado.
6. Se as rubricas tiverem sequências de correção diferentes, a atualização dos depósitos utiliza a sequência da primeira rubrica ativa. Essa limitação deve ser observada e conferida no caso concreto.
