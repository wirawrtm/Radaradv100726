const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// groups[key] (line ~5987)
code = code.replace(
`      const isDistributor = cleanForMatch(item.category) === "distributor";
      groups[key].lastQty += item.lastQty;
      groups[key].currentQty += item.currentQty;
      if (userLevel <= 3) {
        if (isDistributor) groups[key].sellIn += item.sellIn || 0;
      } else {
        groups[key].sellIn += item.sellIn || 0;
      }
      groups[key].sellOut += item.sellOut || 0;
      groups[key].totalInv += item.totalInv || 0;
      if (userLevel > 3) groups[key].pog += item.pog;
      groups[key].idleStock += item.idleStock || 0;`,
`      const isDistributor = cleanForMatch(item.category) === "distributor";
      groups[key].lastQty += item.lastQty;
      groups[key].currentQty += item.currentQty;
      if (isDistributor) groups[key].sellIn += item.sellIn || 0;
      groups[key].sellOut += item.sellOut || 0;
      groups[key].totalInv += item.totalInv || 0;
      groups[key].idleStock += item.idleStock || 0;`
);

// groups[key] pog recalculation (line ~6069)
code = code.replace(
`    return Object.values(groups)
      .map((g: any) => {
        if (userLevel <= 3) {
          g.pog = g.lastQty + g.sellIn - g.currentQty;
        }`,
`    return Object.values(groups)
      .map((g: any) => {
        g.pog = g.lastQty + g.sellIn - g.currentQty;`
);

fs.writeFileSync('src/App.tsx', code);
