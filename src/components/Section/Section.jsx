import styles from './Section.module.css';

/**
 * Page band. `tone` sets the background treatment:
 *   default | soft (paper) | dark (gunmetal) | accent (sage wash)
 * Dark sections invert their own text colours so children need no awareness.
 */
export default function Section({ tone = 'default', id, className = '', children }) {
  return (
    <section id={id} className={`${styles.section} ${styles[tone] || ''} ${className}`}>
      {children}
    </section>
  );
}
