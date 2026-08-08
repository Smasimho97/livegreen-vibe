import styles from './ServiceColumns.module.css';

export default function ServiceColumns({ columns }) {
  return (
    <div className={styles.columns}>
      {columns.map((col) => (
        <div key={col.title} className={styles.col}>
          <h3 className={styles.title}>{col.title}</h3>
          <ul className={styles.list}>
            {col.items.map((item) => (
              <li key={item} className={styles.item}>
                {item}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
