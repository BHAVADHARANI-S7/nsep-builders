// Loads live rates from a published Google Sheet (CSV). Returns null on any problem,
// in which case the estimator falls back to the rates in estimatorConfig.js.
function parseCsv(text) {
  return text.trim().split(/\r?\n/).map((line) => {
    const cells = line.match(/("([^"]|"")*"|[^,]*)(,|$)/g) || [];
    return cells.filter((c, i) => !(i === cells.length - 1 && c === '')).map((c) => c.replace(/,$/, '').trim().replace(/^"|"$/g, '').replace(/""/g, '"'));
  });
}

export async function loadRates(url, defaults) {
  if (!url) return null;
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) return null;
    const rows = parseCsv(await res.text()).slice(1); // skip header row
    const byId = {};
    rows.forEach(([id, label, rate]) => {
      const n = Number(String(rate).replace(/[₹,\s]/g, ''));
      if (id && n > 0) byId[id.toLowerCase()] = { label, rate: n };
    });
    const merged = defaults.map((q) => {
      const row = byId[q.id];
      return row ? { ...q, label: row.label || q.label, ratePer100SqFt: row.rate } : q;
    });
    return merged.some((q, i) => q.ratePer100SqFt !== defaults[i].ratePer100SqFt || q.label !== defaults[i].label) || Object.keys(byId).length ? merged : null;
  } catch {
    return null;
  }
}
