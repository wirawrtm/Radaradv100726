const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
`              {row.isLeaf &&
                summarySubGroupBy === "channel" &&
                row.category && (
                  <span className="text-[8px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-bold">
                    {row.category}
                  </span>
                )}
            </span>
            {!row.isLeaf && getStatsForPic(row.name) && (`,
`              {row.isLeaf &&
                summarySubGroupBy === "channel" &&
                row.category && (
                  <span className="text-[8px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-bold">
                    {row.category}
                  </span>
                )}
            </span>
            {row.isLeaf && summarySubGroupBy === "channel" && row.pic && (
              <div className="text-[10px] text-[#8E94B7] mt-1 truncate">
                {row.pic}
              </div>
            )}
            {!row.isLeaf && getStatsForPic(row.name) && (`
);

fs.writeFileSync('src/App.tsx', code);
