const fs=require('fs');
const app=fs.readFileSync('js/app.js','utf8');
const match=app.match(/function formatDateBR\(value\)\{[\s\S]*?\n\}/);
if(!match)throw Error('formatDateBR não encontrada');
const formatDateBR=new Function(`${match[0]}; return formatDateBR;`)();
for(const [input,expected] of [['2025-05-01','01/05/2025'],['2026-11-01','01/11/2026'],['17/12/2026','17/12/2026']]){
 const actual=formatDateBR(input);if(actual!==expected)throw Error(`${input}: esperado ${expected}, recebido ${actual}`);
}
const css=fs.readFileSync('css/style.css','utf8');
if(!/\.criteria-details\{[^}]*margin-bottom:26px/.test(css))throw Error('Espaçamento dos critérios gerais não foi ampliado');
console.log('v78.2 date format and spacing tests: OK');
