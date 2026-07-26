const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
`    filteredData.forEach((row) => {
      total.lastQty += row.lastQty || 0;
      total.currentQty += row.currentQty || 0;
      total.sellIn += row.sellIn || 0;
      total.sellOut += row.sellOut || 0;
      total.totalInv += row.totalInv || 0;
      total.idleStock += row.idleStock || 0;
      total.pog += row.pog || 0;
    });
    return total;
  }, [pogDataProcessed, activeTeamMembers, filterBelowCrop]);`,
`    filteredData.forEach((row) => {
      const isDistributor = cleanForMatch(row.category) === "distributor";
      total.lastQty += row.lastQty || 0;
      total.currentQty += row.currentQty || 0;
      if (isDistributor) total.sellIn += row.sellIn || 0;
      total.sellOut += row.sellOut || 0;
      total.totalInv += row.totalInv || 0;
      total.idleStock += row.idleStock || 0;
    });
    total.pog = total.lastQty + total.sellIn - total.currentQty;
    return total;
  }, [pogDataProcessed, activeTeamMembers, filterBelowCrop]);`
);

fs.writeFileSync('src/App.tsx', code);
