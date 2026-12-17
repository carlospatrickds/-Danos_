// Regressão v78.4: ao restaurar cenário JSON com depósitos do réu,
// os termos finais devem ser recalculados pela competência mais antiga.
const fs = require('fs');
const source = fs.readFileSync(require('path').join(__dirname, '..', 'js', 'app.js'), 'utf8');
const load = source.slice(source.indexOf('function loadScenarioObject(j)'), source.indexOf('\n$("loadScenario")'));
const lock = source.slice(source.indexOf('function applyDefendantDepositDateLock()'), source.indexOf('\nfunction syncDefendantPartyOptions'));
if (!source.includes('const manuallyUnlockedDateFields = new Set()')) throw new Error('O estado transitório precisa ser um Set para permitir limpeza.');
if (!load.includes('manuallyUnlockedDateFields.clear()')) throw new Error('O carregamento não limpa desbloqueios transitórios.');
if (!load.includes('applyDefendantDepositDateLock();')) throw new Error('O carregamento não reaplica o marco dos depósitos.');
if (!lock.includes('monthKey(d.date)') || !lock.includes('.sort()[0]')) throw new Error('A rotina não seleciona a competência mais antiga.');
if (!lock.includes('f.value=first')) throw new Error('A rotina não atualiza os campos finais.');
console.log('OK: restauração de JSON reaplica os termos finais do depósito mais antigo.');
