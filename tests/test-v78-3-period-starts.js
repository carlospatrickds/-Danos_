const fs=require('fs');
const app=fs.readFileSync('js/app.js','utf8');
const html=fs.readFileSync('index.html','utf8');
const helper=app.match(/function nextMonthValue\(value\)\{[\s\S]*?\n\}/);
if(!helper)throw Error('nextMonthValue não encontrada');
const nextMonthValue=new Function(`${helper[0]}; return nextMonthValue;`)();
for(const [input,expected] of [['2025-01','2025-02'],['2025-12','2026-01'],['2024-02','2024-03']]){
 const actual=nextMonthValue(input);if(actual!==expected)throw Error(`${input}: esperado ${expected}, recebido ${actual}`);
}
if(!/function syncMoralCorrectionStart\(\)[\s\S]*?principal\.slice\(0,7\)/.test(app))throw Error('Sincronização da correção com a competência do principal ausente');
if(!/addEventListener\("change",syncMoralCorrectionStart\)/.test(app))throw Error('Evento de alteração da data principal ausente');
if(!/correction-start"\)\.value=nextMonthValue\(end\.value\)/.test(app))throw Error('Nova linha de correção não inicia no mês seguinte');
if(!/interest-start"\)\.value=nextMonthValue\(end\.value\)/.test(app))throw Error('Nova linha de juros não inicia no mês seguinte');
if(!/id="principalDate"/.test(html))throw Error('Campo de data principal não encontrado');
console.log('v78.3 period start tests: OK');
