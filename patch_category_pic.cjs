const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
`        if (pogSubGroupBy === "channel") {
          groups[key].childrenMap[subKey].category = item.category;
        }`,
`        if (pogSubGroupBy === "channel") {
          groups[key].childrenMap[subKey].category = item.category;
          groups[key].childrenMap[subKey].pic = item.pic;
        }`
);

code = code.replace(
`        if (summarySubGroupBy === "channel") {
          groups[key].childrenMap[subKey].category = item.category;
        }`,
`        if (summarySubGroupBy === "channel") {
          groups[key].childrenMap[subKey].category = item.category;
          groups[key].childrenMap[subKey].pic = item.pic;
        }`
);

fs.writeFileSync('src/App.tsx', code);
