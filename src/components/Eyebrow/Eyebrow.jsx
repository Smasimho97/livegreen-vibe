import styles from './Eyebrow.module.css';

export default function Eyebrow({ light = false, children }) {
  return <span className={`${styles.eyebrow} ${light ? styles.light : ''}`}>{children}</span>;
}
