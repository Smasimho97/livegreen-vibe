import { useEffect, useRef, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { primaryNav, mobileExtras, routes } from '../../data/nav';
import Brand from '../Brand/Brand';
import Button from '../Button/Button';
import styles from './Header.module.css';

export default function Header() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const panelRef = useRef(null);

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

        <nav className={styles.desktopNav} aria-label="Primary">
          {primaryNav.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === routes.home}
              className={linkClass}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className={styles.actions}>
          <Button to={routes.contact} variant="outline" small className={styles.cta}>
            Start a Project
          </Button>

          <button
            type="button"
            className={styles.menuButton}
            aria-label={open ? 'Close menu' : 'Open menu'}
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
        aria-label="Mobile"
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
              {item.label}
            </NavLink>
          ))}

          <span className={styles.drawerDivider} />

          {mobileExtras.map((item) => (
            <NavLink key={item.to} to={item.to} className={drawerLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </div>
      </nav>
    </header>
  );
}
