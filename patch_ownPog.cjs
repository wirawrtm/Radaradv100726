const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// 1. ownPog (line ~5706)
code = code.replace(
`          const isDistributor = cleanForMatch(item.category) === "distributor";
          ownPog.lastQty += Number(item.lastQty) || 0;
          ownPog.currentQty += Number(item.currentQty) || 0;
          if (userLevel <= 3) {
            if (isDistributor) ownPog.sellIn += Number(item.sellIn) || 0;
          } else {
            ownPog.sellIn += Number(item.sellIn) || 0;
          }
          ownPog.sellOut += Number(item.sellOut) || 0;
          ownPog.totalInv += Number(item.totalInv) || 0;
          if (userLevel > 3) ownPog.pog += Number(item.pog) || 0;
          ownPog.idleStock += Number(item.idleStock) || 0;
        });
        
        if (userLevel <= 3) {
          ownPog.pog = ownPog.lastQty + ownPog.sellIn - ownPog.currentQty;
        }`,
`          const isDistributor = cleanForMatch(item.category) === "distributor";
          ownPog.lastQty += Number(item.lastQty) || 0;
          ownPog.currentQty += Number(item.currentQty) || 0;
          if (isDistributor) ownPog.sellIn += Number(item.sellIn) || 0;
          ownPog.sellOut += Number(item.sellOut) || 0;
          ownPog.totalInv += Number(item.totalInv) || 0;
          ownPog.idleStock += Number(item.idleStock) || 0;
        });

        ownPog.pog = ownPog.lastQty + ownPog.sellIn - ownPog.currentQty;`
);

// 2. ownPog (second instance, line ~5858)
code = code.replace(
`              const isDistributor = cleanForMatch(item.category) === "distributor";
              ownPog.lastQty += Number(item.lastQty) || 0;
              ownPog.currentQty += Number(item.currentQty) || 0;
              if (userLevel <= 3) {
                if (isDistributor) ownPog.sellIn += Number(item.sellIn) || 0;
              } else {
                ownPog.sellIn += Number(item.sellIn) || 0;
              }
              ownPog.sellOut += Number(item.sellOut) || 0;
              ownPog.totalInv += Number(item.totalInv) || 0;
              if (userLevel > 3) ownPog.pog += Number(item.pog) || 0;
              ownPog.idleStock += Number(item.idleStock) || 0;
            });
            if (userLevel <= 3) ownPog.pog = ownPog.lastQty + ownPog.sellIn - ownPog.currentQty;`,
`              const isDistributor = cleanForMatch(item.category) === "distributor";
              ownPog.lastQty += Number(item.lastQty) || 0;
              ownPog.currentQty += Number(item.currentQty) || 0;
              if (isDistributor) ownPog.sellIn += Number(item.sellIn) || 0;
              ownPog.sellOut += Number(item.sellOut) || 0;
              ownPog.totalInv += Number(item.totalInv) || 0;
              ownPog.idleStock += Number(item.idleStock) || 0;
            });
            ownPog.pog = ownPog.lastQty + ownPog.sellIn - ownPog.currentQty;`
);

fs.writeFileSync('src/App.tsx', code);
