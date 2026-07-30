const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const helper = `
const getResolvedPic = (kioskName: string, kioskPic: any, itemUser: any, itemLot?: any, itemPic?: any) => {
  // Prioritize checker (itemUser) over kiosk PIC
  const validUser = itemUser && String(itemUser).trim() !== "" && String(itemUser).trim().toLowerCase() !== "unknown";
  if (validUser) {
    return String(itemUser);
  }

  const validItemPic = itemPic && String(itemPic).trim() !== "" && String(itemPic).trim().toLowerCase() !== "unknown";
  if (validItemPic) {
    return String(itemPic);
  }

  return String(kioskPic || "Unknown");
};
`;

code = code.replace(
  /const LOT_PIC_OVERRIDES: Record<string, string> = \{[\s\S]*?\};\n\nconst getResolvedPic = \([\s\S]*?^};\n/m,
  helper
);

fs.writeFileSync('src/App.tsx', code);
