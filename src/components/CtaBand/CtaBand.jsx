import Eyebrow from '../Eyebrow/Eyebrow';
import Button from '../Button/Button';
import styles from './CtaBand.module.css';

export default function CtaBand({ eyebrow, heading, body, to, label }) {
  return (
    <section className={styles.band}>
      <div className={styles.inner}>
        <div className={styles.copy}>
          <Eyebrow light>{eyebrow}</Eyebrow>
          <h2 className={styles.heading}>{heading}</h2>
          {body && <p className={styles.body}>{body}</p>}
        </div>
        <Button to={to} variant="light" className={styles.action}>
          {label}
        </Button>
      </div>
    </section>
  );
}
