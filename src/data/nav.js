// Route table — the single source of truth for paths, nav labels and the
// contact constants used by the header, footer and contact page.

export const routes = {
  home: '/',
  developers: '/developers-builders',
  manufacturers: '/manufacturing-partners',
  solutions: '/solutions',
  framework: '/livegreen-360',
  quality: '/quality-compliance',
  sustainability: '/sustainability-smart',
  about: '/about',
  coastal: '/coastal-resilient',
  technologies: '/technologies',
  contact: '/contact',
  sitemap: '/sitemap',
};

// Primary bar. Order matches the original desktop nav.
export const primaryNav = [
  { to: routes.home, label: 'Home' },
  { to: routes.developers, label: 'Developers' },
  { to: routes.manufacturers, label: 'Manufacturers' },
  { to: routes.solutions, label: 'Solutions' },
  { to: routes.framework, label: 'How We Work' },
  { to: routes.quality, label: 'Quality' },
  { to: routes.sustainability, label: 'Sustainability' },
  { to: routes.about, label: 'About' },
];

// Links that only appeared in the mobile drawer.
export const mobileExtras = [
  { to: routes.coastal, label: 'Coastal & Resilient Housing' },
  { to: routes.technologies, label: 'Technologies' },
  { to: routes.contact, label: 'Start a Project' },
];

export const CONTACT_EMAIL = 'info@livegreeninternational.com';

export const CITY_LIST = ['Taipei', 'Foochow', 'Shanghai', 'Boston', 'Los Angeles', 'Vancouver'];

// Old .html URLs → new paths, so anything already indexed keeps working.
export const legacyRedirects = [
  ['/index.html', routes.home],
  ['/developers-builders.html', routes.developers],
  ['/manufacturing-partners.html', routes.manufacturers],
  ['/solutions.html', routes.solutions],
  ['/livegreen-360.html', routes.framework],
  ['/quality-compliance.html', routes.quality],
  ['/sustainability-smart.html', routes.sustainability],
  ['/technologies.html', routes.technologies],
  ['/coastal-resilient.html', routes.coastal],
  ['/about.html', routes.about],
  ['/contact.html', routes.contact],
  ['/sitemap.html', routes.sitemap],
];
