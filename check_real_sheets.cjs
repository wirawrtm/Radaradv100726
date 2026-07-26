const { google } = require('googleapis');

const spreadsheetId = process.env.GOOGLE_SPREADSHEET_ID;
const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;
const privateKey = process.env.GOOGLE_PRIVATE_KEY
  ? process.env.GOOGLE_PRIVATE_KEY.replace(/\\n/g, '\n')
  : undefined;

if (!spreadsheetId || !clientEmail || !privateKey) {
  console.log('Credentials missing from process.env');
  process.exit(0);
}

const auth = new google.auth.JWT({
  email: clientEmail,
  key: privateKey,
  scopes: ['https://www.googleapis.com/auth/spreadsheets'],
});

const sheets = google.sheets({ version: 'v4', auth });

async function run() {
  try {
    const resChannel = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'channel!A1:G1500',
    });
    const channelRows = resChannel.data.values || [];
    console.log('Total channel rows in real sheet:', channelRows.length);
    const headers = channelRows[0];
    console.log('Headers:', headers);

    console.log('\nSearch "variyan" in channel rows:');
    channelRows.forEach((row, idx) => {
      const rowStr = JSON.stringify(row).toLowerCase();
      if (rowStr.includes('variyan') || rowStr.includes('ariadi')) {
        console.log(`Row ${idx + 1}:`, row);
      }
    });

    const resWorking = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'working!A1:AK1000',
    });
    const workingRows = resWorking.data.values || [];
    console.log('Total working rows in real sheet:', workingRows.length);
    const workingHeaders = workingRows[0];
    console.log('Working Headers:', workingHeaders);

    console.log('\nSearch "variyan" or "ariadi" in working rows:');
    workingRows.forEach((row, idx) => {
      const rowStr = JSON.stringify(row).toLowerCase();
      if (rowStr.includes('variyan') || rowStr.includes('ariadi')) {
        console.log(`Row ${idx + 1}:`, row);
      }
    });

  } catch (err) {
    console.error('Error:', err);
  }
}
run();
