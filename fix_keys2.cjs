const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  /const key = `\$\{d\.kiosk\}_\$\{String\(d\.lot\)\.trim\(\)\.toUpperCase\(\)\}_\$\{d\.hybrid\}`;/g,
  `const key = \`\${d.kiosk}_\${String(d.lot).trim().toUpperCase()}_\${d.hybrid}_\${cleanForMatch(h.pic || "")}\`;`
);

fs.writeFileSync('src/App.tsx', code);
