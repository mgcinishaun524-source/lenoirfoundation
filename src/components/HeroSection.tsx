import React from 'react';
import { Heart } from 'lucide-react';
import { photos, photoAlt } from '../data/photos';

interface HeroSectionProps {
  onDonateClick?: () => void;
}

// One still photograph, the problem in a sentence, one action. No slideshow: visitors stay in control.
export default function HeroSection({ onDonateClick }: HeroSectionProps) {
  return (
    <header id="home" className="bg-cream pt-24 sm:pt-32 pb-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6">
          <h1 className="text-[2.75rem] leading-[1.04] sm:text-6xl lg:text-7xl text-brown tracking-[-0.015em]">
            Every child deserves a library.
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-brown-mid leading-relaxed max-w-lg">
            Rural schools in Uganda and Zimbabwe, and refugees in East London, are shut out of books,
            computers and digital skills. We build libraries and teach those skills.
          </p>
          <button
            onClick={onDonateClick}
            className="mt-8 inline-flex items-center gap-2 px-7 py-3.5 bg-terracotta hover:bg-terracotta-deep text-cream text-base font-bold rounded-xl transition-colors cursor-pointer"
          >
            Donate <Heart size={16} aria-hidden="true" />
          </button>
        </div>
        <div className="lg:col-span-6">
          <img
            src={photos.libraryCrowd}
            alt={photoAlt.libraryCrowd}
            className="w-full aspect-[4/3] object-cover rounded-[1.75rem]"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </header>
  );
}
