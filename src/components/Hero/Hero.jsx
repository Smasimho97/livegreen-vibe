import Eyebrow from '../Eyebrow/Eyebrow';
import Figure from '../Figure/Figure';
import styles from './Hero.module.css';

export default function Hero({ eyebrow, heading, lead, actions, image, alt, caption }) {
  return (
    <section className={styles.hero}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h1 className={styles.heading}>{heading}</h1>
          <p className={styles.lead}>{lead}</p>
          {actions && <div className={styles.actions}>{actions}</div>}
        </div>

        {image && (
          <Figure
            src={image}
            alt={alt}
            caption={caption}
            ratio="5 / 4"
            className={styles.media}
          />
        )}
      </div>
    </section>
  );
}
