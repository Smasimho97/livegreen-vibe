import Meta from '../../components/Meta/Meta';
import Section from '../../components/Section/Section';
import Container from '../../components/Container/Container';
import Eyebrow from '../../components/Eyebrow/Eyebrow';
import Button from '../../components/Button/Button';
import { routes } from '../../data/nav';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <>
      <Meta title="Page not found" />
      <Section>
        <Container narrow>
          <Eyebrow>Error 404</Eyebrow>
          <h1>That page isn’t here.</h1>
          <p className={styles.lead}>
            The link may be out of date. Start from the home page, or open the site map to find what you
            were looking for.
          </p>
          <div className={styles.actions}>
            <Button to={routes.home}>Go to the home page</Button>
            <Button to={routes.sitemap} variant="secondary">Open the site map</Button>
          </div>
        </Container>
      </Section>
    </>
  );
}
