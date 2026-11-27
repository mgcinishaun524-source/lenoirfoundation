import React from 'react';
import { photos, photoAlt } from '../data/photos';
import { motion } from 'motion/react';
import { ShieldCheck, ArrowRight } from 'lucide-react';
import BlogsSection from './BlogsSection';

interface AuthoritySectionProps {
  onPostClick?: (postId: string) => void;
}

export default function AuthoritySection({ onPostClick }: AuthoritySectionProps) {
  return (
    <section id="authority" className="py-20 sm:py-28 bg-cream-deep border-b border-cream-deep scroll-mt-16 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mx-auto text-center mb-10">
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="font-display text-4xl sm:text-5xl md:text-6xl text-brown font-extrabold tracking-tight leading-[1.1] text-center"
          >
            Certified Governance & Strategic Expertise
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-sm sm:text-base md:text-lg text-brown-soft font-sans leading-relaxed max-w-2xl mx-auto font-normal text-center"
          >
            Trust is earned through good governance, Charity Commission registration, safeguarding and long-term partnerships.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="mt-8 flex items-center justify-center gap-3"
          >
            <a
              href="#contact"
              className="px-6 py-2.5 text-sm font-bold rounded-xl shadow-xs transition flex items-center gap-2 bg-terracotta hover:bg-terracotta text-cream cursor-pointer"
            >
              Partner With Us
            </a>
            <a
              href="#about"
              className="px-5 py-2.5 text-sm font-bold text-terracotta hover:text-cream border border-terracotta/30 hover:border-terracotta hover:bg-terracotta rounded-xl transition cursor-pointer"
            >
              View Governance
            </a>
          </motion.div>
        </div>

        {/* 3 Cards Grid Matching Attached Image */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch mb-20">
          
          {/* Card 1: Left Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="rounded-[2rem] overflow-hidden bg-cream-deep min-h-[360px] sm:min-h-[400px] shadow-2xs relative border border-cream-deep group"
          >
            <img
            src={photos.teamSchool}
              alt={photoAlt.teamSchool}
              className="w-full h-full object-cover transition-transform duration-500"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              width={1200}
              height={900}
            />
          </motion.div>

          {/* Card 2: Middle Photo Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.12 }}
            className="rounded-[2rem] overflow-hidden bg-cream-deep min-h-[360px] sm:min-h-[400px] shadow-2xs relative border border-cream-deep group"
          >
            <img
            src={photos.pupilsWriting}
              alt={photoAlt.pupilsWriting}
              className="w-full h-full object-cover transition-transform duration-500"
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              width={1200}
              height={900}
            />
          </motion.div>

          {/* Card 3: Vivid Lime Green Card with Flower Graphic and background image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.24 }}
            className="group text-brown rounded-[2rem] p-8 sm:p-10 flex flex-col justify-between relative overflow-hidden shadow-xs border border-gold min-h-[360px] sm:min-h-[400px]"
          >
            {/* Background image with lime green overlay */}
            <img
              src={photos.teamGarden}
              alt={photoAlt.teamGarden}
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-500"
              loading="lazy"
              decoding="async"
              width={1200}
              height={900}
            />
            <div className="absolute inset-0 bg-gold-pale/92 backdrop-blur-[1px]" />

            {/* LeNoir Logo watermark appearing on hover with high opacity */}
            <div className="absolute top-6 right-6 z-20 pointer-events-none opacity-0 group-hover:opacity-95 transition-opacity duration-300 bg-cream/90 p-2 rounded-xl shadow-sm border border-cream-deep">
              <img
                src="https://www.lenoirfoundation.com/lenoir-logo.png"
                alt="LeNoir Foundation Logo"
                className="h-8 w-auto object-contain"
                referrerPolicy="no-referrer"
                loading="lazy"
                decoding="async"
                width={300}
                height={80}
              />
            </div>

            <div className="relative z-10">
              <h3 className="font-display text-2xl sm:text-3xl font-extrabold leading-snug text-brown mb-4">
                Personalized Mentorship
              </h3>
              <p className="font-sans text-sm text-brown leading-relaxed font-normal">
                One on one sessions with our IT mentors and educational experts. Get practical guidance and long-term support.
              </p>
            </div>

            <div className="pt-6 relative z-10">
              <a
                href="#contact"
                className="px-5 py-2.5 text-sm font-bold text-terracotta hover:text-cream border border-terracotta/30 hover:border-terracotta hover:bg-terracotta rounded-xl transition inline-flex items-center gap-1.5 cursor-pointer"
              >
                <span>Explore more</span>
                <ArrowRight size={12} />
              </a>
            </div>

            {/* White Flower Graphic at bottom right corner */}
            <svg
              aria-hidden="true"
              viewBox="0 0 100 100"
              className="absolute -bottom-4 -right-4 w-40 h-40 text-cream fill-current opacity-95 pointer-events-none z-10"
            >
              <path d="M50 50 C32 15 68 15 50 50 C85 32 85 68 50 50 C68 85 32 85 50 50 C15 68 15 32 50 50 Z" />
            </svg>
          </motion.div>

        </div>

        {/* TypeSpark Flagship Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 relative overflow-hidden rounded-[2rem] bg-brown p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-8 shadow-xl"
        >
          {/* Subtle background texture */}
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_color-mix(in_srgb,var(--color-terracotta)_18%,transparent)_0%,_transparent_60%)] pointer-events-none" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_color-mix(in_srgb,var(--color-terracotta)_10%,transparent)_0%,_transparent_60%)] pointer-events-none" />

          {/* Left: Text */}
          <div className="relative z-10 flex-1">
            <span className="inline-block text-[11px] font-bold uppercase tracking-caps text-terracotta mb-3">
              Our Flagship Initiative
            </span>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-cream leading-tight mb-3">
              TypeSpark: Where Digital Skills Begin
            </h3>
            <p className="text-cream/75 text-sm sm:text-base leading-relaxed max-w-xl font-normal">
              TypeSpark is our free, offline-first typing and digital literacy platform built specifically for students in low-connectivity environments. It powers every LeNoir tech hub across Uganda and Zimbabwe.
            </p>
          </div>

          {/* Right: CTA */}
          <div className="relative z-10 shrink-0">
            <a
              href="https://typespark.fun/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-8 py-4 bg-terracotta hover:bg-terracotta active:scale-95 text-cream font-bold text-sm rounded-xl shadow-lg shadow-terracotta/20 transition"
            >
              Visit TypeSpark
              <ArrowRight size={16} strokeWidth={2.5} />
            </a>
          </div>
        </motion.div>

        {/* Embedded Blogs Section */}
        <div className="pt-12 border-t border-cream-deep">
          <BlogsSection onPostClick={onPostClick} />
        </div>

      </div>
    </section>
  );
}

