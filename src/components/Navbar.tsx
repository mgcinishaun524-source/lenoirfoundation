import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Heart, ChevronDown } from 'lucide-react';
import LeNoirLogo from './LeNoirLogo';

type PageType = 'landing' | 'problem' | 'promise' | 'about' | 'model' | 'impact' | 'authority' | 'news' | 'contact' | 'donate' | 'getintouch' | 'training' | 'ukprogramme';

interface NavbarProps {
  currentPage?: PageType;
  setCurrentPage?: (page: PageType) => void;
}

export default function Navbar({ currentPage = 'landing', setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavItemClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    targetPage: PageType = 'landing'
  ) => {
    e.preventDefault();
    setIsOpen(false);

    if (setCurrentPage) {
      setCurrentPage(targetPage);
    }

    if (targetPage !== 'landing') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setTimeout(() => {
        const targetElement = document.querySelector(href);
        if (targetElement) {
          targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 50);
    }
  };

  return (
    <nav id="keep-app-navbar" className="fixed top-0 left-0 right-0 bg-cream border-b border-cream-deep z-50 shadow-xs">
      {/* Decorative top red accent ribbon matching screenshot */}
      <div className="h-1.5 bg-terracotta-deep w-full block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          
          {/* Brand Logo */}
          <a href="#home" onClick={(e) => handleNavItemClick(e, '#home')} className="cursor-pointer">
            <LeNoirLogo />
          </a>

          {/* Navigation Links matched to screenshot */}
          <div className="hidden lg:flex items-center gap-6 xl:gap-8">
            <a
              href="#home"
              onClick={(e) => handleNavItemClick(e, '#home')}
              className={`font-sans text-sm font-bold transition-colors py-2 ${
                currentPage === 'landing' ? 'text-terracotta' : 'text-brown hover:text-terracotta'
              }`}
            >
              Home
            </a>
            
            {/* Who We Are dropdown replica */}
            <div className="relative group cursor-pointer py-2">
              <span className={`font-sans text-sm font-bold transition-colors flex items-center gap-1 ${
                currentPage === 'about' ? 'text-terracotta' : 'text-brown group-hover:text-terracotta'
              }`}>
                Who We Are <ChevronDown size={14} className="text-brown-soft group-hover:text-terracotta transition-transform group-hover:rotate-180" />
              </span>
              <div className="absolute top-full left-0 mt-1 w-48 bg-cream border border-cream-deep rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200">
                <a 
                  href="#about" 
                  onClick={(e) => handleNavItemClick(e, '#about', 'about')} 
                  className="block px-4 py-2.5 text-xs font-semibold text-brown-mid hover:bg-cream-deep hover:text-terracotta rounded-xl"
                >
                  About Us
                </a>
              </div>
            </div>

            {/* What We Do dropdown replica */}
            <div className="relative group cursor-pointer py-2">
              <span className={`font-sans text-sm font-bold transition-colors flex items-center gap-1 ${
                ['problem', 'promise', 'model', 'impact', 'authority'].includes(currentPage) ? 'text-terracotta' : 'text-brown group-hover:text-terracotta'
              }`}>
                Our Model <ChevronDown size={14} className="text-brown-soft group-hover:text-terracotta transition-transform group-hover:rotate-180" />
              </span>
              <div className="absolute top-full left-0 mt-1 w-56 bg-cream border border-cream-deep rounded-xl shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition duration-200">
                <a 
                  href="#problem" 
                  onClick={(e) => handleNavItemClick(e, '#problem', 'problem')} 
                  className={`block px-4 py-2.5 text-xs font-semibold hover:bg-cream-deep hover:text-terracotta rounded-t-xl ${currentPage === 'problem' ? 'text-terracotta bg-cream-deep/50' : 'text-brown-mid'}`}
                >
                  1. The Problem
                </a>
                <a 
                  href="#promise" 
                  onClick={(e) => handleNavItemClick(e, '#promise', 'promise')} 
                  className={`block px-4 py-2.5 text-xs font-semibold hover:bg-cream-deep hover:text-terracotta ${currentPage === 'promise' ? 'text-terracotta bg-cream-deep/50' : 'text-brown-mid'}`}
                >
                  2. Our Promise
                </a>
                <a 
                  href="#model" 
                  onClick={(e) => handleNavItemClick(e, '#model', 'model')} 
                  className={`block px-4 py-2.5 text-xs font-semibold hover:bg-cream-deep hover:text-terracotta ${currentPage === 'model' ? 'text-terracotta bg-cream-deep/50' : 'text-brown-mid'}`}
                >
                  3. Operational Model
                </a>
                <a 
                  href="#impact" 
                  onClick={(e) => handleNavItemClick(e, '#impact', 'impact')} 
                  className={`block px-4 py-2.5 text-xs font-semibold hover:bg-cream-deep hover:text-terracotta ${currentPage === 'impact' ? 'text-terracotta bg-cream-deep/50' : 'text-brown-mid'}`}
                >
                  4. Real Impact
                </a>
                <a 
                  href="#authority" 
                  onClick={(e) => handleNavItemClick(e, '#authority', 'authority')} 
                  className={`block px-4 py-2.5 text-xs font-semibold hover:bg-cream-deep hover:text-terracotta ${currentPage === 'authority' ? 'text-terracotta bg-cream-deep/50' : 'text-brown-mid'}`}
                >
                  5. Authority & Trust
                </a>
                <a 
                  href="#training" 
                  onClick={(e) => handleNavItemClick(e, '#training', 'training')} 
                  className={`block px-4 py-2.5 text-xs font-semibold hover:bg-cream-deep hover:text-terracotta rounded-b-xl ${currentPage === 'training' ? 'text-terracotta bg-cream-deep/50' : 'text-brown-mid'}`}
                >
                  Digital Literacy Training
                </a>
              </div>
            </div>

            {/* UK Programme Link */}
            <a
              href="#ukprogramme"
              onClick={(e) => handleNavItemClick(e, '#ukprogramme', 'ukprogramme')}
              className={`font-sans text-sm font-bold transition-colors py-2 ${
                currentPage === 'ukprogramme' ? 'text-terracotta' : 'text-brown hover:text-terracotta'
              }`}
            >
              UK Programme
            </a>

            {/* Volunteer Link - No dropdown */}
            <a
              href="#contact"
              onClick={(e) => handleNavItemClick(e, '#contact', 'contact')}
              className={`font-sans text-sm font-bold transition-colors py-2 ${
                currentPage === 'contact' ? 'text-terracotta' : 'text-brown hover:text-terracotta'
              }`}
            >
              Volunteer
            </a>

          </div>

          {/* Action Buttons precisely matching the header elements */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Outline Beige/Orange button: Get In Touch */}
            <a
              href="#getintouch"
              onClick={(e) => handleNavItemClick(e, '#getintouch', 'getintouch')}
              className="px-5 py-2.5 text-sm font-bold text-terracotta hover:text-cream border border-terracotta/30 hover:border-terracotta hover:bg-terracotta rounded-xl transition"
            >
              Get In Touch
            </a>
            
            {/* Solid Custom Orange button with circular hand/heart icon embed */}
            <a
              href="#donate"
              onClick={(e) => handleNavItemClick(e, '#donate', 'donate')}
              className={`px-6 py-2.5 text-sm font-bold rounded-xl shadow-xs transition flex items-center gap-2 ${
                currentPage === 'donate' 
                  ? 'bg-terracotta text-cream shadow-terracotta/10' 
                  : 'bg-terracotta hover:bg-terracotta text-cream'
              }`}
            >
              Donate Now
              <div className="w-5 h-5 rounded-full bg-cream flex items-center justify-center text-terracotta shrink-0">
                <Heart size={10} className="fill-current stroke-[3]" />
              </div>
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-brown-soft hover:text-terracotta transition-colors cursor-pointer"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-cream border-t border-cream shadow-lg"
          >
            <div className="px-4 pt-3 pb-6 space-y-2">
              <a href="#home" onClick={(e) => handleNavItemClick(e, '#home', 'landing')} className="block px-3 py-1.5 text-sm font-bold text-brown rounded-lg">Home</a>
              <div className="pl-3 border-l-2 border-terracotta/20 space-y-1 my-1">
                <a href="#problem" onClick={(e) => handleNavItemClick(e, '#problem', 'problem')} className="block px-2 py-1 text-xs font-semibold text-brown-soft hover:text-terracotta">1. The Problem</a>
                <a href="#promise" onClick={(e) => handleNavItemClick(e, '#promise', 'promise')} className="block px-2 py-1 text-xs font-semibold text-brown-soft hover:text-terracotta">2. Our Promise</a>
                <a href="#model" onClick={(e) => handleNavItemClick(e, '#model', 'model')} className="block px-2 py-1 text-xs font-semibold text-brown-soft hover:text-terracotta">3. Operational Model</a>
                <a href="#impact" onClick={(e) => handleNavItemClick(e, '#impact', 'impact')} className="block px-2 py-1 text-xs font-semibold text-brown-soft hover:text-terracotta">4. Real Impact</a>
                <a href="#authority" onClick={(e) => handleNavItemClick(e, '#authority', 'authority')} className="block px-2 py-1 text-xs font-semibold text-brown-soft hover:text-terracotta">5. Authority & Trust</a>
                <a href="#training" onClick={(e) => handleNavItemClick(e, '#training', 'training')} className={`block px-2 py-1 text-xs font-semibold hover:text-terracotta ${currentPage === 'training' ? 'text-terracotta' : 'text-brown-soft'}`}>Digital Literacy Training</a>
              </div>
              <a href="#ukprogramme" onClick={(e) => handleNavItemClick(e, '#ukprogramme', 'ukprogramme')} className={`block px-3 py-1.5 text-sm font-bold rounded-lg ${currentPage === 'ukprogramme' ? 'text-terracotta' : 'text-brown'}`}>UK Programme</a>
              <a href="#blogs" onClick={(e) => handleNavItemClick(e, '#blogs', 'news')} className="block px-3 py-1.5 text-sm font-bold text-brown rounded-lg">Blogs & Updates</a>
              
              <div className="pt-4 border-t border-cream-deep flex flex-col gap-3">
                <a
                  href="#getintouch"
                  onClick={(e) => handleNavItemClick(e, '#getintouch', 'getintouch')}
                  className="w-full text-center py-2.5 text-sm font-semibold text-terracotta border border-terracotta/30 rounded-xl"
                >
                  Get In Touch
                </a>
                <a
                  href="#donate"
                  onClick={(e) => handleNavItemClick(e, '#donate', 'donate')}
                  className={`w-full text-center py-2.5 text-sm font-semibold text-cream rounded-xl shadow-xs flex items-center justify-center gap-2 ${
                    currentPage === 'donate' ? 'bg-terracotta' : 'bg-terracotta'
                  }`}
                >
                  <span>Donate Now</span>
                  <div className="w-4 h-4 rounded-full bg-cream flex items-center justify-center text-terracotta shrink-0">
                    <Heart size={8} className="fill-current stroke-[3]" />
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
