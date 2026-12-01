import React from 'react';
import { ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onReadMoreClick?: () => void;
}

const STATS = [
  { value: '4,800', label: 'students given access to digital learning' },
  { value: '85+', label: 'teachers trained in Uganda and Zimbabwe' },
  { value: '3', label: 'community libraries built in rural Uganda' },
];

// Who we are, then the numbers in one row: no boxes, no counting animation.
export default function AboutSection({ onReadMoreClick }: AboutSectionProps) {
  return (
    <section id="about" className="bg-cream py-16 sm:py-24 scroll-mt-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <h2 className="text-4xl sm:text-5xl text-brown tracking-[-0.01em]">Who we are</h2>
            <p className="mt-5 text-lg text-brown-mid leading-relaxed max-w-xl">
              A UK registered charity (No. 1197474), founded in 2016. Volunteers and a small team work with schools and
              communities in Uganda, Zimbabwe and the UK.
            </p>
          </div>
          <div className="lg:col-span-5 lg:text-right">
            <button
              onClick={onReadMoreClick}
              className="inline-flex items-center gap-1.5 text-base font-semibold text-terracotta hover:text-terracotta-deep cursor-pointer"
            >
              Read our story <ArrowRight size={16} aria-hidden="true" />
            </button>
          </div>
        </div>

        <dl className="mt-12 grid grid-cols-3 gap-4 sm:gap-10 border-t border-brown/15 pt-8">
          {STATS.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-display text-4xl sm:text-6xl text-brown leading-none">{s.value}</dd>
              <dd className="mt-3 text-sm sm:text-base text-brown-mid leading-snug">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
