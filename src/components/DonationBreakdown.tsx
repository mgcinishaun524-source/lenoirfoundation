import React, { useEffect, useState } from 'react';

// How each donated pound is split. Carried over from the old LeNoir site's Donation Breakdown
// Calculator (75 / 15 / 10). Keep these in step with the charity's published accounts.
const SPLIT = [
  { key: 'programmes', name: 'Programmes', pct: 75, colour: 'bg-terracotta', desc: 'Libraries, digital skills training and the work that delivers our mission.' },
  { key: 'admin', name: 'Administration', pct: 15, colour: 'bg-gold', desc: 'Essential running costs, staff and governance.' },
  { key: 'fundraising', name: 'Fundraising', pct: 10, colour: 'bg-brown-mid', desc: 'Raising the next pound, so the work can continue.' },
] as const;

const gbp = (n: number) =>
  n.toLocaleString('en-GB', { style: 'currency', currency: 'GBP', minimumFractionDigits: 2, maximumFractionDigits: 2 });

interface DonationBreakdownProps {
  /** The amount chosen in the donation form, if any */
  amount?: number;
}

export default function DonationBreakdown({ amount }: DonationBreakdownProps) {
  const [value, setValue] = useState<string>(String(amount ?? 100));

  // Follow the donation form while the visitor changes their amount there
  useEffect(() => {
    if (amount && amount > 0) setValue(String(amount));
  }, [amount]);

  const total = Math.max(0, Number.parseFloat(value) || 0);

  return (
    <section aria-labelledby="breakdown-title" className="py-16 sm:py-24 bg-cream">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5">
          <h2 id="breakdown-title" className="text-4xl sm:text-5xl text-brown leading-tight">Where your donation goes</h2>
          <p className="mt-5 text-lg text-brown-mid leading-relaxed">
            Enter an amount to see how it is split across our work.
          </p>
          <label htmlFor="breakdown-amount" className="block mt-8 text-sm font-semibold text-brown">Donation amount</label>
          <div className="mt-2 flex items-center rounded-xl border border-brown/20 bg-cream-deep focus-within:border-terracotta max-w-xs">
            <span className="pl-4 font-display text-2xl text-brown-soft" aria-hidden="true">£</span>
            <input
              id="breakdown-amount"
              type="number"
              inputMode="decimal"
              min={0}
              step="1"
              value={value}
              onChange={(e) => setValue(e.target.value)}
              className="w-full bg-transparent px-3 py-3 font-display text-3xl text-brown outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none"
            />
          </div>
        </div>

        <div className="lg:col-span-7">
          {/* One bar, three parts: the split at a glance */}
          <div className="flex h-5 w-full overflow-hidden rounded-full bg-cream-deep" aria-hidden="true">
            {SPLIT.map((s) => (
              <div key={s.key} className={`${s.colour} h-full`} style={{ width: `${s.pct}%` }} />
            ))}
          </div>

          <dl className="mt-8 divide-y divide-brown/10 border-y border-brown/10" aria-live="polite">
            {SPLIT.map((s) => (
              <div key={s.key} className="grid grid-cols-[auto_1fr_auto] gap-x-4 items-baseline py-5">
                <span className={`${s.colour} w-3 h-3 rounded-full translate-y-[-2px]`} aria-hidden="true" />
                <dt>
                  <span className="font-semibold text-brown">{s.name}</span>
                  <span className="text-brown-soft"> ({s.pct}%)</span>
                  <span className="block mt-1 text-sm text-brown-soft">{s.desc}</span>
                </dt>
                <dd className="font-mono text-xl sm:text-2xl text-brown tabular-nums">{gbp((total * s.pct) / 100)}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[auto_1fr_auto] gap-x-4 items-baseline py-5">
              <span className="w-3" aria-hidden="true" />
              <dt className="font-semibold text-brown">Total</dt>
              <dd className="font-mono text-xl sm:text-2xl text-brown tabular-nums">{gbp(total)}</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  );
}
