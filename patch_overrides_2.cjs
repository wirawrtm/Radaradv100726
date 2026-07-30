const fs = require('fs');
let code = fs.readFileSync('src/App.tsx', 'utf8');

const helper = `
const KIOSK_PIC_OVERRIDES: Record<string, string> = {
  "cvsadewaagrijaya": "gigih rio agazi",
};

const LOT_PIC_OVERRIDES: Record<string, string> = {
  "nj52a1022": "gigih rio agazi",
};

const getResolvedPic = (kioskName: string, kioskPic: any, itemUser: any, itemLot?: any, itemPic?: any) => {
  if (itemLot) {
    const cleanLot = String(itemLot).trim().toLowerCase();
    if (LOT_PIC_OVERRIDES[cleanLot]) {
      return LOT_PIC_OVERRIDES[cleanLot];
    }
  }

  if (kioskName) {
    const cleanKName = cleanForMatch(kioskName);
    if (KIOSK_PIC_OVERRIDES[cleanKName]) {
      return KIOSK_PIC_OVERRIDES[cleanKName];
    }
  }

  return String(kioskPic || itemPic || itemUser || "Unknown");
};
`;

code = code.replace(
  'export default function App() {',
  helper + '\nexport default function App() {'
);

fs.writeFileSync('src/App.tsx', code);
