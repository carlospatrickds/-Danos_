// Regressão: ao apurar a condenação na data anterior ao primeiro depósito,
// períodos de juros que só começam depois dessa data não podem impedir o cálculo.
const fs = require('fs');
const vm = require('vm');
const context = { window: {} };
vm.createContext(context);
vm.runInContext(fs.readFileSync(__dirname + '/../js/engine.js', 'utf8'), context);
const series = { IPCAE: {}, SELIC_PERCENT: {}, SELIC_FACTOR: {} };
for (let year = 2024; year <= 2026; year++) {
  for (let month = 1; month <= 12; month++) {
    const key = `${year}-${String(month).padStart(2, '0')}`;
    series.IPCAE[key] = 1.001;
    series.SELIC_PERCENT[key] = 1;
    series.SELIC_FACTOR[key] = 1.001;
  }
}
const rubric = {
  id: 'regression-deposit', label: 'Dano moral', kind: 'moral', amount: 5000,
  principalDate: '2024-01-15', correctionDate: '2024-01-01', correctionEndDate: '2025-05',
  interestDate: '2025-06-01', interestEndDate: '2026-10-01', correction: 'IPCAE',
  correctionPeriods: [{ start: '2024-01', end: '2025-05', type: 'IPCAE' }],
  interest: 'SELIC_PERCENT', interestPeriods: [{ start: '2025-06', end: '2026-10', type: 'SELIC_PERCENT' }]
};
const result = context.window.LiquidacaoEngine.calculate(
  [rubric], '2026-10-01', series, [],
  { defendantDeposits: [{ date: '2025-01-01', amount: 1000, party: 'Banco' }] }
);
if (result.defendant.rows.length !== 1) throw new Error('Depósito não foi processado.');
if (!(result.defendant.initial > 0)) throw new Error('Condenação inicial não foi apurada.');
console.log('PASS: depósito anterior ao início dos juros; rubrica calculada e depósito processado.');
