import { Link } from 'react-router-dom';
import { routes, CONTACT_EMAIL, CITY_LIST } from '../../data/nav';
import Brand from '../Brand/Brand';
import styles from './Footer.module.css';

const columns = [
  {
    heading: 'Work with us',
    links: [
      { to: routes.developers, label: 'For developers & builders' },
      { to: routes.manufacturers, label: 'For manufacturing partners' },
      { to: routes.contact, label: 'Request a project fit review' },
    ],
  },
  {
    heading: 'Capabilities',
    links: [
      { to: routes.framework, label: 'LiveGreen 360™' },
      { to: routes.quality, label: 'Quality & compliance' },
      { to: routes.technologies, label: 'Building technologies' },
      { to: routes.sustainability, label: 'Sustainability & intelligence' },
    ],
  },
];

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Brand inverted />
            <p className={styles.tagline}>Global building solutions. Local project confidence.</p>
          </div>

          {columns.map((col) => (
            <nav key={col.heading} className={styles.col} aria-label={col.heading}>
              <h4 className={styles.heading}>{col.heading}</h4>
              {col.links.map((link) => (
                <Link key={link.to + link.label} to={link.to} className={styles.link}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}

          <div className={styles.col}>
            <h4 className={styles.heading}>Contact</h4>
            <p className={styles.cities}>{CITY_LIST.join(' · ')}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.link}>
              {CONTACT_EMAIL}
            </a>
            <Link to={routes.sitemap} className={styles.link}>
              Site map
            </Link>
          </div>
        </div>

        {/* The /zh pages weren't part of this port — plain anchor until they exist. */}
        <div className={styles.language}>
          <span className={styles.langActive}>English</span>
          <span aria-hidden="true">/</span>
          <a href="/zh" className={styles.link}>
            中文
          </a>
        </div>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} LiveGreen International</span>
          <span>
            Project-specific professional services are coordinated through qualified local partners.
          </span>
        </div>
      </div>
    </footer>
  );
}
