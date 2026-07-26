const fs = require('fs');
const db = JSON.parse(fs.readFileSync('local_sheets_db.json', 'utf8'));
const channel = db.channel || [];

console.log('Channel headers:', channel[0]);
console.log('Sample channels:');
channel.slice(1, 20).forEach((c, idx) => console.log(idx + 1, c));

console.log('\nSearch "variyan" in channel rows:');
channel.forEach((c, idx) => {
  const rowStr = JSON.stringify(c).toLowerCase();
  if (rowStr.includes('variyan') || rowStr.includes('ariadi')) {
    console.log(`Row ${idx + 1}:`, c);
  }
});

console.log('\nSearch "west" in PIC column of channels:');
const picIdx = channel[0].findIndex(h => /pic/i.test(h));
console.log('picIdx:', picIdx);
channel.forEach((c, idx) => {
  if (idx === 0) return;
  const pic = String(c[picIdx] || '').trim().toLowerCase();
  if (pic.includes('west') || pic.includes('variyan') || pic.includes('ariadi')) {
    console.log(`Row ${idx + 1}:`, c);
  }
});
