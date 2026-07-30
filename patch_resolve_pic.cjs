const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  /const rawPic = normalizeName\(String\(itemUser \|\| kInfo\.pic \|\| "Unknown"\)\);/g,
  'const rawPic = normalizeName(String(kInfo.pic || itemUser || "Unknown"));'
);

fs.writeFileSync('src/App.tsx', code);
