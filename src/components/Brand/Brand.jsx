import { Link } from 'react-router-dom';
import { routes } from '../../data/nav';
import styles from './Brand.module.css';

export default function Brand({ inverted = false }) {
  return (
    <Link
      to={routes.home}
      className={`${styles.brand} ${inverted ? styles.inverted : ''}`}
      aria-label="LiveGreen International home"
    >
      <img src="/assets/images/livegreen-emblem.png" alt="" width="32" height="32" />
      <span className={styles.words}>
        <strong>LiveGreen</strong>
        <small>International</small>
      </span>
    </Link>
  );
}
