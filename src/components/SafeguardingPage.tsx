import React from 'react';

const policyHref = '/lenoir-foundation-safeguarding-policy.pdf';

const helplines = [
  { country: 'United Kingdom', police: '999', helpline: 'Childline: 0800 1111' },
  { country: 'Zimbabwe', police: '999 or 995', helpline: 'Childline: 116' },
  { country: 'Uganda', police: '999 or 112', helpline: 'Sauti: 116' },
];

const commitments = [
  'A parent or guardian agrees before any child under 18 takes part in our programmes. Where we work through a school, the school collects this agreement for us.',
  'Staff and volunteers who work with children have an enhanced DBS check in the UK, or a police clearance certificate in Zimbabwe and Uganda, and complete safeguarding training every year.',
  'Adults avoid being alone with a child out of sight of others, and never contact children through personal phones, messaging apps or social media.',
  'We only use photos or videos of children with written consent from a parent or guardian.',
  'Our learning apps, including Nilbars and TypeSpark, have no chat, messaging or public profiles, so nobody can contact a child through them.',
];

export default function SafeguardingPage() {
  return (
    <article className="bg-cream-deep px-4 py-16 sm:px-6 sm:py-20">
      <div className="mx-auto max-w-4xl">
        <header className="mb-10 border-b border-cream-deep pb-8">
          <h1 className="text-4xl font-black tracking-tight text-brown sm:text-5xl">Safeguarding</h1>
          <p className="mt-4 max-w-3xl text-sm leading-7 text-brown-soft sm:text-base">
            Many of the people we work with are children. Nobody involved in our work should ever experience abuse,
            harm, neglect or exploitation, in person or online, in the UK, Uganda or Zimbabwe.
          </p>
        </header>

        <section className="rounded-2xl border-2 border-terracotta bg-cream p-6 sm:p-8">
          <h2 className="mb-3 text-xl font-extrabold text-brown">If a child is in immediate danger, call the police now</h2>
          <ul className="space-y-2 text-sm leading-7 text-brown-soft sm:text-base">
            {helplines.map(({ country, police, helpline }) => (
              <li key={country}>
                <span className="font-bold text-brown">{country}:</span> police {police}. Children can talk to someone free on {helpline}.
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-10">
          <h2 className="mb-3 text-xl font-extrabold text-brown">Report a concern</h2>
          <p className="text-sm leading-7 text-brown-soft sm:text-base">
            Report any concern connected to our work to our Designated Safeguarding Lead, Stanley Mawaka. We acknowledge
            every concern within one working day and, where needed, pass it to the police or children&rsquo;s services.
          </p>
          <ul className="mt-3 space-y-1 text-sm leading-7 sm:text-base">
            <li>
              Email:{' '}
              <a href="mailto:stanley@lenoirfoundation.com" className="font-semibold text-terracotta underline underline-offset-4">
                stanley@lenoirfoundation.com
              </a>
            </li>
            <li>
              Phone:{' '}
              <a href="tel:+447867656651" className="font-semibold text-terracotta underline underline-offset-4">
                07867 656651
              </a>{' '}
              <span className="text-brown-soft">(from outside the UK: +44 7867 656651)</span>
            </li>
          </ul>
          <p className="mt-3 text-sm leading-7 text-brown-soft sm:text-base">
            If your concern is about the Designated Safeguarding Lead, contact any of our trustees through{' '}
            <a href="mailto:info@lenoirfoundation.com" className="font-semibold text-terracotta underline underline-offset-4">
              info@lenoirfoundation.com
            </a>.
          </p>
        </section>

        <section className="mt-10">
          <h2 className="mb-3 text-xl font-extrabold text-brown">How we keep children safe</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm leading-7 text-brown-soft sm:text-base">
            {commitments.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>

        <section className="mt-10 rounded-2xl border border-cream-deep bg-cream p-6 sm:p-8">
          <h2 className="mb-3 text-xl font-extrabold text-brown">Our full safeguarding policy</h2>
          <p className="text-sm leading-7 text-brown-soft sm:text-base">
            Approved by our Trustee Board in December 2026. We review it every year.
          </p>
          <a
            href={policyHref}
            download
            className="mt-4 inline-block rounded-xl bg-terracotta px-6 py-3 text-sm font-bold text-cream transition-colors hover:bg-terracotta-deep"
          >
            Download the policy (PDF)
          </a>
        </section>
      </div>
    </article>
  );
}
