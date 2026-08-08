import styles from './SplitContent.module.css';

/** Two-up text/media band. Stacks below 48em, text always first. */
export default function SplitContent({ children, reverse = false }) {
  return (
    <div className={`${styles.split} ${reverse ? styles.reverse : ''}`}>{children}</div>
  );
}
