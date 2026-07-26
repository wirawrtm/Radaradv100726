const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
`                idleStock: 0,
                category: item.category,
              };`,
`                idleStock: 0,
                category: item.category,
                pic: item.pic,
              };`
);

code = code.replace(
`                  idleStock: 0,
                  category: cNode.category,
                };`,
`                  idleStock: 0,
                  category: cNode.category,
                  pic: cNode.pic,
                };`
);

fs.writeFileSync('src/App.tsx', code);
