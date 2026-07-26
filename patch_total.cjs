const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// total (line ~7275)
code = code.replace(
`    filteredData.forEach((item) => {
      const isDistributor = cleanForMatch(item.category) === "distributor";
      total.lastQty += Number(item.lastQty) || 0;
      total.currentQty += Number(item.currentQty) || 0;
      if (userLevel <= 3) {
        if (isDistributor) total.sellIn += Number(item.sellIn) || 0;
      } else {
        total.sellIn += Number(item.sellIn) || 0;
      }
      total.sellOut += Number(item.sellOut) || 0;
      total.totalInv += Number(item.totalInv) || 0;
      total.idleStock += Number(item.idleStock) || 0;
      if (userLevel > 3) total.pog += Number(item.pog) || 0;
    });
    
    if (userLevel <= 3) {
      total.pog = total.lastQty + total.sellIn - total.currentQty;
    }`,
`    filteredData.forEach((item) => {
      const isDistributor = cleanForMatch(item.category) === "distributor";
      total.lastQty += Number(item.lastQty) || 0;
      total.currentQty += Number(item.currentQty) || 0;
      if (isDistributor) total.sellIn += Number(item.sellIn) || 0;
      total.sellOut += Number(item.sellOut) || 0;
      total.totalInv += Number(item.totalInv) || 0;
      total.idleStock += Number(item.idleStock) || 0;
    });
    
    total.pog = total.lastQty + total.sellIn - total.currentQty;`
);

fs.writeFileSync('src/App.tsx', code);
