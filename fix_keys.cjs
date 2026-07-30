const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Fix in fetchWorkingData
code = code.replace(
  /const k = cleanForMatch\(d\.kiosk\);\s*const l = cleanForMatch\(d\.lot\);\s*const h = cleanForMatch\(d\.hybrid\);\s*const key = `\$\{k\}_\$\{l\}_\$\{h\}`;/g,
  `const k = cleanForMatch(d.kiosk);
        const l = cleanForMatch(d.lot);
        const h = cleanForMatch(d.hybrid);
        const u = cleanForMatch(d.user || d.pic || "");
        const key = \`\${k}_\${l}_\${h}_\${u}\`;`
);

// Fix in pogDataProcessed and pogDataProcessedForOverview
code = code.replace(
  /const dateObj = parseDateForPog\(d\.timestamp\);\s*const t = dateObj\.getTime\(\);\s*const key = `\$\{d\.kiosk\}_\$\{String\(d\.lot\)\.trim\(\)\.toUpperCase\(\)\}_\$\{d\.hybrid\}`;/g,
  `const dateObj = parseDateForPog(d.timestamp);
      const t = dateObj.getTime();
      const key = \`\${d.kiosk}_\${String(d.lot).trim().toUpperCase()}_\${d.hybrid}_\${cleanForMatch(h.pic || "")}\`;`
);

code = code.replace(
  /const t = dateObj\.getTime\(\);\s*const key = `\$\{d\.kiosk\}_\$\{String\(d\.lot\)\.trim\(\)\.toUpperCase\(\)\}_\$\{d\.hybrid\}`;/g,
  `const t = dateObj.getTime();
      const key = \`\${d.kiosk}_\${String(d.lot).trim().toUpperCase()}_\${d.hybrid}_\${cleanForMatch(h.pic || "")}\`;`
);


fs.writeFileSync('src/App.tsx', code);
