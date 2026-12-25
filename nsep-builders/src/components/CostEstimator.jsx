import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Info } from 'lucide-react';
import { estimatorConfig as cfg } from '../data/estimatorConfig';
import { formatINR, formatNumber } from '../utils/formatCurrency';
import WhatsAppButton from './WhatsAppButton';
import { loadRates } from '../utils/loadRates';

export default function CostEstimator() {
  const [areaInput, setAreaInput] = useState(String(cfg.defaultArea));
  const [floorsId, setFloorsId] = useState(cfg.defaultFloors);
  const [qualityId, setQualityId] = useState(cfg.defaultQuality);
  const [qualities, setQualities] = useState(cfg.qualities);
  const [liveRates, setLiveRates] = useState(false);

  useEffect(() => {
    let active = true;
    loadRates(cfg.ratesSheetCsvUrl, cfg.qualities).then((q) => {
      if (active && q) { setQualities(q); setLiveRates(true); }
    });
    return () => { active = false; };
  }, []);
  const showSample = cfg.isSampleRate && !liveRates;

  const area = Number(areaInput);
  const quality = qualities.find((q) => q.id === qualityId);
  const floors = cfg.floors.find((f) => f.id === floorsId);

  const error = useMemo(() => {
    if (areaInput.trim() === '' || Number.isNaN(area)) return 'Enter the built-up area in square feet.';
    if (area < cfg.minArea) return `Minimum area is ${formatNumber(cfg.minArea)} sq. ft.`;
    if (area > cfg.maxArea) return `Maximum area is ${formatNumber(cfg.maxArea)} sq. ft.`;
    return '';
  }, [areaInput, area]);

  // Estimated Cost = (Total Area / 100) x Rate per 100 sq. ft. x floor multiplier
  const ratePer100 = quality.ratePer100SqFt * floors.multiplier;
  const total = error ? null : (area / 100) * ratePer100;
  const ratePerSqFt = ratePer100 / 100;

  const summary = total === null ? '' :
    `Estimate request – ${formatNumber(area)} sq. ft., ${floors.label}, ${quality.label} quality. Approx. estimate: ${formatINR(total)}.`;
  const waMessage = total === null
    ? 'Hello NSEP Builders and Developers, I would like a construction quotation.'
    : `Hello NSEP Builders and Developers, I used the cost estimator.\n${summary}\nPlease share a detailed quotation.`;
  const quoteLink = `/contact?service=${encodeURIComponent('Residential Construction')}${summary ? `&message=${encodeURIComponent(summary)}` : ''}`;

  return (
    <div className="grid gap-8 lg:grid-cols-5">
      <div className="space-y-8 border border-neutral-200 bg-white p-6 sm:p-8 lg:col-span-3">
        {showSample && (
          <p className="flex gap-2 text-sm text-gold-700"><Info size={18} className="mt-0.5 shrink-0" />{cfg.sampleNotice}</p>
        )}

        <div>
          <label htmlFor="area" className="mb-2 block text-lg font-semibold">Built-up area (sq. ft.)</label>
          <input
            id="area" type="number" inputMode="numeric" min={cfg.minArea} max={cfg.maxArea}
            value={areaInput} onChange={(e) => setAreaInput(e.target.value)}
            className={`field text-lg ${error ? 'field-error' : ''}`}
            aria-invalid={Boolean(error)} aria-describedby={error ? 'area-error' : undefined}
          />
          {error && <p id="area-error" className="mt-1 text-sm text-red-700">{error}</p>}
        </div>

        <fieldset>
          <legend className="mb-3 text-lg font-semibold">Number of floors</legend>
          <div className="flex flex-wrap gap-x-6 gap-y-3">
            {cfg.floors.map((f) => (
              <label key={f.id} className="inline-flex cursor-pointer items-center gap-2">
                <input type="radio" name="floors" checked={floorsId === f.id} onChange={() => setFloorsId(f.id)} className="h-4 w-4 accent-gold-600" />
                {f.label}
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="mb-3 text-lg font-semibold">Construction quality</legend>
          <div className="space-y-3">
            {qualities.map((q) => (
              <label key={q.id} className="flex cursor-pointer items-center gap-2">
                <input type="radio" name="quality" checked={qualityId === q.id} onChange={() => setQualityId(q.id)} className="h-4 w-4 accent-gold-600" />
                <span>
                  {q.label} – {formatINR(q.ratePer100SqFt / 100)}/sq. ft.
                  <span className="ml-2 text-sm text-ink-muted">({formatINR(q.ratePer100SqFt)} per 100 sq. ft.)</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <aside className="flex flex-col bg-ink p-6 text-white sm:p-8 lg:col-span-2" aria-live="polite">
        <p className="text-sm text-neutral-300">{showSample ? 'Illustrative construction estimate' : 'Estimated construction cost'}</p>
        <p className="mt-2 font-display text-4xl font-extrabold text-gold-300 sm:text-5xl">{total === null ? '—' : formatINR(total)}</p>
        {total !== null && (
          <p className="mt-3 text-sm text-neutral-300">
            ({formatNumber(area)} ÷ 100) × {formatINR(ratePer100)} per 100 sq. ft.
            <br />= {formatNumber(area)} sq. ft. × {formatINR(ratePerSqFt)} per sq. ft.
          </p>
        )}
        <p className="mt-6 border-t border-white/15 pt-4 text-xs leading-relaxed text-neutral-400">{cfg.disclaimer}</p>
        <div className="mt-auto flex flex-col gap-3 pt-8">
          <Link to={quoteLink} className="btn-gold">Request a Quote</Link>
          <WhatsAppButton variant="outline" message={waMessage} label="Discuss on WhatsApp" className="!border-white/70 !text-white hover:!bg-white hover:!text-ink" />
        </div>
      </aside>
    </div>
  );
}
