const { google } = require('googleapis');

const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;
const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const privateKey = process.env.GOOGLE_PRIVATE_KEY
  ? process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n')
  : undefined;

const auth = new google.auth.JWT({
  email: clientEmail,
  key: privateKey,
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });

function getJakartaDate() {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + 3600000 * 7); // UTC+7
}

async function run() {
  try {
    console.log('Fetching working sheet...');
    // Fetch all values up to 5000 rows
    const resWorking = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'working!A1:Z5000',
    });
    const workingRows = resWorking.data.values || [];
    console.log('Total working rows:', workingRows.length);

    if (workingRows.length === 0) {
      console.log('Working sheet is empty.');
      return;
    }

    console.log('Fetching channel sheet...');
    const resChannel = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'channel!A1:Z5000',
    });
    const channelRows = resChannel.data.values || [];
    console.log('Total channel rows:', channelRows.length);

    const workingHeaders = workingRows[0];
    const channelHeaders = channelRows[0];

    console.log('Working Headers:', workingHeaders);
    console.log('Channel Headers:', channelHeaders);

    // Build channel-to-category map
    const channelCategoryMap = {};
    const chanIdxName = channelHeaders.findIndex(h => /kiosk|channel|name|nama/i.test(String(h).trim()));
    const chanIdxCat = channelHeaders.findIndex(h => /category|kategori|klasifikasi/i.test(String(h).trim()));

    if (chanIdxName !== -1 && chanIdxCat !== -1) {
      for (let i = 1; i < channelRows.length; i++) {
        const row = channelRows[i];
        const name = String(row[chanIdxName] || '').trim().toLowerCase();
        const cat = String(row[chanIdxCat] || '').trim();
        if (name) {
          channelCategoryMap[name] = cat;
        }
      }
    } else {
      console.warn('Could not find channel or category column in channel sheet!');
    }

    console.log(`Mapped ${Object.keys(channelCategoryMap).length} channels to categories.`);

    // Find indices in working sheet
    const getIdx = (patterns) => workingHeaders.findIndex(h => patterns.test(String(h).trim()));
    const getIdxList = (patterns) => {
      const indices = [];
      for (let i = 0; i < workingHeaders.length; i++) {
        if (patterns.test(String(workingHeaders[i]).trim())) {
          indices.push(i);
        }
      }
      return indices;
    };

    const timeCols = getIdxList(/^tgl$|^waktu$|^date$|^timestamp$/i);
    const catCols = getIdxList(/^category$|^kategori$|^klasifikasi$|^cat$/i);
    const idxKiosk = getIdx(/^channel$|^kiosk$/i);

    console.log('Time Columns Indices:', timeCols);
    console.log('Category Columns Indices:', catCols);
    console.log('Kiosk Column Index:', idxKiosk);

    if (catCols.length === 0) {
      console.log('No Category column found. Adding "Category" to headers.');
      workingHeaders.push('Category');
      catCols.push(workingHeaders.length - 1);
    }
    if (timeCols.length === 0) {
      console.log('No Tgl column found. Adding "Tgl" to headers.');
      workingHeaders.push('Tgl');
      timeCols.push(workingHeaders.length - 1);
    }

    // Prepare timestamp
    const now = getJakartaDate();
    const pad = (n) => String(n).padStart(2, "0");
    const timestamp = `${pad(now.getDate())}/${pad(now.getMonth() + 1)}/${now.getFullYear()} ${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;

    function getGasCategory(kioskName, itemCat) {
      if (itemCat && itemCat !== "-" && itemCat.toLowerCase() !== "uncategorized" && itemCat.toLowerCase() !== "n/a") {
        return itemCat;
      }
      const cleanKName = String(kioskName || "").trim().toLowerCase();
      if (channelCategoryMap[cleanKName]) {
        return channelCategoryMap[cleanKName];
      }
      if (cleanKName.includes("distributor") || cleanKName.includes("distr") || cleanKName.includes("gudang") || cleanKName.includes("warehouse") || cleanKName.includes("subd")) {
        return "Distributor";
      } else if (/\br1\b|toko r1|mitra r1|kiosk r1/i.test(cleanKName)) {
        return "R1";
      } else if (/\br2\b|toko r2|mitra r2|kiosk r2/i.test(cleanKName)) {
        return "R2";
      }
      return "R1";
    }

    let tglFilled = 0;
    let catFilled = 0;

    // Pad and fill each row
    for (let i = 1; i < workingRows.length; i++) {
      const row = workingRows[i];
      // Ensure row is fully padded to headers length
      while (row.length < workingHeaders.length) {
        row.push('');
      }

      // 1. Fill empty timestamp/tgl columns
      let hasValidTime = false;
      timeCols.forEach((colIdx) => {
        if (row[colIdx] !== undefined && row[colIdx] !== null && String(row[colIdx]).trim() !== "") {
          hasValidTime = true;
        }
      });

      if (!hasValidTime) {
        timeCols.forEach((colIdx) => {
          row[colIdx] = timestamp;
          tglFilled++;
        });
      } else {
        let existingTimeVal = "";
        timeCols.forEach((colIdx) => {
          if (row[colIdx] !== undefined && row[colIdx] !== null && String(row[colIdx]).trim() !== "") {
            existingTimeVal = String(row[colIdx]).trim();
          }
        });
        timeCols.forEach((colIdx) => {
          if (row[colIdx] === undefined || row[colIdx] === null || String(row[colIdx]).trim() === "") {
            row[colIdx] = existingTimeVal;
            tglFilled++;
          }
        });
      }

      // 2. Fill empty category columns
      const kioskNameVal = idxKiosk !== -1 ? String(row[idxKiosk] || "").trim() : "";
      let existingCatVal = "";
      catCols.forEach((colIdx) => {
        if (row[colIdx] !== undefined && row[colIdx] !== null && String(row[colIdx]).trim() !== "" && String(row[colIdx]).trim().toLowerCase() !== "uncategorized") {
          existingCatVal = String(row[colIdx]).trim();
        }
      });

      if (!existingCatVal) {
        existingCatVal = getGasCategory(kioskNameVal);
        catCols.forEach((colIdx) => {
          row[colIdx] = existingCatVal;
          catFilled++;
        });
      } else {
        // Also fill other empty category columns with existing value if multiple columns exist
        catCols.forEach((colIdx) => {
          if (row[colIdx] === undefined || row[colIdx] === null || String(row[colIdx]).trim() === "") {
            row[colIdx] = existingCatVal;
            catFilled++;
          }
        });
      }
    }

    console.log(`Filled ${tglFilled} tgl cells, and ${catFilled} category cells in memory.`);

    // Write back to Google Sheets!
    console.log('Uploading updated working sheet to Google Sheets...');
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `working!A1:${String.fromCharCode(65 + workingHeaders.length - 1)}${workingRows.length}`,
      valueInputOption: 'USER_ENTERED',
      requestBody: {
        values: workingRows,
      },
    });

    console.log('Google Sheet updated successfully!');
  } catch (err) {
    console.error('Error during run:', err);
  }
}

run();
