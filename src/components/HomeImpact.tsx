import React from 'react';
import { ArrowRight } from 'lucide-react';
import { newsPosts } from '../data/newsPosts';
import { photos } from '../data/photos';

interface HomeImpactProps {
  onStoryClick?: (storyId?: string) => void;
}

const FEATURED = [
  'unlocking-literacy-how-uganda-s-reading-revolution-is-changing-lives-one-library-at-a-time',
  'lenoir-foundation-and-parvitech-enterprises-partner-to-bridge-the-digital-divide-in-zimbabwe',
  'the-laptop-that-changed-nothing',
];

const onImgError = (e: React.SyntheticEvent<HTMLImageElement>) => {
  if (e.currentTarget.src !== photos.libraryCrowd) e.currentTarget.src = photos.libraryCrowd;
};

export default function HomeImpact({ onStoryClick }: HomeImpactProps) {
  const stories = FEATURED.map((id) => newsPosts.find((p) => p.id === id)).filter(Boolean) as typeof newsPosts;

  return (
    <section id="impact" className="py-20 sm:py-28 bg-cream-deep scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl text-brown">What changes</h2>
            <p className="mt-5 text-lg text-brown-mid leading-relaxed">
              A school library where there was none. Internet in a rural lab. A teacher who can finally teach computing.
            </p>
          </div>
          <button
            onClick={() => onStoryClick?.()}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-terracotta hover:text-terracotta-deep cursor-pointer"
          >
            All stories <ArrowRight size={15} aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 sm:mt-12 -mx-5 px-5 sm:mx-0 sm:px-0 flex md:grid md:grid-cols-3 gap-4 md:gap-8 overflow-x-auto md:overflow-visible snap-x snap-mandatory scroll-px-5 pb-2 [scrollbar-width:none]">
          {stories.map((s) => (
            <button
              key={s.id}
              onClick={() => onStoryClick?.(s.id)}
              className="snap-start shrink-0 w-[82%] sm:w-[60%] md:w-auto text-left group flex flex-col rounded-[1.75rem] overflow-hidden bg-cream border border-brown/10 hover:shadow-lg transition-shadow cursor-pointer"
            >
              <div className="aspect-[16/10] overflow-hidden bg-brown">
                <img src={s.image} alt="" onError={onImgError} className="w-full h-full object-cover" loading="lazy" decoding="async" referrerPolicy="no-referrer" />
              </div>
              <div className="p-7 flex flex-col flex-grow">
                <span className="text-xs text-brown-soft">{s.category}, {s.date}</span>
                <h3 className="mt-3 font-display text-xl text-brown leading-snug group-hover:text-terracotta transition-colors">{s.title}</h3>
                <p className="mt-3 text-sm text-brown-mid leading-relaxed line-clamp-3">{s.excerpt}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
