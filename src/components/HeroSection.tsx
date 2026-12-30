import React from 'react';
import { Heart } from 'lucide-react';
import { photos, photoAlt } from '../data/photos';
import libraryCrowd480 from '../assets/images/real/library-crowd-480w.webp';
import libraryCrowd768 from '../assets/images/real/library-crowd-768w.webp';
import TypedWord from './TypedWord';

// The three things we build, cycled one at a time in the headline.
const WE_BUILD = ['libraries.', 'computer labs.', 'digital skills.'];

interface HeroSectionProps {
  onDonateClick?: () => void;
}

// One still photograph, the problem in a sentence, one action. No slideshow: visitors stay in control.
export default function HeroSection({ onDonateClick }: HeroSectionProps) {
  return (
    <header id="home" className="bg-cream pt-24 sm:pt-32 pb-14 sm:pb-20">
      <div className="max-w-6xl mx-auto px-5 sm:px-8 grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6">
          <p className="mb-5 text-xs font-bold uppercase tracking-caps text-terracotta-deep">
            Bridging the digital divide
          </p>
          <h1 className="text-[2.5rem] leading-[1.04] sm:text-5xl lg:text-6xl text-brown tracking-[-0.015em]">
            <span className="block">We build</span>
            <span className="block">
              <TypedWord words={WE_BUILD} className="text-terracotta" />
            </span>
            <span className="block">In Uganda, Zimbabwe and London, UK.</span>
          </h1>
          <p className="mt-6 text-lg sm:text-xl text-brown-mid leading-relaxed max-w-lg">
            Rural schools and people shut out of books, computers and the skills to use them.
            We build the places and teach the skills, and we stay to see them used.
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
            srcSet={`${libraryCrowd480} 480w, ${libraryCrowd768} 768w, ${photos.libraryCrowd} 1200w`}
            sizes="(min-width: 1024px) 544px, 100vw"
            alt={photoAlt.libraryCrowd}
            width={1200}
            height={900}
            className="w-full aspect-[4/3] object-cover rounded-[1.75rem]"
            fetchPriority="high"
            decoding="async"
          />
        </div>
      </div>
    </header>
  );
}
