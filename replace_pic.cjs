const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  /const rawPic = normalizeName\(String\(kInfo\.pic \|\| itemUser \|\| "Unknown"\)\);/g,
  'const rawPic = normalizeName(getResolvedPic(kioskName, kInfo.pic, itemUser));'
);

code = code.replace(
  /const rawPic = normalizeName\(String\(kInfo\.pic \|\| d\.user \|\| "Unknown"\)\);/g,
  'const rawPic = normalizeName(getResolvedPic(d.kiosk, kInfo.pic, d.user, d.lot, d.pic));'
);

code = code.replace(
  /String\(kioskInfo\.pic \|\| item\.user \|\| "Unknown"\)/g,
  'getResolvedPic(item.kiosk, kioskInfo.pic, item.user, item.lot, item.pic)'
);

fs.writeFileSync('src/App.tsx', code);
