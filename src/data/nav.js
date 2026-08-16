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

// Primary bar. Order matches the original desktop nav. Labels carry both
// languages so Header/Footer/SiteMap can pick `label[lang]` without a
// separate translation lookup.
export const primaryNav = [
  { to: routes.home, label: { en: 'Home', zh: '首页' } },
  { to: routes.developers, label: { en: 'Developers', zh: '开发商' } },
  { to: routes.manufacturers, label: { en: 'Manufacturers', zh: '制造伙伴' } },
  { to: routes.solutions, label: { en: 'Solutions', zh: '解决方案' } },
  { to: routes.framework, label: { en: 'How We Work', zh: '合作方式' } },
  { to: routes.quality, label: { en: 'Quality', zh: '质量与合规' } },
  { to: routes.sustainability, label: { en: 'Sustainability', zh: '可持续发展' } },
  { to: routes.about, label: { en: 'About', zh: '关于我们' } },
];

// Links that only appeared in the mobile drawer.
export const mobileExtras = [
  { to: routes.coastal, label: { en: 'Coastal & Resilient Housing', zh: '滨海与韧性住宅' } },
  { to: routes.technologies, label: { en: 'Technologies', zh: '建筑技术' } },
  { to: routes.contact, label: { en: 'Start a Project', zh: '启动项目' } },
];

export const CONTACT_EMAIL = 'info@livegreeninternational.com';

export const CITY_LIST = {
  en: ['Taipei', 'Foochow', 'Shanghai', 'Boston', 'Los Angeles', 'Vancouver'],
  zh: ['台北', '福州', '上海', '波士顿', '洛杉矶', '温哥华'],
};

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
