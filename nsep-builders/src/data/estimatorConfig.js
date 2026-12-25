// =====================================================================
// CONSTRUCTION COST ESTIMATOR – ADMIN SETTINGS
// This is the ONLY file you need to edit to update market rates.
//
//   Estimated Cost = (Total Area / 100) x Rate per 100 sq. ft. x Floor multiplier
//
// IMPORTANT: The rates below are SAMPLE rates for illustration. Replace them
// with NSEP's actual rates, then redeploy the website.
// =====================================================================
export const estimatorConfig = {
  // OPTIONAL – change rates WITHOUT redeploying: paste the "Publish to web > CSV" link of a Google Sheet here.
  // Sheet columns (row 1 = header): id | label | ratePer100SqFt   (ids: basic, standard, premium)
  // Leave empty ('') to use the rates written below. See README, "Change rates from Google Sheets".
  ratesSheetCsvUrl: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRdT7dg95KjqzEDPq1cgMHey-XBC4XeK22Hcr1eiJRvVZpxTPZkAFiCrlhqPIcn3kPqYtrxhP9p65Tv/pub?output=csv',

  isSampleRate: true, // set to false once real rates are entered (hides the sample notice)
  sampleNotice:
    'Illustrative calculator – sample rates shown. Final rates will be configured by NSEP.',

  minArea: 100,
  maxArea: 100000,
  defaultArea: 1500,

  // Floors. "multiplier" 1 = floors do not change the rate. Set e.g. 1.05 to add 5% for 3 floors.
  floors: [
    { id: 1, label: '1 floor', multiplier: 1 },
    { id: 2, label: '2 floors', multiplier: 1 },
    { id: 3, label: '3 floors', multiplier: 1 },
  ],
  defaultFloors: 2,

  // Construction quality tiers – rate is per 100 square feet, in rupees.
  // (₹2,20,000 per 100 sq. ft. = ₹2,200 per sq. ft.)
  qualities: [
    { id: 'basic', label: 'Basic', ratePer100SqFt: 180000 },
    { id: 'standard', label: 'Standard', ratePer100SqFt: 220000 },
    { id: 'premium', label: 'Premium', ratePer100SqFt: 280000 },
  ],
  defaultQuality: 'standard',

  disclaimer:
    'This is an approximate estimate only. The final cost depends on project requirements, design, materials and the official NSEP quotation.',
};
