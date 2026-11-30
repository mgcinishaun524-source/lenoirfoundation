import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Heart, ChevronDown } from 'lucide-react';
import LeNoirLogo from './LeNoirLogo';
import { PAGE_PATHS, type PageType } from '../lib/pages';

interface NavbarProps {
  currentPage?: PageType;
  setCurrentPage?: (page: PageType) => void;
}

// Main menu: five places plus one action (Donate). UK Programme holds the East London Hub.
const LINKS: { page: PageType; label: string; children?: { page: PageType; label: string }[] }[] = [
  { page: 'landing', label: 'Home' },
  { page: 'about', label: 'About' },
  {
    page: 'ukprogramme',
    label: 'UK Programme',
    children: [
      { page: 'ukprogramme', label: 'UK Programme' },
      { page: 'training', label: 'East London Hub' },
    ],
  },
  { page: 'news', label: 'Stories' },
  { page: 'contact', label: 'Contact' },
];

export default function Navbar({ currentPage = 'landing', setCurrentPage }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);

  const go = (e: React.MouseEvent, page: PageType) => {
    e.preventDefault();
    setIsOpen(false);
    setCurrentPage?.(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isActive = (l: (typeof LINKS)[number]) =>
    currentPage === l.page || !!l.children?.some((c) => c.page === currentPage);

  return (
    <nav id="keep-app-navbar" className="site-nav fixed top-0 left-0 right-0 z-50 border-b border-brown/10" aria-label="Main">
      <div className="h-1.5 bg-terracotta-deep w-full block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 sm:h-20">
          <a href="/" onClick={(e) => go(e, 'landing')} className="cursor-pointer" aria-label="LeNoir Foundation home">
            <LeNoirLogo />
          </a>

          <ul className="hidden lg:flex items-center gap-7">
            {LINKS.map((l) =>
              l.children ? (
                <li key={l.label} className="relative group">
                  <a
                    href={PAGE_PATHS[l.page]}
                    onClick={(e) => go(e, l.page)}
                    aria-haspopup="true"
                    className={`flex items-center gap-1 text-sm font-semibold py-2 transition-colors ${isActive(l) ? 'text-terracotta' : 'text-brown hover:text-terracotta'}`}
                  >
                    {l.label} <ChevronDown size={14} aria-hidden="true" />
                  </a>
                  <ul className="absolute left-0 top-full pt-2 w-52 invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity">
                    <li className="bg-cream border border-brown/10 rounded-xl shadow-lg overflow-hidden">
                      {l.children.map((c) => (
                        <a
                          key={c.page}
                          href={PAGE_PATHS[c.page]}
                          onClick={(e) => go(e, c.page)}
                          className={`block px-4 py-2.5 text-sm font-semibold hover:bg-cream-deep ${currentPage === c.page ? 'text-terracotta' : 'text-brown'}`}
                        >
                          {c.label}
                        </a>
                      ))}
                    </li>
                  </ul>
                </li>
              ) : (
                <li key={l.label}>
                  <a
                    href={PAGE_PATHS[l.page]}
                    onClick={(e) => go(e, l.page)}
                    aria-current={currentPage === l.page ? 'page' : undefined}
                    className={`text-sm font-semibold py-2 transition-colors ${isActive(l) ? 'text-terracotta' : 'text-brown hover:text-terracotta'}`}
                  >
                    {l.label}
                  </a>
                </li>
              ),
            )}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={PAGE_PATHS.donate}
              onClick={(e) => go(e, 'donate')}
              className="hidden sm:inline-flex items-center gap-2 px-5 py-2.5 bg-terracotta hover:bg-terracotta-deep text-cream text-sm font-bold rounded-xl transition-colors"
            >
              Donate <Heart size={15} aria-hidden="true" />
            </a>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-brown cursor-pointer"
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
            >
              {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="lg:hidden bg-cream border-t border-brown/10 shadow-lg"
          >
            <ul className="px-4 py-4 space-y-1">
              {LINKS.flatMap((l) => (l.children ? l.children : [l])).map((l) => (
                <li key={l.label}>
                  <a
                    href={PAGE_PATHS[l.page]}
                    onClick={(e) => go(e, l.page)}
                    className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${currentPage === l.page ? 'text-terracotta bg-cream-deep' : 'text-brown'}`}
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <li className="pt-3">
                <a
                  href={PAGE_PATHS.donate}
                  onClick={(e) => go(e, 'donate')}
                  className="flex items-center justify-center gap-2 px-5 py-3 bg-terracotta text-cream font-bold rounded-xl"
                >
                  Donate <Heart size={16} aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
