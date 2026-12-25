# NSEP Builders and Developers – Website

Frontend-only static website built with **React, Vite, Tailwind CSS, Lucide React and React Router DOM**.
There is **no backend, no database, no login and no admin dashboard**.

## Run locally
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into /dist
npm run preview    # preview the production build
```
Requires Node.js 18 or newer.

## How to change content (admin guide)
All content lives in local files. **After editing any file you must redeploy the website** (see below) for visitors to see the change. There is no online admin panel.

| What to change | File |
|---|---|
| Phone, email, WhatsApp number, address | `src/data/siteConfig.js` |
| **Construction rates, floors, quality tiers, area limits** | `src/data/estimatorConfig.js` |
| Services | `src/data/services.js` |
| About / mission / vision / why-choose text | `src/data/content.js` |
| Logo | `src/assets/logo/nsep-logo.png` (and `public/favicon.png`) |
| Photos | drop files in `public/images/` and reference them as `/images/your-file.jpg` |

### Change rates from Google Sheets (no code, no redeploy)
1. Create a Google Sheet with this exact layout (row 1 is the header):

   | id | label | ratePer100SqFt |
   |---|---|---|
   | basic | Basic | 180000 |
   | standard | Standard | 220000 |
   | premium | Premium | 280000 |

2. In Google Sheets: **File → Share → Publish to web** → choose the sheet tab and **Comma-separated values (.csv)** → Publish → copy the link.
3. Paste that link into `ratesSheetCsvUrl` in `src/data/estimatorConfig.js`, then redeploy **once**.
4. From then on, the admin only edits the numbers in the Google Sheet. The website picks them up automatically (Google may take a few minutes to refresh the published copy).

Only people with edit access to the sheet can change prices; visitors cannot. If the sheet is unreachable, the estimator falls back to the rates in `estimatorConfig.js`.

### Updating market rates (in code)
Open `src/data/estimatorConfig.js` and edit `ratePer100SqFt` for Basic, Standard and Premium
(e.g. ₹2,20,000 per 100 sq. ft. = ₹2,200 per sq. ft.). Set `isSampleRate: false` to remove the
"sample rates" notice. Formula used: `Estimated Cost = (Area / 100) × Rate per 100 sq. ft. × floor multiplier`.
Floor multipliers default to 1 (floors do not change the rate); change them if NSEP prices by floors.

## Placeholders to replace before launch
- **Images** in `public/images/`: the three `.jpg` photos were supplied by the client; the remaining `.svg` files are generated sample illustrations marked "Sample image". Replace them with real photos.
- **Company address** is a placeholder in `src/data/siteConfig.js`.
- Nothing about registration, awards, certifications or company history has been invented.
- Rates are sample rates until NSEP supplies real ones.

## Enquiry form
Submitting validates required fields (name, phone, service, location) and opens WhatsApp
(`https://wa.me/919677887265?text=...`) with the details pre-filled. A "Send via Email" button opens a `mailto:` message.
Nothing is stored anywhere.

## Deploy
**Vercel:** push the project to GitHub → vercel.com → New Project → import → framework "Vite" → Deploy. 

**Netlify:** push to GitHub → Add new site → import → build command `npm run build`, publish directory `dist` → Deploy. 

Quick Netlify alternative: run `npm run build` and drag the `dist` folder onto app.netlify.com/drop.

To update the live site later: edit the files, then push to GitHub (auto-redeploys) or rebuild and re-upload `dist`.

## Structure
```
src/
  components/  Header, Footer, Hero, ServiceCard, EnquiryForm, CostEstimator, WhatsAppButton
  pages/       Home, About, Services, CostEstimatorPage, Contact, NotFound
  data/        siteConfig, estimatorConfig, services, content
  routes/      AppRoutes
  utils/       whatsapp, formatCurrency, validators
```
`gen_images.py` regenerates the sample illustrations (optional).

## Hosting notes
The site uses hash routing (URLs look like `https://yoursite.com/#/contact`) and relative asset paths, so it works on **any** static host (Vercel, Netlify, GitHub Pages, cPanel/Hostinger, a sub-folder) with no server rewrite rules. Upload the contents of `dist/` after `npm run build`. Opening `dist/index.html` by double-click does not work in browsers; use `npm run preview` or a host.
