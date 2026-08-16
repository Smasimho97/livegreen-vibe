import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import Button from '../../components/Button/Button';
import { routes } from '../../data/nav';
import { useContent } from '../../i18n/useContent';
import styles from './NotFound.module.css';

export default function NotFound() {
  const { notFoundCopy: c } = useContent();

  return (
    <>
      <Meta title={c.metaTitle} />
      <Section>
        <Container narrow>
          <Eyebrow>{c.eyebrow}</Eyebrow>
          <h1>{c.heading}</h1>
          <p className={styles.lead}>{c.lead}</p>
          <div className={styles.actions}>
            <Button to={routes.home}>{c.home}</Button>
            <Button to={routes.sitemap} variant="secondary">
              {c.sitemap}
            </Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
