const fs = require('fs');
const db = JSON.parse(fs.readFileSync('local_sheets_db.json', 'utf8'));
for (const key in db) {
  console.log(`Sheet: ${key}, Rows: ${db[key].length}`);
  if (db[key].length > 0) {
    console.log(`  Headers:`, db[key][0]);
  }
}
