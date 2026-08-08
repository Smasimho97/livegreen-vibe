import styles from './TagCloud.module.css';

export default function TagCloud({ tags, light = false }) {
  return (
    <ul className={`${styles.cloud} ${light ? styles.light : ''}`}>
      {tags.map((tag) => (
        <li key={tag} className={styles.tag}>
          {tag}
        </li>
      ))}
    </ul>
  );
}
