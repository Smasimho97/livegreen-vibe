import styles from './ScopeGrid.module.css';

/** Scope / engagement tiles. `light` for use on dark bands. */
export default function ScopeGrid({ items, light = false }) {
  return (
    <div className={`${styles.grid} ${light ? styles.light : ''}`}>
      {items.map((item) => (
        <div key={item.title} className={styles.tile}>
          <strong className={styles.title}>{item.title}</strong>
          <p className={styles.body}>{item.body}</p>
        </div>
      ))}
    </div>
  );
}
