const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

code = code.replace(
`                                              {pogSubGroupBy === "channel" &&
                                                child.category && (
                                                  <span className="text-[8px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-bold">
                                                    {child.category}
                                                  </span>
                                                )}
                                            </span>
                                          </div>`,
`                                              {pogSubGroupBy === "channel" &&
                                                child.category && (
                                                  <span className="text-[8px] bg-primary/10 text-primary px-1.5 py-0.5 rounded-full font-bold">
                                                    {child.category}
                                                  </span>
                                                )}
                                            </span>
                                            {pogSubGroupBy === "channel" && child.pic && (
                                              <div className="text-[10px] text-[#8E94B7] mt-1 truncate">
                                                {child.pic}
                                              </div>
                                            )}
                                          </div>`
);

fs.writeFileSync('src/App.tsx', code);
