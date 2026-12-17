// Regressão: memória do depósito deve expor fatores mensais entre depósitos e após o último.
const fs=require('fs'),vm=require('vm'),assert=require('assert');
const context={window:{}};vm.createContext(context);vm.runInContext(fs.readFileSync(__dirname+'/../js/engine.js','utf8'),context);
const series={IPCAE:{},SELIC_PERCENT:{},SELIC_FACTOR:{}};
for(let y=2024;y<=2026;y++)for(let m=1;m<=12;m++){const k=`${y}-${String(m).padStart(2,'0')}`;series.IPCAE[k]=1.01;series.SELIC_PERCENT[k]=1;series.SELIC_FACTOR[k]=1.01;}
const rubric={id:'r1',label:'Dano moral',kind:'moral',amount:20000,principalDate:'2024-01-15',correctionDate:'2024-01-01',correctionEndDate:'2025-05',interestDate:'2024-01-01',interestEndDate:'2025-05',correction:'IPCAE',correctionPeriods:[{start:'2024-01',end:'2026-12',type:'IPCAE'}],interest:'NONE',interestPeriods:[]};
const result=context.window.LiquidacaoEngine.calculate([rubric],'2025-11-01',series,[],{defendantDeposits:[{date:'2025-05-15',amount:1000,party:'Réu 1'},{date:'2025-09-25',amount:600,party:'Réu 1'}]});
assert.strictEqual(result.defendant.rows.length,2);
assert(result.defendant.rows[1].trace.length>0,'segunda linha deve registrar atualização entre depósitos');
assert.strictEqual(result.defendant.rows[1].trace[0].month,'2025-05');
assert(result.defendant.finalTrace.length>0,'saldo após último depósito deve registrar atualização até data-base');
assert.strictEqual(result.defendant.finalEnd,'2025-10');
console.log('OK: fatores mensais entre depósitos e atualização final disponibilizados para memória.');
