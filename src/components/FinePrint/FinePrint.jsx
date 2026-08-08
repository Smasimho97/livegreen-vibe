import styles from './FinePrint.module.css';

export default function FinePrint({ children }) {
  return <p className={styles.fine}>{children}</p>;
}
