import styles from './Figure.module.css';

export default function Figure({ src, alt, caption, ratio = '4 / 3', className = '' }) {
  return (
    <figure className={`${styles.figure} ${className}`}>
      <div className={styles.frame} style={{ aspectRatio: ratio }}>
        <img src={src} alt={alt} loading="lazy" decoding="async" />
      </div>
      {caption && <figcaption className={styles.caption}>{caption}</figcaption>}
    </figure>
  );
}
