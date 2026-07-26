const fs = require('fs');

const db = JSON.parse(fs.readFileSync('local_sheets_db.json', 'utf8'));
const employee = db.employee || [];
const channel = db.channel || [];
const working = db.working || [];

console.log('--- Employee variyanwest ---');
const variyan = employee.find(e => String(e[1]).toUpperCase() === 'VARIYANWEST');
console.log('Employee:', variyan);

console.log('\n--- Channels of Variyan ---');
const variyanName = variyan[0]; // Variyan Ariadi
const variyanChannels = channel.filter(c => {
  const pic = String(c[6] || '').trim().toLowerCase();
  return pic.includes('variyan');
});
console.log('Found', variyanChannels.length, 'channels for Variyan Ariadi:');
variyanChannels.forEach(c => console.log(c));

console.log('\n--- Working data of those channels ---');
const headers = working[0];
console.log('Working headers:', headers);
const kioskIdx = headers.findIndex(h => /channel|kiosk/i.test(h));
const userIdx = headers.findIndex(h => /user|checker|name checker/i.test(h));
console.log(`kioskIdx: ${kioskIdx}, userIdx: ${userIdx}`);

const variyanWorking = working.filter((w, idx) => {
  if (idx === 0) return false;
  const kiosk = String(w[kioskIdx] || '').trim().toLowerCase();
  const user = String(w[userIdx] || '').trim().toLowerCase();
  return variyanChannels.some(c => String(c[0]).trim().toLowerCase() === kiosk) || user.includes('variyan');
});

console.log(`Found ${variyanWorking.length} rows of working data:`);
variyanWorking.forEach(w => {
  console.log(`Kiosk: ${w[kioskIdx]}, User: ${w[userIdx]}, Lot: ${w[7]}, Qty: ${w[8]}, jul: ${w[25]}, Jul_Upd: ${w[24]}`);
});
