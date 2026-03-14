import { useMemo, useState } from 'react';
import Seo from '../components/Seo';
import { formatAED } from '../data/properties';

const defaults = {
  propertyPrice: 2200000,
  monthlyRent: 14000,
  annualCosts: 38000,
  occupancyRate: 92,
  annualGrowth: 6,
  holdingPeriod: 7,
  sellingCost: 3
};

function ROICalculatorPage() {
  const [input, setInput] = useState(defaults);

  const result = useMemo(() => {
    const annualRentalIncome = input.monthlyRent * 12 * (input.occupancyRate / 100);
    const netIncome = annualRentalIncome - input.annualCosts;
    const grossYield = (annualRentalIncome / input.propertyPrice) * 100;
    const netYield = (netIncome / input.propertyPrice) * 100;
    const projectedPropertyValue = input.propertyPrice * Math.pow(1 + input.annualGrowth / 100, input.holdingPeriod);
    const saleProceedsAfterCosts = projectedPropertyValue * (1 - input.sellingCost / 100);
    const totalCashIn = netIncome * input.holdingPeriod + saleProceedsAfterCosts;
    const totalROI = ((totalCashIn - input.propertyPrice) / input.propertyPrice) * 100;
    const averageROIperYear = totalROI / input.holdingPeriod;

    return {
      annualRentalIncome,
      netIncome,
      grossYield,
      netYield,
      projectedPropertyValue,
      totalROI,
      averageROIperYear
    };
  }, [input]);

  const handleNumber = (key) => (event) => {
    setInput((prev) => ({ ...prev, [key]: Number(event.target.value) || 0 }));
  };

  return (
    <>
      <Seo
        title="ROI Calculator"
        description="Calculate rental yield, projected value, and total ROI for UAE real estate investments."
        path="/roi-calculator"
      />

      <section className="luxury-container py-16">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">Investment Tools</p>
        <h1 className="mt-4 font-display text-5xl text-brand-ink">UAE Real Estate ROI Calculator</h1>
        <p className="mt-4 max-w-3xl text-brand-slate/80">
          Model rental returns and long-term appreciation for Dubai property investments with customizable assumptions.
        </p>
      </section>

      <section className="luxury-container grid gap-8 pb-16 lg:grid-cols-[1fr_0.95fr]">
        <form className="card-glass grid gap-4 p-8 sm:grid-cols-2">
          <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
            Property price (AED)
            <input type="number" value={input.propertyPrice} onChange={handleNumber('propertyPrice')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
          </label>
          <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
            Monthly rent (AED)
            <input type="number" value={input.monthlyRent} onChange={handleNumber('monthlyRent')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
          </label>
          <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
            Annual costs (AED)
            <input type="number" value={input.annualCosts} onChange={handleNumber('annualCosts')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
          </label>
          <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
            Occupancy rate (%)
            <input type="number" value={input.occupancyRate} onChange={handleNumber('occupancyRate')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
          </label>
          <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
            Annual growth (%)
            <input type="number" value={input.annualGrowth} onChange={handleNumber('annualGrowth')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
          </label>
          <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate">
            Holding period (years)
            <input type="number" value={input.holdingPeriod} onChange={handleNumber('holdingPeriod')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
          </label>
          <label className="space-y-2 text-xs font-bold uppercase tracking-[0.15em] text-brand-slate sm:col-span-2">
            Selling cost (%)
            <input type="number" value={input.sellingCost} onChange={handleNumber('sellingCost')} className="w-full rounded-2xl border border-brand-ink/15 px-4 py-3 text-sm" />
          </label>
        </form>

        <article className="rounded-3xl bg-brand-ink p-8 text-white">
          <h2 className="font-display text-4xl text-brand-gold">Projection Summary</h2>
          <div className="mt-8 space-y-4 text-sm">
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span>Annual rental income</span>
              <strong>{formatAED(result.annualRentalIncome)}</strong>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span>Net income</span>
              <strong>{formatAED(result.netIncome)}</strong>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span>Gross yield</span>
              <strong>{result.grossYield.toFixed(2)}%</strong>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span>Net yield</span>
              <strong>{result.netYield.toFixed(2)}%</strong>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span>Projected property value</span>
              <strong>{formatAED(result.projectedPropertyValue)}</strong>
            </div>
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <span>Total ROI</span>
              <strong>{result.totalROI.toFixed(2)}%</strong>
            </div>
            <div className="flex items-center justify-between">
              <span>Average ROI per year</span>
              <strong>{result.averageROIperYear.toFixed(2)}%</strong>
            </div>
          </div>
        </article>
      </section>
    </>
  );
}

export default ROICalculatorPage;
