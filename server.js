const { google } = require("googleapis");
const express = require("express");
const bodyParser = require("body-parser");
const app = express();
app.use(bodyParser.json());

const SPREADSHEET_ID = "1Cu2fQQdmrNpuW6re6iUyY804X7-Y_X18Db3ZtemiYBs";

async function getSheet() {
  const auth = new google.auth.GoogleAuth({
    keyFile: "service-account.json",
    scopes: ["https://www.googleapis.com/auth/spreadsheets"],
  });

  const client = await auth.getClient();
  return google.sheets({ version: "v4", auth: client });
}

app.post("/add", async (req, res) => {
  const data = req.body;

  const sheets = await getSheet();

  const row = [
    data.lokasi,
    data.noSeriInv,
    data.merkKFA,
    data.merkAlat,
    data.tipeAlat,
    data.linkGambar,
    data.kondisiAlat,
    data.distributor,
    data.pjPemeliharaan,
    data.noAKL,
    data.produk,
    data.tahunPengadaan,
    data.sumberDana,
    data.hargaPerolehan,
    data.keterangan,
    new Date().toISOString()
  ];

  await sheets.spreadsheets.values.append({
    spreadsheetId: SPREADSHEET_ID,
    range: "Sheet1!A:P",
    valueInputOption: "USER_ENTERED",
    requestBody: { values: [row] },
  });

  res.json({ success: true, message: "Data berhasil disimpan." });
});

app.listen(3000, () => console.log("Server berjalan di port 3000"));
