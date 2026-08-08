import Eyebrow from '../Eyebrow/Eyebrow';
import styles from './SectionIntro.module.css';

export default function SectionIntro({ eyebrow, heading, light = false, children }) {
  return (
    <div className={styles.intro}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={styles.heading}>{heading}</h2>
      {children && <div className={styles.body}>{children}</div>}
    </div>
  );
}
