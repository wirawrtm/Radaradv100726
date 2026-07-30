const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  /String\(item\.user \|\| kioskInfo\.pic \|\| "Unknown"\)/g,
  'String(kioskInfo.pic || item.user || "Unknown")'
);

code = code.replace(
  /String\(d\.user \|\| kInfo\.pic \|\| "Unknown"\)/g,
  'String(kInfo.pic || d.user || "Unknown")'
);

fs.writeFileSync('src/App.tsx', code);
