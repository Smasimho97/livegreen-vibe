import styles from './RiskTable.module.css';

/**
 * Concern/response pairs. Rendered as a definition list rather than a table —
 * it's paired prose, not tabular data, and it reflows cleanly on phones.
 */
export default function RiskTable({ rows, labels = ['Your concern', 'LiveGreen response'] }) {
  return (
    <div className={styles.wrap}>
      <div className={styles.head} aria-hidden="true">
        <span>{labels[0]}</span>
        <span>{labels[1]}</span>
      </div>
      <dl className={styles.list}>
        {rows.map((row) => (
          <div key={row.concern} className={styles.row}>
            <dt className={styles.concern}>{row.concern}</dt>
            <dd className={styles.response}>{row.response}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
