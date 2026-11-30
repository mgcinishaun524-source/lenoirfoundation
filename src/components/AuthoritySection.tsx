import React from 'react';
import { Award, ShieldCheck, Handshake, Mic, ArrowUpRight } from 'lucide-react';

// Third-party proof only: registrations, awards, memberships, the founder's public record.
const ITEMS = [
  {
    icon: Award,
    title: 'Best Digital Literacy & Educational Access NPO 2025',
    by: 'Acquisition International',
  },
  {
    icon: ShieldCheck,
    title: 'Registered charity in England and Wales',
    by: 'Charity Commission, No. 1197474. Safeguarding policy, DBS-checked staff, public liability insurance.',
    href: 'https://register-of-charities.charitycommission.gov.uk/',
  },
  {
    icon: Handshake,
    title: 'Good Things Foundation delivery partner',
    by: 'Also an NCVO member and part of the ElevenLabs Impact Program',
  },
  {
    icon: Mic,
    title: 'Founder James Jay Mawaka',
    by: 'TEDx speaker, "The Architecture of Hope". Forbes EQ contributor. British Citizen Award, 2018.',
    links: [
      { label: 'Watch the TEDx talk', href: 'https://youtu.be/ohw9unLKQKs' },
      { label: 'Read on Forbes', href: 'https://www.forbes.com/sites/forbeseq/2024/02/01/catalyzing-hope-and-knowledgeone-community-at-a-time/' },
    ],
  },
];

interface AuthoritySectionProps {
  onPostClick?: (postId?: string) => void;
}

export default function AuthoritySection(_props: AuthoritySectionProps) {
  return (
    <section id="authority" className="py-20 sm:py-28 bg-brown text-cream scroll-mt-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl text-cream max-w-2xl">Recognised and accountable</h2>
        <ul className="mt-12 grid sm:grid-cols-2 gap-x-10 gap-y-10">
          {ITEMS.map(({ icon: Icon, title, by, href, links }) => (
            <li key={title} className="border-t border-cream/15 pt-6 flex gap-5">
              <Icon size={26} strokeWidth={1.5} className="text-gold-pale shrink-0 mt-1" aria-hidden="true" />
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-cream leading-snug">{title}</h3>
                <p className="mt-2 text-cream/75 leading-relaxed">{by}</p>
                {href && (
                  <a href={href} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-gold-pale hover:text-cream">
                    Check the register <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                )}
                {links && (
                  <div className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
                    {links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-sm font-semibold text-gold-pale hover:text-cream">
                        {l.label} <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
