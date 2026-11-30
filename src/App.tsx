import React, { useState, useEffect, lazy, Suspense } from 'react';
import { useFoldable } from './hooks/useFoldable';

// Critical — loaded immediately
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import Footer from './components/Footer';

// Landing page sections — lazy loaded
const AboutSection = lazy(() => import('./components/AboutSection'));
const PromiseSection = lazy(() => import('./components/PromiseSection'));
const ProblemSection = lazy(() => import('./components/ProblemSection'));
const TypeSparkSection = lazy(() => import('./components/ModelSection'));
const ImpactSection = lazy(() => import('./components/ImpactSection'));
const AuthoritySection = lazy(() => import('./components/AuthoritySection'));
const ContactSection = lazy(() => import('./components/ContactSection'));

// Other pages — lazy loaded on demand
const AboutUsHero = lazy(() => import('./components/AboutUsHero'));
const AboutUsStory = lazy(() => import('./components/AboutUsStory'));
const AboutUsBento = lazy(() => import('./components/AboutUsBento'));
const AboutUsImpact = lazy(() => import('./components/AboutUsImpact'));
const AboutUsTeam = lazy(() => import('./components/AboutUsTeam'));
const NewsHero = lazy(() => import('./components/NewsHero'));
const NewsGrid = lazy(() => import('./components/NewsGrid'));
const ContactHero = lazy(() => import('./components/ContactHero'));
const ContactDetails = lazy(() => import('./components/ContactDetails'));
const ContactMap = lazy(() => import('./components/ContactMap'));
const VolunteerSection = lazy(() => import('./components/VolunteerSection'));
const DonationPage = lazy(() => import('./components/DonationPage'));
const ProblemPage = lazy(() => import('./components/ProblemPage'));
const PromisePage = lazy(() => import('./components/PromisePage'));
const ModelPage = lazy(() => import('./components/ModelPage'));
const ImpactPage = lazy(() => import('./components/ImpactPage'));
const AuthorityPage = lazy(() => import('./components/AuthorityPage'));
const GetInTouchPage = lazy(() => import('./components/GetInTouchPage'));
const DigitalLiteracyPage = lazy(() => import('./components/DigitalLiteracyPage'));
const UKProgrammePage = lazy(() => import('./components/UKProgrammePage'));
const PrivacyPolicyPage = lazy(() => import('./components/PrivacyPolicyPage'));
const TermsAndConditionsPage = lazy(() => import('./components/TermsAndConditionsPage'));
const AIAssistant = lazy(() => import('./components/AIAssistant'));

type PageType = 'landing' | 'problem' | 'promise' | 'about' | 'model' | 'impact' | 'authority' | 'news' | 'contact' | 'donate' | 'getintouch' | 'training' | 'ukprogramme' | 'privacy' | 'terms';

// Minimal fallback — no spinner, just invisible placeholder to avoid layout shift
const PageFallback = () => <div className="min-h-svh bg-cream-deep" aria-hidden="true" />;

const PAGE_PATHS: Record<PageType, string> = {
  landing: '/', problem: '/problem', promise: '/promise', about: '/about', model: '/model',
  impact: '/impact', authority: '/authority', news: '/news', contact: '/contact', donate: '/donate',
  getintouch: '/get-in-touch', training: '/training', ukprogramme: '/uk-programme',
  privacy: '/privacy', terms: '/terms',
};

const pageFromPath = (path: string): PageType => {
  const clean = path.replace(/\/+$/, '') || '/';
  const match = (Object.keys(PAGE_PATHS) as PageType[]).find((p) => PAGE_PATHS[p] === clean);
  return match ?? 'landing';
};

