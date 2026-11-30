import React from 'react';
import { ArrowRight, BookOpen, Heart, Monitor, ShieldCheck, Users, Wifi } from 'lucide-react';
import ContactSection from './ContactSection';

// Training page: the LeNoir Foundation Hub in Newham, East London, and nothing else.
// Only confirmed facts belong here. No photos until we have real ones from the hub.

interface DigitalLiteracyPageProps {
  onDonateClick: () => void;
  onContactClick: () => void;
}

const facts = [
  { stat: '12+', label: 'digital skills modules' },
  { stat: 'Free', label: 'mobile data SIMs through the National Databank' },
  { stat: 'Newham', label: 'our hub venue in East London' },
];

const learning = [
  { icon: Monitor, title: 'Getting started', desc: 'Using a device from the very beginning: the mouse, the keyboard and finding your way around.' },
  { icon: ShieldCheck, title: 'Staying safe and connected', desc: 'Email, video calls and messaging, and how to spot scams and keep your details safe.' },
  { icon: BookOpen, title: 'Everyday life online', desc: 'Managing money online, looking after your health online, and the services most people now reach on the web.' },
];

const ways = [
  {
    icon: Users,
    title: 'Refer someone',
    desc: 'Work at a refugee centre or support someone who needs these skills? Tell us and we will save them a place.',
    cta: 'Refer someone',
    primary: true,
  },
  {
    icon: ShieldCheck,
    title: 'Volunteer',
    desc: 'Sit beside a learner while they work through a module. Every volunteer is DBS-checked before they start.',
    cta: 'Volunteer with us',
    primary: false,
  },
  {
    icon: Heart,
    title: 'Support the hub',
    desc: 'Your gift helps us run sessions and keep learners connected.',
    cta: 'Donate',
    primary: false,
    donate: true,
  },
];

export default function DigitalLiteracyPage({ onDonateClick, onContactClick }: DigitalLiteracyPageProps) {
  return (
    <div className="bg-cream text-brown font-sans">
      {/* Hero */}
      <section className="pt-32 pb-20 sm:pt-40 sm:pb-28 bg-cream-deep">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <p className="mb-5 text-xs font-bold uppercase tracking-caps text-terracotta">LeNoir Foundation Hub, Newham</p>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl leading-[1.04] text-brown">
              Digital skills for a fresh start.
            </h1>
            <p className="mt-6 max-w-xl text-lg sm:text-xl text-brown-mid leading-relaxed">
              Free training for refugees and asylum seekers at our hub in East London.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <button
                onClick={onContactClick}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-terracotta hover:bg-terracotta-deep text-cream text-sm font-bold transition-colors cursor-pointer"
              >
                Ask about a place <ArrowRight size={16} aria-hidden="true" />
              </button>
              <button
                onClick={onDonateClick}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-brown/25 hover:border-brown text-brown text-sm font-bold transition-colors cursor-pointer"
              >
                Support the hub
              </button>
            </div>
          </div>
          <p className="lg:col-span-4 font-serif italic text-2xl sm:text-3xl text-brown-soft leading-snug">
            A volunteer beside you, a course you can follow, and the data to keep going at home.
          </p>
        </div>
      </section>

      {/* Facts */}
      <section className="bg-brown text-cream py-14 sm:py-16">
        <dl className="mx-auto max-w-6xl px-5 sm:px-8 grid sm:grid-cols-3 gap-10">
          {facts.map((f) => (
            <div key={f.label} className="border-t border-cream/20 pt-5">
              <dt className="sr-only">{f.label}</dt>
              <dd className="font-display text-5xl sm:text-6xl text-gold-pale leading-none">{f.stat}</dd>
              <dd className="mt-3 text-sm text-cream/75">{f.label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* What you'll learn */}
      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl sm:text-5xl text-brown">What you'll learn</h2>
            <p className="mt-5 text-lg text-brown-mid leading-relaxed">
              The hub runs with Good Things Foundation and Learn My Way. You work through free Learn My Way courses at your own pace, with one of our volunteers there to help.
            </p>
          </div>
          <div className="mt-14 grid md:grid-cols-3 gap-6">
            {learning.map(({ icon: Icon, title, desc }) => (
              <div key={title} className="rounded-2xl border border-brown/15 bg-cream p-7">
                <Icon size={22} className="text-terracotta" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl text-brown">{title}</h3>
                <p className="mt-3 text-brown-mid leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free data */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="rounded-3xl bg-cream-deep p-8 sm:p-12 lg:p-16 grid lg:grid-cols-12 gap-8 items-center">
            <Wifi size={56} strokeWidth={1.25} className="text-terracotta lg:col-span-2" aria-hidden="true" />
            <div className="lg:col-span-10">
              <h2 className="text-3xl sm:text-4xl text-brown">Free mobile data, so learning doesn't stop at the door.</h2>
              <p className="mt-4 max-w-2xl text-lg text-brown-mid leading-relaxed">
                Through Good Things Foundation's National Databank, we can give learners free SIM cards with mobile data, so they can keep practising and stay connected at home.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Get involved */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h2 className="text-4xl sm:text-5xl text-brown max-w-2xl">Help someone get started</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-6">
            {ways.map(({ icon: Icon, title, desc, cta, primary, donate }) => (
              <div key={title} className="flex flex-col rounded-2xl border border-brown/15 bg-cream p-7">
                <Icon size={22} className="text-terracotta" aria-hidden="true" />
                <h3 className="mt-5 font-display text-2xl text-brown">{title}</h3>
                <p className="mt-3 mb-7 text-brown-mid leading-relaxed">{desc}</p>
                <button
                  onClick={donate ? onDonateClick : onContactClick}
                  className={`mt-auto self-start px-5 py-2.5 rounded-xl text-sm font-bold transition-colors cursor-pointer ${
                    primary
                      ? 'bg-terracotta hover:bg-terracotta-deep text-cream'
                      : 'border border-brown/25 hover:border-brown text-brown'
                  }`}
                >
                  {cta}
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactSection onNavigateToContact={onContactClick} />
    </div>
  );
}
