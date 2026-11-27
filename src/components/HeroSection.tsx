import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useFoldable } from '../hooks/useFoldable';

import img1 from '../assets/images/Website images/IMG_0393.jpg';
import img2 from '../assets/images/Website images/IMG_0413.jpg';
import img3 from '../assets/images/Website images/IMG_0351.jpg';
import img4 from '../assets/images/Website images/IMG_0421.jpg';
import img5 from '../assets/images/Website images/Copy of IMG_0356.jpg';

const slideSrcs = [img1, img2, img3, img4, img5];

interface HeroSectionProps {
  onDonateClick?: () => void;
}

export default function HeroSection({ onDonateClick }: HeroSectionProps) {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const foldable = useFoldable();

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent(prev => (prev + 1) % slideSrcs.length);
    }, 4500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  return (
    <header id="home" className={`relative bg-cream pt-28 sm:pt-32 pb-0 overflow-hidden ${foldable.screenSpanning === 'dual' ? 'hero-foldable' : ''}`}>
      <div
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{ backgroundImage: 'radial-gradient(var(--color-brown) 1px, transparent 1px)', backgroundSize: '24px 24px' }}
      />

      <div className={`relative z-10 w-full ${foldable.screenSpanning === 'dual' ? 'hero-split' : 'text-center'}`}>

        {/* Text block - responsive for foldable */}
        <div className={`${foldable.screenSpanning === 'dual' ? 'hero-content-left' : 'max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-10'}`}>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: 'easeOut' }}
            className={`font-display font-extrabold tracking-tight text-brown leading-[1.1] ${
              foldable.isOuterScreen ? 'text-3xl' : 
              foldable.isUnfolded ? 'text-5xl' : 
              'text-4xl sm:text-6xl md:text-7xl'
            } ${foldable.screenSpanning === 'dual' ? 'text-left' : 'max-w-3xl mx-auto'}`}
          >
            LeNoir Foundation
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: 'easeOut' }}
            className="mt-5 text-base sm:text-lg text-brown-soft max-w-xl mx-auto font-sans leading-relaxed font-normal"
          >
            We uplift the most marginalised communities through digital literacy,
            library resources, and improved internet accessibility.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25, ease: 'easeOut' }}
            className="mt-8 flex items-center justify-center gap-4 flex-wrap"
          >
            <button
              onClick={onDonateClick}
              className="px-8 py-3 bg-terracotta hover:bg-terracotta active:scale-95 text-cream font-bold text-sm rounded-xl shadow-md shadow-terracotta/20 transition cursor-pointer"
            >
              Give
            </button>
            <button
              onClick={onDonateClick}
              className="px-8 py-3 text-sm font-bold text-terracotta hover:text-cream border border-terracotta/40 hover:border-terracotta hover:bg-terracotta rounded-xl transition cursor-pointer"
            >
              Build
            </button>
          </motion.div>
        </div>

        {/* Slideshow - positioned differently for dual screen */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35, ease: 'easeOut' }}
          className={foldable.screenSpanning === 'dual' ? 
            'hero-image-right' : 
            'px-4 sm:px-6 lg:px-8 pb-16'
          }
          style={foldable.screenSpanning === 'dual' ? {
            backgroundImage: `url(${slideSrcs[current]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          } : {}}
        >
          {foldable.screenSpanning !== 'dual' && (
            <div className="relative max-w-4xl mx-auto overflow-hidden aspect-[16/9] rounded-2xl bg-cream-deep shadow-[0_24px_60px_-12px_color-mix(in_srgb,var(--color-brown)_18%,transparent)]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current}
                  src={slideSrcs[current]}
                  alt="LeNoir Foundation community"
                  width={1400}
                  height={788}
                  loading={current === 0 ? 'eager' : 'lazy'}
                  decoding="async"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5 }}
                  className="w-full h-full object-cover object-center"
                />
              </AnimatePresence>

              {/* Dots */}
              <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2 z-10">
                {slideSrcs.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`h-2 rounded-full transition duration-300 cursor-pointer ${
                      i === current ? 'bg-cream w-6' : 'bg-cream/50 w-2'
                    }`}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Dots for dual screen mode */}
          {foldable.screenSpanning === 'dual' && (
            <div className="absolute bottom-5 left-0 right-0 flex justify-center gap-2 z-10">
              {slideSrcs.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`h-2 rounded-full transition duration-300 cursor-pointer ${
                    i === current ? 'bg-cream w-6' : 'bg-cream/50 w-2'
                  }`}
                />
              ))}
            </div>
          )}
        </motion.div>

      </div>
    </header>
  );
}
