import React from 'react';
import { Mail, Linkedin, Heart } from 'lucide-react';
import { photos, photoAlt } from '../data/photos';
import AuthoritySection from './AuthoritySection';

// About: who we are, our history, where we work, who leads us, and how we are held to account.
// Only confirmed facts belong here.

interface AboutPageProps {
  onDonateClick: () => void;
  onContactClick: () => void;
}

const MILESTONES = [
  { year: '2015', text: 'James meets Martin Luther King III at university and decides, on the train home, to act on the digital divide.' },
  { year: '2016', text: 'LeNoir Foundation becomes a formal organisation.' },
  { year: '2018', text: 'A one-off school project in New Delhi, India.' },
  { year: '2021', text: 'Our first community library opens in rural Uganda.' },
  { year: '2023', text: 'Our second library opens at Saving Arms Primary School, Kampala. Internet reaches Munyoro Secondary School, Zimbabwe, with Parvitech.' },
  { year: '2025', text: 'Named Best Digital Literacy & Educational Access NPO by Acquisition International.' },
  { year: '2026', text: 'We secure a venue in Newham for our East London digital skills hub for refugees and asylum seekers.' },
];

const PLACES = [
  { name: 'Uganda', text: 'Three community libraries built with schools, and teachers trained in digital literacy.', photo: photos.libraryCrowd, alt: photoAlt.libraryCrowd },
  { name: 'Zimbabwe', text: 'Teacher training, TypeSpark typing lessons and youth competitions with local partners.', photo: photos.pupilsBooks, alt: photoAlt.pupilsBooks },
  { name: 'United Kingdom', text: 'Digital skills in Luton, Tower Hamlets and our East London Hub in Newham.', photo: photos.teamGarden, alt: photoAlt.teamGarden },
];

export default function AboutPage({ onDonateClick, onContactClick }: AboutPageProps) {
  return (
    <div className="bg-cream text-brown">
      {/* Hero */}
      <section className="pt-32 pb-16 sm:pt-40 sm:pb-24 bg-cream-deep">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6">
            <h1 className="text-5xl sm:text-6xl leading-[1.05] text-brown">A library, a teacher, a keyboard.</h1>
            <p className="mt-6 text-lg sm:text-xl text-brown-mid leading-relaxed max-w-xl">
              LeNoir Foundation is a UK registered charity working in Uganda, Zimbabwe and the UK. We run on volunteers and a small team.
            </p>
          </div>
          <div className="lg:col-span-6 rounded-[2rem] overflow-hidden aspect-[4/3]">
            <img src={photos.libraryOpening} alt={photoAlt.libraryOpening} className="w-full h-full object-cover" />
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-12">
          <div className="lg:col-span-4">
            <h2 className="text-4xl sm:text-5xl text-brown">Our story</h2>
            <p className="mt-5 text-brown-mid leading-relaxed">
              The idea began with the digital divide in Luton. It grew into libraries in Uganda, classrooms in Zimbabwe and a hub in East London.
            </p>
          </div>
          <ol className="lg:col-span-8 border-l border-brown/15">
            {MILESTONES.map((m) => (
              <li key={m.year + m.text} className="relative pl-8 pb-8 last:pb-0">
                <span className="absolute -left-[5px] top-2 w-2.5 h-2.5 rounded-full bg-terracotta" aria-hidden="true" />
                <span className="font-mono text-sm text-brown-soft">{m.year}</span>
                <p className="mt-1 text-lg text-brown leading-relaxed">{m.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Where we work */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl sm:text-5xl text-brown">Where we work</h2>
          <div className="mt-12 grid md:grid-cols-3 gap-8">
            {PLACES.map((p) => (
              <article key={p.name} className="rounded-[1.75rem] overflow-hidden border border-brown/10 bg-cream-deep">
                <div className="aspect-[4/3]">
                  <img src={p.photo} alt={p.alt} className="w-full h-full object-cover" loading="lazy" decoding="async" />
                </div>
                <div className="p-7">
                  <h3 className="font-display text-2xl text-brown">{p.name}</h3>
                  <p className="mt-3 text-brown-mid leading-relaxed">{p.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="pb-20 sm:pb-28">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-[2rem] bg-cream-deep p-8 sm:p-12 grid md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8">
              <h2 className="text-3xl sm:text-4xl text-brown">James Jay Mawaka, Founder</h2>
              <p className="mt-4 text-lg text-brown-mid leading-relaxed">
                British-Zimbabwean social entrepreneur, TEDx speaker and author of the children's book <em className="font-serif not-italic text-brown">Keke Misses Home</em>.
                James founded LeNoir in 2016 and leads its work across the UK, Uganda and Zimbabwe.
              </p>
              <div className="mt-6 flex flex-wrap gap-5 text-sm font-semibold">
                <a href="mailto:jay@lenoirfoundation.com" className="inline-flex items-center gap-2 text-terracotta hover:text-terracotta-deep">
                  <Mail size={16} aria-hidden="true" /> jay@lenoirfoundation.com
                </a>
                <a href="https://www.linkedin.com/in/james-mawaka/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-terracotta hover:text-terracotta-deep">
                  <Linkedin size={16} aria-hidden="true" /> LinkedIn
                </a>
              </div>
            </div>
            <div className="md:col-span-4 flex md:justify-end gap-3 flex-wrap">
              <button onClick={onDonateClick} className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-terracotta hover:bg-terracotta-deep text-cream text-sm font-bold cursor-pointer">
                Donate <Heart size={15} aria-hidden="true" />
              </button>
              <button onClick={onContactClick} className="px-6 py-3 rounded-xl border border-brown/25 hover:border-brown text-brown text-sm font-bold cursor-pointer">
                Volunteer
              </button>
            </div>
          </div>
        </div>
      </section>

      <AuthoritySection />
    </div>
  );
}
