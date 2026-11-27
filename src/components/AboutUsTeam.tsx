import React from 'react';
import { motion } from 'motion/react';
import { Mail, Linkedin, Globe } from 'lucide-react';
import { safeHref, safeMailto, sitePrimaryDomain } from '../lib/security';

import communityImg from '../assets/images/real/children-volunteers.webp';
import digitalLiteracyImg from '../assets/images/real/pupils-writing.webp';
import codingImg from '../assets/images/real/pupils-books.webp';

export default function AboutUsTeam() {
  const teamMembers = [
    {
      name: 'James Jay Mawaka',
      role: 'Founder',
      bio: 'James founded the LeNoir Foundation in 2016 after a meeting with Martin Luther King III convinced him to act on the digital divide. He leads the charity’s work across the UK, Uganda, Zimbabwe and India.',
      avatarUrl: communityImg,
      linkedin: 'https://www.linkedin.com/in/james-mawaka/',
      email: 'jay@lenoirfoundation.com'
    },
    {
      name: 'Sarah Jenkins',
      role: 'Director of Educational Outreach',
      bio: 'Sarah is an experienced curriculum specialist. She designs localized digital lesson plans and trains regional classroom mentors to deliver sustainable long term educational impact.',
      avatarUrl: digitalLiteracyImg,
      linkedin: '#',
      email: 'sarah.j@lenoirfoundation.com'
    },
    {
      name: 'Dr. Aris Thorne',
      role: 'Trustee & Technology Lead',
      bio: 'Aris oversees the systems architecture for our off grid servers and solar integration projects. He ensures our classroom hubs run seamlessly without requiring persistent online access.',
      avatarUrl: codingImg,
      linkedin: '#',
      email: 'aris@lenoirfoundation.com'
    }
  ];

  return (
    <section id="founders" className="py-20 bg-cream-deep scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="block text-xs sm:text-sm font-sans font-bold uppercase tracking-caps text-terracotta mb-2 text-center">
            Organizational Stewardship
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-brown tracking-tight">
            Our Leadership Board
          </h2>
          <p className="mt-4 text-sm sm:text-base text-brown-soft leading-relaxed font-normal">
            Meet the trustees and experts guiding our efforts to bridge the global digital divide and secure digital rights for underprivileged children.
          </p>
        </div>

        {/* Board Members Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 max-w-6xl mx-auto items-stretch">
          {teamMembers.map((member, idx) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-cream rounded-3xl border border-cream-deep/60 shadow-xs flex flex-col justify-between overflow-hidden group hover:shadow-lg hover:border-cream-deep transition duration-300"
            >
              
              {/* Card Main Body */}
              <div>
                {/* Visual Avatar frame with dark brand shade overlay */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-brown">
                  <div className="absolute inset-0 bg-brown/30 group-hover:bg-transparent transition-colors duration-400 z-10" />
                  <img
                    src={member.avatarUrl}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-500"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    width={1200}
                    height={900}
                  />
                  
                  {/* Absolute badging inside image frame */}
                  <span className="absolute bottom-4 left-4 z-20 px-3 py-1 bg-brown/90 backdrop-blur-xs text-cream text-[10px] font-bold rounded-lg uppercase tracking-caps">
                    Trustee Board
                  </span>
                </div>

                {/* Info Area */}
                <div className="p-6 sm:p-8">
                  <h3 className="font-display font-black text-xl text-brown tracking-tight leading-tight">
                    {member.name}
                  </h3>
                  <span className="text-xs font-bold text-terracotta block mt-1.5 uppercase tracking-caps">
                    {member.role}
                  </span>
                  <p className="mt-4 text-xs sm:text-sm text-brown-soft font-sans leading-relaxed">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Card Footer Social Panel */}
              <div className="px-6 py-4 bg-cream border-t border-cream-deep flex items-center justify-between">
                <span className="text-[10px] font-bold text-brown-soft uppercase tracking-caps">
                  Verified Steward
                </span>
                
                <div className="flex items-center gap-3">
                  <a
                    href={safeMailto(member.email)}
                    className="text-brown-soft hover:text-terracotta transition-colors"
                    title="Send Email"
                  >
                    <Mail size={16} />
                  </a>
                  <a
                    href={safeHref(member.linkedin)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown-soft hover:text-terracotta transition-colors"
                    title="LinkedIn Profile"
                  >
                    <Linkedin size={16} />
                  </a>
                  <a
                    href={safeHref(sitePrimaryDomain)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-brown-soft hover:text-terracotta transition-colors"
                    title="LeNoir Official"
                  >
                    <Globe size={16} />
                  </a>
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
