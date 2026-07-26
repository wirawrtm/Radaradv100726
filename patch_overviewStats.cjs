const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
`    pogDataOverviewFiltered.forEach((item) => {
      totalOpeningStock += safeParseFloat(item.lastQty);
      totalSellIn += safeParseFloat(item.sellIn);
      totalSellOut += safeParseFloat(item.sellOut);
      totalCurrentStock += safeParseFloat(item.currentQty);
      totalIdleStock += safeParseFloat(item.idleStock);
    });`,
`    pogDataOverviewFiltered.forEach((item) => {
      const isDistributor = cleanForMatch(item.category) === "distributor";
      totalOpeningStock += safeParseFloat(item.lastQty);
      if (isDistributor) totalSellIn += safeParseFloat(item.sellIn);
      totalSellOut += safeParseFloat(item.sellOut);
      totalCurrentStock += safeParseFloat(item.currentQty);
      totalIdleStock += safeParseFloat(item.idleStock);
    });`
);

fs.writeFileSync('src/App.tsx', code);
