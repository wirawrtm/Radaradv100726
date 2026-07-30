const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
  /const resolveHierarchy = \(\n      kioskName: string,\n      itemUser\?: string,\n      itemArea\?: string,\n      itemCategory\?: string,\n    \) => {/g,
  `const resolveHierarchy = (
      kioskName: string,
      itemUser?: string,
      itemArea?: string,
      itemCategory?: string,
      itemLot?: string,
      itemPic?: string,
    ) => {`
);

code = code.replace(
  /const rawPic = normalizeName\(getResolvedPic\(kioskName, kInfo\.pic, itemUser\)\);/g,
  'const rawPic = normalizeName(getResolvedPic(kioskName, kInfo.pic, itemUser, itemLot, itemPic));'
);

code = code.replace(
  /const h = resolveHierarchy\(d\.kiosk, d\.user, d\.area, d\.category\);/g,
  'const h = resolveHierarchy(d.kiosk, d.user, d.area, d.category, d.lot, d.pic);'
);

fs.writeFileSync('src/App.tsx', code);
