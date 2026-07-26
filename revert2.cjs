const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
`                }
                leafGroups[leafKey].lastQty += Number(item.lastQty) || 0;
                leafGroups[leafKey].currentQty += Number(item.currentQty) || 0;
                if (userLevel <= 3) {
                  if (isDistributor) leafGroups[leafKey].sellIn += Number(item.sellIn) || 0;
                } else {
                  leafGroups[leafKey].sellIn += Number(item.sellIn) || 0;
                }
                leafGroups[leafKey].sellOut += Number(item.sellOut) || 0;
                leafGroups[leafKey].totalInv += Number(item.totalInv) || 0;
                if (userLevel > 3) leafGroups[leafKey].pog += Number(item.pog) || 0;
                leafGroups[leafKey].idleStock += Number(item.idleStock) || 0;
              });
              
              if (userLevel <= 3) {
                Object.values(leafGroups).forEach((leaf: any) => {
                  leaf.pog = leaf.lastQty + leaf.sellIn - leaf.currentQty;
                });
              }

              let leaves = Object.entries(leafGroups).map(`,
`                }
                leafGroups[leafKey].lastQty += Number(item.lastQty) || 0;
                leafGroups[leafKey].currentQty += Number(item.currentQty) || 0;
                leafGroups[leafKey].sellIn += Number(item.sellIn) || 0;
                leafGroups[leafKey].sellOut += Number(item.sellOut) || 0;
                leafGroups[leafKey].totalInv += Number(item.totalInv) || 0;
                leafGroups[leafKey].pog += Number(item.pog) || 0;
                leafGroups[leafKey].idleStock += Number(item.idleStock) || 0;
              });

              let leaves = Object.entries(leafGroups).map(`
);

fs.writeFileSync('src/App.tsx', code);
