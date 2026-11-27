import React, { useState } from 'react';
import { motion } from 'motion/react';

import heroImg from '../assets/images/real/library-opening.webp';
import digitalLiteracyImg from '../assets/images/real/pupils-writing.webp';
import codingImg from '../assets/images/real/pupils-books.webp';
import communityImg from '../assets/images/real/children-volunteers.webp';

export default function ImpactSection() {
  const [activeSlide, setActiveSlide] = useState(0);

  const cards = [
    {
      title: 'Library & E Lab Builds',
      category: 'INFRASTRUCTURE',
      description: "We don't just donate books and equipment, we build the rooms that hold them: three community libraries in rural Uganda so far.",
      btnText: 'EXPLORE OUR PROJECTS',
      image: heroImg,
    },
    {
      title: 'Digital Champions',
      category: 'CAPACITY BUILDING',
      description: 'Technology without training is just hardware. Our Digital Champions programme embeds local educators with intensive digital literacy training and ongoing mentorship.',
      btnText: 'MEET THE CHAMPIONS',
      image: digitalLiteracyImg,
    },
    {
      title: 'IT Equipment Donations',
      category: 'HARDWARE REDEPLOYMENT',
      description: 'We partner with UK corporations and universities to responsibly collect end of life IT equipment. Laptops are wiped, preloaded with software, and distributed safely.',
      btnText: 'DONATE IT EQUIPMENT',
      image: codingImg,
    },
    {
      title: 'Community Outreach',
      category: 'RURAL ENGAGEMENT',
      description: 'Our team travels directly into remote rural districts, delivering workshops, setting up mobile typing stations, and engaging local chiefs and parents for lasting impact.',
      btnText: 'COMMUNITY OUTREACH',
      image: communityImg,
    },
  ];

  return (
    <section id="impact" className="py-20 sm:py-28 bg-cream-deep scroll-mt-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Eyebrow & Title - Matches the attached layout */}
        <div className="max-w-4xl mx-auto text-center mb-14">
          <span className="font-sans text-xs font-bold uppercase tracking-caps text-terracotta block mb-3">
            OUR GALLERY & PROJECTS
          </span>
          <h2 className="font-display text-3xl sm:text-5xl font-extrabold text-brown tracking-tight">
            Showing Real Results & Telling Compelling Stories
          </h2>
          <p className="mt-4 text-sm sm:text-base text-brown-soft font-sans leading-relaxed max-w-2xl mx-auto font-normal">
            We don't just drop off computers. We train the people who keep them running.
          </p>
        </div>

        {/* Horizontal Gallery Cards Carousel Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
          {cards.map((card, idx) => {
            const isActive = activeSlide === idx;
            return (
              <motion.div
                key={idx}
                whileHover={{ y: -6 }}
                onClick={() => setActiveSlide(idx)}
                className={`group relative bg-cream border rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition duration-300 flex flex-col justify-between cursor-pointer ${
                  isActive ? 'border-terracotta ring-2 ring-terracotta/20' : 'border-cream-deep/90'
                }`}
              >
                <div>
                  {/* Photo Frame Window */}
                  <div className="aspect-[16/11] w-full relative overflow-hidden bg-cream-deep">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-cover transition-transform duration-500"
                      referrerPolicy="no-referrer"
                      loading={idx === 0 ? 'eager' : 'lazy'}
                      fetchpriority={idx === 0 ? 'high' : undefined}
                      decoding="async"
                      width={1600}
                      height={1100}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-brown/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  </div>

                  {/* Text Content */}
                  <div className="p-6">
                    <span className="text-[10px] font-sans font-bold uppercase tracking-caps text-terracotta block mb-2">
                      {card.category}
                    </span>
                    <h3 className="font-display text-lg font-extrabold text-brown mb-3 leading-snug">
                      {card.title}
                    </h3>
                    <p className="text-xs text-brown-soft font-sans leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </div>

                {/* Bottom Action Link */}
                <div className="px-6 pb-6 pt-2">
                  <a
                    href="#contact"
                    className="inline-block text-xs font-bold text-terracotta hover:text-terracotta-deep uppercase tracking-caps transition-colors"
                  >
                    {card.btnText}
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Centered Interactive Pagination Dots - Matches attached image bottom controls */}
        <div className="mt-12 flex justify-center items-center gap-2 select-none">
          {cards.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setActiveSlide(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`transition duration-300 rounded-full cursor-pointer ${
                activeSlide === idx
                  ? 'w-8 h-2.5 bg-brown'
                  : 'w-2.5 h-2.5 bg-cream-deep hover:bg-brown-soft'
              }`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
