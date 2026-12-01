import React from 'react';
import { Library, GraduationCap, Keyboard, ArrowRight } from 'lucide-react';
import { photos, photoAlt } from '../data/photos';

interface HomeModelProps {
  onUkClick?: () => void;
}

// How LeNoir works: three interventions, confirmed by the founder
const STEPS = [
  {
    icon: Library,
    title: 'Build community libraries',
    body: 'We build and stock libraries with schools in rural Uganda, and hand them over to the community to run. Three are open so far; the first opened in 2021.',
    photo: photos.libraryShelves,
    alt: photoAlt.libraryShelves,
  },
  {
    icon: GraduationCap,
    title: 'Train the teachers',
    body: 'Equipment without skills changes nothing. We have trained 85+ teachers in digital literacy across Uganda and Zimbabwe, so the learning stays after we leave.',
    photo: photos.booksTable,
    alt: photoAlt.booksTable,
  },
  {
    icon: Keyboard,
    title: 'Teach digital skills',
    body: 'TypeSpark, our free typing tutor, works offline in eight languages and is used in five schools. In East London, our Newham hub teaches digital skills to refugees and asylum seekers.',
    photo: photos.pupilsWriting,
    alt: photoAlt.pupilsWriting,
  },
];

export default function HomeModel({ onUkClick }: HomeModelProps) {
  return (
    <section id="model" className="py-20 sm:py-28 bg-cream scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 className="text-4xl sm:text-5xl text-brown">How we work</h2>
          <p className="mt-5 text-lg text-brown-mid leading-relaxed">
            Three things, done together: a place to learn, a teacher who can teach it, and the skills to use a computer.
          </p>
        </div>

        <ol className="mt-10 sm:mt-14 grid md:grid-cols-3 gap-4 md:gap-8">
          {STEPS.map(({ icon: Icon, title, body, photo, alt }, i) => (
            <li key={title} className="flex flex-col rounded-[1.75rem] overflow-hidden border border-brown/10 bg-cream-deep">
              <div className="hidden md:block aspect-[4/3] overflow-hidden">
                <img src={photo} alt={alt} className="w-full h-full object-cover" loading="lazy" decoding="async" />
              </div>
              <div className="p-6 md:p-7 flex flex-col flex-grow">
                <div className="flex items-center gap-3 text-terracotta">
                  <Icon size={22} aria-hidden="true" />
                  <span className="font-mono text-sm text-brown-soft">{String(i + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="mt-4 font-display text-2xl text-brown">{title}</h3>
                <p className="mt-3 text-brown-mid leading-relaxed">{body}</p>
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 flex flex-wrap gap-6 text-sm font-semibold">
          <a href="https://typespark.fun/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-terracotta hover:text-terracotta-deep">
            Try TypeSpark <ArrowRight size={15} aria-hidden="true" />
          </a>
          {onUkClick && (
            <button onClick={onUkClick} className="inline-flex items-center gap-1.5 text-terracotta hover:text-terracotta-deep cursor-pointer">
              Our UK programme <ArrowRight size={15} aria-hidden="true" />
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
