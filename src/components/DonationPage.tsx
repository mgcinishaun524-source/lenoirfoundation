import React, { useEffect } from 'react';
import { photos } from '../data/photos';
import { motion } from 'motion/react';
import DonationBreakdown from './DonationBreakdown';
import { safeMailto, siteContactEmail } from '../lib/security';

// Donorbox campaign embedded on this page. Change the slug here if the campaign changes.
const DONORBOX_CAMPAIGN = 'the-tribe';
const DONORBOX_SCRIPT = 'https://donorbox.org/widget.js';

export default function DonationPage() {
  // Load the Donorbox widget script once
  useEffect(() => {
    if (document.querySelector(`script[src="${DONORBOX_SCRIPT}"]`)) return;
    const script = document.createElement('script');
    script.src = DONORBOX_SCRIPT;
    script.setAttribute('paypalExpress', 'true');
    script.async = true;
    document.body.appendChild(script);
  }, []);

  return (
    <div className="bg-cream-deep min-h-svh font-sans">
      {/* Hero Section with Background Image */}
      <section className="relative min-h-[50svh] sm:min-h-[60svh] flex items-center justify-center bg-brown overflow-hidden pt-24 sm:pt-28 pb-16">
        <div className="absolute inset-0 z-0 select-none pointer-events-none">
          <img
            src={photos.libraryOpening}
            alt="Donate to empower digital futures"
            className="w-full h-full object-cover object-center opacity-55 brightness-70"
            loading="eager"
            fetchpriority="high"
            decoding="async"
            width={1600}
            height={900}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-brown/35 via-brown/10 to-brown/55" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black text-cream tracking-tight mb-6 leading-[1.1]">
              Fund a library. <span className="text-gold-pale">Teach a skill.</span>
            </h1>

            <p className="font-sans text-base sm:text-xl text-cream-deep font-normal max-w-3xl mx-auto leading-relaxed">
              Every gift puts technology and digital skills within reach of someone who's been shut out. Your gift goes to work in the communities we serve.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Donation form (Donorbox) */}
      <div className="py-10 sm:py-16 bg-cream-deep">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 bg-cream rounded-[2rem] border border-cream-deep/80 p-4 sm:p-8 flex justify-center min-h-[640px]">
              <iframe
                src={`https://donorbox.org/embed/${DONORBOX_CAMPAIGN}`}
                name="donorbox"
                title="Donate to LeNoir Foundation"
                allow="payment"
                allowpaymentrequest="allowpaymentrequest"
                seamless
                scrolling="no"
                height="900"
                width="100%"
                className="w-full max-w-[500px] min-w-[250px] border-0"
                style={{ maxHeight: 'none' }}
              />
            </div>

            <div className="lg:col-span-5 space-y-6">
                {/* Board Trust Card */}
                <div className="bg-brown rounded-[2rem] text-cream p-6 sm:p-8 relative overflow-hidden shadow-lg">
                  {/* Floating transparent gradient accent */}
                  <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-terracotta/15 blur-xl pointer-events-none" />
                  
                  <h3 className="font-display text-xl sm:text-2xl font-black tracking-tight mb-4">
                    Our Stewardship Guarantee
                  </h3>
                  
                  <p className="text-cream-deep text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    LeNoir Foundation runs on volunteers and a small admin team, so your gift goes into libraries and digital skills training.
                  </p>

                  <div className="grid grid-cols-2 gap-4 pt-4 border-t border-brown-mid/60 font-sans text-xs">
                    <div>
                      <span className="text-gold-pale font-bold block">Commission Registered</span>
                      <span className="text-cream font-extrabold mt-1 block">Reg No. 1197474</span>
                    </div>
                    <div>
                      <span className="text-gold-pale font-bold block">Questions</span>
                      <span className="text-cream font-extrabold mt-1 block break-all">info@lenoirfoundation.com</span>
                    </div>
                  </div>
                </div>

                <div className="bg-cream rounded-[2rem] border border-cream-deep/80 p-6 sm:p-8">
                  <h3 className="font-display text-lg text-brown mb-4">Donation FAQs</h3>
                  <div className="space-y-4">
                    <div className="text-xs sm:text-sm">
                      <span className="font-bold text-brown block">Is LeNoir a registered charity?</span>
                      <p className="text-brown-soft mt-1 leading-relaxed">
                        Yes. LeNoir Foundation is registered with the Charity Commission for England and Wales, number 1197474.
                      </p>
                    </div>
                    <div className="text-xs sm:text-sm border-t border-cream-deep pt-3">
                      <span className="font-bold text-brown block">Who handles my payment?</span>
                      <p className="text-brown-soft mt-1 leading-relaxed">
                        Donorbox, our donation platform. Your card details go straight to its payment processors and never reach us.
                      </p>
                    </div>
                    <div className="text-xs sm:text-sm border-t border-cream-deep pt-3">
                      <span className="font-bold text-brown block">Can I change or cancel a monthly gift?</span>
                      <p className="text-brown-soft mt-1 leading-relaxed">
                        Yes, at any time. Use the link in your Donorbox receipt, or email <a href={safeMailto(siteContactEmail)} className="text-terracotta font-bold">{siteContactEmail}</a> and we'll sort it for you.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

      <DonationBreakdown />
    </div>
  );
}
