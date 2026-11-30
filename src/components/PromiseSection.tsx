import React from 'react';
import { Heart } from 'lucide-react';

interface PromiseSectionProps {
  onDonateClick?: () => void;
}

// Mission and vision as type, not cards: two statements side by side, one action.
export default function PromiseSection({ onDonateClick }: PromiseSectionProps) {
  return (
    <section id="promise" className="bg-brown text-cream py-16 sm:py-24">
      <div className="max-w-6xl mx-auto px-5 sm:px-8">
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <div>
            <h2 className="text-sm font-sans font-semibold text-gold-pale">Our mission</h2>
            <p className="mt-4 font-display text-2xl sm:text-3xl leading-snug text-cream">
              We build community libraries and teach digital skills, so people shut out of technology can use it to learn and work.
            </p>
          </div>
          <div>
            <h2 className="text-sm font-sans font-semibold text-gold-pale">Our vision</h2>
            <p className="mt-4 font-display text-2xl sm:text-3xl leading-snug text-cream">
              A world where the place a child grows up no longer decides whether they can read, learn and work online.
            </p>
          </div>
        </div>
        {onDonateClick && (
          <button
            onClick={onDonateClick}
            className="mt-10 inline-flex items-center gap-2 px-6 py-3 bg-terracotta hover:bg-terracotta-deep text-cream text-sm font-bold rounded-xl transition-colors cursor-pointer"
          >
            Donate <Heart size={15} aria-hidden="true" />
          </button>
        )}
      </div>
    </section>
  );
}
