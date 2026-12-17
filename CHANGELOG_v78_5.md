# ContadJus v78.5 — Correção da importação de cenários JSON

- Corrigido erro `manuallyUnlockedDateFields.clear is not a function`: o estado transitório de desbloqueio passou a usar `Set`, que oferece o método `clear()`.
- O carregamento de cenário agora consegue concluir a sequência de restauração: limpar desbloqueios transitórios, renderizar depósitos do autor e do réu, sincronizar parâmetros, reaplicar o marco do depósito mais antigo e recalcular a memória.
- A lista de depósitos do réu deve ser exibida imediatamente após importar o JSON, sem exigir novo registro.
- Atualizado o identificador visual da versão para v78.5.
- Nenhuma fórmula do motor financeiro foi alterada.