export default function App() {
  const [currentPage, setPage] = useState<PageType>(() => pageFromPath(window.location.pathname));
  const foldable = useFoldable();

  // Keep the address bar in step with the page, so every page has a real, shareable URL
  const setCurrentPage = (page: PageType) => {
    if (PAGE_PATHS[page] !== window.location.pathname) {
      window.history.pushState({ page }, '', PAGE_PATHS[page]);
    }
    setPage(page);
  };

  // Opens the News page, optionally straight onto one story (/news?story=<id>)
  const openStory = (id?: string) => {
    setCurrentPage('news');
    if (id) window.history.replaceState({ page: 'news' }, '', `/news?story=${encodeURIComponent(id)}`);
  };

  useEffect(() => {
    const onPop = () => setPage(pageFromPath(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const handleDonateRedirect = () => setCurrentPage('donate');

  // Dynamic class names based on foldable state
  const getAppClasses = () => {
    let classes = "min-h-svh bg-cream-deep text-brown font-sans selection:bg-terracotta selection:text-cream flex flex-col justify-between";
    
    if (foldable.isUnfolded) {
      classes += " foldable-unfolded";
    }
    if (foldable.isTentMode) {
      classes += " foldable-tent-mode";
    }
    if (foldable.isOuterScreen) {
      classes += " foldable-outer-screen";
    }
    if (foldable.screenSpanning === 'dual') {
      classes += " foldable-dual-screen";
    }
    
    return classes;
  };

  return (
    <div id="root-viewport" className={getAppClasses()}>
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />

      <main className={`flex-grow pt-16 sm:pt-20 ${foldable.isTentMode ? 'tent-mode-container' : ''}`}>
        <Suspense fallback={<PageFallback />}>
          {currentPage === 'landing' ? (
            <div className={foldable.screenSpanning === 'dual' ? 'foldable-layout' : ''}>
              <HeroSection onDonateClick={handleDonateRedirect} />
              <AboutSection onReadMoreClick={() => setCurrentPage('about')} />
              <PromiseSection onDonateClick={handleDonateRedirect} />
              <ProblemSection />
              <TypeSparkSection />
              <ImpactSection />
              <AuthoritySection onPostClick={openStory} />
              <ContactSection onNavigateToContact={() => setCurrentPage('contact')} />
            </div>
          ) : currentPage === 'problem' ? (
            <ProblemPage onDonateClick={handleDonateRedirect} onContactClick={() => setCurrentPage('contact')} />
          ) : currentPage === 'promise' ? (
            <PromisePage onDonateClick={handleDonateRedirect} onContactClick={() => setCurrentPage('contact')} />
          ) : currentPage === 'about' ? (
            <>
              <AboutUsHero onDonateClick={handleDonateRedirect} />
              <AboutUsStory />
              <AboutUsBento />
              <AboutUsImpact />
              <ContactSection onNavigateToContact={() => setCurrentPage('contact')} />
            </>
          ) : currentPage === 'model' ? (
            <ModelPage onDonateClick={handleDonateRedirect} onContactClick={() => setCurrentPage('contact')} />
          ) : currentPage === 'impact' ? (
            <ImpactPage onDonateClick={handleDonateRedirect} onContactClick={() => setCurrentPage('contact')} />
          ) : currentPage === 'authority' ? (
            <AuthorityPage onDonateClick={handleDonateRedirect} onContactClick={() => setCurrentPage('contact')} onNewsClick={openStory} />
          ) : currentPage === 'news' ? (
            <>
              <NewsHero />
              <NewsGrid />
            </>
          ) : currentPage === 'getintouch' ? (
            <GetInTouchPage />
          ) : currentPage === 'training' ? (
            <DigitalLiteracyPage onDonateClick={handleDonateRedirect} onContactClick={() => setCurrentPage('contact')} />
          ) : currentPage === 'ukprogramme' ? (
            <UKProgrammePage onDonateClick={handleDonateRedirect} onContactClick={() => setCurrentPage('contact')} />
          ) : currentPage === 'privacy' ? (
            <PrivacyPolicyPage />
          ) : currentPage === 'terms' ? (
            <TermsAndConditionsPage />
          ) : currentPage === 'contact' ? (
            <>
              <ContactHero onDonateClick={handleDonateRedirect} />
              <VolunteerSection onContactClick={() => {
                const el = document.getElementById('contact-form');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }} />
              <div id="contact-form">
                <ContactSection />
              </div>
              <ContactMap />
            </>
          ) : (
            <DonationPage />
          )}
        </Suspense>
      </main>

      {/* iPhone Duo Tent Mode Controls */}
      {foldable.isTentMode && (
        <div className="tent-mode-controls">
          <div className="tent-nav-controls">
            <button 
              className="tent-nav-button"
              onClick={() => setCurrentPage('landing')}
            >
              Home
            </button>
            <button 
              className="tent-nav-button"
              onClick={() => setCurrentPage('about')}
            >
              About
            </button>
            <button 
              className="tent-nav-button"
              onClick={() => setCurrentPage('ukprogramme')}
            >
              UK Programme
            </button>
            <button 
              className="tent-nav-button"
              onClick={() => setCurrentPage('donate')}
            >
              Donate
            </button>
            <button 
              className="tent-nav-button"
              onClick={() => setCurrentPage('contact')}
            >
              Contact
            </button>
          </div>
        </div>
      )}

      <Footer setCurrentPage={setCurrentPage} />

      {/* AI Assistant */}
      <Suspense fallback={null}>
        <AIAssistant />
      </Suspense>
    </div>
  );
}
