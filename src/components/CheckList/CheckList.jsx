import styles from './CheckList.module.css';

export default function CheckList({ items, light = false }) {
  return (
    <ul className={`${styles.list} ${light ? styles.light : ''}`}>
      {items.map((item) => (
        <li key={item} className={styles.item}>
          {item}
        </li>
      ))}
    </ul>
  );
}
