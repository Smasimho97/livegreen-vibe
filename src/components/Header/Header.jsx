import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { primaryNav, mobileExtras, routes } from '../../data/nav';
import { useLanguage } from '../../i18n/LanguageContext';
import Brand from '../Brand/Brand';
import Button from '../Button/Button';
import styles from './Header.module.css';

const START_PROJECT = { en: 'Start a Project', zh: '启动项目' };
const OPEN_MENU = { en: 'Open menu', zh: '打开菜单' };
const CLOSE_MENU = { en: 'Close menu', zh: '关闭菜单' };
const PRIMARY_NAV_LABEL = { en: 'Primary', zh: '主导航' };
const MOBILE_NAV_LABEL = { en: 'Mobile', zh: '移动端导航' };

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const panelRef = useRef(null);
  const { lang, toggleLang } = useLanguage();

  // Close on navigation.
  const [prevPathname, setPrevPathname] = useState(pathname);
  if (pathname !== prevPathname) {
    setPrevPathname(pathname);
    setOpen(false);
  }

  // Close on Escape, and lock body scroll while the drawer is open so the
  // page behind it doesn't scroll under the user's finger.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  const linkClass = ({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`;
  const drawerLinkClass = ({ isActive }) =>
    `${styles.drawerLink} ${isActive ? styles.active : ''}`;

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Brand />

        <nav className={styles.desktopNav} aria-label={PRIMARY_NAV_LABEL[lang]}>
          {primaryNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === routes.home}
              className={linkClass}
            >
              {item.label[lang]}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.langToggle}
            onClick={toggleLang}
            aria-label="Switch language / 切换语言"
          >
            <span className={lang === 'en' ? styles.langActive : undefined}>EN</span>
            <span aria-hidden="true">/</span>
            <span className={lang === 'zh' ? styles.langActive : undefined}>中文</span>
          </button>

          <Button to={routes.contact} variant="outline" small className={styles.cta}>
            {START_PROJECT[lang]}
          </Button>

          <button
            type="button"
            className={styles.menuButton}
            aria-label={open ? CLOSE_MENU[lang] : OPEN_MENU[lang]}
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span className={`${styles.bar} ${open ? styles.barTop : ''}`} />
            <span className={`${styles.bar} ${open ? styles.barMid : ''}`} />
            <span className={`${styles.bar} ${open ? styles.barBottom : ''}`} />
          </button>
        </div>
      </div>

      {/* Backdrop is click-to-close; the drawer itself is a plain nav so it
          stays keyboard-reachable in DOM order. */}
      <div
        className={`${styles.backdrop} ${open ? styles.backdropOpen : ''}`}
        onClick={() => setOpen(false)}
        aria-hidden="true"
      />

      <nav
        id="site-menu"
        ref={panelRef}
        className={`${styles.drawer} ${open ? styles.drawerOpen : ''}`}
        aria-label={MOBILE_NAV_LABEL[lang]}
        {...(open ? {} : { inert: '' })}
      >
        <div className={styles.drawerInner}>
          {primaryNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === routes.home}
              className={drawerLinkClass}
            >
              {item.label[lang]}
            </NavLink>
          ))}

          <span className={styles.drawerDivider} />

          {mobileExtras.map((item) => (
            <NavLink key={item.to} to={item.to} className={drawerLinkClass}>
              {item.label[lang]}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
