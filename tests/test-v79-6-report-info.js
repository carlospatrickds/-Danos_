const fs=require('fs');
const html=fs.readFileSync('index.html','utf8');
const app=fs.readFileSync('js/app.js','utf8');
const checks=[
 ['nova aba Informações',html.includes('data-tab="informacoes"')&&html.includes('data-tab-content="informacoes"')],
 ['editor rico e barra de ferramentas',html.includes('id="reportEditor"')&&html.includes('data-editor-cmd="bold"')&&html.includes('id="reportInsertTable"')],
 ['modal de pré-visualização',html.includes('id="reportPreviewModal"')&&html.includes('id="previewReportInfo"')],
 ['inclusão no PDF institucional',html.includes('reportInfoHtml().trim()?')&&html.includes('Informações acerca dos cálculos')],
 ['salvamento do texto no JSON',app.includes('reportText:sanitizeReportScenarioHtml')],
 ['restauração do texto no JSON',app.includes('reportEditor.innerHTML=sanitizeReportScenarioHtml')],
 ['compatibilidade com cenários antigos',app.includes('typeof j.reportText==="string"?j.reportText:""')]
];
for(const [name,ok] of checks){console.log(`${ok?'PASS':'FAIL'}: ${name}`);if(!ok)process.exitCode=1;}
