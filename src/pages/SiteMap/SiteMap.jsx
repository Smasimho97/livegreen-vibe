import { Link } from 'react-router-dom';
import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';
import styles from './SiteMap.module.css';

export default function SiteMap() {
  const { siteMapCopy: c } = useContent();

  return (
    <>
      <Meta title={c.metaTitle} description={c.metaDescription} />
      <Section>
        <Container>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1>LiveGreen International</h1>
          <ul className={styles.links}>
            {c.links.map((link) => (
              <li key={link.to}>
                <Link to={routes[link.to]} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </Section>
    </>
  );
}
