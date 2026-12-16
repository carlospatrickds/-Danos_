// Teste de regressão da regra: correção independente encerra antes da SELIC exclusiva.
const fs = require('fs');
const vm = require('vm');
const context = { window: {}, console, Date, Math, Set };
vm.createContext(context);
vm.runInContext(fs.readFileSync(__dirname + '/../js/engine.js', 'utf8'), context);
const series = { IPCAE: {}, SELIC_PERCENT: {}, SELIC_FACTOR: {} };
for (let y = 2024; y <= 2026; y++) for (let m = 1; m <= 12; m++) {
  const key = `${y}-${String(m).padStart(2, '0')}`;
  series.IPCAE[key] = 1.003;
  series.SELIC_PERCENT[key] = 0.8;
  series.SELIC_FACTOR[key] = 1.008;
}
const rubric = {
  id: 'regression-1', label: 'Dano material — teste', kind: 'material', amount: 500,
  correctionDate: '2024-01-01', correctionEndDate: '2026-10',
  correctionPeriods: [{ start: '2024-01', end: '2025-02', type: 'IPCAE' }],
  interestDate: '2025-03-01', interestEndDate: '2026-10-01',
  interestPeriods: [{ start: '2025-03', end: '2026-10', type: 'SELIC_PERCENT' }],
  correction: 'IPCAE', interest: 'SELIC_PERCENT', selicComposite: true
};
const result = context.window.LiquidacaoEngine.calculate([rubric], '2026-11-01', series, [], { cutoff: '2021-12', postMode: 'SELIC' });
const row = result.rows[0];
if (!row || !(row.total > 500)) throw new Error('O motor não atualizou a rubrica.');
const trace = row.trace;
if (!trace.some(x => x.month === '2025-02' && String(x.rule).startsWith('Correção'))) throw new Error('Correção até fevereiro/2025 não foi aplicada.');
if (trace.some(x => x.month >= '2025-03' && x.month <= '2026-10' && String(x.rule).startsWith('Correção'))) throw new Error('Houve correção monetária cumulada no período SELIC.');
if (!trace.some(x => x.month === '2025-03' && String(x.rule).includes('SELIC'))) throw new Error('SELIC não foi aplicada a partir de março/2025.');
console.log('OK: correção até 02/2025 e SELIC exclusiva de 03/2025 a 10/2026, sem sobreposição.');
