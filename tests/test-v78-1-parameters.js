const assert = require('assert');
function maskProcessNumber(value){
 const d=String(value||'').replace(/\D/g,'').slice(0,20);
 const parts=[d.slice(0,7),d.slice(7,9),d.slice(9,13),d.slice(13,14),d.slice(14,16),d.slice(16,20)];
 let out=parts[0];
 if(parts[1])out+='-'+parts[1];
 if(parts[2])out+='.'+parts[2];
 if(parts[3])out+='.'+parts[3];
 if(parts[4])out+='.'+parts[4];
 if(parts[5])out+='.'+parts[5];
 return out;
}
assert.equal(maskProcessNumber('00000000000004050000'),'0000000-00.0000.4.05.0000');
assert.equal(maskProcessNumber('000000000000040500001234'),'0000000-00.0000.4.05.0000');
assert.equal(maskProcessNumber('1234567'),'1234567');
assert.equal(maskProcessNumber('12345670020244058300'),'1234567-00.2024.4.05.8300');
console.log('v78.1 parameter tests: OK');
