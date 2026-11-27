import React, { useRef, useEffect, useState } from 'react';
import { motion, useInView, animate } from 'motion/react';
import { ArrowRight } from 'lucide-react';

interface AboutSectionProps {
  onReadMoreClick?: () => void;
}

interface AnimatedCounterProps {
  value: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
}

function AnimatedCounter({ value, suffix = '', prefix = '', duration = 2.2 }: AnimatedCounterProps) {
  const [displayValue, setDisplayValue] = useState('0');
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-30px' });

  useEffect(() => {
    if (!isInView) return;

    const controls = animate(0, value, {
      duration,
      ease: [0.16, 1, 0.3, 1], // Smooth exponential ease-out curve
      onUpdate(latest) {
        setDisplayValue(Math.round(latest).toLocaleString('en-US'));
      },
    });

    return () => controls.stop();
  }, [isInView, value, duration]);

  return (
    <motion.span
      ref={ref}
      initial={{ opacity: 0.2, y: 8 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="inline-block"
    >
      {prefix}
      {displayValue}
      {suffix}
    </motion.span>
  );
}

export default function AboutSection({ onReadMoreClick }: AboutSectionProps) {
  return (
    <section id="about" className="pt-20 sm:pt-28 pb-28 sm:pb-36 bg-cream-deep overflow-hidden scroll-mt-10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title & Introductory Text Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto"
        >
          {/* Main Headline */}
          <h2 className="font-sans text-4xl sm:text-5xl text-brown font-extrabold tracking-tight mb-8">
            About Us
          </h2>

          {/* Description Paragraphs */}
          <div className="space-y-6 text-brown-soft text-base sm:text-lg leading-relaxed font-normal max-w-3xl mx-auto text-center">
            <p className="leading-relaxed">
              The digital divide is not just a technology gap. It is an opportunity gap. Right now, in<br />
              classrooms across Uganda and Zimbabwe, Children sit shoulder to shoulder in<br />
              overcrowded rooms with no access to a single computer, no library, and no internet<br />
              connection.
            </p>
            <p className="leading-relaxed">
              The consequences ripple across generations: poverty deepens, inequality widens,<br />
              in sub-Saharan Africa. But it does not have to stay that way.
            </p>
          </div>

          {/* Read More Button - SECONDARY (navbar Get In Touch style) */}
          <div className="flex justify-center mt-8 mb-16">
            <button
              onClick={onReadMoreClick}
              className="px-5 py-2.5 text-sm font-bold text-terracotta hover:text-cream border border-terracotta/30 hover:border-terracotta hover:bg-terracotta rounded-xl transition inline-flex items-center gap-2 cursor-pointer group"
            >
              <span>Read More</span>
              <ArrowRight size={16} className="stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>
        </motion.div>

        {/* 3 Metric Cards Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 max-w-5xl mx-auto items-stretch"
        >
          {/* Card 1: £100,000+ raised */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
            className="group bg-cream hover:bg-terracotta border border-cream-deep hover:border-terracotta rounded-[2.25rem] shadow-xs hover:shadow-[0_20px_50px_color-mix(in_srgb,var(--color-terracotta)_30%,transparent)] transition duration-300 flex flex-col min-h-[360px] cursor-pointer"
          >
            <div className="p-6 sm:p-8 flex flex-col justify-center items-center text-center flex-grow">
              <h3 className="font-sans text-5xl sm:text-6xl font-extrabold text-brown group-hover:text-cream mb-5 tracking-tight transition-colors duration-300">
                <AnimatedCounter value={100000} prefix="£" suffix="+" duration={2} />
              </h3>
              <p className="font-sans text-sm sm:text-base text-brown-soft group-hover:text-cream leading-relaxed font-normal max-w-[290px] mx-auto transition-colors duration-300">
                Raised for digital education, in funds and donated IT equipment, to put technology in the hands of the communities we serve.
              </p>
            </div>
          </motion.div>

          {/* Card 2: 85+ teachers */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
            className="group bg-cream hover:bg-terracotta border border-cream-deep hover:border-terracotta rounded-[2.25rem] shadow-xs hover:shadow-[0_20px_50px_color-mix(in_srgb,var(--color-terracotta)_30%,transparent)] transition duration-300 flex flex-col min-h-[360px] cursor-pointer md:translate-y-12"
          >
            <div className="p-6 sm:p-8 flex flex-col justify-center items-center text-center flex-grow">
              <h3 className="font-sans text-5xl sm:text-6xl font-extrabold text-brown group-hover:text-cream mb-5 tracking-tight transition-colors duration-300">
                <AnimatedCounter value={85} suffix="+" duration={1.8} />
              </h3>
              <p className="font-sans text-sm sm:text-base text-brown-soft group-hover:text-cream leading-relaxed font-normal max-w-[290px] mx-auto transition-colors duration-300">
                Teachers trained in digital literacy across Uganda and Zimbabwe, so the skills stay in the classroom long after we leave.
              </p>
            </div>
          </motion.div>

          {/* Card 3: 3 libraries */}
          <motion.div
            whileHover={{ y: -6 }}
            transition={{ duration: 0.2 }}
            className="group bg-cream hover:bg-terracotta border border-cream-deep hover:border-terracotta rounded-[2.25rem] shadow-xs hover:shadow-[0_20px_50px_color-mix(in_srgb,var(--color-terracotta)_30%,transparent)] transition duration-300 flex flex-col min-h-[360px] cursor-pointer"
          >
            <div className="p-6 sm:p-8 flex flex-col justify-center items-center text-center flex-grow">
              <h3 className="font-sans text-5xl sm:text-6xl font-extrabold text-brown group-hover:text-cream mb-5 tracking-tight transition-colors duration-300">
                <AnimatedCounter value={3} duration={1.8} />
              </h3>
              <p className="font-sans text-sm sm:text-base text-brown-soft group-hover:text-cream leading-relaxed font-normal max-w-[290px] mx-auto transition-colors duration-300">
                Community libraries built in rural Uganda since 2021, giving children a quiet place to read, learn and use a computer.
              </p>
            </div>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}


