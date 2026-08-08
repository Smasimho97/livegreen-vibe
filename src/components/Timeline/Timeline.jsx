import styles from './Timeline.module.css';

/**
 * Numbered stages. The numbering is real information here — these are
 * sequential project phases — so it renders as an ordered list.
 */
export default function Timeline({ stages }) {
  return (
    <ol className={styles.timeline}>
      {stages.map((stage, i) => (
        <li key={stage.title} className={styles.stage}>
          <span className={styles.number}>{String(i + 1).padStart(2, '0')}</span>
          <div className={styles.body}>
            <h3 className={styles.title}>{stage.title}</h3>
            <p className={styles.text}>{stage.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
