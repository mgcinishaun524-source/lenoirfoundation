import React, { useState } from 'react';
import { photos, photoAlt } from '../data/photos';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Heart, 
  DollarSign, 
  Gift, 
  ShieldCheck, 
  Check, 
  Loader2, 
  CreditCard, 
  Lock, 
  ArrowRight,
  Info
} from 'lucide-react';
import { sanitizeHeaderString, sanitizePlainText, safeMailto, siteContactEmail } from '../lib/security';

export default function DonationPage() {
  const [frequency, setFrequency] = useState<'once' | 'monthly'>('monthly');
  const [selectedAmount, setSelectedAmount] = useState<number | 'custom'>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    paymentMethod: 'card'
  });
  const [donateState, setDonateState] = useState<'idle' | 'processing' | 'success'>('idle');

  const presetAmounts = [15, 30, 50, 100, 250];

  const getActiveAmount = (): number => {
    if (selectedAmount === 'custom') {
      const parsed = parseFloat(customAmount);
      return isNaN(parsed) || parsed <= 0 ? 0 : parsed;
    }
    return selectedAmount;
  };

  const currentAmount = getActiveAmount();

  const handlePresetSelect = (amount: number) => {
    setSelectedAmount(amount);
    setCustomAmount('');
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value.replace(/[^0-9.]/g, '');
    setCustomAmount(val);
    setSelectedAmount('custom');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanName = sanitizeHeaderString(formData.name, 80);
    const cleanEmail = sanitizeHeaderString(formData.email, 120);
    const cleanPhone = sanitizeHeaderString(formData.phone, 30);
    if (cleanName && cleanEmail && currentAmount > 0) {
      setFormData((prev) => ({
        ...prev,
        name: cleanName,
        email: cleanEmail,
        phone: cleanPhone,
      }));
      // Online payments are not live yet: send the pledge to the charity by email instead of faking a transaction
      const subject = `Donation pledge: £${currentAmount}${frequency === 'monthly' ? ' a month' : ''}`;
      const body = `Name: ${cleanName}\nEmail: ${cleanEmail}\nPhone: ${cleanPhone || 'not given'}\nAmount: £${currentAmount}${frequency === 'monthly' ? ' a month' : ' (one-off)'}\nPreferred payment: ${formData.paymentMethod === 'paypal' ? 'PayPal' : 'Card'}\n\nPlease send me details of how to complete my gift.`;
      window.location.href = `${safeMailto(siteContactEmail)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setDonateState('success');
    }
  };

  const currentPageIsValid = () => {
    return sanitizeHeaderString(formData.name, 80).trim() && sanitizeHeaderString(formData.email, 120).trim() && currentAmount > 0;
  };

  const getImpactMessage = (amount: number) => {
    if (amount <= 20) {
      return "Provides educational computer textbooks for 5 students in rural hubs.";
    } else if (amount <= 50) {
      return "Covers basic digital skills curriculum resources and mentoring sessions.";
    } else if (amount <= 100) {
      return "Powers our off grid server hubs connecting 15 marginilized children online.";
    } else if (amount <= 250) {
      return "Funds high performance laptop parts for collaborative E Labs classrooms.";
    } else {
      return "Enables full community digital center installation and localized maintenance of tools.";
    }
  };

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
              Donate equipment, or <span className="text-gold-pale">fund a library</span>
            </h1>

            <p className="font-sans text-base sm:text-xl text-cream-deep font-normal max-w-3xl mx-auto leading-relaxed">
              Every gift puts technology and digital skills within reach of someone who's been shut out. Money, laptops and corporate sponsorship all go to work in the communities we serve.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Donation Form Section */}
      <div className="py-10 sm:py-16 bg-cream-deep">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Success State Screen */}
        <AnimatePresence mode="wait">
          {donateState === 'success' ? (
            <motion.div 
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-cream rounded-[2rem] border border-cream-deep shadow-xl p-8 sm:p-12 text-center max-w-xl mx-auto"
            >
              <div className="w-20 h-20 bg-cream-deep text-terracotta rounded-full flex items-center justify-center mx-auto mb-6">
                <Check size={40} className="stroke-[3]" />
              </div>
              
              <h2 className="font-display text-2xl sm:text-3xl font-black text-brown tracking-tight">
                Thank You, {formData.name}!
              </h2>
              
              <p className="mt-4 text-brown-soft text-sm sm:text-base leading-relaxed leading-normal px-2">
                Your email app should now be open with your pledge of <span className="font-bold text-brown">£{currentAmount} {frequency === 'monthly' ? '/ month' : ''}</span>. Send it and we'll reply with how to complete your gift. Nothing has been charged.
              </p>

              {/* Gift Receipt Card */}
              <div className="my-8 p-6 bg-cream rounded-2xl text-left border border-cream-deep text-xs sm:text-sm font-sans space-y-3">
                <div className="flex justify-between border-b border-cream-deep/60 pb-2">
                  <span className="text-brown-soft">Status</span>
                  <span className="font-bold text-brown">Pledge ready to send by email</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brown-soft">Charity Registry No.</span>
                  <span className="text-brown font-semibold">1197474 (England & Wales)</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-brown-soft">Email Recipient</span>
                  <span className="text-brown font-semibold break-all">{formData.email}</span>
                </div>
              </div>

              <button
                onClick={() => {
                  setDonateState('idle');
                  setFormData({ name: '', email: '', phone: '', paymentMethod: 'card' });
                  setSelectedAmount(50);
                }}
                className="w-full sm:w-auto px-8 py-3 bg-terracotta hover:bg-terracotta text-cream font-bold rounded-xl transition shadow-md shadow-terracotta/10 hover:shadow-terracotta/20"
              >
                Make Another Gift
              </button>
            </motion.div>
          ) : (
            /* Main Form UI Container Grid */
            <motion.div 
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              
              {/* Left Column: Interactive Widget */}
              <div className="lg:col-span-7 bg-cream rounded-[2rem] border border-cream-deep/80 shadow-xs p-6 sm:p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  {/* Frequency Toggle Button */}
                  <div>
                    <label className="block text-xs font-bold text-brown uppercase tracking-caps mb-3">
                      Gift Frequency
                    </label>
                    <div className="grid grid-cols-2 gap-2 bg-cream-deep p-1.5 rounded-2xl">
                      <button
                        type="button"
                        onClick={() => setFrequency('once')}
                        className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center justify-center ${
                          frequency === 'once' 
                            ? 'bg-cream text-terracotta shadow-sm' 
                            : 'text-brown-soft hover:text-brown'
                        }`}
                      >
                        Give Once
                      </button>
                      <button
                        type="button"
                        onClick={() => setFrequency('monthly')}
                        className={`py-2 rounded-xl text-xs sm:text-sm font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                          frequency === 'monthly' 
                            ? 'bg-cream text-terracotta shadow-sm' 
                            : 'text-brown-soft hover:text-brown'
                        }`}
                      >
                        <span>Give Monthly</span>
                        <Heart size={14} className="fill-current text-terracotta shrink-0" />
                      </button>
                    </div>
                  </div>

                  {/* Amount Grid Selection */}
                  <div>
                    <label className="block text-xs font-bold text-brown uppercase tracking-caps mb-3">
                      Select Amount (GBP)
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                      {presetAmounts.map((amount) => (
                        <button
                          key={amount}
                          type="button"
                          onClick={() => handlePresetSelect(amount)}
                          className={`py-3 px-1 rounded-xl text-sm font-extrabold transition border cursor-pointer ${
                            selectedAmount === amount
                              ? 'bg-terracotta border-terracotta text-cream shadow-xs'
                              : 'bg-cream border-cream-deep hover:border-brown-soft text-brown'
                          }`}
                        >
                          £{amount}
                        </button>
                      ))}
                      
                      {/* Other Amount indicator selection */}
                      <button
                        type="button"
                        onClick={() => setSelectedAmount('custom')}
                        className={`py-3 px-1 rounded-xl text-xs sm:text-sm font-bold transition border cursor-pointer col-span-3 sm:col-span-1 ${
                          selectedAmount === 'custom'
                            ? 'bg-terracotta border-terracotta text-cream'
                            : 'bg-cream border-cream-deep hover:border-brown-soft text-brown'
                        }`}
                      >
                        Custom
                      </button>
                    </div>

                    {/* Custom Input drawer animate */}
                    <AnimatePresence>
                      {selectedAmount === 'custom' && (
                        <motion.div
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: 'auto' }}
                          exit={{ opacity: 0, height: 0 }}
                          className="mt-3 overflow-hidden"
                        >
                          <div className="relative rounded-xl border border-cream-deep/90 shadow-2xs overflow-hidden">
                            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-brown-soft font-extrabold text-sm sm:text-base">
                              £
                            </span>
                            <input
                              type="text"
                              value={customAmount}
                              onChange={handleCustomChange}
                              placeholder="Enter customized amount"
                              className="w-full pl-8 pr-4 py-3 bg-cream/50 text-brown text-sm sm:text-base font-bold focus:outline-none"
                              required
                            />
                            <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-1">
                              <span className="text-[10px] font-bold text-brown-soft">GBP</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Realtime Impact Preview Box */}
                  <motion.div 
                    layout
                    className="p-4 rounded-xl bg-cream-deep border border-cream-deep/60 text-xs sm:text-sm text-terracotta-deep flex items-start gap-3"
                  >
                    <Gift size={18} className="text-terracotta shrink-0 mt-0.5" />
                    <div>
                      <span className="font-extrabold text-terracotta block">Impact of Your Gift:</span>
                      <p className="mt-0.5 text-brown-soft leading-relaxed font-normal">
                        {getImpactMessage(currentAmount)}
                      </p>
                    </div>
                  </motion.div>

                  {/* Donor personal details segment */}
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold text-brown uppercase tracking-caps block border-b border-cream-deep pb-2">
                      Donor Information
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs text-brown-soft font-bold mb-1.5">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-cream-deep bg-cream/50 text-brown text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-terracotta focus:border-terracotta"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-xs text-brown-soft font-bold mb-1.5">
                          Email Address *
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-4 py-2.5 rounded-xl border border-cream-deep bg-cream/50 text-brown text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-terracotta focus:border-terracotta"
                          required
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs text-brown-soft font-bold mb-1.5">
                        Phone Number <span className="text-brown-soft font-normal">(Optional)</span>
                      </label>
                      <input
                        type="text"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+44 7123 456789"
                        className="w-full px-4 py-2.5 rounded-xl border border-cream-deep bg-cream/50 text-brown text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-terracotta focus:border-terracotta"
                      />
                    </div>
                  </div>

                  {/* Payment Method Selector */}
                  <div className="space-y-3">
                    <label className="block text-xs font-bold text-brown uppercase tracking-caps mb-2">
                      Payment Method
                    </label>

                    <div className="grid grid-cols-2 gap-3">
                      <label className="border border-cream-deep rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-cream/60 py-2.5">
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="payment"
                            value="card"
                            checked={formData.paymentMethod === 'card'}
                            onChange={() => setFormData({ ...formData, paymentMethod: 'card' })}
                            className="accent-terracotta scale-110"
                          />
                          <span className="text-xs sm:text-sm font-bold text-brown-mid flex items-center gap-1.5">
                            <CreditCard size={15} /> Card
                          </span>
                        </div>
                        <div className="flex gap-1 text-[10px] text-cream-deep font-bold font-mono">
                          <span>VISA</span>
                          <span>MC</span>
                        </div>
                      </label>

                      <label className="border border-cream-deep rounded-xl p-3 flex items-center justify-between cursor-pointer hover:bg-cream/60 py-2.5">
                        <div className="flex items-center gap-2">
                          <input
                            type="radio"
                            name="payment"
                            value="paypal"
                            checked={formData.paymentMethod === 'paypal'}
                            onChange={() => setFormData({ ...formData, paymentMethod: 'paypal' })}
                            className="accent-terracotta scale-110"
                          />
                          <span className="text-xs sm:text-sm font-bold text-brown-mid">
                            PayPal
                          </span>
                        </div>
                        <span className="text-[10px] text-terracotta font-bold italic">PP</span>
                      </label>
                    </div>
                  </div>

                  {/* Final Submit Action Trigger */}
                  <button
                    type="submit"
                    disabled={donateState === 'processing' || !currentPageIsValid()}
                    className="w-full block py-3.5 bg-terracotta hover:bg-terracotta disabled:bg-cream-deep text-cream font-extrabold text-sm sm:text-base tracking-tight rounded-xl transition shadow-md shadow-terracotta/10 cursor-pointer text-center"
                  >
                    {donateState === 'processing' ? (
                      <span className="flex items-center justify-center gap-1.5">
                        <Loader2 className="animate-spin" size={18} />
                        Opening email...
                      </span>
                    ) : (
                      <span className="flex items-center justify-center gap-1.5">
                        <Lock size={15} aria-hidden="true" /> Pledge £{currentAmount} {frequency === 'monthly' ? '/ month' : ''}
                      </span>
                    )}
                  </button>

                  <div className="flex items-center justify-center gap-2 text-[10px] sm:text-xs text-brown-soft font-medium">
                    <ShieldCheck size={14} className="text-terracotta" />
                    <span>We'll reply by email with how to complete your gift. Nothing is charged here.</span>
                  </div>

                </form>
              </div>

              {/* Right Column: Key details, trust builders, and FAQs */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Board Trust Card */}
                <div className="bg-brown rounded-[2rem] text-cream p-6 sm:p-8 relative overflow-hidden shadow-lg">
                  {/* Floating transparent gradient accent */}
                  <div className="absolute -top-12 -right-12 w-48 h-48 rounded-full bg-terracotta/15 blur-xl pointer-events-none" />
                  
                  <h3 className="font-display text-xl sm:text-2xl font-black tracking-tight mb-4">
                    Our Stewardship Guarantee
                  </h3>
                  
                  <p className="text-cream-deep text-xs sm:text-sm leading-relaxed mb-6 font-normal">
                    LeNoir Foundation runs on volunteers and a small admin team, so your gift goes into libraries, IT equipment and digital skills training.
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

                {/* Frequently Asked Questions Mini Section */}
                <div className="bg-cream rounded-[2rem] border border-cream-deep/80 shadow-3xs p-6 sm:p-8">
                  <h3 className="font-display text-lg font-extrabold text-brown mb-4">
                    Donation FAQs
                  </h3>

                  <div className="space-y-4">
                    <div className="text-xs sm:text-sm">
                      <span className="font-extrabold text-brown block">Is LeNoir a registered charity?</span>
                      <p className="text-brown-soft mt-1 font-normal leading-relaxed">
                        Yes, LeNoir Foundation is a fully registered charity with the UK Charity Commission (ID: 1197474).
                      </p>
                    </div>

                    <div className="text-xs sm:text-sm border-t border-cream-deep pt-3">
                      <span className="font-extrabold text-brown block">Can I change or cancel my recurring gift?</span>
                      <p className="text-brown-soft mt-1 font-normal leading-relaxed">
                        Absolutely. Any regular monthly contribution can be easily stopped or updated at any point by emailing our support team at <a href={safeMailto(siteContactEmail)} className="text-terracotta font-bold">{siteContactEmail}</a>.
                      </p>
                    </div>

                    <div className="text-xs sm:text-sm border-t border-cream-deep pt-3">
                      <span className="font-extrabold text-brown block">Do you take card details on this page?</span>
                      <p className="text-brown-soft mt-1 font-normal leading-relaxed">
                        This page never asks for card details. Once you send your pledge, we reply by email with how to complete your gift.
                      </p>
                    </div>
                  </div>
                </div>

              </div>

            </motion.div>
          )}
        </AnimatePresence>
        
        </div>
      </div>
    </div>
  );
}
