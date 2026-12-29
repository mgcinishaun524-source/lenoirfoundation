// The site's pages and their addresses. Kept small on purpose (Mighty Ally: ~5 in the main menu, 10 at most).
export type PageType = 'landing' | 'about' | 'ukprogramme' | 'training' | 'news' | 'contact' | 'donate' | 'privacy' | 'terms' | 'safeguarding';

export const PAGE_PATHS: Record<PageType, string> = {
  landing: '/',
  about: '/about',
  ukprogramme: '/uk-programme',
  training: '/east-london-hub',
  news: '/news',
  contact: '/contact',
  donate: '/donate',
  privacy: '/privacy',
  terms: '/terms',
  safeguarding: '/safeguarding',
};

// Old addresses that still get visitors (bookmarks, search results) and where they now land
const LEGACY_PATHS: Record<string, PageType> = {
  '/problem': 'landing',
  '/promise': 'landing',
  '/model': 'landing',
  '/impact': 'about',
  '/authority': 'about',
  '/get-in-touch': 'contact',
  '/training': 'training',
};

export const pageFromPath = (path: string): PageType => {
  const clean = path.replace(/\/+$/, '') || '/';
  const match = (Object.keys(PAGE_PATHS) as PageType[]).find((p) => PAGE_PATHS[p] === clean);
  return match ?? LEGACY_PATHS[clean] ?? 'landing';
};
