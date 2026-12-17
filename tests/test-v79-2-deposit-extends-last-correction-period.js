const fs=require('fs'),vm=require('vm'),assert=require('assert');
const context={window:{}};vm.createContext(context);vm.runInContext(fs.readFileSync(__dirname+'/../js/engine.js','utf8'),context);
const series={IPCAE:{},SELIC_PERCENT:{},SELIC_FACTOR:{}};
const factors={'2025-05':1.00811651,'2025-06':1.00450031,'2025-07':1.00189538,'2025-08':0.9986,'2025-09':1};
for(let y=2024;y<=2026;y++)for(let m=1;m<=12;m++){const k=`${y}-${String(m).padStart(2,'0')}`;series.SELIC_FACTOR[k]=1;series.SELIC_PERCENT[k]=0;}
for(const [m,f] of Object.entries(factors))series.IPCAE[m]=f;
series.IPCAE['2025-10']=1;
const rubric={id:'r1',label:'Dano material',kind:'material',amount:20000,principalDate:'2024-01-15',correctionDate:'2024-01-01',correctionEndDate:'2025-05',interestDate:'2024-01-01',interestEndDate:'2025-05',correction:'IPCAE',correctionPeriods:[{start:'2024-01',end:'2025-05',type:'IPCAE'}],interest:'NONE',interestPeriods:[]};
const deposits=[{date:'2025-05-15',amount:1000,party:'Réu 1'},{date:'2025-09-25',amount:600,party:'Réu 1'}];
const result=context.window.LiquidacaoEngine.calculate([rubric],'2025-11-01',series,[],{defendantDeposits:deposits});
const first=result.defendant.rows[0],second=result.defendant.rows[1];
assert.deepStrictEqual(Array.from(second.trace,x=>x.month),['2025-05','2025-06','2025-07','2025-08']);
const expected=Object.values(factors).slice(0,4).reduce((a,b)=>a*b,1);
assert(Math.abs(second.factor-expected)<1e-12,'deve acumular maio a agosto inclusive');
assert.strictEqual(second.before,'2025-08','setembro é competência neutra do segundo depósito');
assert.strictEqual(second.opening,Number((first.closing*expected).toFixed(2)),'fator acumulado aplicado uma única vez');
console.log('OK: depósitos prolongam o último critério de correção e acumulam maio-agosto; setembro não incide.');
