import React from 'react';
import { motion } from 'motion/react';

import communityImg from '../assets/images/real/children-volunteers.webp';
import digitalLiteracyImg from '../assets/images/real/pupils-writing.webp';
import codingImg from '../assets/images/real/pupils-books.webp';

export default function AboutUsImpact() {
  const impactCards = [
    {
      id: 'ui-1',
      author: 'James Jay Mawaka',
      title: 'Equipping School Libraries',
      description: "We build and outfit sustainable technology rooms in school libraries across Uganda and Zimbabwe, providing durable, energy-efficient computer labs, responsive tactile keyboards, and offline-ready servers to eliminate high connectivity costs.",
      image: communityImg
    },
    {
      id: 'ui-2',
      author: 'James Jay Mawaka',
      title: 'TypeSpark Typing Mastery',
      description: "By implementing the structural, gamified Byte Back typing lessons, we help children transition from absolute keyboard beginners to fluid, blind touch typists, opening the primary window of creative computer capability.",
      image: digitalLiteracyImg
    },
    {
      id: 'ui-3',
      author: 'James Jay Mawaka',
      title: 'Coding the Future',
      description: "Once baseline speed and touch-typing layouts are secured, children progress directly to coding workshops, local-hosted HTML simulations, and technical design tasks, teaching them to craft their own digital solutions.",
      image: codingImg
    }
  ];

  return (
    <section className="py-20 bg-cream-deep scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Centered Main Title mimicking screenshot */}
        <div className="text-center mb-16">
          <h2 className="font-display text-4xl sm:text-5xl font-extrabold text-brown tracking-tight">
            Our Impact
          </h2>
        </div>

        {/* Impact Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto items-stretch">
          {impactCards.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="flex flex-col h-full group"
            >
              
              {/* Picture Frame with overlapping top-right tag exactly as illustrated */}
              <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] bg-brown-mid border border-cream-deep shadow-sm transition duration-300">
                {/* LeNoir Logo watermark appearing on hover with high opacity */}
                <div className="absolute top-3 left-3 z-30 pointer-events-none opacity-0 group-hover:opacity-95 transition-opacity duration-300 bg-cream/90 p-1.5 rounded-lg shadow-sm border border-cream-deep">
                  <img
                    src="https://www.lenoirfoundation.com/lenoir-logo.png"
                    alt="LeNoir Foundation Logo"
                    className="h-6 w-auto object-contain"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width={240}
                    height={64}
                  />
                </div>
                
                {/* Visual Image inside frame with blue slate shade overlay */}
                <div className="absolute inset-0 bg-brown/30 z-10 group-hover:bg-transparent transition-colors duration-400" />
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-center transition-transform duration-500"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  decoding="async"
                  width={1600}
                  height={1000}
                />

                {/* Overlapped Light Grey Rectangular Author Button Badge */}
                <div className="absolute top-0 right-0 z-20 select-none">
                  <div className="bg-cream-deep text-brown font-sans text-xs sm:text-sm font-semibold px-6 py-2 rounded-bl-xl border-l border-b border-cream shadow-xs">
                    {card.author}
                  </div>
                </div>

              </div>

              {/* Title Left-Aligned with thin elegant styling */}
              <h3 className="mt-6 font-display text-2xl font-extrabold text-brown tracking-tight hover:text-terracotta transition-colors inline-block self-start border-b-2 border-transparent hover:border-terracotta pb-0.5">
                {card.title}
              </h3>

              {/* Narratives copy */}
              <p className="mt-3 text-xs sm:text-sm text-brown-soft font-sans leading-relaxed font-normal">
                {card.description}
              </p>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
