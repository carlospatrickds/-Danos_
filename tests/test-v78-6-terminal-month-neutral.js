const fs=require('fs'),vm=require('vm'),path=require('path');
const context={window:{}};vm.runInNewContext(fs.readFileSync(path.join(__dirname,'..','js','engine.js'),'utf8'),context);
const engine=context.window.LiquidacaoEngine;
const series={IPCAE:{}};
const corrFactors={'2024-01':1.0031,'2024-02':1.0078,'2024-03':1.0036,'2024-04':1.0021,'2025-04':1.0043,'2025-05':1.0044};
for(let y=2024,m=1;y<2025||(y===2025&&m<=5);){const k=`${y}-${String(m).padStart(2,'0')}`;series.IPCAE[k]=corrFactors[k]||1.001;if(++m===13){m=1;y++;}}
const r={id:'m1',label:'Dano moral',kind:'moral',amount:5000,principalDate:'2024-01-15',correctionDate:'2024-01-01',correctionEndDate:'2025-05-01',correctionPeriods:[{start:'2024-01',end:'2025-05',type:'IPCAE'}],interestDate:'2024-09-01',interestEndDate:'2025-05-01',interestPeriods:[{start:'2024-09',end:'2025-05',type:'FIX1'}]};
const all={...series,FIX1:{}};
for(let y=2024,m=9;y<2025||(y===2025&&m<=5);){all.FIX1[`${y}-${String(m).padStart(2,'0')}`]=1;if(++m===13){m=1;y++;}}
for(const kind of ['moral','material']){
 const out=engine.calculate([{...r,kind}], '2025-06-01', all, [], {cutoff:'9999-12'}).rows[0];
 const may=out.audit.filter(x=>x.month==='2025-05');
 const corr=may.find(x=>x.category==='correction');
 const interest=may.find(x=>x.category==='interest');
 if(!corr||corr.nominalPct!==0)throw Error(`${kind}: a competência final da correção não ficou neutra.`);
 if(!interest||interest.nominalPct!==0)throw Error(`${kind}: a competência final dos juros não ficou zerada.`);
 if(out.interestMoraPct!==8)throw Error(`${kind}: juros acumulados deveriam ser 8%, vieram ${out.interestMoraPct}%.`);
 const expected=5000*Object.entries(series.IPCAE).filter(([k])=>k>='2024-01'&&k<'2025-05').reduce((a,[,v])=>a*v,1);
 if(Math.abs(out.corrected-expected)>0.01)throw Error(`${kind}: o fator da competência final entrou indevidamente na correção.`);
}
console.log('OK: competência final neutra para correção e juros em dano moral e material; meses anteriores preservados.');
