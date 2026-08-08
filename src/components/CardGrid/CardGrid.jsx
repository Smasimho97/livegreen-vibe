import styles from './CardGrid.module.css';

/**
 * Auto-fitting grid. `min` is the smallest a column may get before the grid
 * drops a track — so no column-count media queries are needed.
 */
export default function CardGrid({ min = '17rem', className = '', children }) {
  return (
    <div
      className={`${styles.grid} ${className}`}
      style={{ '--card-min': min }}
    >
      {children}
    </div>
  );
}
