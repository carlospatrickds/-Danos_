// Regressão: cada parcela material só recebe correção/juros a partir de sua competência.
const fs = require('fs');
const vm = require('vm');
const context = { window: {}, console, Date, Math, Set };
vm.createContext(context);
vm.runInContext(fs.readFileSync(__dirname + '/../js/engine.js', 'utf8'), context);
const series = { IPCAE: {}, SELIC_PERCENT: {}, SELIC_FACTOR: {} };
for (let y = 2024; y <= 2026; y++) for (let m = 1; m <= 12; m++) {
  const key = `${y}-${String(m).padStart(2, '0')}`;
  series.IPCAE[key] = 1.01;
  series.SELIC_PERCENT[key] = 1;
  series.SELIC_FACTOR[key] = 1.01;
}
const periods = [{ start: '2024-01', end: '2024-12', type: 'IPCAE' }];
const interestPeriods = [{ start: '2024-01', end: '2024-12', type: 'FIX1' }];
const rubrics = [
  { id:'jan', label:'Parcela jan/24', kind:'material', amount:100, principalDate:'2024-01-01', correctionDate:'2024-01-01', correctionEndDate:'2024-12', correctionPeriods:periods, interestDate:'2024-01-01', interestEndDate:'2024-12-01', interestPeriods, correction:'IPCAE', interest:'SELIC_PERCENT' },
  { id:'mar', label:'Parcela mar/24', kind:'material', amount:100, principalDate:'2024-03-01', correctionDate:'2024-03-01', correctionEndDate:'2024-12', correctionPeriods:periods, interestDate:'2024-01-01', interestEndDate:'2024-12-01', interestPeriods, correction:'IPCAE', interest:'SELIC_PERCENT' },
  { id:'jun', label:'Parcela jun/24', kind:'material', amount:100, principalDate:'2024-06-01', correctionDate:'2024-06-01', correctionEndDate:'2024-12', correctionPeriods:periods, interestDate:'2024-01-01', interestEndDate:'2024-12-01', interestPeriods, correction:'IPCAE', interest:'SELIC_PERCENT' }
];
const result = context.window.LiquidacaoEngine.calculate(rubrics, '2025-01-01', series, [], { cutoff:'9999-12', postMode:'NONE' });
for (const row of result.rows) {
  const first = row.trace.map(x=>x.month).sort()[0];
  const expected = row.id==='jan'?'2024-01':row.id==='mar'?'2024-03':'2024-06';
  if (first !== expected) throw new Error(`${row.label}: primeiro encargo em ${first}, esperado ${expected}`);
  if (row.trace.some(x=>x.month<expected)) throw new Error(`${row.label}: encargo aplicado antes da parcela`);
}
const factors = result.rows.map(r=>r.correctionFactor);
if (!(factors[0] > factors[1] && factors[1] > factors[2])) throw new Error('Os fatores de correção não refletem os diferentes termos iniciais das parcelas.');
console.log('OK: cada parcela inicia correção/juros na própria competência; fatores individuais distintos.');
