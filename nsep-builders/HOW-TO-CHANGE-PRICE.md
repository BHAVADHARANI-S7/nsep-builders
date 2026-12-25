# How to change the construction price (simple guide)

The price is entered per **100 square feet**.
Example: ₹2,200 per sq. ft.  =  ₹2,20,000 per 100 sq. ft.  →  type **220000**

## METHOD 1 – Google Sheet (easiest, no code, no re-upload after setup)

**One-time setup**
1. Open https://sheets.google.com and create a new blank sheet.
2. Type exactly this (row 1 is the heading):

   | A | B | C |
   |---|---|---|
   | id | label | ratePer100SqFt |
   | basic | Basic | 180000 |
   | standard | Standard | 220000 |
   | premium | Premium | 280000 |

   (Shortcut: File → Import → Upload → `rates-template.csv` from this folder.)
3. Click **File → Share → Publish to web**.
4. In the first box choose your sheet tab, in the second box choose **Comma-separated values (.csv)**.
5. Click **Publish** and copy the link it shows.
6. Open `src/data/estimatorConfig.js` and paste the link between the quotes:
   `ratesSheetCsvUrl: 'PASTE-LINK-HERE',`
7. Save, run `npm run build`, and upload the `dist` folder to your website host (once).

**Every time the price changes after that**
Just open the Google Sheet and change the numbers in column C. Wait 2–5 minutes. The website updates by itself. Nothing to upload.

Do not change the words in column A (basic / standard / premium) and do not delete the heading row.

## METHOD 2 – Edit the file (no Google Sheet)
1. Open `src/data/estimatorConfig.js` in Notepad or VS Code.
2. Find the lines:
   `{ id: 'basic', label: 'Basic', ratePer100SqFt: 180000 },`
   `{ id: 'standard', label: 'Standard', ratePer100SqFt: 220000 },`
   `{ id: 'premium', label: 'Premium', ratePer100SqFt: 280000 },`
3. Change only the number after `ratePer100SqFt:` (no commas, no ₹).
4. Set `isSampleRate: false,` to remove the "sample rates" message.
5. Save, run `npm run build`, upload the `dist` folder again.
