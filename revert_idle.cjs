const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Revert pogDataProcessed modifications
code = code.replace(
  /\/\/ idleStock moved to latestRow extraction/g,
  `if (condClean === "tetap") {\n        lotMap[key].idleStock += safeParseFloat(d.stock);\n      }`
);

code = code.replace(
  /\/\/ End of Inv derived directly from Quantity \(kg\) column \(mapped to row\.stock\)\s*item\.currentQty = safeParseFloat\(row\.stock\);\s*const latestCondClean = String\(row\.condition \|\| ""\)\.trim\(\)\.toLowerCase\(\);\s*if \(latestCondClean === "tetap" \|\| latestCondClean === ""\) \{\s*item\.idleStock = item\.currentQty;\s*\} else \{\s*item\.idleStock = 0;\s*\}/g,
  `// End of Inv derived directly from Quantity (kg) column (mapped to row.stock)
        item.currentQty = safeParseFloat(row.stock);`
);

fs.writeFileSync('src/App.tsx', code);
