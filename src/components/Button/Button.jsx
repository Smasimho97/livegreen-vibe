import { Link } from 'react-router-dom';
import styles from './Button.module.css';

/**
 * Renders a router <Link> for `to`, an <a> for `href`, else a <button>.
 * Variants: primary | secondary | outline | light
 */
export default function Button({
  to,
  href,
  variant = 'primary',
  small = false,
  className = '',
  children,
  ...rest
}) {
  const cls = `${styles.btn} ${styles[variant] || ''} ${small ? styles.small : ''} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
