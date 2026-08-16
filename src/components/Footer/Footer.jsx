import { Link } from 'react-router-dom';
import { routes, CONTACT_EMAIL, CITY_LIST } from '../../data/nav';
import { useLanguage } from '../../i18n/LanguageContext';
import { useContent } from '../../i18n/useContent';
import Brand from '../Brand/Brand';
import styles from './Footer.module.css';

export default function Footer() {
  const { lang, toggleLang } = useLanguage();
  const { footerColumns, footerCopy } = useContent();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Brand inverted />
            <p className={styles.tagline}>{footerCopy.tagline}</p>
          </div>

          {footerColumns.map((col) => (
            <nav key={col.heading} className={styles.col} aria-label={col.heading}>
              <h4 className={styles.heading}>{col.heading}</h4>
              {col.links.map((link) => (
                <Link key={link.to + link.label} to={routes[link.to]} className={styles.link}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}

          <div className={styles.col}>
            <h4 className={styles.heading}>{footerCopy.contactHeading}</h4>
            <p className={styles.cities}>{CITY_LIST[lang].join(' · ')}</p>
            <a href={`mailto:${CONTACT_EMAIL}`} className={styles.link}>
              {CONTACT_EMAIL}
            </a>
            <Link to={routes.sitemap} className={styles.link}>
              {footerCopy.siteMap}
            </Link>
          </div>
        </div>

        <button
          type="button"
          className={styles.language}
          onClick={toggleLang}
          aria-label="Switch language / 切换语言"
        >
          <span className={lang === 'en' ? styles.langActive : undefined}>English</span>
          <span aria-hidden="true">/</span>
          <span className={lang === 'zh' ? styles.langActive : undefined}>中文</span>
        </button>

        <div className={styles.bottom}>
          <span>© {new Date().getFullYear()} LiveGreen International</span>
          <span>{footerCopy.bottomNote}</span>
        </div>
      </div>
    </footer>
  );
}
