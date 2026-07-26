const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// Modifying buildNode (around line 5700)
code = code.replace(
`        myItems.forEach((item) => {
          ownPog.lastQty += Number(item.lastQty) || 0;
          ownPog.currentQty += Number(item.currentQty) || 0;
          ownPog.sellIn += Number(item.sellIn) || 0;
          ownPog.sellOut += Number(item.sellOut) || 0;
          ownPog.totalInv += Number(item.totalInv) || 0;
          ownPog.pog += Number(item.pog) || 0;
          ownPog.idleStock += Number(item.idleStock) || 0;
        });

        const transPog = { ...ownPog };`,
`        myItems.forEach((item) => {
          const isDistributor = cleanForMatch(item.category) === "distributor";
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
        }

        const transPog = { ...ownPog };`);

code = code.replace(
`          // Accumulate own items
          myItems.forEach((item) => {
            let leafKey = "Unknown";`,
`          // Accumulate own items
          myItems.forEach((item) => {
            const isDistributor = cleanForMatch(item.category) === "distributor";
            let leafKey = "Unknown";`);

code = code.replace(
`            }
            leafGroups[leafKey].lastQty += Number(item.lastQty) || 0;
            leafGroups[leafKey].currentQty += Number(item.currentQty) || 0;
            leafGroups[leafKey].sellIn += Number(item.sellIn) || 0;
            leafGroups[leafKey].sellOut += Number(item.sellOut) || 0;
            leafGroups[leafKey].totalInv += Number(item.totalInv) || 0;
            leafGroups[leafKey].pog += Number(item.pog) || 0;
            leafGroups[leafKey].idleStock += Number(item.idleStock) || 0;
          });`,
`            }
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
          });`);

code = code.replace(
`          // Roll up children's leaves
          childrenNodes.forEach((child) => {
            (child.children || []).forEach((cNode: any) => {`,
`          // Calculate leaf pog before rollup if userLevel <= 3
          if (userLevel <= 3) {
            Object.values(leafGroups).forEach((leaf: any) => {
              leaf.pog = leaf.lastQty + leaf.sellIn - leaf.currentQty;
            });
          }

          // Roll up children's leaves
          childrenNodes.forEach((child) => {
            (child.children || []).forEach((cNode: any) => {`);

// Modifying roots.flatMap fallback
code = code.replace(
`            myItems.forEach((item) => {
              ownPog.lastQty += Number(item.lastQty) || 0;
              ownPog.currentQty += Number(item.currentQty) || 0;
              ownPog.sellIn += Number(item.sellIn) || 0;
              ownPog.sellOut += Number(item.sellOut) || 0;
              ownPog.totalInv += Number(item.totalInv) || 0;
              ownPog.pog += Number(item.pog) || 0;
              ownPog.idleStock += Number(item.idleStock) || 0;
            });

            let finalChildrenOfSelf = [];`,
`            myItems.forEach((item) => {
              const isDistributor = cleanForMatch(item.category) === "distributor";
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
            if (userLevel <= 3) ownPog.pog = ownPog.lastQty + ownPog.sellIn - ownPog.currentQty;

            let finalChildrenOfSelf = [];`);

code = code.replace(
`            if (pogSubGroupBy !== "subordinate") {
              const leafGroups: Record<string, any> = {};
              myItems.forEach((item) => {
                let leafKey = "Unknown";`,
`            if (pogSubGroupBy !== "subordinate") {
              const leafGroups: Record<string, any> = {};
              myItems.forEach((item) => {
                const isDistributor = cleanForMatch(item.category) === "distributor";
                let leafKey = "Unknown";`);

code = code.replace(
`                }
                leafGroups[leafKey].lastQty += Number(item.lastQty) || 0;
                leafGroups[leafKey].currentQty += Number(item.currentQty) || 0;
                leafGroups[leafKey].sellIn += Number(item.sellIn) || 0;
                leafGroups[leafKey].sellOut += Number(item.sellOut) || 0;
                leafGroups[leafKey].totalInv += Number(item.totalInv) || 0;
                leafGroups[leafKey].pog += Number(item.pog) || 0;
                leafGroups[leafKey].idleStock += Number(item.idleStock) || 0;
              });

              let leaves = Object.entries(leafGroups).map(`,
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

              let leaves = Object.entries(leafGroups).map(`);

fs.writeFileSync('src/App.tsx', code);
