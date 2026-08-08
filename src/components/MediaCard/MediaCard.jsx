import styles from './MediaCard.module.css';

export default function MediaCard({ src, alt, title, caption }) {
  return (
    <figure className={styles.card}>
      <div className={styles.frame}>
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
      <figcaption className={styles.caption}>
        <strong>{title}</strong>
        <span>{caption}</span>
      </figcaption>
    </figure>
  );
}
