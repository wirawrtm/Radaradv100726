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

async function run() {
  try {
    const resChannel = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: 'channel!A1:G1500',
    });
    const channelRows = resChannel.data.values || [];
    console.log('--- Channels with "variyan" or "ariadi" as PIC ---');
    channelRows.forEach((row, idx) => {
      const pic = String(row[6] || '').trim();
      if (pic.toLowerCase().includes('variyan') || pic.toLowerCase().includes('ariadi')) {
        console.log(`Row ${idx + 1}:`, row);
      }
    });

  } catch (err) {
    console.error('Error:', err);
  }
}
run();
