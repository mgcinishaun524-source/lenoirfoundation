import React from 'react';
import { photos, photoAlt } from '../data/photos';
import { motion } from 'motion/react';

export default function NewsHero() {
  const heroImage = photos.libraryCrowd;

  return (
    <section className="relative min-h-[50svh] sm:min-h-[55svh] flex items-center justify-center bg-brown overflow-hidden pt-24 sm:pt-28">
      
      {/* Background Image with Dark Overlay */}
      <div className="absolute inset-0 z-0 select-none pointer-events-none">
        <img
          src={heroImage}
          alt="Our Latest News and Blogs LeNoir Foundation"
          className="w-full h-full object-cover object-center scale-100 opacity-65 brightness-80"
          referrerPolicy="no-referrer"
          loading="eager"
          fetchpriority="high"
          decoding="async"
          width={1600}
          height={900}
        />
        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-brown/25 via-brown/10 to-brown/40" />
      </div>

      {/* Hero Content Block */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-cream py-12 sm:py-16">
        
        {/* Main Header exactly matching the visual layout of the screenshot */}
        <motion.h1
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-display text-4xl sm:text-5xl md:text-6xl font-black tracking-tight text-cream leading-tight max-w-4xl mx-auto drop-shadow-sm"
        >
          Field Stories, Press &
          <span className="block text-gold-pale">Project Updates</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-6 text-sm sm:text-base md:text-lg text-cream/85 max-w-2xl mx-auto font-sans leading-relaxed font-normal"
        >
          Real dispatches from our solar powered hubs, charity compliance reports, new tech launch announcements, and partner spotlights from Uganda and Zimbabwe.
        </motion.p>
      </div>
      
    </section>
  );
}
