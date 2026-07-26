const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

// 1. Revert groups[key].childrenMap[subKey] modifications
code = code.replace(
`      groups[key].childrenMap[subKey].lastQty += item.lastQty;
      groups[key].childrenMap[subKey].currentQty += item.currentQty;
      if (userLevel <= 3) {
        if (isDistributor) groups[key].childrenMap[subKey].sellIn += item.sellIn || 0;
      } else {
        groups[key].childrenMap[subKey].sellIn += item.sellIn || 0;
      }
      groups[key].childrenMap[subKey].sellOut += item.sellOut || 0;
      groups[key].childrenMap[subKey].totalInv += item.totalInv || 0;
      if (userLevel > 3) groups[key].childrenMap[subKey].pog += item.pog;
      groups[key].childrenMap[subKey].idleStock += item.idleStock || 0;`,
`      groups[key].childrenMap[subKey].lastQty += item.lastQty;
      groups[key].childrenMap[subKey].currentQty += item.currentQty;
      groups[key].childrenMap[subKey].sellIn += item.sellIn || 0;
      groups[key].childrenMap[subKey].sellOut += item.sellOut || 0;
      groups[key].childrenMap[subKey].totalInv += item.totalInv || 0;
      groups[key].childrenMap[subKey].pog += item.pog;
      groups[key].childrenMap[subKey].idleStock += item.idleStock || 0;`
);

// 2. Revert directKData modifications (it represents subordinate data in the team hierarchy)
code = code.replace(
`            if (userLevel <= 3) {
              directKData.pog = directKData.lastQty + directKData.sellIn - directKData.currentQty;
            }
            const childrenNodes = directSubs
              .map((sub) => buildTeamPogNode(sub))
              .filter(Boolean);`,
`            const childrenNodes = directSubs
              .map((sub) => buildTeamPogNode(sub))
              .filter(Boolean);`
);

// 3. Revert children loop calculation for POG
code = code.replace(
`        } else {
          children = Object.values(g.childrenMap);
          if (userLevel <= 3) {
            children.forEach((c: any) => {
              c.pog = c.lastQty + c.sellIn - c.currentQty;
            });
          }

          if (pogSubGroupBy === "channel") {`,
`        } else {
          children = Object.values(g.childrenMap);

          if (pogSubGroupBy === "channel") {`
);

// 4. Revert leafGroups modifications (both occurrences)
code = code.replace(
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
          });
          
          if (userLevel <= 3) {
            Object.values(leafGroups).forEach((leaf: any) => {
              leaf.pog = leaf.lastQty + leaf.sellIn - leaf.currentQty;
            });
          }

          let leaves = Object.entries(leafGroups).map(`,
`            }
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

code = code.replace(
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
          });

          // Calculate leaf pog before rollup if userLevel <= 3
          if (userLevel <= 3) {
            Object.values(leafGroups).forEach((leaf: any) => {
              leaf.pog = leaf.lastQty + leaf.sellIn - leaf.currentQty;
            });
          }

          // Roll up children's leaves
          childrenNodes.forEach((child) => {
            (child.children || []).forEach((cNode: any) => {`,
`            }
            leafGroups[leafKey].lastQty += Number(item.lastQty) || 0;
            leafGroups[leafKey].currentQty += Number(item.currentQty) || 0;
            leafGroups[leafKey].sellIn += Number(item.sellIn) || 0;
            leafGroups[leafKey].sellOut += Number(item.sellOut) || 0;
            leafGroups[leafKey].totalInv += Number(item.totalInv) || 0;
            leafGroups[leafKey].pog += Number(item.pog) || 0;
            leafGroups[leafKey].idleStock += Number(item.idleStock) || 0;
          });

          // Roll up children's leaves
          childrenNodes.forEach((child) => {
            (child.children || []).forEach((cNode: any) => {`
);

fs.writeFileSync('src/App.tsx', code);
