const fs=require('fs'),vm=require('vm'),assert=require('assert');
const context={window:{}};vm.createContext(context);vm.runInContext(fs.readFileSync(__dirname+'/../js/engine.js','utf8'),context);
const series={IPCAE:{},SELIC_PERCENT:{},SELIC_FACTOR:{}};
for(let y=2024;y<=2026;y++)for(let m=1;m<=12;m++){const k=`${y}-${String(m).padStart(2,'0')}`;series.IPCAE[k]=1.01;series.SELIC_PERCENT[k]=1;series.SELIC_FACTOR[k]=1.01;}
const rubric={id:'r1',label:'Dano moral',kind:'moral',amount:20000,principalDate:'2024-01-15',correctionDate:'2024-01-01',correctionEndDate:'2025-05',interestDate:'2024-01-01',interestEndDate:'2025-05',correction:'IPCAE',correctionPeriods:[{start:'2024-01',end:'2026-12',type:'IPCAE'}],interest:'NONE',interestPeriods:[]};
const deposits=[{date:'2025-05-15',amount:1000,party:'Réu 1'},{date:'2025-09-25',amount:600,party:'Réu 1'}];
const result=context.window.LiquidacaoEngine.calculate([rubric],'2025-11-01',series,[],{defendantDeposits:deposits});
const first=result.defendant.rows[0],second=result.defendant.rows[1];
assert.deepStrictEqual(Array.from(second.trace,x=>x.month),['2025-05','2025-06','2025-07','2025-08']);
const expectedFactor=Math.pow(1.01,4);
assert(Math.abs(second.factor-expectedFactor)<1e-10,'fator acumulado deve reunir maio a agosto');
assert.strictEqual(second.opening,Number((first.closing*expectedFactor).toFixed(2)),'saldo anterior deve receber uma única aplicação do fator acumulado');
assert.strictEqual(second.before,'2025-08','o segundo depósito de setembro considera atualização até agosto');
console.log('OK: intervalo maio-agosto acumulado em fator único e aplicado uma vez antes do depósito de setembro.');
