const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// First replace for pogDataProcessed
code = code.replace(
  /if \(condClean === "tetap"\) \{\s*lotMap\[key\]\.idleStock \+= safeParseFloat\(d\.stock\);\s*\}/g,
  `// idleStock moved to latestRow extraction`
);

// Second replace for pogDataProcessed inside Object.values(lotMap).forEach
code = code.replace(
  /\/\/ End of Inv derived directly from Quantity \(kg\) column \(mapped to row\.stock\)\s*item\.currentQty = safeParseFloat\(row\.stock\);/g,
  `// End of Inv derived directly from Quantity (kg) column (mapped to row.stock)
        item.currentQty = safeParseFloat(row.stock);
        const latestCondClean = String(row.condition || "").trim().toLowerCase();
        if (latestCondClean === "tetap" || latestCondClean === "") {
          item.idleStock = item.currentQty;
        } else {
          item.idleStock = 0;
        }`
);

fs.writeFileSync('src/App.tsx', code);
